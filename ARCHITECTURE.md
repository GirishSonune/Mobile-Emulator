# Device Preview - React Implementation

This is a React implementation of the Flutter Device Preview system, bringing device simulation and testing capabilities to web applications.

## Architecture Overview

The React Device Preview is structured similarly to the Flutter version with the following key components:

### State Management

#### `DevicePreviewState`

- Represents the current state of the device preview (notInitialized, initializing, initialized)
- Immutable state container similar to Flutter's frozen state
- Methods: `isInitialized()`, `isInitializing()`, `isNotInitialized()`

#### `DevicePreviewData`

- Configuration snapshot that can be serialized and persisted
- Contains all user settings and preferences
- Immutable updates via `copyWith()` method
- JSON serialization support

#### `CustomDeviceInfo`

- Represents a custom device configuration
- Includes screen size, pixel ratio, safe areas, and device type

### Store Pattern

#### `DevicePreviewStore`

- Central state management container (similar to Flutter's ChangeNotifier)
- Manages initialization, state updates, and listener notifications
- Key methods:
  - `initialize()` - Initialize store with devices and locales
  - `updateData()` - Update preview data
  - `selectDevice()` - Change the selected device
  - `setOrientation()` - Change device orientation
  - `subscribe()` - Subscribe to state changes

### Storage Layer

Multiple storage implementations for persisting preferences:

- **NoDevicePreviewStorage** - In-memory only (no persistence)
- **LocalStorageDevicePreviewStorage** - Browser localStorage (recommended for most cases)
- **SessionStorageDevicePreviewStorage** - Session-only storage
- **IndexedDBDevicePreviewStorage** - For larger data storage

### Context & Hooks

#### `DevicePreviewProvider`

Wraps the application and provides access to the store:

```jsx
<DevicePreviewProvider
  devices={devices}
  locales={locales}
  storage={new LocalStorageDevicePreviewStorage()}
>
  <App />
</DevicePreviewProvider>
```

#### React Hooks

- `useDevicePreview()` - Access the full context
- `useDevicePreviewStore()` - Access the store directly
- `useDevicePreviewData()` - Access current data
- `useDevicePreviewDevices()` - Access available devices
- `useDevicePreviewLocales()` - Access available locales
- `useDevicePreviewCurrentDevice()` - Access selected device

### Tool Panel Sections

Modular UI components for different device preview settings:

#### `ToolPanelSection`

Base component for creating tool panel sections with expandable content.

#### `DeviceSection`

Controls for:

- Device model selection
- Orientation (portrait/landscape)
- Frame visibility

#### `AccessibilitySection`

Controls for:

- Text scaling factor
- Bold text toggle
- Accessible navigation
- Invert colors
- High contrast mode

#### `SettingsSection`

Controls for:

- Locale selection
- Dark mode toggle
- Toolbar visibility
- Animation settings

### Utilities

#### `DeviceScreenshot`

Provides screenshot utilities for device content.

## Device Specifications & Rendering

### DeviceInfo Model

The `DeviceInfo` class represents a complete device specification:

```javascript
class DeviceInfo {
  constructor({
    identifier,
    name,
    type,        // DeviceType.PHONE, TABLET, LAPTOP, DESKTOP
    platform,    // 'ios', 'android', 'macos', 'windows', 'linux'
    screenSize,  // Size object
    frameSize,   // Size object
    safeAreas,   // EdgeInsets for portrait
    rotatedSafeAreas, // EdgeInsets for landscape
    pixelRatio,
  })
}
```

#### Key Methods

- `isLandscape(orientation)` - Check if in landscape mode
- `getSafeAreas(orientation)` - Get safe areas for orientation
- `getScreenSize(orientation)` - Get screen size for orientation
- `getViewport(orientation)` - Get viewport with safe area padding
- `copyWith(updates)` - Create modified copy (immutable pattern)
- `toJSON() / fromJSON()` - Serialization support

#### Predefined Devices

The `Devices` constant includes 10 predefined devices:

- **iPhone**: iPhone13ProMax, iPhone13, iPhone12
- **Android**: Pixel5, SamsungS21
- **Tablets**: iPadMini, iPadPro
- **Desktop**: MacBookAir, DesktopMonitor

#### Device Utilities

- `getAllDevices()` - Get all available devices
- `getDevicesByType(type)` - Filter by device type
- `getDevicesByPlatform(platform)` - Filter by platform
- `findDeviceByIdentifier(id)` - Find specific device

### Device Frame Rendering

#### `EnhancedDeviceFrame`

Renders a device with realistic frame and bezel styling:

```javascript
<EnhancedDeviceFrame
  device={device}
  orientation="portrait"
  isFrameVisible={true}
>
  {content}
</EnhancedDeviceFrame>
```

**Features:**

- Platform-specific frame painting (phone notch, tablet bezels, laptop stand)
- Dynamic sizing based on device specifications
- Shadow and perspective effects

#### Frame Painters

- **PhoneFramePainter** - Modern notch and rounded corners
- **TabletFramePainter** - Thick bezels and home button indicator
- **LaptopFramePainter** - Stand and monitor bezel
- **DesktopMonitorFramePainter** - Full stand support

#### `DeviceMediaQuery`

Applies device viewport constraints including safe areas:

```javascript
<DeviceMediaQuery device={device} orientation="portrait">
  {children}
</DeviceMediaQuery>
```

**Applies:**

- Correct viewport dimensions
- Safe area padding (notches, status bars)
- Pixel ratio scaling

#### `CompleteDeviceFrame`

Combines frame rendering with media query simulation:

```javascript
<CompleteDeviceFrame
  device={device}
  orientation="portrait"
  isFrameVisible={true}
  showMediaQuery={true}
>
  {content}
</CompleteDeviceFrame>
```

### Virtual Keyboard

#### `VirtualKeyboard`

Interactive keyboard component with QWERTY layout:

```javascript
<VirtualKeyboard
  onKeyPress={(keyData) => {
    // keyData: { key, value, special }
  }}
  isVisible={true}
  isDarkMode={false}
/>
```

**Features:**

- QWERTY layout with shift, backspace, delete, return
- Visual feedback for active keys
- Dark/light mode support
- Space and special character keys

#### `KeyboardOverlay`

Renders keyboard as overlay on device:

```javascript
<KeyboardOverlay
  isVisible={true}
  isDarkMode={false}
  onKeyPress={handler}
  position="bottom"
/>
```

#### `ScreenWithKeyboard`

Combines screen content with optional keyboard overlay:

```javascript
<ScreenWithKeyboard
  isKeyboardVisible={true}
  isDarkMode={false}
  onKeyPress={handler}
>
  {content}
</ScreenWithKeyboard>
```

### Device Theming

#### `DeviceTheme`

Platform-specific theme definition with color and styling configuration:

```javascript
class DeviceTheme {
  constructor({
    name,
    platform,           // 'ios', 'android', 'macos', 'windows'
    backgroundColor,
    statusBarColor,
    navigationBarColor,
    primary,           // Primary action color
    secondary,         // Secondary action color
    error,             // Error/alert color
    surfaceColor,      // Background color
    onSurfaceColor,    // Text color
    fontFamily,
  })
}
```

#### Methods

- `getCSSVariables()` - Get CSS custom properties
- `applyToElement(element)` - Apply theme to DOM element
- `copyWith(updates)` - Create modified copy
- `toJSON() / fromJSON()` - Serialization

#### Predefined Platform Themes

| Theme | Platform | Variants |
|-------|----------|----------|
| iOS | Apple | Light, Dark |
| Android | Google | Light, Dark (Material 3) |
| macOS | Apple | Light, Dark |
| Windows | Microsoft | Light, Dark (Fluent) |

#### Theme Utilities

- `getThemeForDevice(device, isDark)` - Auto-select theme for device
- `getThemeByName(name)` - Find theme by name
- `createCustomTheme(config)` - Create custom theme
- `PlatformThemes` - Pre-built theme objects
- `AllThemes` - Array of all available themes

## Project Structure

```text
react_device_preview/
├── src/
│   ├── devices/
│   │   └── DeviceInfo.js              # Device models & specifications
│   ├── theme/
│   │   └── DeviceTheme.js             # Theme system
│   ├── components/
│   │   ├── EnhancedDeviceFrame.jsx    # Frame rendering
│   │   ├── VirtualKeyboard.jsx        # Keyboard simulation
│   │   ├── ToolPanel/
│   │   ├── DevicePreview.jsx
│   │   └── ...
│   ├── state/
│   ├── storage/
│   ├── context/
│   ├── locales/
│   ├── utilities/
│   ├── examples/
│   │   ├── DeviceFrameExample.jsx     # Frame rendering examples
│   │   └── ...
│   └── index.js
```

## Usage Examples

### Basic Device Frame Rendering

```jsx
import { Devices, EnhancedDeviceFrame } from 'react-device-preview';

function App() {
  return (
    <EnhancedDeviceFrame
      device={Devices.iPhone13ProMax}
      orientation="portrait"
      isFrameVisible={true}
    >
      <YourAppComponent />
    </EnhancedDeviceFrame>
  );
}
```

### With Media Query Simulation

```jsx
import { CompleteDeviceFrame } from 'react-device-preview';

function App() {
  return (
    <CompleteDeviceFrame
      device={Devices.iPhone13}
      orientation="portrait"
      showMediaQuery={true}
      isFrameVisible={true}
    >
      <YourAppComponent />
    </CompleteDeviceFrame>
  );
}
```

### With Virtual Keyboard

```jsx
import { ScreenWithKeyboard } from 'react-device-preview';

function App() {
  const [input, setInput] = useState('');

  return (
    <ScreenWithKeyboard
      isKeyboardVisible={true}
      onKeyPress={(keyData) => {
        if (keyData.key === 'backspace') {
          setInput(prev => prev.slice(0, -1));
        } else {
          setInput(prev => prev + keyData.value);
        }
      }}
    >
      <input value={input} onChange={e => setInput(e.target.value)} />
    </ScreenWithKeyboard>
  );
}
```

### With Device Theming

```jsx
import { getThemeForDevice, Devices } from 'react-device-preview';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const theme = getThemeForDevice(Devices.iPhone13, isDarkMode);
  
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
Handles screenshot capture and management:
- Download screenshots
- Copy to clipboard
- Get screenshot metadata

#### `ScreenshotManager`
Manages the screenshot capture process:
- `capture()` - Capture the entire preview
- `captureIframe()` - Capture iframe content (same-origin only)

## Usage Example

### Basic Setup

```jsx
import React from 'react';
import DevicePreview from './components/DevicePreview';
import { devices } from './components/DeviceFrame';
import { defaultAvailableLocales } from './locales/defaultLocales';

function App() {
  return (
    <DevicePreview
      devices={devices}
      locales={defaultAvailableLocales}
    />
  );
}

export default App;
```

### Using Hooks in Components

```jsx
import { useDevicePreview, useDevicePreviewData } from '../context/DevicePreviewContext';

function MyComponent() {
  const { store } = useDevicePreview();
  const data = useDevicePreviewData();

  return (
    <div>
      <p>Current Orientation: {data.orientation}</p>
      <button onClick={() => store.setOrientation('landscape')}>
        Rotate
      </button>
    </div>
  );
}
```

### Persisting Preferences

By default, preferences are saved to localStorage. You can customize the storage:

```jsx
import { IndexedDBDevicePreviewStorage } from './storage/DevicePreviewStorage';

<DevicePreview
  storage={new IndexedDBDevicePreviewStorage()}
/>
```

## Data Flow

1. **Initialization**
   - Store initializes with devices and locales
   - Loads persisted data from storage
   - Sets initial state

2. **State Updates**
   - User interaction updates data via store methods
   - Store notifies all subscribers
   - State change triggers React re-render

3. **Persistence**
   - Updated data is automatically saved to storage
   - Data is restored on app reload

## Key Differences from Flutter Version

1. **React Context instead of Provider Pattern** - Uses React Context API instead of Flutter's Provider package
2. **Hooks instead of Consumer Widgets** - Uses React hooks for accessing state
3. **Browser Storage** - Uses localStorage/IndexedDB instead of Flutter's shared preferences
4. **Modular Components** - Tool panel sections are separate React components
5. **iframe-based Preview** - Uses iframe for content preview instead of Flutter's widget rendering

## Source Code Structure

```text
src/
├── state/
│   ├── DevicePreviewState.js      # State models
│   └── DevicePreviewStore.js      # State management
├── storage/
│   └── DevicePreviewStorage.js    # Storage implementations
├── context/
│   └── DevicePreviewContext.jsx   # React context and hooks
├── locales/
│   └── defaultLocales.js          # Locale definitions
├── components/
│   ├── ToolPanel/
│   │   ├── ToolPanelSection.jsx   # Base components
│   │   ├── DeviceSection.jsx      # Device controls
│   │   ├── AccessibilitySection.jsx # Accessibility controls
│   │   ├── SettingsSection.jsx    # Settings controls
│   │   └── ToolPanel.jsx          # Main panel
│   ├── DevicePreview.jsx          # Main component
│   ├── DeviceFrame.jsx            # Device frame renderer
│   └── Toolbar.jsx                # Bottom toolbar
└── utilities/
    └── screenshot.js              # Screenshot utilities
```

## Integration with Existing Code

The new architecture maintains backward compatibility with the existing Toolbar component while adding:

1. **Persistent state** - Settings are automatically saved and restored
2. **Structured state management** - Clear separation of concerns
3. **Modular tool panels** - Easy to customize which settings to show
4. **Type-safe patterns** - Similar to Flutter's immutable data models
5. **Extensible storage** - Swap storage implementations as needed

## Future Enhancements

1. **Plugin System** - Similar to Flutter's plugin architecture
2. **Custom Device Support** - Allow users to create custom devices
3. **Device Profiles** - Save and load multiple device configurations
4. **Remote Synchronization** - Sync state across multiple browsers/devices
5. **Analytics** - Track device preview usage and performance

## API Reference

### DevicePreviewStore

```javascript
// Initialize
await store.initialize(locales, devices);

// Update state
store.selectDevice(identifier);
store.setOrientation(orientation);
store.setLocale(locale);
store.updateData(updates);

// Toggle settings
store.toggleDarkMode();
store.toggleBoldText();
store.toggleHighContrast();
store.toggleInvertColors();
store.toggleAccessibleNavigation();
store.toggleToolbarVisibility();
store.toggleFrameVisibility();

// Getters
store.getDevices();
store.getLocales();
store.getData();
store.getDeviceInfo();

// Listeners
const unsubscribe = store.subscribe(listener);
```

### Hooks

All hooks must be used within a `DevicePreviewProvider`.

```javascript
// Get full context
const { store, state, enabled, isToolbarVisible } = useDevicePreview();

// Get store only
const store = useDevicePreviewStore();

// Get state only
const state = useDevicePreviewState();

// Get data
const data = useDevicePreviewData();

// Get lists
const devices = useDevicePreviewDevices();
const locales = useDevicePreviewLocales();

// Get current device
const device = useDevicePreviewCurrentDevice();
```

## Contributing

When adding new features:

1. Follow the modular section pattern for UI components
2. Add state updates to `DevicePreviewStore`
3. Create hooks for accessing new state
4. Update documentation
5. Maintain immutability of `DevicePreviewData`
