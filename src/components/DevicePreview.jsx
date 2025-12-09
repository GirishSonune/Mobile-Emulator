import React, { useRef } from 'react';
import DeviceFrame from './DeviceFrame';
import Toolbar from './Toolbar';
import { ToolPanel } from './ToolPanel/ToolPanel';
import {
  DevicePreviewProvider,
} from '../context/DevicePreviewContext';
import {
  useDevicePreview,
  useDevicePreviewData,
  useDevicePreviewDevices,
} from '../context/DevicePreviewHooks';
import { LocalStorageDevicePreviewStorage } from '../storage/DevicePreviewStorage';
import { defaultAvailableLocales } from '../locales/defaultLocales';

/**
 * DevicePreviewContent - Inner component that uses the context
 */
function DevicePreviewContent() {
  const previewContainerRef = useRef(null);
  const { store } = useDevicePreview();
  const data = useDevicePreviewData();
  const availableDevices = useDevicePreviewDevices();

  if (!data) {
    return (
      <div className="flex items-center justify-center h-screen w-screen bg-gray-100 dark:bg-gray-900">
        <div className="text-gray-600 dark:text-gray-400">Loading Device Preview...</div>
      </div>
    );
  }

  const isDarkMode = data.isDarkMode;

  // Map device preview data to local state for backward compatibility
  const currentDevice = data.deviceIdentifier || 'iphone-13-pro-max';
  const scale = data.scale || 1.0;

  return (
    <div
      className={`flex flex-col h-screen w-screen overflow-hidden transition-colors duration-300 font-sans ${isDarkMode ? 'bg-[#111] text-white' : 'bg-[#f0f2f5] text-gray-900'
        }`}
    >
      {/* Main Workspace */}
      <div className="flex-1 relative flex items-center justify-center overflow-auto p-20 scrollbar-hide">
        {/* Background Grid Pattern (Subtle) */}
        {data.showGrid && (
          <div
            className="absolute inset-0 z-0 opacity-[0.1] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          ></div>
        )}

        <div
          ref={previewContainerRef}
          style={{
            transform: `scale(${scale})`, // Rotation handled by DeviceFrame swapping dimensions
            transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
          className="origin-center z-10 will-change-transform"
        >
          <DeviceFrame device={currentDevice} orientation={data.orientation}>
            {/* Overlay Layers for Accessibility Simulation */}
            <div
              className={`relative w-full h-full transition-all duration-300 ${data.highContrast ? 'grayscale contrast-125' : ''
                }`}
              style={{
                fontWeight: data.boldText ? 'bold' : 'normal',
                transform: data.invertColors ? 'invert(1)' : 'none',
                letterSpacing: data.accessibleNavigation ? '0.05em' : 'normal',
              }}
            >
              <iframe
                src={data.url || ""}
                title="preview"
                className="w-full h-full border-none bg-white"
                allow="accelerometer; camera; encrypted-media; geolocation; gyroscope; microphone; midi; payment; usb; vr; xr-spatial-tracking"
                sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
              />

              {/* Text Scale Factor Overlay */}
              {data.textScaleFactor !== 1.0 && (
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    transform: `scale(${data.textScaleFactor})`,
                    transformOrigin: 'top left',
                  }}
                />
              )}
            </div>
          </DeviceFrame>
        </div>
      </div>

      {/* Toolbar */}
      {data.isToolbarVisible && <Toolbar />}

      {/* Tool Panel with Modular Sections */}
      <ToolPanel store={store} devices={availableDevices} locales={defaultAvailableLocales} />
    </div>
  );
}

/**
 * DevicePreview - Main component with provider
 *
 * Example usage:
 * ```jsx
 * <DevicePreview
 *   defaultDevice={devices['iphone-13-pro-max']}
 *   devices={Object.values(devices)}
 *   locales={defaultAvailableLocales}
 *   storage={new LocalStorageDevicePreviewStorage()}
 * />
 * ```
 */
function DevicePreview({ defaultDevice = null, devices: deviceList = [], locales = [], storage = null }) {
  // Convert device objects to the format expected by the store if needed
  const deviceArray = Array.isArray(deviceList)
    ? deviceList
    : Object.values(deviceList).map((device) => ({
      identifier: device.name.toLowerCase().replace(/\s+/g, '-'),
      name: device.name,
      width: device.width,
      height: device.height,
      pixelRatio: device.pixelRatio,
    }));

  return (
    <DevicePreviewProvider
      defaultDevice={defaultDevice || deviceArray[0]}
      devices={deviceArray}
      locales={locales || defaultAvailableLocales}
      storage={storage || new LocalStorageDevicePreviewStorage()}
      enabled={true}
      isToolbarVisible={true}
    >
      <DevicePreviewContent />
    </DevicePreviewProvider>
  );
}

export default DevicePreview;
