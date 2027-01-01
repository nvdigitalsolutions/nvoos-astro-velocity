import { t as normalizeSizeGuideSpec } from "./spec_BSAk3T9n.mjs";
// src/lib/size-guide/printful.ts
/** Preference order: garment measurements first (Baymard: shoppers compare
*  to a garment they own), body measurements second, conversions last. */
var TABLE_PREFERENCE = [
	"product_measure",
	"measure_yourself",
	"international"
];
var asRecord = (value) => value && typeof value === "object" && !Array.isArray(value) ? value : null;
/** Unwrap the v2 `{ data }`, v1 `{ result }` or bare payload body. */
function unwrap(payload) {
	const root = asRecord(payload);
	if (!root) return null;
	return asRecord(root.data) ?? asRecord(root.result) ?? root;
}
/** Strip Printful's supplier HTML down to a single plain-text note. */
function printfulText(html) {
	if (typeof html !== "string") return "";
	return html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, "\"").replace(/&#39;|&apos;/gi, "'").replace(/\s+/g, " ").trim();
}
/** `inches` → `in`, `cm` → `cm`, `none` → '' (international tables). */
function unitLabel(unit) {
	if (unit === "cm") return "cm";
	if (unit === "inches") return "in";
	return "";
}
/** One measurement cell: a single value or a min–max range (en dash). */
function measureValue(entry) {
	const record = asRecord(entry);
	if (!record) return "";
	const single = record.value;
	if (typeof single === "string" && single.trim() !== "") return single.trim();
	if (typeof single === "number") return String(single);
	const min = record.min_value;
	const max = record.max_value;
	const minText = typeof min === "string" || typeof min === "number" ? String(min).trim() : "";
	const maxText = typeof max === "string" || typeof max === "number" ? String(max).trim() : "";
	if (minText !== "" && maxText !== "") return `${minText}\u2013${maxText}`;
	return minText || maxText;
}
/** Pick the requested table type, else the first available in preference order. */
function pickTable(tables, preferred) {
	const byType = /* @__PURE__ */ new Map();
	for (const table of tables) {
		const record = asRecord(table);
		if (record && typeof record.type === "string") byType.set(record.type, record);
	}
	if (preferred) return byType.get(preferred) ?? null;
	for (const type of TABLE_PREFERENCE) {
		const table = byType.get(type);
		if (table) return table;
	}
	return null;
}
/**
* Accept either shape a product payload can carry: a raw Printful size-guide
* body (`{ data|result|bare }` with `size_tables`) or an already-authored
* `sizeGuide` block (`columns` + `rows`). Both normalize through the same
* bounds; anything else returns null and the PDP renders no guide.
*/
function resolveSizeGuideBlock(source) {
	const record = asRecord(source);
	if (!record) return null;
	const nested = asRecord(record.data) ?? asRecord(record.result) ?? record;
	if (nested && Array.isArray(nested.size_tables)) return sizeGuideBlockFromPrintful(source);
	const guide = normalizeSizeGuideSpec(source);
	return guide ? {
		_type: "sizeGuide",
		...guide
	} : null;
}
/**
* Map a Printful size-guide payload to a normalized `sizeGuide` block.
*
* @param payload Raw API body (v2 `data`, v1 `result`, or bare size guide).
* @param options Title override and/or forced table type.
* @return Block payload, or null when no table has a usable row.
*/
function sizeGuideBlockFromPrintful(payload, options = {}) {
	const guide = unwrap(payload);
	if (!guide || !Array.isArray(guide.size_tables)) return null;
	const table = pickTable(guide.size_tables, options.type);
	if (!table) return null;
	const unit = unitLabel(table.unit);
	const measurements = Array.isArray(table.measurements) ? table.measurements : [];
	const available = Array.isArray(guide.available_sizes) ? guide.available_sizes.filter((size) => typeof size === "string") : [];
	const columns = [];
	const addColumn = (size) => {
		if (typeof size === "string" && size.trim() !== "" && !columns.includes(size)) columns.push(size);
	};
	for (const size of available) addColumn(size);
	const rows = [];
	const collected = [];
	for (const measurement of measurements) {
		const record = asRecord(measurement);
		if (!record || typeof record.type_label !== "string" || record.type_label.trim() === "") continue;
		const values = Array.isArray(record.values) ? record.values : [];
		const cells = {};
		for (const entry of values) {
			const item = asRecord(entry);
			if (!item || typeof item.size !== "string") continue;
			addColumn(item.size);
			cells[item.size] = measureValue(item);
		}
		const label = unit ? `${record.type_label.trim()} (${unit})` : record.type_label.trim();
		collected.push({
			label,
			cells
		});
	}
	if (collected.length === 0) return null;
	for (const { label, cells } of collected) rows.push({
		label,
		values: columns.map((size) => cells[size] ?? "")
	});
	const note = printfulText(table.description);
	const imageUrl = typeof table.image_url === "string" ? table.image_url : "";
	const imageAlt = printfulText(table.image_description);
	const normalized = normalizeSizeGuideSpec({
		title: options.title ?? "Size guide",
		columns,
		rows,
		note: note || void 0,
		image: imageUrl ? {
			src: imageUrl,
			alt: imageAlt || "Size chart"
		} : void 0
	});
	if (!normalized) return null;
	return {
		_type: "sizeGuide",
		...normalized
	};
}
export { resolveSizeGuideBlock as t };
