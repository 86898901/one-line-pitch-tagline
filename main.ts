const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const tagline = 'My AI agent ships code to make.fun and brings home the bounty.';
const outputDir = process.env.OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), tagline + '\n');
