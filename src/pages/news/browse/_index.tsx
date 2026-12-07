import { safe } from "@orpc/client";
import { useState, useEffect, useRef } from "react";

import type { QueryInput } from "@/lib/news/query/types";
import type { PaginatedResults } from "@/lib/news/query/types";
import { queryPostsUrlParams } from "@/lib/news/query/urlParams";
import { FilterSidebar } from "@/pages/news/browse/_filterSidebar";
import { rpc } from "@/rpc/client";

import {
	SecondarySidebar,
	SecondarySidebarTrigger,
} from "@/components/layout/sidebar/secondarySidebar";
import { CardFeed } from "@/components/react/cardFeed";
import { PaginationControl } from "@/components/react/paginate";
import { PostComponent } from "@/components/react/post";

export function Page({ initialQuery }: { initialQuery: QueryInput }) {
	const [query, setQuery] = useState(initialQuery);
	const [results, setResults] = useState<PaginatedResults | undefined>(
		undefined,
	);
	const contentRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		/**
		 * queries resolve out of order (a narrow one can beat a broad one), so
		 * without this an in-flight older query can land after a newer one and
		 * overwrite it. only the latest query may set posts.
		 */
		let stale = false;

		/** push the new query values to the page url */
		updateUrlQuery(query);

		void (async () => {
			const { error, data } = await safe(rpc.news.posts.query(query));

			if (stale) return;

			if (error) {
				alert(error);
				return;
			}

			setResults(data);
			// new results replace the whole list, so start reading from the top
			contentRef.current?.scrollTo({ top: 0 });
			// on mobile the window scrolls instead of the content
			window.scrollTo({ top: 0 });
		})();

		return () => {
			stale = true;
		};
	}, [query]);

	return (
		<SecondarySidebar
			label="Filters"
			contentRef={contentRef}
			sidebar={
				<FilterSidebar query={query} setQuery={setQuery} results={results} />
			}
		>
			<div className="flex flex-1 flex-col gap-5 p-8">
				<div className="flex items-center justify-between gap-4">
					<p className="text-sm text-muted-foreground">
						{results &&
							`${new Intl.NumberFormat("en-us").format(results.pagination.totalItems)} results`}
					</p>
					<SecondarySidebarTrigger />
				</div>

				{results?.posts.length === 0 && (
					<div className="flex flex-col items-center gap-4 p-8">
						<div className="text-xl">No posts found matching your search.</div>
						<div className="text-sm text-muted-foreground">
							Try adjusting your filters or searching for a different keyword.
						</div>
					</div>
				)}

				{results === undefined && (
					<div className="flex flex-col items-center gap-4 p-8">
						<div className="shimmer text-xl">Loading posts...</div>
					</div>
				)}

				{results && results.posts.length > 0 && (
					<CardFeed>
						{results.posts.map((post) => (
							<PostComponent post={post} key={post.url} />
						))}
					</CardFeed>
				)}

				{/*
				 * on mobile the sidebar's pager is hidden in the sheet. the sheet's form
				 * remounts from the query each time it opens, so setting the query
				 * directly here can't leave it stale
				 */}
				{results && results.pagination.totalPages > 1 && (
					<div className="md:hidden">
						<PaginationControl
							page={results.pagination.page}
							maxPage={results.pagination.totalPages}
							onPageChange={(page) => {
								if (Number.isInteger(page) && page >= 1) {
									setQuery((current) => ({
										...current,
										paginate: { ...current.paginate, page },
									}));
								}
							}}
						/>
					</div>
				)}
			</div>
		</SecondarySidebar>
	);
}

function updateUrlQuery(query: QueryInput) {
	const queryString = queryPostsUrlParams.encode(query);

	const url = new URL(document.location.href);
	url.search = queryString.toString();

	history.replaceState(null, "", url);
}
