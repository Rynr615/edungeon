// mobile/components/profile/EditProfileModal.tsx
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Modal,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Platform,
} from "react-native";
import { Icon } from "../ui/Icon";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

interface EditProfileModalProps {
  visible: boolean;
  initialNama: string;
  initialNamaPanggilan?: string;
  initialKelas?: string;
  initialNoHp?: string;
  onClose: () => void;
  onSave: (data: {
    nama: string;
    nama_panggilan?: string;
    kelas?: string;
    no_hp?: string;
  }) => Promise<void>;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  visible,
  initialNama,
  initialNamaPanggilan = "",
  initialKelas = "",
  initialNoHp = "",
  onClose,
  onSave,
}) => {
  const [nama, setNama] = useState(initialNama);
  const [namaPanggilan, setNamaPanggilan] = useState(initialNamaPanggilan);
  const [kelas, setKelas] = useState(initialKelas);
  const [noHp, setNoHp] = useState(initialNoHp);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setNama(initialNama);
    setNamaPanggilan(initialNamaPanggilan);
    setKelas(initialKelas);
    setNoHp(initialNoHp);
  }, [initialNama, initialNamaPanggilan, initialKelas, initialNoHp, visible]);

  const handleSave = async () => {
    if (!nama.trim() || nama.trim().length < 2) {
      Alert.alert("Gagal", "Nama minimal terdiri dari 2 karakter.");
      return;
    }

    try {
      setSaving(true);
      await onSave({
        nama: nama.trim(),
        nama_panggilan: namaPanggilan.trim(),
        kelas: kelas.trim(),
        no_hp: noHp.trim(),
      });
      onClose();
    } catch (err: any) {
      Alert.alert("Gagal", err.message || "Gagal menyimpan perubahan biodata");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.7)", justifyContent: "flex-end" }}>
        <View
          style={{
            backgroundColor: "#1E150D",
            borderTopWidth: 1.5,
            borderTopColor: "#B68E4C",
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            padding: 24,
            paddingBottom: 32,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 18,
            }}
          >
            <Text style={{ fontFamily: SERIF_FONT, fontSize: 18, color: "#F5EDE0" }}>
              Ubah Informasi Pribadi
            </Text>
            <TouchableOpacity
              onPress={onClose}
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
              <Icon name="XMarkIcon" variant="outline" size={18} color="#DFB463" />
            </TouchableOpacity>
          </View>

          {/* Input Nama Lengkap */}
          <Text style={{ color: "#EFE6D5", fontSize: 12.5, fontWeight: "500", marginBottom: 6 }}>
            Nama Lengkap
          </Text>
          <TextInput
            value={nama}
            onChangeText={setNama}
            placeholder="Masukkan nama lengkap"
            placeholderTextColor="#7A6A55"
            style={{
              backgroundColor: "#160F09",
              borderWidth: 1,
              borderColor: "#5E482C",
              borderRadius: 8,
              paddingHorizontal: 14,
              paddingVertical: 11,
              fontSize: 13.5,
              marginBottom: 14,
              color: "#F5EDE0",
            }}
          />

          {/* Input Nama Panggilan */}
          <Text style={{ color: "#EFE6D5", fontSize: 12.5, fontWeight: "500", marginBottom: 6 }}>
            Nama Panggilan
          </Text>
          <TextInput
            value={namaPanggilan}
            onChangeText={setNamaPanggilan}
            placeholder="Masukkan nama panggilan"
            placeholderTextColor="#7A6A55"
            style={{
              backgroundColor: "#160F09",
              borderWidth: 1,
              borderColor: "#5E482C",
              borderRadius: 8,
              paddingHorizontal: 14,
              paddingVertical: 11,
              fontSize: 13.5,
              marginBottom: 14,
              color: "#F5EDE0",
            }}
          />

          {/* Input Kelas */}
          <Text style={{ color: "#EFE6D5", fontSize: 12.5, fontWeight: "500", marginBottom: 6 }}>
            Kelas
          </Text>
          <TextInput
            value={kelas}
            onChangeText={setKelas}
            placeholder="Contoh: X IPA 1"
            placeholderTextColor="#7A6A55"
            style={{
              backgroundColor: "#160F09",
              borderWidth: 1,
              borderColor: "#5E482C",
              borderRadius: 8,
              paddingHorizontal: 14,
              paddingVertical: 11,
              fontSize: 13.5,
              marginBottom: 14,
              color: "#F5EDE0",
            }}
          />

          {/* Input No HP */}
          <Text style={{ color: "#EFE6D5", fontSize: 12.5, fontWeight: "500", marginBottom: 6 }}>
            No. HP / WhatsApp
          </Text>
          <TextInput
            value={noHp}
            onChangeText={setNoHp}
            placeholder="08xxxxxxxxxx"
            placeholderTextColor="#7A6A55"
            keyboardType="phone-pad"
            style={{
              backgroundColor: "#160F09",
              borderWidth: 1,
              borderColor: "#5E482C",
              borderRadius: 8,
              paddingHorizontal: 14,
              paddingVertical: 11,
              fontSize: 13.5,
              marginBottom: 22,
              color: "#F5EDE0",
            }}
          />

          {/* Save Button */}
          <TouchableOpacity
            onPress={handleSave}
            disabled={saving}
            activeOpacity={0.85}
            style={{
              backgroundColor: "#DFB463",
              paddingVertical: 14,
              borderRadius: 8,
              alignItems: "center",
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
                SIMPAN PERUBAHAN
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};
