---
id: esp32-c3-touch-lcd-1-28-16
title: ESP32-C3-Touch-LCD-1.28-16 使用说明书
slug: /modules/esp32-c3-touch-lcd-1-28-16
sidebar_position: 1
description: "FYSETC ESP32-C3-Touch-LCD-1.28-16 圆形触摸显示屏开发板使用说明书，覆盖产品简介、主要特性、典型应用、硬件、软件、使用示例与常见问题。"
---

# ESP32-C3-Touch-LCD-1.28-16 使用说明书

## 1. 产品简介 {#ch-1}

ESP32-C3-Touch-LCD-1.28-16 是 FYSETC 推出的圆形触摸显示屏开发板，基于乐鑫 ESP32-C3（RISC-V，2.4 GHz Wi-Fi / BLE），板载 1.28 英寸圆形触摸 LCD、16 MB SPI Flash 与温湿度传感器，并通过 GH1.25 端子引出 I2C、UART、ADC 与 USB 信号。

它既可以作为拓竹（Bambu Lab）打印机的桌面状态监视器，也可以由开发者当作通用 ESP32-C3 触控 HMI 使用：连接传感器、做触摸仪表盘、控制耗材干燥箱或空气净化器，等等。

| 背面（PCB） | 正面（未点亮） | BambuHelper 工作界面 |
| --- | --- | --- |
| ![](/images/esp32-c3-touch-lcd-1-28-16-BOT.jpg) | ![](/images/esp32-c3-touch-lcd-1-28-16-TOP.jpg) | ![](/images/esp32-c3-touch-lcd-1-28-16-bambuhelper.jpg) |

**版本信息**：当前板卡版本为 **V1.1**，购买或报修时请以此区分硬件版本。

**资料与仓库**

- 硬件 / 示例仓库：<https://github.com/FYSETC/ESP32-C3-Touch-LCD-1.28-16>
- Wiki 文档：<https://fysetc.github.io/wiki.fysetc/zh-Hans/docs/modules/esp32-c3-touch-lcd-1-28-16/>
- MOD 结构件：仓库 `hardware/MOD/Table Top/` 目录提供 `Circular Backplate.STL`、`Circular Base.STL`。

## 2. 主要特性 {#ch-2}

- **主控**：ESP32-C3，支持 Wi-Fi 与 Bluetooth LE。
- **大容量 Flash**：主控为 ESP32-C3FH4，另接外置 W25Q128JVSIQ，容量 128 Mbit = 16 MB，比常见 4 MB 开发板有更多空间存放图片、字库和多页面 UI。
- **显示屏**：1.28 英寸圆形触摸 LCD（GC9A01 + CST816D）。
- **板载传感器**：SHT40-N-NF 温湿度传感器，与对外 I2C 接口共用总线。
- **多种接口**：USB Type-C（5 V 供电、原生 USB 通信与烧录）、GH1.25 4P USB 端子、GH1.25 4P I2C 端子、GH1.25 4P UART 端子、GH1.25 2P ADC 端子。
- **按键**：BOOT（下载模式）与 RESET（复位）各一个。
- **无线**：板载加高天线。
- **供电**：USB Type-C 5 V 或 GH1.25 USB 端子 5 V 输入。
- **机械**：圆形 PCB，4 个 M2 螺母柱，间距 16 × 24 mm。

## 3. 典型应用 {#ch-3}

- 拓竹打印机桌面监视器：显示喷嘴 / 热床温度、打印进度、剩余时间、AMS 状态与 HMS 报警。
- USB 屏幕：通过 USB 端子或 Type-C 做串口屏 / 触摸 HMI。
- 触摸仪表盘：通过 I2C 或 UART 接各类传感器，显示自定义界面。
- 3D 打印耗材干燥箱控制器、空气净化控制器等小型物联网控制项目。

## 4. 硬件指南 {#ch-4}

### 4.1 硬件规格与操作限制

| 项目 | 规格 / 限制 |
| ---- | ----------- |
| 输入电压 | 5 V，来自 USB Type-C 或 GH1.25 4P USB 端子（二选一，不要同时接入两路 5 V） |
| 逻辑电平 | 各扩展端子信号均为 3.3 V 逻辑，不可接 5 V 或更高电压 |
| 板载 Flash | 16 MB（128 Mbit） |
| 显示屏 | 1.28 英寸圆形触摸 LCD，GC9A01 + CST816D |
| 板载传感器 | SHT40-N-NF 温湿度传感器，与对外 I2C 共用总线 |
| 安装孔 | 4 × M2 螺母柱，间距 16 × 24 mm |

