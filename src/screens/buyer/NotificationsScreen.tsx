// src/screens/buyer/NotificationsScreen.tsx
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import clsx from 'clsx';

const NotificationsScreen = () => {
    const navigation = useNavigation();
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            title: "Order #5829 Shipped",
            description: "Your order from 'Supreme Textiles' has been dispatched.",
            time: "5m ago",
            unread: true,
            icon: "local-shipping",
        },
        {
            id: 2,
            title: "New Message from Seller",
            description: "Supreme Textiles sent you a new message regarding your inquiry.",
            time: "1h ago",
            unread: true,
            icon: "chat-bubble",
        },
        {
            id: 3,
            title: "Invoice #INV-2023-015 is due",
            description: "Your invoice for order #5820 is due in 3 days.",
            time: "Yesterday",
            unread: false,
            icon: "receipt",
        },
         {
            id: 4,
            title: "New Product Alert",
            description: "ABC Fabrics has added a new line of organic cotton products.",
            time: "2 days ago",
            unread: false,
            icon: "star",
        }
    ]);

    const markAllRead = () => {
        setNotifications(notifications.map(n => ({ ...n, unread: false })));
    };

    const clearAll = () => {
        setNotifications([]);
    };

    const getIconName = (icon: string): any => {
        switch(icon) {
            case 'local-shipping': return 'car-outline';
            case 'chat-bubble': return 'chatbubble-outline';
            case 'receipt': return 'receipt-outline';
            case 'star': return 'star-outline';
            default: return 'notifications-outline';
        }
    }

    return (
        <SafeAreaView className="flex-1 bg-white dark:bg-background-dark">
            <StatusBar barStyle="dark-content" />
            <View className="flex-row items-center justify-between p-4 bg-white/80 dark:bg-background-dark/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
                <TouchableOpacity
                    className="w-12 items-start"
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color="#1f2937" />
                </TouchableOpacity>
                <Text className="text-lg font-bold text-center flex-1 text-gray-900 dark:text-gray-50">Notifications</Text>
                <View className="w-12" />
            </View>

            <View className="flex-row justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark">
                <TouchableOpacity onPress={markAllRead}>
                    <Text className="text-gray-900 dark:text-gray-50 text-sm font-bold">Mark all as read</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={clearAll}>
                    <Text className="text-red-600 dark:text-red-500 text-sm font-bold">Clear all</Text>
                </TouchableOpacity>
            </View>

            <ScrollView className="flex-1">
                {notifications.length > 0 ? (
                    notifications.map((item) => (
                        <View key={item.id} className="flex-row px-4 py-4 items-center border-b border-gray-200 dark:border-gray-800">
                            <View className={clsx("w-1.5 h-1.5 rounded-full shrink-0 mr-4", item.unread ? "bg-blue-500" : "bg-transparent")} />
                            <View className="flex-row items-center flex-1 gap-4">
                                <View className="flex items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 shrink-0 w-12 h-12">
                                     <Ionicons name={getIconName(item.icon)} size={24} color="#1f2937" />
                                </View>
                                <View className="flex-1">
                                    <Text className="text-gray-900 dark:text-gray-50 text-base font-medium">{item.title}</Text>
                                    <Text className="text-gray-500 dark:text-gray-400 text-sm">{item.description}</Text>
                                </View>
                            </View>
                            <Text className="text-gray-500 dark:text-gray-400 text-sm ml-2">{item.time}</Text>
                        </View>
                    ))
                ) : (
                    <View className="flex-1 items-center justify-center py-20 px-10">
                         <View className="items-center justify-center w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full mb-6">
                            <Ionicons name="notifications-off-outline" size={40} color="#6b7280" />
                        </View>
                        <Text className="text-lg font-bold text-gray-900 dark:text-gray-50">You're all caught up!</Text>
                        <Text className="text-gray-500 dark:text-gray-400 mt-2 text-center">There are no new notifications for you right now.</Text>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
};

export default NotificationsScreen;
