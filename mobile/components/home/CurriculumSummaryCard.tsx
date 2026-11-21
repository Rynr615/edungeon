// mobile/components/home/CurriculumSummaryCard.tsx
import React from "react";
import { View, Text } from "react-native";
import { COPY } from "../../constants/copy";
import { ModuleProgressBar } from "./ModuleProgressBar";

interface CurriculumSummaryCardProps {
  completedCount: number;
  totalModules: number;
  progressPercentage: number;
}

export const CurriculumSummaryCard: React.FC<CurriculumSummaryCardProps> = ({
  completedCount,
  totalModules,
  progressPercentage,
}) => {
  return (
    <View className="bg-white border border-gray-200 p-4 rounded-2xl mb-5 shadow-xs">
      <View className="flex-row items-center justify-between mb-2">
        <Text
          style={{ fontFamily: "DMSans_700Bold" }}
          className="text-gray-900 font-bold text-sm"
        >
          {COPY.home.summaryTitle}
        </Text>
        <Text className="font-mono text-amber-700 font-bold text-xs">
          {COPY.home.summaryCount(completedCount, totalModules)}
        </Text>
      </View>
      <ModuleProgressBar
        progress={progressPercentage}
        colorClass="bg-amber-600"
        height={8}
      />
    </View>
  );
};
