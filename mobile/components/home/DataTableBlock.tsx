// mobile/components/home/DataTableBlock.tsx
import React from "react";
import { View, Text, ScrollView } from "react-native";

interface DataTableBlockProps {
  title?: string;
  headers: string[];
  rows: string[][];
  className?: string;
}

export const DataTableBlock: React.FC<DataTableBlockProps> = ({
  title,
  headers,
  rows,
  className = "",
}) => {
  return (
    <View
      className={`bg-white border border-gray-200 rounded-2xl p-4 mb-4 shadow-xs ${className}`}
    >
      {title && (
        <Text
          style={{ fontFamily: "DMSans_700Bold" }}
          className="text-gray-900 font-bold text-sm mb-3"
        >
          {title}
        </Text>
      )}

      {/* Kontainer Tabel dengan Scroll Horizontal Mandiri */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        nestedScrollEnabled={true}
      >
        <View className="rounded-xl overflow-hidden border border-gray-200">
          {/* Header Baris */}
          <View className="flex-row bg-slate-100 py-2.5 px-3 border-b border-gray-200">
            {headers.map((header, idx) => (
              <View key={idx} className="min-w-[100px] px-2">
                <Text className="font-mono text-sky-800 font-bold text-xs">
                  {header}
                </Text>
              </View>
            ))}
          </View>

          {/* Baris Data */}
          {rows.map((row, rIdx) => (
            <View
              key={rIdx}
              className={`flex-row py-2.5 px-3 border-b border-gray-200/60 ${
                rIdx % 2 === 1 ? "bg-slate-50" : "bg-white"
              }`}
            >
              {row.map((cell, cIdx) => (
                <View key={cIdx} className="min-w-[100px] px-2">
                  <Text className="text-gray-800 text-xs font-mono">{cell}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};
