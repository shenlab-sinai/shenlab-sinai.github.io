import type { APIRoute } from "astro";
import { pages } from "../data/pages";

export const GET: APIRoute = ({ site }) => {
  const urls = pages.map(({ path }) =>
    `  <url><loc>${new URL(path, site).href}</loc></url>`
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
