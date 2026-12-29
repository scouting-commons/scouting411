import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders, envField } from "astro/config";

import { feeds } from "./src/lib/news/feeds/feed";
import { tags } from "./src/lib/tags/tag";

const site = "https://scouting411.org";

// https://astro.build/config
export default defineConfig({
	site,
	trailingSlash: "never",

	vite: {
		plugins: [tailwindcss()],
	},
	integrations: [
		sitemap({
			// xslURL: "/xslt/sitemap.xslt",
			// SSR routes can't be discovered by the integration, so list them here
			customPages: [
				...feeds.map((feed) => feed.links.overview),
				...tags.map((tag) => tag.links.page),
			].map((path) => new URL(path, site).href),
		}),
		react(),
	],
	adapter: vercel({
		maxDuration: 300,
	}),

	env: {
		schema: {
			UPSTASH_REDIS_REST_URL: envField.string({
				context: "server",
				access: "secret",
				startsWith: "https://",
			}),

			UPSTASH_REDIS_REST_TOKEN: envField.string({
				context: "server",
				access: "secret",
			}),

			/** neon postgres connection string */
			DATABASE_URL: envField.string({
				context: "server",
				access: "secret",
				startsWith: "postgres",
			}),

			// vercel.com/docs/cron-jobs/manage-cron-jobs?framework=other#securing-cron-jobs
			/** token to secure the vercel cron job that updates all the upstream feeds. */
			CRON_SECRET: envField.string({
				context: "server",
				access: "secret",
			}),

			/** my.scouting login for the announcements feed, which needs a signed-in user */
			MY_SCOUTING_USERNAME: envField.string({
				context: "server",
				access: "secret",
			}),

			MY_SCOUTING_PASSWORD: envField.string({
				context: "server",
				access: "secret",
			}),

			RESEND_API_KEY: envField.string({
				context: "server",
				access: "secret",
				startsWith: "re_",
			}),

			DEVELOPER_DEBUG_EMAIL: envField.string({
				context: "server",
				access: "secret",
				includes: "@",
			}),

			/** typesafe.ai api key for the jev model */
			TYPESAFE_API_KEY: envField.string({
				context: "server",
				access: "secret",
				startsWith: "apikey_",
			}),

			/** confluence.oa-scouting.org personal access token, for the lodgemaster blog behind its login */
			OA_CONFLUENCE_TOKEN: envField.string({
				context: "server",
				access: "secret",
			}),
		},
	},

	fonts: [
		{
			name: "Roboto Slab",
			provider: fontProviders.fontsource(),
			cssVariable: "--font-roboto-slab",
			weights: [400, 700],
			fallbacks: ["serif"],
		},
		{
			name: "National Park",
			provider: fontProviders.fontsource(),
			cssVariable: "--font-national-park",
			weights: [700, 800],
			fallbacks: ["sans-serif"],
		},
		{
			name: "Public Sans",
			provider: fontProviders.fontsource(),
			cssVariable: "--font-public-sans",
			weights: [400, 500, 700],
			fallbacks: ["sans-serif"],
		},
		{
			name: "JetBrains Mono",
			provider: fontProviders.fontsource(),
			cssVariable: "--font-jetbrains-mono",
			weights: [400],
			fallbacks: ["monospace"],
		},
	],

	devToolbar: { enabled: false },
});
