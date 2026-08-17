export type Locale = "en" | "es";

export type HotspotId =
  | "entrance"
  | "coffee"
  | "whiteboard"
  | "bookshelf"
  | "desk"
  | "mailbox";

export type Direction = "up" | "down" | "left" | "right";

export type AvatarFacing = "left" | "right";

export interface TilePosition {
  x: number;
  y: number;
}

export interface HotspotZone {
  id: HotspotId;
  x: number;
  y: number;
  width: number;
  height: number;
  labelKey: string;
}

export interface AvatarState {
  tileX: number;
  tileY: number;
  facing: AvatarFacing;
}
