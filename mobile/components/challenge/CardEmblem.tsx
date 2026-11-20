import { Image } from "react-native";
import { Sprite } from "./Sprite";

export function CardEmblem({ heroClass }: { heroClass: string }) {
  if (heroClass === "knight" || heroClass === "mage" || heroClass === "archer")
    return <Sprite hero={heroClass} size={36} />;
  return <Image source={require("../../assets/challenge/arena/chest.png")}
    resizeMode="contain" style={{ width: 36, height: 36 }} />;
}
