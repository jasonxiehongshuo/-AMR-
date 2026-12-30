# 协同上料仿真操作站 · #20

双击 index.html 即可离线打开。请保留同目录的 station.css 和 station.js。运行页面无需安装 Node 或启动服务器。

1. 确认仿真标识、AMR-01 在 A 位、托盘一件、输送线空闲、两臂已退出、计数为零。
2. 点击「载入 B 位样例」，核对图中车辆及方块移动至 B 位，状态栏显示 B 位已对接，计数为演示值 2 轮。
3. 点击「重置场景」，确认车和方块回到 A 位，计数归零。样例只演示状态切换，未执行实际循环。

## 验收记录

本机使用 Node.js 24、Chrome 进行验证。开发测试时在项目根目录依次运行：

    npm ci
    npm run typecheck
    npm test

默认使用已安装的 Chrome。使用 Edge 时，在 PowerShell 中先运行 `$env:BROWSER_CHANNEL = 'msedge'`。

启动、样例切换和重置验证通过。浏览器自动化从导航前记录请求，仅观察到 index.html、station.css、station.js 三个本地资源。外部请求、WebSocket、串口、USB、HID、蓝牙、MIDI 接口访问及页面脚本异常均为零。页面策略禁止网络连接，操作只改变当前页面显示。记录范围为本次页面操作，不含系统其他进程。
