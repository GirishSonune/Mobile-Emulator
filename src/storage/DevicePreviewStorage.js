/**
 * DevicePreviewStorage - Abstract storage interface for persisting preferences
 * Similar to Flutter's DevicePreviewStorage
 */

export class DevicePreviewStorage {
  /**
   * Save the given data to storage
   */
  async save(_data) {
    throw new Error('save() must be implemented');
  }

  /**
   * Load data from storage
   */
  async load() {
    throw new Error('load() must be implemented');
  }

  /**
   * Clear all stored data
   */
  async clear() {
    throw new Error('clear() must be implemented');
  }
}

/**
 * NoDevicePreviewStorage - Storage that keeps preferences only in memory
 * All preferences are reset on each fresh start
 */
export class NoDevicePreviewStorage extends DevicePreviewStorage {
  async save(_data) {
    return Promise.resolve();
  }

  async load() {
    return Promise.resolve(null);
  }

  async clear() {
    return Promise.resolve();
  }
}

/**
 * LocalStorageDevicePreviewStorage - Storage using browser localStorage
 * Equivalent to Flutter's PreferencesDevicePreviewStorage
 */
export class LocalStorageDevicePreviewStorage extends DevicePreviewStorage {
  constructor(preferenceKey = 'device_preview_data') {
    super();
    this.preferenceKey = preferenceKey;
  }

  async save(data) {
    try {
      const json = data.toJSON ? data.toJSON() : data;
      localStorage.setItem(this.preferenceKey, JSON.stringify(json));
      return Promise.resolve();
    } catch (error) {
      console.error('[device_preview] Error saving data:', error);
      return Promise.reject(error);
    }
  }

  async load() {
    try {
      const json = localStorage.getItem(this.preferenceKey);
      if (!json) {
        return Promise.resolve(null);
      }
      const data = JSON.parse(json);
      return Promise.resolve(data);
    } catch (error) {
      console.error('[device_preview] Error loading data:', error);
      return Promise.resolve(null);
    }
  }

  async clear() {
    try {
      localStorage.removeItem(this.preferenceKey);
      return Promise.resolve();
    } catch (error) {
      console.error('[device_preview] Error clearing data:', error);
      return Promise.reject(error);
    }
  }
}

/**
 * SessionStorageDevicePreviewStorage - Storage using browser sessionStorage
 * Persists only for the current browser session
 */
export class SessionStorageDevicePreviewStorage extends DevicePreviewStorage {
  constructor(preferenceKey = 'device_preview_data') {
    super();
    this.preferenceKey = preferenceKey;
  }

  async save(data) {
    try {
      const json = data.toJSON ? data.toJSON() : data;
      sessionStorage.setItem(this.preferenceKey, JSON.stringify(json));
      return Promise.resolve();
    } catch (error) {
      console.error('[device_preview] Error saving data:', error);
      return Promise.reject(error);
    }
  }

  async load() {
    try {
      const json = sessionStorage.getItem(this.preferenceKey);
      if (!json) {
        return Promise.resolve(null);
      }
      const data = JSON.parse(json);
      return Promise.resolve(data);
    } catch (error) {
      console.error('[device_preview] Error loading data:', error);
      return Promise.resolve(null);
    }
  }

  async clear() {
    try {
      sessionStorage.removeItem(this.preferenceKey);
      return Promise.resolve();
    } catch (error) {
      console.error('[device_preview] Error clearing data:', error);
      return Promise.reject(error);
    }
  }
}

/**
 * IndexedDBDevicePreviewStorage - Storage using browser IndexedDB
 * More robust for larger data storage
 */
export class IndexedDBDevicePreviewStorage extends DevicePreviewStorage {
  constructor(preferenceKey = 'device_preview_data', dbName = 'DevicePreviewDB') {
    super();
    this.preferenceKey = preferenceKey;
    this.dbName = dbName;
    this.storeName = 'settings';
    this.db = null;
  }

  async initDB() {
    if (this.db) return this.db;

    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, 1);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve(this.db);
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(this.storeName)) {
          db.createObjectStore(this.storeName);
        }
      };
    });
  }

  async save(data) {
    try {
      const db = await this.initDB();
      const json = data.toJSON ? data.toJSON() : data;

      return new Promise((resolve, reject) => {
        const transaction = db.transaction([this.storeName], 'readwrite');
        const store = transaction.objectStore(this.storeName);
        const request = store.put(json, this.preferenceKey);

        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve();
      });
    } catch (error) {
      console.error('[device_preview] Error saving data to IndexedDB:', error);
      return Promise.reject(error);
    }
  }

  async load() {
    try {
      const db = await this.initDB();

      return new Promise((resolve, reject) => {
        const transaction = db.transaction([this.storeName], 'readonly');
        const store = transaction.objectStore(this.storeName);
        const request = store.get(this.preferenceKey);

        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve(request.result || null);
      });
    } catch (error) {
      console.error('[device_preview] Error loading data from IndexedDB:', error);
      return Promise.resolve(null);
    }
  }

  async clear() {
    try {
      const db = await this.initDB();

      return new Promise((resolve, reject) => {
        const transaction = db.transaction([this.storeName], 'readwrite');
        const store = transaction.objectStore(this.storeName);
        const request = store.delete(this.preferenceKey);

        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve();
      });
    } catch (error) {
      console.error('[device_preview] Error clearing data from IndexedDB:', error);
      return Promise.reject(error);
    }
  }
}
