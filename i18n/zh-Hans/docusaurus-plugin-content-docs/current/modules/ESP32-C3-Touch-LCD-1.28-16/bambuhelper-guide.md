---
id: esp32-c3-touch-lcd-1-28-16-bambuhelper
title: BambuHelper 配置与使用指南
slug: /modules/esp32-c3-touch-lcd-1-28-16/bambuhelper
sidebar_position: 2
description: "ESP32-C3-Touch-LCD-1.28-16 上 BambuHelper 固件的配网、打印机接入及源码适配规范。"
---

# BambuHelper 配置与使用指南

[BambuHelper](https://github.com/Keralots/BambuHelper) 是面向拓竹（Bambu Lab）打印机的桌面状态监视固件，支持 Wi-Fi 配网、Web 配置、OTA 更新与多打印机管理。上游默认 `esp32c3_round` 环境的引脚与本板不同，需按本指南适配后使用。

> **说明**：BambuHelper 上游代码的修改与 PR 由项目维护者提交。本文只整理阅读源码后总结出的配置与适配规范，供使用者与二次开发者参考，不代表已向上游提交变更。通用烧录步骤见主说明书[软件指南](./index.md#ch-5)。

## 目录

- [1. 配网与接入拓竹打印机](#bh-1)
- [2. 日常使用与维护](#bh-2)
- [3. 开发者适配规范](#bh-3)
- [4. 许可与署名](#bh-4)

---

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

## 3. 开发者适配规范 {#bh-3}

为 BambuHelper 新增板型或修改板级配置时，应遵守以下约定，而不是直接改业务逻辑。

### 3.1 目录与构建

| 路径 | 作用 |
| ---- | ---- |
| `platformio.ini` | 主构建配置；`default_envs` 定义默认环境，`extra_configs = boards/*.ini` 引入社区板型 |
| `boards/*.ini` | 每个板型一个 `[env:xxx]`，用 `build_flags` 注入引脚与能力宏 |
| `include/config.h` | 板型 → 能力宏映射、引脚默认值；业务逻辑通过能力宏判断功能 |
| `include/diy_display_config.h` | DIY 显示配置的编译期校验（纯预处理，不依赖 LovyanGFX 类型） |
| `src/lgfx_boards.h` | LovyanGFX 板型选择器；每个分支定义一个 `static _tft_instance` |
| `src/display_ui.cpp` | 唯一包含 `lgfx_boards.h` 的文件 |
| `src/button_touch_*.cpp` | 各类触控后端（CST816 / FT6336 / GT911 / XPT2046 等） |
| `tools/release.py` | 定义 Web Flasher / 正式发布包含的板型集合 |

编译命令示例：

```bash
pio run -e esp32c3_round          # 上游已有环境（注意引脚与本板不同）
pio run -e fysetc_c3_128          # 假定新增的适配环境名称
```

### 3.2 板型选择顺序：特殊优先

`src/lgfx_boards.h` 使用 `#if / #elif / #else` 链选择**唯一**板型，顺序至关重要：

```cpp
#if defined(BOARD_IS_DIY)
// DIY 必须排在最前，保证同时定义 BOARD_IS_C3 时仍使用 DIY 参数
#elif defined(BOARD_IS_S3_ROUND)
#elif defined(BOARD_IS_C3_ROUND)
// C3 圆屏必须排在普通 BOARD_IS_C3 之前
#elif defined(BOARD_IS_C3)
...
#else
#error "No board variant defined ..."
#endif
```

> **常见坑**：上游 `boards/esp32c3_round.ini` 是给 **ESP32-C3 Super Mini + 裸 7 pin GC9A01 模块**的，其引脚为 SCL=21、MOSI=20、DC=7、CS=6、RES=10，背光运行期推荐 GPIO5。这与本板 **SCL=4、MOSI=6、DC=2、CS=7、RES=3** 不同，**不能直接拿来用**。

### 3.3 能力宏约定

- 板型 → 能力映射只写在 `config.h` / `lgfx_boards.h` / `diy_display_config.h`。
- 业务逻辑只测试**能力宏**，不直接判断板型名。
- 每个新能力宏都显式定义为 `0` 或 `1`，并用 `#if CAP` 测试，拼错时按 0 处理，便于全环境构建矩阵暴露问题。

相关能力宏示例：

| 宏 | 含义 |
| -- | ---- |
| `BOARD_IS_C3` | 启用 C3 的射频 / USB / 内存相关处理，例如 `BOARD_NEEDS_WIFI_TX_LIMIT=1`、`HAS_ERROR_TEXT_TABLE=0` |
| `BOARD_LOW_RAM` | 低 RAM 板裁剪 UI（上游 ESP32-C3 环境设置） |
| `ARDUINO_USB_CDC_ON_BOOT` | 使用 C3 原生 USB CDC |
| `ENABLE_OTA_AUTO` | 启用 OTA |
| `BACKLIGHT_PIN` | 构建期背光 GPIO；圆屏可用 `BACKLIGHT_PIN_RUNTIME` 在 Web 页选择 |
| `BACKLIGHT_PIN_SUGGEST` | 圆屏背光推荐值，本板建议 5 |

`lgfx_boards.h` 只能被 `display_ui.cpp` 包含一次：它在每个分支定义文件作用域的 `static _tft_instance`，重复包含会产生多个互相独立的面板实例。

### 3.4 DIY 显示目标：不改 C++ 的推荐路径

上游提供通用 DIY SPI 屏目标，配置全部来自 `boards/*.ini` 的 `DIY_*` 构建参数，并在 `include/diy_display_config.h` 中做编译期校验。对本板（GC9A01 + CST816D）推荐从 DIY 路径适配：

| 必填宏 | 本板建议值 | 依据 |
| ------ | ---------- | ---- |
| `BOARD_IS_DIY=1` | 必需 | 启用通用 DIY 分支，且放在板型选择链最前 |
| `BOARD_IS_C3=1` | 建议同时设置 | 保留 C3 的 WiFi / Improv 修复；DIY 分支优先于 C3 显示配置 |
| `DIY_PANEL_GC9A01=1` | 1.28 英寸圆屏 | 只能选一个驱动：GC9A01 / ST7789 / ILI9341 / ST7796 |
| `DISPLAY_ROUND_240=1` | 240 × 240 圆形布局 | GC9A01 必须配 `DISPLAY_ROUND_240`，且不能同时设置其他 `DISPLAY_*` |
| `DIY_PIN_SCLK` | `4` | LCD 时钟 |
| `DIY_PIN_MOSI` | `6` | LCD 数据 |
| `DIY_PIN_DC` | `2` | LCD 数据/命令选择 |
| `DIY_PIN_CS` | `7` | LCD 片选 |
| `DIY_PIN_RST` | `3` | LCD 复位 |
| `BACKLIGHT_PIN` | `5` | 背光使能，高电平点亮 |
| `DIY_SPI_HOST` | `SPI2_HOST` | ESP32-C3 通用 SPI2 |
| `DIY_FREQ_WRITE` | `40000000` | 40 MHz 起步，必要时下调 |
| `DIY_INVERT` | `1` | GC9A01 通常反色；若颜色异常可改 0 或在 Web UI 切换 |

可选：`DIY_PIN_MISO=-1`、`DIY_OFFSET_X/Y=0`、`DIY_RGB_ORDER=0`、`DIY_OFFSET_ROTATION=0`。`DIY_PANEL_W/H` 必须等于布局的 `SCREEN_W × SCREEN_H`（此处 240 × 240）；偏移量必须非负，且 `offset + panel` 不能超出 `DIY_MEM_W/H`。

编译期校验会拒绝：驱动与布局不匹配、同时设置多个 `DISPLAY_*`、`DISPLAY_CYD`、缺少必填引脚，以及可见窗口超出 GRAM 等错误配置。

### 3.5 触控、蜂鸣器与状态 LED

- **触控**：本板触控芯片为 **CST816D**，选择对应 CST816 后端，并设置其 `*_SDA / *_SCL / *_RST / *_IRQ` 宏（I2C SCL=GPIO9、SDA=GPIO8、RST=GPIO1、INT=GPIO10）。仓库 `software/boards/ESP32-C3-Touch-LCD-1.28-16.ini` 的 `buddylab_c3_16mb` 环境已写入触摸和 SHT40 引脚。通用 DIY 目标默认不假定这些 GPIO，需在板级配置或 Web 页中补上。
- **蜂鸣器**：板上无预留专用引脚；若外接蜂鸣器，可用 `BUZZER_DEFAULT_PIN=0` 后在 Web 页配置，注意不要占用显示与 I2C 引脚。
- **状态 LED**：板载状态灯数据线在 GPIO0，与 ADC 端子共用；若要使用需确认没有同时把 ADC 端子作模拟输入。`LED_DEFAULT_PIN=0` 表示默认不启用，由用户配置。
- **按键**：BOOT 为下载模式键且复用 I2C SCL，RESET 为复位键，均不适合作为固件里的通用用户按键。

### 3.6 新增板型的最小提交清单

如果要为上游贡献本板支持，建议包含：

1. `boards/fysetc_c3_128.ini`（或类似名称）：定义唯一 `[env:]`，复用 `${common.lib_deps}` 与 `${no_exceptions.build_flags}`；16 MB Flash 需设置 `board_build.partitions = partitions_16mb.csv`、`board_upload.flash_size = 16MB`、`board_upload.maximum_size = 16777216`。
2. 明确的 `BOARD_VARIANT` / `BOARD_NAME` / `BOARD_PANEL`，例如 `BOARD_VARIANT="fysetc_c3_128"`。
3. 所有引脚与能力宏只在板型配置 / 能力映射区定义，不在业务代码里写板型判断。
4. 在 `README.md` / `boards/DIY-DISPLAY-HOWTO.md` 补充接线说明与实测结论。
5. 通过 `pio run -e <env>` 编译验证；若加入正式发布，还需在 `tools/release.py` 的 Web Flasher 板型集合中登记。

> **16 MB Flash 的收益**：更大的 Flash 让图片、字体和更多 UI 页面可以放进固件。上游 C3 环境默认使用 4 MB 分区表；移植到 16 MB 硬件时应改用 16 MB 分区表并重新完整烧录，以匹配 OTA 槽位大小。

## 4. 许可与署名 {#bh-4}

- [BambuHelper](https://github.com/Keralots/BambuHelper) 上游采用 **MIT 许可**；引用、修改或分发时应保留原许可声明，并注明来源与修改点。
- 产品仓库目前没有单独的 LICENSE 文件；BambuHelper 的 MIT 声明仍需保留。
