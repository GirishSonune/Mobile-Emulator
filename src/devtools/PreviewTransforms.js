/**
 * PreviewTransforms - Transformation Utilities for Device Frame Rendering
 * 
 * Mirrors Flutter's PreviewTransforms for calculating frame positioning,
 * scaling, and coordinate transformations.
 * 
 * Key concepts:
 * - globalDestinationRect: Position and size of frame in viewport
 * - globalTransform: Matrix transform for frame (translate + scale)
 * - screenDestinationRect: Position and size of screen area within frame
 * - screenScale: Scale factor from frame size to screen size
 */

/**
 * Transformation calculations for device frame rendering
 */
export class PreviewTransforms {
  /**
   * Calculate global destination rect (frame position in viewport)
   * 
   * @param {DeviceInfo} device
   * @param {string} orientation - 'portrait' or 'landscape'
   * @returns {Object} { x, y, width, height }
   */
  static globalDestinationRect(device, orientation) {
    const window = {
      width: globalThis.innerWidth || 1024,
      height: globalThis.innerHeight || 768,
      pixelRatio: globalThis.devicePixelRatio || 1,
    };

    // Calculate output padding (safe area + margins)
    const outputPadding = {
      top: (device.safeArea.top / device.pixelRatio) + 10,
      right: (device.safeArea.right / device.pixelRatio) + 10,
      bottom: (device.safeArea.bottom / device.pixelRatio) + 10,
      left: (device.safeArea.left / device.pixelRatio) + 10,
    };

    const outputPaddingH = outputPadding.left + outputPadding.right;
    const outputPaddingV = outputPadding.top + outputPadding.bottom;

    const output = {
      width: window.width - outputPaddingH,
      height: window.height - outputPaddingV,
    };

    // Get frame size (accounting for orientation)
    const frameSize = orientation === 'portrait'
      ? {
          width: device.frameSize.width,
          height: device.frameSize.height,
        }
      : {
          width: device.frameSize.height,
          height: device.frameSize.width,
        };

    // Calculate fit (BoxFit.contain equivalent)
    const sizes = this._applyBoxFit('contain', frameSize, output);
    
    // Center frame in available space
    const x = outputPadding.left + (output.width - sizes.width) / 2;
    const y = outputPadding.top + (output.height - sizes.height) / 2;

    return {
      x,
      y,
      width: sizes.width,
      height: sizes.height,
    };
  }

  /**
   * Calculate global transform matrix (translate + scale)
   * 
   * @param {DeviceInfo} device
   * @param {string} orientation
   * @returns {Object} Transform matrix { translateX, translateY, scaleX, scaleY }
   */
  static globalTransform(device, orientation) {
    const destRect = this.globalDestinationRect(device, orientation);
    const frameSize = orientation === 'portrait'
      ? device.frameSize
      : {
          width: device.frameSize.height,
          height: device.frameSize.width,
        };

    const scaleX = destRect.width / frameSize.width;
    const scaleY = destRect.height / frameSize.height;

    return {
      translateX: destRect.x,
      translateY: destRect.y,
      scaleX,
      scaleY,
      matrix: [
        scaleX, 0, 0, destRect.x,
        0, scaleY, 0, destRect.y,
        0, 0, 1, 0,
        0, 0, 0, 1,
      ],
    };
  }

  /**
   * Calculate global scale factors
   * 
   * @param {DeviceInfo} device
   * @returns {Object} { scaleX, scaleY }
   */
  static globalScale(device) {
    const window = {
      width: (globalThis.innerWidth || 1024) * (globalThis.devicePixelRatio || 1),
      height: (globalThis.innerHeight || 768) * (globalThis.devicePixelRatio || 1),
    };

    const frameSize = {
      width: device.frameSize.width * device.pixelRatio,
      height: device.frameSize.height * device.pixelRatio,
    };

    const output = {
      width: window.width,
      height: window.height,
    };

    const sizes = this._applyBoxFit('contain', frameSize, output);
    const scaleX = sizes.width / frameSize.width;
    const scaleY = sizes.height / frameSize.height;

    return { scaleX, scaleY };
  }

  /**
   * Calculate screen translate offset
   * 
   * @param {DeviceInfo} device
   * @param {boolean} inverted
   * @returns {Object} { x, y }
   */
  static screenTranslate(device, inverted = false) {
    const screenOffset = {
      x: device.safeArea.left,
      y: device.safeArea.top,
    };

    return {
      x: screenOffset.x * (inverted ? -1 : 1),
      y: screenOffset.y * (inverted ? -1 : 1),
    };
  }

  /**
   * Calculate screen translate transform matrix
   * 
   * @param {DeviceInfo} device
   * @param {boolean} inverted
   * @returns {Object} Transform matrix
   */
  static screenTranslateTransform(device, inverted = false) {
    const translate = this.screenTranslate(device, inverted);
    return {
      translateX: translate.x,
      translateY: translate.y,
      matrix: [
        1, 0, 0, translate.x,
        0, 1, 0, translate.y,
        0, 0, 1, 0,
        0, 0, 0, 1,
      ],
    };
  }

