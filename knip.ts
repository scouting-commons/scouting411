import { defineConfig } from "knip/config";

export default defineConfig({
	ignoreIssues: {
		"src/components/ui/**": ["exports", "types"],
	},
});
