/**
 * DevicePreviewState - Represents the current state of the device preview
 * Similar to Flutter's frozen state using discriminated unions
 */

export class DevicePreviewState {
  constructor(type, data) {
    this.type = type; // 'notInitialized', 'initializing', 'initialized'
    this.data = data;
  }

  static notInitialized() {

    return new DevicePreviewState('notInitialized', null);
  }

  static initializing() {
    return new DevicePreviewState('initializing', null);
  }

  static initialized(devices, locales, data) {
    return new DevicePreviewState('initialized', { devices, locales, data });
  }

  isInitialized() {
    return this.type === 'initialized';
  }

  isInitializing() {
    return this.type === 'initializing';
  }

  isNotInitialized() {
    return this.type === 'notInitialized';
  }

  getDevices() {
    return this.isInitialized() ? this.data.devices : [];
  }

  getLocales() {
    return this.isInitialized() ? this.data.locales : [];
  }

  getData() {
    return this.isInitialized() ? this.data.data : null;
  }
}

/**
 * DevicePreviewData - Configuration snapshot that can be serialized
 * Similar to Flutter's DevicePreviewData model
 */
export class DevicePreviewData {
  constructor({
    isToolbarVisible = true,
    isEnabled = true,
    orientation = 'portrait',
    deviceIdentifier = null,
    locale = 'en-US',
    isFrameVisible = true,
    isDarkMode = false,
    boldText = false,
    disableAnimations = false,
    highContrast = false,
    accessibleNavigation = false,
    invertColors = false,
    pluginData = {},
    textScaleFactor = 1.0,
    settings = null,
    customDevice = null,
    scale = 1.0,
    url = 'https://flutter.dev',
    showGrid = false,
  } = {}) {
    this.isToolbarVisible = isToolbarVisible;
    this.isEnabled = isEnabled;
    this.orientation = orientation;
    this.deviceIdentifier = deviceIdentifier;
    this.locale = locale;
    this.isFrameVisible = isFrameVisible;
    this.isDarkMode = isDarkMode;
    this.boldText = boldText;
    this.disableAnimations = disableAnimations;
    this.highContrast = highContrast;
    this.accessibleNavigation = accessibleNavigation;
    this.invertColors = invertColors;
    this.pluginData = pluginData;
    this.textScaleFactor = textScaleFactor;
    this.settings = settings;
    this.customDevice = customDevice;
    this.scale = scale;
    this.url = url;
    this.showGrid = showGrid;
  }

  /**
   * Create a copy with updated fields (immutable update)
   */
  copyWith(updates = {}) {
    return new DevicePreviewData({
      isToolbarVisible: updates.isToolbarVisible ?? this.isToolbarVisible,
      isEnabled: updates.isEnabled ?? this.isEnabled,
      orientation: updates.orientation ?? this.orientation,
      deviceIdentifier: updates.deviceIdentifier ?? this.deviceIdentifier,
      locale: updates.locale ?? this.locale,
      isFrameVisible: updates.isFrameVisible ?? this.isFrameVisible,
      isDarkMode: updates.isDarkMode ?? this.isDarkMode,
      boldText: updates.boldText ?? this.boldText,
      disableAnimations: updates.disableAnimations ?? this.disableAnimations,
      highContrast: updates.highContrast ?? this.highContrast,
      accessibleNavigation: updates.accessibleNavigation ?? this.accessibleNavigation,
      invertColors: updates.invertColors ?? this.invertColors,
      pluginData: updates.pluginData ?? this.pluginData,
      textScaleFactor: updates.textScaleFactor ?? this.textScaleFactor,
      settings: updates.settings ?? this.settings,
      customDevice: updates.customDevice ?? this.customDevice,
      scale: updates.scale ?? this.scale,
      url: updates.url ?? this.url,
      showGrid: updates.showGrid ?? this.showGrid,
    });
  }

  /**
   * Convert to JSON for storage
   */
  toJSON() {
    return {
      isToolbarVisible: this.isToolbarVisible,
      isEnabled: this.isEnabled,
      orientation: this.orientation,
      deviceIdentifier: this.deviceIdentifier,
      locale: this.locale,
      isFrameVisible: this.isFrameVisible,
      isDarkMode: this.isDarkMode,
      boldText: this.boldText,
      disableAnimations: this.disableAnimations,
      highContrast: this.highContrast,
      accessibleNavigation: this.accessibleNavigation,
      invertColors: this.invertColors,
      pluginData: this.pluginData,
      textScaleFactor: this.textScaleFactor,
      settings: this.settings,
      customDevice: this.customDevice,
      scale: this.scale,
      url: this.url,
      showGrid: this.showGrid,
    };
  }

  /**
   * Create from JSON
   */
  static fromJSON(json) {
    return new DevicePreviewData(json);
  }
}

/**
 * CustomDeviceInfo - Custom device configuration
 */
export class CustomDeviceInfo {
  constructor({
    id = 'custom',
    name = 'Custom',
    pixelRatio = 2,
    platform = 'android',
    safeAreas = { top: 20, bottom: 20, left: 0, right: 0 },
    rotatedSafeAreas = { top: 20, bottom: 20, left: 0, right: 0 },
    screenSize = { width: 512, height: 1024 },
    type = 'phone',
  } = {}) {
    this.id = id;
    this.name = name;
    this.pixelRatio = pixelRatio;
    this.platform = platform;
    this.safeAreas = safeAreas;
    this.rotatedSafeAreas = rotatedSafeAreas;
    this.screenSize = screenSize;
    this.type = type;
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      pixelRatio: this.pixelRatio,
      platform: this.platform,
      safeAreas: this.safeAreas,
      rotatedSafeAreas: this.rotatedSafeAreas,
      screenSize: this.screenSize,
      type: this.type,
    };
  }

  static fromJSON(json) {
    return new CustomDeviceInfo(json);
  }
}

/**
 * NamedLocale - Named locale with code and display name
 */
export class NamedLocale {
  constructor(code, name) {
    this.code = code;
    this.name = name;
  }

  get locale() {
    return this.code;
  }

  toString() {
    return this.code;
  }
}
