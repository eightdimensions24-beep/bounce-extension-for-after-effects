/**
 * BouncExPro PRO v2.1
 * Professional Bounce Animation Extension for After Effects
 * Made by Vibhav | youtube.com/@senseitubeai
 */

(function() {
  'use strict';

  // ============== INITIALIZE ==============
  const csInterface = new CSInterface();
  
  // ============== STATE ==============
  const state = {
    isPlaying: true,
    activeTab: 'auto',
    direction: 'In',
    useSpring: false,
    property: 'Position',
    positionDir: 'Up',
    positionDist: 300,
    rotationDir: 'CW',
    rotationDeg: 90,
    rotationRounds: 0,
    scalePercent: 0,
    opacityPercent: 0,
    kfDuration: 0.6,
    stagger: 0,
    amplitude: 0.06,
    frequency: 2.0,
    decay: 5.0,
    intensity: 1.0,
    selectedPreset: 'Balanced',
    loadTarget: 'auto'
  };

  // Default values for reset
  const defaultState = { ...state };

  // ============== PRESETS ==============
  const defaultPresets = [
    { name: 'Smooth', a: 0.04, f: 1.5, d: 6 },
    { name: 'Soft', a: 0.05, f: 1.8, d: 5 },
    { name: 'Balanced', a: 0.06, f: 2.0, d: 5 },
    { name: 'Snappy', a: 0.07, f: 2.5, d: 4.5 },
    { name: 'Punchy', a: 0.08, f: 3.0, d: 4 },
    { name: 'Elastic Lite', a: 0.09, f: 3.5, d: 3.8 },
    { name: 'Elastic', a: 0.10, f: 4.0, d: 3.5 },
    { name: 'Rubber', a: 0.11, f: 4.5, d: 3.2 },
    { name: 'Hard', a: 0.12, f: 5.0, d: 3 },
    { name: 'Extreme', a: 0.14, f: 6.0, d: 2.5 }
  ];

  let savedPresets = loadSavedPresets();

  function loadSavedPresets() {
    try {
      const data = localStorage.getItem('bouncexpro_presets');
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  function saveSavedPresets() {
    try {
      localStorage.setItem('bouncexpro_presets', JSON.stringify(savedPresets));
    } catch (e) {}
  }

  function getAllPresets() {
    return [...defaultPresets, ...savedPresets];
  }

  // ============== CANVAS ANIMATION ==============
  let canvas, ctx;
  let animationId = null;
  let startTime = 0;
  let lastFrameTime = 0;
  
  const ball = {
    x: 0, y: 0,
    targetX: 0, targetY: 0,
    scale: 1, targetScale: 1,
    rotation: 0, targetRotation: 0,
    opacity: 1, targetOpacity: 1
  };

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function setupCanvas() {
    canvas = document.getElementById('previewCanvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d', { alpha: false });
    
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    
    ball.x = ball.targetX = rect.width / 2;
    ball.y = ball.targetY = rect.height / 2;
  }

  function calculateBounce(t) {
    const { amplitude, frequency, decay, useSpring, property, direction } = state;
    
    const expDecay = Math.exp(-decay * t);
    const sinValue = Math.sin(frequency * t * Math.PI * 2);
    const bounceValue = amplitude * sinValue * expDecay;
    
    let offsetX = 0, offsetY = 0, scale = 1, rotation = 0, opacity = 1;
    const isOut = direction === 'Out';
    const factor = isOut ? -1 : 1;
    
    switch (property) {
      case 'Position': {
        const dist = state.positionDist * 0.1;
        const mult = useSpring ? dist * factor : dist * 20 * factor;
        switch (state.positionDir) {
          case 'Up': offsetY = -bounceValue * mult; break;
          case 'Down': offsetY = bounceValue * mult; break;
          case 'Left': offsetX = -bounceValue * mult; break;
          case 'Right': offsetX = bounceValue * mult; break;
        }
        break;
      }
      case 'Scale': {
        const target = state.scalePercent / 100;
        scale = useSpring ? 1 + bounceValue * (1 - target) * factor : 1 + bounceValue * 4;
        scale = Math.max(0.1, Math.min(3, scale));
        break;
      }
      case 'Rotation': {
        const deg = state.rotationDeg + state.rotationRounds * 360;
        const dir = state.rotationDir === 'CW' ? 1 : -1;
        rotation = useSpring ? bounceValue * deg * factor * dir : bounceValue * deg * 6;
        break;
      }
      case 'Opacity': {
        const target = state.opacityPercent / 100;
        opacity = useSpring ? 1 + bounceValue * (target - 1) * (isOut ? 1 : -1) : 1 + bounceValue * 1.5;
        opacity = Math.max(0, Math.min(1, opacity));
        break;
      }
    }
    
    return { offsetX, offsetY, scale, rotation, opacity };
  }

  function drawFrame(deltaTime) {
    if (!canvas || !ctx) return;
    
    const rect = canvas.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const centerX = width / 2;
    const centerY = height / 2;
    
    const smoothing = Math.min(1, deltaTime * 15);
    ball.x = lerp(ball.x, ball.targetX, smoothing);
    ball.y = lerp(ball.y, ball.targetY, smoothing);
    ball.scale = lerp(ball.scale, ball.targetScale, smoothing);
    ball.rotation = lerp(ball.rotation, ball.targetRotation, smoothing);
    ball.opacity = lerp(ball.opacity, ball.targetOpacity, smoothing);
    
    ctx.fillStyle = 'rgba(26, 26, 31, 0.9)';
    ctx.fillRect(0, 0, width, height);
    
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 20; x < width; x += 20) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = 20; y < height; y += 20) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();
    
    ctx.strokeStyle = 'rgba(168, 85, 247, 0.12)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.stroke();
    ctx.setLineDash([]);
    
    const radius = 14 * ball.scale;
    const x = ball.x;
    const y = ball.y;
    
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ball.rotation * Math.PI / 180);
    ctx.globalAlpha = ball.opacity;
    
    const glow = ctx.createRadialGradient(0, 0, radius * 0.5, 0, 0, radius * 2.5);
    glow.addColorStop(0, 'rgba(168, 85, 247, 0.3)');
    glow.addColorStop(0.6, 'rgba(168, 85, 247, 0.1)');
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 2.5, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.beginPath();
    ctx.ellipse(2, 3, radius * 0.85, radius * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();
    
    const ballGrad = ctx.createRadialGradient(-radius * 0.3, -radius * 0.3, 0, 0, 0, radius);
    ballGrad.addColorStop(0, '#d8b4fe');
    ballGrad.addColorStop(0.3, '#c084fc');
    ballGrad.addColorStop(0.7, '#a855f7');
    ballGrad.addColorStop(1, '#7c3aed');
    ctx.fillStyle = ballGrad;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.beginPath();
    ctx.ellipse(-radius * 0.28, -radius * 0.32, radius * 0.32, radius * 0.22, -0.5, 0, Math.PI * 2);
    ctx.fill();
    
    if (state.property === 'Rotation') {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(radius * 0.65, 0);
      ctx.stroke();
    }
    
    ctx.restore();
  }

  function animate(currentTime) {
    if (!state.isPlaying) return;
    
    const deltaTime = lastFrameTime ? (currentTime - lastFrameTime) / 1000 : 0.016;
    lastFrameTime = currentTime;
    
    const elapsed = (currentTime - startTime) / 1000;
    const t = elapsed % 2.2;
    
    const { offsetX, offsetY, scale, rotation, opacity } = calculateBounce(t);
    
    const rect = canvas.getBoundingClientRect();
    ball.targetX = rect.width / 2 + offsetX;
    ball.targetY = rect.height / 2 + offsetY;
    ball.targetScale = scale;
    ball.targetRotation = rotation;
    ball.targetOpacity = opacity;
    
    drawFrame(deltaTime);
    
    animationId = requestAnimationFrame(animate);
  }

  function startAnimation() {
    if (animationId) cancelAnimationFrame(animationId);
    startTime = performance.now();
    lastFrameTime = 0;
    animationId = requestAnimationFrame(animate);
  }

  function stopAnimation() {
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  }

  function restartAnimation() {
    startTime = performance.now();
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      ball.x = ball.targetX = rect.width / 2;
      ball.y = ball.targetY = rect.height / 2;
    }
    ball.scale = ball.targetScale = 1;
    ball.rotation = ball.targetRotation = 0;
    ball.opacity = ball.targetOpacity = 1;
  }

  // ============== EXPRESSION FOR DISPLAY ==============
  function buildExpressionForDisplay(amp, freq, decay, delay, useSpring) {
    if (useSpring) {
      return "var delay=" + delay + ";\nvar t=time-delay;\nvar n=0;\nif(numKeys>0){\n  n=nearestKey(t).index;\n  if(key(n).time>t) n--;\n}\nif(n>0){\n  var tt=t-key(n).time;\n  var startVal=(n>1)?key(n-1).value:key(n).value;\n  var endVal=key(n).value;\n  var delta=endVal-startVal;\n  var amp=" + amp + ";\n  var freq=" + freq + ";\n  var decay=" + decay + ";\n  value+delta*amp*Math.sin(freq*tt*2*Math.PI)/Math.exp(decay*tt);\n}else{\n  value;\n}";
    }
    return "var delay=" + delay + ";\nvar t=time-delay;\nvar n=0;\nif(numKeys>0){\n  n=nearestKey(t).index;\n  if(key(n).time>t) n--;\n}\nif(n>0){\n  var tt=t-key(n).time;\n  var v=velocityAtTime(key(n).time-thisComp.frameDuration/10);\n  var amp=" + amp + ";\n  var freq=" + freq + ";\n  var decay=" + decay + ";\n  value+v*amp*Math.sin(freq*tt*2*Math.PI)/Math.exp(decay*tt);\n}else{\n  value;\n}";
  }

  function updateExpressionBox() {
    const expr = buildExpressionForDisplay(state.amplitude, state.frequency, state.decay, 0, state.useSpring);
    const box = document.getElementById('exprBox');
    if (box) box.value = expr;
  }

  // ============== UI HELPERS ==============
  function syncSlider(sliderId, inputId, stateKey, callback) {
    const slider = document.getElementById(sliderId);
    const input = document.getElementById(inputId);
    
    if (!slider || !input) return;
    
    const update = (val) => {
      state[stateKey] = parseFloat(val);
      slider.value = val;
      input.value = val;
      if (callback) callback(val);
    };
    
    slider.addEventListener('input', () => update(slider.value));
    input.addEventListener('change', () => update(input.value));
  }

  function renderPresets(containerId, onClick) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const presets = getAllPresets();
    container.innerHTML = presets.map((p, i) => {
      const isCustom = i >= defaultPresets.length;
      const isActive = p.name === state.selectedPreset;
      return '<button class="preset-btn ' + (isActive ? 'active' : '') + ' ' + (isCustom ? 'custom' : '') + '" data-name="' + p.name + '">' + p.name + '</button>';
    }).join('');
    
    container.querySelectorAll('.preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const preset = presets.find(p => p.name === btn.dataset.name);
        if (preset) {
          onClick(preset);
          state.selectedPreset = preset.name;
          renderPresets(containerId, onClick);
        }
      });
    });
  }

  function updatePropertyControls() {
    ['positionControls', 'scaleControls', 'rotationControls', 'opacityControls'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });
    
    const controlId = state.property.toLowerCase() + 'Controls';
    const el = document.getElementById(controlId);
    if (el) el.style.display = 'block';
    
    const propDisplay = document.getElementById('propDisplay');
    if (propDisplay) propDisplay.textContent = state.property;
    
    const posDirDot = document.getElementById('posDirDot');
    const posDirDisplay = document.getElementById('posDirDisplay');
    if (state.property === 'Position') {
      if (posDirDot) posDirDot.style.display = '';
      if (posDirDisplay) {
        posDirDisplay.style.display = '';
        posDirDisplay.innerHTML = '<b>' + state.positionDir + '</b>';
      }
    } else {
      if (posDirDot) posDirDot.style.display = 'none';
      if (posDirDisplay) posDirDisplay.style.display = 'none';
    }
  }

  function updateModeLabel() {
    const label = document.getElementById('modeLabel');
    if (label) label.textContent = state.useSpring ? '🌀 Spring' : '⚡ Velocity';
  }

  function updateAllSliders(preset) {
    const sliderPairs = [
      ['ampSlider', 'ampVal', preset.a],
      ['freqSlider', 'freqVal', preset.f],
      ['decaySlider', 'decayVal', preset.d],
      ['ampSliderM', 'ampValM', preset.a],
      ['freqSliderM', 'freqValM', preset.f],
      ['decaySliderM', 'decayValM', preset.d]
    ];
    
    sliderPairs.forEach(([sliderId, inputId, val]) => {
      const slider = document.getElementById(sliderId);
      const input = document.getElementById(inputId);
      if (slider) slider.value = val;
      if (input) input.value = val;
    });
    
    state.amplitude = preset.a;
    state.frequency = preset.f;
    state.decay = preset.d;
    
    updateExpressionBox();
  }

  // ============== EVENT SETUP ==============
  function setupEvents() {
    // Tabs
    document.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        const panelId = tab.dataset.tab + 'Panel';
        const panel = document.getElementById(panelId);
        if (panel) panel.classList.add('active');
        state.activeTab = tab.dataset.tab;
      });
    });
    
    // Play/Pause
    const playPauseBtn = document.getElementById('playPauseBtn');
    if (playPauseBtn) {
      playPauseBtn.addEventListener('click', () => {
        state.isPlaying = !state.isPlaying;
        const playIcon = document.getElementById('playIcon');
        const pauseIcon = document.getElementById('pauseIcon');
        
        if (state.isPlaying) {
          if (playIcon) playIcon.style.display = 'none';
          if (pauseIcon) pauseIcon.style.display = '';
          playPauseBtn.classList.add('active');
          startAnimation();
        } else {
          if (playIcon) playIcon.style.display = '';
          if (pauseIcon) pauseIcon.style.display = 'none';
          playPauseBtn.classList.remove('active');
          stopAnimation();
        }
      });
    }
    
    // Restart
    const restartBtn = document.getElementById('restartBtn');
    if (restartBtn) restartBtn.addEventListener('click', restartAnimation);
    
    // Direction radios
    ['autoDirection', 'manualDirection'].forEach(groupId => {
      const group = document.getElementById(groupId);
      if (!group) return;
      group.querySelectorAll('.radio').forEach(radio => {
        radio.addEventListener('click', () => {
          group.querySelectorAll('.radio').forEach(r => r.classList.remove('active'));
          radio.classList.add('active');
          state.direction = radio.dataset.value;
          const dirDisplay = document.getElementById('dirDisplay');
          if (dirDisplay) dirDisplay.textContent = state.direction;
        });
      });
    });
    
    // Easy Ease checkboxes
    ['easyEaseChk', 'easyEaseChkManual'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('change', () => {
          state.useSpring = el.checked;
          const chk1 = document.getElementById('easyEaseChk');
          const chk2 = document.getElementById('easyEaseChkManual');
          if (chk1) chk1.checked = state.useSpring;
          if (chk2) chk2.checked = state.useSpring;
          updateModeLabel();
          updateExpressionBox();
        });
      }
    });
    
    // Property select
    const propSelect = document.getElementById('propSelect');
    if (propSelect) {
      propSelect.addEventListener('change', (e) => {
        state.property = e.target.value;
        updatePropertyControls();
      });
    }
    
    // Position direction
    const posDir = document.getElementById('posDir');
    if (posDir) {
      posDir.addEventListener('change', (e) => {
        state.positionDir = e.target.value;
        const posDirDisplay = document.getElementById('posDirDisplay');
        if (posDirDisplay) posDirDisplay.innerHTML = '<b>' + state.positionDir + '</b>';
      });
    }
    
    // Rotation direction
    const rotDir = document.getElementById('rotDir');
    if (rotDir) {
      rotDir.addEventListener('change', (e) => {
        state.rotationDir = e.target.value;
      });
    }
    
    // Sync all sliders
    syncSlider('posDist', 'posDistVal', 'positionDist');
    syncSlider('scalePercent', 'scalePercentVal', 'scalePercent');
    syncSlider('rotDeg', 'rotDegVal', 'rotationDeg');
    syncSlider('rotRounds', 'rotRoundsVal', 'rotationRounds');
    syncSlider('opacPercent', 'opacPercentVal', 'opacityPercent');
    syncSlider('kfSec', 'kfSecVal', 'kfDuration');
    syncSlider('stagger', 'staggerVal', 'stagger');
    syncSlider('intensitySlider', 'intensityVal', 'intensity');
    
    // Auto sliders
    syncSlider('ampSlider', 'ampVal', 'amplitude', updateExpressionBox);
    syncSlider('freqSlider', 'freqVal', 'frequency', updateExpressionBox);
    syncSlider('decaySlider', 'decayVal', 'decay', updateExpressionBox);
    
    // Manual sliders
    ['ampSliderM', 'freqSliderM', 'decaySliderM'].forEach((id, i) => {
      const el = document.getElementById(id);
      const valId = id.replace('Slider', 'Val');
      const keys = ['amplitude', 'frequency', 'decay'];
      
      if (el) {
        const input = document.getElementById(valId);
        const update = (val) => {
          state[keys[i]] = parseFloat(val);
          el.value = val;
          if (input) input.value = val;
          const autoSliders = ['ampSlider', 'freqSlider', 'decaySlider'];
          const autoVals = ['ampVal', 'freqVal', 'decayVal'];
          const autoSlider = document.getElementById(autoSliders[i]);
          const autoVal = document.getElementById(autoVals[i]);
          if (autoSlider) autoSlider.value = val;
          if (autoVal) autoVal.value = val;
          updateExpressionBox();
        };
        el.addEventListener('input', () => update(el.value));
        if (input) input.addEventListener('change', () => update(input.value));
      }
    });
    
    // Save sliders
    syncSlider('saveAmp', 'saveAmpVal', 'amplitude');
    syncSlider('saveFreq', 'saveFreqVal', 'frequency');
    syncSlider('saveDecay', 'saveDecayVal', 'decay');
    
    // Preset click handler (just selects, doesn't apply)
    const presetClick = (preset) => {
      updateAllSliders(preset);
    };
    
    renderPresets('autoPresets', presetClick);
    renderPresets('manualPresets', presetClick);
    
    // ========== APPLY PRESET BUTTONS ==========
    const applyPresetBtn = document.getElementById('applyPresetBtn');
    if (applyPresetBtn) {
      applyPresetBtn.addEventListener('click', applyAuto);
    }
    
    const applyPresetManualBtn = document.getElementById('applyPresetManualBtn');
    if (applyPresetManualBtn) {
      applyPresetManualBtn.addEventListener('click', applyManual);
    }
    
    // ========== QUICK ACTIONS ==========
    // Remove Expression buttons
    ['removeExprBtn', 'removeExprBtnM', 'removeAllExprBtn'].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', removeExpressions);
      }
    });
    
    // Reset to defaults
    const resetDefaultsBtn = document.getElementById('resetDefaultsBtn');
    if (resetDefaultsBtn) {
      resetDefaultsBtn.addEventListener('click', resetToDefaults);
    }
    
    // Random bounce
    const randomBounceBtn = document.getElementById('randomBounceBtn');
    if (randomBounceBtn) {
      randomBounceBtn.addEventListener('click', applyRandomBounce);
    }
    
    // Apply to all properties
    const applyToAllPropsBtn = document.getElementById('applyToAllPropsBtn');
    if (applyToAllPropsBtn) {
      applyToAllPropsBtn.addEventListener('click', applyManual);
    }
    
    // Load preset dropdown
    function updateLoadDropdown() {
      const select = document.getElementById('loadPresetSelect');
      if (!select) return;
      const presets = getAllPresets();
      select.innerHTML = presets.map(p => '<option value="' + p.name + '">' + p.name + '</option>').join('');
    }
    updateLoadDropdown();
    
    // Load target radios
    document.querySelectorAll('.load-target .radio').forEach(radio => {
      radio.addEventListener('click', () => {
        document.querySelectorAll('.load-target .radio').forEach(r => r.classList.remove('active'));
        radio.classList.add('active');
        state.loadTarget = radio.dataset.target;
      });
    });
    
    // Load preset button
    const loadPresetBtn = document.getElementById('loadPresetBtn');
    if (loadPresetBtn) {
      loadPresetBtn.addEventListener('click', () => {
        const select = document.getElementById('loadPresetSelect');
        if (!select) return;
        const name = select.value;
        const preset = getAllPresets().find(p => p.name === name);
        if (!preset) return;
        
        if (state.loadTarget === 'save') {
          const saveNameEl = document.getElementById('savePresetName');
          if (saveNameEl) saveNameEl.value = preset.name;
          const saveAmp = document.getElementById('saveAmp');
          const saveAmpVal = document.getElementById('saveAmpVal');
          const saveFreq = document.getElementById('saveFreq');
          const saveFreqVal = document.getElementById('saveFreqVal');
          const saveDecay = document.getElementById('saveDecay');
          const saveDecayVal = document.getElementById('saveDecayVal');
          if (saveAmp) saveAmp.value = preset.a;
          if (saveAmpVal) saveAmpVal.value = preset.a;
          if (saveFreq) saveFreq.value = preset.f;
          if (saveFreqVal) saveFreqVal.value = preset.f;
          if (saveDecay) saveDecay.value = preset.d;
          if (saveDecayVal) saveDecayVal.value = preset.d;
        } else {
          updateAllSliders(preset);
          state.selectedPreset = preset.name;
          renderPresets('autoPresets', presetClick);
          renderPresets('manualPresets', presetClick);
        }
        
        const loadInfo = document.getElementById('loadInfo');
        if (loadInfo) loadInfo.textContent = "Loaded '" + name + "' → " + state.loadTarget;
      });
    }
    
    // Apply loaded preset (Other tab)
    const applyLoadedBtn = document.getElementById('applyLoadedBtn');
    if (applyLoadedBtn) {
      applyLoadedBtn.addEventListener('click', () => {
        if (state.loadTarget === 'auto') {
          applyAuto();
        } else {
          applyManual();
        }
      });
    }
    
    // Save preset
    const savePresetBtn = document.getElementById('savePresetBtn');
    if (savePresetBtn) {
      savePresetBtn.addEventListener('click', () => {
        const nameEl = document.getElementById('savePresetName');
        if (!nameEl) return;
        const name = nameEl.value.trim();
        if (!name) {
          alert('Enter a preset name');
          return;
        }
        
        const saveAmp = document.getElementById('saveAmp');
        const saveFreq = document.getElementById('saveFreq');
        const saveDecay = document.getElementById('saveDecay');
        
        const preset = {
          name: name,
          a: parseFloat(saveAmp ? saveAmp.value : 0.06),
          f: parseFloat(saveFreq ? saveFreq.value : 2),
          d: parseFloat(saveDecay ? saveDecay.value : 5)
        };
        
        const existing = savedPresets.findIndex(p => p.name === name);
        if (existing >= 0) {
          savedPresets[existing] = preset;
        } else {
          savedPresets.push(preset);
        }
        
        saveSavedPresets();
        renderPresets('autoPresets', presetClick);
        renderPresets('manualPresets', presetClick);
        updateLoadDropdown();
        updateDeleteDropdown();
        
        alert("'" + name + "' saved!");
      });
    }
    
    // Delete dropdown
    function updateDeleteDropdown() {
      const select = document.getElementById('deletePresetSelect');
      if (!select) return;
      select.innerHTML = savedPresets.map(p => '<option value="' + p.name + '">' + p.name + '</option>').join('');
    }
    updateDeleteDropdown();
    
    // Delete preset
    const deletePresetBtn = document.getElementById('deletePresetBtn');
    if (deletePresetBtn) {
      deletePresetBtn.addEventListener('click', () => {
        const select = document.getElementById('deletePresetSelect');
        if (!select) return;
        const name = select.value;
        if (!name) return;
        
        savedPresets = savedPresets.filter(p => p.name !== name);
        saveSavedPresets();
        renderPresets('autoPresets', presetClick);
        renderPresets('manualPresets', presetClick);
        updateLoadDropdown();
        updateDeleteDropdown();
        
        alert("'" + name + "' deleted");
      });
    }
    
    // Copy expression
    const copyExprBtn = document.getElementById('copyExprBtn');
    if (copyExprBtn) {
      copyExprBtn.addEventListener('click', () => {
        const exprBox = document.getElementById('exprBox');
        if (!exprBox) return;
        const expr = exprBox.value;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(expr);
        } else {
          const ta = document.createElement('textarea');
          ta.value = expr;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        alert('Expression copied!');
      });
    }
    
    // Read expression
    const readExprBtn = document.getElementById('readExprBtn');
    if (readExprBtn) {
      readExprBtn.addEventListener('click', () => {
        csInterface.evalScript('readExpression()', function(result) {
          if (result && result !== 'undefined' && result !== 'null') {
            const exprBox = document.getElementById('exprBox');
            if (exprBox) exprBox.value = result;
          } else {
            alert('No expression found on selected layer');
          }
        });
      });
    }
    
    // Apply expression from box
    const applyExprBtn = document.getElementById('applyExprBtn');
    if (applyExprBtn) {
      applyExprBtn.addEventListener('click', applyManual);
    }
    
    // Apply Auto
    const applyAutoBtn = document.getElementById('applyAutoBtn');
    if (applyAutoBtn) {
      applyAutoBtn.addEventListener('click', applyAuto);
    }
    
    // Apply Manual
    const applyManualBtn = document.getElementById('applyManualBtn');
    if (applyManualBtn) {
      applyManualBtn.addEventListener('click', applyManual);
    }
  }

  // ============== APPLY FUNCTIONS ==============

  function applyAuto() {
    const script = "applyAutoBounce(" + 
      state.amplitude + ", " + 
      state.frequency + ", " + 
      state.decay + ", " + 
      (state.useSpring ? "true" : "false") + ", " +
      "'" + state.property + "', " +
      "'" + state.direction + "', " +
      "'" + state.positionDir + "', " +
      state.positionDist + ", " +
      "'" + state.rotationDir + "', " +
      state.rotationDeg + ", " +
      state.rotationRounds + ", " +
      state.scalePercent + ", " +
      state.opacityPercent + ", " +
      state.kfDuration + ", " +
      state.stagger + 
    ")";
    
    csInterface.evalScript(script, handleResult);
  }

  function applyManual() {
    const adjA = state.amplitude * state.intensity;
    const adjF = state.frequency * state.intensity;
    const adjD = state.decay / state.intensity;
    
    const script = "applyManualBounce(" + 
      adjA + ", " + 
      adjF + ", " + 
      adjD + ", " + 
      (state.useSpring ? "true" : "false") + 
    ")";
    
    csInterface.evalScript(script, handleResult);
  }

  function removeExpressions() {
    csInterface.evalScript('removeAllExpressions()', handleResult);
  }

  function resetToDefaults() {
    const preset = defaultPresets.find(p => p.name === 'Balanced') || defaultPresets[2];
    updateAllSliders(preset);
    state.selectedPreset = 'Balanced';
    state.useSpring = false;
    state.direction = 'In';
    state.property = 'Position';
    state.positionDir = 'Up';
    state.intensity = 1.0;
    
    // Update UI
    const chk1 = document.getElementById('easyEaseChk');
    const chk2 = document.getElementById('easyEaseChkManual');
    if (chk1) chk1.checked = false;
    if (chk2) chk2.checked = false;
    
    const propSelect = document.getElementById('propSelect');
    if (propSelect) propSelect.value = 'Position';
    
    const intensitySlider = document.getElementById('intensitySlider');
    const intensityVal = document.getElementById('intensityVal');
    if (intensitySlider) intensitySlider.value = 1;
    if (intensityVal) intensityVal.value = 1;
    
    updatePropertyControls();
    updateModeLabel();
    renderPresets('autoPresets', updateAllSliders);
    renderPresets('manualPresets', updateAllSliders);
    
    alert('Reset to defaults!');
  }

  function applyRandomBounce() {
    // Generate random values
    const randomAmp = (Math.random() * 0.12 + 0.03).toFixed(3);
    const randomFreq = (Math.random() * 5 + 1).toFixed(1);
    const randomDecay = (Math.random() * 6 + 2).toFixed(1);
    
    state.amplitude = parseFloat(randomAmp);
    state.frequency = parseFloat(randomFreq);
    state.decay = parseFloat(randomDecay);
    state.selectedPreset = '';
    
    // Update sliders
    const sliderPairs = [
      ['ampSlider', 'ampVal', randomAmp],
      ['freqSlider', 'freqVal', randomFreq],
      ['decaySlider', 'decayVal', randomDecay],
      ['ampSliderM', 'ampValM', randomAmp],
      ['freqSliderM', 'freqValM', randomFreq],
      ['decaySliderM', 'decayValM', randomDecay]
    ];
    
    sliderPairs.forEach(([sliderId, inputId, val]) => {
      const slider = document.getElementById(sliderId);
      const input = document.getElementById(inputId);
      if (slider) slider.value = val;
      if (input) input.value = val;
    });
    
    updateExpressionBox();
    renderPresets('autoPresets', updateAllSliders);
    renderPresets('manualPresets', updateAllSliders);
    
    // Apply immediately
    applyManual();
  }

  function handleResult(result) {
    if (result && result.indexOf && result.indexOf('Error') === 0) {
      alert(result);
    }
  }

  // ============== THEME ==============
  function setTheme() {
    try {
      const skinInfo = csInterface.hostEnvironment.appSkinInfo;
      if (skinInfo && skinInfo.panelBackgroundColor && skinInfo.panelBackgroundColor.color) {
        const bg = skinInfo.panelBackgroundColor.color;
        document.body.style.background = 'rgb(' + Math.round(bg.red) + ', ' + Math.round(bg.green) + ', ' + Math.round(bg.blue) + ')';
      }
    } catch (e) {}
  }

  // ============== INIT ==============
  function init() {
    setupCanvas();
    setupEvents();
    updatePropertyControls();
    updateModeLabel();
    updateExpressionBox();
    setTheme();
    
    if (canvas) {
      startAnimation();
    }
    
    window.addEventListener('resize', function() {
      setupCanvas();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