  /**
   * Calculate screen destination rect (safe area in viewport space)
   * 
   * @param {DeviceInfo} device
   * @param {string} orientation
   * @returns {Object} { x, y, width, height }
   */
  static screenDestinationRect(device, orientation) {
    const destRect = this.globalDestinationRect(device, orientation);
    const frameSize = orientation === 'portrait'
      ? device.frameSize
      : {
          width: device.frameSize.height,
          height: device.frameSize.width,
        };

    const scaleX = destRect.width / frameSize.width;
    const scaleY = destRect.height / frameSize.height;

    // Get screen bounds from device
    let screenBounds = {
      x: device.safeArea.left,
      y: device.safeArea.top,
      width: device.screenSize.width,
      height: device.screenSize.height,
    };

    // Adjust for landscape orientation
    if (orientation === 'landscape') {
      screenBounds = {
        x: device.frameSize.height - screenBounds.y - screenBounds.height,
        y: screenBounds.x,
        width: screenBounds.height,
        height: screenBounds.width,
      };
    }

    return {
      x: destRect.x + screenBounds.x * scaleX,
      y: destRect.y + screenBounds.y * scaleY,
      width: screenBounds.width * scaleX,
      height: screenBounds.height * scaleY,
    };
  }

  /**
   * Calculate screen scale factor
   * 
   * @param {DeviceInfo} device
   * @returns {number}
   */
  static screenScale(device) {
    return device.frameSize.width / device.screenSize.width;
  }

  /**
   * Calculate screen scale transform matrix
   * 
   * @param {DeviceInfo} device
   * @returns {Object} Transform matrix
   */
  static screenScaleTransform(device) {
    const scale = this.screenScale(device);
    return {
      scale,
      matrix: [
        scale, 0, 0, 0,
        0, scale, 0, 0,
        0, 0, 1, 0,
        0, 0, 0, 1,
      ],
    };
  }

  /**
   * Combine multiple transforms
   * 
   * @param {...Object} transforms
   * @returns {Object} Combined transform
   */
  static combineTransforms(...transforms) {
    let matrix = [
      1, 0, 0, 0,
      0, 1, 0, 0,
      0, 0, 1, 0,
      0, 0, 0, 1,
    ];

    let combinedTranslateX = 0;
    let combinedTranslateY = 0;
    let combinedScaleX = 1;
    let combinedScaleY = 1;

    for (const transform of transforms) {
      if (transform.matrix) {
        matrix = this._multiplyMatrices(matrix, transform.matrix);
      }
      if (transform.translateX !== undefined) {
        combinedTranslateX += transform.translateX;
      }
      if (transform.translateY !== undefined) {
        combinedTranslateY += transform.translateY;
      }
      if (transform.scaleX !== undefined) {
        combinedScaleX *= transform.scaleX;
      }
      if (transform.scaleY !== undefined) {
        combinedScaleY *= transform.scaleY;
      }
    }

    return {
      translateX: combinedTranslateX,
      translateY: combinedTranslateY,
      scaleX: combinedScaleX,
      scaleY: combinedScaleY,
      matrix,
    };
  }

  /**
   * Apply BoxFit algorithm (Flutter equivalent)
   * 
   * @param {string} fit - 'contain', 'cover', 'fill', 'fitWidth', 'fitHeight'
   * @param {Object} source - Source size { width, height }
   * @param {Object} target - Target size { width, height }
   * @returns {Object} { width, height }
   */
  static _applyBoxFit(fit, source, target) {
    const sourceAspect = source.width / source.height;
    const targetAspect = target.width / target.height;

    switch (fit) {
      case 'contain':
        if (sourceAspect > targetAspect) {
          // Source wider
          return {
            width: target.width,
            height: target.width / sourceAspect,
          };
        } else {
          // Source taller
          return {
            width: target.height * sourceAspect,
            height: target.height,
          };
        }

      case 'cover':
        if (sourceAspect < targetAspect) {
          // Source narrower
          return {
            width: target.width,
            height: target.width / sourceAspect,
          };
        } else {
          // Source wider
          return {
            width: target.height * sourceAspect,
            height: target.height,
          };
        }

      case 'fill':
        return {
          width: target.width,
          height: target.height,
        };

      case 'fitWidth':
        return {
          width: target.width,
          height: target.width / sourceAspect,
        };

      case 'fitHeight':
        return {
          width: target.height * sourceAspect,
          height: target.height,
        };

      default:
        return source;
    }
  }

  /**
   * Multiply two 4x4 matrices
   */
  static _multiplyMatrices(a, b) {
    const result = new Array(16).fill(0);

    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        for (let k = 0; k < 4; k++) {
          result[i * 4 + j] += a[i * 4 + k] * b[k * 4 + j];
        }
      }
    }

    return result;
  }

  /**
   * Get CSS transform string
   * 
   * @param {Object} transform
   * @returns {string}
   */
  static getTransformCSS(transform) {
    if (transform.matrix) {
      return `matrix3d(${transform.matrix.join(',')})`;
    }
    return `translate(${transform.translateX || 0}px, ${transform.translateY || 0}px) scale(${transform.scaleX || 1}, ${transform.scaleY || 1})`;
  }

  /**
   * Create rotation matrix for orientation
   * 
   * @param {string} orientation
   * @param {Object} pivot - Rotation pivot point { x, y }
   * @returns {Object} Transform matrix
   */
  static rotationTransform(orientation, pivot = { x: 0, y: 0 }) {
    if (orientation === 'landscape') {
      const angle = Math.PI / 2; // 90 degrees
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      return {
        matrix: [
          cos, -sin, 0, pivot.x * (1 - cos) + pivot.y * sin,
          sin, cos, 0, pivot.y * (1 - cos) - pivot.x * sin,
          0, 0, 1, 0,
          0, 0, 0, 1,
        ],
      };
    }

    // Identity matrix for portrait
    return {
      matrix: [
        1, 0, 0, 0,
        0, 1, 0, 0,
        0, 0, 1, 0,
        0, 0, 0, 1,
      ],
    };
  }
}

export default PreviewTransforms;
