// mobile/app/_layout.tsx
import "../global.css";
import "react-native-get-random-values";
import React, { useEffect } from "react";
import { Stack, useRouter, useSegments } from "expo-router";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { View, Text, Pressable, ActivityIndicator } from "react-native";

import { useFonts } from "expo-font";
import {
  SourceCodePro_400Regular,
  SourceCodePro_500Medium,
  SourceCodePro_600SemiBold,
  SourceCodePro_700Bold,
  SourceCodePro_800ExtraBold,
} from "@expo-google-fonts/source-code-pro";
import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
} from "@expo-google-fonts/dm-sans";
import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  Poppins_800ExtraBold,
} from "@expo-google-fonts/poppins";
import { AudioProvider } from "../context/AudioContext";

function RootLayoutNav() {
  const { user, userProfile, loading, isNewUser, profileError, fetchProfile } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === "(auth)";
    const inRootIndex = (segments as string[]).length === 0 || (segments as string[])[0] === "index";

    if (!user) {
      if (!inAuthGroup) router.replace("/(auth)/login");
    } else if (isNewUser) {
      router.replace("/(auth)/onboarding");
    } else if (userProfile && (inAuthGroup || inRootIndex)) {
      router.replace("/(tabs)");
    }
  }, [user, userProfile, loading, isNewUser, segments, router]);

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: "#18110A", justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#DFB463" />
      </View>
    );
  }

  if (user && profileError && !userProfile) {
    return (
      <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: 24, gap: 16, backgroundColor: "#18110A" }}>
        <Text accessibilityRole="alert" style={{ color: "#FCA5A5", textAlign: "center", fontSize: 14 }}>
          {profileError}
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={fetchProfile}
          style={{ padding: 14, backgroundColor: "#DFB463", borderRadius: 8 }}
        >
          <Text style={{ textAlign: "center", color: "#18110A", fontWeight: "700", letterSpacing: 1 }}>
            COBA LAGI
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)/login" />
      <Stack.Screen name="(auth)/register" />
      <Stack.Screen name="(auth)/onboarding" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="profile/edit" options={{ animation: "slide_from_right" }} />
      <Stack.Screen name="profile/leaderboard" options={{ animation: "slide_from_right" }} />
      <Stack.Screen name="profile/settings" options={{ animation: "slide_from_right" }} />
      <Stack.Screen name="profile/badges" options={{ animation: "slide_from_right" }} />
      <Stack.Screen name="profile/cards" options={{ animation: "slide_from_right" }} />
    </Stack>
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    SourceCodePro_400Regular,
    SourceCodePro_500Medium,
    SourceCodePro_600SemiBold,
    SourceCodePro_700Bold,
    SourceCodePro_800ExtraBold,
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_700Bold,
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
    Poppins_800ExtraBold,
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, backgroundColor: "#18110A", justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#DFB463" />
      </View>
    );
  }

  return (
    <AuthProvider>
      <AudioProvider>
        <RootLayoutNav />
      </AudioProvider>
    </AuthProvider>
  );
}