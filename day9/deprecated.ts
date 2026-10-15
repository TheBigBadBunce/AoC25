import { getArea } from ".";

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
