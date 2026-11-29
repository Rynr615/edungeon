// mobile/app/(auth)/login.tsx
import React, { useState } from "react";
import { View, Text, TouchableOpacity, Alert, ActivityIndicator } from "react-native";
import Svg, { Path } from "react-native-svg";
import { useAuth } from "../../context/AuthContext";
import { AuthShell } from "../../components/auth/AuthShell";
import { AuthInput } from "../../components/auth/AuthInput";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { loginEmail } = useAuth();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Perhatian", "Email dan Password wajib diisi");
      return;
    }
    setIsSubmitting(true);
    try {
      await loginEmail(email.trim(), password);
    } catch (err: any) {
      Alert.alert("Gagal Login", err.message || "Email atau password salah");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = () => {
    Alert.alert(
      "Reset Password",
      "Silakan hubungi administrator sekolah atau guru untuk mereset kata sandi akun Edungeon Anda."
    );
  };

  return (
    <AuthShell activeTab="login">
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
        placeholder="Masukkan kata sandi"
        value={password}
        onChangeText={setPassword}
      />

      {/* Lupa kata sandi? */}
      <TouchableOpacity
        onPress={handleForgotPassword}
        style={{ alignSelf: "flex-end", marginTop: -2, marginBottom: 22 }}
        activeOpacity={0.7}
      >
        <Text
          style={{
            color: "#C89E55",
            fontSize: 12.5,
            fontWeight: "500",
          }}
        >
          Lupa kata sandi?
        </Text>
      </TouchableOpacity>

      {/* Primary Gold Button: LOGIN */}
      <TouchableOpacity
        onPress={handleLogin}
        disabled={isSubmitting}
        activeOpacity={0.85}
        style={{
          backgroundColor: "#DFB463",
          height: 50,
          borderRadius: 8,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {isSubmitting ? (
          <ActivityIndicator color="#18110A" size="small" />
        ) : (
          <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
            <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
              <Path
                d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"
                stroke="#18110A"
                strokeWidth={1.9}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <Path
                d="M10 17l5-5-5-5M15 12H3"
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
              LOGIN
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </AuthShell>
  );
}
