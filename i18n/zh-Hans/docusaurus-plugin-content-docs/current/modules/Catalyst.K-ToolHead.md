---
id: Catalyst.K-ToolHead
title: Catalyst.K ToolHead
description: "Catalyst.K ToolHead v1.1 紧凑型 Klipper 工具板，搭载 STM32G431、TMC2209 和 ADXL345，介绍引脚定义、USB/CAN/RS-232 接线、固件刷写与 MCU ID 查询。"
slug: /Catalyst.K-ToolHead
sidebar_position: 20
source_file: Catalyst.K ToolHead.md
source_language: en
helplook_source: "Modules/Catalyst.K_ToolHead_V1.1.md"
---

![](/images/helplook-export-20261230--7957e73a5cbf--6ab2341ebe3fe.png)

# 简介

Catalyst.K ToolHead 是一款紧凑型 Klipper 工具板，尺寸仅为 47 mm × 44 mm，适合安装在打印头或挤出机附近。它采用 STM32G431CBT6 32 位 MCU，支持 USB、CAN 和 RS-232 等多种通信方式，并可通过板载物理按键切换。

该板集成 TMC2209 步进电机驱动器、ADXL345 三轴加速度计、多路风扇和温度输入，以及 BL-Touch 和热端加热器控制功能。这些功能可简化打印头布线、减轻运动部件上的线束重量，并提高打印机整体的可靠性和维护便利性。

# 功能特点

- 紧凑型工具板：尺寸为 47 mm × 44 mm，可直接安装在打印头或挤出机附近，大幅简化布线。
- STM32G431 MCU：面向 Klipper 多 MCU 配置优化的高性能 32 位控制器。
- 多种通信方式：支持 USB、CAN 和 RS-232，可通过板载按键切换。
- 板载 USB 集线器：提供 3 个 USB 端口和 2 个 CAN 端口，便于连接主机及扩展设备。
- 集成 TMC2209：板载 24 V 供电的 TMC2209 步进电机驱动器，可安静、精准地控制挤出机。
- 内置 ADXL345：板载三轴加速度计，可用于 Klipper 输入整形和共振测试。
- 稳定的电源输出：输入 24 V（最高 28 V），板载 5 V@3 A 和 3.3 V@0.8 A 电源轨。
- 丰富的 IO 和风扇接口：4 路电平转换 IO、2 路风扇输出（2 路双线风扇可选 5 V/24 V，另有 1 路三线和 1 路四线风扇）。
- 完整的传感与执行器接口：1 路温度输入、1 个 BL-Touch 接口，以及最高 2.5 A 的热端加热器输出。
- 便于调试：板载 BOOT0 和 RESET 按键，可快速刷写和调试。

# 应用场景

- 用作 Klipper 打印头控制板，在打印头上就近提供电机驱动、温度控制、风扇控制和加速度测量，从而大幅简化打印机布线。
- 适用于需要集成 TMC2209、ADXL345、BL-Touch 以及多路风扇/温度接口的中高端 FDM 3D 打印机，可用于现有设备升级或新打印机设计。
- 适用于多打印头、多喷嘴或远程挤出配置，可作为分布式工具板节点，通过 CAN 或 USB/RS-232 连接 Klipper 主机，构建灵活的多 MCU 运动控制架构。

# 硬件规格

| 项目 | 规格 |
| - | - |
| 产品名称 | Catalyst.K ToolHead |
| 板卡尺寸 | 47 mm × 44 mm |
| MCU | STM32G431CBT6，32 位 ARM Cortex-M4 |
| 通信方式 | USB、CAN、RS-232（由板载按键选择） |
| 输入电压 | 24 V DC（最高 28 V） |
| 板载电源轨 | 5 V @ 3 A，3.3 V @ 0.8 A |
| 步进电机驱动器 | 板载 TMC2209，24 V 供电 |
| 加速度计 | 板载 ADXL345 三轴加速度计 |
| 电平转换 IO | 4 路 IO，带电压转换器（可通过焊盘选择） |
| 风扇输出 | 2 路数字风扇输出：1 路三线、1 路四线 |
| 温度输入 | 1 路温度传感器输入 |
| 探针接口 | 1 个 BL-Touch 接口 |
| 加热器输出 | 1 路热端加热器输出，最高 2.5 A |
| 板载按键 | BOOT0 按键、RESET 按键 |

# 物理连接

## 引脚定义

![](/images/helplook-export-20261230--c156e5d6e2ce--6afa5bf9690d3.png)

