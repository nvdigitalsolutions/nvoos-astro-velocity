/** A slot is `H:i` in 24-hour form, exactly as the reservation service emits. */
var SLOT_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;
var ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
/** `YYYY-MM-DD`, and a real calendar date (`2026-02-31` is refused). */
function isIsoDate(value) {
	if (typeof value !== "string" || !ISO_DATE_PATTERN.test(value)) return false;
	const [year, month, day] = value.split("-").map(Number);
	const date = new Date(Date.UTC(year, month - 1, day));
	return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}
/** True for a bookable `H:i` time. */
function isSlot(value) {
	return typeof value === "string" && SLOT_PATTERN.test(value);
}
/**
* `18:30` → `6:30 pm`. Deliberately locale-independent: the block is
* server-rendered for a fixed layout, and `Intl` formatting would make the
* markup differ per host locale (breaking snapshots and cache keys).
*/
function formatSlotLabel(slot) {
	if (!isSlot(slot)) return "";
	const [hours, minutes] = slot.split(":").map(Number);
	const suffix = hours < 12 ? "am" : "pm";
	return `${hours % 12 === 0 ? 12 : hours % 12}:${String(minutes).padStart(2, "0")} ${suffix}`;
}
/** Party-size options 1..max, clamped to the route's bounds. */
function partySizes(max = 8) {
	const ceiling = Math.max(1, Math.min(20, Number.isFinite(max) ? Math.trunc(max) : 8));
	return Array.from({ length: ceiling }, (_, index) => index + 1);
}
/** The availability endpoint an operator configured, or nothing. */
function readAvailabilityBase(env) {
	const raw = (env.NVOOS_AVAILABILITY_URL ?? "").trim();
	return raw === "" ? void 0 : raw.replace(/\/+$/, "");
}
/**
* Build the availability URL for one query.
*
* The route is `GET <base>` with `mode=reservation`; `base` may be either the
* bare REST namespace (`…/nvoos-forge/v1`) or the full `/availability` path,
* so an operator can paste whichever their dashboard shows.
*/
function buildAvailabilityUrl(base, query) {
	const url = base.endsWith("/availability") ? base : `${base}/availability`;
	const params = new URLSearchParams({
		mode: "reservation",
		date: query.date,
		partySize: String(query.partySize)
	});
	if (query.venue) params.set("venue", query.venue);
	return `${url}?${params.toString()}`;
}
/**
* Normalise an availability payload.
*
* Returns `undefined` for anything unusable — a malformed body, a date that
* does not match the request, or slots that are not `H:i`. The caller renders
* the visible fallback rather than a half-populated form.
*/
function normalizeAvailability(payload) {
	if (payload === null || typeof payload !== "object") return;
	const record = payload;
	if (record.mode !== void 0 && record.mode !== "reservation") return;
	if (!isIsoDate(record.date)) return;
	const slots = Array.isArray(record.slots) ? Array.from(new Set(record.slots.filter(isSlot))).slice(0, 60) : [];
	return {
		date: record.date,
		timezone: typeof record.timezone === "string" ? record.timezone : void 0,
		venue: typeof record.venue === "string" ? record.venue : void 0,
		partySize: typeof record.partySize === "number" ? record.partySize : void 0,
		slots
	};
}
var text = (value, max) => typeof value === "string" ? value.trim().replace(/\s+/g, " ").slice(0, max) : "";
/**
* Read the authored block node.
*
* Returns `undefined` when the node is not a booking block at all. A missing
* title falls back to the generic heading so the band is still usable; a
* missing form id does NOT fall back to another form (posting a reservation
* into the contact form would silently become an enquiry) — the route refuses
* instead, and the component shows the phone/email note.
*/
function bookingSpecFromNode(node) {
	if (node === null || typeof node !== "object") return;
	const record = node;
	if (record._type !== "booking") return;
	const formId = typeof record.formId === "string" || typeof record.formId === "number" ? String(record.formId).trim() : "";
	const maxParty = Number(record.maxPartySize);
	return {
		title: text(record.title, 120) || "Book a table",
		intro: text(record.intro, 300) || void 0,
		venue: text(record.venue, 60) || void 0,
		maxPartySize: Math.max(1, Math.min(20, Number.isFinite(maxParty) ? Math.trunc(maxParty) : 8)),
		formId: /^\d{1,12}$/.test(formId) ? formId : void 0
	};
}
/**
* A same-origin path we are willing to 303 back to.
*
* Query strings are dropped (a stale `?error=1` must not survive the next
* attempt) and the value must be a rooted path — never `//host` and never a
* scheme, which would turn the post into an open redirect.
*/
function safeReturnPath(value) {
	if (typeof value !== "string") return;
	const path = value.split("?")[0].split("#")[0];
	if (!path.startsWith("/") || path.startsWith("//")) return;
	return /^\/[A-Za-z0-9\-._~!$&'()*+,;=:@%/]*$/.test(path) ? path : void 0;
}
/**
* Today's date in the service's timezone (the `min` for the date input and the
* default when the query names none). Same-day booking stays possible: the
* reservation service itself drops times inside the lead window.
*/
function todayIso(now = /* @__PURE__ */ new Date(), timeZone) {
	try {
		return new Intl.DateTimeFormat("en-CA", {
			timeZone: timeZone || "UTC",
			year: "numeric",
			month: "2-digit",
			day: "2-digit"
		}).format(now);
	} catch {
		return now.toISOString().slice(0, 10);
	}
}
export { isSlot as a, readAvailabilityBase as c, isIsoDate as i, safeReturnPath as l, buildAvailabilityUrl as n, normalizeAvailability as o, formatSlotLabel as r, partySizes as s, bookingSpecFromNode as t, todayIso as u };
