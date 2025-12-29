// src/screens/buyer/ProfileScreen.tsx
import React, { useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { logout } from '../../store/authSlice';
import Button from '../../components/Button';

const ProfileScreen = () => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const { user } = useSelector((state: RootState) => state.auth);

    const handleLogout = () => {
        dispatch(logout());
    };

    return (
        <SafeAreaView className="flex-1 bg-white dark:bg-background-dark">
            <StatusBar barStyle="dark-content" />
            <View className="flex-row items-center justify-between p-4 bg-white dark:bg-background-dark border-b border-gray-200 dark:border-gray-700">
                <TouchableOpacity
                    className="w-10 h-10 items-center justify-center"
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color="#111827" />
                </TouchableOpacity>
                <Text className="text-gray-900 dark:text-white text-lg font-bold">My Profile</Text>
                 <TouchableOpacity
                    className="w-10 h-10 items-center justify-center"
                    onPress={() => (navigation as any).navigate('Home')}
                >
                    <Ionicons name="home-outline" size={24} color="#111827" />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={{ padding: 16 }}>
                <View className="items-center mb-8 pt-8 pb-4">
                    <Text className="text-gray-900 dark:text-white text-[22px] font-bold text-center mb-1">
                        {user?.name || "Textile Innovations Inc."}
                    </Text>
                    <Text className="text-gray-500 dark:text-gray-400 text-base font-normal text-center">
                        {user?.email || "alex.doe@textileinnovations.com"}
                    </Text>
                </View>

                <Button
                    title="Edit Profile"
                    onPress={() => {}}
                    variant="primary"
                    className="mb-8 w-full max-w-sm self-center bg-gray-900 dark:bg-gray-700"
                    textClassName="text-white"
                />

                <View className="mb-8">
                    <Text className="text-gray-900 dark:text-white text-lg font-bold mb-2 pt-4">Profile Details</Text>
                    <View className="bg-gray-50 dark:bg-card-dark p-4 rounded-xl">
                        <View className="flex-row justify-between border-b border-gray-200 dark:border-gray-600 py-4">
                            <Text className="text-gray-500 dark:text-gray-400 text-sm">Company Name</Text>
                            <Text className="text-gray-900 dark:text-white text-sm text-right">Textile Innovations Inc.</Text>
                        </View>
                        <View className="flex-row justify-between border-b border-gray-200 dark:border-gray-600 py-4">
                            <Text className="text-gray-500 dark:text-gray-400 text-sm">Contact Person</Text>
                            <Text className="text-gray-900 dark:text-white text-sm text-right">{user?.name || "Alex Doe"}</Text>
                        </View>
                        <View className="flex-row justify-between border-b border-gray-200 dark:border-gray-600 py-4">
                            <Text className="text-gray-500 dark:text-gray-400 text-sm">Phone Number</Text>
                            <Text className="text-gray-900 dark:text-white text-sm text-right">{user?.phone || "+1 (555) 123-4567"}</Text>
                        </View>
                        <View className="flex-row justify-between pt-4">
                            <Text className="text-gray-500 dark:text-gray-400 text-sm">Business Address</Text>
                            <Text className="text-gray-900 dark:text-white text-sm text-right max-w-[50%]">123 Fabric Lane, Suite 404, Weaverville, TX 78701</Text>
                        </View>
                    </View>
                </View>

                <View className="mb-8">
                    <Text className="text-gray-900 dark:text-white text-lg font-bold mb-2 pt-4">Order Overview</Text>
                    <View className="flex-row gap-4">
                        <View className="flex-1 items-center justify-center p-4 bg-gray-50 dark:bg-card-dark rounded-xl">
                            <Text className="text-3xl font-bold text-blue-600">34</Text>
                            <Text className="text-sm text-gray-500 dark:text-gray-400">Total Orders</Text>
                        </View>
                        <View className="flex-1 items-center justify-center p-4 bg-gray-50 dark:bg-card-dark rounded-xl">
                            <Text className="text-3xl font-bold text-orange-400">5</Text>
                            <Text className="text-sm text-gray-500 dark:text-gray-400">In Progress</Text>
                        </View>
                        <View className="flex-1 items-center justify-center p-4 bg-gray-50 dark:bg-card-dark rounded-xl">
                            <Text className="text-3xl font-bold text-green-500">29</Text>
                            <Text className="text-sm text-gray-500 dark:text-gray-400">Completed</Text>
                        </View>
                    </View>
                </View>

                <Button
                    title="Logout"
                    onPress={handleLogout}
                    variant="outline"
                    className="mb-8 w-full max-w-sm self-center border-red-500"
                    textClassName="text-red-500"
                />
            </ScrollView>
        </SafeAreaView>
    );
};

export default ProfileScreen;
