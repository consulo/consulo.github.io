import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { APIRoute, GetStaticPaths } from 'astro';
import { LANGUAGE_ICONS, TOOL_ICONS } from '../../data/icons';

/** Publishes only the devicon files the site uses, as /icons/<name>.svg */
export const getStaticPaths: GetStaticPaths = () =>
	[...LANGUAGE_ICONS, ...TOOL_ICONS].map(({ icon }) => ({ params: { icon } }));

export const GET: APIRoute = async ({ params }) => {
	const base = join(process.cwd(), 'node_modules/devicon/icons', params.icon!, params.icon!);
	const file = [`${base}-original.svg`, `${base}-plain.svg`].find(existsSync);
	if (!file) throw new Error(`devicon has no icon "${params.icon}"`);
	return new Response(await readFile(file), { headers: { 'Content-Type': 'image/svg+xml' } });
};
