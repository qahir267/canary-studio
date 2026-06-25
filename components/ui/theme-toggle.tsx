"use client";

import { useTheme } from "@/components/ui/theme-provider";
import { Button } from "@/components/ui/button";
import { MoonStar, SunMedium, Waves } from "lucide-react";

const themeIcons = {
  dark: MoonStar,
  graphite: Waves,
  midnight: SunMedium,
};

export function ThemeToggle() {
  const { theme, cycleTheme } = useTheme();
  const Icon = themeIcons[theme];

  return (
    <Button variant="secondary" size="md" className="h-11 w-11 rounded-2xl px-0" onClick={cycleTheme}>
      <Icon className="h-4 w-4" />
    </Button>
  );
}
