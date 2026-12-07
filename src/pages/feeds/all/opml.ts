import type { APIRoute } from "astro";
import { generateOpml } from "feedsmith";

import { feeds } from "@/lib/news/feeds/feed";

// documented by hand in the openapi spec — update `src/rpc/openapi/feedPaths.ts` when this route changes
export const GET: APIRoute = async (context) => {
	const opml = generateOpml(
		{
			head: {
				title: "Scouting411 News Sources",
				ownerName: "Scouting411",
				dateCreated: new Date(),
			},
			body: {
				outlines: feeds.map((feed) => ({
					text: feed.name,
					title: feed.name,
					description: feed.description,
					htmlUrl: new URL(feed.links.overview, context.site).toString(),
					xmlUrl: new URL(feed.links.rss, context.site).toString(),
					type: "rss",
					language: "en-us",
				})),
			},
		},
		{
			strict: true,
			stylesheets: [
				{
					title: "OPML Stylesheet",
					type: "text/xsl",
					href: "/xslt/opml.xslt",
				},
			],
		},
	);

	return new Response(opml, {
		status: 200,
		headers: {
			"Content-Type": "text/xml",
		},
	});
};
