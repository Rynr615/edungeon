// mobile/app/(auth)/register.tsx
import React, { useState } from "react";
import { View, Text, TouchableOpacity, Alert, ActivityIndicator } from "react-native";
import Svg, { Path, Circle } from "react-native-svg";
import { useAuth } from "../../context/AuthContext";
import { AuthShell } from "../../components/auth/AuthShell";
import { AuthInput } from "../../components/auth/AuthInput";

export default function RegisterScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { registerEmail } = useAuth();

  const handleRegister = async () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert("Perhatian", "Semua kolom wajib diisi");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Perhatian", "Konfirmasi password tidak cocok");
      return;
    }
    if (password.length < 6) {
      Alert.alert("Perhatian", "Password minimal harus 6 karakter");
      return;
    }
    setIsSubmitting(true);
    try {
      await registerEmail(email.trim(), password);
    } catch (err: any) {
      Alert.alert("Gagal Pendaftaran", err.message || "Terjadi kesalahan saat membuat akun");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell activeTab="register">
      <AuthInput
        label="Alamat email"
        icon="email"
        placeholder="nama@email.com"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <AuthInput
        label="Kata sandi"
        icon="key"
        isPassword
        placeholder="Minimal 6 karakter"
        value={password}
        onChangeText={setPassword}
      />

      <AuthInput
        label="Konfirmasi kata sandi"
        icon="key"
        isPassword
        placeholder="Ulangi kata sandi"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      {/* Primary Gold Button: REGISTER */}
      <TouchableOpacity
        onPress={handleRegister}
        disabled={isSubmitting}
        activeOpacity={0.85}
        style={{
          backgroundColor: "#DFB463",
          height: 50,
          borderRadius: 8,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          marginTop: 6,
        }}
      >
        {isSubmitting ? (
          <ActivityIndicator color="#18110A" size="small" />
        ) : (
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
              <Path
                d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
                stroke="#18110A"
                strokeWidth={1.9}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <Circle cx="9" cy="7" r="4" stroke="#18110A" strokeWidth={1.9} />
              <Path
                d="M19 8v6M22 11h-6"
                stroke="#18110A"
                strokeWidth={1.9}
                strokeLinecap="round"
                strokeLinejoin="round"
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
              REGISTER
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </AuthShell>
  );
}
