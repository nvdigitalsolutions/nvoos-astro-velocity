import { t as __exportAll } from "./rolldown-runtime_BJohB4LM.mjs";
import { n as loadInvoiceModel, t as ORDER_KEY_PATTERN } from "./order-invoice_Q2tPA7gc.mjs";
import { t as DOCX_CONTENT_TYPE } from "./mime_C64hz11o.mjs";
import { t as renderReportDocx } from "./docx_BqrSLGgg.mjs";
// src/pages/orders/[id]/invoice.docx.ts
var invoice_docx_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => false
});
var notFound = () => new Response("Order not found", { status: 404 });
var safeStem = (value) => value.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "invoice";
var GET = async ({ params, url }) => {
	const rawId = params.id ?? "";
	if (!/^\d{1,12}$/.test(rawId)) return notFound();
	const key = url.searchParams.get("key") ?? "";
	if (!ORDER_KEY_PATTERN.test(key)) return notFound();
	const loaded = await loadInvoiceModel(Number(rawId), key, process.env);
	if (!loaded.ok) {
		if (loaded.status === 404) return notFound();
		return new Response(loaded.status === 422 ? "Order data unavailable" : "Invoice service unavailable", {
			status: loaded.status,
			headers: { "cache-control": "no-store" }
		});
	}
	try {
		const docx = await renderReportDocx(loaded.model);
		return new Response(docx, { headers: {
			"Content-Type": DOCX_CONTENT_TYPE,
			"Content-Disposition": `attachment; filename="${safeStem(loaded.doc.number)}.docx"`,
			"Cache-Control": "private, no-store",
			"X-Robots-Tag": "noindex"
		} });
	} catch {
		console.error("[invoice] docx generation failed");
		return new Response("Invoice generation failed", { status: 500 });
	}
};
// \0virtual:astro:page:src/pages/orders/[id]/invoice.docx@_@ts
var page = () => invoice_docx_exports;
export { page };
