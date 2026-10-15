import {
  day9task1,
  day9task2,
  getAllRectanglesForCoords,
  getLargestRectangleForRectangles,
  getArea,
  sortRectanglesBySize,
} from ".";
import { splitCsv } from "../utils/data";
import { readRows } from "../utils/file";
import { getLargestRectangleForCoords } from "./deprecated";

describe("Day 9", () => {
  test("Given test data, solves task 1", () => {
    const data = splitCsv(readRows("day9/data/test.txt"));
    const result = day9task1(data);
    expect(result).toEqual(50);
  });

  test.skip("Given test data, solves task 2", () => {
    const data = readRows("day9/data/test.txt");
    const result = day9task2(data);
    expect(result).toEqual(undefined);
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
});
