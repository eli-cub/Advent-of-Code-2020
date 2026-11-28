// Day 6: Custom Customs — Advent of Code 2020
// Puzzle: https://adventofcode.com/2020/day/6
// AI assistance: implementation and comments drafted with ChatGPT.
// Read the puzzle input from a filename supplied on the command line.
// Node returns a string when the utf8 encoding is specified.
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// https://nodejs.org/api/process.html#processargv
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
const fs = require('fs');
const input = fs.readFileSync(process.argv[2] || 'input.txt', 'utf8').trim();
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every
// Separate groups using blank lines, then split each group into people.
const groups = input.split(/\r?\n\s*\r?\n/);
let part1 = 0;
let part2 = 0;
for (const group of groups) {
  const people = group.split(/\r?\n/);
  const answers = new Set();
  // A Set stores each distinct answer only once (the union).
  for (const person of people) {
    for (const letter of person) answers.add(letter);
  }
  part1 += answers.size;
  // Count an answer for Part 2 only if every person supplied it.
  for (const letter of answers) {
    if (people.every(person => person.includes(letter))) part2++;
  }
}

// Print the two answers separately so they can be checked against the puzzle.
console.log('Part 1:', part1);
console.log('Part 2:', part2);
