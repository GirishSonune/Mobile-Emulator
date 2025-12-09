# Implementation Summary: Flutter Device Preview → React

This document summarizes the implementation of Flutter Device Preview logic in the React project.

## Core Components Implemented

### 1. State Management (Similar to Flutter's state.dart)

**File:** `src/state/DevicePreviewState.js`

Implements immutable state models:

- `DevicePreviewState` - Discriminated union for preview state (notInitialized, initializing, initialized)
- `DevicePreviewData` - Configuration model with `copyWith()` for immutable updates
- `CustomDeviceInfo` - Custom device configuration
- `NamedLocale` - Locale representation

### 2. Store Pattern (Similar to Flutter's store.dart)

**File:** `src/state/DevicePreviewStore.js`

Central state management with:

- Initialization from storage
- Subscriber notification (similar to ChangeNotifier)
- Methods for device selection, orientation, accessibility settings
- Automatic persistence to storage

### 3. Storage Layer (Similar to Flutter's storage/)

**File:** `src/storage/DevicePreviewStorage.js`

Multiple storage implementations:

- `NoDevicePreviewStorage` - In-memory only
- `LocalStorageDevicePreviewStorage` - Browser localStorage
- `SessionStorageDevicePreviewStorage` - Session-only
- `IndexedDBDevicePreviewStorage` - IndexedDB for larger data

### 4. Context & Hooks (React-specific)

**File:** `src/context/DevicePreviewContext.jsx`

React Context API implementation:

- `DevicePreviewProvider` - Wraps app with state
- `useDevicePreview()` - Main hook
- `useDevicePreviewStore()` - Direct store access
- `useDevicePreviewData()` - Current data access
- Other specific hooks for devices, locales, etc.

### 5. Locales (Similar to Flutter's locales/)

**File:** `src/locales/defaultLocales.js`

- `defaultAvailableLocales` - Comprehensive locale list
- `getLocaleByCode()` - Look up locales
- `findBestLocale()` - Detect browser language
- Helper functions for locale management

### 6. Tool Panel Sections (Similar to Flutter's views/tool_panel/sections/)

**Files:** `src/components/ToolPanel/`

Modular UI sections:

#### Base Components (`ToolPanelSection.jsx`)

- `ToolPanelSection` - Container for a settings section
- `SectionOption` - Individual option wrapper
- `ToggleOption` - Boolean toggle control
- `SelectOption` - Dropdown selection
- `SliderOption` - Range slider control
- `ButtonOption` - Button action

#### Device Settings (`DeviceSection.jsx`)

Controls:

- Device model selection
- Orientation (portrait/landscape)
- Frame visibility
- Device info display

#### Accessibility Settings (`AccessibilitySection.jsx`)

Controls:

- Text scaling factor (0.5x to 2.0x)
- Bold text toggle
- Accessible navigation
- Invert colors
- High contrast mode

#### App Settings (`SettingsSection.jsx`)

Controls:

- Locale/language selection
- Dark mode toggle
- Toolbar visibility
- Animation control

#### Main Panel (`ToolPanel.jsx`)

Combines all sections with:

- Collapsible panel UI
- Section organization
- Collapse/expand button

### 7. Utilities (Similar to Flutter's utilities/)

**File:** `src/utilities/screenshot.js`

Screenshot management:

- `DeviceScreenshot` - Screenshot container with:
  - `getBlob()` - Export as blob
  - `getDataURL()` - Export as data URL
  - `download()` - Download screenshot
  - `copyToClipboard()` - Copy to clipboard
  - `getMetadata()` - Screenshot info

- `ScreenshotManager` - Capture utilities:
  - `capture()` - Capture container
  - `captureIframe()` - Capture iframe content

### 8. Main Component (Enhanced)

**File:** `src/components/DevicePreview.jsx`

Updated to use the new architecture:

- `DevicePreviewProvider` wrapper
- Context-based state management
- Integration with `ToolPanel`
- Accessibility overlays based on settings
- Text scale factor application
- Automatic persistence

## Key Features Mapped from Flutter

| Flutter Feature | React Implementation |
|-----------------|----------------------|
| `DevicePreviewState` (freezed) | `DevicePreviewState` class with discriminated union pattern |
| `DevicePreviewData` (freezed) | `DevicePreviewData` class with `copyWith()` |
| `DevicePreviewStore` (ChangeNotifier) | `DevicePreviewStore` with subscriber pattern |
| `PreferencesStorage` | `LocalStorageDevicePreviewStorage` |
| `Provider<DevicePreviewStore>` | `DevicePreviewProvider` (React Context) |
| `Consumer` widget | React hooks (`useDevicePreview`, etc.) |
| Tool panel sections | Modular React components |
| `DeviceScreenshot` | `DeviceScreenshot` class |
| Locales list | `defaultAvailableLocales` array |

## Data Flow Diagram

