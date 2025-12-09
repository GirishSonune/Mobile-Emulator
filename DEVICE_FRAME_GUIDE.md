# Device Frame Implementation Guide

This guide provides detailed information about the device frame rendering system in React Device Preview, ported from the Flutter device_frame package.

## Quick Start

### Installation

```bash
npm install react-device-preview
```

### Basic Usage

```jsx
import React from 'react';
import { Devices, CompleteDeviceFrame } from 'react-device-preview';

export default function App() {
  return (
    <CompleteDeviceFrame
      device={Devices.iPhone13}
      orientation="portrait"
      isFrameVisible={true}
      showMediaQuery={true}
    >
      <div className="p-4">
        <h1>Hello Device Preview!</h1>
      </div>
    </CompleteDeviceFrame>
  );
}
```

## Core Concepts

### 1. DeviceInfo Model

The `DeviceInfo` class represents a complete device specification with all necessary information for rendering:

```javascript
const device = {
  identifier: 'iphone-13-pro-max',
  name: 'iPhone 13 Pro Max',
  type: DeviceType.PHONE,
  platform: 'ios',
  screenSize: new Size(1284, 2778),
  frameSize: new Size(1320, 2850),
  safeAreas: new EdgeInsets(47, 0, 34, 0),    // top, right, bottom, left
  rotatedSafeAreas: new EdgeInsets(0, 47, 0, 34),
  pixelRatio: 3,
};
```

### 2. Safe Areas

Safe areas define regions of the screen that should not be obscured by system UI elements (notches, status bars, home indicators):

```javascript
const safeAreas = device.getSafeAreas('portrait');
// Returns: EdgeInsets { top: 47, right: 0, bottom: 34, left: 0 }

const viewport = device.getViewport('portrait');
// Returns: {
//   width: 1284,
//   height: 2778,
//   paddingTop: 47,
//   paddingRight: 0,
//   paddingBottom: 34,
//   paddingLeft: 0
// }
```

### 3. Device Types

Devices are categorized by type, each with specific rendering characteristics:

- **PHONE** - Mobile phones with notches, rounded corners, status/navigation bars
- **TABLET** - Tablets with home buttons, thicker bezels
- **LAPTOP** - Laptops with stands and bezels
- **DESKTOP** - Desktop monitors with stands
- **TV** - Television screens
- **UNKNOWN** - Default type

### 4. Platforms

Each device targets a specific platform with its own theme and styling:

- **iOS** - Apple devices (iPhone, iPad, Mac)
- **Android** - Google/Google Play devices
- **macOS** - Apple computers
- **Windows** - Microsoft Windows devices
- **Linux** - Linux-based devices

## Advanced Features

### Custom Devices

Create custom device specifications:

```javascript
import { DeviceInfo, Size, EdgeInsets, DeviceType } from 'react-device-preview';

const customDevice = new DeviceInfo({
  identifier: 'custom-phone',
  name: 'My Custom Phone',
  type: DeviceType.PHONE,
  platform: 'android',
  screenSize: new Size(1080, 2340),
  frameSize: new Size(1120, 2400),
  safeAreas: new EdgeInsets(38, 0, 28, 0),
  rotatedSafeAreas: new EdgeInsets(0, 38, 0, 28),
  pixelRatio: 2.5,
});

// Use custom device
<CompleteDeviceFrame device={customDevice}>
  {/* Content */}
</CompleteDeviceFrame>
```

### Orientation Handling

Devices automatically handle orientation changes:

```javascript
function ResponsiveDevicePreview() {
  const [orientation, setOrientation] = useState('portrait');
  
  const device = Devices.iPhone13ProMax;
  
  return (
    <div>
      <CompleteDeviceFrame
        device={device}
        orientation={orientation}
      >
        {/* Content adapts to orientation */}
      </CompleteDeviceFrame>
      
      <button onClick={() => setOrientation(
        orientation === 'portrait' ? 'landscape' : 'portrait'
      )}>
        Rotate
      </button>
    </div>
  );
}
```

### Viewport Simulation

Apply device viewport constraints to content:

```javascript
import { DeviceMediaQuery } from 'react-device-preview';

function ViewportExample() {
  return (
    <DeviceMediaQuery device={Devices.iPhone13} orientation="portrait">
      {/* Content is constrained to device viewport */}
      {/* Safe areas are applied as padding */}
      <YourComponent />
    </DeviceMediaQuery>
  );
}
```

### Frame Visibility

Toggle device frame rendering:

```javascript
function FrameToggleExample() {
  const [showFrame, setShowFrame] = useState(true);
  
  return (
    <>
      <CompleteDeviceFrame
        device={Devices.iPhone13}
        isFrameVisible={showFrame}
      >
        <YourComponent />
      </CompleteDeviceFrame>
      
      <button onClick={() => setShowFrame(!showFrame)}>
        {showFrame ? 'Hide Frame' : 'Show Frame'}
      </button>
    </>
  );
}
```

## Virtual Keyboard

### Basic Keyboard

