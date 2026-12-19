import { z } from "zod";

/**
 * Contract for any page we register this schema on. Runtime-validated by
 * `eleventyDataSchema` only: Eleventy keeps its original data, so nothing here
 * applies defaults, coercion or transforms.
 *
 * `title` is content metadata; `layout` is Eleventy configuration.
 */
export const pageSchema = z.object({
	title: z.string().min(1),
	layout: z.string().min(1),
});

export type PageData = z.infer<typeof pageSchema>;
