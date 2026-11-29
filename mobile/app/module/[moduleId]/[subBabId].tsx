// mobile/app/module/[moduleId]/[subBabId].tsx
import React, { useState, useEffect, useRef } from "react";
import {
  View,
  ScrollView,
  ActivityIndicator,
  StatusBar,
  Animated,
  Easing,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LessonHeader } from "../../../components/home/LessonHeader";
import { TableOfContentsSheet } from "../../../components/home/TableOfContentsSheet";
import { StickyNavigationFooter } from "../../../components/home/StickyNavigationFooter";
import { LessonContentView } from "../../../components/home/LessonContentView";
import { FontSizeAdjuster, FontSizeLevel } from "../../../components/home/FontSizeAdjuster";
import { GlossaryModal } from "../../../components/home/GlossaryModal";
import { ModuleCompletionModal } from "../../../components/home/ModuleCompletionModal";
import { ErrorState } from "../../../components/home/ErrorState";
import { useModuleProgress } from "../../../hooks/useModuleProgress";

const FONT_SIZE_STORAGE_KEY = "@edungeon_reading_font_size";

export default function SubBabReaderScreen() {
  const { moduleId, subBabId } = useLocalSearchParams<{
    moduleId: string;
    subBabId: string;
  }>();
  const router = useRouter();

  const [tocVisible, setTocVisible] = useState(false);
  const [glossaryVisible, setGlossaryVisible] = useState(false);
  const [completionModalVisible, setCompletionModalVisible] = useState(false);
  const [fontSizeLevel, setFontSizeLevel] = useState<FontSizeLevel>("normal");

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(8)).current;

  useEffect(() => {
    AsyncStorage.getItem(FONT_SIZE_STORAGE_KEY)
      .then((saved) => {
        if (saved === "normal" || saved === "medium" || saved === "large") {
          setFontSizeLevel(saved);
        }
      })
      .catch((err) => {
        console.warn("[Reader] Gagal memuat preferensi ukuran font:", err);
      });
  }, []);

  const handleFontSizeChange = (level: FontSizeLevel) => {
    setFontSizeLevel(level);
    AsyncStorage.setItem(FONT_SIZE_STORAGE_KEY, level).catch((err) => {
      console.warn("[Reader] Gagal menyimpan preferensi ukuran font:", err);
    });
  };

  const {
    modul,
    loading,
    submitting,
    error,
    subBabList,
    currentSubBab,
    prevSubBab,
    nextSubBab,
    currentIndex,
    totalSubBab,
    subBabSelesai,
    progressPercentage,
    completeSubBab,
    completeAllLesson,
    refetch,
  } = useModuleProgress(moduleId || "", subBabId);

  useEffect(() => {
    if (!loading && currentSubBab) {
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
  }, [loading, currentSubBab, fadeAnim, slideAnim]);

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: "#18110A", justifyContent: "center", alignItems: "center" }}>
        <StatusBar barStyle="light-content" backgroundColor="#18110A" />
        <ActivityIndicator size="large" color="#DFB463" />
      </View>
    );
  }

  if (error || !modul || !currentSubBab) {
    return (
      <View style={{ flex: 1, backgroundColor: "#18110A" }}>
        <StatusBar barStyle="light-content" backgroundColor="#140E08" />
        <LessonHeader
          title="Reader Materi"
          progressPercent={0}
          onBack={() => router.back()}
          onOpenTOC={() => {}}
        />
        <ErrorState
          message={error || "Konten sub-bab tidak ditemukan"}
          onRetry={refetch}
        />
      </View>
    );
  }

  const isCurrentDone = subBabSelesai.includes(currentSubBab.id_sub_bab);

  const handlePrev = () => {
    if (prevSubBab) {
      router.replace(`/module/${moduleId}/${prevSubBab.id_sub_bab}`);
    }
  };

  const handleNextOrComplete = async () => {
    try {
      if (!isCurrentDone) {
        await completeSubBab(currentSubBab.id_sub_bab);
      }

      if (nextSubBab) {
        router.replace(`/module/${moduleId}/${nextSubBab.id_sub_bab}`);
      } else {
        // Tuntas seluruh sub-bab: Catat selesai di backend dan tampilkan modal perayaan
        await completeAllLesson();
        setCompletionModalVisible(true);
      }
    } catch (err: any) {
      console.error("[Reader] Error complete:", err);
    }
  };

  const handleSelectFromTOC = (targetSubBabId: string) => {
    router.replace(`/module/${moduleId}/${targetSubBabId}`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#18110A" }}>
      <StatusBar barStyle="light-content" backgroundColor="#140E08" />

      {/* 1. Header Reader Sub-Bab */}
      <LessonHeader
        title={currentSubBab.judul}
        subTitle={`Sub-Bab ${currentIndex + 1} dari ${totalSubBab}`}
        progressPercent={progressPercentage}
        onBack={() => router.replace(`/module/${moduleId}`)}
        onOpenTOC={() => setTocVisible(true)}
      />

      {/* 2. Konten Membaca Scrollable */}
      <ScrollView
        style={{ flex: 1, backgroundColor: "#18110A" }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 14,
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
          {/* Kontrol Aksesibilitas: Pengatur Ukuran Huruf */}
          <FontSizeAdjuster
            fontSizeLevel={fontSizeLevel}
            onChangeFontSize={handleFontSizeChange}
          />

          {/* Blok Konten Pembelajaran Lengkap */}
          <LessonContentView
            subBabList={[currentSubBab]}
            ringkasanRumus={[]}
            onCompleteSubBab={completeSubBab}
            subBabSelesai={subBabSelesai}
            fontSizeLevel={fontSizeLevel}
          />

          <View style={{ height: 40 }} />
        </Animated.View>
      </ScrollView>

      {/* 3. Bar Navigasi Bawah Menempel */}
      <StickyNavigationFooter
        hasPrev={!!prevSubBab}
        hasNext={!!nextSubBab}
        isCompleted={isCurrentDone}
        onPrev={handlePrev}
        onNextOrComplete={handleNextOrComplete}
        loading={submitting}
      />

      {/* 4. Bottom Sheet Daftar Isi Sub-Bab */}
      <TableOfContentsSheet
        visible={tocVisible}
        onClose={() => setTocVisible(false)}
        moduleTitle={modul.nama_modul}
        subBabs={subBabList}
        activeSubBabId={currentSubBab.id_sub_bab}
        completedSubBabIds={subBabSelesai}
        onSelectSubBab={handleSelectFromTOC}
        onOpenFormulaCheatSheet={() => setGlossaryVisible(true)}
      />

      {/* 5. Modal Glosarium Istilah Matematika */}
      <GlossaryModal
        visible={glossaryVisible}
        onClose={() => setGlossaryVisible(false)}
      />

      {/* 6. Modal Perayaan Kemenangan & Gerbang Challenge */}
      <ModuleCompletionModal
        visible={completionModalVisible}
        moduleTitle={modul.nama_modul}
        totalSubBab={totalSubBab}
        onGoToChallenge={() => {
          setCompletionModalVisible(false);
          router.push("/(tabs)/challenge");
        }}
        onBackToHome={() => {
          setCompletionModalVisible(false);
          router.replace("/(tabs)");
        }}
      />
    </View>
  );
}
