---
title: Bird feeder cam
order: 1
summary: A solar-powered feeder with a camera that wakes up when something lands. Every visitor gets uploaded to Google Drive.
parts: XIAO ESP32S3 · PIR · Solar
drawing: bird-feeder
draft: false
status: In progress
specs:
  - label: Board
    value: "Seeed XIAO ESP32S3 Sense"
  - label: Motion
    value: "AM312 PIR sensor"
  - label: Power
    value: "2 × 2.5W solar panels, CN3065 charger, 2500mAh LiPo"
  - label: Upload
    value: "Google Apps Script to Google Drive"
  - label: Enclosure
    value: "3D printed on an Ender 3 Pro"
---

## How it works

The board spends almost all of its time in deep sleep. When a bird lands, the
PIR sensor wakes it up, the camera takes a photo, and the board posts it to a
small Google Apps Script endpoint that saves it into a Drive folder. Then it
goes back to sleep.
