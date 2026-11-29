// mobile/components/home/TableOfContentsSheet.tsx
import React from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ScrollView,
  TouchableWithoutFeedback,
  Platform,
} from "react-native";
import { Icon } from "../ui/Icon";
import { SubBab } from "../../types/module";
import { SubBabStatusIcon } from "./SubBabStatusIcon";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

interface TableOfContentsSheetProps {
  visible: boolean;
  onClose: () => void;
  moduleTitle: string;
  subBabs: SubBab[];
  activeSubBabId: string;
  completedSubBabIds: string[];
  onSelectSubBab: (subBabId: string) => void;
  onOpenFormulaCheatSheet?: () => void;
}

export const TableOfContentsSheet: React.FC<TableOfContentsSheetProps> = ({
  visible,
  onClose,
  moduleTitle,
  subBabs,
  activeSubBabId,
  completedSubBabIds,
  onSelectSubBab,
  onOpenFormulaCheatSheet,
}) => {
  const totalSub = subBabs.length;
  const completedCount = completedSubBabIds.length;
  const progressPercent =
    totalSub > 0 ? Math.round((completedCount / totalSub) * 100) : 0;

  return (
    <Modal
      transparent
      animationType="slide"
      visible={visible}
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.65)", justifyContent: "flex-end" }}>
          <TouchableWithoutFeedback>
            <View
              style={{
                backgroundColor: "#1E150D",
                borderTopWidth: 1.5,
                borderTopColor: "#B68E4C",
                borderTopLeftRadius: 24,
                borderTopRightRadius: 24,
                maxHeight: "80%",
                padding: 20,
                paddingBottom: 32,
              }}
            >
              {/* Drag Handle Bar */}
              <View style={{ alignItems: "center", marginBottom: 14 }}>
                <View
                  style={{
                    width: 44,
                    height: 4,
                    backgroundColor: "#5E482C",
                    borderRadius: 2,
                  }}
                />
              </View>

              {/* Header Sheet */}
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 14,
                }}
              >
                <View style={{ flex: 1, marginRight: 12 }}>
                  <Text
                    style={{
                      color: "#C89E55",
                      fontWeight: "700",
                      fontSize: 10,
                      letterSpacing: 1.8,
                      textTransform: "uppercase",
                    }}
                  >
                    Daftar Isi Modul
                  </Text>
                  <Text
                    style={{
                      fontFamily: SERIF_FONT,
                      color: "#F5EDE0",
                      fontSize: 18,
                      marginTop: 2,
                    }}
                    numberOfLines={1}
                  >
                    {moduleTitle}
                  </Text>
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

              {/* Progress Ringkas */}
              <View
                style={{
                  backgroundColor: "#160F09",
                  borderWidth: 1,
                  borderColor: "#332518",
                  padding: 12,
                  borderRadius: 10,
                  marginBottom: 16,
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginBottom: 6,
                  }}
                >
                  <Text style={{ color: "#A89578", fontSize: 11.5 }}>
                    {completedCount} dari {totalSub} Sub-Bab Tuntas
                  </Text>
                  <Text style={{ color: "#DFB463", fontWeight: "700", fontSize: 11.5 }}>
                    {progressPercent}%
                  </Text>
                </View>
                <View
                  style={{
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: "#2C1F14",
                    overflow: "hidden",
                  }}
                >
                  <View
                    style={{
                      height: "100%",
                      borderRadius: 3,
                      backgroundColor: "#DFB463",
                      width: `${Math.max(4, Math.min(100, progressPercent))}%`,
                    }}
                  />
                </View>
              </View>

              {/* List Sub-Bab Scrollable */}
              <ScrollView style={{ marginBottom: 14 }} showsVerticalScrollIndicator={false}>
                {subBabs.map((sub, idx) => {
                  const isDone = completedSubBabIds.includes(sub.id_sub_bab);
                  const isActive = sub.id_sub_bab === activeSubBabId;
                  const status = isDone
                    ? "selesai"
                    : isActive
                    ? "aktif"
                    : "belum_dibaca";

                  return (
                    <TouchableOpacity
                      key={sub.id_sub_bab || idx}
                      onPress={() => {
                        onSelectSubBab(sub.id_sub_bab);
                        onClose();
                      }}
                      activeOpacity={0.8}
                      style={{
                        backgroundColor: isActive ? "#251A10" : "#160F09",
                        borderWidth: 1,
                        borderColor: isActive ? "#DFB463" : "#332518",
                        borderRadius: 10,
                        padding: 13,
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: 8,
                      }}
                    >
                      <View style={{ flexDirection: "row", alignItems: "center", flex: 1, marginRight: 8 }}>
                        <SubBabStatusIcon status={status} indexNumber={idx + 1} />
                        <View style={{ marginLeft: 12, flex: 1 }}>
                          <Text
                            style={{
                              fontFamily: SERIF_FONT,
                              fontSize: 14,
                              color: isActive ? "#DFB463" : "#F5EDE0",
                            }}
                            numberOfLines={1}
                          >
                            {sub.judul}
                          </Text>
                          <Text style={{ color: "#A89578", fontSize: 11.5, marginTop: 2 }}>
                            ~{sub.estimasi_menit || 8} Menit •{" "}
                            {isDone ? "Selesai" : isActive ? "Sedang Dibaca" : "Belum Dibaca"}
                          </Text>
                        </View>
                      </View>
                      {isActive && <Icon name="PlayIcon" variant="solid" size={14} color="#DFB463" />}
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              {/* Tombol Glosarium di Bagian Bawah Sheet */}
              {onOpenFormulaCheatSheet && (
                <TouchableOpacity
                  onPress={() => {
                    onClose();
                    onOpenFormulaCheatSheet();
                  }}
                  activeOpacity={0.85}
                  style={{
                    backgroundColor: "#251A10",
                    borderWidth: 1,
                    borderColor: "#5E482C",
                    borderRadius: 8,
                    paddingVertical: 12,
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon name="BookOpenIcon" size={16} color="#DFB463" />
                  <Text style={{ color: "#EFE6D5", fontWeight: "700", fontSize: 12, marginLeft: 8 }}>
                    Buka Glosarium Istilah
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};
