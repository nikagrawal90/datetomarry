import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors, textStyles } from '../theme';

// Import screens
import {
  SplashScreen,
  OnboardingScreen,
  PhoneLoginScreen,
  OTPVerificationScreen,
  ProfileCreationScreen,
  DiscoveryScreen,
  MatchScreen,
  ChatScreen,
  MatchesScreen,
  ProfileScreen,
  DateIdeasScreen,
} from '../screens';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Main tab navigator
const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary.main,
        tabBarInactiveTintColor: colors.neutral.gray,
        tabBarLabelStyle: {
          ...textStyles.caption,
          fontFamily: 'Inter_600SemiBold',
        },
        tabBarStyle: {
          backgroundColor: colors.background.card,
          borderTopColor: colors.neutral.lightGray,
          paddingTop: 8,
          paddingBottom: 8,
          height: 60,
        },
      }}
    >
      <Tab.Screen
        name="Discover"
        component={DiscoveryScreen}
        options={{
          tabBarIcon: ({ color }) => <TabIcon icon="🔥" color={color} />,
        }}
      />
      <Tab.Screen
        name="Matches"
        component={MatchesScreen}
        options={{
          tabBarIcon: ({ color }) => <TabIcon icon="💬" color={color} />,
        }}
      />
      <Tab.Screen
        name="DateIdeas"
        component={DateIdeasScreen}
        options={{
          tabBarLabel: 'Date Ideas',
          tabBarIcon: ({ color }) => <TabIcon icon="💡" color={color} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color }) => <TabIcon icon="👤" color={color} />,
        }}
      />
    </Tab.Navigator>
  );
};

// Simple tab icon component
const TabIcon = ({ icon, color }) => (
  <Text style={{ fontSize: 24, color }}>{icon}</Text>
);

// Root navigator
export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="PhoneLogin" component={PhoneLoginScreen} />
        <Stack.Screen
          name="OTPVerification"
          component={OTPVerificationScreen}
        />
        <Stack.Screen
          name="ProfileCreation"
          component={ProfileCreationScreen}
        />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen
          name="Match"
          component={MatchScreen}
          options={{
            presentation: 'modal',
            animation: 'fade',
          }}
        />
        <Stack.Screen name="Chat" component={ChatScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
