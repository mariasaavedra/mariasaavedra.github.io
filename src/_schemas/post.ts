import { z } from "zod";
import type { EleventyCollectionItem } from "../_types/eleventy.ts";
import { pageSchema } from "./page.ts";

/**
 * Post contract. `title`, `subtitle`, `topic`, `order` come from each post's
 * front matter; `series`, `tags`, `layout` from posts.json. `tags` is validated
 * because "posts" membership drives the `posts` collection.
 */
export const postSchema = pageSchema.extend({
	subtitle: z.string().min(1),
	topic: z.string().min(1),
	series: z.string().min(1),
	order: z.number().int().positive(),
	tags: z.array(z.string()).refine((tags) => tags.includes("posts"), {
		message: 'must include "posts"',
	}),
});

export type PostData = z.infer<typeof postSchema>;

/** Throws (naming the source file) unless the item's data satisfies postSchema. */
export function assertPostItem(
	item: EleventyCollectionItem<unknown>,
): asserts item is EleventyCollectionItem<PostData> {
	const result = postSchema.safeParse(item.data);
	if (!result.success) {
		throw new Error(`Invalid post data in ${item.inputPath}\n${z.prettifyError(result.error)}`);
	}
}
