# Checkpoint 043 — System board selection, orbit and wireless detail

2026-12-26 UTC · Branch `work` · Follows [042](CHECKPOINT_042.md) at `446a088`.

## System board

In **Internal parts**, the exposed stepped laminate now selects **System board** in the diagram. In 3D, hidden meshes cannot intercept clicks. Isolated assemblies keep their selection when the canvas is clicked. Use the assembly buttons to switch parts while isolated. **Explore system board** opens the Motherboard entry.

## Orbit

Three.js camera controls update on input. Keyboard handling relies on the controls' change event to request a draw. A delayed callback used to let the 650 ms timer restore full detail mid-orbit. Once the timer expires, the viewer now allows pending input to run before switching back. A second timer bounds this wait if the browser stops delivering animation callbacks. The first motion shader pass skips inspection-only details, including the processor contacts. Solid drive cover materials share a draw during movement. The bay sheet, decal and electronics remain separate so cutaway and photo inspection work independently. Drawing resolution, lighting, camera steps and the strict one-minute test remain unchanged.

## Wireless module

Choose **Wi-Fi card → Isolate selection**. Lower photo strength to see the illustrative 8822CE label, the brushed metal shield and the two round leads curving out of their sockets. The [source notes](../assets/blender/CREDITS.md#wireless-module--checkpoint-043) describe the estimates. The original photograph and private bundle stay outside Git.

## Verification

See the [Phase 5 measurements](../development/PHASE_5_CHECKLIST.md#checkpoint-043-verification) and [offline procedure](../development/README.md#offline-laptop-test).

The build, TypeScript check and 22 unit tests passed. The board, portrait, service view and GPU resource checks passed at desktop and 360 px widths across the 043 iterations. The four service and resource cases initially timed out and passed with extended waits and unchanged assertions. The board test now picks the same exposed controller at both widths. Both offline builds were exercised. The private copy loaded all seven local crops.

Both final SwiftShader runs recovered full width and stopped drawing at idle. The model averaged 10.2 FPS with 57 gaps above 100 ms. The portrait averaged 4.3 FPS with 153 such gaps. The worst gaps were 9.7 and 10.0 seconds respectively. The cloud machine experienced substantial CPU contention. The performance regression remains open, and the physical Lenovo has yet to be measured.
