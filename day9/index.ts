import _ from "lodash";
import { diff } from "../day8";

export const day9task1 = (data: number[][]) => {
  const rectangles = getAllRectanglesForCoords(data);
  const largest = sortRectanglesBySize(rectangles)[0];
  return getArea(largest);
};

export const day9task2 = (data: any) => {};

export const getLargestRectangleForRectangles = (rectangles: number[][][]) => {
  let biggestArea = 0;
  let biggestRectangle = null;
  rectangles.forEach((rectangle) => {
    const area = getArea(rectangle);
    if (area > biggestArea) {
      biggestArea = area;
      biggestRectangle = rectangle;
    }
  });
  if (biggestRectangle === null) {
    throw new Error("No coords found for area");
  }
  return biggestRectangle;
};

export const getAllRectanglesForCoords = (coords: number[][]) => {
  let allSquares: number[][][] = [];
  coords.forEach((coordA, n) => {
    coords.slice(n + 1).forEach((coordB) => {
      allSquares.push([coordA, coordB]);
    });
  });
  return allSquares;
};

export const sortRectanglesBySize = (rectangles: number[][][]) =>
  _.sortBy(rectangles, (rectangle) => -getArea(rectangle));

export const getArea = (coords: number[][]) =>
  (diff(coords[0][0], coords[1][0]) + 1) * (diff(coords[0][1], coords[1][1]) + 1);
