# Pradya's Makeover

This is the public static edition for https://pradyas-makeover.purposefulcycle32.chatgpt.site. Customers can call 9959913609 and copy an enquiry. This edition has no form submission endpoint. Appointments require direct confirmation.

## Updating the website

- Edit business details, services and bridal options in `content/site.ts`. Contact channels stay hidden when empty.
- Update questions in `content/faq.ts` and the labelled editorial gallery in `content/gallery.ts`. Use approved images in `public/owner/` with permission. Keep the original master artwork in `public/brand/`.
- Campaign photographs are generated editorial imagery. Keep them separate from client work and the founder's portrait. The testimonials route is omitted from this edition until verified reviews are available.
- With Node.js 22 and npm, run `npm ci`, then `npm run build` and `npm run typecheck`. The build exports the site to `out/` with trailing slashes. Use the site root as the hosting path. For a changed public address, set `SITE_URL` before building and check the sitemap and sharing metadata.
- For updates in ChatGPT Sites, reuse this site's project ID and public audience, rebuild, save the updated version with its build output and publish. Serve only the static contents of `out/`. Keep secrets and private owner records outside the site.
