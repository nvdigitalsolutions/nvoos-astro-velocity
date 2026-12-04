import { h as maybeRenderHead, m as renderTemplate, x as addAttribute } from "./server_Bz0vtIX0.mjs";
import { t as createComponent } from "./astro-component_mF0FWdnH.mjs";
import { t as createAstro } from "./astro-global_Djs77Ecx.mjs";
import "./compiler_CLL-MVSN.mjs";
import { t as normalizeSizeGuideSpec } from "./spec_BSAk3T9n.mjs";
// src/components/blocks/SizeGuideBlock.astro
createAstro("https://astro.nvoos.cloud");
var $$SizeGuideBlock = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SizeGuideBlock;
	const guide = normalizeSizeGuideSpec(Astro.props.node);
	return renderTemplate`${guide && renderTemplate`${maybeRenderHead($$result)}<section class="block-size-guide" data-section="size-guide" data-astro-cid-khssulhp><p class="block-size-guide__title" data-astro-cid-khssulhp>${guide.title}</p><div class="block-size-guide__scroll" role="region"${addAttribute(guide.title, "aria-label")} tabindex="0" data-astro-cid-khssulhp><table data-astro-cid-khssulhp><caption class="sr-only" data-astro-cid-khssulhp>${guide.title}</caption><thead data-astro-cid-khssulhp><tr data-astro-cid-khssulhp><td data-astro-cid-khssulhp></td>${guide.columns.map((column) => renderTemplate`<th scope="col" data-astro-cid-khssulhp>${column}</th>`)}</tr></thead><tbody data-astro-cid-khssulhp>${guide.rows.map((row) => renderTemplate`<tr data-astro-cid-khssulhp><th scope="row" data-astro-cid-khssulhp>${row.label}</th>${row.values.map((value) => renderTemplate`<td data-astro-cid-khssulhp>${value}</td>`)}</tr>`)}</tbody></table></div>${guide.image && renderTemplate`<img class="block-size-guide__chart"${addAttribute(guide.image.src, "src")}${addAttribute(guide.image.alt, "alt")}${addAttribute(guide.image.width, "width")}${addAttribute(guide.image.height, "height")} loading="lazy" decoding="async" data-astro-cid-khssulhp>`}${guide.note && renderTemplate`<p class="block-size-guide__note" data-astro-cid-khssulhp>${guide.note}</p>`}</section>`}`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/SizeGuideBlock.astro", void 0);
export { $$SizeGuideBlock as t };
