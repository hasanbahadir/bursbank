import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RouteProp} from '@react-navigation/native';
import {apiService} from '../services/APIService';
import {RootStackParamList} from '../navigation/types';

type OTPVerificationScreenNavigationProp = StackNavigationProp<RootStackParamList, 'OTPVerification'>;
type OTPVerificationScreenRouteProp = RouteProp<RootStackParamList, 'OTPVerification'>;

interface OTPVerificationScreenProps {
  navigation: OTPVerificationScreenNavigationProp;
  route: OTPVerificationScreenRouteProp;
}

export const OTPVerificationScreen: React.FC<OTPVerificationScreenProps> = ({
  navigation,
  route,
}) => {
  const {studentId, phoneNumber} = route.params;
  const [otpCode, setOtpCode] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const inputRefs = useRef<TextInput[]>([]);

  useEffect(() => {
    // Start cooldown timer
    setResendCooldown(30);
    const timer = setInterval(() => {
      setResendCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleOtpChange = (value: string, index: number) => {
    if (value.length > 1) {
      // Handle paste scenario
      const pastedCode = value.slice(0, 6).split('');
      const newOtpCode = [...otpCode];
      
      pastedCode.forEach((digit, i) => {
        if (index + i < 6) {
          newOtpCode[index + i] = digit;
        }
      });
      
      setOtpCode(newOtpCode);
      
      // Focus last filled input or next empty input
      const nextIndex = Math.min(index + pastedCode.length, 5);
      inputRefs.current[nextIndex]?.focus();
    } else {
      // Handle single digit input
      const newOtpCode = [...otpCode];
      newOtpCode[index] = value;
      setOtpCode(newOtpCode);

      // Auto-focus next input
      if (value && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleBackspace = (index: number) => {
    if (otpCode[index] === '' && index > 0) {
      // Move to previous input if current is empty
      inputRefs.current[index - 1]?.focus();
    }
  };

  const getOtpString = (): string => {
    return otpCode.join('');
  };

  const isOtpComplete = (): boolean => {
    return otpCode.every(digit => digit !== '') && otpCode.length === 6;
  };

  const handleVerifyOTP = async () => {
    if (!isOtpComplete()) {
      Alert.alert('Eksik Kod', 'Lütfen 6 haneli doğrulama kodunu tamamen girin');
      return;
    }

    setIsLoading(true);

    try {
      const response = await apiService.verifyOTP(studentId, getOtpString());
      
      if (response.success) {
        Alert.alert(
          'Giriş Başarılı',
          `Hoş geldiniz ${response.student_info?.name} ${response.student_info?.surname}`,
          [
            {
              text: 'Tamam',
              onPress: () => {
                // Navigate to main app
                navigation.reset({
                  index: 0,
                  routes: [{name: 'MainTabs'}],
                });
              },
            },
          ]
        );
      } else {
        Alert.alert('Doğrulama Hatası', response.message || 'Geçersiz kod');
        // Clear OTP inputs
        setOtpCode(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      }
    } catch (error) {
      console.error('OTP verification error:', error);
      Alert.alert(
        'Bağlantı Hatası',
        error instanceof Error ? error.message : 'Beklenmeyen bir hata oluştu'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (resendCooldown > 0) return;

    setIsLoading(true);
    
    try {
      // Go back to phone input to resend OTP
      navigation.goBack();
    } catch (error) {
      console.error('Resend error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const displayPhoneNumber = (phone: string): string => {
    if (phone.length >= 11) {
      return `+${phone.slice(0, 2)} ${phone.slice(2, 5)} *** ** ${phone.slice(phone.length - 2)}`;
    }
    return phone;
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Geri</Text>
        </TouchableOpacity>
        <Text style={styles.title}>SMS Doğrulama</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.instruction}>
          {displayPhoneNumber(phoneNumber)} numaralı telefona gönderilen 6 haneli doğrulama kodunu girin
        </Text>

        <View style={styles.otpContainer}>
          {otpCode.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => {
                if (ref) inputRefs.current[index] = ref;
              }}
              style={[
                styles.otpInput,
                digit !== '' && styles.filledInput,
              ]}
              value={digit}
              onChangeText={(value) => handleOtpChange(value, index)}
              onKeyPress={({nativeEvent}) => {
                if (nativeEvent.key === 'Backspace') {
                  handleBackspace(index);
                }
              }}
              keyboardType="number-pad"
              maxLength={6} // Allow paste
              textAlign="center"
              selectTextOnFocus
              editable={!isLoading}
            />
          ))}
        </View>

        <TouchableOpacity
          style={[
            styles.verifyButton,
            (!isOtpComplete() || isLoading) && styles.disabledButton
          ]}
          onPress={handleVerifyOTP}
          disabled={!isOtpComplete() || isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>Doğrula</Text>
          )}
        </TouchableOpacity>

        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>Kod almadınız mı?</Text>
          <TouchableOpacity
            onPress={handleResendOTP}
            disabled={resendCooldown > 0 || isLoading}
            style={styles.resendButton}
          >
            <Text style={[
              styles.resendButtonText,
              (resendCooldown > 0 || isLoading) && styles.disabledText
            ]}>
              {resendCooldown > 0 ? `${resendCooldown}s sonra` : 'Tekrar Gönder'}
            </Text>
          </TouchableOpacity>
        </View>

        {isLoading && (
          <Text style={styles.loadingText}>
            Doğrulama yapılıyor...
          </Text>
        )}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          SMS almadıysanız telefonunuzun sinyal durumunu kontrol edin
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: Platform.OS === 'ios' ? 50 : 16,
    backgroundColor: '#2196F3',
  },
  backButton: {
    padding: 8,
    marginRight: 16,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
  },
  instruction: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 22,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  otpInput: {
    width: 45,
    height: 55,
    borderWidth: 2,
    borderColor: '#DDD',
    borderRadius: 8,
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 4,
  },
  filledInput: {
    borderColor: '#2196F3',
    backgroundColor: '#E3F2FD',
  },
  verifyButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 48,
    paddingVertical: 16,
    borderRadius: 8,
    minWidth: 200,
    alignItems: 'center',
    marginBottom: 32,
  },
  disabledButton: {
    backgroundColor: '#CCCCCC',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resendContainer: {
    alignItems: 'center',
  },
  resendText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  resendButton: {
    padding: 8,
  },
  resendButtonText: {
    fontSize: 16,
    color: '#2196F3',
    fontWeight: '500',
  },
  disabledText: {
    color: '#999',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  footer: {
    padding: 24,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});