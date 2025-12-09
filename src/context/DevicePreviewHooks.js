import { useContext } from 'react';
import { DevicePreviewContext } from './DevicePreviewContextObject';

/**
 * useDevicePreview - Hook to access the device preview context
 */
export function useDevicePreview() {
    const context = useContext(DevicePreviewContext);
    if (!context) {
        throw new Error('useDevicePreview must be used within a DevicePreviewProvider');
    }
    return context;
}

/**
 * useDevicePreviewStore - Hook to access only the store
 */
export function useDevicePreviewStore() {
    const { store } = useDevicePreview();
    return store;
}

/**
 * useDevicePreviewState - Hook to access only the state
 */
export function useDevicePreviewState() {
    const { state } = useDevicePreview();
    return state;
}

/**
 * useDevicePreviewData - Hook to access the current device preview data
 */
export function useDevicePreviewData() {
    const { state } = useDevicePreview();
    return state.getData();
}

/**
 * useDevicePreviewDevices - Hook to access available devices
 */
export function useDevicePreviewDevices() {
    const { state } = useDevicePreview();
    return state.getDevices();
}

/**
 * useDevicePreviewLocales - Hook to access available locales
 */
export function useDevicePreviewLocales() {
    const { state } = useDevicePreview();
    return state.getLocales();
}

/**
 * useDevicePreviewCurrentDevice - Hook to access the current selected device
 */
export function useDevicePreviewCurrentDevice() {
    const { store, state } = useDevicePreview();
    const devices = state.getDevices();

    if (!state.isInitialized()) {
        return store.defaultDevice;
    }

    const data = state.getData();
    if (!data || !data.deviceIdentifier) {
        return store.defaultDevice;
    }

    return devices.find((d) => d.identifier === data.deviceIdentifier) || store.defaultDevice;
}
