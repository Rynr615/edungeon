// mobile/components/ui/Button.tsx
import React from "react";
import { TouchableOpacity, Text, ActivityIndicator } from "react-native";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "success" | "danger" | "warning";
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
  className = "",
}) => {
  const variantStyles = {
    primary: "bg-[#1b1410]",
    secondary: "bg-slate-100 border border-gray-200",
    success: "bg-green-600",
    danger: "bg-red-600",
    warning: "bg-amber-600",
  };

  return (
    <TouchableOpacity
      className={`${variantStyles[variant]} p-4 rounded-xl items-center justify-center ${
        disabled || loading ? "opacity-50" : "active:opacity-80"
      } ${className}`}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator color="#ffffff" />
      ) : (
        <Text
          className={`font-mono font-bold text-sm ${
            variant === "secondary" ? "text-gray-800" : "text-white"
          }`}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};