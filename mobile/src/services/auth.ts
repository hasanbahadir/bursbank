import { 
  signInWithEmailAndPassword, 
  signInWithPhoneNumber, 
  RecaptchaVerifier,
  ConfirmationResult,
  User
} from 'firebase/auth';
import { auth } from './firebase';

// Utility functions
export const formatTC = (tc: string): string => {
  // TC Kimlik formatı: 12345678901 -> 123 456 789 01
  const cleaned = tc.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{3})(\d{2})$/);
  if (match) {
    return `${match[1]} ${match[2]} ${match[3]} ${match[4]}`;
  }
  return cleaned;
};

export const formatPhone = (phone: string): string => {
  // Telefon formatı: 05551234567 -> 0 555 123 45 67
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{1})(\d{3})(\d{3})(\d{2})(\d{2})$/);
  if (match) {
    return `${match[1]} ${match[2]} ${match[3]} ${match[4]} ${match[5]}`;
  }
  return cleaned;
};

// Auth functions
export interface AuthResponse {
  success: boolean;
  user?: User;
  error?: string;
}

export interface PhoneAuthResponse {
  success: boolean;
  confirmationResult?: ConfirmationResult;
  error?: string;
}

// TC Kimlik ile email oluşturma (TC + @yildirim.com)
export const createEmailFromTC = (tcNo: string): string => {
  return `${tcNo}@yildirim.com`;
};

// Email ile giriş (TC Kimlik + Şifre)
export const signInWithTC = async (tcNo: string, password: string): Promise<AuthResponse> => {
  try {
    const email = createEmailFromTC(tcNo);
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    
    return {
      success: true,
      user: userCredential.user
    };
  } catch (error: any) {
    console.error('TC ile giriş hatası:', error);
    
    let errorMessage = 'Giriş yapılırken bir hata oluştu';
    
    switch (error.code) {
      case 'auth/user-not-found':
        errorMessage = 'Bu TC kimlik numarası kayıtlı değil';
        break;
      case 'auth/wrong-password':
        errorMessage = 'Şifre hatalı';
        break;
      case 'auth/invalid-email':
        errorMessage = 'Geçersiz TC kimlik numarası';
        break;
      case 'auth/too-many-requests':
        errorMessage = 'Çok fazla deneme. Lütfen daha sonra tekrar deneyin';
        break;
      default:
        errorMessage = error.message || 'Bilinmeyen bir hata oluştu';
    }
    
    return {
      success: false,
      error: errorMessage
    };
  }
};

// Telefon ile giriş
export const signInWithPhone = async (phoneNumber: string): Promise<PhoneAuthResponse> => {
  try {
    // Web için RecaptchaVerifier gerekli
    const recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
      'size': 'invisible',
      'callback': () => {
        console.log('Recaptcha doğrulandı');
      }
    });
    
    const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, recaptchaVerifier);
    
    return {
      success: true,
      confirmationResult
    };
  } catch (error: any) {
    console.error('Telefon ile giriş hatası:', error);
    
    let errorMessage = 'Telefon doğrulama sırasında hata oluştu';
    
    switch (error.code) {
      case 'auth/invalid-phone-number':
        errorMessage = 'Geçersiz telefon numarası';
        break;
      case 'auth/too-many-requests':
        errorMessage = 'Çok fazla deneme. Lütfen daha sonra tekrar deneyin';
        break;
      default:
        errorMessage = error.message || 'Bilinmeyen bir hata oluştu';
    }
    
    return {
      success: false,
      error: errorMessage
    };
  }
};

// SMS kodunu doğrula
export const verifyPhoneCode = async (
  confirmationResult: ConfirmationResult, 
  code: string
): Promise<AuthResponse> => {
  try {
    const userCredential = await confirmationResult.confirm(code);
    
    return {
      success: true,
      user: userCredential.user
    };
  } catch (error: any) {
    console.error('SMS kod doğrulama hatası:', error);
    
    let errorMessage = 'SMS kodu doğrulanırken hata oluştu';
    
    switch (error.code) {
      case 'auth/invalid-verification-code':
        errorMessage = 'Geçersiz SMS kodu';
        break;
      case 'auth/code-expired':
        errorMessage = 'SMS kodu süresi doldu';
        break;
      default:
        errorMessage = error.message || 'Bilinmeyen bir hata oluştu';
    }
    
    return {
      success: false,
      error: errorMessage
    };
  }
};

// Çıkış yap
export const signOut = async (): Promise<void> => {
  try {
    await auth.signOut();
    console.log('Kullanıcı çıkış yaptı');
  } catch (error) {
    console.error('Çıkış yapılırken hata:', error);
  }
};

// Mevcut kullanıcıyı al
export const getCurrentUser = (): User | null => {
  return auth.currentUser;
};

// Kullanıcı durumunu dinle
export const onAuthStateChanged = (callback: (user: User | null) => void) => {
  return auth.onAuthStateChanged(callback);
};