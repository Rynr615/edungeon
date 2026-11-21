// mobile/components/home/EmptyState.tsx
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Icon } from "../ui/Icon";
import { COPY } from "../../constants/copy";

interface EmptyStateProps {
  message?: string;
  onAction?: () => void;
  actionTitle?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  message = COPY.home.emptyCurriculum,
  onAction,
  actionTitle = "Muat Ulang",
}) => {
  return (
    <View className="py-12 px-6 items-center justify-center">
      <View className="w-16 h-16 rounded-full bg-slate-100 border border-gray-200 items-center justify-center mb-4">
        <Icon name="InboxIcon" size={32} color="#64748b" />
      </View>
      <Text
        style={{ fontFamily: "DMSans_700Bold" }}
        className="text-gray-900 text-lg text-center mb-2"
      >
        Perpustakaan Belum Terisi
      </Text>
      <Text className="font-mono text-gray-500 text-xs text-center leading-relaxed mb-6">
        {message}
      </Text>
      {onAction && (
        <TouchableOpacity
          onPress={onAction}
          className="bg-[#1b1410] px-6 py-2.5 rounded-xl active:opacity-80"
        >
          <Text className="font-mono text-white font-bold text-xs">{actionTitle}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