```javascript
import { VirtualKeyboard } from 'react-device-preview';

function KeyboardExample() {
  const [input, setInput] = useState('');
  
  return (
    <div>
      <textarea value={input} readOnly />
      <VirtualKeyboard
        onKeyPress={(keyData) => {
          if (keyData.key === 'backspace') {
            setInput(prev => prev.slice(0, -1));
          } else if (keyData.key !== 'shift') {
            setInput(prev => prev + keyData.value);
          }
        }}
      />
    </div>
  );
}
```

### Keyboard Overlay on Device

```javascript
import { ScreenWithKeyboard } from 'react-device-preview';

function DeviceWithKeyboardExample() {
  const [input, setInput] = useState('');
  const [showKeyboard, setShowKeyboard] = useState(true);
  
  return (
    <CompleteDeviceFrame device={Devices.iPhone13}>
      <ScreenWithKeyboard
        isKeyboardVisible={showKeyboard}
        isDarkMode={false}
        onKeyPress={(keyData) => {
          // Handle input
        }}
      >
        <input
          type="text"
          value={input}
          onClick={() => setShowKeyboard(true)}
          onBlur={() => setShowKeyboard(false)}
        />
      </ScreenWithKeyboard>
    </CompleteDeviceFrame>
  );
}
```

## Device Theming

### Auto Theme Selection

```javascript
import { getThemeForDevice } from 'react-device-preview';

function ThemedApp() {
  const [isDark, setIsDark] = useState(false);
  const theme = getThemeForDevice(Devices.iPhone13, isDark);
  
  return (
    <div style={{
      backgroundColor: theme.backgroundColor,
      color: theme.onSurfaceColor,
      fontFamily: theme.fontFamily,
    }}>
      {/* Themed content */}
    </div>
  );
}
```

### Platform-Specific Theming

```javascript
import { PlatformThemes } from 'react-device-preview';

function PlatformThemeExample() {
  const platforms = {
    ios: PlatformThemes.iosLight,
    android: PlatformThemes.androidLight,
    macos: PlatformThemes.macosLight,
    windows: PlatformThemes.windowsLight,
  };
  
  return (
    <div>
      {Object.entries(platforms).map(([platform, theme]) => (
        <div
          key={platform}
          style={{
            backgroundColor: theme.backgroundColor,
            color: theme.onSurfaceColor,
            padding: '20px',
            marginBottom: '10px',
          }}
        >
          {theme.name}
        </div>
      ))}
    </div>
  );
}
```

### Custom Themes

```javascript
import { DeviceTheme } from 'react-device-preview';

const customTheme = new DeviceTheme({
  name: 'Custom Brand Theme',
  platform: 'android',
  backgroundColor: '#f0f0f0',
  primary: '#6200ee',
  secondary: '#03dac6',
  error: '#cf6679',
  surfaceColor: '#ffffff',
  onSurfaceColor: '#000000',
  fontFamily: 'Inter, sans-serif',
});

// Apply theme
<div style={{
  backgroundColor: customTheme.backgroundColor,
  color: customTheme.onSurfaceColor,
}}>
  {/* Content */}
</div>
```

## Device Querying

### Get All Devices

```javascript
import { getAllDevices } from 'react-device-preview';

const devices = getAllDevices();
// Returns array of all predefined devices
```

### Filter by Type

```javascript
import { getDevicesByType, DeviceType } from 'react-device-preview';

const phones = getDevicesByType(DeviceType.PHONE);
const tablets = getDevicesByType(DeviceType.TABLET);
```

### Filter by Platform

```javascript
import { getDevicesByPlatform } from 'react-device-preview';

const iOSDevices = getDevicesByPlatform('ios');
const androidDevices = getDevicesByPlatform('android');
```

### Find Specific Device

```javascript
import { findDeviceByIdentifier } from 'react-device-preview';

const iphone13 = findDeviceByIdentifier('iphone-13');
```

## Complete Example

