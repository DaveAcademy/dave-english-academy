// Reading seed content - Level B1 (20 exercises, 180-300 words each).
// Split across five part files to keep each source file a manageable size;
// this module is the single import point for scripts/generate-reading-seed.mjs.
// See reading-content-a1.mjs header for the data format.

import { READINGS as PART1 } from './reading-content-b1-part1.mjs';
import { READINGS as PART2 } from './reading-content-b1-part2.mjs';
import { READINGS as PART3 } from './reading-content-b1-part3.mjs';
import { READINGS as PART4 } from './reading-content-b1-part4.mjs';
import { READINGS as PART5 } from './reading-content-b1-part5.mjs';

export const LEVEL = 'b1';
export const WORDS = { min: 180, max: 300 };
export const READINGS = [...PART1, ...PART2, ...PART3, ...PART4, ...PART5];
