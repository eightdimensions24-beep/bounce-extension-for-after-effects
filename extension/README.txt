═══════════════════════════════════════════════════════════════
  BouncExPro PRO v2.0
  Professional Bounce Animation Extension for Adobe After Effects
  Made by Vibhav | youtube.com/@senseitubeai
═══════════════════════════════════════════════════════════════

DESCRIPTION
───────────
BouncExPro PRO adds smooth, elastic bounce animations to your 
After Effects layers with a real-time live preview, 10+ presets, 
and complete control over bounce physics.


FEATURES
────────
✓ Real-time live preview with bouncing ball animation
✓ 10 built-in presets (Smooth → Extreme)
✓ Save custom presets
✓ Auto Mode: One-click animation creation
✓ Manual Mode: Apply to existing keyframes
✓ Spring & velocity-based bounce physics
✓ Easy Ease integration
✓ Multi-layer support with stagger
✓ Expression copy, edit & apply
✓ Modern dark theme UI


INSTALLATION
────────────

1. CLOSE Adobe After Effects completely

2. COPY the "com.vibhav.bouncexpro" folder to:

   WINDOWS:
   C:\Users\<YOUR_USERNAME>\AppData\Roaming\Adobe\CEP\extensions\
   
   (AppData is hidden - type %appdata% in File Explorer address bar)

   macOS:
   ~/Library/Application Support/Adobe/CEP/extensions/
   
   (Library is hidden - in Finder: Go > Hold Option > Library)

3. ENABLE unsigned extensions (REQUIRED for first install):

   WINDOWS:
   - Open Registry Editor (Win+R, type "regedit")
   - Navigate to: HKEY_CURRENT_USER\SOFTWARE\Adobe\CSXS.11
   - If CSXS.11 doesn't exist, create it
   - Create new String Value: PlayerDebugMode
   - Set value to: 1

   macOS:
   - Open Terminal
   - Run: defaults write com.adobe.CSXS.11 PlayerDebugMode 1
   
   Note: Use CSXS.10 for CC 2021, CSXS.9 for CC 2020, etc.

4. RESTART After Effects

5. Open extension: Window → Extensions → BouncExPro PRO


USAGE
─────

AUTO MODE:
  1. Select layer(s) in your composition
  2. Choose property (Scale, Position, Rotation, Opacity)
  3. Set direction and other parameters
  4. Click a preset OR adjust custom sliders
  5. Watch the live preview
  6. Click "Apply" to add bounce to layers

MANUAL MODE:
  1. Create keyframes on your layers FIRST
  2. Select layer(s)
  3. Choose preset or adjust values
  4. Toggle "Easy Ease + Spring" if desired
  5. Click "Apply Manual"
  
  Manual mode applies bounce to ALL animated properties
  on selected layers at once.

OTHER TAB:
  - View & edit the generated expression
  - Copy expression to clipboard
  - Read expression from selected layer
  - Save custom presets
  - Load & delete saved presets


PRESETS
───────
Built-in:
  Smooth      - A:0.04  F:1.5  D:6.0  (subtle)
  Soft        - A:0.05  F:1.8  D:5.0
  Balanced    - A:0.06  F:2.0  D:5.0  (default)
  Snappy      - A:0.07  F:2.5  D:4.5
  Punchy      - A:0.08  F:3.0  D:4.0
  Elastic Lite- A:0.09  F:3.5  D:3.8
  Elastic     - A:0.10  F:4.0  D:3.5
  Rubber      - A:0.11  F:4.5  D:3.2
  Hard        - A:0.12  F:5.0  D:3.0
  Extreme     - A:0.14  F:6.0  D:2.5  (bouncy)

Parameters:
  A = Amplitude (bounce strength)
  F = Frequency (oscillation speed)
  D = Decay (how fast bounce stops)


BOUNCE MODES
────────────

VELOCITY MODE (default):
  Uses the velocity of keyframes to drive the bounce.
  Works best with Linear keyframes.
  Creates a natural overshoot effect.

SPRING MODE (Easy Ease + Spring):
  Uses the difference between keyframe values.
  Works WITH Easy Ease and Graph Editor curves.
  Creates a spring-like oscillation.

Toggle between modes using the "Easy Ease + Spring Bounce" 
checkbox in Auto or Manual panels.


TROUBLESHOOTING
───────────────

"Extension not appearing":
  - Make sure PlayerDebugMode is set correctly
  - Use the correct CSXS version for your AE
  - Restart AE completely after installation

"No layers selected" error:
  - Select at least one layer before applying

Expression errors:
  - Make sure properties have keyframes
  - Try Manual mode for complex rigs

Preview not smooth:
  - Close other heavy panels
  - Reduce comp preview resolution


SUPPORT
───────
YouTube: https://youtube.com/@senseitubeai
Subscribe for tutorials, tips, and updates!


VERSION HISTORY
───────────────
v2.0.0 - Complete rewrite with modern UI
       - Added real-time live preview
       - Added spring bounce mode
       - Improved preset system
       - Better performance & stability

v1.0.0 - Initial release


LICENSE
───────
Free for personal and commercial use.
Do not redistribute without permission.


═══════════════════════════════════════════════════════════════
  © 2024 Vibhav. All rights reserved.
  Made with ♥ for the motion design community
═══════════════════════════════════════════════════════════════
