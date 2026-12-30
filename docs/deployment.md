# Cloudflare hosting

Use one assets-only Cloudflare Worker per site. Workers provides version previews, custom domains and unlimited static asset requests on Free. Cloudflare recommends Workers for new projects. Pages direct upload is viable for static assets and has branch previews. Workers fits the versioned Wrangler deployment and rollback workflow here. [Workers static assets](https://developers.cloudflare.com/workers/static-assets/) · [Pages direct upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) · [Worker pricing](https://developers.cloudflare.com/workers/platform/pricing/)

## GitHub Actions

1. Create GitHub environments `preview` and `production`, with production limited to `master`. Configure account variable `CLOUDFLARE_ACCOUNT_ID` and secret `CLOUDFLARE_API_TOKEN` in both environments. Scope each token to the selected Cloudflare account with **Workers Scripts Edit**. Set up domain bindings using separate administrative credentials.
2. Pull requests build and test the site without secrets. After review, preview a trusted branch with the workflow's `preview` input or run `npm run preview -- --name review-local` after building. Enable a workers.dev account subdomain first. Use `SITE_URL` to run browser tests against the returned URL.
3. Set repository variable `PORTFOLIO_PRODUCTION_ENABLED=true` after the public route has passed verification. The workflow deploys the checked bundle from `master` and runs the browser smoke test against HTTPS.

```powershell
gh variable set CLOUDFLARE_ACCOUNT_ID --env production --body '<account-id>'
gh secret set CLOUDFLARE_API_TOKEN --env production
gh variable set CLOUDFLARE_ACCOUNT_ID --env preview --body '<account-id>'
gh secret set CLOUDFLARE_API_TOKEN --env preview
```

## Domain cutover

GoDaddy is the registrar. Cloudflare is already authoritative. Export the Cloudflare zone and record all current apex and www DNS records, redirects and Worker routes. Preserve mail records and the DMARC TXT record. Check the Workers deployment URL, Blazor route refreshes, asset types and certificate first.

After owner approval, use the Worker settings **Domains & Routes → Add → Custom Domain** to attach `protayne.com`. Resolve any conflicting apex record using the saved configuration. Keep `www.protayne.com` proxied and create a Single Redirect matching only that hostname, with status 301, expression `concat("https://protayne.com", http.request.uri.path)` and query preservation. Check both HTTP and HTTPS and the exact redirect location for a nested path with query parameters. Where needed, use a separate hostname-specific HTTP-to-HTTPS rule for the apex. Keep the GitHub Pages site serving until the Cloudflare deployment passes production checks.

```powershell
curl.exe -I https://protayne.com/
curl.exe -I "https://www.protayne.com/projects?test=1"
$env:SITE_URL = 'https://protayne.com'
npm test
```

## Rollback

For a bad asset release, inspect `npx wrangler deployments list`, then run `npx wrangler rollback <version-id>` with the prior verified ID. Re-run production smoke tests. For a hostname or certificate failure, remove the new custom domain or redirect and restore the saved Cloudflare records and route settings. Use the legacy GitHub Pages URL during recovery.

## Add a website

Build a static output directory in its own repository. Add pinned Wrangler and a Worker config pointing at that output. Choose SPA fallback only for client-routed applications. Use real 404s for multi-page sites. Adapt the Portfolio workflow to that repository's build and default branch. Filter monorepo triggers to the site, its inputs and the workflow. Preview, test and attach the hostname independently. Use the design conventions and add the new link to the Portfolio.

Expected incremental hosting, DNS and TLS cost is $0/month within Cloudflare Free and available GitHub Actions usage. GoDaddy renewal continues at the account's registrar rate.
