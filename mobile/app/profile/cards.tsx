// mobile/app/profile/cards.tsx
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
import { CardCollectionItem } from "../../types/profile";
import { Icon } from "../../components/ui/Icon";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

export default function CardsCatalogScreen() {
  const router = useRouter();
  const [cards, setCards] = useState<CardCollectionItem[]>([]);
  const [selectedClass, setSelectedClass] = useState<string>("semua");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeModalCard, setActiveModalCard] = useState<CardCollectionItem | null>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(8)).current;

  const fetchCards = async () => {
    try {
      setLoading(true);
      const data = await profileService.getUserCardCollection();
      setCards(data);
    } catch (err) {
      console.error("[CardsCatalogScreen] Error fetching cards:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchCards();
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

  const classFilters = [
    { id: "semua", label: "Semua" },
    { id: "warrior", label: "Knight" },
    { id: "mage", label: "Mage" },
    { id: "archer", label: "Archer" },
    { id: "common", label: "Umum" },
  ];

  const filteredCards =
    selectedClass === "semua"
      ? cards
      : cards.filter(
          (c) =>
            c.class_kartu?.toLowerCase() === selectedClass ||
            (selectedClass === "warrior" && c.class_kartu?.toLowerCase() === "knight")
        );

  const unlockedCount = cards.filter((c) => c.unlocked).length;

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
            KOLEKSI KARTU BUFF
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
              fetchCards();
            }}
            tintColor="#DFB463"
            colors={["#DFB463"]}
          />
        }
      >
        {/* Banner Summary */}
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
          <Text
            style={{
              fontFamily: SERIF_FONT,
              color: "#F5EDE0",
              fontSize: 17,
              letterSpacing: 0.8,
              marginBottom: 4,
            }}
          >
            Katalog 12 Kartu Roguelike
          </Text>
          <Text style={{ color: "#A89578", fontSize: 12 }}>
            {unlockedCount} dari {cards.length || 12} Kartu Buff Terbuka untuk Pertarungan
          </Text>
        </View>

        {/* Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, paddingBottom: 16 }}
        >
          {classFilters.map((f) => {
            const isSelected = selectedClass === f.id;
            return (
              <TouchableOpacity
                key={f.id}
                onPress={() => setSelectedClass(f.id)}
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
                  {f.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* 2-Column Grid */}
        {loading && !refreshing ? (
          <View style={{ paddingVertical: 80, alignItems: "center", justifyContent: "center" }}>
            <ActivityIndicator size="large" color="#DFB463" />
            <Text style={{ color: "#A89578", fontSize: 12.5, marginTop: 12 }}>
              Memuat Koleksi Kartu...
            </Text>
          </View>
        ) : (
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: "space-between",
            }}
          >
            {filteredCards.map((card) => {
              const isUnlocked = card.unlocked;

              return (
                <TouchableOpacity
                  key={card.id_kartu}
                  onPress={() => setActiveModalCard(card)}
                  activeOpacity={0.82}
                  style={{
                    width: "48.2%",
                    height: 186,
                    borderRadius: 12,
                    padding: 14,
                    marginBottom: 12,
                    justifyContent: "space-between",
                    backgroundColor: isUnlocked ? "#1E150D" : "#160F09",
                    borderWidth: 1,
                    borderColor: isUnlocked ? "#B68E4C" : "#33261A",
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <View
                      style={{
                        backgroundColor: isUnlocked ? "#251A10" : "#1E150D",
                        borderWidth: 1,
                        borderColor: isUnlocked ? "#5E482C" : "#33261A",
                        paddingHorizontal: 8,
                        paddingVertical: 3,
                        borderRadius: 6,
                      }}
                    >
                      <Text
                        style={{
                          color: isUnlocked ? "#DFB463" : "#7A6A55",
                          fontWeight: "700",
                          fontSize: 9.5,
                          letterSpacing: 0.8,
                          textTransform: "uppercase",
                        }}
                      >
                        {card.class_kartu}
                      </Text>
                    </View>
                    <Icon
                      name={isUnlocked ? "SparklesIcon" : "LockClosedIcon"}
                      variant="solid"
                      size={14}
                      color={isUnlocked ? "#DFB463" : "#6E5F4D"}
                    />
                  </View>

                  <View style={{ alignItems: "center", justifyContent: "center", marginVertical: 6 }}>
                    <View
                      style={{
                        width: 54,
                        height: 54,
                        borderRadius: 12,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: isUnlocked ? "#251A10" : "#1E150D",
                        borderWidth: 1,
                        borderColor: isUnlocked ? "#5E482C" : "#33261A",
                      }}
                    >
                      <Icon
                        name={isUnlocked ? "BoltIcon" : "QuestionMarkCircleIcon"}
                        variant="solid"
                        size={26}
                        color={isUnlocked ? "#DFB463" : "#6E5F4D"}
                      />
                    </View>
                  </View>

                  <View>
                    <Text
                      style={{
                        fontFamily: SERIF_FONT,
                        fontSize: 13,
                        textAlign: "center",
                        marginBottom: 2,
                        color: isUnlocked ? "#F5EDE0" : "#7A6A55",
                      }}
                      numberOfLines={1}
                    >
                      {isUnlocked ? card.nama_kartu : "Terkunci"}
                    </Text>
                    <Text
                      style={{
                        color: isUnlocked ? "#A89578" : "#5E4F3E",
                        fontSize: 10.5,
                        textAlign: "center",
                      }}
                      numberOfLines={1}
                    >
                      {card.tipe_efek || "Buff Roguelike"}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </Animated.View>
        )}
      </ScrollView>

      {/* Modal Detail Kartu */}
      <Modal
        visible={!!activeModalCard}
        transparent
        animationType="fade"
        onRequestClose={() => setActiveModalCard(null)}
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
                width: 68,
                height: 68,
                borderRadius: 14,
                borderWidth: 1.5,
                borderColor: activeModalCard?.unlocked ? "#DFB463" : "#5E482C",
                backgroundColor: "#251A10",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 14,
              }}
            >
              <Icon
                name={activeModalCard?.unlocked ? "BoltIcon" : "QuestionMarkCircleIcon"}
                variant="solid"
                size={32}
                color={activeModalCard?.unlocked ? "#DFB463" : "#7A6A55"}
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
                {activeModalCard?.class_kartu} • {activeModalCard?.tipe_efek || "Buff"}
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
              {activeModalCard?.unlocked ? activeModalCard?.nama_kartu : "Kartu Terkunci"}
            </Text>

            <Text
              style={{
                color: "#D8CCB8",
                textAlign: "center",
                fontSize: 12.5,
                lineHeight: 19,
                marginBottom: 20,
              }}
            >
              {activeModalCard?.deskripsi ||
                (activeModalCard?.unlocked
                  ? "Kartu buff ini memperkuat karakter Anda selama ekspedisi dungeon."
                  : "Buka kartu ini dengan mengalahkan Mid-Boss di stage dungeon.")}
            </Text>

            <TouchableOpacity
              onPress={() => setActiveModalCard(null)}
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
