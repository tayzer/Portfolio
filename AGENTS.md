# Portfolio maintenance

- Preserve the paper-and-ink visual identity and the site's existing navigation.
- Update content in `wwwroot/data/` and place new public assets in `wwwroot/`.
- Keep deep links working with the root base URL and Cloudflare SPA fallback.
- Run the locked restore, production publish and browser tests in README.md before opening a PR.
- Keep Cloudflare tokens in GitHub environment secrets. Live hostname changes and merges require owner approval.
