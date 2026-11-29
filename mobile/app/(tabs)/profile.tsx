// mobile/app/(tabs)/profile.tsx
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  StatusBar,
  Animated,
  Easing,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useFocusEffect } from "expo-router";
import { useAuth } from "../../context/AuthContext";
import { useAudio } from "../../context/AudioContext";
import { profileService } from "../../services/profileService";
import { BadgeItem, UserProfile } from "../../types/profile";
import { ProfileHeader } from "../../components/profile/ProfileHeader";
import { StatOverviewCard } from "../../components/profile/StatOverviewCard";
import { KoleksiCard } from "../../components/profile/KoleksiCard";
import { ProfileMenuActions } from "../../components/profile/ProfileMenuActions";
import { Icon } from "../../components/ui/Icon";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

export default function ProfileScreen() {
  const router = useRouter();
  const { userProfile: authProfile, logoutUser, fetchProfile } = useAuth();
  const { playSfx } = useAudio();

  const [details, setProfile] = useState<UserProfile | null>(null);
  const [badges, setBadges] = useState<BadgeItem[]>([]);
  const profile = details ?? authProfile;
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 350,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 350,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [res, badgeList] = await Promise.all([
        profileService.getProfile(),
        profileService.getUserBadges().catch(() => [] as BadgeItem[]),
      ]);
      setProfile(res);
      if (badgeList && badgeList.length > 0) {
        setBadges(badgeList);
      }
    } catch (err) {
      console.warn("[ProfileScreen] Could not refresh profile from server:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchProfile();
    await loadData();
  }, [fetchProfile, loadData]);

  const handleLogout = () => {
    playSfx("click");
    Alert.alert(
      "Keluar",
      "Keluar dari akun Edungeon?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Keluar",
          style: "destructive",
          onPress: async () => {
            try {
              await logoutUser();
            } catch (err: any) {
              Alert.alert("Error", err.message || "Failed to log out");
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#18110A" }} edges={["top"]}>
      <StatusBar barStyle="light-content" backgroundColor="#18110A" />

      <ScrollView
        style={{ flex: 1, backgroundColor: "#18110A" }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 14,
          paddingBottom: 24,
          maxWidth: 768,
          width: "100%",
          alignSelf: "center",
        }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#DFB463"
            colors={["#DFB463"]}
          />
        }
      >
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          {/* Top Header: SANG PETUALANG + Gear Icon */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 18,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text
                style={{
                  fontFamily: SERIF_FONT,
                  color: "#F5EDE0",
                  fontSize: 21,
                  letterSpacing: 1.5,
                }}
              >
                SANG PETUALANG
              </Text>
              {loading && !refreshing && (
                <ActivityIndicator size="small" color="#DFB463" style={{ marginLeft: 10 }} />
              )}
            </View>

            <TouchableOpacity
              onPress={() => {
                playSfx("click");
                router.push("/profile/settings" as any);
              }}
              activeOpacity={0.75}
              accessibilityLabel="Pengaturan"
              style={{ padding: 6 }}
            >
              <Icon name="Cog6ToothIcon" variant="outline" size={22} color="#DFB463" />
            </TouchableOpacity>
          </View>

          {/* 1. Hero Profile Card */}
          <ProfileHeader
            profile={profile}
            onPressSettings={() => {
              playSfx("click");
              router.push("/profile/settings" as any);
            }}
            onPressEdit={() => {
              playSfx("click");
              router.push("/profile/edit" as any);
            }}
          />

          {/* 2. Jejak Petualangan: 2x2 Grid */}
          <StatOverviewCard
            monsterCount={profile?.monster_dikalahkan ?? 0}
            bossCount={profile?.boss_dikalahkan ?? 0}
            accuracy={profile?.akurasi ?? 0}
            highestStage={profile?.highest_stage || "1-1"}
          />

          {/* 3. Koleksi Badge & Achievements */}
          <KoleksiCard
            badges={badges}
            onPressCard={() => {
              playSfx("click");
              router.push("/profile/cards" as any);
            }}
            onPressBadge={() => {
              playSfx("click");
              router.push("/profile/badges" as any);
            }}
          />

          {/* 4. Menu Aksi */}
          <ProfileMenuActions
            onPressCards={() => {
              playSfx("click");
              router.push("/profile/cards" as any);
            }}
            onPressEditProfile={() => {
              playSfx("click");
              router.push("/profile/edit" as any);
            }}
            onPressLeaderboard={() => {
              playSfx("click");
              router.push("/profile/leaderboard" as any);
            }}
            onPressSettings={() => {
              playSfx("click");
              router.push("/profile/settings" as any);
            }}
            onPressLogout={handleLogout}
          />
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}
