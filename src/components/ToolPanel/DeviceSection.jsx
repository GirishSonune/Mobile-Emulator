/**
 * DeviceSection - Tool panel section for device settings
 * Similar to Flutter's DeviceSection
 */

import React, { useState } from 'react';
import { Smartphone, Maximize2, Square } from 'lucide-react';
import { ToolPanelSection, SelectOption, ToggleOption } from './ToolPanelSection';

export function DeviceSection({
  store,
  model = true,
  orientation = true,
  devices = [],
}) {
  const [expanded, setExpanded] = useState(true);
  const data = store.getData();
  const currentDevice = devices.find((d) => d.identifier === data?.deviceIdentifier);

  if (!data) return null;

  const handleDeviceChange = (deviceIdentifier) => {
    store.selectDevice(deviceIdentifier);
  };

  const handleOrientationChange = (orientation) => {
    store.setOrientation(orientation);
  };


  return (
    <ToolPanelSection
      title="Device"
      icon={Smartphone}
      expanded={expanded}
      onToggle={() => setExpanded(!expanded)}
    >
      {model && devices.length > 0 && (
        <SelectOption
          label="Device Model"
          value={data.deviceIdentifier || ''}
          options={devices.map((device) => ({
            value: device.identifier,
            label: device.name,
          }))}
          onChange={handleDeviceChange}
          description="Select the device to preview"
        />
      )}

      {orientation && (
        <SelectOption
          label="Orientation"
          value={data.orientation}
          options={[
            { value: 'portrait', label: 'Portrait' },
            { value: 'landscape', label: 'Landscape' },
          ]}
          onChange={handleOrientationChange}
          description="Rotate the device"
        />
      )}


      {currentDevice && (
        <div className="mt-3 p-2 bg-gray-50 dark:bg-gray-700/50 rounded text-xs">
          <div className="font-medium text-gray-900 dark:text-white">{currentDevice.name}</div>
          <div className="text-gray-600 dark:text-gray-400 mt-1">
            <div>Screen: {currentDevice.width} × {currentDevice.height}</div>
            <div>Pixel Ratio: {currentDevice.pixelRatio}</div>
          </div>
        </div>
      )}
    </ToolPanelSection>
  );
}
