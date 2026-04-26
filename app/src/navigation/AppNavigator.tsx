import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';

import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import QRScannerScreen from '../screens/QRScannerScreen';
import DelegatesScreen from '../screens/DelegatesScreen';
import DelegateDetailsScreen from '../screens/DelegateDetailsScreen';
import ActivityLogsScreen from '../screens/ActivityLogsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import AdminScreen from '../screens/AdminScreen';
import KitsScreen from '../screens/KitsScreen';
import CouponsScreen from '../screens/CouponsScreen';
import EntryScreen from '../screens/EntryScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.primary,
          borderTopWidth: 0,
          height: 64,
          paddingBottom: 10,
          paddingTop: 4,
        },
        tabBarActiveTintColor: Colors.accent,
        tabBarInactiveTintColor: 'rgba(255,255,255,0.35)',
        tabBarLabelStyle: { fontSize: 10, fontWeight: '600' },
        tabBarIcon: ({ color, size }) => {
          const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
            Dashboard: 'grid-outline',
            Scanner:   'qr-code-outline',
            Delegates: 'people-outline',
            Logs:      'list-outline',
            Profile:   'person-outline',
          };
          return <Ionicons name={icons[route.name] ?? 'ellipse-outline'} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Scanner"   component={QRScannerScreen} />
      <Tab.Screen name="Delegates" component={DelegatesScreen} />
      <Tab.Screen name="Logs"      component={ActivityLogsScreen} />
      <Tab.Screen name="Profile"   component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login"            component={LoginScreen} />
        <Stack.Screen name="Main"             component={MainTabs} />
        <Stack.Screen name="DelegateDetails"  component={DelegateDetailsScreen} />
        <Stack.Screen name="Admin"            component={AdminScreen} />
        <Stack.Screen name="Kits"             component={KitsScreen} />
        <Stack.Screen name="Coupons"          component={CouponsScreen} />
        <Stack.Screen name="Entry"            component={EntryScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
