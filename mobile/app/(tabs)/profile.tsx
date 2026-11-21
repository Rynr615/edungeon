// mobile/app/(tabs)/profile.tsx
import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { useAuth } from "../../context/AuthContext";
import { useAudio } from "../../context/AudioContext";
import { profileService } from "../../services/profileService";
import { UserProfile } from "../../types/profile";
import { ProfileHeader } from "../../components/profile/ProfileHeader";
import { StatOverviewCard } from "../../components/profile/StatOverviewCard";
import { KoleksiCard } from "../../components/profile/KoleksiCard";
import { ProfileMenuActions } from "../../components/profile/ProfileMenuActions";

export default function ProfileScreen() {
  const router = useRouter();
  const { userProfile: authProfile, logoutUser, fetchProfile } = useAuth();
  const { playSfx } = useAudio();

  const [details, setProfile] = useState<UserProfile | null>(null);
  const profile = details ?? authProfile;
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await profileService.getProfile();
      setProfile(res);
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
    <View className="flex-1 bg-white">
      <ScrollView
        className="flex-1 px-6 pt-12"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#38bdf8"
            colors={["#38bdf8"]}
          />
        }
      >
        {/* Screen Title: Profile (DM Sans font as specified) */}
        <View className="flex-row items-center justify-between mb-5">
          <Text
            style={{ fontFamily: "DMSans_700Bold" }}
            className="text-2xl text-gray-900 tracking-tight"
          >
            Profil
          </Text>
          {loading && !refreshing && (
            <ActivityIndicator size="small" color="#38bdf8" />
          )}
        </View>

        {/* 1. Header: Avatar, Name, Level, Gear & Progress Bar */}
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

        {/* 2. Statistik: 2x2 Grid */}
        <StatOverviewCard
          monsterCount={profile?.monster_dikalahkan ?? 0}
          bossCount={profile?.boss_dikalahkan ?? 0}
          accuracy={profile?.akurasi ?? 0}
          highestStage={profile?.highest_stage || "1-1"}
        />

        {/* 3. Koleksi Card: 3 Cards (ATK+2, HP+15, DEF+4) & 4 Badge Circles */}
        <KoleksiCard
          onPressCard={() => {
            playSfx("click");
            router.push("/profile/cards" as any);
          }}
          onPressBadge={() => {
            playSfx("click");
            router.push("/profile/badges" as any);
          }}
        />

        {/* 4. Action List: Edit Profile, Leaderboard, Settings, Log out */}
        <ProfileMenuActions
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
      </ScrollView>
    </View>
  );
}