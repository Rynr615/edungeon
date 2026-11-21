// mobile/components/home/ModuleCompletionModal.tsx
import React from "react";
import { View, Text, Modal, TouchableOpacity } from "react-native";
import { Icon } from "../ui/Icon";
import { COPY } from "../../constants/copy";

interface ModuleCompletionModalProps {
  visible: boolean;
  moduleTitle: string;
  totalSubBab: number;
  onGoToChallenge: () => void;
  onBackToHome: () => void;
}

export const ModuleCompletionModal: React.FC<ModuleCompletionModalProps> = ({
  visible,
  moduleTitle,
  totalSubBab,
  onGoToChallenge,
  onBackToHome,
}) => {
  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onBackToHome}
    >
      <View className="flex-1 bg-black/60 justify-center items-center px-6">
        <View className="bg-white border-2 border-amber-400 p-6 rounded-3xl w-full max-w-sm shadow-2xl items-center">
          {/* Ikon Segel Sihir Kemenangan Emas */}
          <View className="w-20 h-20 rounded-full bg-amber-50 border-2 border-amber-400 items-center justify-center mb-4 shadow-sm">
            <Icon name="SparklesIcon" variant="solid" size={36} color="#d97706" />
          </View>

          <Text className="font-mono text-amber-700 font-bold text-xs uppercase tracking-widest mb-1">
            ✨ PETUALANGAN TEORI TUNTAS ✨
          </Text>

          <Text
            style={{ fontFamily: "DMSans_700Bold" }}
            className="text-gray-900 font-bold text-xl text-center mb-2"
          >
            {COPY.module.completion.title}
          </Text>

          <Text className="font-mono text-sky-800 font-bold text-sm text-center mb-4">
            {moduleTitle}
          </Text>

          {/* Kotak Ringkasan Pencapaian */}
          <View className="w-full bg-slate-50 border border-gray-200 p-3.5 rounded-2xl mb-4 space-y-2">
            <View className="flex-row items-center justify-between">
              <Text className="font-mono text-gray-600 text-xs">Sub-Bab Dikuasai:</Text>
              <Text className="font-mono text-green-700 font-bold text-xs">
                {totalSubBab} dari {totalSubBab} Tuntas
              </Text>
            </View>
            <View className="flex-row items-center justify-between">
              <Text className="font-mono text-gray-600 text-xs">Hadiah Teori:</Text>
              <Text className="font-mono text-amber-700 font-bold text-xs">
                +50 EXP Diperoleh
              </Text>
            </View>
            <View className="flex-row items-center justify-between">
              <Text className="font-mono text-gray-600 text-xs">Status Gerbang:</Text>
              <Text className="font-mono text-sky-800 font-bold text-xs">
                Arena Kuis Terbuka!
              </Text>
            </View>
          </View>

          <Text className="font-mono text-gray-500 text-xs text-center leading-relaxed mb-6">
            {COPY.module.completion.challengeAlert}
          </Text>

          {/* Tombol Utama: Masuk ke Challenge */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onGoToChallenge}
            className="w-full bg-[#1b1410] py-4 rounded-xl flex-row items-center justify-center shadow-xs active:opacity-90 mb-3"
          >
            <Text className="font-mono text-white font-bold text-sm mr-2">
              {COPY.module.completion.goToChallengeBtn}
            </Text>
            <Icon name="ArrowRightIcon" size={18} color="#ffffff" />
          </TouchableOpacity>

          {/* Tombol Sekunder: Kembali ke Beranda */}
          <TouchableOpacity
            onPress={onBackToHome}
            className="py-2.5 px-4 rounded-lg active:opacity-70"
          >
            <Text className="font-mono text-gray-500 font-semibold text-xs">
              {COPY.module.completion.backToHomeBtn}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};
