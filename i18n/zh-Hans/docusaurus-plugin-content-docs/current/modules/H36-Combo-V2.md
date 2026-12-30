---
id: H36-Combo-V2
title: H36 Combo V2
description: "H36 Combo V2 高温 Klipper 工具板，基于 STM32G431CBT3，CAN 模式最高支持 125°C，涵盖引脚定义、风扇接线、USB/CAN 通信与固件刷写。"
slug: /H36-Combo-V2
sidebar_position: 10
source_file: H36 Combo V2.md
source_language: en
helplook_source: "Modules/H36 Combo V2.md"
---

![产品图](/images/helplook-export-20261230--20360396d66d--8e5ac7440b4240172e1cefc33698d1b0.png)

:::warning 注意

- 由于没有耐受 125°C 的 USB 集线器芯片，板卡在 125°C 环境下只能使用 CANBUS 模式。
- Klipper 目前不支持工作于 125°C 环境的加速度计，因此板卡在该温度环境下不能使用加速度计。H36 默认使用 ADXL345，最高工作温度为 85°C；可选购价格较高、最高工作温度为 105°C 的 ADXL345-EP。

:::

<!--
:::danger 丝印错误（旧版说明）
V2.0 也有相同的丝印错误：
HE0 加热器接口的正负极丝印标记相反。接线前请参考以下说明，避免损坏主板和元件。
![旧版丝印示意图](/images/helplook-export-20261230--041dbb6f905b--6979758fea425.png)
:::
-->

:::danger 丝印错误

HE0 顶层丝印的正负极标记有误，正负极对调；底层丝印正确。请参考下图和引脚定义进行接线。
![HE0 丝印示意图](/images/helplook-export-20261230--6001cdd02443--69999003506a0.png)

:::

# 简介

H36 Combo V2.0 是一款运行 Klipper 固件的新设计**高温工具板**。它基于 STM32G431CBT3，最高工作温度可达 **125°C（仅限 CAN 模式）**。板卡支持 CANBUS 和 USB 两种通信方式。板载 USBHUB 最多提供两个 USB 接口（或一个 CAN 接口和一个 USB 接口），可用于连接 IDM 扫描调平传感器摄像头等设备。

# 版本说明

V2.0（当前销售版本）

1. MCU 更换为 STM32G431CBT3。
2. 重新分配引脚。
3. 引出 SWD 接口的排针。
4. 插入 USB-C 接口后，会自动切换到 USB 通信。

# 功能特点

- STM32G431CBT3 MCU，最高工作温度 **125°C**，支持 Klipper 固件。
- 6 层 PCB，采用全固态电容和钽电容，散热性能更好。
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

| 功能 | H36 Combo V2.0 | H36 Combo V1 | SB Combo V2 | SB TH CAN V1.3 |
| --- | --- | --- | --- | --- |
| 微控制器 | STM32G431CBT3 | STM32G0B1T3 | STM32F072CBT6 | STM32F072CBT6 |
| 加速度计 | ADXL345 | ADXL345 | ADXL345 | ADXL345 |
| USB 接口 | 2 + 1（MCU），由 CH334P 供电 | 2 + 1（MCU），由 CH334P 供电 | 2 + 1（MCU）+ 1（辅助板），由 CH334P 供电 | 1 |
| CANBUS | 1 + 1（MCU） | 1 + 1（MCU） | 1 + 1（MCU） | 1 |
| 风扇 | 4（1×2 针、3×3 针） | 4（1×2 针、3×3 针） | 3 + 2（辅助板上） | 2 |
| 加热输出 | 1 | 1 | 1 | 1 |
| 温度测量 | 1（PH2.0 接口）+ 1（板载热敏电阻） | 1（PH2.0 接口）+ 1（板载热敏电阻） | 1（PH2.0 接口）+ 1（板载热敏电阻） | 1（PH2.0 接口） |
| 电压监测 | 5V、24V | 5V、24V | 5V、24V | - |
| 电机驱动 | TMC2209 | TMC2209 | TMC2209 | TMC2209 |
| 信号输入和输出 | 5（PH2.0）+ 7（排针） | 5（PH2.0）+ 7（排针） | 3 | 3 |
| RGB 灯带控制 | 默认 2 路，最多 5 路 | 默认 2 路，最多 5 路 | 1 + 1（辅助板上） | 1 |
| 是否支持辅助板 | 否 | 否 | 是 | 否 |
| 板载安装螺母 | 否 | 否 | 是 | 否 |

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

