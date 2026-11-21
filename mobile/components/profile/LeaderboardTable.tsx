// mobile/components/profile/LeaderboardTable.tsx
import React from "react";
import { View, Text, ScrollView, RefreshControl, Image } from "react-native";
import { LeaderboardUser } from "../../types/profile";
import { Icon } from "../ui/Icon";

interface LeaderboardTableProps {
  leaderboard: LeaderboardUser[];
  userRank: number | null;
  currentUserId?: string;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export const LeaderboardTable: React.FC<LeaderboardTableProps> = ({
  leaderboard,
  userRank,
  currentUserId,
  refreshing = false,
  onRefresh,
}) => {
  const top1 = leaderboard[0];
  const top2 = leaderboard[1];
  const top3 = leaderboard[2];
  const rest = leaderboard.slice(3);

  const renderPodiumAvatar = (
    user: LeaderboardUser | undefined,
    defaultIcon: React.ReactNode,
    size: number
  ) => {
    const hasPhoto =
      user?.avatar &&
      (user.avatar.startsWith("http") ||
        user.avatar.startsWith("data:") ||
        user.avatar.startsWith("file:"));

    if (hasPhoto) {
      return (
        <Image
          source={{ uri: user!.avatar }}
          style={{ width: size, height: size, borderRadius: size / 2 }}
          resizeMode="cover"
        />
      );
    }
    return defaultIcon;
  };

  return (
    <ScrollView
      className="flex-1 px-5 pt-2"
      showsVerticalScrollIndicator={false}
      refreshControl={
        onRefresh ? (
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#0284c7"
          />
        ) : undefined
      }
    >
      {/* Top 3 Podium: Juara 1 Tertinggi di Tengah, Juara 2 Sedang di Kiri, Juara 3 Terendah di Kanan */}
      <View className="flex-row justify-center items-end my-5 px-1">
        {/* Rank 2 (Silver - Kiri, Tinggi Sedang) */}
        <View className="items-center flex-1">
          <View
            style={{ width: 54, height: 54 }}
            className="rounded-full border-2 border-slate-300 bg-slate-100 items-center justify-center mb-1 shadow-xs overflow-hidden"
          >
            {renderPodiumAvatar(
              top2,
              <Icon name="ShieldCheckIcon" variant="solid" size={24} color="#64748b" />,
              50
            )}
          </View>
          <View className="bg-slate-200 px-2 py-0.5 rounded-full mb-1 border border-slate-300">
            <Text className="text-slate-800 font-mono font-bold text-[10px]">#2</Text>
          </View>
          <Text className="text-gray-900 font-mono font-bold text-xs text-center" numberOfLines={1}>
            {top2 ? top2.nama : "Kosong"}
          </Text>
          <Text className="text-amber-700 font-mono font-bold text-[11px] mb-1.5">
            {top2 ? `${top2.total_exp} EXP` : "-"}
          </Text>
          {/* Pilar Podium Juara 2: 75px */}
          <View
            style={{ height: 75 }}
            className="w-full bg-slate-200 rounded-t-xl border-t-4 border-slate-400 border-x border-slate-300 items-center justify-center shadow-xs"
          >
            <Text className="text-slate-600 font-mono font-extrabold text-2xl">2</Text>
          </View>
        </View>

        {/* Rank 1 (Gold - Tengah, TERTINGGI) */}
        <View className="items-center flex-1 mx-2">
          <Icon name="TrophyIcon" variant="solid" size={24} color="#d97706" />
          <View
            style={{ width: 66, height: 66 }}
            className="rounded-full border-3 border-amber-400 bg-amber-50 items-center justify-center mb-1 shadow-sm overflow-hidden"
          >
            {renderPodiumAvatar(
              top1,
              <Icon name="SparklesIcon" variant="solid" size={32} color="#eab308" />,
              60
            )}
          </View>
          <View className="bg-amber-400 px-2.5 py-0.5 rounded-full mb-1 shadow-xs">
            <Text className="text-amber-950 font-mono font-bold text-xs">JUARA 1</Text>
          </View>
          <Text className="text-gray-900 font-mono font-bold text-xs text-center" numberOfLines={1}>
            {top1 ? top1.nama : "Pahlawan Terhebat"}
          </Text>
          <Text className="text-amber-700 font-mono font-bold text-xs mb-1.5">
            {top1 ? `${top1.total_exp} EXP` : "-"}
          </Text>
          {/* Pilar Podium Juara 1: 115px (TERTINGGI) */}
          <View
            style={{ height: 115 }}
            className="w-full bg-amber-100 rounded-t-xl border-t-4 border-amber-400 border-x border-amber-300 items-center justify-center shadow-sm"
          >
            <Text className="text-amber-800 font-mono font-extrabold text-3xl">1</Text>
          </View>
        </View>

        {/* Rank 3 (Bronze - Kanan, TERPENDEK) */}
        <View className="items-center flex-1">
          <View
            style={{ width: 54, height: 54 }}
            className="rounded-full border-2 border-amber-700/40 bg-amber-100/50 items-center justify-center mb-1 shadow-xs overflow-hidden"
          >
            {renderPodiumAvatar(
              top3,
              <Icon name="BoltIcon" variant="solid" size={24} color="#b45309" />,
              50
            )}
          </View>
          <View className="bg-amber-200 px-2 py-0.5 rounded-full mb-1 border border-amber-300">
            <Text className="text-amber-900 font-mono font-bold text-[10px]">#3</Text>
          </View>
          <Text className="text-gray-900 font-mono font-bold text-xs text-center" numberOfLines={1}>
            {top3 ? top3.nama : "Kosong"}
          </Text>
          <Text className="text-amber-700 font-mono font-bold text-[11px] mb-1.5">
            {top3 ? `${top3.total_exp} EXP` : "-"}
          </Text>
          {/* Pilar Podium Juara 3: 45px (TERPENDEK) */}
          <View
            style={{ height: 45 }}
            className="w-full bg-amber-50 rounded-t-xl border-t-4 border-amber-700/50 border-x border-amber-600/30 items-center justify-center shadow-xs"
          >
            <Text className="text-amber-900/60 font-mono font-extrabold text-xl">3</Text>
          </View>
        </View>
      </View>

      {/* Rest of Leaderboard (Rank 4 - 10) in Clean Panel */}
      <View className="bg-[#dde3ea] rounded-2xl p-4 mb-24">
        <Text className="text-gray-800 font-mono font-bold text-xs mb-3 uppercase tracking-wider">
          Peringkat 4 - 10
        </Text>

        {rest.length === 0 && (
          <Text className="text-gray-600 font-mono text-xs text-center py-4">
            Belum ada siswa lain di papan peringkat
          </Text>
        )}

        {rest.map((user) => {
          const isMe = user.id_user === currentUserId;
          const hasUserPhoto =
            user.avatar &&
            (user.avatar.startsWith("http") ||
              user.avatar.startsWith("data:") ||
              user.avatar.startsWith("file:"));

          return (
            <View
              key={user.id_user}
              className={`flex-row items-center justify-between p-3 rounded-xl mb-2 ${
                isMe
                  ? "bg-white border-2 border-sky-400 shadow-xs"
                  : "bg-white border border-gray-200 shadow-xs"
              }`}
            >
              <View className="flex-row items-center flex-1 mr-2">
                <View className="w-7 h-7 rounded-full bg-slate-100 items-center justify-center mr-2.5 border border-gray-300">
                  <Text className="text-gray-700 font-mono font-bold text-xs">
                    #{user.rank}
                  </Text>
                </View>

                {/* Avatar Icon / Photo */}
                <View className="w-8 h-8 rounded-full bg-slate-100 items-center justify-center mr-2.5 overflow-hidden border border-gray-200">
                  {hasUserPhoto ? (
                    <Image
                      source={{ uri: user.avatar }}
                      className="w-full h-full rounded-full"
                      resizeMode="cover"
                    />
                  ) : (
                    <Image
                      source={require("../../assets/challenge/arena/knight.png")}
                      style={{ width: 22, height: 22 }}
                      resizeMode="contain"
                    />
                  )}
                </View>

                <View className="flex-1">
                  <Text
                    className={`font-mono font-bold text-xs ${
                      isMe ? "text-sky-700" : "text-gray-900"
                    }`}
                    numberOfLines={1}
                  >
                    {user.nama} {isMe ? "(Kamu)" : ""}
                  </Text>
                  <Text className="font-mono text-gray-500 text-[10px]">
                    Level {user.level} • {user.kelas}
                  </Text>
                </View>
              </View>

              <View className="items-end">
                <Text className="text-amber-700 font-mono font-bold text-xs">
                  {user.total_exp}
                </Text>
                <Text className="text-gray-400 font-mono font-semibold text-[9px]">EXP</Text>
              </View>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
};
