// mobile/components/profile/ProfileMenuActions.tsx
import React from "react";
import { View, Text, TouchableOpacity, Platform } from "react-native";
import { Icon } from "../ui/Icon";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

interface ProfileMenuActionsProps {
  onPressCards?: () => void;
  onPressEditProfile: () => void;
  onPressLeaderboard: () => void;
  onPressSettings: () => void;
  onPressLogout: () => void;
}

export const ProfileMenuActions: React.FC<ProfileMenuActionsProps> = ({
  onPressCards,
  onPressEditProfile,
  onPressLeaderboard,
  onPressSettings,
  onPressLogout,
}) => {
  const menuItems = [
    ...(onPressCards
      ? [
          {
            key: "cards",
            title: "Koleksi Kartu Buff",
            subtitle: "Lihat 12 kartu strategi Roguelike",
            icon: "Squares2X2Icon" as const,
            onPress: onPressCards,
            danger: false,
          },
        ]
      : []),
    {
      key: "edit",
      title: "Edit Profil",
      subtitle: "Ubah data diri dan ganti foto profil",
      icon: "UserIcon" as const,
      onPress: onPressEditProfile,
      danger: false,
    },
    {
      key: "leaderboard",
      title: "Papan Peringkat",
      subtitle: "Lihat posisi peringkat EXP se-sekolah",
      icon: "TrophyIcon" as const,
      onPress: onPressLeaderboard,
      danger: false,
    },
    {
      key: "settings",
      title: "Pengaturan Audio",
      subtitle: "Atur volume BGM dan efek suara game",
      icon: "Cog6ToothIcon" as const,
      onPress: onPressSettings,
      danger: false,
    },
    {
      key: "logout",
      title: "Keluar",
      subtitle: "Keluar dari sesi akun Anda saat ini",
      icon: "ArrowRightOnRectangleIcon" as const,
      onPress: onPressLogout,
      danger: true,
    },
  ];

  return (
    <View style={{ marginBottom: 28 }}>
      {menuItems.map((item) => (
        <TouchableOpacity
          key={item.key}
          onPress={item.onPress}
          activeOpacity={0.8}
          style={{
            backgroundColor: "#1E150D",
            borderWidth: 1,
            borderColor: item.danger ? "#4E2424" : "#3D2E1E",
            borderRadius: 12,
            padding: 14,
            marginBottom: 10,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", flex: 1, marginRight: 10 }}>
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 8,
                backgroundColor: item.danger ? "rgba(248, 113, 113, 0.12)" : "#251A10",
                borderWidth: 1,
                borderColor: item.danger ? "#6B2D2D" : "#5E482C",
                alignItems: "center",
                justifyContent: "center",
                marginRight: 12,
              }}
            >
              <Icon
                name={item.icon}
                variant="outline"
                size={18}
                color={item.danger ? "#F87171" : "#DFB463"}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontFamily: SERIF_FONT,
                  fontSize: 14.5,
                  color: item.danger ? "#F87171" : "#F5EDE0",
                }}
              >
                {item.title}
              </Text>
              <Text style={{ color: "#A89578", fontSize: 11.5, marginTop: 2 }}>
                {item.subtitle}
              </Text>
            </View>
          </View>

          <Icon
            name="ChevronRightIcon"
            variant="outline"
            size={16}
            color={item.danger ? "#F87171" : "#C89E55"}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};
