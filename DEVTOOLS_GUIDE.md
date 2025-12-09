# DevTools Integration Guide

## Overview

The DevTools integration provides a comprehensive API for external tools, IDEs, and development environments to control and interact with device preview. This mirrors Flutter's DevTools architecture, allowing seamless integration with development workflows.

## Architecture

### Core Components

```
DevTools Layer
├── DevicePreviewDevtools (Static API)
├── PreviewWindow (Window abstraction)
├── EventTranslator (Coordinate translation)
├── PreviewTransforms (Transform calculations)
└── PreviewWindowManager (Global window management)
```

### Key Concepts

1. **Static API** - `DevicePreviewDevtools` provides methods for tool integration
2. **Window Abstraction** - `PreviewWindow` simulates a Flutter window with device properties
3. **Event Translation** - Translates screen coordinates to device coordinates
4. **Transform Calculations** - Computes frame positioning and scaling

## Quick Start

### 1. Enable DevTools

```js
import DevicePreviewDevtools from '@/devtools/DevicePreviewDevtools';

// Enable device preview
DevicePreviewDevtools.enable();

// Verify enabled status
if (DevicePreviewDevtools.isEnabled()) {
  console.log('Device preview is active');
}
```

### 2. Control Device and Orientation

```js
// Change device
DevicePreviewDevtools.setDevice('iPhone 12');

// Set orientation
DevicePreviewDevtools.setOrientation('landscape');

// Get current device
const device = DevicePreviewDevtools.getDevice();
console.log(`Current: ${device.name} (${device.screenSize.width}x${device.screenSize.height})`);
```

### 3. Manage Brightness and Theming

```js
// Set platform brightness
DevicePreviewDevtools.setBrightness('dark');

// Get brightness
const features = DevicePreviewDevtools.getAccessibilityFeatures();
console.log(`Brightness: ${features.brightness}`);
```

### 4. Control Accessibility Features

```js
// Enable bold text
DevicePreviewDevtools.setBoldText(true);

// Enable high contrast
DevicePreviewDevtools.setHighContrast(true);

// Reduce motion
DevicePreviewDevtools.setReduceMotion(true);

// Enable accessible navigation
DevicePreviewDevtools.setAccessibleNavigation(true);

// Get all features
const a11y = DevicePreviewDevtools.getAccessibilityFeatures();
```

### 5. Configure Localization

```js
// Set locale
DevicePreviewDevtools.setLocale('fr-FR');

// Set text scale factor
DevicePreviewDevtools.setTextScaleFactor(1.5);

// Get available locales
const locales = DevicePreviewDevtools.getAvailableLocales();
```

## API Reference

### DevicePreviewDevtools

Static class providing the main DevTools API.

#### Lifecycle Methods

```js
// Initialize DevTools
DevicePreviewDevtools.enable();

// Disable DevTools
DevicePreviewDevtools.disable();

// Check if enabled
const enabled = DevicePreviewDevtools.isEnabled();

// Reset to defaults
DevicePreviewDevtools.reset();
```

#### Device Management

```js
// Set active device
DevicePreviewDevtools.setDevice('iPhone 12');
DevicePreviewDevtools.setDevice(deviceObject);

// Get current device
const device = DevicePreviewDevtools.getDevice();

// Get available devices
const devices = DevicePreviewDevtools.getAvailableDevices();
// Returns: [DeviceInfo, DeviceInfo, ...]
```

#### Orientation Control

```js
// Set orientation
DevicePreviewDevtools.setOrientation('portrait'); // or 'landscape'

// Get current orientation
const orientation = DevicePreviewDevtools.getOrientation();
```

#### Display Properties

```js
// Set platform brightness
DevicePreviewDevtools.setBrightness('light'); // or 'dark'

// Set text scale factor
DevicePreviewDevtools.setTextScaleFactor(1.0); // 0.5 - 3.0
```

#### Accessibility Features

```js
// Toggle bold text
DevicePreviewDevtools.setBoldText(true);

// Toggle high contrast
DevicePreviewDevtools.setHighContrast(true);

// Toggle reduce motion
DevicePreviewDevtools.setReduceMotion(true);

// Toggle accessible navigation
DevicePreviewDevtools.setAccessibleNavigation(true);

// Get all accessibility features
const features = DevicePreviewDevtools.getAccessibilityFeatures();
// Returns: {
//   boldText: boolean,
//   highContrast: boolean,
//   disableAnimations: boolean,
//   invertColors: boolean,
//   accessibleNavigation: boolean,
//   reduceMotion: boolean
// }
```

#### Localization

```js
// Set locale
DevicePreviewDevtools.setLocale('en-US');

// Get available locales
const locales = DevicePreviewDevtools.getAvailableLocales();
```

#### Configuration Management

```js
// Export current configuration
const config = DevicePreviewDevtools.exportConfig();
// Returns: {
//   device: string (identifier),
//   orientation: string,
//   locale: string,
//   textScaleFactor: number,
//   accessibilityFeatures: Object,
//   theme: string
// }

// Import configuration
DevicePreviewDevtools.importConfig({
  device: 'iPad Air',
  orientation: 'landscape',
  locale: 'fr-FR',
  textScaleFactor: 1.2
});
```

