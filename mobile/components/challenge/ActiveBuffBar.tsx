import { CardEmblem } from "./CardEmblem";
import React from "react";
import { View, Text } from "react-native";
import { BuffCard } from "../../types/battle";
import { s } from "./styles";
export function ActiveBuffBar({ card }: { card: BuffCard | null }) {
  return (
    <View style={[s.panel, { backgroundColor: "#1E150D", borderColor: "#5E482C", padding: 12 }]}>
      {card && <CardEmblem heroClass={card.heroClass} />}
      <Text accessibilityRole="header" style={s.label}>KARTU BUFF</Text>
      <Text style={[s.text, { fontWeight: "700" }]}>
        {card ? card.name : "Slot kartu kosong"}
      </Text>
      <Text style={s.muted}>{card ? card.description : "Kalahkan mid-boss Stage 5 untuk memilih satu kartu."}</Text>
    </View>
  );
}
