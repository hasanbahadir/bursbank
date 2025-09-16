import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import {nfcService, NFCCardData} from '../services/NFCService';
import {apiService} from '../services/APIService';
import {RootStackParamList} from '../navigation/types';

type NFCLoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'NFCLogin'>;

interface NFCLoginScreenProps {
  navigation: NFCLoginScreenNavigationProp;
}

export const NFCLoginScreen: React.FC<NFCLoginScreenProps> = ({navigation}) => {
  const [isReading, setIsReading] = useState(false);
  const [nfcSupported, setNfcSupported] = useState(false);
  const [nfcEnabled, setNfcEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  console.log('NFCLoginScreen rendered');

  useEffect(() => {
    console.log('NFCLoginScreen useEffect - initializing NFC');
    initializeNFC();
    return () => {
      // Cleanup when component unmounts
      nfcService.cleanup();
    };
  }, []);

  const initializeNFC = async () => {
    try {
      console.log('Initializing NFC...');
      const supported = await nfcService.init();
      console.log('NFC supported:', supported);
      setNfcSupported(supported);

      if (supported) {
        const enabled = await nfcService.isEnabled();
        console.log('NFC enabled:', enabled);
        setNfcEnabled(enabled);
      }
    } catch (error) {
      console.error('NFC initialization error:', error);
    } finally {
      console.log('NFC initialization completed');
      setIsLoading(false);
    }
  };

  const handleReadCard = async () => {
    if (!nfcSupported) {
      Alert.alert('Hata', 'Bu cihaz NFC desteklemiyor');
      return;
    }

    if (!nfcEnabled) {
      Alert.alert(
        'NFC Kapalı',
        'NFC özelliğini etkinleştirin',
        [
          {text: 'İptal', style: 'cancel'},
          {text: 'Ayarlara Git', onPress: () => {
            // Platform specific settings opening logic can be added here
          }},
        ]
      );
      return;
    }

    setIsReading(true);

    try {
      Alert.alert(
        'Kart Okutun',
        'Öğrenci kartınızı telefonunuzun arkasına yaklaştırın\n\n(Mock mode: 2 saniye bekleyecek)',
        [
          {text: 'İptal', onPress: () => {
            setIsReading(false);
            nfcService.stopReading();
          }},
        ]
      );

      const cardData: NFCCardData = await nfcService.readCard();

      if (cardData.isValid && cardData.cardUID) {
        console.log('Card UID read:', cardData.cardUID);
        
        // Navigate to phone number input with card UID
        navigation.navigate('PhoneInput', {
          cardUID: cardData.cardUID,
        });
      } else {
        Alert.alert('Hata', cardData.error || 'Kart okunamadı');
      }
    } catch (error) {
      console.error('Card reading error:', error);
      Alert.alert('Hata', 'Kart okuma işlemi başarısız');
    } finally {
      setIsReading(false);
    }
  };

  const handleSkipNFC = () => {
    // Generate a mock card UID for testing
    const mockCardUID = nfcService.generateMockCardUID('student');
    console.log('Skipping NFC with mock card UID:', mockCardUID);
    
    navigation.navigate('PhoneInput', {
      cardUID: mockCardUID,
    });
  };

  const checkAPIConnection = async () => {
    try {
      const isHealthy = await apiService.healthCheck();
      Alert.alert(
        'API Bağlantısı',
        isHealthy ? 'Sunucu bağlantısı başarılı' : 'Sunucu bağlantısı başarısız'
      );
    } catch (error) {
      Alert.alert('Hata', 'Sunucu bağlantısı kontrol edilemedi');
    }
  };

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#2196F3" />
        <Text style={styles.loadingText}>NFC kontrol ediliyor...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
            <View style={styles.header}>
        <View style={styles.logoPlaceholder}>
          <Text style={styles.logoText}>🏛️</Text>
        </View>
        <Text style={styles.title}>Yıldırım Belediyesi</Text>
        <Text style={styles.subtitle}>Burs Kart Sistemi</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.nfcIcon}>
          <Text style={styles.nfcIconText}>📱</Text>
        </View>

        <Text style={styles.instruction}>
          Öğrenci kartınızı okutarak giriş yapın
        </Text>

        <View style={styles.statusContainer}>
          <Text style={styles.statusLabel}>NFC Durumu:</Text>
          <Text style={[
            styles.statusText,
            {color: nfcSupported && nfcEnabled ? '#4CAF50' : '#F44336'}
          ]}>
            {!nfcSupported ? 'Desteklenmiyor' : 
             !nfcEnabled ? 'Kapalı' : 'Hazır'}
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.readButton,
            (!nfcSupported || !nfcEnabled || isReading) && styles.disabledButton
          ]}
          onPress={handleReadCard}
          disabled={!nfcSupported || !nfcEnabled || isReading}
        >
          {isReading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>Kartı Okut</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.skipButton}
          onPress={handleSkipNFC}
          disabled={isReading}
        >
          <Text style={styles.skipButtonText}>
            Geç (Test İçin)
          </Text>
        </TouchableOpacity>

        {isReading && (
          <Text style={styles.readingText}>
            Kartınızı telefonun arkasına yaklaştırın...
          </Text>
        )}
      </View>

      <View style={styles.footer}>
        <TouchableOpacity onPress={checkAPIConnection} style={styles.testButton}>
          <Text style={styles.testButtonText}>Bağlantı Testi</Text>
        </TouchableOpacity>
        
        <Text style={styles.footerText}>
          Sorun yaşıyorsanız BİM birimini arayın
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 40,
    backgroundColor: '#2196F3',
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 16,
    borderRadius: 40,
  },
  logoPlaceholder: {
    width: 80,
    height: 80,
    marginBottom: 16,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#E3F2FD',
    textAlign: 'center',
    marginTop: 4,
  },
  content: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nfcIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  nfcIconText: {
    fontSize: 48,
  },
  instruction: {
    fontSize: 18,
    textAlign: 'center',
    color: '#333',
    marginBottom: 32,
    lineHeight: 24,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  statusLabel: {
    fontSize: 16,
    color: '#666',
    marginRight: 8,
  },
  statusText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  readButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 48,
    paddingVertical: 16,
    borderRadius: 8,
    minWidth: 200,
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
  skipButton: {
    marginTop: 16,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 6,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#2196F3',
  },
  skipButtonText: {
    color: '#2196F3',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  readingText: {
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
  testButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 4,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#DDD',
    marginBottom: 16,
  },
  testButtonText: {
    color: '#666',
    fontSize: 14,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});