/**
 * PreviewWindow - Window Abstraction for Device Preview
 * 
 * Simulates a window with device-specific properties.
 * Provides media query overrides and property access.
 */

export class PreviewWindow {
  constructor(device, orientation = 'portrait') {
    this.device = device;
    this.orientation = orientation;
    this.callbacks = new Map();
    this._setupMediaQueryList();
  }

  /**
   * Get window width based on device and orientation
   */
  get innerWidth() {
    return this.orientation === 'portrait'
      ? this.device.screenSize.width
      : this.device.screenSize.height;
  }

  /**
   * Get window height based on device and orientation
   */
  get innerHeight() {
    return this.orientation === 'portrait'
      ? this.device.screenSize.height
      : this.device.screenSize.width;
  }

  /**
   * Get device pixel ratio
   */
  get devicePixelRatio() {
    return this.device.pixelRatio;
  }

  /**
   * Get physical size (unscaled)
   */
  get physicalSize() {
    return {
      width: this.innerWidth * this.devicePixelRatio,
      height: this.innerHeight * this.devicePixelRatio,
    };
  }

  /**
   * Get safe area padding
   */
  get padding() {
    const safeArea = this.device.safeArea;
    return this.orientation === 'portrait' ? safeArea : this._rotatePadding(safeArea);
  }

  /**
   * Get view insets (keyboard, etc.)
   */
  get viewInsets() {
    return {
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
    };
  }

  /**
   * Get view padding (includes safe area)
   */
  get viewPadding() {
    return this.padding;
  }

  /**
   * Get screen brightness
   */
  get platformBrightness() {
    return this._platformBrightness || 'light';
  }

  set platformBrightness(value) {
    this._platformBrightness = value;
    this._notifyMetricsChanged();
  }

  /**
   * Get text scale factor
   */
  get textScaleFactor() {
    return this._textScaleFactor || 1.0;
  }

  set textScaleFactor(value) {
    this._textScaleFactor = value;
    this._notifyMetricsChanged();
  }

  /**
   * Accessibility features
   */
  get accessibilityFeatures() {
    return this._accessibilityFeatures || {
      boldText: false,
      highContrast: false,
      disableAnimations: false,
      invertColors: false,
      accessibleNavigation: false,
      reduceMotion: false,
    };
  }

  set accessibilityFeatures(value) {
    this._accessibilityFeatures = value;
    this._notifyMetricsChanged();
  }

  /**
   * Update device and recompute window properties
   */
  updateDevice(device) {
    this.device = device;
    this._notifyMetricsChanged();
  }

  /**
   * Update orientation
   */
  updateOrientation(orientation) {
    this.orientation = orientation;
    this._notifyMetricsChanged();
  }

  /**
   * Register a callback for specific event
   */
  addEventListener(event, callback) {
    if (!this.callbacks.has(event)) {
      this.callbacks.set(event, []);
    }
    this.callbacks.get(event).push(callback);

    // Return unsubscribe function
    return () => {
      const callbacks = this.callbacks.get(event);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    };
  }

  /**
   * Remove event listener
   */
  removeEventListener(event, callback) {
    if (this.callbacks.has(event)) {
      const callbacks = this.callbacks.get(event);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  /**
   * Trigger metrics changed callbacks
   */
  _notifyMetricsChanged() {
    const callbacks = this.callbacks.get('metricsChanged') || [];
    callbacks.forEach(cb => cb());
  }

  /**
   * Setup media query list simulation
   */
  _setupMediaQueryList() {
    // This would be used for media query simulation
    this.mediaQueryLists = new Map();
  }

  /**
   * Create media query list for testing
   */
  matchMedia(query) {
    const cached = this.mediaQueryLists.get(query);
    if (cached) {
      return cached;
    }

    const mediaQueryList = {
      matches: this._evaluateMediaQuery(query),
      media: query,
      onchange: null,
      addListener: (_listener) => {
        // Legacy API
      },
      removeListener: (_listener) => {
        // Legacy API
      },
      addEventListener: (_event, _listener) => {
        // Modern API
      },
      removeEventListener: (_event, _listener) => {
        // Modern API
      },
      dispatchEvent: (_event) => {
        // Dispatch event
      },
    };

    this.mediaQueryLists.set(query, mediaQueryList);
    return mediaQueryList;
  }

  /**
   * Evaluate media query against simulated window
   */
  _evaluateMediaQuery(query) {
    // Simple media query evaluation
    // In a real implementation, this would parse and evaluate queries
    if (query.includes('max-width')) {
      const match = query.match(/max-width:\s*(\d+)px/);
      if (match) {
        return this.innerWidth <= parseInt(match[1]);
      }
    }
    if (query.includes('min-width')) {
      const match = query.match(/min-width:\s*(\d+)px/);
      if (match) {
        return this.innerWidth >= parseInt(match[1]);
      }
    }
    if (query.includes('orientation')) {
      return query.includes(this.orientation);
    }
    return false;
  }

  /**
   * Rotate padding for landscape
   */
  _rotatePadding(padding) {
    return {
      top: padding.left,
      right: padding.top,
      bottom: padding.right,
      left: padding.bottom,
    };
  }

  /**
   * Get window as plain object
   */
  toJSON() {
    return {
      innerWidth: this.innerWidth,
      innerHeight: this.innerHeight,
      devicePixelRatio: this.devicePixelRatio,
      padding: this.padding,
      viewInsets: this.viewInsets,
      viewPadding: this.viewPadding,
      platformBrightness: this.platformBrightness,
      textScaleFactor: this.textScaleFactor,
      accessibilityFeatures: this.accessibilityFeatures,
    };
  }
}

/**
 * Global window wrapper that simulates Flutter window behavior
 */
export class PreviewWindowManager {
  static instance = null;
  static previewWindow = null;

  static getInstance() {
    if (!this.instance) {
      this.instance = new PreviewWindowManager();
    }
    return this.instance;
  }

  /**
   * Get or create preview window
   */
  static getWindow() {
    return this.previewWindow;
  }

  /**
   * Set preview window
   */
  static setWindow(window) {
    this.previewWindow = window;
  }

  /**
   * Create window from device
   */
  static createWindow(device, orientation = 'portrait') {
    const window = new PreviewWindow(device, orientation);
    this.setWindow(window);
    return window;
  }

  /**
   * Get simulated window property
   */
  static getProperty(property) {
    const window = this.getWindow();
    if (window) {
      return window[property];
    }
    return null;
  }

  /**
   * Set simulated window property
   */
  static setProperty(property, value) {
    const window = this.getWindow();
    if (window) {
      window[property] = value;
    }
  }

  /**
   * Get CSS custom properties for window simulation
   */
  static getCSSVariables() {
    const window = this.getWindow();
    if (!window) {
      return {};
    }

    return {
      '--device-width': `${window.innerWidth}px`,
      '--device-height': `${window.innerHeight}px`,
      '--device-pixel-ratio': window.devicePixelRatio.toString(),
      '--safe-area-top': `${window.padding.top}px`,
      '--safe-area-right': `${window.padding.right}px`,
      '--safe-area-bottom': `${window.padding.bottom}px`,
      '--safe-area-left': `${window.padding.left}px`,
      '--text-scale-factor': window.textScaleFactor.toString(),
      '--platform-brightness': window.platformBrightness,
    };
  }
}

export default PreviewWindow;
