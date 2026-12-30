---
id: H36_Combo
title: H36 Combo
slug: /H36_Combo
sidebar_position: 40
description: "H36 Combo V1 高温 Klipper 工具板，基于 STM32G0B1T3，涵盖版本变更、引脚定义、风扇配置、USB/CAN 接线、固件刷写与 DFU 故障排查。"
source_file: H36_Combo.md
source_language: en
---

![H36 Combo V1 顶部图](/images/helplook-export-20261230--d5ea41f789ff--H36_combo_V1_top.png)

:::warning 注意

- 由于没有可在 125°C 工作的 USB-HUB 芯片，板卡在 125°C 环境下只能使用 CANBUS 模式。
- Klipper 目前不支持可在 125°C 环境工作的加速度计，因此该温度下不能使用加速度计。H36 默认使用 ADXL345，最高工作温度为 85°C；也可选购价格较高、最高工作温度为 105°C 的 ADXL345-EP。

:::

:::danger 丝印错误

V1.2 和 V1.3 也有相同的丝印问题：
XT30 接口背面的 L/DM 和 H/DP 标记是反的，顶层标记正确。
请参考以下说明，避免混淆。

![XT30 丝印示意图](/images/helplook-export-20261230--9c6daab01382--6837b7a94b781.png)

HE0 顶层丝印的正负极标记有误，正负极对调；底层丝印正确。请参考下图和引脚定义进行接线。

![HE0 丝印示意图](/images/helplook-export-20261230--6001cdd02443--69999003506a0.png)

:::

# 简介

H36 Combo V1 是一款运行 Klipper 固件的新设计**高温工具板**。它基于 STM32G0B1T3，最高工作温度可达 **125°C（仅限 CAN 模式）**。板卡支持 CANBUS 和 USB 两种通信方式。板载 USBHUB 最多提供两个 USB 接口（或一个 CAN 接口和一个 USB 接口），可用于连接 IDM 扫描调平传感器摄像头等设备。

# 版本说明

V1.1

1. 增加驱动器 NTC。
2. 增加 3.3 V/5 V 监测。
3. 增加 24 V 监测。

---

V1.2

1. 更换为 XT30 接口。
2. 增加反接保护。
3. 修复 CAN/USB 指示。

---

V1.3（当前销售版本）

:::note 注意
V1.3 只进行硬件改动，不影响任何软件配置。
:::

1. 为 FAN_TACH 增加电平转换。
2. 修正丝印标记。
3. 增加从 USB-C 到 STM32 的跳线电阻。
4. 可选 ADXL345-EP。
5. 将 LDO 芯片更换为 TLV75733。
6. 新版量产线缆采用模具成型。

# 功能特点

- STM32G0B1T3 MCU，最高工作温度 **125°C**，支持 Klipper 固件。
- 6 层 PCB，采用全固态电容和钽电容，散热性能更好。
- 板载 IO 控制的 CAN/USB 切换开关。
- 板载 RESET 和 BOOT0 按键，便于更新固件。
- 风扇控制和加热输出均采用独立的大功率 MOSFET，更安全且发热更低。
- 板载 5V@3A DC-DC，5 V 峰值负载可达 15 W。
- XT30 接口，随板附带定制线缆。
- 板载 USB 2.0 HUB，提供 3 个 USB 2.0 接口（其中一个连接 MCU）。
- 支持 CAN/USB 2.0 连接。
- 板载 TMC2209。
- 3 路三针风扇接口、3 路电平转换 IO、1 路 RGB、1 路加热输出、1 路热敏电阻和 1 个状态 LED。
- 板载 ADXL345 加速度计。
- 板载 USB-C 接口，可用于更新固件。

# 应用场景

搭配 NEMA14/36 mm 电机的打印头。

# 硬件规格

