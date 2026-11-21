// mobile/components/home/ErrorState.tsx
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Icon } from "../ui/Icon";
import { COPY } from "../../constants/copy";

interface ErrorStateProps {
  message?: string;
  onRetry: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message = COPY.home.errorDesc,
  onRetry,
}) => {
  return (
    <View className="py-12 px-6 items-center justify-center">
      <View className="w-16 h-16 rounded-full bg-rose-50 border border-rose-200 items-center justify-center mb-4">
        <Icon name="ExclamationTriangleIcon" variant="solid" size={32} color="#e11d48" />
      </View>
      <Text
        style={{ fontFamily: "DMSans_700Bold" }}
        className="text-gray-900 text-lg text-center mb-2"
      >
        {COPY.home.errorTitle}
      </Text>
      <Text className="font-mono text-gray-500 text-xs text-center leading-relaxed mb-6">
        {message}
      </Text>
      <TouchableOpacity
        onPress={onRetry}
        className="bg-[#1b1410] px-6 py-3 rounded-xl flex-row items-center justify-center active:opacity-80"
      >
        <Icon name="ArrowPathIcon" size={18} color="#ffffff" />
        <Text className="font-mono text-white font-bold text-xs ml-2">
          {COPY.home.retryButton}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
