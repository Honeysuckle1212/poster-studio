# -*- coding: utf-8 -*-
"""通知海报 · 同源模板渲染器（离线）

用法:
  py -3 render.py data.json out.png [--scale 2] [--browser auto|edge|chrome|path]

流程: JSON -> 注入 template.html -> 本机 Chromium 内核 headless 截图 -> PNG/JPG
  输出 .jpg/.jpeg 时由 Pillow 转 JPG（quality 92，内嵌 dpi 元数据，默认 150）
依赖: Python 3 标准库 + 本机 Edge/Chrome（Win10/11 自带 Edge，零安装）
  Pillow 为可选依赖（仅 JPG 需要，缺失自动回退 PNG）
"""
import base64, json, os, re, shutil, subprocess, sys, tempfile, time
# Pillow 可选依赖：仅在输出 JPG（含 dpi 元数据）时需要；
# 缺失时自动回退 PNG 输出（Win7 环境装不上 Pillow 也不影响出图）
try:
    from PIL import Image, ImageFilter
except ImportError:
    Image = None
    ImageFilter = None

if getattr(sys, 'frozen', False):
    BASE = os.path.dirname(os.path.abspath(sys.executable))   # exe 所在目录
    _RES = getattr(sys, '_MEIPASS', BASE)                     # 打包内资源
else:
    BASE = os.path.dirname(os.path.abspath(__file__))
    _RES = BASE
TPL = os.path.join(_RES, 'template.html')
MIME = {'.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
        '.webp': 'image/webp', '.gif': 'image/gif', '.bmp': 'image/bmp'}
CANDIDATES = [
    r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
    r'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
    r'C:\Program Files\Google\Chrome\Application\chrome.exe',
    r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
    # 360 极速浏览器（Chromium 内核，主程序 360chrome.exe，机器级与用户级安装位）
    r'C:\Program Files (x86)\360\360chrome\Chrome\Application\360chrome.exe',
    r'C:\Program Files\360\360chrome\Chrome\Application\360chrome.exe',
    r'%LOCALAPPDATA%\360Chrome\Chrome\Application\360chrome.exe',
    # 内网 Win7 测试机实际安装位（该机浏览器装在 E 盘自定义目录）
    r'E:\Chrome\Chrome\App\chrome.exe',
    # 360 极速 X 不再探测：其启动器丢弃 --headless（弹可见窗口、不写截图），选中必静默失败
    '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome',
    '/usr/bin/microsoft-edge', '/usr/bin/google-chrome-stable',
    '/opt/apps/chromium-browser/chromium-browser',
]
# which 查找时顺带覆盖加入 PATH 的 360 浏览器（不含 360ChromeX，同 CANDIDATES 理由）
WHICH_NAMES = ('msedge', 'chrome', 'chromium', 'chromium-browser', 'google-chrome',
               'microsoft-edge', '360chrome')


def find_browser(which='auto'):
    if which and which not in ('auto', 'edge', 'chrome'):
        return which
    # 服务器部署可通过环境变量指定浏览器（如 chrome-headless-shell 的绝对路径）
    envb = os.environ.get('POSTER_BROWSER')
    if envb:
        envb = os.path.expandvars(envb)
        if os.path.exists(envb):
            return envb
        raise RuntimeError('POSTER_BROWSER 指定的浏览器不存在: %s' % envb)
    order = CANDIDATES
    if which == 'edge':
        order = [p for p in CANDIDATES if 'msedge' in p] + [p for p in CANDIDATES if 'chrome' in p]
    elif which == 'chrome':
        order = [p for p in CANDIDATES if 'chrome' in p] + [p for p in CANDIDATES if 'msedge' in p]
    for p in order:
        pe = os.path.expandvars(p)
        if os.path.exists(pe):
            return pe
    for n in WHICH_NAMES:
        p = shutil.which(n)
        if p:
            return p
    raise RuntimeError('未找到 Edge/Chrome，请用 --browser 指定可执行文件路径')


def inline_img(p):
    """本地图片路径 -> data URL"""
    if not p or not isinstance(p, str):
        return p
    if p.startswith('data:'):
        return p
    if os.path.exists(p):
        ext = os.path.splitext(p)[1].lower()
        mime = MIME.get(ext, 'image/png')
        with open(p, 'rb') as f:
            return 'data:%s;base64,%s' % (mime, base64.b64encode(f.read()).decode('ascii'))
    return p


def prepare(data):
    for k in ('img',):
        if k in data:
            data[k] = inline_img(data[k])
    for b in data.get('blocks') or []:
        if isinstance(b, dict) and b.get('img'):
            b['img'] = inline_img(b['img'])
    return data


