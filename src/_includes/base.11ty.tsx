import type { PageData } from "../_schemas/page.ts";
import type { RenderData } from "../_types/eleventy.ts";

export default function Base(data: RenderData<PageData>) {
	return (
		<html lang="en">
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<link rel="preconnect" href="https://fonts.googleapis.com" />
				<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
				<link
					href="https://fonts.googleapis.com/css2?family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&family=IBM+Plex+Mono:ital,wght@0,400;1,400&family=IBM+Plex+Sans:ital,wght@0,400;0,600;1,400&display=swap"
					rel="stylesheet"
				/>
				<link rel="stylesheet" href="/css/style.css" />
				<title>{data.title ?? "Maria Saavedra"}</title>
			</head>
			<body>
				<main dangerouslySetInnerHTML={{ __html: data.content }} />
			</body>
		</html>
	);
}
