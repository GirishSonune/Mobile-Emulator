# Device Preview Implementation - Complete Reference

## Overview

The React Device Preview implementation mirrors the Flutter Device Preview architecture, bringing a structured approach to device simulation, testing, and accessibility settings to web applications.

## Architecture Pattern: Store with Subscriber Notifications

The core architecture follows Flutter's ChangeNotifier pattern, adapted for React:

```text
User Interaction
    ↓
Store Method Call (e.g., store.toggleDarkMode())
    ↓
Update Internal State (immutable copyWith)
    ↓
Persist to Storage (async)
    ↓
Notify Subscribers
    ↓
React Re-renders
```

## Module Organization

### 1. State Layer (`src/state/`)

- **DevicePreviewState.js**
  - Immutable state models
  - Discriminated union for preview state
  - Type-safe data containers

### 2. Store Layer (`src/state/`)

- **DevicePreviewStore.js**
  - Central state management
  - Subscriber pattern (similar to ChangeNotifier)
  - Async persistence integration
  - Business logic for state transitions

### 3. Storage Layer (`src/storage/`)

- **DevicePreviewStorage.js**
  - Abstract storage interface
  - Multiple implementations:
    - `NoDevicePreviewStorage` - In-memory
    - `LocalStorageDevicePreviewStorage` - Browser localStorage
    - `SessionStorageDevicePreviewStorage` - Session storage
    - `IndexedDBDevicePreviewStorage` - IndexedDB

### 4. Context & Hooks (`src/context/`)

- **DevicePreviewContext.jsx**
  - React Context for global state
  - Provider component
  - Custom hooks for accessing state
  - Separation of concerns

### 5. Locales (`src/locales/`)

- **defaultLocales.js**
  - Comprehensive locale list (400+ locales)
  - Locale lookup utilities
  - Browser language detection
  - Similar to Flutter's defaultAvailableLocales

### 6. UI Components (`src/components/ToolPanel/`)

- **ToolPanelSection.jsx** - Base UI components
- **DeviceSection.jsx** - Device controls
- **AccessibilitySection.jsx** - Accessibility settings
- **SettingsSection.jsx** - General settings
- **ToolPanel.jsx** - Main panel container

### 7. Utilities (`src/utilities/`)
- **screenshot.js**
  - Screenshot capture and management
  - Multiple export formats
  - Clipboard integration

## Core Concepts

### 1. Immutable Data Updates

Similar to Flutter's frozen classes with code generation, React uses the `copyWith()` pattern:

```javascript
// Flutter
data = data.copyWith(isDarkMode: true);

// React (same pattern)
data = data.copyWith({ isDarkMode: true });
```

### 2. Store Pattern with Subscribers

Similar to Flutter's ChangeNotifier:

```javascript
// Subscribe to changes
const unsubscribe = store.subscribe((newState) => {
  // Handle state change
});

// Unsubscribe
unsubscribe();
```

### 3. Context API as Provider Replacement

React Context replaces Flutter's Provider:

```jsx
// Provider
<DevicePreviewProvider {...props}>
  <App />
</DevicePreviewProvider>

// Access in components via hooks
const { store, state } = useDevicePreview();
```

## Complete API Reference

### DevicePreviewStore Methods

```javascript
// Initialization
await store.initialize(locales?, devices?)

// Device Selection
store.selectDevice(identifier: string)
store.getDeviceInfo(): DeviceInfo

// Orientation
store.setOrientation(orientation: 'portrait' | 'landscape')

// Theme
store.toggleDarkMode()

// Accessibility
store.setTextScaleFactor(factor: number)
store.toggleBoldText()
store.toggleHighContrast()
store.toggleInvertColors()
store.toggleAccessibleNavigation()

// Display
store.toggleToolbarVisibility()
store.toggleFrameVisibility()

// Locale
store.setLocale(locale: string)

// Updates
store.updateData(updates: Partial<DevicePreviewData>)

// Getters
store.getDevices(): DeviceInfo[]
store.getLocales(): NamedLocale[]
store.getData(): DevicePreviewData

// Listeners
store.subscribe(listener: Function): UnsubscribeFn
```

### React Hooks

```javascript
// Full context
const {
  store,        // DevicePreviewStore
  state,        // DevicePreviewState
  enabled,      // boolean
  isToolbarVisible // boolean
} = useDevicePreview()

// Specific hooks
const store = useDevicePreviewStore()
const state = useDevicePreviewState()
const data = useDevicePreviewData()
const devices = useDevicePreviewDevices()
const locales = useDevicePreviewLocales()
const currentDevice = useDevicePreviewCurrentDevice()
```

### DevicePreviewData Properties

```javascript
{
  isToolbarVisible: boolean,
  isEnabled: boolean,
  orientation: 'portrait' | 'landscape',
  deviceIdentifier: string,
  locale: string,
  isFrameVisible: boolean,
  isDarkMode: boolean,
  boldText: boolean,
  isVirtualKeyboardVisible: boolean,
  disableAnimations: boolean,
  highContrast: boolean,
  accessibleNavigation: boolean,
  invertColors: boolean,
  pluginData: Record<string, any>,
  textScaleFactor: number,
  settings: any,
  customDevice: CustomDeviceInfo
}
```

## Integration Patterns

### Pattern 1: Basic Setup

```jsx
import DevicePreview from './components/DevicePreview';
import { devices } from './components/DeviceFrame';

export default function App() {
  return <DevicePreview devices={devices} />;
}
```

### Pattern 2: Custom Storage

