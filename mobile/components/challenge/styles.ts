import { Platform, StyleSheet } from "react-native";

const SERIF_FONT = Platform.OS === "ios" ? "Georgia" : "serif";

export const colors = {
  bg: "#18110A",
  ink: "#F5EDE0",
  darkInk: "#18110A",
  panel: "#1E150D",
  panelBorder: "#3D2E1E",
  muted: "#A89578",
  yellow: "#DFB463",
  gold: "#DFB463",
  goldMuted: "#C89E55",
  goldBorder: "#B68E4C",
  option: "#1E150D",
  green: "#2E5E4E",
  red: "#6E2328",
  crimson: "#521B20",
};

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#18110A" },
  content: { padding: 20, gap: 16, paddingBottom: 36 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  panel: {
    backgroundColor: "#1E150D",
    borderWidth: 1,
    borderColor: "#3D2E1E",
    borderRadius: 12,
    padding: 18,
    gap: 8,
  },
  title: {
    fontFamily: SERIF_FONT,
    fontSize: 22,
    color: "#F5EDE0",
    letterSpacing: 1,
  },
  text: {
    fontSize: 14,
    color: "#EFE6D5",
    lineHeight: 21,
  },
  muted: { color: "#A89578", fontSize: 13, lineHeight: 20 },
  label: {
    fontSize: 11,
    color: "#C89E55",
    fontWeight: "600",
    letterSpacing: 1.4,
  },
  button: {
    backgroundColor: "#DFB463",
    borderRadius: 8,
    padding: 15,
    alignItems: "center",
    minHeight: 50,
    justifyContent: "center",
  },
  buttonText: {
    color: "#18110A",
    fontWeight: "700",
    fontSize: 13.5,
    letterSpacing: 1.2,
  },
  error: { color: "#F87171", fontSize: 14, lineHeight: 21 },
  pill: {
    backgroundColor: "#251A10",
    borderWidth: 1,
    borderColor: "#5E482C",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
});
