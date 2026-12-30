# -*- coding: utf-8 -*-
"""通知海报 · 渲染服务（本地离线 / 服务器同源部署）

启动:
  py -3 server.py                        # 默认 http://127.0.0.1:8787（本地）
  py -3 server.py 8787
  POSTER_HOST=0.0.0.0 py -3 server.py    # 服务器部署：监听所有网卡

环境变量:
  POSTER_HOST             监听地址，默认 127.0.0.1；服务器部署设为 0.0.0.0
  POSTER_PORT             监听端口，默认 8787（命令行参数优先）
  POSTER_MAX_CONCURRENT   同时渲染任务上限，默认 2（scale 5 大图很吃内存）

接口:
  GET  /                  编辑器页面（同源部署；仅暴露 html + css/ + js/）
  GET  /health            -> {"ok":true}
  POST /render            -> PNG/JPG 二进制
       body: {"data":{...海报数据...},"scale":2,"fmt":"png|jpg","dpi":150}
       scale 上限 5 倍（易拉宝 80×200cm @150dpi 需 5000×12500px = scale 5）；
       fmt=jpg 时由 Pillow 转换并内嵌 dpi 元数据（默认 150，Pillow 缺失自动回退 PNG）
本地 file:// 页面与同源页面均可调用（CORS 仅放行 file:// 与同源）。
"""
import json, os, sys, threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse, unquote

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import render as R

PORT = int(os.environ.get('POSTER_PORT') or 8787)
HOST = os.environ.get('POSTER_HOST') or '127.0.0.1'
# 打包成 exe 后，输出目录放在 exe 旁边
BASE = os.path.dirname(os.path.abspath(sys.executable)) if getattr(sys, 'frozen', False) \
    else os.path.dirname(os.path.abspath(__file__))
# 同源部署时的网页根目录：render 目录的上一级（html/css/js 所在）
WEB_ROOT = os.path.dirname(BASE)
HTML_NAME = '通知海报工坊.html'
OUTDIR = os.path.join(BASE, '_out')
_lock = threading.Lock()
_seq = [0]
# 并发渲染上限：避免多人同时导出 scale 5 大图把内存打满
_render_sem = threading.Semaphore(max(1, int(os.environ.get('POSTER_MAX_CONCURRENT') or 2)))

STATIC_MIME = {
    '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8', '.png': 'image/png',
    '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
    '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
}


def static_file(path):
    """同源静态文件：仅允许编辑器页面与 css/、js/，避免暴露 render 源码与 _out"""
    p = unquote(path or '/')
    if p in ('/', '/index.html'):
        p = '/' + HTML_NAME
    rel = p.lstrip('/')
    if rel != HTML_NAME and not (rel.startswith('css/') or rel.startswith('js/')):
        return None
    root = os.path.realpath(WEB_ROOT)
    full = os.path.realpath(os.path.join(root, *rel.split('/')))
    ok = (full == os.path.join(root, HTML_NAME) or
          full.startswith(os.path.join(root, 'css') + os.sep) or
          full.startswith(os.path.join(root, 'js') + os.sep))
    return full if (ok and os.path.isfile(full)) else None


