import React from 'react';
import { DeviceFrameset } from 'react-device-frameset';
import { devices } from '../devices/deviceDefinitions';
import '../styles/marvel-devices.min.css';
import '../styles/device-emulator.min.css';

const DeviceFrame = ({ device = 'iphone-x', children, orientation = 'portrait' }) => {

    // Check if we should use the custom frame (e.g. Pixel 7) or the library frame
    const needsCustomFrame = device === 'pixel-7';
    const deviceInfo = devices[device] || devices['iphone-x'];
    const isLandscape = orientation === 'landscape';

    // --- Custom Frame Logic (for Pixel 7) ---
    if (needsCustomFrame) {
        const displayWidth = isLandscape ? deviceInfo.height : deviceInfo.width;
        const displayHeight = isLandscape ? deviceInfo.width : deviceInfo.height;

        const frameStyle = {
            width: displayWidth + 28 + 'px',
            height: displayHeight + 28 + 'px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        };

        return (
            <div
                className={`relative select-none transition-all duration-500 ease-in-out ${deviceInfo.frameClass}`}
                style={frameStyle}
            >
                {/* Punch Hole for Pixel 7 */}
                {deviceInfo.punchHole && (
                    <div
                        className="absolute bg-black rounded-full z-20 pointer-events-none"
                        style={{
                            width: deviceInfo.punchHole.size,
                            height: deviceInfo.punchHole.size,
                            left: isLandscape ? deviceInfo.punchHole.y : deviceInfo.punchHole.x,
                            top: isLandscape ? deviceInfo.height - deviceInfo.punchHole.x : deviceInfo.punchHole.y,
                        }}
                    ></div>
                )}

                <div className={`relative w-full h-full bg-white dark:bg-black transition-all duration-500 overflow-hidden ${deviceInfo.screenClass}`}>
                    {children}
                </div>
            </div>
        );
    }

    // --- Library Frame Logic (for everything else) ---
    // Map internal IDs to library names
    const getDeviceName = (id) => {
        const mapping = {
            'iphone-x': 'iPhone X',
            'iphone-8': 'iPhone 8',
            'galaxy-note-8': 'Galaxy Note 8',
            'ipad-mini': 'iPad Mini', // Library name guess, might need adjustment or fallback
            'macbook-pro': 'MacBook Pro',
        };
        return mapping[id] || 'iPhone X';
    };

    const deviceName = getDeviceName(device);

    return (
        <div className="flex items-center justify-center transition-all duration-500">
            <DeviceFrameset device={deviceName} landscape={isLandscape}>
                {children}
            </DeviceFrameset>
        </div>
    );
};

export default DeviceFrame;
