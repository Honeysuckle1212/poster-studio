# -*- mode: python ; coding: utf-8 -*-
# Win7 专用打包配置：必须用 Python 3.8.10 + PyInstaller 5.13.2 构建
# （Python 3.9+ 不支持 Win7；PyInstaller 6.x 的 bootloader 亦不再保证 Win7 兼容）
import os

HERE = os.path.dirname(os.path.abspath(SPEC))
RENDER = os.path.dirname(HERE)

a = Analysis(
    [os.path.join(RENDER, 'server.py')],
    pathex=[RENDER],
    binaries=[],
    datas=[(os.path.join(RENDER, 'template.html'), '.')],
    hiddenimports=[],
    hookspath=[],
    hooksconfig={},
    runtime_hooks=[],
    excludes=[],
    noarchive=False,
)
pyz = PYZ(a.pure)

exe = EXE(
    pyz,
    a.scripts,
    a.binaries,
    a.datas,
    [],
    name='poster-render-win7',
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=False,
    upx_exclude=[],
    runtime_tmpdir=None,
    console=True,
    disable_windowed_traceback=False,
    argv_emulation=False,
    target_arch=None,
    codesign_identity=None,
    entitlements_file=None,
)
