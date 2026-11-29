// mobile/components/home/FontSizeAdjuster.tsx
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Icon } from "../ui/Icon";

export type FontSizeLevel = "normal" | "medium" | "large";

interface FontSizeAdjusterProps {
  fontSizeLevel: FontSizeLevel;
  onChangeFontSize: (level: FontSizeLevel) => void;
}

export const FontSizeAdjuster: React.FC<FontSizeAdjusterProps> = ({
  fontSizeLevel,
  onChangeFontSize,
}) => {
  const levels: { key: FontSizeLevel; label: string; size: number; accessibility: string }[] = [
    { key: "normal", label: "A", size: 12, accessibility: "Ukuran teks normal" },
    { key: "medium", label: "A+", size: 14, accessibility: "Ukuran teks sedang" },
    { key: "large", label: "A++", size: 16, accessibility: "Ukuran teks besar" },
  ];

  return (
    <View
      style={{
        backgroundColor: "#1E150D",
        borderWidth: 1,
        borderColor: "#3D2E1E",
        borderRadius: 10,
        padding: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 16,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", marginLeft: 4 }}>
        <Icon name="AdjustmentsHorizontalIcon" size={16} color="#C89E55" />
        <Text style={{ color: "#A89578", fontSize: 12, fontWeight: "600", marginLeft: 6 }}>
          Ukuran Teks Bacaan:
        </Text>
      </View>

      <View
        style={{
          flexDirection: "row",
          backgroundColor: "#110C07",
          padding: 3,
          borderRadius: 8,
          borderWidth: 1,
          borderColor: "#261C12",
        }}
      >
        {levels.map((item) => {
          const isActive = fontSizeLevel === item.key;
          return (
            <TouchableOpacity
              key={item.key}
              accessibilityRole="button"
              accessibilityLabel={item.accessibility}
              accessibilityState={{ selected: isActive }}
              activeOpacity={0.75}
              onPress={() => onChangeFontSize(item.key)}
              hitSlop={{ top: 6, bottom: 6, left: 4, right: 4 }}
              style={{
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 6,
                minWidth: 36,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: isActive ? "#DFB463" : "transparent",
              }}
            >
              <Text
                style={{
                  fontWeight: "700",
                  fontSize: item.size,
                  color: isActive ? "#18110A" : "#A89578",
                }}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};