```jsx
import { IndexedDBDevicePreviewStorage } from './storage/DevicePreviewStorage';

<DevicePreview
  storage={new IndexedDBDevicePreviewStorage('app-db')}
/>
```

### Pattern 3: Hook-Based Component

```jsx
function MyComponent() {
  const store = useDevicePreviewStore();
  const data = useDevicePreviewData();

  return (
    <button onClick={() => store.toggleDarkMode()}>
      Dark Mode: {data.isDarkMode ? 'ON' : 'OFF'}
    </button>
  );
}
```

### Pattern 4: Custom Tool Panel Section

```jsx
function CustomSection() {
  const { store } = useDevicePreview();
  const data = useDevicePreviewData();

  return (
    <ToolPanelSection title="Custom">
      <ToggleOption
        label="Feature"
        value={data.customField}
        onChange={(v) => store.updateData({ customField: v })}
      />
    </ToolPanelSection>
  );
}
```

## Performance Considerations

1. **Subscriber Pattern** - Only notifies when state actually changes
2. **React.memo** - Tool panel sections use React.memo for optimization
3. **Context Splitting** - Different hooks for different data needs
4. **Lazy Initialization** - Store only initializes when needed
5. **Async Persistence** - Storage operations don't block UI

## Comparison: Flutter → React

| Aspect | Flutter | React |
|--------|---------|-------|
| **State** | freezed classes | ES6 classes with copyWith |
| **State Management** | ChangeNotifier | Custom subscriber pattern |
| **Provider** | Provider<T> | React Context |
| **Consumers** | Consumer, Selector | Custom hooks |
| **Storage** | SharedPreferences | localStorage/IndexedDB |
| **UI Sections** | Sliver widgets | React components |
| **Localization** | intl package | defaultLocales array |
| **Configuration** | Config classes | DevicePreviewData |

## Testing Strategy

### Unit Tests
```javascript
// Test store logic
test('store updates dark mode', async () => {
  const store = new DevicePreviewStore({ ... });
  await store.initialize();
  
  store.toggleDarkMode();
  const data = store.getData();
  
  expect(data.isDarkMode).toBe(true);
});
```

### Integration Tests
```javascript
// Test hook integration
test('hook reflects store changes', () => {
  const { result } = renderHook(() => useDevicePreviewData(), {
    wrapper: DevicePreviewProvider
  });
  
  // Verify state updates
});
```

### Snapshot Tests
```javascript
// Test component rendering
test('DeviceSection renders correctly', () => {
  const tree = renderer.create(
    <DeviceSection store={mockStore} devices={devices} />
  ).toJSON();
  expect(tree).toMatchSnapshot();
});
```

## Extension Points

### 1. Add Custom Storage
```javascript
class FirebaseDevicePreviewStorage extends DevicePreviewStorage {
  async save(data) { /* ... */ }
  async load() { /* ... */ }
}
```

### 2. Add Custom Tool Panel Section
```jsx
<ToolPanel>
  <DeviceSection />
  <AccessibilitySection />
  <CustomSection />
</ToolPanel>
```

### 3. Add Custom Accessibility Feature
```javascript
store.updateData({ myAccessibilityFeature: true });
// Use in component
data.myAccessibilityFeature && applyCustomStyling();
```

### 4. Add Plugin System
```javascript
store.setPluginData('pluginName', pluginConfig);
const pluginData = store.getData().pluginData['pluginName'];
```

## Migration from Old Implementation

1. **Wrap with Provider**
   ```jsx
   <DevicePreviewProvider>
     <App />
   </DevicePreviewProvider>
   ```

2. **Replace State Management**
   ```javascript
   // Old: useState
   // New: useDevicePreviewStore()
   ```

3. **Use Tool Panel**
   ```jsx
   // Old: Custom settings panel
   // New: <ToolPanel /> with sections
   ```

4. **Persist Automatically**
   - No manual localStorage needed
   - Automatic on every state update

## Troubleshooting

### "useDevicePreview must be used within DevicePreviewProvider"
- Ensure parent component is wrapped with DevicePreviewProvider

### State not persisting
- Check localStorage is enabled in browser
- Verify storage implementation is passed
- Check browser console for errors

### Store not initialized
- Ensure `initialize()` is called
- Check if devices/locales are provided
- Verify async/await is used

## Best Practices

1. **Always use hooks** - Don't access store directly in render
2. **Keep data immutable** - Use copyWith for updates
3. **Batch updates** - Use updateData for multiple changes
4. **Handle loading** - Check data exists before rendering
5. **Subscribe efficiently** - Unsubscribe when component unmounts
6. **Test independently** - Test store logic separately from UI
7. **Document custom sections** - Add JSDoc to custom components
8. **Monitor performance** - Use React DevTools Profiler

## Resources

- **Architecture Document**: `ARCHITECTURE.md`
- **Implementation Summary**: `IMPLEMENTATION_SUMMARY.md`
- **Example Components**: `src/examples/CompleteExample.jsx`
- **Flutter Reference**: Original Flutter device_preview package

## Support

For issues or questions:
1. Check the ARCHITECTURE.md documentation
2. Review example implementations
3. Check browser console for errors
4. Verify storage is enabled
5. Ensure all required props are provided

## Future Roadmap

- [ ] Plugin system
- [ ] Device profile management
- [ ] Multi-tab synchronization
- [ ] Performance analytics
- [ ] Custom device builder UI
- [ ] Remote device emulation
- [ ] Gesture recording/playback
