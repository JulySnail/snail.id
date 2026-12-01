---
title: Instant camera
order: 2
summary: Point, shoot, and get a print on receipt paper.
parts: Pi Zero 2 W · Thermal printer
drawing: instant-camera
draft: false
status: In progress
specs:
  - label: Board
    value: "Raspberry Pi Zero 2 W"
  - label: Camera
    value: "Raspberry Pi Camera Module 3 Wide"
  - label: Printer
    value: "58mm thermal receipt printer on its own power supply"
  - label: Software
    value: "Python: picamera2, Pillow, python-escpos"
---

## How it works

Pressing the shutter button takes a photo, shrinks it down and dithers it to
black and white, then sends it to the thermal printer over serial. The print
feeds out of the top of the camera a few seconds later, grainy on purpose.
