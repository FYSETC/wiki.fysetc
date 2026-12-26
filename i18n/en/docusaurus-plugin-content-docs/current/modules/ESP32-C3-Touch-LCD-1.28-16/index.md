---
id: esp32-c3-touch-lcd-1-28-16
title: ESP32-C3-Touch-LCD-1.28-16 Manual
slug: /modules/esp32-c3-touch-lcd-1-28-16
sidebar_position: 1
description: "User manual for the FYSETC ESP32-C3-Touch-LCD-1.28-16 round touch display board: introduction, features, applications, hardware, software, examples and FAQ."
---

# ESP32-C3-Touch-LCD-1.28-16 Manual

## 1. Introduction {#ch-1}

ESP32-C3-Touch-LCD-1.28-16 is a round touch display development board from FYSETC, based on the Espressif ESP32-C3 (RISC-V, 2.4 GHz Wi-Fi / BLE). It integrates a 1.28-inch round touch LCD, 16 MB of SPI Flash and an onboard temperature/humidity sensor, and exposes I2C, UART, ADC and USB signals through GH1.25 connectors.

It works as a desktop status monitor for Bambu Lab printers, and can also be used by developers as a general-purpose ESP32-C3 touch HMI: connect sensors, build custom dashboards, or control a filament dry box or air purifier.

| Back (PCB) | Front (display off) | BambuHelper in use |
| --- | --- | --- |
| ![](/images/esp32-c3-touch-lcd-1-28-16-BOT.jpg) | ![](/images/esp32-c3-touch-lcd-1-28-16-TOP.jpg) | ![](/images/esp32-c3-touch-lcd-1-28-16-bambuhelper.jpg) |

**Version**: current PCB revision is **V1.1**; quote this when reporting issues or requesting support.

**Resources**

- Hardware / examples repository: <https://github.com/FYSETC/ESP32-C3-Touch-LCD-1.28-16>
- Wiki documentation: <https://fysetc.github.io/wiki.fysetc/docs/modules/esp32-c3-touch-lcd-1-28-16/>
- MOD mechanical parts: `Circular Backplate.STL` and `Circular Base.STL` in `hardware/MOD/Table Top/`.

## 2. Key features {#ch-2}

- **MCU**: ESP32-C3 with Wi-Fi and Bluetooth LE.
- **Large Flash**: the MCU is ESP32-C3FH4 plus an external W25Q128JVSIQ, 128 Mbit = 16 MB, leaving more room for images, fonts and multi-page UI than common 4 MB boards.
- **Display**: 1.28-inch round touch LCD (GC9A01 + CST816D).
- **Onboard sensor**: SHT40-N-NF temperature/humidity sensor, sharing the bus with the external I2C connector.
- **Interfaces**: USB Type-C (5 V power, native USB and flashing), GH1.25 4P USB, GH1.25 4P I2C, GH1.25 4P UART and GH1.25 2P ADC connectors.
- **Buttons**: BOOT (download mode) and RESET (reset).
- **Wireless**: elevated onboard antenna.
- **Power**: 5 V input via USB Type-C or the GH1.25 4P USB connector.
- **Mechanical**: round PCB with 4 × M2 standoffs, 16 × 24 mm spacing.

## 3. Typical applications {#ch-3}

- Bambu Lab printer desktop monitor: nozzle / bed temperature, progress, remaining time, AMS status and HMS warnings.
- USB display: serial display or touch HMI through the USB connector or Type-C port.
- Touch dashboard: connect sensors over I2C or UART and build a custom interface.
- Filament dry box controller, air purifier controller and other small IoT control projects.

## 4. Hardware guide {#ch-4}

### 4.1 Hardware specifications and operating limits

| Item | Specification / limit |
| ---- | --------------------- |
| Input voltage | 5 V via USB Type-C or GH1.25 4P USB connector (choose one; do not connect both at once) |
| Logic level | All expansion signals are 3.3 V logic; do not connect 5 V or higher |
| Onboard Flash | 16 MB (128 Mbit) |
| Display | 1.28-inch round touch LCD, GC9A01 + CST816D |
| Onboard sensor | SHT40-N-NF temperature/humidity sensor, sharing the I2C bus |
| Mounting | 4 × M2 standoffs, 16 × 24 mm spacing |

