/**
 * SettingsSection - Tool panel section for general settings
 * Similar to Flutter's SettingsSection
 */

import React, { useState } from 'react';
import { Settings as SettingsIcon, Globe } from 'lucide-react';
import { ToolPanelSection, ToggleOption, SelectOption } from './ToolPanelSection';

export function SettingsSection({
  store,
  locales = [],
  toolbar = true,
  theme = true,
}) {
  const [expanded, setExpanded] = useState(true);
  const data = store.getData();

  if (!data) return null;

  const localeOptions = locales.map((locale) => ({
    value: locale.code,
    label: locale.name,
  }));

  return (
    <ToolPanelSection
      title="Settings"
      icon={SettingsIcon}
      expanded={expanded}
      onToggle={() => setExpanded(!expanded)}
    >
      {locales.length > 0 && (
        <SelectOption
          label="Locale"
          value={data.locale}
          options={localeOptions}
          onChange={(locale) => store.setLocale(locale)}
          description="Set application language and region"
        />
      )}

      {theme && (
        <ToggleOption
          label="Dark Mode"
          value={data.isDarkMode}
          onChange={() => store.toggleDarkMode()}
          description="Enable dark theme"
        />
      )}

      {toolbar && (
        <ToggleOption
          label="Show Toolbar"
          value={data.isToolbarVisible}
          onChange={() => store.toggleToolbarVisibility()}
          description="Display the preview toolbar"
        />
      )}

    </ToolPanelSection>
  );
}
