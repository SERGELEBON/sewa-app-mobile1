import React from 'react';
import { View, Text } from 'react-native';
import { Colors } from '../constants/colors';

interface LogoProps {
  size?: number;
}

export const Logo: React.FC<LogoProps> = ({ size = 120 }) => {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: Colors.charcoal,
        borderWidth: 3,
        borderColor: Colors.gold,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: Colors.gold,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
      }}
    >
      <Text style={{ fontSize: size * 0.4, color: Colors.gold }}>🎓</Text>
      <Text
        style={{
          fontSize: size * 0.12,
          fontWeight: '700',
          color: Colors.white,
          marginTop: size * 0.05,
        }}
      >
        SEWA
      </Text>
    </View>
  );
};
