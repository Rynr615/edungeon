// mobile/app/(auth)/onboarding.tsx
import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Animated,
  Easing,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import { useAuth } from "../../context/AuthContext";
import { AuthInput } from "../../components/auth/AuthInput";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

export default function OnboardingScreen() {
  const [nama, setNama] = useState("");
  const [username, setUsername] = useState("");
  const [kelas, setKelas] = useState("X IPA 1");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { submitOnboardingData } = useAuth();

  const entranceOpacity = useRef(new Animated.Value(0)).current;
  const entranceTranslateY = useRef(new Animated.Value(10)).current;
  const crestFloatY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(entranceOpacity, {
        toValue: 1,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(entranceTranslateY, {
        toValue: 0,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(crestFloatY, {
          toValue: -3,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(crestFloatY, {
          toValue: 2,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );
    floatLoop.start();
    return () => floatLoop.stop();
  }, [entranceOpacity, entranceTranslateY, crestFloatY]);

  const handleSubmit = async () => {
    if (!nama.trim() || !username.trim() || !kelas.trim()) {
      Alert.alert("Perhatian", "Semua kolom biodata wajib diisi");
      return;
    }
    setIsSubmitting(true);
    try {
      await submitOnboardingData(nama.trim(), username.trim().toLowerCase(), kelas.trim());
    } catch (err: any) {
      Alert.alert("Gagal Onboarding", err.message || "Gagal menyimpan biodata");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#18110A" }} edges={["top", "bottom"]}>
      <StatusBar barStyle="light-content" backgroundColor="#18110A" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingHorizontal: 24,
            paddingTop: 18,
            paddingBottom: 16,
            justifyContent: "space-between",
          }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Animated.View
            style={{
              opacity: entranceOpacity,
              transform: [{ translateY: entranceTranslateY }],
            }}
          >
            {/* Top Tagline */}
            <Text
              style={{
                color: "#C89E55",
                fontSize: 10.5,
                letterSpacing: 3.5,
                fontWeight: "600",
                textAlign: "center",
              }}
            >
              REGISTRASI PETUALANG
            </Text>

            {/* Emblem Perisai Petualang */}
            <View style={{ alignItems: "center", marginTop: 18, marginBottom: 18 }}>
              <View
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 48,
                  borderWidth: 1,
                  borderColor: "rgba(200, 158, 85, 0.35)",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <View
                  style={{
                    width: 84,
                    height: 84,
                    borderRadius: 42,
                    borderWidth: 1,
                    borderColor: "rgba(200, 158, 85, 0.85)",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Animated.View style={{ transform: [{ translateY: crestFloatY }] }}>
                    <Svg width={32} height={32} viewBox="0 0 24 24" fill="none">
                      <Path
                        d="M12 2.5L4.5 5.5V11.5C4.5 16.5 7.7 20.6 12 21.8C16.3 20.6 19.5 16.5 19.5 11.5V5.5L12 2.5Z"
                        stroke="#DFB463"
                        strokeWidth={1.5}
                        strokeLinejoin="round"
                      />
                      <Path
                        d="M9 12l2 2 4-4"
                        stroke="#DFB463"
                        strokeWidth={1.6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </Svg>
                  </Animated.View>
                </View>
              </View>
            </View>

            {/* Header Title & Subtitle */}
            <Text
              style={{
                fontFamily: SERIF_FONT,
                color: "#F5EDE0",
                fontSize: 25,
                letterSpacing: 2.2,
                textAlign: "center",
              }}
            >
              LENGKAPI BIODATA
            </Text>
            <Text
              style={{
                fontFamily: SERIF_FONT,
                color: "#B5A895",
                fontSize: 13.5,
                textAlign: "center",
                marginTop: 8,
                paddingHorizontal: 8,
                lineHeight: 20,
              }}
            >
              Lengkapi data diri kamu untuk memulai petualangan di Edungeon.
            </Text>

            {/* Ornamental Divider */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginTop: 22,
                marginBottom: 22,
              }}
            >
              <View style={{ flex: 1, height: 1, backgroundColor: "#3D2F20" }} />
              <View
                style={{
                  width: 6,
                  height: 6,
                  backgroundColor: "#C89E55",
                  transform: [{ rotate: "45deg" }],
                  marginHorizontal: 14,
                }}
              />
              <View style={{ flex: 1, height: 1, backgroundColor: "#3D2F20" }} />
            </View>

            {/* Form Inputs */}
            <AuthInput
              label="Nama Lengkap"
              icon="user"
              placeholder="Masukkan nama lengkap"
              value={nama}
              onChangeText={setNama}
            />

            <AuthInput
              label="Username"
              icon="at"
              placeholder="Masukkan username"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />

            <AuthInput
              label="Kelas"
              icon="school"
              placeholder="Kelas (contoh: X IPA 1)"
              value={kelas}
              onChangeText={setKelas}
            />

            {/* Primary Gold Button: MULAI BERPETUALANG */}
            <TouchableOpacity
              onPress={handleSubmit}
              disabled={isSubmitting}
              activeOpacity={0.85}
              style={{
                backgroundColor: "#DFB463",
                height: 50,
                borderRadius: 8,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                marginTop: 8,
              }}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#18110A" size="small" />
              ) : (
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                    <Path
                      d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
                      fill="#18110A"
                    />
                  </Svg>
                  <Text
                    style={{
                      color: "#18110A",
                      fontSize: 13.5,
                      fontWeight: "700",
                      letterSpacing: 1.5,
                    }}
                  >
                    MULAI BERPETUALANG
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </Animated.View>

          {/* Bottom Footer */}
          <View style={{ paddingTop: 28, paddingBottom: 8 }}>
            <Text
              style={{
                color: "#8C7144",
                fontSize: 10,
                letterSpacing: 3,
                fontWeight: "600",
                textAlign: "center",
              }}
            >
              ILMU ADALAH KEKUATAN
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
