import { readdirSync } from 'node:fs';
import { basename, join } from 'node:path';
import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { WIDTHS } from '../../../data/screenshots';

const FOLDER = join(process.cwd(), 'public/screenshots');

/** Publishes smaller copies of public/screenshots, as /screenshots/<width>/<name>.webp */
export const getStaticPaths: GetStaticPaths = () => {
	const names = readdirSync(FOLDER).filter((file) => file.endsWith('.webp')).map((file) => basename(file, '.webp'));
	return WIDTHS.flatMap((width) => names.map((name) => ({ params: { width: String(width), name } })));
};

export const GET: APIRoute = async ({ params }) => {
	const image = await sharp(join(FOLDER, `${params.name}.webp`)).resize(Number(params.width)).webp({ quality: 82 }).toBuffer();
	return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/webp' } });
};
