import { writeFileSync, readFileSync, readdirSync } from 'node:fs';
const file = readdirSync('/input')[0];
writeFileSync('/output/' + file.slice(0, -2) + 'out', readFileSync('/input/' + file, 'utf8').replace(/\d+\n|(.)\1*/g, (a, b) => b ? a.length + b : ''));