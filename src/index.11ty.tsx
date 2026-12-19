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
			<header className="intro">
				<p className="intro-headword">
					<strong>Field notes</strong> | <em className="intro-aside">feeld nohts</em> |
				</p>
				<p className="intro-label">
					<em className="intro-aside">plural noun</em>
				</p>
				<p className="intro-text">
					Written records of observations, experiences, and reflections gathered in the course of an inquiry.
				</p>
				<p className="intro-text">
					Collected here are my own. Most are the result of a rather innocent curiosity that got a little out of hand.
				</p>
				<p className="intro-signoff">
					— <span>MS</span> | <em className="intro-aside">em-es</em> | <em className="intro-aside">abbr. personal name</em>
				</p>
			</header>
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
