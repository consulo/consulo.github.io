import { byId } from './dom';
import { initDiscord } from './discord';
import { initLightbox } from './lightbox';
import { initPages } from './pages';
import { initSlider } from './slider';

initDiscord();
initLightbox();
initPages();

/* Table of all builds */
const builds = byId<HTMLDialogElement>('builds');
byId('open-builds').addEventListener('click', () => builds.showModal());
builds.addEventListener('click', (event) => {
	// The dialog itself is hit only outside of its content
	if (event.target === builds || (event.target instanceof Element && event.target.closest('button'))) builds.close();
});

document.querySelectorAll<HTMLElement>('.slider').forEach(initSlider);

/* Language tabs */
const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.languages [role="tab"]'));

function selectTab(tab: HTMLButtonElement): void {
	tabs.forEach((other) => {
		const selected = other === tab;
		other.setAttribute('aria-selected', String(selected));
		other.tabIndex = selected ? 0 : -1;
		byId(other.getAttribute('aria-controls')!).hidden = !selected;
	});
}

tabs.forEach((tab, i) => {
	tab.addEventListener('click', () => selectTab(tab));
	tab.addEventListener('keydown', (event) => {
		const targets: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
		const target = targets[event.key];
		if (target === undefined) return;
		event.preventDefault();
		const next = tabs[(target + tabs.length) % tabs.length];
		next.focus();
		selectTab(next);
	});
});
