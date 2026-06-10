---
title: "PUP Monitor — Human Performance Analysis Under Pressure"
status: active
tags: ["Biosensors", "Computer Vision", "EDA/EMG", "DSP", "Python", "MMPose"]
summary: "Multimodal stress-performance analysis system integrating EDA/EMG biosensors with computer vision-based motion tracking."
date: "2026-01-01"
---

## Overview

PUP Monitor is a multimodal system for analyzing human performance under pressure. It combines physiological sensing (EDA and EMG) with computer vision-based motion tracking to quantify stress and fatigue in real time.

## Motivation

Understanding how stress affects physical performance is critical in clinical, athletic, and occupational settings. Existing tools treat physiological and biomechanical signals in isolation — PUP Monitor integrates both into a unified analysis pipeline.

## System Architecture

- **Biosensor layer** — EDA and EMG signals acquired via wearable electrodes
- **DSP pipeline** — signal filtering, feature extraction (SCR events, RMS EMG), and normalization
- **Computer Vision layer** — MMPose-based pose estimation for joint angle and velocity tracking
- **Fusion & analysis** — psychophysiological and biomechanical metrics benchmarked against individual daily baselines

## Technologies

Python, PyTorch, MMPose, Scikit-learn, NumPy, Matplotlib, custom analog front-end hardware

## Status

Active — ongoing as part of MS research at SJSU.