```python
IO.0: PC14
IO.1: PB13
IO.2: PB14
IO.3: PA2

FAN0_PWCTL: PA14
FAN0_PWM: PB10
FAN0_TACH: PB11

FAN1: PB5
FAN1_TACH: PA8 

Heat: PC15
Thermistor (4.7k pull up): PB2
Thermistor next to TMC2209 (4.7k pull up) : PB12

Driver_EN: PB9
Driver_DIR: PB6
Driver_STEP: PB7
Driver_UART: PA15
Driver_DIAG: PA13

ADXL345
spi_bus: spi1
adxl345_cs_pin: PA0
adxl345_spi_software_sclk_pin: PA5
adxl345_spi_software_miso_pin: PA6
adxl345_spi_software_mosi_pin: PA7

USB_DM/CAN_RX: PA11
USB_DP/CAN_TX: PA12

Signal_PWM: PC13
```

## 接口说明

![](/images/helplook-export-20261230--b34c0022febb--6ac74baa471a8.png)

:::note 注意
目前不支持雷达功能。
:::

| 接口 | 引脚 | 默认功能 | 备用功能 |
| --- | --- | --- | --- |
| 电源输入 | RS-232 (PA9,PA10)<br>CANBUS (PA11,PA12) | 电源和通信输入；RS-232 与 CANBUS 可选，可通过板载物理按键切换。 | IO |
| Fan0 | FAN0_PWR: PA14<br>FAN0_PWM: PB10<br>FAN0_TACH: PB11 | MOSFET 输出，用于 4 针风扇，电压为 24 V。 | |
| Fan1 | FAN1: PB5<br>FAN1_TACH: PA8 | MOSFET 输出，用于 3 针风扇，默认电压为 24 V。 | |
| IO.0 | PC14 | 数字输入，可接限位开关、微动开关或霍尔传感器。<br>**（焊盘电压选择）** | 数字输出 |
| IO.1 | PB13 | 数字输入，可接限位开关、微动开关或霍尔传感器。<br>**（焊盘电压选择）** | 数字输出 |
| IO.2 | PB14 | 数字输入，可接限位开关、微动开关或霍尔传感器。<br>**（焊盘电压选择）** | 数字输出 |
| IO.3 | PA2 | 数字输入，可接限位开关、微动开关或霍尔传感器。<br>**（焊盘电压选择）** | 数字输出 |
| TOUCH | PWM:PC13<br>Z-MIN:PA2 | 5 V 数字输出、数字输入，可用于 Z 探针、接近开关或 Klicky 等。<br>**（焊盘电压选择）** | 数字输入 |
| T0 | PB2 | ADC 输入，4.7K 上拉，用于温度测量。 | 模拟信号输入 |
| HEAT | PC15 | MOSFET 输出，用于控制加热棒，最高 2.5 A。 | |
| MOTOR | | 用于两相步进电机，24 V。 | |
| USB1、USB3 | | 连接到 CH334P HUB 芯片，最多可连接 4 个 USB 2.0 设备（USB/USB1/MCU/USB3）。 | |

## LED 指示灯

![](/images/helplook-export-20261230--51b8e6136191--6ab37e42b5b69.png)

处于 DFU 模式或刷写 USB/Serial 模式固件后，绿色 LED 会亮起；刷写 CAN 模式固件后，红色 LED 会亮起。

## 连接方式

如下图所示，使用电源线和数据线（USB 转 Type-C）分别将主板（CATALYST.K）连接到 Raspberry Pi 的排针供电接口和 USB 接口。无需为 Raspberry Pi 额外供电，因为主板可提供 5V@6A 输出，足以让 Raspberry Pi 正常运行。

### USB 通信模式

1. 将 Raspberry Pi 的 USB 接口连接到主板（CATALYST.K）的 USB 接口。
2. 将主板（CATALYST.K）的 RS-232 接口连接到工具板（Catalyst.K ToolHead）的电源接口。
3. 将主板（CATALYST.K）的 USB 接口连接到工具板（Catalyst.K ToolHead）的对应接口。
4. 使用 5 针线缆连接主板和调平板。
5. Raspberry Pi 供电和显示屏接线请参考：https://github.com/FYSETC/Catalyst.K_Kit/tree/main/V1.1

![](/images/helplook-export-20261230--b1bd7e84c54c--6ac7501c00663.png)

### 串口通信模式（推荐）

