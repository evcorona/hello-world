import { canvasColors } from "@/theme";
import { TILE_SIZE } from "./worldMap";
import type { FurnitureType } from "./worldMap";

function px(value: number): number {
  return value;
}

export function drawFurnitureItem(
  ctx: CanvasRenderingContext2D,
  type: FurnitureType,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  const pixelX = x * TILE_SIZE;
  const pixelY = y * TILE_SIZE;
  const pixelW = w * TILE_SIZE;
  const pixelH = h * TILE_SIZE;

  ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
  ctx.fillRect(pixelX + 3, pixelY + pixelH - 5, pixelW - 6, 4);

  switch (type) {
    case "coffee":
      drawCoffeeStation(ctx, pixelX, pixelY, pixelW, pixelH);
      break;
    case "whiteboard":
      drawWhiteboard(ctx, pixelX, pixelY, pixelW, pixelH);
      break;
    case "bookshelf":
      drawBookshelf(ctx, pixelX, pixelY, pixelW, pixelH);
      break;
    case "desk":
      drawDesk(ctx, pixelX, pixelY, pixelW, pixelH);
      break;
    case "entrance":
      drawEntrance(ctx, pixelX, pixelY, pixelW, pixelH);
      break;
    case "mailbox":
      drawMailbox(ctx, pixelX, pixelY, pixelW, pixelH);
      break;
    default:
      ctx.fillStyle = canvasColors.furniture;
      ctx.fillRect(pixelX, pixelY, pixelW, pixelH);
  }
}

function drawCoffeeStation(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  ctx.fillStyle = "#6B5344";
  ctx.fillRect(x + px(4), y + h - px(12), w - px(8), px(10));
  ctx.fillStyle = "#8B6914";
  ctx.fillRect(x + px(10), y + px(14), px(12), px(10));
  ctx.fillStyle = "#F5EFE6";
  ctx.fillRect(x + px(12), y + px(16), px(8), px(4));
  ctx.fillStyle = "#C4845C";
  ctx.fillRect(x + px(22), y + px(18), px(8), px(8));
  ctx.fillStyle = "#FFD97D";
  ctx.fillRect(x + px(24), y + px(16), px(4), px(4));
}

function drawWhiteboard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  ctx.fillStyle = "#5C5348";
  ctx.fillRect(x + px(2), y + px(2), w - px(4), h - px(4));
  ctx.fillStyle = "#E8EDF2";
  ctx.fillRect(x + px(6), y + px(6), w - px(12), h - px(14));
  ctx.fillStyle = "#7CB09A";
  ctx.fillRect(x + px(10), y + px(12), px(28), px(3));
  ctx.fillStyle = "#6B9AC4";
  ctx.fillRect(x + px(10), y + px(20), px(20), px(3));
  ctx.fillStyle = "#FFD97D";
  ctx.fillRect(x + px(10), y + px(28), px(24), px(3));
  ctx.fillStyle = "#E07A5F";
  ctx.fillRect(x + w - px(14), y + px(10), px(6), px(6));
}

function drawBookshelf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  ctx.fillStyle = "#5C4033";
  ctx.fillRect(x + px(4), y + px(4), w - px(8), h - px(6));
  const bookColors = ["#7CB09A", "#6B9AC4", "#FFD97D", "#E07A5F", "#C4845C"];
  for (let row = 0; row < 3; row += 1) {
    ctx.fillStyle = "#3D3429";
    ctx.fillRect(x + px(6), y + px(10 + row * 14), w - px(12), px(2));
    for (let col = 0; col < 3; col += 1) {
      ctx.fillStyle = bookColors[(row + col) % bookColors.length];
      ctx.fillRect(x + px(8 + col * 10), y + px(14 + row * 14), px(7), px(10));
    }
  }
}

function drawDesk(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  ctx.fillStyle = "#6B5344";
  ctx.fillRect(x + px(2), y + h - px(20), w - px(4), px(10));
  ctx.fillStyle = "#4A4035";
  ctx.fillRect(x + px(8), y + h - px(10), px(4), px(8));
  ctx.fillRect(x + w - px(12), y + h - px(10), px(4), px(8));
  ctx.fillStyle = "#2A2520";
  ctx.fillRect(x + px(14), y + px(6), px(36), px(24));
  ctx.fillStyle = "#4A7C72";
  ctx.fillRect(x + px(18), y + px(10), px(28), px(16));
  ctx.fillStyle = "#1E1B2E";
  ctx.fillRect(x + px(22), y + px(14), px(20), px(10));
  ctx.fillStyle = "#5C5348";
  ctx.fillRect(x + px(44), y + px(24), px(10), px(4));
}

function drawEntrance(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  ctx.fillStyle = "#5C4F3D";
  ctx.fillRect(x + px(4), y + px(2), w - px(8), h - px(4));
  ctx.fillStyle = "#3D3429";
  ctx.fillRect(x + px(10), y + px(8), px(20), h - px(12));
  ctx.fillStyle = "#FFD97D";
  ctx.fillRect(x + px(26), y + px(28), px(4), px(4));
  ctx.fillStyle = "#8B7355";
  ctx.fillRect(x + px(6), y + h - px(6), w - px(12), px(4));
}

function drawMailbox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  const boxW = Math.min(px(24), w - px(16));
  const boxH = Math.min(px(22), h - px(16));
  ctx.fillStyle = "#4A7C72";
  ctx.fillRect(x + (w - boxW) / 2, y + px(8), boxW, boxH);
  ctx.fillStyle = "#3A6359";
  ctx.fillRect(x + (w - boxW) / 2 - px(2), y + px(8) + boxH - px(2), boxW + px(4), px(6));
  ctx.fillStyle = "#2A2520";
  ctx.fillRect(x + px(14), y + px(16), px(16), px(10));
  ctx.fillStyle = "#FFD97D";
  ctx.fillRect(x + px(18), y + px(20), px(8), px(3));
}

export function drawZoneMarker(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
  isActive: boolean,
  pulse: number,
): void {
  const pixelX = x * TILE_SIZE;
  const pixelY = y * TILE_SIZE;
  const pixelW = w * TILE_SIZE;

  if (isActive) {
    const alpha = 0.35 + pulse * 0.25;
    ctx.fillStyle = `rgba(124, 176, 154, ${alpha * 0.35})`;
    ctx.fillRect(pixelX, pixelY, pixelW, h * TILE_SIZE);
  }

  ctx.font = "8px monospace";
  ctx.textAlign = "center";
  ctx.fillStyle = isActive ? "#FFD97D" : "rgba(245, 239, 230, 0.75)";
  ctx.fillText(label, pixelX + pixelW / 2, pixelY - 4);
}
