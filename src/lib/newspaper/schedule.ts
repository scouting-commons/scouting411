import {
	addDays,
	parseIsoDate,
	sundayOf,
	toDate,
	type IsoDate,
} from "@/lib/newspaper/dates";

// which issues exist: one each sunday, from the first to the latest

/** the issue covering the oldest post in the default visible feeds */
const firstIssueDate: IsoDate = "2001-11-25";

export function latestIssueDate() {
	return sundayOf(new Date());
}

function isPublished(date: IsoDate) {
	return date >= firstIssueDate && date <= latestIssueDate();
}

// the latest issue lives at /newspaper, so its link never goes stale
function issueHref(date: IsoDate) {
	return date === latestIssueDate() ? "/newspaper" : `/newspaper/${date}`;
}

/** `value` (yyyy-mm-dd) if an issue came out that day */
export function findIssueDate(value: string) {
	const date = parseIsoDate(value);
	return date && toDate(date).getUTCDay() === 0 && isPublished(date)
		? date
		: undefined;
}

/** the issue a story posted at `date` runs in, if it's been published */
export function issueDateFor(date: Date) {
	const issueDate = addDays(sundayOf(date), 7);
	return isPublished(issueDate) ? issueDate : undefined;
}

/** the sunday-to-saturday week before the issue on `date` */
export function weekOf(date: IsoDate) {
	return { from: addDays(date, -7), to: addDays(date, -1) };
}

/**
 * links for the issue on `date`. these change as new issues come out, so
 * they aren't part of the issue.
 */
export function issueLinks(date: IsoDate) {
	const previous = addDays(date, -7);
	const next = addDays(date, 7);

	return {
		self: issueHref(date),
		previous: isPublished(previous) ? issueHref(previous) : undefined,
		next: isPublished(next) ? issueHref(next) : undefined,
	};
}