![](/images/helplook-export-20261230--a0984797986b--69d77b7db7721.png)

感谢 Esoterical 制作此图。

```python
IO.0: PB3
IO.1: PB4
IO.2: PB5
IO.3/RGB0: PA10
IO.4/RGB1: PA9
# IO.0 - IO.4 带电平转换（上拉），可用作 5V/24V 电平输入或输出！

FAN0: PB12
FAN0_TACH: PB14 
FAN1: PB2
FAN1_TACH: PB1 
FAN2: PB0
FAN3: PB15
FAN3_TACH: PA8 

Heat: PB13
Thermistor (2.2k pull up): PA3

Driver_EN: PC14
Driver_DIR: PC15
Driver_STEP: PB9
Driver_UART: PB6
Driver_DIAG: PA13

ADXL345
spi_bus: spi1
adxl345_cs_pin: PA4
adxl345_spi_software_sclk_pin: PA5
adxl345_spi_software_miso_pin: PA6
adxl345_spi_software_mosi_pin: PA7

CAN_RX: PA11
CAN_TX: PA12

Thermistor next to TMC2209 (4.7k pull up) : PA0

CAN USB switch: PA2
# 低电平逻辑 = COM 连接 A 端口（CANBUS）
# 高电平逻辑 = COM 连接 B 端口（USB）
```

## 扩展引脚功能

| 引脚编号 | 引脚名称 | 引脚类型 | IO 结构 | 复用功能 | 其他功能 |
| --- | --- | --- | --- | --- | --- |
| 37 | PA13 | I/O | FT_f | SWDIO-JTMS,TIM16_CH1N,I2C1_SCL,IR_OUT,USART3_CTS,TIM4_CH3,SAI1_SD_B,EVENTOUT | - |
| 38 | PA14 | I/O | FT_f | SWCLK-JTCK,LPTIM1_OUT,I2C1_SDA,TIM8_CH2,TIM1_BKIN,USART2_TX,SAI1_FS_B,EVENTOUT | - |
| 39 | PA15 | I/O | FT_f | JTDI,TIM2_CH1,TIM8_CH1,I2C1_SCL,SPI1_NSS,SPI3_NSS/I2S3_WS,USART2_RX,UART4_RTS_DE,TIM1_BKIN,TIM2_ETR,EVENTOUT | - |
| | PB7 | I/O | FT_f | TIM17_CH1N,TIM4_CH2,I2C1_SDA,TIM8_BKIN,USART1_RX,COMP3_OUT,TIM3_CH4,LPTIM1_IN2,UART4_CTS,EVENTOUT | - |
| 9 | PA1 | I/O | TT_a | RTC_REFIN,TIM2_CH2,USART2_RTS_DE,TIM15_CH1N,EVENTOUT | ADC12_IN2,COMP1_INP,OPAMP1_VINP,OPAMP3_VINP |
| 22 | PB10 | I/O | TT_a | TIM2_CH3,USART3_TX,LPUART1_RX,TIM1_BKIN,SAI1_SCK_A,EVENTOUT | OPAMP3_VINM |
| 25 | PB11 | I/O | FT_a | TIM2_CH4,USART3_RX,LPUART1_TX,EVENTOUT | ADC12_IN14 |

**更多信息请参考 STM32G431CBT3 数据手册。**

:::note 硬件 I2C 的使用方法

- 根据 Klipper 中的 G431 头文件，应选择 PA13/PA14 或 PA14/PA15 作为硬件 I2C 接口，以连接 I2C Eddy 等外部设备。
- 根据部分用户反馈，PA14/PA15 似乎更容易使用。
- 也可以参考 Klipper 文档：
  https://www.klipper3d.org/Config_Reference.html?h=i2c#common-i2c-settings

![](/images/helplook-export-20261230--fb0ab68aa3d1--6a180cfe377ed.png)

:::

## 接口说明

IO.0 和 IO.1 位于同一个接口，可用作 X/Y 限位；IO.2 可用作探针。此外，IO.0–IO.5 均带电平转换（带上拉电阻）；IO.0/IO.1 和 IO.2 使用排针选择电压（5 V 或 24 V），IO.3 和 IO.4 使用焊盘选择电压（5 V 或 24 V）。所有 IO 均可配置为输入或输出，例如用于 RGB、舵机、限位开关等，可根据需求进行配置。

![](/images/helplook-export-20261230--48c4d286d170--697b044c2526d.png)