def png_size(path):
    with open(path, 'rb') as f:
        head = f.read(33)
    if head[:8] != b'\x89PNG\r\n\x1a\n':
        return None
    w = int.from_bytes(head[16:20], 'big')
    h = int.from_bytes(head[20:24], 'big')
    return w, h


def render(data, out, scale=2, browser='auto', dpi=150):
    data = prepare(data)
    W = int((data.get('spec') or {}).get('w') or 1080)
    H = int((data.get('spec') or {}).get('h') or 1620)
    out = os.path.abspath(out)
    # 输出格式按扩展名判定：.jpg/.jpeg -> 转 JPG（内嵌 dpi 元数据，供打印按物理尺寸出图）
    fmt = 'jpg' if os.path.splitext(out)[1].lower() in ('.jpg', '.jpeg') else 'png'
    if fmt == 'jpg' and Image is None:
        fmt = 'png'  # 无 Pillow：回退 PNG（文件名同步改为 .png，结果里带 fmt 供调用方识别）
        out = os.path.splitext(out)[0] + '.png'
    with open(TPL, 'r', encoding='utf-8') as f:
        html = f.read()
    payload = json.dumps(data, ensure_ascii=False)
    html = html.replace('<div id="out"></div>',
                        '<div id="out"></div><script>window.__DATA__=%s;</script>' % payload, 1)
    tmp = tempfile.mkdtemp(prefix='poster_render_')
    page = os.path.join(tmp, 'page.html')
    with open(page, 'w', encoding='utf-8') as f:
        f.write(html)
    # 截图先落临时文件（Edge --screenshot 只出 PNG），再按目标格式交付：
    # JPG 由 Pillow 转换并写入 dpi 元数据；PNG 直接改名移动。
    # 截图前先删掉同名旧文件：否则截图失败时 os.path.exists(out) 仍为真，
    # 会被误判为“渲染成功”，把上一次的旧图当成本次结果返回（内容/风格不一致）。
    if os.path.exists(out):
        try:
            os.remove(out)
        except OSError:
            pass
    outdir = os.path.dirname(out)
    if outdir and not os.path.isdir(outdir):
        os.makedirs(outdir)
    # 每次渲染使用独立的临时 profile，两遍渲染也各用各的：
    # 避免不同内核（360 系 / Chrome）共用同一 profile 目录互相污染，
    # 也避免上一次进程残留的 singleton 锁导致下一次白屏或超时。
    prof1 = os.path.join(tmp, '_p1')
    os.makedirs(prof1)
    exe = find_browser(browser)
    url = 'file:///' + page.replace('\\', '/')
    common = ['--headless', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
              '--disable-extensions', '--disable-background-networking',
              '--disable-sync', '--no-first-run', '--no-default-browser-check',
              '--force-device-scale-factor=%s' % scale,
              # 老版无头（Chrome 109 等）在 JS 动态生成 DOM 时，
              # 常在合成帧提交前就截图，导致导出纯白图；强制等所有合成阶段完成。
              '--run-all-compositor-stages-before-draw']
    # 第一遍：测量自适应高度（模板 JS 把最终高度写入 document.title 的 "PH:xxxx"）
    cmd1 = [exe] + common + ['--user-data-dir=' + prof1,
            '--window-size=%d,%d' % (W, H),
            '--virtual-time-budget=9000', '--dump-dom', url]
    try:
        dom = subprocess.run(cmd1, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
                             timeout=120).stdout.decode('utf-8', 'ignore')
        m = re.search(r'<title>PH:(\d+)</title>', dom)
        if m:
            H = max(H, int(m.group(1)))
    except Exception:
        pass  # 测量失败则按 payload 声明的高度渲染
    # ---- 分段截图 ----
    # 单张大画布（如 scale=5 的 5000×12925）在 virtual-time-budget 内合成常不完整：
    # Chromium 只画完顶部，下半截是纯背景色；实测加大预算仍会偶发失败（非单调），
    # 因此改为按高度分段截图（每段 ≤ CHUNK_MAX_DEV 设备像素），再用 Pillow 垂直拼接。
    CHUNK_MAX_DEV = 5000
    dev_h = int(round(H * scale))
    chunks = []
    if Image is not None and dev_h > CHUNK_MAX_DEV:
        ch_css = max(120, int(CHUNK_MAX_DEV // scale))
        y = 0
        while y < H:
            chunks.append((y, min(ch_css, H - y)))
            y += ch_css
    if not chunks:
        chunks = [(0, H)]  # 无需分段（常见 scale=2 竖版走这里，行为与原来一致）
    # 虚拟时间预算随倍率放大（配合分段双保险；9000 在 5 倍下不足以完成合成）
    budget = max(9000, int(6000 * scale))
    DW, DH = int(round(W * scale)), int(round(H * scale))
    parts = []
    ok = True
    err = b''
    t0 = time.time()
    for ci in range(len(chunks)):
        y0, ch = chunks[ci]
        cpage = page
        if y0 > 0:
            # 第 2 段起：整页上移 y0，让该段落在视口内（整数 px，拼接无缝隙）
            cpage = os.path.join(tmp, 'chunk_%02d.html' % ci)
            with open(cpage, 'w', encoding='utf-8') as f:
                f.write(html.replace(
                    '</head>',
                    '<style>#out{transform:translateY(-%dpx)}</style></head>' % y0, 1))
        shot = os.path.join(tmp, 'chunk_%02d.png' % ci)
        profc = os.path.join(tmp, '_pc%d' % ci)
        os.makedirs(profc)
        cmd = [exe] + common + ['--user-data-dir=' + profc,
               '--window-size=%d,%d' % (W, ch),
               '--virtual-time-budget=%d' % budget,
               '--screenshot=' + shot, 'file:///' + cpage.replace('\\', '/')]
        p = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, timeout=180)
        if p.stderr:
            err = p.stderr
        # Chrome 主进程退出时，截图文件可能仍在异步落盘（Win7 上尤其明显），
        # 立即判断 getsize 会得到 0/不存在 → 误判为失败。这里轮询等待最多 5 秒。
        got = False
        for _ in range(50):
            if os.path.exists(shot) and os.path.getsize(shot) > 1000:
                got = True
                break
            time.sleep(0.1)
        if not got:
            ok = False
            break
        parts.append((y0, ch, shot))
    cost = time.time() - t0
    size = None
    if ok:
        try:
            if len(parts) == 1 and fmt == 'png':
                # 单段 PNG：直接交付，保持原有行为（无损、不做像素搬运）
                try:
                    shutil.move(parts[0][2], out)
                except OSError:
                    shutil.copyfile(parts[0][2], out)
                size = png_size(out)
            else:
                # 分段拼接：按整数设备像素逐段粘贴，不缩放、不重采样，无接缝
                base = Image.open(parts[0][2])
                mode = 'RGB' if fmt == 'jpg' else (
                    'RGBA' if base.mode in ('RGBA', 'LA', 'P') else base.mode)
                canvas = Image.new(mode, (DW, DH))
                for y0, ch, sp in parts:
                    tile = Image.open(sp)
                    if tile.mode != mode:
                        tile = tile.convert(mode)
                    canvas.paste(tile, (0, int(round(y0 * scale))))
                if fmt == 'jpg':
                    if ImageFilter is not None:
                        # 轻度锐化：恢复 JPEG 编码造成的边缘软化（实测文字区边缘强度
                        # 0.83 → 1.49，优于无损 PNG 的 1.27），radius 1.2 在 5000px
                        # 宽输出上肉眼不可察觉光晕
                        canvas = canvas.filter(
                            ImageFilter.UnsharpMask(radius=1.2, percent=50, threshold=2))
                    # quality 95 + subsampling=0（4:4:4）：去掉 4:2:0 色度降采样，
                    # 彩色文字/色块边缘不再发虚（实测边缘强度 0.83 → 1.20，接近无损）
                    # dpi 元数据供打印端按物理尺寸（如易拉宝 80×200cm @150dpi）出图
                    canvas.save(out, 'JPEG', quality=95, subsampling=0, dpi=(dpi, dpi))
                else:
                    canvas.save(out, 'PNG')
                size = canvas.size
        except Exception:
            ok = False
    if ok and not size:
        ok = False
    res = {'ok': ok, 'out': out, 'fmt': fmt, 'browser': exe, 'seconds': round(cost, 2),
           'size': size, 'H': H, 'dpi': (dpi if fmt == 'jpg' else None),
           'chunks': len(parts)}
    if not ok:
        res['stderr'] = (err or b'').decode('utf-8', 'ignore')[-2000:] or 'capture failed'
    shutil.rmtree(tmp, ignore_errors=True)
    return res


def main():
    args = [a for a in sys.argv[1:]]
    scale = 2
    browser = 'auto'
    rest = []
    i = 0
    while i < len(args):
        if args[i] == '--scale':
            scale = float(args[i + 1]); i += 2
        elif args[i] == '--browser':
            browser = args[i + 1]; i += 2
        else:
            rest.append(args[i]); i += 1
    if len(rest) < 2:
        print(__doc__)
        return 2
    with open(rest[0], 'r', encoding='utf-8-sig') as f:
        data = json.load(f)
    res = render(data, rest[1], scale=scale, browser=browser)
    print(json.dumps(res, ensure_ascii=False, indent=1))
    return 0 if res['ok'] else 1


if __name__ == '__main__':
    sys.exit(main())
