/** The same condition as "One section, one screen" in main.css */
export const paged = matchMedia('(min-width: 62.01rem) and (min-height: 38rem)');

/** How long the wheel has to rest before it can turn the next page. Trackpads send events long after the fingers stop. */
const REST = 120;
const LONGEST = 1400;

/**
 * One movement of the wheel goes one section on. CSS snapping alone goes back when the movement is short.
 * A section that is taller than the window scrolls as usual until its end.
 */
export function initPages(): void {
	const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section'));
	let turning = false;
	let started = 0;
	let rest: ReturnType<typeof setTimeout> | undefined;

	const finishWhenResting = () => {
		clearTimeout(rest);
		rest = setTimeout(() => { turning = false; }, REST);
	};

	addEventListener('wheel', (event) => {
		if (!paged.matches || event.ctrlKey || document.querySelector('dialog[open]')) return;
		if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

		if (turning) {
			event.preventDefault();
			if (event.timeStamp - started < LONGEST) finishWhenResting();
			else turning = false;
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
		turning = true;
		started = event.timeStamp;
		finishWhenResting();
		// A tall section is entered from below at its end
		const box = next.getBoundingClientRect();
		scrollTo({ top: scrollY + (down ? box.top : Math.max(box.top, box.bottom - innerHeight)) });
	}, { passive: false });
}
