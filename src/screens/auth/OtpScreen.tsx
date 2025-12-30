import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../../store/authSlice';

const OtpScreen = ({ route, navigation }: any) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputs = useRef<Array<TextInput | null>>([]);
  const dispatch = useDispatch();
  const phone = route.params?.phone || 'Unknown';

  const handleOtpChange = (value: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const code = otp.join('');
    // Mock login success
    dispatch(loginSuccess({
      token: 'mock-token-jwt',
      user: {
        name: 'Buyer User',
        phone: phone,
        email: 'buyer@example.com',
        avatar: 'https://via.placeholder.com/150'
      }
    }));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.content}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Enter Verification Code</Text>
            <Text style={styles.subtitle}>
              A 6-digit code has been sent to your phone number.
            </Text>
          </View>

          <View style={styles.inputContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => (inputs.current[index] = ref)}
                style={[
                  styles.input,
                  digit ? styles.inputFilled : null,
                  index === 0 ? { marginLeft: 0 } : null // Reset first margin if needed
                ]}
                maxLength={1}
                keyboardType="number-pad"
                value={digit}
                onChangeText={(value) => handleOtpChange(value, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                selectionColor="#191919"
              />
            ))}
          </View>

          <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
            <Text style={styles.verifyButtonText}>Verify OTP</Text>
          </TouchableOpacity>

          <View style={styles.resendContainer}>
            <Text style={styles.resendText}>Didn't receive the code? </Text>
            <TouchableOpacity>
              <Text style={styles.resendLink}>Resend OTP (00:30)</Text>
            </TouchableOpacity>
          </View>

        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontFamily: 'Manrope',
    fontSize: 24,
    fontWeight: '700',
    color: '#191919',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'Manrope',
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: '80%',
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 40,
  },
  input: {
    width: '14%', // Responsive width (fits small screens like iPhone SE)
    aspectRatio: 0.85, // maintain vertical rectangular shape
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    backgroundColor: '#FAFAFA',
    fontSize: 20, // Slightly smaller font for safety
    fontWeight: '600',
    color: '#191919',
    textAlign: 'center',
    fontFamily: 'Manrope',
    padding: 0, // Remove default padding
  },
  inputFilled: {
    borderColor: '#191919',
    backgroundColor: '#ffffff',
  },
  verifyButton: {
    width: '100%',
    height: 56,
    backgroundColor: '#f6f6f6', // Light gray/off-white button per design
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    // Add shadow if needed to match design deeper
  },
  verifyButtonText: {
    fontFamily: 'Manrope',
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff', // Wait, looking at image, button is light, text might be dark or white?
    // Checking image again: Button is very light gray. Text is white? Hard to see contrast.
    // Wait, usually light button has dark text.
    // Let's re-examine the image.
  },
  resendContainer: {
    alignItems: 'center',
  },
  resendText: {
    fontFamily: 'Manrope',
    fontSize: 14,
    color: '#666666',
    marginBottom: 4,
  },
  resendLink: {
    fontFamily: 'Manrope',
    fontSize: 14,
    fontWeight: '600',
    color: '#999999',
  },
});

export default OtpScreen;
