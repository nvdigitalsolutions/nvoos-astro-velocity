import { createHash } from "node:crypto";
// src/lib/forms-bridge.ts
/**
* Read the bridge config from the environment.
*
* `NVOOS_FORMS_BRIDGE_URL` is the bridge REST base (the `nvoos-commerce/v1`
* contract URL). Undefined means direct delivery (the provider API path) —
* the switch is presence-based so no second boolean can drift from it.
*/
function readFormsBridgeConfig(env) {
	const raw = (env.NVOOS_FORMS_BRIDGE_URL ?? "").trim();
	if (!raw) return;
	const base = raw.replace(/\/+$/, "");
	return {
		endpoint: base.endsWith("/forms/submit") ? base : `${base}/forms/submit`,
		origin: (env.NVOOS_FORMS_BRIDGE_ORIGIN ?? "").trim() || void 0
	};
}
/** Build the JSON body the bridge's public form route consumes. */
function formsBridgeBody(payload) {
	return {
		form: payload.form,
		fields: payload.fields,
		honeypot: payload.honeypot,
		timestamp: payload.timestamp,
		page: payload.page,
		idempotency_key: payload.idempotencyKey
	};
}
/**
* POST one submission. Never throws — the route decides whether to fall back
* to direct delivery.
*
* The bridge answers `{ ok, message, id? }` on success and a WP REST error
* envelope (`{ code, message, data: { status } }`) on rejection; both map into
* the same result shape.
*/
async function submitToFormsBridge(config, payload, fetchImpl = fetch) {
	const headers = {
		"content-type": "application/json",
		accept: "application/json"
	};
	if (config.origin) headers["x-nvoos-form-origin"] = config.origin;
	if (payload.clientIp) headers["x-nvoos-client-ip"] = payload.clientIp;
	if (payload.userAgent) headers["x-nvoos-user-agent"] = payload.userAgent;
	try {
		const response = await fetchImpl(config.endpoint, {
			method: "POST",
			headers,
			body: JSON.stringify(formsBridgeBody(payload))
		});
		const body = await response.json().catch(() => ({}));
		const ok = response.ok && body.ok === true;
		const message = typeof body.message === "string" ? body.message : "";
		return {
			ok,
			status: response.status,
			message: message || (ok ? "Submission received." : "Delivery failed."),
			id: typeof body.id === "number" ? body.id : void 0,
			errors: body.errors
		};
	} catch (error) {
		return {
			ok: false,
			status: 0,
			message: error instanceof Error ? error.message : String(error)
		};
	}
}
var RATE_WINDOW_MS = 6e5;
/** Fields the form itself owns — never echoed into the email. */
var INTERNAL_FIELDS = /* @__PURE__ */ new Set([
	"honeypot",
	"timestamp",
	"_redirect",
	"form",
	"post_id"
]);
/**
* Normalise a JSON or urlencoded payload to string pairs.
*
* Returns undefined for an oversized, unparseable or non-object body. The
* declared length is checked first (cheap) and then measured, because
* content-length is advisory and absent on a chunked body.
*/
async function readFields(request) {
	if (Number(request.headers.get("content-length") ?? 0) > 65536) return;
	const raw = await request.text();
	if (Buffer.byteLength(raw, "utf8") > 65536) return;
	const type = request.headers.get("content-type") ?? "";
	try {
		if (type.includes("application/json")) {
			const parsed = JSON.parse(raw);
			if (parsed === null || typeof parsed !== "object") return;
			const out = {};
			for (const [key, value] of Object.entries(parsed)) if (typeof value === "string" || typeof value === "number") out[key] = String(value);
			return out;
		}
		const form = await new Response(raw, { headers: { "content-type": type } }).formData();
		const out = {};
		for (const [key, value] of form.entries()) if (typeof value === "string") out[key] = value;
		return out;
	} catch {
		return;
	}
}
/**
* A filled honeypot, or a submit too fast for a human.
*
* `now` is injectable so the tests do not have to sleep. A missing timestamp
* is NOT treated as a bot: some clients drop hidden fields, and a false
* positive here would silently discard a real enquiry.
*/
function isBot(fields, now = Date.now()) {
	if ((fields.honeypot ?? "").trim() !== "") return true;
	const stamp = Number(fields.timestamp ?? 0);
	const elapsed = (now - stamp) / 1e3;
	return stamp > 0 && elapsed >= 0 && elapsed < 2;
}
/** How many addresses the throttle will remember before it prunes. */
var MAX_TRACKED_IPS = 5e3;
/** A bare IPv4/IPv6 literal — X-Forwarded-For is attacker-adjacent text. */
function isIpAddress(value) {
	if (value.includes(":")) return /^[0-9a-f:.]+$/i.test(value);
	const parts = value.split(".");
	return parts.length === 4 && parts.every((part) => /^[0-9]{1,3}$/.test(part) && Number(part) <= 255);
}
/** Loopback / RFC1918 / link-local — i.e. something is proxying for us. */
function isLocalPeer(address) {
	if (!isIpAddress(address)) return false;
	const mapped = address.startsWith("::ffff:") ? address.slice(7) : address;
	if (mapped.includes(":")) return mapped === "::1" || mapped === "::" || /^(?:fc|fd|fe[89ab])/i.test(mapped);
	const [a, b] = mapped.split(".").map(Number);
	return a === 10 || a === 127 || a === 192 && b === 168 || a === 172 && b >= 16 && b <= 31 || a === 169 && b === 254;
}
/**
* The visitor's address, for the per-IP throttle.
*
* Behind a reverse proxy (Cloudways nginx, the managed tier) the socket peer is
* the PROXY, so keying the throttle on `clientAddress` alone silently becomes
* one site-wide bucket: the sixth enquiry in ten minutes from anybody is
* refused. That is not hypothetical — it was measured on a managed deploy
* (2026-11-15).
*
* The proxy APPENDS the address it saw to X-Forwarded-For, so the RIGHTMOST hop
* is the value a client cannot forge: a visitor-supplied header is prepended,
* never replaced. Trust that hop only when the peer is itself loopback/private
* (proof a proxy is in front); otherwise the peer IS the visitor.
*/
function clientIp(request, clientAddress) {
	const peer = (clientAddress ?? "").trim();
	if (peer !== "" && !isLocalPeer(peer)) return peer;
	const hops = (request.headers.get("x-forwarded-for") ?? "").split(",").map((hop) => hop.trim()).filter((hop) => hop !== "");
	const rightmost = hops.length > 0 ? hops[hops.length - 1] : "";
	return isIpAddress(rightmost) ? rightmost : peer || "unknown";
}
/**
* Per-IP fixed-window throttle.
*
* A closure rather than module state so each caller — and each test — owns its
* own buckets. In production one managed site runs one Node process, so this
* is the app layer; a CDN/WAF rate rule is the real edge.
*/
function createThrottle(limit = 5, windowMs = RATE_WINDOW_MS) {
	const hits = /* @__PURE__ */ new Map();
	return (ip, now = Date.now()) => {
		const recent = (hits.get(ip) ?? []).filter((at) => now - at < windowMs);
		recent.push(now);
		if (recent.length > limit + 1) recent.splice(0, recent.length - (limit + 1));
		hits.set(ip, recent);
		if (hits.size > MAX_TRACKED_IPS) {
			for (const [key, stamps] of hits) if (stamps.every((at) => now - at >= windowMs)) hits.delete(key);
		}
		return recent.length > limit;
	};
}
/** `key: value` lines for the fields the form does not own. */
function visibleRows(fields) {
	return Object.entries(fields).filter(([key]) => !INTERNAL_FIELDS.has(key)).map(([key, value]) => `${key}: ${value.slice(0, 2e3)}`);
}
/**
* The same payload inside one bucket is one email, so a double-click or a
* retried request cannot deliver twice.
*/
function idempotencyKey(rows) {
	return createHash("sha256").update(rows.join("\n")).digest("hex").slice(0, 32);
}
/** Plain-text body. A text part always beats HTML-only for deliverability. */
function buildText(rows) {
	return `${rows.join("\n")}\n\n--\nSent from a form on the website.`;
}
/** The visitor's address, when they left a usable one. */
function replyToOf(fields) {
	const value = (fields.email ?? fields["e-mail"] ?? "").trim();
	return value.includes("@") ? value : void 0;
}
export { idempotencyKey as a, replyToOf as c, submitToFormsBridge as d, createThrottle as i, visibleRows as l, buildText as n, isBot as o, clientIp as r, readFields as s, INTERNAL_FIELDS as t, readFormsBridgeConfig as u };
