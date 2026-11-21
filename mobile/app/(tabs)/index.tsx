// mobile/app/(tabs)/index.tsx
import React from "react";
import { Text, View, ScrollView, RefreshControl } from "react-native";
import { useRouter } from "expo-router";
import { Header } from "../../components/ui/Header";
import { ContinueLearningCard } from "../../components/home/ContinueLearningCard";
import { ModuleList } from "../../components/home/ModuleList";
import { ScreenSkeleton } from "../../components/home/ScreenSkeleton";
import { ErrorState } from "../../components/home/ErrorState";
import { EmptyState } from "../../components/home/EmptyState";
import { useModules } from "../../hooks/useModules";

export default function HomeScreen() {
  const router = useRouter();
  const {
    modules,
    loading,
    refreshing,
    error,
    completedCount,
    totalModules,
    lastLearned,
    refreshModules,
    retry,
  } = useModules();

  const handleSelectModule = (moduleId: string) => {
    router.push(`/module/${moduleId}`);
  };

  const handleResumeLearning = (moduleId: string, subBabId: string) => {
    router.push(`/module/${moduleId}?subBabId=${subBabId}`);
  };

  return (
    <View className="flex-1 bg-white">
      <Header />

      {loading ? (
        <ScreenSkeleton />
      ) : error ? (
        <ScrollView
          className="flex-1"
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={refreshModules}
              tintColor="#1b1410"
            />
          }
        >
          <ErrorState message={error} onRetry={retry} />
        </ScrollView>
      ) : (
        <ScrollView
          className="flex-1 px-5 pt-3"
          contentContainerStyle={{
            maxWidth: 768,
            width: "100%",
            alignSelf: "center",
            paddingBottom: 36,
          }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={refreshModules}
              tintColor="#1b1410"
            />
          }
        >
          {/* 2. Kartu Aksi Utama: Lanjutkan Petualangan Belajar */}
          <ContinueLearningCard
            lastLearned={lastLearned}
            onResume={handleResumeLearning}
          />

          {totalModules > 0 && (
            <Text className="font-mono text-gray-500 text-xs mb-3 px-1 font-medium">
              {completedCount} dari {totalModules} modul selesai
            </Text>
          )}

          {/* 4. Daftar Kurikulum Modul (Roadmap Spine) */}
          {modules.length === 0 ? (
            <EmptyState onAction={refreshModules} />
          ) : (
            <ModuleList
              modules={modules}
              onSelectModule={handleSelectModule}
            />
          )}
        </ScrollView>
      )}
    </View>
  );
}
