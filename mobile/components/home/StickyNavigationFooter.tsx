// mobile/components/home/StickyNavigationFooter.tsx
import React from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Icon } from "../ui/Icon";
import { COPY } from "../../constants/copy";

interface StickyNavigationFooterProps {
  hasPrev: boolean;
  hasNext: boolean;
  isCompleted: boolean;
  onPrev: () => void;
  onNextOrComplete: () => void;
  loading?: boolean;
}

export const StickyNavigationFooter: React.FC<StickyNavigationFooterProps> = ({
  hasPrev,
  hasNext,
  isCompleted,
  onPrev,
  onNextOrComplete,
  loading = false,
}) => {
  return (
    <SafeAreaView edges={["bottom"]} className="bg-white border-t border-gray-200">
      <View className="flex-row items-center justify-between px-4 py-3 max-w-3xl w-full mx-auto">
        {/* Tombol Sub-Bab Sebelumnya */}
        {hasPrev ? (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Kembali ke sub-bab sebelumnya"
            onPress={onPrev}
            disabled={loading}
            className="flex-row items-center bg-slate-100 px-4 py-3.5 rounded-xl border border-gray-200 mr-2 min-h-[48px] active:opacity-75"
          >
            <Icon name="ArrowLeftIcon" size={16} color="#64748b" />
            <Text className="font-mono text-gray-700 font-bold text-xs ml-1.5">
              {COPY.module.reader.prevSubBab}
            </Text>
          </TouchableOpacity>
        ) : (
          <View className="w-10" />
        )}

        {/* Tombol Aksi Utama (Tandai Selesai / Selanjutnya) */}
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={!hasNext ? "Tuntaskan seluruh materi bab ini" : isCompleted ? "Lanjut ke sub-bab berikutnya" : "Tandai sub-bab selesai dan lanjutkan"}
          onPress={onNextOrComplete}
          disabled={loading}
          className={`flex-1 flex-row items-center justify-center py-3.5 px-4 rounded-xl ml-2 shadow-xs min-h-[48px] active:opacity-80 ${
            !hasNext
              ? "bg-[#1b1410]"
              : isCompleted
              ? "bg-[#dde3ea] border border-sky-400"
              : "bg-[#1b1410]"
          }`}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#ffffff" />
          ) : (
            <>
              <Text
                className={`font-mono font-bold text-xs mr-1.5 ${
                  !hasNext
                    ? "text-white"
                    : isCompleted
                    ? "text-sky-900"
                    : "text-white"
                }`}
              >
                {!hasNext
                  ? "Tuntaskan Seluruh Materi"
                  : isCompleted
                  ? "Lanjut ke Sub-Bab Berikutnya"
                  : "Tandai Selesai & Lanjut"}
              </Text>
              <Icon
                name={!hasNext ? "SparklesIcon" : "ArrowRightIcon"}
                variant={!hasNext ? "solid" : "outline"}
                size={16}
                color={isCompleted ? "#0284c7" : "#ffffff"}
              />
            </>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};
