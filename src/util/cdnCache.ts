const daySeconds = 24 * 60 * 60;

/** the utc hour by which the daily crons have finished */
const cronsDoneHour = 2;

/** cache directives for data that only changes in the daily crons */
export function untilDailyCrons(now = new Date()) {
	const secondsToday = (now.getTime() / 1000) % daySeconds;
	const secondsLeft =
		(cronsDoneHour * 60 * 60 - secondsToday + daySeconds) % daySeconds;

	return directives(Math.ceil(secondsLeft) || daySeconds);
}

/** cache directives for data that rarely changes once published */
export function forDays(days: number) {
	return directives(days * daySeconds);
}

function directives(maxAgeSeconds: number) {
	return `s-maxage=${maxAgeSeconds}, stale-while-revalidate=${daySeconds}`;
}