上电后电源指示灯点亮，屏幕随后亮起；若屏幕无显示，先检查 5 V 供电与 USB 数据线。

### 4.2 接口一览

| 接口 | 用途 | 注意事项 |
| ---- | ---- | -------- |
| USB Type-C | 5 V 供电、USB 通信与固件烧录 | 请使用支持数据传输的 USB 线 |
| GH1.25 4P USB 端子 | 5 V 输入 / USB 通信 | 可与 Type-C 二选一供电，注意 GND 位置避免反接 |
| GH1.25 4P I2C 端子 | 外接 I2C 传感器，也可当普通 IO 使用 | 与板载温湿度传感器、触摸屏共用总线，注意地址冲突与总线负载 |
| GH1.25 4P UART 端子 | 接串口传感器、串口屏，或作普通 IO | 3.3 V 逻辑电平 |
| GH1.25 2P ADC 端子 | 模拟量输入，例如 NTC 测温 | 与板载状态灯共用引脚并带板上阻容滤波，适合慢速采样，不宜用于高速或精密 ADC |


### 4.2.1 端子脚位

以插座丝印或原理图为准，从 1 脚数起。UART、I2C、ADC 的信号脚是 3.3 V；USB 端子的 4 脚是 5 V。

| 端子 | 1 | 2 | 3 | 4 |
| ---- | - | - | - | - |
| GH1.25 4P UART | GND | RXD（GPIO20，板子接收） | TXD（GPIO21，板子发送） | 3V3 |
| GH1.25 4P I2C | GND | SCL（GPIO9） | SDA（GPIO8） | 3V3 |
| GH1.25 4P USB | GND | D+（GPIO19） | D-（GPIO18） | 5V |
| GH1.25 2P ADC | IO0 | GND |  |  |

屏幕、触摸和状态灯：

| 功能 | GPIO |
| ---- | ---- |
| LCD SCK / MOSI / CS / DC / RST / BL | 4 / 6 / 7 / 2 / 3 / 5 |
| 触摸 SDA / SCL / RST / INT | 8 / 9 / 1 / 10 |
| SHT40 | 与触摸共用 SDA=8、SCL=9，地址 0x44 |
| WS2812 状态灯 | GPIO0，和 ADC 端子共用 |
| BOOT | GPIO9，也是 I2C SCL |
| USB D- / D+ | GPIO18 / GPIO19 |

外接串口设备时，设备的 RX 接板子 TXD，设备的 TX 接板子 RXD。USB 端子的 D+ / D- 与 Type-C 是同一组 USB 信号；电脑占用 USB 时，不要再把这两脚当普通 IO。

### 4.3 按键

- **BOOT**：进入下载模式使用；设备运行时按住会把 I2C 总线拉低，导致温湿度读数与触控异常，因此正常工作时请勿按住。
- **RESET**：短按重启设备。

### 4.4 机械与装配

- 圆形 PCB，板载 4 个 M2 螺母柱，间距 16 × 24 mm；使用 M2 螺钉固定时避免过拧。
- 仓库 `hardware/MOD/Table Top/` 提供圆形背板与底座 STL，可作为桌面支架选配；基本安装无需额外打印夹具。
- 插拔屏幕排线或 GH1.25 端子前请先断电；屏幕 FPC 座为翻盖式，需先掀起翻盖、插入排线并居中后再压下锁定。
- 焊接或维修屏幕座、Type-C 座时注意温度，避免焊盘脱落。

> **安全提示**
>
> - 只使用 5 V / 合规 USB 电源供电，不要将 5 V 或更高电压接到 I2C / UART / ADC 信号端。
> - 插拔 GH1.25 端子前先断电，确认引脚顺序，避免反接。
> - 用于监控打印机时，应以打印机本体和切片软件的状态为准；本屏以展示用途为主，不要依赖它作为唯一的安全联锁。

### 4.5 设计文件与附件

以下资料可在项目仓库获取：

- 3D 模型（STEP）与板卡外形尺寸
- 原理图与 PCB 图
- 桌面支架 STL：`hardware/MOD/Table Top/Circular Backplate.STL`、`hardware/MOD/Table Top/Circular Base.STL`
- 安装与配网图示：`software/Safety Guide/README.md`

仓库地址：<https://github.com/FYSETC/ESP32-C3-Touch-LCD-1.28-16>

