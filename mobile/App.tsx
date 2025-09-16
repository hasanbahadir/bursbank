import React, { useState, useEffect } from 'react';
import {View, StyleSheet} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoginScreen from './src/screens/LoginScreen';
import FirstTimeLoginScreen from './src/screens/FirstTimeLoginScreen';
import DashboardScreen from './src/screens/DashboardScreen';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState<'login' | 'firstTime' | 'dashboard'>('firstTime'); // Varsayılan olarak firstTime
  const [isLoading, setIsLoading] = useState(true);
  const [userName, setUserName] = useState<string>('Öğrenci');

  // Uygulama başladığında kullanıcı tercihini kontrol et
  useEffect(() => {
    checkUserPreference();
  }, []);

  const checkUserPreference = async () => {
    try {
      const rememberMe = await AsyncStorage.getItem('rememberMe');
      const userLoggedIn = await AsyncStorage.getItem('userLoggedIn');
      
      console.log('Kullanıcı tercihleri:', { rememberMe, userLoggedIn });
      
      // Eğer kullanıcı "beni hatırla" seçtiyse ve daha önce giriş yaptıysa, direkt Dashboard'e git
      if (rememberMe === 'true' && userLoggedIn === 'true') {
        console.log('Kullanıcı hatırlandı, dashboard açılıyor');
        setCurrentScreen('dashboard');
      } else {
        console.log('İlk kez giriş ekranı açılıyor');
        setCurrentScreen('firstTime');
      }
    } catch (error) {
      console.error('Kullanıcı tercihi kontrol edilirken hata:', error);
      setCurrentScreen('firstTime'); // Hata durumunda firstTime'a git
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    console.log('Google login pressed');
  };

  const handlePhoneLogin = () => {
    console.log('Phone login pressed');
  };

  const handleDigitalToken = () => {
    console.log('Digital token pressed');
  };

  const handleQRCode = () => {
    console.log('QR Code pressed');
  };

  const handleServices = () => {
    console.log('Services pressed');
  };

  const handleInfo = () => {
    console.log('Info pressed');
  };

  const handleContact = () => {
    console.log('Contact pressed');
  };

  const handleFirstTimeLogin = () => {
    setCurrentScreen('firstTime');
  };

  const handleBackToLogin = async () => {
    // "Kullanıcı değiştir" butonuna basıldığında tüm tercihleri temizle
    try {
      await AsyncStorage.removeItem('rememberMe');
      await AsyncStorage.removeItem('userLoggedIn');
      console.log('Kullanıcı tercihleri temizlendi');
    } catch (error) {
      console.error('Kullanıcı tercihleri temizlenirken hata:', error);
    }
    
    setCurrentScreen('firstTime');
  };

  const handleLoginSuccess = async (rememberMe: boolean = false) => {
    console.log('Login successful!');
    console.log('handleLoginSuccess çağrıldı, rememberMe:', rememberMe);
    
    try {
      // Kullanıcının giriş yaptığını kaydet
      await AsyncStorage.setItem('userLoggedIn', 'true');
      
      // "Beni hatırla" seçeneğini kaydet
      await AsyncStorage.setItem('rememberMe', rememberMe.toString());
      
      console.log('Kullanıcı tercihleri kaydedildi:', { rememberMe });
      
      // Dashboard'a yönlendir
      console.log('Dashboard ekranına yönlendiriliyor...');
      setCurrentScreen('dashboard');
    } catch (error) {
      console.error('Kullanıcı tercihleri kaydedilirken hata:', error);
    }
  };

  const handlePhoneLoginFlow = () => {
    console.log('Phone login flow started');
    // Telefon ile giriş ekranına yönlendirme
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('userLoggedIn');
      await AsyncStorage.removeItem('rememberMe');
      setCurrentScreen('firstTime');
    } catch (error) {
      console.error('Çıkış yapılırken hata:', error);
    }
  };

  // Loading durumunda basit bir loading ekranı göster
  if (isLoading) {
    return (
      <View style={styles.container}>
        {/* Burada loading spinner eklenebilir */}
      </View>
    );
  }

  if (currentScreen === 'dashboard') {
    return (
      <View style={styles.container}>
        <DashboardScreen
          onLogout={handleLogout}
          userName={userName}
        />
      </View>
    );
  }

  if (currentScreen === 'firstTime') {
    return (
      <View style={styles.container}>
        <FirstTimeLoginScreen
          onLoginSuccess={handleLoginSuccess}
          onPhoneLogin={handlePhoneLoginFlow}
          onServices={handleServices}
          onInfo={handleInfo}
          onContact={handleContact}
          onBackToLogin={handleBackToLogin}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LoginScreen
        onGoogleLogin={handleGoogleLogin}
        onPhoneLogin={handlePhoneLogin}
        onServices={handleServices}
        onInfo={handleInfo}
        onContact={handleContact}
        onFirstTimeLogin={handleFirstTimeLogin}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;