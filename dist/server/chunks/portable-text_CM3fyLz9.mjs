import { z } from "zod";
import sanitizeHtml from "sanitize-html";
// src/lib/content/portable-text.ts
/** A standard Portable Text mark definition (strong/em/link). */
var markSchema = z.object({
	_type: z.literal("span"),
	text: z.string(),
	marks: z.array(z.string()).default([])
});
/** A standard Portable Text mark definition (link-only allowlist). */
var linkMarkDefSchema = z.object({
	_key: z.string().min(1),
	_type: z.literal("link"),
	href: z.string().min(1)
});
/** A standard Portable Text block (one style + inline spans). */
var blockSchema = z.object({
	_type: z.literal("block"),
	style: z.enum([
		"normal",
		"h2",
		"h3"
	]).default("normal"),
	children: z.array(markSchema).min(1),
	markDefs: z.array(linkMarkDefSchema).default([])
});
var heroSchema = z.object({
	_type: z.literal("hero"),
	title: z.string().min(1).max(120),
	lede: z.string().max(500).optional()
});
var imageSchema = z.object({
	_type: z.literal("image"),
	src: z.string().min(1),
	alt: z.string().max(300)
});
/**
* A model URL must be root-relative or https — never protocol-relative (`//`)
* and never another scheme. The viewer is a content-authored tag, so the
* schema is where the fetch origin is decided (not the sanitizer alone).
*/
var SITE_ASSET = /^(?:\/(?!\/)|https:\/\/)/;
/**
* Model3D block — a poster-first 3D product viewer.
*
* `poster` and `alt` are REQUIRED on purpose: the poster IS the no-JS, LCP and
* reduced-data experience, so a block without one would ship an empty box to
* every crawler and to anyone whose runtime never loads. `ar` is opt-in — a
* model that is not AR-ready must not advertise AR to a phone.
*/
var model3dSchema = z.object({
	_type: z.literal("model3d"),
	src: z.string().min(1).max(500).regex(SITE_ASSET, "src must be root-relative or https"),
	poster: z.string().min(1).max(500).regex(SITE_ASSET, "poster must be root-relative or https"),
	alt: z.string().min(1).max(300),
	caption: z.string().max(300).optional(),
	ar: z.boolean().optional()
});
/**
* Gallery block — a bounded image grid. `alt` is required (empty means
* decorative, matching the image block); the query-string-free `SITE_ASSET`
* rule keeps the grid on same-origin or https sources.
*/
var galleryItemSchema = z.object({
	src: z.string().min(1).max(500).regex(SITE_ASSET, "src must be root-relative or https"),
	alt: z.string().max(300),
	caption: z.string().max(300).optional(),
	width: z.number().int().positive().max(2e4).optional(),
	height: z.number().int().positive().max(2e4).optional(),
	srcset: z.string().max(1200).optional(),
	sizes: z.string().max(300).optional()
});
var gallerySchema = z.object({
	_type: z.literal("gallery"),
	/** Portable Text identity — keeps repeated galleries' anchors unique. */
	_key: z.string().min(1).max(120).optional(),
	title: z.string().max(120).optional(),
	caption: z.string().max(300).optional(),
	columns: z.union([
		z.literal(2),
		z.literal(3),
		z.literal(4)
	]).optional(),
	items: z.array(galleryItemSchema).min(1).max(24)
});
/**
* Diagram block (Mermaid) — the source is bounded here; lib/diagram/spec.ts
* detects the diagram type and the block renders a text fallback for a source
* Mermaid cannot parse.
*/
var diagramSchema = z.object({
	_type: z.literal("diagram"),
	_key: z.string().min(1).max(120).optional(),
	kind: z.literal("mermaid").optional(),
	title: z.string().max(120).optional(),
	caption: z.string().max(300).optional(),
	source: z.string().min(1).max(8e3)
});
var productGridSchema = z.object({
	_type: z.literal("productGrid"),
	ids: z.array(z.number().int().positive()).min(1).max(24)
});
var promotionSchema = z.object({
	_type: z.literal("promotion"),
	promotionId: z.number().int().positive()
});
var testimonialSchema = z.object({
	_type: z.literal("testimonial"),
	quote: z.string().min(1).max(600),
	author: z.string().max(120).optional()
});
var faqSchema = z.object({
	_type: z.literal("faq"),
	question: z.string().min(1).max(300),
	answer: z.string().min(1).max(1e3)
});
var statSchema = z.object({
	_type: z.literal("stat"),
	value: z.string().min(1).max(40),
	label: z.string().max(120)
});
/**
* Chart block (nvoos-chart v2 subset) — the data contract is validated at the
* field level; the cross-field shape (values vs series vs data.items) is
* normalized by src/lib/charts/spec.ts, which renders a visible fallback for
* an empty payload. All caps mirror the chart-fence validator.
*/
var chartSchema = z.object({
	_type: z.literal("chart"),
	type: z.enum([
		"bar",
		"column",
		"line",
		"area",
		"pie",
		"donut",
		"sparkline",
		"histogram",
		"lollipop",
		"diverging",
		"dumbbell",
		"slope",
		"waterfall",
		"bullet",
		"heatmap",
		"waffle",
		"dial"
	]).optional(),
	title: z.string().max(120).optional(),
	caption: z.string().max(200).optional(),
	unit: z.string().max(60).optional(),
	labels: z.array(z.string().max(60)).max(40).optional(),
	values: z.array(z.number().finite()).max(120).optional(),
	series: z.array(z.object({
		name: z.string().min(1).max(60),
		values: z.array(z.number().finite()).max(120)
	})).max(12).optional(),
	data: z.object({ items: z.array(z.object({
		label: z.string().min(1).max(60),
		value: z.number().finite().optional(),
		values: z.array(z.number().finite()).max(12).optional()
	})).max(40) }).optional(),
	mode: z.enum([
		"grouped",
		"stacked",
		"100"
	]).optional(),
	direction: z.enum(["horizontal", "vertical"]).optional(),
	sort: z.enum(["asc", "desc"]).optional(),
	table: z.boolean().optional(),
	/** Bullet-chart target line. */
	target: z.number().finite().optional(),
	/** Dial/radial maximum. */
	max: z.number().finite().positive().optional()
});
/**
* Comparison block (Proposal 136 §4.1) — a labelled fact table. The renderer
* emits a real <table> with scoped headers, so this is a row/column contract,
* not free markup. `values` aligns to `columns`.
*/
var comparisonSchema = z.object({
	_type: z.literal("comparison"),
	caption: z.string().max(200).optional(),
	columns: z.array(z.string().min(1).max(80)).min(2).max(6),
	rows: z.array(z.object({
		label: z.string().min(1).max(120),
		values: z.array(z.string().max(200)).min(1).max(6)
	})).min(1).max(20)
});
/** Steps block (136 §4.1) — an ORDERED process; the order is the information. */
var stepsSchema = z.object({
	_type: z.literal("steps"),
	items: z.array(z.object({
		title: z.string().min(1).max(120),
		body: z.string().max(600).optional()
	})).min(2).max(12)
});
/** Team block (136 §4.1) — people and their roles. */
var teamSchema = z.object({
	_type: z.literal("team"),
	people: z.array(z.object({
		name: z.string().min(1).max(80),
		role: z.string().max(80).optional(),
		photo: z.string().min(1).optional()
	})).min(2).max(12)
});
/**
* One Portable Text top-level item — the discriminated union of the
* non-recursive member schemas' output types plus the interface-declared
* tabs member. Equivalent to `z.infer<typeof portableTextItemSchema>` by
* construction (the schema const is annotated against it).
*/
/**
* Calendar block (Proposal 163 Phase 4 subset) — events validated at the field
* level; the month grid is built deterministically in src/lib/calendar/spec.ts.
* `view`/`weekStart` are enums so a typo fails loudly, not silently.
*/
var calendarEventSchema = z.object({
	date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
	endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
	start: z.string().max(8).optional(),
	end: z.string().max(8).optional(),
	title: z.string().min(1).max(120),
	href: z.string().max(500).optional(),
	location: z.string().max(120).optional(),
	status: z.string().max(40).optional()
});
var calendarSchema = z.object({
	_type: z.literal("calendar"),
	title: z.string().max(120).optional(),
	month: z.string().regex(/^\d{4}-\d{2}$/).optional(),
	view: z.enum([
		"agenda",
		"month",
		"both"
	]).optional(),
	weekStart: z.enum(["mon", "sun"]).optional(),
	icsHref: z.string().max(500).optional(),
	/** Opt-in arrow-key grid navigation island (Proposal 186 W8). */
	interactive: z.boolean().optional(),
	events: z.array(calendarEventSchema).max(200)
});
/**
* Size-guide block — a measurement table for apparel/POD PDPs. `columns` are
* the size labels, `rows[].values` aligns to them (the spec normalizer forces
* the table rectangular). Row labels carry the unit (`Chest (cm)`) because a
* unit toggle would need script and this app is zero-JS by default.
*/
var sizeGuideSchema = z.object({
	_type: z.literal("sizeGuide"),
	_key: z.string().min(1).max(120).optional(),
	title: z.string().max(120).optional(),
	columns: z.array(z.string().min(1).max(80)).min(2).max(12),
	rows: z.array(z.object({
		label: z.string().min(1).max(120),
		values: z.array(z.string().max(80)).min(1).max(12)
	})).min(1).max(30),
	note: z.string().max(400).optional(),
	image: z.object({
		src: z.string().min(1).max(500).regex(SITE_ASSET, "src must be root-relative or https"),
		alt: z.string().max(300),
		width: z.number().int().positive().max(2e4).optional(),
		height: z.number().int().positive().max(2e4).optional()
	}).optional()
});
/**
* Booking block — a server-rendered reservation form. `formId` is the
* JetFormBuilder form that carries the NV oOS reservation action; a numeric
* string is the only accepted shape (a slug could silently target another
* form). `maxPartySize` is bounded to the route's own 1..20.
*/
var bookingSchema = z.object({
	_type: z.literal("booking"),
	_key: z.string().min(1).max(120).optional(),
	title: z.string().max(120).optional(),
	intro: z.string().max(300).optional(),
	venue: z.string().max(60).optional(),
	maxPartySize: z.number().int().min(1).max(20).optional(),
	formId: z.union([z.string(), z.number()]).transform((value) => String(value).trim()).refine((value) => /^\d{1,12}$/.test(value), "formId must be the numeric form id").optional()
});
/**
* Tabs custom block schema (108 Phase 1.3) — the adopted WAI-ARIA tabs
* components as a Portable Text type. Tab content is nested Portable Text
* (recursive via z.lazy — declared before portableTextItemSchema,
* resolved lazily).
*/
var tabsSchema = z.object({
	_type: z.literal("tabs"),
	_key: z.string().min(1).max(120).optional(),
	tabs: z.array(z.object({
		title: z.string().min(1).max(120),
		blocks: z.lazy(() => z.array(portableTextItemSchema).min(1).max(20))
	})).min(1).max(6)
});
/** One Portable Text top-level item (standard block or custom type). */
var portableTextItemSchema = z.discriminatedUnion("_type", [blockSchema, ...[
	heroSchema,
	imageSchema,
	gallerySchema,
	diagramSchema,
	model3dSchema,
	productGridSchema,
	promotionSchema,
	testimonialSchema,
	faqSchema,
	statSchema,
	chartSchema,
	calendarSchema,
	comparisonSchema,
	stepsSchema,
	teamSchema,
	sizeGuideSchema,
	bookingSchema,
	tabsSchema
]]);
var portableTextSchema = z.array(portableTextItemSchema).max(100, "a document carries at most 100 blocks");
/**
* Validate a blocks payload — the content_validate gate and the render
* boundary. Unknown types fail loudly with the offending index named;
* link markDefs ride a second-pass scheme check (belt and braces on top of
* the schema — javascript:/data: hrefs are rejected before render). The
* walk recurses into nested content (tabs tab blocks) — every link in the
* tree is checked, not just the top level (108 Phase 1.3).
*/
function parsePortableText(input) {
	const result = portableTextSchema.safeParse(input);
	if (!result.success) {
		const issues = result.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; ");
		throw new Error(`[portable-text] invalid blocks — ${issues}`);
	}
	for (const item of result.data) assertSafeLinks(item);
	return result.data;
}
/** Recurse a parsed item tree, rejecting unsafe link hrefs loudly. */
function assertSafeLinks(item) {
	if (item._type === "block") {
		for (const def of item.markDefs ?? []) if (!isSafeHref(def.href)) throw new Error(`[portable-text] unsafe link href rejected — "${def.href}"`);
		return;
	}
	if (item._type === "tabs") for (const tab of item.tabs) for (const nested of tab.blocks) assertSafeLinks(nested);
}
/**
* Raw-HTML sanitizer (D2) — the ONLY path agent-authored HTML may take.
* Explicit tag/attribute allowlist; scripts, inline handlers and data: URIs
* are stripped. Legacy WP-authored `contentRendered` may bypass this (it is
* trusted upstream content, rendered exactly as today).
*/
var SANITIZE_OPTIONS = {
	allowedTags: [
		"p",
		"br",
		"strong",
		"em",
		"b",
		"i",
		"u",
		"a",
		"ul",
		"ol",
		"li",
		"h2",
		"h3",
		"h4",
		"blockquote",
		"code",
		"pre",
		"img",
		"figure",
		"figcaption"
	],
	allowedAttributes: {
		a: [
			"href",
			"title",
			"rel",
			"target"
		],
		img: [
			"src",
			"alt",
			"title",
			"width",
			"height"
		],
		code: ["class"]
	},
	allowedSchemes: [
		"http",
		"https",
		"mailto"
	],
	allowedSchemesByTag: { img: ["http", "https"] },
	transformTags: { a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }) }
};
/** Sanitize raw HTML from an agent-authored content field. */
function sanitizeContentHtml(html) {
	return sanitizeHtml(html, SANITIZE_OPTIONS);
}
/** Reject javascript:/data: hrefs in link marks — belts and braces (D3). */
function isSafeHref(href) {
	try {
		const url = new URL(href, "https://invalid.local");
		return url.protocol === "https:" || url.protocol === "http:" || url.protocol === "mailto:";
	} catch {
		return false;
	}
}
export { parsePortableText as n, sanitizeContentHtml as r, isSafeHref as t };
