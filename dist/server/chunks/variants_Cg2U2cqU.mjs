// src/lib/commerce/variants.ts
/** Group the variant attributes by name, preserving option order. */
function variantGroups(variants) {
	const groups = [];
	const seen = /* @__PURE__ */ new Map();
	for (const variant of variants) for (const attribute of variant.attributes) {
		let group = seen.get(attribute.name);
		if (!group) {
			group = /* @__PURE__ */ new Set();
			seen.set(attribute.name, group);
			groups.push({
				name: attribute.name,
				values: []
			});
		}
		if (!group.has(attribute.value)) {
			group.add(attribute.value);
			groups.find((item) => item.name === attribute.name)?.values.push(attribute.value);
		}
	}
	return groups;
}
/** A value is sold out when every variant carrying it has no stock. */
function isVariantValueSoldOut(variants, name, value) {
	const carriers = variants.filter((variant) => variant.attributes.some((attribute) => attribute.name === name && attribute.value === value));
	return carriers.length > 0 && carriers.every((variant) => (variant.stock ?? 0) <= 0);
}
/** Resolve the unique variant matching EVERY selected value, or null when the
*  selection is incomplete or contradictory. */
function resolveVariant(variants, selection) {
	const entries = Object.entries(selection);
	if (entries.length === 0) return null;
	return variants.find((variant) => {
		const map = new Map(variant.attributes.map((attribute) => [attribute.name, attribute.value]));
		return entries.every(([name, value]) => map.get(name) === value);
	}) ?? null;
}
/** Resolve a variant by its numeric id (the `?variant=` URL contract).
*
* Guards non-integers and non-positive values so a junk query string resolves
* to "no variant" rather than accidentally matching the first entry.
*/
function variantById(variants, id) {
	if (typeof id !== "number" || !Number.isInteger(id) || id <= 0) return null;
	return variants.find((variant) => variant.id === id) ?? null;
}
/** The attribute selection that identifies exactly ONE variant.
*
* This is the inverse of `resolveVariant`: used to preselect the server-
* rendered `?variant=` choice and to seed the cart atom on hydration.
*/
function selectionForVariant(variant) {
	const selection = {};
	for (const attribute of variant.attributes) selection[attribute.name] = attribute.value;
	return selection;
}
/** Human label for a variant (`Standard / Oak`), used in titles and cards. */
function variantLabel(variant) {
	return variant.attributes.map((attribute) => attribute.value).join(" / ");
}
/** Serialize the attributes for the cart line-item shape (106 §1.1). */
function variantAttributes(variant) {
	return variant.attributes.map((attribute) => ({ ...attribute }));
}
export { variantById as a, variantAttributes as i, resolveVariant as n, variantGroups as o, selectionForVariant as r, variantLabel as s, isVariantValueSoldOut as t };
