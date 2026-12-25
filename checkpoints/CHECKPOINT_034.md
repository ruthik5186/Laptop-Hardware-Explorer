# Checkpoint 034 — E41-55 photo alignment, battery and storage

2026-12-25 UTC · Branch `work` · Follows [033](CHECKPOINT_033.md) at `49a0e15`.

Phase 5 continues. In **Laptop viewer → Internal parts → Open 3D**, choose **Main battery → Isolate selection → Top view** to inspect the reconstructed pack, its folded edges, retaining screw and cable. Select **Hard drive** to inspect the 100 × 69.85 × 7 mm Toshiba enclosure. **Show drive cutaway** reveals the virtual mechanism. **Show drive cover** restores the sealed view.

The [surface notes](../assets/blender/CREDITS.md#battery-and-storage-reconstruction--checkpoint-034) distinguish original decal artwork, recorded hardware values and geometry estimated from Lenovo’s E41-55 service illustrations. The owner supplied an interior photo during this checkpoint. Its landmarks guided the new blue board treatment, fan housing, cooler path, black drive-bay sheet, battery, port row, Wi-Fi, memory and RTC positions. The board, fan, memory and controller retain their earlier example photographs. Positions are estimates derived from one view. The factory labels were not reproduced.

## Photo inspection

In the assembled view, open **Compare an interior photograph**. Choose **Align E41-55 service photo** for the supplied portrait crop. For other images with the ports at right, mark the four chassis corners clockwise from the upper left. The projection compensates for perspective on the chassis plane. It follows the pack and drive cover through isolation, while the virtual cutaway excludes the cover photograph. The file stays local to the tab.

## Sustained rendering

The 60-second benchmark reports six consecutive ten-second rates, worst frame gap, mean and median estimates, idle activity and resolution recovery. The moving overview omits selected small hardware details and delays the return to full shading to avoid flickering between rendering modes during short stalls. Isolated parts preserve their geometry. See the [Phase 5 checklist](../development/PHASE_5_CHECKLIST.md) for measurements and test instructions.

The 60-second Chromium software run averaged 23.4 FPS compared with 13.6 FPS for 033. The longest gap fell from 861 to 274 ms. Idle clears stayed at zero and full resolution returned within one second. The 30 FPS hardware target remains open.

The production build and seven unit tests passed. Fourteen browser checks passed on the first run. Both overview checks passed on rerun after the canvas width check adopted the same 15-second allowance as model loading. Projection checks used sample images and the six manually estimated landmarks.

Next check the alignment against additional views if available and measure GPU memory, orbit speed and touch behavior on physical hardware.
