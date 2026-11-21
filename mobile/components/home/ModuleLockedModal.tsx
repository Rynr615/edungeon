// mobile/components/home/ModuleLockedModal.tsx
import React from "react";
import { View, Text, Modal, TouchableOpacity } from "react-native";
import { Icon } from "../ui/Icon";
import { COPY } from "../../constants/copy";

interface ModuleLockedModalProps {
  visible: boolean;
  onClose: () => void;
  prerequisiteTitle?: string;
  moduleTitle?: string;
}

export const ModuleLockedModal: React.FC<ModuleLockedModalProps> = ({
  visible,
  onClose,
  prerequisiteTitle = "Modul Sebelumnya",
  moduleTitle = "Modul Ini",
}) => {
  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-black/60 justify-center items-center px-6">
        <View className="bg-white border border-gray-200 p-6 rounded-3xl w-full max-w-sm shadow-xl items-center">
          {/* Ikon Gembok Dungeon */}
          <View className="w-16 h-16 rounded-full bg-amber-50 border border-amber-200 items-center justify-center mb-4">
            <Icon name="LockClosedIcon" variant="solid" size={30} color="#d97706" />
          </View>

          <Text
            style={{ fontFamily: "DMSans_700Bold" }}
            className="text-gray-900 text-lg text-center mb-1"
          >
            {COPY.home.lockedModal.title}
          </Text>

          <Text className="font-mono text-amber-800 font-bold text-xs text-center mb-3">
            {moduleTitle}
          </Text>

          <Text className="font-mono text-gray-600 text-xs text-center leading-relaxed mb-6">
            {COPY.home.lockedModal.desc(prerequisiteTitle)}
          </Text>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={onClose}
            className="w-full bg-[#1b1410] py-3.5 rounded-xl items-center justify-center active:opacity-90"
          >
            <Text className="font-mono text-white font-bold text-xs">
              {COPY.home.lockedModal.actionButton}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};
