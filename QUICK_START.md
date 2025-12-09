# Quick Start Guide - Device Preview React

## 5-Minute Setup

### 1. Import and Wrap Your App

```jsx
import DevicePreview from './components/DevicePreview';
import { devices } from './components/DeviceFrame';

function App() {
  return (
    <DevicePreview devices={devices} />
  );
}

export default App;
```

### 2. Use in Your Components

```jsx
import { useDevicePreviewData, useDevicePreviewStore } from './context/DevicePreviewContext';

function MyComponent() {
  const data = useDevicePreviewData();
  const store = useDevicePreviewStore();

  return (
    <div>
      <p>Dark Mode: {data.isDarkMode ? 'ON' : 'OFF'}</p>
      <button onClick={() => store.toggleDarkMode()}>Toggle</button>
    </div>
  );
}
```

## Common Tasks

### Display Device Information
```jsx
const { store } = useDevicePreview();
const devices = store.getDevices();
const currentDevice = store.getDeviceInfo();
```

### Change Device
```jsx
store.selectDevice('pixel-5');
```

### Change Orientation
```jsx
store.setOrientation('landscape');
```

### Accessibility Settings
```jsx
// Text scale
store.setTextScaleFactor(1.5);

// Toggle features
store.toggleBoldText();
store.toggleHighContrast();
store.toggleInvertColors();
store.toggleAccessibleNavigation();
```

### Theme and Display
```jsx
store.toggleDarkMode();
store.toggleToolbarVisibility();
store.toggleFrameVisibility();
```

### Locale/Language
```jsx
store.setLocale('es-ES'); // Spanish
store.setLocale('fr-FR'); // French
```

## Understanding the Architecture

### The Store Pattern
- Central `DevicePreviewStore` manages all state
- Subscribers are notified on changes
- Similar to Flutter's ChangeNotifier

### Immutable Updates
- Use `copyWith()` for safe updates
- Automatic persistence to storage
- State never mutated directly

### React Integration
- `DevicePreviewProvider` wraps app
- Hooks access the store
- No prop drilling needed

## File Structure
```
src/
├── state/                    # State & Store
├── storage/                  # Persistence layer
├── context/                  # React Context & Hooks
├── locales/                  # Language support
├── components/ToolPanel/     # Settings UI
└── utilities/                # Screenshot tools
```

## Customization

### Custom Storage
```jsx
import { IndexedDBDevicePreviewStorage } from './storage/DevicePreviewStorage';

<DevicePreview 
  storage={new IndexedDBDevicePreviewStorage()} 
/>
```

### Custom Tool Section
```jsx
import { ToolPanelSection, ToggleOption } from './components/ToolPanel/ToolPanelSection';

function CustomSection() {
  const store = useDevicePreviewStore();
  const data = useDevicePreviewData();

  return (
    <ToolPanelSection title="Custom Settings">
      <ToggleOption
        label="My Feature"
        value={data.myFeature}
        onChange={v => store.updateData({ myFeature: v })}
      />
    </ToolPanelSection>
  );
}
```

## Debugging

### Check Current State
```jsx
const { store } = useDevicePreview();
console.log('Data:', store.getData());
console.log('Devices:', store.getDevices());
console.log('Locales:', store.getLocales());
```

### Monitor Storage
Open DevTools → Application → LocalStorage to see saved state

### Listen for Changes
```jsx
const { store } = useDevicePreview();
const unsubscribe = store.subscribe(state => {
  console.log('State changed:', state);
});
```

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Hook error outside provider | Wrap app with `DevicePreviewProvider` |
| Settings not saving | Check localStorage enabled, storage param set |
| Store not initialized | Ensure `initialize()` completes, check devices array |
| UI not updating | Verify using correct hook, check browser console |

## Next Steps

1. **Read** `ARCHITECTURE.md` for deep dive
2. **Explore** `src/examples/CompleteExample.jsx` for patterns
3. **Review** API reference in `COMPLETE_REFERENCE.md`
4. **Customize** for your app needs

## Examples by Use Case

### Status Display
```jsx
function DeviceStatus() {
  const data = useDevicePreviewData();
  return <p>{data.orientation} - {data.locale}</p>;
}
```

### Device Selector
```jsx
function DeviceSelector() {
  const store = useDevicePreviewStore();
  const devices = store.getDevices();
  
  return (
    <select onChange={e => store.selectDevice(e.target.value)}>
      {devices.map(d => <option key={d.identifier}>{d.name}</option>)}
    </select>
  );
}
```

### Accessibility Tester
```jsx
function A11yTester() {
  const store = useDevicePreviewStore();
  return (
    <div>
      <button onClick={() => store.toggleBoldText()}>Bold</button>
      <button onClick={() => store.toggleHighContrast()}>Contrast</button>
      <button onClick={() => store.toggleInvertColors()}>Invert</button>
    </div>
  );
}
```

### Locale Tester
```jsx
function LocaleTester() {
  const store = useDevicePreviewStore();
  const locales = store.getLocales();
  
  return (
    <select onChange={e => store.setLocale(e.target.value)}>
      {locales.map(l => <option key={l.code}>{l.name}</option>)}
    </select>
  );
}
```

## API Cheat Sheet

### Store Methods
```
selectDevice()
setOrientation()
setLocale()
setTextScaleFactor()
toggleDarkMode()
toggleBoldText()
toggleHighContrast()
toggleInvertColors()
toggleAccessibleNavigation()
toggleToolbarVisibility()
toggleFrameVisibility()
updateData()
```

### Hooks
```
useDevicePreview()          - Full context
useDevicePreviewStore()     - Store only
useDevicePreviewData()      - Current data
useDevicePreviewDevices()   - Device list
useDevicePreviewLocales()   - Locale list
```

### Data Properties
```
isDarkMode
isEnabled
orientation
locale
boldText
highContrast
invertColors
accessibleNavigation
textScaleFactor
isFrameVisible
isToolbarVisible
```

---

**Need help?** Check the docs or review examples in `src/examples/`
