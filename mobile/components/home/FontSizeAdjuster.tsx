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
  return (
    <View className="bg-white border border-gray-200 p-2.5 rounded-xl flex-row items-center justify-between mb-4 shadow-xs">
      <View className="flex-row items-center ml-1">
        <Icon name="AdjustmentsHorizontalIcon" size={16} color="#64748b" />
        <Text className="font-mono text-gray-600 text-xs font-semibold ml-1.5">
          Ukuran Teks Bacaan:
        </Text>
      </View>

      <View className="flex-row bg-slate-100 p-1 rounded-lg border border-gray-200">
        <TouchableOpacity
          onPress={() => onChangeFontSize("normal")}
          className={`px-3 py-1 rounded-md ${
            fontSizeLevel === "normal" ? "bg-[#1b1410]" : "bg-transparent"
          }`}
        >
          <Text
            className={`font-mono text-xs font-bold ${
              fontSizeLevel === "normal" ? "text-white" : "text-gray-600"
            }`}
          >
            A
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => onChangeFontSize("medium")}
          className={`px-3 py-1 rounded-md ${
            fontSizeLevel === "medium" ? "bg-[#1b1410]" : "bg-transparent"
          }`}
        >
          <Text
            className={`font-mono text-sm font-bold ${
              fontSizeLevel === "medium" ? "text-white" : "text-gray-600"
            }`}
          >
            A+
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => onChangeFontSize("large")}
          className={`px-3 py-1 rounded-md ${
            fontSizeLevel === "large" ? "bg-[#1b1410]" : "bg-transparent"
          }`}
        >
          <Text
            className={`font-mono text-base font-bold ${
              fontSizeLevel === "large" ? "text-white" : "text-gray-600"
            }`}
          >
            A++
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
