/**
 * EventTranslator - Pointer Event Coordinate Translation
 * 
 * Translates pointer events from screen coordinates to device coordinates.
 * Handles orientation transformations and scale calculations.
 */

/**
 * Translates pointer events for device preview
 * 
 * Usage:
 * ```js
 * const translator = new EventTranslator(device, orientation);
 * const translated = translator.translatePointerEvent(event);
 * ```
 */
export class EventTranslator {
  constructor(device, orientation = 'portrait') {
    this.device = device;
    this.orientation = orientation;
    this._updateTransforms();
  }

  /**
   * Update transformation matrices and rects
   */
  _updateTransforms() {
    // Global transform (frame position and scale)
    this.globalTransform = this._calculateGlobalTransform();

    // Screen destination rect (safe area bounds)
    this.screenDestinationRect = this._calculateScreenDestinationRect();

    // Screen translate (offset from frame to screen)
    this.screenTranslate = this._calculateScreenTranslate();

    // Screen scale (frame size to screen size ratio)
    this.screenScale = this._calculateScreenScale();
  }

  /**
   * Translate a pointer event from global to device coordinates
   * 
   * @param {PointerEvent|MouseEvent|TouchEvent} event
   * @returns {Object} Translated event with deviceX, deviceY, globalX, globalY
   */
  translatePointerEvent(event) {
    const clientX = event.clientX || (event.touches && event.touches[0]?.clientX) || 0;
    const clientY = event.clientY || (event.touches && event.touches[0]?.clientY) || 0;

    // Get the global position (from global coordinates)
    const globalPos = {
      x: clientX,
      y: clientY,
    };

    // Get position relative to screen destination rect
    const screenRect = this.screenDestinationRect;
    const relativePos = {
      x: globalPos.x - screenRect.x,
      y: globalPos.y - screenRect.y,
    };

    // Scale to device coordinates
    const devicePos = {
      x: relativePos.x / this.globalTransform.scaleX,
      y: relativePos.y / this.globalTransform.scaleY,
    };

    // Apply screen translate
    const translatedPos = {
      x: devicePos.x + this.screenTranslate.x,
      y: devicePos.y + this.screenTranslate.y,
    };

    // Check if event is within device bounds
    const isWithinBounds = this._isWithinScreenBounds(translatedPos);

    return {
      ...event,
      globalX: globalPos.x,
      globalY: globalPos.y,
      deviceX: translatedPos.x,
      deviceY: translatedPos.y,
      screenX: relativePos.x,
      screenY: relativePos.y,
      isWithinBounds,
      timestamp: event.timeStamp || Date.now(),
    };
  }

  /**
   * Translate multiple touch events (for multi-touch support)
   */
  translateTouchEvent(touchEvent) {
    const touches = [];
    const changedTouches = [];

    if (touchEvent.touches) {
      for (let i = 0; i < touchEvent.touches.length; i++) {
        const touch = touchEvent.touches[i];
        touches.push(this._translateTouch(touch));
      }
    }

    if (touchEvent.changedTouches) {
      for (let i = 0; i < touchEvent.changedTouches.length; i++) {
        const touch = touchEvent.changedTouches[i];
        changedTouches.push(this._translateTouch(touch));
      }
    }

    return {
      ...touchEvent,
      touches: touches,
      changedTouches: changedTouches,
    };
  }

  /**
   * Translate a single touch point
   */
  _translateTouch(touch) {
    const translated = this.translatePointerEvent({
      clientX: touch.clientX,
      clientY: touch.clientY,
      timeStamp: touch.timeStamp,
    });

    return {
      ...touch,
      deviceX: translated.deviceX,
      deviceY: translated.deviceY,
      clientX: translated.deviceX,
      clientY: translated.deviceY,
    };
  }

  /**
   * Check if point is within screen bounds
   */
  _isWithinScreenBounds(point) {
    const screenSize = this.device.screenSize;
    return (
      point.x >= 0 &&
      point.x <= screenSize.width &&
      point.y >= 0 &&
      point.y <= screenSize.height
    );
  }

  /**
   * Calculate global transform (position and scale of frame)
   * 
   * This calculates how the frame is positioned and scaled in the viewport
   */
  _calculateGlobalTransform() {
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    const frameSize = this.orientation === 'portrait'
      ? {
        width: this.device.frameSize.width,
        height: this.device.frameSize.height,
      }
      : {
        width: this.device.frameSize.height,
        height: this.device.frameSize.width,
      };

    // Add padding around frame
    const padding = 10;
    const availableWidth = windowWidth - padding * 2;
    const availableHeight = windowHeight - padding * 2;

    // Calculate scale to fit frame
    const scaleX = availableWidth / frameSize.width;
    const scaleY = availableHeight / frameSize.height;
    const scale = Math.min(scaleX, scaleY, 1); // Don't scale up

    // Center the frame
    const x = (windowWidth - frameSize.width * scale) / 2;
    const y = (windowHeight - frameSize.height * scale) / 2;

    return {
      x,
      y,
      scaleX: scale,
      scaleY: scale,
      scale,
    };
  }

