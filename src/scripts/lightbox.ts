import { byId } from './dom';

/** Opens a screenshot large on the same page. Without this script, or with Ctrl, the link opens the file. */
export function initLightbox(): void {
	const dialog = byId<HTMLDialogElement>('lightbox');
	const large = dialog.querySelector('img')!;

	document.addEventListener('click', (event) => {
		if (!(event.target instanceof Element) || event.ctrlKey || event.metaKey || event.shiftKey) return;
		const link = event.target.closest<HTMLAnchorElement>('a.shot');
		const small = link?.querySelector('img');
		if (!link || !small) return;
		event.preventDefault();
		// The small image stands in until the large one has arrived
		large.style.backgroundImage = `url("${small.currentSrc}")`;
		large.src = link.href;
		large.alt = small.alt;
		dialog.showModal();
	});

	dialog.addEventListener('click', () => dialog.close());
	dialog.addEventListener('close', () => { large.removeAttribute('src'); });
}