1. 将 Raspberry Pi 的 USB 接口连接到工具板（Catalyst.K ToolHead）上的主板（CATALYST.K）RS-232 接口（J1）。
2. 将主板（CATALYST.K）的 RS-232 接口连接到工具板（Catalyst.K ToolHead）的电源接口。
3. 使用 5 针线缆连接主板和调平板。
4. Raspberry Pi 供电和显示屏接线请参考：https://github.com/FYSETC/Catalyst.K_Kit/tree/main/V1.1

![](/images/helplook-export-20261230--a9eea0f6407f--6ac75054863fe.png)

:::warning 警告
Catalyst.K ToolHead 工作在 SERIAL 模式时，Catalyst.K 必须工作在 USB 模式。
:::

### CAN 通信模式

1. 将 Raspberry Pi 的 USB 接口连接到主板（CATALYST.K）的 USB 接口。
2. 将主板（CATALYST.K）的 RS-232 接口连接到工具板（Catalyst.K ToolHead）的电源接口。
3. 将 Catalyst.K ToolHead 连接到 Cartographer。
4. Raspberry Pi 供电和显示屏接线请参考：https://github.com/FYSETC/Catalyst.K_Kit/tree/main/V1.1

![](/images/helplook-export-20261230--1c40b20c6500--6ac7506fcfd50.png)

---

# 固件指南

## 固件配置

### Klipper 无 Bootloader 模式（推荐）

:::warning 警告
主机（例如 Raspberry Pi）必须连接 Wi-Fi 或以太网。使用 Angry IP Scanner 等局域网扫描工具获取主机 IP 地址后，再通过 SSH 工具登录主机。
:::

使用 MobaXterm 或 PuTTY 等 SSH 工具登录主机，并执行以下命令打开固件配置工具。

```shell
cd ~/klipper
make menuconfig
```

推荐使用 USB 模式，配置如下：

#### USB
![](/images/helplook-export-20261230--80848d50a88a--6ab23a01a16f7.png)

#### SERIAL（推荐）
![](/images/helplook-export-20261230--05a429214f3d--6ab23a1b9a5f6.png)

#### CAN
![](/images/helplook-export-20261230--e3131a55479e--6ab23a3ab5074.png)

按参考图片完成配置，然后保存配置并退出配置工具。

:::note 注意
如果使用 Katapult，请参考：
https://github.com/Arksine/katapult?tab=readme-ov-file#uploading-klipper
:::

## 固件上传

### DFU 模式

![](/images/helplook-export-20261230--43c42efb808d--6ad5f36ee205a.png)

使用随附的 USB 线缆将 Raspberry Pi 连接到工具板的 USB 接口。

在编译和烧录固件之前，需要先进入 DFU 模式。按上图操作：

- 按住 BOOT0；
- 按下 RESET 按键并保持 1 秒；
- 松开 RESET；
- 等待 3 秒；
- 松开 BOOT0。

使用 `lsusb` 检查是否检测到 DFU 设备。若检测到，则继续上传固件；否则重复上述步骤。

![](/images/helplook-export-20261230--67e69599a605--69a29cffa84bd.png)

### 烧录固件

设备进入 DFU 模式后，执行以下命令编译并烧录程序：

```shell
make flash FLASH_DEVICE=0483:df11
```

烧录完成后会显示 “File downloaded successfully”。

## 查询 MCU ID

:::warning 警告
如果 Mainsail 或 KlipperScreen 提示无法连接 MCU，重新连接前必须修改 MCU ID。
:::

- 在浏览器地址栏中输入主机 IP 地址。例如，主机 IP 为 192.168.0.179 时，输入该地址并按 Enter。

![](/images/helplook-export-20261230--a1bb33374dca--69b1344b6cb0a.png)

- 打开主机的 Web 界面，在左侧配置选项中找到 “Machine”，点击打开 `printer.cfg` 文件。

![](/images/helplook-export-20261230--0254daf787ce--69b134993799b.png)

- 点击右上角的 DEVICES 按钮。

![](/images/helplook-export-20261230--7424bb133ef6--69b13521d6527.png)

- 选择通信方式后点击刷新。点击箭头复制 ID，然后粘贴到 `printer.cfg` 的 `[mcu ToolHead]` 部分。

![](/images/helplook-export-20261230--e31fcd704873--69b7b87abaa4e.png)

- 点击右上角的保存并重启按钮。

![](/images/helplook-export-20261230--e12c97e3ea2b--69b7b8a508bd1.png)

# 附件与其他文档

2D、3D、SCH 和配置模板文件请访问 GitHub：
https://github.com/FYSETC/Catalyst.K_Kit

# 购买渠道

www.fysetc.com

# 技术支持渠道

support@fysetc.com
https://discord.gg/yYVx98gCDW