## 5. 软件指南 {#ch-5}

### 5.1 所需工具

- **烧录现成固件**：优先使用产品仓库提供的 Windows 一键烧录 `flash.bat`。也可以用 `esptool` 手动写入。BambuHelper 网页烧录器目前还没有本板。
- **从源码编译**：PlatformIO（建议配合 VS Code / PIO Core）。
- **串口监视波特率**：115200。

### 5.2 进入下载模式

1. 用 USB 线连接 Type-C 口到电脑。
2. 多数情况下原生 USB 会直接出现串口，不必按键。
3. 若电脑没有出现端口，按住 BOOT，短按并松开 RESET，再松开 BOOT。
4. 设备管理器中出现 USB CDC / 串口后即可烧录。

### 5.3 烧录与更新

产品仓库已经放好三套固件和 Windows 一键烧录脚本。请先下载完整仓库，不要只下载某一个 `.bin`：

<https://github.com/FYSETC/ESP32-C3-Touch-LCD-1.28-16>

也可以在仓库页点 **Code → Download ZIP**，解压后再烧录。

#### 一键烧录

1. 关闭 Arduino IDE、PlatformIO 串口监视器或其他串口助手，避免占用串口。
2. 用支持数据传输的 USB 线，把板子 Type-C 接到电脑。
3. 打开仓库里的 `software/firmware/`，按用途进入对应文件夹：

| 文件夹 | 固件 | 用途 |
| ------ | ---- | ---- |
| `bambuhelper` | BambuHelper | 拓竹打印机桌面监视 |
| `buddylab` | buddylab | 示例固件 |
| `test` | 出厂测试 | 工厂测试 |

4. 双击该文件夹里的 `flash.bat`。
5. 脚本会调用仓库自带的 `software/tools/esptool.exe`，自动查找 ESP32-C3 串口，并按正确地址写入该文件夹中的固件。烧录模式为 DIO、80 MHz、16 MB。
6. 窗口出现 `[OK] Flash complete.` 即成功。窗口会停住，按任意键关闭。
7. 若电脑上同时接了多块板，在该文件夹打开命令行，运行 `flash.bat COM12`，把 `COM12` 换成设备管理器里的实际端口。

烧录 BambuHelper 成功后，首次启动会出现热点 `BambuHelper-xxxx`，密码 `bambu1234`。配网步骤见 [BambuHelper 配置与使用指南](./bambuhelper-guide.md)。

若提示没有找到串口：换一根数据线，或按上文 5.2 进入下载模式后再双击 `flash.bat`。

#### 其他烧录方式

- **网页烧录**：BambuHelper 官方网页烧录器 <https://keralots.github.io/BambuHelper/> 目前还没有本板。不要选择引脚不同的 `esp32c3_round`，请改用上面的 `software/firmware/bambuhelper/flash.bat`。
- **手动烧录**：BambuHelper 按仓库 `software/README.md` 的地址写入 `bootloader.bin`、`partitions.bin`、`boot_app0.bin` 和 `firmware.bin`。buddylab 和测试固件没有 `boot_app0.bin`。单独的 `firmware.bin` 是应用程序，地址是 `0x10000`，不要从 `0x0` 写入。烧录模式用 DIO；原理图已连接 Flash 的 WP/HOLD。
- **OTA 更新**：设备联网后进 Web 配置页 → `WiFi & System` → `Firmware update`，可检查更新或上传 `*-ota.bin`。首次完整烧录请用 USB 和 `flash.bat`，不要只靠 OTA 更换分区表。

> **关于 16 MB Flash**
>
> 本板使用外置 16 MB Flash（原理图型号 W25Q128JVSIQ），分区布局与 4 MB 板不同。原理图已连接 Flash 的 WP/HOLD。如果使用 16 MB 分区表，请首次完整烧录一次固件，确保分区表与 OTA 槽位一致；在旧分区表设备上仅上传 OTA 镜像可能导致启动异常。

BambuHelper 的配网与打印机接入见独立文档：[BambuHelper 配置与使用指南](./bambuhelper-guide.md)。

## 6. 使用示例 {#ch-6}

当前可用的两个演示如下。桌面支架 STL 在仓库 `hardware/MOD/Table Top/`。