class H(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def log_message(self, fmt, *args):
        pass

    def handle_one_request(self):
        """浏览器关闭空闲连接时不打印异常堆栈"""
        try:
            BaseHTTPRequestHandler.handle_one_request(self)
        except (ConnectionResetError, ConnectionAbortedError, BrokenPipeError):
            self.close_connection = True

    def _cors(self):
        # 只放行本地 file://（Origin: null）与同源页面，避免任意外部网页跨域调用
        o = self.headers.get('Origin')
        if o:
            host = self.headers.get('Host') or ''
            if o == 'null' or o.startswith('file://') or o.endswith('//' + host):
                self.send_header('Access-Control-Allow-Origin', o)
                self.send_header('Vary', 'Origin')
        self.send_header('Access-Control-Allow-Methods', 'POST, GET, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Access-Control-Max-Age', '86400')

    def _json(self, code, obj):
        b = json.dumps(obj, ensure_ascii=False).encode('utf-8')
        self.send_response(code)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(b)))
        self._cors()
        self.end_headers()
        self.wfile.write(b)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header('Content-Length', '0')
        self._cors()
        self.end_headers()

    def do_GET(self):
        p = urlparse(self.path).path
        if p == '/health':
            self._json(200, {'ok': True, 'service': 'poster-render', 'port': PORT})
        elif p == '/render':
            self._json(405, {'ok': False, 'error': 'use POST'})
        else:
            full = static_file(p)
            if not full:
                self._json(404, {'ok': False, 'error': 'not found'})
                return
            with open(full, 'rb') as f:
                buf = f.read()
            ext = os.path.splitext(full)[1].lower()
            self.send_response(200)
            self.send_header('Content-Type', STATIC_MIME.get(ext, 'application/octet-stream'))
            self.send_header('Content-Length', str(len(buf)))
            self.send_header('Cache-Control', 'no-cache')
            self.end_headers()
            self.wfile.write(buf)

    def do_POST(self):
        p = urlparse(self.path).path
        if p != '/render':
            self._json(404, {'ok': False, 'error': 'not found'})
            return
        try:
            n = int(self.headers.get('Content-Length') or 0)
            if n <= 0:
                raise ValueError('empty body')
            # 请求体上限 40MB：防止误传超大 JSON / 本地页面恶意刷服务
            if n > 40 * 1024 * 1024:
                raise ValueError('payload too large')
            body = json.loads(self.rfile.read(n).decode('utf-8'))
        except Exception as e:
            self._json(400, {'ok': False, 'error': 'bad json: %s' % e})
            return
        data = body.get('data') or {}
        if not isinstance(data, dict):
            self._json(400, {'ok': False, 'error': 'data must be an object'})
            return
        # scale 限制在 1—5 倍：易拉宝 80×200cm @150dpi 需 4.72 倍，取 5 倍（5000×12500px）
        try:
            scale = float(body.get('scale') or 2)
        except (TypeError, ValueError):
            scale = 2
        scale = max(1.0, min(5.0, scale))
        if scale == int(scale):
            scale = int(scale)
        # 输出格式与 dpi 元数据（仅 JPG 用）：png 默认；jpg 供打印（内嵌 dpi，默认 150）
        fmt = str(body.get('fmt') or 'png').lower()
        if fmt not in ('png', 'jpg', 'jpeg'):
            fmt = 'png'
        try:
            dpi = int(body.get('dpi') or 150)
        except (TypeError, ValueError):
            dpi = 150
        dpi = max(72, min(600, dpi))
        with _lock:
            _seq[0] += 1
            name = 'shot_%04d.%s' % (_seq[0], 'jpg' if fmt in ('jpg', 'jpeg') else 'png')
        out = os.path.join(OUTDIR, name)
        with _render_sem:
            try:
                res = R.render(data, out, scale=scale, browser=body.get('browser') or 'auto', dpi=dpi)
            except Exception as e:
                print('[render] 异常:', repr(e))
                self._json(500, {'ok': False, 'error': str(e)})
                return
        if not res.get('ok'):
            print('[render] 失败:', res.get('browser'), (res.get('stderr') or '')[-500:])
            self._json(500, {'ok': False, 'error': res.get('stderr') or 'render failed'})
            return
        # Pillow 缺失时 render 会回退 PNG（res['out'] 同步改为 .png），按实际格式返回
        out = res.get('out') or out
        isjpg = res.get('fmt') == 'jpg'
        with open(out, 'rb') as f:
            buf = f.read()
        self.send_response(200)
        self.send_header('Content-Type', 'image/jpeg' if isjpg else 'image/png')
        self.send_header('Content-Length', str(len(buf)))
        self.send_header('X-Render-Size', '%dx%d' % (res['size'][0], res['size'][1]))
        self.send_header('X-Render-Fmt', 'jpg' if isjpg else 'png')
        self.send_header('Cache-Control', 'no-store')
        self._cors()
        self.end_headers()
        self.wfile.write(buf)


def main():
    global PORT
    if len(sys.argv) > 1:
        PORT = int(sys.argv[1])
    if not os.path.isdir(OUTDIR):
        os.makedirs(OUTDIR)
    srv = ThreadingHTTPServer((HOST, PORT), H)
    shown = '127.0.0.1' if HOST in ('0.0.0.0', '::') else HOST
    print('通知海报 · 渲染服务已启动: http://%s:%d' % (shown, PORT))
    print('编辑器地址: http://%s:%d/（同源部署可直接打开；本地版也可双击 html 打开）' % (shown, PORT))
    print('保持本窗口打开；Ctrl+C 退出。')
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    main()
