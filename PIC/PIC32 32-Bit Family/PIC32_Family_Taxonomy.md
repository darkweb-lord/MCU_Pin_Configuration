# Microchip PIC32 Microcontroller Family Tree

Microchip’s **PIC32** portfolio is divided into two main architectural branches: **PIC32M** (MIPS32®-based MCUs) and **PIC32C** (Arm® Cortex®-based MCUs).

## Family Hierarchy

```text
Microchip PIC32 (32-Bit MCUs)
│
├── 1. PIC32M Family (MIPS32® Core Architecture)
│   ├── PIC32MM (MIPS32 microAptiv™ UC @ 25 MHz — eXtreme Low Power / Low Cost)
│   │   ├── PIC32MM GPL (Ultra-low power, 20–40 pins, Core Independent Peripherals)
│   │   └── PIC32MM GPM (Adds USB 2.0 OTG, up to 256 KB Flash, 28–64 pins)
│   │
│   ├── PIC32MX (MIPS32 M4K® @ 40–120 MHz — General Purpose & Connectivity)
│   │   ├── PIC32MX1xx / MX2xx (Entry general purpose; MX2 adds USB 2.0 OTG)
│   │   ├── PIC32MX3xx / MX4xx (Mid-range general purpose; MX4 adds USB 2.0 OTG)
│   │   └── PIC32MX5xx / MX6xx / MX7xx (USB on all; MX5 adds CAN 2.0B, MX6 adds Ethernet, MX7 adds both)
│   │
│   ├── PIC32MK (MIPS32 microAptiv™ @ 120 MHz + FPU — Motor Control & Rich Analog)
│   │   ├── PIC32MK GP / GPG / GPK (General purpose; CAN-FD on GPG/GPK, CAN 2.0 on older GPD/GPE; no USB on GPG)
│   │   └── PIC32MK MC / MCJ / MCM / MCA (Motor control PWM, QEI; CAN-FD on MCJ/MCM, CAN 2.0 on older MCF)
│   │
│   └── PIC32MZ (MIPS32 microAptiv™ / M-Class @ 200–252 MHz + FPU — High Performance)
│       ├── PIC32MZ EF (Embedded Connectivity with FPU: Ethernet, HS-USB, CAN, SQI, EBI)
│       ├── PIC32MZ DA (Graphics & GUI: 2D GPU, 3-layer display controller, integrated DDR2)
│       └── PIC32MZ W1 (Wireless SoC: Integrated Wi-Fi® + MCU for IoT)
│
└── 2. PIC32C Family (Arm® Cortex® Core Architecture)
    ├── PIC32CM (Arm Cortex-M0+ / M23 @ 24–72 MHz — Entry-Level & 5V Robust)
    │   ├── PIC32CM MC (Cortex-M0+, 5V operation, motor control & industrial)
    │   ├── PIC32CM JH / GV / PL (Cortex-M0+, touch PTC; JH & PL are 5V, GV is 1.62–3.63V)
    │   └── PIC32CM LE / LS / GC / SG (Cortex-M23; GC/SG to 72 MHz; TrustZone® on LS & SG)
    │
    ├── PIC32CK (Arm Cortex-M33 @ 120 MHz — Mid-Range Secure Connectivity)
    │   ├── PIC32CK GC (General purpose: Ethernet, USB, CAN-FD; no HSM)
    │   └── PIC32CK SG (Security General with integrated Hardware Security Module / HSM)
    │
    ├── PIC32CX (Arm Cortex-M4F @ 64–200 MHz — Wireless, Security & Smart Metering)
    │   ├── PIC32CX SG41 / SG60 / SG61 (120 MHz, Ethernet, CAN-FD, QSPI, SDHC; HSM on SG60/SG61 only)
    │   ├── PIC32CX BZ2 / BZ3 / BZ6 (64 MHz BZ2/BZ3, 128 MHz BZ6; Multiprotocol Wireless: BLE, Zigbee, Thread, Matter)
    │   └── PIC32CX MT (200 MHz Single/Dual-Core, Smart Energy Metering & Metrology AFE)
    │
    └── PIC32CZ (Arm Cortex-M7 @ 300 MHz + Double-Precision FPU — Flagship High Performance)
        ├── PIC32CZ CA70 / MC70 (300 MHz, up to 2 MB Flash, Ethernet, CAN-FD, QSPI, SDIO, EBI)
        └── PIC32CZ CA80 / CA90 (300 MHz, up to 8 MB Flash, 1 MB SRAM, Gigabit/100M Ethernet; HSM on CA90 only)
```

