// mobile/components/ui/Header.tsx
import React from "react";
import { View, Text, Pressable, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { SvgUri } from "react-native-svg";
import { useAuth } from "../../context/AuthContext";
import { Icon } from "./Icon";
import { s } from "../challenge/styles";

interface HeaderProps {
  title?: string;
  showBackBtn?: boolean;
  showProfile?: boolean;
  rightElement?: React.ReactNode;
}

export function Header({
  title,
  showBackBtn = false,
  showProfile = !showBackBtn,
  rightElement,
}: HeaderProps) {
  const router = useRouter();
  const { userProfile } = useAuth();
  const insets = useSafeAreaInsets();

  const level = Math.floor((userProfile?.total_exp || 0) / 100) + 1;

  return (
    <View
      style={[
        s.row,
        {
          paddingHorizontal: 24,
          paddingTop: insets.top + 16,
          paddingBottom: 16,
          backgroundColor: "#ffffff",
        },
      ]}
    >
      {/* Sisi Kiri: Format sama persis dengan ChallengeHeader jika di halaman Home (tanpa tombol kembali) */}
      {showBackBtn ? (
        <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
          <Pressable
            accessibilityLabel="Kembali"
            onPress={() => router.back()}
            style={{ paddingRight: 12, paddingVertical: 4 }}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Icon name="ChevronLeftIcon" color="#1b1410" size={24} />
          </Pressable>
          <Text
            style={{ fontFamily: "DMSans_700Bold" }}
            className="text-2xl text-gray-900 tracking-tight flex-1"
            numberOfLines={1}
          >
            {title}
          </Text>
        </View>
      ) : (
        <View>
          <Text style={s.text}>
            Halo, {userProfile?.nama?.split(" ")[0] || "Petualang"}
          </Text>
          <Text style={s.label}>{userProfile?.kelas || "Edungeon"}</Text>
        </View>
      )}

      {/* Sisi Kanan: Sama persis 1-to-1 dengan ChallengeHeader pada Home, disembunyikan saat di dalam modul/detail */}
      {rightElement ? (
        <View>{rightElement}</View>
      ) : showProfile ? (
        <View style={s.row}>
          <Text style={s.label}>Lvl {level}</Text>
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
      ) : null}
    </View>
  );
}

