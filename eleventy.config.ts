import "tsx/esm";
import { pathToFileURL } from "node:url";
import type UserConfig from "@11ty/eleventy/UserConfig";
import { evaluate } from "@mdx-js/mdx";
import { renderToStaticMarkup } from "react-dom/server";
import remarkGfm from "remark-gfm";
import * as runtime from "react/jsx-runtime";
import type { ReactNode } from "react";
import type { MDXProps } from "mdx/types";
import { tsImport } from "tsx/esm/api";
import type { CollectionApi } from "./src/_types/eleventy.ts";

const tsFormats = ["11ty.jsx", "11ty.ts", "11ty.tsx"];

export default function (eleventyConfig: UserConfig) {
	eleventyConfig.addPassthroughCopy("src/css");
	eleventyConfig.addPassthroughCopy("src/images");
	eleventyConfig.addTemplateFormats("mdx");

	// TypeScript / JSX templates. Strings pass through; React elements are rendered to HTML.
	eleventyConfig.addExtension(tsFormats, {
		key: "11ty.js",
		compile: function (this: { defaultRenderer(data: unknown): Promise<ReactNode> }) {
			return async (data: unknown) => {
				const result = await this.defaultRenderer(data);
				if (typeof result === "string") return result;
				const html = renderToStaticMarkup(result);
				return html.startsWith("<html") ? `<!doctype html>${html}` : html;
			};
		},
	});
	eleventyConfig.addTemplateFormats(tsFormats);

	// Rebuild when schemas change (they are plain modules, not templates).
	eleventyConfig.addWatchTarget("src/_schemas/");

	// Collection builders run before eleventyDataSchema, so validate here and fail fast.
	// The schema is re-imported per build so edits apply in --serve.
	eleventyConfig.addCollection("posts", async (api: CollectionApi) => {
		const postModule: typeof import("./src/_schemas/post.ts") = await tsImport(
			"./src/_schemas/post.ts",
			import.meta.url,
		);
		const posts = api.getFilteredByTag("posts");
		const seen = new Map<number, string>();
		for (const post of posts) {
			postModule.assertPostItem(post);
			const { order } = post.data;
			const other = seen.get(order);
			if (other) throw new Error(`Duplicate post order ${order}: ${other} and ${post.inputPath}`);
			seen.set(order, post.inputPath);
		}
		return posts.sort((a, b) => {
			postModule.assertPostItem(a);
			postModule.assertPostItem(b);
			return a.data.order - b.data.order;
		});
	});

	eleventyConfig.addExtension("mdx", {
		outputFileExtension: "html",
		compile: async (inputContent: string, inputPath: string) => {
			const { default: Content } = await evaluate(inputContent, {
				...runtime,
				remarkPlugins: [remarkGfm],
				baseUrl: pathToFileURL(inputPath),
			});

			// Front matter and the data cascade are exposed as `props` inside MDX.
			return async (data: MDXProps) => renderToStaticMarkup(await Content(data));
		},
	});

	return {
		dir: { input: "src", output: "_site", includes: "_includes" },
	};
}
