# Checkpoint 037 — Cooling geometry and sustained orbit rendering

2026-12-25 UTC · Branch `work` · Follows [036](CHECKPOINT_036.md) at `bb196e4`.

Phase 5 remains in progress. The revised Blender study fits the fan hub, circular intake, rounded duct, label and two exposed fasteners to the service portrait. Twelve samples define the copper path. The cold plate and clamp now follow the photographed screw positions. The [landmark register](../assets/blender/CREDITS.md#cooling-geometry--checkpoint-037) records the observations. Depth and clearances remain estimates.

The internal GLB occupies 2,376,304 bytes and contains 30,528 triangles. During assembly motion the viewer groups solid materials by component and carries their linear colours on the vertices. This preserves selection, lift, maps and the individual surfaces used for inspection. Opaque previews skip rear-facing triangles. The full materials return when orbiting stops. The drawing buffer and motion detail settings are unchanged from 036.

## Verification

See the [Phase 5 checklist](../development/PHASE_5_CHECKLIST.md#checkpoint-037-verification) for the run conditions and [offline build instructions](../development/README.md#offline-laptop-test) for the private viewer. The owner photograph and generated private copy stay out of Git.

With the original portrait at 1366 × 768, Chromium 156 and SwiftShader averaged 22.8 FPS using default compositing. It missed the 30 FPS target. The same build with CPU page compositing averaged 42.1 FPS and passed all six windows, with a low of 41.2 FPS. Both restored the 635 px buffer after motion and recorded zero idle clears. The diagnostic flag applies only to the benchmark browser. Test the private viewer on the physical E41-55 before closing the performance item.

The production build and ten unit tests passed. The geometry check reads actual GLB vertices at the intake and tube crown. The batching test compares indexed positions, normals and colours and verifies that labelled surfaces and fine details remain independent. In the private top and isolated views the intake follows the rotor and the copper band follows both bends. The original photograph still contributes shadows, a narrow wire crossing the tube and some neighbouring pixels at the fan edge.

Six targeted desktop and mobile-width browser cases passed for projection, isolation, texture extraction, orbit cancellation and resolution recovery.
