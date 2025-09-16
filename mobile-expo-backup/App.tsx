import React, { useEffect } from 'react';
import {View, Text, StyleSheet, Platform} from 'react-native';

const App = () => {
  useEffect(() => {
    console.log('🚀 App component mounted!');
    console.log('📱 Platform:', Platform.OS);
    console.log('🌐 Running on web:', Platform.OS === 'web');
    
    // Force a visible log for web
    if (Platform.OS === 'web') {
      console.log('✅ React Native Web is working!');
    }
  }, []);
  
  console.log('🔄 App component rendering...');
  
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>🏛️ Yıldırım Belediyesi</Text>
        <Text style={styles.subtitle}>Burs Kart Sistemi</Text>
        <Text style={styles.debug}>✅ React Native Web Çalışıyor!</Text>
        <Text style={styles.platform}>Platform: {Platform.OS}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    padding: 20,
  },
  card: {
    backgroundColor: 'white',
    padding: 24,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minWidth: 280,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 16,
    textAlign: 'center',
  },
  debug: {
    fontSize: 14,
    color: '#28A745',
    marginBottom: 8,
    textAlign: 'center',
    fontWeight: '600',
  },
  platform: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
    marginTop: 8,
  },
});

export default App;
