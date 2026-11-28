// Day 4: Passport Processing — Advent of Code 2020
// Puzzle: https://adventofcode.com/2020/day/4
// AI assistance: implementation and comments drafted with ChatGPT.
// Read the puzzle input from a filename supplied on the command line.
// Node returns a string when the utf8 encoding is specified.
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
// https://nodejs.org/api/process.html#processargv
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
const fs = require('fs');
const input = fs.readFileSync(process.argv[2] || 'input.txt', 'utf8').trim();
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test
// Blank lines separate passports; whitespace separates fields within each passport.
const passports = input.split(/\r?\n\s*\r?\n/).map(block => {
  const fields = {};
  for (const item of block.split(/\s+/)) {
    const [key, value] = item.split(':');
    fields[key] = value;
  }
  return fields;
});
const required = ['byr', 'iyr', 'eyr', 'hgt', 'hcl', 'ecl', 'pid'];
// Part 1: cid is optional, so only check the seven required fields.
function hasFields(passport) {
  return required.every(key => passport[key] !== undefined);
}
// A valid year must have exactly four digits and be within its range.
function validYear(value, min, max) {
  return /^\d{4}$/.test(value) && Number(value) >= min && Number(value) <= max;
}
function validHeight(value) {
  const match = /^(\d+)(cm|in)$/.exec(value);
  if (!match) return false;
  const height = Number(match[1]);
  return match[2] === 'cm' ? height >= 150 && height <= 193 : height >= 59 && height <= 76;
}
let part1 = 0;
let part2 = 0;
for (const passport of passports) {
  if (!hasFields(passport)) continue;
  part1++;
  // Part 2: All required fields must also satisfy the format and range rules.
  if (validYear(passport.byr, 1920, 2002) &&
      validYear(passport.iyr, 2010, 2020) &&
      validYear(passport.eyr, 2020, 2030) &&
      validHeight(passport.hgt) &&
      /^#[0-9a-f]{6}$/.test(passport.hcl) &&
      /^(amb|blu|brn|gry|grn|hzl|oth)$/.test(passport.ecl) &&
      /^\d{9}$/.test(passport.pid)) part2++;
}

// Print the two answers separately so they can be checked against the puzzle.
console.log('Part 1:', part1);
console.log('Part 2:', part2);
