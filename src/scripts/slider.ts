import { currentTheme } from './theme';

const INTERVAL = 7000;

export function initSlider(root: HTMLElement): void {
	const scroller = root.querySelector<HTMLElement>('.slides')!;
	const caption = root.querySelector<HTMLElement>('.slider-caption')!;
	const slides = Array.from(scroller.querySelectorAll<HTMLElement>('.slide'));
	const thumbs = Array.from(root.querySelectorAll<HTMLButtonElement>('.slider-thumbs button'));
	const calm = matchMedia('(prefers-reduced-motion: reduce)');

	const wrap = (index: number) => (index + slides.length) % slides.length;
	const position = () => Math.round(scroller.scrollLeft / scroller.clientWidth);
	const image = (index: number) => slides[wrap(index)].querySelector<HTMLImageElement>(`.only-${currentTheme()} img`)!;

	let current = -1;
	let timer: ReturnType<typeof setTimeout> | undefined;
	let automatic = !calm.matches;
	let request = 0;

	const show = () => {
		const index = wrap(position());
		if (index === current) return;
		current = index;
		caption.textContent = slides[index].dataset.caption!;
		thumbs.forEach((thumb, i) => {
			if (i === index) thumb.setAttribute('aria-current', 'true');
			else thumb.removeAttribute('aria-current');
		});
	};

	/** Moves only when the image is there, so that a slow connection never shows an empty slide. */
	const go = async (index: number) => {
		const mine = ++request;
		const target = image(index);
		target.loading = 'eager';
		await target.decode().catch(() => {});
		if (mine !== request) return;
		scroller.scrollTo({ left: wrap(index) * scroller.clientWidth, behavior: calm.matches ? 'instant' : 'smooth' });
	};

	const visible = () => {
		const { top, bottom } = root.getBoundingClientRect();
		return !document.hidden && !document.querySelector('dialog[open]') && bottom > 0 && top < innerHeight;
	};

	const schedule = () => {
		clearTimeout(timer);
		if (!automatic) return;
		timer = setTimeout(async () => {
			if (visible() && !root.matches(':hover, :focus-within')) await go(current + 1);
			schedule();
		}, INTERVAL);
	};

	/** The visitor took over: no more automatic changes. */
	const choose = (index: number) => {
		automatic = false;
		clearTimeout(timer);
		void go(index);
	};

	thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => choose(i)));
	root.querySelectorAll<HTMLButtonElement>('.slider-arrow').forEach((arrow) => {
		arrow.addEventListener('click', () => choose(current + Number(arrow.dataset.step)));
	});
	scroller.addEventListener('pointerdown', () => { automatic = false; });
	scroller.addEventListener('scroll', show, { passive: true });

	// Keep the same slide when the window changes size
	let width = scroller.clientWidth;
	new ResizeObserver(() => {
		if (scroller.clientWidth === width) return;
		width = scroller.clientWidth;
		scroller.scrollTo({ left: current * width, behavior: 'instant' });
	}).observe(scroller);

	show();
	schedule();
}
