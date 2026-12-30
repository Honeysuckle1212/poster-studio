# 通知海报工坊 - Win7 部署包一键打包脚本
# 用法：双击同目录下的 一键打包.bat，或在 PowerShell 中执行本脚本
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$stage = Join-Path $root '_staging_pkg'
$zip   = Join-Path $root '通知海报工坊-Win7测试包_20261114.zip'

Write-Host "=== 通知海报工坊 Win7 打包 ===" -ForegroundColor Cyan
Write-Host "项目目录: $root"

# 清理旧产物
if (Test-Path $stage) { Remove-Item $stage -Recurse -Force }
if (Test-Path $zip)   { Remove-Item $zip -Force }

# 建 staging 结构
New-Item -ItemType Directory -Path (Join-Path $stage 'css')   -Force | Out-Null
New-Item -ItemType Directory -Path (Join-Path $stage 'js')    -Force | Out-Null
New-Item -ItemType Directory -Path (Join-Path $stage 'render') -Force | Out-Null

# 复制清单（缺失会直接报错停下）
Copy-Item (Join-Path $root '通知海报工坊.html')   $stage
Copy-Item (Join-Path $root '部署说明-Win7.md')    $stage
Copy-Item (Join-Path $root 'css\app.css')         (Join-Path $stage 'css')
Copy-Item (Join-Path $root 'js\*.js')             (Join-Path $stage 'js')
Copy-Item (Join-Path $root 'render\server.py')            (Join-Path $stage 'render')
Copy-Item (Join-Path $root 'render\render.py')            (Join-Path $stage 'render')
Copy-Item (Join-Path $root 'render\template.html')        (Join-Path $stage 'render')
Copy-Item (Join-Path $root 'render\启动渲染服务.bat')     (Join-Path $stage 'render')
Copy-Item (Join-Path $root 'render\poster-render.exe')    (Join-Path $stage 'render')

# 打 zip
Compress-Archive -Path (Join-Path $stage '*') -DestinationPath $zip

# 清理 staging
Remove-Item $stage -Recurse -Force

# 验证输出
if (-not (Test-Path $zip)) { throw "zip 未生成！" }
$size = '{0:N1} KB' -f ((Get-Item $zip).Length / 1KB)
Write-Host ""
Write-Host "打包完成: $zip  ($size)" -ForegroundColor Green
Write-Host ""
Write-Host "--- zip 内容清单 ---"
Add-Type -AssemblyName System.IO.Compression.FileSystem
$archive = [System.IO.Compression.ZipFile]::OpenRead($zip)
$archive.Entries | ForEach-Object { Write-Host ("  {0}  ({1:N0} B)" -f $_.FullName, $_.Length) }
$archive.Dispose()
Write-Host ""
Write-Host "内网导入提醒: 整体替换旧部署目录, 浏览器 Ctrl+F5 强制刷新缓存。" -ForegroundColor Yellow
Read-Host "按回车退出"
