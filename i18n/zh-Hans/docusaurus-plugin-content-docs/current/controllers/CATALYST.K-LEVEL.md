---
id: CATALYST.K-LEVEL
title: Catalyst.K-Level
description: "Catalyst.K Leveling 负载传感器调平控制板，搭载 STM32F042F6P6 与 HX711，包含 Klipper 固件配置、刷写与负载传感器校准。"
slug: /CATALYST.K-LEVEL
sidebar_position: 15
source_file: CATALYST.K-LEVEL.md
source_language: en
helplook_source: Controllers/CATALYST.K-LEVEL.md
---

# Catalyst.K-Level

![Catalyst.K Level 控制板](/images/helplook-export-20261230--b9dc6fad133f--6b2a89a85b5be.png)

# 简介

Catalyst.K Leveling 是一套专为 3D 打印机设计的高精度调平控制方案。它集成高精度称重传感器技术并支持 Klipper 固件生态，通过实时压力监测实现出色的自动调平性能，从而提升首层打印质量和稳定性。

# 功能特点

- 主控：STM32F042F6P6（高性能 ARM Cortex-M0 32 位微控制器）。
- 称重/数据采集芯片：HX711（24 位高精度 A/D 转换器，内置稳压器）。
- 通信接口：RS-232 标准串行通信。
- 系统兼容性：全面支持 Klipper 开源固件。
- 应用：3D 打印机床面/喷嘴自动调平和压力检测。

# 应用场景

- **高精度传感：**配备专用 HX711 ADC 芯片，可实现高精度、低漂移的压力检测。
- **原生支持 Klipper：**可与 Klipper 系统无缝集成，并通过高速 RS-232 数据传输满足高精度调平计算需求。
- **紧凑设计：**布局节省空间，便于集成到不同的打印机结构中。
- **工业级控制：**采用稳定的 STM32 核心，可快速响应调平操作。

# 安装

- 安装套件前，请先将热床移至零点位置；否则调平电路板会较难安装。

# 固件配置

Catalyst.K Leveling MCU 默认使用无 Bootloader 模式，配置如下：

![固件配置示意图 1](/images/helplook-export-20261230--ea186ca1e3f1--6b2a89d6c72df.png)

![固件配置示意图 2](/images/helplook-export-20261230--388439c81a05--6b2a89e24993f.png)

## 固件上传

使用以下命令编译并上传固件：

```shell
cd ~/klipper
make flash FLASH_DEVICE=0483:df11
```

:::warning 重要
正常运行时，PA0、PA1、PA5 和 PA6 都应保持低电平，请勿将它们设为高电平。
:::

# 校准

1. 清空打印平台上的所有物品。
2. 运行以下命令启动交互式校准工具：

   ```shell
   LOAD_CELL_CALIBRATE
   ```

   校准过程包含以下三个步骤/命令：
   - `TARE`：建立零受力值，并设置 `reference_tare_counts`。
   - `CALIBRATE GRAMS="value"`：施加已知重量，计算 `counts_per_gram`。
   - `ACCEPT`：将校准结果保存到配置中。

3. 接着运行 `TARE` 命令，将负载传感器归零。

   ```shell
   TARE
   ```

4. 放置已知重量。对于安装在热床上的负载传感器，将已知重量的物体放到热床上。理想情况下，应使用接近传感器额定容量较大比例的重量（例如，5 kg 负载传感器使用 5 kg 重物）。
5. 运行 `CALIBRATE GRAMS="value"`，例如：

   ```shell
   CALIBRATE GRAMS=5000
   ```

6. 运行 `ACCEPT`。

   ```shell
   ACCEPT
   ```

7. 校准完成后运行 `SAVE_CONFIG`，然后从打印平台上取下重物。

   ```shell
   SAVE_CONFIG
   ```

# 附件与其他文档

2D、3D、SCH 和配置模板文件请访问 [GitHub](https://github.com/FYSETC/Catalyst.K_Kit/tree/main/V1.1/Catalyst.K-Level)。

# 购买渠道

www.fysetc.com

# 技术支持渠道

support@fysetc.com

https://discord.gg/jhggA25NW4