// Day 10: Adapter Array — Advent of Code 2020
// Puzzle: https://adventofcode.com/2020/day/10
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
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
// Sort numerically and include the outlet (0) and device (highest + 3).
numbers.sort((a, b) => a - b);
const chain = [0, ...numbers, numbers[numbers.length - 1] + 3];
let ones = 0;
let threes = 0;
for (let i = 1; i < chain.length; i++) {
  const difference = chain[i] - chain[i - 1];
  if (difference === 1) ones++;
  if (difference === 3) threes++;
}
const part1 = ones * threes;
// Part 2: Dynamic programming counts paths ending at each adapter.
// The outlet has one way to be reached: the starting state.
const ways = new Map([[0, 1n]]);
for (let i = 1; i < chain.length; i++) {
  const rating = chain[i];
  // The previous adapter must be one, two or three jolts lower.
  // BigInt preserves integer precision even for very large path counts.
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt
  ways.set(rating, (ways.get(rating - 1) || 0n) +
    (ways.get(rating - 2) || 0n) + (ways.get(rating - 3) || 0n));
}
const part2 = ways.get(chain[chain.length - 1]).toString();

// Print the two answers separately so they can be checked against the puzzle.
console.log('Part 1:', part1);
console.log('Part 2:', part2);
