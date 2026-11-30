import { readBigString, readCsvArray, readNumberArray, readRows } from "./file";

export const range = (n: number): number[] => [...Array(n).keys()];

export const separateDataBlocks = (data: string[]) => {
  const dataBlocks: string[][] = [];

  let dataBlock: string[] = [];
  data.forEach((row) => {
    if (row === "") {
      dataBlocks.push(dataBlock);
      dataBlock = [];
    } else {
      dataBlock.push(row);
    }
  });
  // May cause issues if last line is empty
  dataBlocks.push(dataBlock);

  return dataBlocks;
};

export const separateStringGrid = (data: string[], separator: string = " ") => {
  return data.map((row) => row.split(separator).filter((cell) => cell !== ""));
};

export const splitCsv = (data: string[]) =>
  data.filter((row) => !!row).map((row) => row.split(",").map((datum) => parseInt(datum)));
