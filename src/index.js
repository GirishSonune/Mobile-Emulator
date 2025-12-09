/**
 * Main index file for device preview exports
 * Similar to Flutter's device_preview.dart barrel export
 */

// State Management
export { DevicePreviewState, DevicePreviewData, CustomDeviceInfo, NamedLocale } from './state/DevicePreviewState';

export { DevicePreviewStore } from './state/DevicePreviewStore';

// Storage
export {
  DevicePreviewStorage,
  NoDevicePreviewStorage,
  LocalStorageDevicePreviewStorage,
  SessionStorageDevicePreviewStorage,
  IndexedDBDevicePreviewStorage,
} from './storage/DevicePreviewStorage';

// Context and Hooks
export {
  DevicePreviewProvider,
  useDevicePreview,
  useDevicePreviewStore,
  useDevicePreviewState,
  useDevicePreviewData,
  useDevicePreviewDevices,
  useDevicePreviewLocales,
  useDevicePreviewCurrentDevice,
} from './context/DevicePreviewContext';

// Locales
export { defaultAvailableLocales, getLocaleByCode, getLocaleCodes, findBestLocale } from './locales/defaultLocales';

// Tool Panel Components
export { ToolPanelSection, SectionOption, ToggleOption, SelectOption, SliderOption, ButtonOption } from './components/ToolPanel/ToolPanelSection';

export { DeviceSection } from './components/ToolPanel/DeviceSection';

export { AccessibilitySection } from './components/ToolPanel/AccessibilitySection';

export { SettingsSection } from './components/ToolPanel/SettingsSection';

export { ToolPanel } from './components/ToolPanel/ToolPanel';

// Device Models and Devices
export {
  DeviceType,
  EdgeInsets,
  Size,
  DeviceInfo,
  Devices,
  getAllDevices,
  getDevicesByType,
  getDevicesByPlatform,
  findDeviceByIdentifier,
} from './devices/DeviceInfo';

// Utilities
export { DeviceScreenshot, ScreenshotManager } from './utilities/screenshot';



// Device Theming
export {
  DeviceTheme,
  PlatformThemes,
  getThemeForDevice,
  AllThemes,
  getThemeByName,
  createCustomTheme,
} from './theme/DeviceTheme';

// DevTools Integration
export { DevicePreviewDevtools } from './devtools/DevicePreviewDevtools';

export {
  PreviewWindow,
  PreviewWindowManager,
} from './devtools/PreviewWindow';

export {
  EventTranslator,
  CoordinateTransform,
} from './devtools/EventTranslator';

export { PreviewTransforms } from './devtools/PreviewTransforms';


