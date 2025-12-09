/**
 * DeviceInfo - Device specifications and frame information
 * Similar to Flutter's device_frame/info.dart
 */

export class DeviceType {
  static UNKNOWN = 'unknown';
  static PHONE = 'phone';
  static TABLET = 'tablet';
  static TV = 'tv';
  static DESKTOP = 'desktop';
  static LAPTOP = 'laptop';
}

export class EdgeInsets {
  constructor(top = 0, right = 0, bottom = 0, left = 0) {
    this.top = top;
    this.right = right;
    this.bottom = bottom;
    this.left = left;
  }

  static zero() {
    return new EdgeInsets(0, 0, 0, 0);
  }

  static only({ top = 0, right = 0, bottom = 0, left = 0 } = {}) {
    return new EdgeInsets(top, right, bottom, left);
  }

  static symmetric({ vertical = 0, horizontal = 0 } = {}) {
    return new EdgeInsets(vertical, horizontal, vertical, horizontal);
  }

  static all(value) {
    return new EdgeInsets(value, value, value, value);
  }

  copyWith({ top, right, bottom, left } = {}) {
    return new EdgeInsets(
      top ?? this.top,
      right ?? this.right,
      bottom ?? this.bottom,
      left ?? this.left
    );
  }

  toCSS() {
    return `${this.top}px ${this.right}px ${this.bottom}px ${this.left}px`;
  }

  get vertical() {
    return this.top + this.bottom;
  }

  get horizontal() {
    return this.left + this.right;
  }
}

export class Size {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  static square(dimension) {
    return new Size(dimension, dimension);
  }

  copyWith({ width, height } = {}) {
    return new Size(width ?? this.width, height ?? this.height);
  }

  get aspectRatio() {
    return this.width / this.height;
  }

  get isEmpty() {
    return this.width <= 0 || this.height <= 0;
  }

  get isInfinite() {
    return !isFinite(this.width) || !isFinite(this.height);
  }

  swapped() {
    return new Size(this.height, this.width);
  }
}

export class DeviceInfo {
  constructor({
    identifier = '',
    name = 'Device',
    type = DeviceType.PHONE,
    platform = 'android',
    screenSize = new Size(360, 800),
    frameSize = new Size(380, 820),
    safeAreas = EdgeInsets.zero(),
    rotatedSafeAreas = null,
    pixelRatio = 2.0,
    framePainter = null,
    notch = null,
    punchHole = null,
  } = {}) {
    this.identifier = identifier;
    this.name = name;
    this.type = type;
    this.platform = platform;
    this.screenSize = screenSize instanceof Size ? screenSize : new Size(screenSize.width, screenSize.height);
    this.frameSize = frameSize instanceof Size ? frameSize : new Size(frameSize.width, frameSize.height);
    this.safeAreas = safeAreas instanceof EdgeInsets ? safeAreas : new EdgeInsets(...Object.values(safeAreas || {}));
    this.rotatedSafeAreas = rotatedSafeAreas instanceof EdgeInsets ? rotatedSafeAreas : (rotatedSafeAreas ? new EdgeInsets(...Object.values(rotatedSafeAreas)) : null);
    this.pixelRatio = pixelRatio;
    this.framePainter = framePainter;
    this.notch = notch;
    this.punchHole = punchHole;
  }

  /**
   * Check if orientation is landscape
   */
  isLandscape(orientation) {
    return orientation === 'landscape';
  }

  /**
   * Check if orientation is portrait
   */
  isPortrait(orientation) {
    return orientation === 'portrait';
  }

  /**
   * Get safe areas for the given orientation
   */
  getSafeAreas(orientation) {
    if (this.isLandscape(orientation) && this.rotatedSafeAreas) {
      return this.rotatedSafeAreas;
    }
    return this.safeAreas;
  }

  /**
   * Get screen size for the given orientation
   */
  getScreenSize(orientation) {
    if (this.isLandscape(orientation)) {
      return this.screenSize.swapped();
    }
    return this.screenSize;
  }

  /**
   * Get frame size for the given orientation
   */
  getFrameSize(orientation) {
    if (this.isLandscape(orientation)) {
      return this.frameSize.swapped();
    }
    return this.frameSize;
  }

