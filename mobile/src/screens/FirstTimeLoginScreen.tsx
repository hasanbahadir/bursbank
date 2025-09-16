import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TextInput,
  Dimensions,
  Platform,
  Alert,
  Switch,
} from 'react-native';
import { CreditCard, Phone, Info, MessageCircle, Lock } from 'lucide-react-native';
import { colors, spacing, borderRadius, fontSize, fontWeight, shadows } from '../config/theme';
import Logo from '../components/Logo';
import { signInWithTC, signInWithPhone, formatTC } from '../services/auth';

const { width, height } = Dimensions.get('window');

interface FirstTimeLoginScreenProps {
  onLoginSuccess: (rememberMe?: boolean) => void;
  onPhoneLogin: () => void;
  onServices: () => void;
  onInfo: () => void;
  onContact: () => void;
  onBackToLogin: () => void;
}

const FirstTimeLoginScreen: React.FC<FirstTimeLoginScreenProps> = ({
  onLoginSuccess,
  onPhoneLogin,
  onServices,
  onInfo,
  onContact,
  onBackToLogin,
}) => {
  const [tcKimlik, setTcKimlik] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleTCChange = (text: string) => {
    // Sadece rakamları al ve 11 karakter ile sınırla
    const cleaned = text.replace(/\D/g, '').substring(0, 11);
    setTcKimlik(cleaned);
  };

  const handleTCLogin = async () => {
    console.log('handleTCLogin başladı');
    console.log('TC Kimlik:', tcKimlik);
    console.log('Password length:', password.length);
    
    if (!tcKimlik || tcKimlik.length !== 11) {
      console.log('TC Kimlik hatası');
      Alert.alert('Hata', 'Lütfen geçerli bir TC Kimlik numarası girin');
      return;
    }
    
    if (!password || password.length < 6) {
      console.log('Şifre hatası');
      Alert.alert('Hata', 'Lütfen en az 6 karakter şifre girin');
      return;
    }

    console.log('Loading başladı');
    setLoading(true);
    
    try {
      console.log('signInWithTC çağrılıyor...');
      const result = await signInWithTC(tcKimlik, password);
      console.log('signInWithTC sonucu:', result);
      
      if (result.success) {
        console.log('Başarılı giriş!');
        // Alert göstermeden direkt dashboard'a yönlendir
        onLoginSuccess(rememberMe);
      } else {
        console.log('Giriş hatası:', result.error);
        Alert.alert('Hata', result.error || 'Giriş yapılamadı');
      }
    } catch (error) {
      console.log('Beklenmeyen hata:', error);
      Alert.alert('Hata', 'Beklenmeyen bir hata oluştu');
    } finally {
      console.log('Loading bitti');
      setLoading(false);
    }
  };

  const displayTC = tcKimlik ? formatTC(tcKimlik) : '';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      
      {/* Background Gradient Effect */}
      <View style={styles.backgroundGradient} />
      
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBackToLogin}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Logo size="medium" style={styles.headerLogo} />
        <View style={styles.placeholder} />
      </View>
      
      {/* Login Form */}
      <View style={styles.formContainer}>
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>İlk Kez Giriş</Text>
          <Text style={styles.welcomeSubtitle}>
            TC Kimlik numaranız ve şifrenizle giriş yapın
          </Text>
        </View>

        {/* TC Kimlik Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>TC Kimlik Numarası</Text>
          <View style={styles.inputWrapper}>
            <CreditCard size={20} color={colors.primary} style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              placeholder="TC Kimlik Numarası"
              placeholderTextColor={colors.textSecondary + '80'}
              value={displayTC}
              onChangeText={handleTCChange}
              keyboardType="numeric"
              maxLength={13} // Formatted length
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* Password Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Şifre</Text>
          <View style={styles.inputWrapper}>
            <Lock size={20} color={colors.primary} style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              placeholder="Şifrenizi girin"
              placeholderTextColor={colors.textSecondary + '80'}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* Remember Me */}
        <View style={styles.rememberMeContainer}>
          <Switch
            value={rememberMe}
            onValueChange={setRememberMe}
            trackColor={{ 
              false: colors.textSecondary + '30', 
              true: colors.primary + '80' 
            }}
            thumbColor={rememberMe ? colors.primary : colors.textSecondary}
          />
          <Text style={styles.rememberMeText}>Beni Hatırla</Text>
        </View>

        {/* Login Button */}
        <TouchableOpacity 
          style={[styles.loginButton, loading && styles.loginButtonDisabled]}
          onPress={handleTCLogin}
          disabled={loading}
        >
          <Text style={styles.loginButtonText}>
            {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
          </Text>
        </TouchableOpacity>

        {/* Phone Login Alternative */}
        <View style={styles.alternativeContainer}>
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>veya</Text>
            <View style={styles.dividerLine} />
          </View>
          
          <TouchableOpacity style={styles.phoneLoginButton} onPress={onPhoneLogin}>
            <Phone size={20} color={colors.lightBlue} style={styles.phoneIcon} />
            <Text style={styles.phoneLoginText}>Telefonla Giriş Yap</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={styles.navItem} onPress={onServices}>
          <CreditCard size={24} color={colors.textPrimary} />
          <Text style={styles.navLabel}>Hizmetlerimiz</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem} onPress={onInfo}>
          <Info size={24} color={colors.textPrimary} />
          <Text style={styles.navLabel}>Bilgi</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem} onPress={onContact}>
          <MessageCircle size={24} color={colors.textPrimary} />
          <Text style={styles.navLabel}>İletişim</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.background,
  },
  
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    fontSize: 20,
    color: colors.primary,
    fontWeight: fontWeight.semibold,
  },
  headerLogo: {
    flex: 1,
    alignItems: 'center',
  },
  placeholder: {
    width: 40,
  },
  
  // Form
  formContainer: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
  },
  welcomeSection: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  welcomeTitle: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  welcomeSubtitle: {
    fontSize: fontSize.md,
    color: colors.textPrimary + 'CC',
    textAlign: 'center',
    lineHeight: 22,
  },
  
  // Inputs
  inputContainer: {
    marginBottom: spacing.lg,
  },
  inputLabel: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
    marginLeft: spacing.xs,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground + '15',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.primary + '30',
    paddingHorizontal: spacing.md,
    height: 56,
  },
  inputIcon: {
    marginRight: spacing.sm,
  },
  textInput: {
    flex: 1,
    fontSize: fontSize.md,
    color: colors.textPrimary,
    fontWeight: fontWeight.medium,
  },
  
  // Remember Me
  rememberMeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.xs,
  },
  rememberMeText: {
    fontSize: fontSize.md,
    color: colors.textPrimary,
    marginLeft: spacing.sm,
    fontWeight: fontWeight.medium,
  },
  
  // Buttons
  loginButton: {
    backgroundColor: colors.lightBlue,
    height: 56,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
    ...shadows.medium,
  },
  loginButtonDisabled: {
    backgroundColor: colors.lightBlue + '60',
  },
  loginButtonText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
  },
  
  // Alternative Login
  alternativeContainer: {
    marginTop: spacing.md,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.textPrimary + '30',
  },
  dividerText: {
    fontSize: fontSize.sm,
    color: colors.textPrimary + '80',
    paddingHorizontal: spacing.md,
    fontWeight: fontWeight.medium,
  },
  phoneLoginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: colors.lightBlue,
    height: 56,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.lg,
  },
  phoneIcon: {
    marginRight: spacing.sm,
  },
  phoneLoginText: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    color: colors.lightBlue,
  },
  
  // Bottom Navigation
  bottomNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.primary + '20',
    backgroundColor: colors.background + 'F0',
  },
  navItem: {
    alignItems: 'center',
    padding: spacing.sm,
  },
  navLabel: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    color: colors.textPrimary,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
});

export default FirstTimeLoginScreen;