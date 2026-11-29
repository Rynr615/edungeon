import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  ActivityIndicator,
  ImageBackground,
  Alert,
  Platform,
} from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { battleService } from "../../services/battleService";
import { BattleModule, Run } from "../../types/battle";
import { ChallengeHeader } from "../../components/challenge/ChallengeHeader";
import { MAP_STEP, StageMap } from "../../components/challenge/StageMap";
import { CharacterView } from "../../components/challenge/CharacterView";
import { s } from "../../components/challenge/styles";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

export default function ChallengeScreen() {
  const router = useRouter();
  const [modules, setModules] = useState<BattleModule[]>([]);
  const [selected, setSelected] = useState("");
  const [run, setRun] = useState<Run | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const scroll = useRef<ScrollView>(null);
  const [viewport, setViewport] = useState(0);
  const [contentHeight, setContentHeight] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const state = await battleService.getState();
      setModules(state.modules);
      setRun(state.run);
      setSelected(
        (current) =>
          current ||
          state.run?.moduleId ||
          state.modules.find((m) => m.ready)?.id ||
          state.modules[0]?.id ||
          "",
      );
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  const module = modules.find((m) => m.id === selected);
  const active = run?.moduleId === selected ? run : null;
  const stage = active?.stage ?? 1;

  useEffect(() => {
    if (!viewport || !contentHeight || !module || loading) return;
    const center = 24 + 12 + (10 - stage) * MAP_STEP + 75 / 2;
    scroll.current?.scrollTo({ y: Math.max(0, center - viewport / 2), animated: false });
  }, [stage, selected, viewport, contentHeight, module, loading]);

  const open = () => {
    if (active && ["active", "draft"].includes(active.status))
      router.push(`/game/${active.stage}`);
    else
      router.push({
        pathname: "/game/select-class",
        params: { moduleId: selected },
      });
  };

  return (
    <View style={s.screen}>
      <ChallengeHeader />
      <View style={{ paddingHorizontal: 20, gap: 12, paddingBottom: 12 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 }}
        >
          {modules.map((m) => {
            const isSelected = selected === m.id;
            return (
              <Pressable
                key={m.id}
                onPress={() => setSelected(m.id)}
                style={{
                  backgroundColor: isSelected ? "#DFB463" : "#1E150D",
                  borderWidth: 1,
                  borderColor: isSelected ? "#DFB463" : "#3D2E1E",
                  borderRadius: 8,
                  paddingHorizontal: 13,
                  paddingVertical: 8,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: isSelected ? "700" : "600",
                    color: isSelected ? "#18110A" : "#A89578",
                  }}
                >
                  {m.name}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {module && (
          <ImageBackground
            source={require("../../assets/challenge/arena/hall.png")}
            resizeMode="cover"
            style={{
              overflow: "hidden",
              borderRadius: 12,
              borderWidth: 1.2,
              borderColor: "#B68E4C",
            }}
          >
            <View
              style={[
                s.row,
                {
                  backgroundColor: "rgba(24, 17, 10, 0.72)",
                  padding: 16,
                },
              ]}
            >
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    color: "#DFB463",
                    fontSize: 10.5,
                    fontWeight: "700",
                    letterSpacing: 1.8,
                  }}
                >
                  STAGE {active?.stage || 1} / 10
                </Text>
                <Text
                  style={{
                    fontFamily: SERIF_FONT,
                    color: "#F5EDE0",
                    fontSize: 16,
                    marginTop: 2,
                  }}
                >
                  {module.name}
                </Text>
              </View>
              <View
                style={{
                  backgroundColor: "#521B20",
                  borderWidth: 1,
                  borderColor: "#B68943",
                  borderRadius: 6,
                  paddingHorizontal: 10,
                  paddingVertical: 5,
                }}
              >
                <Text style={{ color: "#F3D38D", fontWeight: "700", fontSize: 12 }}>
                  {active?.status === "victory"
                    ? 100
                    : ((active?.stage || 1) - 1) * 10}
                  %
                </Text>
              </View>
            </View>
          </ImageBackground>
        )}
      </View>

      <ScrollView
        ref={scroll}
        contentContainerStyle={s.content}
        onLayout={(event) => setViewport(event.nativeEvent.layout.height)}
        onContentSizeChange={(_, height) => setContentHeight(height)}
        showsVerticalScrollIndicator={false}
      >
        {loading && <ActivityIndicator color="#DFB463" />}
        {!!error && (
          <View style={s.panel}>
            <Text style={s.error}>{error}</Text>
            <Pressable onPress={load}>
              <Text style={[s.text, { color: "#DFB463", fontWeight: "700" }]}>Coba lagi →</Text>
            </Pressable>
          </View>
        )}
        {module && (
          <>
            <StageMap
              stage={active?.stage || 1}
              ready={module.ready}
              victory={active?.status === "victory"}
              onPress={open}
            />
            {active && <CharacterView run={active} />}
            {!module.ready ? (
              <View
                style={{
                  backgroundColor: "#1E150D",
                  borderWidth: 1,
                  borderColor: "#3D2E1E",
                  borderRadius: 10,
                  padding: 14,
                  alignItems: "center",
                }}
              >
                <Text style={[s.muted, { textAlign: "center" }]}>{module.reason}</Text>
              </View>
            ) : (
              <Pressable style={s.button} onPress={open}>
                <Text style={s.buttonText}>
                  {active && ["active", "draft"].includes(active.status)
                    ? "LANJUTKAN PETUALANGAN"
                    : "MULAI PETUALANGAN"}
                </Text>
              </Pressable>
            )}
            {active && ["active", "draft"].includes(active.status) && (
              <Pressable
                onPress={() =>
                  Alert.alert(
                    "Mulai ulang?",
                    "Mulai dari Stage 1 tanpa buff.",
                    [
                      { text: "Batal", style: "cancel" },
                      {
                        text: "Pilih Class",
                        onPress: () =>
                          router.push({
                            pathname: "/game/select-class",
                            params: { moduleId: selected, restart: "true" },
                          }),
                      },
                    ],
                  )
                }
              >
                <Text style={[s.muted, { textAlign: "center", paddingVertical: 4 }]}>
                  Mulai ulang dari Stage 1
                </Text>
              </Pressable>
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
}
