// mobile/app/profile/leaderboard.tsx
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { profileService } from "../../services/profileService";
import { LeaderboardUser } from "../../types/profile";
import { useAuth } from "../../context/AuthContext";
import { Icon } from "../../components/ui/Icon";
import { LeaderboardTable } from "../../components/profile/LeaderboardTable";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

export default function LeaderboardScreen() {
  const router = useRouter();
  const { userProfile } = useAuth();
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
  const [userRank, setUserRank] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchLeaderboardData = async () => {
    try {
      setLoading(true);
      const res = await profileService.getLeaderboard();
      setLeaderboard(res.leaderboard);
      setUserRank(res.user_rank);
    } catch (err) {
      console.error("[Leaderboard] Error fetching data:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchLeaderboardData();
  }, []);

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
            PAPAN PERINGKAT
          </Text>
          <View style={{ width: 38 }} />
        </View>
      </SafeAreaView>

      {loading && !refreshing ? (
        <View style={{ flex: 1, paddingVertical: 80, alignItems: "center", justifyContent: "center" }}>
          <ActivityIndicator size="large" color="#DFB463" />
          <Text style={{ color: "#A89578", fontSize: 12.5, marginTop: 12 }}>
            Memuat Papan Peringkat...
          </Text>
        </View>
      ) : (
        <LeaderboardTable
          leaderboard={leaderboard}
          userRank={userRank}
          currentUserId={userProfile?.id_user}
          refreshing={refreshing}
          onRefresh={() => {
            setRefreshing(true);
            fetchLeaderboardData();
          }}
        />
      )}

      {/* Floating User Rank Banner */}
      {userRank && (
        <View
          style={{
            position: "absolute",
            bottom: 20,
            left: 20,
            right: 20,
            backgroundColor: "#1E150D",
            borderWidth: 1.5,
            borderColor: "#B68E4C",
            padding: 14,
            borderRadius: 12,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", flex: 1, marginRight: 10 }}>
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: "#521B20",
                borderWidth: 1,
                borderColor: "#B68943",
                alignItems: "center",
                justifyContent: "center",
                marginRight: 12,
              }}
            >
              <Text style={{ color: "#F3D38D", fontWeight: "700", fontSize: 14 }}>
                #{userRank}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: SERIF_FONT, color: "#F5EDE0", fontSize: 14 }}>
                Posisi Peringkat Kamu
              </Text>
              <Text style={{ color: "#A89578", fontSize: 11.5, marginTop: 2 }}>
                Total {userProfile?.total_exp || 0} EXP terkumpul
              </Text>
            </View>
          </View>
          <View
            style={{
              backgroundColor: "#DFB463",
              paddingHorizontal: 10,
              paddingVertical: 5,
              borderRadius: 6,
            }}
          >
            <Text style={{ color: "#18110A", fontWeight: "700", fontSize: 11 }}>
              Top Siswa
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}
