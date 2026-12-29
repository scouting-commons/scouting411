import { useEffect, useState, type ReactNode } from "react";

import { rpc } from "@/rpc/client";
import { cn } from "@/util/cn";

import { Icon } from "@/components/react/icon";
import { SearchForm } from "@/components/react/searchForm";
import {
	ArrowUpRightIcon,
	BlocksIcon,
	BookMarkedIcon,
	RssIcon,
	NewspaperIcon,
	SearchIcon,
	ArrowRightIcon,
	type LucideIcon,
} from "lucide-react";

const quickLinks = [
	{ href: "https://my.scouting.org", label: "my.Scouting" },
	{ href: "https://advancements.scouting.org", label: "Scoutbook Plus" },
	{
		href: "https://status.scouting.org",
		label: "System Status",
		indicator: <SystemStatusDot />,
	},
];

export function Page() {
	return (
		<div className="relative isolate flex w-full flex-col items-center gap-20 p-8 pt-20 pb-20">
			<div
				aria-hidden
				className="absolute inset-x-0 top-0 -z-10 h-128 bg-primary topo-lines opacity-20"
			/>
			<div className="flex w-full flex-col items-center py-8">
				<img src="/favicon.svg" alt="" className="mb-4 size-16" />
				<h1 className="mb-3.5 text-center font-heading text-3xl font-extrabold text-primary min-[380px]:text-4xl">
					Scouting411
				</h1>
				<h2 className="mb-6 text-center text-lg text-muted-foreground">
					The unofficial front page of Scouting America
				</h2>

				<SearchForm autoFocus className="mb-3 max-w-lg" />

				<ul className="mt-3 flex flex-wrap justify-center gap-2">
					{quickLinks.map((link) => (
						<li key={link.href}>
							<a
								href={link.href}
								rel="noopener noreferrer"
								target="_blank"
								className="flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-sm hover:border-primary hover:text-primary"
							>
								{link.indicator}
								{link.label}
								<Icon icon={ArrowUpRightIcon} />
							</a>
						</li>
					))}
				</ul>
			</div>

			<div className="flex w-full max-w-5xl flex-col gap-4">
				<p className="mx-auto mb-4 max-w-2xl text-center text-muted-foreground">
					Official Scouting America news and resources are scattered across
					dozens of blogs, podcasts, newsrooms, websites, and PDF libraries.
					Scouting411 gathers it all into one place and serves it up in every
					format you want: a newspaper, a search engine, an AI plugin, and more.
				</p>

				<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
					<Card icon={NewspaperIcon} title="The Sunday Bugler">
						<p>
							Last week's news from official sources, gathered into one edition
							every Sunday.
						</p>
						<a
							href="/newspaper"
							className="mt-auto w-fit font-medium text-primary hover:underline"
						>
							Read this week <Icon icon={ArrowRightIcon} />
						</a>
					</Card>

					<Card icon={RssIcon} title="Posts Archive">
						<p>
							Every piece of news or editorial content from every official
							source in one place, filterable by source and date.
						</p>
						<a
							href="/news/browse"
							className="mt-auto w-fit font-medium text-primary hover:underline"
						>
							Browse news <Icon icon={ArrowRightIcon} />
						</a>
					</Card>

					<Card icon={BookMarkedIcon} title="Resources">
						<p>
							A directory of official national publications, guides, and tools
							from Scouting America.
						</p>
						<a
							href="/resources"
							className="mt-auto w-fit font-medium text-primary hover:underline"
						>
							Browse resources <Icon icon={ArrowRightIcon} />
						</a>
					</Card>
				</div>

				<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
					<Card icon={SearchIcon} title="Search engine">
						<p>
							One search across ranks, merit badges, adventures, news sources,
							resources, and pages. Add it to your browser as a search engine,
							too.
						</p>
						<p>
							Start a search with <Code>!</Code> to jump straight to the top
							result.
						</p>
					</Card>

					<Card icon={BlocksIcon} title="Integrations">
						<p>
							Connect Scouting411 to your AI assistant via MCP, your feed reader
							via RSS/Atom, and more.
						</p>
						<a
							href="/integrations"
							className="mt-auto w-fit font-medium text-primary hover:underline"
						>
							All integrations <Icon icon={ArrowRightIcon} />
						</a>
					</Card>
				</div>
			</div>

			<footer className="flex max-w-2xl flex-col gap-2 border-t pt-8 text-center text-sm text-muted-foreground">
				<p>
					Scouting411 is part of the{" "}
					<a
						href="https://scoutingcommons.org"
						rel="noopener noreferrer"
						target="_blank"
						className="text-primary hover:underline"
					>
						Scouting Commons
					</a>
					, a home for free, community-built tools and open data, built in the
					open by Scouts and Scouters. The code is open source on{" "}
					<a
						href="https://github.com/scouting-commons/scouting411"
						rel="noopener noreferrer"
						target="_blank"
						className="text-primary hover:underline"
					>
						GitHub
					</a>
					.
				</p>
				<p className="text-xs">
					Not affiliated with, endorsed by, or sponsored by Scouting America.
				</p>
			</footer>
		</div>
	);
}

/**
 * green if every monitor on status.scouting.org is up, red if any is down. fetched after
 * the page loads, so a slow status page can't hold up the homepage; gray until then, or
 * if the check fails
 */
function SystemStatusDot() {
	const [operational, setOperational] = useState<boolean>();

	useEffect(() => {
		rpc.status
			.get()
			.then((status) => setOperational(status.operational))
			.catch(console.error);
	}, []);

	return (
		<span
			role="img"
			aria-label={
				operational === undefined
					? "Status unknown"
					: operational
						? "All systems operational"
						: "Some systems are down"
			}
			className={cn(
				"size-2 shrink-0 rounded-full",
				operational === undefined && "bg-muted-foreground/40",
				operational === true && "bg-success",
				operational === false && "bg-destructive",
			)}
		/>
	);
}

function Card({
	icon,
	title,
	children,
}: {
	icon: LucideIcon;
	title: string;
	children: ReactNode;
}) {
	return (
		<div className="flex flex-col gap-3 rounded-xl border border-border/60 p-5">
			<h3 className="flex items-center gap-2 font-heading text-base font-bold">
				<Icon icon={icon} className="text-muted-foreground" />
				{title}
			</h3>
			<div className="flex flex-1 flex-col gap-2 text-sm text-muted-foreground">
				{children}
			</div>
		</div>
	);
}

function Code({
	className,
	children,
}: {
	className?: string;
	children: ReactNode;
}) {
	return (
		<code
			className={cn(
				"rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground",
				className,
			)}
		>
			{children}
		</code>
	);
}
