import {Platform} from 'react-native';

export interface NFCCardData {
  cardUID: string;
  isValid: boolean;
  error?: string;
}

class NFCService {
  private isInitialized = false;

  async init(): Promise<boolean> {
    try {
      // Mock initialization - always return true for development
      this.isInitialized = true;
      console.log('NFC service initialized (mock mode)');
      return true;
    } catch (error) {
      console.error('Failed to initialize NFC service:', error);
      return false;
    }
  }

  async isEnabled(): Promise<boolean> {
    try {
      // Mock - assume NFC is always enabled for development
      return true;
    } catch (error) {
      console.error('Failed to check NFC status:', error);
      return false;
    }
  }

  async requestPermissions(): Promise<boolean> {
    try {
      // Mock - assume permissions are granted for development
      return true;
    } catch (error) {
      console.error('Failed to request NFC permissions:', error);
      return false;
    }
  }

  async readCard(): Promise<NFCCardData> {
    if (!this.isInitialized) {
      await this.init();
    }

    try {
      console.log('Starting NFC card reading (mock mode)...');

      // Simulate NFC reading delay
      await new Promise<void>(resolve => setTimeout(() => resolve(), 2000));

      // Generate a mock card UID for testing
      const timestamp = Date.now().toString(16).toUpperCase();
      const cardUID = `MOCK_${timestamp}`;
      
      console.log('Mock Card UID:', cardUID);

      return {
        cardUID,
        isValid: true,
      };
    } catch (error) {
      console.error('NFC Read Error:', error);
      return {
        cardUID: '',
        isValid: false,
        error: error instanceof Error ? error.message : 'Unknown NFC error',
      };
    }
  }

  async stopReading(): Promise<void> {
    try {
      console.log('NFC scanning stopped (mock mode)');
    } catch (error) {
      console.error('Failed to stop NFC reading:', error);
    }
  }

  async cleanup(): Promise<void> {
    try {
      this.isInitialized = false;
      console.log('NFC service cleaned up (mock mode)');
    } catch (error) {
      console.error('Failed to cleanup NFC service:', error);
    }
  }

  // Generate mock card UIDs for testing different scenarios
  generateMockCardUID(type: 'student' | 'invalid' | 'random' = 'random'): string {
    const timestamp = Date.now();
    
    switch (type) {
      case 'student':
        return `STU_${timestamp.toString(16).toUpperCase()}`;
      case 'invalid':
        return `INV_${timestamp.toString(16).toUpperCase()}`;
      default:
        return `MOCK_${timestamp.toString(16).toUpperCase()}`;
    }
  }
}

export const nfcService = new NFCService();