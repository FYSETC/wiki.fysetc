---
id: esp32-c3-touch-lcd-1-28-16-bambuhelper
title: BambuHelper 配置与使用指南
slug: /modules/esp32-c3-touch-lcd-1-28-16/bambuhelper
sidebar_position: 2
description: "ESP32-C3-Touch-LCD-1.28-16 上 BambuHelper 固件的配网、打印机接入与日常使用。"
---

# BambuHelper 配置与使用指南

[BambuHelper](https://github.com/Keralots/BambuHelper) 是面向拓竹（Bambu Lab）打印机的桌面状态监视固件，支持 Wi-Fi 配网、Web 配置、OTA 更新与多打印机管理。请先按主说明书[软件指南](./index.md#ch-5)烧录仓库提供的 BambuHelper 固件，再按本文完成配网并接入打印机。

## 1. 配网与接入拓竹打印机 {#bh-1}

以下步骤对应项目仓库 `software/Safety Guide/README.md` 中的图示。

### 1.1 连接配置热点

首次启动或清除配置后，屏幕会创建一个名为 **BambuHelper-xxxx** 的 Wi-Fi 热点（`xxxx` 为设备 ID）。用手机或电脑搜索并连接该热点，密码：

```text
bambu1234
```

![](/images/esp32-c3-touch-lcd-1-28-16-1796440905027.png)

![](/images/esp32-c3-touch-lcd-1-28-16-1796441106678.png)

### 1.2 填写家用 Wi-Fi

打开浏览器访问：

```text
192.168.4.1
```

在页面中填入你的 Wi-Fi 名称（SSID）与密码，点击 **Save WiFi & Restart**。设备会重启并尝试连接你的网络。

![](/images/esp32-c3-touch-lcd-1-28-16-1796441444847.png)

![](/images/esp32-c3-touch-lcd-1-28-16-1796441589162.png)

### 1.3 进入设备配置页

重启后，在路由器管理页或手机 App 中找到设备获得的 IP（示例中为 `192.168.0.xxx`），用浏览器打开该地址进入设置页面。

![](/images/esp32-c3-touch-lcd-1-28-16-1796441743601.png)

![](/images/esp32-c3-touch-lcd-1-28-16-1796441793437.png)

### 1.4 接入拓竹打印机

在设置页填写以下信息，然后点击 **Save Printer Settings**：

- 设备名称（便于识别）
- 打印机 IP 地址
- 打印机序列号（Serial Number）
- LAN Access Code（在拓竹打印机的 LAN / 开发者模式设置中生成）

![](/images/esp32-c3-touch-lcd-1-28-16-1796442232137.png)

保存后显示连接成功并返回状态界面：

![](/images/esp32-c3-touch-lcd-1-28-16-1796442405164.png)

待机与打印中的显示效果：

![](/images/esp32-c3-touch-lcd-1-28-16-1796449030730.png)

![](/images/esp32-c3-touch-lcd-1-28-16-1796449003811.png)

切换打印机时，点击 **Clear Printer**，清空后重新填写上述四项参数并保存：

![](/images/esp32-c3-touch-lcd-1-28-16-1796449455182.png)

## 2. 日常使用与维护 {#bh-2}

- **查看状态**：正常联网后，屏幕循环显示温度、进度、剩余时间、AMS 与 HMS 等信息。
- **重启 / 恢复出厂**：短按 RESET 重启；如需清除配置，可在 Web 配置页的 `WiFi & System` 中使用重置功能。
- **固件更新**：在设备 IP 对应的 Web 页进入 `WiFi & System → Firmware update`，可检查更新或上传 `*-ota.bin`。
- **拔插屏幕**：先断电再拔排线或端子；FPC 座需先掀盖再取排线。
- **安全提醒**：监控打印机时应以打印机本体和切片软件状态为准，不要把本屏作为唯一的安全联锁。

## 3. 许可与署名 {#bh-3}

- [BambuHelper](https://github.com/Keralots/BambuHelper) 上游采用 **MIT 许可**；引用、修改或分发时应保留原许可声明，并注明来源与修改点。
- 产品仓库目前没有单独的 LICENSE 文件；BambuHelper 的 MIT 声明仍需保留。
