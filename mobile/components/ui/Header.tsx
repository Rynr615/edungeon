// mobile/components/ui/Header.tsx
import React from "react";
import { Text, TouchableOpacity, View, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useAuth } from "../../context/AuthContext";
import { Icon } from "./Icon";

interface HeaderProps {
  title?: string;
  showBackBtn?: boolean;
  rightElement?: React.ReactNode;
}

export function Header({ title = "Edungeon", showBackBtn = false, rightElement }: HeaderProps) {
  const router = useRouter();
  const { userProfile } = useAuth();

  const level = Math.floor((userProfile?.total_exp || 0) / 100) + 1;
  const hasCustomPhoto =
    userProfile?.avatar &&
    (userProfile.avatar.startsWith("http") ||
      userProfile.avatar.startsWith("data:") ||
      userProfile.avatar.startsWith("file:"));

  return (
    <SafeAreaView edges={["top"]} className="bg-white border-b border-gray-100">
      <View className="flex-row items-center justify-between px-5 py-3">
        <View className="flex-row items-center flex-1 mr-2">
          {showBackBtn && (
            <TouchableOpacity
              onPress={() => router.back()}
              className="p-1.5 rounded-full bg-slate-100 border border-gray-200 mr-3"
              accessibilityLabel="Kembali"
            >
              <Icon name="ChevronLeftIcon" variant="outline" size={20} color="#111827" />
            </TouchableOpacity>
          )}
          <Text
            style={{ fontFamily: "DMSans_700Bold" }}
            className="text-gray-900 text-2xl tracking-tight"
            numberOfLines={1}
          >
            {title}
          </Text>
        </View>

        {rightElement ? (
          <View>{rightElement}</View>
        ) : (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => router.push("/(tabs)/profile" as any)}
            className="flex-row items-center bg-slate-50 border border-gray-200 rounded-full py-1 px-2.5"
            accessibilityLabel="Buka Profil Pengguna"
          >
            <View className="mr-2 items-end">
              <Text className="font-mono text-gray-900 font-bold text-xs">
                Lvl {level}
              </Text>
            </View>
            <View className="w-8 h-8 rounded-full bg-slate-200 items-center justify-center overflow-hidden border border-gray-300">
              {hasCustomPhoto ? (
                <Image
                  source={{ uri: userProfile!.avatar }}
                  className="w-full h-full rounded-full"
                  resizeMode="cover"
                />
              ) : (
                <Image
                  source={require("../../assets/challenge/arena/knight.png")}
                  style={{ width: 24, height: 24 }}
                  resizeMode="contain"
                />
              )}
            </View>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}
