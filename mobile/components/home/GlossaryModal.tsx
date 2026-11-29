// mobile/components/home/GlossaryModal.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Platform,
} from "react-native";
import { Icon } from "../ui/Icon";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

export interface GlossaryTerm {
  istilah: string;
  definisi: string;
  contoh?: string;
}

interface GlossaryModalProps {
  visible: boolean;
  onClose: () => void;
  terms?: GlossaryTerm[];
}

const DEFAULT_TERMS: GlossaryTerm[] = [
  {
    istilah: "Basis (Bilangan Pokok)",
    definisi:
      "Bilangan yang dikalikan berulang dalam suatu perpangkatan. Contoh pada 2^5, bilangan 2 adalah basis.",
    contoh: "2^3 -> 2 adalah basis",
  },
  {
    istilah: "Eksponen (Pangkat)",
    definisi:
      "Angka yang menunjukkan berapa kali bilangan pokok dikalikan dengan dirinya sendiri.",
    contoh: "a^n -> n adalah eksponen",
  },
  {
    istilah: "Logaritma",
    definisi:
      "Operasi kebalikan (invers) dari eksponensial. Mencari pangkat dari suatu bilangan pokok untuk menghasilkan nilai tertentu.",
    contoh: "^2log(8) = 3 karena 2^3 = 8",
  },
  {
    istilah: "Numerus / Argumen",
    definisi:
      "Bilangan yang dicari nilai logaritmanya. Syarat numerus harus selalu bernilai positif (> 0).",
    contoh: "^a log(b) -> b adalah numerus",
  },
  {
    istilah: "Barisan Aritmetika",
    definisi:
      "Barisan bilangan dengan selisih (beda) antara dua suku berurutan selalu bernilai tetap.",
    contoh: "2, 5, 8, 11... (beda = 3)",
  },
  {
    istilah: "Rasio (Geometri)",
    definisi:
      "Nilai perbandingan pembagian antara suatu suku dengan suku sebelumnya pada barisan geometri.",
    contoh: "r = U_n / U_(n-1)",
  },
];

export const GlossaryModal: React.FC<GlossaryModalProps> = ({
  visible,
  onClose,
  terms = DEFAULT_TERMS,
}) => {
  const [search, setSearch] = useState("");

  const filteredTerms = terms.filter(
    (t) =>
      t.istilah.toLowerCase().includes(search.toLowerCase()) ||
      t.definisi.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Modal
      transparent
      animationType="slide"
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.65)", justifyContent: "flex-end" }}>
        <View
          style={{
            backgroundColor: "#1E150D",
            borderTopWidth: 1.5,
            borderTopColor: "#B68E4C",
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            maxHeight: "85%",
            padding: 20,
            paddingBottom: 32,
          }}
        >
          {/* Header Glosarium */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", flex: 1, marginRight: 12 }}>
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  backgroundColor: "#251A10",
                  borderWidth: 1,
                  borderColor: "#5E482C",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 10,
                }}
              >
                <Icon name="BookOpenIcon" size={18} color="#DFB463" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: SERIF_FONT, color: "#F5EDE0", fontSize: 16 }}>
                  Glosarium Matematika
                </Text>
                <Text style={{ color: "#A89578", fontSize: 11.5 }}>
                  Kamus istilah cepat & konsep penting
                </Text>
              </View>
            </View>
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
              <Icon name="XMarkIcon" size={18} color="#DFB463" />
            </TouchableOpacity>
          </View>

          {/* Kolom Pencarian */}
          <View
            style={{
              backgroundColor: "#160F09",
              borderWidth: 1,
              borderColor: "#3D2E1E",
              borderRadius: 8,
              paddingHorizontal: 12,
              paddingVertical: 10,
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 14,
            }}
          >
            <Icon name="MagnifyingGlassIcon" size={16} color="#A89578" />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Cari istilah..."
              placeholderTextColor="#7A6A55"
              style={{
                flex: 1,
                color: "#F5EDE0",
                fontSize: 13,
                marginLeft: 8,
              }}
            />
          </View>

          {/* Daftar Istilah */}
          <ScrollView showsVerticalScrollIndicator={false}>
            {filteredTerms.map((item, idx) => (
              <View
                key={idx}
                style={{
                  backgroundColor: "#160F09",
                  borderWidth: 1,
                  borderColor: "#332518",
                  borderRadius: 10,
                  padding: 14,
                  marginBottom: 10,
                }}
              >
                <Text style={{ fontFamily: SERIF_FONT, color: "#DFB463", fontSize: 14.5, marginBottom: 4 }}>
                  {item.istilah}
                </Text>
                <Text style={{ color: "#D8CCB8", fontSize: 12.5, lineHeight: 19 }}>
                  {item.definisi}
                </Text>
                {item.contoh && (
                  <View
                    style={{
                      marginTop: 8,
                      paddingTop: 8,
                      borderTopWidth: 1,
                      borderTopColor: "#2C1F14",
                    }}
                  >
                    <Text style={{ color: "#C89E55", fontSize: 11.5 }}>
                      Contoh: {item.contoh}
                    </Text>
                  </View>
                )}
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};
