import { isWalkable, MAP_COLS, MAP_ROWS } from "./worldMap";
import type { TilePosition } from "@/types/world";

const NEIGHBOR_DELTAS: TilePosition[] = [
  { x: 0, y: -1 },
  { x: 0, y: 1 },
  { x: -1, y: 0 },
  { x: 1, y: 0 },
];

function toKey(tile: TilePosition): number {
  return tile.y * MAP_COLS + tile.x;
}

/**
 * Breadth-first search across walkable tiles. The grid is tiny (20×14) and
 * unweighted, so BFS already yields the shortest route without the overhead of
 * A*. Returns the tiles to step through, excluding the origin, or an empty array
 * when the target is unreachable.
 */
export function findPath(from: TilePosition, to: TilePosition): TilePosition[] {
  if (from.x === to.x && from.y === to.y) return [];
  if (!isWalkable(to.x, to.y)) return [];

  const cameFrom = new Map<number, TilePosition | null>([[toKey(from), null]]);
  const queue: TilePosition[] = [from];
  let head = 0;

  while (head < queue.length) {
    const current = queue[head];
    head += 1;

    if (current.x === to.x && current.y === to.y) {
      const path: TilePosition[] = [];
      let node: TilePosition | null | undefined = current;

      while (node && !(node.x === from.x && node.y === from.y)) {
        path.unshift(node);
        node = cameFrom.get(toKey(node));
      }

      return path;
    }

    for (const delta of NEIGHBOR_DELTAS) {
      const next = { x: current.x + delta.x, y: current.y + delta.y };

      if (next.x < 0 || next.y < 0 || next.x >= MAP_COLS || next.y >= MAP_ROWS) continue;
      if (!isWalkable(next.x, next.y)) continue;
      if (cameFrom.has(toKey(next))) continue;

      cameFrom.set(toKey(next), current);
      queue.push(next);
    }
  }

  return [];
}
