import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_TITLE, SITE_DESCRIPTION, SITE_URL, SITE_NAME } from '../consts';
import { PERSONAL_PROJECT_BY_ID } from '../data/projectsCatalog';

export const GET: APIRoute = async () => {
	const posts = (await getCollection('projects')).sort(
		(a, b) =>
			(b.data.updatedDate ?? b.data.pubDate).valueOf() -
			(a.data.updatedDate ?? a.data.pubDate).valueOf(),
	);

	const feed = {
		version: 'https://jsonfeed.org/version/1.1',
		title: SITE_TITLE,
		home_page_url: SITE_URL,
		feed_url: `${SITE_URL}/feed.json`,
		description: SITE_DESCRIPTION,
		language: 'en-US',
		authors: [
			{
				name: SITE_NAME,
				url: SITE_URL,
				avatar: `${SITE_URL}/profile.png`,
			},
		],
		items: posts.map((post) => {
			const meta = PERSONAL_PROJECT_BY_ID.get(post.id);
			const url = `${SITE_URL}/projects/${post.id}/`;
			const hero = post.data.heroImage;
			const image = hero
				? `${SITE_URL}${hero.toLowerCase().endsWith('.svg') ? '/og-portfolio.png' : hero}`
				: `${SITE_URL}/og-portfolio.png`;
			return {
				id: url,
				url,
				...(meta?.liveUrl && { external_url: meta.liveUrl }),
				title: post.data.title,
				summary: post.data.description,
				content_text: meta
					? `${post.data.description} Free to use. ${meta.recommendFor} Stack: ${meta.stack.join(', ')}.`
					: post.data.description,
				image,
				date_published: post.data.pubDate.toISOString(),
				date_modified: (post.data.updatedDate ?? post.data.pubDate).toISOString(),
				tags: meta ? [meta.category, 'free', ...meta.stack] : [post.id.split('/')[0]],
			};
		}),
	};

	return new Response(JSON.stringify(feed, null, 2), {
		headers: {
			'Content-Type': 'application/feed+json; charset=utf-8',
		},
	});
};
