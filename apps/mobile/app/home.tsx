import React from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '../components/Button';
import { Colors } from '../constants/colors';
import { useAuthStore } from '../store/authStore';

export default function HomeScreen() {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.replace('/');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.navyDark }}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
        <Text style={{ fontSize: 32, fontWeight: '700', color: Colors.gold, marginBottom: 16 }}>
          Welcome Back!
        </Text>
        <Text style={{ fontSize: 18, color: Colors.white, marginBottom: 8 }}>
          {user?.name || 'User'}
        </Text>
        <Text style={{ fontSize: 14, color: Colors.grayLight, marginBottom: 40 }}>
          {user?.email}
        </Text>
        <Text style={{ fontSize: 16, color: Colors.grayLight, textAlign: 'center', marginBottom: 40 }}>
          Learning roadmap and other features coming soon...
        </Text>
        <Button title="Logout" onPress={handleLogout} variant="ghost" />
      </View>
    </SafeAreaView>
  );
}
