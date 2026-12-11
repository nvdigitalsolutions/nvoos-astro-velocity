// src/lib/size-guide/spec.ts
var SITE_ASSET = /^(?:\/(?!\/)|https:\/\/)/;
var MAX_TITLE = 120;
var MAX_COLUMNS = 12;
var MAX_ROWS = 30;
var MAX_LABEL = 120;
var MAX_VALUE = 80;
var MAX_NOTE = 400;
var MAX_ALT = 300;
var MAX_DIMENSION = 2e4;
var asObject = (value) => value && typeof value === "object" && !Array.isArray(value) ? value : null;
var asText = (value, max) => typeof value === "string" && value.trim() !== "" ? value.trim().slice(0, max) : void 0;
function asDimension(value) {
	return typeof value === "number" && Number.isInteger(value) && value > 0 && value <= MAX_DIMENSION ? value : void 0;
}
function asImage(value) {
	const source = asObject(value);
	if (!source || typeof source.alt !== "string") return;
	const src = asText(source.src, 500);
	if (!src || !SITE_ASSET.test(src)) return;
	return {
		src,
		alt: source.alt.trim().slice(0, MAX_ALT),
		width: asDimension(source.width),
		height: asDimension(source.height)
	};
}
/**
* Normalize any accepted payload into a renderable size guide, or null when
* no row survives validation.
*
* `values` is forced to `columns.length`: labels are truncated, missing cells
* become empty strings. A short row is a table where the last cells silently
* belong to the wrong size, so padding is the safe failure.
*/
function normalizeSizeGuideSpec(input) {
	const source = asObject(input);
	if (!source || !Array.isArray(source.columns) || !Array.isArray(source.rows)) return null;
	const columns = source.columns.slice(0, MAX_COLUMNS).map((column) => asText(column, MAX_VALUE)).filter((column) => Boolean(column));
	if (columns.length < 2) return null;
	const rows = [];
	for (const raw of source.rows.slice(0, MAX_ROWS)) {
		const entry = asObject(raw);
		if (!entry) continue;
		const label = asText(entry.label, MAX_LABEL);
		if (!label) continue;
		const rawValues = Array.isArray(entry.values) ? entry.values : [];
		const values = [];
		for (let index = 0; index < columns.length; index += 1) values.push(asText(rawValues[index], MAX_VALUE) ?? "");
		rows.push({
			label,
			values
		});
	}
	if (rows.length === 0) return null;
	return {
		title: asText(source.title, MAX_TITLE) ?? "Size guide",
		columns,
		rows,
		note: asText(source.note, MAX_NOTE),
		image: asImage(source.image)
	};
}
export { normalizeSizeGuideSpec as t };
