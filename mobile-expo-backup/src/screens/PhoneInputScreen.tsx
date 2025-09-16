import React, {useState} from 'react';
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

type PhoneInputScreenNavigationProp = StackNavigationProp<RootStackParamList, 'PhoneInput'>;
type PhoneInputScreenRouteProp = RouteProp<RootStackParamList, 'PhoneInput'>;

interface PhoneInputScreenProps {
  navigation: PhoneInputScreenNavigationProp;
  route: PhoneInputScreenRouteProp;
}

export const PhoneInputScreen: React.FC<PhoneInputScreenProps> = ({
  navigation,
  route,
}) => {
  const {cardUID} = route.params;
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const formatPhoneNumber = (text: string) => {
    // Remove all non-digit characters
    const digits = text.replace(/\D/g, '');
    
    // Turkish phone number formatting
    if (digits.startsWith('90')) {
      // Already has country code
      return digits.slice(0, 12);
    } else if (digits.startsWith('0')) {
      // Remove leading 0 and add country code
      return '90' + digits.slice(1, 11);
    } else if (digits.startsWith('5')) {
      // Mobile number without leading 0
      return '90' + digits.slice(0, 10);
    }
    
    return digits.slice(0, 10);
  };

  const validatePhoneNumber = (phone: string): boolean => {
    // Turkish mobile number validation
    const turkishMobileRegex = /^90[5][0-9]{9}$/;
    return turkishMobileRegex.test(phone);
  };

  const displayPhoneNumber = (phone: string): string => {
    if (phone.length >= 11) {
      // Format as: +90 555 123 45 67
      return `+${phone.slice(0, 2)} ${phone.slice(2, 5)} ${phone.slice(5, 8)} ${phone.slice(8, 10)} ${phone.slice(10, 12)}`;
    }
    return phone;
  };

  const handlePhoneChange = (text: string) => {
    const formatted = formatPhoneNumber(text);
    setPhoneNumber(formatted);
  };

  const handleContinue = async () => {
    if (!validatePhoneNumber(phoneNumber)) {
      Alert.alert(
        'Geçersiz Telefon Numarası',
        'Lütfen geçerli bir Türkiye cep telefonu numarası girin'
      );
      return;
    }

    setIsLoading(true);

    try {
      console.log('Attempting login with:', {cardUID, phoneNumber});
      
      const response = await apiService.login(cardUID, phoneNumber);
      
      if (response.success && response.otp_sent && response.student_id) {
        Alert.alert(
          'SMS Gönderildi',
          'Telefon numaranıza gönderilen doğrulama kodunu girin',
          [
            {
              text: 'Tamam',
              onPress: () => {
                navigation.navigate('OTPVerification', {
                  studentId: response.student_id!,
                  phoneNumber: phoneNumber,
                });
              },
            },
          ]
        );
      } else {
        Alert.alert('Hata', response.message || 'Giriş yapılamadı');
      }
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert(
        'Bağlantı Hatası',
        error instanceof Error ? error.message : 'Beklenmeyen bir hata oluştu'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    navigation.goBack();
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
        <Text style={styles.title}>Telefon Doğrulama</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.cardInfo}>
          <Text style={styles.cardLabel}>Okunan Kart:</Text>
          <Text style={styles.cardUID}>{cardUID}</Text>
        </View>

        <Text style={styles.instruction}>
          Öğrenci kartınıza kayıtlı telefon numaranızı girin
        </Text>

        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Telefon Numarası</Text>
          <TextInput
            style={styles.phoneInput}
            value={displayPhoneNumber(phoneNumber)}
            onChangeText={handlePhoneChange}
            placeholder="+90 555 123 45 67"
            placeholderTextColor="#999"
            keyboardType="phone-pad"
            maxLength={18} // +90 555 123 45 67
            autoFocus
            editable={!isLoading}
          />
          <Text style={styles.inputHelper}>
            Türkiye cep telefonu numarası girin
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.continueButton,
            (!validatePhoneNumber(phoneNumber) || isLoading) && styles.disabledButton
          ]}
          onPress={handleContinue}
          disabled={!validatePhoneNumber(phoneNumber) || isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>SMS Gönder</Text>
          )}
        </TouchableOpacity>

        {isLoading && (
          <Text style={styles.loadingText}>
            Doğrulama kodu gönderiliyor...
          </Text>
        )}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          SMS ile doğrulama kodu alacaksınız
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
  },
  cardInfo: {
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 8,
    marginBottom: 24,
  },
  cardLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  cardUID: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976D2',
    fontFamily: 'monospace',
  },
  instruction: {
    fontSize: 16,
    color: '#333',
    marginBottom: 32,
    lineHeight: 22,
  },
  inputContainer: {
    marginBottom: 32,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
  },
  phoneInput: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 16,
    fontSize: 18,
    backgroundColor: '#FFFFFF',
    color: '#333',
  },
  inputHelper: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  continueButton: {
    backgroundColor: '#2196F3',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#CCCCCC',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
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