  /**
   * Get the viewport with safe areas applied
   */
  getViewport(orientation) {
    const screenSize = this.getScreenSize(orientation);
    const safeAreas = this.getSafeAreas(orientation);

    return {
      width: screenSize.width - safeAreas.left - safeAreas.right,
      height: screenSize.height - safeAreas.top - safeAreas.bottom,
      paddingTop: safeAreas.top,
      paddingRight: safeAreas.right,
      paddingBottom: safeAreas.bottom,
      paddingLeft: safeAreas.left,
    };
  }

  /**
   * Copy with updates
   */
  copyWith(updates = {}) {
    return new DeviceInfo({
      identifier: updates.identifier ?? this.identifier,
      name: updates.name ?? this.name,
      type: updates.type ?? this.type,
      platform: updates.platform ?? this.platform,
      screenSize: updates.screenSize ?? this.screenSize,
      frameSize: updates.frameSize ?? this.frameSize,
      safeAreas: updates.safeAreas ?? this.safeAreas,
      rotatedSafeAreas: updates.rotatedSafeAreas ?? this.rotatedSafeAreas,
      pixelRatio: updates.pixelRatio ?? this.pixelRatio,
      framePainter: updates.framePainter ?? this.framePainter,
      notch: updates.notch ?? this.notch,
      punchHole: updates.punchHole ?? this.punchHole,
    });
  }

  /**
   * Convert to JSON
   */
  toJSON() {
    return {
      identifier: this.identifier,
      name: this.name,
      type: this.type,
      platform: this.platform,
      screenSize: { width: this.screenSize.width, height: this.screenSize.height },
      frameSize: { width: this.frameSize.width, height: this.frameSize.height },
      safeAreas: {
        top: this.safeAreas.top,
        right: this.safeAreas.right,
        bottom: this.safeAreas.bottom,
        left: this.safeAreas.left,
      },
      rotatedSafeAreas: this.rotatedSafeAreas ? {
        top: this.rotatedSafeAreas.top,
        right: this.rotatedSafeAreas.right,
        bottom: this.rotatedSafeAreas.bottom,
        left: this.rotatedSafeAreas.left,
      } : null,
      pixelRatio: this.pixelRatio,
      notch: this.notch,
      punchHole: this.punchHole,
    };
  }

  /**
   * Create from JSON
   */
  static fromJSON(json) {
    return new DeviceInfo({
      identifier: json.identifier,
      name: json.name,
      type: json.type,
      platform: json.platform,
      screenSize: new Size(json.screenSize.width, json.screenSize.height),
      frameSize: new Size(json.frameSize.width, json.frameSize.height),
      safeAreas: new EdgeInsets(
        json.safeAreas.top,
        json.safeAreas.right,
        json.safeAreas.bottom,
        json.safeAreas.left
      ),
      rotatedSafeAreas: json.rotatedSafeAreas ? new EdgeInsets(
        json.rotatedSafeAreas.top,
        json.rotatedSafeAreas.right,
        json.rotatedSafeAreas.bottom,
        json.rotatedSafeAreas.left
      ) : null,
      pixelRatio: json.pixelRatio,
      notch: json.notch,
      punchHole: json.punchHole,
    });
  }
}

/**
 * Predefined device specifications
 * Similar to Flutter's Devices class
 */
