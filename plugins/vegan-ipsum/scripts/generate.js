#!/usr/bin/env node

const { veganIpsum } = require('vegan-ipsum');

const [units = 'sentences', rawCount = '1'] = process.argv.slice(2);
const parsedCount = Number.parseInt(rawCount, 10);
const count = Number.isNaN(parsedCount) || parsedCount < 1 ? 1 : parsedCount;

if (units !== 'sentences' && units !== 'paragraphs') {
  process.stderr.write(`Unsupported unit: ${units}\n`);
  process.exit(1);
}

process.stdout.write(veganIpsum({ count, units }));