After power-on the power LED lights up and the display follows. If the screen stays blank, check the 5 V supply and the USB cable first.

### 4.2 Connector overview

| Connector | Purpose | Notes |
| --------- | ------- | ----- |
| USB Type-C | 5 V power, USB communication and firmware flashing | Use a data-capable USB cable |
| GH1.25 4P USB | 5 V input / USB communication | Alternative to Type-C power; check GND orientation to avoid reverse connection |
| GH1.25 4P I2C | External I2C sensors, or general IO | Shares the bus with the onboard sensor and touch panel; watch for address conflicts and bus load |
| GH1.25 4P UART | Serial sensors, serial displays, or general IO | 3.3 V logic |
| GH1.25 2P ADC | Analog input such as an NTC thermistor | Shares a pin with the onboard status LED and has onboard RC filtering; suited to slow sampling, not high-speed or precision ADC |


### 4.2.1 Connector pinout

Count from pin 1 as marked on the schematic. UART, I2C and ADC signal pins are 3.3 V. USB connector pin 4 is 5 V.

| Connector | 1 | 2 | 3 | 4 |
| --------- | - | - | - | - |
| GH1.25 4P UART | GND | RXD (GPIO20, board receive) | TXD (GPIO21, board transmit) | 3V3 |
| GH1.25 4P I2C | GND | SCL (GPIO9) | SDA (GPIO8) | 3V3 |
| GH1.25 4P USB | GND | D+ (GPIO19) | D- (GPIO18) | 5V |
| GH1.25 2P ADC | IO0 | GND |  |  |

Display, touch and status LED:

| Function | GPIO |
| -------- | ---- |
| LCD SCK / MOSI / CS / DC / RST / BL | 4 / 6 / 7 / 2 / 3 / 5 |
| Touch SDA / SCL / RST / INT | 8 / 9 / 1 / 10 |
| SHT40 | Shares SDA=8 and SCL=9 with touch, address 0x44 |
| WS2812 status LED | GPIO0, shared with the ADC connector |
| BOOT | GPIO9, also I2C SCL |
| USB D- / D+ | GPIO18 / GPIO19 |

For a serial device, connect its RX to the board TXD and its TX to the board RXD. The USB connector D+ / D- are the same USB signals as Type-C. Do not reuse those pins as GPIO while a computer is using USB.

### 4.3 Buttons

- **BOOT**: used to enter download mode. Holding it during normal operation pulls the I2C bus low and disrupts temperature readings and touch input, so do not hold it while the device is running.
- **RESET**: short press to restart the device.

### 4.4 Mechanical and assembly

- Round PCB with 4 onboard M2 standoffs at 16 × 24 mm spacing; avoid over-tightening M2 screws.
- `hardware/MOD/Table Top/` in the repository provides a circular backplate and base STL for desktop mounting; no extra printed fixture is required for basic installation.
- Power off before unplugging the display cable or GH1.25 connectors. The display FPC connector is a flip-lock type: lift the latch, insert the cable centred, then press the latch down.
- Take care with heat when soldering or servicing the FPC and Type-C connectors to avoid lifting pads.

> **Safety notes**
>
> - Use only a compliant 5 V USB power source; never connect 5 V or higher to I2C / UART / ADC signal pins.
> - Power off before plugging or unplugging GH1.25 connectors, and confirm pin orientation to avoid reverse connection.
> - When monitoring a printer, rely on the printer itself and the slicer for authoritative status; do not use this display as the sole safety interlock.

### 4.5 Design files and attachments

Available from the project repository:

- 3D model (STEP) and board dimensions
- Schematic and PCB drawings
- Desktop stand STL: `hardware/MOD/Table Top/Circular Backplate.STL`, `hardware/MOD/Table Top/Circular Base.STL`
- Installation and Wi-Fi setup illustrations: `software/Safety Guide/README.md`

