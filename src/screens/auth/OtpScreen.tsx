// src/screens/auth/OtpScreen.tsx
import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDispatch } from 'react-redux';
import { AuthStackParamList } from '../../navigation/AuthNavigator';
import Button from '../../components/Button';
import { verifyOtp } from '../../services/api';
import { loginSuccess } from '../../store/authSlice';

type OtpScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Otp'>;
type OtpScreenRouteProp = RouteProp<AuthStackParamList, 'Otp'>;

const OtpScreen = () => {
  const navigation = useNavigation<OtpScreenNavigationProp>();
  const route = useRoute<OtpScreenRouteProp>();
  const { phone } = route.params;
  const dispatch = useDispatch();

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const inputs = useRef<Array<TextInput | null>>([]);

  const handleOtpChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length !== 6) return;

    setLoading(true);
    try {
      const response: any = await verifyOtp(code);
      if (response.success) {
        dispatch(loginSuccess({ token: response.token, user: response.user }));
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-white dark:bg-background-dark p-6 justify-center items-center">
      <View className="w-full max-w-sm">
        <View className="text-center mb-8">
          <Text className="text-2xl font-bold text-text-light-primary dark:text-text-dark-primary text-center mb-2">
            Enter Verification Code
          </Text>
          <Text className="text-sm text-text-light-secondary dark:text-text-dark-secondary text-center">
            A 6-digit code has been sent to {phone}.
          </Text>
        </View>

        <View className="flex-row justify-between gap-2 mb-8">
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputs.current[index] = ref)}
              className="w-12 h-14 border border-slate-200 dark:border-slate-700 bg-background-light dark:bg-card-dark rounded-lg text-center text-2xl font-bold text-text-light-primary dark:text-text-dark-primary focus:border-primary focus:ring-primary"
              style={{ width: 48, height: 56, borderWidth: 1 }}
              maxLength={1}
              keyboardType="number-pad"
              value={digit}
              onChangeText={(text) => handleOtpChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
            />
          ))}
        </View>

        <Button
          title="Verify OTP"
          onPress={handleVerify}
          loading={loading}
          disabled={otp.some((d) => !d)}
        />

        <View className="mt-6 flex-row justify-center items-center">
          <Text className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
            Didn't receive the code?
          </Text>
          <TouchableOpacity className="ml-2">
            <Text className="text-sm font-semibold text-primary">Resend OTP</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default OtpScreen;
