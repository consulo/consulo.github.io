export interface Build {
	/** Processor architecture */
	arch: string;
	note?: string;
	format: 'ZIP' | 'DMG' | 'TAR.GZ';
	/** Distribution id in the Consulo hub, without the "consulo.dist." prefix */
	id: string;
	/** Whether a Java runtime is included */
	java: boolean;
}

export interface Platform {
	/** Id of the group in the table of builds, also used for detection in Base.astro */
	id: 'windows' | 'macos' | 'linux';
	name: string;
	/** See Icon.astro */
	icon: string;
	requires?: string;
	/** The first one is the most common, the main button downloads it when the browser does not tell the processor */
	builds: Build[];
}

export const PLATFORMS: Platform[] = [
	{
		id: 'windows',
		name: 'Windows',
		icon: 'windows',
		requires: 'Windows 10 or newer',
		builds: [
			{ arch: 'x64', note: 'Intel and AMD', format: 'ZIP', id: 'windows64.zip', java: true },
			{ arch: 'arm64', note: 'Snapdragon and other ARM', format: 'ZIP', id: 'windows.aarch64.zip', java: true },
			{ arch: 'x64, arm64', format: 'ZIP', id: 'windows.no.jre.zip', java: false },
		],
	},
	{
		id: 'macos',
		name: 'macOS',
		icon: 'apple',
		requires: 'macOS 10.12 or newer',
		builds: [
			{ arch: 'arm64', note: 'Apple M1 or newer', format: 'DMG', id: 'macA64.dmg', java: true },
			{ arch: 'x64', note: 'Intel', format: 'DMG', id: 'mac64.dmg', java: true },
		],
	},
	{
		id: 'linux',
		name: 'Linux',
		icon: 'tux',
		builds: [
			{ arch: 'x64', note: 'Intel and AMD', format: 'TAR.GZ', id: 'linux64', java: true },
			{ arch: 'arm64', format: 'TAR.GZ', id: 'linux.aarch64', java: true },
			{ arch: 'loong64', note: 'ABI 2.0, new world', format: 'TAR.GZ', id: 'linux.loong64', java: true },
			{ arch: 'riscv64', format: 'TAR.GZ', id: 'linux.riscv64', java: true },
			{ arch: 'x64, arm64, loong64', format: 'TAR.GZ', id: 'linux.no.jre', java: false },
		],
	},
];

export function downloadUrl(id: string): string {
	return `https://hub.consulo.io/api/repository/download?channel=release&platformVersion=SNAPSHOT&id=consulo.dist.${id}`;
}
