// mobile/app/(tabs)/index.tsx
import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  Image,
  StatusBar,
  Animated,
  Easing,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Svg, { Path, Rect } from "react-native-svg";
import { useModules } from "../../hooks/useModules";
import { Modul } from "../../types/module";
import { ModuleLockedModal } from "../../components/home/ModuleLockedModal";

const SERIF_FONT = "serif";
const MODULE_SYMBOLS = ["∑", "aₙ", "v⃗", "sin", "x,y"];

export default function HomeScreen() {
  const router = useRouter();
  const {
    modules,
    loading,
    refreshing,
    error,
    userProfile,
    refreshModules,
    retry,
  } = useModules();

  const [lockedModalVisible, setLockedModalVisible] = useState(false);
  const [lockedInfo, setLockedInfo] = useState<{
    moduleName: string;
    prerequisiteName: string;
  }>({ moduleName: "", prerequisiteName: "" });

  // Animasi idle halus untuk sprite Slime di kartu modul aktif
  const slimeBobY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(slimeBobY, {
          toValue: -3,
          duration: 900,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(slimeBobY, {
          toValue: 0,
          duration: 900,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [slimeBobY]);

  const totalExp = userProfile?.total_exp || 0;
  const level = Math.floor(totalExp / 100) + 1;
  const currentLevelExp = totalExp % 100;
  const expPercent = Math.min(100, Math.max(0, currentLevelExp));

  const rawName = userProfile?.nama_panggilan || userProfile?.nama || "Petualang";
  const firstName = rawName.trim().split(/\s+/)[0].toUpperCase();

  const handleOpenModule = (modul: Modul) => {
    router.push(`/module/${modul.id_modul || modul.id}`);
  };

  const handleLockedModulePress = (modul: Modul, prevModul?: Modul) => {
    setLockedInfo({
      moduleName: modul.nama_modul,
      prerequisiteName: prevModul?.nama_modul || "Modul sebelumnya",
    });
    setLockedModalVisible(true);
  };

  // Tentukan modul aktif utama (modul pertama yang belum tamat dan tidak terkunci)
  const activeModuleId =
    modules.find((m) => m.status_progres === "mulai" && !m.modul_tamat)?.id_modul ||
    modules.find((m) => m.status_progres !== "terkunci")?.id_modul ||
    modules[0]?.id_modul;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#18110A" }} edges={["top"]}>
      <StatusBar barStyle="light-content" backgroundColor="#18110A" />

      {loading && !refreshing ? (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#18110A" }}>
          <ActivityIndicator size="large" color="#DFB463" />
          <Text style={{ color: "#A89578", fontSize: 12.5, marginTop: 12 }}>
            Membuka gerbang pengetahuan...
          </Text>
        </View>
      ) : error ? (
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
          }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={refreshModules} tintColor="#DFB463" />
          }
        >
          <Text style={{ fontFamily: SERIF_FONT, color: "#F5EDE0", fontSize: 18, marginBottom: 8 }}>
            Koneksi Terputus
          </Text>
          <Text style={{ color: "#A89578", fontSize: 13, textAlign: "center", marginBottom: 18 }}>
            {error}
          </Text>
          <TouchableOpacity
            onPress={retry}
            activeOpacity={0.85}
            style={{
              backgroundColor: "#DFB463",
              paddingHorizontal: 22,
              paddingVertical: 11,
              borderRadius: 8,
            }}
          >
            <Text style={{ color: "#18110A", fontWeight: "700", fontSize: 12.5, letterSpacing: 1 }}>
              COBA LAGI
            </Text>
          </TouchableOpacity>
        </ScrollView>
      ) : (
        <ScrollView
          style={{ flex: 1, backgroundColor: "#18110A" }}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingTop: 14,
            paddingBottom: 28,
            maxWidth: 768,
            width: "100%",
            alignSelf: "center",
          }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={refreshModules} tintColor="#DFB463" />
          }
        >
          {/* 1. Header: EDUNGEON / HALO, <NAMA>. + LVL Badge */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 20,
            }}
          >
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text
                style={{
                  color: "#C89E55",
                  fontSize: 10,
                  letterSpacing: 2.5,
                  fontWeight: "600",
                }}
              >
                EDUNGEON
              </Text>
              <Text
                numberOfLines={1}
                style={{
                  fontFamily: SERIF_FONT,
                  color: "#F5EDE0",
                  fontSize: 22,
                  letterSpacing: 1.2,
                  marginTop: 2,
                }}
              >
                HALO, {firstName}.
              </Text>
            </View>

            <View
              style={{
                backgroundColor: "#521B20",
                borderWidth: 1,
                borderColor: "#B68943",
                borderRadius: 6,
                paddingHorizontal: 12,
                paddingVertical: 6,
              }}
            >
              <Text
                style={{
                  color: "#F3D38D",
                  fontSize: 11.5,
                  fontWeight: "700",
                  letterSpacing: 1.2,
                }}
              >
                LVL {level}
              </Text>
            </View>
          </View>

          {/* 2. Kartu Pengalaman Petualang (XP Progress) */}
          <View
            style={{
              backgroundColor: "#1E150D",
              borderWidth: 1,
              borderColor: "#3D2E1E",
              borderRadius: 10,
              padding: 16,
              marginBottom: 26,
            }}
          >
            <Text
              style={{
                color: "#A89578",
                fontSize: 10,
                letterSpacing: 2,
                fontWeight: "600",
                marginBottom: 8,
              }}
            >
              PENGALAMAN PETUALANG
            </Text>

            <View
              style={{
                flexDirection: "row",
                alignItems: "baseline",
                justifyContent: "space-between",
                marginBottom: 10,
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "baseline" }}>
                <Text
                  style={{
                    color: "#DFB463",
                    fontSize: 17,
                    fontWeight: "700",
                  }}
                >
                  {currentLevelExp}
                </Text>
                <Text
                  style={{
                    color: "#E6DAC7",
                    fontSize: 13.5,
                    fontWeight: "600",
                  }}
                >
                  {" "}
                  / 100 XP
                </Text>
              </View>

              <Text style={{ color: "#9E8B6E", fontSize: 11.5 }}>+13 EXP / stage</Text>
            </View>

            <View
              style={{
                height: 9,
                borderRadius: 5,
                backgroundColor: "#2C1F14",
                overflow: "hidden",
              }}
            >
              <View
                style={{
                  height: "100%",
                  borderRadius: 5,
                  backgroundColor: "#DFB463",
                  width: `${Math.max(4, expPercent)}%`,
                }}
              />
            </View>
          </View>

          {/* 3. Section Header: PILIH JALANMU / GERBANG PENGETAHUAN */}
          <Text
            style={{
              color: "#C89E55",
              fontSize: 10,
              letterSpacing: 2.5,
              fontWeight: "600",
            }}
          >
            PILIH JALANMU
          </Text>
          <Text
            style={{
              fontFamily: SERIF_FONT,
              color: "#F5EDE0",
              fontSize: 22,
              letterSpacing: 1.5,
              marginTop: 4,
              marginBottom: 16,
            }}
          >
            GERBANG PENGETAHUAN
          </Text>

          {/* 4. Daftar Modul Gerbang Pengetahuan */}
          {modules.length === 0 ? (
            <View
              style={{
                backgroundColor: "#1E150D",
                borderWidth: 1,
                borderColor: "#3D2E1E",
                borderRadius: 12,
                padding: 24,
                alignItems: "center",
              }}
            >
              <Text style={{ color: "#A89578", fontSize: 13 }}>
                Belum ada modul pembelajaran tersedia.
              </Text>
            </View>
          ) : (
            modules.map((modul, index) => {
              const isLocked = modul.status_progres === "terkunci";
              const isCompleted = modul.modul_tamat || modul.status_progres === "selesai";
              const isActiveCard = !isLocked && modul.id_modul === activeModuleId;
              const symbol = MODULE_SYMBOLS[index % MODULE_SYMBOLS.length];
              const subBabs = modul.sub_bab || [];
              const completedSubs = modul.sub_bab_selesai || [];
              const totalSubs = subBabs.length;
              const nextSubIndex = Math.max(
                0,
                subBabs.findIndex((s) => !completedSubs.includes(s.id_sub_bab))
              );
              const nextSub = subBabs[nextSubIndex];
              const prevModul = index > 0 ? modules[index - 1] : undefined;

              if (isActiveCard) {
                return (
                  <TouchableOpacity
                    key={modul.id_modul || modul.id}
                    activeOpacity={0.92}
                    onPress={() => handleOpenModule(modul)}
                    style={{
                      backgroundColor: "#1E150D",
                      borderWidth: 1.2,
                      borderColor: "#B68E4C",
                      borderRadius: 12,
                      padding: 16,
                      marginBottom: 14,
                    }}
                  >
                    {/* Header Kartu Aktif */}
                    <View style={{ flexDirection: "row", alignItems: "center" }}>
                      <View
                        style={{
                          width: 46,
                          height: 46,
                          borderRadius: 8,
                          backgroundColor: "#251A10",
                          borderWidth: 1,
                          borderColor: "#5E482C",
                          alignItems: "center",
                          justifyContent: "center",
                          marginRight: 14,
                        }}
                      >
                        <Text
                          style={{
                            fontFamily: SERIF_FONT,
                            color: "#DFB463",
                            fontSize: 20,
                          }}
                        >
                          {symbol}
                        </Text>
                      </View>

                      <View style={{ flex: 1 }}>
                        <Text
                          style={{
                            fontFamily: SERIF_FONT,
                            color: "#F5EDE0",
                            fontSize: 17,
                            letterSpacing: 1.3,
                          }}
                        >
                          {modul.nama_modul.toUpperCase()}
                        </Text>
                        <Text style={{ color: "#A89578", fontSize: 12, marginTop: 2 }}>
                          Kelas X · {modul.mata_pelajaran || "Matematika"} ({completedSubs.length}/
                          {totalSubs} Sub-bab)
                        </Text>
                      </View>
                    </View>

                    {/* Inner Encounter Box dengan Pixel Art Slime */}
                    <View
                      style={{
                        backgroundColor: "#160F09",
                        borderWidth: 1,
                        borderColor: "#332518",
                        borderRadius: 8,
                        padding: 14,
                        marginTop: 14,
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <View style={{ flex: 1, paddingRight: 12 }}>
                        <Text
                          style={{
                            color: "#C89E55",
                            fontSize: 10,
                            letterSpacing: 1.5,
                            fontWeight: "600",
                            marginBottom: 4,
                          }}
                        >
                          {totalSubs > 0
                            ? `SUB-BAB ${nextSubIndex + 1}-${totalSubs} · ${
                                modul.materi_selesai ? "CHALLENGE SIAP" : "DUNGEON MATERI"
                              }`
                            : "STAGE 1-1 · HUTAN SENYAP"}
                        </Text>
                        <Text
                          numberOfLines={2}
                          style={{
                            fontFamily: SERIF_FONT,
                            color: "#EFE6D5",
                            fontSize: 14,
                            lineHeight: 20,
                          }}
                        >
                          {nextSub?.judul || "Hadapi sang Penjaga Lumut."}
                        </Text>
                      </View>

                      <View style={{ alignItems: "center", justifyContent: "center" }}>
                        <Animated.View style={{ transform: [{ translateY: slimeBobY }] }}>
                          <Image
                            source={require("../../assets/challenge/arena/slime.png")}
                            style={{ width: 48, height: 48 }}
                            resizeMode="contain"
                          />
                        </Animated.View>
                        <View
                          style={{
                            width: 34,
                            height: 4,
                            borderRadius: 2,
                            backgroundColor: "rgba(0,0,0,0.5)",
                            marginTop: -2,
                          }}
                        />
                      </View>
                    </View>

                    {/* Bottom Action Row */}
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginTop: 14,
                      }}
                    >
                      <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                        <Svg width={13} height={13} viewBox="0 0 24 24" fill="none">
                          <Path
                            d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
                            fill="#DFB463"
                          />
                        </Svg>
                        <Text style={{ color: "#A89578", fontSize: 12 }}>+13 EXP / stage</Text>
                      </View>

                      <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => handleOpenModule(modul)}
                        style={{
                          backgroundColor: "#DFB463",
                          borderRadius: 8,
                          paddingHorizontal: 18,
                          paddingVertical: 10,
                          flexDirection: "row",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        <Text
                          style={{
                            color: "#18110A",
                            fontSize: 12.5,
                            fontWeight: "700",
                            letterSpacing: 1.5,
                          }}
                        >
                          {isCompleted ? "ULANGI" : completedSubs.length > 0 ? "LANJUT" : "MULAI"}
                        </Text>
                        <Svg width={10} height={10} viewBox="0 0 24 24" fill="#18110A">
                          <Path d="M6 4l14 8-14 8V4z" />
                        </Svg>
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                );
              }

              // Kartu Terkunci atau Selesai
              return (
                <TouchableOpacity
                  key={modul.id_modul || modul.id}
                  activeOpacity={0.8}
                  onPress={() =>
                    isLocked
                      ? handleLockedModulePress(modul, prevModul)
                      : handleOpenModule(modul)
                  }
                  style={{
                    backgroundColor: "#1B130C",
                    borderWidth: 1,
                    borderColor: isCompleted ? "#5E482C" : "#33261A",
                    borderRadius: 12,
                    padding: 16,
                    marginBottom: 12,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center", flex: 1, paddingRight: 12 }}>
                    <View
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 8,
                        backgroundColor: "#21170E",
                        borderWidth: 1,
                        borderColor: isCompleted ? "#5E482C" : "#35281C",
                        alignItems: "center",
                        justifyContent: "center",
                        marginRight: 14,
                      }}
                    >
                      <Text
                        style={{
                          fontFamily: SERIF_FONT,
                          color: isCompleted ? "#DFB463" : "#6E5F4D",
                          fontSize: 16,
                        }}
                      >
                        {symbol}
                      </Text>
                    </View>

                    <View style={{ flex: 1 }}>
                      <Text
                        numberOfLines={1}
                        style={{
                          fontFamily: SERIF_FONT,
                          color: isCompleted ? "#F5EDE0" : "#9A8A76",
                          fontSize: 15.5,
                          letterSpacing: 1.1,
                        }}
                      >
                        {modul.nama_modul.toUpperCase()}
                      </Text>
                      <Text
                        numberOfLines={1}
                        style={{
                          color: isCompleted ? "#A89578" : "#6E5F4D",
                          fontSize: 12,
                          marginTop: 2,
                        }}
                      >
                        {isCompleted
                          ? `Tamat · ${totalSubs}/${totalSubs} Sub-bab selesai`
                          : `Selesaikan ${prevModul?.nama_modul || "modul sebelumnya"}`}
                      </Text>
                    </View>
                  </View>

                  {isLocked ? (
                    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                      <Rect
                        x="5"
                        y="11"
                        width="14"
                        height="10"
                        rx="2"
                        stroke="#6E5F4D"
                        strokeWidth={1.6}
                      />
                      <Path
                        d="M8 11V7a4 4 0 0 1 8 0v4"
                        stroke="#6E5F4D"
                        strokeWidth={1.6}
                        strokeLinecap="round"
                      />
                    </Svg>
                  ) : (
                    <View
                      style={{
                        backgroundColor: "#2A2014",
                        borderWidth: 1,
                        borderColor: "#8C6F3E",
                        borderRadius: 6,
                        paddingHorizontal: 10,
                        paddingVertical: 5,
                      }}
                    >
                      <Text
                        style={{
                          color: "#DFB463",
                          fontSize: 10.5,
                          fontWeight: "700",
                          letterSpacing: 1,
                        }}
                      >
                        SELESAI
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })
          )}

          {/* 5. Footer Quote */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              marginTop: 12,
              marginBottom: 8,
            }}
          >
            <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
              <Path
                d="M12 2L13.8 8.2L20 10L13.8 11.8L12 18L10.2 11.8L4 10L10.2 8.2L12 2Z"
                stroke="#C89E55"
                strokeWidth={1.5}
                strokeLinejoin="round"
              />
            </Svg>
            <Text style={{ color: "#9E8B6E", fontSize: 12.5 }}>
              Satu stage hari ini, satu langkah jadi legenda.
            </Text>
          </View>
        </ScrollView>
      )}

      {/* Modal Modul Terkunci */}
      <ModuleLockedModal
        visible={lockedModalVisible}
        moduleTitle={lockedInfo.moduleName}
        prerequisiteTitle={lockedInfo.prerequisiteName}
        onClose={() => setLockedModalVisible(false)}
      />
    </SafeAreaView>
  );
}
