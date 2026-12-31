import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { articlePreview } from '../src/lib/articlePreview.mjs';

test('shared links change with article edits and same-name preview replacements', (t) => {
	const dir = mkdtempSync(join(tmpdir(), 'article-preview-'));
	t.after(() => rmSync(dir, { recursive: true, force: true }));
	const site = new URL('https://besrabasant.com');
	const data = { title: 'Aster', heroImage: '/cover.svg', shareImage: '/card.jpg' };
	const render = (body = 'first') => articlePreview({ data, body }, site, dir);
	const file = join(dir, 'card.jpg');
	writeFileSync(file, 'original');
	const initial = render();
	assert.deepEqual(render(), initial);
	assert.match(initial.image, /card\.jpg\?v=[a-f0-9]{12}$/);
	assert.notEqual(render('edited').version, initial.version);
	assert.equal(render('edited').image, initial.image);
	data.title = 'Revised title';
	assert.notEqual(render().version, initial.version);
	const before = render();
	writeFileSync(file, 'replacement');
	assert.notEqual(render().image, before.image);
	assert.notEqual(render().version, before.version);
});
