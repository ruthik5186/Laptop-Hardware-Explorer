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

For a private copy that starts with the nine textures, run `node scripts/offline.mjs "/path/to/laptop.jpeg"` with the uncropped service portrait. This writes `E41-55-private.html` in the repository root, outside the deployment directory. It embeds the entire JPEG, including any identifying labels and metadata. Keep it private. Reload to restore the photo after a reset. See the [measurement procedure](PHASE_5_CHECKLIST.md#checkpoint-051-verification).

Keep the tab visible throughout the test. The result shows the active renderer when available, six ten-second rates, frame gaps and browser callback gaps. A browser callback gap means the page went that long without a chance to sample the frame counter. It can reflect browser, rendering or host delays. The counts can overlap, so do not subtract them. Report the complete result for each mode before deciding which renderer to optimise. The report stays in the browser.

For a stationary control after a production build, run `npm run benchmark -- --stationary --sustained`. Add `--software` to match a SwiftShader run. This measures browser animation callbacks with the viewer loaded and checks that WebGL stays idle. It cannot pass the orbit test.

## Idle and memory checks

Open **Internal parts → Open 3D** and wait for the assembly. Select **Check idle resources** and leave the tab still and visible. After a two-second settling period, the viewer compares Three.js geometry, texture and shader program counts over five seconds. A pass requires no renders and equal counts at both endpoints. Repeat after dragging and zooming. A single sample cannot establish long-term stability.

On Windows, open Task Manager with Ctrl+Shift+Esc. Under **Details**, enable the **Dedicated GPU memory** and **Shared GPU memory** columns. Use the browser task manager to identify its GPU process. Record both values before opening 3D, after loading the portrait, after four identical view switches and after closing 3D and waiting 30 seconds. Keep other tabs and apps unchanged. Repeat the cycle and compare equivalent points. Driver caches can retain allocations. Process totals include other browser work and do not isolate this tab.

For real touch validation on a touch-capable device, drag with one finger to orbit, pinch to zoom and lift both fingers. Verify that movement stops, the next tap selects the expected component and the page still scrolls outside the canvas.

The [automated resource checks](../tests/e2e/resources.spec.ts) use bundled artwork by default. To test the actual portrait set `LAPTOP_PHOTO` to its local path before running `npm run test:e2e -- resources.spec.ts --workers=1`. Keep any private test artifacts local.

## Windows GPU process sampling

The optional [PowerShell script](../scripts/Measure-ViewerGpu.ps1) reads Windows GPU process counters locally. It prints a table and writes no files. Use Chrome or Edge with one blank tab. Keep other GPU workloads steady. In PowerShell from the repository root, run

```powershell
.\scripts\Measure-ViewerGpu.ps1
```

If multiple browser GPU processes are running, use Shift+Esc in the browser to find its GPU process ID and add `-GpuProcessId 1234` with the actual number. If Windows cannot supply these counters or scripts are restricted, use [Task Manager](#idle-and-memory-checks).

The script captures a blank-tab baseline and prompts for two cycles. In the same tab open the existing private 051 HTML, let the assembly settle, then record the loaded sample. Switch **2D diagram → Open 3D** four times, ending in 3D with the photo. Record that sample, navigate to `about:blank` and confirm the 30-second wait. Keep the browser running. Compare the two loaded, switched and closed pairs separately. A persistent rise warrants more cycles. Shared and dedicated usage span the browser GPU process, including caches and unrelated tabs. The script does not assign a leak verdict.

Run `./tests/Measure-ViewerGpu.Tests.ps1` in PowerShell for fixture checks without reading actual counters.
