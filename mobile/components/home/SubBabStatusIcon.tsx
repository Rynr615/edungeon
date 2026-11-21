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
      <View className="w-8 h-8 rounded-full bg-green-100 border border-green-300 items-center justify-center">
        <Icon name="CheckCircleIcon" variant="solid" size={18} color="#16a34a" />
      </View>
    );
  }

  if (status === "aktif") {
    return (
      <View className="w-8 h-8 rounded-full bg-sky-100 border-2 border-sky-600 items-center justify-center">
        <Text className="font-mono text-sky-800 font-bold text-xs">{indexNumber}</Text>
      </View>
    );
  }

  return (
    <View className="w-8 h-8 rounded-full bg-slate-100 border border-gray-300 items-center justify-center">
      <Text className="font-mono text-gray-500 font-medium text-xs">{indexNumber}</Text>
    </View>
  );
};
