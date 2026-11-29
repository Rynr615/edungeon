// mobile/components/home/CalloutBox.tsx
import React from "react";
import { View, Text } from "react-native";
import { Icon } from "../ui/Icon";
import { FontSizeLevel } from "./FontSizeAdjuster";

export type CalloutType = "tip" | "warning" | "info";

interface CalloutBoxProps {
  type: CalloutType;
  title?: string;
  content: string;
  className?: string;
  fontSizeLevel?: FontSizeLevel;
}

export const CalloutBox: React.FC<CalloutBoxProps> = ({
  type,
  title,
  content,
  fontSizeLevel = "normal",
}) => {
  const configs = {
    tip: {
      defaultTitle: "Tips Cerdas Petualang",
      accentColor: "#DFB463",
      bgColor: "#1E150D",
      borderColor: "#3D2E1E",
      iconName: "LightBulbIcon" as const,
    },
    warning: {
      defaultTitle: "Hati-Hati! Kesalahan Umum",
      accentColor: "#F59E0B",
      bgColor: "#1E150D",
      borderColor: "#5E421B",
      iconName: "ExclamationTriangleIcon" as const,
    },
    info: {
      defaultTitle: "Konsep Kunci Penting",
      accentColor: "#C89E55",
      bgColor: "#160F09",
      borderColor: "#3D2E1E",
      iconName: "InformationCircleIcon" as const,
    },
  };

  const config = configs[type];

  const contentStyle =
    fontSizeLevel === "large"
      ? { fontSize: 16, lineHeight: 25 }
      : fontSizeLevel === "medium"
      ? { fontSize: 14, lineHeight: 22 }
      : { fontSize: 13, lineHeight: 20 };

  return (
    <View
      style={{
        backgroundColor: config.bgColor,
        borderWidth: 1,
        borderColor: config.borderColor,
        borderLeftWidth: 3,
        borderLeftColor: config.accentColor,
        borderRadius: 10,
        padding: 15,
        marginBottom: 16,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 6 }}>
        <Icon
          name={config.iconName}
          variant="solid"
          size={16}
          color={config.accentColor}
        />
        <Text
          style={{
            color: config.accentColor,
            fontWeight: "700",
            fontSize: 11,
            letterSpacing: 1.4,
            textTransform: "uppercase",
            marginLeft: 8,
          }}
        >
          {title || config.defaultTitle}
        </Text>
      </View>
      <Text
        style={[
          {
            color: "#D8CCB8",
            paddingLeft: 24,
          },
          contentStyle,
        ]}
      >
        {content}
      </Text>
    </View>
  );
};
