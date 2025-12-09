import React, { useState } from 'react';
import {
    Smartphone, RotateCcw, ZoomIn, ZoomOut, Moon, Sun,
    Settings, Type, Grid, EyeOff, Globe
} from 'lucide-react';
import { devices } from '../devices/deviceDefinitions';
import { useDevicePreview, useDevicePreviewData } from '../context/DevicePreviewHooks';

const Toolbar = () => {
    const { store } = useDevicePreview();
    const data = useDevicePreviewData();
    const [showSettings, setShowSettings] = useState(false);
    const [showDeviceList, setShowDeviceList] = useState(false);

    // Safety check if data is not yet loaded
    if (!data) return null;

    const {
        deviceIdentifier: currentDevice,
        orientation,
        scale,
        isDarkMode: theme,
        url,
        highContrast,
        boldText,
        showGrid,
        locale
    } = data;

    const toggleSetting = (key) => {
        // Map settings keys to store methods or generic updates
        switch (key) {
            case 'highContrast':
                store.toggleHighContrast();
                break;
            case 'boldText':
                store.toggleBoldText();
                break;
            case 'showGrid':
                store.toggleShowGrid();
                break;
            case 'locale':
                // handled by direct select
                break;
            default:
                break;
        }
    };

    return (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 flex flex-col items-center gap-4">

            {/* Expanded Settings Panel */}
            {showSettings && (
                <div className="bg-white/90 backdrop-blur-md dark:bg-gray-800/95 p-4 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 w-80 grid grid-cols-2 gap-3 mb-2 animate-in slide-in-from-bottom-5 fade-in duration-200">
                    <div className="col-span-2 text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Accessibility & Display</div>

                    <button
                        onClick={() => toggleSetting('highContrast')}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${highContrast ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
                    >
                        <EyeOff size={14} /> High Contrast
                    </button>

                    <button
                        onClick={() => toggleSetting('boldText')}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${boldText ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
                    >
                        <Type size={14} /> Bold Text
                    </button>

                    <button
                        onClick={() => toggleSetting('showGrid')}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${showGrid ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
                    >
                        <Grid size={14} /> Debug Grid
                    </button>

                    <div className="col-span-2 text-xs font-bold text-gray-500 uppercase tracking-wider mt-2 mb-1">Locale</div>
                    <div className="col-span-2 flex items-center gap-2 bg-gray-100 dark:bg-gray-700/50 p-2 rounded-lg">
                        <Globe size={14} className="text-gray-500" />
                        <select
                            className="bg-transparent w-full text-xs outline-none dark:text-white"
                            value={locale || 'en-US'}
                            onChange={(e) => store.setLocale(e.target.value)}
                        >
                            <option value="en-US">English (US)</option>
                            <option value="fr-FR">Français (FR)</option>
                            <option value="es-ES">Español (ES)</option>
                            <option value="de-DE">Deutsch (DE)</option>
                        </select>
                    </div>
                </div>
            )}

            {/* Main Toolbar */}
            <div className="bg-white/90 backdrop-blur-md dark:bg-gray-800/90 text-gray-900 dark:text-white px-6 py-3 rounded-full shadow-lg border border-gray-200 dark:border-gray-700 flex items-center gap-5">

                {/* Device Selector */}
                <div className="flex items-center gap-2 group relative">
                    <Smartphone size={18} className="text-gray-500 dark:text-gray-400 group-hover:text-blue-500 transition-colors" />

                    {/* Trigger Button */}
                    <button
                        onClick={() => setShowDeviceList(!showDeviceList)}
                        className="text-sm font-medium cursor-pointer max-w-[150px] truncate text-left hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                        {devices[currentDevice]?.name || 'Select Device'}
                    </button>

                    {/* Custom Dropdown */}
                    {showDeviceList && (
                        <div className="absolute bottom-full left-0 mb-3 w-64 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden animate-in slide-in-from-bottom-2 fade-in duration-200 origin-bottom-left">
                            <div className="max-h-[60vh] overflow-y-auto p-1 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600">
                                {Object.entries(devices).map(([key, info]) => (
                                    <button
                                        key={key}
                                        onClick={() => {
                                            store.selectDevice(key);
                                            setShowDeviceList(false);
                                        }}
                                        className={`w-full text-left px-3 py-2 text-xs rounded-lg transition-colors flex items-center justify-between ${currentDevice === key
                                            ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-300 font-medium'
                                            : 'hover:bg-gray-100 dark:hover:bg-gray-700/50 text-gray-700 dark:text-gray-300'
                                            }`}
                                    >
                                        {info.name}
                                        {currentDevice === key && <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Overlay to close when clicking outside */}
                    {showDeviceList && (
                        <div
                            className="fixed inset-0 z-[-1]"
                            onClick={() => setShowDeviceList(false)}
                        ></div>
                    )}
                </div>

                <div className="w-px h-5 bg-gray-200 dark:bg-gray-700"></div>

                {/* Orientation */}
                <button
                    onClick={() => store.setOrientation(orientation === 'portrait' ? 'landscape' : 'portrait')}
                    className={`p-2 rounded-full transition-all ${orientation === 'landscape' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                    title="Rotate Device"
                >
                    <RotateCcw size={18} />
                </button>

                {/* Scale */}
                <div className="flex items-center gap-1">
                    <button onClick={() => store.setScale(Math.max(0.25, scale - 0.1))} className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"><ZoomOut size={14} /></button>
                    <span className="text-xs w-9 text-center font-variant-numeric tabular-nums">{Math.round(scale * 100)}%</span>
                    <button onClick={() => store.setScale(Math.min(2.0, scale + 0.1))} className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"><ZoomIn size={14} /></button>
                </div>

                <div className="w-px h-5 bg-gray-200 dark:bg-gray-700"></div>

                {/* URL Input */}
                <div className="flex items-center gap-2">
                    <input
                        type="text"
                        value={url}
                        onChange={(e) => store.setUrl(e.target.value)}
                        className="bg-gray-100 dark:bg-gray-900/50 px-3 py-1.5 rounded-md text-xs w-40 outline-none focus:ring-2 ring-blue-500 border border-transparent focus:border-blue-500 transition-all placeholder:text-gray-400"
                        placeholder="https://example.com"
                    />
                </div>

                <div className="w-px h-5 bg-gray-200 dark:bg-gray-700"></div>


                {/* Theme Toggle */}
                <button
                    onClick={() => store.toggleDarkMode()}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors text-gray-600 dark:text-gray-300"
                >
                    {theme ? <Sun size={18} /> : <Moon size={18} />}
                </button>

                {/* Settings Toggle */}
                <button
                    onClick={() => setShowSettings(!showSettings)}
                    className={`p-2 rounded-full transition-all ${showSettings ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300' : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300'}`}
                >
                    <Settings size={18} />
                </button>
            </div>
        </div>
    );
};

export default Toolbar;