| 示例 | 来源 | 许可 / 使用方式 | 说明 |
| ---- | ---- | --------------- | ---- |
| BambuHelper | <https://github.com/Keralots/BambuHelper> | 上游 MIT；引用 / 修改需注明出处 | 拓竹打印机桌面监视器，功能完整（Wi-Fi 配网、Web 配置、OTA、多打印机等）。请烧录仓库 `software/firmware/bambuhelper/` 中的固件。完整配置与使用见[BambuHelper 配置与使用指南](./bambuhelper-guide.md) |
| buddylab | <https://leroyd.com/buddylab/> | 固件不开源，可直接烧录使用 | 屏幕 8 根线与 BuddyLab Super Mini 方案一致，可尝试其公开固件点亮屏幕；触摸和温湿度不一定被该固件使用。遵守原作者授权条款 |

若你做了有用的示例，欢迎按[技术支持](#ch-9)中的渠道分享。

> **许可说明**
>
> 产品仓库目前没有单独的 LICENSE 文件，复用硬件资料前请先向 FYSETC 确认授权范围。
>
> 上游示例的许可各自独立：[BambuHelper](https://github.com/Keralots/BambuHelper) 为 MIT 许可，引用其代码时请保留原许可声明；[buddylab](https://leroyd.com/buddylab/) 固件不开源，仅按其官方允许的方式使用，不要反编译或再分发。

## 7. 常见问题 {#ch-7}

| 现象 | 可能原因 | 处理 |
| ---- | -------- | ---- |
| 上电无显示、电源灯不亮 | 供电未接好 / 电压不足 / USB 线仅充电不支持数据 | 换 5 V 电源或数据线，检查 Type-C 与端子连接 |
| 屏幕亮但无内容 / 花屏 | 排线未插好、显示参数与屏幕不符、颜色反转设置不对 | 重新插紧屏线；核对显示驱动的色彩反转与偏移设置 |
| 触控无响应 | 触控参数未适配，复位 / 中断配置错误 | 按屏幕模组规格确认 CST816D 触控参数与对应固件配置 |
| 搜不到 `BambuHelper-xxxx` 热点 | 设备已保存过 Wi-Fi，未处于配网状态 | 按[BambuHelper 配置与使用指南](./bambuhelper-guide.md)重新进入配网流程，或在 Web 页清除 Wi-Fi 配置 |
| 能连 Wi-Fi 但打不开设置页 | 设备 IP 变化 | 在路由器中重新查找设备 IP。mDNS 默认关闭，需在设置页打开后才能用 `bambuhelper.local` |
| 无法连接打印机 | 设备 IP / 序列号 / Access Code 填错；打印机 LAN 模式未开启 | 核对三项参数；确认打印机与屏幕在同一局域网，必要时开启开发者 / LAN 模式 |
| 温湿度读数异常 | I2C 地址冲突；按住 BOOT 拉低了总线；外接设备负载过大 | 松开 BOOT，检查总线上设备地址，减少长线 / 上拉冲突 |
| ADC 端子读数不对 | 该引脚与板载状态灯共用并带板上阻容滤波 | 用于慢速模拟输入（如 NTC 测温），必要时调整外部电路 |
| 烧录失败 | 电脑未识别串口；串口被占用；分区表 / Flash 大小设置不匹配 | 先关闭串口监视器，用数据线连接后双击对应文件夹里的 `flash.bat`。仍无端口再按住 BOOT 并复位。多块板同时连接时运行 `flash.bat COM12` |
| OTA 后无法启动 | 旧分区表与新固件 OTA 槽不匹配 | 用 USB 完整烧录一次 16 MB 分区表 + 固件 |

## 8. 致谢 {#ch-8}

- FYSETC 硬件与开源项目团队
- [Keralots/BambuHelper](https://github.com/Keralots/BambuHelper)（MIT）：桌面监控固件参考
- [leroyd.com/buddylab](https://leroyd.com/buddylab/)：屏幕引脚一致的闭源示例固件
- 乐鑫 ESP32-C3、LovyanGFX、PlatformIO 与开源社区

## 9. 技术支持 {#ch-9}

- 技术支持邮箱：`support@fysetc.com`
- Facebook 群组：<https://www.facebook.com/groups/197476557529090/>
- Wiki 文档：<https://fysetc.github.io/wiki.fysetc/zh-Hans/docs/modules/esp32-c3-touch-lcd-1-28-16/>
- 提问时请附上硬件版本、固件版本、接线方式与日志，便于定位问题。

## 10. 购买渠道 {#ch-10}

购买链接尚未公布。请以 FYSETC 官方店铺或项目仓库后续更新为准：<https://github.com/FYSETC/ESP32-C3-Touch-LCD-1.28-16>
