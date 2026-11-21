// mobile/components/home/StepExampleCard.tsx
import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { ContohSoal } from "../../types/module";
import { Icon } from "../ui/Icon";

interface StepExampleCardProps {
  example: ContohSoal;
  index: number;
}

export const StepExampleCard: React.FC<StepExampleCardProps> = ({
  example,
  index,
}) => {
  const [expanded, setExpanded] = useState(true);

  return (
    <View className="bg-white border border-gray-200 rounded-2xl p-4 mb-4 shadow-xs">
      {/* Header Contoh Soal */}
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => setExpanded(!expanded)}
        className="flex-row items-center justify-between pb-3 border-b border-gray-200"
      >
        <View className="flex-row items-center flex-1 mr-2">
          <View className="bg-sky-50 px-2 py-0.5 rounded-md mr-2 border border-sky-200">
            <Text className="font-mono text-sky-800 font-bold text-xs">
              Contoh #{index + 1}
            </Text>
          </View>
          <Text
            style={{ fontFamily: "DMSans_700Bold" }}
            className="text-gray-900 font-bold text-sm"
            numberOfLines={1}
          >
            Contoh Soal & Pembahasan
          </Text>
        </View>

        <Icon
          name={expanded ? "ChevronUpIcon" : "ChevronDownIcon"}
          size={18}
          color="#64748b"
        />
      </TouchableOpacity>

      {/* Pertanyaan Soal */}
      <View className="py-3">
        <Text className="text-gray-800 font-semibold text-sm leading-relaxed">
          {example.soal}
        </Text>
      </View>

      {/* Langkah-Langkah Penyelesaian (Expandable) */}
      {expanded && (
        <View className="pt-2 border-t border-gray-200">
          <Text className="font-mono text-sky-800 font-bold text-xs uppercase tracking-wider mb-2.5">
            Langkah Penyelesaian:
          </Text>

          {example.langkah_penyelesaian.map((langkah, lIdx) => (
            <View key={lIdx} className="flex-row items-start mb-2.5">
              <View className="w-5 h-5 rounded-full bg-slate-100 border border-gray-200 items-center justify-center mr-2.5 mt-0.5">
                <Text className="font-mono text-gray-600 font-bold text-xs">
                  {lIdx + 1}
                </Text>
              </View>
              <Text className="text-gray-700 text-xs flex-1 leading-relaxed">
                {langkah}
              </Text>
            </View>
          ))}

          {/* Hasil Akhir yang Ditegaskan */}
          <View className="mt-2 bg-sky-50 border border-sky-200 p-3 rounded-xl flex-row items-center justify-between">
            <Text className="font-mono text-gray-600 text-xs font-semibold">
              Hasil Akhir:
            </Text>
            <Text className="font-mono font-bold text-sm text-sky-900">
              {example.hasil_akhir}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};
