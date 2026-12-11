import { s as variantLabel } from "./variants_Cg2U2cqU.mjs";
import { t as absoluteUrl } from "./url_C-9WkiDw.mjs";
// src/lib/seo/meta.ts
var SITE_NAME = "NV Store";
function pageTitle(...parts) {
	const tail = parts.filter(Boolean).join(" — ");
	return tail ? `${tail} | ${SITE_NAME}` : SITE_NAME;
}
/** Plain-text excerpt for meta descriptions (and schema text). */
function plainExcerpt(html, max = 160) {
	const text = html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
	if (text.length <= max) return text;
	return `${text.slice(0, max - 1).trimEnd()}\u2026`;
}
/**
* Build PDP meta.
*
* A `?variant=` page is a real, self-canonical URL (Google's product-variant
* contract): the title names the variant, the canonical and `og:url` carry the
* query, and the image is the variant's own when it has one. Without a
* variant the output is byte-identical to the pre-variant builder.
*/
function metaForProduct(product, site, variant = null) {
	const base = absoluteUrl(site, `/products/${product.id}/`);
	const canonical = variant ? `${base}?variant=${variant.id}` : base;
	const label = variant ? variantLabel(variant) : "";
	const description = plainExcerpt(product.description);
	const title = pageTitle(product.name, label || void 0);
	const image = absoluteUrl(site, variant?.image ?? product.image);
	return {
		title,
		description,
		canonical,
		og: {
			type: "product",
			title,
			description,
			image,
			url: canonical
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			image
		}
	};
}
export { pageTitle as n, plainExcerpt as r, metaForProduct as t };