| 功能 | H36 Combo V1 | SB Combo V2 | SB TH CAN V1.3 |
| --- | --- | --- | --- |
| 微控制器 | STM32G0B1T3 | STM32F072CBT6 | STM32F072CBT6 |
| 加速度计 | ADXL345 | ADXL345 | ADXL345 |
| USB 接口 | 2 + 1（MCU），由 CH334P 供电 | 2 + 1（MCU）+ 1（辅助板），由 CH334P 供电 | 1 |
| CANBUS | 1 + 1（MCU） | 1 + 1（MCU） | 1 |
| 风扇 | 4（1×2 针、3×3 针） | 3 + 2（辅助板上） | 2 |
| 加热输出 | 1 | 1 | 1 |
| 温度测量 | 1（PH2.0 接口）+ 1（板载热敏电阻） | 1（PH2.0 接口）+ 1（板载热敏电阻） | 1（PH2.0 接口） |
| 电压监测 | 5 V、24 V | 5 V、24 V | - |
| 电机驱动 | TMC2209 | TMC2209 | TMC2209 |
| 信号输入和输出 | 5（PH2.0）+ 7（排针） | 3 | 3 |
| RGB 灯带控制 | 默认 2 路，最多 5 路 | 1 + 1（辅助板上） | 1 |
| 是否支持辅助板 | 否 | 是 | 否 |
| 板载安装螺母 | 否 | 是 | 否 |

# 工作限制

:::warning 注意
以下数据是在室温 25°C 下测试所得。请勿让设备长时间运行在最高峰值。高温环境下请做好主板散热。
:::

| 项目 | 限值 |
| --- | --- |
| **步进驱动器** | 峰值电流最高 2.0 A |
| **MOSFET 输出** | HE0 最高 5 A；每路风扇最高 0.5 A |
| **输入电源电压** | VIN 为 11–24 V，最高 10 A |
| **输入/输出** | 信号最大 20 mA；RGB 电源总电流最高 1.5 A |
| **5 V 和 3.3 V 电流限制** | 5V@3A 最大；3.3V@0.8A 最大 |

# 物理连接

## 引脚定义

![](/images/helplook-export-20261230--58ed2539c4b8--69998bd5a4842.png)

感谢 Esoterical 制作此图。

```python
IO.0: PA15
IO.1: PC7
IO.2: PA8
IO.3/RGB0: PA10
IO.4/RGB1: PB1
# IO.0 - IO.5 带电平转换（上拉），可用作 5V/24V 电平输入或输出！

FAN0: PA9
FAN0_TACH: PC6 # 请确保反馈电平不超过 5 V！
FAN1: PB15
FAN1_TACH: PB14 # 请确保反馈电平不超过 5 V！
FAN2: PB13
FAN3: PA5
FAN3_TACH: PB0 # 请确保反馈电平不超过 5 V！

Heat: PA7
Thermistor (2.2k pull up): PA6

Driver_EN: PB7
Driver_DIR: PB8
Driver_STEP: PB9
Driver_UART: PC14
Driver_DIAG: PC15

ADXL345
spi_bus: spi2
adxl345_cs_pin: PB12
adxl345_spi_software_sclk_pin: PB10
adxl345_spi_software_mosi_pin: PB11
adxl345_spi_software_miso_pin: PB2

CAN_RX: PD0
CAN_TX: PD1

5V_Monitor: PA0
24V_MOnitor: PA4
Thermistor next to TMC2209 (4.7k pull up) : PA3

CAN USB switch: PA2
# 低电平逻辑 = COM 连接 A 端口（CANBUS）
# 高电平逻辑 = COM 连接 B 端口（USB）
```

## 扩展引脚功能

| 引脚编号 | 引脚名称 | 引脚类型 | IO 结构 | 复用功能 | 其他功能 |
| --- | --- | --- | --- | --- | --- |
| 44 | PB5 | I/O | FT | SPI1_MOSI/I2S1_SD,TIM3_CH2,TIM16_BKIN,FDCAN2_RX,LPTIM1_IN1,I2C1_SMBA,COMP2_OUT,USART5_RTS_DE_CK,SPI3_MOSI | WKUP6 |
| 43 | PB4 | I/O | FT_a | SPI1_MISO/I2S1_MCK,TIM3_CH1,USART5_RX,USART1_CTS,TIM17_BKIN,I2C3_SDA,EVENTOUT,I2C2_SDA,SPI3_MISO | COMP2_INP0 |
| 42 | PB3 | I/O | FT_a | SPI1_SCK/I2S1_CK,TIM1_CH2,TIM2_CH2,USART5_TX,USART1_RTS_DE_CK,I2C3_SCL,EVENTOUT,I2C2_SCL,SPI3_SCK | COMP2_INM6 |
| 1 | PC13 | I/O | FT | TIM1_BKIN | TAMP_IN1,RTC_TS,RTC_OUT1,WKUP2 |
| 45 | PB6 | I/O | FT_fa | USART1_TX,TIM1_CH3,TIM16_CH1N,FDCAN2_TX,SPI2_MISO/I2S2_MCK,LPTIM1_ETR,I2C1_SCL,EVENTOUT,USART5_CTS,TIM4_CH1,LPUART2_TX | COMP2_INP1 |
| 40 | PD2 | I/O | FT_cs | USART3_RTS_DE_CK,TIM3_ETR,TIM1_CH1N,USART5_RX | UCPD2_CC2 |
| 41 | PD3 | I/O | FT_ds | USART2_CTS,SPI2_MISO/I2S2_MCK,TIM1_CH2N,USART5_TX | UCPD2_DBCC2 |

