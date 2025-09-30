import { createServerSideRendering } from "@virakkhun/denvia";

const server = await createServerSideRendering({
  rootDir: `${Deno.cwd()}/app`,
});

Deno.serve(async (req) => await server.render(req));
