import React from "react";
import { Platform, Pressable, Text } from "react-native";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

export function StageNode({
  stage,
  current,
  completed,
  locked,
  onPress,
}: {
  stage: number;
  current: boolean;
  completed: boolean;
  locked: boolean;
  onPress: () => void;
}) {
  const isBoss = stage % 5 === 0;

  const backgroundColor = completed
    ? "#251A10"
    : current
      ? "#DFB463"
      : isBoss
        ? "#521B20"
        : "#1B130C";

  const borderColor = completed
    ? "#8C6F3E"
    : current
      ? "#F5EDE0"
      : isBoss
        ? "#B68943"
        : "#33261A";

  const textColor = current
    ? "#18110A"
    : completed
      ? "#DFB463"
      : isBoss
        ? "#F3D38D"
        : "#7A6A55";

  return (
    <Pressable
      accessibilityLabel={`Stage ${stage}${stage === 5 ? " Mid-Boss" : stage === 10 ? " Last Boss" : ""}${locked ? " terkunci" : ""}`}
      accessibilityState={{ disabled: locked }}
      disabled={locked}
      onPress={onPress}
      style={{
        width: 75,
        height: 75,
        borderRadius: 38,
        backgroundColor,
        borderWidth: current ? 2.5 : 1.2,
        borderColor,
        alignItems: "center",
        justifyContent: "center",
        elevation: current ? 6 : 2,
        opacity: locked && !completed ? 0.85 : 1,
      }}
    >
      <Text style={{ fontFamily: SERIF_FONT, fontWeight: "700", fontSize: 20, color: textColor }}>
        {completed ? `✓ ${stage}` : stage}
      </Text>
      {isBoss && (
        <Text
          style={{
            fontSize: 7.5,
            fontWeight: "700",
            letterSpacing: 0.6,
            color: current ? "#18110A" : "#F3D38D",
            marginTop: 1,
          }}
        >
          {stage === 5 ? "MID-BOSS" : "LAST BOSS"}
        </Text>
      )}
    </Pressable>
  );
}
