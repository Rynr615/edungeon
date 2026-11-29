import React from "react";
import { Image, View } from "react-native";
import Svg, { Polyline } from "react-native-svg";
import { StageNode } from "./StageNode";

export const MAP_STEP = 104; // 75-point node plus 29-point gap

export function StageMap({
  stage = 1,
  ready = false,
  victory = false,
  onPress,
}: {
  stage?: number;
  ready?: boolean;
  victory?: boolean;
  onPress: () => void;
}) {
  const offsets = [0, -45, -85, -45, 7, 42, 80, 40, 0, -35];
  return (
    <View
      style={{
        gap: 29,
        alignItems: "center",
        paddingVertical: 16,
        backgroundColor: "#140E08",
        borderWidth: 1,
        borderColor: "#3D2E1E",
        borderRadius: 14,
        overflow: "hidden",
      }}
    >
      <Svg pointerEvents="none" width={250} height={1040} style={{ position: "absolute", top: 0 }}>
        <Polyline
          points={offsets.map((x, i) => `${125 + x},${53 + (9 - i) * MAP_STEP}`).join(" ")}
          fill="none"
          stroke="#5E482C"
          strokeWidth={3.5}
          strokeDasharray="4 7"
        />
      </Svg>
      {Array.from({ length: 10 }, (_, i) => 10 - i).map((n) => (
        <View key={n} style={{ transform: [{ translateX: offsets[n - 1] }] }}>
          {(n === 1 || n === 5 || n === 10) && (
            <Image
              accessible={false}
              source={
                n === 1
                  ? require("../../assets/challenge/arena/crate.png")
                  : n === 5
                    ? require("../../assets/challenge/arena/chest.png")
                    : require("../../assets/challenge/arena/demon.png")
              }
              resizeMode="contain"
              style={{ width: 38, height: 38, position: "absolute", left: 86, top: 23 }}
            />
          )}
          <StageNode
            stage={n}
            current={n === stage && !victory}
            completed={victory || n < stage}
            locked={!ready || n !== stage || victory}
            onPress={onPress}
          />
        </View>
      ))}
    </View>
  );
}
