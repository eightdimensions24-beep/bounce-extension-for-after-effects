/**
 * CSInterface - Adobe CEP Communication Library
 * Simplified version for BouncExPro PRO
 * Full version: https://github.com/Adobe-CEP/CEP-Resources
 */

var CSInterface = function() {};

CSInterface.prototype.hostEnvironment = {
  appName: "AEFT",
  appVersion: "22.0",
  appLocale: "en_US",
  appUILocale: "en_US",
  appId: "AEFT",
  isAppOnline: true,
  appSkinInfo: {
    baseFontFamily: "Segoe UI",
    baseFontSize: 9,
    appBarBackgroundColor: { antialiasLevel: 0, type: 1, color: { red: 50, green: 50, blue: 52, alpha: 1 } },
    panelBackgroundColor: { antialiasLevel: 0, type: 1, color: { red: 42, green: 42, blue: 44, alpha: 1 } },
    appBarBackgroundColorSRGB: { antialiasLevel: 0, type: 1, color: { red: 50, green: 50, blue: 52, alpha: 1 } },
    panelBackgroundColorSRGB: { antialiasLevel: 0, type: 1, color: { red: 42, green: 42, blue: 44, alpha: 1 } },
    systemHighlightColor: { antialiasLevel: 0, type: 1, color: { red: 38, green: 118, blue: 212, alpha: 1 } }
  }
};

CSInterface.prototype.getHostEnvironment = function() {
  return JSON.stringify(this.hostEnvironment);
};

CSInterface.prototype.closeExtension = function() {
  window.close();
};

CSInterface.prototype.getSystemPath = function(pathType) {
  var path = "";
  switch (pathType) {
    case SystemPath.USER_DATA:
      path = "~/Library/Application Support";
      break;
    case SystemPath.COMMON_FILES:
      path = "/Library/Application Support";
      break;
    case SystemPath.MY_DOCUMENTS:
      path = "~/Documents";
      break;
    case SystemPath.APPLICATION:
      path = "/Applications";
      break;
    case SystemPath.EXTENSION:
      path = decodeURI(window.location.href).replace("file://", "").replace(/\/[^/]*\.html$/, "");
      break;
    case SystemPath.HOST_APPLICATION:
      path = "/Applications/Adobe After Effects 2022";
      break;
  }
  return path;
};

CSInterface.prototype.evalScript = function(script, callback) {
  if (window.__adobe_cep__) {
    window.__adobe_cep__.evalScript(script, callback);
  } else {
    console.log("[CSInterface.evalScript]", script);
    if (callback) {
      setTimeout(function() { callback("success"); }, 100);
    }
  }
};

CSInterface.prototype.getExtensionID = function() {
  return "com.vibhav.bouncexpro.panel";
};

CSInterface.prototype.addEventListener = function(type, listener, obj) {
  if (window.__adobe_cep__) {
    window.__adobe_cep__.addEventListener(type, listener, obj);
  }
};

CSInterface.prototype.removeEventListener = function(type, listener, obj) {
  if (window.__adobe_cep__) {
    window.__adobe_cep__.removeEventListener(type, listener, obj);
  }
};

CSInterface.prototype.dispatchEvent = function(event) {
  if (window.__adobe_cep__) {
    window.__adobe_cep__.dispatchEvent(event);
  }
};

CSInterface.prototype.requestOpenExtension = function(extensionId, params) {
  if (window.__adobe_cep__) {
    window.__adobe_cep__.requestOpenExtension(extensionId, params);
  }
};

CSInterface.prototype.getExtensions = function(extensionIds) {
  if (window.__adobe_cep__) {
    return JSON.parse(window.__adobe_cep__.getExtensions(extensionIds));
  }
  return [];
};

CSInterface.prototype.getNetworkPreferences = function() {
  if (window.__adobe_cep__) {
    return JSON.parse(window.__adobe_cep__.getNetworkPreferences());
  }
  return null;
};

CSInterface.prototype.getCurrentApiVersion = function() {
  return { major: 9, minor: 0, micro: 0 };
};

CSInterface.prototype.setWindowTitle = function(title) {
  document.title = title;
};

CSInterface.prototype.getWindowTitle = function() {
  return document.title;
};

CSInterface.prototype.resizeContent = function(width, height) {
  // Not implemented in this version
};

CSInterface.prototype.registerInvalidCertificateCallback = function(callback) {
  // Not implemented
};

CSInterface.prototype.registerKeyEventsInterest = function(keyEventsInterest) {
  // Not implemented
};

CSInterface.prototype.setContextMenu = function(menu, callback) {
  // Not implemented
};

CSInterface.prototype.setContextMenuByJSON = function(menuJSON, callback) {
  // Not implemented
};

CSInterface.prototype.updateContextMenuItem = function(menuItemID, enabled, checked) {
  // Not implemented
};

CSInterface.prototype.isWindowVisible = function() {
  return true;
};

CSInterface.prototype.setWindowVisible = function(visible) {
  // Not implemented
};

CSInterface.prototype.setPanelFlyoutMenu = function(menu) {
  // Not implemented
};

CSInterface.prototype.updatePanelMenuItem = function(menuItemLabel, enabled, checked) {
  // Not implemented
};

// System path constants
var SystemPath = {
  USER_DATA: "userData",
  COMMON_FILES: "commonFiles",
  MY_DOCUMENTS: "myDocuments",
  APPLICATION: "application",
  EXTENSION: "extension",
  HOST_APPLICATION: "hostApplication"
};

// CSEvent for dispatching events
function CSEvent(type, scope, appId, extensionId) {
  this.type = type;
  this.scope = scope;
  this.appId = appId;
  this.extensionId = extensionId;
  this.data = "";
}

// Color type constants
var ColorType = {
  RGB: "rgb",
  GRADIENT: "gradient",
  NONE: "none"
};
