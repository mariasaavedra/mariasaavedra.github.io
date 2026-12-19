import type { PostData } from "../_schemas/post.ts";
import type { PageData } from "../_schemas/page.ts";
import type { RenderData } from "../_types/eleventy.ts";

export const data = {
	layout: "base.11ty.tsx",
} satisfies Pick<PageData, "layout">;

// Compile-time only: sound because eleventyDataSchema validated this page before render.
export default function Post(data: RenderData<PostData>) {
	return (
		<article>
			<p className="post-meta">
				{data.series} · {data.topic}
			</p>
			<h1>{data.title}</h1>
			<p className="post-subtitle">{data.subtitle}</p>
			<div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: data.content }} />
		</article>
	);
}
