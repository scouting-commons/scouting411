import { defineMiddleware } from "astro:middleware";

import { untilDailyCrons } from "@/util/cdnCache";

const cacheHeader = "Vercel-CDN-Cache-Control";

/**
 * let vercel's cdn serve repeat hits on on-demand pages. a page that sets its own
 * cache header keeps it. the cache key includes the query string
 */
export const onRequest = defineMiddleware(async (context, next) => {
	const response = await next();

	const isHtml = response.headers.get("content-type")?.startsWith("text/html");

	if (
		context.request.method === "GET" &&
		response.status === 200 &&
		isHtml &&
		!response.headers.has(cacheHeader)
	) {
		response.headers.set(cacheHeader, untilDailyCrons());
	}

	return response;
});
