/**
 * Enhanced ToolPanel component using the new modular sections
 * Combines all tool panel sections similar to Flutter's tool panel
 */

import React, { useState } from 'react';
import { ChevronUp } from 'lucide-react';
import { DeviceSection } from './DeviceSection';
import { AccessibilitySection } from './AccessibilitySection';
import { SettingsSection } from './SettingsSection';

export function ToolPanel({
  store,
  devices = [],
  locales = [],
  sections = {
    device: true,
    accessibility: true,
    settings: true,
  },
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  if (!store) return null;

  return (
    <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50 flex flex-col gap-2">
      {/* Panel Content */}
      {!isCollapsed && (
        <div
          className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 w-80 max-h-[70vh] overflow-y-auto"
          style={{
            scrollbarWidth: 'thin',
          }}
        >
          {sections.device && <DeviceSection store={store} devices={devices} />}

          {sections.accessibility && <AccessibilitySection store={store} />}

          {sections.settings && <SettingsSection store={store} locales={locales} />}

          {/* Footer */}
          <div className="sticky bottom-0 px-4 py-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50 text-xs text-gray-500 dark:text-gray-400">
            Device Preview Settings
          </div>
        </div>
      )}

      {/* Collapse/Expand Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="self-end bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white p-2 rounded-full shadow-lg transition-all"
        title={isCollapsed ? 'Expand Panel' : 'Collapse Panel'}
      >
        <ChevronUp size={18} className={`transition-transform ${isCollapsed ? 'rotate-180' : ''}`} />
      </button>
    </div>
  );
}
