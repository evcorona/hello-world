"use client";

import { useEffect, useState } from "react";
import { getHotspotAt } from "@/lib/canvas/worldMap";
import type { HotspotId } from "@/types/world";

interface UseHotspotCollisionOptions {
  tileX: number;
  tileY: number;
}

export function useHotspotCollision({ tileX, tileY }: UseHotspotCollisionOptions) {
  const [activeHotspot, setActiveHotspot] = useState<HotspotId | null>(null);

  useEffect(() => {
    const zone = getHotspotAt(tileX, tileY);
    setActiveHotspot(zone?.id ?? null);
  }, [tileX, tileY]);

  return activeHotspot;
}