export const Devices = {
  // iPhone devices
  iPhone13ProMax: new DeviceInfo({
    identifier: 'iphone-13-pro-max',
    name: 'iPhone 13 Pro Max',
    type: DeviceType.PHONE,
    platform: 'ios',
    screenSize: new Size(428, 926),
    frameSize: new Size(456, 956),
    pixelRatio: 3.0,
    safeAreas: EdgeInsets.only({ top: 47, bottom: 34 }),
    rotatedSafeAreas: EdgeInsets.only({ left: 47, right: 47 }),
    notch: { width: 160, height: 34, radius: 20 },
  }),

  iPhone13: new DeviceInfo({
    identifier: 'iphone-13',
    name: 'iPhone 13',
    type: DeviceType.PHONE,
    platform: 'ios',
    screenSize: new Size(390, 844),
    frameSize: new Size(416, 874),
    pixelRatio: 3.0,
    safeAreas: EdgeInsets.only({ top: 47, bottom: 34 }),
    rotatedSafeAreas: EdgeInsets.only({ left: 47, right: 47 }),
    notch: { width: 140, height: 32, radius: 18 },
  }),

  iPhone12: new DeviceInfo({
    identifier: 'iphone-12',
    name: 'iPhone 12',
    type: DeviceType.PHONE,
    platform: 'ios',
    screenSize: new Size(390, 844),
    frameSize: new Size(416, 874),
    pixelRatio: 3.0,
    safeAreas: EdgeInsets.only({ top: 47, bottom: 34 }),
    rotatedSafeAreas: EdgeInsets.only({ left: 47, right: 47 }),
    notch: { width: 140, height: 32, radius: 18 },
  }),

  // Android devices
  Pixel5: new DeviceInfo({
    identifier: 'pixel-5',
    name: 'Pixel 5',
    type: DeviceType.PHONE,
    platform: 'android',
    screenSize: new Size(393, 851),
    frameSize: new Size(413, 871),
    pixelRatio: 2.75,
    safeAreas: EdgeInsets.only({ top: 24, bottom: 20 }),
    rotatedSafeAreas: EdgeInsets.only({ left: 24, right: 24 }),
    punchHole: { x: 20, y: 20, size: 24 },
  }),

  SamsungS21: new DeviceInfo({
    identifier: 'samsung-s21',
    name: 'Samsung Galaxy S21',
    type: DeviceType.PHONE,
    platform: 'android',
    screenSize: new Size(360, 800),
    frameSize: new Size(380, 820),
    pixelRatio: 3.0,
    safeAreas: EdgeInsets.only({ top: 32, bottom: 16 }),
    rotatedSafeAreas: EdgeInsets.only({ left: 32, right: 32 }),
  }),

  // Tablet devices
  iPadMini: new DeviceInfo({
    identifier: 'ipad-mini',
    name: 'iPad Mini',
    type: DeviceType.TABLET,
    platform: 'ios',
    screenSize: new Size(744, 1133),
    frameSize: new Size(776, 1165),
    pixelRatio: 2.0,
    safeAreas: EdgeInsets.only({ top: 24, bottom: 20 }),
    rotatedSafeAreas: EdgeInsets.only({ left: 24, right: 24 }),
  }),

  iPadPro: new DeviceInfo({
    identifier: 'ipad-pro',
    name: 'iPad Pro 12.9"',
    type: DeviceType.TABLET,
    platform: 'ios',
    screenSize: new Size(1024, 1366),
    frameSize: new Size(1056, 1398),
    pixelRatio: 2.0,
    safeAreas: EdgeInsets.only({ top: 24, bottom: 20 }),
    rotatedSafeAreas: EdgeInsets.only({ left: 24, right: 24 }),
  }),

  // Desktop devices
  MacBookAir: new DeviceInfo({
    identifier: 'macbook-air',
    name: 'MacBook Air',
    type: DeviceType.LAPTOP,
    platform: 'macos',
    screenSize: new Size(1280, 800),
    frameSize: new Size(1296, 850),
    pixelRatio: 2.0,
    safeAreas: EdgeInsets.only({ top: 32 }),
  }),

  DesktopMonitor: new DeviceInfo({
    identifier: 'desktop-1080p',
    name: 'Desktop 1080p',
    type: DeviceType.DESKTOP,
    platform: 'windows',
    screenSize: new Size(1920, 1080),
    frameSize: new Size(1936, 1100),
    pixelRatio: 1.0,
    safeAreas: EdgeInsets.zero(),
  }),
};

/**
 * Get all available devices
 */
export function getAllDevices() {
  return Object.values(Devices);
}

/**
 * Get devices by type
 */
export function getDevicesByType(type) {
  return Object.values(Devices).filter((device) => device.type === type);
}

/**
 * Get devices by platform
 */
export function getDevicesByPlatform(platform) {
  return Object.values(Devices).filter((device) => device.platform === platform);
}

/**
 * Find device by identifier
 */
export function findDeviceByIdentifier(identifier) {
  return Object.values(Devices).find((device) => device.identifier === identifier);
}
