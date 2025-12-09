/**
 * DevicePreviewStore - Central state management container
 * Similar to Flutter's DevicePreviewStore with ChangeNotifier pattern
 *
 * This manages the global state of device preview and notifies subscribers
 * when the state changes.
 */

import { DevicePreviewState, DevicePreviewData, CustomDeviceInfo } from './DevicePreviewState';

export class DevicePreviewStore {
  constructor({
    defaultDevice = null,
    locales = [],
    devices = [],
    storage = null,
  } = {}) {
    this.defaultDevice = defaultDevice;
    this.storage = storage;
    this.locales = locales;
    this.devices = devices;

    this._state = DevicePreviewState.notInitialized();
    this._listeners = new Set();

    // Default custom device
    this._defaultCustomDevice = new CustomDeviceInfo({
      id: 'custom',
      name: 'Custom',
      pixelRatio: 2,
      platform: 'android',
      safeAreas: { top: 20, bottom: 20, left: 0, right: 0 },
      rotatedSafeAreas: { top: 20, bottom: 20, left: 0, right: 0 },
      screenSize: { width: 512, height: 1024 },
      type: 'phone',
    });
  }

  /**
   * Get the current state
   */
  get state() {
    return this._state;
  }

  /**
   * Set the state and notify all listeners
   */
  set state(value) {
    this._state = value;
    this._notifyListeners();
  }

  /**
   * Get the current data if state is initialized
   */
  getData() {
    return this._state.getData();
  }

  /**
   * Get all devices
   */
  getDevices() {
    return this._state.getDevices();
  }

  /**
   * Get all locales
   */
  getLocales() {
    return this._state.getLocales();
  }

  /**
   * Get the current device info
   */
  getDeviceInfo() {
    const data = this.getData();
    if (!data || !data.deviceIdentifier) {
      return this.defaultDevice;
    }

    const devices = this.getDevices();
    return devices.find((d) => d.identifier === data.deviceIdentifier) || this.defaultDevice;
  }

  /**
   * Initialize the store by loading data from storage
   */
  async initialize(locales = [], devices = []) {
    if (!this._state.isNotInitialized()) {
      return;
    }

    this.state = DevicePreviewState.initializing();

    // Prepare locales
    const availableLocales = locales && locales.length > 0 ? locales : this.locales;

    // Prepare devices
    const availableDevices = devices && devices.length > 0 ? devices : this.devices;

    // Get default locale
    const defaultLocale = this._getDefaultLocale(availableLocales);

    // Load data from storage
    let data = null;
    let initialUrl = null;

    // Check for URL query parameter (from extension)
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const urlParam = params.get('url');
      if (urlParam) {
        initialUrl = decodeURIComponent(urlParam);
      }
    }

    try {

      if (this.storage) {
        const loaded = await this.storage.load();
        if (loaded) {
          data = DevicePreviewData.fromJSON(loaded);
        }
      }
    } catch (error) {
      console.error('[device_preview] Error while restoring data:', error);
    }

    // Create default data if not loaded
    if (!data) {
      data = new DevicePreviewData({
        locale: defaultLocale,
        customDevice: this._defaultCustomDevice,
        url: initialUrl || '',
      });
    } else if (initialUrl) {
      // Override stored URL with the one from the extension event
      data = data.copyWith({ url: initialUrl });
    }


    // Ensure custom device is set
    if (!data.customDevice) {
      data = data.copyWith({
        customDevice: this._defaultCustomDevice,
      });
    }

    // Set initialized state
    this.state = DevicePreviewState.initialized(availableDevices, availableLocales, data);
  }

  /**
   * Update the device preview data
   */
  updateData(updates) {
    const data = this.getData();
    if (!data) return;

    const newData = data.copyWith(updates);
    const devices = this.getDevices();
    const locales = this.getLocales();

    this.state = DevicePreviewState.initialized(devices, locales, newData);

    // Save to storage
    if (this.storage) {
      this.storage.save(newData).catch((error) => {
        console.error('[device_preview] Error saving data:', error);
      });
    }
  }

  /**
   * Change the current device
   */
  selectDevice(deviceIdentifier) {
    this.updateData({ deviceIdentifier });
  }

  /**
   * Change the orientation
   */
  setOrientation(orientation) {
    this.updateData({ orientation });
  }

  /**
   * Toggle the toolbar visibility
   */
  toggleToolbarVisibility() {
    const data = this.getData();
    if (data) {
      this.updateData({ isToolbarVisible: !data.isToolbarVisible });
    }
  }

  /**
   * Toggle frame visibility
   */
  toggleFrameVisibility() {
    const data = this.getData();
    if (data) {
      this.updateData({ isFrameVisible: !data.isFrameVisible });
    }
  }

  /**
   * Set the locale
   */
  setLocale(locale) {
    this.updateData({ locale });
  }

  /**
   * Toggle dark mode
   */
  toggleDarkMode() {
    const data = this.getData();
    if (data) {
      this.updateData({ isDarkMode: !data.isDarkMode });
    }
  }

  /**
   * Set the scale of the preview
   */
  setScale(scale) {
    this.updateData({ scale });
  }

  /**
   * Set the preview URL
   */
  setUrl(url) {
    this.updateData({ url });
  }

  /**
   * Toggle grid
   */
  toggleShowGrid() {
    const data = this.getData();
    if (data) {
      this.updateData({ showGrid: !data.showGrid });
    }
  }


  /**
   * Set text scale factor
   */
  setTextScaleFactor(factor) {
    this.updateData({ textScaleFactor: factor });
  }

  /**
   * Toggle bold text
   */
  toggleBoldText() {
    const data = this.getData();
    if (data) {
      this.updateData({ boldText: !data.boldText });
    }
  }

  /**
   * Toggle high contrast
   */
  toggleHighContrast() {
    const data = this.getData();
    if (data) {
      this.updateData({ highContrast: !data.highContrast });
    }
  }

  /**
   * Toggle invert colors
   */
  toggleInvertColors() {
    const data = this.getData();
    if (data) {
      this.updateData({ invertColors: !data.invertColors });
    }
  }

  /**
   * Toggle accessible navigation
   */
  toggleAccessibleNavigation() {
    const data = this.getData();
    if (data) {
      this.updateData({ accessibleNavigation: !data.accessibleNavigation });
    }
  }

  /**
   * Subscribe to state changes
   */
  subscribe(listener) {
    this._listeners.add(listener);

    // Return unsubscribe function
    return () => {
      this._listeners.delete(listener);
    };
  }

  /**
   * Notify all listeners of state change
   */
  _notifyListeners() {
    this._listeners.forEach((listener) => {
      try {
        listener(this._state);
      } catch (error) {
        console.error('[device_preview] Error in listener:', error);
      }
    });
  }

  /**
   * Get the default locale
   */
  _getDefaultLocale(locales) {
    // Get browser language
    const browserLang = navigator.language || navigator.userLanguage;

    // Try to find exact match
    const exactMatch = locales.find((l) => l.code === browserLang);
    if (exactMatch) return exactMatch.code;

    // Try to find match by language code (without region)
    const langCode = browserLang.split('-')[0];
    const langMatch = locales.find((l) => l.code.startsWith(langCode));
    if (langMatch) return langMatch.code;

    // Default to en-US
    return 'en-US';
  }
}
