import { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";
// troca de temas
export const useTheme = () => useContext(ThemeContext);
