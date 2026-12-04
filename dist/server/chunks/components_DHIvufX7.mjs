import { C as unescapeHTML, c as Fragment$2, d as renderSlot, h as maybeRenderHead, m as renderTemplate, s as renderComponent, t as spreadAttributes, x as addAttribute } from "./server_Bz0vtIX0.mjs";
import { t as createComponent } from "./astro-component_mF0FWdnH.mjs";
import { t as createAstro } from "./astro-global_Djs77Ecx.mjs";
import { m as renderScript } from "./BaseLayout_E7mufo7E.mjs";
import "./compiler_CLL-MVSN.mjs";
import { t as $$ProductGrid } from "./ProductGrid_B2AKNB7A.mjs";
import { g as getPromotions, p as getProduct } from "./client_DhvHaxQG.mjs";
import { a as $$UiAccordionItem, i as $$UiTabs, n as $$UiTabsTab, o as $$UiAccordion, r as $$UiTabsList, t as $$UiTabsPanel } from "./UiTabsPanel_DyNrQ8iZ.mjs";
import { n as normalizeCalendarSpec, t as normalizeChartSpec } from "./spec_DyRQ2QUp.mjs";
import { t as $$SizeGuideBlock } from "./SizeGuideBlock_BhGb9EHR.mjs";
import { c as readAvailabilityBase, i as isIsoDate, n as buildAvailabilityUrl, o as normalizeAvailability, r as formatSlotLabel, s as partySizes, t as bookingSpecFromNode, u as todayIso } from "./spec_B8EYni3v.mjs";
import { t as isSafeHref } from "./portable-text_CM3fyLz9.mjs";
import { useEffect, useRef, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { LIST_NEST_MODE_HTML, buildMarksTree, isPortableTextBlock, isPortableTextListItemBlock, isPortableTextToolkitList, isPortableTextToolkitSpan, isPortableTextToolkitTextNode, nestLists } from "@portabletext/toolkit";
// node_modules/@portabletext/astro/lib/internal.ts
/**
* Returns true if `it` is component
*/
function isComponent(it) {
	return typeof it === "function";
}
/**
* Merges two {@link SomePortableTextComponents} objects, giving priority to overrides.
*
* This function combines two component objects used in Portable Text rendering.
* If both objects have the same key, the value from `overrides` takes precedence.
* This is useful for customizing the rendering of specific components while keeping
* the default behavior for others.
*
* @typeParam Components - The type of the base components object.
* @typeParam Overrides - The type of the overrides components object.
*
* @param components - The base components object.
* @param overrides - The overrides components object.
*
* @returns A new object with the merged components.
*/
function mergeComponents(components, overrides) {
	const cmps = { ...components };
	for (const [key, override] of Object.entries(overrides)) {
		const current = components[key];
		cmps[key] = !current || isComponent(override) || isComponent(current) ? override : {
			...current,
			...override
		};
	}
	return cmps;
}
/**
* Builds the name of the slot that renders the given node type, optionally
* scoped to a specific `type` such as a block style or a mark type.
* @internal
*/
function toSlotName(nodeType, type) {
	return type ? `${nodeType}:${type}` : nodeType;
}
var nodeComponentsMap = /* @__PURE__ */ new WeakMap();
/**
* Binds the resolved components to a specific node object.
* @internal
*
* @remarks
* This uses the node's _object reference_ as the key. This enables the `Context` API via
* `usePortableText` to look up which components were assigned to this specific node during rendering.
*
* @param node - The node object to be used as the key.
* @param Default - The resolved default component for this node.
* @param Unknown - The resolved fallback (unknown) component for this node.
*/
function setNodeComponents(node, Default, Unknown) {
	nodeComponentsMap.set(node, {
		Default,
		Unknown
	});
}
/**
* Retrieves the components bound to a specific node object.
* @internal
*
* @param node - The node object to look up (by reference).
* @returns The component pair, or `undefined` if this exact node object was not registered.
*/
function getNodeComponents(node) {
	return nodeComponentsMap.get(node);
}
// node_modules/@portabletext/astro/lib/warnings.ts
var getTemplate = (prop, type) => `PortableText [components.${prop}] is missing "${type}"`;
var unknownTypeWarning = (type) => getTemplate("type", type);
var unknownMarkWarning = (markType) => getTemplate("mark", markType);
var unknownBlockWarning = (style) => getTemplate("block", style);
var unknownListWarning = (listItem) => getTemplate("list", listItem);
var unknownListItemWarning = (listStyle) => getTemplate("listItem", listStyle);
var getWarningMessage = (nodeType, type) => {
	return {
		block: unknownBlockWarning,
		list: unknownListWarning,
		listItem: unknownListItemWarning,
		mark: unknownMarkWarning,
		type: unknownTypeWarning
	}[nodeType](type);
};
function printWarning(message) {
	console.warn(message);
}
// node_modules/@portabletext/astro/lib/context.ts
var key = Symbol("@portabletext/astro");
/**
* This function returns rendering utility functions within a Portable Text tree. It should
* only be used within an Astro component that has been passed into the PortableText `components` prop.
* It follows a naming convention similar to React hooks, though it is not a hook as such.
*
* @param node - The Portable Text node that was passed into the Astro component
* @returns Rendering utility functions
*/
function usePortableText(node) {
	if (!(key in globalThis)) throw new Error(`PortableText "context" has not been initialised`);
	return globalThis[key](node);
}
// node_modules/@portabletext/astro/components/Block.astro
createAstro("https://astro.nvoos.cloud");
var $$Block = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Block;
	const props = Astro.props;
	const { node, index, isInline, ...attrs } = props;
	const styleIs = (style) => style === node.style;
	const { getUnknownComponent } = usePortableText(node);
	const UnknownStyle = getUnknownComponent();
	return renderTemplate`${styleIs("h1") ? renderTemplate`${maybeRenderHead($$result)}<h1${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</h1>` : styleIs("h2") ? renderTemplate`<h2${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</h2>` : styleIs("h3") ? renderTemplate`<h3${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</h3>` : styleIs("h4") ? renderTemplate`<h4${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</h4>` : styleIs("h5") ? renderTemplate`<h5${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</h5>` : styleIs("h6") ? renderTemplate`<h6${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</h6>` : styleIs("blockquote") ? renderTemplate`<blockquote${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</blockquote>` : styleIs("normal") ? renderTemplate`<p${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</p>` : renderTemplate`${renderComponent($$result, "UnknownStyle", UnknownStyle, { ...props }, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`}`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/node_modules/@portabletext/astro/components/Block.astro", void 0);
// node_modules/@portabletext/astro/components/HardBreak.astro
var $$HardBreak = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<br>`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/node_modules/@portabletext/astro/components/HardBreak.astro", void 0);
// node_modules/@portabletext/astro/components/List.astro
createAstro("https://astro.nvoos.cloud");
var $$List = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$List;
	const { node, index, isInline, ...attrs } = Astro.props;
	const listItemIs = (listItem) => listItem === node.listItem;
	return renderTemplate`${listItemIs("menu") ? renderTemplate`${maybeRenderHead($$result)}<menu${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</menu>` : listItemIs("number") ? renderTemplate`<ol${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</ol>` : renderTemplate`<ul${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</ul>`}`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/node_modules/@portabletext/astro/components/List.astro", void 0);
// node_modules/@portabletext/astro/components/ListItem.astro
createAstro("https://astro.nvoos.cloud");
var $$ListItem = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ListItem;
	const { node, index, isInline, ...attrs } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<li${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</li>`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/node_modules/@portabletext/astro/components/ListItem.astro", void 0);
// node_modules/@portabletext/astro/components/Mark.astro
createAstro("https://astro.nvoos.cloud");
var $$Mark = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Mark;
	const props = Astro.props;
	const { node, index, isInline, ...attrs } = props;
	const markTypeIs = (markType) => markType === node.markType;
	const { getUnknownComponent } = usePortableText(node);
	const UnknownMarkType = getUnknownComponent();
	return renderTemplate`${markTypeIs("code") ? renderTemplate`${maybeRenderHead($$result)}<code${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</code>` : markTypeIs("em") ? renderTemplate`<em${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</em>` : markTypeIs("link") ? renderTemplate`<a${addAttribute(node.markDef.href, "href")}${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</a>` : markTypeIs("strike-through") ? renderTemplate`<del${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</del>` : markTypeIs("strong") ? renderTemplate`<strong${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</strong>` : markTypeIs("underline") ? renderTemplate`<span style="text-decoration: underline;"${spreadAttributes(attrs)}>${renderSlot($$result, $$slots["default"])}</span>` : renderTemplate`${renderComponent($$result, "UnknownMarkType", UnknownMarkType, { ...props }, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`}`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/node_modules/@portabletext/astro/components/Mark.astro", void 0);
// node_modules/@portabletext/astro/components/Text.astro
createAstro("https://astro.nvoos.cloud");
var $$Text = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Text;
	const { node } = Astro.props;
	return renderTemplate`${node.text}`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/node_modules/@portabletext/astro/components/Text.astro", void 0);
// node_modules/@portabletext/astro/components/UnknownBlock.astro
var $$UnknownBlock = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<p data-portabletext-unknown="block">${renderSlot($$result, $$slots["default"])}</p>`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/node_modules/@portabletext/astro/components/UnknownBlock.astro", void 0);
// node_modules/@portabletext/astro/components/UnknownList.astro
var $$UnknownList = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<ul data-portabletext-unknown="list">${renderSlot($$result, $$slots["default"])}</ul>`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/node_modules/@portabletext/astro/components/UnknownList.astro", void 0);
// node_modules/@portabletext/astro/components/UnknownListItem.astro
var $$UnknownListItem = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<li data-portabletext-unknown="listitem">${renderSlot($$result, $$slots["default"])}</li>`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/node_modules/@portabletext/astro/components/UnknownListItem.astro", void 0);
// node_modules/@portabletext/astro/components/UnknownMark.astro
var $$UnknownMark = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<span data-portabletext-unknown="mark">${renderSlot($$result, $$slots["default"])}</span>`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/node_modules/@portabletext/astro/components/UnknownMark.astro", void 0);
// node_modules/@portabletext/astro/components/UnknownType.astro
createAstro("https://astro.nvoos.cloud");
var $$UnknownType = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$UnknownType;
	const { node, isInline } = Astro.props;
	const warning = getWarningMessage("type", node._type);
	return renderTemplate`${isInline ? renderTemplate`${maybeRenderHead($$result)}<span style="display:none" data-portabletext-unknown="type">${warning}</span>` : renderTemplate`<div style="display:none" data-portabletext-unknown="type">${warning}</div>`}`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/node_modules/@portabletext/astro/components/UnknownType.astro", void 0);
// node_modules/@portabletext/astro/components/PortableText.astro
createAstro("https://astro.nvoos.cloud");
var $$PortableText = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PortableText;
	const { value, components: componentOverrides = {}, listNestingMode = LIST_NEST_MODE_HTML, onMissingComponent = true } = Astro.props;
	const components = mergeComponents({
		type: {},
		unknownType: $$UnknownType,
		block: {
			h1: $$Block,
			h2: $$Block,
			h3: $$Block,
			h4: $$Block,
			h5: $$Block,
			h6: $$Block,
			blockquote: $$Block,
			normal: $$Block
		},
		unknownBlock: $$UnknownBlock,
		list: {
			bullet: $$List,
			number: $$List,
			menu: $$List
		},
		unknownList: $$UnknownList,
		listItem: {
			bullet: $$ListItem,
			number: $$ListItem,
			menu: $$ListItem
		},
		unknownListItem: $$UnknownListItem,
		mark: {
			code: $$Mark,
			em: $$Mark,
			link: $$Mark,
			"strike-through": $$Mark,
			strong: $$Mark,
			underline: $$Mark
		},
		unknownMark: $$UnknownMark,
		text: $$Text,
		hardBreak: $$HardBreak
	}, componentOverrides);
	const noop = () => {};
	const missingComponentHandler = ((handler) => {
		if (typeof handler === "function") return handler;
		return !handler ? noop : printWarning;
	})(onMissingComponent);
	const asComponentProps = (node, index, isInline) => ({
		node,
		index,
		isInline
	});
	const provideComponent = (nodeType, type, fallbackComponent) => {
		const component = ((entry) => {
			return entry[type] || entry;
		})(components[nodeType]);
		if (isComponent(component)) return component;
		missingComponentHandler(getWarningMessage(nodeType, type), {
			nodeType,
			type
		});
		return fallbackComponent;
	};
	let fallbackRenderOptions;
	const portableTextRender = (options, isInline) => {
		if (!fallbackRenderOptions) throw new Error("[PortableText portableTextRender] fallbackRenderOptions is undefined");
		const renderChildren = (children, inline = false) => {
			return children?.map(portableTextRender(options, inline)) ?? [];
		};
		const renderOptions = {
			...fallbackRenderOptions,
			...options
		};
		return function renderNode(node, index) {
			function run({ nodeType, type, handler, resolveComponent, props, children }) {
				let component;
				const handlerProps = {
					get Component() {
						return component ??= resolveComponent();
					},
					props,
					children
				};
				const slotRenderer = provideSlot(nodeType, type);
				if (slotRenderer) return slotRenderer([handlerProps]);
				if (!isComponent(handler)) throw new Error(`[PortableText render] No handler found for node type ${node._type}.`);
				return handler(handlerProps);
			}
			if (isPortableTextToolkitList(node)) {
				const listType = node.listItem;
				const UnknownComponent = components.unknownList ?? $$UnknownList;
				setNodeComponents(node, $$List, UnknownComponent);
				return run({
					nodeType: "list",
					type: listType,
					handler: renderOptions.list,
					resolveComponent: () => provideComponent("list", listType, UnknownComponent),
					props: asComponentProps(node, index, false),
					children: renderChildren(node.children, false)
				});
			}
			if (isPortableTextListItemBlock(node)) {
				const { listItem, ...blockNode } = node;
				const isStyled = node.style && node.style !== "normal";
				node.children = isStyled ? renderNode(blockNode, index) : buildMarksTree(node);
				const UnknownComponent = components.unknownListItem ?? $$UnknownListItem;
				setNodeComponents(node, $$ListItem, UnknownComponent);
				return run({
					nodeType: "listItem",
					type: listItem,
					handler: renderOptions.listItem,
					resolveComponent: () => provideComponent("listItem", listItem, UnknownComponent),
					props: asComponentProps(node, index, false),
					children: isStyled ? node.children : renderChildren(node.children, true)
				});
			}
			if (isPortableTextToolkitSpan(node)) {
				const markType = node.markType;
				const UnknownComponent = components.unknownMark ?? $$UnknownMark;
				setNodeComponents(node, $$Mark, UnknownComponent);
				return run({
					nodeType: "mark",
					type: markType,
					handler: renderOptions.mark,
					resolveComponent: () => provideComponent("mark", markType, UnknownComponent),
					props: asComponentProps(node, index, true),
					children: renderChildren(node.children, true)
				});
			}
			if (isPortableTextBlock(node)) {
				node.style ??= "normal";
				node.children = buildMarksTree(node);
				const style = node.style;
				const UnknownComponent = components.unknownBlock ?? $$UnknownBlock;
				setNodeComponents(node, $$Block, UnknownComponent);
				return run({
					nodeType: "block",
					type: style,
					handler: renderOptions.block,
					resolveComponent: () => provideComponent("block", style, UnknownComponent),
					props: asComponentProps(node, index, false),
					children: renderChildren(node.children, true)
				});
			}
			if (isPortableTextToolkitTextNode(node)) {
				const isHardBreak = "\n" === node.text;
				const props = asComponentProps(node, index, true);
				if (isHardBreak) return run({
					nodeType: "hardBreak",
					handler: renderOptions.hardBreak,
					resolveComponent: () => isComponent(components.hardBreak) ? components.hardBreak : $$HardBreak,
					props
				});
				return run({
					nodeType: "text",
					handler: renderOptions.text,
					resolveComponent: () => isComponent(components.text) ? components.text : $$Text,
					props
				});
			}
			const customType = node._type;
			const UnknownComponent = components.unknownType ?? $$UnknownType;
			return run({
				nodeType: "type",
				type: customType,
				handler: renderOptions.type,
				resolveComponent: () => provideComponent("type", customType, UnknownComponent),
				props: asComponentProps(node, index, isInline ?? false)
			});
		};
	};
	globalThis[key] = (node) => ({
		getDefaultComponent: provideDefaultComponent.bind(null, node),
		getUnknownComponent: provideUnknownComponent.bind(null, node),
		render: (options) => node.children?.map(portableTextRender(options))
	});
	const provideDefaultComponent = (node) => {
		const DefaultComponent = getNodeComponents(node)?.Default;
		if (DefaultComponent) return DefaultComponent;
		if (isPortableTextToolkitList(node)) return $$List;
		if (isPortableTextListItemBlock(node)) return $$ListItem;
		if (isPortableTextToolkitSpan(node)) return $$Mark;
		if (isPortableTextBlock(node)) return $$Block;
		if (isPortableTextToolkitTextNode(node)) return "\n" === node.text ? $$HardBreak : $$Text;
		return $$UnknownType;
	};
	const provideUnknownComponent = (node) => {
		const UnknownComponent = getNodeComponents(node)?.Unknown;
		if (UnknownComponent) return UnknownComponent;
		if (isPortableTextToolkitList(node)) return components.unknownList ?? $$UnknownList;
		if (isPortableTextListItemBlock(node)) return components.unknownListItem ?? $$UnknownListItem;
		if (isPortableTextToolkitSpan(node)) return components.unknownMark ?? $$UnknownMark;
		if (isPortableTextBlock(node)) return components.unknownBlock ?? $$UnknownBlock;
		if (!isPortableTextToolkitTextNode(node)) return components.unknownType ?? $$UnknownType;
		throw new Error(`[PortableText getUnknownComponent] Unable to provide component with node type ${node._type}`);
	};
	const nodes = nestLists(Array.isArray(value) ? value : value ? [value] : [], listNestingMode);
	const render = (options) => {
		fallbackRenderOptions = options;
		return portableTextRender(options);
	};
	const createSlotRenderer = (slotName) => Astro.slots.render.bind(Astro.slots, slotName);
	const slotRenderers = /* @__PURE__ */ new Map();
	const provideSlotRenderer = (slotName) => {
		if (!slotRenderers.has(slotName)) slotRenderers.set(slotName, Astro.slots.has(slotName) ? createSlotRenderer(slotName) : void 0);
		return slotRenderers.get(slotName);
	};
	const provideSlot = (nodeType, type) => (type ? provideSlotRenderer(toSlotName(nodeType, type)) : void 0) ?? provideSlotRenderer(nodeType);
	return renderTemplate`${(() => {
		const renderNode = ({ Component, props, children }) => renderTemplate`${renderComponent($$result, "Component", Component, { ...props }, { "default": ($$result) => renderTemplate`${children}` })}`;
		return nodes.map(render({
			type: renderNode,
			block: renderNode,
			list: renderNode,
			listItem: renderNode,
			mark: renderNode,
			text: renderNode,
			hardBreak: renderNode
		}));
	})()}`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/node_modules/@portabletext/astro/components/PortableText.astro", void 0);
// src/components/blocks/HeroBlock.astro
createAstro("https://astro.nvoos.cloud");
var $$HeroBlock = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$HeroBlock;
	const { node } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<section class="block-hero" data-section="hero" data-astro-cid-fsitonhv><h2 data-astro-cid-fsitonhv>${node.title}</h2>${node.lede && renderTemplate`<p class="block-hero__lede" data-astro-cid-fsitonhv>${node.lede}</p>`}</section>`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/HeroBlock.astro", void 0);
// src/components/blocks/ImageBlock.astro
createAstro("https://astro.nvoos.cloud");
var $$ImageBlock = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ImageBlock;
	const { node } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<figure class="block-image" data-section="image" data-astro-cid-lwhdxrkg><img${addAttribute(node.src, "src")}${addAttribute(node.alt, "alt")} loading="lazy" decoding="async" data-astro-cid-lwhdxrkg></figure>`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/ImageBlock.astro", void 0);
// src/lib/gallery/spec.ts
var SITE_ASSET = /^(?:\/(?!\/)|https:\/\/)/;
var MAX_ITEMS = 24;
var MAX_TITLE$1 = 120;
var MAX_CAPTION$1 = 300;
var MAX_ALT = 300;
var MAX_DIMENSION = 2e4;
var MAX_SRCSET = 1200;
var MAX_SIZES = 300;
/** A `srcset` descriptor is a width (`480w`) or pixel density (`1.5x`). */
var SRCSET_DESCRIPTOR = /^\d+(?:\.\d+)?[wx]$/;
var asObject$1 = (value) => value && typeof value === "object" && !Array.isArray(value) ? value : null;
var asText$1 = (value, max) => typeof value === "string" && value.trim() !== "" ? value.trim().slice(0, max) : void 0;
/** FNV-1a (32-bit) — stable across processes and Node versions. */
function hash32$1(input) {
	let hash = 2166136261;
	for (let index = 0; index < input.length; index += 1) {
		hash ^= input.charCodeAt(index);
		hash = Math.imul(hash, 16777619);
	}
	return (hash >>> 0).toString(36);
}
var slugify$1 = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
/**
* Derive the gallery's anchor base.
*
* `_key` (the Portable Text identity) wins so a repeated fixture stays unique;
* otherwise the content is hashed, which is stable for the same payload.
*/
function galleryAnchor(input) {
	const source = asObject$1(input);
	const key = asText$1(source?._key, MAX_TITLE$1);
	if (key) {
		const slug = slugify$1(key);
		if (slug) return `gallery-${slug}`;
	}
	return `gallery-${hash32$1(JSON.stringify(source?.items ?? source ?? ""))}`;
}
function asDimension(value) {
	return typeof value === "number" && Number.isInteger(value) && value > 0 && value <= MAX_DIMENSION ? value : void 0;
}
function asColumns(value) {
	return value === 2 || value === 3 || value === 4 ? value : 3;
}
/**
* Re-validate a `srcset` candidate list.
*
* The value is a comma-separated list of `URL [descriptor]` pairs. Each URL
* must pass the same `SITE_ASSET` rule as `src`, and each descriptor must be a
* `NNw`/`N.Nx` token. Malformed candidates are dropped individually — one bad
* URL must not silence the whole responsive set.
*/
function asSrcset(value) {
	if (typeof value !== "string" || value.trim() === "") return;
	const candidates = [];
	for (const raw of value.split(",")) {
		const parts = raw.trim().split(/\s+/).filter(Boolean);
		const url = parts[0];
		if (!url || !SITE_ASSET.test(url) || parts.length > 2) continue;
		const descriptor = parts[1];
		if (descriptor && !SRCSET_DESCRIPTOR.test(descriptor)) continue;
		candidates.push(descriptor ? `${url} ${descriptor}` : url);
	}
	return candidates.length > 0 ? candidates.join(", ").slice(0, MAX_SRCSET) : void 0;
}
/**
* Bound a `sizes` hint. This is a media-condition string, not a URL, so the
* guard is structural: no markup delimiters and no declaration separators. The
* renderer escapes the attribute as well; this is the schema half of the
* two-gate rule.
*/
function asSizes(value) {
	if (typeof value !== "string") return;
	const trimmed = value.trim();
	if (trimmed === "" || trimmed.length > MAX_SIZES) return;
	return /[<>{};`"']/.test(trimmed) ? void 0 : trimmed;
}
/**
* Normalize any accepted payload into a renderable gallery, or null when no
* item survives validation. Items with an unsafe URL or a missing `alt` are
* dropped rather than rendered broken.
*/
function normalizeGallerySpec(input) {
	const source = asObject$1(input);
	if (!source || !Array.isArray(source.items)) return null;
	const anchor = galleryAnchor(source);
	const items = [];
	for (const raw of source.items.slice(0, MAX_ITEMS)) {
		const entry = asObject$1(raw);
		if (!entry) continue;
		const src = asText$1(entry.src, 500);
		if (!src || !SITE_ASSET.test(src) || typeof entry.alt !== "string") continue;
		items.push({
			src,
			alt: entry.alt.trim().slice(0, MAX_ALT),
			caption: asText$1(entry.caption, MAX_CAPTION$1),
			width: asDimension(entry.width),
			height: asDimension(entry.height),
			srcset: asSrcset(entry.srcset),
			sizes: asSizes(entry.sizes),
			id: `${anchor}-${items.length + 1}`,
			index: items.length,
			label: ""
		});
	}
	if (items.length === 0) return null;
	for (const item of items) {
		const base = `Image ${item.index + 1} of ${items.length}`;
		item.label = item.caption ? `${base}: ${item.caption}` : base;
	}
	return {
		anchor,
		title: asText$1(source.title, MAX_TITLE$1),
		caption: asText$1(source.caption, MAX_CAPTION$1),
		columns: asColumns(source.columns),
		items
	};
}
// src/components/blocks/GalleryBlock.astro
createAstro("https://astro.nvoos.cloud");
var $$GalleryBlock = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$GalleryBlock;
	const gallery = normalizeGallerySpec(Astro.props.node);
	const sizesFor = (columns) => `(max-width: 640px) 50vw, calc(100vw / ${columns})`;
	return renderTemplate`${gallery && renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<figure class="block block-gallery" data-section="gallery"${addAttribute(gallery.anchor, "id")} data-astro-cid-3a3ylmkn>${gallery.title && renderTemplate`<p class="block-gallery__title" data-astro-cid-3a3ylmkn>${gallery.title}</p>`}<ul class="block-gallery__grid" role="list"${addAttribute(`--gallery-cols:${gallery.columns}`, "style")} data-astro-cid-3a3ylmkn>${gallery.items.map((item) => renderTemplate`<li class="block-gallery__cell" data-astro-cid-3a3ylmkn><a class="block-gallery__trigger"${addAttribute(`#${item.id}`, "href")}${addAttribute(item.label, "aria-label")} data-astro-cid-3a3ylmkn><img${addAttribute(item.src, "src")}${addAttribute(item.srcset, "srcset")}${addAttribute(item.srcset ? item.sizes ?? sizesFor(gallery.columns) : void 0, "sizes")}${addAttribute(item.alt, "alt")} loading="lazy" decoding="async"${addAttribute(item.width, "width")}${addAttribute(item.height, "height")} data-astro-cid-3a3ylmkn></a></li>`)}</ul>${gallery.caption && renderTemplate`<figcaption class="block-gallery__caption" data-astro-cid-3a3ylmkn>${gallery.caption}</figcaption>`}</figure>${gallery.items.map((item) => renderTemplate`<div${addAttribute(item.id, "id")} class="block-gallery__overlay" tabindex="-1" role="group"${addAttribute(`Image ${item.index + 1} of ${gallery.items.length}`, "aria-label")} data-astro-cid-3a3ylmkn><a class="block-gallery__close"${addAttribute(`#${gallery.anchor}`, "href")} aria-label="Close image" data-astro-cid-3a3ylmkn><span aria-hidden="true" data-astro-cid-3a3ylmkn>×</span></a><img class="block-gallery__full"${addAttribute(item.src, "src")}${addAttribute(item.alt, "alt")} decoding="async" data-astro-cid-3a3ylmkn>${item.caption && renderTemplate`<p class="block-gallery__overlay-caption" data-astro-cid-3a3ylmkn>${item.caption}</p>`}</div>`)}` })}`}`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/GalleryBlock.astro", void 0);
// src/islands/MermaidDiagram.tsx
var mermaidPromise = null;
/** Load Mermaid once per page, whatever the number of diagram islands. */
function loadMermaid() {
	mermaidPromise ??= import("mermaid").then((module) => module.default);
	return mermaidPromise;
}
function readTheme() {
	return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}
function MermaidDiagram({ id, source }) {
	const target = useRef(null);
	const [status, setStatus] = useState("pending");
	const [theme, setTheme] = useState("dark");
	const renderCount = useRef(0);
	useEffect(() => {
		setTheme(readTheme());
		const observer = new MutationObserver(() => setTheme(readTheme()));
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["data-theme"]
		});
		return () => observer.disconnect();
	}, []);
	useEffect(() => {
		let cancelled = false;
		const sequence = renderCount.current += 1;
		const render = async () => {
			try {
				const mermaid = await loadMermaid();
				if (cancelled || !target.current) return;
				mermaid.initialize({
					startOnLoad: false,
					securityLevel: "strict",
					theme: theme === "light" ? "default" : "dark",
					fontFamily: "inherit",
					flowchart: {
						htmlLabels: false,
						useMaxWidth: true
					}
				});
				const { svg } = await mermaid.render(`${id}-${sequence}`, source);
				if (cancelled || !target.current) return;
				if (!/^<svg[\s>]/i.test(svg)) throw new Error("Mermaid returned a non-SVG payload");
				target.current.innerHTML = svg;
				setStatus("ready");
			} catch {
				if (!cancelled) setStatus("error");
			}
		};
		render();
		return () => {
			cancelled = true;
		};
	}, [
		id,
		source,
		theme
	]);
	return /* @__PURE__ */ jsxs("div", {
		className: "diagram",
		"data-status": status,
		children: [/* @__PURE__ */ jsx("div", {
			ref: target,
			className: "diagram__canvas"
		}), status === "error" && /* @__PURE__ */ jsx("p", {
			className: "diagram__error",
			role: "status",
			children: "The diagram could not be rendered. Its source is available below."
		})]
	});
}
// src/lib/diagram/spec.ts
var MAX_SOURCE = 8e3;
var MAX_TITLE = 120;
var MAX_CAPTION = 300;
/**
* The diagram keywords Mermaid 12 accepts at the start of a document.
* `graph`/`flowchart` are aliases; `stateDiagram-v2` is the supported form.
*/
var DIAGRAM_KEYWORD = /^(?:flowchart|graph|sequenceDiagram|classDiagram|stateDiagram(?:-v2)?|erDiagram|journey|gantt|pie|quadrantChart|requirementDiagram|gitGraph|mindmap|timeline|xychart-beta|block-beta|sankey-beta|packet-beta|architecture-beta)\b/;
var asObject = (value) => value && typeof value === "object" && !Array.isArray(value) ? value : null;
var asText = (value, max) => typeof value === "string" && value.trim() !== "" ? value.trim().slice(0, max) : void 0;
function hash32(input) {
	let hash = 2166136261;
	for (let index = 0; index < input.length; index += 1) {
		hash ^= input.charCodeAt(index);
		hash = Math.imul(hash, 16777619);
	}
	return (hash >>> 0).toString(36);
}
var slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
/** The first meaningful line: skip blanks, `%%` comments, `%%{...}%%` and YAML frontmatter. */
function firstDirectiveLine(source) {
	const lines = source.split(/\r?\n/).map((line) => line.trim());
	const skipNoise = (from) => {
		let index = from;
		while (index < lines.length && (!lines[index] || lines[index].startsWith("%%"))) index += 1;
		return index;
	};
	let index = skipNoise(0);
	if (lines[index] === "---") {
		index += 1;
		while (index < lines.length && lines[index] !== "---") index += 1;
		if (index < lines.length) index = skipNoise(index + 1);
	}
	return lines[index] ?? "";
}
/** True when the source opens with a diagram keyword Mermaid understands. */
function isSupportedMermaid(source) {
	return DIAGRAM_KEYWORD.test(firstDirectiveLine(source));
}
/**
* Derive the render target id. `_key` wins so two diagrams with identical
* source on one page stay addressable; otherwise the source is hashed.
*/
function diagramId(input) {
	const source = asObject(input);
	const key = asText(source?._key, MAX_TITLE);
	if (key) {
		const slug = slugify(key);
		if (slug) return `diagram-${slug}`;
	}
	return `diagram-${hash32(String(source?.source ?? ""))}`;
}
/** Normalize a diagram payload, or null when there is no source. */
function normalizeDiagramSpec(input) {
	const source = asObject(input);
	if (!source) return null;
	const raw = typeof source.source === "string" ? source.source.trim() : "";
	if (!raw) return null;
	const body = raw.slice(0, MAX_SOURCE);
	const supported = isSupportedMermaid(body);
	return {
		id: diagramId(source),
		kind: "mermaid",
		title: asText(source.title, MAX_TITLE),
		caption: asText(source.caption, MAX_CAPTION),
		source: body,
		supported,
		error: supported ? void 0 : "This source does not start with a Mermaid diagram keyword, so it is shown as text."
	};
}
// src/components/blocks/DiagramBlock.astro
createAstro("https://astro.nvoos.cloud");
var $$DiagramBlock = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DiagramBlock;
	const diagram = normalizeDiagramSpec(Astro.props.node);
	return renderTemplate`${diagram && renderTemplate`${maybeRenderHead($$result)}<figure class="block block-diagram" data-section="diagram" data-astro-cid-xdswdupo>${diagram.title && renderTemplate`<p class="block-diagram__title" data-astro-cid-xdswdupo>${diagram.title}</p>`}${diagram.supported ? renderTemplate`${renderComponent($$result, "MermaidDiagram", MermaidDiagram, {
		"client:load": true,
		"id": diagram.id,
		"source": diagram.source,
		"data-astro-cid-xdswdupo": true,
		"client:component-hydration": "load",
		"client:component-path": "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/islands/MermaidDiagram.tsx",
		"client:component-export": "default"
	})}` : renderTemplate`<p class="block-diagram__fallback" data-astro-cid-xdswdupo>${diagram.error}</p>`}<details class="block-diagram__source" data-astro-cid-xdswdupo><summary data-astro-cid-xdswdupo>Diagram source</summary><pre data-astro-cid-xdswdupo>
					<code data-astro-cid-xdswdupo>${diagram.source}</code>
				</pre></details>${diagram.caption && renderTemplate`<figcaption class="block-diagram__caption" data-astro-cid-xdswdupo>${diagram.caption}</figcaption>`}</figure>`}`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/DiagramBlock.astro", void 0);
// src/components/blocks/Model3DBlock.astro
createAstro("https://astro.nvoos.cloud");
var $$Model3DBlock = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Model3DBlock;
	const { node } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<figure class="block-model3d" data-section="model-3d" data-astro-cid-arldvhem><div class="block-model3d__frame" data-astro-cid-arldvhem><img class="block-model3d__poster"${addAttribute(node.poster, "src")}${addAttribute(node.alt, "alt")} loading="lazy" decoding="async" data-astro-cid-arldvhem>${renderComponent($$result, "model-viewer", "model-viewer", {
		"src": node.src,
		"poster": node.poster,
		"alt": node.alt,
		"class": "block-model3d__viewer",
		"camera-controls": true,
		"touch-action": "pan-y",
		"shadow-intensity": "1",
		"reveal": "auto",
		"loading": "lazy",
		"data-auto-rotate": "true",
		"ar": node.ar ? "" : void 0,
		"ar-modes": node.ar ? "webxr scene-viewer quick-look" : void 0,
		"data-astro-cid-arldvhem": true
	})}</div>${node.caption ? renderTemplate`<figcaption class="block-model3d__caption" data-astro-cid-arldvhem>${node.caption}</figcaption>` : null}</figure>${renderScript($$result, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/Model3DBlock.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/Model3DBlock.astro", void 0);
// src/components/blocks/ProductGridBlock.astro
createAstro("https://astro.nvoos.cloud");
var $$ProductGridBlock = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProductGridBlock;
	const { node } = Astro.props;
	const products = (await Promise.all(node.ids.map((id) => getProduct(id, Astro.url)))).filter((product) => product !== null);
	return renderTemplate`${products.length > 0 && renderTemplate`${maybeRenderHead($$result)}<section class="block-products" data-section="product-grid" aria-label="Products in this story" data-astro-cid-l3oa5w25>${renderComponent($$result, "ProductGrid", $$ProductGrid, {
		"products": products,
		"data-astro-cid-l3oa5w25": true
	})}</section>`}`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/ProductGridBlock.astro", void 0);
// src/components/blocks/PromotionBlock.astro
createAstro("https://astro.nvoos.cloud");
var $$PromotionBlock = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PromotionBlock;
	const { node } = Astro.props;
	const promotion = (await getPromotions(Astro.url, {
		page: 1,
		limit: 100
	})).docs.find((item) => item.id === node.promotionId);
	return renderTemplate`${promotion?.active && renderTemplate`${maybeRenderHead($$result)}<aside class="block-promotion" data-section="promotion" data-astro-cid-2z5ah4ps><h2 data-astro-cid-2z5ah4ps>${promotion.title}</h2><div data-astro-cid-2z5ah4ps>${unescapeHTML(promotion.description)}</div><a class="btn" href="/promotions/" data-astro-cid-2z5ah4ps>View promotions</a></aside>`}`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/PromotionBlock.astro", void 0);
// src/components/blocks/TestimonialBlock.astro
createAstro("https://astro.nvoos.cloud");
var $$TestimonialBlock = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$TestimonialBlock;
	const { node } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<figure class="block-testimonial" data-section="testimonial" data-astro-cid-e3v5ztty><blockquote data-astro-cid-e3v5ztty>${node.quote}</blockquote>${node.author && renderTemplate`<figcaption data-astro-cid-e3v5ztty>${node.author}</figcaption>`}</figure>`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/TestimonialBlock.astro", void 0);
// src/components/blocks/FaqBlock.astro
createAstro("https://astro.nvoos.cloud");
var $$FaqBlock = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$FaqBlock;
	const { node } = Astro.props;
	const ACCORDION_NAME = "nvoos-content-faq";
	return renderTemplate`${renderComponent($$result, "UiAccordion", $$UiAccordion, {
		"class": "block-faq",
		"data-section": "faq",
		"data-astro-cid-ngymibku": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "UiAccordionItem", $$UiAccordionItem, {
		"title": node.question,
		"name": ACCORDION_NAME,
		"headingLevel": "h3",
		"data-astro-cid-ngymibku": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<p class="block-faq__answer" data-astro-cid-ngymibku>${node.answer}</p>` })}` })}`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/FaqBlock.astro", void 0);
// src/components/blocks/StatBlock.astro
createAstro("https://astro.nvoos.cloud");
var $$StatBlock = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$StatBlock;
	const { node } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div class="block-stat" data-section="stats" data-astro-cid-lsvrfrfe><span class="block-stat__value" data-astro-cid-lsvrfrfe>${node.value}</span><span class="block-stat__label" data-astro-cid-lsvrfrfe>${node.label}</span></div>`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/StatBlock.astro", void 0);
// src/components/blocks/ComparisonBlock.astro
createAstro("https://astro.nvoos.cloud");
var $$ComparisonBlock = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComparisonBlock;
	const { node } = Astro.props;
	const caption = node.caption;
	return renderTemplate`${maybeRenderHead($$result)}<div class="block-comparison" data-section="comparison" data-astro-cid-3im6qq23><div class="block-comparison__scroll" role="region"${addAttribute(caption ?? "Comparison", "aria-label")} tabindex="0" data-astro-cid-3im6qq23><table data-astro-cid-3im6qq23>${caption && renderTemplate`<caption data-astro-cid-3im6qq23>${caption}</caption>`}<thead data-astro-cid-3im6qq23><tr data-astro-cid-3im6qq23><td data-astro-cid-3im6qq23></td>${node.columns.map((column) => renderTemplate`<th scope="col" data-astro-cid-3im6qq23>${column}</th>`)}</tr></thead><tbody data-astro-cid-3im6qq23>${node.rows.map((row) => renderTemplate`<tr data-astro-cid-3im6qq23><th scope="row" data-astro-cid-3im6qq23>${row.label}</th>${row.values.map((value) => renderTemplate`<td data-astro-cid-3im6qq23>${value}</td>`)}</tr>`)}</tbody></table></div></div>`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/ComparisonBlock.astro", void 0);
// src/components/blocks/StepsBlock.astro
createAstro("https://astro.nvoos.cloud");
var $$StepsBlock = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$StepsBlock;
	const { node } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<ol class="block-steps" data-section="steps" data-astro-cid-5ia6jd6b>${node.items.map((step) => renderTemplate`<li class="block-steps__item" data-astro-cid-5ia6jd6b><h3 class="block-steps__title" data-astro-cid-5ia6jd6b>${step.title}</h3>${step.body && renderTemplate`<p class="block-steps__body" data-astro-cid-5ia6jd6b>${step.body}</p>`}</li>`)}</ol>`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/StepsBlock.astro", void 0);
// src/components/blocks/TeamBlock.astro
createAstro("https://astro.nvoos.cloud");
var $$TeamBlock = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$TeamBlock;
	const { node } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<ul class="block-team" data-section="team" role="list" data-astro-cid-soytm642>${node.people.map((person) => renderTemplate`<li class="block-team__member" data-astro-cid-soytm642><figure data-astro-cid-soytm642>${person.photo && renderTemplate`<img${addAttribute(person.photo, "src")}${addAttribute(person.name, "alt")} width="320" height="320" loading="lazy" decoding="async" data-astro-cid-soytm642>`}<figcaption data-astro-cid-soytm642><span class="block-team__name" data-astro-cid-soytm642>${person.name}</span>${person.role && renderTemplate`<span class="block-team__role" data-astro-cid-soytm642>${person.role}</span>`}</figcaption></figure></li>`)}</ul>`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/TeamBlock.astro", void 0);
// src/components/blocks/TabsBlock.astro
createAstro("https://astro.nvoos.cloud");
var $$TabsBlock = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$TabsBlock;
	const { node } = Astro.props;
	function hash(input) {
		let h = 5381;
		for (let i = 0; i < input.length; i += 1) h = (h << 5) + h + input.charCodeAt(i) | 0;
		return (h >>> 0).toString(36);
	}
	const id = `tabs-${node._key && node._key.length > 0 ? node._key : hash(JSON.stringify(node))}`;
	return renderTemplate`${renderComponent($$result, "UiTabs", $$UiTabs, {
		"class": "block-tabs",
		"data-section": "tabs",
		"data-astro-cid-xcqndulr": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "UiTabsList", $$UiTabsList, { "data-astro-cid-xcqndulr": true }, { "default": ($$result) => renderTemplate`${node.tabs.map((tab, index) => renderTemplate`${renderComponent($$result, "UiTabsTab", $$UiTabsTab, {
		"id": `${id}-tab-${index}`,
		"controls": `${id}-panel-${index}`,
		"selected": index === 0,
		"data-astro-cid-xcqndulr": true
	}, { "default": ($$result) => renderTemplate`${tab.title}` })}`)}` })}${node.tabs.map((tab, index) => renderTemplate`${renderComponent($$result, "UiTabsPanel", $$UiTabsPanel, {
		"id": `${id}-panel-${index}`,
		"labelledby": `${id}-tab-${index}`,
		"selected": index === 0,
		"data-astro-cid-xcqndulr": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "PortableText", $$PortableText, {
		"value": tab.blocks,
		"components": PORTABLE_TEXT_COMPONENTS,
		"data-astro-cid-xcqndulr": true
	})}` })}`)}` })}`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/TabsBlock.astro", void 0);
// src/lib/charts/svg.ts
var PALETTE = [
	"#0f6b4f",
	"#2563eb",
	"#d97706",
	"#7c3aed",
	"#db2777",
	"#0891b2"
];
var LINE_COLOR = "var(--nv-line, #e5e7eb)";
var STRONG_LINE = "var(--nv-line-strong, #9ca3af)";
var MUTED_INK = "var(--nv-muted, #6b7280)";
var escapeXml = (value) => value.replace(/[&<>"']/g, (character) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[character] ?? character);
var formatNumber = (value) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);
var colorAt = (index) => `var(--nv-chart-${index % 6 + 1}, ${PALETTE[index % PALETTE.length]})`;
/** A 1/2/5 × 10ⁿ tick step that covers [min, max] in ~4 intervals. */
function niceScale(min, max) {
	const rawStep = (max - min || 1) / 4;
	const magnitude = 10 ** Math.floor(Math.log10(rawStep));
	const normalized = rawStep / magnitude;
	const step = (normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10) * magnitude;
	const lower = Math.floor(min / step) * step;
	const upper = Math.ceil(max / step) * step;
	const ticks = [];
	for (let value = lower; value <= upper + step / 2; value += step) ticks.push(Number(value.toFixed(10)));
	return {
		min: lower,
		max: upper,
		ticks
	};
}
var truncate = (value, max) => value.length > max ? `${value.slice(0, max - 1)}…` : value;
function svgOpen(spec, width, height) {
	const label = spec.title ?? `${spec.type.charAt(0).toUpperCase()}${spec.type.slice(1)} chart`;
	return [
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"`,
		` role="img" aria-label="${escapeXml(label)}" preserveAspectRatio="xMidYMid meet" class="chart__svg">`,
		spec.title ? `<title>${escapeXml(spec.title)}</title>` : ""
	].join("");
}
/** Horizontal or vertical axes chart (bar, column, line, area). */
function renderAxes(spec) {
	const W = 720;
	const H = 420;
	const horizontal = spec.horizontal;
	const grouped = spec.mode === "grouped";
	const percent = spec.mode === "100";
	const margin = horizontal ? {
		top: spec.series.length > 1 ? 40 : 24,
		right: 28,
		bottom: 40,
		left: 140
	} : {
		top: spec.series.length > 1 ? 40 : 24,
		right: 20,
		bottom: 68,
		left: 68
	};
	const plotW = W - margin.left - margin.right;
	const plotH = H - margin.top - margin.bottom;
	const count = spec.labels.length;
	const allValues = spec.series.flatMap((entry) => entry.values);
	const rawMin = Math.min(0, ...allValues);
	const rawMax = Math.max(0, ...allValues);
	const scale = percent ? {
		min: 0,
		max: 100,
		ticks: [
			0,
			25,
			50,
			75,
			100
		]
	} : niceScale(rawMin, rawMax);
	const span = scale.max - scale.min || 1;
	const valueToPx = (value) => {
		const ratio = (value - scale.min) / span;
		return horizontal ? margin.left + ratio * plotW : margin.top + plotH - ratio * plotH;
	};
	const zero = valueToPx(0);
	const parts = [svgOpen(spec, W, H)];
	if (spec.series.length > 1) spec.series.forEach((entry, index) => {
		const x = margin.left + index * 150;
		parts.push(`<rect x="${x}" y="14" width="12" height="12" rx="2" fill="${colorAt(index)}"/>`, `<text x="${x + 18}" y="24" font-size="12" fill="${MUTED_INK}">${escapeXml(truncate(entry.name, 20))}</text>`);
	});
	for (const tick of scale.ticks) {
		const px = valueToPx(tick);
		if (horizontal) parts.push(`<line x1="${px}" y1="${margin.top}" x2="${px}" y2="${margin.top + plotH}" stroke="${LINE_COLOR}" stroke-width="1"/>`, `<text x="${px}" y="${margin.top + plotH + 20}" font-size="12" text-anchor="middle" fill="${MUTED_INK}">${escapeXml(`${formatNumber(tick)}${percent ? "%" : spec.unit ?? ""}`)}</text>`);
		else parts.push(`<line x1="${margin.left}" y1="${px}" x2="${margin.left + plotW}" y2="${px}" stroke="${LINE_COLOR}" stroke-width="1"/>`, `<text x="${margin.left - 8}" y="${px + 4}" font-size="12" text-anchor="end" fill="${MUTED_INK}">${escapeXml(`${formatNumber(tick)}${percent ? "%" : spec.unit ?? ""}`)}</text>`);
	}
	if (scale.min < 0 && scale.max > 0) parts.push(horizontal ? `<line x1="${zero}" y1="${margin.top}" x2="${zero}" y2="${margin.top + plotH}" stroke="${STRONG_LINE}" stroke-width="1.5"/>` : `<line x1="${margin.left}" y1="${zero}" x2="${margin.left + plotW}" y2="${zero}" stroke="${STRONG_LINE}" stroke-width="1.5"/>`);
	const rotate = !horizontal && (count > 6 || spec.labels.some((label) => label.length > 8));
	const labelStep = Math.ceil(count / 20);
	spec.labels.forEach((label, index) => {
		if (index % labelStep !== 0 && index !== count - 1) return;
		if (horizontal) {
			const bandH = plotH / count;
			const y = margin.top + bandH * (index + .5);
			parts.push(`<text x="${margin.left - 10}" y="${y + 4}" font-size="12" text-anchor="end" fill="${MUTED_INK}">${escapeXml(truncate(label, 20))}</text>`);
		} else {
			const bandW = plotW / count;
			const x = margin.left + bandW * (index + .5);
			if (rotate) parts.push(`<text transform="translate(${x}, ${margin.top + plotH + 18}) rotate(-35)" font-size="12" text-anchor="end" fill="${MUTED_INK}">${escapeXml(truncate(label, 22))}</text>`);
			else parts.push(`<text x="${x}" y="${margin.top + plotH + 22}" font-size="12" text-anchor="middle" fill="${MUTED_INK}">${escapeXml(truncate(label, 16))}</text>`);
		}
	});
	const drawBars = () => {
		const band = (horizontal ? plotH : plotW) / count;
		const thickness = band * .72 / (grouped ? spec.series.length : 1);
		const positive = new Array(count).fill(0);
		const negative = new Array(count).fill(0);
		const totals = spec.labels.map((_, index) => Math.max(1, spec.series.reduce((sum, entry) => sum + Math.max(0, entry.values[index]), 0)));
		spec.series.forEach((entry, seriesIndex) => {
			entry.values.forEach((rawValue, index) => {
				const value = percent ? Math.max(0, rawValue) / totals[index] * 100 : rawValue;
				if (value === 0) return;
				const bandStart = horizontal ? margin.top + band * index : margin.left + band * index;
				const origin = valueToPx(0);
				const tip = valueToPx(value);
				const title = `<title>${escapeXml(`${entry.name}: ${formatNumber(rawValue)}${spec.unit ?? ""}`)}</title>`;
				if (grouped) {
					const slot = bandStart + band * .14 + thickness * seriesIndex;
					if (horizontal) parts.push(`<rect x="${Math.min(origin, tip)}" y="${slot}" width="${Math.abs(tip - origin)}" height="${Math.max(1, thickness - 2)}" rx="2" fill="${colorAt(seriesIndex)}">${title}</rect>`);
					else parts.push(`<rect x="${slot}" y="${Math.min(origin, tip)}" width="${Math.max(1, thickness - 2)}" height="${Math.abs(tip - origin)}" rx="2" fill="${colorAt(seriesIndex)}">${title}</rect>`);
				} else {
					const from = value >= 0 ? positive[index] : negative[index];
					const to = from + value;
					if (value >= 0) positive[index] = to;
					else negative[index] = to;
					const axisStart = valueToPx(from);
					const axisEnd = valueToPx(to);
					if (horizontal) parts.push(`<rect x="${Math.min(axisStart, axisEnd)}" y="${bandStart + band * .14}" width="${Math.abs(axisEnd - axisStart)}" height="${Math.max(1, band * .72)}" fill="${colorAt(seriesIndex)}">${title}</rect>`);
					else parts.push(`<rect x="${bandStart + band * .14}" y="${Math.min(axisStart, axisEnd)}" width="${Math.max(1, band * .72)}" height="${Math.abs(axisEnd - axisStart)}" fill="${colorAt(seriesIndex)}">${title}</rect>`);
				}
			});
		});
	};
	const drawLines = () => {
		const band = plotW / count;
		const xAt = (index) => margin.left + band * (index + .5);
		const zeroY = valueToPx(0);
		spec.series.forEach((entry, seriesIndex) => {
			const points = entry.values.map((value, index) => `${xAt(index)},${valueToPx(value)}`);
			if (spec.type === "area") parts.push(`<path d="M ${xAt(0)} ${zeroY} L ${points.join(" L ")} L ${xAt(entry.values.length - 1)} ${zeroY} Z" fill="${colorAt(seriesIndex)}" fill-opacity="0.18"/>`);
			parts.push(`<polyline points="${points.join(" ")}" fill="none" stroke="${colorAt(seriesIndex)}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`);
			if (count <= 40) entry.values.forEach((value, index) => {
				parts.push(`<circle cx="${xAt(index)}" cy="${valueToPx(value)}" r="3" fill="${colorAt(seriesIndex)}"><title>${escapeXml(`${entry.name} · ${spec.labels[index]}: ${formatNumber(value)}${spec.unit ?? ""}`)}</title></circle>`);
			});
		});
	};
	if (spec.type === "line" || spec.type === "area") drawLines();
	else drawBars();
	parts.push("</svg>");
	return parts.join("");
}
function arcPath(cx, cy, outer, inner, start, end) {
	const x1 = cx + outer * Math.cos(start);
	const y1 = cy + outer * Math.sin(start);
	const x2 = cx + outer * Math.cos(end);
	const y2 = cy + outer * Math.sin(end);
	const large = end - start > Math.PI ? 1 : 0;
	if (inner === 0) return `M ${cx} ${cy} L ${x1} ${y1} A ${outer} ${outer} 0 ${large} 1 ${x2} ${y2} Z`;
	return `M ${x1} ${y1} A ${outer} ${outer} 0 ${large} 1 ${x2} ${y2} L ${cx + inner * Math.cos(end)} ${cy + inner * Math.sin(end)} A ${inner} ${inner} 0 ${large} 0 ${cx + inner * Math.cos(start)} ${cy + inner * Math.sin(start)} Z`;
}
function renderPie(spec) {
	const W = 720;
	const H = 360;
	const cx = 190;
	const cy = 180;
	const outer = 140;
	const inner = spec.type === "donut" ? 82 : 0;
	const values = spec.series[0].values;
	const total = values.reduce((sum, value) => sum + value, 0) || 1;
	const parts = [svgOpen(spec, W, H)];
	if (values.length === 1) parts.push(spec.type === "donut" ? `<circle cx="${cx}" cy="${cy}" r="${(outer + inner) / 2}" fill="none" stroke="${colorAt(0)}" stroke-width="${outer - inner}"/>` : `<circle cx="${cx}" cy="${cy}" r="${outer}" fill="${colorAt(0)}"/>`);
	else {
		let start = -Math.PI / 2;
		values.forEach((value, index) => {
			const end = start + value / total * Math.PI * 2;
			parts.push(`<path d="${arcPath(cx, cy, outer, inner, start, end)}" fill="${colorAt(index)}" stroke="var(--nv-surface, #fff)" stroke-width="2"><title>${escapeXml(`${spec.labels[index]}: ${formatNumber(value)}${spec.unit ?? ""}`)}</title></path>`);
			start = end;
		});
	}
	if (spec.type === "donut") parts.push(`<text x="${cx}" y="178" text-anchor="middle" font-size="26" font-weight="700" fill="var(--nv-ink, #111827)">${escapeXml(`${formatNumber(total)}${spec.unit ?? ""}`)}</text>`, `<text x="${cx}" y="200" text-anchor="middle" font-size="12" fill="${MUTED_INK}">Total</text>`);
	const rowHeight = 26;
	const legendX = 380;
	const legendY = cy - values.length * rowHeight / 2;
	values.forEach((value, index) => {
		const y = legendY + index * rowHeight;
		const percent = Math.round(value / total * 100);
		parts.push(`<rect x="${legendX}" y="${y - 11}" width="12" height="12" rx="2" fill="${colorAt(index)}"/>`, `<text x="400" y="${y}" font-size="13" fill="var(--nv-ink, #111827)">${escapeXml(truncate(spec.labels[index], 28))}</text>`, `<text x="696" y="${y}" font-size="13" text-anchor="end" fill="${MUTED_INK}">${escapeXml(`${formatNumber(value)}${spec.unit ?? ""} · ${percent}%`)}</text>`);
	});
	parts.push("</svg>");
	return parts.join("");
}
function renderSparkline(spec) {
	const W = 720;
	const H = 120;
	const margin = 10;
	const values = spec.series[0].values;
	const min = Math.min(...values);
	const span = Math.max(...values) - min || 1;
	const xAt = (index) => values.length === 1 ? W / 2 : margin + index / (values.length - 1) * 700;
	const yAt = (value) => margin + (1 - (value - min) / span) * 100;
	const points = values.map((value, index) => `${xAt(index)},${yAt(value)}`).join(" ");
	const parts = [svgOpen(spec, W, H), `<polyline points="${points}" fill="none" stroke="${colorAt(0)}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`];
	const last = values.length - 1;
	parts.push(`<circle cx="${xAt(last)}" cy="${yAt(values[last])}" r="3.5" fill="${colorAt(0)}"><title>${escapeXml(`${spec.labels[last]}: ${formatNumber(values[last])}${spec.unit ?? ""}`)}</title></circle>`, "</svg>");
	return parts.join("");
}
function rowGeometry(rows) {
	const W = 720;
	const top = 24;
	const bottom = 40;
	const left = 140;
	const H = Math.max(240, 64 + rows * 34);
	const plotW = 524;
	const plotH = H - top - bottom;
	return {
		W,
		H,
		left,
		top,
		plotW,
		plotH,
		band: plotH / Math.max(1, rows)
	};
}
function linearX(values, left, width) {
	const min = Math.min(...values);
	const span = Math.max(...values) - min || 1;
	return (value) => left + (value - min) / span * width;
}
/** Horizontal ranking with a stem + dot per row. */
function renderLollipop(spec) {
	const series = spec.series[0];
	const geo = rowGeometry(spec.labels.length);
	const xAt = linearX([0, ...series.values], geo.left + 8, geo.plotW - 16);
	const zero = xAt(0);
	const parts = [svgOpen(spec, geo.W, geo.H), `<line x1="${zero}" y1="${geo.top}" x2="${zero}" y2="${geo.top + geo.plotH}" stroke="${STRONG_LINE}" stroke-width="1"/>`];
	spec.labels.forEach((label, index) => {
		const value = series.values[index];
		const y = geo.top + geo.band * (index + .5);
		const tip = xAt(value);
		parts.push(`<line x1="${zero}" y1="${y}" x2="${tip}" y2="${y}" stroke="${colorAt(0)}" stroke-width="2.5" stroke-linecap="round"/>`, `<circle cx="${tip}" cy="${y}" r="5" fill="${colorAt(0)}"><title>${escapeXml(`${label}: ${formatNumber(value)}${spec.unit ?? ""}`)}</title></circle>`, `<text x="${geo.left - 10}" y="${y + 4}" font-size="12" text-anchor="end" fill="${MUTED_INK}">${escapeXml(truncate(label, 22))}</text>`);
	});
	parts.push("</svg>");
	return parts.join("");
}
/** Cumulative build-up/break-down: deltas from the first series. */
function renderWaterfall(spec) {
	const W = 720;
	const H = 420;
	const margin = {
		top: 24,
		right: 24,
		bottom: 68,
		left: 68
	};
	const plotW = W - margin.left - margin.right;
	const plotH = H - margin.top - margin.bottom;
	const values = spec.series[0].values;
	const running = [];
	let total = 0;
	for (const value of values) {
		total += value;
		running.push(total);
	}
	const scale = niceScale(Math.min(0, ...running), Math.max(0, ...running));
	const span = scale.max - scale.min || 1;
	const yAt = (value) => margin.top + plotH - (value - scale.min) / span * plotH;
	const band = plotW / values.length;
	const barW = Math.min(48, band * .6);
	const parts = [svgOpen(spec, W, H)];
	for (const tick of scale.ticks) {
		const y = yAt(tick);
		parts.push(`<line x1="${margin.left}" y1="${y}" x2="${margin.left + plotW}" y2="${y}" stroke="${LINE_COLOR}" stroke-width="1"/>`, `<text x="${margin.left - 8}" y="${y + 4}" font-size="12" text-anchor="end" fill="${MUTED_INK}">${escapeXml(`${formatNumber(tick)}${spec.unit ?? ""}`)}</text>`);
	}
	let previous = 0;
	values.forEach((value, index) => {
		const next = previous + value;
		const y1 = yAt(previous);
		const y2 = yAt(next);
		const x = margin.left + band * (index + .5) - barW / 2;
		parts.push(`<rect x="${x}" y="${Math.min(y1, y2)}" width="${barW}" height="${Math.max(1, Math.abs(y2 - y1))}" rx="2" fill="${value >= 0 ? colorAt(0) : colorAt(4)}"><title>${escapeXml(`${spec.labels[index]}: ${value >= 0 ? "+" : ""}${formatNumber(value)}${spec.unit ?? ""} \u2192 ${formatNumber(next)}${spec.unit ?? ""}`)}</title></rect>`);
		if (index < values.length - 1) {
			const xEnd = margin.left + band * (index + 1.5) - barW / 2;
			parts.push(`<line x1="${x + barW}" y1="${y2}" x2="${xEnd}" y2="${y2}" stroke="${STRONG_LINE}" stroke-width="1" stroke-dasharray="4 3"/>`);
		}
		parts.push(`<text transform="translate(${margin.left + band * (index + .5)}, ${margin.top + plotH + 20}) rotate(-35)" font-size="12" text-anchor="end" fill="${MUTED_INK}">${escapeXml(truncate(spec.labels[index], 22))}</text>`);
		previous = next;
	});
	parts.push("</svg>");
	return parts.join("");
}
/** Before/after pairs: two series joined by a connector per row. */
function renderSlope(spec) {
	const W = 720;
	const H = 420;
	const margin = {
		top: 40,
		right: 64,
		bottom: 56,
		left: 64
	};
	const plotW = W - margin.left - margin.right;
	const plotH = H - margin.top - margin.bottom;
	const before = spec.series[0].values;
	const after = spec.series[1].values;
	const scale = niceScale(Math.min(...before, ...after), Math.max(...before, ...after));
	const span = scale.max - scale.min || 1;
	const yAt = (value) => margin.top + plotH - (value - scale.min) / span * plotH;
	const xBefore = margin.left + plotW * .12;
	const xAfter = margin.left + plotW * .88;
	const parts = [svgOpen(spec, W, H)];
	spec.labels.forEach((label, index) => {
		const color = colorAt(index);
		const y1 = yAt(before[index]);
		const y2 = yAt(after[index]);
		parts.push(`<line x1="${xBefore}" y1="${y1}" x2="${xAfter}" y2="${y2}" stroke="${color}" stroke-width="2" stroke-opacity="0.8"><title>${escapeXml(`${label}: ${formatNumber(before[index])} \u2192 ${formatNumber(after[index])}${spec.unit ?? ""}`)}</title></line>`, `<circle cx="${xBefore}" cy="${y1}" r="4" fill="${color}"/>`, `<circle cx="${xAfter}" cy="${y2}" r="4" fill="${color}"/>`);
	});
	parts.push(`<text x="${xBefore}" y="398" font-size="13" text-anchor="middle" fill="${MUTED_INK}">${escapeXml(truncate(spec.series[0].name, 24))}</text>`, `<text x="${xAfter}" y="398" font-size="13" text-anchor="middle" fill="${MUTED_INK}">${escapeXml(truncate(spec.series[1].name, 24))}</text>`, "</svg>");
	return parts.join("");
}
/** Start/end range per row: two dots joined by a line. */
function renderDumbbell(spec) {
	const geo = rowGeometry(spec.labels.length);
	const start = spec.series[0].values;
	const end = spec.series[1].values;
	const xAt = linearX([...start, ...end], geo.left + 8, geo.plotW - 16);
	const parts = [svgOpen(spec, geo.W, geo.H)];
	parts.push(`<rect x="${geo.left}" y="14" width="12" height="12" rx="2" fill="${colorAt(0)}"/>`, `<text x="${geo.left + 18}" y="24" font-size="12" fill="${MUTED_INK}">${escapeXml(truncate(spec.series[0].name, 20))}</text>`, `<rect x="${geo.left + 150}" y="14" width="12" height="12" rx="2" fill="${colorAt(1)}"/>`, `<text x="${geo.left + 168}" y="24" font-size="12" fill="${MUTED_INK}">${escapeXml(truncate(spec.series[1].name, 20))}</text>`);
	spec.labels.forEach((label, index) => {
		const y = geo.top + geo.band * (index + .5);
		const x1 = xAt(start[index]);
		const x2 = xAt(end[index]);
		parts.push(`<line x1="${Math.min(x1, x2)}" y1="${y}" x2="${Math.max(x1, x2)}" y2="${y}" stroke="${STRONG_LINE}" stroke-width="2"><title>${escapeXml(`${label}: ${formatNumber(start[index])} \u2192 ${formatNumber(end[index])}${spec.unit ?? ""}`)}</title></line>`, `<circle cx="${x1}" cy="${y}" r="5" fill="${colorAt(0)}"/>`, `<circle cx="${x2}" cy="${y}" r="5" fill="${colorAt(1)}"/>`, `<text x="${geo.left - 10}" y="${y + 4}" font-size="12" text-anchor="end" fill="${MUTED_INK}">${escapeXml(truncate(label, 22))}</text>`);
	});
	parts.push("</svg>");
	return parts.join("");
}
/** Value bar against a target line (one row per label). */
function renderBullet(spec) {
	const rows = spec.labels.length;
	const W = 720;
	const top = 24;
	const left = 140;
	const band = 44;
	const H = Math.max(160, top + rows * band + 24);
	const plotW = 516;
	const values = spec.series[0].values.map((value) => Math.max(0, value));
	const max = Math.max(...values, spec.target ?? 0, 1);
	const xAt = (value) => left + value / max * plotW;
	const parts = [svgOpen(spec, W, H)];
	spec.labels.forEach((label, index) => {
		const y = top + band * index + band / 2;
		const value = values[index];
		parts.push(`<rect x="${left}" y="${y - 10}" width="${plotW}" height="20" rx="3" fill="${LINE_COLOR}"/>`, `<rect x="${left}" y="${y - 8}" width="${Math.max(1, xAt(value) - left)}" height="16" rx="2" fill="${colorAt(0)}"><title>${escapeXml(`${label}: ${formatNumber(value)}${spec.unit ?? ""}`)}</title></rect>`, `<text x="130" y="${y + 4}" font-size="12" text-anchor="end" fill="${MUTED_INK}">${escapeXml(truncate(label, 22))}</text>`, `<text x="${Math.min(712, xAt(value) + 8)}" y="${y + 4}" font-size="12" fill="${MUTED_INK}">${escapeXml(`${formatNumber(value)}${spec.unit ?? ""}`)}</text>`);
		if (typeof spec.target === "number") {
			const tx = xAt(Math.max(0, spec.target));
			parts.push(`<line x1="${tx}" y1="${y - 14}" x2="${tx}" y2="${y + 14}" stroke="${STRONG_LINE}" stroke-width="2.5"><title>${escapeXml(`Target: ${formatNumber(spec.target)}${spec.unit ?? ""}`)}</title></line>`);
		}
	});
	parts.push("</svg>");
	return parts.join("");
}
/** Matrix: labels are rows, series are columns, fill opacity is magnitude. */
function renderHeatmap(spec) {
	const left = 140;
	const top = 48;
	const bottom = 24;
	const rows = spec.labels.length;
	const cols = spec.series.length;
	const cellH = 30;
	const W = 720;
	const cellW = 556 / cols;
	const H = top + rows * cellH + bottom;
	const all = spec.series.flatMap((entry) => entry.values);
	const min = Math.min(...all);
	const span = Math.max(...all) - min || 1;
	const parts = [svgOpen(spec, W, H)];
	spec.series.forEach((entry, column) => {
		parts.push(`<text x="${left + cellW * (column + .5)}" y="36" font-size="12" text-anchor="middle" fill="${MUTED_INK}">${escapeXml(truncate(entry.name, 14))}</text>`);
	});
	spec.labels.forEach((label, row) => {
		const y = top + row * cellH;
		parts.push(`<text x="130" y="${y + cellH / 2 + 4}" font-size="12" text-anchor="end" fill="${MUTED_INK}">${escapeXml(truncate(label, 22))}</text>`);
		spec.series.forEach((entry, column) => {
			const value = entry.values[row];
			const ratio = (value - min) / span;
			const x = left + column * cellW;
			const textFill = ratio > .55 ? "#ffffff" : "var(--nv-ink, #111827)";
			parts.push(`<rect x="${x + 1}" y="${y + 1}" width="${cellW - 2}" height="28" rx="3" fill="${colorAt(column)}" fill-opacity="${(.12 + .88 * ratio).toFixed(2)}"><title>${escapeXml(`${label} \u00b7 ${entry.name}: ${formatNumber(value)}${spec.unit ?? ""}`)}</title></rect>`);
			if (rows <= 20 && cellW >= 46) parts.push(`<text x="${x + cellW / 2}" y="${y + cellH / 2 + 4}" font-size="11" text-anchor="middle" fill="${textFill}">${escapeXml(formatNumber(value))}</text>`);
		});
	});
	parts.push("</svg>");
	return parts.join("");
}
/** Part-to-whole as 100 unit cells (1 cell = 1%). */
function renderWaffle(spec) {
	const values = spec.series[0].values.map((value) => Math.max(0, value));
	const total = values.reduce((sum, value) => sum + value, 0) || 1;
	const columns = 10;
	const cell = 26;
	const left = 24;
	const top = 24;
	const parts = [svgOpen(spec, 720, 338)];
	for (let index = 0; index < 100; index += 1) {
		const point = (index + .5) / 100 * total;
		let slice = 0;
		let running = 0;
		for (let candidate = 0; candidate < values.length; candidate += 1) {
			running += values[candidate];
			if (point <= running || candidate === values.length - 1) {
				slice = candidate;
				break;
			}
		}
		const x = left + index % columns * 29;
		const y = top + Math.floor(index / columns) * 29;
		parts.push(`<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="3" fill="${colorAt(slice)}"><title>${escapeXml(`${spec.labels[slice]}: ${formatNumber(values[slice])}${spec.unit ?? ""}`)}</title></rect>`);
	}
	const legendX = 346;
	values.forEach((value, index) => {
		const y = 42 + index * 26;
		const percent = Math.round(value / total * 100);
		parts.push(`<rect x="${legendX}" y="${y - 11}" width="12" height="12" rx="2" fill="${colorAt(index)}"/>`, `<text x="366" y="${y}" font-size="13" fill="var(--nv-ink, #111827)">${escapeXml(truncate(spec.labels[index], 26))}</text>`, `<text x="696" y="${y}" font-size="13" text-anchor="end" fill="${MUTED_INK}">${escapeXml(`${formatNumber(value)}${spec.unit ?? ""} \u00b7 ${percent}%`)}</text>`);
	});
	parts.push("</svg>");
	return parts.join("");
}
/** Single-value gauge: one arc against an explicit maximum (default 100). */
function renderDial(spec) {
	const W = 720;
	const H = 320;
	const cx = W / 2;
	const cy = 190;
	const outer = 130;
	const inner = 92;
	const max = typeof spec.max === "number" && spec.max > 0 ? spec.max : 100;
	const raw = spec.series[0].values[0] ?? 0;
	const value = Math.min(Math.max(raw, 0), max);
	const ratio = value / max;
	const parts = [svgOpen(spec, W, H)];
	parts.push(`<circle cx="${cx}" cy="${cy}" r="111" fill="none" stroke="${LINE_COLOR}" stroke-width="38"/>`);
	if (ratio >= 1) parts.push(`<circle cx="${cx}" cy="${cy}" r="111" fill="none" stroke="${colorAt(0)}" stroke-width="38"/>`);
	else if (ratio > 0) parts.push(`<path d="${arcPath(cx, cy, outer, inner, -Math.PI / 2, -Math.PI / 2 + ratio * Math.PI * 2)}" fill="${colorAt(0)}"><title>${escapeXml(`${formatNumber(value)}${spec.unit ?? ""} of ${formatNumber(max)}`)}</title></path>`);
	parts.push(`<text x="${cx}" y="188" text-anchor="middle" font-size="30" font-weight="700" fill="var(--nv-ink, #111827)">${escapeXml(`${formatNumber(value)}${spec.unit ?? ""}`)}</text>`, `<text x="${cx}" y="214" text-anchor="middle" font-size="12" fill="${MUTED_INK}">${escapeXml(`of ${formatNumber(max)}`)}</text>`, "</svg>");
	return parts.join("");
}
/** Render a normalized spec to a self-contained inline SVG string. */
function renderChartSvg(spec) {
	switch (spec.type) {
		case "pie":
		case "donut": return renderPie(spec);
		case "sparkline": return renderSparkline(spec);
		case "lollipop": return renderLollipop(spec);
		case "waterfall": return renderWaterfall(spec);
		case "slope": return renderSlope(spec);
		case "dumbbell": return renderDumbbell(spec);
		case "bullet": return renderBullet(spec);
		case "heatmap": return renderHeatmap(spec);
		case "waffle": return renderWaffle(spec);
		case "dial": return renderDial(spec);
		default: return renderAxes(spec);
	}
}
// src/components/Chart.astro
createAstro("https://astro.nvoos.cloud");
var $$Chart = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Chart;
	const { spec: raw, class: className } = Astro.props;
	const spec = normalizeChartSpec(raw);
	const svg = spec ? renderChartSvg(spec) : "";
	const unit = spec?.unit ?? "";
	const format = (value) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);
	return renderTemplate`${spec ? renderTemplate`${maybeRenderHead($$result)}<figure${addAttribute(["chart", className], "class:list")}${addAttribute(spec.type, "data-chart-type")} data-astro-cid-lhe67f7b><figcaption class="chart__caption" data-astro-cid-lhe67f7b>${spec.title && renderTemplate`<span class="chart__title" data-astro-cid-lhe67f7b>${spec.title}</span>`}${spec.caption && renderTemplate`<span class="chart__note" data-astro-cid-lhe67f7b>${spec.caption}</span>`}</figcaption><div class="chart__canvas" data-astro-cid-lhe67f7b>${unescapeHTML(svg)}</div>${spec.table && renderTemplate`<details class="chart__data" data-astro-cid-lhe67f7b><summary data-astro-cid-lhe67f7b>Data table</summary><table data-astro-cid-lhe67f7b><thead data-astro-cid-lhe67f7b><tr data-astro-cid-lhe67f7b><th scope="col" data-astro-cid-lhe67f7b>Label</th>${spec.series.map((series) => renderTemplate`<th scope="col" data-astro-cid-lhe67f7b>${series.name}</th>`)}</tr></thead><tbody data-astro-cid-lhe67f7b>${spec.labels.map((label, index) => renderTemplate`<tr data-astro-cid-lhe67f7b><th scope="row" data-astro-cid-lhe67f7b>${label}</th>${spec.series.map((series) => renderTemplate`<td data-astro-cid-lhe67f7b>${format(series.values[index])}${unit}</td>`)}</tr>`)}</tbody></table></details>`}</figure>` : renderTemplate`<p${addAttribute(["chart__fallback", className], "class:list")} data-astro-cid-lhe67f7b>Chart data unavailable.</p>`}`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/Chart.astro", void 0);
// src/components/blocks/ChartBlock.astro
createAstro("https://astro.nvoos.cloud");
var $$ChartBlock = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ChartBlock;
	const { node } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div class="block block-chart" data-section="chart">${renderComponent($$result, "Chart", $$Chart, { "spec": node })}</div>`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/ChartBlock.astro", void 0);
// src/lib/calendar/nav.ts
/** The next focusable cell index, or null when the key is not a move. */
function calendarMoveIndex(current, columns, key, total) {
	if (columns <= 0 || total <= 0 || current < 0 || current >= total) return null;
	const rowStart = current - current % columns;
	switch (key) {
		case "ArrowRight": {
			const next = current + 1;
			return next < total && current % columns !== columns - 1 ? next : null;
		}
		case "ArrowLeft": return current % columns === 0 ? null : current - 1;
		case "ArrowDown": {
			const next = current + columns;
			return next < total ? next : null;
		}
		case "ArrowUp": {
			const next = current - columns;
			return next >= 0 ? next : null;
		}
		case "Home": return rowStart;
		case "End": return Math.min(rowStart + columns - 1, total - 1);
		default: return null;
	}
}
// src/islands/CalendarNav.tsx
/**
* @fileoverview Progressive-enhancement island for the month grid: roving
* tabindex and arrow-key focus movement over the server-rendered table.
*/
function CalendarNav() {
	useEffect(() => {
		const cleanups = [];
		for (const root of Array.from(document.querySelectorAll("[data-calendar-interactive]"))) for (const table of Array.from(root.querySelectorAll("table.calendar__grid"))) {
			const cells = Array.from(table.querySelectorAll("td.calendar__day"));
			if (cells.length === 0) continue;
			const columns = table.querySelectorAll("thead th").length || 7;
			const firstInMonth = cells.findIndex((cell) => !cell.classList.contains("calendar__day--outside"));
			let active = firstInMonth < 0 ? 0 : firstInMonth;
			cells.forEach((cell, index) => {
				cell.tabIndex = index === active ? 0 : -1;
			});
			table.closest(".calendar__grid-wrap")?.removeAttribute("tabindex");
			const onKeyDown = (event) => {
				const cell = event.target?.closest("td.calendar__day");
				if (!cell) return;
				const next = calendarMoveIndex(cells.indexOf(cell), columns, event.key, cells.length);
				if (next === null) return;
				event.preventDefault();
				active = next;
				cells.forEach((entry, position) => {
					entry.tabIndex = position === next ? 0 : -1;
				});
				cells[next]?.focus();
			};
			table.addEventListener("keydown", onKeyDown);
			cleanups.push(() => table.removeEventListener("keydown", onKeyDown));
		}
		return () => {
			for (const cleanup of cleanups) cleanup();
		};
	}, []);
	return null;
}
// src/components/Calendar.astro
createAstro("https://astro.nvoos.cloud");
var $$Calendar = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Calendar;
	const { spec: raw, class: className, interactive = false } = Astro.props;
	const calendar = normalizeCalendarSpec(raw);
	const weekdays = {
		mon: [
			["Mon", "Monday"],
			["Tue", "Tuesday"],
			["Wed", "Wednesday"],
			["Thu", "Thursday"],
			["Fri", "Friday"],
			["Sat", "Saturday"],
			["Sun", "Sunday"]
		],
		sun: [
			["Sun", "Sunday"],
			["Mon", "Monday"],
			["Tue", "Tuesday"],
			["Wed", "Wednesday"],
			["Thu", "Thursday"],
			["Fri", "Friday"],
			["Sat", "Saturday"]
		]
	}[calendar?.weekStart ?? "mon"];
	const MAX_CHIPS = 3;
	const timeRange = (start, end) => [start, end].filter(Boolean).join("–");
	return renderTemplate`${calendar ? renderTemplate`${maybeRenderHead($$result)}<section${addAttribute(["calendar", className], "class:list")}${addAttribute(calendar.view, "data-calendar-view")}${addAttribute(interactive ? "on" : void 0, "data-calendar-interactive")} data-astro-cid-g47lu57g><header class="calendar__header" data-astro-cid-g47lu57g>${calendar.title && renderTemplate`<h2 class="calendar__title" data-astro-cid-g47lu57g>${calendar.title}</h2>`}${calendar.icsHref && renderTemplate`<a class="calendar__ics"${addAttribute(calendar.icsHref, "href")} data-astro-cid-g47lu57g>Add to calendar (.ics)</a>`}</header>${calendar.view !== "agenda" && renderTemplate`<div class="calendar__grid-wrap" tabindex="0" role="region"${addAttribute(`${calendar.monthLabel} calendar`, "aria-label")} data-astro-cid-g47lu57g><table class="calendar__grid" data-astro-cid-g47lu57g><caption class="calendar__caption" data-astro-cid-g47lu57g>${calendar.monthLabel}</caption><thead data-astro-cid-g47lu57g><tr data-astro-cid-g47lu57g>${weekdays.map(([short, long]) => renderTemplate`<th scope="col"${addAttribute(long, "abbr")} data-astro-cid-g47lu57g>${short}</th>`)}</tr></thead><tbody data-astro-cid-g47lu57g>${calendar.weeks.map((week) => renderTemplate`<tr data-astro-cid-g47lu57g>${week.map((day) => renderTemplate`<td${addAttribute([
		"calendar__day",
		!day.inMonth && "calendar__day--outside",
		day.events.length > 0 && "calendar__day--has-events"
	], "class:list")} data-astro-cid-g47lu57g><time class="calendar__daynum"${addAttribute(day.iso, "datetime")} data-astro-cid-g47lu57g>${day.day}</time>${day.events.length > 0 && renderTemplate`<ul class="calendar__events" data-astro-cid-g47lu57g>${day.events.slice(0, MAX_CHIPS).map((event) => renderTemplate`<li data-astro-cid-g47lu57g>${event.href ? renderTemplate`<a${addAttribute(["calendar__event", event.status && `calendar__event--${event.status}`], "class:list")}${addAttribute(event.href, "href")}${addAttribute(event.title, "title")} data-astro-cid-g47lu57g>${event.title}</a>` : renderTemplate`<span${addAttribute(["calendar__event", event.status && `calendar__event--${event.status}`], "class:list")}${addAttribute(event.title, "title")} data-astro-cid-g47lu57g>${event.title}</span>`}</li>`)}${day.events.length > MAX_CHIPS && renderTemplate`<li class="calendar__more" data-astro-cid-g47lu57g>+${day.events.length - MAX_CHIPS} more</li>`}</ul>`}</td>`)}</tr>`)}</tbody></table></div>`}${calendar.view !== "month" && renderTemplate`<div class="calendar__agenda-wrap" data-astro-cid-g47lu57g>${calendar.view === "both" && renderTemplate`<h3 class="calendar__subhead" data-astro-cid-g47lu57g>Agenda</h3>`}${calendar.agenda.length > 0 ? renderTemplate`<ol class="calendar__agenda" data-astro-cid-g47lu57g>${calendar.agenda.map((day) => renderTemplate`<li class="calendar__agenda-day" data-astro-cid-g47lu57g><time class="calendar__agenda-date"${addAttribute(day.iso, "datetime")} data-astro-cid-g47lu57g>${day.label}</time><ul class="calendar__agenda-events" data-astro-cid-g47lu57g>${day.events.map((event) => renderTemplate`<li${addAttribute(["calendar__agenda-event", event.status && `calendar__event--${event.status}`], "class:list")} data-astro-cid-g47lu57g><span class="calendar__agenda-time" data-astro-cid-g47lu57g>${timeRange(event.start, event.end) || "All day"}</span>${event.href ? renderTemplate`<a class="calendar__agenda-title"${addAttribute(event.href, "href")} data-astro-cid-g47lu57g>${event.title}</a>` : renderTemplate`<span class="calendar__agenda-title" data-astro-cid-g47lu57g>${event.title}</span>`}${event.location && renderTemplate`<span class="calendar__agenda-meta" data-astro-cid-g47lu57g>${event.location}</span>`}${event.status && renderTemplate`<span class="calendar__badge" data-astro-cid-g47lu57g>${event.status.replace(/-/g, " ")}</span>`}</li>`)}</ul></li>`)}</ol>` : renderTemplate`<p class="calendar__empty" data-astro-cid-g47lu57g>No events scheduled for ${calendar.monthLabel}.</p>`}</div>`}${interactive && renderTemplate`${renderComponent($$result, "CalendarNav", CalendarNav, {
		"client:load": true,
		"data-astro-cid-g47lu57g": true,
		"client:component-hydration": "load",
		"client:component-path": "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/islands/CalendarNav.tsx",
		"client:component-export": "default"
	})}`}</section>` : renderTemplate`<p${addAttribute(["calendar__fallback", className], "class:list")} data-astro-cid-g47lu57g>Calendar data unavailable.</p>`}`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/Calendar.astro", void 0);
// src/components/blocks/CalendarBlock.astro
createAstro("https://astro.nvoos.cloud");
var $$CalendarBlock = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$CalendarBlock;
	const { node } = Astro.props;
	const interactive = Boolean(node?.interactive);
	return renderTemplate`${maybeRenderHead($$result)}<div class="block block-calendar" data-section="calendar">${renderComponent($$result, "Calendar", $$Calendar, {
		"spec": node,
		"interactive": interactive
	})}</div>`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/CalendarBlock.astro", void 0);
// src/components/BookingPanel.astro
createAstro("https://astro.nvoos.cloud");
var $$BookingPanel = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BookingPanel;
	const { spec, availability, date, partySize, chooserAction, submitAction = "/bookings/submit", notice } = Astro.props;
	const today = todayIso();
	const sizes = partySizes(spec.maxPartySize);
	const state = !availability ? "request" : availability.slots.length > 0 ? "slots" : "empty";
	const slotCount = availability?.slots.length ?? 0;
	return renderTemplate`${maybeRenderHead($$result)}<section class="booking" id="booking" data-astro-cid-vodrw62e><h2 class="booking__title" data-astro-cid-vodrw62e>${spec.title}</h2>${spec.intro && renderTemplate`<p class="booking__intro" data-astro-cid-vodrw62e>${spec.intro}</p>`}${notice === "sent" && renderTemplate`<p class="booking__notice booking__notice--ok" role="status" data-astro-cid-vodrw62e>Thank you — we have your request and will confirm by email.</p>`}${notice === "error" && renderTemplate`<p class="booking__notice booking__notice--error" role="alert" data-astro-cid-vodrw62e>We could not take that request. Please try again, or contact us directly.</p>`}<form class="booking__chooser" method="get"${addAttribute(chooserAction, "action")} data-astro-cid-vodrw62e><fieldset data-astro-cid-vodrw62e><legend class="sr-only" data-astro-cid-vodrw62e>Choose a date and party size</legend><label class="booking__field" data-astro-cid-vodrw62e><span data-astro-cid-vodrw62e>Date</span><input type="date" name="date"${addAttribute(date, "value")}${addAttribute(today, "min")} required data-astro-cid-vodrw62e></label><label class="booking__field" data-astro-cid-vodrw62e><span data-astro-cid-vodrw62e>Guests</span><select name="party_size" data-astro-cid-vodrw62e>${sizes.map((size) => renderTemplate`<option${addAttribute(size, "value")}${addAttribute(size === partySize, "selected")} data-astro-cid-vodrw62e>${size} ${size === 1 ? "guest" : "guests"}</option>`)}</select></label><button class="booking__secondary" type="submit" data-astro-cid-vodrw62e>Show times</button></fieldset></form>${state === "empty" && renderTemplate`<p class="booking__empty" role="status" data-astro-cid-vodrw62e>No tables are left for ${date}. Please try another date, or contact us and we will do our best.</p>`}${(state === "slots" || state === "request") && renderTemplate`<form class="booking__form" method="post"${addAttribute(submitAction, "action")} data-astro-cid-vodrw62e>${spec.formId && renderTemplate`<input type="hidden" name="form"${addAttribute(spec.formId, "value")} data-astro-cid-vodrw62e>`}<input type="hidden" name="date"${addAttribute(date, "value")} data-astro-cid-vodrw62e><input type="hidden" name="party_size"${addAttribute(String(partySize), "value")} data-astro-cid-vodrw62e><input type="hidden" name="_redirect"${addAttribute(chooserAction, "value")} data-astro-cid-vodrw62e>${spec.venue && renderTemplate`<input type="hidden" name="venue"${addAttribute(spec.venue, "value")} data-astro-cid-vodrw62e>`}<div class="booking__hp" aria-hidden="true" data-astro-cid-vodrw62e><label data-astro-cid-vodrw62e>Leave this field empty<input type="text" name="honeypot" tabindex="-1" autocomplete="off" data-astro-cid-vodrw62e></label></div><input type="hidden" name="timestamp"${addAttribute(String(Date.now()), "value")} data-astro-cid-vodrw62e>${state === "slots" ? renderTemplate`<fieldset class="booking__slots" data-astro-cid-vodrw62e><legend data-astro-cid-vodrw62e>Time — ${slotCount} ${slotCount === 1 ? "sitting" : "sittings"} on ${date}</legend>${availability?.slots.map((slot, index) => renderTemplate`<label class="booking__slot" data-astro-cid-vodrw62e><input type="radio" name="slot"${addAttribute(slot, "value")}${addAttribute(`booking-slot-${index}`, "id")} required data-astro-cid-vodrw62e><span data-astro-cid-vodrw62e>${formatSlotLabel(slot)}</span></label>`)}</fieldset>` : renderTemplate`<label class="booking__field" data-astro-cid-vodrw62e><span data-astro-cid-vodrw62e>Preferred time</span><input type="time" name="slot" required data-astro-cid-vodrw62e><small data-astro-cid-vodrw62e>Live availability is unavailable right now, so we will confirm this time by email.</small></label>`}<label class="booking__field" data-astro-cid-vodrw62e><span data-astro-cid-vodrw62e>Name</span><input type="text" name="name" autocomplete="name" maxlength="120" required data-astro-cid-vodrw62e></label><label class="booking__field" data-astro-cid-vodrw62e><span data-astro-cid-vodrw62e>Email</span><input type="email" name="email" autocomplete="email" maxlength="254" required data-astro-cid-vodrw62e></label><label class="booking__field" data-astro-cid-vodrw62e><span data-astro-cid-vodrw62e>Phone <small data-astro-cid-vodrw62e>(optional)</small></span><input type="tel" name="phone" autocomplete="tel" maxlength="40" data-astro-cid-vodrw62e></label><label class="booking__field" data-astro-cid-vodrw62e><span data-astro-cid-vodrw62e>Anything we should know? <small data-astro-cid-vodrw62e>(optional)</small></span><textarea name="notes" rows="3" maxlength="1000" data-astro-cid-vodrw62e></textarea></label><label class="booking__consent" data-astro-cid-vodrw62e><input type="checkbox" name="consent" value="1" required data-astro-cid-vodrw62e><span data-astro-cid-vodrw62e>I agree to be contacted about this booking. We store the details you provide only to handle the reservation.</span></label><button class="booking__submit" type="submit" data-astro-cid-vodrw62e>Request booking</button></form>`}</section>`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/BookingPanel.astro", void 0);
// src/components/blocks/BookingBlock.astro
createAstro("https://astro.nvoos.cloud");
var $$BookingBlock = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BookingBlock;
	const { node } = Astro.props;
	const spec = bookingSpecFromNode(node);
	const search = Astro.url.searchParams;
	const requestedDate = search.get("date");
	const date = isIsoDate(requestedDate) ? requestedDate : todayIso();
	const requestedParty = Number(search.get("party_size"));
	const partySize = Number.isFinite(requestedParty) && requestedParty >= 1 ? Math.min(20, Math.trunc(requestedParty)) : 2;
	const base = readAvailabilityBase(process.env);
	let availability = null;
	if (spec && base) try {
		const response = await fetch(buildAvailabilityUrl(base, {
			date,
			partySize,
			venue: spec.venue
		}), {
			headers: { accept: "application/json" },
			signal: AbortSignal.timeout(2500)
		});
		if (response.ok) availability = normalizeAvailability(await response.json()) ?? null;
	} catch {
		console.error("[booking] availability read failed; serving the request form");
	}
	const notice = search.get("sent") === "1" ? "sent" : search.get("error") === "1" ? "error" : void 0;
	return renderTemplate`${maybeRenderHead($$result)}<div class="block block-booking" data-section="booking" data-astro-cid-khky7owo>${spec ? renderTemplate`${renderComponent($$result, "BookingPanel", $$BookingPanel, {
		"spec": spec,
		"availability": availability,
		"date": date,
		"partySize": partySize,
		"chooserAction": Astro.url.pathname,
		"notice": notice,
		"data-astro-cid-khky7owo": true
	})}` : renderTemplate`<p class="block-booking__disabled" data-astro-cid-khky7owo>Reservations are not available on this page. Please contact us to book.</p>`}</div>`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/BookingBlock.astro", void 0);
// src/components/blocks/LinkMark.astro
createAstro("https://astro.nvoos.cloud");
var $$LinkMark = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$LinkMark;
	const { node } = Astro.props;
	const href = typeof node.markDef?.href === "string" ? node.markDef.href : "";
	const safe = isSafeHref(href);
	return renderTemplate`${maybeRenderHead($$result)}<a${addAttribute(safe ? href : "#", "href")} rel="noopener noreferrer">${renderSlot($$result, $$slots["default"])}</a>`;
}, "/home/runner/work/mcp-ai-wpoos/mcp-ai-wpoos/examples/nvoos-astro-velocity/src/components/blocks/LinkMark.astro", void 0);
var PORTABLE_TEXT_COMPONENTS = {
	type: {
		hero: $$HeroBlock,
		image: $$ImageBlock,
		gallery: $$GalleryBlock,
		diagram: $$DiagramBlock,
		model3d: $$Model3DBlock,
		productGrid: $$ProductGridBlock,
		promotion: $$PromotionBlock,
		testimonial: $$TestimonialBlock,
		faq: $$FaqBlock,
		stat: $$StatBlock,
		comparison: $$ComparisonBlock,
		steps: $$StepsBlock,
		team: $$TeamBlock,
		tabs: $$TabsBlock,
		chart: $$ChartBlock,
		calendar: $$CalendarBlock,
		sizeGuide: $$SizeGuideBlock,
		booking: $$BookingBlock
	},
	mark: { link: $$LinkMark }
};
export { $$TeamBlock as a, $$StatBlock as c, $$DiagramBlock as d, $$GalleryBlock as f, $$PortableText as h, $$TabsBlock as i, $$FaqBlock as l, $$HeroBlock as m, $$CalendarBlock as n, $$StepsBlock as o, $$ImageBlock as p, $$ChartBlock as r, $$ComparisonBlock as s, PORTABLE_TEXT_COMPONENTS as t, $$TestimonialBlock as u };
