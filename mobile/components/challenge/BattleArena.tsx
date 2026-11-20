import React from "react";
import { ImageBackground, View } from "react-native";
import { Run } from "../../types/battle";
import { MonsterView } from "./MonsterView";
import { Sprite } from "./Sprite";
export function BattleArena({ run }: { run: Run }) {
  return (
    <ImageBackground source={require("../../assets/challenge/arena/hall.png")}
      resizeMode="stretch" style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end",
        padding: 12, minHeight: 166, borderRadius: 12, overflow: "hidden", backgroundColor: "#302c40" }}>
      <View style={{ alignItems: "center", width: "42%", paddingBottom: 20 }}>
        <Sprite hero={run.heroClass} size={74} />
      </View>
      <MonsterView stage={run.stage} hp={run.enemyHp} />
    </ImageBackground>
  );
}
