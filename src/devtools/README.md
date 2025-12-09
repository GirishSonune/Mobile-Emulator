# DevTools Integration Module

Complete DevTools integration for Device Preview, mirroring Flutter's `devtools_device_preview` architecture.

## 📦 What's Included

### Core Components (36.9 KB)

- **DevicePreviewDevtools.js** - Static API for tool integration
- **PreviewWindow.js** - Window abstraction layer
- **EventTranslator.js** - Pointer event coordinate translation
- **PreviewTransforms.js** - Mathematical frame transformations

### Examples (650+ lines)

- 5 comprehensive examples with interactive UI
- Tab-based demonstration
- Real-time visualizations

### Documentation (1,200+ lines)

- Complete API reference
- Quick start guide
- Advanced patterns
- IDE integration examples
- Best practices
- Troubleshooting

## 🚀 Quick Start

### 1. Import DevTools

```js
import DevicePreviewDevtools from '@/devtools/DevicePreviewDevtools';
```

### 2. Control Device Preview

```js
// Enable
DevicePreviewDevtools.enable();

// Change device
DevicePreviewDevtools.setDevice('iPhone 12');

// Set orientation
DevicePreviewDevtools.setOrientation('landscape');

// Dark mode
DevicePreviewDevtools.setBrightness('dark');
```

### 3. Listen for Changes

```js
const unsubscribe = DevicePreviewDevtools.onChange(() => {
  console.log('Device preview state changed');
});
```

### 4. Export Configuration

```js
const config = DevicePreviewDevtools.exportConfig();
console.log(JSON.stringify(config));
```

## 📖 Documentation

### Main Guides

- **DEVTOOLS_GUIDE.md** - Complete reference (1,200+ lines)
- **DEVTOOLS_INTEGRATION_COMPLETE.md** - Implementation details
- **DEVTOOLS_CHECKLIST.md** - Verification checklist

### Inline Documentation

- Method documentation in source code
- Type hints and parameter descriptions
- Usage examples in comments

## 🎯 Key Features

### ✅ Static API (20+ methods)

- Device and orientation control
- Brightness and theming
- Accessibility features (6 toggles)
- Localization support
- Configuration management
- State subscriptions

### ✅ Event Translation

- Global to device coordinate mapping
- Multi-touch support
- Orientation-aware transformation
- Bounds checking

### ✅ Transform Calculations

- Frame positioning and scaling
- Safe area computation
- Viewport adaptation
- Matrix operations

### ✅ Window Simulation

- Device property simulation
- Media query support
- Safe area padding
- Event listeners

## 📂 File Structure

```text
src/devtools/
├── DevicePreviewDevtools.js       (300+ lines) - Static API
├── PreviewWindow.js                (350+ lines) - Window abstraction
├── EventTranslator.js              (400+ lines) - Event translation
└── PreviewTransforms.js            (450+ lines) - Transforms

src/examples/
└── DevToolsExample.jsx             (650+ lines) - 5 examples

Documentation/
├── DEVTOOLS_GUIDE.md               (1,200+ lines) - Complete guide
├── DEVTOOLS_INTEGRATION_COMPLETE.md - Implementation summary
└── DEVTOOLS_CHECKLIST.md           - Verification checklist
```

## 🎛️ API Overview

### DevicePreviewDevtools

```js
// Lifecycle
DevicePreviewDevtools.enable()
DevicePreviewDevtools.disable()
DevicePreviewDevtools.isEnabled()
DevicePreviewDevtools.reset()

// Device
DevicePreviewDevtools.setDevice(device)
DevicePreviewDevtools.getDevice()
DevicePreviewDevtools.getAvailableDevices()

// Orientation
DevicePreviewDevtools.setOrientation(orientation)
DevicePreviewDevtools.getOrientation()

// Display
DevicePreviewDevtools.setBrightness(brightness)
DevicePreviewDevtools.setTextScaleFactor(factor)

// Accessibility
DevicePreviewDevtools.setBoldText(enabled)
DevicePreviewDevtools.setHighContrast(enabled)
DevicePreviewDevtools.setReduceMotion(enabled)
DevicePreviewDevtools.setAccessibleNavigation(enabled)
DevicePreviewDevtools.getAccessibilityFeatures()

// Localization
DevicePreviewDevtools.setLocale(locale)
DevicePreviewDevtools.getAvailableLocales()

// Configuration
DevicePreviewDevtools.exportConfig()
DevicePreviewDevtools.importConfig(config)

// Subscriptions
DevicePreviewDevtools.onChange(callback) -> unsubscribe
```

