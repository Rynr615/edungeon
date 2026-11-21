// mobile/components/profile/ProfileMenuActions.tsx
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Icon } from "../ui/Icon";

interface ProfileMenuActionsProps {
  onPressEditProfile: () => void;
  onPressLeaderboard: () => void;
  onPressSettings: () => void;
  onPressLogout: () => void;
}

export const ProfileMenuActions: React.FC<ProfileMenuActionsProps> = ({
  onPressEditProfile,
  onPressLeaderboard,
  onPressSettings,
  onPressLogout,
}) => {
  return (
    <View className="mb-8">
      {/* 1. Edit Profile */}
      <TouchableOpacity
        onPress={onPressEditProfile}
        activeOpacity={0.7}
        className="flex-row items-center justify-between py-3 mb-1"
      >
        <View className="flex-row items-center flex-1">
          <View className="w-11 h-11 rounded-full bg-indigo-50 items-center justify-center mr-3.5 border border-indigo-100">
            <Icon name="UserIcon" variant="outline" size={20} color="#6366f1" />
          </View>
          <View className="flex-1">
            <Text className="font-mono font-bold text-sm text-gray-900">Edit profil</Text>
            <Text className="font-mono text-xs text-gray-500 mt-0.5">
              Ubah data diri dan ganti foto profil
            </Text>
          </View>
        </View>

        <Icon name="ChevronRightIcon" variant="outline" size={18} color="#9ca3af" />
      </TouchableOpacity>

      {/* 2. Leaderboard / Papan Peringkat */}
      <TouchableOpacity
        onPress={onPressLeaderboard}
        activeOpacity={0.7}
        className="flex-row items-center justify-between py-3 mb-1"
      >
        <View className="flex-row items-center flex-1">
          <View className="w-11 h-11 rounded-full bg-amber-50 items-center justify-center mr-3.5 border border-amber-200">
            <Icon name="TrophyIcon" variant="solid" size={20} color="#d97706" />
          </View>
          <View className="flex-1">
            <Text className="font-mono font-bold text-sm text-gray-900">Papan peringkat</Text>
            <Text className="font-mono text-xs text-gray-500 mt-0.5">
              Lihat posisi peringkat EXP se-sekolah
            </Text>
          </View>
        </View>

        <Icon name="ChevronRightIcon" variant="outline" size={18} color="#9ca3af" />
      </TouchableOpacity>

      {/* 3. Settings */}
      <TouchableOpacity
        onPress={onPressSettings}
        activeOpacity={0.7}
        className="flex-row items-center justify-between py-3 mb-1"
      >
        <View className="flex-row items-center flex-1">
          <View className="w-11 h-11 rounded-full bg-slate-100 items-center justify-center mr-3.5 border border-slate-200">
            <Icon name="Cog6ToothIcon" variant="solid" size={20} color="#475569" />
          </View>
          <View className="flex-1">
            <Text className="font-mono font-bold text-sm text-gray-900">Pengaturan</Text>
            <Text className="font-mono text-xs text-gray-500 mt-0.5">
              Atur volume audio, BGM, dan SFX game
            </Text>
          </View>
        </View>

        <Icon name="ChevronRightIcon" variant="outline" size={18} color="#9ca3af" />
      </TouchableOpacity>

      {/* 4. Log out */}
      <TouchableOpacity
        onPress={onPressLogout}
        activeOpacity={0.7}
        className="flex-row items-center justify-between py-3"
      >
        <View className="flex-row items-center flex-1">
          <View className="w-11 h-11 rounded-full bg-rose-50 items-center justify-center mr-3.5 border border-rose-100">
            <Icon name="ArrowRightOnRectangleIcon" variant="outline" size={20} color="#e11d48" />
          </View>
          <View className="flex-1">
            <Text className="font-mono font-bold text-sm text-rose-600">Keluar</Text>
            <Text className="font-mono text-xs text-gray-400 mt-0.5">
              Keluar dari sesi akun Anda saat ini
            </Text>
          </View>
        </View>

        <Icon name="ChevronRightIcon" variant="outline" size={18} color="#9ca3af" />
      </TouchableOpacity>
    </View>
  );
};

