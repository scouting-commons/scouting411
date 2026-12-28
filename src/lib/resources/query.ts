import { feeds } from "@/lib/news/feeds/feed";
import type { Feed } from "@/lib/news/feeds/types";
import { resources } from "@/lib/resources/config";
import type { QueryResourcesInput, Resource } from "@/lib/resources/types";

const directory = [...resources, ...feeds.map(feedToResource)];

/**
 * query the hand-picked resources and the news feeds together, alphabetized.
 * absent and empty `tags` or `types` both mean no filter on that field
 */
export function queryResources({
	tags = [],
	types = [],
}: QueryResourcesInput = {}) {
	return directory
		.filter(
			(resource) =>
				tags.length === 0 || resource.tags.some((tag) => tags.includes(tag)),
		)
		.filter((resource) => types.length === 0 || types.includes(resource.type))
		.toSorted((a, b) => a.title.localeCompare(b.title));
}

/** a feed as a resource. api consumers read these off-site, so the url is absolute */
function feedToResource(feed: Feed): Resource {
	return {
		url: new URL(feed.links.overview, import.meta.env.SITE).href,
		title: feed.name,
		type: "news",
		description: feed.description,
		tags: feed.tags,
	};
}
