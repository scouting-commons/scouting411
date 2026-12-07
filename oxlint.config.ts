import { defineConfig } from "oxlint";

export default defineConfig({
	plugins: ["eslint", "typescript", "unicorn", "oxc", "react", "promise"],
	categories: {
		correctness: "error",
		suspicious: "error",
		perf: "error",
	},
	options: {
		typeAware: true,
		reportUnusedDisableDirectives: "error",
	},
	// shadcn/ui components and hooks, vendored as generated
	ignorePatterns: ["src/components/ui/**", "src/util/hooks/use-mobile.ts"],
	rules: {
		// EXTRA ENABLING
		"no-empty": "error",
		"no-var": "error",
		"prefer-const": "error",
		"typescript/ban-ts-comment": "error",
		"typescript/no-deprecated": "error",
		"typescript/no-explicit-any": "error",
		"typescript/no-misused-promises": "error",
		"typescript/no-unsafe-argument": "error",
		"typescript/no-unsafe-assignment": "error",
		"typescript/no-unsafe-call": "error",
		"typescript/no-unsafe-function-type": "error",
		"typescript/no-unsafe-member-access": "error",
		"typescript/no-unsafe-return": "error",
		"typescript/prefer-nullish-coalescing": "error",
		"typescript/return-await": "error",
		"typescript/switch-exhaustiveness-check": "error",
		// no assigning untyped functions to variables. a typed one (`APIRoute`, `FeedAdapter`) checks against its contract
		"func-style": ["error", "declaration", { allowTypeAnnotation: true }],
		// single letters only for an index, sort comparators, ignored params, and the published search param `q`
		"id-length": [
			"error",
			{ exceptions: ["i", "a", "b", "_", "q"], checkGeneric: false },
		],

		// DISABLING
		// the automatic JSX runtime (tsconfig "jsx": "react-jsx") needs no React import
		"react/react-in-jsx-scope": "off",
		// flags effects that return a cleanup on one path and bail out early on another; tsc's noImplicitReturns covers real misses
		"typescript/consistent-return": "off",
		// its suggested fix mutates the source objects, and copying is the intent
		"oxc/no-map-spread": "off",
	},
});
