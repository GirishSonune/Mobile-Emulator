/**
 * Screenshot utility - Similar to Flutter's screenshot.dart
 * Handles taking and managing device preview screenshots
 */

export class DeviceScreenshot {
  constructor({ device, imageData, format = 'image/png' }) {
    this.device = device;
    this.imageData = imageData;
    this.format = format;
    this.timestamp = new Date();
  }

  /**
   * Get the image as a Blob
   */
  getBlob() {
    if (this.imageData instanceof Blob) {
      return this.imageData;
    }

    // If it's a canvas, convert to blob
    if (this.imageData instanceof HTMLCanvasElement) {
      return new Promise((resolve) => {
        this.imageData.toBlob((blob) => {
          resolve(blob);
        }, this.format);
      });
    }

    // If it's a data URL, convert to blob
    if (typeof this.imageData === 'string') {
      return fetch(this.imageData).then((res) => res.blob());
    }

    throw new Error('Invalid image data');
  }

  /**
   * Get the image as a data URL
   */
  async getDataURL() {
    if (typeof this.imageData === 'string') {
      return this.imageData;
    }

    if (this.imageData instanceof HTMLCanvasElement) {
      return this.imageData.toDataURL(this.format);
    }

    if (this.imageData instanceof Blob) {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.readAsDataURL(this.imageData);
      });
    }

    throw new Error('Invalid image data');
  }

  /**
   * Download the screenshot
   */
  async download(filename = null) {
    const dataUrl = await this.getDataURL();
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = filename || `device-preview-${this.device.name}-${this.timestamp.getTime()}.png`;
    link.click();
  }

  /**
   * Copy screenshot to clipboard
   */
  async copyToClipboard() {
    try {
      const blob = await this.getBlob();
      await navigator.clipboard.write([
        new ClipboardItem({
          [this.format]: blob,
        }),
      ]);
      return true;
    } catch (error) {
      console.error('Failed to copy screenshot to clipboard:', error);
      return false;
    }
  }

  /**
   * Get screenshot metadata
   */
  getMetadata() {
    return {
      device: this.device.name,
      deviceIdentifier: this.device.identifier,
      width: this.device.width,
      height: this.device.height,
      pixelRatio: this.device.pixelRatio,
      timestamp: this.timestamp.toISOString(),
      format: this.format,
    };
  }
}

/**
 * ScreenshotManager - Manages taking screenshots of the preview
 */
export class ScreenshotManager {
  constructor(containerRef, device) {
    this.containerRef = containerRef;
    this.device = device;
  }

  /**
   * Capture the current preview as a screenshot
   */
  async capture() {
    if (!this.containerRef || !this.containerRef.current) {
      throw new Error('Container reference is not available');
    }

    try {
      // Check if html2canvas is available
      if (!window.html2canvas) {
        throw new Error('html2canvas library is not loaded');
      }

      const canvas = await window.html2canvas(this.containerRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
      });

      return new DeviceScreenshot({
        device: this.device,
        imageData: canvas,
        format: 'image/png',
      });
    } catch (error) {
      console.error('Failed to capture screenshot:', error);
      throw error;
    }
  }

  /**
   * Capture using the Canvas API directly (for iframe content)
   */
  async captureIframe() {
    const iframe = this.containerRef.current?.querySelector('iframe');
    if (!iframe) {
      throw new Error('No iframe found in container');
    }

    try {
      // Note: This will only work if iframe is same-origin
      const iframeDocument = iframe.contentDocument || iframe.contentWindow.document;
      const iframeContent = iframeDocument.documentElement;

      if (!window.html2canvas) {
        throw new Error('html2canvas library is not loaded');
      }

      const canvas = await window.html2canvas(iframeContent, {
        scale: 2,
        logging: false,
        backgroundColor: '#ffffff',
      });

      return new DeviceScreenshot({
        device: this.device,
        imageData: canvas,
        format: 'image/png',
      });
    } catch (error) {
      console.error('Failed to capture iframe screenshot:', error);
      throw error;
    }
  }
}
