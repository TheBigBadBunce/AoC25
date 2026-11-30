import _ from "lodash";
import {
  day9task1,
  day9task2,
  getAllRectanglesForCoords,
  getLargestRectangleForRectangles,
  getArea,
  sortRectanglesBySize,
  cellIsTruthy,
  generateEmptyGrid,
  setGridCell,
  getNumbersBetween,
  getCellsBetween,
  fillRectangle,
  drawLoop,
  fillArea,
  rectangleIsTruthy,
} from ".";
import { splitCsv } from "../../utils/data";
import { readRows } from "../../utils/file";
import { getDirectionOfLine, getLargestRectangleForCoords } from "./deprecated";

describe("Day 9", () => {
  test("Given test data, solves task 1", () => {
    const data = splitCsv(readRows("2025/day9/data/test.txt"));
    const result = day9task1(data);
    expect(result).toEqual(50);
  });

  test("Given test data, solves task 2", () => {
    const data = splitCsv(readRows("2025/day9/data/test.txt"));
    const result = day9task2(data, 15, [8, 2]);
    expect(result).toEqual(24);
  });

  test("Draws a circle of tiles from initial coordinates", () => {
    const coords = splitCsv(readRows("2025/day9/data/test.txt"));
    const result = drawLoop({ coords, size: [14, 9] });
    expect(result).toEqual([
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0],
      [0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0, 0],
      [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ]);
  });

  test("Fills a circle of tiles", () => {
    let grid = [
      [1, 1, 1, 1],
      [1, 0, 0, 1],
      [1, 0, 0, 1],
      [1, 1, 1, 1],
    ];
    fillArea(grid, [1, 1]);
    expect(grid).toEqual([
      [1, 1, 1, 1],
      [1, 1, 1, 1],
      [1, 1, 1, 1],
      [1, 1, 1, 1],
    ]);

    grid = [
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0],
      [0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0, 0],
      [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ];
    fillArea(grid, [8, 2]);
    expect(grid).toEqual([
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0],
      [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
      [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
      [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ]);
  });

  test("Fills a rectangle", () => {
    const basicGrid = [
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ];

    let grid = _.cloneDeep(basicGrid);
    fillRectangle({
      grid,
      coords: [
        [1, 1],
        [1, 1],
      ],
    });
    expect(grid).toEqual([
      [0, 0, 0, 0, 0],
      [0, 1, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ]);

    grid = _.cloneDeep(basicGrid);
    fillRectangle({
      grid,
      coords: [
        [1, 1],
        [2, 3],
      ],
    });
    expect(grid).toEqual([
      [0, 0, 0, 0, 0],
      [0, 1, 1, 0, 0],
      [0, 1, 1, 0, 0],
      [0, 1, 1, 0, 0],
      [0, 0, 0, 0, 0],
    ]);

    grid = _.cloneDeep(basicGrid);
    fillRectangle({
      grid,
      coords: [
        [1, 1],
        [0, 0],
      ],
    });
    expect(grid).toEqual([
      [1, 1, 0, 0, 0],
      [1, 1, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ]);

    grid = [
      [0, 0, 0, 0, 0],
      [0, 1, 1, 0, 0],
      [0, 1, 1, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ];
    fillRectangle({
      grid,
      coords: [
        [1, 1],
        [0, 0],
      ],
    });
    expect(grid).toEqual([
      [1, 1, 0, 0, 0],
      [1, 1, 1, 0, 0],
      [0, 1, 1, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ]);
  });

  test("Gets the area of a square", () => {
    expect(
      getArea([
        [1, 1],
        [1, 1],
      ]),
    ).toEqual(1);
    expect(
      getArea([
        [1, 1],
        [1, 3],
      ]),
    ).toEqual(3);
    expect(
      getArea([
        [1, 1],
        [4, 4],
      ]),
    ).toEqual(16);
    expect(
      getArea([
        [1, 1],
        [-1, -1],
      ]),
    ).toEqual(9);
  });

  test("gets the biggest rectangle in an area", () => {
    expect(() => getLargestRectangleForCoords([])).toThrow(Error);
    expect(
      getLargestRectangleForCoords([
        [1, 1],
        [5, 1],
        [3, 4],
      ]),
    ).toEqual([
      [1, 1],
      [3, 4],
    ]);
  });

  test("gets the biggest rectangle in a list of rectangles", () => {
    expect(() => getLargestRectangleForRectangles([])).toThrow(Error);
    expect(
      getLargestRectangleForRectangles([
        [
          [1, 1],
          [5, 1],
        ],
        [
          [1, 1],
          [3, 4],
        ],
        [
          [5, 1],
          [3, 4],
        ],
      ]),
    ).toEqual([
      [1, 1],
      [3, 4],
    ]);
  });

  test("Sorts rectangles by size", () => {
    expect(sortRectanglesBySize([])).toEqual([]);
    expect(
      sortRectanglesBySize([
        [
          [5, 1],
          [2, 4],
        ], // 12
        [
          [1, 1],
          [5, 1],
        ], // 5
        [
          [1, 1],
          [3, 4],
        ], // 15
      ]),
    ).toEqual([
      [
        [5, 1],
        [2, 4],
      ], //15
      [
        [1, 1],
        [3, 4],
      ], // 12
      [
        [1, 1],
        [5, 1],
      ], // 5
    ]);
  });

  test("gets all squares for a set of coordinates", () => {
    expect(
      getAllRectanglesForCoords([
        [1, 1],
        [5, 1],
        [3, 4],
      ]),
    ).toEqual([
      [
        [1, 1],
        [5, 1],
      ],
      [
        [1, 1],
        [3, 4],
      ],
      [
        [5, 1],
        [3, 4],
      ],
    ]);
  });

  test("Checks a cell for truthiness", () => {
    const data = [
      [0, 1, 1],
      [0, 0, 0],
      [1, 1, 1],
    ];
    expect(cellIsTruthy(data, [0, 0])).toEqual(false);
    expect(cellIsTruthy(data, [2, 0])).toEqual(true);
    expect(cellIsTruthy(data, [0, 2])).toEqual(true);
    expect(cellIsTruthy(data, [2, 1])).toEqual(false);
  });

  test("Checks a rectangle for truthiness", () => {
    const grid = [
      [0, 1, 1],
      [1, 1, 0],
      [1, 1, 1],
    ];
    expect(
      rectangleIsTruthy({
        grid,
        coords: [
          [0, 1],
          [1, 2],
        ],
      }),
    ).toEqual(true);
    expect(
      rectangleIsTruthy({
        grid,
        coords: [
          [1, 0],
          [2, 2],
        ],
      }),
    ).toEqual(false);
  });

  test("Generates an enpty grid", () => {
    expect(generateEmptyGrid([1, 1])).toEqual([[0]]);
    expect(generateEmptyGrid([5, 5])).toEqual([
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ]);
    expect(generateEmptyGrid([2, 6])).toEqual([
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
      [0, 0],
    ]);
  });

  test("Sets a grid cell", () => {
    const grid = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ];
    setGridCell({ grid, coord: [1, 1], value: 1 });
    expect(grid).toEqual([
      [0, 0, 0],
      [0, 1, 0],
      [0, 0, 0],
    ]);
    setGridCell({ grid, coord: [2, 1], value: 1 });
    expect(grid).toEqual([
      [0, 0, 0],
      [0, 1, 1],
      [0, 0, 0],
    ]);
  });

  test("Finds a direction between 2 points", () => {
    expect(
      getDirectionOfLine([
        [1, 1],
        [1, 2],
      ]),
    ).toEqual("right");
    expect(
      getDirectionOfLine([
        [1, 1],
        [2, 1],
      ]),
    ).toEqual("down");
    expect(
      getDirectionOfLine([
        [1, 2],
        [1, 1],
      ]),
    ).toEqual("left");
    expect(
      getDirectionOfLine([
        [2, 1],
        [1, 1],
      ]),
    ).toEqual("up");
    expect(() =>
      getDirectionOfLine([
        [1, 1],
        [1, 1],
      ]),
    ).toThrow();
    expect(() =>
      getDirectionOfLine([
        [1, 1],
        [2, 2],
      ]),
    ).toThrow();
  });

  test("Generates array of numbers between values, inclusive", () => {
    expect(getNumbersBetween(1, 1)).toEqual([1]);
    expect(getNumbersBetween(0, 3)).toEqual([0, 1, 2, 3]);
    expect(getNumbersBetween(3, 0)).toEqual(expect.arrayContaining([0, 1, 2, 3]));
    expect(getNumbersBetween(-2, 2)).toEqual([-2, -1, 0, 1, 2]);
  });

  test("Generates array of cells between coordinates, inclusive", () => {
    expect(getCellsBetween([1, 1], [1, 1])).toEqual([[1, 1]]);
    expect(getCellsBetween([1, 1], [2, 3])).toEqual([
      [1, 1],
      [1, 2],
      [1, 3],
      [2, 1],
      [2, 2],
      [2, 3],
    ]);
    expect(getCellsBetween([2, 3], [1, 1])).toEqual([
      [1, 1],
      [1, 2],
      [1, 3],
      [2, 1],
      [2, 2],
      [2, 3],
    ]);
    expect(getCellsBetween([1, 1], [-1, -1])).toEqual([
      [-1, -1],
      [-1, 0],
      [-1, 1],
      [0, -1],
      [0, 0],
      [0, 1],
      [1, -1],
      [1, 0],
      [1, 1],
    ]);
  });
});
