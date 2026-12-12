import { loadFont as loadTamil } from "@remotion/google-fonts/NotoSerifTamil";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";

export const { fontFamily: TAMIL } = loadTamil("normal", {
  weights: ["500", "700", "900"],
  subsets: ["tamil", "latin"],
});
export const { fontFamily: SANS } = loadJakarta("normal", {
  weights: ["400", "600", "800"],
  subsets: ["latin"],
});

export const C = {
  gold: "#FFD166",
  goldDeep: "#E9A23B",
  brass: "#C98A2B",
  ember: "#FF8C42",
  cream: "#FFF4DC",
  maroon: "#7A1F1F",
  kumkum: "#B3262B",
  night: "#1A0F08",
  wood: "#5A3418",
  woodDark: "#3A200E",
  leaf: "#2F8F3A",
  leafLight: "#58B947",
  oxide: "#8C2F1F",
};
