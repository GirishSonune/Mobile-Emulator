/**
 * Device Theme System
 * Provides platform-specific theming
 */

import { DeviceInfo } from '../devices/DeviceInfo';

/**
 * Device Theme Definition
 */
export class DeviceTheme {
  constructor({
    name = 'Default',
    platform = 'ios',
    backgroundColor = '#ffffff',
    statusBarColor = '#000000',
    statusBarBrightness = 'dark',
    navigationBarColor = '#ffffff',
    navigationBarBrightness = 'dark',
    fontFamily = 'system',
    accentColor = '#007AFF',
    primary = '#007AFF',
    secondary = '#5AC8FA',
    error = '#FF3B30',
    surfaceColor = '#ffffff',
    onSurfaceColor = '#000000',
  } = {}) {
    this.name = name;
    this.platform = platform;
    this.backgroundColor = backgroundColor;
    this.statusBarColor = statusBarColor;
    this.statusBarBrightness = statusBarBrightness;
    this.navigationBarColor = navigationBarColor;
    this.navigationBarBrightness = navigationBarBrightness;
    this.fontFamily = fontFamily;
    this.accentColor = accentColor;
    this.primary = primary;
    this.secondary = secondary;
    this.error = error;
    this.surfaceColor = surfaceColor;
    this.onSurfaceColor = onSurfaceColor;
  }

  /**
   * Get CSS variables for theme
   */
  getCSSVariables() {
    return {
      '--device-bg-color': this.backgroundColor,
      '--device-status-bar-color': this.statusBarColor,
      '--device-nav-bar-color': this.navigationBarColor,
      '--device-accent-color': this.accentColor,
      '--device-primary-color': this.primary,
      '--device-secondary-color': this.secondary,
      '--device-error-color': this.error,
      '--device-surface-color': this.surfaceColor,
      '--device-on-surface-color': this.onSurfaceColor,
      '--device-font-family': this.fontFamily,
    };
  }

  /**
   * Apply theme to element
   */
  applyToElement(element) {
    if (!element) return;
    const vars = this.getCSSVariables();
    Object.entries(vars).forEach(([key, value]) => {
      element.style.setProperty(key, value);
    });
  }

  /**
   * Create copy with updates
   */
  copyWith(updates = {}) {
    return new DeviceTheme({
      ...this,
      ...updates,
    });
  }

  /**
   * Serialize to JSON
   */
  toJSON() {
    return {
      name: this.name,
      platform: this.platform,
      backgroundColor: this.backgroundColor,
      statusBarColor: this.statusBarColor,
      statusBarBrightness: this.statusBarBrightness,
      navigationBarColor: this.navigationBarColor,
      navigationBarBrightness: this.navigationBarBrightness,
      fontFamily: this.fontFamily,
      accentColor: this.accentColor,
      primary: this.primary,
      secondary: this.secondary,
      error: this.error,
      surfaceColor: this.surfaceColor,
      onSurfaceColor: this.onSurfaceColor,
    };
  }

  /**
   * Deserialize from JSON
   */
  static fromJSON(json) {
    return new DeviceTheme(json);
  }
}

/**
 * Platform-specific themes
 */
