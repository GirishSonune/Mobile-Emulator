/**
 * DevicePreviewContext - React Context for device preview state
 * Provides a way to access the global device preview store throughout the component tree
 */

import React, { useEffect, useState } from 'react';
import { DevicePreviewStore } from '../state/DevicePreviewStore';
import { LocalStorageDevicePreviewStorage } from '../storage/DevicePreviewStorage';
import { DevicePreviewContext } from './DevicePreviewContextObject';

/**
 * DevicePreviewProvider - Context provider component
 * Wraps the application and provides access to the device preview store
 */
export function DevicePreviewProvider({
  children,
  store = null,
  defaultDevice = null,
  devices = [],
  locales = [],
  storage = null,
  enabled = true,
  isToolbarVisible = true,
}) {
  const [providerStore] = useState(() => {
    if (store) return store;

    const newStore = new DevicePreviewStore({
      defaultDevice,
      devices,
      locales,
      storage: storage || new LocalStorageDevicePreviewStorage(),
    });

    return newStore;
  });

  const [state, setState] = useState(providerStore.state);

  useEffect(() => {
    // Initialize the store
    providerStore.initialize(locales, devices);
  }, [providerStore, locales, devices]);

  useEffect(() => {
    // Subscribe to state changes
    const unsubscribe = providerStore.subscribe((newState) => {
      setState(newState);
    });

    // Update local state with current store state if needed, but not synchronously to avoid effect warning
    // We already initialized state in useState, so this might be redundant unless store changes externally
    // if (providerStore.state !== state) {
    //   setState(providerStore.state);
    // }

    // Cleanup on unmount
    return unsubscribe;
  }, [providerStore]);

  return (
    <DevicePreviewContext.Provider
      value={{
        store: providerStore,
        state,
        enabled,
        isToolbarVisible,
      }}
    >
      {children}
    </DevicePreviewContext.Provider>
  );
}
