import { byId } from './dom';
import { paged } from './pages';

/** The menu on small screens, and the submenus. */
export function initMenu(): void {
	const nav = byId('site-nav');
	const button = byId('menu-button');

	const setOpen = (open: boolean) => {
		nav.classList.toggle('open', open);
		button.setAttribute('aria-expanded', String(open));
	};

	button.addEventListener('click', () => setOpen(!nav.classList.contains('open')));

	document.addEventListener('click', (event) => {
		if (!(event.target instanceof Element)) return;
		const link = event.target.closest('.site-nav a');
		const keep = link ? null : event.target.closest('.site-nav details');
		nav.querySelectorAll('details').forEach((submenu) => {
			if (submenu !== keep) submenu.open = false;
		});
		if (link) setOpen(false);
	});

	document.addEventListener('keydown', (event) => {
		const submenu = nav.querySelector<HTMLDetailsElement>('details[open]');
		if (event.key !== 'Escape' || !submenu) return;
		submenu.open = false;
		submenu.querySelector('summary')?.focus();
	});
}

/** Marks the header link of the section that is on screen, and puts the section in the address. */
export function initScrollSpy(): void {
	const entries = Array.from(document.querySelectorAll<HTMLAnchorElement>('.site-nav > a[href^="#"]'), (link) => ({
		link,
		section: byId(link.hash.slice(1)),
	}));
	if (!entries.length) return;

	const mark = (current: typeof entries[number] | undefined) => {
		entries.forEach((entry) => {
			if (entry === current) entry.link.setAttribute('aria-current', 'true');
			else entry.link.removeAttribute('aria-current');
		});
	};

	/** Keeps the address in step with the section, without adding history entries. */
	const updateAddress = (section: HTMLElement | undefined) => {
		// The start of the page has the plain address
		const named = section?.id === 'home' ? undefined : section;
		const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
		// An address of something inside the section, like #docker, is more exact
		if (named ? named.contains(target) : !location.hash) return;
		history.replaceState(history.state, '', named ? `#${named.id}` : location.pathname + location.search);
	};

	// Where a click leads. Until the page is there, the links in between must not light up.
	let travel: { entry: typeof entries[number]; until: number } | undefined;

	const isCurrent = ({ section }: typeof entries[number]) => {
		const { top, bottom } = section.getBoundingClientRect();
		return paged.matches ? Math.abs(top) < 2 : top <= innerHeight * 0.4 && bottom > innerHeight * 0.4;
	};

	const update = () => {
		if (travel) return undefined;
		const line = innerHeight * 0.4;
		const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
		// The last section may be too short to reach the line, so the end of the page counts as it
		const current = atEnd ? entries.at(-1) : entries.find(({ section }) => {
			const { top, bottom } = section.getBoundingClientRect();
			return top <= line && bottom > line;
		});
		mark(current);
		return current;
	};

	/** Runs when the page has not moved for a moment. */
	const settle = () => {
		if (travel && performance.now() < travel.until && !isCurrent(travel.entry)) {
			settleAfter(150);
			return;
		}
		travel = undefined;
		updateAddress(update()?.section);
	};

	let settling: ReturnType<typeof setTimeout> | undefined;
	const settleAfter = (delay: number) => {
		clearTimeout(settling);
		settling = setTimeout(settle, delay);
	};

	let scheduled = false;
	const schedule = () => {
		if (!scheduled) requestAnimationFrame(() => {
			scheduled = false;
			update();
		});
		scheduled = true;
		settleAfter(150);
	};

	/** The section of an address like #download or #docker */
	const find = (hash: string) => {
		const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
		return target ? entries.find(({ section }) => section.contains(target)) : undefined;
	};

	document.addEventListener('click', (event) => {
		if (!(event.target instanceof Element) || event.ctrlKey || event.metaKey || event.shiftKey) return;
		const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
		const entry = link && find(link.hash);
		if (!entry) return;
		travel = { entry, until: performance.now() + 2500 };
		mark(entry);
		settleAfter(150);
		if (!paged.matches) return;
		// The browser would scroll to a card in the lower half of a screen, and then snap to the next screen
		event.preventDefault();
		if (location.hash !== link.hash) history.pushState(null, '', link.hash);
		entry.section.scrollIntoView();
	});

	// The visitor scrolls on their own: the click no longer counts
	const interrupt = () => { travel = undefined; };
	addEventListener('wheel', interrupt, { passive: true });
	addEventListener('touchmove', interrupt, { passive: true });

	addEventListener('scroll', schedule, { passive: true });
	addEventListener('resize', schedule);
	update();
}
