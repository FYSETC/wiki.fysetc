---
id: Changelog
title: 更新日志
slug: /Changelog
sidebar_position: 100
description: "FYSETC VORON 2.4 套件项目介绍、硬件版本、接线与固件资源。"
source_file: Changlog.md
source_language: en
displayed_sidebar: wikiSidebar
---
# FYSETC-VORON-2.4-R2-Pro CNC

## 1. 项目

GitHub - [R2 Pro CNC](https://github.com/FYSETC/FYSETC-VORON-2.4-R2-Pro/tree/main/2.4%20R2%20CNC%20V2.0/2.4%20R2%20CNC%20V2.0)

VORON 2.4 R2 V2.0 CNC 加工件及螺丝套件

此套件的安装视频教程：
https://www.youtube.com/watch?v=xVdmxemSPT4


# FYSETC-VORON-2.4-R2-Pro

![](/images/helplook-export-20261230--voron-v24--6b17e4653b248.webp)


## 1. 项目

GitHub - [R2 Pro](https://github.com/FYSETC/FYSETC-VORON-2.4-R2-Pro/tree/main)

这里是 FYSETC 为 VORON 2.4 R2 套件整理的项目资料库，方便查找相关信息。感谢 Voron 团队的出色工作，他们一直在设计优秀的打印机。

官方网站：https://vorondesign.com/voron2.4
官方 GitHub：https://github.com/VoronDesign/Voron-2/tree/V2.4r2

在此 README 文件旁的 `Voron-2-Voron2.4` 文件夹中，我们基于 VORON 官方资料做了一些小调整，例如将主板更换为 Spider 等。 

## 2. FYSETC Spider 3.0 H7
最新版本的 R2 Pro 套件可能配备 H7 Spider 主板。有关该主板固件刷写的更多信息，请查看其 [GitHub 仓库](https://github.com/FYSETC/FYSETC-SPIDER-H7)和 [Wiki 文章](https://wiki.fysetc.com/docs/SPIDERV3H7)。

## 3. FYSETC SB Combo V2
最新版本的 R2 Pro 套件可能配备 SB Combo V2 工具头板。有关该主板固件刷写的更多信息，请查看其 [GitHub 仓库](https://github.com/FYSETC/SB_Combo_V2/tree/main)和 [Wiki 文章](https://wiki.fysetc.com/docs/SBComboV2)。

## 套件包含

1. DSI5 电容式触摸屏（接口功能更强，操作更便捷）- [STL 文件](https://github.com/FYSETC/FYSETC-VORON-2.4-R2-Pro/tree/main/STLs/Skirts/HDMI5%20Display)
2. 轻量版 Stealthburner 工具头 - [STL 文件](https://github.com/FYSETC/FYSETC-VORON-2.4-R2-Pro/tree/main/STLs/Gantry/X_Axis/X_Carriage/Voron-Stealthburner)
3. 铝合金 CNC VORON TAP
4. CNC 中空龙门架
5. Sailfish High Flow V6 热端 - [STL 文件](https://github.com/FYSETC/FYSETC-VORON-2.4-R2-Pro/tree/main/STLs/Gantry/X_Axis/X_Carriage/Voron-Stealthburner/Stealthburner/Printheads/phaetus_dragon)

# FYSETC-VORON-2.4

![](/images/helplook-export-20261230--voron-v24--6b17e7221c725.jpg)


## 1. 项目

这里是 FYSETC 为 VORON 2.4 套件整理的项目资料库，方便查找相关信息。感谢 Voron 团队的出色工作，他们一直在设计优秀的打印机。

官方网站：https://vorondesign.com/voron2.4
官方 GitHub：https://github.com/VoronDesign/Voron-2/tree/V2.4r2

在此 README 文件旁的 `Voron-2-Voron2.4` 文件夹中，我们基于 VORON 官方资料做了一些小调整，例如将主板更换为 Spider 等。 

## 2. BOM 与变更

请[点击此处](https://github.com/FYSETC/FYSETC-Voron-2/blob/main/BOM.md)查看 BOM。

### VORON 2.4 R2

## 3. 额外配件

除了 Voron 采购指南中列出的部件外，我们还为你提供了一些实用的额外配件。

### 风扇接线端子

![](/images/helplook-export-20261230--voron-v24--6b17e76b7dbb4.jpg)


此接线端子用于连接风扇。可以将两个或更多风扇接到端子的一侧，再将另一侧接到 Spider 主板。这样就可以通过 Spider 上的一个控制引脚控制这些风扇。

## 4. 打印部件

所有打印部件都可以在 Voron [官方网站](https://vorondesign.com/voron2.4)和 Voron [GitHub 仓库](https://github.com/VoronDesign/Voron-2)中找到。

我们的 VORON 2.4 套件不包含打印部件。Voron 官方会为机器中的部分打印件提供不同方案。例如，VORON 机器后部的接线面板可以选择 [plug_panel](https://github.com/VoronDesign/Voron-2/blob/Voron2.4/STLs/VORON2.4/Electronics_Compartment/Plug_Panel/plug_panel.stl) 或 [plug_panel_filtered_mains](https://github.com/VoronDesign/Voron-2/blob/Voron2.4/STLs/VORON2.4/Electronics_Compartment/Plug_Panel/plug_panel_filtered_mains.stl)。我们的套件也需要选定对应方案，下面是我们的选择。

| 版本 1.0                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | 版本 1.1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | 版本 1.2                                                                                                                                                                                                                                                                                                                                                                                                                                | 版本 1.3                                                                                                                                                                                                                                                                                                                                                                                                                                | R2                                                                                                                        |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| [plug panel](https://github.com/VoronDesign/Voron-2/blob/Voron2.4/STLs/VORON2.4/Electronics_Compartment/Plug_Panel/plug_panel.stl), [Microswitch edge pod](https://github.com/VoronDesign/VoronUsers/blob/master/printer_mods/randell/Microswitch_Endstop/Microswitch_Edge_Pod.stl), [Z Chain mount part 1](https://github.com/FYSETC/FYSETC-Voron-2/blob/main/Z_Chain_Lower_Mount.STL), [Z Chain mount part 2](https://github.com/FYSETC/FYSETC-Voron-2/blob/main/Z_Chain_Upper_Mount.STL), Spider 主板支架 | [plug panel](https://github.com/VoronDesign/Voron-2/blob/Voron2.4/STLs/VORON2.4/Electronics_Compartment/Plug_Panel/plug_panel.stl), [Microswitch edge pod](https://github.com/VoronDesign/VoronUsers/blob/master/printer_mods/randell/Microswitch_Endstop/Microswitch_Edge_Pod.stl), [Z Chain mount part 1](https://github.com/FYSETC/FYSETC-Voron-2/blob/main/Z_Chain_Lower_Mount.STL), [Z Chain mount part 2](https://github.com/FYSETC/FYSETC-Voron-2/blob/main/Z_Chain_Upper_Mount.STL), Spider 主板支架 | [plug panel](https://github.com/VoronDesign/Voron-2/blob/Voron2.4/STLs/VORON2.4/Electronics_Compartment/Plug_Panel/plug_panel.stl), [Microswitch edge pod](https://github.com/VoronDesign/VoronUsers/blob/master/printer_mods/randell/Microswitch_Endstop/Microswitch_Edge_Pod.stl), [Z Chain mount part](https://github.com/VoronDesign/VoronUsers/tree/master/printer_mods/KiloQubit/VORON_2.4_Z_Chain_3_Hole_Mounts), Spider 主板支架 | [plug panel](https://github.com/VoronDesign/Voron-2/blob/Voron2.4/STLs/VORON2.4/Electronics_Compartment/Plug_Panel/plug_panel.stl), [Microswitch edge pod](https://github.com/VoronDesign/VoronUsers/blob/master/printer_mods/randell/Microswitch_Endstop/Microswitch_Edge_Pod.stl), [Z Chain mount part](https://github.com/VoronDesign/VoronUsers/tree/master/printer_mods/KiloQubit/VORON_2.4_Z_Chain_3_Hole_Mounts), Spider 主板支架 | [Microswitch_Z_Endstop_new_shorter](https://github.com/VoronDesign/Voron-Hardware/tree/master/Microswitch_Z_Endstop/STLs) |

## 5. 接线

### 5.1 Spider 1.x 接线

可参考 Spider 接线说明（[点击此处](https://github.com/FYSETC/FYSETC-SPIDER#3-hardware-guide)）。

***注意：设置风扇跳线前，请先确认风扇电压。下方示意图中的风扇跳线均设置为 24 V。***


### 5.2 Spider v2.2 接线

#### 5.2.1 VORON 2.4 套件接线

请查看接线 PDF 文件：[点击此处](https://github.com/FYSETC/FYSETC-Voron-2/blob/main/VORON2.4_SPIDER_V22_WIRING.pdf)。

#### 5.2.2 VORON 2.4 R2 套件接线

##### Spider 2.2

请查看接线 PDF 文件：[点击此处](https://github.com/FYSETC/FYSETC-Voron-2/blob/main/VORON2.4R2_SPIDER_V22_Wiring_S.pdf)。


请查看接线 PDF 文件：[点击此处](https://github.com/FYSETC/FYSETC-Voron-2/blob/main/VORON2.4R2_SPIDER_V22_Wiring.pdf)。

##### Spider 2.3

请查看接线 PDF 文件：[点击此处](https://github.com/FYSETC/FYSETC-Voron-2/blob/main/VORON2.4R2_SPIDER_V23_Wiring_S.pdf)。

请查看接线 PDF 文件：[点击此处](https://github.com/FYSETC/FYSETC-Voron-2/blob/main/VORON2.4R2_SPIDER_V23_Wiring.pdf)。

### 5.3 XY 限位开关

![](/images/helplook-export-20261230--voron-v24--6b17e8a5ad82c.jpg)


## 6. 固件与操作系统

你可以在 VORON GitHub [此处](https://github.com/VoronDesign/Voron-2/tree/Voron2.4/firmware/klipper_configurations/Spider)、我们的 Spider GitHub [此处](https://github.com/FYSETC/FYSETC-SPIDER/blob/main/firmware/Klipper/printer.cfg)或 Gitee [此处](https://gitee.com/fysetc-mirrors/FYSETC-SPIDER/tree/main/firmware/Klipper)查找 Klipper `printer.cfg` 示例。预编译固件和系统镜像位于此 `README` 文件旁的 `firmware&OS` 文件夹中。

## 7. 套件购买