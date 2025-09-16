import React, { useEffect } from 'react';
import {
  View, 
  Text, 
  StyleSheet, 
  Platform, 
  StatusBar,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
  ScrollView
} from 'react-native';

const { width, height } = Dimensions.get('window');

const App = () => {
  useEffect(() => {
    console.log('🚀 Burs Kart App mounted!');
    console.log('📱 Platform:', Platform.OS);
    console.log('🌐 Running on web:', Platform.OS === 'web');
  }, []);
  
  console.log('� App component rendering...');
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar 
        barStyle="light-content" 
        backgroundColor="#1a365d" 
        translucent={false}
      />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.logoSection}>
            <View style={styles.logoIcon}>
              <Text style={styles.logoText}>�️</Text>
            </View>
            <View style={styles.headerTitles}>
              <Text style={styles.headerTitle}>Yıldırım Belediyesi</Text>
              <Text style={styles.headerSubtitle}>Burs Kartı Sistemi</Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.profileButton}>
            <Text style={styles.profileIcon}>👤</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Greeting Section */}
        <View style={styles.greetingSection}>
          <Text style={styles.greetingText}>Hoş Geldiniz</Text>
          <Text style={styles.greetingSubtext}>Kartınızı okutarak başlayın</Text>
        </View>

        {/* Main Action Card */}
        <View style={styles.mainCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>📱 NFC Kart Okuma</Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>Hazır</Text>
            </View>
          </View>
          
          <View style={styles.nfcArea}>
            <View style={styles.nfcIcon}>
              <Text style={styles.nfcEmoji}>📲</Text>
            </View>
            <Text style={styles.nfcText}>Kartınızı Telefonunuza Yaklaştırın</Text>
            <Text style={styles.nfcSubtext}>NFC özelliğinin açık olduğundan emin olun</Text>
            
            <TouchableOpacity style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Kart Okut</Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity style={styles.skipButton}>
            <Text style={styles.skipButtonText}>Geç (Test İçin)</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Hızlı İşlemler</Text>
          
          <View style={styles.actionGrid}>
            <TouchableOpacity style={styles.actionCard}>
              <Text style={styles.actionIcon}>💰</Text>
              <Text style={styles.actionText}>Bakiye</Text>
              <Text style={styles.actionSubtext}>Sorgula</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionCard}>
              <Text style={styles.actionIcon}>📋</Text>
              <Text style={styles.actionText}>İşlem</Text>
              <Text style={styles.actionSubtext}>Geçmişi</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionCard}>
              <Text style={styles.actionIcon}>💳</Text>
              <Text style={styles.actionText}>Kart</Text>
              <Text style={styles.actionSubtext}>Bilgileri</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionCard}>
              <Text style={styles.actionIcon}>🎓</Text>
              <Text style={styles.actionText}>Öğrenci</Text>
              <Text style={styles.actionSubtext}>Bilgileri</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Info Section */}
        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <Text style={styles.infoIcon}>ℹ️</Text>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Nasıl Kullanılır?</Text>
              <Text style={styles.infoText}>NFC kartınızı telefonunuza yaklaştırın ve telefon numaranızı girin.</Text>
            </View>
          </View>
          
          <View style={styles.infoCard}>
            <Text style={styles.infoIcon}>🔒</Text>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Güvenli İşlem</Text>
              <Text style={styles.infoText}>Tüm işlemleriniz SMS doğrulama ile güvence altındadır.</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  
  // Header Styles
  header: {
    backgroundColor: '#1a365d',
    paddingTop: Platform.OS === 'ios' ? 20 : 0,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  logoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  logoIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#2b77ad',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  logoText: {
    fontSize: 20,
  },
  headerTitles: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 2,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#a0c4ff',
    fontWeight: '500',
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2b77ad',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileIcon: {
    fontSize: 18,
    color: '#ffffff',
  },
  
  // Content Styles
  content: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  greetingSection: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
  },
  greetingText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a202c',
    marginBottom: 4,
  },
  greetingSubtext: {
    fontSize: 16,
    color: '#718096',
    fontWeight: '500',
  },
  
  // Main Card Styles
  mainCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 16,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a202c',
  },
  statusBadge: {
    backgroundColor: '#c6f6d5',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#22543d',
  },
  
  // NFC Area Styles
  nfcArea: {
    alignItems: 'center',
    paddingVertical: 32,
    backgroundColor: '#f7fafc',
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderStyle: 'dashed',
  },
  nfcIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#4299e1',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  nfcEmoji: {
    fontSize: 32,
  },
  nfcText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a202c',
    textAlign: 'center',
    marginBottom: 8,
  },
  nfcSubtext: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
    marginBottom: 24,
  },
  primaryButton: {
    backgroundColor: '#4299e1',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 25,
    elevation: 2,
    shadowColor: '#4299e1',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'center',
  },
  skipButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  skipButtonText: {
    fontSize: 14,
    color: '#718096',
    fontWeight: '500',
  },
  
  // Quick Actions Styles
  quickActions: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a202c',
    marginBottom: 16,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    backgroundColor: '#ffffff',
    width: (width - 60) / 2,
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  actionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a202c',
    marginBottom: 2,
  },
  actionSubtext: {
    fontSize: 12,
    color: '#718096',
    fontWeight: '500',
  },
  
  // Info Section Styles
  infoSection: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  infoCard: {
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  infoIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a202c',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 14,
    color: '#718096',
    lineHeight: 20,
  },
});

export default App;
