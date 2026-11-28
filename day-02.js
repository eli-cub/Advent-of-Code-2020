// Day 2: Password Philosophy — Advent of Code 2020
// Puzzle: https://adventofcode.com/2020/day/2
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
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/match
let part1 = 0;
let part2 = 0;
for (const line of lines) {
  // Capture the two limits, policy letter and password from each row.
  const [, low, high, letter, password] = line.match(/^(\d+)-(\d+) ([a-z]): (.+)$/);
  const a = Number(low);
  const b = Number(high);
  // Part 1: Count the policy letter and check the inclusive frequency range.
  let count = 0;
  for (const character of password) {
    if (character === letter) count++;
  }
  if (count >= a && count <= b) part1++;
  // Part 2: The numbers now identify positions, starting at one.
  // JavaScript indexes start at zero. Exactly one position must match.
  const first = password[a - 1] === letter;
  const second = password[b - 1] === letter;
  if (first !== second) part2++;
}

// Print the two answers separately so they can be checked against the puzzle.
console.log('Part 1:', part1);
console.log('Part 2:', part2);
