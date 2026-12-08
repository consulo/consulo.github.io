import { initMenu, initScrollSpy } from './menu';
import { initPlatform } from './platform';
import { initTheme } from './theme';

initTheme();
initMenu();
initScrollSpy();
initPlatform();

document.querySelectorAll('.command').forEach((block) => {
	const button = block.querySelector('button')!;
	const command = block.querySelector('code')!;
	button.addEventListener('click', async () => {
		try {
			await navigator.clipboard.writeText(command.textContent);
			button.textContent = 'Copied';
			setTimeout(() => { button.textContent = 'Copy'; }, 2000);
		} catch {
			getSelection()?.selectAllChildren(command);
		}
	});
});
