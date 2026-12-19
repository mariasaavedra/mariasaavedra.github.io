import { dataSchema } from "./_schemas/validate.ts";
import { pageSchema, type PageData } from "./_schemas/page.ts";
import type { PostData } from "./_schemas/post.ts";
import type { EleventyCollectionItem, RenderData } from "./_types/eleventy.ts";

export const data = {
	title: "Engineering Field Notes",
	layout: "base.11ty.tsx",
	eleventyDataSchema: dataSchema(pageSchema),
} satisfies PageData & { eleventyDataSchema: unknown };

// Compile-time only: the posts collection builder validates every item before this renders.
type Props = RenderData<PageData> & {
	collections: { posts: EleventyCollectionItem<PostData>[] };
};

export default function Index({ collections }: Props) {
	return (
		<>
			<h1>Field Notes</h1>
			<p>A personal log of problems encountered, decisions made, and things learned</p>
			<ul className="post-list">
				{collections.posts.map((post) => (
					<li key={post.url}>
						<a href={post.url}>{post.data.title}</a>
						<p>{post.data.subtitle}</p>
						<span className="pill">{post.data.topic}</span>
					</li>
				))}
			</ul>
		</>
	);
}