export const PlatformThemes = {
  // iOS Light Theme
  iosLight: new DeviceTheme({
    name: 'iOS Light',
    platform: 'ios',
    backgroundColor: '#ffffff',
    statusBarColor: '#ffffff',
    statusBarBrightness: 'dark',
    navigationBarColor: '#f2f2f7',
    navigationBarBrightness: 'dark',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto',
    accentColor: '#007AFF',
    primary: '#007AFF',
    secondary: '#5AC8FA',
    error: '#FF3B30',
    surfaceColor: '#ffffff',
    onSurfaceColor: '#000000',
  }),

  // iOS Dark Theme
  iosDark: new DeviceTheme({
    name: 'iOS Dark',
    platform: 'ios',
    backgroundColor: '#000000',
    statusBarColor: '#1c1c1e',
    statusBarBrightness: 'light',
    navigationBarColor: '#1c1c1e',
    navigationBarBrightness: 'light',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto',
    accentColor: '#0A84FF',
    primary: '#0A84FF',
    secondary: '#55B4FF',
    error: '#FF453A',
    surfaceColor: '#1c1c1e',
    onSurfaceColor: '#ffffff',
  }),

  // Android Light Theme
  androidLight: new DeviceTheme({
    name: 'Android Light',
    platform: 'android',
    backgroundColor: '#ffffff',
    statusBarColor: '#ffffff',
    statusBarBrightness: 'dark',
    navigationBarColor: '#ffffff',
    navigationBarBrightness: 'dark',
    fontFamily: '"Roboto", "Noto Sans", sans-serif',
    accentColor: '#1f85e8',
    primary: '#1f85e8',
    secondary: '#03dac6',
    error: '#b3261e',
    surfaceColor: '#ffffff',
    onSurfaceColor: '#1a1a1a',
  }),

  // Android Dark Theme
  androidDark: new DeviceTheme({
    name: 'Android Dark',
    platform: 'android',
    backgroundColor: '#121212',
    statusBarColor: '#121212',
    statusBarBrightness: 'light',
    navigationBarColor: '#1f1f1f',
    navigationBarBrightness: 'light',
    fontFamily: '"Roboto", "Noto Sans", sans-serif',
    accentColor: '#bb86fc',
    primary: '#bb86fc',
    secondary: '#03dac6',
    error: '#f2b8b5',
    surfaceColor: '#121212',
    onSurfaceColor: '#ffffff',
  }),

  // macOS Light Theme
  macosLight: new DeviceTheme({
    name: 'macOS Light',
    platform: 'macos',
    backgroundColor: '#ffffff',
    statusBarColor: '#ffffff',
    statusBarBrightness: 'dark',
    navigationBarColor: '#f5f5f5',
    navigationBarBrightness: 'dark',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI"',
    accentColor: '#0071e3',
    primary: '#0071e3',
    secondary: '#34c759',
    error: '#ff3b30',
    surfaceColor: '#ffffff',
    onSurfaceColor: '#000000',
  }),

  // macOS Dark Theme
  macosDark: new DeviceTheme({
    name: 'macOS Dark',
    platform: 'macos',
    backgroundColor: '#1a1a1a',
    statusBarColor: '#1a1a1a',
    statusBarBrightness: 'light',
    navigationBarColor: '#2a2a2a',
    navigationBarBrightness: 'light',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI"',
    accentColor: '#0a84ff',
    primary: '#0a84ff',
    secondary: '#34c759',
    error: '#ff453a',
    surfaceColor: '#1a1a1a',
    onSurfaceColor: '#ffffff',
  }),

  // Windows Light Theme
  windowsLight: new DeviceTheme({
    name: 'Windows Light',
    platform: 'windows',
    backgroundColor: '#ffffff',
    statusBarColor: '#f0f0f0',
    statusBarBrightness: 'dark',
    navigationBarColor: '#f0f0f0',
    navigationBarBrightness: 'dark',
    fontFamily: '"Segoe UI", Arial, sans-serif',
    accentColor: '#0078d4',
    primary: '#0078d4',
    secondary: '#107c10',
    error: '#f4373f',
    surfaceColor: '#ffffff',
    onSurfaceColor: '#000000',
  }),

  // Windows Dark Theme
  windowsDark: new DeviceTheme({
    name: 'Windows Dark',
    platform: 'windows',
    backgroundColor: '#2d2d2d',
    statusBarColor: '#1f1f1f',
    statusBarBrightness: 'light',
    navigationBarColor: '#1f1f1f',
    navigationBarBrightness: 'light',
    fontFamily: '"Segoe UI", Arial, sans-serif',
    accentColor: '#0e639c',
    primary: '#0e639c',
    secondary: '#107c10',
    error: '#f4373f',
    surfaceColor: '#2d2d2d',
    onSurfaceColor: '#ffffff',
  }),
};

/**
 * Get theme for device
 */
export function getThemeForDevice(device, isDark = false) {
  if (!(device instanceof DeviceInfo)) {
    return isDark ? PlatformThemes.androidDark : PlatformThemes.androidLight;
  }

  const platform = device.platform.toLowerCase();
  // const themeKey = isDark ? 'Dark' : 'Light'; // Unused

  switch (platform) {
    case 'ios':
      return isDark ? PlatformThemes.iosDark : PlatformThemes.iosLight;
    case 'android':
      return isDark ? PlatformThemes.androidDark : PlatformThemes.androidLight;
    case 'macos':
      return isDark ? PlatformThemes.macosDark : PlatformThemes.macosLight;
    case 'windows':
      return isDark ? PlatformThemes.windowsDark : PlatformThemes.windowsLight;
    case 'linux':
      return isDark ? PlatformThemes.androidDark : PlatformThemes.androidLight;
    default:
      return isDark ? PlatformThemes.androidDark : PlatformThemes.androidLight;
  }
}

/**
 * All available themes
 */
export const AllThemes = Object.values(PlatformThemes);

/**
 * Get theme by name
 */
export function getThemeByName(name) {
  return AllThemes.find((theme) => theme.name === name) || PlatformThemes.iosLight;
}

/**
 * Create custom theme
 */
export function createCustomTheme(config = {}) {
  return new DeviceTheme(config);
}

export default DeviceTheme;
