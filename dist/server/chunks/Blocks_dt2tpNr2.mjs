import { h as maybeRenderHead, m as renderTemplate, s as renderComponent } from "./server_Bz0vtIX0.mjs";
import { t as createComponent } from "./astro-component_mF0FWdnH.mjs";
import { t as createAstro } from "./astro-global_Djs77Ecx.mjs";
import "./compiler_CLL-MVSN.mjs";
import { h as $$PortableText, t as PORTABLE_TEXT_COMPONENTS } from "./components_DHIvufX7.mjs";
// src/components/blocks/Blocks.astro
createAstro("https://astro.nvoos.cloud");
var $$Blocks = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Blocks;
	const { blocks } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div class="blocks" data-astro-cid-tpzcqkev>${renderComponent($$result, "PortableText", $$PortableText, {
		"value": blocks,
		"components": PORTABLE_TEXT_COMPONENTS,
		"data-astro-cid-tpzcqkev": true
	})}</div>`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/Blocks.astro", void 0);
export { $$Blocks as t };
