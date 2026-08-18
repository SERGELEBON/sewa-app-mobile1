import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  View,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/colors';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  fullWidth = false,
  loading = false,
  disabled = false,
  icon,
}) => {
  const getContainerStyle = (): ViewStyle => ({
    borderRadius: 16,
    overflow: 'hidden',
    width: fullWidth ? '100%' : undefined,
    opacity: disabled || loading ? 0.6 : 1,
  });

  const getInnerStyle = (): ViewStyle => ({
    paddingVertical: 16,
    paddingHorizontal: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  });

  const getTextStyle = (): TextStyle => ({
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  });

  if (variant === 'primary') {
    return (
      <TouchableOpacity
        style={getContainerStyle()}
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={[Colors.goldLight, Colors.gold]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={getInnerStyle()}
        >
          {loading ? (
            <ActivityIndicator color={Colors.navyDark} />
          ) : (
            <>
              {icon}
              <Text style={[getTextStyle(), { color: Colors.navyDark }]}>
                {title}
              </Text>
            </>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (variant === 'secondary') {
    return (
      <TouchableOpacity
        style={[
          getContainerStyle(),
          { backgroundColor: Colors.blueRoyal },
        ]}
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.8}
      >
        <View style={getInnerStyle()}>
          {loading ? (
            <ActivityIndicator color={Colors.white} />
          ) : (
            <>
              {icon}
              <Text style={[getTextStyle(), { color: Colors.white }]}>
                {title}
              </Text>
            </>
          )}
        </View>
      </TouchableOpacity>
    );
  }

  // Ghost variant
  return (
    <TouchableOpacity
      style={[
        getContainerStyle(),
        {
          borderWidth: 1,
          borderColor: Colors.grayDark,
          backgroundColor: 'transparent',
        },
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      <View style={getInnerStyle()}>
        {loading ? (
          <ActivityIndicator color={Colors.grayLight} />
        ) : (
          <>
            {icon}
            <Text style={[getTextStyle(), { color: Colors.grayLight }]}>
              {title}
            </Text>
          </>
        )}
      </View>
    </TouchableOpacity>
  );
};
