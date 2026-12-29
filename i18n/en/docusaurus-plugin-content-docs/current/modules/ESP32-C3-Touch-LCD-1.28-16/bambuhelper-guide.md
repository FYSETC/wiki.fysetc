---
id: esp32-c3-touch-lcd-1-28-16-bambuhelper
title: BambuHelper Setup and Configuration Guide
slug: /modules/esp32-c3-touch-lcd-1-28-16/bambuhelper
sidebar_position: 2
description: "Wi-Fi setup, Bambu Lab printer connection and daily use of BambuHelper on ESP32-C3-Touch-LCD-1.28-16."
---

# BambuHelper Setup and Configuration Guide

[BambuHelper](https://github.com/Keralots/BambuHelper) is a desktop status monitor for Bambu Lab printers, with Wi-Fi setup, Web configuration, OTA updates and multi-printer support. Flash the BambuHelper firmware from the product repository first, following the main manual's [Software guide](./index.md#ch-5), then use this guide to join Wi-Fi and connect a printer.

## 1. Wi-Fi setup and printer connection {#bh-1}

The steps below correspond to the illustrations in the repository's `software/Safety Guide/README.md`.

### 1.1 Connect to the configuration AP

On first boot (or after clearing settings), the display creates a Wi-Fi network named **BambuHelper-xxxx** (`xxxx` is the device ID). Connect to it with your phone or computer using the password:

```text
bambu1234
```

![](/images/esp32-c3-touch-lcd-1-28-16-1796440905027.png)

![](/images/esp32-c3-touch-lcd-1-28-16-1796441106678.png)

### 1.2 Enter your home Wi-Fi

Open a browser and go to:

```text
192.168.4.1
```

Enter your Wi-Fi SSID and password, then click **Save WiFi & Restart**. The device reboots and joins your network.

![](/images/esp32-c3-touch-lcd-1-28-16-1796441444847.png)

![](/images/esp32-c3-touch-lcd-1-28-16-1796441589162.png)

### 1.3 Open the device configuration page

After reboot, find the device IP in your router admin page or phone app (example: `192.168.0.xxx`) and open it in a browser.

![](/images/esp32-c3-touch-lcd-1-28-16-1796441743601.png)

![](/images/esp32-c3-touch-lcd-1-28-16-1796441793437.png)

### 1.4 Connect your Bambu Lab printer

Fill in the following on the settings page, then click **Save Printer Settings**:

- Device name (for identification)
- Printer IP address
- Printer Serial Number
- LAN Access Code (generated in the printer's LAN / developer mode settings)

![](/images/esp32-c3-touch-lcd-1-28-16-1796442232137.png)

On success the page reports a connected status and returns to the status display:

![](/images/esp32-c3-touch-lcd-1-28-16-1796442405164.png)

Standby and printing screens:

![](/images/esp32-c3-touch-lcd-1-28-16-1796449030730.png)

![](/images/esp32-c3-touch-lcd-1-28-16-1796449003811.png)

To switch printers, click **Clear Printer**, then enter the four values again and click **Save Printer Settings**:

![](/images/esp32-c3-touch-lcd-1-28-16-1796449455182.png)

## 2. Daily use and maintenance {#bh-2}

- **Status**: once online, the display cycles through temperatures, progress, remaining time, AMS and HMS information.
- **Restart / factory reset**: short-press RESET to reboot; use `WiFi & System` on the Web config page to clear settings.
- **Firmware update**: on the device IP's Web page go to `WiFi & System → Firmware update` to check for updates or upload `*-ota.bin`.
- **Unplugging the display**: power off first, then remove the cable or connector; lift the FPC latch before removing the ribbon.
- **Safety**: rely on the printer itself and the slicer for authoritative status; do not use this display as the sole safety interlock.

## 3. Licence and attribution {#bh-3}

- [BambuHelper](https://github.com/Keralots/BambuHelper) upstream is **MIT licensed**; keep its copyright and licence notice when reusing, modifying or redistributing, and note your changes.
- The product repository currently has no LICENSE file; keep the BambuHelper MIT notice.
