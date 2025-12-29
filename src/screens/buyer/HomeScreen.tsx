// src/screens/buyer/HomeScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, Image, FlatList, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { fetchOrders } from '../../services/api';
import { setOrders, setLoading } from '../../store/ordersSlice';

const HomeScreen = () => {
    const navigation = useNavigation<any>();
    const dispatch = useDispatch();
    const { history: orders, loading } = useSelector((state: RootState) => state.orders);

    useEffect(() => {
        dispatch(setLoading(true));
        fetchOrders().then((data: any) => {
            dispatch(setOrders(data));
            dispatch(setLoading(false));
        });
    }, [dispatch]);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Delivered':
                return {
                    bg: 'bg-green-100 dark:bg-green-900',
                    text: 'text-green-800 dark:text-green-300'
                };
            case 'Pending':
                 return {
                    bg: 'bg-yellow-100 dark:bg-yellow-900',
                    text: 'text-yellow-800 dark:text-yellow-300'
                };
            case 'Cancelled':
                 return {
                    bg: 'bg-red-100 dark:bg-red-900',
                    text: 'text-red-800 dark:text-red-300'
                };
            default:
                 return {
                    bg: 'bg-gray-100',
                    text: 'text-gray-800'
                };
        }
    };

    const renderOrderItem = ({ item }: any) => {
        const statusStyle = getStatusColor(item.status);
        return (
        <View className="bg-card-light dark:bg-card-dark rounded-lg shadow-md p-4 mb-4 mx-4">
            <View className="flex-row justify-between items-start mb-4">
                <View>
                    <Text className="font-bold text-lg text-text-light-primary dark:text-text-dark-primary">{item.id}</Text>
                    <Text className="text-sm text-text-light-secondary dark:text-text-dark-secondary">{item.date}</Text>
                </View>
                <View className="items-end">
                    <Text className="font-semibold text-lg text-text-light-primary dark:text-text-dark-primary">{item.total}</Text>
                    <View className={`px-2.5 py-0.5 rounded-full mt-1 ${statusStyle.bg}`}>
                         <Text className={`text-xs font-medium ${statusStyle.text}`}>
                             {item.status}
                         </Text>
                    </View>
                </View>
            </View>
            <View className="border-t border-slate-200 dark:border-slate-600 pt-4 space-y-3">
                {item.items.map((prod: any, idx: number) => (
                    <View key={idx} className="flex-row items-center mb-3">
                        <Image
                            source={{ uri: prod.image }}
                            className="w-16 h-16 rounded-md mr-4"
                            resizeMode="cover"
                        />
                        <View>
                            <Text className="font-medium text-text-light-primary dark:text-text-dark-primary">{prod.name}</Text>
                            <Text className="text-sm text-text-light-secondary dark:text-text-dark-secondary">{prod.qty}</Text>
                            <Text className="text-sm font-medium text-text-light-primary dark:text-text-dark-primary">{prod.price}</Text>
                        </View>
                    </View>
                ))}
            </View>
        </View>
    );
    };

    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
            <StatusBar barStyle="dark-content" />
            <View className="flex-row items-center justify-between p-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700">
                <TouchableOpacity
                    className="p-2 -ml-2"
                    onPress={() => (navigation as any).openDrawer()}
                >
                    <Ionicons name="menu" size={24} color="#0f172a" />
                </TouchableOpacity>
                <Text className="text-xl font-semibold text-text-light-primary dark:text-text-dark-primary">Order History</Text>
                <TouchableOpacity className="p-2">
                     <Ionicons name="home-outline" size={24} color="#0f172a" />
                </TouchableOpacity>
            </View>

            <FlatList
                data={orders}
                renderItem={renderOrderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingVertical: 16 }}
                ListEmptyComponent={
                    <View className="flex-1 items-center justify-center pt-20">
                        <Text className="text-text-light-secondary dark:text-text-dark-secondary">No orders found.</Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
};

export default HomeScreen;
