# Release checks on physical devices

Use the approved release URL or the production build under `/Laptop-Hardware-Explorer/`. Record the revision, browser and version, operating system and input device. Keep personal photos and raw device reports private.

## E41-55 performance

1. Record AC or battery power, Windows power mode, display resolution and browser zoom. Aim for a 1366 × 768 browser viewport. The report prints the actual viewport, which may be smaller than the display.
2. In **Laptop viewer**, choose **Internal parts → Open 3D**. Wait for the model to settle, then choose **Test 30 FPS**. Keep the tab visible and the window unchanged for the warm-up and six ten-second intervals.
3. Record all six average and median rates, renderer, longest gap and number of gaps over 100 ms. The median uses only differences between observed rendered frames within one interval. An interval without a complete pair shows `n/a`. The sustained label requires all six averages to reach 30 FPS. Report hitches separately.
4. Select **Check idle resources** without moving the view. Record draw count and geometry, texture and shader counts. Start a second orbit, switch tabs and return. The test should report interruption. Return to the 2D diagram and reopen 3D.
5. If profiling, record a separate browser Performance trace from **Open 3D** to the first stable model. Compare the scene script request and evaluation, model transfer and decompression, GPU initialization and rendering. Do not use a profiling run for the frame-rate baseline.

## Keyboard and screen reader

Start a desktop screen reader and record its name and version. On Windows, Narrator can be toggled with **Windows + Ctrl + Enter**. Use Tab and Enter for the following actions.

| Action | Expected result |
| --- | --- |
| Open `#/lab/memory-read?mode=beginner` and choose **Fetch from RAM** | Focus moves to Step 2. Listen for the memory request and both component names. |
| Switch to Engineering | Focus stays on the mode link. Listen for the controller and DDR4 labels at the same step. |
| Restart lesson | Focus returns to Step 1. Listen for the new CPU instruction without stale or duplicate announcements. |
| Open 3D, isolate a part and focus the canvas | Check the control name and keyboard guidance. Use arrows to orbit, Shift + arrows to pan and plus or minus to zoom. Check that Tab leaves the canvas. |

Note the words actually heard, unexpected focus moves, silence, interruptions and repetition. An automated accessibility scan cannot establish what the reader spoke.

## Native touch

On a touch device, record screen size, browser and orientation. Tap **Internal parts**, select **Memory**, open 3D and orbit with one finger. Pinch with two fingers and lift both. Verify motion stops and the next tap selects the intended part. Confirm scrolling works outside the viewer, then return to 2D and check selection. Repeat after a rotation.
