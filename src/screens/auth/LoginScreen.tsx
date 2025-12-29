// src/screens/auth/LoginScreen.tsx
import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AuthNavigator';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { loginUser } from '../../services/api';

type LoginScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Login'>;

const LoginScreen = () => {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!phone) return;
    setLoading(true);
    try {
      await loginUser(phone);
      navigation.navigate('Otp', { phone });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-white dark:bg-background-dark"
    >
        <ScrollView contentContainerStyle={{flexGrow: 1, justifyContent: 'center'}}>
      <View className="flex-1 p-6 justify-center">
        <View className="items-center mb-10">
          <Text className="text-3xl font-bold text-primary mb-2 font-display">Welcome Back</Text>
          <Text className="text-text-light-secondary dark:text-text-dark-secondary text-center">
            Enter your mobile number to login or sign up
          </Text>
        </View>

        <View className="space-y-6">
          <Input
            label="Phone Number"
            placeholder="+1 234 567 8900"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            autoFocus
          />

          <Button
            title="Continue"
            onPress={handleLogin}
            loading={loading}
            disabled={!phone}
          />
        </View>

        <TouchableOpacity
            onPress={() => navigation.navigate('ForgotPassword')}
            className="mt-6 items-center"
        >
            <Text className="text-primary font-medium">Forgot Password?</Text>
        </TouchableOpacity>

      </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;
