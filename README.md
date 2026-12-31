# Taylor Wilcox — Portfolio

Blazor WebAssembly portfolio built with the .NET 8 SDK in `global.json`. The existing GitHub Pages site is available at [taylorwilcox.is-a.dev](https://taylorwilcox.is-a.dev/). The Cloudflare production target is [protayne.com](https://protayne.com/).

## Local development

```powershell
dotnet restore MyPortfolio.csproj --locked-mode
dotnet run --project MyPortfolio.csproj --no-restore --no-launch-profile --urls http://localhost:60665
```

For production-equivalent browser tests, use Node 22.24.0 and run:

```powershell
npm ci
dotnet publish MyPortfolio.csproj -c Release --no-restore -o bin/site
npx playwright install chromium
npm test
```

Home, contact, project and skill content live in `wwwroot/data/`. The knowledge base reads public content from `tayzer/KnowledgeBase.Dev`. The Theme button stores its preference in browser storage.

[Design conventions](docs/design.md) · [Cloudflare setup and rollback](docs/deployment.md)
