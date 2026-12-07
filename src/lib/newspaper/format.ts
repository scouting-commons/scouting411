import { toDate, type IsoDate } from "@/lib/newspaper/dates";
import type { Issue } from "@/lib/newspaper/types";

function formatDay(date: IsoDate) {
	return formatDate(date, { month: "long", day: "numeric" });
}

function count(amount: number, singular: string, plural: string) {
	return `${amount} ${amount === 1 ? singular : plural}`;
}

export function formatDate(date: IsoDate, options: Intl.DateTimeFormatOptions) {
	return toDate(date).toLocaleDateString("en-US", {
		...options,
		timeZone: "UTC",
	});
}

/** "September 27 - October 3" */
export function formatWeek({ week }: Issue) {
	return `${formatDay(week.from)} - ${formatDay(week.to)}`;
}

/** "13 stories from 5 sources" */
export function formatCounts({ storyCount, sourceCount }: Issue) {
	return `${count(storyCount, "story", "stories")} from ${count(sourceCount, "source", "sources")}`;
}
