import type {ReactElement} from 'react';

import {StyleSheet, Text, View} from 'react-native';

import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {AuthService} from '@/infra/auth/AuthService';

import type {AuthStackParamList, MainTabParamList, RootStackParamList} from './navigation.types';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const MainTab = createBottomTabNavigator<MainTabParamList>();

interface PlaceholderScreenProps {
  label: string;
}

function PlaceholderScreen({label}: PlaceholderScreenProps): ReactElement {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{label}</Text>
    </View>
  );
}

function SplashScreen(): ReactElement {
  return <PlaceholderScreen label="Splash" />;
}

function OnboardingScreen(): ReactElement {
  return <PlaceholderScreen label="Onboarding" />;
}

function LoginScreen(): ReactElement {
  return <PlaceholderScreen label="Login" />;
}

function BiometricPromptScreen(): ReactElement {
  return <PlaceholderScreen label="Biometric Prompt" />;
}

function ConsultationTabScreen(): ReactElement {
  return <PlaceholderScreen label="Consultation" />;
}

function ShopTabScreen(): ReactElement {
  return <PlaceholderScreen label="Shop" />;
}

function HealthTabScreen(): ReactElement {
  return <PlaceholderScreen label="Health" />;
}

function AuthNavigator(): ReactElement {
  return (
    <AuthStack.Navigator screenOptions={{headerShown: false}}>
      <AuthStack.Screen name="Splash" component={SplashScreen} />
      <AuthStack.Screen name="Onboarding" component={OnboardingScreen} />
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="BiometricPrompt" component={BiometricPromptScreen} />
    </AuthStack.Navigator>
  );
}

function MainTabsNavigator(): ReactElement {
  return (
    <MainTab.Navigator screenOptions={{headerShown: false}}>
      <MainTab.Screen name="ConsultationTab" component={ConsultationTabScreen} />
      <MainTab.Screen name="ShopTab" component={ShopTabScreen} />
      <MainTab.Screen name="HealthTab" component={HealthTabScreen} />
    </MainTab.Navigator>
  );
}

export function AppNavigator(): ReactElement {
  const isAuthenticated = AuthService.isAuthenticated();

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{headerShown: false}}>
        {isAuthenticated ? (
          <RootStack.Screen name="Main" component={MainTabsNavigator} />
        ) : (
          <RootStack.Screen name="Auth" component={AuthNavigator} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, alignItems: 'center', justifyContent: 'center'},
  title: {fontSize: 18, fontWeight: '600'},
});
