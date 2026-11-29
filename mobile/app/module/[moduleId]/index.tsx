// mobile/app/module/[moduleId]/index.tsx
import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
  StatusBar,
  Animated,
  Easing,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ModuleOverviewHeader } from "../../../components/home/ModuleOverviewHeader";
import { SubBabStatusIcon } from "../../../components/home/SubBabStatusIcon";
import { ErrorState } from "../../../components/home/ErrorState";
import { Icon } from "../../../components/ui/Icon";
import { COPY } from "../../../constants/copy";
import { GlossaryModal } from "../../../components/home/GlossaryModal";
import { useModuleProgress } from "../../../hooks/useModuleProgress";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

export default function ModuleOverviewScreen() {
  const { moduleId } = useLocalSearchParams<{ moduleId: string }>();
  const router = useRouter();
  const [formulaModalVisible, setFormulaModalVisible] = useState(false);
  const [glossaryVisible, setGlossaryVisible] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(10)).current;

  const {
    modul,
    loading,
    error,
    subBabList,
    subBabSelesai,
    isCompleted,
    progressPercentage,
    refetch,
  } = useModuleProgress(moduleId || "");

  useEffect(() => {
    if (!loading && modul) {
      fadeAnim.setValue(0);
      slideAnim.setValue(10);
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
    }
  }, [loading, modul, fadeAnim, slideAnim]);

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#18110A", justifyContent: "center", alignItems: "center" }}>
        <StatusBar barStyle="light-content" backgroundColor="#18110A" />
        <ActivityIndicator size="large" color="#DFB463" />
        <Text style={{ color: "#A89578", fontSize: 12.5, marginTop: 12 }}>
          Mempersiapkan silabus petualangan...
        </Text>
      </SafeAreaView>
    );
  }

  if (error || !modul) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#18110A" }} edges={["top"]}>
        <StatusBar barStyle="light-content" backgroundColor="#18110A" />
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 16,
            paddingVertical: 12,
            backgroundColor: "#140E08",
            borderBottomWidth: 1,
            borderBottomColor: "#332518",
          }}
        >
          <TouchableOpacity onPress={() => router.back()} style={{ padding: 6, marginRight: 10 }}>
            <Icon name="ArrowLeftIcon" size={20} color="#DFB463" />
          </TouchableOpacity>
          <Text style={{ fontFamily: SERIF_FONT, color: "#F5EDE0", fontSize: 17, letterSpacing: 1 }}>
            DETAIL MODUL
          </Text>
        </View>
        <ErrorState message={error || "Modul tidak ditemukan"} onRetry={refetch} />
      </SafeAreaView>
    );
  }

  // Tentukan sub-bab pertama yang belum tuntas untuk aksi tombol utama
  let firstUnfinishedSub = subBabList.find(
    (s) => !subBabSelesai.includes(s.id_sub_bab)
  );
  if (!firstUnfinishedSub && subBabList.length > 0) {
    firstUnfinishedSub = subBabList[0];
  }

  const handleStartOrResume = () => {
    if (isCompleted) {
      router.push("/(tabs)/challenge");
    } else if (firstUnfinishedSub) {
      router.push(`/module/${moduleId}/${firstUnfinishedSub.id_sub_bab}`);
    }
  };

  const handleSelectSubBab = (subBabId: string) => {
    router.push(`/module/${moduleId}/${subBabId}`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#18110A" }}>
      <StatusBar barStyle="light-content" backgroundColor="#140E08" />

      {/* Top Header Sesuai Tema */}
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
            paddingHorizontal: 16,
            paddingVertical: 12,
            maxWidth: 768,
            width: "100%",
            alignSelf: "center",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", flex: 1, marginRight: 12 }}>
            <TouchableOpacity
              onPress={() => router.back()}
              activeOpacity={0.75}
              style={{
                width: 38,
                height: 38,
                borderRadius: 8,
                backgroundColor: "#251A10",
                borderWidth: 1,
                borderColor: "#5E482C",
                alignItems: "center",
                justifyContent: "center",
                marginRight: 12,
              }}
            >
              <Icon name="ArrowLeftIcon" size={18} color="#DFB463" />
            </TouchableOpacity>
            <Text
              numberOfLines={1}
              style={{
                fontFamily: SERIF_FONT,
                color: "#F5EDE0",
                fontSize: 17,
                letterSpacing: 1.2,
                flex: 1,
              }}
            >
              {modul.nama_modul.toUpperCase()}
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => setGlossaryVisible(true)}
            activeOpacity={0.75}
            accessibilityLabel="Buka Glosarium"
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
            <Icon name="BookmarkIcon" size={18} color="#DFB463" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      <ScrollView
        style={{ flex: 1, backgroundColor: "#18110A" }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 16,
          maxWidth: 768,
          width: "100%",
          alignSelf: "center",
        }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          {/* Banner Overview Modul */}
          <ModuleOverviewHeader
            moduleTitle={modul.nama_modul}
            subject={modul.mata_pelajaran}
            subBabCount={subBabList.length}
            estimatedMinutes={modul.estimasi_menit || 35}
            progressPercent={progressPercentage}
            objectives={modul.tujuan_pembelajaran}
            ringkasanRumusCount={(modul.ringkasan_rumus || []).length}
            onOpenFormulaModal={() => setFormulaModalVisible(true)}
          />

          {/* Silabus Daftar Sub-Bab */}
          <View style={{ marginBottom: 24 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <Text
                style={{
                  fontFamily: SERIF_FONT,
                  color: "#F5EDE0",
                  fontSize: 17,
                  letterSpacing: 0.8,
                }}
              >
                {COPY.module.overview.syllabusTitle}
              </Text>
              <Text style={{ color: "#C89E55", fontSize: 12, fontWeight: "600" }}>
                {subBabSelesai.length} dari {subBabList.length} Selesai
              </Text>
            </View>

            {subBabList.map((sub, idx) => {
              const isDone = subBabSelesai.includes(sub.id_sub_bab);
              const status = isDone ? "selesai" : "belum_dibaca";

              return (
                <TouchableOpacity
                  key={sub.id_sub_bab || idx}
                  activeOpacity={0.8}
                  onPress={() => handleSelectSubBab(sub.id_sub_bab)}
                  style={{
                    backgroundColor: "#1E150D",
                    borderWidth: 1,
                    borderColor: isDone ? "#8C6F3E" : "#3D2E1E",
                    borderRadius: 12,
                    padding: 15,
                    marginBottom: 12,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center", flex: 1, marginRight: 12 }}>
                    <SubBabStatusIcon status={status} indexNumber={idx + 1} />
                    <View style={{ marginLeft: 12, flex: 1 }}>
                      <Text
                        style={{
                          fontFamily: SERIF_FONT,
                          color: "#F5EDE0",
                          fontSize: 14.5,
                        }}
                        numberOfLines={1}
                      >
                        {sub.judul}
                      </Text>
                      <Text style={{ color: "#A89578", fontSize: 11.5, marginTop: 3 }} numberOfLines={1}>
                        ~{sub.estimasi_menit || 8} Menit • {sub.tujuan_pembelajaran || "Konsep Inti"}
                      </Text>
                    </View>
                  </View>

                  <Icon name="ArrowRightIcon" size={16} color="#C89E55" />
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={{ height: 32 }} />
        </Animated.View>
      </ScrollView>

      {/* Bar Bawah Menempel (Sticky CTA) */}
      <SafeAreaView
        edges={["bottom"]}
        style={{
          backgroundColor: "#140E08",
          borderTopWidth: 1,
          borderTopColor: "#332518",
        }}
      >
        <View style={{ padding: 16, maxWidth: 768, width: "100%", alignSelf: "center" }}>
          <TouchableOpacity
            onPress={handleStartOrResume}
            activeOpacity={0.85}
            style={{
              backgroundColor: "#DFB463",
              paddingVertical: 14,
              borderRadius: 8,
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "row",
            }}
          >
            <Text
              style={{
                color: "#18110A",
                fontWeight: "700",
                fontSize: 13,
                letterSpacing: 1.2,
                marginRight: 8,
              }}
            >
              {(isCompleted
                ? COPY.module.overview.challengeReadyButton
                : subBabSelesai.length === 0
                ? COPY.module.overview.startButton
                : COPY.module.overview.resumeButton
              ).toUpperCase()}
            </Text>
            <Icon
              name={isCompleted ? "SparklesIcon" : "PlayIcon"}
              variant="solid"
              size={16}
              color="#18110A"
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* Modal Kartu Rumus Kunci */}
      <Modal
        visible={formulaModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setFormulaModalVisible(false)}
      >
        <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.65)", justifyContent: "flex-end" }}>
          <View
            style={{
              backgroundColor: "#1E150D",
              borderTopWidth: 1.5,
              borderTopColor: "#B68E4C",
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              padding: 20,
              maxHeight: "75%",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <Text style={{ fontFamily: SERIF_FONT, color: "#F5EDE0", fontSize: 17 }}>
                Kartu Rumus Kunci Bab
              </Text>
              <TouchableOpacity
                onPress={() => setFormulaModalVisible(false)}
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 17,
                  backgroundColor: "#251A10",
                  borderWidth: 1,
                  borderColor: "#5E482C",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon name="XMarkIcon" size={18} color="#DFB463" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {(modul.ringkasan_rumus || []).map((rumus, rIdx) => (
                <View
                  key={rIdx}
                  style={{
                    backgroundColor: "#160F09",
                    borderWidth: 1,
                    borderColor: "#3D2E1E",
                    borderLeftWidth: 3,
                    borderLeftColor: "#DFB463",
                    padding: 14,
                    borderRadius: 10,
                    marginBottom: 10,
                  }}
                >
                  <Text style={{ fontFamily: SERIF_FONT, color: "#F5EDE0", fontSize: 15 }}>
                    {rumus}
                  </Text>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Modal Glosarium Istilah */}
      <GlossaryModal
        visible={glossaryVisible}
        onClose={() => setGlossaryVisible(false)}
      />
    </View>
  );
}
