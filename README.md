# Shen Lab

Use Node 22.22 or newer in the Node 22 series with npm. Run `npm ci` and then `npm run dev`. Open the local URL printed by Astro.

Run `npm run check` for Astro and TypeScript diagnostics. Run `npm run build` to generate the static site in dist/ and `npm run preview` to inspect that build.

## Editing content

Edit src/data/lab.ts and rerun checks. The site object controls identity, affiliation, social URL and application email. Set email.user and email.domain separately. The Join Us page reveals the email link on request to discourage basic scraping.

- Append a project to projects with name, category and text. Optionally set status and links using Website, GitHub and Paper keys. Illustrations cycle in list order.
- Assign each publication one `category` from `Genome AI` or `Bioinformatics & Biomedical Machine Learning`. Add it to `publications` with title, numeric year, venue and authors (objects with name and optional orcid). Use a bare doi for a DOI link and optional bibtexKey for future imports. Use links for Paper, Preprint, Code and Website URLs. Use `etAl: true` for abbreviated author lists. Within each year, keep records newest first.
- Add a name, role and optional url to members or alumni. For alumni, add `subsequentPosition` when known. Use a role from `roleGroups` and set `surname` for multi-word family names. The PI has a separate entry.
- Add date (YYYY-MM or YYYY-MM-DD), category, title and optional url to news. The latest four appear on the homepage.
- Edit directions for research questions. Use full HTTPS URLs for external resources and omit missing links.

src/pages/[...slug].astro generates seven routes and contains recruitment copy. src/components holds navigation, the homepage neural network illustration and project cards. src/style.css defines theme and layout. public/ contains static assets.

## Publishing

In repository Settings → Pages select GitHub Actions as the source. After review, push to main or run Publish Shen Lab manually. The workflow in .github/workflows/pages.yml verifies and publishes dist/ at https://shenlab.ai/.

For a custom domain, verify ownership in GitHub, set the custom domain in Pages settings, point the DNS subdomain CNAME to shenlab-sinai.github.io (use GitHub Pages address records for an apex domain), update site in astro.config.mjs and redeploy. Enable HTTPS once the certificate is ready. Paths assume hosting at the domain root.

## Search visibility

The production origin in `astro.config.mjs` controls canonical URLs, social links, structured data and crawler files. Edit `src/data/pages.ts` to change page titles, descriptions, routes and navigation. All listed routes appear in the generated sitemap. Publications default to ScholarlyArticle. Set schemaType for a Chapter or SoftwareSourceCode record.

After building, run `node scripts/check-seo.mjs`. After deployment, confirm https://shenlab.ai/robots.txt and https://shenlab.ai/sitemap.xml are live. Verify the shenlab.ai Domain property in Google Search Console using the DNS TXT record Google supplies. Submit the sitemap URL and inspect the homepage. Monitor indexing, queries and clicks in Search Console.
