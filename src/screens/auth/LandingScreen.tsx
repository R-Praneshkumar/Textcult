// src/screens/auth/LandingScreen.tsx
import React, { useRef, useState } from 'react';
import { View, Text, Image, ScrollView, Dimensions, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/AuthNavigator';
import Button from '../../components/Button';

type LandingScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Landing'>;

const SCREEN_WIDTH = Dimensions.get('window').width;

const slides = [
  {
    id: 1,
    title: "Revolutionize Your Textile Business",
    description: "Connect with verified buyers and sellers in the global textile marketplace.",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    title: "Seamless Transactions",
    description: "Secure payments and transparent order tracking at your fingertips.",
    image: "https://images.unsplash.com/photo-1556740758-90de2929e623?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    title: "Wide Range of Products",
    description: "Explore a vast catalog of fabrics, yarns, and textile machinery.",
    image: "https://images.unsplash.com/photo-1620799140408-ed5341cd2431?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  },
];

const LandingScreen = () => {
  const navigation = useNavigation<LandingScreenNavigationProp>();
  const [activeSlide, setActiveSlide] = useState(0);

  const onMomentumScrollEnd = (event: any) => {
    const slide = Math.round(event.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    setActiveSlide(slide);
  };

  return (
    <View className="flex-1 bg-white dark:bg-background-dark">
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onMomentumScrollEnd}
        className="flex-1"
      >
        {slides.map((slide) => (
          <View key={slide.id} style={{ width: SCREEN_WIDTH }} className="flex-1 items-center justify-center p-6">
            <Image
              source={{ uri: slide.image }}
              className="w-full h-2/3 rounded-xl mb-8"
              resizeMode="cover"
            />
            <Text className="text-3xl font-bold text-center text-text-light-primary dark:text-text-dark-primary mb-4 font-display">
              {slide.title}
            </Text>
            <Text className="text-base text-center text-text-light-secondary dark:text-text-dark-secondary px-4">
              {slide.description}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* Pagination Dots */}
      <View className="flex-row justify-center space-x-2 mb-8">
        {slides.map((_, index) => (
          <View
            key={index}
            className={`h-2 rounded-full ${
              activeSlide === index ? 'w-8 bg-primary' : 'w-2 bg-gray-300 dark:bg-gray-600'
            }`}
          />
        ))}
      </View>

      <View className="px-6 mb-12 w-full space-y-4">
        <Button
          title="Get Started"
          onPress={() => navigation.navigate('Login')}
        />
        <Button
          title="Sign Up"
          variant="outline"
          onPress={() => navigation.navigate('Login')}
        />
      </View>
    </View>
  );
};

export default LandingScreen;
