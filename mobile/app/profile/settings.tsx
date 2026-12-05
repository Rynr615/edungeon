// mobile/app/profile/settings.tsx
import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  ActivityIndicator,
  Alert,
  StatusBar,
  Animated,
  Easing,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useAuth } from "../../context/AuthContext";
import { profileService } from "../../services/profileService";
import { Icon } from "../../components/ui/Icon";
import { useAudio } from "../../context/AudioContext";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

export default function SettingsScreen() {
  const router = useRouter();
  const { fetchProfile } = useAuth();
  const { audioEnabled, volume: ctxVolume, toggleAudio, setVolumeLevel, playSfx } = useAudio();

  const [audioAktif, setAudioAktif] = useState(audioEnabled);
  const [volume, setVolume] = useState(ctxVolume);
  const [saving, setSaving] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(8)).current;

  useEffect(() => {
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
  }, [fadeAnim, slideAnim]);

  const volumePresets = [
    { label: "Mute", val: 0.0 },
    { label: "25%", val: 0.25 },
    { label: "50%", val: 0.5 },
    { label: "75%", val: 0.75 },
    { label: "100%", val: 1.0 },
  ];

  const handleToggle = (val: boolean) => {
    setAudioAktif(val);
    toggleAudio(val);
    if (val) playSfx("click");
  };

  const handleSelectVolume = (val: number) => {
    setVolume(val);
    setVolumeLevel(val);
    playSfx("click");
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      await profileService.updateSettings({
        audio_aktif: audioAktif,
        volume_audio: volume,
      });
      await toggleAudio(audioAktif);
      await setVolumeLevel(volume);
      await fetchProfile();
      playSfx("correct");
      Alert.alert("Berhasil", "Pengaturan audio berhasil disimpan.");
    } catch (err: any) {
      playSfx("wrong");
      Alert.alert("Gagal", err.message || "Terjadi kesalahan pada server");
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#18110A" }}>
      <StatusBar barStyle="light-content" backgroundColor="#140E08" />

      {/* Top App Bar */}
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
            PENGATURAN
          </Text>
          <View style={{ width: 38 }} />
        </View>
      </SafeAreaView>

      <ScrollView
        style={{ flex: 1, backgroundColor: "#18110A" }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 18,
          paddingBottom: 36,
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
          {/* Audio Section */}
          <View
            style={{
              backgroundColor: "#1E150D",
              borderWidth: 1.2,
              borderColor: "#B68E4C",
              borderRadius: 12,
              padding: 18,
              marginBottom: 18,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 16 }}>
              <View
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 10,
                  backgroundColor: "#251A10",
                  borderWidth: 1,
                  borderColor: "#5E482C",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 12,
                }}
              >
                <Icon
                  name={audioAktif ? "SpeakerWaveIcon" : "SpeakerXMarkIcon"}
                  variant="solid"
                  size={20}
                  color="#DFB463"
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontFamily: SERIF_FONT,
                    color: "#F5EDE0",
                    fontSize: 16,
                  }}
                >
                  Suara & Audio Game
                </Text>
                <Text style={{ color: "#A89578", fontSize: 11.5, marginTop: 2 }}>
                  Musik latar BGM dan efek suara pertarungan
                </Text>
              </View>
            </View>

            {/* Toggle Switch */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingVertical: 14,
                borderTopWidth: 1,
                borderTopColor: "#332518",
              }}
            >
              <View style={{ flex: 1, marginRight: 12 }}>
                <Text style={{ color: "#EFE6D5", fontWeight: "600", fontSize: 13.5 }}>
                  Aktifkan Suara
                </Text>
                <Text style={{ color: "#A89578", fontSize: 11.5, marginTop: 2 }}>
                  Suara dungeon, tebasan, dan combo
                </Text>
              </View>
              <Switch
                value={audioAktif}
                onValueChange={handleToggle}
                trackColor={{ false: "#332518", true: "#B68E4C" }}
                thumbColor={audioAktif ? "#DFB463" : "#7A6A55"}
              />
            </View>

            {/* Volume Presets */}
            <View
              style={{
                paddingTop: 14,
                borderTopWidth: 1,
                borderTopColor: "#332518",
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <Text style={{ color: "#EFE6D5", fontWeight: "600", fontSize: 13.5 }}>
                  Tingkat Volume
                </Text>
                <Text style={{ color: "#DFB463", fontWeight: "700", fontSize: 12.5 }}>
                  {Math.round(volume * 100)}%
                </Text>
              </View>

              <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 6 }}>
                {volumePresets.map((preset) => {
                  const isSelected = Math.abs(volume - preset.val) < 0.05;
                  return (
                    <TouchableOpacity
                      key={preset.label}
                      disabled={!audioAktif}
                      onPress={() => handleSelectVolume(preset.val)}
                      activeOpacity={0.8}
                      style={{
                        flex: 1,
                        paddingVertical: 9,
                        borderRadius: 8,
                        alignItems: "center",
                        justifyContent: "center",
                        opacity: !audioAktif ? 0.35 : 1,
                        backgroundColor: isSelected && audioAktif ? "#DFB463" : "#160F09",
                        borderWidth: 1,
                        borderColor: isSelected && audioAktif ? "#DFB463" : "#3D2E1E",
                      }}
                    >
                      <Text
                        style={{
                          fontWeight: "700",
                          fontSize: 11.5,
                          color: isSelected && audioAktif ? "#18110A" : "#A89578",
                        }}
                      >
                        {preset.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </View>

          {/* Save Audio Button */}
          <TouchableOpacity
            onPress={handleSave}
            disabled={saving}
            activeOpacity={0.85}
            style={{
              backgroundColor: "#DFB463",
              paddingVertical: 14,
              borderRadius: 8,
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 20,
            }}
          >
            {saving ? (
              <ActivityIndicator color="#18110A" />
            ) : (
              <Text
                style={{
                  color: "#18110A",
                  fontWeight: "700",
                  fontSize: 13.5,
                  letterSpacing: 1.2,
                }}
              >
                SIMPAN PENGATURAN
              </Text>
            )}
          </TouchableOpacity>

          {/* Application Information */}
          <View
            style={{
              backgroundColor: "#1E150D",
              borderWidth: 1,
              borderColor: "#3D2E1E",
              borderRadius: 12,
              padding: 18,
              marginBottom: 24,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 14 }}>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  backgroundColor: "#251A10",
                  borderWidth: 1,
                  borderColor: "#5E482C",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 12,
                }}
              >
                <Icon name="InformationCircleIcon" variant="solid" size={20} color="#DFB463" />
              </View>
              <View>
                <Text
                  style={{
                    fontFamily: SERIF_FONT,
                    color: "#F5EDE0",
                    fontSize: 15.5,
                  }}
                >
                  Tentang Edungeon
                </Text>
                <Text style={{ color: "#A89578", fontSize: 11.5, marginTop: 2 }}>
                  Gamified Roguelike Learning App
                </Text>
              </View>
            </View>

            <View style={{ borderTopWidth: 1, borderTopColor: "#332518", paddingTop: 10 }}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  paddingVertical: 7,
                }}
              >
                <Text style={{ color: "#A89578", fontSize: 12 }}>Versi Aplikasi</Text>
                <Text style={{ color: "#F5EDE0", fontWeight: "600", fontSize: 12 }}>
                  v1.0.0 (SDK 57)
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  paddingVertical: 7,
                }}
              >
                <Text style={{ color: "#A89578", fontSize: 12 }}>Basis Database</Text>
                <Text style={{ color: "#F5EDE0", fontWeight: "600", fontSize: 12 }}>
                  Firebase Cloud Firestore
                </Text>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  paddingVertical: 7,
                }}
              >
                <Text style={{ color: "#A89578", fontSize: 12 }}>Arsitektur Game</Text>
                <Text style={{ color: "#DFB463", fontWeight: "600", fontSize: 12 }}>
                  Deterministic Roguelike
                </Text>
              </View>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}
