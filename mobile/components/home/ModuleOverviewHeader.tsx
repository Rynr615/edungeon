// mobile/components/home/ModuleOverviewHeader.tsx
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Icon } from "../ui/Icon";
import { ModuleProgressBar } from "./ModuleProgressBar";

interface ModuleOverviewHeaderProps {
  moduleTitle: string;
  subject: string;
  subBabCount: number;
  estimatedMinutes?: number;
  progressPercent: number;
  objectives?: string[];
  ringkasanRumusCount?: number;
  onOpenFormulaModal?: () => void;
}

export const ModuleOverviewHeader: React.FC<ModuleOverviewHeaderProps> = ({
  moduleTitle,
  subject,
  subBabCount,
  estimatedMinutes = 35,
  progressPercent,
  objectives,
  ringkasanRumusCount = 0,
  onOpenFormulaModal,
}) => {
  return (
    <View className="mb-6">
      {/* Kartu Header Utama */}
      <View className="bg-[#dde3ea] border border-gray-200/80 p-5 rounded-2xl mb-4 shadow-xs">
        <View className="flex-row items-center justify-between mb-2">
          <View className="bg-sky-100 px-2.5 py-1 rounded-lg border border-sky-200">
            <Text className="font-mono text-sky-800 font-bold text-xs uppercase tracking-wider">
              {subject} • Kelas X
            </Text>
          </View>
          <View className="flex-row items-center">
            <Icon name="ClockIcon" size={13} color="#64748b" />
            <Text className="font-mono text-gray-600 text-xs font-semibold ml-1">
              ~{estimatedMinutes} Menit
            </Text>
          </View>
        </View>

        <Text
          style={{ fontFamily: "DMSans_700Bold" }}
          className="text-gray-900 text-2xl mb-3"
        >
          {moduleTitle}
        </Text>

        <View className="pt-3 border-t border-gray-300/60">
          <View className="flex-row items-center justify-between mb-1.5">
            <Text className="font-mono text-gray-600 text-xs">
              Status Penyelesaian Materi
            </Text>
            <Text className="font-mono text-amber-700 font-bold text-xs">
              {progressPercent}% Selesai
            </Text>
          </View>
          <ModuleProgressBar
            progress={progressPercent}
            showPercentText={false}
            colorClass="bg-amber-600"
            height={7}
          />
        </View>
      </View>

      {/* Tujuan Pembelajaran */}
      {objectives && objectives.length > 0 && (
        <View className="bg-white border border-gray-200 p-4 rounded-2xl mb-4 shadow-xs">
          <View className="flex-row items-center mb-2">
            <Icon name="AcademicCapIcon" size={18} color="#0284c7" />
            <Text
              style={{ fontFamily: "DMSans_700Bold" }}
              className="text-gray-900 text-sm font-bold ml-2"
            >
              Tujuan Petualangan Belajar
            </Text>
          </View>
          {objectives.map((obj, i) => (
            <View key={i} className="flex-row items-start mt-1.5">
              <Text className="text-sky-600 font-bold text-xs mr-2">•</Text>
              <Text className="font-mono text-gray-600 text-xs flex-1 leading-relaxed">
                {obj}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Tombol Cepat Kartu Rumus */}
      {ringkasanRumusCount > 0 && onOpenFormulaModal && (
        <TouchableOpacity
          onPress={onOpenFormulaModal}
          className="bg-white border border-gray-200 p-3.5 rounded-2xl flex-row items-center justify-between mb-4 shadow-xs active:opacity-80"
        >
          <View className="flex-row items-center flex-1 mr-3">
            <View className="w-8 h-8 rounded-xl bg-sky-50 items-center justify-center mr-3 border border-sky-100">
              <Icon name="DocumentTextIcon" size={16} color="#0284c7" />
            </View>
            <View className="flex-1">
              <Text
                style={{ fontFamily: "DMSans_700Bold" }}
                className="text-gray-900 text-xs font-bold"
              >
                Kartu Rumus Kunci (Cheat Sheet)
              </Text>
              <Text className="font-mono text-gray-500 text-xs">
                Tersedia {ringkasanRumusCount} formula penting bab ini
              </Text>
            </View>
          </View>
          <Icon name="ArrowRightIcon" size={16} color="#64748b" />
        </TouchableOpacity>
      )}
    </View>
  );
};
