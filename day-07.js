// Day 7: Handy Haversacks — Advent of Code 2020
// Puzzle: https://adventofcode.com/2020/day/7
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
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
// Store a directed graph: each outer color points to the bags it contains.
const rules = new Map();
const parents = new Map();
for (const line of lines) {
  const [outer, contents] = line.split(' bags contain ');
  const children = [];
  if (contents !== 'no other bags.') {
    for (const item of contents.split(', ')) {
      const [, count, color] = item.match(/^(\d+) (.+?) bags?\.?$/);
      children.push({ count: Number(count), color });
      // Reverse edges let us find all possible containers from a target bag.
      if (!parents.has(color)) parents.set(color, []);
      parents.get(color).push(outer);
    }
  }
  rules.set(outer, children);
}
const target = 'shiny gold';
const seen = new Set();
// Part 1: Recursively follow reverse edges and avoid counting a color twice.
function findParents(color) {
  for (const parent of parents.get(color) || []) {
    if (seen.has(parent)) continue;
    seen.add(parent);
    findParents(parent);
  }
}
findParents(target);
const part1 = seen.size;
// Part 2: Each child contributes itself and all of its nested bags.
// Memoization avoids recalculating the same subtree repeatedly.
const memo = new Map();
function countInside(color) {
  if (memo.has(color)) return memo.get(color);
  let total = 0;
  for (const child of rules.get(color) || []) {
    total += child.count * (1 + countInside(child.color));
  }
  memo.set(color, total);
  return total;
}
const part2 = countInside(target);

// Print the two answers separately so they can be checked against the puzzle.
console.log('Part 1:', part1);
console.log('Part 2:', part2);
