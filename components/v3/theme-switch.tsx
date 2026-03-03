"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="flex h-9 w-[72px] items-center rounded-full bg-[hsl(var(--v3-surface))] p-0.5" />
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative flex h-9 w-[72px] items-center rounded-full p-1 transition-colors duration-300 bg-[hsl(var(--v3-surface))]"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <motion.span
        className="absolute h-7 w-7 rounded-full bg-white shadow-sm dark:bg-[#2D96FF]"
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        style={{ left: isDark ? 38 : 4 }}
      />
      <Sun className="relative z-10 ml-1 h-4 w-4 text-amber-500 transition-opacity duration-300 dark:text-white/40" />
      <Moon className="relative z-10 ml-3 h-4 w-4 text-gray-300 transition-opacity duration-300 dark:text-white" />
    </button>
  );
}
