/**
 * DevicePreviewDevtools - Static API for Device Preview Tool Integration
 * 
 * Provides a static interface for development tools and IDEs to control device
 * simulation. This mirrors Flutter's DevicePreviewDevtools for tool integration.
 * 
 * Usage:
 * ```js
 * DevicePreviewDevtools.enable();
 * DevicePreviewDevtools.setDevice('iPhone 12');
 * DevicePreviewDevtools.setBrightness('dark');
 * ```
 */

import { DevicePreviewStore } from '../state/DevicePreviewStore';

/**
 * Development tools API for controlling device preview
 */
export class DevicePreviewDevtools {
  /**
   * Initialize and enable device preview in development mode
   */
  static enable() {
    const store = DevicePreviewStore.getInstance();
    store.setEnabled(true);
  }

  /**
   * Disable device preview
   */
  static disable() {
    const store = DevicePreviewStore.getInstance();
    store.setEnabled(false);
  }

  /**
   * Check if device preview is enabled
   * @returns {boolean}
   */
  static isEnabled() {
    const store = DevicePreviewStore.getInstance();
    return store.state.enabled;
  }

  /**
   * Set the platform brightness (light/dark mode)
   * @param {string} brightness - 'light' or 'dark'
   */
  static setBrightness(brightness) {
    if (!['light', 'dark'].includes(brightness)) {
      console.warn(`Invalid brightness: ${brightness}. Use 'light' or 'dark'.`);
      return;
    }
    const store = DevicePreviewStore.getInstance();
    store.updateAccessibilityFeatures({
      ...store.state.accessibilityFeatures,
      brightness,
    });
  }

  /**
   * Toggle bold text feature
   * @param {boolean} enabled
   */
  static setBoldText(enabled) {
    const store = DevicePreviewStore.getInstance();
    store.updateAccessibilityFeatures({
      ...store.state.accessibilityFeatures,
      boldText: enabled,
    });
  }

  /**
   * Toggle high contrast feature
   * @param {boolean} enabled
   */
  static setHighContrast(enabled) {
    const store = DevicePreviewStore.getInstance();
    store.updateAccessibilityFeatures({
      ...store.state.accessibilityFeatures,
      highContrast: enabled,
    });
  }

  /**
   * Toggle accessible navigation feature
   * @param {boolean} enabled
   */
  static setAccessibleNavigation(enabled) {
    const store = DevicePreviewStore.getInstance();
    store.updateAccessibilityFeatures({
      ...store.state.accessibilityFeatures,
      accessibleNavigation: enabled,
    });
  }

  /**
   * Toggle reduce motion feature
   * @param {boolean} enabled
   */
  static setReduceMotion(enabled) {
    const store = DevicePreviewStore.getInstance();
    store.updateAccessibilityFeatures({
      ...store.state.accessibilityFeatures,
      reduceMotion: enabled,
    });
  }

  /**
   * Set the device locale
   * @param {string} locale - Locale string (e.g., 'en-US', 'fr-FR')
   */
  static setLocale(locale) {
    const store = DevicePreviewStore.getInstance();
    store.setLocale(locale);
  }

  /**
   * Set the text scale factor
   * @param {number} factor - Scale factor (e.g., 1.0, 1.5, 2.0)
   */
  static setTextScaleFactor(factor) {
    if (factor < 0.5 || factor > 3.0) {
      console.warn(`Text scale factor should be between 0.5 and 3.0, got ${factor}`);
      return;
    }
    const store = DevicePreviewStore.getInstance();
    store.setTextScaleFactor(factor);
  }

  /**
   * Set the device orientation
   * @param {string} orientation - 'portrait' or 'landscape'
   */
  static setOrientation(orientation) {
    if (!['portrait', 'landscape'].includes(orientation)) {
      console.warn(`Invalid orientation: ${orientation}. Use 'portrait' or 'landscape'.`);
      return;
    }
    const store = DevicePreviewStore.getInstance();
    store.setOrientation(orientation);
  }

  /**
   * Set the active device
   * @param {string|DeviceInfo} device - Device identifier or DeviceInfo object
   */
  static setDevice(device) {
    const store = DevicePreviewStore.getInstance();
    if (typeof device === 'string') {
      // Find device by identifier
      const deviceInfo = store.getDeviceByIdentifier(device);
      if (deviceInfo) {
        store.setDevice(deviceInfo);
      } else {
        console.warn(`Device not found: ${device}`);
      }
    } else {
      // Assume it's a DeviceInfo object
      store.setDevice(device);
    }
  }

  /**
   * Get the current device
   * @returns {DeviceInfo}
   */
  static getDevice() {
    const store = DevicePreviewStore.getInstance();
    return store.state.device;
  }

  /**
   * Get the current orientation
   * @returns {string}
   */
  static getOrientation() {
    const store = DevicePreviewStore.getInstance();
    return store.state.orientation;
  }

  /**
   * Get all available devices
   * @returns {DeviceInfo[]}
   */
  static getAvailableDevices() {
    const store = DevicePreviewStore.getInstance();
    return store.availableDevices;
  }

  /**
   * Get all available locales
   * @returns {string[]}
   */
  static getAvailableLocales() {
    const store = DevicePreviewStore.getInstance();
    return store.availableLocales;
  }

  /**
   * Get accessibility features state
   * @returns {Object}
   */
  static getAccessibilityFeatures() {
    const store = DevicePreviewStore.getInstance();
    return store.state.accessibilityFeatures;
  }

  /**
   * Subscribe to state changes
   * @param {Function} callback
   * @returns {Function} Unsubscribe function
   */
  static onChange(callback) {
    const store = DevicePreviewStore.getInstance();
    return store.subscribe(callback);
  }

  /**
   * Reset device preview to defaults
   */
  static reset() {
    const store = DevicePreviewStore.getInstance();
    store.reset();
  }

  /**
   * Export current configuration as JSON
   * @returns {Object}
   */
  static exportConfig() {
    const store = DevicePreviewStore.getInstance();
    return {
      device: store.state.device.identifier,
      orientation: store.state.orientation,
      locale: store.state.locale,
      textScaleFactor: store.state.textScaleFactor,
      accessibilityFeatures: store.state.accessibilityFeatures,
      theme: store.state.theme,
    };
  }

  /**
   * Import configuration from JSON
   * @param {Object} config
   */
  static importConfig(config) {
    const store = DevicePreviewStore.getInstance();
    
    if (config.device) {
      this.setDevice(config.device);
    }
    if (config.orientation) {
      this.setOrientation(config.orientation);
    }
    if (config.locale) {
      this.setLocale(config.locale);
    }
    if (config.textScaleFactor) {
      this.setTextScaleFactor(config.textScaleFactor);
    }
    if (config.accessibilityFeatures) {
      store.updateAccessibilityFeatures(config.accessibilityFeatures);
    }
    if (config.theme) {
      store.setTheme(config.theme);
    }
  }
}

// Export singleton instance for global access
export default DevicePreviewDevtools;

// Make available globally in development
if (typeof window !== 'undefined') {
  window.__DevicePreviewDevtools__ = DevicePreviewDevtools;
}
