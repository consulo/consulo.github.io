import { byId } from './dom';

// The browser's cache can hold an answer that was given to another site, which we may not read. The parameter keeps ours apart.
const SERVER = `https://discord.com/api/guilds/769309696351666187/widget.json?from=${location.host}`;

interface Widget {
	presence_count: number;
	members: { username: string; status: string; avatar_url: string }[];
}

async function load(): Promise<void> {
	const response = await fetch(SERVER, { credentials: 'omit' });
	if (!response.ok) throw new Error(`HTTP ${response.status}`);
	const { presence_count: count, members } = await response.json() as Widget;

	byId('discord-count').textContent = `${count} ${count === 1 ? 'member' : 'members'} online`;
	byId('discord-members').replaceChildren(...members.map(({ username, status, avatar_url: avatar }) => {
		const item = document.createElement('li');
		item.dataset.status = status;
		const image = document.createElement('img');
		Object.assign(image, { src: avatar, width: 28, height: 28, loading: 'lazy', alt: '' });
		item.append(image, username);
		return item;
	}));
}

/** Shows who is online, loaded when the section comes near. Without an answer the card keeps its plain text. */
export function initDiscord(): void {
	const observer = new IntersectionObserver((entries) => {
		if (!entries.some((entry) => entry.isIntersecting)) return;
		observer.disconnect();
		load().catch((error: unknown) => console.warn('Discord members did not load', error));
	}, { rootMargin: '100%' });
	observer.observe(byId('discord-members'));
}
