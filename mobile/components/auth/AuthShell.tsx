// mobile/components/auth/AuthShell.tsx
import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Animated,
  Easing,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Svg, { Path } from "react-native-svg";

interface AuthShellProps {
  activeTab: "login" | "register";
  children: React.ReactNode;
}

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

export function AuthShell({ activeTab, children }: AuthShellProps) {
  const router = useRouter();

  // Animasi Roguelike halus: levitasi emblem buku, denyut cincin aura, kilau bintang, & fade-in masuk
  const entranceOpacity = useRef(new Animated.Value(0)).current;
  const entranceTranslateY = useRef(new Animated.Value(10)).current;
  const bookFloatY = useRef(new Animated.Value(0)).current;
  const ringPulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(entranceOpacity, {
        toValue: 1,
        duration: 450,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(entranceTranslateY, {
        toValue: 0,
        duration: 450,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(bookFloatY, {
          toValue: -3.5,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(bookFloatY, {
          toValue: 2.5,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(ringPulse, {
          toValue: 1,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(ringPulse, {
          toValue: 0,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    floatLoop.start();
    pulseLoop.start();

    return () => {
      floatLoop.stop();
      pulseLoop.stop();
    };
  }, [entranceOpacity, entranceTranslateY, bookFloatY, ringPulse]);

  const outerRingScale = ringPulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.035],
  });

  const outerRingOpacity = ringPulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.45, 0.9],
  });

  const sparkleScale = ringPulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.92, 1.14],
  });

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#18110A" }} edges={["top", "bottom"]}>
      <StatusBar barStyle="light-content" backgroundColor="#18110A" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingHorizontal: 24,
            paddingTop: 18,
            paddingBottom: 16,
            justifyContent: "space-between",
          }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Animated.View
            style={{
              opacity: entranceOpacity,
              transform: [{ translateY: entranceTranslateY }],
            }}
          >
            {/* Top Tagline */}
            <Text
              style={{
                color: "#C89E55",
                fontSize: 10.5,
                letterSpacing: 3.5,
                fontWeight: "600",
                textAlign: "center",
              }}
            >
              A CLASS X ADVENTURE
            </Text>

            {/* Circular Emblem dengan Animasi Roguelike Halus */}
            <View style={{ alignItems: "center", marginTop: 18, marginBottom: 18 }}>
              <View
                style={{
                  width: 118,
                  height: 118,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* Outer Aura Ring (berdenyut lembut) */}
                <Animated.View
                  style={{
                    position: "absolute",
                    width: 118,
                    height: 118,
                    borderRadius: 59,
                    borderWidth: 1,
                    borderColor: "rgba(200, 158, 85, 0.55)",
                    opacity: outerRingOpacity,
                    transform: [{ scale: outerRingScale }],
                  }}
                />

                {/* Sparkle Star on Top Edge */}
                <Animated.View
                  style={{
                    position: "absolute",
                    top: -7,
                    backgroundColor: "#18110A",
                    paddingHorizontal: 4,
                    zIndex: 2,
                    transform: [{ scale: sparkleScale }],
                  }}
                >
                  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M12 2L13.8 8.2L20 10L13.8 11.8L12 18L10.2 11.8L4 10L10.2 8.2L12 2Z"
                      stroke="#DFB463"
                      strokeWidth={1.6}
                      strokeLinejoin="round"
                    />
                    <Path
                      d="M19 16L19.6 18.4L22 19L19.6 19.6L19 22L18.4 19.6L16 19L18.4 18.4L19 16Z"
                      fill="#DFB463"
                    />
                  </Svg>
                </Animated.View>

                {/* Inner Gold Ring */}
                <View
                  style={{
                    width: 104,
                    height: 104,
                    borderRadius: 52,
                    borderWidth: 1,
                    borderColor: "rgba(200, 158, 85, 0.85)",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {/* Subtle Rotated Diamond Behind Book */}
                  <View
                    style={{
                      position: "absolute",
                      width: 58,
                      height: 58,
                      borderRadius: 12,
                      backgroundColor: "#21170E",
                      borderWidth: 1,
                      borderColor: "rgba(200, 158, 85, 0.16)",
                      transform: [{ rotate: "45deg" }],
                    }}
                  />

                  {/* Open Book Icon (melayang ringan) */}
                  <Animated.View style={{ transform: [{ translateY: bookFloatY }] }}>
                    <Svg width={36} height={36} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                        stroke="#C89E55"
                        strokeWidth={1.35}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </Svg>
                  </Animated.View>
                </View>
              </View>
            </View>

            {/* Title & Subtitle */}
            <Text
              style={{
                fontFamily: SERIF_FONT,
                color: "#F5EDE0",
                fontSize: 32,
                letterSpacing: 5,
                fontWeight: "400",
                textAlign: "center",
              }}
            >
              EDUNGEON
            </Text>
            <Text
              style={{
                fontFamily: SERIF_FONT,
                color: "#B5A895",
                fontSize: 14.5,
                textAlign: "center",
                marginTop: 6,
              }}
            >
              Taklukkan soal. Bangkitkan legenda.
            </Text>

            {/* Ornamental Divider */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginTop: 22,
                marginBottom: 22,
              }}
            >
              <View style={{ flex: 1, height: 1, backgroundColor: "#3D2F20" }} />
              <View
                style={{
                  width: 6,
                  height: 6,
                  backgroundColor: "#C89E55",
                  transform: [{ rotate: "45deg" }],
                  marginHorizontal: 14,
                }}
              />
              <View style={{ flex: 1, height: 1, backgroundColor: "#3D2F20" }} />
            </View>

            {/* Segmented Tab Switcher: MASUK | REGISTER */}
            <View
              style={{
                flexDirection: "row",
                backgroundColor: "#110C07",
                borderRadius: 8,
                padding: 4,
                marginBottom: 22,
                borderWidth: 1,
                borderColor: "#261C12",
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  if (activeTab !== "login") {
                    router.replace("/(auth)/login");
                  }
                }}
                activeOpacity={0.8}
                style={{
                  flex: 1,
                  height: 38,
                  borderRadius: 6,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: activeTab === "login" ? "#2E2216" : "transparent",
                  borderWidth: 1,
                  borderColor: activeTab === "login" ? "#6D5436" : "transparent",
                }}
              >
                <Text
                  style={{
                    color: activeTab === "login" ? "#D4AB62" : "#7A6A55",
                    fontSize: 12,
                    letterSpacing: 1.8,
                    fontWeight: "600",
                  }}
                >
                  MASUK
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  if (activeTab !== "register") {
                    router.replace("/(auth)/register");
                  }
                }}
                activeOpacity={0.8}
                style={{
                  flex: 1,
                  height: 38,
                  borderRadius: 6,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: activeTab === "register" ? "#2E2216" : "transparent",
                  borderWidth: 1,
                  borderColor: activeTab === "register" ? "#6D5436" : "transparent",
                }}
              >
                <Text
                  style={{
                    color: activeTab === "register" ? "#D4AB62" : "#7A6A55",
                    fontSize: 12,
                    letterSpacing: 1.8,
                    fontWeight: "600",
                  }}
                >
                  REGISTER
                </Text>
              </TouchableOpacity>
            </View>

            {/* Form Content */}
            {children}
          </Animated.View>

          {/* Bottom Footer */}
          <View style={{ paddingTop: 28, paddingBottom: 8 }}>
            <Text
              style={{
                color: "#8C7144",
                fontSize: 10,
                letterSpacing: 3,
                fontWeight: "600",
                textAlign: "center",
              }}
            >
              ILMU ADALAH KEKUATAN
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
