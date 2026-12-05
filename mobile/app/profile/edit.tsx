// mobile/app/profile/edit.tsx
import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
  StatusBar,
  Animated,
  Easing,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { useAuth } from "../../context/AuthContext";
import { profileService } from "../../services/profileService";
import { Icon } from "../../components/ui/Icon";
import { EditProfileModal } from "../../components/profile/EditProfileModal";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

export default function EditProfileScreen() {
  const router = useRouter();
  const { userProfile, fetchProfile } = useAuth();

  const [nama, setNama] = useState(userProfile?.nama || "");
  const [namaPanggilan, setNamaPanggilan] = useState(
    userProfile?.nama_panggilan || ""
  );
  const [kelas, setKelas] = useState(userProfile?.kelas || "");
  const [noHp, setNoHp] = useState(userProfile?.no_hp || "");
  const [avatar, setAvatar] = useState(userProfile?.avatar || "");
  const [isEditing, setIsEditing] = useState(false);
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

  useEffect(() => {
    if (userProfile) {
      if (userProfile.nama) setNama(userProfile.nama);
      if (userProfile.nama_panggilan) setNamaPanggilan(userProfile.nama_panggilan);
      if (userProfile.kelas) setKelas(userProfile.kelas);
      if (userProfile.no_hp) setNoHp(userProfile.no_hp);
      if (userProfile.avatar) setAvatar(userProfile.avatar);
    }
  }, [userProfile]);

  const level = userProfile?.level ?? 1;
  const username = userProfile?.username || "pahlawan";
  const email = userProfile?.email || "siswa@edungeon.com";

  const hasCustomPhoto =
    avatar &&
    (avatar.startsWith("http") ||
      avatar.startsWith("data:") ||
      avatar.startsWith("file:"));

  // 1. Pilih Foto dari Galeri HP
  const pickImage = async () => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        Alert.alert(
          "Izin Ditolak",
          "Aplikasi memerlukan izin galeri untuk memilih foto profil."
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.4,
        base64: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        const photoData = asset.base64
          ? `data:image/jpeg;base64,${asset.base64}`
          : asset.uri;

        setAvatar(photoData);
        await saveAvatarToDb(photoData);
      }
    } catch (err: any) {
      console.error("[pickImage] Error:", err);
      Alert.alert("Gagal", err.message || "Gagal membuka galeri foto");
    }
  };

  // 2. Ambil Foto Baru Menggunakan Kamera
  const takePhoto = async () => {
    try {
      const cameraPerm = await ImagePicker.requestCameraPermissionsAsync();
      if (!cameraPerm.granted) {
        Alert.alert(
          "Izin Ditolak",
          "Aplikasi memerlukan izin kamera untuk mengambil foto profil baru."
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.4,
        base64: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        const photoData = asset.base64
          ? `data:image/jpeg;base64,${asset.base64}`
          : asset.uri;

        setAvatar(photoData);
        await saveAvatarToDb(photoData);
      }
    } catch (err: any) {
      console.error("[takePhoto] Error:", err);
      Alert.alert("Gagal", err.message || "Gagal membuka kamera");
    }
  };

  // 3. Simpan Foto Langsung ke Cloud Firestore Database
  const saveAvatarToDb = async (photoData: string) => {
    try {
      setSaving(true);
      await profileService.updateProfile({
        nama: (nama || userProfile?.nama || "Pahlawan").trim(),
        avatar: photoData,
      });
      await fetchProfile();
      Alert.alert("Berhasil", "Foto profil berhasil diperbarui dan tersimpan di database!");
    } catch (err: any) {
      Alert.alert("Gagal Menyimpan Foto", err.message || "Terjadi kesalahan pada server");
    } finally {
      setSaving(false);
    }
  };

  const handlePhotoOptions = () => {
    Alert.alert(
      "Ganti Foto Profil",
      "Pilih sumber foto profil kamu:",
      [
        { text: "Batal", style: "cancel" },
        { text: "Pilih dari Galeri", onPress: pickImage },
        { text: "Ambil Foto (Kamera)", onPress: takePhoto },
      ]
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#18110A" }}>
      <StatusBar barStyle="light-content" backgroundColor="#140E08" />

      {/* Top Header Bar */}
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
            EDIT PROFIL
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
          {/* Centered Identity: Avatar dengan Tombol Ganti Foto, Name, Level */}
          <View style={{ alignItems: "center", marginVertical: 10 }}>
            <TouchableOpacity
              onPress={handlePhotoOptions}
              disabled={saving}
              activeOpacity={0.8}
              style={{ position: "relative", marginBottom: 10 }}
            >
              <View
                style={{
                  width: 84,
                  height: 84,
                  borderRadius: 42,
                  backgroundColor: "#251A10",
                  borderWidth: 1.5,
                  borderColor: "#B68E4C",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                }}
              >
                {hasCustomPhoto ? (
                  <Image
                    source={{ uri: avatar }}
                    style={{ width: "100%", height: "100%" }}
                    resizeMode="cover"
                  />
                ) : (
                  <Icon name="UserIcon" variant="solid" size={40} color="#DFB463" />
                )}
              </View>

              {/* Badge Kamera Kecil di Pojok Kanan Bawah Avatar */}
              <View
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 14,
                  backgroundColor: "#DFB463",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  borderWidth: 2,
                  borderColor: "#18110A",
                }}
              >
                <Icon name="CameraIcon" variant="solid" size={14} color="#18110A" />
              </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={handlePhotoOptions} disabled={saving} style={{ marginBottom: 6 }}>
              <Text style={{ fontSize: 12.5, fontWeight: "700", color: "#DFB463" }}>
                {saving ? "Menyimpan Foto..." : "Ganti Foto Profil"}
              </Text>
            </TouchableOpacity>

            <Text
              style={{
                fontFamily: SERIF_FONT,
                color: "#F5EDE0",
                fontSize: 18,
                letterSpacing: 0.8,
                textAlign: "center",
              }}
            >
              {nama || "Pahlawan Edungeon"}
            </Text>

            <View
              style={{
                backgroundColor: "#521B20",
                borderWidth: 1,
                borderColor: "#B68943",
                borderRadius: 6,
                paddingHorizontal: 12,
                paddingVertical: 4,
                marginTop: 8,
              }}
            >
              <Text
                style={{
                  color: "#F3D38D",
                  fontSize: 11,
                  fontWeight: "700",
                  letterSpacing: 1,
                }}
              >
                LVL {level}
              </Text>
            </View>
          </View>

          {/* Card: Username & Email */}
          <View
            style={{
              backgroundColor: "#1E150D",
              borderWidth: 1,
              borderColor: "#3D2E1E",
              borderRadius: 12,
              padding: 16,
              marginVertical: 16,
            }}
          >
            <Text style={{ color: "#A89578", fontSize: 11, fontWeight: "600", marginBottom: 4 }}>
              Username
            </Text>
            <Text
              style={{
                color: "#F5EDE0",
                fontSize: 14,
                paddingBottom: 12,
                borderBottomWidth: 1,
                borderBottomColor: "#332518",
              }}
            >
              @{username}
            </Text>

            <Text
              style={{
                color: "#A89578",
                fontSize: 11,
                fontWeight: "600",
                marginTop: 12,
                marginBottom: 4,
              }}
            >
              Email
            </Text>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <Text style={{ color: "#F5EDE0", fontSize: 14 }}>{email}</Text>
              <Icon name="LockClosedIcon" variant="outline" size={15} color="#7A6A55" />
            </View>
          </View>

          {/* Section Title: Informasi Pribadi & Edit Button */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: 6,
              marginBottom: 12,
            }}
          >
            <Text
              style={{
                fontFamily: SERIF_FONT,
                color: "#F5EDE0",
                fontSize: 16.5,
                letterSpacing: 0.8,
              }}
            >
              INFORMASI PRIBADI
            </Text>
            <TouchableOpacity
              onPress={() => setIsEditing(true)}
              activeOpacity={0.8}
              style={{
                backgroundColor: "#251A10",
                borderWidth: 1,
                borderColor: "#B68E4C",
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 8,
              }}
            >
              <Text style={{ fontSize: 11.5, fontWeight: "700", color: "#DFB463" }}>
                Ubah Data
              </Text>
            </TouchableOpacity>
          </View>

          {/* List of 4 Fields */}
          <View
            style={{
              backgroundColor: "#1E150D",
              borderWidth: 1,
              borderColor: "#3D2E1E",
              borderRadius: 12,
              paddingHorizontal: 16,
              marginBottom: 24,
            }}
          >
            {/* 1. Nama */}
            <TouchableOpacity
              onPress={() => setIsEditing(true)}
              activeOpacity={0.75}
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingVertical: 14,
                borderBottomWidth: 1,
                borderBottomColor: "#332518",
              }}
            >
              <Text style={{ color: "#A89578", fontWeight: "600", fontSize: 13 }}>Nama</Text>
              <Text
                style={{ color: nama ? "#F5EDE0" : "#7A6A55", fontSize: 13.5, maxWidth: "60%" }}
                numberOfLines={1}
              >
                {nama || "Belum diisi"}
              </Text>
            </TouchableOpacity>

            {/* 2. Nama Panggilan */}
            <TouchableOpacity
              onPress={() => setIsEditing(true)}
              activeOpacity={0.75}
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingVertical: 14,
                borderBottomWidth: 1,
                borderBottomColor: "#332518",
              }}
            >
              <Text style={{ color: "#A89578", fontWeight: "600", fontSize: 13 }}>
                Nama Panggilan
              </Text>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text
                  style={{
                    color: namaPanggilan ? "#F5EDE0" : "#7A6A55",
                    fontSize: 13.5,
                    marginRight: 6,
                  }}
                >
                  {namaPanggilan || "Belum diatur"}
                </Text>
                <Icon name="ChevronRightIcon" variant="outline" size={15} color="#C89E55" />
              </View>
            </TouchableOpacity>

            {/* 3. Kelas */}
            <TouchableOpacity
              onPress={() => setIsEditing(true)}
              activeOpacity={0.75}
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingVertical: 14,
                borderBottomWidth: 1,
                borderBottomColor: "#332518",
              }}
            >
              <Text style={{ color: "#A89578", fontWeight: "600", fontSize: 13 }}>Kelas</Text>
              <Text style={{ color: kelas ? "#F5EDE0" : "#7A6A55", fontSize: 13.5 }}>
                {kelas || "Belum diatur"}
              </Text>
            </TouchableOpacity>

            {/* 4. No. HP */}
            <TouchableOpacity
              onPress={() => setIsEditing(true)}
              activeOpacity={0.75}
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingVertical: 14,
              }}
            >
              <Text style={{ color: "#A89578", fontWeight: "600", fontSize: 13 }}>No. HP</Text>
              <Text style={{ color: noHp ? "#F5EDE0" : "#7A6A55", fontSize: 13.5 }}>
                {noHp || "Belum diatur"}
              </Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </ScrollView>

      {/* MODAL DIALOG UBAH INFORMASI PRIBADI */}
      <EditProfileModal
        visible={isEditing}
        initialNama={nama}
        initialNamaPanggilan={namaPanggilan}
        initialKelas={kelas}
        initialNoHp={noHp}
        onClose={() => setIsEditing(false)}
        onSave={async (updated) => {
          await profileService.updateProfile({
            ...updated,
            avatar,
          });
          setNama(updated.nama);
          if (updated.nama_panggilan !== undefined) setNamaPanggilan(updated.nama_panggilan);
          if (updated.kelas !== undefined) setKelas(updated.kelas);
          if (updated.no_hp !== undefined) setNoHp(updated.no_hp);
          await fetchProfile();
          Alert.alert("Berhasil", "Informasi pribadi berhasil diperbarui!");
        }}
      />
    </View>
  );
}
