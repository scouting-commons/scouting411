import { OA_CONFLUENCE_TOKEN } from "astro:env/server";
import { parseRssFeed } from "feedsmith";

import type { FeedAdapter, PostData } from "@/lib/news/ingest/types";

/** bearer tokens for feeds behind a login, keyed by the `auth` a feed config names */
const bearerTokens = {
	"oa-confluence": OA_CONFLUENCE_TOKEN,
};

export const rssAdapter: FeedAdapter<RssAdapterOpts> = async function* (opts) {
	const response = await fetch(opts.feedUrl, {
		headers: opts.auth
			? { Authorization: `Bearer ${bearerTokens[opts.auth]}` }
			: {},
	});

	if (response.status !== 200) {
		throw new Error(
			`failed to fetch rss feed ${opts.feedUrl}: status code ${response.status}`,
		);
	}

	const xml = await response.text();

	const feed = parseRssFeed(xml);

	if (!feed.items) {
		throw new Error(
			`failed to parse rss feed ${opts.feedUrl}: no "items" property`,
		);
	}

	const postData: PostData[] = feed.items.map((item) => {
		if (!item.link && !item.enclosures?.[0]?.url) {
			throw new Error(
				`failed to parse rss feed ${opts.feedUrl}: no link or enclosure`,
			);
		}

		if (!item.title) {
			throw new Error(`failed to parse rss feed ${opts.feedUrl}: no title`);
		}

		if (!item.pubDate) {
			throw new Error(`failed to parse rss feed ${opts.feedUrl}: no pubDate`);
		}

		return {
			url: item.link ?? item.enclosures![0]!.url!,
			title: item.title,
			description: item.description,
			date: item.pubDate,
			thumbnail: item.itunes?.image,
			audio: item.enclosures?.find((enclosure) =>
				enclosure.type?.startsWith("audio/"),
			)?.url,
		};
	});

	yield postData;
};

type RssAdapterOpts = {
	feedUrl: string;
	/** names the bearer token to send, for a feed behind a login */
	auth?: keyof typeof bearerTokens;
};
