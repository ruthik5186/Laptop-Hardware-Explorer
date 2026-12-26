# Development setup

Use Node 24 and the version in [.nvmrc](../.nvmrc) to match CI. Run commands from the repository root.

```sh
npm ci
npm run dev
```

Open the project path printed by Vite. The default local address is `http://localhost:5173/Laptop-Hardware-Explorer/`. The development shell reads component and lesson summaries from the approved Phase 2 data. Explore and lesson links support hash navigation with the Pages base. The complete interaction design is available in the [Phase 3 prototype](../design/prototype/README.md).

## Verification

```sh
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

The browser suite starts Vite Preview and checks the production build under `/Laptop-Hardware-Explorer/` at desktop and mobile widths. It covers a deep link, reload, keyboard access and mode retention. If managed Chromium is already installed, set `LAPTOP_CHROMIUM` to its executable path. On Linux, `npx playwright install --with-deps chromium` also installs system dependencies.

Vitest checks both JSON Schema contracts and graph references. Ajv validates the complete contracts. Zod projects the fields used by the TypeScript shell. The broader legacy design checks are available with Python 3.10+ and jsonschema 4.

```sh
python3 architecture/check_catalog.py
python3 architecture/check_learning.py
```

The lockfile includes Fiber, Drei, Three.js, Motion and Zustand for their planned modules. Vite resolves Three.js from the root for future viewer imports. Drei’s stats-gl dependency installs a separate version in the lockfile. The shell loads none of the viewer modules. The GitHub workflow validates builds and tests. Deployment belongs to the release phase.

## Offline laptop test

After installing dependencies, run `node scripts/offline.mjs` to write a standalone viewer to `dist/E41-55.html`. Open it in a WebGL2 browser. No server is needed. Choose **Internal parts → Open 3D → Test 30 FPS**.

For a private copy that starts with the seven textures, run `node scripts/offline.mjs "/path/to/laptop.jpeg"` with the uncropped service portrait. This writes `E41-55-private.html` in the repository root, outside the deployment directory. It embeds the entire JPEG, including any identifying labels and metadata. Keep it private. Reload to restore the photo after a reset. See the [measurement procedure](PHASE_5_CHECKLIST.md#checkpoint-048-verification).

Keep the tab visible throughout the test. The result shows the active renderer when available, six ten-second rates, frame gaps and browser callback gaps. A browser callback gap means the page went that long without a chance to sample the frame counter. It can reflect browser, rendering or host delays. The counts can overlap, so do not subtract them. Report the complete result for each mode before deciding which renderer to optimise. The report stays in the browser.

For a stationary control after a production build, run `npm run benchmark -- --stationary --sustained`. Add `--software` to match a SwiftShader run. This measures browser animation callbacks with the viewer loaded and checks that WebGL stays idle. It cannot pass the orbit test.
