// mobile/components/profile/ProfileHeader.tsx
import React from "react";
import { View, Text, TouchableOpacity, Image, Platform } from "react-native";
import Svg, { Path, Circle } from "react-native-svg";
import { UserProfile } from "../../types/profile";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

interface ProfileHeaderProps {
  profile: UserProfile | null;
  onPressSettings?: () => void;
  onPressEdit?: () => void;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  profile,
  onPressEdit,
}) => {
  const level = profile?.level ?? 1;

  const hasCustomPhoto =
    profile?.avatar &&
    (profile.avatar.startsWith("http") ||
      profile.avatar.startsWith("data:") ||
      profile.avatar.startsWith("file:"));

  return (
    <View
      style={{
        backgroundColor: "#1E150D",
        borderWidth: 1.2,
        borderColor: "#B68E4C",
        borderRadius: 14,
        padding: 20,
        marginBottom: 24,
        alignItems: "center",
      }}
    >
      {/* Avatar Crest Box */}
      <TouchableOpacity
        onPress={onPressEdit}
        activeOpacity={0.8}
        accessibilityLabel="Ubah Foto Profil"
        style={{
          width: 64,
          height: 64,
          borderRadius: 12,
          backgroundColor: "#2A1E13",
          borderWidth: 1,
          borderColor: "#5E482C",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {hasCustomPhoto ? (
          <Image
            source={{ uri: profile!.avatar }}
            style={{ width: "100%", height: "100%" }}
            resizeMode="cover"
          />
        ) : (
          <Svg width={30} height={30} viewBox="0 0 24 24" fill="none">
            <Path
              d="M12 2.5L4.5 5.5V11.5C4.5 16.5 7.7 20.6 12 21.8C16.3 20.6 19.5 16.5 19.5 11.5V5.5L12 2.5Z"
              stroke="#C89E55"
              strokeWidth={1.5}
              strokeLinejoin="round"
            />
            <Circle cx="12" cy="10" r="2.3" stroke="#C89E55" strokeWidth={1.4} />
            <Path
              d="M8.5 16C9.2 14.3 10.5 13.5 12 13.5C13.5 13.5 14.8 14.3 15.5 16"
              stroke="#C89E55"
              strokeWidth={1.4}
              strokeLinecap="round"
            />
          </Svg>
        )}
      </TouchableOpacity>

      {/* Nama Petualang */}
      <Text
        numberOfLines={1}
        style={{
          fontFamily: SERIF_FONT,
          color: "#F5EDE0",
          fontSize: 21,
          letterSpacing: 1.5,
          marginTop: 14,
          textAlign: "center",
        }}
      >
        {(profile?.nama || "Pahlawan Edungeon").toUpperCase()}
      </Text>

      {/* Kelas & Username */}
      <Text
        numberOfLines={1}
        style={{
          color: "#A89578",
          fontSize: 11,
          letterSpacing: 1.8,
          marginTop: 4,
          textAlign: "center",
        }}
      >
        {(profile?.kelas || "KELAS X").toUpperCase()} · @{(profile?.username || "petualang").toUpperCase()}
      </Text>

      {/* Badge Level Crimson */}
      <View
        style={{
          backgroundColor: "#521B20",
          borderWidth: 1,
          borderColor: "#B68943",
          borderRadius: 6,
          paddingHorizontal: 14,
          paddingVertical: 5,
          marginTop: 12,
        }}
      >
        <Text
          style={{
            color: "#F3D38D",
            fontSize: 11.5,
            fontWeight: "700",
            letterSpacing: 1.2,
          }}
        >
          LVL {level}
        </Text>
      </View>

      {/* Ornamental Divider */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          width: "100%",
          marginVertical: 16,
        }}
      >
        <View style={{ flex: 1, height: 1, backgroundColor: "#3D2F20" }} />
        <View
          style={{
            width: 6,
            height: 6,
            backgroundColor: "#C89E55",
            transform: [{ rotate: "45deg" }],
            marginHorizontal: 12,
          }}
        />
        <View style={{ flex: 1, height: 1, backgroundColor: "#3D2F20" }} />
      </View>

      {/* Flavor Quote */}
      <Text
        style={{
          fontFamily: SERIF_FONT,
          color: "#B5A895",
          fontSize: 13.5,
          textAlign: "center",
        }}
      >
        “Setiap jawaban membuka jalan.”
      </Text>
    </View>
  );
};