  /**
   * Calculate the screen destination rect (where content appears on frame)
   */
  _calculateScreenDestinationRect() {
    // const frameSize = this.orientation === 'portrait'
    //   ? {
    //       width: this.device.frameSize.width,
    //       height: this.device.frameSize.height,
    //     }
    //   : {
    //       width: this.device.frameSize.height,
    //       height: this.device.frameSize.width,
    //     };

    const globalTransform = this.globalTransform;
    // const safeArea = this.device.safeArea; // Unused

    // Get screen bounds from device
    const screenBounds = this._getScreenBounds();

    // Apply scale
    // const scaleX = (frameSize.width * globalTransform.scaleX) / frameSize.width; // Unused
    // const scaleY = (frameSize.height * globalTransform.scaleY) / frameSize.height; // Unused

    // Calculate screen destination
    const x = globalTransform.x + screenBounds.x * globalTransform.scaleX;
    const y = globalTransform.y + screenBounds.y * globalTransform.scaleY;
    const width = screenBounds.width * globalTransform.scaleX;
    const height = screenBounds.height * globalTransform.scaleY;

    return {
      x,
      y,
      width,
      height,
    };
  }

  /**
   * Get screen bounds from device specification
   */
  _getScreenBounds() {
    // Extract from device frame (screen area within frame)
    const screenSize = this.device.screenSize;
    const safeArea = this.device.safeArea;

    return {
      x: safeArea.left,
      y: safeArea.top,
      width: screenSize.width,
      height: screenSize.height,
    };
  }

  /**
   * Calculate screen translate offset
   */
  _calculateScreenTranslate() {
    const safeArea = this.device.safeArea;
    return {
      x: safeArea.left,
      y: safeArea.top,
    };
  }

  /**
   * Calculate screen scale
   */
  _calculateScreenScale() {
    const screenSize = this.device.screenSize;
    const frameSize = this.device.frameSize;
    return screenSize.width / frameSize.width;
  }

  /**
   * Update device
   */
  updateDevice(device) {
    this.device = device;
    this._updateTransforms();
  }

  /**
   * Update orientation
   */
  updateOrientation(orientation) {
    this.orientation = orientation;
    this._updateTransforms();
  }

  /**
   * Get transform matrix as CSS string
   */
  getTransformCSS() {
    const t = this.globalTransform;
    return `translate(${t.x}px, ${t.y}px) scale(${t.scaleX}, ${t.scaleY})`;
  }

  /**
   * Get transform matrix as object
   */
  getTransformMatrix() {
    const t = this.globalTransform;
    return [
      [t.scaleX, 0, 0, t.x],
      [0, t.scaleY, 0, t.y],
      [0, 0, 1, 0],
      [0, 0, 0, 1],
    ];
  }
}

/**
 * Coordinate transformation utilities
 */
export class CoordinateTransform {
  /**
   * Transform point from screen space to device space
   */
  static screenToDevice(point, device, orientation) {
    const translator = new EventTranslator(device, orientation);
    const transformed = translator.translatePointerEvent({
      clientX: point.x,
      clientY: point.y,
    });
    return {
      x: transformed.deviceX,
      y: transformed.deviceY,
    };
  }

  /**
   * Transform point from device space to screen space
   */
  static deviceToScreen(point, device, orientation) {
    const translator = new EventTranslator(device, orientation);

    // Reverse transformation
    const safeArea = device.safeArea;
    const globalTransform = translator.globalTransform;
    const screenRect = translator.screenDestinationRect;

    const x = screenRect.x + (point.x - safeArea.left) * globalTransform.scaleX;
    const y = screenRect.y + (point.y - safeArea.top) * globalTransform.scaleY;

    return { x, y };
  }

  /**
   * Calculate distance between two points
   */
  static distance(p1, p2) {
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  /**
   * Rotate point around origin
   */
  static rotatePoint(point, origin, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const x = point.x - origin.x;
    const y = point.y - origin.y;

    return {
      x: origin.x + (x * cos - y * sin),
      y: origin.y + (x * sin + y * cos),
    };
  }
}

export default EventTranslator;
