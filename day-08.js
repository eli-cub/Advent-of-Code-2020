// Day 8: Handheld Halting — Advent of Code 2020
// Puzzle: https://adventofcode.com/2020/day/8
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
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
const program = lines.map(line => {
  const [op, arg] = line.split(' ');
  return { op, arg: Number(arg) };
});
// Simulate the program with an instruction pointer and an accumulator.
// flip is the optional index of a single jmp/nop instruction to swap.
function execute(flip = -1) {
  let pointer = 0;
  let accumulator = 0;
  const visited = new Set();
  while (pointer >= 0 && pointer < program.length && !visited.has(pointer)) {
    visited.add(pointer);
    let { op, arg } = program[pointer];
    if (pointer === flip) op = op === 'jmp' ? 'nop' : 'jmp';
    if (op === 'acc') accumulator += arg;
    // jmp changes the pointer by its argument; other operations advance one.
    pointer += op === 'jmp' ? arg : 1;
  }
  // Normal termination means reaching the position immediately after the last instruction.
  return { accumulator, terminated: pointer === program.length };
}
const part1 = execute().accumulator;
let part2 = null;
// Part 2: Try swapping each candidate instruction, resetting state for each run.
for (let i = 0; i < program.length; i++) {
  if (program[i].op === 'acc') continue;
  const result = execute(i);
  if (result.terminated) {
    part2 = result.accumulator;
    break;
  }
}

// Print the two answers separately so they can be checked against the puzzle.
console.log('Part 1:', part1);
console.log('Part 2:', part2);
