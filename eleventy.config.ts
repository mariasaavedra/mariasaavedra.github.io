import "tsx/esm";
import { pathToFileURL } from "node:url";
import type UserConfig from "@11ty/eleventy/UserConfig";
import { evaluate } from "@mdx-js/mdx";
import { renderToStaticMarkup } from "react-dom/server";
import remarkGfm from "remark-gfm";
import * as runtime from "react/jsx-runtime";

const tsFormats = ["11ty.jsx", "11ty.ts", "11ty.tsx"];

export default function (eleventyConfig: UserConfig) {
	eleventyConfig.addPassthroughCopy("src/css");
	eleventyConfig.addTemplateFormats("mdx");

	// TypeScript / JSX templates. Strings pass through; React elements are rendered to HTML.
	eleventyConfig.addExtension(tsFormats, {
		key: "11ty.js",
		compile: function (this: any) {
			return async (data: unknown) => {
				const result = await this.defaultRenderer(data);
				if (typeof result === "string") return result;
				const html = renderToStaticMarkup(result);
				return html.startsWith("<html") ? `<!doctype html>${html}` : html;
			};
		},
	});
	eleventyConfig.addTemplateFormats(tsFormats);

	eleventyConfig.addCollection("posts", (api: any) =>
		api.getFilteredByTag("posts").sort((a: any, b: any) => a.data.order - b.data.order),
	);

	eleventyConfig.addExtension("mdx", {
		outputFileExtension: "html",
		compile: async (inputContent: string, inputPath: string) => {
			const { default: Content } = await evaluate(inputContent, {
				...runtime,
				remarkPlugins: [remarkGfm],
				baseUrl: pathToFileURL(inputPath),
			});

			// Front matter and the data cascade are exposed as `props` inside MDX.
			return async (data: any) => renderToStaticMarkup(await Content(data));
		},
	});

	return {
		dir: { input: "src", output: "_site", includes: "_includes" },
	};
}
