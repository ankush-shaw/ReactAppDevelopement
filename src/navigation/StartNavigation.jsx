import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Home from '../screens/Home'
import Chats from '../screens/Chats'
import Profile from '../screens/Profile'
import Settings from '../screens/Settings'
const Tab = createBottomTabNavigator()
const StartNavigation = () => {
  return (
    <Tab.Navigator>
        <Tab.Screen name="Home" component={Home} />
        <Tab.Screen name="Chats" component={Chats} />
        <Tab.Screen name="Profile" component={Profile} />
        <Tab.Screen name="Settings" component={Settings} />        
    </Tab.Navigator>
  )
}

export default StartNavigation

const styles = StyleSheet.create({})