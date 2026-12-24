import { t as __exportAll } from "./rolldown-runtime_BJohB4LM.mjs";
import { u as getPage } from "./client_DhvHaxQG.mjs";
import { t as DOCX_CONTENT_TYPE } from "./mime_C64hz11o.mjs";
import { t as isPublished } from "./publish_DHIf2m0M.mjs";
import { t as contentBody } from "./render_9-LvV4sq.mjs";
import { r as textFromHtml } from "./llms_UtPTFhPA.mjs";
import { n as buildReportModel, t as buildPlainTextReportModel } from "./model_CK7Qd3F0.mjs";
import { t as renderReportDocx } from "./docx_BqrSLGgg.mjs";
// src/pages/pages/[id]/[...slug]/index.docx.ts
var index_docx_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var notFound = () => new Response("Page not found", { status: 404 });
var GET = async ({ params, url }) => {
	const id = Number(params.id ?? 0);
	if (!Number.isInteger(id) || id <= 0) return notFound();
	const page = await getPage(id, url);
	if (!page || !isPublished(page)) return notFound();
	const body = contentBody(page);
	const model = body.blocks ? buildReportModel(page, body.blocks) : buildPlainTextReportModel(page, textFromHtml(body.html));
	try {
		const docx = await renderReportDocx(model);
		const slug = (page.slug || "report").replace(/[^a-z0-9-]+/gi, "-").replace(/^-+|-+$/g, "") || "report";
		return new Response(docx, { headers: {
			"Content-Type": DOCX_CONTENT_TYPE,
			"Content-Disposition": `attachment; filename="${slug}.docx"`,
			"Cache-Control": "public, max-age=300, s-maxage=300",
			"X-Robots-Tag": "noindex"
		} });
	} catch {
		return new Response("Word generation failed", { status: 500 });
	}
};
// \0virtual:astro:page:src/pages/pages/[id]/[...slug]/index.docx@_@ts
var page = () => index_docx_exports;
export { page };
