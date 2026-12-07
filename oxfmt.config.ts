import { defineConfig } from "oxfmt";

export default defineConfig({
	useTabs: true,
	printWidth: 80,
	astro: true,
	sortTailwindcss: {
		stylesheet: "./src/global.css",
		functions: ["cn", "cva"],
	},
	sortImports: {
		customGroups: [
			{
				groupName: "components",
				elementNamePattern: ["**/components/**", "lucide-react"],
			},
		],
		groups: [
			"builtin",
			"external",
			["internal", "subpath"],
			"components",
			["parent", "sibling", "index"],
			"style",
			"unknown",
		],
	},
	ignorePatterns: ["pnpm-lock.yaml", "src/components/ui"],
});
