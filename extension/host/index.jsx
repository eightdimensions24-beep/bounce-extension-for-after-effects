/**
 * BouncExPro PRO v2.0 - ExtendScript Backend
 * Professional Bounce Animation Extension for After Effects
 * Made by Vibhav | youtube.com/@senseitubeai
 */

// ============== EXPRESSION BUILDERS ==============
function buildVelocityExpression(amp, freq, decay, delay) {
  var e = "";
  e += "var delay=" + delay + ";";
  e += "var t=time-delay;";
  e += "var n=0;";
  e += "if(numKeys>0){";
  e += "n=nearestKey(t).index;";
  e += "if(key(n).time>t) n--;";
  e += "}";
  e += "if(n>0){";
  e += "var tt=t-key(n).time;";
  e += "var v=velocityAtTime(key(n).time-thisComp.frameDuration/10);";
  e += "var amp=" + amp + ";";
  e += "var freq=" + freq + ";";
  e += "var decay=" + decay + ";";
  e += "value+v*amp*Math.sin(freq*tt*2*Math.PI)/Math.exp(decay*tt);";
  e += "}else{";
  e += "value;";
  e += "}";
  return e;
}

function buildSpringExpression(amp, freq, decay, delay) {
  var e = "";
  e += "var delay=" + delay + ";";
  e += "var t=time-delay;";
  e += "var n=0;";
  e += "if(numKeys>0){";
  e += "n=nearestKey(t).index;";
  e += "if(key(n).time>t) n--;";
  e += "}";
  e += "if(n>0){";
  e += "var tt=t-key(n).time;";
  e += "var startVal=(n>1)?key(n-1).value:key(n).value;";
  e += "var endVal=key(n).value;";
  e += "var delta=endVal-startVal;";
  e += "var amp=" + amp + ";";
  e += "var freq=" + freq + ";";
  e += "var decay=" + decay + ";";
  e += "value+delta*amp*Math.sin(freq*tt*2*Math.PI)/Math.exp(decay*tt);";
  e += "}else{";
  e += "value;";
  e += "}";
  return e;
}

function buildExpression(amp, freq, decay, delay, useSpring) {
  if (useSpring) {
    return buildSpringExpression(amp, freq, decay, delay);
  }
  return buildVelocityExpression(amp, freq, decay, delay);
}

// ============== PROPERTY HELPERS ==============
function getProperty(layer, propType) {
  try {
    switch (propType) {
      case "Scale": return layer.transform.scale;
      case "Position": return layer.transform.position;
      case "Rotation": return layer.transform.rotation;
      case "Opacity": return layer.transform.opacity;
      default: return null;
    }
  } catch (e) {
    return null;
  }
}

// ============== EASY EASE ==============
function applyEasyEaseToProp(prop) {
  try {
    if (!prop || prop.numKeys < 1) return;
    
    for (var k = 1; k <= prop.numKeys; k++) {
      try {
        prop.setInterpolationTypeAtKey(k,
          KeyframeInterpolationType.BEZIER,
          KeyframeInterpolationType.BEZIER
        );
        
        var easeIn = new KeyframeEase(0, 33.33);
        var easeOut = new KeyframeEase(0, 33.33);
        
        var dim = 1;
        try {
          if (prop.value && prop.value.length) {
            dim = prop.value.length;
          }
        } catch (e) {}
        
        if (dim > 1) {
          var easeArr = [];
          for (var d = 0; d < dim; d++) {
            easeArr.push(new KeyframeEase(0, 33.33));
          }
          prop.setTemporalEaseAtKey(k, easeArr, easeArr);
        } else {
          prop.setTemporalEaseAtKey(k, [easeIn], [easeOut]);
        }
      } catch (kErr) {}
    }
  } catch (e) {}
}

// ============== WALK PROPERTY TREE ==============
function walkAndApplyBounce(group, expression) {
  for (var i = 1; i <= group.numProperties; i++) {
    var prop;
    try {
      prop = group.property(i);
    } catch (ex) {
      continue;
    }
    if (!prop) continue;
    
    try {
      if (prop.propertyType === PropertyType.PROPERTY) {
        if (prop.isTimeVarying && prop.numKeys > 0) {
          try {
            if (prop.canSetExpression) {
              prop.expression = expression;
            }
          } catch (ex2) {}
        }
      } else if (prop.numProperties > 0) {
        walkAndApplyBounce(prop, expression);
      }
    } catch (ex3) {
      if (prop.numProperties > 0) {
        walkAndApplyBounce(prop, expression);
      }
    }
  }
}

