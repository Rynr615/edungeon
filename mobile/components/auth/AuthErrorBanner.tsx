// mobile/components/auth/AuthErrorBanner.tsx
import React from "react";
import { View, Text } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";

interface AuthErrorBannerProps {
  message: string;
}

/**
 * Banner umpan balik error bertema dark-fantasy untuk form autentikasi.
 */
export function AuthErrorBanner({ message }: AuthErrorBannerProps) {
  if (!message) return null;

  return (
    <View
      accessibilityRole="alert"
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        backgroundColor: "#2A1215",
        borderWidth: 1,
        borderColor: "#7F1D1D",
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginBottom: 14,
      }}
    >
      <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="10" stroke="#FCA5A5" strokeWidth={1.8} />
        <Path
          d="M12 8v4M12 16h.01"
          stroke="#FCA5A5"
          strokeWidth={2}
          strokeLinecap="round"
        />
      </Svg>
      <Text
        style={{
          flex: 1,
          color: "#FCA5A5",
          fontSize: 12.5,
          lineHeight: 18,
          fontWeight: "500",
        }}
      >
        {message}
      </Text>
    </View>
  );
}
