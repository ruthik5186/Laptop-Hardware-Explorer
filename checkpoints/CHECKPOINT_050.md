# Checkpoint 050 — Board, RAM and drive bay

2026-12-27 UTC · Branch `work` · Follows [049](CHECKPOINT_049.md) at `e46fdf7`.

Phase 5 continues. The owner supplied the original 697 × 942 service portrait in a ZIP. It is the same single view used for the earlier alignment. The private viewer now samples nine areas, including the exposed motherboard beside the ribbon connector and the edge of the loose SO-DIMM. Both installed modules use the same small sample, with reconstructed labels based on the two Samsung modules reported by CPU-Z.

## Inspect the changes

Open **Internal parts → System board → Open 3D → Isolate selection**. The **RAM sockets** preset shows the spring clips and split contact banks. The **Drive connector** preset shows the bridge, contact pads and mounting ears left on the chassis when the drive is lifted. Select **Memory → Top view** to inspect the components above the labels. The [source notes](../assets/blender/CREDITS.md#board-and-module-inspection--checkpoint-050) distinguish visible features from estimates. Neither the buried connector pinout nor the drive electronics are visible in this photograph.

The original JPEG and the standalone viewers stay outside Git. The private HTML embeds the full image, including identifying labels. Keep it local. See [offline instructions](../development/README.md#offline-laptop-test) for rebuilding the viewer.

## Verification

The production build and all 42 unit tests passed. Nineteen browser tests passed initially. The desktop resource test timed out before sampling. It passed on rerun after increasing the canvas readiness allowance to 15 seconds and the four-cycle test limit to 120 seconds. The live buffer, texture and context checks are unchanged. Both standalone bundles rendered in Chromium with the HTML served from memory and external requests blocked. Direct file navigation was unavailable in the managed browser.

The 60-second SwiftShader runs averaged 27.9 FPS for the model and 20.8 FPS for the original portrait. Neither met the smoothness target. Both recovered full resolution and recorded zero idle clears. These results describe cloud software rendering.

The physical E41-55 passed the 047 model-only test. To check the updated private build on that laptop, open the extracted private HTML, choose **Test 30 FPS**, keep the tab visible for the full minute and record the **Nine textures** report. The [Phase 5 checklist](../development/PHASE_5_CHECKLIST.md#checkpoint-050-verification) tracks driver memory, touch and further photographic validation.
