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
  const levels: { key: FontSizeLevel; label: string; textStyle: string; accessibility: string }[] = [
    { key: "normal", label: "A", textStyle: "text-xs", accessibility: "Ukuran teks normal" },
    { key: "medium", label: "A+", textStyle: "text-sm", accessibility: "Ukuran teks sedang" },
    { key: "large", label: "A++", textStyle: "text-base", accessibility: "Ukuran teks besar" },
  ];

  return (
    <View className="bg-white border border-gray-200 p-2.5 rounded-xl flex-row items-center justify-between mb-4 shadow-xs">
      <View className="flex-row items-center ml-1">
        <Icon name="AdjustmentsHorizontalIcon" size={16} color="#64748b" />
        <Text className="font-mono text-gray-600 text-xs font-semibold ml-1.5">
          Ukuran Teks Bacaan:
        </Text>
      </View>

      <View className="flex-row bg-slate-100 p-1 rounded-lg border border-gray-200">
        {levels.map((item) => {
          const isActive = fontSizeLevel === item.key;
          return (
            <TouchableOpacity
              key={item.key}
              accessibilityRole="button"
              accessibilityLabel={item.accessibility}
              accessibilityState={{ selected: isActive }}
              activeOpacity={0.7}
              onPress={() => onChangeFontSize(item.key)}
              hitSlop={{ top: 6, bottom: 6, left: 4, right: 4 }}
              className={`px-3.5 py-1.5 rounded-md min-w-[36px] items-center justify-center ${
                isActive ? "bg-[#1b1410] shadow-xs" : "bg-transparent"
              }`}
            >
              <Text
                className={`font-mono font-bold ${item.textStyle} ${
                  isActive ? "text-white" : "text-gray-600"
                }`}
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
