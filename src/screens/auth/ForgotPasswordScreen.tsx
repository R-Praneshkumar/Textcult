// src/screens/auth/ForgotPasswordScreen.tsx
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Input from '../../components/Input';
import Button from '../../components/Button';

// Styling variables from html:
// soft-cream: #F9F5F0
// deep-violet: #513B56
// coral: #FF6B6B

const ForgotPasswordScreen = () => {
    const navigation = useNavigation();
    const [email, setEmail] = useState('');

    return (
        <View className="flex-1 bg-[#F9F5F0]">
            <View className="h-16 flex-row items-center justify-between px-4">
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    className="w-10 h-10 items-center justify-center rounded-full hover:bg-white/50"
                >
                    <Ionicons name="arrow-back" size={24} color="#513B56" />
                </TouchableOpacity>
                <View className="flex-row items-center gap-2">
                    <Ionicons name="layers-outline" size={32} color="#FF6B6B" />
                    <Text className="text-xl font-bold text-[#513B56]">TextileFlow</Text>
                </View>
                <View className="w-10" />
            </View>

            <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingBottom: 64, paddingHorizontal: 16 }}>
                <View className="w-full max-w-md mx-auto items-center">
                    <Text className="text-[#513B56] text-3xl font-bold text-center mb-3">
                        Forgot Password?
                    </Text>
                    <Text className="text-[#513B56]/80 text-base text-center leading-relaxed mb-8">
                         Enter the email address associated with your account and we'll send you a link to reset your password.
                    </Text>

                    <View className="w-full mb-8">
                         <Text className="text-[#513B56] text-sm font-semibold mb-2 px-1">Email Address</Text>
                         <View className="relative flex-row items-center w-full">
                            <Ionicons name="mail-outline" size={20} color="rgba(81, 59, 86, 0.4)" style={{ position: 'absolute', left: 16, zIndex: 10 }} />
                            <Input
                                className="w-full h-14 pl-12 pr-4 rounded-full bg-white border-transparent text-[#513B56] text-base shadow-sm focus:border-[#FF6B6B]"
                                placeholder="you@example.com"
                                placeholderTextColor="rgba(81, 59, 86, 0.4)"
                                value={email}
                                onChangeText={setEmail}
                            />
                         </View>
                    </View>

                    <Button
                        title="Send Reset Link"
                        onPress={() => {}}
                        className="w-full rounded-full bg-[#513B56]"
                        textClassName="text-white"
                    />

                </View>
            </ScrollView>
             <View className="p-6 items-center w-full">
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text className="text-sm font-medium text-[#FF6B6B]">Back to Sign In</Text>
                </TouchableOpacity>
             </View>
        </View>
    )
}

export default ForgotPasswordScreen;
