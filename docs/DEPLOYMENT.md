# Deployment

## Configuration

GitHub Pages source: **GitHub Actions** (changed from the branch `main`, path `/`, because the
site now needs a build step). HTTPS is enforced. No secrets are used.

## Workflows

- `ci.yml`: format, lint, type check, build, tests in Chromium, Firefox and WebKit. Runs on pull
  requests and is called by `deploy.yml`.
- `deploy.yml`: on push to `main`, runs `ci.yml`, then publishes the `dist/` artifact.

## Verify after deploying

```sh
gh run list --workflow=deploy.yml -L 1
curl -sI https://jyothiprajith1323.github.io/ | head -1
curl -sI https://jyothiprajith1323.github.io/TermExplorer/ | head -1
curl -sI https://jyothiprajith1323.github.io/Rustbound/ | head -1
```

Then open the site and check navigation, both themes, a narrow viewport and `/nope/`.

## Rollback

Revert the bad commit on `main` (`git revert <sha>` then push). The workflow redeploys the previous
content. Do not force-push.
