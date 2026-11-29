@echo off
chcp 65001 >nul
title 心动工作点 - 序章 Demo 本地启动器
echo ====================================================
echo   《心动工作点：从入门到芯片冒烟》序章试玩版
echo ====================================================
echo.
where python >nul 2>nul
if %errorlevel%==0 (
  echo 正在启动本地静态服务 http://127.0.0.1:8765 ...
  echo 关闭本窗口即可停止服务。
  echo.
  start "" http://127.0.0.1:8765
  python -m http.server 8765 --bind 127.0.0.1 --directory "%~dp0demo"
) else (
  echo 未检测到 Python，直接用默认浏览器打开 demo\index.html ...
  start "" "%~dp0demo\index.html"
)
