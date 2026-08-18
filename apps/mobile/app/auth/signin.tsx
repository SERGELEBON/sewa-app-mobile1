import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Colors } from '../../constants/colors';
import { authAPI } from '../../utils/api';
import { useAuthStore } from '../../store/authStore';

export default function SignInScreen() {
  const router = useRouter();
  const { setUser, setToken, setLoading, setError, isLoading } = useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignIn = async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);
      setError(null);

      const response = await authAPI.login({ email, password });
      const { user, token } = response.data;

      setUser(user);
      setToken(token);

      // Navigate to home
      router.replace('/home');
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || 'Sign in failed. Please try again.';
      setError(errorMessage);
      Alert.alert('Sign In Failed', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleSocialSignIn = (provider: 'google' | 'apple') => {
    Alert.alert('Coming Soon', `${provider} sign in will be available soon`);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.navyDark }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            padding: 24,
            justifyContent: 'center',
          }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo Icon */}
          <View style={{ alignItems: 'center', marginBottom: 32 }}>
            <View
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                backgroundColor: Colors.charcoal,
                justifyContent: 'center',
                alignItems: 'center',
                borderWidth: 2,
                borderColor: Colors.gold,
              }}
            >
              <Text style={{ fontSize: 32, color: Colors.gold }}>🎓</Text>
            </View>
          </View>

          {/* Title */}
          <Text
            style={{
              fontSize: 24,
              fontWeight: '700',
              color: Colors.gold,
              textAlign: 'center',
              marginBottom: 8,
            }}
          >
            SEWA Learning
          </Text>

          {/* Tagline */}
          <Text
            style={{
              fontSize: 14,
              color: Colors.grayLight,
              textAlign: 'center',
              marginBottom: 40,
            }}
          >
            Elevate your academic journey
          </Text>

          {/* Form */}
          <View style={{ gap: 16, marginBottom: 24 }}>
            <Input
              placeholder="Email Address"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email}
            />

            <Input
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              isPassword
              error={errors.password}
            />
          </View>

          {/* Forgot Password */}
          <TouchableOpacity style={{ alignItems: 'flex-end', marginBottom: 24 }}>
            <Text style={{ fontSize: 14, color: Colors.gold, fontWeight: '500' }}>
              Forgot Password?
            </Text>
          </TouchableOpacity>

          {/* Sign In Button */}
          <Button
            title="Sign In"
            onPress={handleSignIn}
            variant="secondary"
            fullWidth
            loading={isLoading}
          />

          {/* Divider */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginVertical: 32,
            }}
          >
            <View style={{ flex: 1, height: 1, backgroundColor: Colors.grayDark }} />
            <Text
              style={{
                paddingHorizontal: 16,
                fontSize: 12,
                color: Colors.grayMedium,
                textTransform: 'uppercase',
              }}
            >
              Or continue with
            </Text>
            <View style={{ flex: 1, height: 1, backgroundColor: Colors.grayDark }} />
          </View>

          {/* Social Buttons */}
          <View style={{ flexDirection: 'row', gap: 12, marginBottom: 32 }}>
            <TouchableOpacity
              onPress={() => handleSocialSignIn('google')}
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                backgroundColor: Colors.charcoalLight,
                padding: 12,
                borderRadius: 12,
              }}
            >
              <Text style={{ fontSize: 20 }}>🔵</Text>
              <Text style={{ fontSize: 14, color: Colors.white, fontWeight: '500' }}>
                Google
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleSocialSignIn('apple')}
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                backgroundColor: Colors.charcoalLight,
                padding: 12,
                borderRadius: 12,
              }}
            >
              <Text style={{ fontSize: 20 }}>🍎</Text>
              <Text style={{ fontSize: 14, color: Colors.white, fontWeight: '500' }}>
                Apple
              </Text>
            </TouchableOpacity>
          </View>

          {/* Sign Up Link */}
          <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
            <Text style={{ fontSize: 14, color: Colors.grayLight }}>
              Don't have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => router.push('/auth/signup')}>
              <Text style={{ fontSize: 14, color: Colors.gold, fontWeight: '600' }}>
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>

          {/* Footer Links */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              gap: 24,
              marginTop: 40,
            }}
          >
            <TouchableOpacity>
              <Text style={{ fontSize: 12, color: Colors.grayMedium }}>
                Privacy Policy
              </Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={{ fontSize: 12, color: Colors.grayMedium }}>
                Terms of Service
              </Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={{ fontSize: 12, color: Colors.grayMedium }}>
                Help Center
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
