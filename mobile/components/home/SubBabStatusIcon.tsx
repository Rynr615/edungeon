// mobile/components/home/SubBabStatusIcon.tsx
import React from "react";
import { View, Text } from "react-native";
import { Icon } from "../ui/Icon";

interface SubBabStatusIconProps {
  status: "selesai" | "aktif" | "belum_dibaca";
  indexNumber: number;
}

export const SubBabStatusIcon: React.FC<SubBabStatusIconProps> = ({
  status,
  indexNumber,
}) => {
  if (status === "selesai") {
    return (
      <View className="w-8 h-8 rounded-full bg-emerald-100 border border-emerald-300 items-center justify-center">
        <Icon name="CheckCircleIcon" variant="solid" size={18} color="#059669" />
      </View>
    );
  }

  if (status === "aktif") {
    return (
      <View className="w-8 h-8 rounded-full bg-amber-100 border-2 border-amber-500 items-center justify-center">
        <Text className="font-mono text-amber-800 font-bold text-xs">{indexNumber}</Text>
      </View>
    );
  }

  return (
    <View className="w-8 h-8 rounded-full bg-slate-100 border border-gray-300 items-center justify-center">
      <Text className="font-mono text-gray-600 font-medium text-xs">{indexNumber}</Text>
    </View>
  );
};