| 接口 | 引脚 | 默认功能 | 备用功能 |
| --- | --- | --- | --- |
| 电源输入 | USB (PA11,PA12)<br>CANBUS (PA11,PA12) | 电源和通信输入；可选 USB 2.0 或 CANBUS，由 PA2 电平决定。 | |
| Fan0 | FAN0: PB12<br>FAN0_TACH: PB14 | MOSFET 输出，用于 2/3 针风扇；默认电压由排针电压选择器决定。 | |
| Fan1 | FAN1: PB2<br>FAN1_TACH: PB1 | MOSFET 输出，用于 2/3 针风扇；默认电压由排针电压选择器决定。 | |
| Fan2 | PB0 | MOSFET 输出，用于 2 针风扇；默认电压为 VIN。<br>**（焊盘电压选择）** | |
| Fan3 | FAN3: PB15<br>FAN3_TACH: PA8 | MOSFET 输出，用于 2/3 针风扇；默认电压为 VIN。<br>**（焊盘电压选择）** | |
| IO.0+1 | PB3、PB4 | 数字输入，可用于 X/Y 限位、微动开关或霍尔传感器。<br>**（排针电压选择）** | 数字输出 |
| IO.2 | PB5 | 数字输入，可用于 Z 探针、接近开关或 Klicky 等。<br>**（排针电压选择）** | 数字输出 |
| IO.3/RGB0 | PA10 | 5 V 数字输出，默认 5 V 供电，可用于 5 V WS2812/SK6812 RGB 灯带或舵机。<br>**（焊盘电压选择）** | 数字输入 |
| IO.4/RGB1 | PA9 | 5 V 数字输出，默认 24 V 供电，可用于 24 V WS2812/SK6812 RGB 灯带或舵机。<br>**（焊盘电压选择）** | 数字输入 |
| USB1 | | USB 2.0 | J2 |
| USB2/CAN | | USB 2.0 或 CANBUS 2.0；由 PA2 电平决定。 | J1 |
| TE0 | PA3 | ADC 输入，2.2K 上拉，用于测量打印头温度。 | |
| HE0 | PB13 | MOSFET 输出，用于控制加热棒，最高 5 A。 | |
| MOTOR | | 用于两相步进电机。 | |
| USB1、USB-C 接口 | | 连接到 CH334P HUB 芯片，最多支持 4 个 USB 2.0 设备（MCU/USB1/USB2/USB3）。 | |

## 风扇连接

## 两线风扇