Repository: <https://github.com/FYSETC/ESP32-C3-Touch-LCD-1.28-16>

## 5. Software guide {#ch-5}

### 5.1 Required tools

- **Flashing a ready-made firmware**: prefer the Windows one-click `flash.bat` in the product repository. You can also write the images with `esptool`. The BambuHelper web flasher does not list this board yet.
- **Building from source**: PlatformIO (with VS Code or PIO Core).
- **Serial monitor baud rate**: 115200.

### 5.2 Entering download mode

1. Connect the Type-C port to your computer with a USB cable.
2. In most cases native USB enumerates directly and no button is required.
3. If no port appears, hold BOOT, briefly press and release RESET, then release BOOT.
4. Flash after a USB CDC / serial port appears in Device Manager.

### 5.3 Flashing and updating

The product repository already contains three firmware sets and a Windows one-click flash script. Download the whole repository; do not download a single `.bin` by itself:

<https://github.com/FYSETC/ESP32-C3-Touch-LCD-1.28-16>

You can also use **Code → Download ZIP** on the repository page, then unzip it before flashing.

#### One-click flash

1. Close the Arduino IDE, the PlatformIO serial monitor, or any other serial tool so the port is free.
2. Connect the board Type-C port to the computer with a USB cable that supports data.
3. Open `software/firmware/` and enter the folder for the firmware you want:

| Folder | Firmware | Use |
| ------ | -------- | --- |
| `bambuhelper` | BambuHelper | Bambu Lab printer desktop monitor |
| `buddylab` | buddylab | Example firmware |
| `test` | Factory test | Factory test |

4. Double-click `flash.bat` in that folder.
5. The script calls the bundled `software/tools/esptool.exe`, finds the ESP32-C3 serial port, and writes the files in that folder at the correct offsets. Flash mode is DIO, 80 MHz, 16 MB.
6. `[OK] Flash complete.` means the write succeeded. The window stays open; press any key to close it.
7. If more than one board is connected, open a command prompt in that folder and run `flash.bat COM12`, replacing `COM12` with the port shown in Device Manager.

After a successful BambuHelper flash, the first boot creates the hotspot `BambuHelper-xxxx` with password `bambu1234`. Setup steps are in the [BambuHelper Setup and Configuration Guide](./bambuhelper-guide.md).

If the script reports that no serial port was found, try another data cable, or follow section 5.2 and double-click `flash.bat` again.

#### Other flashing methods

- **Web flasher**: the official BambuHelper flasher at <https://keralots.github.io/BambuHelper/> does not list this board yet. Do not pick `esp32c3_round`, whose pins differ. Use `software/firmware/bambuhelper/flash.bat` above.
- **Manual flashing**: write the BambuHelper images `bootloader.bin`, `partitions.bin`, `boot_app0.bin` and `firmware.bin` at the offsets in `software/README.md`. The buddylab and test sets have no `boot_app0.bin`. `firmware.bin` alone is the application image and belongs at `0x10000`, not `0x0`. Use DIO flash mode; the schematic connects the flash WP/HOLD pins.
- **OTA update**: once online, open the Web config page → `WiFi & System` → `Firmware update` to check for updates or upload `*-ota.bin`. Use USB and `flash.bat` for the first full flash; do not rely on OTA to change the partition table.

> **About the 16 MB Flash**
>
> This board uses external 16 MB flash (schematic part W25Q128JVSIQ) and a different partition layout from 4 MB boards. The schematic connects the flash WP/HOLD pins. When using a 16 MB partition table, perform one full firmware flash first so the partition table and OTA slots match; uploading only an OTA image onto a device with an old partition table may prevent booting.

For BambuHelper Wi-Fi setup and printer connection, see the separate guide: [BambuHelper Setup and Configuration Guide](./bambuhelper-guide.md).

## 6. Usage examples {#ch-6}

Two demos are currently available. Desktop stand STL files are in `hardware/MOD/Table Top/`:

