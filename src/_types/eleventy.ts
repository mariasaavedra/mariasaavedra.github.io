/** Properties Eleventy generates for every page (never authored in content). */
export interface EleventyPage {
	inputPath: string;
	fileSlug: string;
	filePathStem: string;
	url: string;
	outputPath: string;
	date: Date;
}

/** Generated keys Eleventy adds to a page's data cascade. */
export interface EleventyGeneratedData {
	page: EleventyPage;
}

/**
 * Collection item as seen inside an `addCollection` callback (Eleventy 3.1.7).
 * `content` / `templateContent` are deliberately absent: they are getters that
 * throw until the page has rendered.
 * `TData` is custom content metadata, normally `z.infer<typeof someSchema>`.
 */
export interface EleventyCollectionItem<TData> extends EleventyPage {
	page: EleventyPage;
	data: TData & EleventyGeneratedData;
}

export interface CollectionApi {
	getFilteredByTag(tag: string): EleventyCollectionItem<unknown>[];
}

/** Data a template function receives at render time: its data plus rendered inner content. */
export type RenderData<TData> = TData & EleventyGeneratedData & { content: string };
