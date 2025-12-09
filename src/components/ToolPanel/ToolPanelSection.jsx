/**
 * Tool Panel Sections - Similar to Flutter's tool panel sections
 * These are modular UI components for different device preview settings
 */

/**
 * ToolPanelSection - Base component for a tool panel section
 */
export function ToolPanelSection({ title, children, icon: Icon = null, expanded = true, onToggle = null }) {
  return (
    <div className="border-b border-gray-200 dark:border-gray-700">
      <div
        className="px-4 py-3 flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50"
        onClick={() => onToggle && onToggle()}
      >
        {Icon && <Icon size={16} className="text-gray-500" />}
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white flex-1">{title}</h3>
        {onToggle && (
          <span className={`text-gray-400 transition-transform ${expanded ? 'rotate-180' : ''}`}>
            ▼
          </span>
        )}
      </div>
      {expanded && <div className="px-4 py-3 space-y-3">{children}</div>}
    </div>
  );
}

/**
 * Section Option - A single option/control in a section
 */
export function SectionOption({ label, children, description = null }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-gray-700 dark:text-gray-300">{label}</label>
        {children}
      </div>
      {description && <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>}
    </div>
  );
}

/**
 * Toggle Option - A toggle switch option
 */
export function ToggleOption({ label, value, onChange, description = null }) {
  return (
    <SectionOption label={label} description={description}>
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
          className="w-4 h-4 rounded"
        />
      </label>
    </SectionOption>
  );
}

/**
 * Select Option - A select/dropdown option
 */
export function SelectOption({ label, value, options, onChange, description = null }) {
  return (
    <SectionOption label={label} description={description}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="text-xs px-2 py-1 rounded border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 outline-none"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </SectionOption>
  );
}

/**
 * Slider Option - A slider/range option
 */
export function SliderOption({ label, value, min, max, step, onChange, description = null }) {
  return (
    <SectionOption label={label} description={description}>
      <div className="flex items-center gap-2">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="flex-1 h-2 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer"
        />
        <span className="text-xs font-medium text-gray-600 dark:text-gray-400 min-w-[2rem]">
          {value.toFixed(2)}
        </span>
      </div>
    </SectionOption>
  );
}

/**
 * Button Option - A button option
 */
export function ButtonOption({ label, onClick, variant = 'primary', description = null }) {
  const baseClasses = 'px-3 py-1 rounded text-xs font-medium transition-colors';
  const variantClasses = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800',
    secondary:
      'bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600',
    danger: 'bg-red-600 text-white hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800',
  };

  return (
    <SectionOption label={label} description={description}>
      <button onClick={onClick} className={`${baseClasses} ${variantClasses[variant]}`}>
        Click
      </button>
    </SectionOption>
  );
}
