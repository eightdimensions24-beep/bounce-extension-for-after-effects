# bounce-extension-for-after-effects

A lightweight After Effects bounce animation engine (**BouncExPro PRO v2.0.0**) that automates smooth, dynamic bounce effects with customizable animation behavior. Designed to simplify motion workflows and create professional animations directly inside Adobe After Effects.

## Overview

BouncExPro PRO (`com.vibhav.bouncexpro`) is an Adobe CEP panel extension for Adobe After Effects featuring a real-time live preview, 10 built-in bounce presets, custom preset management, velocity and spring bounce modes, and an inline expression editor.

## Compatibility

Verified from `extension/CSXS/manifest.xml`:
- **Host Application:** Adobe After Effects (`AEFT`) `15.0` – `99.9`
- **CEP Runtime:** `CSXS` `9.0`
- **Extension Bundle ID:** `com.vibhav.bouncexpro`
- **Version:** `2.0.0`

## Features

- **Real-Time Live Preview:** Interactive bouncing ball preview inside the panel.
- **10 Built-in Presets:** `Smooth`, `Soft`, `Balanced` (default), `Snappy`, `Punchy`, `Elastic Lite`, `Elastic`, `Rubber`, `Hard`, and `Extreme`, with Amplitude (`A`), Frequency (`F`), and Decay (`D`) controls.
- **Custom Presets:** Save, load, and delete custom preset configurations.
- **Auto Mode:** One-click bounce animation creation for `Scale`, `Position`, `Rotation`, and `Opacity` with direction and stagger controls.
- **Manual Mode:** Apply bounce expressions to existing keyframes across all animated properties on selected layers.
- **Bounce Modes:**
  - **Velocity Mode (default):** Uses keyframe velocity for natural overshoot (best with Linear keyframes).
  - **Spring Mode (`Easy Ease + Spring`):** Uses keyframe value differences to work with Easy Ease and Graph Editor curves.
- **Expression Tools:** View, edit, copy to clipboard, and read expressions from selected layers.

## Folder Structure

```text
bounce-extension-for-after-effects/
├── .gitignore
├── README.md
└── extension/
    ├── .debug                  # CEP remote debugging configuration
    ├── README.txt              # Original extension documentation
    ├── CSXS/
    │   └── manifest.xml        # CEP extension manifest (com.vibhav.bouncexpro v2.0.0)
    ├── client/
    │   ├── index.html          # Panel UI markup
    │   ├── css/
    │   │   └── style.css       # Panel dark theme styles
    │   ├── js/
    │   │   └── main.js         # Live preview, presets, UI logic, CSInterface calls
    │   └── lib/
    │       └── CSInterface.js  # Adobe CEP client library
    └── host/
        └── index.jsx           # ExtendScript backend for After Effects
```

## Installation

1. Close Adobe After Effects completely.
2. Copy the `extension/` folder into your Adobe CEP extensions directory and name it `com.vibhav.bouncexpro`:
   - **Windows:** `C:\Users\<YOUR_USERNAME>\AppData\Roaming\Adobe\CEP\extensions\com.vibhav.bouncexpro`
   - **macOS:** `~/Library/Application Support/Adobe/CEP/extensions/com.vibhav.bouncexpro`
3. Enable unsigned CEP extensions (required for first install):
   - **Windows (Registry Editor):** Under `HKEY_CURRENT_USER\SOFTWARE\Adobe\CSXS.11` (or `CSXS.10` / `CSXS.9` depending on your After Effects version), create a String Value named `PlayerDebugMode` and set it to `1`.
   - **macOS (Terminal):**
     ```bash
     defaults write com.adobe.CSXS.11 PlayerDebugMode 1
     ```
4. Restart Adobe After Effects.
5. Open the panel via **Window → Extensions → BouncExPro PRO**.

## Usage

### Auto Mode
1. Select one or more layers in your composition.
2. Choose a property (`Scale`, `Position`, `Rotation`, or `Opacity`).
3. Select a preset or adjust parameters (`A`, `F`, `D`), direction, and stagger.
4. Click **Apply** to add the bounce animation.

### Manual Mode
1. Create keyframes on your target layer properties first.
2. Select the layer(s) and choose a preset or custom parameters.
3. Optionally toggle **Easy Ease + Spring Bounce**.
4. Click **Apply Manual** to apply bounce to all animated properties on the selected layers.

## Credits & License

- **Author:** Vibhav ([youtube.com/@senseitubeai](https://youtube.com/@senseitubeai))
- **License / Terms (from `extension/README.txt`):** Free for personal and commercial use. Do not redistribute without permission.
