# Photographic references for the viewer

These photographs provide surface detail and lighting. The laptop geometry is an educational reconstruction. The owner's hardware specifications come from the [evidence register](../../research/EVIDENCE_TABLE.md).

- [LenovoKeyboard.jpg](https://commons.wikimedia.org/wiki/File:LenovoKeyboard.jpg) by Raysonho @ Open Grid Scheduler / Grid Engine, [CC0](https://creativecommons.org/publicdomain/zero/1.0/). The resized [keycap texture](textures/keycaps.jpg) has metadata removed. The Blender script maps individual areas of this desktop keyboard photo onto raised laptop keys.
- [DDR 4 RAM SO-DIMM 16GB by Micron, top back, PNr°0841](https://commons.wikimedia.org/wiki/File:DDR_4_RAM_SO-DIMM_16GB_by_Micron-top_back_PNr%C2%B00841.jpg) by D-Kuru, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The [resized photo](textures/micron.jpg) has metadata removed and is mapped onto board and chip surfaces. The adapted texture and [studies.glb](../../public/models/studies.glb) are distributed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Both example boards share the same photo. The installed modules are two Samsung 8 GiB SO-DIMMs.
- [Studio Small 08](https://polyhaven.com/a/studio_small_08) by Sergej Majboroda via Poly Haven, [CC0](https://polyhaven.com/license). The [1K HDR environment](../../public/models/studio.hdr) is used unchanged for lighting and reflections.

## E41-55 placement references · checkpoint 032

Reviewed on 2026-12-25. The Lenovo images are linked for comparison. Lenovo’s product images may be renders. The GLBs exclude Lenovo’s gallery images and private service photo.

- [Front](https://psref.lenovo.com/syspool/Sys/Image/Lenovo/Lenovo_E41_55/Lenovo_E41_55_CT1_01.png) and [rear](https://psref.lenovo.com/syspool/Sys/Image/Lenovo/Lenovo_E41_55/Lenovo_E41_55_CT1_02.png) product views support the display proportions, dark surround, grey case and hinge appearance.
- [Lenovo E41-55 PSREF](https://psref.lenovo.com/syspool/Sys/PDF/Lenovo/Lenovo_E41_55/Lenovo_E41_55_Spec.pdf) identifies the left edge connector sequence on p. 1 and specifies a 330 × 230 mm footprint and a 52.3 × 92 mm two-button touchpad. Connector positions and profiles are approximate.
- [Hardware Maintenance Manual](https://download.lenovo.com/consumer/mobiles_pub/e41_55_hmm.pdf#page=40), printed pp. 36–43. In the underside plan, the speaker edge is at the top and the port bank is on the right. The two long and short chassis edges of figure 4 define the axes. Distances along those axes were estimated as fractions of the footprint and checked against the component removal drawings. This is a visual reconstruction without survey measurements.

| Printed pages | Placement supported | Interpretation in the model |
|---|---|---|
| 36–37 | Drive beside battery, memory cover towards the port bank | Open HDD and exposed modules to show working parts |
| 39–40 | Cooler bends around the fan | CPU beneath contact area inferred. Selecting CPU fades the copper |
| 40–41 | RTC near drive, main pack opposite fan | Pack divisions and label marks illustrative |
| 43 | WLAN near drive and RTC | Cable paths, connector details and shielding illustrative |

The motherboard outline, electronics, thicknesses, mounting details and chip patterns are approximate. Optional SSD hardware is omitted. D08 records an earlier interior image but its original pixels are unavailable. Exact board revision, installed coordinates and clearances remain unverified.

### Local photo alignment

Use an existing overhead image with identifiers removed. Crop to the chassis outline, orient it as above and choose **Compare an interior photograph**. Adjust **Photo strength** to compare the battery corners, fan hub and drive bay. The shader maps chassis X and Z to image coordinates before lifting components. It fades the image on vertical faces. A single view cannot reconstruct hidden surfaces or correct perspective. The image hides during isolation to avoid showing an overlying part on a hidden one. Remove the photo or reset the view to clear it. Files are decoded locally and excluded from builds and repository history.

## Hardware surface photographs · checkpoint 033

These reference photographs by **Raimond Spekking / Wikimedia Commons** are licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The four cropped JPEGs below and the adapted [internal model](../../public/models/studies.glb) are distributed under the same license. Metadata was removed and the images were cropped, recompressed, and UV-mapped to the new geometry. The fan and controller crops were also downscaled.

| Original photograph | Adaptation |
|---|---|
| [ThinkPad X230 mainboard LDB-2-0972](https://commons.wikimedia.org/wiki/File:ThinkPad_X230_-_mainboard_LDB-2-0972.jpg) | [Logic area](textures/pcb.jpg) used in two board regions |
| [ThinkPad X230 mainboard LDB-2-0974](https://commons.wikimedia.org/wiki/File:ThinkPad_X230_-_mainboard_LDB-2-0974.jpg) | [Board surface](textures/regulator.jpg) and [drive underside](textures/controller.jpg) |
| [ThinkPad E335 motherboard 3497](https://commons.wikimedia.org/wiki/File:ThinkPad_E335_-_motherboard-3497.jpg) | [Fan intake and hub](textures/blower.jpg) |

These images provide surface examples. Printed markings, component counts and routes describe the photographed hardware only. The E41-55 reconstruction retains the manual-based layout above. The power stages, ribbon socket and edge connectors are teaching models. The actual drive is the Toshiba MQ04ABF100.

When comparing a local photograph, adjust horizontal and vertical position and zoom to align the outer edges. **Center photo** restores the original framing. Perspective distortion and hidden surfaces still require additional views.
