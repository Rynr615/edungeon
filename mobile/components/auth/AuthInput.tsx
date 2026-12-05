// mobile/components/auth/AuthInput.tsx
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, TextInputProps } from "react-native";
import Svg, { Path, Rect, Circle } from "react-native-svg";

interface AuthInputProps extends Omit<TextInputProps, "style"> {
  label: string;
  icon: "email" | "key" | "user" | "at" | "school";
  isPassword?: boolean;
}

export function AuthInput({
  label,
  icon,
  isPassword = false,
  ...textInputProps
}: AuthInputProps) {
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={{ marginBottom: 16 }}>
      <Text
        style={{
          color: "#EFE6D5",
          fontSize: 13,
          fontWeight: "500",
          marginBottom: 8,
        }}
      >
        {label}
      </Text>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#1E150D",
          borderWidth: 1,
          borderColor: focused ? "#DFB463" : "#9A773E",
          borderRadius: 8,
          height: 50,
          paddingHorizontal: 14,
        }}
      >
        <View style={{ marginRight: 12 }}>
          {icon === "email" ? (
            <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
              <Rect
                x="3"
                y="5"
                width="18"
                height="14"
                rx="2"
                stroke="#B89352"
                strokeWidth={1.6}
              />
              <Path
                d="M3 7l9 6 9-6"
                stroke="#B89352"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          ) : icon === "key" ? (
            <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
              <Circle cx="7.5" cy="15.5" r="4.5" stroke="#B89352" strokeWidth={1.6} />
              <Path
                d="M10.8 12.2L20 3M17 6l2.5 2.5M14.5 8.5L17 11"
                stroke="#B89352"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          ) : icon === "user" ? (
            <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
              <Circle cx="12" cy="8" r="4" stroke="#B89352" strokeWidth={1.6} />
              <Path
                d="M4.5 20c1.4-3.6 4.2-5 7.5-5s6.1 1.4 7.5 5"
                stroke="#B89352"
                strokeWidth={1.6}
                strokeLinecap="round"
              />
            </Svg>
          ) : icon === "at" ? (
            <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
              <Circle cx="12" cy="12" r="4" stroke="#B89352" strokeWidth={1.6} />
              <Path
                d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"
                stroke="#B89352"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          ) : (
            <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
              <Path
                d="M2 10l10-5 10 5-10 5-10-5Z"
                stroke="#B89352"
                strokeWidth={1.6}
                strokeLinejoin="round"
              />
              <Path
                d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"
                stroke="#B89352"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          )}
        </View>

        <TextInput
          {...textInputProps}
          secureTextEntry={isPassword && !showPassword}
          placeholderTextColor="#8C7A62"
          onFocus={(e) => {
            setFocused(true);
            textInputProps.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            textInputProps.onBlur?.(e);
          }}
          style={{
            flex: 1,
            color: "#F5EDE0",
            fontSize: 14,
            height: "100%",
          }}
        />

        {isPassword && (
          <TouchableOpacity
            onPress={() => setShowPassword((prev) => !prev)}
            activeOpacity={0.7}
            style={{ paddingLeft: 10, paddingVertical: 6 }}
            accessibilityLabel={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
          >
            {showPassword ? (
              <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"
                  stroke="#8C7A62"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Circle cx="12" cy="12" r="3" stroke="#8C7A62" strokeWidth={1.6} />
              </Svg>
            ) : (
              <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M9.88 9.88a3 3 0 1 0 4.24 4.24"
                  stroke="#8C7A62"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Path
                  d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"
                  stroke="#8C7A62"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Path
                  d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"
                  stroke="#8C7A62"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Path
                  d="M2 2l20 20"
                  stroke="#8C7A62"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                />
              </Svg>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
