import { Tabs } from 'expo-router'
import React from 'react'
import { FontAwesome } from '@expo/vector-icons';

const Layout = () => {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#5f77aaff'}}>
        <Tabs.Screen
            name="index"
            options={{
                title: 'Home',
                headerShown: false,
                tabBarIcon: ({ color }) => <FontAwesome name="home" size={24} color={color} />
            }}
        />
        <Tabs.Screen
            name="search"
            options={{
                title: 'Search',
                headerShown: false,
                tabBarIcon: ({ color }) => <FontAwesome name="search" size={20} color={color} />
            }}
        />
        <Tabs.Screen
            name="profile"
            options={{
                title: 'Profile',
                headerShown: false,
                tabBarIcon: ({ color }) => <FontAwesome name="user" size={24} color={color} />
            }}
        />
    </Tabs>
  )
}

export default Layout