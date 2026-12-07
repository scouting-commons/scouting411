export function arrayHasDupes(array: unknown[]) {
	return new Set(array).size !== array.length;
}
