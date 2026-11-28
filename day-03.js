// Day 3: Toboggan Trajectory — Advent of Code 2020
// Puzzle: https://adventofcode.com/2020/day/3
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
// Count trees for a slope without physically expanding the repeating map.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder
function countTrees(right, down) {
  let x = 0;
  let trees = 0;
  // Begin with the first move, not the starting square.
  for (let y = down; y < lines.length; y += down) {
    x += right;
    // Remainder wraps the horizontal coordinate back into the map.
    if (lines[y][x % lines[y].length] === '#') trees++;
  }
  return trees;
}
const part1 = countTrees(3, 1);
// Part 2: Multiply the counts from all five required slopes.
const slopes = [[1, 1], [3, 1], [5, 1], [7, 1], [1, 2]];
let part2 = 1;
for (const [right, down] of slopes) part2 *= countTrees(right, down);

// Print the two answers separately so they can be checked against the puzzle.
console.log('Part 1:', part1);
console.log('Part 2:', part2);