#### State Subscriptions

```js
// Subscribe to state changes
const unsubscribe = DevicePreviewDevtools.onChange(() => {
  console.log('Device preview state changed');
});

// Unsubscribe
unsubscribe();
```

### PreviewWindow

Window abstraction for simulating device-specific properties.

```js
import { PreviewWindow } from '@/devtools/PreviewWindow';

// Create window
const window = new PreviewWindow(device, 'portrait');

// Access properties
const width = window.innerWidth;
const height = window.innerHeight;
const pixelRatio = window.devicePixelRatio;
const padding = window.padding; // Safe area

// Update device or orientation
window.updateDevice(newDevice);
window.updateOrientation('landscape');

// Register event listeners
window.addEventListener('metricsChanged', () => {
  console.log('Window metrics changed');
});

// Get as JSON
const json = window.toJSON();
```

### EventTranslator

Translates pointer events from global coordinates to device coordinates.

```js
import { EventTranslator } from '@/devtools/EventTranslator';

// Create translator
const translator = new EventTranslator(device, 'portrait');

// Translate pointer event
const translated = translator.translatePointerEvent(event);
// Returns: {
//   ...event,
//   globalX: number,
//   globalY: number,
//   deviceX: number,
//   deviceY: number,
//   screenX: number,
//   screenY: number,
//   isWithinBounds: boolean
// }

// Translate touch events
const touchTranslated = translator.translateTouchEvent(touchEvent);
// Returns: {
//   ...touchEvent,
//   touches: [TranslatedTouch, ...],
//   changedTouches: [TranslatedTouch, ...]
// }

// Get transform matrix
const css = translator.getTransformCSS();
const matrix = translator.getTransformMatrix();
```

### PreviewTransforms

Calculate frame positioning, scaling, and coordinate transformations.

```js
import { PreviewTransforms } from '@/devtools/PreviewTransforms';

// Global destination rect (frame in viewport)
const destRect = PreviewTransforms.globalDestinationRect(device, 'portrait');
// Returns: { x, y, width, height }

// Global transform matrix
const transform = PreviewTransforms.globalTransform(device, 'portrait');
// Returns: { translateX, translateY, scaleX, scaleY, matrix }

// Screen destination rect (safe area)
const screenRect = PreviewTransforms.screenDestinationRect(device, 'portrait');
// Returns: { x, y, width, height }

// Screen scale
const scale = PreviewTransforms.screenScale(device);
// Returns: number

// Get CSS transform string
const css = PreviewTransforms.getTransformCSS(transform);
// Returns: "translate(10px, 20px) scale(0.5, 0.5)"

// Combine multiple transforms
const combined = PreviewTransforms.combineTransforms(transform1, transform2, ...);
```

## Advanced Usage

### IDE Integration Example

```js
// Example: VS Code extension integration
class DevicePreviewPlugin {
  constructor() {
    this.store = DevicePreviewStore.getInstance();
  }

  // Called from IDE command
  async onSelectDevice(deviceName) {
    DevicePreviewDevtools.setDevice(deviceName);
    await this.notifyIDE('Device changed', deviceName);
  }

  // Called from IDE command
  async onSetLocale(locale) {
    DevicePreviewDevtools.setLocale(locale);
    await this.notifyIDE('Locale changed', locale);
  }

  // Listen to changes from UI
  watchForChanges() {
    DevicePreviewDevtools.onChange(() => {
      const config = DevicePreviewDevtools.exportConfig();
      this.notifyIDE('Configuration updated', config);
    });
  }

  async notifyIDE(message, data) {
    // Send to IDE via message passing
  }
}
```

### Multi-Device Testing

```js
// Test across multiple devices
const devices = DevicePreviewDevtools.getAvailableDevices();
const results = [];

for (const device of devices) {
  DevicePreviewDevtools.setDevice(device);
  
  // Run tests
  const testResult = await runTests();
  results.push({
    device: device.name,
    passed: testResult.passed,
    failed: testResult.failed
  });
}

console.table(results);
```

### Accessibility Testing

```js
// Test accessibility features
const features = [
  { boldText: true },
  { highContrast: true },
  { reduceMotion: true },
  { accessibleNavigation: true }
];

for (const feature of features) {
  DevicePreviewDevtools.updateAccessibilityFeatures(feature);
  
  // Capture screenshot
  const screenshot = await captureScreenshot();
  saveA11yScreenshot(feature, screenshot);
}
```

### Configuration Snapshots

```js
// Save configuration snapshot
const snapshot = {
  name: 'iPhone Test',
  config: DevicePreviewDevtools.exportConfig(),
  timestamp: new Date().toISOString()
};
localStorage.setItem('preview-snapshot', JSON.stringify(snapshot));

// Restore from snapshot
const saved = JSON.parse(localStorage.getItem('preview-snapshot'));
DevicePreviewDevtools.importConfig(saved.config);
```

## Event Coordinate Translation

### Understanding Coordinate Spaces

```
Global Space        → Screen Space       → Device Space
(Browser Viewport)    (Frame Area)        (Device Screen)
```

