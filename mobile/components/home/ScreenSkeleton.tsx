// mobile/components/home/ScreenSkeleton.tsx
import React, { useEffect, useRef } from "react";
import { View, Animated } from "react-native";

export const ScreenSkeleton: React.FC = () => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.8,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    pulseAnimation.start();

    return () => pulseAnimation.stop();
  }, [opacity]);

  return (
    <View className="px-5 pt-4 space-y-4">
      {/* Skeleton Continue Card */}
      <Animated.View
        style={{ opacity }}
        className="h-36 bg-[#dde3ea] rounded-2xl p-4 mb-4"
      >
        <View className="w-1/3 h-4 bg-gray-300 rounded mb-3" />
        <View className="w-2/3 h-6 bg-gray-300 rounded mb-2" />
        <View className="w-1/2 h-3 bg-gray-300 rounded mb-4" />
        <View className="w-full h-8 bg-gray-300 rounded-xl" />
      </Animated.View>

      {/* Skeleton Module Cards */}
      {[1, 2, 3].map((item) => (
        <Animated.View
          key={item}
          style={{ opacity }}
          className="h-28 bg-white border border-gray-200 rounded-2xl p-4 mb-3"
        >
          <View className="flex-row justify-between mb-3">
            <View className="w-1/3 h-3 bg-gray-200 rounded" />
            <View className="w-16 h-4 bg-gray-200 rounded-lg" />
          </View>
          <View className="w-3/4 h-5 bg-gray-200 rounded mb-3" />
          <View className="w-full h-2 bg-gray-200 rounded-full" />
        </Animated.View>
      ))}
    </View>
  );
};
