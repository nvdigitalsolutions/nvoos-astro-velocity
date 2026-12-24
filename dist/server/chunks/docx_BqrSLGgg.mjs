import { Document, HeadingLevel, Packer, Paragraph, Table, TableCell, TableRow, TextRun, WidthType } from "docx";
// src/lib/report/docx.ts
/** Reduce a ReportModel to the serializable outline the renderer consumes. */
function docxOutline(model) {
	const blocks = [{
		kind: "heading",
		level: 1,
		text: model.title
	}, {
		kind: "paragraph",
		text: `Generated ${model.generatedAt}`
	}];
	for (const block of model.blocks) blocks.push(outlineBlock(block));
	return {
		title: model.title,
		generatedAt: model.generatedAt,
		...model.language ? { language: model.language } : {},
		blocks
	};
}
function outlineBlock(block) {
	switch (block.kind) {
		case "heading": return {
			kind: "heading",
			level: block.level,
			text: block.text
		};
		case "paragraph": return {
			kind: "paragraph",
			text: block.text
		};
		case "list": return {
			kind: "list",
			ordered: block.ordered,
			items: block.items
		};
		case "table": return {
			kind: "table",
			...block.caption ? { caption: block.caption } : {},
			head: block.head,
			rows: block.rows
		};
		case "note": return {
			kind: "note",
			text: block.text
		};
	}
}
var body = (text) => new Paragraph({ children: [new TextRun(text)] });
var heading = (text, level) => new Paragraph({
	text,
	heading: level === 1 ? HeadingLevel.HEADING_1 : level === 2 ? HeadingLevel.HEADING_2 : HeadingLevel.HEADING_3
});
/** Render the report to a .docx byte buffer. */
async function renderReportDocx(model) {
	const outline = docxOutline(model);
	const children = [];
	let titleSeen = false;
	for (const block of outline.blocks) switch (block.kind) {
		case "heading":
			if (!titleSeen && block.level === 1) {
				children.push(new Paragraph({
					text: block.text,
					heading: HeadingLevel.TITLE
				}));
				titleSeen = true;
			} else children.push(heading(block.text, block.level));
			break;
		case "paragraph":
			children.push(body(block.text));
			break;
		case "note":
			children.push(new Paragraph({ children: [new TextRun({
				text: block.text,
				italics: true
			})] }));
			break;
		case "list":
			for (const [index, item] of block.items.entries()) children.push(block.ordered ? body(`${index + 1}. ${item}`) : new Paragraph({
				text: item,
				bullet: { level: 0 }
			}));
			break;
		case "table":
			if (block.caption) children.push(new Paragraph({ children: [new TextRun({
				text: block.caption,
				bold: true
			})] }));
			children.push(new Table({
				width: {
					size: 100,
					type: WidthType.PERCENTAGE
				},
				rows: [new TableRow({
					tableHeader: true,
					children: block.head.map((cell) => new TableCell({ children: [new Paragraph({ children: [new TextRun({
						text: cell,
						bold: true
					})] })] }))
				}), ...block.rows.map((row) => new TableRow({ children: row.map((cell) => new TableCell({ children: [body(cell)] })) }))]
			}));
	}
	const doc = new Document({
		title: outline.title,
		description: `Report generated ${outline.generatedAt}`,
		sections: [{
			properties: {},
			children
		}]
	});
	const bytes = await Packer.toBuffer(doc);
	const copy = new Uint8Array(bytes.byteLength);
	copy.set(bytes);
	return copy;
}
export { renderReportDocx as t };
