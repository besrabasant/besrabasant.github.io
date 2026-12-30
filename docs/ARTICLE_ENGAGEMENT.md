# Article engagement

Blog posts push events to the existing Google Tag Manager data layer. The site does not send a second GA4 page view. The current Google tag handles page views and enhanced measurement independently.

## Event contract

Every event includes `article_slug` (from the canonical path), `article_title`, `article_tags` (comma-separated), and `reading_minutes` (the estimate shown in the header). The title, tags and section ID are limited to 100 characters. The custom payload excludes query strings, fragments, clipboard contents and selected share destinations.

| Event | Additional fields | When |
| --- | --- | --- |
| `article_view` | — | Once when the article script starts |
| `article_scroll` | `percent_scrolled` | Once per 25, 50, 75 and 90% threshold |
| `article_read_complete` | `active_seconds` | Once after reaching 90% and accumulating half the estimated reading time |
| `toc_click` | `section_id` | Each click or keyboard activation of a table of contents link |
| `article_share` | `method` | After the native share promise resolves (`native`) or clipboard write succeeds (`copy_link`) |

Depth measures the bottom of the viewport relative to the prose. Short posts can cross thresholds on load. A jump counts all thresholds crossed. Counts reset on a fresh page load.

Reading completion is an estimate. Time counts while the article intersects a focused, visible viewport, for up to 60 seconds after entry, focus or the latest interaction. Scrolling, wheel, touch, keyboard and pointer presses resume activity. A 32-minute post requires 16 active minutes. A successful share action does not prove anyone received the link.

## Enable forwarding in GTM

1. In container `GTM-TC3L2Q6H`, keep the existing Google tag. Create Data Layer Variables for the field names above, including the event-specific fields.
2. Use the GA4 Event tag type with measurement ID `G-K0R82SNEZF`. Create one tag per event with a Custom Event trigger matching its exact name. Set each GA4 event name to that same name.
3. Map the four common parameters on all five tags. Add only the additional fields listed for each event. This keeps previous data layer values from leaking into later events. Follow the site's consent settings.
4. In Preview, verify one GA4 event per matching data layer push. Confirm the parameters in DebugView before publishing. Keep the automatic `scroll` event separate from `article_scroll` in reports.
5. Register event-scoped custom dimensions in GA4 for fields needed in reports, such as `article_slug`, `method` and `section_id`. Use the ratio of completions to article views for estimated completion rate.

## Review checklist

- Open a long post with a query string. Verify one article view, then jump to the end and back. Check for four unique milestones and no immediate completion.
- Leave the tab hidden or unfocused. Check that time away does not qualify a read. Resume active reading and verify a single completion after the threshold.
- Activate a contents link. Verify the section slug and that the browser still follows the anchor.
- Copy the link and check the canonical URL. Cancel a native share or deny clipboard permission and verify no success event. On browsers without native sharing, only Copy link appears.
- Visit the blog index and verify no article events.
