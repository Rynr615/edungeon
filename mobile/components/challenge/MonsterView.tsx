import React from "react";
import { View, Text } from "react-native";
import { Sprite } from "./Sprite";
import { s, colors } from "./styles";
export function MonsterView({ stage, hp }: { stage: number; hp: number }) {
  const max = stage === 10 ? 30 : stage === 5 ? 20 : 10;
  return (
    <View style={{ alignItems: "center", width: "48%", gap: 4 }}>
      <Text
        style={[
          s.label,
          {
            fontWeight: "700",
            color: stage % 5 === 0 ? "#ffe39b" : "#ffffff",
          },
        ]}
      >
        {stage === 10
          ? "LAST BOSS"
          : stage === 5
            ? "MID-BOSS"
            : stage > 5
              ? "MONSTER ELIT"
              : "MONSTER DUNGEON"}
      </Text>
      <Sprite enemy={stage === 10 ? "demon" : stage === 5 ? "orc" : stage > 5 ? "elite" : "slime"} size={stage % 5 === 0 ? 96 : 72} />
      <View
        accessibilityLabel={`HP musuh ${hp} dari ${max}`}
        style={{
          height: 7,
          width: "90%",
          backgroundColor: colors.panel,
          borderRadius: 9,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            height: 7,
            width: `${(hp / max) * 100}%`,
            backgroundColor: colors.red,
          }}
        />
      </View>
      <Text style={[s.label, { color: "white", backgroundColor: "#302c40" }]}>
        {hp} / {max} HP
      </Text>
    </View>
  );
}
