// mobile/components/home/ModuleCompletionModal.tsx
import React from "react";
import { View, Text, Modal, TouchableOpacity, Platform } from "react-native";
import { Icon } from "../ui/Icon";
import { COPY } from "../../constants/copy";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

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
      <View
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.75)",
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 24,
        }}
      >
        <View
          style={{
            backgroundColor: "#1E150D",
            borderWidth: 1.5,
            borderColor: "#DFB463",
            padding: 24,
            borderRadius: 16,
            width: "100%",
            maxWidth: 360,
            alignItems: "center",
          }}
        >
          {/* Ikon Segel Sihir Kemenangan Emas */}
          <View
            style={{
              width: 72,
              height: 72,
              borderRadius: 36,
              backgroundColor: "#251A10",
              borderWidth: 1.5,
              borderColor: "#DFB463",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 16,
            }}
          >
            <Icon name="SparklesIcon" variant="solid" size={34} color="#DFB463" />
          </View>

          <Text
            style={{
              color: "#C89E55",
              fontWeight: "700",
              fontSize: 10.5,
              letterSpacing: 2,
              textTransform: "uppercase",
              marginBottom: 6,
            }}
          >
            PETUALANGAN TEORI TUNTAS
          </Text>

          <Text
            style={{
              fontFamily: SERIF_FONT,
              color: "#F5EDE0",
              fontSize: 20,
              textAlign: "center",
              marginBottom: 6,
            }}
          >
            {COPY.module.completion.title}
          </Text>

          <Text
            style={{
              color: "#DFB463",
              fontWeight: "700",
              fontSize: 13.5,
              textAlign: "center",
              marginBottom: 16,
            }}
          >
            {moduleTitle}
          </Text>

          {/* Kotak Ringkasan Pencapaian */}
          <View
            style={{
              width: "100%",
              backgroundColor: "#160F09",
              borderWidth: 1,
              borderColor: "#332518",
              padding: 14,
              borderRadius: 10,
              marginBottom: 16,
              gap: 8,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <Text style={{ color: "#A89578", fontSize: 12 }}>Sub-Bab Dikuasai:</Text>
              <Text style={{ color: "#DFB463", fontWeight: "700", fontSize: 12 }}>
                {totalSubBab} dari {totalSubBab} Tuntas
              </Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <Text style={{ color: "#A89578", fontSize: 12 }}>Status Gerbang:</Text>
              <Text style={{ color: "#DFB463", fontWeight: "700", fontSize: 12 }}>
                Arena Kuis Terbuka!
              </Text>
            </View>
          </View>

          <Text
            style={{
              color: "#A89578",
              fontSize: 12,
              textAlign: "center",
              lineHeight: 18,
              marginBottom: 20,
            }}
          >
            {COPY.module.completion.challengeAlert}
          </Text>

          {/* Tombol Utama: Masuk ke Challenge */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={onGoToChallenge}
            style={{
              width: "100%",
              backgroundColor: "#DFB463",
              paddingVertical: 14,
              borderRadius: 8,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 10,
            }}
          >
            <Text
              style={{
                color: "#18110A",
                fontWeight: "700",
                fontSize: 13,
                letterSpacing: 1,
                marginRight: 8,
              }}
            >
              {COPY.module.completion.goToChallengeBtn.toUpperCase()}
            </Text>
            <Icon name="ArrowRightIcon" size={16} color="#18110A" />
          </TouchableOpacity>

          {/* Tombol Sekunder: Kembali ke Beranda */}
          <TouchableOpacity
            onPress={onBackToHome}
            activeOpacity={0.75}
            style={{ paddingVertical: 10, paddingHorizontal: 16 }}
          >
            <Text style={{ color: "#A89578", fontWeight: "600", fontSize: 12 }}>
              {COPY.module.completion.backToHomeBtn}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};
