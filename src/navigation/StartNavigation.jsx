import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Home from '../screens/Home'
import Chats from '../screens/Chats'
import Profile from '../screens/Profile'
import Ionicons from "@expo/vector-icons/Ionicons";
import Settings from '../screens/Settings'
const Tab = createBottomTabNavigator()
const StartNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        // Bottom Tab Style
        tabBarStyle: {
          position: 'absolute',
          height: 90,
          elevation: 5,
          paddingBottom: 20,
          paddingTop: 8,
          borderTopWidth: 0,
          shadowColor: "#000",
          shadowOffset: {
            width: 0,
            height: 10,
          },
          shadowOpacity: 0.1,
          shadowRadius: 10,
        },

        // Active & Inactive Colors
        tabBarActiveTintColor: "#6C63FF",
        tabBarInactiveTintColor: "gray",

        // Label Style
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },

        // Icon
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Profile") {
            iconName = focused ? "person" : "person-outline";
          } else if (route.name === "Chats") {
            iconName = focused
              ? "chatbubble"
              : "chatbubble-outline";
          } else if (route.name === "Settings") {
            iconName = focused
              ? "settings"
              : "settings-outline";
          }

          return (
            <Ionicons
              name={iconName}
              size={24}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen component={Home} name="Home" />
      <Tab.Screen component={Profile} name="Profile" />
      <Tab.Screen component={Chats} name="Chats" />
      <Tab.Screen component={Settings} name="Settings" />
    </Tab.Navigator>
  );
};

export default StartNavigation

const styles = StyleSheet.create({})