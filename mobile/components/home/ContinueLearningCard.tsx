// mobile/components/home/ContinueLearningCard.tsx
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Icon } from "../ui/Icon";
import { COPY } from "../../constants/copy";
import { ModuleProgressBar } from "./ModuleProgressBar";
import { LastLearnedState } from "../../types/module";

interface ContinueLearningCardProps {
  lastLearned: LastLearnedState | null;
  onResume: (moduleId: string, subBabId: string) => void;
}

export const ContinueLearningCard: React.FC<ContinueLearningCardProps> = ({
  lastLearned,
  onResume,
}) => {
  if (!lastLearned) {
    return (
      <View className="bg-[#dde3ea] border border-gray-200 p-4 rounded-2xl mb-4">
        <Text className="font-mono text-gray-600 text-xs leading-relaxed text-center">
          {COPY.home.continueCard.emptyState}
        </Text>
      </View>
    );
  }

  return (
    <View className="bg-[#dde3ea] border border-gray-200/80 p-4 rounded-2xl mb-4 shadow-xs">
      <View className="flex-row items-center justify-between mb-2">
        <View className="flex-row items-center">
          <View className="w-2 h-2 rounded-full bg-sky-600 mr-2" />
          <Text className="font-mono text-sky-800 font-bold text-xs uppercase tracking-wider">
            {COPY.home.continueCard.tag}
          </Text>
        </View>
        <Text className="font-mono text-gray-600 text-xs font-semibold">
          Sub-Bab {lastLearned.subBabIndex} dari {lastLearned.totalSubBab}
        </Text>
      </View>

      <Text
        style={{ fontFamily: "DMSans_700Bold" }}
        className="text-gray-900 text-lg mb-0.5"
        numberOfLines={1}
      >
        {lastLearned.moduleTitle}
      </Text>
      <Text className="font-mono text-gray-600 text-xs mb-3" numberOfLines={1}>
        {lastLearned.subBabTitle}
      </Text>

      <ModuleProgressBar
        progress={lastLearned.progressPercent}
        label="Progres Pembelajaran"
        colorClass="bg-sky-600"
        height={6}
        className="mb-3"
      />

      <TouchableOpacity
        onPress={() => onResume(lastLearned.moduleId, lastLearned.subBabId)}
        className="bg-[#1b1410] py-3 rounded-xl flex-row items-center justify-center active:opacity-80"
      >
        <Icon name="PlayIcon" variant="solid" size={16} color="#ffffff" />
        <Text className="font-mono text-white font-bold text-xs ml-2">
          {COPY.home.continueCard.actionButton}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
