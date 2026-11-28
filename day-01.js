// Day 1: Report Repair — Advent of Code 2020
// Puzzle: https://adventofcode.com/2020/day/1
// AI assistance: implementation and comments drafted with ChatGPT.
// Read the puzzle input from a filename supplied on the command line.
// Node returns a string when the utf8 encoding is specified.
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// https://nodejs.org/api/process.html#processargv
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
const fs = require('fs');
const input = fs.readFileSync(process.argv[2] || 'input.txt', 'utf8').trim();
// Split the text into lines, accepting both Windows and Unix line endings.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const lines = input.split(/\r?\n/);
// Convert each line to a number before doing arithmetic.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
const numbers = lines.map(Number);
// Part 1: Try pairs of entries. Starting j after i avoids reusing an entry.
let part1 = null;
let part2 = null;
for (let i = 0; i < numbers.length; i++) {
  for (let j = i + 1; j < numbers.length; j++) {
    if (numbers[i] + numbers[j] === 2020) {
      part1 = numbers[i] * numbers[j];
    }
    // Part 2: Add a third, distinct entry and check the same target sum.
    for (let k = j + 1; k < numbers.length; k++) {
      if (numbers[i] + numbers[j] + numbers[k] === 2020) {
        part2 = numbers[i] * numbers[j] * numbers[k];
      }
    }
  }
}

// Print the two answers separately so they can be checked against the puzzle.
console.log('Part 1:', part1);
console.log('Part 2:', part2);