## Naming Convention Quick Guide

* **First 6 characters (`PIC32M` vs. `PIC32C`):**
  * `M` = **MIPS32** core architecture
  * `C` = **Arm Cortex** core architecture
* **7th character (Performance Tier / Core):**
  * **In `PIC32M`:** `M` (Micro/Low-power), `X` (eXtended/Mainstream), `K` (Motor Control/Analog), `Z` (Flagship/High-speed)
  * **In `PIC32C`:** `M` (Cortex-M0+/M23), `K` (Cortex-M33), `X` (Cortex-M4F), `Z` (Cortex-M7)

## Family Comparison

| Family | Core | Max clock | FPU | CAN | Ethernet |
|---|---|---|---|---|---|
| PIC32MM | MIPS32 microAptiv UC | 25 MHz | No | No | No |
| PIC32MX | MIPS32 M4K | 120 MHz | No | CAN 2.0B (selected) | Selected |
| PIC32MK | MIPS32 microAptiv | 120 MHz | Yes | CAN 2.0B / CAN-FD (selected) | No |
| PIC32MZ | MIPS32 microAptiv / M-Class | 252 MHz | EF, DA, W1 | CAN 2.0B (selected); CAN-FD on W1 | Yes |
| PIC32CM | Cortex-M0+ / M23 | 72 MHz | No | CAN-FD (selected) | No |
| PIC32CK | Cortex-M33 | 120 MHz | Single precision | CAN-FD | 10/100 |
| PIC32CX | Cortex-M4F | 200 MHz | Single precision | CAN-FD (selected) | Selected |
| PIC32CZ | Cortex-M7 | 300 MHz | Double precision | CAN-FD | Yes |

"Selected" means only some parts in the family have it.

## Choosing a Family

| Need | Start with |
|---|---|
| Battery powered, low cost | PIC32MM |
| 5 V, electrically noisy environment | PIC32CM MC / JH / PL |
| Motor control with on-chip op-amps | PIC32MK |
| CAN and Ethernet gateway | PIC32MX7, PIC32MZ EF (EFF/EFH/EFK/EFM), PIC32CK, PIC32CZ |
| Display and GUI | PIC32MZ DA |
| Wi-Fi | PIC32MZ W1 |
| Bluetooth LE, Zigbee, Thread | PIC32CX BZ |
| Hardware security module | PIC32CK SG, PIC32CX SG60/SG61, PIC32CZ CA90 |
| Smart energy metering | PIC32CX MT |

## Reading a Part Number

**PIC32MZ2048EFM064**

| Field | Meaning |
|---|---|
| `MZ` | Family |
| `2048` | 2048 KB Flash |
| `EF` | Embedded Connectivity with FPU |
| `M` | With CAN and crypto engine |
| `064` | 64 pins |

[Pin map for this part](<PIC32MZ/MZ-EC%20%20%26%20MZ-EF/PIC32MZ2048EFM064_PinMap.html>)

**PIC32MX795F512L**

| Field | Meaning |
|---|---|
| `MX` | Family |
| `795` | Device group (MX7: USB, CAN, Ethernet) |
| `F512` | 512 KB Flash |
| `L` | 100 pins (`H` = 64 pins) |

## Development Tools

* **IDE:** MPLAB X IDE, or MPLAB extensions for VS Code
* **Compiler:** MPLAB XC32 (covers both PIC32M and PIC32C)
* **Code configuration:** MPLAB Code Configurator (MCC) and MPLAB Harmony v3
* **Programmer / debugger:** MPLAB PICkit 5 or ICD 5

## Before Selecting a Part

1. Confirm peripherals, Flash, RAM and package in the device datasheet.
2. Read the silicon errata for your revision.
3. Check supply voltage and temperature grade.
4. Verify pin multiplexing so the peripherals you need are available together.

