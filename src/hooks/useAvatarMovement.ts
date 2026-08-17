"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { AvatarFacing, AvatarState, Direction, HotspotId, TilePosition } from "@/types/world";
import { AVATAR_PACE } from "@/lib/canvas/avatarConfig";
import { findPath } from "@/lib/canvas/pathfinding";
import { getHotspotById, getHotspotCenter, isWalkable, SPAWN_POSITION } from "@/lib/canvas/worldMap";
import { useReducedMotion } from "./useReducedMotion";

const MOVE_KEYS: Record<string, Direction> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  w: "up",
  W: "up",
  s: "down",
  S: "down",
  a: "left",
  A: "left",
  d: "right",
  D: "right",
};

const DIRECTION_DELTA: Record<Direction, TilePosition> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

function getFacing(direction: Direction, current: AvatarFacing): AvatarFacing {
  if (direction === "left") return "left";
  if (direction === "right") return "right";
  return current;
}

function getFacingTowards(fromX: number, toX: number, current: AvatarFacing): AvatarFacing {
  if (toX === fromX) return current;
  return toX > fromX ? "right" : "left";
}

export function useAvatarMovement() {
  const [avatar, setAvatar] = useState<AvatarState>({
    tileX: SPAWN_POSITION.x,
    tileY: SPAWN_POSITION.y,
    facing: "right",
  });
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [isAutoWalking, setIsAutoWalking] = useState(false);
  /* Set while a panel is open, so arrow keys scoped to the modal never steer the
     avatar behind it. */
  const [isInputLocked, setInputLocked] = useState(false);
  const pathRef = useRef<TilePosition[]>([]);
  const positionRef = useRef<TilePosition>({ x: SPAWN_POSITION.x, y: SPAWN_POSITION.y });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    positionRef.current = { x: avatar.tileX, y: avatar.tileY };
  }, [avatar.tileX, avatar.tileY]);

  const cancelAutoWalk = useCallback(() => {
    pathRef.current = [];
    setIsAutoWalking(false);
  }, []);

  const move = useCallback(
    (direction: Direction) => {
      cancelAutoWalk();

      setAvatar((current) => {
        const delta = DIRECTION_DELTA[direction];
        const nextX = current.tileX + delta.x;
        const nextY = current.tileY + delta.y;
        const facing = getFacing(direction, current.facing);

        if (!isWalkable(nextX, nextY)) {
          return { ...current, facing };
        }

        return { tileX: nextX, tileY: nextY, facing };
      });
    },
    [cancelAutoWalk],
  );

  /** Routes the avatar around walls instead of sliding straight through them. */
  const walkTo = useCallback((target: TilePosition) => {
    const path = findPath(positionRef.current, target);
    if (path.length === 0) return;

    pathRef.current = path;
    setIsAutoWalking(true);
  }, []);

  const goToHotspot = useCallback(
    (hotspotId: HotspotId) => {
      const zone = getHotspotById(hotspotId);
      if (!zone) return;

      walkTo(getHotspotCenter(zone));
    },
    [walkTo],
  );

  useEffect(() => {
    if (!isAutoWalking) return undefined;

    if (reducedMotion) {
      const destination = pathRef.current[pathRef.current.length - 1];
      pathRef.current = [];
      setIsAutoWalking(false);

      if (destination) {
        setAvatar((current) => ({
          tileX: destination.x,
          tileY: destination.y,
          facing: getFacingTowards(current.tileX, destination.x, current.facing),
        }));
      }

      return undefined;
    }

    const advance = () => {
      const next = pathRef.current.shift();

      if (!next) {
        setIsAutoWalking(false);
        return;
      }

      setAvatar((current) => ({
        tileX: next.x,
        tileY: next.y,
        facing: getFacingTowards(current.tileX, next.x, current.facing),
      }));
    };

    advance();
    const interval = window.setInterval(advance, AVATAR_PACE.pathStepMs);
    return () => window.clearInterval(interval);
  }, [isAutoWalking, reducedMotion]);

  useEffect(() => {
    if (isInputLocked) {
      setPressedKeys(new Set());
      cancelAutoWalk();
      return undefined;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      const direction = MOVE_KEYS[event.key];
      if (!direction) return;

      event.preventDefault();
      setPressedKeys((keys) => new Set(keys).add(event.key));
      move(direction);
    };

    const onKeyUp = (event: KeyboardEvent) => {
      setPressedKeys((keys) => {
        const next = new Set(keys);
        next.delete(event.key);
        return next;
      });
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [move, isInputLocked, cancelAutoWalk]);

  useEffect(() => {
    if (pressedKeys.size === 0) return undefined;

    const interval = window.setInterval(() => {
      const activeKey = Array.from(pressedKeys).find((key) => MOVE_KEYS[key]);
      const direction = activeKey ? MOVE_KEYS[activeKey] : undefined;
      if (direction) move(direction);
    }, AVATAR_PACE.keyRepeatMs);

    return () => window.clearInterval(interval);
  }, [pressedKeys, move]);

  return { ...avatar, move, walkTo, goToHotspot, isAutoWalking, setInputLocked };
}