### Translation Process

```js
import { EventTranslator } from '@/devtools/EventTranslator';

const translator = new EventTranslator(device, 'portrait');

// Handle mouse event
document.addEventListener('mousemove', (event) => {
  const translated = translator.translatePointerEvent(event);
  
  if (translated.isWithinBounds) {
    // Event is within device screen
    handleDeviceTap(translated.deviceX, translated.deviceY);
  }
});

// Handle touch event
document.addEventListener('touchmove', (event) => {
  const translated = translator.translateTouchEvent(event);
  
  // Multi-touch support
  translated.touches.forEach(touch => {
    handleDeviceTouch(touch.deviceX, touch.deviceY);
  });
});
```

### Transform Calculations

```js
// Calculate where frame appears in viewport
const frameRect = PreviewTransforms.globalDestinationRect(device, 'portrait');
console.log(`Frame at ${frameRect.x}, ${frameRect.y}, size ${frameRect.width}x${frameRect.height}`);

// Calculate where screen content appears
const screenRect = PreviewTransforms.screenDestinationRect(device, 'portrait');
console.log(`Screen at ${screenRect.x}, ${screenRect.y}, size ${screenRect.width}x${screenRect.height}`);

// Calculate scaling
const scale = PreviewTransforms.screenScale(device);
console.log(`Content scaled by ${scale}x`);
```

## Global Access

Access DevTools API globally in development:

```js
// Available in browser console
window.__DevicePreviewDevtools__

// Examples:
window.__DevicePreviewDevtools__.enable();
window.__DevicePreviewDevtools__.setDevice('iPhone 12');
window.__DevicePreviewDevtools__.setBrightness('dark');
```

## Best Practices

### 1. Always Enable First

```js
DevicePreviewDevtools.enable();
// Then use other methods
```

### 2. Check Device Compatibility

```js
const device = DevicePreviewDevtools.setDevice(name);
if (!device) {
  console.warn(`Device "${name}" not found`);
  // Use default or list available
}
```

### 3. Subscribe for UI Updates

```js
const unsubscribe = DevicePreviewDevtools.onChange(() => {
  // Re-render or update UI
  updateDevicePreview();
});

// Cleanup
return () => unsubscribe();
```

### 4. Validate Configuration Values

```js
// Valid brightness values
if (!['light', 'dark'].includes(brightness)) {
  console.warn('Invalid brightness');
  return;
}

// Valid orientation values
if (!['portrait', 'landscape'].includes(orientation)) {
  console.warn('Invalid orientation');
  return;
}

// Text scale factor range
if (textScale < 0.5 || textScale > 3.0) {
  console.warn('Text scale must be 0.5 - 3.0');
  return;
}
```

### 5. Use Configuration Snapshots

```js
// Save before making changes
const backup = DevicePreviewDevtools.exportConfig();

// Make experimental changes
DevicePreviewDevtools.setDevice('Pixel 6');
DevicePreviewDevtools.setBrightness('dark');

// Restore if needed
DevicePreviewDevtools.importConfig(backup);
```

## Troubleshooting

### Events Not Translating Correctly

```js
// Verify device is set
const device = DevicePreviewDevtools.getDevice();
console.log('Current device:', device.name);

// Verify orientation
const orientation = DevicePreviewDevtools.getOrientation();
console.log('Current orientation:', orientation);

// Check transform
const translator = new EventTranslator(device, orientation);
console.log('Transform:', translator.globalTransform);
```

### Window Properties Not Updating

```js
// Check if window is created
const window = PreviewWindowManager.getWindow();
if (!window) {
  console.warn('Window not initialized');
  // Initialize with device
  PreviewWindowManager.createWindow(device, 'portrait');
}

// Listen for metrics changes
window.addEventListener('metricsChanged', () => {
  console.log('Metrics updated');
});
```

## Related Components

- [`DevicePreviewContext`](../context/DevicePreviewContext.jsx) - React context provider
- [`DevicePreviewStore`](../state/DevicePreviewStore.js) - State management
- [`EnhancedDeviceFrame`](../components/EnhancedDeviceFrame.jsx) - Frame rendering
- [`PreviewWindow`](./PreviewWindow.js) - Window abstraction
- [`EventTranslator`](./EventTranslator.js) - Event translation

## File Structure

```
src/devtools/
├── DevicePreviewDevtools.js    # Main static API
├── PreviewWindow.js             # Window abstraction
├── EventTranslator.js           # Event translation
├── PreviewTransforms.js         # Transform calculations
└── (see src/examples/DevToolsExample.jsx for usage examples)
```

## Performance Considerations

1. **Event Translation**: Cached transforms update on device/orientation change
2. **Subscriptions**: Use return value to unsubscribe and prevent memory leaks
3. **Transform Calculations**: Computed on demand, cached within translator instance
4. **Window Updates**: Batch property updates when possible

## Next Steps

- Read [DeviceFrameGuide.md](../DEVICE_FRAME_GUIDE.md) for frame rendering
- Review [CompleteExample.jsx](./examples/CompleteExample.jsx) for implementation patterns
- Check [Architecture.md](../ARCHITECTURE.md) for system overview
