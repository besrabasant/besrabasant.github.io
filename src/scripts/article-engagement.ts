type EventName = "article_view" | "article_scroll" | "article_read_complete" | "toc_click" | "article_share";

export function trackArticle() {
	const prose = document.getElementById("article-prose");
	const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
	if (!prose || !canonical) return;

	const title = prose.dataset.title ?? "";
	const minutes = Number(prose.dataset.readingMinutes) || 1;
	const metadata = {
		article_slug: new URL(canonical.href).pathname.replace(/^\/blog\/|\/$/g, ""),
		article_title: title.slice(0, 100),
		article_tags: prose.dataset.tags?.slice(0, 100) ?? "",
		reading_minutes: minutes,
	};
	const win = window as Window & { dataLayer?: Record<string, unknown>[] };
	function send(event: EventName, params: Record<string, number | string> = {}) {
		(win.dataLayer ??= []).push({ event, ...metadata, ...params });
	}
	send("article_view");

	for (const link of document.querySelectorAll<HTMLAnchorElement>("[data-toc-link]")) {
		link.addEventListener("click", () => {
			send("toc_click", { section_id: link.dataset.tocLink?.slice(0, 100) ?? "" });
		});
	}

	const shareURL = new URL(canonical.href);
	if (prose.dataset.shareVersion) shareURL.searchParams.set("v", prose.dataset.shareVersion);
	const share = document.getElementById("article-share")!;
	const copy = document.getElementById("article-copy")!;
	const status = document.getElementById("article-share-status")!;
	if (typeof navigator.share === "function") share.style.removeProperty("display");
	share.addEventListener("click", async () => {
		status.textContent = "";
		try {
			await navigator.share({ title, url: shareURL.href });
			send("article_share", { method: "native" });
		} catch (error) {
			if (!(error instanceof DOMException && error.name === "AbortError")) {
				status.textContent = "Couldn’t share. Try copying the link.";
			}
		}
	});
	copy.style.removeProperty("display");
	copy.addEventListener("click", async () => {
		try {
			await navigator.clipboard.writeText(shareURL.href);
			status.textContent = "Link copied.";
			send("article_share", { method: "copy_link" });
		} catch {
			status.textContent = shareURL.href;
		}
	});

	// Measure the bottom of the viewport against the prose only. Skip the header and footer.
	const milestones = [25, 50, 75, 90];
	let next = 0;
	let visible = false;
	let activeMs = 0;
	let lastSample = performance.now();
	let lastInput = lastSample;
	const idleLimit = 60_000;
	const listeners = new AbortController();
	const options = { passive: true, signal: listeners.signal };
	const focused = () => !document.hidden && document.hasFocus();

	function sample() {
		const now = performance.now();
		if (visible && focused()) {
			activeMs += Math.max(0, Math.min(now, lastInput + idleLimit) - lastSample);
		}
		lastSample = now;
		if (next === milestones.length && activeMs >= minutes * 30_000) {
			listeners.abort();
			clearInterval(timer);
			observer.disconnect();
			send("article_read_complete", { active_seconds: Math.floor(activeMs / 1000) });
		}
	}

	const measure = () => {
		if (listeners.signal.aborted) return;
		sample();
		const { top, bottom, height } = prose.getBoundingClientRect();
		visible = height > 0 && top < innerHeight && bottom > 0;
		if (!focused() || height <= 0 || top >= innerHeight) return;
		const depth = 100 * (innerHeight - top) / height;
		while (next < milestones.length && depth >= milestones[next]) {
			send("article_scroll", { percent_scrolled: milestones[next++] });
		}
	};

	function activity() {
		sample();
		lastInput = lastSample;
	}
	function resume() {
		lastInput = lastSample = performance.now();
		measure();
	}

	const timer = setInterval(sample, 1000);
	const observer = new ResizeObserver(measure);
	observer.observe(prose);
	window.addEventListener("scroll", () => {
		activity();
		measure();
	}, options);
	window.addEventListener("resize", measure, options);
	window.addEventListener("focus", resume, options);
	window.addEventListener("pageshow", resume, options);
	document.addEventListener("visibilitychange", resume, options);
	for (const type of ["keydown", "pointerdown", "touchstart", "wheel"]) {
		document.addEventListener(type, activity, options);
	}
	measure();
}
