// Day 9: Encoding Error — Advent of Code 2020
// Puzzle: https://adventofcode.com/2020/day/9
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
// The actual puzzle uses 25 previous entries; the published example uses five.
const preamble = Number(process.argv[3] || 25);
let part1 = null;
let invalidIndex = -1;
// Search each sliding window for two different values that sum to the next entry.
for (let i = preamble; i < numbers.length; i++) {
  let valid = false;
  for (let j = i - preamble; j < i && !valid; j++) {
    for (let k = j + 1; k < i; k++) {
      if (numbers[j] !== numbers[k] && numbers[j] + numbers[k] === numbers[i]) {
        valid = true;
        break;
      }
    }
  }
  if (!valid) {
    part1 = numbers[i];
    invalidIndex = i;
    break;
  }
}
let part2 = null;
// Part 2: Find at least two consecutive entries summing to the invalid number.
// Maintain the running sum and min/max values instead of rebuilding each range.
search: for (let start = 0; start < invalidIndex; start++) {
  let sum = 0;
  let min = Infinity;
  let max = -Infinity;
  for (let end = start; end < invalidIndex; end++) {
    const value = numbers[end];
    sum += value;
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/min
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/max
    min = Math.min(min, value);
    max = Math.max(max, value);
    if (end > start && sum === part1) {
      part2 = min + max;
      break search;
    }
  }
}

// Print the two answers separately so they can be checked against the puzzle.
console.log('Part 1:', part1);
console.log('Part 2:', part2);
