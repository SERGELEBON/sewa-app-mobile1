import React, { useState } from 'react';
import {
  TextInput,
  View,
  Text,
  TouchableOpacity,
  TextInputProps,
} from 'react-native';
import { Colors } from '../constants/colors';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isPassword?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  isPassword = false,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={{ width: '100%' }}>
      {label && (
        <Text
          style={{
            fontSize: 14,
            fontWeight: '500',
            color: Colors.grayLight,
            marginBottom: 8,
          }}
        >
          {label}
        </Text>
      )}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: Colors.charcoal,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: error
            ? '#EF4444'
            : isFocused
            ? Colors.gold
            : Colors.grayDark,
          paddingHorizontal: 16,
          paddingVertical: 12,
        }}
      >
        {leftIcon && <View style={{ marginRight: 12 }}>{leftIcon}</View>}
        <TextInput
          style={{
            flex: 1,
            fontSize: 16,
            color: Colors.white,
          }}
          placeholderTextColor={Colors.grayMedium}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          secureTextEntry={isPassword && !showPassword}
          {...props}
        />
        {isPassword && (
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={{ marginLeft: 12 }}
          >
            <Text style={{ fontSize: 20, color: Colors.grayLight }}>
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </Text>
          </TouchableOpacity>
        )}
        {rightIcon && !isPassword && (
          <View style={{ marginLeft: 12 }}>{rightIcon}</View>
        )}
      </View>
      {error && (
        <Text
          style={{
            fontSize: 12,
            color: '#EF4444',
            marginTop: 4,
          }}
        >
          {error}
        </Text>
      )}
    </View>
  );
};
