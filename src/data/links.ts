export const MARKETPLACE = 'https://marketplace.visualstudio.com/items?itemName=consulo.consulo-lsp-server';
export const OPEN_VSX = 'https://open-vsx.org/extension/consulo/consulo-lsp-server';

export const COMMANDS = {
	code: 'code --install-extension consulo.consulo-lsp-server',
	codium: 'codium --install-extension consulo.consulo-lsp-server',
	docker: 'docker run --rm -p 8080:8080 consuloide/consulo:latest',
};

export interface NavLink {
	label: string;
	href: string;
}

export interface NavGroup {
	label: string;
	links: NavLink[];
}

/** A '#id' link points at a section of the page and is highlighted while that section is on screen. */
export const NAV: (NavLink | NavGroup)[] = [
	{ label: 'Home', href: '#home' },
	{ label: 'Languages', href: '#languages' },
	{ label: 'Download', href: '#download' },
	{ label: 'Community', href: '#community' },
	{
		label: 'Plugins',
		links: [
			{ label: 'Plugins repository', href: 'https://plugins.consulo.app' },
			{ label: 'Hub', href: 'https://hub.consulo.io' },
		],
	},
	{
		label: 'Docs',
		links: [
			{ label: 'Help', href: 'https://consulo.help' },
			{ label: 'Plugin development', href: 'https://consulo.dev' },
		],
	},
];

export const SITES = ['consulo.app', 'plugins.consulo.app', 'consulo.help', 'consulo.dev', 'hub.consulo.io'];
