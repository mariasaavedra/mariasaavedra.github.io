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
					href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&family=Inter:ital,opsz,wght@0,14..32,400..700;1,14..32,400..700&display=swap"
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
