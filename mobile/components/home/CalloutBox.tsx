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
  className = "",
  fontSizeLevel = "normal",
}) => {
  const configs = {
    tip: {
      defaultTitle: "Tips Cerdas Petualang",
      borderColor: "border-l-sky-500",
      bgClass: "bg-sky-50",
      borderBoxClass: "border-sky-200",
      textColor: "text-sky-800",
      iconName: "LightBulbIcon" as const,
      iconColor: "#0284c7",
    },
    warning: {
      defaultTitle: "Hati-Hati! Kesalahan Umum",
      borderColor: "border-l-amber-500",
      bgClass: "bg-amber-50",
      borderBoxClass: "border-amber-200",
      textColor: "text-amber-800",
      iconName: "ExclamationTriangleIcon" as const,
      iconColor: "#d97706",
    },
    info: {
      defaultTitle: "Konsep Kunci Penting",
      borderColor: "border-l-indigo-500",
      bgClass: "bg-indigo-50",
      borderBoxClass: "border-indigo-200",
      textColor: "text-indigo-800",
      iconName: "InformationCircleIcon" as const,
      iconColor: "#6366f1",
    },
  };

  const config = configs[type];

  const contentStyle =
    fontSizeLevel === "large"
      ? { fontSize: 16, lineHeight: 25 }
      : fontSizeLevel === "medium"
      ? { fontSize: 14, lineHeight: 22 }
      : { fontSize: 12, lineHeight: 18 };

  return (
    <View
      className={`rounded-2xl p-4 mb-4 border border-l-4 ${config.borderColor} ${config.bgClass} ${config.borderBoxClass} ${className}`}
    >
      <View className="flex-row items-center mb-1.5">
        <Icon
          name={config.iconName}
          variant="solid"
          size={16}
          color={config.iconColor}
        />
        <Text className={`font-mono font-bold text-xs uppercase tracking-wider ml-2 ${config.textColor}`}>
          {title || config.defaultTitle}
        </Text>
      </View>
      <Text
        className="text-gray-700 leading-relaxed pl-6"
        style={contentStyle}
      >
        {content}
      </Text>
    </View>
  );
};
