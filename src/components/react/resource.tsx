import { getResourceTypeBySlug } from "@/lib/resources/resourceTypes";
import type { Resource } from "@/lib/resources/types";

import { TagBadges } from "@/components/react/tagBadges";

export function Resource({ resource }: { resource: Resource }) {
	return (
		<div className="flex flex-col justify-between gap-3 rounded-lg border p-6 md:flex-row">
			<div className="flex flex-col gap-3">
				<p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
					{getResourceTypeBySlug(resource.type).name}
				</p>
				<a
					href={resource.url}
					rel="noopener noreferrer"
					target="_blank"
					className="font-heading text-xl font-bold text-primary hover:underline"
				>
					{resource.title}
				</a>

				<p className="text-sm">{resource.description}</p>

				<TagBadges tags={resource.tags} />
			</div>
		</div>
	);
}
