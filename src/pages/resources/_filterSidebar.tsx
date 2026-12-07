import { resourceTypes } from "@/lib/resources/resourceTypes";
import type { QueryResourcesInput } from "@/lib/resources/types";
import { tags } from "@/lib/tags/tag";

import { CheckboxFilter } from "@/components/react/checkboxFilter";
import { SidebarContent } from "@/components/ui/sidebar";

/** holds the sparse query, so the url records only what the user touched */
export function FilterSidebar({
	query,
	setQuery,
}: {
	query: QueryResourcesInput;
	setQuery: React.Dispatch<React.SetStateAction<QueryResourcesInput>>;
}) {
	return (
		<SidebarContent className="gap-0 divide-y divide-sidebar-border">
			<CheckboxFilter
				label="Types"
				options={resourceTypes}
				selected={query.types ?? []}
				setSelected={(types) => setQuery((current) => ({ ...current, types }))}
			/>
			<CheckboxFilter
				label="Tags"
				options={tags}
				selected={query.tags ?? []}
				setSelected={(selectedTags) =>
					setQuery((current) => ({ ...current, tags: selectedTags }))
				}
			/>
		</SidebarContent>
	);
}
