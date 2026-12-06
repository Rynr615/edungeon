// mobile/app/index.tsx
import React from "react";
import { View, ActivityIndicator } from "react-native";

export default function IndexScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: "#18110A", justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size="large" color="#DFB463" />
    </View>
  );
}
