// mobile/app/(auth)/register.tsx
import React, { useState } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import Svg, { Path, Circle } from "react-native-svg";
import { useAuth } from "../../context/AuthContext";
import { AuthShell } from "../../components/auth/AuthShell";
import { AuthInput } from "../../components/auth/AuthInput";
import { AuthErrorBanner } from "../../components/auth/AuthErrorBanner";
import { getAuthErrorMessage } from "../../utils/authErrors";

export default function RegisterScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const { registerEmail } = useAuth();

  const handleRegister = async () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password || !confirmPassword) {
      setErrorMessage("Semua kolom wajib diisi.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage("Konfirmasi kata sandi tidak cocok.");
      return;
    }
    if (password.length < 6) {
      setErrorMessage("Kata sandi minimal harus 6 karakter.");
      return;
    }
    setErrorMessage("");
    setIsSubmitting(true);
    try {
      await registerEmail(trimmedEmail, password);
    } catch (err: unknown) {
      setErrorMessage(
        getAuthErrorMessage(err, "Terjadi kesalahan saat membuat akun. Silakan coba lagi.")
      );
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
        onChangeText={(text) => {
          setEmail(text);
          if (errorMessage) setErrorMessage("");
        }}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <AuthInput
        label="Kata sandi"
        icon="key"
        isPassword
        placeholder="Minimal 6 karakter"
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          if (errorMessage) setErrorMessage("");
        }}
      />

      <AuthInput
        label="Konfirmasi kata sandi"
        icon="key"
        isPassword
        placeholder="Ulangi kata sandi"
        value={confirmPassword}
        onChangeText={(text) => {
          setConfirmPassword(text);
          if (errorMessage) setErrorMessage("");
        }}
      />

      <AuthErrorBanner message={errorMessage} />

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
