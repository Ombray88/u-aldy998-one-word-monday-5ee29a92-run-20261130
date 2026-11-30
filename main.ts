import * as fs from 'fs';
import * as path from 'path';

const word = 'snooze';
if (word.length < 1 || word.length > 16) {
  throw new Error(`Word length ${word.length} out of range (1-16)`);
}

const outputDir = '/output';
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const filePath = path.join(outputDir, 'entry.txt');
fs.writeFileSync(filePath, word, 'utf8');
console.log(`Word character count: ${word.length}`);
