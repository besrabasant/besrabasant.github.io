#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const guidePath = path.join(__dirname, 'comic-style-guide.json');
const guide = JSON.parse(fs.readFileSync(guidePath, 'utf8'));

const args = process.argv.slice(2);
if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
	console.log(`Usage: node scripts/comic-panel-prompt.mjs "<scene description>" [--mood="..."] [--json]`);
	process.exit(0);
}

const jsonMode = args.includes('--json');
const moodArg = args.find((a) => a.startsWith('--mood='));
const mood = moodArg ? moodArg.slice('--mood='.length) : 'cinematic, dramatic, kinetic';
const scene = args.filter((a) => !a.startsWith('--')).join(' ').trim();

if (!scene) {
	console.error('Error: please provide a scene description.');
	process.exit(1);
}

const prompt = [
	`Generate a ${guide.styleName} illustration panel (${guide.aspectRatio}).`,
	`Scene: ${scene}.`,
	`Mood: ${mood}.`,
	`Style: ${guide.artDirection.join(', ')}.`,
	`Constraints: ${guide.constraints.join('; ')}.`,
].join(' ');

if (jsonMode) {
	console.log(JSON.stringify({ style: guide.styleName, aspectRatio: guide.aspectRatio, prompt }, null, 2));
} else {
	console.log(prompt);
}
