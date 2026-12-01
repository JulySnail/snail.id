---
title: MP3 player
order: 4
summary: A music player stuffed into an old Nokia 8260. It still plays Snake.
parts: Nano Every · VS1053 · OLED
drawing: mp3-player
draft: false
status: In progress
specs:
  - label: Board
    value: "Arduino Nano Every"
  - label: Audio
    value: "VS1053 codec, music on a microSD card"
  - label: Display
    value: "SSD1306 OLED"
  - label: Controls
    value: "Rotary encoder and three buttons"
  - label: Power
    value: "LiPo with a PowerBoost 1000C and a soft power switch"
  - label: Case
    value: "An old Nokia 8260"
---

## How it works

The Nano Every reads tracks off the SD card and streams them to the VS1053,
which does the actual decoding. The OLED shows what's playing, and the
encoder and buttons handle the controls. And because it lives in a Nokia, it
plays Snake.
