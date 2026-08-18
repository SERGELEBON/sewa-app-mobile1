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

export default function SignUpScreen() {
  const router = useRouter();
  const { setUser, setToken, setLoading, setError, isLoading } = useAuthStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    terms?: string;
  }>({});

  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (!name) {
      newErrors.name = 'Name is required';
    }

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

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!acceptedTerms) {
      newErrors.terms = 'You must accept the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignUp = async () => {
    if (!validateForm()) {
      if (errors.terms) {
        Alert.alert('Terms Required', errors.terms);
      }
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await authAPI.register({ name, email, password });
      const { user, token } = response.data;

      setUser(user);
      setToken(token);

      // Navigate to home
      router.replace('/home');
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || 'Sign up failed. Please try again.';
      setError(errorMessage);
      Alert.alert('Sign Up Failed', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleSocialSignUp = (provider: 'google' | 'apple') => {
    Alert.alert('Coming Soon', `${provider} sign up will be available soon`);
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
            paddingTop: 40,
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
            Create Account
          </Text>

          {/* Tagline */}
          <Text
            style={{
              fontSize: 14,
              color: Colors.grayLight,
              textAlign: 'center',
              marginBottom: 32,
            }}
          >
            Join thousands of learners worldwide
          </Text>

          {/* Form */}
          <View style={{ gap: 16, marginBottom: 24 }}>
            <Input
              placeholder="Full Name"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              error={errors.name}
            />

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

            <Input
              placeholder="Confirm Password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              isPassword
              error={errors.confirmPassword}
            />
          </View>

          {/* Terms Checkbox */}
          <TouchableOpacity
            onPress={() => setAcceptedTerms(!acceptedTerms)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              marginBottom: 24,
            }}
          >
            <View
              style={{
                width: 20,
                height: 20,
                borderRadius: 4,
                borderWidth: 2,
                borderColor: acceptedTerms ? Colors.gold : Colors.grayDark,
                backgroundColor: acceptedTerms ? Colors.gold : 'transparent',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {acceptedTerms && <Text style={{ color: Colors.navyDark, fontSize: 14 }}>✓</Text>}
            </View>
            <Text style={{ fontSize: 12, color: Colors.grayLight, flex: 1 }}>
              I agree to the{' '}
              <Text style={{ color: Colors.gold }}>Terms of Service</Text> and{' '}
              <Text style={{ color: Colors.gold }}>Privacy Policy</Text>
            </Text>
          </TouchableOpacity>

          {/* Sign Up Button */}
          <Button
            title="Create Account"
            onPress={handleSignUp}
            variant="primary"
            fullWidth
            loading={isLoading}
          />

          {/* Divider */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginVertical: 24,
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
          <View style={{ flexDirection: 'row', gap: 12, marginBottom: 24 }}>
            <TouchableOpacity
              onPress={() => handleSocialSignUp('google')}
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
              onPress={() => handleSocialSignUp('apple')}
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

          {/* Sign In Link */}
          <View style={{ flexDirection: 'row', justifyContent: 'center', marginBottom: 24 }}>
            <Text style={{ fontSize: 14, color: Colors.grayLight }}>
              Already have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => router.push('/auth/signin')}>
              <Text style={{ fontSize: 14, color: Colors.gold, fontWeight: '600' }}>
                Sign In
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
