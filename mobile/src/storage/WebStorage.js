// Web polyfill for AsyncStorage
class WebStorage {
  async getItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.error('WebStorage getItem error:', error);
      return null;
    }
  }

  async setItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.error('WebStorage setItem error:', error);
    }
  }

  async removeItem(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('WebStorage removeItem error:', error);
    }
  }

  async clear() {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('WebStorage clear error:', error);
    }
  }

  async getAllKeys() {
    try {
      return Object.keys(localStorage);
    } catch (error) {
      console.error('WebStorage getAllKeys error:', error);
      return [];
    }
  }
}

export default new WebStorage();