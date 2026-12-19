import { tsImport } from "tsx/esm/api";

// tsImport re-evaluates the TS schema on each load, so edits apply in --serve.
const { dataSchema } = await tsImport("../_schemas/validate.ts", import.meta.url);
const { postSchema } = await tsImport("../_schemas/post.ts", import.meta.url);

export default { eleventyDataSchema: dataSchema(postSchema) };
