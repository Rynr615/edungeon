// mobile/components/home/ModuleOverviewHeader.tsx
import React from "react";
import { View, Text, TouchableOpacity, Platform } from "react-native";
import { Icon } from "../ui/Icon";
import { ModuleProgressBar } from "./ModuleProgressBar";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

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
  estimatedMinutes = 35,
  progressPercent,
  objectives,
  ringkasanRumusCount = 0,
  onOpenFormulaModal,
}) => {
  return (
    <View style={{ marginBottom: 20 }}>
      {/* Kartu Header Utama */}
      <View
        style={{
          backgroundColor: "#1E150D",
          borderWidth: 1,
          borderColor: "#B68E4C",
          borderRadius: 12,
          padding: 18,
          marginBottom: 14,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 10,
          }}
        >
          <View
            style={{
              backgroundColor: "#251A10",
              borderWidth: 1,
              borderColor: "#5E482C",
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: 6,
            }}
          >
            <Text
              style={{
                color: "#C89E55",
                fontSize: 10,
                fontWeight: "700",
                letterSpacing: 1.5,
                textTransform: "uppercase",
              }}
            >
              {subject} • KELAS X
            </Text>
          </View>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Icon name="ClockIcon" size={13} color="#A89578" />
            <Text style={{ color: "#A89578", fontSize: 11.5, fontWeight: "600", marginLeft: 4 }}>
              ~{estimatedMinutes} Menit
            </Text>
          </View>
        </View>

        <Text
          style={{
            fontFamily: SERIF_FONT,
            color: "#F5EDE0",
            fontSize: 23,
            letterSpacing: 0.8,
            marginBottom: 14,
          }}
        >
          {moduleTitle}
        </Text>

        <View style={{ paddingTop: 12, borderTopWidth: 1, borderTopColor: "#332518" }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <Text style={{ color: "#A89578", fontSize: 11.5 }}>
              Status Penyelesaian Materi
            </Text>
            <Text style={{ color: "#DFB463", fontSize: 12, fontWeight: "700" }}>
              {progressPercent}% Selesai
            </Text>
          </View>
          <View
            style={{
              height: 8,
              borderRadius: 4,
              backgroundColor: "#2C1F14",
              overflow: "hidden",
            }}
          >
            <View
              style={{
                height: "100%",
                borderRadius: 4,
                backgroundColor: "#DFB463",
                width: `${Math.max(4, Math.min(100, progressPercent))}%`,
              }}
            />
          </View>
        </View>
      </View>

      {/* Tujuan Pembelajaran */}
      {objectives && objectives.length > 0 && (
        <View
          style={{
            backgroundColor: "#1E150D",
            borderWidth: 1,
            borderColor: "#3D2E1E",
            borderRadius: 12,
            padding: 16,
            marginBottom: 14,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 8 }}>
            <Icon name="AcademicCapIcon" size={18} color="#DFB463" />
            <Text
              style={{
                fontFamily: SERIF_FONT,
                color: "#F5EDE0",
                fontSize: 14.5,
                marginLeft: 8,
              }}
            >
              Tujuan Petualangan Belajar
            </Text>
          </View>
          {objectives.map((obj, i) => (
            <View key={i} style={{ flexDirection: "row", alignItems: "flex-start", marginTop: 6 }}>
              <Text style={{ color: "#DFB463", fontWeight: "700", fontSize: 13, marginRight: 8 }}>
                •
              </Text>
              <Text style={{ color: "#C8B9A6", fontSize: 12.5, flex: 1, lineHeight: 19 }}>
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
          activeOpacity={0.85}
          style={{
            backgroundColor: "#1E150D",
            borderWidth: 1,
            borderColor: "#5E482C",
            borderRadius: 12,
            padding: 14,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", flex: 1, marginRight: 12 }}>
            <View
              style={{
                width: 38,
                height: 38,
                borderRadius: 8,
                backgroundColor: "#251A10",
                borderWidth: 1,
                borderColor: "#5E482C",
                alignItems: "center",
                justifyContent: "center",
                marginRight: 12,
              }}
            >
              <Icon name="DocumentTextIcon" size={18} color="#DFB463" />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontFamily: SERIF_FONT,
                  color: "#F5EDE0",
                  fontSize: 13.5,
                }}
              >
                Kartu Rumus Kunci (Cheat Sheet)
              </Text>
              <Text style={{ color: "#A89578", fontSize: 11.5, marginTop: 2 }}>
                Tersedia {ringkasanRumusCount} formula penting bab ini
              </Text>
            </View>
          </View>
          <Icon name="ArrowRightIcon" size={16} color="#C89E55" />
        </TouchableOpacity>
      )}
    </View>
  );
};
