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
	// shadcn/ui components, vendored as generated
	ignorePatterns: ["src/components/ui/**"],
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
		// no assigning arrow functions to variables
		"func-style": ["error", "declaration"],
		// single letters only for an index, sort comparators, and ignored params
		"id-length": [
			"error",
			{ exceptions: ["i", "a", "b", "_"], checkGeneric: false },
		],

		// DISABLING
		// the automatic JSX runtime (tsconfig "jsx": "react-jsx") needs no React import
		"react/react-in-jsx-scope": "off",
	},
});
