// mobile/app/profile/badges.tsx
import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
  RefreshControl,
  StatusBar,
  Animated,
  Easing,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { profileService } from "../../services/profileService";
import { BadgeItem } from "../../types/profile";
import { Icon, IconName } from "../../components/ui/Icon";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

export default function BadgesScreen() {
  const router = useRouter();
  const [badges, setBadges] = useState<BadgeItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("semua");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeModalBadge, setActiveModalBadge] = useState<BadgeItem | null>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(8)).current;

  const fetchBadges = async () => {
    try {
      setLoading(true);
      const data = await profileService.getUserBadges();
      setBadges(data);
    } catch (err) {
      console.error("[BadgesScreen] Error fetching badges:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchBadges();
  }, []);

  useEffect(() => {
    if (!loading) {
      fadeAnim.setValue(0);
      slideAnim.setValue(8);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 320,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 320,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [loading, fadeAnim, slideAnim]);

  const categories = [
    { id: "semua", label: "Semua" },
    { id: "klasik", label: "Klasik" },
    { id: "boss", label: "Boss" },
    { id: "streak", label: "Streak" },
    { id: "spesialis", label: "Spesialis" },
  ];

  const filteredBadges =
    selectedCategory === "semua"
      ? badges
      : badges.filter((b) => b.kategori?.toLowerCase() === selectedCategory);

  const unlockedCount = badges.filter((b) => b.unlocked).length;
  const progressPercent =
    badges.length > 0 ? Math.round((unlockedCount / badges.length) * 100) : 0;

  const getTierStyles = (tier: string) => {
    switch (tier?.toLowerCase()) {
      case "platinum":
      case "ruby":
        return {
          textColor: "#FCA5A5",
          borderColor: "#8C3438",
          bgColor: "#521B20",
          iconColor: "#FCA5A5",
        };
      case "gold":
        return {
          textColor: "#DFB463",
          borderColor: "#B68E4C",
          bgColor: "#251A10",
          iconColor: "#DFB463",
        };
      case "silver":
        return {
          textColor: "#D6CFC7",
          borderColor: "#6B6258",
          bgColor: "#26211B",
          iconColor: "#D6CFC7",
        };
      case "bronze":
      default:
        return {
          textColor: "#C89E55",
          borderColor: "#7A5B32",
          bgColor: "#24190F",
          iconColor: "#C89E55",
        };
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#18110A" }}>
      <StatusBar barStyle="light-content" backgroundColor="#140E08" />

      {/* Top Header Bar */}
      <SafeAreaView
        edges={["top"]}
        style={{
          backgroundColor: "#140E08",
          borderBottomWidth: 1,
          borderBottomColor: "#332518",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 20,
            paddingVertical: 12,
            maxWidth: 768,
            width: "100%",
            alignSelf: "center",
          }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            activeOpacity={0.75}
            accessibilityLabel="Kembali"
            style={{
              width: 38,
              height: 38,
              borderRadius: 8,
              backgroundColor: "#251A10",
              borderWidth: 1,
              borderColor: "#5E482C",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon name="ChevronLeftIcon" variant="outline" size={20} color="#DFB463" />
          </TouchableOpacity>
          <Text
            style={{
              fontFamily: SERIF_FONT,
              color: "#F5EDE0",
              fontSize: 17,
              letterSpacing: 1.2,
            }}
          >
            KATALOG 15 BADGE
          </Text>
          <View style={{ width: 38 }} />
        </View>
      </SafeAreaView>

      <ScrollView
        style={{ flex: 1, backgroundColor: "#18110A" }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 16,
          paddingBottom: 32,
          maxWidth: 768,
          width: "100%",
          alignSelf: "center",
        }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              fetchBadges();
            }}
            tintColor="#DFB463"
            colors={["#DFB463"]}
          />
        }
      >
        {/* Progress Card */}
        <View
          style={{
            backgroundColor: "#1E150D",
            borderWidth: 1.2,
            borderColor: "#B68E4C",
            borderRadius: 12,
            padding: 16,
            marginBottom: 16,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <View style={{ flex: 1, marginRight: 10 }}>
              <Text
                style={{
                  fontFamily: SERIF_FONT,
                  color: "#F5EDE0",
                  fontSize: 17,
                  letterSpacing: 0.8,
                }}
              >
                Prestasi Terkumpul
              </Text>
              <Text style={{ color: "#A89578", fontSize: 12, marginTop: 2 }}>
                {unlockedCount} dari {badges.length || 15} Lencana Berhasil Diraih
              </Text>
            </View>
            <View
              style={{
                backgroundColor: "#521B20",
                borderWidth: 1,
                borderColor: "#B68943",
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: 6,
              }}
            >
              <Text style={{ color: "#F3D38D", fontWeight: "700", fontSize: 12 }}>
                {progressPercent}%
              </Text>
            </View>
          </View>

          <View
            style={{
              height: 8,
              width: "100%",
              backgroundColor: "#2C1F14",
              borderRadius: 4,
              overflow: "hidden",
            }}
          >
            <View
              style={{
                height: "100%",
                backgroundColor: "#DFB463",
                borderRadius: 4,
                width: `${Math.max(4, progressPercent)}%`,
              }}
            />
          </View>
        </View>

        {/* Category Filter Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, paddingBottom: 16 }}
        >
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setSelectedCategory(cat.id)}
                activeOpacity={0.8}
                style={{
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                  borderRadius: 8,
                  backgroundColor: isSelected ? "#DFB463" : "#1E150D",
                  borderWidth: 1,
                  borderColor: isSelected ? "#DFB463" : "#3D2E1E",
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: isSelected ? "700" : "600",
                    color: isSelected ? "#18110A" : "#A89578",
                  }}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Badge List */}
        {loading && !refreshing ? (
          <View style={{ paddingVertical: 80, alignItems: "center", justifyContent: "center" }}>
            <ActivityIndicator size="large" color="#DFB463" />
            <Text style={{ color: "#A89578", fontSize: 12.5, marginTop: 12 }}>
              Memuat Daftar Badge...
            </Text>
          </View>
        ) : (
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
              marginBottom: 24,
            }}
          >
            {filteredBadges.map((badge) => {
              const tierStyle = getTierStyles(badge.tier);
              const isUnlocked = badge.unlocked;

              return (
                <TouchableOpacity
                  key={badge.id_badge}
                  onPress={() => setActiveModalBadge(badge)}
                  activeOpacity={0.8}
                  style={{
                    backgroundColor: isUnlocked ? "#1E150D" : "#160F09",
                    borderWidth: 1,
                    borderColor: isUnlocked ? "#B68E4C" : "#33261A",
                    borderRadius: 12,
                    padding: 14,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 12,
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center", flex: 1, marginRight: 10 }}>
                    <View
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                        borderWidth: 1,
                        borderColor: isUnlocked ? tierStyle.borderColor : "#33261A",
                        backgroundColor: isUnlocked ? tierStyle.bgColor : "#1E150D",
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: 12,
                      }}
                    >
                      <Icon
                        name={
                          isUnlocked && badge.icon_name
                            ? (badge.icon_name as IconName)
                            : "LockClosedIcon"
                        }
                        variant="solid"
                        size={22}
                        color={isUnlocked ? tierStyle.iconColor : "#6E5F4D"}
                      />
                    </View>

                    <View style={{ flex: 1 }}>
                      <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 4 }}>
                        <Text
                          style={{
                            fontFamily: SERIF_FONT,
                            fontSize: 14.5,
                            marginRight: 8,
                            color: isUnlocked ? "#F5EDE0" : "#8A7A65",
                            flexShrink: 1,
                          }}
                          numberOfLines={1}
                        >
                          {badge.nama}
                        </Text>
                        <View
                          style={{
                            paddingHorizontal: 6,
                            paddingVertical: 2,
                            borderRadius: 5,
                            backgroundColor: isUnlocked ? tierStyle.bgColor : "#1E150D",
                            borderWidth: 1,
                            borderColor: isUnlocked ? tierStyle.borderColor : "#3D2E1E",
                          }}
                        >
                          <Text
                            style={{
                              fontWeight: "700",
                              fontSize: 9,
                              letterSpacing: 0.6,
                              textTransform: "uppercase",
                              color: isUnlocked ? tierStyle.textColor : "#7A6A55",
                            }}
                          >
                            {badge.tier}
                          </Text>
                        </View>
                      </View>

                      <Text
                        style={{
                          color: isUnlocked ? "#A89578" : "#6E5F4D",
                          fontSize: 11.5,
                          lineHeight: 17,
                        }}
                        numberOfLines={2}
                      >
                        {badge.deskripsi}
                      </Text>
                    </View>
                  </View>

                  <View style={{ alignItems: "flex-end" }}>
                    <Text
                      style={{
                        fontSize: 11,
                        fontWeight: "700",
                        color: isUnlocked ? "#DFB463" : "#6E5F4D",
                      }}
                    >
                      {isUnlocked ? "Terbuka" : "Terkunci"}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </Animated.View>
        )}
      </ScrollView>

      {/* Modal Badge Detail */}
      <Modal
        visible={!!activeModalBadge}
        transparent
        animationType="fade"
        onRequestClose={() => setActiveModalBadge(null)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.72)",
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 24,
          }}
        >
          <View
            style={{
              backgroundColor: "#1E150D",
              borderWidth: 1.5,
              borderColor: "#B68E4C",
              borderRadius: 16,
              padding: 24,
              width: "100%",
              maxWidth: 360,
              alignItems: "center",
            }}
          >
            <View
              style={{
                width: 72,
                height: 72,
                borderRadius: 36,
                borderWidth: 1.5,
                borderColor: activeModalBadge?.unlocked ? "#DFB463" : "#5E482C",
                backgroundColor: "#251A10",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 14,
              }}
            >
              <Icon
                name={
                  activeModalBadge?.unlocked && activeModalBadge.icon_name
                    ? (activeModalBadge.icon_name as IconName)
                    : "LockClosedIcon"
                }
                variant="solid"
                size={34}
                color={activeModalBadge?.unlocked ? "#DFB463" : "#7A6A55"}
              />
            </View>

            <View
              style={{
                backgroundColor: "#251A10",
                borderWidth: 1,
                borderColor: "#5E482C",
                paddingHorizontal: 12,
                paddingVertical: 4,
                borderRadius: 12,
                marginBottom: 10,
              }}
            >
              <Text
                style={{
                  color: "#C89E55",
                  fontWeight: "700",
                  fontSize: 10.5,
                  letterSpacing: 1.2,
                  textTransform: "uppercase",
                }}
              >
                {activeModalBadge?.tier} • {activeModalBadge?.kategori}
              </Text>
            </View>

            <Text
              style={{
                fontFamily: SERIF_FONT,
                color: "#F5EDE0",
                fontSize: 20,
                textAlign: "center",
                marginBottom: 8,
              }}
            >
              {activeModalBadge?.nama}
            </Text>

            <Text
              style={{
                color: "#D8CCB8",
                textAlign: "center",
                fontSize: 12.5,
                lineHeight: 19,
                marginBottom: 18,
              }}
            >
              {activeModalBadge?.deskripsi}
            </Text>

            <View
              style={{
                width: "100%",
                backgroundColor: "#160F09",
                padding: 12,
                borderRadius: 10,
                borderWidth: 1,
                borderColor: "#332518",
                marginBottom: 20,
              }}
            >
              <Text style={{ color: "#A89578", fontSize: 12, textAlign: "center" }}>
                Status:{" "}
                <Text
                  style={{
                    fontWeight: "700",
                    color: activeModalBadge?.unlocked ? "#DFB463" : "#7A6A55",
                  }}
                >
                  {activeModalBadge?.unlocked
                    ? `Terbuka (${activeModalBadge.tgl_perolehan?.slice(0, 10) || "Tercapai"})`
                    : "Tantangan Belum Selesai"}
                </Text>
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => setActiveModalBadge(null)}
              activeOpacity={0.85}
              style={{
                backgroundColor: "#DFB463",
                width: "100%",
                paddingVertical: 13,
                borderRadius: 8,
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  color: "#18110A",
                  fontWeight: "700",
                  fontSize: 13,
                  letterSpacing: 1.2,
                }}
              >
                TUTUP
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
