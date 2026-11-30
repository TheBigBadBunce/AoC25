import { separateStringGrid, splitCsv } from "../utils/data";
import { readBigString, readRows } from "../utils/file";

const day6 = readRows("2025/day6/data/data.txt");
const day8 = readRows("2025/day8/data/data.txt");
const day9 = readRows("2025/day9/data/data.txt");

export const allData = {
  day1: readRows("2025/day1/data/data.txt"),
  day2: readBigString("2025/day2/data/data.txt"),
  day3: readRows("2025/day3/data/data.txt"),
  day4: readRows("2025/day4/data/data.txt"),
  day5: readRows("2025/day5/data/data.txt"),
  day6: { grid: separateStringGrid(day6), rows: day6 },
  day7: readRows("2025/day7/data/data.txt"),
  day8: splitCsv(day8),
  day9: splitCsv(day9),
};
