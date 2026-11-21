// mobile/components/home/UserGreetingBar.tsx
import React from "react";
import { View, Text } from "react-native";
import { COPY } from "../../constants/copy";
import { ModuleProgressBar } from "./ModuleProgressBar";

interface UserGreetingBarProps {
  name?: string;
  studentClass?: string;
  level?: number;
  totalExp?: number;
}

export const UserGreetingBar: React.FC<UserGreetingBarProps> = ({
  name = "Petualang",
  studentClass = "X-MIPA",
  level = 1,
  totalExp = 0,
}) => {
  // Hitung EXP menuju level berikutnya (tiap level = 100 EXP)
  const currentLevelExp = totalExp % 100;
  const maxLevelExp = 100;
  const expPercentage = Math.round((currentLevelExp / maxLevelExp) * 100);

  return (
    <View className="bg-[#dde3ea] border border-gray-200/80 p-4 rounded-2xl mb-4 shadow-xs">
      <View className="flex-row items-center justify-between mb-2">
        <View className="flex-1 mr-3">
          <Text className="font-mono text-gray-500 text-xs font-medium">
            {COPY.home.greetingPrefix},
          </Text>
          <Text
            style={{ fontFamily: "DMSans_700Bold" }}
            className="text-gray-900 font-bold text-lg"
            numberOfLines={1}
          >
            {name}
          </Text>
        </View>
        <View className="bg-white px-3 py-1.5 rounded-xl border border-gray-200">
          <Text className="font-mono text-sky-800 font-bold text-xs">{studentClass}</Text>
        </View>
      </View>

      {/* Baris Level & EXP Bar */}
      <View className="pt-2 border-t border-gray-300">
        <View className="flex-row items-center justify-between mb-1.5">
          <View className="flex-row items-center">
            <View className="bg-amber-100 px-2 py-0.5 rounded-md mr-2">
              <Text className="font-mono text-amber-800 font-bold text-xs">
                {COPY.home.levelPrefix} {level}
              </Text>
            </View>
            <Text className="font-mono text-gray-600 text-xs">Petualang Dungeon</Text>
          </View>
          <Text className="font-mono text-amber-700 font-bold text-xs">
            {currentLevelExp} / {maxLevelExp} EXP
          </Text>
        </View>
        <ModuleProgressBar
          progress={expPercentage}
          showPercentText={false}
          colorClass="bg-amber-600"
          height={6}
        />
      </View>
    </View>
  );
};
