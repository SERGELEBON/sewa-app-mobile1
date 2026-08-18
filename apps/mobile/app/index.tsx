import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Logo } from '../components/Logo';
import { Button } from '../components/Button';
import { Colors } from '../constants/colors';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.navyDark }}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          padding: 24,
          justifyContent: 'space-between',
        }}
      >
        {/* Logo Section */}
        <View style={{ alignItems: 'center', marginTop: 40 }}>
          <Logo size={120} />
        </View>

        {/* Main Content */}
        <View style={{ flex: 1, justifyContent: 'center', marginTop: 40 }}>
          {/* Label */}
          <Text
            style={{
              fontSize: 12,
              fontWeight: '600',
              color: Colors.gold,
              textAlign: 'center',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              marginBottom: 24,
            }}
          >
            Welcome to SEWA Learning
          </Text>

          {/* Title */}
          <View style={{ marginBottom: 24 }}>
            <Text
              style={{
                fontSize: 32,
                fontWeight: '700',
                color: Colors.white,
                textAlign: 'center',
                lineHeight: 40,
              }}
            >
              Learn English.
            </Text>
            <Text
              style={{
                fontSize: 32,
                fontWeight: '700',
                textAlign: 'center',
                lineHeight: 40,
              }}
            >
              <Text style={{ color: Colors.white }}>Build Your </Text>
              <Text style={{ color: Colors.gold }}>Future.</Text>
            </Text>
          </View>

          {/* Subtitle */}
          <Text
            style={{
              fontSize: 16,
              color: Colors.grayLight,
              textAlign: 'center',
              lineHeight: 24,
              paddingHorizontal: 20,
              marginBottom: 48,
            }}
          >
            Unlock global opportunities with the prestige of world-class
            linguistic mastery.
          </Text>

          {/* CTA Button */}
          <Button
            title="Start Learning →"
            onPress={() => router.push('/auth/signup')}
            variant="primary"
            fullWidth
          />

          {/* Sign In Link */}
          <TouchableOpacity
            onPress={() => router.push('/auth/signin')}
            style={{ marginTop: 20 }}
          >
            <Text
              style={{
                fontSize: 14,
                color: Colors.grayLight,
                textAlign: 'center',
              }}
            >
              I already have an account
            </Text>
          </TouchableOpacity>
        </View>

        {/* Footer Stats */}
        <View style={{ marginTop: 40, paddingTop: 20, borderTopWidth: 1, borderTopColor: Colors.grayDark }}>
          <Text
            style={{
              fontSize: 10,
              fontWeight: '600',
              color: Colors.grayMedium,
              textAlign: 'center',
              letterSpacing: 1,
              textTransform: 'uppercase',
              marginBottom: 12,
            }}
          >
            Excellence in Education
          </Text>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-around',
              alignItems: 'center',
            }}
          >
            <View style={{ alignItems: 'center' }}>
              <Text
                style={{
                  fontSize: 24,
                  fontWeight: '700',
                  color: Colors.gold,
                }}
              >
                12,500+
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: Colors.grayLight,
                  textTransform: 'uppercase',
                }}
              >
                Students
              </Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text
                style={{
                  fontSize: 24,
                  fontWeight: '700',
                  color: Colors.gold,
                }}
              >
                4.9★
              </Text>
              <Text
                style={{
                  fontSize: 12,
                  color: Colors.grayLight,
                  textTransform: 'uppercase',
                }}
              >
                Rating
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
