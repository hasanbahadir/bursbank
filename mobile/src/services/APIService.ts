import axios, { AxiosInstance, AxiosResponse } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'http://10.0.2.2:8001'; // Android emulator için
// const API_BASE_URL = 'http://localhost:8001'; // iOS simulator için

export interface LoginRequest {
  card_uid: string;
  phone_number: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  otp_sent?: boolean;
  student_id?: string;
}

export interface VerifyOTPRequest {
  student_id: string;
  otp_code: string;
}

export interface VerifyOTPResponse {
  success: boolean;
  message: string;
  access_token?: string;
  student_info?: {
    id: string;
    name: string;
    surname: string;
    phone_number: string;
    student_number: string;
    university: string;
    department: string;
  };
}

export interface StudentBalance {
  balance: number;
  last_updated: string;
}

export interface Transaction {
  id: string;
  amount: number;
  transaction_type: 'LOAD' | 'SPEND';
  description: string;
  created_at: string;
  merchant_name?: string;
}

class APIService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.api.interceptors.request.use(
      async (config) => {
        const token = await this.getStoredToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          // Token expired, clear stored token
          await this.clearStoredToken();
        }
        return Promise.reject(error);
      }
    );
  }

  // Token management with AsyncStorage
  private async getStoredToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem('access_token');
    } catch (error) {
      console.error('Error getting stored token:', error);
      return null;
    }
  }

  private async setStoredToken(token: string): Promise<void> {
    try {
      await AsyncStorage.setItem('access_token', token);
    } catch (error) {
      console.error('Error storing token:', error);
    }
  }

  private async clearStoredToken(): Promise<void> {
    try {
      await AsyncStorage.removeItem('access_token');
    } catch (error) {
      console.error('Error clearing token:', error);
    }
  }

  // Auth methods
  async login(request: LoginRequest): Promise<LoginResponse> {
    try {
      console.log('Sending login request:', request);
      const response: AxiosResponse<LoginResponse> = await this.api.post('/api/students/login', request);
      console.log('Login response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Login error:', error);
      throw this.handleError(error);
    }
  }

  async verifyOTP(request: VerifyOTPRequest): Promise<VerifyOTPResponse> {
    try {
      console.log('Sending OTP verification request:', request);
      const response: AxiosResponse<VerifyOTPResponse> = await this.api.post('/api/students/verify-otp', request);
      
      if (response.data.success && response.data.access_token) {
        await this.setStoredToken(response.data.access_token);
      }
      
      console.log('OTP verification response:', response.data);
      return response.data;
    } catch (error) {
      console.error('OTP verification error:', error);
      throw this.handleError(error);
    }
  }

  async getStudentBalance(): Promise<StudentBalance> {
    try {
      const response: AxiosResponse<StudentBalance> = await this.api.get('/api/students/balance');
      return response.data;
    } catch (error) {
      console.error('Get balance error:', error);
      throw this.handleError(error);
    }
  }

  async getTransactionHistory(): Promise<Transaction[]> {
    try {
      const response: AxiosResponse<Transaction[]> = await this.api.get('/api/students/transactions');
      return response.data;
    } catch (error) {
      console.error('Get transactions error:', error);
      throw this.handleError(error);
    }
  }

  async logout(): Promise<void> {
    try {
      await this.clearStoredToken();
      console.log('User logged out successfully');
    } catch (error) {
      console.error('Logout error:', error);
    }
  }

  async isAuthenticated(): Promise<boolean> {
    const token = await this.getStoredToken();
    return token !== null;
  }

  private handleError(error: any): Error {
    if (error.response) {
      // Server responded with error status
      const message = error.response.data?.message || error.response.data?.detail || 'Server error occurred';
      return new Error(`API Error: ${message}`);
    } else if (error.request) {
      // Request was made but no response received
      return new Error('Network error: Unable to reach server');
    } else {
      // Something else happened
      return new Error(`Request error: ${error.message}`);
    }
  }

  // Health check
  async checkHealth(): Promise<boolean> {
    try {
      const response = await this.api.get('/health');
      return response.status === 200;
    } catch (error) {
      console.error('Health check failed:', error);
      return false;
    }
  }
}

export const apiService = new APIService();