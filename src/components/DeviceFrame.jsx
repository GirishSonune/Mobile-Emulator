import React from 'react';
import { devices } from '../devices/deviceDefinitions';

const DeviceFrame = ({ device = 'iphone-13-pro-max', children, orientation = 'portrait' }) => {
    const deviceInfo = devices[device] || devices['iphone-13-pro-max'];
    const isLandscape = orientation === 'landscape';

    // In landscape, we swap dimensions
    const displayWidth = isLandscape ? deviceInfo.height : deviceInfo.width;
    const displayHeight = isLandscape ? deviceInfo.width : deviceInfo.height;

    // Safe area handling for landscape (simplified rotation)
    // const safeAreaTop = isLandscape ? deviceInfo.safeAreas.left : deviceInfo.safeAreas.top; // Unused

    // Dynamic Frame Style
    const frameStyle = {
        width: displayWidth + (device.includes('macbook') ? 32 : 28) + 'px', // Add bezel sizes
        height: displayHeight + (device.includes('macbook') ? 40 : 28) + 'px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
    };

    return (
        <div
            className={`relative select-none transition-all duration-500 ease-in-out ${deviceInfo.frameClass}`}
            style={frameStyle}
        >
            {/* Notch / Camera overlays - Logic needs to rotate with the device if it's physically part of screen, 
          but usually frames just rotate content. Here we simulate physical rotation of the device. */}

            {!isLandscape && deviceInfo.notch && (
                <div
                    className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-black z-20 transition-all duration-300 pointer-events-none"
                    style={{
                        width: deviceInfo.notch.width,
                        height: deviceInfo.notch.height,
                        borderBottomLeftRadius: deviceInfo.notch.radius,
                        borderBottomRightRadius: deviceInfo.notch.radius
                    }}
                ></div>
            )}

            {/* Landscape Notch simulation (simplified, usually stays on side) */}
            {isLandscape && deviceInfo.notch && (
                <div
                    className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-black z-20 transition-all duration-300 pointer-events-none"
                    style={{
                        height: deviceInfo.notch.width,
                        width: deviceInfo.notch.height,
                        borderTopRightRadius: deviceInfo.notch.radius,
                        borderBottomRightRadius: deviceInfo.notch.radius
                    }}
                ></div>
            )}

            {/* Punch Hole */}
            {deviceInfo.punchHole && (
                <div
                    className="absolute bg-black rounded-full z-20 pointer-events-none"
                    style={{
                        width: deviceInfo.punchHole.size,
                        height: deviceInfo.punchHole.size,
                        left: isLandscape ? deviceInfo.punchHole.y : deviceInfo.punchHole.x,
                        top: isLandscape ? deviceInfo.height - deviceInfo.punchHole.x : deviceInfo.punchHole.y, // Rough logic
                    }}
                ></div>
            )}

            {/* MacBook Base (Visual flair only) */}
            {deviceInfo.name.includes('MacBook') && (
                <div className="absolute bottom-[-32px] left-1/2 transform -translate-x-1/2 w-[140%] h-[12px] bg-gray-700 rounded-b-xl shadow-xl"></div>
            )}

            {/* Screen Area */}
            <div
                className={`relative w-full h-full bg-white dark:bg-black transition-all duration-500 overflow-hidden ${deviceInfo.screenClass}`}
            >
                {/* Safe Area Indicators - Optional Debug Visualization */}
                {/* <div className="absolute inset-0 border-blue-500/30 border-2 pointer-events-none" 
               style={{ 
                   marginTop: safeAreaTop,
                   marginBottom: deviceInfo.safeAreas.bottom 
               }}>
          </div> */}

                {children}
            </div>
        </div>
    );
};

export default DeviceFrame;
// export { devices }; // Removed, now imported
