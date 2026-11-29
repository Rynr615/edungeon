// mobile/components/home/SubBabStatusIcon.tsx
import React from "react";
import { View, Text } from "react-native";
import { Icon } from "../ui/Icon";

interface SubBabStatusIconProps {
  status: "selesai" | "aktif" | "belum_dibaca";
  indexNumber: number;
}

export const SubBabStatusIcon: React.FC<SubBabStatusIconProps> = ({
  status,
  indexNumber,
}) => {
  if (status === "selesai") {
    return (
      <View
        style={{
          width: 34,
          height: 34,
          borderRadius: 17,
          backgroundColor: "rgba(223, 180, 99, 0.14)",
          borderWidth: 1,
          borderColor: "#B68E4C",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon name="CheckCircleIcon" variant="solid" size={18} color="#DFB463" />
      </View>
    );
  }

  if (status === "aktif") {
    return (
      <View
        style={{
          width: 34,
          height: 34,
          borderRadius: 17,
          backgroundColor: "#251A10",
          borderWidth: 1.5,
          borderColor: "#DFB463",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={{ color: "#DFB463", fontWeight: "700", fontSize: 12.5 }}>
          {indexNumber}
        </Text>
      </View>
    );
  }

  return (
    <View
      style={{
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: "#251A10",
        borderWidth: 1,
        borderColor: "#5E482C",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text style={{ color: "#C89E55", fontWeight: "700", fontSize: 12.5 }}>
        {indexNumber}
      </Text>
    </View>
  );
};
