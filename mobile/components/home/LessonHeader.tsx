// mobile/components/home/LessonHeader.tsx
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Icon } from "../ui/Icon";
import { ModuleProgressBar } from "./ModuleProgressBar";

interface LessonHeaderProps {
  title: string;
  subTitle?: string;
  progressPercent: number;
  onBack: () => void;
  onOpenTOC: () => void;
}

export const LessonHeader: React.FC<LessonHeaderProps> = ({
  title,
  subTitle,
  progressPercent,
  onBack,
  onOpenTOC,
}) => {
  return (
    <SafeAreaView edges={["top"]} className="bg-white border-b border-gray-200">
      <View className="flex-row items-center justify-between px-4 py-2.5 max-w-3xl w-full mx-auto">
        {/* Tombol Back */}
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Kembali ke Ringkasan Modul"
          onPress={onBack}
          className="w-10 h-10 rounded-xl bg-slate-100 border border-gray-200 items-center justify-center mr-2 active:opacity-75"
        >
          <Icon name="ArrowLeftIcon" size={18} color="#111827" />
        </TouchableOpacity>

        {/* Info Judul Sub-Bab */}
        <View className="flex-1 mr-2">
          {subTitle && (
            <Text className="font-mono text-gray-500 font-bold text-xs" numberOfLines={1}>
              {subTitle}
            </Text>
          )}
          <Text
            style={{ fontFamily: "DMSans_700Bold" }}
            className="text-gray-900 text-sm font-bold"
            numberOfLines={1}
          >
            {title}
          </Text>
        </View>

        {/* Tombol Daftar Isi (Table of Contents) */}
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Buka Daftar Isi Sub-Bab"
          onPress={onOpenTOC}
          className="bg-slate-100 px-3.5 py-2 rounded-xl border border-gray-200 flex-row items-center active:opacity-75 min-h-[44px]"
        >
          <Icon name="QueueListIcon" size={16} color="#0284c7" />
          <Text className="font-mono text-gray-800 font-bold text-xs ml-1.5">Daftar Isi</Text>
        </TouchableOpacity>
      </View>

      {/* Progress Bar Tipis di Bawah Header */}
      <View className="w-full">
        <ModuleProgressBar
          progress={progressPercent}
          showPercentText={false}
          colorClass="bg-sky-600"
          height={3}
        />
      </View>
    </SafeAreaView>
  );
};
