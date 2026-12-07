import { tags } from "@/lib/tags/tag";

import { NavGroup } from "@/components/layout/sidebar/navGroup";
import { NavLink } from "@/components/layout/sidebar/navLink";
import { CommandPaletteTrigger } from "@/components/react/commandPalette";
import { DarkModeControl } from "@/components/react/darkModeControl";
import { Badge } from "@/components/ui/badge";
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
	RibbonIcon,
	TagIcon,
} from "lucide-react";

export function AppSidebar({ url }: { url: URL }) {
	return (
		<Sidebar
			className="border-r border-sidebar-border"
			aria-label="Main sidebar"
		>
			<SidebarHeader className="flex h-header shrink-0 flex-row items-center justify-between gap-2 border-b border-sidebar-border px-4">
				<a
					href="/"
					className="font-display text-lg font-extrabold text-sidebar-primary"
				>
					Scouting411
				</a>
				<Badge
					variant="secondary"
					className="font-mono text-sidebar-foreground/70"
				>
					alpha
				</Badge>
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
							icon={RibbonIcon}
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
				<div className="flex flex-col gap-0.5 text-xs text-sidebar-foreground/50">
					<span>
						A project by{" "}
						<a
							href="https://scoutingcommons.org"
							rel="noopener noreferrer"
							target="_blank"
							className="underline underline-offset-2 hover:text-sidebar-foreground"
						>
							Scouting Commons
						</a>
						.
					</span>
					<span>Not affiliated with Scouting America.</span>
				</div>
			</SidebarFooter>
		</Sidebar>
	);
}
