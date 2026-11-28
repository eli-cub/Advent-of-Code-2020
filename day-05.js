// Day 5: Binary Boarding — Advent of Code 2020
// Puzzle: https://adventofcode.com/2020/day/5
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
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
// The row and column together form a ten-bit seat ID. F/L mean zero;
// B/R mean one. Multiplying by two shifts the previous bits left.
const seats = [];
for (const pass of lines) {
  let id = 0;
  for (const character of pass) {
    id = id * 2 + (character === 'B' || character === 'R' ? 1 : 0);
  }
  seats.push(id);
}
// Numeric sorting makes it easy to find both the maximum and an interior gap.
seats.sort((a, b) => a - b);
const part1 = seats[seats.length - 1];
let part2 = null;
for (let i = 1; i < seats.length; i++) {
  // A gap of two means the missing seat has both neighboring IDs present.
  if (seats[i] - seats[i - 1] === 2) {
    part2 = seats[i] - 1;
    break;
  }
}

// Print the two answers separately so they can be checked against the puzzle.
console.log('Part 1:', part1);
console.log('Part 2:', part2);
