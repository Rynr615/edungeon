// mobile/components/home/LessonContentView.tsx
import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SubBab, ContohSoal, LatihanFormatif } from "../../types/module";
import { StepExampleCard } from "./StepExampleCard";
import { VideoPlayerCard } from "./VideoPlayerCard";
import { CalloutBox } from "./CalloutBox";
import { FormulaBlock } from "./FormulaBlock";
import { Icon } from "../ui/Icon";
import { COPY } from "../../constants/copy";
import { FontSizeLevel } from "./FontSizeAdjuster";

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
  onCompleteSubBab,
  subBabSelesai,
  fontSizeLevel = "normal",
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});

  const fontStyles = {
    explanation:
      fontSizeLevel === "large"
        ? { fontSize: 23, lineHeight: 38 }
        : fontSizeLevel === "medium"
        ? { fontSize: 19, lineHeight: 32 }
        : { fontSize: 16, lineHeight: 28 },
    pertanyaan:
      fontSizeLevel === "large"
        ? { fontSize: 18, lineHeight: 28 }
        : fontSizeLevel === "medium"
        ? { fontSize: 16, lineHeight: 25 }
        : { fontSize: 14, lineHeight: 22 },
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
        : { fontSize: 12, lineHeight: 18 },
  };

  const handleSelectOption = (latihanId: string, option: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [latihanId]: option }));
  };

  const toggleExplanation = (latihanId: string) => {
    setShowExplanation((prev) => ({ ...prev, [latihanId]: !prev[latihanId] }));
  };

  return (
    <View className="mb-6">
      {/* 1. Ringkasan Rumus Kunci Bab (Jika Ada) */}
      {ringkasanRumus.length > 0 && (
        <View className="mb-4">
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
          <View key={sub.id_sub_bab || sIndex} className="mb-4">
            {/* Tujuan Pembelajaran Khusus Sub-Bab */}
            {sub.tujuan_pembelajaran && (
              <CalloutBox
                type="info"
                title="Tujuan Pembelajaran"
                content={sub.tujuan_pembelajaran}
                fontSizeLevel={fontSizeLevel}
              />
            )}

            {/* Teks Penjelasan Materi (Tipografi Nyaman, Line-Height 1.6x - 1.75x) */}
            <View className="bg-white border border-gray-200 p-5 rounded-2xl mb-4 shadow-xs">
              <Text
                className="text-gray-800 tracking-wide select-text"
                style={fontStyles.explanation}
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
              <View className="mb-2">
                <Text
                  style={{ fontFamily: "DMSans_700Bold" }}
                  className="text-gray-900 text-base mb-3"
                >
                  💡 {COPY.module.reader.stepExampleTitle}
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
              <View className="bg-white border border-gray-200 p-5 rounded-2xl mb-5 shadow-xs">
                <View className="flex-row items-center mb-1">
                  <Icon name="PencilSquareIcon" size={18} color="#0284c7" />
                  <Text
                    style={{ fontFamily: "DMSans_700Bold" }}
                    className="text-gray-900 text-base ml-2"
                  >
                    {COPY.module.reader.practiceTitle}
                  </Text>
                </View>
                <Text className="font-mono text-gray-500 text-xs mb-4">
                  {COPY.module.reader.practiceNote}
                </Text>

                {sub.latihan_formatif.map((lat: LatihanFormatif, lIdx: number) => {
                  const userAnswer = selectedAnswers[lat.id_latihan];
                  const isCorrect = userAnswer === lat.kunci;
                  const isShowExp = showExplanation[lat.id_latihan];

                  return (
                    <View
                      key={lat.id_latihan || lIdx}
                      className="bg-slate-50 border border-gray-200 p-4 rounded-xl mb-4"
                    >
                      <Text
                        className="text-gray-800 font-semibold leading-relaxed mb-3"
                        style={fontStyles.pertanyaan}
                      >
                        {lIdx + 1}. {lat.pertanyaan}
                      </Text>

                      {/* Tombol Opsi Jawaban (Tinggi Minimal 48dp) */}
                      <View className="space-y-2 mb-3">
                        {lat.opsi.map((opt, oIdx) => {
                          const isSelected = userAnswer === opt;
                          return (
                            <TouchableOpacity
                              key={oIdx}
                              activeOpacity={0.7}
                              onPress={() => handleSelectOption(lat.id_latihan, opt)}
                              className={`p-3.5 rounded-xl border flex-row items-center justify-between mb-2 ${
                                isSelected
                                  ? isCorrect
                                    ? "bg-green-50 border-green-500"
                                    : "bg-rose-50 border-rose-400"
                                  : "bg-white border-gray-200"
                              }`}
                            >
                              <Text
                                className={
                                  isSelected
                                    ? "text-gray-900 font-bold"
                                    : "text-gray-700 font-medium"
                                }
                                style={fontStyles.opsi}
                              >
                                {opt}
                              </Text>
                              {isSelected && (
                                <Icon
                                  name={isCorrect ? "CheckCircleIcon" : "XMarkIcon"}
                                  variant="solid"
                                  size={18}
                                  color={isCorrect ? "#16a34a" : "#dc2626"}
                                />
                              )}
                            </TouchableOpacity>
                          );
                        })}
                      </View>

                      {/* Umpan Balik Instan */}
                      {userAnswer && (
                        <View className="pt-2 border-t border-gray-200">
                          <Text
                            className={`font-mono text-xs font-bold mb-2 ${
                              isCorrect ? "text-green-700" : "text-rose-600"
                            }`}
                          >
                            {isCorrect
                              ? `✔ ${COPY.module.reader.correctFeedback}`
                              : `✖ ${COPY.module.reader.incorrectFeedback}`}
                          </Text>

                          {/* Tombol Buka / Tutup Pembahasan */}
                          <TouchableOpacity
                            onPress={() => toggleExplanation(lat.id_latihan)}
                            className="bg-slate-100 px-3 py-2 rounded-lg flex-row items-center self-start border border-gray-200"
                          >
                            <Text className="font-mono text-sky-800 text-xs font-bold">
                              {isShowExp
                                ? COPY.module.reader.hideExplanation
                                : COPY.module.reader.showExplanation}
                            </Text>
                            <Icon
                              name={isShowExp ? "ChevronUpIcon" : "ChevronDownIcon"}
                              size={14}
                              color="#0284c7"
                              className="ml-1"
                            />
                          </TouchableOpacity>

                          {/* Kotak Teks Pembahasan */}
                          {isShowExp && (
                            <View className="bg-white p-3 rounded-xl border border-gray-200 mt-2">
                              <Text
                                className="text-gray-700 leading-relaxed"
                                style={fontStyles.pembahasan}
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
              <View className="bg-green-50 border border-green-300 p-3.5 rounded-2xl flex-row items-center justify-center mb-4">
                <Icon name="CheckCircleIcon" variant="solid" size={18} color="#16a34a" />
                <Text className="font-mono text-green-700 font-bold text-xs ml-2">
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
