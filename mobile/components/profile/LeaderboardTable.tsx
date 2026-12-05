// mobile/components/profile/LeaderboardTable.tsx
import React from "react";
import { View, Text, ScrollView, RefreshControl, Image, Platform } from "react-native";
import { LeaderboardUser } from "../../types/profile";
import { Icon } from "../ui/Icon";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

interface LeaderboardTableProps {
  leaderboard: LeaderboardUser[];
  userRank: number | null;
  currentUserId?: string;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export const LeaderboardTable: React.FC<LeaderboardTableProps> = ({
  leaderboard,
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
      style={{ flex: 1, backgroundColor: "#18110A" }}
      contentContainerStyle={{
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 104,
        maxWidth: 768,
        width: "100%",
        alignSelf: "center",
      }}
      showsVerticalScrollIndicator={false}
      refreshControl={
        onRefresh ? (
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#DFB463"
            colors={["#DFB463"]}
          />
        ) : undefined
      }
    >
      {/* Top 3 Podium */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "flex-end",
          marginVertical: 20,
          paddingHorizontal: 4,
        }}
      >
        {/* Rank 2 (Silver - Kiri) */}
        <View style={{ alignItems: "center", flex: 1 }}>
          <View
            style={{
              width: 54,
              height: 54,
              borderRadius: 27,
              borderWidth: 2,
              borderColor: "#8E857B",
              backgroundColor: "#26211B",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 6,
              overflow: "hidden",
            }}
          >
            {renderPodiumAvatar(
              top2,
              <Icon name="ShieldCheckIcon" variant="solid" size={24} color="#D6CFC7" />,
              50
            )}
          </View>
          <View
            style={{
              backgroundColor: "#26211B",
              borderWidth: 1,
              borderColor: "#6B6258",
              paddingHorizontal: 8,
              paddingVertical: 2,
              borderRadius: 10,
              marginBottom: 4,
            }}
          >
            <Text style={{ color: "#D6CFC7", fontWeight: "700", fontSize: 10 }}>#2</Text>
          </View>
          <Text
            style={{ fontFamily: SERIF_FONT, color: "#F5EDE0", fontSize: 12, textAlign: "center" }}
            numberOfLines={1}
          >
            {top2 ? top2.nama : "Kosong"}
          </Text>
          <Text style={{ color: "#C89E55", fontWeight: "700", fontSize: 11, marginBottom: 8 }}>
            {top2 ? `${top2.total_exp} EXP` : "-"}
          </Text>
          <View
            style={{
              height: 75,
              width: "100%",
              backgroundColor: "#211C17",
              borderTopLeftRadius: 10,
              borderTopRightRadius: 10,
              borderTopWidth: 3.5,
              borderTopColor: "#8E857B",
              borderLeftWidth: 1,
              borderRightWidth: 1,
              borderColor: "#3D352E",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ fontFamily: SERIF_FONT, color: "#D6CFC7", fontWeight: "700", fontSize: 22 }}>
              2
            </Text>
          </View>
        </View>

        {/* Rank 1 (Gold - Tengah, TERTINGGI) */}
        <View style={{ alignItems: "center", flex: 1, marginHorizontal: 8 }}>
          <View style={{ marginBottom: 4 }}>
            <Icon name="TrophyIcon" variant="solid" size={24} color="#DFB463" />
          </View>
          <View
            style={{
              width: 66,
              height: 66,
              borderRadius: 33,
              borderWidth: 2.5,
              borderColor: "#DFB463",
              backgroundColor: "#251A10",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 6,
              overflow: "hidden",
            }}
          >
            {renderPodiumAvatar(
              top1,
              <Icon name="SparklesIcon" variant="solid" size={30} color="#DFB463" />,
              60
            )}
          </View>
          <View
            style={{
              backgroundColor: "#DFB463",
              paddingHorizontal: 10,
              paddingVertical: 2.5,
              borderRadius: 10,
              marginBottom: 4,
            }}
          >
            <Text style={{ color: "#18110A", fontWeight: "700", fontSize: 10, letterSpacing: 0.5 }}>
              JUARA 1
            </Text>
          </View>
          <Text
            style={{ fontFamily: SERIF_FONT, color: "#F5EDE0", fontSize: 12.5, textAlign: "center" }}
            numberOfLines={1}
          >
            {top1 ? top1.nama : "Pahlawan Terhebat"}
          </Text>
          <Text style={{ color: "#DFB463", fontWeight: "700", fontSize: 11.5, marginBottom: 8 }}>
            {top1 ? `${top1.total_exp} EXP` : "-"}
          </Text>
          <View
            style={{
              height: 115,
              width: "100%",
              backgroundColor: "#2A1F12",
              borderTopLeftRadius: 10,
              borderTopRightRadius: 10,
              borderTopWidth: 4,
              borderTopColor: "#DFB463",
              borderLeftWidth: 1,
              borderRightWidth: 1,
              borderColor: "#5E482C",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ fontFamily: SERIF_FONT, color: "#DFB463", fontWeight: "700", fontSize: 28 }}>
              1
            </Text>
          </View>
        </View>

        {/* Rank 3 (Bronze - Kanan) */}
        <View style={{ alignItems: "center", flex: 1 }}>
          <View
            style={{
              width: 54,
              height: 54,
              borderRadius: 27,
              borderWidth: 2,
              borderColor: "#8C5E32",
              backgroundColor: "#24190F",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 6,
              overflow: "hidden",
            }}
          >
            {renderPodiumAvatar(
              top3,
              <Icon name="BoltIcon" variant="solid" size={24} color="#C89E55" />,
              50
            )}
          </View>
          <View
            style={{
              backgroundColor: "#24190F",
              borderWidth: 1,
              borderColor: "#7A5B32",
              paddingHorizontal: 8,
              paddingVertical: 2,
              borderRadius: 10,
              marginBottom: 4,
            }}
          >
            <Text style={{ color: "#C89E55", fontWeight: "700", fontSize: 10 }}>#3</Text>
          </View>
          <Text
            style={{ fontFamily: SERIF_FONT, color: "#F5EDE0", fontSize: 12, textAlign: "center" }}
            numberOfLines={1}
          >
            {top3 ? top3.nama : "Kosong"}
          </Text>
          <Text style={{ color: "#C89E55", fontWeight: "700", fontSize: 11, marginBottom: 8 }}>
            {top3 ? `${top3.total_exp} EXP` : "-"}
          </Text>
          <View
            style={{
              height: 45,
              width: "100%",
              backgroundColor: "#1C140D",
              borderTopLeftRadius: 10,
              borderTopRightRadius: 10,
              borderTopWidth: 3.5,
              borderTopColor: "#8C5E32",
              borderLeftWidth: 1,
              borderRightWidth: 1,
              borderColor: "#3D2E1E",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ fontFamily: SERIF_FONT, color: "#C89E55", fontWeight: "700", fontSize: 19 }}>
              3
            </Text>
          </View>
        </View>
      </View>

      {/* Rest of Leaderboard (Rank 4 - 10) */}
      <View
        style={{
          backgroundColor: "#1E150D",
          borderWidth: 1,
          borderColor: "#3D2E1E",
          borderRadius: 12,
          padding: 16,
        }}
      >
        <Text
          style={{
            color: "#C89E55",
            fontWeight: "700",
            fontSize: 10.5,
            letterSpacing: 1.8,
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          Peringkat 4 - 10
        </Text>

        {rest.length === 0 && (
          <Text style={{ color: "#A89578", fontSize: 12, textAlign: "center", paddingVertical: 16 }}>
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
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                padding: 12,
                borderRadius: 10,
                marginBottom: 8,
                backgroundColor: isMe ? "#251A10" : "#160F09",
                borderWidth: isMe ? 1.5 : 1,
                borderColor: isMe ? "#DFB463" : "#332518",
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center", flex: 1, marginRight: 8 }}>
                <View
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 14,
                    backgroundColor: "#251A10",
                    borderWidth: 1,
                    borderColor: "#5E482C",
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 10,
                  }}
                >
                  <Text style={{ color: "#DFB463", fontWeight: "700", fontSize: 11 }}>
                    #{user.rank}
                  </Text>
                </View>

                <View
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 17,
                    backgroundColor: "#251A10",
                    borderWidth: 1,
                    borderColor: "#5E482C",
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 10,
                    overflow: "hidden",
                  }}
                >
                  {hasUserPhoto ? (
                    <Image
                      source={{ uri: user.avatar }}
                      style={{ width: "100%", height: "100%" }}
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

                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontFamily: SERIF_FONT,
                      fontSize: 13.5,
                      color: isMe ? "#DFB463" : "#F5EDE0",
                    }}
                    numberOfLines={1}
                  >
                    {user.nama} {isMe ? "(Kamu)" : ""}
                  </Text>
                  <Text style={{ color: "#A89578", fontSize: 11, marginTop: 1 }}>
                    Level {user.level} • {user.kelas}
                  </Text>
                </View>
              </View>

              <View style={{ alignItems: "flex-end" }}>
                <Text style={{ color: "#DFB463", fontWeight: "700", fontSize: 13 }}>
                  {user.total_exp}
                </Text>
                <Text style={{ color: "#7A6A55", fontWeight: "600", fontSize: 9.5 }}>EXP</Text>
              </View>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
};
