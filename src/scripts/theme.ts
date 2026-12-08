import { byId } from './dom';

export type Theme = 'light' | 'dark';

export function currentTheme(): Theme {
	return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

const systemDark = matchMedia('(prefers-color-scheme: dark)');

const systemTheme = (): Theme => (systemDark.matches ? 'dark' : 'light');

/** The theme the visitor picked. Null while the page follows the system. */
function pickedTheme(): string | null {
	try {
		return localStorage.getItem('theme');
	} catch {
		return null;
	}
}

export function initTheme(): void {
	const toggle = byId('theme-toggle');

	const apply = (theme: Theme) => {
		document.documentElement.dataset.theme = theme;
		toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
	};

	toggle.addEventListener('click', () => {
		const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark';
		try {
			// Back on the system's theme, the page follows the system again
			if (next === systemTheme()) localStorage.removeItem('theme');
			else localStorage.setItem('theme', next);
		} catch {
			// Storage is blocked: the choice lasts until the page is left
		}
		apply(next);
	});

	systemDark.addEventListener('change', () => {
		if (!pickedTheme()) apply(systemTheme());
	});

	apply(currentTheme());
}
