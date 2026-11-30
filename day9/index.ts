import _, { fill } from "lodash";
import { diff } from "../day8";

export const day9task1 = (data: number[][]) => {
  const rectangles = getAllRectanglesForCoords(data);
  const largest = sortRectanglesBySize(rectangles)[0];
  return getArea(largest);
};

export const day9task2 = (data: number[][], size: number, startPoint: number[]) => {
  console.log("Creating grid...");
  const grid = drawLoop({ coords: data, size: [size, size] });
  console.log("Filling loop...");
  fillArea(grid, startPoint);
  const rectangles = sortRectanglesBySize(getAllRectanglesForCoords(data));
  for (let i = 0; i < rectangles.length; i++) {
    if (rectangleIsTruthy({ grid, coords: rectangles[i] })) {
      return getArea(rectangles[i]);
    }
  }
  throw new Error("No valid rectangles found");
};

export const drawLoop = ({ coords, size }: { coords: number[][]; size: number[] }) => {
  const grid = generateEmptyGrid(size);
  // Add first coord to end for loop
  const coordsLoop = _.cloneDeep(coords);
  coordsLoop.push(coords[0]);

  // For each pair, fill line
  coordsLoop.forEach((value, index, array) => {
    if (index === 0) {
      return;
    }
    const a = array[index - 1];
    const b = value;

    fillRectangle({ grid, coords: [a, b] });
  });

  return grid;
};

export const fillArea = (grid: number[][], coord: number[]) => {
  if (cellIsTruthy(grid, coord)) return;
  setCellTruthy({ grid, coord });
  fillArea(grid, [coord[0], coord[1] + 1]);
  fillArea(grid, [coord[0] + 1, coord[1]]);
  fillArea(grid, [coord[0], coord[1] - 1]);
  fillArea(grid, [coord[0] - 1, coord[1]]);

  return grid;
};

export const fillRectangle = ({ grid, coords }: { grid: number[][]; coords: number[][] }) => {
  const coordsToFill = getCellsBetween(coords[0], coords[1]);
  coordsToFill.forEach((coord) => {
    setCellTruthy({ grid, coord });
  });
};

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

export const rectangleIsTruthy = ({
  coords,
  grid,
}: {
  coords: number[][];
  grid: number[][];
}) => {
  const cells = getCellsBetween(coords[0], coords[1]);
  return cells.every((cell) => cellIsTruthy(grid, cell));
};

export const cellIsTruthy = (
  data: (boolean | number | null | undefined)[][],
  coord: number[],
) => !!data[coord[1]][coord[0]];

export const setGridCell = <T>({
  grid,
  coord,
  value,
}: {
  grid: T[][];
  coord: number[];
  value: T;
}) => (grid[coord[1]][coord[0]] = value);

const setCellTruthy = ({ grid, coord }: { grid: number[][]; coord: number[] }) => {
  setGridCell({ grid, coord, value: 1 });
};

export const generateEmptyGrid = (size: number[]) => {
  let arr: number[][] = [];
  for (let i = 0; i < size[1]; i++) {
    let row: number[] = [];
    for (let j = 0; j < size[0]; j++) {
      row.push(0);
    }
    arr.push(row);
  }
  return arr;
};

export const getNumbersBetween = (a: number, b: number) => {
  let arr = [];
  if (a <= b) {
    for (let i = a; i <= b; i++) {
      arr.push(i);
    }
  } else {
    for (let i = b; i <= a; i++) {
      arr.push(i);
    }
  }
  return arr;
};

export const getCellsBetween = (a: number[], b: number[]) => {
  const xValues = getNumbersBetween(a[0], b[0]);
  const yValues = getNumbersBetween(a[1], b[1]);
  return xValues.flatMap((x) => yValues.map((y) => [x, y]));
};
