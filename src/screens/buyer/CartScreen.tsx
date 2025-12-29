// src/screens/buyer/CartScreen.tsx
import React, { useEffect } from 'react';
import { View, Text, Image, FlatList, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { fetchCart } from '../../services/api';
import { setCart, removeFromCart } from '../../store/cartSlice';
import Button from '../../components/Button';

const CartScreen = () => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const { items, total } = useSelector((state: RootState) => state.cart);

    useEffect(() => {
        fetchCart().then((data: any) => {
            dispatch(setCart(data));
        });
    }, [dispatch]);

    const renderItem = ({ item }: any) => (
        <View className="bg-card-light dark:bg-card-dark rounded-lg shadow-md p-4 mb-4 mx-4">
             <View className="flex-row items-center">
                 <Image
                    source={{ uri: item.image }}
                    className="w-20 h-20 rounded-md mr-4"
                    resizeMode="cover"
                />
                <View className="flex-1">
                    <Text className="font-bold text-base text-text-light-primary dark:text-text-dark-primary mb-1">{item.name}</Text>
                    <Text className="text-sm text-text-light-secondary dark:text-text-dark-secondary mb-1">Qty: {item.qty}</Text>
                    <Text className="text-sm font-semibold text-primary">${item.price.toFixed(2)}</Text>
                </View>
                <TouchableOpacity
                    onPress={() => dispatch(removeFromCart(item.id))}
                    className="p-2"
                >
                    <Ionicons name="trash-outline" size={24} color="#ef4444" />
                </TouchableOpacity>
             </View>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
            <StatusBar barStyle="dark-content" />
            <View className="flex-row items-center justify-between p-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700">
                <TouchableOpacity
                    className="p-2 -ml-2"
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color="#0f172a" />
                </TouchableOpacity>
                <Text className="text-xl font-semibold text-text-light-primary dark:text-text-dark-primary">My Cart</Text>
                 <TouchableOpacity
                    className="p-2"
                    onPress={() => (navigation as any).navigate('Home')}
                >
                    <Ionicons name="home-outline" size={24} color="#0f172a" />
                </TouchableOpacity>
            </View>

            <FlatList
                data={items}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingVertical: 16 }}
                ListFooterComponent={
                    <View className="p-4 bg-card-light dark:bg-card-dark mx-4 rounded-lg shadow-sm mt-4">
                        <View className="flex-row justify-between mb-2">
                            <Text className="text-text-light-secondary dark:text-text-dark-secondary">Subtotal</Text>
                            <Text className="font-medium text-text-light-primary dark:text-text-dark-primary">${total.toFixed(2)}</Text>
                        </View>
                         <View className="flex-row justify-between mb-4">
                            <Text className="text-text-light-secondary dark:text-text-dark-secondary">Tax (10%)</Text>
                            <Text className="font-medium text-text-light-primary dark:text-text-dark-primary">${(total * 0.1).toFixed(2)}</Text>
                        </View>
                        <View className="flex-row justify-between border-t border-slate-200 dark:border-slate-600 pt-4 mb-6">
                            <Text className="text-lg font-bold text-text-light-primary dark:text-text-dark-primary">Total</Text>
                            <Text className="text-lg font-bold text-primary">${(total * 1.1).toFixed(2)}</Text>
                        </View>
                        <Button title="Checkout" onPress={() => {}} />
                    </View>
                }
                ListEmptyComponent={
                    <View className="flex-1 items-center justify-center pt-20">
                         <Ionicons name="cart-outline" size={64} color="#94a3b8" />
                        <Text className="text-text-light-secondary dark:text-text-dark-secondary mt-4">Your cart is empty.</Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
};

export default CartScreen;
