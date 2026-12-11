import { t as absoluteUrl } from "./url_C-9WkiDw.mjs";
// src/lib/seo/jsonld.ts
/** The one builder every route calls. */
function jsonLdFor(kind) {
	if (kind.type === "Product") return [kind.product.variants && kind.product.variants.length > 0 ? productGroupJsonLd(kind.product, kind.site, kind.currency) : productJsonLd(kind.product, kind.site, kind.currency), breadcrumbJsonLd(kind.breadcrumb)];
	return [{
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		name: kind.name,
		url: kind.url,
		breadcrumb: {
			"@type": "BreadcrumbList",
			itemListElement: kind.breadcrumb.map((item, index) => ({
				"@type": "ListItem",
				position: index + 1,
				name: item.name,
				item: item.url
			}))
		}
	}];
}
/** Thin wrapper for PLP call sites. */
function collectionPageJsonLd(args) {
	return jsonLdFor({
		type: "CollectionPage",
		...args
	})[0];
}
/** Product + Offer (+ AggregateRating when the contract provides a rating).
*  Variable products (106 §1.1) emit an Offer[] over the variants instead of
*  the single base-price offer — schema-dts-typed so vocabulary drift fails
*  `astro check`. */
function productJsonLd(product, site, currency) {
	const canonical = absoluteUrl(site, `/products/${product.id}/`);
	const images = [product.image, ...product.images].filter(Boolean);
	const offer = {
		"@type": "Offer",
		price: String(product.price),
		priceCurrency: currency,
		availability: "https://schema.org/InStock",
		url: canonical
	};
	if (product.oldPrice !== null && product.oldPrice > product.price) offer.priceValidUntil = new Date(Date.now() + 2592e6).toISOString().slice(0, 10);
	const data = {
		"@context": "https://schema.org",
		"@type": "Product",
		name: product.name,
		description: stripHtml(product.description).slice(0, 300),
		url: canonical,
		offers: product.variants && product.variants.length > 0 ? product.variants.map((variant) => variantOfferJsonLd(variant, canonical, currency)) : offer
	};
	if (images.length > 0) data.image = images;
	if (product.brand) data.brand = {
		"@type": "Brand",
		name: product.brand.name
	};
	if (product.rating !== null) data.aggregateRating = {
		"@type": "AggregateRating",
		ratingValue: String(product.rating),
		bestRating: "5"
	};
	return data;
}
/** One variant offer (106 §1.1) — schema-dts `Offer` vocabulary. */
function variantOfferJsonLd(variant, canonical, currency) {
	const typed = {
		"@type": "Offer",
		price: String(variant.price),
		priceCurrency: currency,
		sku: variant.sku,
		availability: variantAvailability(variant.stock),
		url: `${canonical}?variant=${variant.id}`
	};
	if (variant.oldPrice !== null && variant.oldPrice > variant.price) typed.priceValidUntil = new Date(Date.now() + 2592e6).toISOString().slice(0, 10);
	return typed;
}
/**
* schema.org availability for a variant.
*
* `null` is NOT "zero": the bridge emits null when WooCommerce does not manage
* stock for the variation (`WooProductSource::transform_variants`). Treating it
* as 0 marked every untracked print-on-demand variant `OutOfStock` in
* structured data — the exact catalog a POD store ships.
*/
function variantAvailability(stock) {
	if (stock === null || stock === void 0) return "https://schema.org/InStock";
	return stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock";
}
/**
* Attribute name → the schema.org term Google accepts in `ProductGroup.variesBy`.
* Only the six documented properties are mapped; anything else stays a
* variant-level `additionalProperty` rather than inventing a term.
*/
var VARIES_BY = {
	color: "https://schema.org/color",
	colour: "https://schema.org/color",
	size: "https://schema.org/size",
	material: "https://schema.org/material",
	pattern: "https://schema.org/pattern",
	gender: "https://schema.org/suggestedGender",
	age: "https://schema.org/suggestedAge",
	"age group": "https://schema.org/suggestedAge"
};
/** Attribute name → the direct `Product` property that carries its value. */
var VARIANT_PROPERTY = {
	color: "color",
	colour: "color",
	size: "size",
	material: "material",
	pattern: "pattern"
};
/**
* Payload guard. A 500-variant product would otherwise nest half a megabyte
* of JSON-LD into the head of one page; the first 512 variants are far more
* than any real apparel catalog per product.
*/
var MAX_VARIANTS = 512;
var attributeKey = (name) => name.trim().toLowerCase();
/**
* `ProductGroup` + nested variant `Product`s — Google's documented shape for
* variants selectable on a single page (one canonical URL, `?variant=` per
* selection). Emitting this instead of `Product.offers[]` is what makes a
* variable product eligible for variant display in merchant listings.
*
* Ref: https://developers.google.com/search/docs/appearance/structured-data/product-variants
*/
function productGroupJsonLd(product, site, currency) {
	const canonical = absoluteUrl(site, `/products/${product.id}/`);
	const variants = (product.variants ?? []).slice(0, MAX_VARIANTS);
	const seen = /* @__PURE__ */ new Set();
	const variesBy = [];
	for (const variant of variants) for (const attribute of variant.attributes) {
		const term = VARIES_BY[attributeKey(attribute.name)];
		if (term && !seen.has(term)) {
			seen.add(term);
			variesBy.push(term);
		}
	}
	const data = {
		"@context": "https://schema.org",
		"@type": "ProductGroup",
		name: product.name,
		description: stripHtml(product.description).slice(0, 300),
		url: canonical,
		productGroupID: String(product.id),
		hasVariant: variants.map((variant) => variantProductJsonLd(variant, product, canonical, currency))
	};
	if (variesBy.length > 0) data.variesBy = variesBy;
	const images = [product.image, ...product.images].filter(Boolean);
	if (images.length > 0) data.image = images;
	if (product.brand) data.brand = {
		"@type": "Brand",
		name: product.brand.name
	};
	if (product.rating !== null) data.aggregateRating = {
		"@type": "AggregateRating",
		ratingValue: String(product.rating),
		bestRating: "5"
	};
	return data;
}
/**
* One nested variant `Product`: the variant-identifying properties, the SKU,
* its own image, and a single `Offer`. Properties Google does not recognise in
* `variesBy` (e.g. `Fit`) ride `additionalProperty` so nothing is lost.
*/
function variantProductJsonLd(variant, product, canonical, currency) {
	const attributes = variant.attributes.map((attribute) => ({
		name: attribute.name.trim(),
		key: attributeKey(attribute.name),
		value: attribute.value
	}));
	const label = attributes.map((attribute) => attribute.value).filter(Boolean).join(" / ");
	const data = {
		"@type": "Product",
		name: label ? `${product.name} — ${label}` : product.name,
		sku: variant.sku,
		offers: variantOfferJsonLd(variant, canonical, currency)
	};
	const image = variant.image ?? product.image;
	if (image) data.image = image;
	const additional = [];
	for (const attribute of attributes) {
		const direct = VARIANT_PROPERTY[attribute.key];
		if (direct) data[direct] = attribute.value;
		else if (attribute.name) additional.push({
			"@type": "PropertyValue",
			name: attribute.name,
			value: attribute.value
		});
	}
	if (additional.length > 0) data.additionalProperty = additional;
	return data;
}
/** BreadcrumbList — Home → (Category) → Product. */
function breadcrumbJsonLd(items) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: item.name,
			item: item.url
		}))
	};
}
/** Organization — site-wide, rendered once in the base layout. */
function organizationJsonLd(name, site, logoUrl) {
	const data = {
		"@context": "https://schema.org",
		"@type": "Organization",
		name,
		url: absoluteUrl(site, "/")
	};
	if (logoUrl) data.logo = logoUrl;
	return data;
}
/** WebPage — CMS pages (106 §2, schema-dts vocabulary like CollectionPage). */
function webPageJsonLd(args) {
	return {
		"@context": "https://schema.org",
		"@type": "WebPage",
		name: args.name,
		url: args.url,
		...args.description ? { description: args.description } : {},
		breadcrumb: {
			"@type": "BreadcrumbList",
			itemListElement: args.breadcrumb.map((item, index) => ({
				"@type": "ListItem",
				position: index + 1,
				name: item.name,
				item: item.url
			}))
		}
	};
}
/** BlogPosting — blog posts (106 §2). Dates are ISO-8601 strings or omitted. */
function blogPostingJsonLd(args) {
	return {
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: args.title,
		url: args.url,
		mainEntityOfPage: args.url,
		...args.description ? { description: args.description } : {},
		...args.datePublished ? { datePublished: args.datePublished } : {},
		...args.dateModified ? { dateModified: args.dateModified } : {},
		...args.image ? { image: args.image } : {},
		author: {
			"@type": "Organization",
			name: "NV Store"
		}
	};
}
/** WebSite (+ SearchAction) — home page only. */
function webSiteJsonLd(name, site) {
	return {
		"@context": "https://schema.org",
		"@type": "WebSite",
		name,
		url: absoluteUrl(site, "/"),
		potentialAction: {
			"@type": "SearchAction",
			target: {
				"@type": "EntryPoint",
				urlTemplate: `${absoluteUrl(site, "/").replace(/\/+$/, "")}/search?q={search_term_string}`
			},
			"query-input": "required name=search_term_string"
		}
	};
}
/** Strip tags for schema text fields. */
function stripHtml(html) {
	return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}
export { organizationJsonLd as a, jsonLdFor as i, breadcrumbJsonLd as n, webPageJsonLd as o, collectionPageJsonLd as r, webSiteJsonLd as s, blogPostingJsonLd as t };
