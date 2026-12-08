export type ShotTheme = 'light' | 'dark';

export const THEMES: ShotTheme[] = ['light', 'dark'];

/** Width of the files in public/screenshots */
const FULL = 1920;

/** The smallest one is for thumbnails */
export const WIDTHS = [240, 960, 1440];

export function shotUrl(name: string, theme: ShotTheme, width = FULL): string {
	return width === FULL ? `/screenshots/${name}-${theme}.webp` : `/screenshots/${width}/${name}-${theme}.webp`;
}

export function shotSrcset(name: string, theme: ShotTheme): string {
	return [...WIDTHS.slice(1), FULL].map((width) => `${shotUrl(name, theme, width)} ${width}w`).join(', ');
}