如果打印头（例如 A4T）使用两个模型冷却风扇，可以通过 [[multi_pin]](https://www.klipper3d.org/Config_Reference.html?h=multi#multi_pin) 同时控制它们。

例如，若风扇连接到 Fan1 和 Fan2，配置如下：

```ini
[multi_pin cooling] # 两个模型冷却风扇
pins: H36_combo:PB2, H36_combo:PB0

[fan] # 模型冷却风扇
pin: multi_pin: cooling
max_power: 1.0
kick_start_time: 0.5
cycle_time: 0.002
hardware_pwm: false
shutdown_speed: 0
```

## 三线风扇

三线风扇可按上方引脚定义进行连接。

## 四线风扇

:::info 说明
此说明基于 Creality K1 的 4020 鼓风机，感谢用户 EAZY 提供此接线方案。
:::

四线风扇需要使用两个接口，分别控制 PWM 线和监测 TACH 线。

### H36 Combo V2 接线

**Fan0：**

24V > V  
GND > PB12  
TACH > PB14

**IO.3：**

PWM > PA10

![](/images/helplook-export-20261230--4fb3cb568d62--6a390ab28fb2d.png)

### Creality 4020 鼓风机引脚定义

红线 > 24V  
黑线 > GND  
绿线 > PWM  
黄线 > TACH

![](/images/helplook-export-20261230--d46b312234c8--6a3904e66c489.jpg)

### 配置

```ini
[output_pin fan0_power] # PB12 为 MOSFET，保持模型冷却风扇的 24 V 供电
pin: H36_combo:PB12
value: 1
shutdown_value: 0

[fan] # 模型冷却风扇 PWM
pin: H36_combo:PA10
max_power: 1.0
shutdown_speed: 0.0
cycle_time: 0.00004   # 四线 PWM 风扇使用 25 kHz
hardware_pwm: false
kick_start_time: 0.5
tachometer_pin: ^H36_combo:PB14
```

## USB/CAN 选择

XT30 和 USB2/CAN 都使用 CAN 通信，请参考下图通过 CAN 连接 H36。

XT30 和 USB2/CAN 都使用 USB 通信，请参考下图通过 USB 连接 H36。

## 排针跳线

IO.0+1、IO.2、Fan0 和 Fan1 可通过跳线帽选择供电电压。如下图所示，左侧两针短接为 24 V，右侧两针短接为 5 V。

![](/images/helplook-export-20261230--c449adfffba0--697b03e89ab6d.png)

:::note 注意
如果将这些接口用作输出，输出高电平电压将与跳线选择的电压一致。请确认外设能够承受该电压范围。通常只有 3D 打印机配件中的 SSR 可以承受 9–36 V 的控制电压。
:::

# LED 指示灯

![LED 指示灯](/images/helplook-export-20261230--4f92229007f3--20d025b434609f925ec7500ab7cb5aa2.png)

| LED 名称 | 指示说明 | 备注 |
| --- | --- | --- |
| 3V3 | 亮起：电源正常。<br>熄灭：电源故障。<br>3.3 V 由 24 V 经 DC-DC 转换为 5 V，再经 LDO 转换得到，因此可能是 24 V、5 V 或 3.3 V 电源短路/断路。 | 红色 |
| HUB | 亮起：USB 至少连接了一个设备。<br>熄灭：USB 未连接设备。 | 红色 |
| STATUS | 使用 katakulpt 时：闪烁表示正在进入下载模式；熄灭/常亮表示未处于下载模式，状态通常由配置决定。LED 由 PC13 控制，高电平时点亮。自定义使用请参考 julianschill/klipper-led_effect。 | 红色 |
| HEAT | 根据加热 PWM 亮起或闪烁。 | 红色 |
| USB | USB 通信指示；在配置菜单中使用 “PA2”。 | 红色 |
| CAN | CAN 通信指示；在配置菜单中使用 “!PA2”。 | 绿色 |

# 通信

## 连接到 Raspberry Pi

H36 Combo V2 可通过 USB 或 CANBUS 连接 Raspberry Pi。通过 PA2 选择通信方式，参见“USB/CAN 选择”。

### 通过 CAN 连接

![CAN 接线图](/images/helplook-export-20261230--35310a92c8c6--82edbaee1942dcb917a061effbce6497.png)

Raspberry Pi 没有内置 CANBUS 接口，因此通常需要通过扩展芯片增加 CANBUS 接口后再连接。常见设备包括 MCP2518 SPI 转 CAN 模块（CanHat）、USB 转 CAN 模块（例如 UCAN）、Klipper USB 转 CAN Bridge Mode，以及带原生 CAN 接口的 Linux 主机（例如 CM68）。

### 通过 USB 连接

使用 USB 连接时，可使用我们提供的转接板直接连接 Raspberry Pi 的 USB 接口。

![](/images/helplook-export-20261230--572b024af970--6b2a8efea9a65.png)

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

**USB**
![](/images/helplook-export-20261230--35db7e0be538--6979e5c000172.png)
**CAN**
![](/images/helplook-export-20261230--2cf3a7b6a75b--6979e60a4472e.png)

```shell
cd ~/klipper
make menuconfig
make
cd ~/katapult/scripts
# 使用 CAN 通信时
python3 flashtool.py -i can0 -f ~/klipper/out/klipper.bin -u <uuid>
# 使用 USB 通信时
python3 flashtool.py -d <serial device> -b <baud_rate> -f ~/klipper/out/klipper.bin
```

**USB**
![](/images/helplook-export-20261230--134432403846--6979d4e72fcff.png)
**CAN**
![](/images/helplook-export-20261230--cbdb5d543c97--6979d538f0b99.png)

### Klipper 无 Bootloader 模式

H36 默认使用无 Bootloader 模式，配置如下：

**USB**
![](/images/helplook-export-20261230--a05bb9c925d5--6979d5a383a76.png)
**CAN**
![](/images/helplook-export-20261230--466b1b478f07--6979d5d575df0.png)

## 固件上传

![](/images/helplook-export-20261230--637eb7a9f52a--8aa7988623ca2a23f68edf82ee9ea180.png)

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

https://github.com/FYSETC/H36_Combo_V2

# 购买渠道

www.fysetc.com

# 技术支持渠道

support@fysetc.com

[Discord 服务器](https://discord.gg/RXuwedUkB9)