```jsx
import React, { useState } from 'react';
import {
  Devices,
  CompleteDeviceFrame,
  getThemeForDevice,
  ScreenWithKeyboard,
  getAllDevices,
  getDevicesByType,
  DeviceType,
} from 'react-device-preview';

export default function CompleteExample() {
  const [device, setDevice] = useState(Devices.iPhone13ProMax);
  const [orientation, setOrientation] = useState('portrait');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [input, setInput] = useState('');

  const theme = getThemeForDevice(device, isDarkMode);
  const phones = getDevicesByType(DeviceType.PHONE);

  return (
    <div className="flex gap-4 p-8">
      {/* Controls */}
      <div className="w-64 flex flex-col gap-4">
        <div>
          <label className="block font-semibold mb-2">Device</label>
          <select
            value={device.identifier}
            onChange={(e) => {
              const d = phones.find((p) => p.identifier === e.target.value);
              if (d) setDevice(d);
            }}
            className="w-full p-2 border rounded"
          >
            {phones.map((p) => (
              <option key={p.identifier} value={p.identifier}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-semibold mb-2">Orientation</label>
          <select
            value={orientation}
            onChange={(e) => setOrientation(e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="portrait">Portrait</option>
            <option value="landscape">Landscape</option>
          </select>
        </div>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={isDarkMode}
            onChange={(e) => setIsDarkMode(e.target.checked)}
          />
          Dark Mode
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={showKeyboard}
            onChange={(e) => setShowKeyboard(e.target.checked)}
          />
          Show Keyboard
        </label>
      </div>

      {/* Device Preview */}
      <div className="flex-1 flex justify-center">
        <CompleteDeviceFrame
          device={device}
          orientation={orientation}
          isFrameVisible={true}
          showMediaQuery={true}
        >
          <ScreenWithKeyboard
            isKeyboardVisible={showKeyboard}
            isDarkMode={isDarkMode}
            onKeyPress={(keyData) => {
              if (keyData.key === 'backspace') {
                setInput((prev) => prev.slice(0, -1));
              } else if (keyData.key === 'space') {
                setInput((prev) => prev + ' ');
              } else if (keyData.key !== 'shift') {
                setInput((prev) => prev + keyData.value);
              }
            }}
          >
            <div
              style={{
                backgroundColor: theme.backgroundColor,
                color: theme.onSurfaceColor,
                fontFamily: theme.fontFamily,
              }}
              className="w-full h-full p-6 overflow-auto"
            >
              <h1 className="text-2xl font-bold mb-4">{device.name}</h1>
              <p className="mb-4">{theme.name} Theme</p>

              <div className="bg-opacity-10 p-4 rounded mb-4">
                <label className="block font-semibold mb-2">Input:</label>
                <div className="p-3 border rounded bg-opacity-5 whitespace-pre-wrap break-words min-h-24">
                  {input || '(empty)'}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  style={{ backgroundColor: theme.primary, color: '#fff' }}
                  className="px-4 py-2 rounded"
                  onClick={() => setShowKeyboard(!showKeyboard)}
                >
                  Toggle Keyboard
                </button>
                <button
                  style={{ backgroundColor: theme.secondary, color: '#fff' }}
                  className="px-4 py-2 rounded"
                  onClick={() => setInput('')}
                >
                  Clear
                </button>
              </div>
            </div>
          </ScreenWithKeyboard>
        </CompleteDeviceFrame>
      </div>
    </div>
  );
}
```

## Best Practices

### 1. Use CompleteDeviceFrame for Most Cases

`CompleteDeviceFrame` combines frame rendering with media query simulation:

```jsx
// Good ✓
<CompleteDeviceFrame device={device} showMediaQuery={true}>
  {content}
</CompleteDeviceFrame>

// Less ideal - missing media query
<EnhancedDeviceFrame device={device}>
  {content}
</EnhancedDeviceFrame>
```

### 2. Handle Orientation Changes Properly

Always update content when orientation changes:

```jsx
// Good ✓
const viewport = device.getViewport(orientation);
const content = <MyComponent maxWidth={viewport.width} />;

// Less ideal - ignores orientation
const viewport = device.getViewport('portrait');
```

### 3. Apply Safe Areas

Use safe areas to avoid overlapping system UI:

```jsx
// Good ✓
const safeAreas = device.getSafeAreas(orientation);
<div style={{
  paddingTop: safeAreas.top,
  paddingRight: safeAreas.right,
  paddingBottom: safeAreas.bottom,
  paddingLeft: safeAreas.left,
}}>
  {content}
</div>

// Less ideal - ignores safe areas
<div>{content}</div>
```

### 4. Cache Device Calculations

Use useMemo for expensive device operations:

```jsx
const screenSize = useMemo(
  () => device.getScreenSize(orientation),
  [device, orientation]
);

const viewport = useMemo(
  () => device.getViewport(orientation),
  [device, orientation]
);
```

## Performance Tips

1. **Memoize Device Objects** - Devices are large objects; avoid recreating them
2. **Use useMemo for Calculations** - DeviceInfo calculations should be memoized
3. **Virtualize Device Lists** - For long device lists, use virtual scrolling
4. **Lazy Load Keyboard** - Only render keyboard when visible
5. **CSS Over Inline Styles** - Use CSS classes for static styles

## Troubleshooting

### Frame Not Rendering

```javascript
// Check device is valid
if (!device || !(device instanceof DeviceInfo)) {
  console.error('Invalid device');
  return null;
}

// Verify orientation is valid
const validOrientations = ['portrait', 'landscape'];
if (!validOrientations.includes(orientation)) {
  console.error('Invalid orientation');
}
```

### Safe Areas Not Applied

```javascript
// Make sure to use getViewport() which includes padding
const viewport = device.getViewport(orientation); // ✓ Includes padding
// NOT
const size = device.getScreenSize(orientation); // ✗ No padding
```

### Keyboard Not Responding

```javascript
// Ensure handler is provided
<VirtualKeyboard
  onKeyPress={(keyData) => {
    console.log('Key pressed:', keyData); // Add debug logging
    // Handle key
  }}
/>
```

## API Reference

See ARCHITECTURE.md for complete API documentation.

## Contributing

To add new devices or features:

1. Follow the DeviceInfo model pattern
2. Add device to Devices constant
3. Test with different orientations
4. Update documentation
5. Ensure platform-specific rendering works

## License

Same as parent project
