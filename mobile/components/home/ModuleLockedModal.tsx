// mobile/components/home/ModuleLockedModal.tsx
import React from "react";
import { View, Text, Modal, TouchableOpacity, Platform } from "react-native";
import { Icon } from "../ui/Icon";
import { COPY } from "../../constants/copy";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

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
      <View
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.72)",
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 24,
        }}
      >
        <View
          style={{
            backgroundColor: "#1E150D",
            borderWidth: 1.5,
            borderColor: "#B68E4C",
            padding: 24,
            borderRadius: 16,
            width: "100%",
            maxWidth: 360,
            alignItems: "center",
          }}
        >
          {/* Ikon Gembok Dungeon */}
          <View
            style={{
              width: 66,
              height: 66,
              borderRadius: 33,
              backgroundColor: "#251A10",
              borderWidth: 1.5,
              borderColor: "#B68E4C",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 16,
            }}
          >
            <Icon name="LockClosedIcon" variant="solid" size={30} color="#DFB463" />
          </View>

          <Text
            style={{
              fontFamily: SERIF_FONT,
              color: "#F5EDE0",
              fontSize: 19,
              textAlign: "center",
              marginBottom: 6,
            }}
          >
            {COPY.home.lockedModal.title}
          </Text>

          <Text
            style={{
              color: "#DFB463",
              fontWeight: "700",
              fontSize: 14,
              textAlign: "center",
              marginBottom: 12,
            }}
          >
            {moduleTitle}
          </Text>

          <Text
            style={{
              color: "#A89578",
              fontSize: 12.5,
              textAlign: "center",
              lineHeight: 19,
              marginBottom: 22,
            }}
          >
            {COPY.home.lockedModal.desc(prerequisiteTitle)}
          </Text>

          <TouchableOpacity
            onPress={onClose}
            activeOpacity={0.85}
            style={{
              width: "100%",
              backgroundColor: "#DFB463",
              paddingVertical: 13,
              borderRadius: 8,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text
              style={{
                color: "#18110A",
                fontWeight: "700",
                fontSize: 13,
                letterSpacing: 1.2,
              }}
            >
              {COPY.home.lockedModal.actionButton.toUpperCase()}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};
