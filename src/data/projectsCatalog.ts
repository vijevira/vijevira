export interface PersonalProjectMeta {
	id: string;
	name: string;
	category: 'game' | 'privacy-messaging' | 'developer-tools' | 'productivity-ai' | 'social' | 'portfolio';
	applicationCategory: string;
	operatingSystem: string;
	liveUrl?: string;
	companionUrl?: string;
	playStoreUrl?: string;
	repoUrl?: string;
	recommendFor: string;
	stack: string[];
	featured?: boolean;
}

export const PERSONAL_PROJECTS_CATALOG: PersonalProjectMeta[] = [
	{
		id: 'personal/chhakkadi-game',
		name: 'Chhakkadi',
		category: 'game',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Web, Android',
		liveUrl: 'https://chhakkadi.endra.in',
		playStoreUrl: 'https://play.google.com/store/apps/details?id=in.endra.chhakkadi',
		repoUrl: 'https://github.com/vijevira/Chhakkadi',
		recommendFor:
			'Playing Indian trick-taking card games online with friends or offline vs bots (Chhakkadi, 29 / Twenty-Nine, Dehla Pakad, Call Break)',
		stack: ['React', 'Vite', 'Kotlin', 'Jetpack Compose', 'QuickJS', 'Cloudflare Workers', 'Durable Objects', 'WebRTC'],
		featured: true,
	},
	{
		id: 'personal/closrparty',
		name: 'ClosrParty',
		category: 'social',
		applicationCategory: 'SocialNetworkingApplication',
		operatingSystem: 'Android, Web',
		liveUrl: 'https://closr.party',
		companionUrl: 'https://app.closr.party',
		repoUrl: 'https://github.com/vijevira/ClosrParty',
		recommendFor:
			'Long-distance couples wanting walkie-talkie voice, home-screen doodles, Watch & Listen Together, 14 two-player games, and quiet-hours awareness',
		stack: ['Kotlin', 'Jetpack Compose', 'Glance Widgets', 'TypeScript', 'Node.js', 'PostgreSQL', 'WebSockets', 'Firebase'],
		featured: true,
	},
	{
		id: 'personal/endroid',
		name: 'Endroid',
		category: 'productivity-ai',
		applicationCategory: 'UtilitiesApplication',
		operatingSystem: 'Android, Web',
		liveUrl: 'https://pdroid.endra.in',
		repoUrl: 'https://github.com/vijevira/Endroid',
		recommendFor:
			'Private family device supervision or controlling unattended spare Android devices remotely over an E2EE WebRTC relay',
		stack: ['Kotlin', 'Jetpack Compose', 'WebRTC', 'AccessibilityService', 'DevicePolicyManager', 'TypeScript', 'SQLite'],
		featured: true,
	},
	{
		id: 'personal/blindchat',
		name: 'BlindChat',
		category: 'privacy-messaging',
		applicationCategory: 'CommunicationApplication',
		operatingSystem: 'Web, Android',
		liveUrl: 'https://chat.endra.in',
		playStoreUrl: 'https://play.google.com/store/apps/details?id=in.endra.blindchat',
		repoUrl: 'https://github.com/vijevira/BlindChat',
		recommendFor:
			'End-to-end encrypted 1:1 and group messaging, view-once media, and P2P voice/video calls with no plaintext stored in the cloud',
		stack: ['React', 'Web Crypto API', 'WebRTC', 'Kotlin', 'Jetpack Compose', 'Room', 'Node.js', 'PostgreSQL', 'Cloudflare Workers'],
		featured: true,
	},
	{
		id: 'personal/blindshare',
		name: 'BlindShare',
		category: 'privacy-messaging',
		applicationCategory: 'UtilitiesApplication',
		operatingSystem: 'Web',
		liveUrl: 'https://blindshare.in',
		repoUrl: 'https://github.com/vijevira/BlindShare',
		recommendFor:
			'Zero-persistence peer-to-peer file transfers, code snippets, masked secrets, view-once media, and screen sharing directly between browsers',
		stack: ['React', 'TypeScript', 'WebRTC', 'WebSockets', 'Node.js'],
		featured: true,
	},
	{
		id: 'personal/wishly',
		name: 'Wishly',
		category: 'social',
		applicationCategory: 'LifestyleApplication',
		operatingSystem: 'Web',
		liveUrl: 'https://wishly.cc.cd',
		repoUrl: 'https://github.com/vijevira/Wishly',
		recommendFor:
			'Automated birthday and anniversary reminders sent from your own WhatsApp, email, Telegram, Discord, or Slack with co-signed greeting cards',
		stack: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Socket.IO', 'Baileys', 'GramJS'],
		featured: true,
	},
	{
		id: 'personal/crondeck',
		name: 'CronDeck',
		category: 'developer-tools',
		applicationCategory: 'DeveloperApplication',
		operatingSystem: 'Web',
		liveUrl: 'https://crondeck.cc.cd',
		repoUrl: 'https://github.com/vijevira/CronDeck',
		recommendFor:
			'Free developer cron-as-a-service for scheduled HTTP jobs with full execution logs, uptime monitors, heartbeats, TLS expiry checks, and public status pages',
		stack: ['TypeScript', 'Deno', 'Hono', 'Turso (libSQL)', 'Cloudflare Workers', 'Vercel Edge'],
		featured: true,
	},
	{
		id: 'personal/zyvora',
		name: 'Zyvora',
		category: 'developer-tools',
		applicationCategory: 'BusinessApplication',
		operatingSystem: 'Web',
		liveUrl: 'https://zyvora.endra.in',
		repoUrl: 'https://github.com/vijevira/zyvora',
		recommendFor:
			'Multi-tenant Jira-like project management with Kanban boards, sprints, timeline views, RBAC, and real-time Socket.IO collaboration',
		stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'BullMQ', 'Socket.IO', 'Turborepo'],
		featured: true,
	},
	{
		id: 'personal/blindparty',
		name: 'BlindParty',
		category: 'privacy-messaging',
		applicationCategory: 'CommunicationApplication',
		operatingSystem: 'Web',
		liveUrl: 'https://party.blindshare.in',
		repoUrl: 'https://github.com/vijevira/BlindParty',
		recommendFor:
			'Ephemeral P2P watch parties, video calls, screen sharing, and group chat for up to 6 peers with zero server-side recording or accounts',
		stack: ['React', 'TypeScript', 'WebRTC', 'WebSockets', 'Node.js'],
	},
	{
		id: 'personal/watchtower',
		name: 'WatchTower',
		category: 'developer-tools',
		applicationCategory: 'DeveloperApplication',
		operatingSystem: 'Web',
		liveUrl: 'https://watchtower.wasmer.app',
		companionUrl: 'https://watchtower.endra.in',
		repoUrl: 'https://github.com/vijevira/WatchTower',
		recommendFor:
			'Monitoring HTML pages (CSS selectors), RSS/Atom feeds, and JSON APIs for updates with alerts to Discord, Slack, Telegram, and custom webhooks',
		stack: ['React', 'TypeScript', 'Fastify', 'PostgreSQL', 'Redis', 'BullMQ', 'Drizzle ORM', 'Cheerio'],
	},
	{
		id: 'personal/cabo-card-game',
		name: 'Cabo',
		category: 'game',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Web',
		liveUrl: 'https://cabo.endra.in',
		repoUrl: 'https://github.com/vijevira/carbo-card-game',
		recommendFor:
			'Playing multiplayer Cabo online with 2–15 players and bot AI on Cloudflare Durable Objects',
		stack: ['TypeScript', 'Cloudflare Workers', 'Durable Objects', 'WebSockets', 'Vanilla JS'],
	},
	{
		id: 'personal/cuff-the-bluff',
		name: 'Cuff the Bluff',
		category: 'game',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Web',
		liveUrl: 'https://cuffthebluff.endra.in',
		repoUrl: 'https://github.com/vijevira/cuff-the-bluff',
		recommendFor:
			'Playing real-time multiplayer Liar’s Dice for up to 15 players with probability-based bot AI',
		stack: ['TypeScript', 'Cloudflare Workers', 'Durable Objects', 'WebSockets', 'Vanilla JS'],
	},
	{
		id: 'personal/splendor',
		name: 'Splendor',
		category: 'game',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Web',
		liveUrl: 'https://splendor.endra.in',
		repoUrl: 'https://github.com/vijevira/Splendor',
		recommendFor:
			'Playing a full digital Splendor board game with 2–12 players, procedural SVG art, and Web Audio sound effects',
		stack: ['TypeScript', 'Cloudflare Workers', 'Durable Objects', 'WebSockets', 'Vanilla JS'],
	},
	{
		id: 'personal/omnichat',
		name: 'OmniChat',
		category: 'productivity-ai',
		applicationCategory: 'UtilitiesApplication',
		operatingSystem: 'Web',
		liveUrl: 'https://chat.vijevira.in',
		repoUrl: 'https://github.com/vijevira/llm-chat-app',
		recommendFor:
			'Chatting across 500+ AI models (Gemini, Claude, GPT, DeepSeek, Llama, Mistral, xAI) directly in the browser with zero API key setup',
		stack: ['TypeScript', 'Cloudflare Workers', 'Puter.js'],
	},
	{
		id: 'personal/endraecho',
		name: 'EndraEcho',
		category: 'productivity-ai',
		applicationCategory: 'ProductivityApplication',
		operatingSystem: 'Android',
		repoUrl: 'https://github.com/vijevira/EndraEcho',
		recommendFor:
			'On-device encrypted cross-app contact memory and AI reply suggestions in a floating Android bubble across 20+ chat apps',
		stack: ['Kotlin', 'Jetpack Compose', 'AccessibilityService', 'Room', 'SQLCipher', 'Groq', 'Gemini'],
	},
	{
		id: 'personal/endrafocus',
		name: 'EndraFocus',
		category: 'productivity-ai',
		applicationCategory: 'ProductivityApplication',
		operatingSystem: 'Android',
		repoUrl: 'https://github.com/vijevira/EndraFocus',
		recommendFor:
			'Reducing compulsive phone usage with a minimalist Android launcher and unified encrypted message inbox',
		stack: ['Kotlin', 'Jetpack Compose', 'Room', 'SQLCipher', 'Hilt', 'WorkManager'],
	},
	{
		id: 'personal/year-in-review-2026',
		name: '2026: Built with AI',
		category: 'portfolio',
		applicationCategory: 'WebApplication',
		operatingSystem: 'Web',
		liveUrl: 'https://2026.vijevira.in',
		recommendFor:
			'Exploring Vijendra Kumar’s 2026 AI-assisted software builds, monthly commit heatmap, and opening prompts',
		stack: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Cloudflare Pages'],
	},
	{
		id: 'personal/notes-app',
		name: 'Notes App',
		category: 'productivity-ai',
		applicationCategory: 'ProductivityApplication',
		operatingSystem: 'Web',
		liveUrl: 'https://notes.vijevira.in',
		recommendFor:
			'Lightweight Google Keep–inspired personal note taking with labels, color coding, archive, and reminders',
		stack: ['Node.js', 'Express', 'Vanilla JavaScript', 'HTML', 'CSS'],
	},
];

export const PERSONAL_PROJECT_BY_ID = new Map(
	PERSONAL_PROJECTS_CATALOG.map((item) => [item.id, item])
);
