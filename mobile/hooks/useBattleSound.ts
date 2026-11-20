import { useCallback, useEffect } from "react";
import { useAudioPlayer } from "expo-audio";
import { useAudio } from "../context/AudioContext";

const cues = {
  enter: require("../assets/challenge/audio/doorOpen_1.wav"),
  correct: require("../assets/challenge/audio/confirmation_001.wav"),
  wrong: require("../assets/challenge/audio/error_001.wav"),
  shield: require("../assets/challenge/audio/metalClick.wav"),
  skill: require("../assets/challenge/audio/select_001.wav"),
  draft: require("../assets/challenge/audio/bookOpen.wav"),
  choose: require("../assets/challenge/audio/bookFlip1.wav"),
};

export function useBattleSound() {
  const player = useAudioPlayer();
  const { audioEnabled, volume } = useAudio();
  useEffect(() => {
    // Expo exposes native mixer volume through this writable player property.
    // eslint-disable-next-line react-hooks/immutability
    player.volume = audioEnabled ? volume : 0;
  }, [player, audioEnabled, volume]);

  return useCallback((cue: keyof typeof cues) => {
    if (!audioEnabled || volume <= 0) return;
    player.replace(cues[cue]);
    player.play();
  }, [player, audioEnabled, volume]);
}
