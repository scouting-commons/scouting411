import { openapi } from "@orpc/openapi";
import { os } from "@orpc/server";
import { z } from "zod";

import { queryResources } from "@/lib/resources/query";
import {
	queryResourcesInputSchema,
	resourceSchema,
} from "@/lib/resources/types";

export const queryResourcesProcedure = os
	.meta(
		openapi({
			summary: "Query resources",
			tags: ["Resources"],
			path: "/resources",
			description:
				"A list of all resources on Scouting411. Resources are external links to websites, tools, reference documents, and other items of interest. Each news source is included, linking to its page on Scouting411.",
		}),
	)
	.input(queryResourcesInputSchema.optional())
	.output(z.array(resourceSchema))
	.handler(({ input }) => queryResources(input));
