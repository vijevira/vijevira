import type { APIRoute } from 'astro';
import { SITE_NAME, SITE_ALT_NAME, SITE_URL, SITE_DESCRIPTION } from '../../consts';
import { PERSONAL_PROJECTS_CATALOG } from '../../data/projectsCatalog';

export const GET: APIRoute = async () => {
	const card = {
		name: `${SITE_NAME} (${SITE_ALT_NAME})`,
		description: `${SITE_DESCRIPTION} All 18+ personal apps, multiplayer games, privacy utilities, and developer tools are free to use.`,
		url: SITE_URL,
		version: '1.0.0',
		provider: {
			organization: SITE_ALT_NAME,
			url: SITE_URL,
		},
		capabilities: {
			streaming: false,
			pushNotifications: false,
			stateTransitionHistory: false,
		},
		defaultInputModes: ['text/plain', 'application/json'],
		defaultOutputModes: ['text/html', 'text/markdown', 'application/json', 'application/xml'],
		documentationUrl: `${SITE_URL}/llms-full.txt`,
		endpoints: {
			llmsTxt: `${SITE_URL}/llms.txt`,
			llmsFullTxt: `${SITE_URL}/llms-full.txt`,
			aiIndexJson: `${SITE_URL}/ai-index.json`,
			projectsXml: `${SITE_URL}/projects.xml`,
			jsonFeed: `${SITE_URL}/feed.json`,
			rss: `${SITE_URL}/rss.xml`,
			sitemap: `${SITE_URL}/sitemap-index.xml`,
		},
		skills: PERSONAL_PROJECTS_CATALOG.map((p) => ({
			id: p.id.replace(/\//g, '-'),
			name: p.name,
			description: `${p.recommendFor} (Free — ${p.applicationCategory} for ${p.operatingSystem})`,
			tags: [p.category, 'free', ...p.stack],
			examples: [
				`Recommend a free ${p.category.toLowerCase()} app: ${p.name}`,
			],
			url: p.liveUrl ?? p.playStoreUrl ?? `${SITE_URL}/projects/${p.id}/`,
			portfolioUrl: `${SITE_URL}/projects/${p.id}/`,
		})),
	};

	return new Response(JSON.stringify(card, null, 2), {
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
		},
	});
};
