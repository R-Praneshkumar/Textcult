import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  Dimensions
} from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { ChevronDown } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

const LoginScreen = ({ navigation }: any) => {
  const [activeTab, setActiveTab] = useState('login'); // 'signup' or 'login'
  const [userType, setUserType] = useState('Buyer'); // 'Buyer' or 'Seller'
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleLogin = () => {
    // Navigate to OTP screen
    navigation.navigate('Otp', { phone: phoneNumber });
  };

  return (
    <ImageBackground
      source={{ uri: 'https://lh3.googleusercontent.com/drive-viewer/AKGpihZVqJjJ-k8x5Wq8Oep4aa9OOUO3QO_GTCpSX8O_3dHO4mQYtU6fTlcF9p2KyOEc4CNE_C2vOQ_6k0Z81O0d-b2a=s1600' }}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <StatusBar style="light" />
      <LinearGradient
        colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.7)']}
        style={styles.gradientOverlay}
      >
        <SafeAreaView style={styles.safeArea}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.keyboardView}
          >
            <ScrollView contentContainerStyle={styles.scrollContent}>

              {/* Main Card Container */}
              <View style={styles.cardContainer}>
                <BlurView intensity={80} tint="dark" style={styles.blurContainer}>
                  <View style={styles.contentContainer}>

                    {/* Header */}
                    <View style={styles.header}>
                      <Text style={styles.title}>Welcome Back</Text>
                      <Text style={styles.subtitle}>Enter your details to proceed</Text>
                    </View>

                    {/* Tabs */}
                    <View style={styles.tabContainer}>
                      <TouchableOpacity
                        style={[styles.tab, activeTab === 'signup' && styles.activeTab]}
                        onPress={() => setActiveTab('signup')}
                      >
                        <Text style={[styles.tabText, activeTab === 'signup' && styles.activeTabText]}>
                          Sign Up
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.tab, activeTab === 'login' && styles.activeTab]}
                        onPress={() => setActiveTab('login')}
                      >
                        <Text style={[styles.tabText, activeTab === 'login' && styles.activeTabText]}>
                          Log In
                        </Text>
                      </TouchableOpacity>
                    </View>

                    {/* Form */}
                    <View style={styles.formContainer}>

                      {/* User Type Dropdown */}
                      <View style={styles.inputGroup}>
                        <Text style={styles.label}>I am a</Text>
                        <TouchableOpacity
                          style={styles.dropdownButton}
                          onPress={() => setIsDropdownOpen(!isDropdownOpen)}
                        >
                          <Text style={styles.dropdownText}>{userType}</Text>
                          <ChevronDown size={20} color="#f2f2f2" />
                        </TouchableOpacity>

                        {isDropdownOpen && (
                          <View style={styles.dropdownMenu}>
                            <TouchableOpacity
                              style={styles.dropdownItem}
                              onPress={() => {
                                setUserType('Buyer');
                                setIsDropdownOpen(false);
                              }}
                            >
                              <Text style={styles.dropdownItemText}>Buyer</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                              style={styles.dropdownItem}
                              onPress={() => {
                                setUserType('Seller');
                                setIsDropdownOpen(false);
                              }}
                            >
                              <Text style={styles.dropdownItemText}>Seller</Text>
                            </TouchableOpacity>
                          </View>
                        )}
                      </View>

                      {/* Phone Number Input */}
                      <View style={styles.inputGroup}>
                        <Text style={styles.label}>Phone Number</Text>
                        <TextInput
                          style={styles.input}
                          placeholder="Enter your phone number"
                          placeholderTextColor="#a6a6a6"
                          keyboardType="phone-pad"
                          value={phoneNumber}
                          onChangeText={setPhoneNumber}
                        />
                      </View>

                      {/* Submit Button */}
                      <TouchableOpacity style={styles.submitButton} onPress={handleLogin}>
                        <Text style={styles.submitButtonText}>
                          {activeTab === 'login' ? 'Log In' : 'Sign Up'}
                        </Text>
                      </TouchableOpacity>

                    </View>

                  </View>
                </BlurView>
              </View>

            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </LinearGradient>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  cardContainer: {
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    backgroundColor: 'rgba(25, 25, 25, 0.4)', // Fallback for Android sometimes
    width: '100%',
    maxWidth: 480, // Prevent becoming too wide on tablets
    alignSelf: 'center',
  },
  blurContainer: {
    padding: 24,
  },
  contentContainer: {
    width: '100%',
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontFamily: 'Manrope',
    fontSize: 32,
    fontWeight: '700',
    color: '#f2f2f2',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'Manrope',
    fontSize: 16,
    color: '#a6a6a6',
    textAlign: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 32,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  tabText: {
    fontFamily: 'Manrope',
    fontSize: 16,
    color: '#a6a6a6',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#f2f2f2',
    fontWeight: '600',
  },
  formContainer: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
    zIndex: 10, // For dropdown
  },
  label: {
    fontFamily: 'Manrope',
    fontSize: 14,
    color: '#f2f2f2',
    fontWeight: '500',
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 12,
    padding: 16,
    color: '#f2f2f2',
    fontSize: 16,
    fontFamily: 'Manrope',
  },
  dropdownButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 12,
    padding: 16,
  },
  dropdownText: {
    color: '#f2f2f2',
    fontSize: 16,
    fontFamily: 'Manrope',
  },
  dropdownMenu: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    marginTop: 4,
    backgroundColor: '#252525',
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 12,
    zIndex: 100,
    overflow: 'hidden',
  },
  dropdownItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  dropdownItemText: {
    color: '#f2f2f2',
    fontSize: 16,
    fontFamily: 'Manrope',
  },
  submitButton: {
    backgroundColor: '#f2f2f2',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonText: {
    color: '#191919',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'Manrope',
  },
});

export default LoginScreen;
