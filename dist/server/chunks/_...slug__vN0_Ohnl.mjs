import { t as __exportAll } from "./rolldown-runtime_BJohB4LM.mjs";
import { p as getProduct } from "./client_DhvHaxQG.mjs";
import { t as isPublished } from "./publish_DHIf2m0M.mjs";
import { n as normalizeProductMedia, r as sanitizeDescription } from "./normalize_3P-o4l4k.mjs";
import { r as textFromHtml } from "./llms_UtPTFhPA.mjs";
import { t as resolveSizeGuideBlock } from "./printful_pIvYKueo.mjs";
import { t as formatPrice } from "./money_D3wLOywT.mjs";
import { s as variantLabel } from "./variants_Cg2U2cqU.mjs";
import { r as plainTextToReportBlocks } from "./model_CK7Qd3F0.mjs";
import { t as renderReportPdf } from "./pdf_DtC5Z9pv.mjs";
// src/lib/report/product.ts
/** `null` stock means untracked (always sellable), 0 means sold out. */
function stockLabel(stock) {
	if (stock === null) return "In stock";
	return stock > 0 ? String(stock) : "Sold out";
}
/**
* Assemble the product spec sheet.
*
* Every block is plain text or a real table, so the PDF stays a share/print
* artifact of the same facts the PDP shows — never a screenshot.
*/
function buildProductReportModel(product, options = {}) {
	const blocks = [{
		kind: "paragraph",
		text: formatPrice(product.price)
	}];
	const description = (options.descriptionText ?? "").trim();
	if (description) blocks.push(...plainTextToReportBlocks(description));
	const variants = product.variants ?? [];
	if (variants.length > 0) blocks.push({
		kind: "table",
		caption: "Variants",
		head: [
			"Variant",
			"SKU",
			"Price",
			"Stock"
		],
		rows: variants.map((variant) => [
			variantLabel(variant),
			variant.sku,
			formatPrice(variant.price),
			stockLabel(variant.stock)
		])
	});
	if (options.sizeGuide) {
		const guide = options.sizeGuide;
		blocks.push({
			kind: "heading",
			level: 2,
			text: guide.title
		});
		blocks.push({
			kind: "table",
			head: ["Measurement", ...guide.columns],
			rows: guide.rows.map((row) => [row.label, ...row.values])
		});
		if (guide.note) blocks.push({
			kind: "note",
			text: guide.note
		});
	}
	return {
		title: product.name || "Product",
		generatedAt: (options.now ?? /* @__PURE__ */ new Date()).toISOString(),
		language: options.language ?? "en",
		blocks
	};
}
// src/pages/products/[id]/[...slug]/index.pdf.ts
var index_pdf_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var notFound = () => new Response("Product not found", { status: 404 });
var GET = async ({ params, url }) => {
	const id = Number(params.id ?? 0);
	if (!Number.isInteger(id) || id <= 0) return notFound();
	const raw = await getProduct(id, url);
	if (!raw || !isPublished(raw)) return notFound();
	const product = normalizeProductMedia(raw);
	const model = buildProductReportModel(product, {
		descriptionText: textFromHtml(sanitizeDescription(product.description)),
		sizeGuide: resolveSizeGuideBlock(product.sizeGuide)
	});
	try {
		const pdf = await renderReportPdf(model);
		const slug = (product.name || "product").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "product";
		return new Response(new Uint8Array(pdf), { headers: {
			"Content-Type": "application/pdf",
			"Content-Disposition": `inline; filename="${slug}.pdf"`,
			"Cache-Control": "public, max-age=300, s-maxage=300",
			"X-Robots-Tag": "noindex"
		} });
	} catch {
		return new Response("PDF generation failed", { status: 500 });
	}
};
// \0virtual:astro:page:src/pages/products/[id]/[...slug]/index.pdf@_@ts
var page = () => index_pdf_exports;
export { page };
