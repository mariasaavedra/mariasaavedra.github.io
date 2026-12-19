import { z } from "zod";

/**
 * Builds an `eleventyDataSchema` callback. Eleventy wraps the thrown error with
 * the offending template path; `prettifyError` adds the property path.
 */
export function dataSchema(schema: z.ZodType) {
	return (data: unknown): void => {
		const result = schema.safeParse(data);
		if (!result.success) throw new Error(z.prettifyError(result.error));
	};
}