### PreviewWindow

```js
// Properties
window.innerWidth
window.innerHeight
window.devicePixelRatio
window.padding          // Safe area
window.platformBrightness
window.textScaleFactor
window.accessibilityFeatures

// Methods
window.updateDevice(device)
window.updateOrientation(orientation)
window.addEventListener(event, callback)
window.matchMedia(query)
window.toJSON()
```

### EventTranslator

```js
// Constructor
new EventTranslator(device, orientation)

// Translation
translator.translatePointerEvent(event)    // PointerEvent
translator.translateTouchEvent(event)      // TouchEvent

// Transforms
translator.getTransformCSS()
translator.getTransformMatrix()

// Updates
translator.updateDevice(device)
translator.updateOrientation(orientation)
```

### PreviewTransforms

```js
// Static methods - no instantiation needed
PreviewTransforms.globalDestinationRect(device, orientation)
PreviewTransforms.globalTransform(device, orientation)
PreviewTransforms.globalScale(device)
PreviewTransforms.screenDestinationRect(device, orientation)
PreviewTransforms.screenScale(device)
PreviewTransforms.screenTranslate(device, inverted)
PreviewTransforms.combineTransforms(...transforms)
PreviewTransforms.rotationTransform(orientation, pivot)
PreviewTransforms.getTransformCSS(transform)
```

## 🔌 Integration Points

### With Device Preview System

- `DevicePreviewStore` - State management
- `DevicePreviewContext` - React context
- `EnhancedDeviceFrame` - Frame rendering
- `DeviceInfo` - Device models

### Global Access

```js
window.__DevicePreviewDevtools__  // Development mode
```

## 💡 Use Cases

### IDE Integration

```js
// VS Code extension example
class DevicePreviewPlugin {
  onSelectDevice(name) {
    DevicePreviewDevtools.setDevice(name);
  }
  
  onToggleDarkMode() {
    DevicePreviewDevtools.setBrightness('dark');
  }
}
```

### Automated Testing

```js
// Test multiple devices
const devices = DevicePreviewDevtools.getAvailableDevices();
for (const device of devices) {
  DevicePreviewDevtools.setDevice(device);
  await runTests();
}
```

### Accessibility Testing

```js
// Test with bold text
DevicePreviewDevtools.setBoldText(true);
// Capture screenshot

// Test with high contrast
DevicePreviewDevtools.setHighContrast(true);
// Capture screenshot
```

## 🛠️ Development

### Building

All components are built with standard JavaScript, no compilation required.

### Testing

Use the examples in `DevToolsExample.jsx` as reference implementations.

### Documentation

See `DEVTOOLS_GUIDE.md` for comprehensive documentation.

## 📋 Component Sizes

| Component | Size |
|-----------|------|
| DevicePreviewDevtools.js | 7.1 KB |
| PreviewWindow.js | 8.0 KB |
| EventTranslator.js | 9.6 KB |
| PreviewTransforms.js | 11.3 KB |
| **Total** | **36.0 KB** |

## ✅ Quality Assurance

- [x] Complete API implementation
- [x] Comprehensive documentation
- [x] Working examples
- [x] Error handling
- [x] Performance optimized
- [x] Production ready
- [x] No dependencies (standalone)

## 🔗 Related Documentation

- `DEVTOOLS_GUIDE.md` - Complete developer guide
- `DEVICE_FRAME_GUIDE.md` - Frame rendering guide
- `ARCHITECTURE.md` - System architecture
- `QUICK_START.md` - Quick start guide

## 🎓 Learning Path

1. Start with `DEVTOOLS_GUIDE.md` → Quick Start section
2. Review `DevToolsExample.jsx` → See working code
3. Check API Reference → Learn methods
4. Explore advanced patterns → Integration examples
5. Reference troubleshooting → Solve issues

## 🚀 Ready to Use

The DevTools integration is **production-ready** and can be used immediately:

```bash
npm install  # (already included in project)
```

Start using:

```js
import DevicePreviewDevtools from '@/devtools/DevicePreviewDevtools';
DevicePreviewDevtools.enable();
```

## 📞 Support

For questions or issues:

1. Check `DEVTOOLS_GUIDE.md` troubleshooting section
2. Review code comments and examples
3. Check integration with existing components

---

**Status**: ✅ Production Ready
**Version**: 1.0.0
**Last Updated**: 2024
