import axios, { AxiosInstance, AxiosResponse } from 'axios';
import * as SecureStore from 'expo-secure-store';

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

export interface TransactionsResponse {
  transactions: Transaction[];
  total_count: number;
  page: number;
  page_size: number;
}

class APIService {
  private api: AxiosInstance;
  private accessToken: string | null = null;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.api.interceptors.request.use(
      async (config) => {
        if (!this.accessToken) {
          this.accessToken = await SecureStore.getItemAsync('access_token');
        }
        
        if (this.accessToken) {
          config.headers.Authorization = `Bearer ${this.accessToken}`;
        }
        
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor to handle auth errors
    this.api.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          // Token expired, clear stored data
          await this.logout();
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth methods
  async login(cardUID: string, phoneNumber: string): Promise<LoginResponse> {
    try {
      const response: AxiosResponse<LoginResponse> = await this.api.post('/auth/login', {
        card_uid: cardUID,
        phone_number: phoneNumber,
      });
      
      return response.data;
    } catch (error) {
      console.error('Login API Error:', error);
      throw this.handleError(error);
    }
  }

  async verifyOTP(studentId: string, otpCode: string): Promise<VerifyOTPResponse> {
    try {
      const response: AxiosResponse<VerifyOTPResponse> = await this.api.post('/auth/verify-otp', {
        student_id: studentId,
        otp_code: otpCode,
      });

      // Store access token if login successful
      if (response.data.success && response.data.access_token) {
        this.accessToken = response.data.access_token;
        await SecureStore.setItemAsync('access_token', response.data.access_token);
        
        // Store student info
        if (response.data.student_info) {
          await SecureStore.setItemAsync('student_info', JSON.stringify(response.data.student_info));
        }
      }

      return response.data;
    } catch (error) {
      console.error('Verify OTP API Error:', error);
      throw this.handleError(error);
    }
  }

  async logout(): Promise<void> {
    try {
      // Clear stored data
      await SecureStore.deleteItemAsync('access_token');
      await SecureStore.deleteItemAsync('student_info');
      this.accessToken = null;
    } catch (error) {
      console.error('Logout error:', error);
    }
  }

  // Student methods
  async getStudentBalance(): Promise<StudentBalance> {
    try {
      const response: AxiosResponse<StudentBalance> = await this.api.get('/students/balance');
      return response.data;
    } catch (error) {
      console.error('Get Balance API Error:', error);
      throw this.handleError(error);
    }
  }

  async getTransactions(page: number = 1, pageSize: number = 20): Promise<TransactionsResponse> {
    try {
      const response: AxiosResponse<TransactionsResponse> = await this.api.get('/transactions', {
        params: { page, page_size: pageSize },
      });
      return response.data;
    } catch (error) {
      console.error('Get Transactions API Error:', error);
      throw this.handleError(error);
    }
  }

  // Utility methods
  async isAuthenticated(): Promise<boolean> {
    try {
      const token = await SecureStore.getItemAsync('access_token');
      return !!token;
    } catch (error) {
      return false;
    }
  }

  async getStoredStudentInfo(): Promise<any | null> {
    try {
      const studentInfo = await SecureStore.getItemAsync('student_info');
      return studentInfo ? JSON.parse(studentInfo) : null;
    } catch (error) {
      return null;
    }
  }

  private handleError(error: any): Error {
    if (error.response) {
      // Server responded with error status
      const message = error.response.data?.message || error.response.data?.detail || 'Sunucu hatası';
      return new Error(message);
    } else if (error.request) {
      // Network error
      return new Error('İnternet bağlantısı kontrolü yapın');
    } else {
      // Other error
      return new Error('Beklenmeyen bir hata oluştu');
    }
  }

  // Health check
  async healthCheck(): Promise<boolean> {
    try {
      const response = await this.api.get('/health');
      return response.status === 200;
    } catch (error) {
      return false;
    }
  }
}

export const apiService = new APIService();