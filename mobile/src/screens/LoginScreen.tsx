import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Image,
  Dimensions,
  Platform,
} from 'react-native';
import { colors, spacing, borderRadius, fontSize, fontWeight, shadows } from '../config/theme';
import Logo from '../components/Logo';
import { Grid3X3, Info, MessageCircle } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

interface LoginScreenProps {
  onGoogleLogin: () => void;
  onPhoneLogin: () => void;
  onServices: () => void;
  onInfo: () => void;
  onContact: () => void;
  onFirstTimeLogin?: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({
  onGoogleLogin,
  onPhoneLogin,
  onServices,
  onInfo,
  onContact,
  onFirstTimeLogin,
}) => {
  const [userLoggedIn, setUserLoggedIn] = useState(true); // Demo için true

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      
      {/* Background Gradient Effect */}
      <View style={styles.backgroundGradient} />
      
      {/* Logo Area */}
      <View style={styles.logoContainer}>
        <Logo size="large" style={styles.logo} />
      </View>
      
      {/* User Section */}
      {userLoggedIn ? (
        <View style={styles.userSection}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' }}
            style={styles.avatar}
          />
          <View style={styles.userInfo}>
            <Text style={styles.greeting}>
              <Text style={styles.greetingNormal}>Merhaba,</Text>
              <Text style={styles.greetingBold}> Ahmet</Text>
            </Text>
          </View>
          <TouchableOpacity style={styles.changeUserButton}>
            <View style={styles.changeUserIcon}>
              <Text style={styles.changeUserIconText}>👤</Text>
            </View>
            <Text style={styles.changeUserText}>Kullanıcı Değiştir</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.loginOptionsSection}>
          <Text style={styles.welcomeTitle}>Hoş Geldiniz</Text>
          <Text style={styles.welcomeSubtitle}>
            Yıldırım Belediyesi Burs Kart Sistemi
          </Text>
        </View>
      )}
      
      {/* Main Action Button */}
      <View style={styles.actionSection}>
        {userLoggedIn ? (
          <TouchableOpacity style={styles.primaryButton} onPress={onPhoneLogin}>
            <Text style={styles.primaryButtonText}>Giriş Yap</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.loginOptions}>
            <TouchableOpacity style={styles.primaryButton} onPress={onGoogleLogin}>
              <Text style={styles.primaryButtonText}>🔐 Google ile Giriş</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.secondaryButton} onPress={onPhoneLogin}>
              <Text style={styles.secondaryButtonText}>📱 Telefon ile Giriş</Text>
            </TouchableOpacity>
            
            
          </View>
        )}
      </View>
      
      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={styles.navItem} onPress={onServices}>
          <View style={styles.navIcon}>
            <Grid3X3 
              size={24} 
              color={colors.textPrimary}
              strokeWidth={1.5}
            />
          </View>
          <Text style={styles.navLabel}>Hizmetlerimiz</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem} onPress={onInfo}>
          <View style={styles.navIcon}>
            <Info 
              size={24} 
              color={colors.textPrimary}
              strokeWidth={1.5}
            />
          </View>
          <Text style={styles.navLabel}>Bilgi</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem} onPress={onContact}>
          <View style={styles.navIcon}>
            <MessageCircle 
              size={24} 
              color={colors.textPrimary}
              strokeWidth={1.5}
            />
          </View>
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
  logoContainer: {
    alignItems: 'center',
    marginTop: spacing.xxl,
    marginBottom: spacing.xl,
  },
  logoBackground: {
    width: 97,
    height: 29,
    backgroundColor: colors.textSecondary,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: fontSize.xl,
  },
  logo: {
    marginTop: spacing.md,
  },
  userSection: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.xxl,
  },
  avatar: {
    width: 81,
    height: 81,
    borderRadius: borderRadius.round,
    marginBottom: spacing.lg,
  },
  userInfo: {
    marginBottom: spacing.md,
  },
  greeting: {
    fontSize: fontSize.xxl,
    textAlign: 'center',
  },
  greetingNormal: {
    color: colors.textPrimary,
    fontWeight: fontWeight.normal,
  },
  greetingBold: {
    color: colors.textPrimary,
    fontWeight: fontWeight.semibold,
  },
  changeUserButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
  },
  changeUserIcon: {
    width: 24,
    height: 24,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.textPrimary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  changeUserIconText: {
    fontSize: fontSize.sm,
  },
  changeUserText: {
    color: colors.textPrimary,
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
  },
  loginOptionsSection: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.xxl,
  },
  welcomeTitle: {
    fontSize: fontSize.xxxl,
    color: colors.textPrimary,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: fontSize.md,
    color: colors.textPrimary,
    textAlign: 'center',
    opacity: 0.8,
  },
  actionSection: {
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.xxl,
  },
  loginOptions: {
    gap: spacing.md,
  },
  primaryButton: {
    width: 228,
    height: 50,
    backgroundColor: colors.buttonSecondary,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    ...shadows.medium,
  },
  primaryButtonText: {
    color: colors.textPrimary,
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
  },
  secondaryButton: {
    width: 228,
    height: 50,
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    ...shadows.medium,
  },
  secondaryButtonText: {
    color: colors.textSecondary,
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
  },
  bottomNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
    position: 'absolute',
    bottom: spacing.xxl,
    left: 0,
    right: 0,
  },
  navItem: {
    alignItems: 'center',
    flex: 1,
  },
  navIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(18, 172, 175, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
    borderWidth: 1,
    borderColor: 'rgba(18, 172, 175, 0.2)',
  },
  navLabel: {
    color: colors.textPrimary,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    textAlign: 'center',
  },
});

export default LoginScreen;