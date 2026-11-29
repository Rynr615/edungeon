// mobile/app/(tabs)/_layout.tsx
import React from "react";
import { Tabs } from "expo-router";
import { Icon } from "../../components/ui/Icon";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#DFB463",
        tabBarInactiveTintColor: "#7A6A55",
        tabBarStyle: {
          backgroundColor: "#140E08",
          borderTopColor: "#332518",
          borderTopWidth: 1,
          height: 64,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
          letterSpacing: 0.4,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ focused, color, size }) => (
            <Icon name="HomeIcon" variant={focused ? "solid" : "outline"} size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="challenge"
        options={{
          title: "Challenge",
          tabBarIcon: ({ focused, color, size }) => (
            <Icon name="TrophyIcon" variant={focused ? "solid" : "outline"} size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused, color, size }) => (
            <Icon name="UserIcon" variant={focused ? "solid" : "outline"} size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
