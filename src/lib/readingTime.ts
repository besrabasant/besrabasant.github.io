/**
 * Estimates reading time in minutes from raw Markdown/MDX body text.
 */
export function getReadingTime(body: string | undefined): number {
	if (!body) return 1;
	const text = body
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/<[^>]+>/g, ' ')
		.replace(/[#*_`>\-\[\]()]/g, ' ');
	const words = text.trim().split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.ceil(words / 200));
}
