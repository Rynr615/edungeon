// mobile/components/ui/Header.tsx
import React from "react";
import { View, Text, Pressable, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { SvgUri } from "react-native-svg";
import { useAuth } from "../../context/AuthContext";
import { Icon } from "./Icon";

interface HeaderProps {
  title?: string;
  showBackBtn?: boolean;
  rightElement?: React.ReactNode;
}

export function Header({
  title,
  showBackBtn = false,
  rightElement,
}: HeaderProps) {
  const router = useRouter();
  const { userProfile } = useAuth();
  const insets = useSafeAreaInsets();

  const level = Math.floor((userProfile?.total_exp || 0) / 100) + 1;

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 24,
        paddingTop: insets.top + 16,
        paddingBottom: 16,
        backgroundColor: "#ffffff",
      }}
    >
      {/* Sisi Kiri: Format sama persis dengan ChallengeHeader jika di halaman Home (tanpa tombol kembali) */}
      {showBackBtn ? (
        <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
          <Pressable
            accessibilityLabel="Kembali"
            onPress={() => router.back()}
            style={{ paddingRight: 12 }}
          >
            <Icon name="ChevronLeftIcon" color="#1b1410" size={24} />
          </Pressable>
          <Text
            style={{ fontFamily: "DMSans_700Bold" }}
            className="text-2xl text-gray-900 tracking-tight"
            numberOfLines={1}
          >
            {title}
          </Text>
        </View>
      ) : (
        <View>
          <Text
            style={{
              fontFamily: "monospace",
              fontSize: 14,
              color: "#1b1410",
              lineHeight: 21,
            }}
          >
            Halo, {userProfile?.nama?.split(" ")[0] || "Petualang"}
          </Text>
          <Text
            style={{
              fontFamily: "monospace",
              fontSize: 12,
              color: "#626a73",
            }}
          >
            {userProfile?.kelas || "Edungeon"}
          </Text>
        </View>
      )}

      {/* Sisi Kanan: Sama persis dengan ChallengeHeader (Font Level & Ukuran Profil) */}
      {rightElement ? (
        <View>{rightElement}</View>
      ) : (
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text
            style={{
              fontFamily: "monospace",
              fontSize: 12,
              color: "#626a73",
            }}
          >
            Lvl {level}
          </Text>
          <Pressable
            accessibilityLabel="Buka profil pengguna"
            onPress={() => router.push("/(tabs)/profile" as any)}
            style={{ marginLeft: 8 }}
          >
            {userProfile?.avatar &&
            (userProfile.avatar.startsWith("http") ||
              userProfile.avatar.startsWith("data:") ||
              userProfile.avatar.startsWith("file:")) ? (
              <Image
                source={{ uri: userProfile.avatar }}
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 17,
                  borderWidth: 1.5,
                  borderColor: "#ca8a04",
                }}
              />
            ) : (
              <SvgUri
                uri={
                  Image.resolveAssetSource(
                    require("../../assets/challenge/avatar.svg"),
                  ).uri
                }
              />
            )}
          </Pressable>
        </View>
      )}
    </View>
  );
}

