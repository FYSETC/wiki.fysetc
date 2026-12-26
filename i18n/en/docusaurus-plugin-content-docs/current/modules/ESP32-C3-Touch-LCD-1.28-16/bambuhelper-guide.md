---
id: esp32-c3-touch-lcd-1-28-16-bambuhelper
title: BambuHelper Setup and Configuration Guide
slug: /modules/esp32-c3-touch-lcd-1-28-16/bambuhelper
sidebar_position: 2
description: "Wi-Fi setup, Bambu Lab printer connection and firmware porting notes for BambuHelper on ESP32-C3-Touch-LCD-1.28-16."
---

# BambuHelper Setup and Configuration Guide

[BambuHelper](https://github.com/Keralots/BambuHelper) is a desktop status monitor for Bambu Lab printers, with Wi-Fi setup, Web configuration, OTA updates and multi-printer support. The upstream `esp32c3_round` environment uses different pins from this board, so adaptation is required.

> **Note**: Modifications and pull requests to upstream BambuHelper are handled by the project maintainer. This guide summarises conventions found by reading the source, for users and second-party developers; it does not imply that changes have been submitted upstream. For generic flashing steps, see the main manual's [Software guide](./index.md#ch-5).

## Table of contents

- [1. Wi-Fi setup and printer connection](#bh-1)
- [2. Daily use and maintenance](#bh-2)
- [3. Developer porting conventions](#bh-3)
- [4. Licence and attribution](#bh-4)

---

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

## 3. Developer porting conventions {#bh-3}

When adding a board variant or changing board-level configuration for BambuHelper, follow these conventions rather than editing business logic directly.

### 3.1 Directory and build

| Path | Role |
| ---- | ---- |
| `platformio.ini` | Main build config; `default_envs` sets defaults, `extra_configs = boards/*.ini` imports community boards |
| `boards/*.ini` | One `[env:xxx]` per board, injecting pins and capability macros via `build_flags` |
| `include/config.h` | Board → capability macro mapping and default pins; business logic tests capability macros |
| `include/diy_display_config.h` | Compile-time validation of DIY display settings (preprocessor only, no LovyanGFX types) |
| `src/lgfx_boards.h` | LovyanGFX board selector; each branch defines a `static _tft_instance` |
| `src/display_ui.cpp` | The only file that includes `lgfx_boards.h` |
| `src/button_touch_*.cpp` | Touch backends (CST816 / FT6336 / GT911 / XPT2046 etc.) |
| `tools/release.py` | Board set included in the Web Flasher / official releases |

Example build commands:

```bash
pio run -e esp32c3_round          # existing upstream env (pins differ from this board)
pio run -e fysetc_c3_128          # hypothetical new adaptation env
```

### 3.2 Board selection order: specific first

`src/lgfx_boards.h` uses an `#if / #elif / #else` chain to select exactly one board. Order matters:

```cpp
#if defined(BOARD_IS_DIY)
// DIY must come first so DIY pins win when BOARD_IS_C3 is also defined
#elif defined(BOARD_IS_S3_ROUND)
#elif defined(BOARD_IS_C3_ROUND)
// C3 round must come before generic BOARD_IS_C3
#elif defined(BOARD_IS_C3)
...
#else
#error "No board variant defined ..."
#endif
```

> **Common pitfall**: upstream `boards/esp32c3_round.ini` targets an **ESP32-C3 Super Mini + bare 7-pin GC9A01 module** with SCL=21, MOSI=20, DC=7, CS=6, RES=10 and recommended runtime backlight GPIO5. This board uses **SCL=4, MOSI=6, DC=2, CS=7, RES=3**, so that environment cannot be used directly.

### 3.3 Capability macro conventions

- Board → capability mappings live only in `config.h` / `lgfx_boards.h` / `diy_display_config.h`.
- Business logic tests **capability macros**, never board names.
- Every new capability macro is explicitly defined as `0` or `1` and tested with `#if CAP`, so typos evaluate to 0 and are caught by the full build matrix.

Relevant capability macros:

| Macro | Meaning |
| ----- | ------- |
| `BOARD_IS_C3` | Enables C3 RF / USB / memory handling, e.g. `BOARD_NEEDS_WIFI_TX_LIMIT=1`, `HAS_ERROR_TEXT_TABLE=0` |
| `BOARD_LOW_RAM` | Reduces UI memory use on low-RAM boards (upstream ESP32-C3 env) |
| `ARDUINO_USB_CDC_ON_BOOT` | Uses native C3 USB CDC |
| `ENABLE_OTA_AUTO` | Enables OTA |
| `BACKLIGHT_PIN` | Build-time backlight GPIO; round displays can select `BACKLIGHT_PIN_RUNTIME` on the Web page |
| `BACKLIGHT_PIN_SUGGEST` | Suggested round-display backlight value; 5 for this board |

`lgfx_boards.h` may only be included by `display_ui.cpp`: each branch declares a file-scope `static _tft_instance`, so including it twice creates independent panel instances.

### 3.4 DIY display target: recommended no-C++-change path

Upstream offers a generic DIY SPI display target whose settings come entirely from `DIY_*` build flags in `boards/*.ini` and are validated at compile time in `include/diy_display_config.h`. For this board (GC9A01 + CST816D):

| Required macro | Recommended value | Basis |
| -------------- | ----------------- | ----- |
| `BOARD_IS_DIY=1` | Required | Enables the generic DIY branch, placed first in the selection chain |
| `BOARD_IS_C3=1` | Recommended | Keeps C3 Wi-Fi / Improv fixes; DIY display config takes priority |
| `DIY_PANEL_GC9A01=1` | 1.28-inch round display | Only one driver may be selected: GC9A01 / ST7789 / ILI9341 / ST7796 |
| `DISPLAY_ROUND_240=1` | 240 × 240 round layout | GC9A01 requires `DISPLAY_ROUND_240` and no other `DISPLAY_*` |
| `DIY_PIN_SCLK` | `4` | LCD clock |
| `DIY_PIN_MOSI` | `6` | LCD data |
| `DIY_PIN_DC` | `2` | LCD data/command select |
| `DIY_PIN_CS` | `7` | LCD chip select |
| `DIY_PIN_RST` | `3` | LCD reset |
| `BACKLIGHT_PIN` | `5` | Backlight enable, active high |
| `DIY_SPI_HOST` | `SPI2_HOST` | ESP32-C3 general SPI2 |
| `DIY_FREQ_WRITE` | `40000000` | Start at 40 MHz, lower if needed |
| `DIY_INVERT` | `1` | GC9A01 usually needs inversion; try 0 or toggle in Web UI if colours are wrong |

Optional: `DIY_PIN_MISO=-1`, `DIY_OFFSET_X/Y=0`, `DIY_RGB_ORDER=0`, `DIY_OFFSET_ROTATION=0`. `DIY_PANEL_W/H` must equal the layout's `SCREEN_W × SCREEN_H` (240 × 240 here); offsets must be non-negative and `offset + panel` must not exceed `DIY_MEM_W/H`.

Compile-time validation rejects mismatched driver/layout, multiple `DISPLAY_*`, `DISPLAY_CYD`, missing required pins and visible windows exceeding GRAM.

### 3.5 Touch, buzzer and status LED

- **Touch**: this board uses a **CST816D** touch controller; select the CST816 backend and set its `*_SDA / *_SCL / *_RST / *_IRQ` macros (I2C SCL=GPIO9, SDA=GPIO8, RST=GPIO1, INT=GPIO10). The `buddylab_c3_16mb` environment in `software/boards/ESP32-C3-Touch-LCD-1.28-16.ini` already sets the touch and SHT40 pins. The generic DIY target does not assume those GPIOs; set them in the board file or on the Web page.
- **Buzzer**: no dedicated onboard pin; if you add an external buzzer, set `BUZZER_DEFAULT_PIN=0` and configure it on the Web page, avoiding display and I2C pins.
- **Status LED**: the onboard status LED data line is on GPIO0, shared with the ADC connector; make sure the ADC connector is not used as analogue input at the same time. `LED_DEFAULT_PIN=0` leaves it disabled by default for user configuration.
- **Buttons**: BOOT doubles as the download-mode key and I2C SCL, RESET is the reset key; neither is suitable as a general user button in firmware.

### 3.6 Minimal checklist for contributing a new board

To contribute support for this board upstream:

1. `boards/fysetc_c3_128.ini` (or similar): one unique `[env:]`, reusing `${common.lib_deps}` and `${no_exceptions.build_flags}`; for 16 MB Flash set `board_build.partitions = partitions_16mb.csv`, `board_upload.flash_size = 16MB`, `board_upload.maximum_size = 16777216`.
2. Explicit `BOARD_VARIANT` / `BOARD_NAME` / `BOARD_PANEL`, e.g. `BOARD_VARIANT="fysetc_c3_128"`.
3. Define all pins and capability macros only in board config / capability mapping, never in business logic.
4. Document wiring and test results in `README.md` / `boards/DIY-DISPLAY-HOWTO.md`.
5. Verify with `pio run -e <env>`; if joining official releases, register the board in `tools/release.py`'s Web Flasher board set.

> **Benefit of 16 MB Flash**: more room for images, fonts and extra UI pages. Upstream C3 environments default to a 4 MB partition table; when porting to 16 MB hardware, switch to a 16 MB partition table and perform a full flash so OTA slot sizes match.

## 4. Licence and attribution {#bh-4}

- [BambuHelper](https://github.com/Keralots/BambuHelper) upstream is **MIT licensed**; keep its copyright and licence notice when reusing, modifying or redistributing, and note your changes.
- The product repository currently has no LICENSE file; keep the BambuHelper MIT notice.
