import React, { useCallback } from "react";
import { View, Text, Pressable, Image, Platform } from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import Svg, { Path, Circle } from "react-native-svg";
import { useAuth } from "../../context/AuthContext";
import { Icon } from "../ui/Icon";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

export function ChallengeHeader({ back = false }: { back?: boolean }) {
  const { userProfile } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  useFocusEffect(
    useCallback(() => {
      StatusBar.setStyle("light");
      return () => StatusBar.setStyle("light");
    }, [])
  );

  const firstName = (userProfile?.nama?.split(" ")[0] || "Petualang").toUpperCase();
  const level = Math.floor((userProfile?.total_exp || 0) / 100) + 1;

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        paddingTop: insets.top + 12,
        paddingBottom: 14,
        backgroundColor: "#18110A",
      }}
    >
      {back ? (
        <Pressable
          accessibilityLabel="Kembali ke peta"
          onPress={() => router.replace("/(tabs)/challenge")}
          style={{
            width: 38,
            height: 38,
            borderRadius: 8,
            backgroundColor: "#251A10",
            borderWidth: 1,
            borderColor: "#5E482C",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name="ChevronLeftIcon" color="#DFB463" size={20} />
        </Pressable>
      ) : (
        <View style={{ flex: 1, paddingRight: 12 }}>
          <Text
            style={{
              color: "#C89E55",
              fontSize: 10,
              letterSpacing: 2.5,
              fontWeight: "600",
            }}
          >
            EDUNGEON
          </Text>
          <Text
            numberOfLines={1}
            style={{
              fontFamily: SERIF_FONT,
              color: "#F5EDE0",
              fontSize: 21,
              letterSpacing: 1.2,
              marginTop: 2,
            }}
          >
            HALO, {firstName}.
          </Text>
        </View>
      )}

      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <View
          style={{
            backgroundColor: "#521B20",
            borderWidth: 1,
            borderColor: "#B68943",
            borderRadius: 6,
            paddingHorizontal: 10,
            paddingVertical: 5,
          }}
        >
          <Text
            style={{
              color: "#F3D38D",
              fontSize: 11,
              fontWeight: "700",
              letterSpacing: 1,
            }}
          >
            LVL {level}
          </Text>
        </View>

        <Pressable
          accessibilityLabel="Buka profil pengguna"
          onPress={() => router.push("/(tabs)/profile" as any)}
          style={{
            width: 36,
            height: 36,
            borderRadius: 8,
            backgroundColor: "#251A10",
            borderWidth: 1,
            borderColor: "#5E482C",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {userProfile?.avatar &&
          (userProfile.avatar.startsWith("http") ||
            userProfile.avatar.startsWith("data:") ||
            userProfile.avatar.startsWith("file:")) ? (
            <Image
              source={{ uri: userProfile.avatar }}
              style={{ width: "100%", height: "100%" }}
              resizeMode="cover"
            />
          ) : (
            <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
              <Circle cx="12" cy="8.5" r="3.5" stroke="#DFB463" strokeWidth={1.6} />
              <Path
                d="M5.5 19.5c1-3.2 3.5-4.5 6.5-4.5s5.5 1.3 6.5 4.5"
                stroke="#DFB463"
                strokeWidth={1.6}
                strokeLinecap="round"
              />
            </Svg>
          )}
        </Pressable>
      </View>
    </View>
  );
}