| Example | Source | Licence / usage | Notes |
| ------- | ------ | --------------- | ----- |
| BambuHelper | <https://github.com/Keralots/BambuHelper> | Upstream MIT; attribution required for reuse / modification | Full-featured Bambu Lab monitor (Wi-Fi setup, Web config, OTA, multiple printers). Flash the firmware in `software/firmware/bambuhelper/`. See [BambuHelper Setup and Configuration Guide](./bambuhelper-guide.md) |
| buddylab | <https://leroyd.com/buddylab/> | Closed-source firmware, flashable as-is | The eight display wires match the BuddyLab Super Mini layout, so that public firmware can light the panel; touch and the humidity sensor may be unused. Follow the author's terms |

If you build a useful example, share it through the channels in [Technical support](#ch-9).

> **Licence notes**
>
> The product repository currently has no LICENSE file. Confirm reuse terms with FYSETC before redistributing the hardware files.
>
> Upstream examples carry their own licences: [BambuHelper](https://github.com/Keralots/BambuHelper) is MIT (keep its licence notice), and [buddylab](https://leroyd.com/buddylab/) is closed source (use only as permitted by its author; do not decompile or redistribute).

## 7. FAQ {#ch-7}

| Symptom | Possible cause | Fix |
| ------- | -------------- | --- |
| No display, power LED off | Poor power connection / insufficient voltage / charge-only USB cable | Try a 5 V supply or data cable; check the Type-C and connector joints |
| Screen on but blank or garbled | Display cable not seated, display parameters mismatch, colour inversion wrong | Reseat the FPC cable; check colour inversion and offset settings in the display driver |
| Touch not responding | Touch parameters not adapted, reset / interrupt misconfigured | Confirm CST816D touch parameters and the corresponding firmware macros |
| `BambuHelper-xxxx` AP not found | Wi-Fi credentials already saved, not in setup mode | Follow [BambuHelper Setup and Configuration Guide](./bambuhelper-guide.md) to re-enter setup, or clear Wi-Fi in the Web page |
| Connected to Wi-Fi but cannot open config page | Device IP changed | Look up the new IP in your router. mDNS is off by default; enable it in settings before using `bambuhelper.local` |
| Cannot connect to printer | Wrong IP / serial / Access Code, or printer LAN mode disabled | Verify all three values; ensure printer and display are on the same LAN and enable developer / LAN mode if needed |
| Abnormal temperature / humidity readings | I2C address conflict, BOOT held down pulling SCL low, excessive bus load | Release BOOT, check device addresses, shorten cables / reduce pull-up conflicts |
| Incorrect ADC readings | Shared with the onboard status LED and onboard RC filtering | Use for slow analogue input such as an NTC thermistor, or adjust external circuitry |
| Flashing fails | Serial port not detected; port busy; partition table / Flash size mismatch | Close the serial monitor, connect with a data cable, then double-click `flash.bat` in the matching folder. If no port appears, hold BOOT and reset. If more than one board is connected, run `flash.bat COM12` |
| Device fails to boot after OTA | Old partition table does not match the new OTA slots | Perform a full USB flash with the 16 MB partition table + firmware |

## 8. Acknowledgements {#ch-8}

- FYSETC hardware and open-source team
- [Keralots/BambuHelper](https://github.com/Keralots/BambuHelper) (MIT): reference desktop monitor firmware
- [leroyd.com/buddylab](https://leroyd.com/buddylab/): closed-source example firmware with matching display pins
- Espressif ESP32-C3, LovyanGFX, PlatformIO and the open-source community

## 9. Technical support {#ch-9}

- E-mail: `support@fysetc.com`
- Facebook group: <https://www.facebook.com/groups/197476557529090/>
- Wiki repository: <https://fysetc.github.io/wiki.fysetc/docs/modules/esp32-c3-touch-lcd-1-28-16/>
- When reporting an issue, include the hardware revision, firmware version, wiring and logs.

## 10. How to buy {#ch-10}

Store links are not published yet. Use the official FYSETC store or a later update of the project repository: <https://github.com/FYSETC/ESP32-C3-Touch-LCD-1.28-16>
