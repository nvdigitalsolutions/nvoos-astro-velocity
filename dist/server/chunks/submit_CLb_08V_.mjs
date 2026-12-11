import { t as __exportAll } from "./rolldown-runtime_BJohB4LM.mjs";
import { a as idempotencyKey, c as replyToOf, d as submitToFormsBridge, i as createThrottle, l as visibleRows, n as buildText, o as isBot, r as clientIp, s as readFields, t as INTERNAL_FIELDS, u as readFormsBridgeConfig } from "./forms_grCMsTHE.mjs";
// src/lib/mail.ts
/** Trim and collapse a header-ish value (no CR/LF injection). */
function clean(value) {
	return (value ?? "").replace(/[\r\n]+/g, " ").trim();
}
/** Brevo transactional endpoint + JSON body. */
function brevoRequest(config, message) {
	const body = {
		sender: {
			email: clean(config.from),
			...config.fromName ? { name: clean(config.fromName) } : {}
		},
		to: [{ email: clean(config.to) }],
		subject: clean(config.subject),
		textContent: message.text,
		...message.replyTo ? { replyTo: { email: clean(message.replyTo) } } : {},
		...message.idempotencyKey ? { headers: { "idempotencyKey": message.idempotencyKey } } : {}
	};
	return {
		url: "https://api.brevo.com/v3/smtp/email",
		headers: {
			"api-key": config.brevoKey ?? "",
			"content-type": "application/json",
			accept: "application/json"
		},
		body: JSON.stringify(body)
	};
}
/** Mailjet v3.1 send endpoint + JSON body. */
function mailjetRequest(config, message) {
	const body = { Messages: [{
		From: {
			Email: clean(config.from),
			...config.fromName ? { Name: clean(config.fromName) } : {}
		},
		To: [{ Email: clean(config.to) }],
		Subject: clean(config.subject),
		TextPart: message.text,
		...message.replyTo ? { ReplyTo: { Email: clean(message.replyTo) } } : {}
	}] };
	return {
		url: "https://api.mailjet.com/v3.1/send",
		headers: {
			authorization: `Basic ${Buffer.from(`${config.mailjetKey ?? ""}:${config.mailjetSecret ?? ""}`).toString("base64")}`,
			"content-type": "application/json"
		},
		body: JSON.stringify(body)
	};
}
/** Build the provider request for the configured provider. */
function buildMailRequest(config, message) {
	return config.provider === "mailjet" ? mailjetRequest(config, message) : brevoRequest(config, message);
}
/**
* The missing-secret message for a provider — surfaced at request time (never
* at build time, so a scaffold never needs the key to succeed).
*/
function missingSecret(config) {
	if (config.provider === "mailjet") return config.mailjetKey && config.mailjetSecret ? void 0 : "MAILJET_API_KEY and MAILJET_SECRET_KEY must be set for provider \"mailjet\".";
	return config.brevoKey ? void 0 : "BREVO_API_KEY must be set for provider \"brevo\".";
}
/** Read the provider config from the environment (secrets never from disk). */
function readMailConfig(env) {
	return {
		provider: env.MAIL_PROVIDER === "mailjet" ? "mailjet" : "brevo",
		from: clean(env.MAIL_FROM),
		fromName: env.MAIL_FROM_NAME,
		to: clean(env.MAIL_TO),
		subject: clean(env.MAIL_SUBJECT) || "New website enquiry",
		brevoKey: env.BREVO_API_KEY,
		mailjetKey: env.MAILJET_API_KEY,
		mailjetSecret: env.MAILJET_SECRET_KEY
	};
}
/**
* The environment at REQUEST time.
*
* `import.meta.env` is a BUILD-time snapshot: Vite inlines what it can see, so
* a secret injected into the running process after the build — the managed
* tier's normal delivery mechanism — is invisible to it. Read `process.env`
* first and fall back to the build-time object so `astro dev` with a `.env`
* file still works. Runtime wins on conflict.
*/
function runtimeEnv() {
	const build = Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://astro.nvoos.cloud",
		"SSR": true
	}, { _: "/opt/hostedtoolcache/node/22.23.5/x64/bin/npm" }) ?? {};
	const runtime = typeof process !== "undefined" && process.env ? process.env : {};
	return {
		...build,
		...runtime
	};
}
/** Send through the provider. Returns the HTTP status (never throws). */
async function sendMail(config, message, fetchImpl = fetch) {
	const secret = missingSecret(config);
	if (secret) return {
		ok: false,
		status: 500,
		detail: secret
	};
	if (!config.from || !config.to) return {
		ok: false,
		status: 500,
		detail: "MAIL_FROM and MAIL_TO must be set."
	};
	const request = buildMailRequest(config, message);
	try {
		const response = await fetchImpl(request.url, {
			method: "POST",
			headers: request.headers,
			body: request.body
		});
		if (response.ok) return {
			ok: true,
			status: response.status
		};
		const detail = await response.text().catch(() => "");
		return {
			ok: false,
			status: response.status,
			detail: detail.slice(0, 300)
		};
	} catch (error) {
		return {
			ok: false,
			status: 502,
			detail: error instanceof Error ? error.message : String(error)
		};
	}
}
// src/pages/forms/submit.ts
var submit_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var throttled = createThrottle();
var RETURN_PATH = "/contact/";
/** 303 so the browser follows with a GET and the POST is not replayed. */
function seeOther(origin, path) {
	return new Response(null, {
		status: 303,
		headers: {
			location: new URL(path, origin).toString(),
			"cache-control": "no-store"
		}
	});
}
function wantsDocument(request) {
	return (request.headers.get("accept") ?? "").includes("text/html");
}
/** Whether the direct-mail fallback has everything it needs to attempt a send. */
function mailConfigured(env) {
	const secret = (env.MAIL_PROVIDER === "mailjet" ? "mailjet" : "brevo") === "mailjet" ? Boolean(env.MAILJET_API_KEY && env.MAILJET_SECRET_KEY) : Boolean(env.BREVO_API_KEY);
	return Boolean(env.MAIL_FROM && env.MAIL_TO && secret);
}
var POST = async ({ request, clientAddress, url }) => {
	const asDocument = wantsDocument(request);
	const fail = (reason, status) => {
		console.error(`[forms] ${reason}`);
		return asDocument ? seeOther(url.origin, `${RETURN_PATH}?error=1`) : new Response("Delivery failed", { status });
	};
	const fields = await readFields(request);
	if (!fields) return asDocument ? seeOther(url.origin, `${RETURN_PATH}?error=1`) : new Response("Bad request", { status: 400 });
	if (isBot(fields)) return asDocument ? seeOther(url.origin, `${RETURN_PATH}?sent=1`) : Response.json({ ok: true });
	const ip = clientIp(request, clientAddress);
	if (throttled(ip)) return asDocument ? seeOther(url.origin, `${RETURN_PATH}?error=1`) : new Response("Too many requests", { status: 429 });
	const rows = visibleRows(fields);
	if (rows.length === 0) return asDocument ? seeOther(url.origin, `${RETURN_PATH}?error=1`) : new Response("Empty submission", { status: 400 });
	const env = runtimeEnv();
	const page = request.headers.get("referer") || new URL(RETURN_PATH, url.origin).toString();
	const bridge = readFormsBridgeConfig(env);
	if (bridge) {
		const result = await submitToFormsBridge({
			...bridge,
			origin: bridge.origin ?? url.origin
		}, {
			form: (fields.form ?? "").trim() || "contact",
			fields: Object.fromEntries(Object.entries(fields).filter(([key]) => !INTERNAL_FIELDS.has(key))),
			honeypot: fields.honeypot ?? "",
			timestamp: Number(fields.timestamp ?? 0) || Date.now(),
			page,
			idempotencyKey: idempotencyKey(rows),
			clientIp: ip === "unknown" ? void 0 : ip,
			userAgent: request.headers.get("user-agent") ?? void 0
		});
		if (result.ok) return asDocument ? seeOther(url.origin, `${RETURN_PATH}?sent=1`) : Response.json({
			ok: true,
			id: result.id
		});
		console.error(`[forms] bridge delivery failed (${result.status}): ${result.message}`);
		if (!mailConfigured(env)) return fail(`bridge delivery failed (${result.status})`, 502);
	}
	const result = await sendMail(readMailConfig(env), {
		text: buildText(rows),
		replyTo: replyToOf(fields),
		idempotencyKey: idempotencyKey(rows)
	});
	if (!result.ok) return fail(`delivery failed (${result.status}): ${result.detail ?? ""}`, 502);
	return asDocument ? seeOther(url.origin, `${RETURN_PATH}?sent=1`) : Response.json({ ok: true });
};
// \0virtual:astro:page:src/pages/forms/submit@_@ts
var page = () => submit_exports;
export { page };
