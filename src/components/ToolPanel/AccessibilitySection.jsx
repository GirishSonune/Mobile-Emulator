/**
 * AccessibilitySection - Tool panel section for accessibility settings
 * Similar to Flutter's AccessibilitySection
 */

import React, { useState } from 'react';
import { Accessibility } from 'lucide-react';
import { ToolPanelSection, ToggleOption, SliderOption } from './ToolPanelSection';

export function AccessibilitySection({
  store,
  accessibleNavigation = true,
  invertColors = true,
  textScalingFactor = true,
  boldText = true,
}) {
  const [expanded, setExpanded] = useState(true);
  const data = store.getData();

  if (!data) return null;

  return (
    <ToolPanelSection
      title="Accessibility"
      icon={Accessibility}
      expanded={expanded}
      onToggle={() => setExpanded(!expanded)}
    >
      {textScalingFactor && (
        <SliderOption
          label="Text Scale"
          value={data.textScaleFactor}
          min={0.5}
          max={2.0}
          step={0.1}
          onChange={(value) => store.setTextScaleFactor(value)}
          description="Adjust text size for readability"
        />
      )}

      {boldText && (
        <ToggleOption
          label="Bold Text"
          value={data.boldText}
          onChange={() => store.toggleBoldText()}
          description="Increase font weight of all text"
        />
      )}

      {accessibleNavigation && (
        <ToggleOption
          label="Accessible Navigation"
          value={data.accessibleNavigation}
          onChange={() => store.toggleAccessibleNavigation()}
          description="Enable semantic navigation support"
        />
      )}

      {invertColors && (
        <ToggleOption
          label="Invert Colors"
          value={data.invertColors}
          onChange={() => store.toggleInvertColors()}
          description="Invert colors for visual contrast"
        />
      )}

      {/* High Contrast alternative to Invert Colors */}
      <ToggleOption
        label="High Contrast"
        value={data.highContrast}
        onChange={() => store.toggleHighContrast()}
        description="Increase color contrast for better visibility"
      />
    </ToolPanelSection>
  );
}
