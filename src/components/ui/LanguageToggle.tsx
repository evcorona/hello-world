"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { PixelButton } from "./PixelButton";

interface LanguageToggleProps {
  variant?: "world" | "classic";
}

export function LanguageToggle({ variant = "world" }: LanguageToggleProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const nextLocale = locale === "en" ? "es" : "en";

  const handleToggle = () => {
    const segments = pathname.split("/");
    segments[1] = nextLocale;
    router.push(segments.join("/") || `/${nextLocale}`);
  };

  return (
    <PixelButton
      variant={variant === "classic" ? "classic" : "secondary"}
      onClick={handleToggle}
      aria-label={`Switch language to ${nextLocale}`}
      lang={nextLocale}
    >
      {nextLocale.toUpperCase()}
    </PixelButton>
  );
}
