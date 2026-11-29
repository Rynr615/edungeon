// mobile/components/home/FormulaBlock.tsx
import React from "react";
import { View, Text, ScrollView, Platform } from "react-native";
import { Icon } from "../ui/Icon";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

interface FormulaBlockProps {
  formula: string;
  title?: string;
  note?: string;
  className?: string;
}

export const FormulaBlock: React.FC<FormulaBlockProps> = ({
  formula,
  title = "Rumus Kunci",
  note,
}) => {
  return (
    <View
      style={{
        backgroundColor: "#160F09",
        borderWidth: 1,
        borderColor: "#3D2E1E",
        borderLeftWidth: 3,
        borderLeftColor: "#C89E55",
        borderRadius: 10,
        padding: 15,
        marginBottom: 16,
      }}
    >
      {/* Header Rumus */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 8,
          paddingBottom: 8,
          borderBottomWidth: 1,
          borderBottomColor: "#2C1F14",
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <View
            style={{
              width: 7,
              height: 7,
              borderRadius: 4,
              backgroundColor: "#DFB463",
              marginRight: 8,
            }}
          />
          <Text
            style={{
              color: "#C89E55",
              fontWeight: "700",
              fontSize: 11,
              letterSpacing: 1.5,
              textTransform: "uppercase",
            }}
          >
            {title}
          </Text>
        </View>
        <Icon name="DocumentTextIcon" size={14} color="#C89E55" />
      </View>

      {/* Kontainer Rumus dengan Scroll Horizontal Mandiri */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        nestedScrollEnabled={true}
        style={{ paddingVertical: 6 }}
      >
        <Text
          selectable
          style={{
            fontFamily: SERIF_FONT,
            color: "#F5EDE0",
            fontSize: 18,
            letterSpacing: 0.6,
          }}
        >
          {formula}
        </Text>
      </ScrollView>

      {/* Catatan / Keterangan Variabel */}
      {note && (
        <View
          style={{
            marginTop: 8,
            paddingTop: 8,
            borderTopWidth: 1,
            borderTopColor: "#2C1F14",
          }}
        >
          <Text style={{ color: "#A89578", fontSize: 12, fontStyle: "italic", lineHeight: 18 }}>
            {note}
          </Text>
        </View>
      )}
    </View>
  );
};
