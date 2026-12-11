// src/lib/calendar/spec.ts
var DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
var MONTH_RE = /^(\d{4})-(\d{2})$/;
var TIME_RE = /^([01]?\d|2[0-3]):([0-5]\d)$/;
var MAX_EVENTS = 200;
var MAX_RANGE_DAYS = 31;
var asObject$1 = (value) => value && typeof value === "object" && !Array.isArray(value) ? value : null;
var asText$1 = (value, max) => typeof value === "string" && value.trim() !== "" ? value.trim().slice(0, max) : void 0;
/** Validate a calendar date (rejects `2026-02-31`). */
function parseIsoDate(value) {
	if (typeof value !== "string") return null;
	const match = DATE_RE.exec(value);
	if (!match) return null;
	const year = Number(match[1]);
	const month = Number(match[2]);
	const day = Number(match[3]);
	const date = new Date(Date.UTC(year, month - 1, day));
	return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day ? value : null;
}
var normalizeTime = (value) => {
	if (typeof value !== "string") return;
	const match = TIME_RE.exec(value.trim());
	return match ? `${match[1].padStart(2, "0")}:${match[2]}` : void 0;
};
var normalizeHref = (value) => {
	const href = asText$1(value, 500);
	if (!href) return;
	return /^(https?:\/\/|\/)/i.test(href) && !/^javascript:/i.test(href) ? href : void 0;
};
var statusSlug = (value) => {
	const status = asText$1(value, 40);
	return status ? status.toLowerCase().replace(/[^a-z0-9]+/g, "-") : void 0;
};
/** Inclusive day list for an event (start date only when the range is invalid). */
function expandDates(event) {
	const start = parseIsoDate(event.date);
	const end = event.endDate ? parseIsoDate(event.endDate) : start;
	if (!start || !end || end < start) return [event.date];
	const days = Math.round((Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`)) / 864e5);
	if (days < 0 || days > MAX_RANGE_DAYS) return [event.date];
	return Array.from({ length: days + 1 }, (_, index) => new Date(Date.parse(`${start}T00:00:00Z`) + index * 864e5).toISOString().slice(0, 10));
}
var EVENT_ORDER = (a, b) => a.date.localeCompare(b.date) || (a.start ?? "99:99").localeCompare(b.start ?? "99:99") || a.title.localeCompare(b.title);
var monthLabelOf = (month) => {
	const [year, monthPart] = month.split("-").map(Number);
	return new Intl.DateTimeFormat("en-GB", {
		month: "long",
		year: "numeric",
		timeZone: "UTC"
	}).format(new Date(Date.UTC(year, monthPart - 1, 1)));
};
var agendaLabelOf = (iso) => new Intl.DateTimeFormat("en-GB", {
	weekday: "short",
	day: "numeric",
	month: "short",
	year: "numeric",
	timeZone: "UTC"
}).format(/* @__PURE__ */ new Date(`${iso}T00:00:00Z`));
/** Build the 5/6 weeks of a month, events attached to every day they cover. */
function buildMonthGrid(month, weekStart, events) {
	const [year, monthPart] = month.split("-").map(Number);
	const first = new Date(Date.UTC(year, monthPart - 1, 1));
	const lastDay = new Date(Date.UTC(year, monthPart, 0)).getUTCDate();
	const offset = weekStart === "mon" ? (first.getUTCDay() + 6) % 7 : first.getUTCDay();
	const weekCount = Math.ceil((offset + lastDay) / 7);
	const byDate = /* @__PURE__ */ new Map();
	for (const event of events) for (const iso of expandDates(event)) {
		const bucket = byDate.get(iso) ?? [];
		bucket.push(event);
		byDate.set(iso, bucket);
	}
	const weeks = [];
	for (let week = 0; week < weekCount; week += 1) {
		const days = [];
		for (let weekday = 0; weekday < 7; weekday += 1) {
			const date = new Date(Date.UTC(year, monthPart - 1, 1 - offset + week * 7 + weekday));
			const iso = date.toISOString().slice(0, 10);
			days.push({
				iso,
				day: date.getUTCDate(),
				inMonth: date.getUTCMonth() === monthPart - 1,
				events: (byDate.get(iso) ?? []).sort(EVENT_ORDER)
			});
		}
		weeks.push(days);
	}
	return weeks;
}
/**
* Normalize any accepted payload into a renderable calendar, or null. Pure and
* deterministic (UTC, no clock reads) so SSR and tests agree.
*/
function normalizeCalendarSpec(input) {
	const source = asObject$1(input);
	if (!source) return null;
	const rawEvents = Array.isArray(source.events) ? source.events.slice(0, MAX_EVENTS) : [];
	const events = [];
	for (const raw of rawEvents) {
		const entry = asObject$1(raw);
		const date = parseIsoDate(entry?.date);
		const title = asText$1(entry?.title, 120);
		if (!entry || !date || !title) continue;
		events.push({
			date,
			endDate: parseIsoDate(entry.endDate) ?? void 0,
			start: normalizeTime(entry.start),
			end: normalizeTime(entry.end),
			title,
			href: normalizeHref(entry.href),
			location: asText$1(entry.location, 120),
			status: statusSlug(entry.status)
		});
	}
	events.sort(EVENT_ORDER);
	const month = (typeof source.month === "string" && MONTH_RE.test(source.month) ? source.month : null) ?? events[0]?.date.slice(0, 7) ?? null;
	if (!month) return null;
	const view = source.view === "agenda" || source.view === "month" ? source.view : "both";
	const weekStart = source.weekStart === "sun" ? "sun" : "mon";
	const agendaByDate = /* @__PURE__ */ new Map();
	for (const event of events) {
		const bucket = agendaByDate.get(event.date) ?? [];
		bucket.push(event);
		agendaByDate.set(event.date, bucket);
	}
	const agenda = [...agendaByDate.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([iso, dayEvents]) => ({
		iso,
		label: agendaLabelOf(iso),
		events: dayEvents
	}));
	return {
		title: asText$1(source.title, 120),
		month,
		monthLabel: monthLabelOf(month),
		view,
		weekStart,
		icsHref: normalizeHref(source.icsHref),
		events,
		weeks: buildMonthGrid(month, weekStart, events),
		agenda
	};
}
// src/lib/charts/spec.ts
var TYPES = /* @__PURE__ */ new Set([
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
]);
var MAX_LABELS = 40;
var MAX_POINTS = 120;
var MAX_SERIES = 12;
var MAX_TITLE = 120;
var MAX_LABEL = 60;
var asNumber = (value) => {
	if (typeof value === "number" && Number.isFinite(value)) return value;
	if (typeof value === "string" && value.trim() !== "") {
		const parsed = Number(value);
		return Number.isFinite(parsed) ? parsed : null;
	}
	return null;
};
var asText = (value, max) => typeof value === "string" && value.trim() !== "" ? value.slice(0, max) : void 0;
var asObject = (value) => value && typeof value === "object" && !Array.isArray(value) ? value : null;
var numericList = (value) => Array.isArray(value) ? value.slice(0, MAX_POINTS).map(asNumber).filter((point) => point !== null) : [];
/** Pad missing labels (`#1`, `#2` …) and truncate to the series length. */
var labelsFor = (labels, count) => {
	const given = Array.isArray(labels) ? labels.slice(0, MAX_LABELS).map((label) => asText(label, MAX_LABEL) ?? "") : [];
	return Array.from({ length: count }, (_, index) => given[index] ?? `#${index + 1}`);
};
/** Cut every series to the shortest length so `values[index]` always exists. */
var alignSeries = (series) => {
	const length = Math.min(...series.map((entry) => entry.values.length));
	if (!Number.isFinite(length) || length < 1) return [];
	return series.map((entry) => ({
		name: entry.name,
		values: entry.values.slice(0, length)
	}));
};
/** The `data.items` form: one `value` per row, or a `values` array per row. */
function seriesFromItems(items) {
	if (!Array.isArray(items) || items.length === 0) return null;
	const rows = items.slice(0, MAX_LABELS).map(asObject).filter((row) => row !== null);
	if (rows.length === 0) return null;
	const labels = rows.map((row, index) => asText(row.label, MAX_LABEL) ?? `#${index + 1}`);
	if (rows.every((row) => Array.isArray(row.values))) {
		const width = Math.min(MAX_SERIES, Math.max(...rows.map((row) => Array.isArray(row.values) ? row.values.length : 0)));
		return {
			labels,
			series: Array.from({ length: width }, (_, index) => ({
				name: `Series ${index + 1}`,
				values: rows.map((row) => {
					return asNumber((Array.isArray(row.values) ? row.values : [])[index]) ?? 0;
				})
			}))
		};
	}
	const values = rows.map((row) => asNumber(row.value));
	if (values.some((value) => value === null)) return null;
	return {
		labels,
		series: [{
			name: "Value",
			values
		}]
	};
}
/** Compact bound label for a histogram bin edge. */
var edge = (value) => String(Number(value.toFixed(2)));
/**
* Bin a distribution into column counts (the `histogram` type).
*
* Bin count follows the square-root rule, capped at 12 so the static SVG axis
* stays readable. A constant series collapses to one bin carrying the count.
*/
function histogramBins(values) {
	const finite = values.filter((value) => Number.isFinite(value));
	if (finite.length < 2) return null;
	const min = Math.min(...finite);
	const max = Math.max(...finite);
	if (min === max) return {
		labels: [edge(min)],
		series: [{
			name: "Count",
			values: [finite.length]
		}]
	};
	const bins = Math.min(12, Math.max(2, Math.ceil(Math.sqrt(finite.length))));
	const step = (max - min) / bins;
	const counts = new Array(bins).fill(0);
	for (const value of finite) counts[Math.min(bins - 1, Math.floor((value - min) / step))] += 1;
	return {
		labels: counts.map((_, index) => {
			const from = min + index * step;
			const to = index === bins - 1 ? max : min + (index + 1) * step;
			return `${edge(from)}\u2013${edge(to)}`;
		}),
		series: [{
			name: "Count",
			values: counts
		}]
	};
}
/**
* Normalize any accepted payload into a renderable spec, or null.
* Pure and deterministic (no Date/Math.random) so SSR and tests agree.
*/
function normalizeChartSpec(input) {
	const source = asObject(input);
	if (!source) return null;
	const rawType = typeof source.type === "string" ? source.type : "bar";
	const type = TYPES.has(rawType) ? rawType : "bar";
	let labels = [];
	let series = [];
	const itemShape = seriesFromItems(asObject(source.data)?.items);
	if (itemShape) {
		labels = itemShape.labels;
		series = itemShape.series;
	} else if (Array.isArray(source.series) && source.series.length > 0) {
		series = source.series.slice(0, MAX_SERIES).map(asObject).filter((entry) => entry !== null).map((entry, index) => ({
			name: asText(entry.name, MAX_LABEL) ?? `Series ${index + 1}`,
			values: numericList(entry.values)
		}));
		labels = labelsFor(source.labels, series[0]?.values.length ?? 0);
	} else {
		const values = numericList(source.values);
		if (values.length > 0) {
			series = [{
				name: asText(source.valueLabel, MAX_LABEL) ?? "Value",
				values
			}];
			labels = labelsFor(source.labels, values.length);
		}
	}
	series = alignSeries(series.filter((entry) => entry.values.length > 0));
	if (series.length === 0 || labels.length === 0) return null;
	labels = labels.slice(0, series[0].values.length);
	const sort = source.sort === "asc" || source.sort === "desc" ? source.sort : null;
	if (sort) {
		const order = labels.map((_, index) => index).sort((a, b) => {
			const delta = series[0].values[a] - series[0].values[b];
			return sort === "desc" ? -delta : delta;
		});
		labels = order.map((index) => labels[index]);
		series = series.map((entry) => ({
			name: entry.name,
			values: order.map((index) => entry.values[index])
		}));
	}
	const mode = source.mode === "stacked" || source.mode === "100" ? source.mode : "grouped";
	const direction = source.direction === "horizontal" || source.direction === "vertical" ? source.direction : null;
	const horizontal = type === "bar" || type === "diverging" ? direction !== "vertical" : type === "column" ? direction === "horizontal" : false;
	if (type === "histogram") {
		const binned = histogramBins(series[0].values);
		if (!binned) return null;
		labels = binned.labels;
		series = binned.series;
	}
	if (type === "dumbbell" || type === "slope") {
		if (series.length < 2) return null;
		series = series.slice(0, 2);
	}
	if (type === "heatmap" && series.length < 2) return null;
	if (type === "dial") {
		series = [{
			name: series[0].name,
			values: [series[0].values[0]]
		}];
		labels = [labels[0]];
	}
	const target = asNumber(source.target);
	const max = asNumber(source.max);
	if (type === "pie" || type === "donut") {
		const values = series[0].values.map((value) => Math.max(0, value));
		const rows = labels.map((label, index) => ({
			label,
			value: values[index]
		})).filter((row) => row.value > 0).sort((a, b) => b.value - a.value);
		if (rows.length === 0) return null;
		const kept = rows.length > 8 ? rows.slice(0, 7) : rows;
		if (rows.length > 8) kept.push({
			label: "Other",
			value: rows.slice(7).reduce((sum, row) => sum + row.value, 0)
		});
		return {
			type,
			title: asText(source.title, MAX_TITLE),
			caption: asText(source.caption, 200),
			unit: asText(source.unit, 60),
			labels: kept.map((row) => row.label),
			series: [{
				name: asText(source.valueLabel, MAX_LABEL) ?? "Value",
				values: kept.map((row) => row.value)
			}],
			mode: "grouped",
			horizontal: false,
			table: source.table !== false,
			target: target ?? void 0,
			max: max ?? void 0
		};
	}
	return {
		type,
		title: asText(source.title, MAX_TITLE),
		caption: asText(source.caption, 200),
		unit: asText(source.unit, 60),
		labels,
		series,
		mode,
		horizontal,
		table: source.table !== false,
		target: target ?? void 0,
		max: max ?? void 0
	};
}
export { normalizeCalendarSpec as n, normalizeChartSpec as t };
