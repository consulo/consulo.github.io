import { byId } from './dom';

/** Not in the standard types: only Chromium browsers have it */
interface UserAgentData {
	getHighEntropyValues(hints: string[]): Promise<{ architecture?: string; bitness?: string }>;
}

async function detectArch(): Promise<string | undefined> {
	if (/aarch64/.test(navigator.userAgent)) return 'arm64';
	const { userAgentData } = navigator as Navigator & { userAgentData?: UserAgentData };
	const { architecture, bitness } = await userAgentData?.getHighEntropyValues(['architecture', 'bitness']) ?? {};
	if (bitness !== '64') return undefined;
	return architecture === 'arm' ? 'arm64' : architecture === 'x86' ? 'x64' : undefined;
}

/** The main button downloads the build for the visitor's processor, where the browser tells it. */
async function pickMainDownload(system: string): Promise<void> {
	const button = document.querySelector<HTMLAnchorElement>(`.main-download[data-os="${system}"]`);
	if (!button) return;
	const arch = await detectArch();
	const builds = JSON.parse(button.dataset.builds!) as { arch: string; url: string }[];
	const build = builds.find((candidate) => candidate.arch === arch);
	if (!build) return;
	button.href = build.url;
	button.querySelector('.arch')!.textContent = build.arch;
}

/** The system itself is detected in Base.astro, before the first paint. */
export function initPlatform(): void {
	const system = document.documentElement.dataset.os;
	if (!system) return;
	// The visitor's system comes first in the table of builds
	document.querySelector('.builds thead')?.after(byId(system));
	pickMainDownload(system).catch(() => {
		// The button keeps the most common build
	});
}
