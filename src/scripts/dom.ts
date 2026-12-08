/** The element with this id. Throws when the page does not have it. */
export function byId<T extends HTMLElement = HTMLElement>(id: string): T {
	const element = document.getElementById(id);
	if (!element) throw new Error(`No element #${id}`);
	return element as T;
}
