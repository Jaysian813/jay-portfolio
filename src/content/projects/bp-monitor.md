---
title: "Home-Use Blood Pressure Monitor"
status: completed
tags: ["Hardware", "Analog Front-End", "Signal Processing", "Instrumentation Amps", "Active Filters"]
summary: "Portable biosignal acquisition system with analog front-end circuitry for at-home blood pressure monitoring."
date: "2024-05-01"
---

## Overview

A portable, low-cost blood pressure monitoring device designed for at-home use. The system uses analog front-end circuitry to acquire and condition biosignals, with a digital backend for processing and display.

## Design

- **Analog front-end** — instrumentation amplifiers for differential signal acquisition, active band-pass filters to isolate the pressure waveform
- **Signal processing** — peak detection algorithm to identify systolic and diastolic pressures from the oscillometric waveform
- **Validation** — structured user trials comparing device readings against a calibrated clinical sphygmomanometer

## Key Results

Achieved measurement accuracy within ±5 mmHg systolic and ±4 mmHg diastolic across structured trials, meeting AAMI SP10 accuracy standards.

## Technologies

Eagle PCB, Arduino, analog circuit design, MATLAB signal processing

## Status

Completed — undergraduate capstone project, UC Berkeley, May 2024.
