#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const guidePath = path.join(__dirname, 'comic-style-guide.json');
const guide = JSON.parse(fs.readFileSync(guidePath, 'utf8'));

const args = process.argv.slice(2);
if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
	console.log(`Usage:
  node scripts/comic-panel-prompt.mjs "<scene description>" [options]
  node scripts/comic-panel-prompt.mjs --validate

Options:
  --mood="..."         Atmosphere/mood (default: "quiet, everyday, cinematic")
  --expression="..."   Character facial expression/pose cue
  --panel=<n>          Panel number label for metadata
  --no-character       Omit the canonical character lock
  --no-bike            Omit the canonical motorbike lock
  --validate           Verify reference character+bike image and public/comic/panel-*.jpg assets
  --json               Output structured JSON including referenceImage path`);
	process.exit(0);
}

if (args.includes('--validate')) {
	const refs = [...new Set([guide.character.referenceImage, guide.bike.referenceImage, ...guide.styleReferences])];
	const refExists = refs.every((ref) => {
		const refAbs = path.join(rootDir, ref);
		return fs.existsSync(refAbs) && fs.statSync(refAbs).size > 0;
	});
	const comicDir = path.join(rootDir, 'public', 'comic');
	const panels = fs.existsSync(comicDir)
		? fs.readdirSync(comicDir).filter((f) => /^panel-\d+\.(jpg|jpeg|png|webp)$/i.test(f)).sort()
		: [];

	console.log(`Style: ${guide.styleName} (${guide.aspectRatio})`);
	console.log(`Reference Images (${refs.join(', ')}): ${refExists ? 'OK' : 'MISSING'}`);
	console.log(`Comic Panels Found (${panels.length}): ${panels.join(', ') || 'none'}`);

	if (!refExists || panels.length === 0) {
		process.exit(1);
	}
	process.exit(0);
}

const jsonMode = args.includes('--json');
const includeCharacter = !args.includes('--no-character');
const includeBike = !args.includes('--no-bike');
const moodArg = args.find((a) => a.startsWith('--mood='));
const expressionArg = args.find((a) => a.startsWith('--expression='));
const panelArg = args.find((a) => a.startsWith('--panel='));

const mood = moodArg ? moodArg.slice('--mood='.length) : 'quiet, everyday, cinematic';
const expression = expressionArg ? expressionArg.slice('--expression='.length) : 'absorbed in the task, relaxed';
const panelNumber = panelArg ? Number(panelArg.slice('--panel='.length)) : null;
const scene = args.filter((a) => !a.startsWith('--')).join(' ').trim();

if (!scene) {
	console.error('Error: please provide a scene description or --validate.');
	process.exit(1);
}

const parts = [
	`Generate a ${guide.styleName} frame (${guide.aspectRatio})${panelNumber ? ` for Panel ${panelNumber}` : ''}.`,
];

if (includeCharacter) {
	parts.push(
		`Character Consistency Lock (match attached reference ${guide.character.referenceImage}): ${guide.character.appearance}, wearing ${guide.character.wardrobe}. Expression/Pose: ${expression}.`
	);
}

if (includeBike) {
	parts.push(
		`Bike Consistency Lock (match attached reference ${guide.bike.referenceImage}): ${guide.bike.appearance}.`
	);
}

parts.push(
	`Scene: ${scene}.`,
	`Mood: ${mood}.`,
	`Match the rendering of the attached style frames (${guide.styleReferences.join(', ')}) without copying their locations.`,
	`Style: ${guide.artDirection.join(', ')}.`,
	`Constraints: ${guide.constraints.join('; ')}.`
);

const prompt = parts.join(' ');

if (jsonMode) {
	console.log(
		JSON.stringify(
			{
				panel: panelNumber,
				style: guide.styleName,
				aspectRatio: guide.aspectRatio,
				referenceImage: includeCharacter || includeBike ? guide.character.referenceImage : null,
				styleReferences: guide.styleReferences,
				prompt,
			},
			null,
			2
		)
	);
} else {
	console.log(prompt);
}
