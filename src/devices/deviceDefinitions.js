export const devices = {
    // Library Supported Devices
    'iphone-x': {
        name: 'iPhone X',
        width: 375,
        height: 812,
        pixelRatio: 3.0,
        type: 'ios',
    },
    'iphone-8': {
        name: 'iPhone 8',
        width: 375,
        height: 667,
        pixelRatio: 2.0,
        type: 'ios',
    },
    'galaxy-note-8': {
        name: 'Samsung Galaxy Note 8',
        width: 412, // Adjusted for library frame
        height: 846,
        pixelRatio: 3.5,
        type: 'android',
    },

    // Custom CSS Supported Devices (Hybrid)
    'pixel-7': {
        name: 'Pixel 7 Pro',
        width: 412,
        height: 892,
        pixelRatio: 3.5,
        type: 'android',
        frameClass: 'rounded-[28px] bg-[#3c4043] border-[4px] border-[#5f6368] shadow-xl',
        screenClass: 'rounded-[24px]',
        punchHole: { size: 14, x: 206, y: 24 }, // Center punch hole
    },
    'ipad-mini': {
        name: 'iPad Mini',
        width: 768,
        height: 1024,
        pixelRatio: 2.0,
        type: 'tablet',
    },
    'macbook-pro': {
        name: 'MacBook Pro',
        width: 1280, // Approximate for library frame
        height: 800,
        pixelRatio: 2.0,
        type: 'desktop',
    },
};
