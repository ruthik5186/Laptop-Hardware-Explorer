# Preparing a GitHub Pages release

The [manual workflow](../.github/workflows/pages.yml) accepts the `work` branch. Pushing to `work` runs [validation](../.github/workflows/validate.yml) only. The manual workflow requires its definition on the repository default branch. The default branch was `work` at checkpoint 063.

## Before publishing

1. Review the exact revision and the intended audience. Pages visibility can differ from repository visibility. Check that the audience can access the research links, which point to the repository.
2. Review the [photographic credits and reconstruction notes](../assets/blender/CREDITS.md). The keyboard reference and HDR lighting are CC0. The internal study carries CC BY-SA 4.0. Its five embedded images are reconstructed module, drive controller, drive label, board and battery artwork. The earlier donor crops are historical references. The owner's private service photograph is supplied locally by the learner.
3. Run `npm ci`, `npm test`, `npm run build`, `node scripts/check-pages.mjs`, `npx playwright install chromium` and `npm run test:e2e -- --workers=1`. The [artifact check](../scripts/check-pages.mjs) permits the entry HTML, hashed entry JS and CSS, deferred scene JS, two original GLBs, their lossless gzip copies and one HDR. It rejects extra files, symlinks and unexpected asset changes. Review source changes separately because a filename check cannot establish privacy or rights.
4. In GitHub Actions, select **Prepare or publish GitHub Pages**, choose **work** and leave **Publish** unchecked for a validation run. This runs checks without uploading an artifact or deploying.

## Approved deployment only

In [Settings → Pages](https://github.com/ruthik5186/Laptop-Hardware-Explorer/settings/pages), choose **GitHub Actions** under **Build and deployment → Source**. An integration can have permission to dispatch the workflow while lacking permission to enable Pages. If the Pages creation API returns 403, a repository administrator must enable the source first. Confirm the `github-pages` environment permits the approved branch and any required reviewers. Select the reviewed revision on `work` and explicitly enable **Publish** for a new manual run. Verify the commit shown on the run before approving deployment. Only the deploy job receives Pages write and OIDC permissions.

The workflow uploads only the tested `dist/` folder, checks that the hosted HTML matches the build digest and runs ten hosted Playwright checks. These include both 3D assemblies, keyboard orbit, compressed model delivery, simulated WebGL loss and selection in the fallback diagram at desktop and 360 px widths. The expected base is [Laptop-Hardware-Explorer](https://ruthik5186.github.io/Laptop-Hardware-Explorer/). The verification job runs after deployment. If it fails, the site may already be live. Check the published revision before retrying. To roll back, restore the last approved source through a reviewed commit on `work` and repeat the release process.

After publication, check both assemblies in 3D, keyboard pan, context loss and the 2D fallback on the public route. Record the revision, Pages URL, device and browser, and attach the run results to the [release checklist](PHASE_8_CHECKLIST.md). Keep local photographs and private test artifacts out of release records.
