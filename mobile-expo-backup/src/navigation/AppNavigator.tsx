import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {ActivityIndicator, View, Text, StyleSheet} from 'react-native';

import {apiService} from '../services/APIService';
import {NFCLoginScreen} from '../screens/NFCLoginScreen';
import {PhoneInputScreen} from '../screens/PhoneInputScreen';
import {OTPVerificationScreen} from '../screens/OTPVerificationScreen';
import {DashboardScreen} from '../screens/DashboardScreen';
import {RootStackParamList, TabParamList} from './types';

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

// Tab Navigator for authenticated users
const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#2196F3',
        tabBarInactiveTintColor: '#666',
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarLabel: 'Ana Sayfa',
          tabBarIcon: () => <Text style={styles.tabIcon}>🏠</Text>,
        }}
      />
      <Tab.Screen
        name="Transactions"
        component={TransactionsPlaceholder}
        options={{
          tabBarLabel: 'İşlemler',
          tabBarIcon: () => <Text style={styles.tabIcon}>📋</Text>,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfilePlaceholder}
        options={{
          tabBarLabel: 'Profil',
          tabBarIcon: () => <Text style={styles.tabIcon}>👤</Text>,
        }}
      />
      <Tab.Screen
        name="Support"
        component={SupportPlaceholder}
        options={{
          tabBarLabel: 'Destek',
          tabBarIcon: () => <Text style={styles.tabIcon}>💬</Text>,
        }}
      />
    </Tab.Navigator>
  );
};

// Placeholder screens (to be implemented)
const TransactionsPlaceholder = () => (
  <View style={styles.placeholder}>
    <Text style={styles.placeholderText}>İşlemler Sayfası</Text>
    <Text style={styles.placeholderSubtext}>Yakında...</Text>
  </View>
);

const ProfilePlaceholder = () => (
  <View style={styles.placeholder}>
    <Text style={styles.placeholderText}>Profil Sayfası</Text>
    <Text style={styles.placeholderSubtext}>Yakında...</Text>
  </View>
);

const SupportPlaceholder = () => (
  <View style={styles.placeholder}>
    <Text style={styles.placeholderText}>Destek Sayfası</Text>
    <Text style={styles.placeholderSubtext}>Yakında...</Text>
  </View>
);

// Loading screen
const LoadingScreen = () => {
  console.log('LoadingScreen rendered');
  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#2196F3" />
      <Text style={styles.loadingText}>Yükleniyor...</Text>
      <Text style={[styles.loadingText, {fontSize: 12, marginTop: 8, color: '#999'}]}>
        Debug: Loading screen active
      </Text>
    </View>
  );
};

export const AppNavigator = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      console.log('Checking auth status...');
      const authenticated = await apiService.isAuthenticated();
      console.log('Auth status:', authenticated);
      setIsAuthenticated(authenticated);
    } catch (error) {
      console.error('Auth check error:', error);
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
      console.log('Auth check completed');
    }
  };

  console.log('AppNavigator render - isLoading:', isLoading, 'isAuthenticated:', isAuthenticated);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="NFCLogin"
        screenOptions={{
          headerShown: false,
        }}
      >
        {isAuthenticated ? (
          // Authenticated stack
          <Stack.Screen name="MainTabs" component={MainTabs} />
        ) : (
          // Unauthenticated stack
          <>
            <Stack.Screen name="NFCLogin" component={NFCLoginScreen} />
            <Stack.Screen name="PhoneInput" component={PhoneInputScreen} />
            <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
            <Stack.Screen name="MainTabs" component={MainTabs} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabIcon: {
    fontSize: 20,
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  placeholderText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  placeholderSubtext: {
    fontSize: 16,
    color: '#666',
  },
  loadingContainer: {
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
});