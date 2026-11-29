// mobile/components/home/StickyNavigationFooter.tsx
import React from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Icon } from "../ui/Icon";
import { COPY } from "../../constants/copy";

interface StickyNavigationFooterProps {
  hasPrev: boolean;
  hasNext: boolean;
  isCompleted: boolean;
  onPrev: () => void;
  onNextOrComplete: () => void;
  loading?: boolean;
}

export const StickyNavigationFooter: React.FC<StickyNavigationFooterProps> = ({
  hasPrev,
  hasNext,
  isCompleted,
  onPrev,
  onNextOrComplete,
  loading = false,
}) => {
  return (
    <SafeAreaView
      edges={["bottom"]}
      style={{
        backgroundColor: "#140E08",
        borderTopWidth: 1,
        borderTopColor: "#332518",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 16,
          paddingVertical: 12,
          maxWidth: 768,
          width: "100%",
          alignSelf: "center",
        }}
      >
        {/* Tombol Sub-Bab Sebelumnya */}
        {hasPrev ? (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Kembali ke sub-bab sebelumnya"
            onPress={onPrev}
            disabled={loading}
            activeOpacity={0.8}
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "#251A10",
              borderWidth: 1,
              borderColor: "#5E482C",
              paddingHorizontal: 14,
              paddingVertical: 13,
              borderRadius: 8,
              marginRight: 10,
              minHeight: 48,
            }}
          >
            <Icon name="ArrowLeftIcon" size={16} color="#DFB463" />
            <Text style={{ color: "#EFE6D5", fontWeight: "700", fontSize: 12, marginLeft: 6 }}>
              {COPY.module.reader.prevSubBab}
            </Text>
          </TouchableOpacity>
        ) : null}

        {/* Tombol Aksi Utama (Tandai Selesai / Selanjutnya) */}
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={
            !hasNext
              ? "Tuntaskan seluruh materi bab ini"
              : isCompleted
              ? "Lanjut ke sub-bab berikutnya"
              : "Tandai sub-bab selesai dan lanjutkan"
          }
          onPress={onNextOrComplete}
          disabled={loading}
          activeOpacity={0.85}
          style={{
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            paddingVertical: 13,
            paddingHorizontal: 16,
            borderRadius: 8,
            minHeight: 48,
            backgroundColor: "#DFB463",
          }}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#18110A" />
          ) : (
            <>
              <Text
                style={{
                  color: "#18110A",
                  fontWeight: "700",
                  fontSize: 12.5,
                  letterSpacing: 0.8,
                  marginRight: 6,
                }}
              >
                {!hasNext
                  ? "TUNTASKAN MATERI"
                  : isCompleted
                  ? "LANJUT SUB-BAB"
                  : "TANDAI SELESAI & LANJUT"}
              </Text>
              <Icon
                name={!hasNext ? "SparklesIcon" : "ArrowRightIcon"}
                variant={!hasNext ? "solid" : "outline"}
                size={16}
                color="#18110A"
              />
            </>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};
