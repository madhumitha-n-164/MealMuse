import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import * as SplashScreen from 'expo-splash-screen';
import * as Font from 'expo-font';
import { FontAwesome, Feather } from '@expo/vector-icons';

import SplashScreenComponent from './screens/SplashScreen';
import HomeScreen from './screens/HomeScreen';
import MenuScreen from './screens/MenuScreen';
import AddRecipeScreen from './screens/AddRecipeScreen';
import ProfileScreen from './screens/ProfileScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import LoginScreen from './screens/LoginScreen';

import { RootStackParamList, MainTabParamList } from './types/navigation';

SplashScreen.preventAutoHideAsync();

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const getTabBarIcon = (routeName: keyof MainTabParamList) => {
  const iconMap = {
    Home: <FontAwesome name="home" size={24} />,
    Menu: <Feather name="menu" size={24} />,
    Add: <FontAwesome name="plus-circle" size={24} />,
    Favorites: <FontAwesome name="heart" size={24} />,
    Profile: <FontAwesome name="user" size={24} />,
  };

  return ({ color, size }: { color: string; size: number }) =>
    React.cloneElement(iconMap[routeName], { color, size });
};

function MainTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        tabBarIcon: getTabBarIcon(route.name),
        tabBarActiveTintColor: '#654321',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Menu" component={MenuScreen} />
      <Tab.Screen name="Add" component={AddRecipeScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [fontsLoaded] = Font.useFonts({
    'PlayfairDisplay-Bold': require('./assets/fonts/PlayfairDisplay-Bold.ttf'),
    'SerifPro-Regular': require('./assets/fonts/SourceSerifPro-Regular.ttf'),
  });

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAuthChecked(true), 2000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    (async () => {
      if (fontsLoaded && authChecked) await SplashScreen.hideAsync();
    })();
  }, [fontsLoaded, authChecked]);

  if (!fontsLoaded || !authChecked) return null;

  return (
    <>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {!isLoggedIn ? (
            <>
              <Stack.Screen name="Splash" component={SplashScreenComponent} />
              <Stack.Screen name="Login">
                {(props) => <LoginScreen {...props} setUser={() => setIsLoggedIn(true)} />}
              </Stack.Screen>
            </>
          ) : (
            <Stack.Screen name="MainTabs" component={MainTabs} />
          )}
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="auto" />
    </>
  );
}
