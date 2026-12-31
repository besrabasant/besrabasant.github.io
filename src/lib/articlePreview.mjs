import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

function version(value) {
	return createHash('sha256').update(value).digest('hex').slice(0, 12);
}

// Runs at build time. Replacing a local image under its old filename must
// invalidate both the image and the link shared by the reader.
export function articlePreview({ data, body = '' }, site, publicDir = 'public') {
	const source = data.shareImage ?? data.heroImage;
	const image = source && new URL(source, site);
	if (image && image.origin === site.origin) {
		const bytes = readFileSync(join(publicDir, image.pathname));
		image.searchParams.set('v', version(bytes));
	}

	return {
		image: image?.href,
		version: version(JSON.stringify([data, body, image?.href])),
	};
}
