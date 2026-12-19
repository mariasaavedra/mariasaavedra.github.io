import type { PageData } from "./types.ts";

export const data = {
	layout: "base.11ty.tsx",
};

export default function Post(data: PageData) {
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
