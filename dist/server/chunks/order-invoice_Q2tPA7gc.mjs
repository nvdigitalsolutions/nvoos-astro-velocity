import { z } from "zod";
// src/lib/report/invoice.ts
var MAX_TEXT = 300;
var MAX_LINES = 100;
var text = (value) => typeof value === "string" ? value.trim().replace(/\s+/g, " ").slice(0, MAX_TEXT) : "";
var amount = (value) => {
	const number = typeof value === "number" ? value : Number(value);
	if (!Number.isFinite(number)) return 0;
	return Math.round(number * 100) / 100;
};
/** Format a major-unit amount, falling back to a plain code + value. */
function formatMoney(value, currency, locale) {
	try {
		return new Intl.NumberFormat(locale || "en", {
			style: "currency",
			currency
		}).format(value);
	} catch {
		return `${currency} ${value.toFixed(2)}`;
	}
}
/** Address lines as one readable paragraph. */
var addressText = (party) => (party?.address ?? []).map((line) => text(line)).filter(Boolean).join(", ");
/**
* Build the flat report model for an invoice.
*
* Invalid lines (non-positive quantity, non-finite price) are dropped rather
* than producing a nonsense total; an invoice with no valid lines still builds
* a valid document with a visible note.
*/
function buildInvoiceReportModel(input) {
	const currency = (input.currency || "USD").toUpperCase().slice(0, 3);
	const locale = input.locale;
	const money = (value) => formatMoney(value, currency, locale);
	const lines = (Array.isArray(input.lines) ? input.lines : []).slice(0, MAX_LINES).filter((line) => {
		const quantity = Number(line?.quantity);
		const unitPrice = Number(line?.unitPrice);
		return Number.isFinite(quantity) && quantity > 0 && Number.isFinite(unitPrice);
	}).map((line) => ({
		description: text(line?.description) || "Item",
		quantity: Math.floor(Number(line.quantity)),
		unitPrice: Math.max(0, amount(line.unitPrice)),
		sku: text(line?.sku)
	}));
	const blocks = [];
	if (input.seller?.name) {
		const seller = [
			text(input.seller.name),
			addressText(input.seller),
			input.seller.taxId ? `Tax ID ${text(input.seller.taxId)}` : ""
		].filter(Boolean).join(" | ");
		blocks.push({
			kind: "paragraph",
			text: seller
		});
	}
	if (input.customer?.name) {
		const customer = [
			text(input.customer.name),
			addressText(input.customer),
			text(input.customer.email)
		].filter(Boolean).join(" | ");
		blocks.push({
			kind: "paragraph",
			text: `Bill to: ${customer}`
		});
	}
	blocks.push({
		kind: "paragraph",
		text: `Invoice ${text(input.number)} | Issued ${text(input.issuedAt)}`
	});
	if (lines.length === 0) blocks.push({
		kind: "note",
		text: "This invoice has no line items."
	});
	else blocks.push({
		kind: "table",
		caption: "Line items",
		head: [
			"Description",
			"Qty",
			"Unit price",
			"Amount"
		],
		rows: lines.map((line) => [
			line.sku ? `${line.description} (${line.sku})` : line.description,
			String(line.quantity),
			line.unitPrice.toFixed(2),
			money(line.unitPrice * line.quantity)
		])
	});
	const subtotal = amount(lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0));
	const discount = Math.max(0, amount(input.discount));
	const shipping = Math.max(0, amount(input.shipping));
	const fees = Math.max(0, amount(input.fees));
	const tax = Math.max(0, amount(input.tax));
	const total = Math.max(0, amount(subtotal - discount + fees + shipping + tax));
	const totals = [["Subtotal", money(subtotal)]];
	if (discount > 0) totals.push(["Discount", `-${money(discount)}`]);
	if (fees > 0) totals.push(["Fees", money(fees)]);
	if (shipping > 0) totals.push(["Shipping", money(shipping)]);
	if (tax > 0) totals.push(["Tax", money(tax)]);
	totals.push(["Total", money(total)]);
	blocks.push({
		kind: "table",
		caption: "Totals",
		head: ["", "Amount"],
		rows: totals
	});
	const notes = text(input.notes);
	if (notes) blocks.push({
		kind: "note",
		text: notes
	});
	return {
		title: `Invoice ${text(input.number)}`,
		generatedAt: text(input.generatedAt) || text(input.issuedAt),
		blocks
	};
}
// src/lib/commerce/order-invoice.ts
var partySchema = z.object({
	name: z.string(),
	email: z.string().optional(),
	address: z.array(z.string()).optional(),
	taxId: z.string().optional()
});
var orderInvoiceSchema = z.object({
	orderId: z.number().int().positive(),
	number: z.string().min(1),
	issuedAt: z.string().min(1),
	status: z.string().optional(),
	currency: z.string().length(3),
	seller: partySchema.optional(),
	customer: partySchema.optional(),
	lines: z.array(z.object({
		description: z.string(),
		quantity: z.number(),
		unitPrice: z.number(),
		sku: z.string().optional()
	})),
	discount: z.number().optional(),
	fees: z.number().optional(),
	shipping: z.number().optional(),
	tax: z.number().optional(),
	notes: z.string().optional()
});
/** Accepted order-key shape — the same guard the thanks route uses. */
var ORDER_KEY_PATTERN = /^wc_order_[A-Za-z0-9]+$/;
/**
* The invoice endpoint an operator configured, or nothing.
*
* `NVOOS_ORDER_INVOICE_URL` accepts either the bridge REST namespace or the
* full `/checkout/order` path, so an operator can paste whichever their
* dashboard shows. The host belongs in configuration, never in `src/` — the
* contract gate enforces that split (and scripts/serve.mjs owns the proxy).
*/
function readOrderInvoiceConfig(env) {
	const raw = (env.NVOOS_ORDER_INVOICE_URL ?? "").trim();
	if (raw === "") return;
	const base = raw.replace(/\/+$/, "");
	return { endpoint: base.endsWith("/checkout/order") ? base : `${base}/checkout/order` };
}
/** `…/checkout/order/42?key=wc_order_…` */
function buildOrderInvoiceUrl(config, orderId, orderKey) {
	const params = new URLSearchParams({ key: orderKey });
	return `${config.endpoint}/${orderId}?${params.toString()}`;
}
/** The bridge document as the shared report-model input. */
function toInvoiceInput(doc, locale) {
	return {
		number: doc.number,
		issuedAt: doc.issuedAt,
		currency: doc.currency,
		locale,
		seller: doc.seller,
		customer: doc.customer,
		lines: doc.lines,
		shipping: doc.shipping,
		tax: doc.tax,
		discount: doc.discount,
		fees: doc.fees,
		notes: doc.notes
	};
}
/**
* Read one invoice. Never throws — the route maps the reason to a status.
*
* A 404/403 from the bridge is `not-found` (the bridge deliberately answers
* the same 404 for a wrong key), a network error or 5xx is `unavailable`, and a
* body that does not match the schema is `malformed` rather than a partial
* invoice.
*/
async function fetchOrderInvoice(orderId, orderKey, config, fetchImpl = fetch) {
	let response;
	try {
		response = await fetchImpl(buildOrderInvoiceUrl(config, orderId, orderKey), {
			headers: { accept: "application/json" },
			signal: AbortSignal.timeout(5e3)
		});
	} catch {
		return {
			ok: false,
			reason: "unavailable"
		};
	}
	if (response.status === 404 || response.status === 403) return {
		ok: false,
		reason: "not-found"
	};
	if (!response.ok) return {
		ok: false,
		reason: "unavailable"
	};
	const payload = await response.json().catch(() => null);
	const parsed = orderInvoiceSchema.safeParse(payload);
	if (!parsed.success) return {
		ok: false,
		reason: "malformed"
	};
	return {
		ok: true,
		data: parsed.data
	};
}
/**
* Read one order and build its report model — the two export routes' shared
* body.
*
* 404 for every "not yours / not here" outcome (including an unconfigured
* endpoint: the surface should not advertise that it exists), 502 when the
* bridge is configured but unreachable, 422 when it answered with a body we
* cannot trust.
*/
async function loadInvoiceModel(orderId, orderKey, env, fetchImpl = fetch) {
	const config = readOrderInvoiceConfig(env);
	if (!config) return {
		ok: false,
		status: 404
	};
	const result = await fetchOrderInvoice(orderId, orderKey, config, fetchImpl);
	if (!result.ok) {
		if (result.reason === "not-found") return {
			ok: false,
			status: 404
		};
		return {
			ok: false,
			status: result.reason === "malformed" ? 422 : 502
		};
	}
	return {
		ok: true,
		doc: result.data,
		model: buildInvoiceReportModel(toInvoiceInput(result.data))
	};
}
export { loadInvoiceModel as n, ORDER_KEY_PATTERN as t };