**更多信息请参考 STM32G0B1T3 数据手册。**

## 接口说明

IO.0 和 IO.1 位于同一个接口，可用作 X/Y 限位；IO.2 可用作探针。此外，IO.0–IO.5 均带电平转换（带上拉电阻）；IO.0/IO.1 和 IO.2 使用排针选择电压（5 V 或 24 V），IO.3 和 IO.4 使用焊盘选择电压（5 V 或 24 V）。所有 IO 均可配置为输入或输出，例如用于 RGB、舵机、限位开关等，可根据需求进行配置。

![H36 接头示意图](/images/helplook-export-20261230--971b700bfea3--H36_combo_V1_connector.png)

| 接口 | 引脚 | 默认功能 | 备用功能 |
| --- | --- | --- | --- |
| 电源输入 | USB (PA11,PA12)<br>CANBUS (PD0,PD1) | 电源和通信输入；可选 USB 2.0 或 CANBUS，由 PA2 电平决定。 | |
| Fan0 | FAN0: PA9<br>FAN0_TACH: PC6 | MOSFET 输出，用于 2/3 针风扇；默认电压由排针电压选择器决定。 | |
| Fan1 | FAN1: PB15<br>FAN1_TACH: PB14 | MOSFET 输出，用于 2/3 针风扇；默认电压由排针电压选择器决定。 | |
| Fan2 | PB13 | MOSFET 输出，用于 2 针风扇；默认电压为 VIN。<br>**（焊盘电压选择）** | |
| Fan3 | FAN3: PA5<br>FAN3_TACH: PB0 | MOSFET 输出，用于 2/3 针风扇；默认电压为 VIN。<br>**（焊盘电压选择）** | |
| IO.0+1 | PA15、PC7 | 数字输入，可用于 X/Y 限位、微动开关或霍尔传感器。<br>**（排针电压选择）** | 数字输出 |
| IO.2 | PA8 | 数字输入，可用于 Z 探针、接近开关或 Klicky 等。<br>**（排针电压选择）** | 数字输出 |
| IO.3/RGB0 | PA10 | 5 V 数字输出，默认 5 V 供电，可用于 5 V WS2812/SK6812 RGB 灯带或舵机。<br>**（焊盘电压选择）** | 数字输入 |
| IO.4/RGB1 | PB1 | 5 V 数字输出，默认 24 V 供电，可用于 24 V WS2812/SK6812 RGB 灯带或舵机。<br>**（焊盘电压选择）** | 数字输入 |
| USB1 | | USB 2.0 | J2 |
| USB2/CAN | | USB 2.0 或 CANBUS 2.0；由 PA2 电平决定。 | J1 |
| TE0 | PA6 | ADC 输入，2.2K 上拉，用于测量打印头温度。 | |
| HE0 | PA7 | MOSFET 输出，用于控制加热棒，最高 5 A。 | |
| MOTOR | | 用于两相步进电机。 | |
| USB1、USB-C 接口 | | 连接到 CH334P HUB 芯片，最多支持 4 个 USB 2.0 设备（MCU/USB1/USB2/USB3）。 | |

## 风扇连接

## 两线风扇