function walkAndApplyEasyEase(group) {
  for (var i = 1; i <= group.numProperties; i++) {
    var prop;
    try {
      prop = group.property(i);
    } catch (ex) {
      continue;
    }
    if (!prop) continue;
    
    try {
      if (prop.propertyType === PropertyType.PROPERTY) {
        if (prop.numKeys > 0) {
          applyEasyEaseToProp(prop);
        }
      } else if (prop.numProperties > 0) {
        walkAndApplyEasyEase(prop);
      }
    } catch (ex2) {
      if (prop.numProperties > 0) {
        walkAndApplyEasyEase(prop);
      }
    }
  }
}

// ============== CREATE KEYFRAMES ==============
function createKeyframes(prop, propType, direction, posDir, posDist, rotDir, rotDeg, rotRounds, scalePct, opacPct, startTime, duration) {
  try {
    var val = prop.value;
    var isOut = (direction === "Out");
    
    if (propType === "Position") {
      var off;
      switch (posDir) {
        case "Up": off = [val[0], val[1] + posDist]; break;
        case "Down": off = [val[0], val[1] - posDist]; break;
        case "Left": off = [val[0] + posDist, val[1]]; break;
        case "Right": off = [val[0] - posDist, val[1]]; break;
        default: off = val;
      }
      if (isOut) {
        prop.setValueAtTime(startTime, val);
        prop.setValueAtTime(startTime + duration, off);
      } else {
        prop.setValueAtTime(startTime, off);
        prop.setValueAtTime(startTime + duration, val);
      }
    }
    
    if (propType === "Scale") {
      var sv = [scalePct, scalePct];
      if (isOut) {
        prop.setValueAtTime(startTime, val);
        prop.setValueAtTime(startTime + duration, sv);
      } else {
        prop.setValueAtTime(startTime, sv);
        prop.setValueAtTime(startTime + duration, val);
      }
    }
    
    if (propType === "Rotation") {
      var deg = rotDeg + rotRounds * 360;
      var offR = (rotDir === "CW") ? val - deg : val + deg;
      if (isOut) {
        prop.setValueAtTime(startTime, val);
        prop.setValueAtTime(startTime + duration, offR);
      } else {
        prop.setValueAtTime(startTime, offR);
        prop.setValueAtTime(startTime + duration, val);
      }
    }
    
    if (propType === "Opacity") {
      if (isOut) {
        prop.setValueAtTime(startTime, val);
        prop.setValueAtTime(startTime + duration, opacPct);
      } else {
        prop.setValueAtTime(startTime, opacPct);
        prop.setValueAtTime(startTime + duration, val);
      }
    }
  } catch (e) {}
}

// ============== MAIN FUNCTIONS ==============

/**
 * Apply expression to selected property or all animated properties
 */
function applyExpressionToSelected(expression) {
  try {
    var comp = app.project.activeItem;
    if (!(comp instanceof CompItem)) {
      return "Error: No composition selected";
    }
    
    var layers = comp.selectedLayers;
    if (layers.length === 0) {
      return "Error: No layers selected";
    }
    
    app.beginUndoGroup("BouncExPro Apply Expression");
    
    for (var i = 0; i < layers.length; i++) {
      walkAndApplyBounce(layers[i], expression);
    }
    
    app.endUndoGroup();
    return "success";
    
  } catch (e) {
    return "Error: " + e.toString();
  }
}

/**
 * Apply auto bounce with keyframe creation
 */
