// mobile/components/home/LessonContentView.tsx
import React, { useState } from "react";
import { View, Text, TouchableOpacity, Platform } from "react-native";
import { SubBab, ContohSoal, LatihanFormatif } from "../../types/module";
import { StepExampleCard } from "./StepExampleCard";
import { VideoPlayerCard } from "./VideoPlayerCard";
import { CalloutBox } from "./CalloutBox";
import { FormulaBlock } from "./FormulaBlock";
import { Icon } from "../ui/Icon";
import { COPY } from "../../constants/copy";
import { FontSizeLevel } from "./FontSizeAdjuster";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

interface LessonContentViewProps {
  subBabList: SubBab[];
  ringkasanRumus?: string[];
  onCompleteSubBab: (subBabId: string) => void;
  subBabSelesai: string[];
  fontSizeLevel?: FontSizeLevel;
}

export const LessonContentView: React.FC<LessonContentViewProps> = ({
  subBabList,
  ringkasanRumus = [],
  subBabSelesai,
  fontSizeLevel = "normal",
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});

  const fontStyles = {
    explanation:
      fontSizeLevel === "large"
        ? { fontSize: 22, lineHeight: 36 }
        : fontSizeLevel === "medium"
        ? { fontSize: 18.5, lineHeight: 30 }
        : { fontSize: 16, lineHeight: 27 },
    pertanyaan:
      fontSizeLevel === "large"
        ? { fontSize: 18, lineHeight: 28 }
        : fontSizeLevel === "medium"
        ? { fontSize: 16, lineHeight: 25 }
        : { fontSize: 14.5, lineHeight: 22 },
    opsi:
      fontSizeLevel === "large"
        ? { fontSize: 18 }
        : fontSizeLevel === "medium"
        ? { fontSize: 16 }
        : { fontSize: 14 },
    pembahasan:
      fontSizeLevel === "large"
        ? { fontSize: 16, lineHeight: 25 }
        : fontSizeLevel === "medium"
        ? { fontSize: 14, lineHeight: 22 }
        : { fontSize: 12.5, lineHeight: 19 },
  };

  const handleSelectOption = (latihanId: string, option: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [latihanId]: option }));
  };

  const toggleExplanation = (latihanId: string) => {
    setShowExplanation((prev) => ({ ...prev, [latihanId]: !prev[latihanId] }));
  };

  return (
    <View style={{ marginBottom: 24 }}>
      {/* 1. Ringkasan Rumus Kunci Bab (Jika Ada) */}
      {ringkasanRumus.length > 0 && (
        <View style={{ marginBottom: 16 }}>
          {ringkasanRumus.map((rumus, rIdx) => (
            <FormulaBlock
              key={rIdx}
              formula={rumus}
              title={`Formula Inti #${rIdx + 1}`}
            />
          ))}
        </View>
      )}

      {/* 2. Render Sub-Bab Aktif */}
      {subBabList.map((sub, sIndex) => {
        const isDone = subBabSelesai.includes(sub.id_sub_bab);

        return (
          <View key={sub.id_sub_bab || sIndex} style={{ marginBottom: 16 }}>
            {/* Tujuan Pembelajaran Khusus Sub-Bab */}
            {sub.tujuan_pembelajaran && (
              <CalloutBox
                type="info"
                title="Tujuan Pembelajaran"
                content={sub.tujuan_pembelajaran}
                fontSizeLevel={fontSizeLevel}
              />
            )}

            {/* Teks Penjelasan Materi (Dark Fantasy Parchment Card) */}
            <View
              style={{
                backgroundColor: "#1E150D",
                borderWidth: 1,
                borderColor: "#5E482C",
                borderRadius: 12,
                padding: 20,
                marginBottom: 16,
              }}
            >
              <Text
                style={{
                  fontFamily: SERIF_FONT,
                  color: "#F5EDE0",
                  fontSize: 20,
                  letterSpacing: 0.8,
                  marginBottom: 14,
                }}
              >
                {sub.judul.toUpperCase()}
              </Text>
              <Text
                selectable
                style={[
                  {
                    fontFamily: SERIF_FONT,
                    color: "#EFE6D5",
                    letterSpacing: 0.2,
                  },
                  fontStyles.explanation,
                ]}
              >
                {sub.teks_penjelasan}
              </Text>
            </View>

            {/* Callout Tips Belajar Otomatis */}
            <CalloutBox
              type="tip"
              content="Pahami konsep dasar sebelum menghafal formula. Uraikan setiap perkalian bertahap untuk mencegah salah hitung!"
              fontSizeLevel={fontSizeLevel}
            />

            {/* Contoh Soal Berlangkah */}
            {sub.contoh_soal && sub.contoh_soal.length > 0 && (
              <View style={{ marginBottom: 8 }}>
                <Text
                  style={{
                    fontFamily: SERIF_FONT,
                    color: "#F5EDE0",
                    fontSize: 16.5,
                    letterSpacing: 0.6,
                    marginBottom: 12,
                  }}
                >
                  {COPY.module.reader.stepExampleTitle}
                </Text>
                {sub.contoh_soal.map((cs: ContohSoal, cIdx: number) => (
                  <StepExampleCard
                    key={cIdx}
                    example={cs}
                    index={cIdx}
                    fontSizeLevel={fontSizeLevel}
                  />
                ))}
              </View>
            )}

            {/* Video Edukasi Terintegrasi */}
            {(sub.video_id || sub.video_url) && (
              <VideoPlayerCard
                title={sub.judul}
                videoId={sub.video_id}
                videoUrl={sub.video_url}
              />
            )}

            {/* Latihan Formatif Mandiri (Bebas Stres, Tanpa Pengurangan HP) */}
            {sub.latihan_formatif && sub.latihan_formatif.length > 0 && (
              <View
                style={{
                  backgroundColor: "#1E150D",
                  borderWidth: 1,
                  borderColor: "#3D2E1E",
                  borderRadius: 12,
                  padding: 18,
                  marginBottom: 18,
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 4 }}>
                  <Icon name="PencilSquareIcon" size={18} color="#DFB463" />
                  <Text
                    style={{
                      fontFamily: SERIF_FONT,
                      color: "#F5EDE0",
                      fontSize: 16,
                      marginLeft: 8,
                    }}
                  >
                    {COPY.module.reader.practiceTitle}
                  </Text>
                </View>
                <Text style={{ color: "#A89578", fontSize: 12, marginBottom: 16 }}>
                  {COPY.module.reader.practiceNote}
                </Text>

                {sub.latihan_formatif.map((lat: LatihanFormatif, lIdx: number) => {
                  const userAnswer = selectedAnswers[lat.id_latihan];
                  const isCorrect = userAnswer === lat.kunci;
                  const isShowExp = showExplanation[lat.id_latihan];

                  return (
                    <View
                      key={lat.id_latihan || lIdx}
                      style={{
                        backgroundColor: "#160F09",
                        borderWidth: 1,
                        borderColor: "#332518",
                        borderRadius: 10,
                        padding: 15,
                        marginBottom: 14,
                      }}
                    >
                      <Text
                        style={[
                          {
                            color: "#EFE6D5",
                            fontWeight: "600",
                            marginBottom: 12,
                          },
                          fontStyles.pertanyaan,
                        ]}
                      >
                        {lIdx + 1}. {lat.pertanyaan}
                      </Text>

                      {/* Tombol Opsi Jawaban (Tinggi Minimal 48dp) */}
                      <View style={{ marginBottom: 10 }}>
                        {lat.opsi.map((opt, oIdx) => {
                          const isSelected = userAnswer === opt;
                          const borderColor = isSelected
                            ? isCorrect
                              ? "#52B788"
                              : "#F87171"
                            : "#3D2E1E";
                          const bgColor = isSelected
                            ? isCorrect
                              ? "rgba(59, 122, 99, 0.22)"
                              : "rgba(248, 113, 113, 0.16)"
                            : "#1E150D";

                          return (
                            <TouchableOpacity
                              key={oIdx}
                              activeOpacity={0.75}
                              onPress={() => handleSelectOption(lat.id_latihan, opt)}
                              style={{
                                backgroundColor: bgColor,
                                borderWidth: 1,
                                borderColor,
                                borderRadius: 8,
                                paddingHorizontal: 14,
                                paddingVertical: 13,
                                flexDirection: "row",
                                alignItems: "center",
                                justifyContent: "space-between",
                                marginBottom: 8,
                              }}
                            >
                              <Text
                                style={[
                                  {
                                    color: isSelected ? "#F5EDE0" : "#D8CCB8",
                                    fontWeight: isSelected ? "700" : "500",
                                    flex: 1,
                                  },
                                  fontStyles.opsi,
                                ]}
                              >
                                {opt}
                              </Text>
                              {isSelected && (
                                <Icon
                                  name={isCorrect ? "CheckCircleIcon" : "XMarkIcon"}
                                  variant="solid"
                                  size={18}
                                  color={isCorrect ? "#52B788" : "#F87171"}
                                />
                              )}
                            </TouchableOpacity>
                          );
                        })}
                      </View>

                      {/* Umpan Balik Instan */}
                      {userAnswer && (
                        <View
                          style={{
                            paddingTop: 10,
                            borderTopWidth: 1,
                            borderTopColor: "#2C1F14",
                          }}
                        >
                          <Text
                            style={{
                              fontSize: 12,
                              fontWeight: "700",
                              marginBottom: 8,
                              color: isCorrect ? "#52B788" : "#F87171",
                            }}
                          >
                            {isCorrect
                              ? `✔ ${COPY.module.reader.correctFeedback}`
                              : `✖ ${COPY.module.reader.incorrectFeedback}`}
                          </Text>

                          {/* Tombol Buka / Tutup Pembahasan */}
                          <TouchableOpacity
                            onPress={() => toggleExplanation(lat.id_latihan)}
                            activeOpacity={0.8}
                            style={{
                              backgroundColor: "#251A10",
                              borderWidth: 1,
                              borderColor: "#5E482C",
                              paddingHorizontal: 12,
                              paddingVertical: 8,
                              borderRadius: 8,
                              flexDirection: "row",
                              alignItems: "center",
                              alignSelf: "flex-start",
                            }}
                          >
                            <Text style={{ color: "#DFB463", fontSize: 11.5, fontWeight: "700" }}>
                              {isShowExp
                                ? COPY.module.reader.hideExplanation
                                : COPY.module.reader.showExplanation}
                            </Text>
                            <Icon
                              name={isShowExp ? "ChevronUpIcon" : "ChevronDownIcon"}
                              size={14}
                              color="#DFB463"
                            />
                          </TouchableOpacity>

                          {/* Kotak Teks Pembahasan */}
                          {isShowExp && (
                            <View
                              style={{
                                backgroundColor: "#1E150D",
                                borderWidth: 1,
                                borderColor: "#3D2E1E",
                                padding: 12,
                                borderRadius: 8,
                                marginTop: 10,
                              }}
                            >
                              <Text
                                style={[
                                  {
                                    color: "#D8CCB8",
                                  },
                                  fontStyles.pembahasan,
                                ]}
                              >
                                {lat.pembahasan}
                              </Text>
                            </View>
                          )}
                        </View>
                      )}
                    </View>
                  );
                })}
              </View>
            )}

            {/* Badge Konfirmasi Selesai jika Sudah Ditandai */}
            {isDone && (
              <View
                style={{
                  backgroundColor: "rgba(223, 180, 99, 0.12)",
                  borderWidth: 1,
                  borderColor: "#B68E4C",
                  padding: 14,
                  borderRadius: 10,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 12,
                }}
              >
                <Icon name="CheckCircleIcon" variant="solid" size={18} color="#DFB463" />
                <Text style={{ color: "#DFB463", fontWeight: "700", fontSize: 12, marginLeft: 8 }}>
                  {COPY.module.reader.subBabDoneBadge}
                </Text>
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
};
