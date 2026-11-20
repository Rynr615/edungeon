import React, { useEffect, useState } from "react";
import { Animated, Image } from "react-native";
import { HeroClass } from "../../types/battle";
const sprites = {
  knight: require("../../assets/challenge/arena/knight.png"),
  archer: require("../../assets/challenge/arena/archer.png"),
  mage: require("../../assets/challenge/arena/mage.png"),
  slime: require("../../assets/challenge/arena/slime.png"),
  elite: require("../../assets/challenge/arena/elite.png"),
  orc: require("../../assets/challenge/arena/orc.png"),
  demon: require("../../assets/challenge/arena/demon.png"),
};

export function Sprite({ hero, enemy, size = 80 }: {
  hero?: HeroClass;
  enemy?: "slime" | "elite" | "orc" | "demon";
  size?: number;
}) {
  const [bob] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(bob, {
          toValue: -4,
          duration: 850,
          useNativeDriver: true,
        }),
        Animated.timing(bob, {
          toValue: 0,
          duration: 850,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [bob]);
  return (
    <Animated.View
      accessibilityLabel={enemy ?? hero}
      style={{
        width: size,
        height: size,
        transform: [{ translateY: bob }],
      }}
    >
      <Image source={sprites[enemy ?? hero ?? "knight"]} resizeMode="contain"
        style={{ width: size, height: size }} />
    </Animated.View>
  );
}
