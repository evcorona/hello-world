"use client";

import { useTranslations } from "next-intl";
import { componentStyles } from "@/theme";
import { cn } from "@/lib/utils";
import type { Direction } from "@/types/world";

interface TouchControlsProps {
  onMove: (direction: Direction) => void;
}

const DIRECTIONS: Array<{ dir: Direction; glyph: string; className: string }> = [
  { dir: "up", glyph: "↑", className: "col-start-2 row-start-1" },
  { dir: "left", glyph: "←", className: "col-start-1 row-start-2" },
  { dir: "down", glyph: "↓", className: "col-start-2 row-start-3" },
  { dir: "right", glyph: "→", className: "col-start-3 row-start-2" },
];

export function TouchControls({ onMove }: TouchControlsProps) {
  const t = useTranslations("controls");
  const { pixelChip } = componentStyles;

  return (
    <div
      className="grid grid-cols-3 grid-rows-3 gap-1 md:hidden"
      role="group"
      aria-label={t("moveHint")}
    >
      {DIRECTIONS.map(({ dir, glyph, className }) => (
        <button
          key={dir}
          type="button"
          aria-label={t(`directions.${dir}`)}
          onPointerDown={(event) => {
            event.preventDefault();
            onMove(dir);
          }}
          className={cn(
            pixelChip.base,
            pixelChip.interactive,
            "flex h-12 w-12 items-center justify-center text-lg select-none touch-manipulation",
            "active:bg-ui-dialogAccent/30 active:border-ui-dialogTitle",
            className,
          )}
        >
          {glyph}
        </button>
      ))}
    </div>
  );
}