function applyAutoBounce(amp, freq, decay, useSpring, propType, direction, posDir, posDist, rotDir, rotDeg, rotRounds, scalePct, opacPct, kfDuration, stagger) {
  try {
    var comp = app.project.activeItem;
    if (!(comp instanceof CompItem)) {
      return "Error: No composition selected";
    }
    
    var layers = comp.selectedLayers;
    if (layers.length === 0) {
      return "Error: No layers selected";
    }
    
    app.beginUndoGroup("BouncExPro Auto");
    
    for (var i = 0; i < layers.length; i++) {
      var layer = layers[i];
      var prop = getProperty(layer, propType);
      
      if (!prop) continue;
      
      var delayValue = i * stagger;
      var startTime = comp.time + delayValue;
      
      // Create keyframes if none exist
      if (prop.numKeys === 0) {
        createKeyframes(prop, propType, direction, posDir, posDist, rotDir, rotDeg, rotRounds, scalePct, opacPct, startTime, kfDuration);
      }
      
      // Apply easy ease if using spring mode
      if (useSpring) {
        applyEasyEaseToProp(prop);
      }
      
      // Build and apply expression
      var expression = buildExpression(amp, freq, decay, delayValue, useSpring);
      if (prop.canSetExpression) {
        prop.expression = expression;
      }
    }
    
    app.endUndoGroup();
    return "success";
    
  } catch (e) {
    return "Error: " + e.toString();
  }
}

/**
 * Apply manual bounce to all animated properties
 */
function applyManualBounce(amp, freq, decay, useSpring) {
  try {
    var comp = app.project.activeItem;
    if (!(comp instanceof CompItem)) {
      return "Error: No composition selected";
    }
    
    var layers = comp.selectedLayers;
    if (layers.length === 0) {
      return "Error: No layers selected";
    }
    
    app.beginUndoGroup("BouncExPro Manual");
    
    var expression = buildExpression(amp, freq, decay, 0, useSpring);
    
    for (var i = 0; i < layers.length; i++) {
      if (useSpring) {
        walkAndApplyEasyEase(layers[i]);
      }
      walkAndApplyBounce(layers[i], expression);
    }
    
    app.endUndoGroup();
    return "success";
    
  } catch (e) {
    return "Error: " + e.toString();
  }
}

/**
 * Read expression from first animated property
 */
function readExpression() {
  try {
    var comp = app.project.activeItem;
    if (!(comp instanceof CompItem)) return "";
    
    var layers = comp.selectedLayers;
    if (layers.length === 0) return "";
    
    var expr = findExpression(layers[0]);
    return expr ? expr : "";
  } catch (e) {
    return "";
  }
}

function findExpression(group) {
  for (var i = 1; i <= group.numProperties; i++) {
    var prop;
    try {
      prop = group.property(i);
    } catch (ex) {
      continue;
    }
    if (!prop) continue;
    
    try {
      if (prop.propertyType === PropertyType.PROPERTY) {
        try {
          if (prop.expression && prop.expression.length > 0) {
            return prop.expression;
          }
        } catch (ex2) {}
      } else if (prop.numProperties > 0) {
        var found = findExpression(prop);
        if (found) return found;
      }
    } catch (ex3) {
      if (prop.numProperties > 0) {
        var found2 = findExpression(prop);
        if (found2) return found2;
      }
    }
  }
  return null;
}

/**
 * Remove all expressions from selected layers
 */
function removeAllExpressions() {
  try {
    var comp = app.project.activeItem;
    if (!(comp instanceof CompItem)) {
      return "Error: No composition selected";
    }
    
    var layers = comp.selectedLayers;
    if (layers.length === 0) {
      return "Error: No layers selected";
    }
    
    app.beginUndoGroup("Remove Expressions");
    
    for (var i = 0; i < layers.length; i++) {
      walkAndRemoveExpressions(layers[i]);
    }
    
    app.endUndoGroup();
    return "success";
    
  } catch (e) {
    return "Error: " + e.toString();
  }
}

function walkAndRemoveExpressions(group) {
  for (var i = 1; i <= group.numProperties; i++) {
    var prop;
    try {
      prop = group.property(i);
    } catch (ex) {
      continue;
    }
    if (!prop) continue;
    
    try {
      if (prop.propertyType === PropertyType.PROPERTY) {
        if (prop.canSetExpression && prop.expression && prop.expression.length > 0) {
          try {
            prop.expression = "";
          } catch (ex2) {}
        }
      } else if (prop.numProperties > 0) {
        walkAndRemoveExpressions(prop);
      }
    } catch (ex3) {
      if (prop.numProperties > 0) {
        walkAndRemoveExpressions(prop);
      }
    }
  }
}

/**
 * Get selected layers count
 */
function getSelectedLayersCount() {
  try {
    var comp = app.project.activeItem;
    if (!(comp instanceof CompItem)) return 0;
    return comp.selectedLayers.length;
  } catch (e) {
    return 0;
  }
}
