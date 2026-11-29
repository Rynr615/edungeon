// mobile/components/profile/StatOverviewCard.tsx
import React from "react";
import { View, Text, Platform } from "react-native";
import Svg, { Path, Circle } from "react-native-svg";
import { Icon } from "../ui/Icon";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

interface StatOverviewProps {
  monsterCount?: number;
  bossCount?: number;
  accuracy?: number;
  highestStage?: string;
}

export const StatOverviewCard: React.FC<StatOverviewProps> = ({
  monsterCount = 0,
  bossCount = 0,
  accuracy = 0,
  highestStage = "1-1",
}) => {
  return (
    <View style={{ marginBottom: 14 }}>
      <Text
        style={{
          fontFamily: SERIF_FONT,
          color: "#F5EDE0",
          fontSize: 16.5,
          letterSpacing: 1.2,
          marginBottom: 12,
        }}
      >
        JEJAK PETUALANGAN
      </Text>

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
        }}
      >
        {/* 1. Monster Slain */}
        <View
          style={{
            width: "48.2%",
            backgroundColor: "#1E150D",
            borderWidth: 1,
            borderColor: "#3D2E1E",
            borderRadius: 12,
            padding: 16,
            marginBottom: 12,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
            }}
          >
            <Svg width={24} height={24} viewBox="0 0 24 24" fill="#DFB463">
              <Path d="M12 2C7.58 2 4 5.58 4 10v8.5c0 .8.95 1.2 1.5.65L7 17.6l1.5 1.55c.4.4 1.05.4 1.45 0L12 17.1l2.05 2.05c.4.4 1.05.4 1.45 0L17 17.6l1.5 1.55c.55.55 1.5.15 1.5-.65V10c0-4.42-3.58-8-8-8zm-3 9c-.83 0-1.5-.67-1.5-1.5S8.17 8 9 8s1.5.67 1.5 1.5S9.83 11 9 11zm6 0c-.83 0-1.5-.67-1.5-1.5S14.17 8 15 8s1.5.67 1.5 1.5S15.83 11 15 11z" />
            </Svg>
            <Text
              style={{
                fontFamily: SERIF_FONT,
                color: "#F5EDE0",
                fontSize: 26,
              }}
            >
              {monsterCount}
            </Text>
          </View>
          <Text style={{ color: "#A89578", fontSize: 11.5 }}>Monster Slain</Text>
        </View>

        {/* 2. Boss Slain */}
        <View
          style={{
            width: "48.2%",
            backgroundColor: "#1E150D",
            borderWidth: 1,
            borderColor: "#3D2E1E",
            borderRadius: 12,
            padding: 16,
            marginBottom: 12,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
            }}
          >
            <Svg width={24} height={24} viewBox="0 0 24 24" fill="#DFB463">
              <Path d="M6 4l2.5 2L12 3l3.5 3L18 4v3H6V4zm6 4c-3.87 0-7 2.8-7 6.25 0 2.15 1.25 4.05 3.15 5.15V21c0 .55.45 1 1 1h5.7c.55 0 1-.45 1-1v-1.6c1.9-1.1 3.15-3 3.15-5.15C19 10.8 15.87 8 12 8zm-2.5 7c-.83 0-1.5-.67-1.5-1.5S8.67 12 9.5 12s1.5.67 1.5 1.5S10.33 15 9.5 15zm5 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
            </Svg>
            <Text
              style={{
                fontFamily: SERIF_FONT,
                color: "#F5EDE0",
                fontSize: 26,
              }}
            >
              {bossCount}
            </Text>
          </View>
          <Text style={{ color: "#A89578", fontSize: 11.5 }}>Boss Slain</Text>
        </View>

        {/* 3. Accuracy % */}
        <View
          style={{
            width: "48.2%",
            backgroundColor: "#1E150D",
            borderWidth: 1,
            borderColor: "#3D2E1E",
            borderRadius: 12,
            padding: 16,
            marginBottom: 12,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
            }}
          >
            <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
              <Circle cx="12" cy="12" r="8.5" stroke="#DFB463" strokeWidth={1.7} />
              <Circle cx="12" cy="12" r="3" stroke="#DFB463" strokeWidth={1.5} />
              <Path
                d="M12 2v3.5M12 18.5V22M2 12h3.5M18.5 12H22"
                stroke="#DFB463"
                strokeWidth={1.7}
                strokeLinecap="round"
              />
            </Svg>
            <Text
              style={{
                fontFamily: SERIF_FONT,
                color: "#F5EDE0",
                fontSize: 26,
              }}
            >
              {accuracy}%
            </Text>
          </View>
          <Text style={{ color: "#A89578", fontSize: 11.5 }}>Accuracy %</Text>
        </View>

        {/* 4. Current Stage */}
        <View
          style={{
            width: "48.2%",
            backgroundColor: "#1E150D",
            borderWidth: 1,
            borderColor: "#3D2E1E",
            borderRadius: 12,
            padding: 16,
            marginBottom: 12,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
            }}
          >
            <Icon name="FlagIcon" variant="outline" size={24} color="#DFB463" />
            <Text
              style={{
                fontFamily: SERIF_FONT,
                color: "#F5EDE0",
                fontSize: 26,
              }}
            >
              {highestStage}
            </Text>
          </View>
          <Text style={{ color: "#A89578", fontSize: 11.5 }}>Current Stage</Text>
        </View>
      </View>
    </View>
  );
};
