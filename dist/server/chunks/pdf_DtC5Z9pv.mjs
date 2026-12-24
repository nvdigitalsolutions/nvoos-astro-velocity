import { jsx, jsxs } from "react/jsx-runtime";
import { Document, Font, Page, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
// src/lib/report/pdf.tsx
var styles = StyleSheet.create({
	page: {
		paddingTop: 44,
		paddingBottom: 54,
		paddingHorizontal: 44,
		fontSize: 10,
		lineHeight: 1.4,
		color: "#111827"
	},
	title: {
		fontSize: 20,
		marginBottom: 2
	},
	meta: {
		fontSize: 8,
		color: "#6b7280",
		marginBottom: 16
	},
	h2: {
		fontSize: 14,
		marginTop: 14,
		marginBottom: 6
	},
	h3: {
		fontSize: 11,
		marginTop: 10,
		marginBottom: 4
	},
	paragraph: { marginBottom: 6 },
	note: {
		fontSize: 9,
		color: "#4b5563",
		marginBottom: 4
	},
	list: { marginBottom: 6 },
	listItem: {
		flexDirection: "row",
		marginBottom: 3
	},
	bullet: { width: 16 },
	table: { marginVertical: 8 },
	caption: {
		fontSize: 9,
		color: "#4b5563",
		marginBottom: 3
	},
	row: {
		flexDirection: "row",
		borderBottomWidth: 1,
		borderColor: "#e5e7eb"
	},
	headRow: {
		backgroundColor: "#f3f4f6",
		borderTopWidth: 1,
		borderColor: "#d1d5db"
	},
	cell: {
		flexGrow: 1,
		flexBasis: 0,
		paddingVertical: 3,
		paddingHorizontal: 4,
		fontSize: 8.5
	},
	footer: {
		position: "absolute",
		bottom: 22,
		left: 44,
		right: 44,
		fontSize: 7.5,
		color: "#9ca3af",
		flexDirection: "row",
		justifyContent: "space-between"
	}
});
/** Register the optional Unicode face once per process. */
var registeredFamily = null;
function resolveFontFamily() {
	const fontPath = process.env.NVOOS_PDF_FONT_PATH?.trim();
	if (!fontPath) return {
		family: "Helvetica",
		bold: true
	};
	if (!registeredFamily) {
		Font.register({
			family: "NVOOSReport",
			src: fontPath
		});
		Font.registerHyphenationCallback((word) => [word]);
		registeredFamily = "NVOOSReport";
	}
	return {
		family: registeredFamily,
		bold: false
	};
}
var boldIf = (fonts) => fonts.bold ? { fontWeight: "bold" } : {};
function renderBlock(block, index, fonts) {
	switch (block.kind) {
		case "heading": return /* @__PURE__ */ jsx(Text, {
			style: [block.level === 2 ? styles.h2 : styles.h3, boldIf(fonts)],
			children: block.text
		}, index);
		case "paragraph": return /* @__PURE__ */ jsx(Text, {
			style: styles.paragraph,
			children: block.text
		}, index);
		case "note": return /* @__PURE__ */ jsx(Text, {
			style: styles.note,
			children: block.text
		}, index);
		case "list": return /* @__PURE__ */ jsx(View, {
			style: styles.list,
			children: block.items.map((item, itemIndex) => /* @__PURE__ */ jsxs(View, {
				style: styles.listItem,
				children: [/* @__PURE__ */ jsx(Text, {
					style: styles.bullet,
					children: block.ordered ? `${itemIndex + 1}.` : "•"
				}), /* @__PURE__ */ jsx(Text, { children: item })]
			}, itemIndex))
		}, index);
		case "table": return /* @__PURE__ */ jsxs(View, {
			style: styles.table,
			children: [
				block.caption && /* @__PURE__ */ jsx(Text, {
					style: styles.caption,
					children: block.caption
				}),
				/* @__PURE__ */ jsx(View, {
					style: [styles.row, styles.headRow],
					children: block.head.map((cell, cellIndex) => /* @__PURE__ */ jsx(Text, {
						style: [styles.cell, boldIf(fonts)],
						children: cell
					}, cellIndex))
				}),
				block.rows.map((row, rowIndex) => /* @__PURE__ */ jsx(View, {
					style: styles.row,
					children: row.map((cell, cellIndex) => /* @__PURE__ */ jsx(Text, {
						style: styles.cell,
						children: cell
					}, cellIndex))
				}, rowIndex))
			]
		}, index);
		default: return /* @__PURE__ */ jsx(Text, {}, index);
	}
}
function ReportDocument({ model }) {
	const fonts = resolveFontFamily();
	return /* @__PURE__ */ jsx(Document, {
		title: model.title,
		author: "NV oOS",
		creator: "NV oOS Astro Velocity",
		producer: "NV oOS",
		language: model.language ?? "en",
		children: /* @__PURE__ */ jsxs(Page, {
			size: "A4",
			style: [styles.page, { fontFamily: fonts.family }],
			children: [
				/* @__PURE__ */ jsx(Text, {
					style: [styles.title, boldIf(fonts)],
					children: model.title
				}),
				/* @__PURE__ */ jsxs(Text, {
					style: styles.meta,
					children: ["Generated ", model.generatedAt.slice(0, 10)]
				}),
				model.blocks.map((block, index) => renderBlock(block, index, fonts)),
				/* @__PURE__ */ jsxs(View, {
					style: styles.footer,
					fixed: true,
					children: [/* @__PURE__ */ jsx(Text, {
						style: { fontFamily: fonts.family },
						children: model.title
					}), /* @__PURE__ */ jsx(Text, {
						style: { fontFamily: fonts.family },
						render: ({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`
					})]
				})
			]
		})
	});
}
/** Render a report model to PDF bytes. */
async function renderReportPdf(model) {
	return renderToBuffer(/* @__PURE__ */ jsx(ReportDocument, { model }));
}
export { renderReportPdf as t };
