// mobile/components/home/LessonHeader.tsx
import React from "react";
import { View, Text, TouchableOpacity, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Icon } from "../ui/Icon";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

interface LessonHeaderProps {
  title: string;
  subTitle?: string;
  progressPercent: number;
  onBack: () => void;
  onOpenTOC: () => void;
}

export const LessonHeader: React.FC<LessonHeaderProps> = ({
  title,
  subTitle,
  progressPercent,
  onBack,
  onOpenTOC,
}) => {
  return (
    <SafeAreaView
      edges={["top"]}
      style={{
        backgroundColor: "#140E08",
        borderBottomWidth: 1,
        borderBottomColor: "#332518",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 16,
          paddingVertical: 10,
          maxWidth: 768,
          width: "100%",
          alignSelf: "center",
        }}
      >
        {/* Tombol Back */}
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Kembali ke Ringkasan Modul"
          onPress={onBack}
          activeOpacity={0.75}
          style={{
            width: 40,
            height: 40,
            borderRadius: 8,
            backgroundColor: "#251A10",
            borderWidth: 1,
            borderColor: "#5E482C",
            alignItems: "center",
            justifyContent: "center",
            marginRight: 10,
          }}
        >
          <Icon name="ArrowLeftIcon" size={18} color="#DFB463" />
        </TouchableOpacity>

        {/* Info Judul Sub-Bab */}
        <View style={{ flex: 1, marginRight: 10 }}>
          {subTitle && (
            <Text
              style={{
                color: "#C89E55",
                fontSize: 10,
                fontWeight: "600",
                letterSpacing: 1.5,
                textTransform: "uppercase",
              }}
              numberOfLines={1}
            >
              {subTitle}
            </Text>
          )}
          <Text
            style={{
              fontFamily: SERIF_FONT,
              color: "#F5EDE0",
              fontSize: 15,
              marginTop: 1,
            }}
            numberOfLines={1}
          >
            {title}
          </Text>
        </View>

        {/* Tombol Daftar Isi (Table of Contents) */}
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Buka Daftar Isi Sub-Bab"
          onPress={onOpenTOC}
          activeOpacity={0.75}
          style={{
            backgroundColor: "#251A10",
            borderWidth: 1,
            borderColor: "#5E482C",
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderRadius: 8,
            flexDirection: "row",
            alignItems: "center",
            minHeight: 40,
          }}
        >
          <Icon name="QueueListIcon" size={16} color="#DFB463" />
          <Text style={{ color: "#EFE6D5", fontWeight: "600", fontSize: 11.5, marginLeft: 6 }}>
            Daftar Isi
          </Text>
        </TouchableOpacity>
      </View>

      {/* Progress Bar Tipis di Bawah Header */}
      <View style={{ width: "100%", height: 3, backgroundColor: "#2C1F14" }}>
        <View
          style={{
            height: "100%",
            backgroundColor: "#DFB463",
            width: `${Math.max(4, Math.min(100, progressPercent))}%`,
          }}
        />
      </View>
    </SafeAreaView>
  );
};
