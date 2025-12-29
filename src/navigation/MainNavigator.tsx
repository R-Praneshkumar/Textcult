// src/navigation/MainNavigator.tsx
import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/buyer/HomeScreen';
import CartScreen from '../screens/buyer/CartScreen';
import ProfileScreen from '../screens/buyer/ProfileScreen';
import OrdersScreen from '../screens/buyer/OrdersScreen';
import NotificationsScreen from '../screens/buyer/NotificationsScreen';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from 'nativewind';
import { View, Text, TouchableOpacity, Image } from 'react-native';

const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

const TabNavigator = () => {
    const { colorScheme } = useColorScheme();
    const isDark = colorScheme === 'dark';

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Cart') {
            iconName = focused ? 'cart' : 'cart-outline';
          } else if (route.name === 'Orders') {
            iconName = focused ? 'bag' : 'bag-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          } else {
            iconName = 'alert-circle';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#137fec',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Orders" component={OrdersScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const CustomDrawerContent = (props: any) => {
    return (
        <View className="flex-1 bg-white dark:bg-slate-800 p-6 pt-12">
            <Text className="text-2xl font-bold text-primary mb-8">TextileTrade</Text>
            <View className="space-y-2">
                <TouchableOpacity onPress={() => props.navigation.navigate('Orders')} className="flex-row items-center space-x-3 rounded-lg p-3 bg-blue-100 dark:bg-blue-900/50">
                    <Ionicons name="bag-handle-outline" size={24} color="#137fec" />
                    <Text className="text-primary dark:text-white font-medium">Orders</Text>
                </TouchableOpacity>
                 <TouchableOpacity onPress={() => props.navigation.navigate('Profile')} className="flex-row items-center space-x-3 rounded-lg p-3 hover:bg-slate-100 dark:hover:bg-slate-700">
                    <Ionicons name="person-outline" size={24} color="#94a3b8" />
                    <Text className="text-text-light-secondary dark:text-text-dark-secondary font-medium">Profile</Text>
                </TouchableOpacity>
                 <TouchableOpacity onPress={() => { /* Logout logic */ }} className="flex-row items-center space-x-3 rounded-lg p-3 hover:bg-slate-100 dark:hover:bg-slate-700">
                    <Ionicons name="log-out-outline" size={24} color="#94a3b8" />
                    <Text className="text-text-light-secondary dark:text-text-dark-secondary font-medium">Logout</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const MainNavigator = () => {
  return (
    <Drawer.Navigator
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{ headerShown: false }}
    >
      <Drawer.Screen name="Tabs" component={TabNavigator} />
      <Drawer.Screen name="Notifications" component={NotificationsScreen} />
    </Drawer.Navigator>
  );
};

export default MainNavigator;
