import { getArea } from ".";

const directions = ["up", "down", "left", "right"] as const;
export type Direction4 = (typeof directions)[number];

export const getLargestRectangleForCoords = (coords: number[][]) => {
  let biggestArea = 0;
  let biggestRectangle = null;
  coords.forEach((coordA, n) => {
    coords.slice(n + 1).forEach((coordB) => {
      const area = getArea([coordA, coordB]);
      if (area > biggestArea) {
        biggestArea = area;
        biggestRectangle = [coordA, coordB];
      }
    });
  });
  if (biggestRectangle === null) {
    throw new Error("No coords found for area");
  }
  return biggestRectangle;
};

export const getDirectionOfLine = (coords: number[][]): Direction4 => {
  const [c1, c2] = coords;
  const [c1x, c1y] = c1;
  const [c2x, c2y] = c2;

  if (c1x === c2x && c1y === c2y) {
    // Identical
    throw Error("Coordinates are identical");
  }
  // x coords match
  if (c1x === c2x) {
    if (c1y < c2y) {
      return "right";
    }
    return "left";
  }
  // y coords match
  if (c1y === c2y) {
    if (c1x < c2x) {
      return "down";
    }
    return "up";
  }
  throw Error("Coordinates don't share a row/column");
};
