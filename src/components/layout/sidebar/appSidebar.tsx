import { tags } from "@/lib/tags/tag";

import { NavGroup } from "@/components/layout/sidebar/navGroup";
import { NavLink } from "@/components/layout/sidebar/navLink";
import { CommandPaletteTrigger } from "@/components/react/commandPalette";
import { DarkModeControl } from "@/components/react/darkModeControl";
import {
	Sidebar,
	SidebarHeader,
	SidebarContent,
	SidebarFooter,
} from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import {
	BookMarkedIcon,
	BlocksIcon,
	RssIcon,
	MegaphoneIcon,
	HouseIcon,
	ChartColumnIcon,
	NewspaperIcon,
	RefreshCwIcon,
	AwardIcon,
	MedalIcon,
	CompassIcon,
	TrophyIcon,
	TagIcon,
} from "lucide-react";

export function AppSidebar({ url }: { url: URL }) {
	return (
		<Sidebar
			className="border-r border-sidebar-border"
			aria-label="Main sidebar"
		>
			<SidebarHeader className="flex h-header shrink-0 flex-row items-center gap-2.5 border-b border-sidebar-border px-4">
				<a href="/" tabIndex={-1} aria-hidden>
					<img src="/favicon.svg" alt="" className="size-8" />
				</a>
				<div className="flex flex-col gap-0.5">
					<a
						href="/"
						className="w-fit font-heading text-lg leading-none font-extrabold text-sidebar-primary"
					>
						Scouting411
					</a>
					<a
						href="https://scoutingcommons.org"
						rel="noopener noreferrer"
						target="_blank"
						className="w-fit text-[0.6875rem] leading-none whitespace-nowrap text-sidebar-foreground/70 hover:text-sidebar-foreground"
					>
						A Scouting Commons project
					</a>
				</div>
			</SidebarHeader>

			<SidebarContent className="flex h-full flex-col gap-4 overflow-auto py-3">
				<div className="flex flex-col px-3">
					<CommandPaletteTrigger />
				</div>

				<div className="flex flex-col gap-6">
					<NavGroup>
						<NavLink href="/" label="Home" currentUrl={url} icon={HouseIcon} />
						<NavLink
							href="/newspaper"
							label="The Sunday Bugler"
							currentUrl={url}
							icon={NewspaperIcon}
						/>
						<NavLink
							href="/resources"
							label="Resources"
							currentUrl={url}
							icon={BookMarkedIcon}
						/>
						<NavLink
							href="/integrations"
							label="Integrations"
							currentUrl={url}
							icon={BlocksIcon}
						/>
					</NavGroup>

					<NavGroup label="posts">
						<NavLink
							href="/news/browse"
							label="Posts Archive"
							currentUrl={url}
							icon={RssIcon}
						/>
						<NavLink
							href="/news/sources"
							label="Sources"
							currentUrl={url}
							icon={MegaphoneIcon}
						/>
						<NavLink
							href="/news/stats"
							label="Stats"
							currentUrl={url}
							icon={ChartColumnIcon}
						/>
						{import.meta.env.DEV && (
							<NavLink
								href="/news/tag"
								label="Tag posts"
								currentUrl={url}
								icon={TagIcon}
							/>
						)}
					</NavGroup>

					<NavGroup label="advancement">
						<NavLink
							href="/advancement/ranks"
							label="Ranks"
							currentUrl={url}
							icon={MedalIcon}
						/>
						<NavLink
							href="/advancement/merit-badges"
							label="Merit Badges"
							currentUrl={url}
							icon={AwardIcon}
						/>
						<NavLink
							href="/advancement/adventures"
							label="Adventures"
							currentUrl={url}
							icon={CompassIcon}
						/>
						<NavLink
							href="/advancement/awards"
							label="Awards"
							currentUrl={url}
							icon={TrophyIcon}
						/>
						{import.meta.env.DEV && (
							<NavLink
								href="/api/updateAdvancement"
								label="Ingest advancement"
								currentUrl={url}
								icon={RefreshCwIcon}
								newTab
							/>
						)}
					</NavGroup>
					<NavGroup label="hubs" collapsible defaultOpen={false}>
						{tags.map((tag) => (
							<NavLink
								key={tag.slug}
								href={tag.links.page}
								label={tag.name}
								currentUrl={url}
								icon={TagIcon}
								{...(tag.color && { color: tag.color })}
							/>
						))}
					</NavGroup>
				</div>
			</SidebarContent>

			<SidebarFooter className="gap-3 border-t border-sidebar-border px-4 py-4">
				<div className="flex items-center justify-between gap-2">
					<nav
						aria-label="Site"
						className="flex gap-3 text-xs text-sidebar-foreground/70"
					>
						<a href="/about" className="hover:text-sidebar-foreground">
							About
						</a>
						<a
							href="https://github.com/scouting-commons/scouting411/issues/new/choose"
							className="hover:text-sidebar-foreground"
						>
							Feedback
						</a>
						<a href="/developers" className="hover:text-sidebar-foreground">
							Developers
						</a>
					</nav>
					<TooltipProvider>
						<DarkModeControl />
					</TooltipProvider>
				</div>
				<span className="text-xs text-sidebar-foreground/50">
					Not affiliated with Scouting America.
				</span>
			</SidebarFooter>
		</Sidebar>
	);
}
