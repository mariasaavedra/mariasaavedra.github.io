export interface PageData {
	title?: string;
	subtitle?: string;
	series?: string;
	topic?: string;
	/** Already-rendered HTML from the inner template or layout. */
	content: string;
}
