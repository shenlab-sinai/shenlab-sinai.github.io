import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = path => readFileSync(new URL("../dist/" + path, import.meta.url), "utf8");
const sitemap = read("sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]));
const origin = urls[0].origin;
assert.ok(read("robots.txt").includes("Sitemap: " + origin + "/sitemap.xml"));
const titles = new Set();
const descriptions = new Set();
for (const url of urls) {
  const html = read(url.pathname.slice(1) + "index.html");
  assert.equal(url.origin, origin);
  assert.ok(html.includes('rel="canonical" href="' + url.href + '"'), url.href);
  assert.ok(html.includes('property="og:url" content="' + url.href + '"'));
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1])["@graph"];
  const page = graph.find(item => item.url === url.href && item.isPartOf);
  assert.ok(page.name && page.description);
  titles.add(page.name);
  descriptions.add(page.description);
  if (url.pathname === "/publications/") {
    const papers = page.mainEntity.itemListElement;
    assert.equal(papers.length, html.match(/class="paper /g).length);
    console.log(papers.length, "publication records");
  }
}
assert.equal(titles.size, urls.length);
assert.equal(descriptions.size, urls.length);
console.log(urls.length, "unique pages verified on", origin);