如果打印头（例如 A4T）使用两个模型冷却风扇，可以通过 [[multi_pin]](https://www.klipper3d.org/Config_Reference.html?h=multi#multi_pin) 同时控制它们。

例如，若风扇连接到 Fan1 和 Fan2，配置如下：

```ini
[multi_pin cooling] # 两个模型冷却风扇
pins: H36_combo:PB15, H36_combo:PB13

[fan] # 模型冷却风扇
pin: multi_pin: cooling
max_power: 1.0
kick_start_time: 0.5
cycle_time: 0.002
hardware_pwm: false
shutdown_speed: 0
```

## LED 指示灯

![LED 指示灯](/images/helplook-export-20261230--c8823cd25963--H36_combo_V1_led.png)

| LED 名称 | 指示说明 | 备注 |
| --- | --- | --- |
| 3V3 | 亮起：电源正常。<br>熄灭：电源故障。<br>3.3 V 由 24 V 经 DC-DC 转换为 5 V，再经 LDO 转换得到，因此可能是 24 V、5 V 或 3.3 V 电源短路/断路。 | 红色 |
| HUB | 亮起：USB 至少连接了一个设备。<br>熄灭：USB 未连接设备。 | 红色 |
| STATUS | 使用 katakulpt 时：闪烁表示正在进入下载模式；熄灭/常亮表示未处于下载模式，状态通常由配置决定。LED 由 PC13 控制，高电平时点亮。自定义使用请参考 julianschill/klipper-led_effect。 | 红色 |
| HEAT | 根据加热 PWM 亮起或闪烁。 | 红色 |
| USB | USB 通信指示；在配置菜单中使用 “PA2”。 | 红色 |
| CAN | CAN 通信指示；在配置菜单中使用 “!PA2”。 | 绿色 |

## USB/CAN 选择

XT30 和 USB2/CAN 都使用 CAN 通信。

![CAN 通信接线图](/images/helplook-export-20261230--cb3898921310--H36_klipper_nobootloader_CAN.png)

XT30 和 USB2/CAN 都使用 USB 通信。

![USB 通信接线图](/images/helplook-export-20261230--2a51ef77dbc3--H36_klipper_nobootloader_USB.png)

## 排针跳线

IO.0+1、IO.2、Fan0 和 Fan1 可通过跳线帽选择供电电压。如下图所示，左侧两针短接为 24 V，右侧两针短接为 5 V。

![排针跳线示意图](/images/helplook-export-20261230--ae2316b4f46f--H36_combo_V1_jumper.png)

:::note 注意
如果将这些接口用作输出，输出高电平电压将与跳线选择的电压一致。请确认外设能够承受该电压范围。通常只有 3D 打印机配件中的 SSR 可以承受 9–36 V 的控制电压。
:::

## 通信

### 连接到 Raspberry Pi

SB Combo V2 可通过 USB 或 CANBUS 连接 Raspberry Pi。通过 PA2 选择通信方式，参见“USB/CAN 选择”。

#### 通过 CAN 连接

![CAN 接线图](/images/helplook-export-20261230--fce5da8ee5ae--H36_combo_V1_conn_CAN.png)

Raspberry Pi 没有内置 CANBUS 接口，因此通常需要通过扩展芯片增加 CANBUS 接口后再连接。常见设备包括 MCP2518 SPI 转 CAN 模块（CanHat）、USB 转 CAN 模块（例如 UCAN）、Klipper USB 转 CAN Bridge Mode，以及带原生 CAN 接口的 Linux 主机（例如 CM68）。

#### 通过 USB 连接

使用 USB 连接时，可使用我们提供的转接板直接连接 Raspberry Pi 的 USB 接口。

![](/images/helplook-export-20261230--1b4774f354ee--6b2a8f48ca62c.png)

##### USB 转接板接线

![](/images/helplook-export-20261230--ea26a36b26be--6b1183181b3b8.jpg)

# 固件指南

## 固件配置与编译

### 使用 Katapult Bootloader

如果需要使用 Bootloader，推荐使用 Katapult。以下配置仅供参考：
Katapult 使用方法请参考：https://github.com/Arksine/katapult

```shell
cd ~/katapult
make menuconfig
make flash FLASH_DEVICE=0483:df11
```

![Katapult USB 配置](/images/helplook-export-20261230--af5d97a73e78--H36_katapult_8kb_USB.png)

![Katapult CAN 配置](/images/helplook-export-20261230--40c297f1ed7c--H36_katapult_8kb_CAN.png)

```shell
cd ~/klipper
make menuconfig
make
cd ~/katapult/scripts
# 使用 CAN 通信时
python3 flashtool.py -i can0 -f ~/klipper/out/klipper.bin -u <uuid>
# 使用 USB 通信时
python3 flashtool.py -d <serial device> -b <baud_rate>
```

![Klipper CAN 配置](/images/helplook-export-20261230--d99c8587a5f2--H36_klipper_8kb_CAN.png)

![Klipper USB 配置](/images/helplook-export-20261230--8812aa90aedc--H36_klipper_8kb_USB.png)

### Klipper 无 Bootloader 模式

H36 默认使用无 Bootloader 模式，配置如下：

![无 Bootloader CAN 配置](/images/helplook-export-20261230--cb3898921310--H36_klipper_nobootloader_CAN.png)

![无 Bootloader USB 配置](/images/helplook-export-20261230--2a51ef77dbc3--H36_klipper_nobootloader_USB.png)

## 固件上传

![](/images/helplook-export-20261230--c85684be306a--H36_combo_V1_firmware.png)

执行以下命令前，需要先进入 DFU 模式。按上图操作：

- 按住 BOOT0；
- 按下 RESET 按键并保持 1 秒；
- 松开 RESET；
- 等待 3 秒；
- 松开 BOOT0。

使用 `lsusb` 检查是否检测到 DFU 设备。若检测到，则上传固件；否则重复上述步骤。

```shell
make flash FLASH_DEVICE=0483:df11
```

在 Katapult 下上传 Klipper 固件请参考：

https://github.com/Arksine/katapult?tab=readme-ov-file#uploading-klipper

# 附件与其他文档

2D、3D、SCH 和配置模板文件请访问 GitHub：

https://github.com/FYSETC/H36_Combo

# 常见问题

## 1. 为什么无法进入 DFU 模式？

有两个原因：

1. BOOT0 和 RESET 按键操作可能不正确，或者按键已经损坏。
   解决方法：（拔掉主板上的所有线缆）

   - A. 重复上面的操作教程。
   - B. 重复上面的操作教程，改用随附的主线束（CAN/USB）替代 USB-C 线缆，并将线束连接到打印机电源的 24 V（不可热插拔，接线前先断电），再使用 USB 转接板连接 SBC 的 USB 接口。
   - C. 如果上述方法无效，使用万用表的蜂鸣档测量 BOOT0 和 RESET 按键，确认按下和松开时电平状态不同。如果状态相同，说明按键物理损坏，请联系购买渠道更换。

2. STM32G0B1 与其他 STM32 不同。出厂时，它被设置为通过软件操作进入 DFU。生产过程中需要修改 BOOTSEL 配置位，使其改为通过硬件开关（按键）进入 DFU。
   如果按键操作无法进入 DFU，可能是生产时漏掉了这一步。可使用 STLINK/Jlink 配置此 BOOTSEL 位。如果没有 STlink/Jlink 或无法解决，请联系客户服务。
   具体操作如下：

   - A. 准备 STLINK/Jlink。以下以 STLINK 为例，JLINK 操作类似。
   - B. 使用 H36 背面的两个测试点 CLK 和 DIO 连接 STLINK，并使用板上的任意 GND 和 3.3 V/5 V 供电：

     ```text
     CLK <-----> SWCLK
     DIO <-----> SWDIO
     3.3V/5V <-----> 3.3V/5V
     GND <-----> GND
     ```

   - C. 将 STLINK 连接到电脑并按下图设置（此处使用 ST 官方 STM32CubeProgrammer 软件）：

     ![](/images/helplook-export-20261230--bcdacdeb0533--67f33dfc2543b.png)

   - D. 点击 CONNECT，可在区域 B 中看到 G0B1 设备。如果出现错误提示，请返回检查接线顺序和电源。
   - E. 点击 “OB” 图标，然后选择 User Configuration，向下找到 `nBOOT_SEL` 选项，点击右侧方框并取消勾选，确保此处没有勾号。

     ![](/images/helplook-export-20261230--c0cea02f2008--67f33e0d0d017.png)
     ![](/images/helplook-export-20261230--2f622be28788--67f33e1b0031d.png)

   - F. 点击下方的 “Apply” 按钮应用设置。
   - G. 为确保设置生效，建议拔下电脑上的 STLINK USB 线，再重新插入并重复上述操作，确认 `nBOOT_SEL` 已正确修改。

   完成上述操作后，G0B1 就可以通过按键进入 DFU。

# 购买渠道

[Fysetc 官方店铺](https://www.fysetc.com/)

[AliExpress 店铺](https://www.aliexpress.com/store/3480083?)

# 技术支持渠道

support@fysetc.com

[Fysetc Discord 服务器](https://discord.gg/CtENXn9N)

# 附件

- [原理图文件](https://github.com/FYSETC/H36_Combo/blob/main/H36%20V1.3%20SCH.pdf)

更多文档和配置信息请访问：https://github.com/FYSETC/H36_Combo
