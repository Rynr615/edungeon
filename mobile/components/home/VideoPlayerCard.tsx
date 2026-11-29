// mobile/components/home/VideoPlayerCard.tsx
import React from "react";
import { View, Text, TouchableOpacity, Linking, Alert, Platform } from "react-native";
import { Icon } from "../ui/Icon";
import { COPY } from "../../constants/copy";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

interface VideoPlayerCardProps {
  title?: string;
  videoId?: string;
  videoUrl?: string;
  durationMinutes?: number;
  className?: string;
}

export const VideoPlayerCard: React.FC<VideoPlayerCardProps> = ({
  title = "Video Edukasi Pendukung",
  videoId,
  videoUrl,
  durationMinutes = 8,
}) => {
  const targetUrl =
    videoUrl ||
    (videoId
      ? `https://www.youtube.com/watch?v=${videoId}`
      : `https://www.youtube.com/results?search_query=${encodeURIComponent(
          title + " matematika kelas 10"
        )}`);

  const handleOpenVideo = async () => {
    try {
      const supported = await Linking.canOpenURL(targetUrl);
      if (supported) {
        await Linking.openURL(targetUrl);
      } else {
        await Linking.openURL(
          `https://www.youtube.com/results?search_query=${encodeURIComponent(title)}`
        );
      }
    } catch (err: any) {
      Alert.alert("Video Tidak Dapat Dibuka", "Pastikan aplikasi YouTube atau peramban terpasang.");
    }
  };

  return (
    <View
      style={{
        backgroundColor: "#1E150D",
        borderWidth: 1,
        borderColor: "#3D2E1E",
        borderRadius: 12,
        overflow: "hidden",
        marginBottom: 18,
      }}
    >
      {/* Wadah Video Rasio 16:9 */}
      <View
        style={{
          height: 168,
          backgroundColor: "#160F09",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          borderBottomWidth: 1,
          borderBottomColor: "#332518",
        }}
      >
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleOpenVideo}
          style={{
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: "#251A10",
            borderWidth: 1.5,
            borderColor: "#DFB463",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name="PlayIcon" variant="solid" size={26} color="#DFB463" />
        </TouchableOpacity>

        {/* Badge Durasi di Pojok Kanan Bawah */}
        <View
          style={{
            position: "absolute",
            bottom: 10,
            right: 10,
            backgroundColor: "rgba(24, 17, 10, 0.9)",
            borderWidth: 1,
            borderColor: "#5E482C",
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 6,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Icon name="ClockIcon" size={11} color="#DFB463" />
          <Text style={{ color: "#EFE6D5", fontSize: 10.5, fontWeight: "700", marginLeft: 4 }}>
            ~{durationMinutes} Menit
          </Text>
        </View>
      </View>

      {/* Bagian Deskripsi & Tombol Aksi */}
      <View style={{ padding: 16 }}>
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 4 }}>
          <Icon name="VideoCameraIcon" size={14} color="#C89E55" />
          <Text
            style={{
              color: "#C89E55",
              fontWeight: "700",
              fontSize: 10.5,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              marginLeft: 6,
            }}
          >
            {COPY.module.reader.youtubeTitle}
          </Text>
        </View>
        <Text
          style={{
            fontFamily: SERIF_FONT,
            color: "#F5EDE0",
            fontSize: 15,
            marginBottom: 14,
          }}
          numberOfLines={2}
        >
          {title}
        </Text>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleOpenVideo}
          style={{
            backgroundColor: "#160F09",
            borderWidth: 1,
            borderColor: "#8C6F3E",
            paddingVertical: 12,
            borderRadius: 8,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name="PlayIcon" variant="outline" size={16} color="#DFB463" />
          <Text
            style={{
              color: "#EFE6D5",
              fontWeight: "700",
              fontSize: 12,
              letterSpacing: 1.2,
              marginLeft: 8,
              textTransform: "uppercase",
            }}
          >
            {COPY.module.reader.youtubeButton}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