```text
User Action
    ↓
React Component/Hook
    ↓
useDevicePreview() / useDevicePreviewStore()
    ↓
DevicePreviewStore.method()
    ↓
updateData() / specific updater
    ↓
Store notifies subscribers
    ↓
Component state updates
    ↓
React re-render with new data
    ↓
Auto-persist to storage
```

## Usage Examples

### Basic Integration

```jsx
import DevicePreview from './components/DevicePreview';
import { devices } from './components/DeviceFrame';
import { defaultAvailableLocales } from './locales/defaultLocales';

export default function App() {
  return (
    <DevicePreview
      devices={devices}
      locales={defaultAvailableLocales}
    />
  );
}
```

### Using Store in Custom Component

```jsx
import { useDevicePreviewStore, useDevicePreviewData } from '../context/DevicePreviewContext';

function CustomComponent() {
  const store = useDevicePreviewStore();
  const data = useDevicePreviewData();

  return (
    <div>
      <p>Dark Mode: {data.isDarkMode ? 'ON' : 'OFF'}</p>
      <button onClick={() => store.toggleDarkMode()}>
        Toggle Dark Mode
      </button>
      <p>Text Scale: {data.textScaleFactor}</p>
      <input
        type="range"
        min="0.5"
        max="2.0"
        step="0.1"
        value={data.textScaleFactor}
        onChange={(e) => store.setTextScaleFactor(parseFloat(e.target.value))}
      />
    </div>
  );
}
```

### Custom Storage

```jsx
import { IndexedDBDevicePreviewStorage } from './storage/DevicePreviewStorage';

<DevicePreview
  storage={new IndexedDBDevicePreviewStorage('my-app-db')}
/>
```

### Creating Custom Tool Panel Section

```jsx
import { ToolPanelSection, ToggleOption } from './ToolPanel/ToolPanelSection';

function CustomSection({ store }) {
  const data = store.getData();

  return (
    <ToolPanelSection title="Custom Settings">
      <ToggleOption
        label="My Feature"
        value={data.myCustomField}
        onChange={(value) => store.updateData({ myCustomField: value })}
        description="A custom feature toggle"
      />
    </ToolPanelSection>
  );
}
```

## File Structure Created

```text
src/
├── state/
│   ├── DevicePreviewState.js      (273 lines)
│   └── DevicePreviewStore.js      (278 lines)
├── storage/
│   └── DevicePreviewStorage.js    (195 lines)
├── context/
│   └── DevicePreviewContext.jsx   (89 lines)
├── locales/
│   └── defaultLocales.js          (286 lines)
├── components/
│   ├── ToolPanel/
│   │   ├── ToolPanelSection.jsx   (89 lines)
│   │   ├── DeviceSection.jsx      (63 lines)
│   │   ├── AccessibilitySection.jsx (71 lines)
│   │   ├── SettingsSection.jsx    (66 lines)
│   │   └── ToolPanel.jsx          (60 lines)
│   ├── DevicePreview.jsx          (147 lines - updated)
│   ├── DeviceFrame.jsx            (existing)
│   └── Toolbar.jsx                (existing)
├── utilities/
│   └── screenshot.js              (178 lines)
├── index.js                        (47 lines - new exports)
└── ARCHITECTURE.md                (documentation)
```

## Benefits of This Architecture

1. **Consistency** - Mirror's Flutter's architecture patterns
2. **Maintainability** - Clear separation of concerns
3. **Testability** - Store logic easily testable
4. **Extensibility** - Easy to add new sections and features
5. **Persistence** - Automatic state saving/restoration
6. **Type Safety** - Immutable data models with copyWith pattern
7. **Reusability** - Hooks and components are composable
8. **Performance** - Efficient subscriber notifications
9. **Accessibility** - Built-in accessibility controls
10. **Future-Ready** - Foundation for plugins and extensions

## Migration Guide for Existing Code

If you have existing components using the old Toolbar-based approach:

1. Wrap your app with `DevicePreviewProvider`
2. Replace state management with store methods
3. Use hooks instead of manual state
4. The `ToolPanel` replaces custom settings panels
5. Keep existing `DeviceFrame` and `Toolbar` components

Example:

```jsx
// Old way
const [isDarkMode, setIsDarkMode] = useState(false);

// New way
const { store } = useDevicePreview();
const data = useDevicePreviewData();
// Use data.isDarkMode and store.toggleDarkMode()
```

## Next Steps

1. **Testing** - Add unit tests for store and storage
2. **Documentation** - Add JSDoc comments to all functions
3. **Plugin System** - Implement plugin architecture similar to Flutter
4. **Device Profiles** - Allow saving/loading device configurations
5. **Performance** - Optimize re-renders with React.memo
6. **Accessibility** - Add ARIA labels and keyboard navigation
7. **Analytics** - Track preview usage
8. **Synchronization** - Sync state across tabs/windows
