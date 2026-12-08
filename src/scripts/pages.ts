/** The same condition as "One section, one screen" in main.css */
export const paged = matchMedia('(min-width: 62.01rem) and (min-height: 38rem)');

/** How long the wheel has to rest before it can turn the next page. Trackpads send events long after the fingers stop. */
const REST = 120;
/** A turn that did not arrive by then was interrupted */
const LONGEST = 1400;

/**
 * One movement of the wheel goes one section on. CSS snapping alone goes back when the movement is short.
 * A section that is taller than the window scrolls as usual until its end.
 */
export function initPages(): void {
	const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section'));
	let turn: { to: number; until: number } | undefined;
	let lastWheel = 0;

	// Until the page has arrived and the wheel rests, further wheel events belong to the same turn.
	// The browser must not get them: its own scrolling would fight with the animation.
	const isTurning = (now: number) => {
		if (!turn) return false;
		const arrived = Math.abs(scrollY - turn.to) < 2;
		const resting = now - lastWheel > REST;
		if ((arrived && resting) || now > turn.until) turn = undefined;
		return turn !== undefined;
	};

	addEventListener('wheel', (event) => {
		if (!paged.matches || event.ctrlKey || document.querySelector('dialog[open]')) return;
		if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

		const now = performance.now();
		const turning = isTurning(now);
		lastWheel = now;
		if (turning) {
			event.preventDefault();
			return;
		}

		const middle = innerHeight / 2;
		const index = sections.findIndex((section) => section.getBoundingClientRect().bottom > middle);
		if (index < 0) return;

		const down = event.deltaY > 0;
		const { top, bottom } = sections[index].getBoundingClientRect();
		if (down ? bottom > innerHeight + 4 : top < -4) return;
		const next = sections[index + (down ? 1 : -1)];
		if (!next) return;

		event.preventDefault();
		// A tall section is entered from below at its end
		const box = next.getBoundingClientRect();
		const end = document.documentElement.scrollHeight - innerHeight;
		const to = Math.min(end, scrollY + (down ? box.top : Math.max(box.top, box.bottom - innerHeight)));
		turn = { to, until: now + LONGEST };
		scrollTo({ top: to });
	}, { passive: false });
}
