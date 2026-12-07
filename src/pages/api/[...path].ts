export const prerender = false;

import { OpenAPIGenerator } from "@orpc/openapi";
import { OpenAPIHandler } from "@orpc/openapi/fetch";
import { OpenAPIReferenceHandlerPlugin } from "@orpc/openapi/plugins";
import { onError } from "@orpc/server";
import { CORSHandlerPlugin } from "@orpc/server/plugins";
import { ZodToJsonSchemaConverter } from "@orpc/zod";
import type { APIRoute } from "astro";

import { feedPaths } from "@/rpc/openapi/feedPaths";
import { router } from "@/rpc/router";

const generator = new OpenAPIGenerator({
	converters: [new ZodToJsonSchemaConverter()],
});

const handler = new OpenAPIHandler(router, {
	plugins: [
		new CORSHandlerPlugin(),
		new OpenAPIReferenceHandlerPlugin({
			providerConfig: {
				telemetry: false,
			},
			spec: () =>
				generator.generate(router, {
					base: {
						info: { title: "Scouting411 API", version: "1.0.0" },
						servers: [{ url: "/api" }],
						paths: feedPaths,
					},
				}),
		}),
	],
	interceptors: [
		onError((error) => {
			console.error(error);
		}),
	],
});

export const ALL: APIRoute = async ({ request }) => {
	const { response } = await handler.handle(request, { prefix: "/api" });

	return response ?? new Response("Not found", { status: 404 });
};
