// mobile/components/home/StepExampleCard.tsx
import React, { useState } from "react";
import { View, Text, TouchableOpacity, Platform } from "react-native";
import { ContohSoal } from "../../types/module";
import { Icon } from "../ui/Icon";
import { FontSizeLevel } from "./FontSizeAdjuster";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

interface StepExampleCardProps {
  example: ContohSoal;
  index: number;
  fontSizeLevel?: FontSizeLevel;
}

export const StepExampleCard: React.FC<StepExampleCardProps> = ({
  example,
  index,
  fontSizeLevel = "normal",
}) => {
  const [expanded, setExpanded] = useState(true);

  const soalStyle =
    fontSizeLevel === "large"
      ? { fontSize: 18, lineHeight: 28 }
      : fontSizeLevel === "medium"
      ? { fontSize: 16, lineHeight: 25 }
      : { fontSize: 14.5, lineHeight: 22 };

  const langkahStyle =
    fontSizeLevel === "large"
      ? { fontSize: 16, lineHeight: 25 }
      : fontSizeLevel === "medium"
      ? { fontSize: 15, lineHeight: 23 }
      : { fontSize: 13.5, lineHeight: 20 };

  const hasilStyle =
    fontSizeLevel === "large"
      ? { fontSize: 18 }
      : fontSizeLevel === "medium"
      ? { fontSize: 16 }
      : { fontSize: 14.5 };

  return (
    <View
      style={{
        backgroundColor: "#1E150D",
        borderWidth: 1,
        borderColor: "#3D2E1E",
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
      }}
    >
      {/* Header Contoh Soal */}
      <TouchableOpacity
        activeOpacity={0.75}
        onPress={() => setExpanded(!expanded)}
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: 12,
          borderBottomWidth: 1,
          borderBottomColor: "#332518",
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", flex: 1, marginRight: 8 }}>
          <View
            style={{
              backgroundColor: "#251A10",
              borderWidth: 1,
              borderColor: "#5E482C",
              paddingHorizontal: 8,
              paddingVertical: 3,
              borderRadius: 6,
              marginRight: 10,
            }}
          >
            <Text style={{ color: "#DFB463", fontWeight: "700", fontSize: 11 }}>
              Contoh #{index + 1}
            </Text>
          </View>
          <Text
            style={{
              fontFamily: SERIF_FONT,
              color: "#F5EDE0",
              fontSize: 14.5,
            }}
            numberOfLines={1}
          >
            Contoh Soal & Pembahasan
          </Text>
        </View>

        <Icon
          name={expanded ? "ChevronUpIcon" : "ChevronDownIcon"}
          size={18}
          color="#C89E55"
        />
      </TouchableOpacity>

      {/* Pertanyaan Soal */}
      <View style={{ paddingVertical: 12 }}>
        <Text
          style={[
            {
              color: "#EFE6D5",
              fontWeight: "600",
            },
            soalStyle,
          ]}
        >
          {example.soal}
        </Text>
      </View>

      {/* Langkah-Langkah Penyelesaian (Expandable) */}
      {expanded && (
        <View style={{ paddingTop: 10, borderTopWidth: 1, borderTopColor: "#332518" }}>
          <Text
            style={{
              color: "#C89E55",
              fontWeight: "700",
              fontSize: 10.5,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              marginBottom: 10,
            }}
          >
            Langkah Penyelesaian:
          </Text>

          {example.langkah_penyelesaian.map((langkah, lIdx) => (
            <View key={lIdx} style={{ flexDirection: "row", alignItems: "flex-start", marginBottom: 10 }}>
              <View
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  backgroundColor: "#251A10",
                  borderWidth: 1,
                  borderColor: "#5E482C",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 10,
                  marginTop: 2,
                }}
              >
                <Text style={{ color: "#DFB463", fontWeight: "700", fontSize: 11 }}>
                  {lIdx + 1}
                </Text>
              </View>
              <Text
                style={[
                  {
                    color: "#D8CCB8",
                    flex: 1,
                  },
                  langkahStyle,
                ]}
              >
                {langkah}
              </Text>
            </View>
          ))}

          {/* Hasil Akhir yang Ditegaskan */}
          <View
            style={{
              marginTop: 8,
              backgroundColor: "#160F09",
              borderWidth: 1,
              borderColor: "#5E482C",
              padding: 12,
              borderRadius: 8,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text style={{ color: "#A89578", fontSize: 12, fontWeight: "600" }}>
              Hasil Akhir:
            </Text>
            <Text
              style={[
                {
                  color: "#DFB463",
                  fontWeight: "700",
                },
                hasilStyle,
              ]}
            >
              {example.hasil_akhir}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};
