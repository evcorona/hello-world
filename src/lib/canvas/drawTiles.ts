import { canvasColors } from "@/theme";
import { TILE_SIZE } from "./worldMap";

const WALL = 1;
const RUG = 2;

export function drawFloorTile(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  col: number,
  row: number,
): void {
  const isAlt = (col + row) % 2 === 0;
  ctx.fillStyle = isAlt ? canvasColors.floorA : canvasColors.floorB;
  ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);

  ctx.fillStyle = isAlt ? canvasColors.floorB : canvasColors.floorA;
  for (let i = 0; i < 4; i += 1) {
    ctx.fillRect(x + 2 + i * 8, y + TILE_SIZE - 3, 6, 1);
  }

  ctx.fillStyle = "rgba(0, 0, 0, 0.06)";
  ctx.fillRect(x, y + TILE_SIZE - 1, TILE_SIZE, 1);
}

export function drawRugTile(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  col: number,
  row: number,
): void {
  drawFloorTile(ctx, x, y, col, row);

  const isAlt = (col + row) % 2 === 0;
  ctx.fillStyle = isAlt ? canvasColors.rug : canvasColors.rugDark;
  ctx.fillRect(x + 3, y + 3, TILE_SIZE - 6, TILE_SIZE - 6);

  ctx.fillStyle = isAlt ? canvasColors.rugDark : canvasColors.rug;
  ctx.fillRect(x + 6, y + 6, TILE_SIZE - 12, TILE_SIZE - 12);

  const isBorder =
    col === 7 || col === 12 || row === 3 || row === 5;
  if (isBorder) {
    ctx.fillStyle = "rgba(255, 217, 125, 0.45)";
    ctx.fillRect(x + 4, y + 4, TILE_SIZE - 8, 2);
    ctx.fillRect(x + 4, y + TILE_SIZE - 6, TILE_SIZE - 8, 2);
  }
}

export function drawWallTile(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  col: number,
  row: number,
  tileMap: number[][],
): void {
  ctx.fillStyle = canvasColors.wall;
  ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);

  const hasFloorAbove = row > 0 && tileMap[row - 1]?.[col] !== WALL;
  const hasFloorBelow = row < tileMap.length - 1 && tileMap[row + 1]?.[col] !== WALL;
  const hasFloorLeft = col > 0 && tileMap[row]?.[col - 1] !== WALL;
  const hasFloorRight = col < tileMap[row].length - 1 && tileMap[row]?.[col + 1] !== WALL;

  ctx.fillStyle = canvasColors.wallInner;
  if (hasFloorBelow) {
    ctx.fillRect(x, y + TILE_SIZE - 6, TILE_SIZE, 6);
  }
  if (hasFloorAbove) {
    ctx.fillRect(x, y, TILE_SIZE, 4);
  }
  if (hasFloorLeft) {
    ctx.fillRect(x, y, 4, TILE_SIZE);
  }
  if (hasFloorRight) {
    ctx.fillRect(x + TILE_SIZE - 4, y, 4, TILE_SIZE);
  }

  ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
  ctx.fillRect(x + 2, y + 2, TILE_SIZE - 4, 2);

  if ((col + row) % 3 === 0) {
    ctx.fillStyle = canvasColors.wallInner;
    ctx.fillRect(x + 8, y + 10, 6, 4);
    ctx.fillRect(x + 18, y + 20, 6, 4);
  }
}

export function getTileType(tile: number): "wall" | "rug" | "floor" {
  if (tile === WALL) return "wall";
  if (tile === RUG) return "rug";
  return "floor";
}

export { WALL, RUG };
