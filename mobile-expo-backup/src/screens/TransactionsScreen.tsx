import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export const TransactionsScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>İşlemler</Text>
      <Text style={styles.subtitle}>Yakında kullanıma sunulacak</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
});