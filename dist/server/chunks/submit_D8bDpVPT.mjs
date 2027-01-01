import { t as __exportAll } from "./rolldown-runtime_BJohB4LM.mjs";
import { a as idempotencyKey, d as submitToFormsBridge, i as createThrottle, o as isBot, r as clientIp, s as readFields, u as readFormsBridgeConfig } from "./forms_grCMsTHE.mjs";
import { a as isSlot, i as isIsoDate, l as safeReturnPath } from "./spec_B8EYni3v.mjs";
// src/pages/bookings/submit.ts
var submit_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false,
	reservationFields: () => reservationFields
});
var RETURN_PATH = "/bookings/";
/** One managed site runs one Node process — the app-layer control. */
var throttled = createThrottle();
var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function seeOther(origin, path, flag) {
	const url = new URL(path, origin);
	if (flag) url.searchParams.set(flag, "1");
	return new Response(null, {
		status: 303,
		headers: {
			location: url.toString(),
			"cache-control": "no-store"
		}
	});
}
function wantsDocument(request) {
	return (request.headers.get("accept") ?? "").includes("text/html");
}
/** The form that owns the reservation action. Env wins; the hidden field is a
*  numeric fallback (never a free-text form slug). */
function resolveFormId(fields, env) {
	const fromEnv = (env.NVOOS_BOOKING_FORM_ID ?? "").trim();
	if (/^\d{1,12}$/.test(fromEnv)) return fromEnv;
	const posted = (fields.form ?? "").trim();
	return /^\d{1,12}$/.test(posted) ? posted : void 0;
}
/** Consent is a hard requirement downstream — the action rejects without it. */
function consentGiven(fields) {
	return /^(1|on|yes|true)$/i.test((fields.consent ?? "").trim());
}
/** Validate the reservation fields; returns the bridge field map or a reason. */
function reservationFields(fields) {
	const date = (fields.date ?? "").trim();
	if (!isIsoDate(date)) return {
		ok: false,
		reason: "invalid date"
	};
	const slot = (fields.slot ?? "").trim();
	if (!isSlot(slot)) return {
		ok: false,
		reason: "invalid slot"
	};
	const party = Number(fields.party_size);
	if (!Number.isInteger(party) || party < 1 || party > 20) return {
		ok: false,
		reason: "invalid party size"
	};
	const name = (fields.name ?? "").trim().replace(/\s+/g, " ").slice(0, 120);
	if (name === "") return {
		ok: false,
		reason: "missing name"
	};
	const email = (fields.email ?? "").trim().slice(0, 254);
	if (!EMAIL.test(email)) return {
		ok: false,
		reason: "invalid email"
	};
	if (!consentGiven(fields)) return {
		ok: false,
		reason: "consent required"
	};
	const value = {
		date,
		slot,
		party_size: String(party),
		name,
		email,
		consent: "1"
	};
	const phone = (fields.phone ?? "").trim().slice(0, 40);
	if (phone !== "") value.phone = phone;
	const notes = (fields.notes ?? "").trim().slice(0, 1e3);
	if (notes !== "") value.notes = notes;
	const venue = (fields.venue ?? "").trim().slice(0, 60);
	if (venue !== "") value.venue = venue;
	return {
		ok: true,
		value
	};
}
var POST = async ({ request, clientAddress, url }) => {
	const asDocument = wantsDocument(request);
	const fields = await readFields(request);
	if (!fields) return asDocument ? seeOther(url.origin, RETURN_PATH, "error") : new Response("Bad request", { status: 400 });
	const returnPath = safeReturnPath(fields._redirect) ?? RETURN_PATH;
	const fail = (reason, status) => {
		console.error(`[bookings] ${reason}`);
		return asDocument ? seeOther(url.origin, returnPath, "error") : new Response("Booking failed", { status });
	};
	if (isBot(fields)) return asDocument ? seeOther(url.origin, returnPath, "sent") : Response.json({ ok: true });
	const ip = clientIp(request, clientAddress);
	if (throttled(ip)) return asDocument ? seeOther(url.origin, returnPath, "error") : new Response("Too many requests", { status: 429 });
	const reservation = reservationFields(fields);
	if (!reservation.ok) return fail(reservation.reason, 422);
	const env = process.env;
	const form = resolveFormId(fields, env);
	const bridge = readFormsBridgeConfig(env);
	if (!form || !bridge) return fail(form ? "forms bridge is not configured" : "no reservation form id is configured", 503);
	const page = request.headers.get("referer") || new URL(returnPath, url.origin).toString();
	const result = await submitToFormsBridge({
		...bridge,
		origin: bridge.origin ?? url.origin
	}, {
		form,
		fields: reservation.value,
		honeypot: fields.honeypot ?? "",
		timestamp: Number(fields.timestamp ?? 0) || Date.now(),
		page,
		idempotencyKey: idempotencyKey([form, JSON.stringify(reservation.value)]),
		clientIp: ip === "unknown" ? void 0 : ip,
		userAgent: request.headers.get("user-agent") ?? void 0
	});
	if (!result.ok) return fail(`bridge delivery failed (${result.status}): ${result.message}`, 502);
	return asDocument ? seeOther(url.origin, returnPath, "sent") : Response.json({
		ok: true,
		id: result.id
	});
};
// \0virtual:astro:page:src/pages/bookings/submit@_@ts
var page = () => submit_exports;
export { page };
