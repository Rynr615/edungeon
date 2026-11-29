// mobile/components/profile/KoleksiCard.tsx
import React from "react";
import { View, Text, TouchableOpacity, ScrollView, Platform } from "react-native";
import Svg, { Path } from "react-native-svg";
import { Icon } from "../ui/Icon";
import { BadgeItem } from "../../types/profile";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

interface KoleksiCardProps {
  badges?: BadgeItem[];
  onPressCard?: (cardType: string) => void;
  onPressBadge?: (badgeIndex: number) => void;
}

const FALLBACK_BADGES = [
  { id_badge: "first_blood", nama: "First Blood", unlocked: true },
  { id_badge: "boss_breaker", nama: "Boss Breaker", unlocked: true },
  { id_badge: "cendekia", nama: "Cendekia", unlocked: true },
  { id_badge: "locked_1", nama: "Terkunci", unlocked: false },
];

export const KoleksiCard: React.FC<KoleksiCardProps> = ({
  badges,
  onPressCard,
  onPressBadge,
}) => {
  const hasRealBadges = badges && badges.length > 0;
  const totalCount = hasRealBadges ? badges.length : 15;
  const unlockedCount = hasRealBadges
    ? badges.filter((b) => b.unlocked).length
    : 0;

  // Tampilkan badge yang sudah terbuka terlebih dahulu, lalu sebagian yang terkunci
  const displayBadges = hasRealBadges
    ? [...badges].sort((a, b) => Number(b.unlocked) - Number(a.unlocked)).slice(0, 6)
    : FALLBACK_BADGES;

  return (
    <View style={{ marginBottom: 24 }}>
      {/* Header Row */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 14,
        }}
      >
        <Text
          style={{
            fontFamily: SERIF_FONT,
            color: "#F5EDE0",
            fontSize: 15,
            letterSpacing: 1,
          }}
        >
          KOLEKSI BADGE & ACHIEVEMENTS
        </Text>
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={() => onPressBadge && onPressBadge(0)}
        >
          <Text style={{ color: "#DFB463", fontSize: 12.5, fontWeight: "600" }}>
            {unlockedCount} / {totalCount}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Horizontal Scroll Badge Cards */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingRight: 12 }}
      >
        {displayBadges.map((item, idx) => {
          const isUnlocked = item.unlocked;
          return (
            <TouchableOpacity
              key={item.id_badge || idx}
              activeOpacity={0.8}
              onPress={() => onPressBadge && onPressBadge(idx)}
              style={{
                width: 102,
                marginRight: 10,
                alignItems: "center",
              }}
            >
              <View
                style={{
                  width: 102,
                  height: 102,
                  borderRadius: 12,
                  backgroundColor: "#1E150D",
                  borderWidth: 1,
                  borderColor: isUnlocked ? "#5E482C" : "#33261A",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {idx % 3 === 0 ? (
                  <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M14.5 17.5L3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2M9.5 14.5L4 20M5 19l-2 2M14.5 6.5L18 3h3v3l-3.5 3.5"
                      stroke={isUnlocked ? "#DFB463" : "#5E4F3E"}
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </Svg>
                ) : idx % 3 === 1 ? (
                  <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M3 18h18M5 14l-1.5-7 5 3.5L12 5l3.5 5.5 5-3.5L19 14H5z"
                      stroke={isUnlocked ? "#DFB463" : "#5E4F3E"}
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </Svg>
                ) : (
                  <Icon
                    name="BookOpenIcon"
                    variant="outline"
                    size={28}
                    color={isUnlocked ? "#DFB463" : "#5E4F3E"}
                  />
                )}
              </View>
              <Text
                numberOfLines={1}
                style={{
                  color: isUnlocked ? "#EFE6D5" : "#7A6A55",
                  fontSize: 11.5,
                  marginTop: 8,
                  textAlign: "center",
                }}
              >
                {item.nama}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Bottom Indicator & Hint */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: 14,
        }}
      >
        <View
          style={{
            width: 72,
            height: 2,
            backgroundColor: "#DFB463",
            borderRadius: 1,
          }}
        />
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={() => onPressCard && onPressCard("ALL")}
        >
          <Text style={{ color: "#9E8B6E", fontSize: 11.5 }}>
            Geser untuk menjelajah →
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
