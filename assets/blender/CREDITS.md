# Photographic references for the viewer

The keyboard and studio images remain active. The Micron and ThinkPad crops are historical sources through checkpoint 034. The laptop geometry is an educational reconstruction. The owner's hardware specifications come from the [evidence register](../../research/EVIDENCE_TABLE.md).

- [LenovoKeyboard.jpg](https://commons.wikimedia.org/wiki/File:LenovoKeyboard.jpg) by Raysonho @ Open Grid Scheduler / Grid Engine, [CC0](https://creativecommons.org/publicdomain/zero/1.0/). The resized [keycap texture](textures/keycaps.jpg) has metadata removed. The Blender script maps individual areas of this desktop keyboard photo onto raised laptop keys.
- [DDR 4 RAM SO-DIMM 16GB by Micron, top back, PNr°0841](https://commons.wikimedia.org/wiki/File:DDR_4_RAM_SO-DIMM_16GB_by_Micron-top_back_PNr%C2%B00841.jpg) by D-Kuru, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The [resized photo](textures/micron.jpg) has metadata removed and was mapped onto board and chip surfaces. The adapted texture and [studies.glb](../../public/models/studies.glb) are distributed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Both example boards share the same photo. The installed modules are two Samsung 8 GiB SO-DIMMs.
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

The motherboard outline, electronics, thicknesses, mounting details and chip patterns are approximate. Optional SSD hardware is omitted. The D08 image was unavailable at checkpoint 032. The owner supplied a service photo at checkpoint 034. Exact board revision, installed coordinates and clearances remain unverified.

### Local photo alignment

Use an existing overhead image with identifiers removed. Crop to the chassis outline, orient it as above and choose **Compare an interior photograph**. Adjust **Photo strength** to compare the battery corners, fan hub and drive bay. The shader maps chassis X and Z to image coordinates before lifting components. It fades the image on vertical faces. A single view cannot reconstruct hidden surfaces or correct perspective. Checkpoint 034 retains the projection on the isolated battery and drive lid. Remove the photo or reset the view to clear it. Files are decoded locally and excluded from builds and repository history.

## Hardware surface photographs · checkpoint 033

These reference photographs by **Raimond Spekking / Wikimedia Commons** are licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The four cropped JPEGs below and the adapted [internal model](../../public/models/studies.glb) are distributed under the same license. Metadata was removed and the images were cropped, recompressed, and UV-mapped to the new geometry. The fan and controller crops were also downscaled.

| Original photograph | Adaptation |
|---|---|
| [ThinkPad X230 mainboard LDB-2-0972](https://commons.wikimedia.org/wiki/File:ThinkPad_X230_-_mainboard_LDB-2-0972.jpg) | [Logic area](textures/pcb.jpg) used in two board regions |
| [ThinkPad X230 mainboard LDB-2-0974](https://commons.wikimedia.org/wiki/File:ThinkPad_X230_-_mainboard_LDB-2-0974.jpg) | [Board surface](textures/regulator.jpg) and [drive underside](textures/controller.jpg) |
| [ThinkPad E335 motherboard 3497](https://commons.wikimedia.org/wiki/File:ThinkPad_E335_-_motherboard-3497.jpg) | [Fan intake and hub](textures/blower.jpg) |

These images provide surface examples. Printed markings, component counts and routes describe the photographed hardware only. Checkpoint 034 adjusts the manual-based layout to the owner’s service photograph. The power stages, ribbon socket and edge connectors are teaching models. The actual drive is the Toshiba MQ04ABF100.

When comparing a local photograph, adjust horizontal and vertical position and zoom to align the outer edges. **Center photo** restores the original framing. Perspective distortion and hidden surfaces still require additional views.

## Battery and storage reconstruction · checkpoint 034

The E41-55 [Hardware Maintenance Manual](https://download.lenovo.com/consumer/mobiles_pub/e41_55_hmm.pdf#page=45) shows the pack outline, corner connector and retaining screw in figure 12, printed page 41. The drive and bracket appear on pp. 36–37. The reconstruction uses those landmarks alongside the service photo below. The pack film, folded edges, connector contacts, cable colors, fasteners and printing are illustrative. No internal cell arrangement is inferred.

| Original drawing | Basis |
|---|---|
| [Battery decal](labels/battery.svg) | The [device report](../../research/PHASE_1_REPORT.md) identifies SMP LNV-5B10 and a 45,280 mWh design capacity. Lenovo lists 45 Wh. The 39,630 mWh full-charge estimate is historical and appears only in the viewer text. |
| [Drive decal](labels/drive.svg) | The [MQ04ABF100 specifications](../../research/TOSHIBA_MQ04ABF100.md) give the model, capacity, rated SATA speed, power, sector presentation and dimensions. The label and lid are original teaching artwork. |

The editable drawings are marked as illustrative and contain no serial numbers. Run `node assets/blender/labels/render.mjs` from the repository root with Playwright Chromium installed to regenerate the two JPEGs before running Blender. Fonts depend on the local DejaVu Sans installation.

### E41-55 owner photograph · 034

The owner supplied a portrait service photograph in this conversation. It shows a blue board, a black fan duct, the copper path bending around it, a dark drive-bay sheet, the main pack and the loose SO-DIMM. The photo contains identifying labels. Only derived geometry, placement estimates and normalized corner coordinates are in the repository. No personal photograph, serial, barcode or watermark was copied into the model.

The [preset](../../src/features/viewer/projection.ts) uses a 697 × 942 reference frame. In order around the viewer’s top view, the four estimated chassis corners are (37, 920), (14, 56), (645, 12), (642, 925). The portrait has the speaker edge at left and the port bank at top. Rectification rotates the hardware clockwise into the viewer’s orientation. A planar perspective transform maps those corners to the nominal 330 × 230 mm footprint. X increases to the right from the centre and Y toward the speaker edge.

| Visible feature | Estimated photo pixel | Approximate model XY in mm |
|---|---:|---:|
| Fan hub | 170, 337 | 58, 58 |
| Copper contact plate | 324, 207 | 103, 0 |
| SO-DIMM region | 496, 222 | 94, −62 |
| Drive bay | 517, 780 | −109, −70 |
| WLAN module | 446, 551 | −25, −44 |
| RTC cell | 584, 545 | −24, −94 |

The [projection test](../../tests/projection.test.ts) checks the coordinate convention against these estimates. These are fitted reference points, not independent measurements. Thickness, hidden faces and exact PCB routing remain illustrative. The current two-module configuration follows CPU-Z (U09), while the photograph depicts an earlier service state. The viewer tints donor-board surfaces towards the observed blue. Isolating the drive hides the bay sheet to reveal the reconstructed lid.

### Aligning an existing photo

Use a JPEG or PNG with private identifiers obscured. For the same uncropped portrait, choose **Align E41-55 service photo** after selecting the file. For other photos with the front edge at the top and ports on the right, mark the outside corners clockwise from the upper left. The viewer computes a perspective transform between the 330 × 230 mm outline and those points. Use **Undo corner** for a misplaced point and **Center photo** to clear the outline and slider offsets. Arrow keys move the marker, Shift increases the step and Enter places a corner.

Alignment applies to a plane. Check the fan hub and drive corners for parallax or a different board variant. The projection stays visible on the isolated main pack and sealed drive. It is suppressed on the exposed mechanism and other isolated parts. No photograph is saved or transmitted by the viewer.

## Internal surface reconstruction · checkpoint 035

[Blender source](overview.py) now builds the fan intake, concentric hub, strip, stops and slotted fasteners from geometry, with the shroud and screw locations estimated visually. It places ribbon tails and mounting rings on the board and uses one blue texture across the stepped outline. The portrait shows a loose module. Software records establish the installed pair and part number. The underside of the disk controller is hidden in the photograph.

Run `node assets/blender/labels/surfaces.mjs` with Playwright Chromium to regenerate [board artwork](textures/mainboard.jpg), [module artwork](textures/sodimm.jpg) and [controller artwork](textures/disk-pcb.jpg). The [generator](labels/surfaces.mjs) draws illustrative traces, vias, passives and a serial-free label. The five internal JPEGs include the two earlier decals. The study retains its CC BY-SA 4.0 license. The exterior keyboard reference remains unchanged.

The original portrait was visible in the conversation. Its pixels are absent from the checkout. **Align E41-55 service photo** applies the four-corner transform at full photo strength. The file remains in browser memory. The projection follows upward faces during motion and isolation of the battery, closed drive, fan, heatsink, heatpipe, WLAN module and RTC cell. The photo shows a black sheet over the drive. Lower the strength to see the reconstructed lid. Processor and installed memory meshes stay untextured by the photo. Isolating the whole board also suppresses the projection because attached parts obscure the underlying circuits. Oblique surfaces, raised features and occlusions can still produce misalignment.

## Local texture extraction and component relief — checkpoint 036

The owner supplied a portrait of the E41-55 interior inline. The [crop register](../../src/features/viewer/serviceTextures.ts) records estimated bounds in its 697 × 942 coordinate system. The owner supplied laptop.jpeg in a ZIP. The private offline build uses those bytes. No owner photographs are distributed in the repository. The existing GLB license and source credits remain unchanged.

The portrait preset decodes a local file and draws seven rectangular regions into separate canvases. Each long side is capped at 2048 pixels. The shader applies the chassis homography followed by the crop offset and scale. Upward normals blend the sampled color into the material before lighting. This preserves reflections but can double baked highlights. Surrounding pixels can appear near raised edges or after alignment changes. The board, CPU and memory retain their artwork in this mode. Manual alignment still uses whole-image projection.

The cell rim and spring, WLAN shield label and contacts, cooler fasteners and drive edge are illustrative geometry based on the visible shapes. Contact counts, polarity marking location and depth are estimates. The model is unsuitable for repair or electrical identification.

## Cooling geometry — checkpoint 037

The Blender study uses the existing four-corner fit to map the owner's 697 × 942 portrait into millimetres from the centre of the chassis. A point in the image at (171, 338) places the fan axis at (57.85, 57.49). The intake edges at (111, 338), (232, 338), (171, 277) and (171, 400) suggest a 23 mm radius. The revised duct has a circular shoulder leading into straight walls. The label centre and visible lower screws follow (192, 238), (116, 416) and (232, 415).

The copper centreline follows these portrait samples in order from the cold plate to the fin stack.

```text
(332,275) (332,184) (321,147) (293,121) (250,113) (160,118)
(111,127) (82,150) (67,186) (64,230) (65,340) (65,430)
```

The clamp screw centres follow (359, 299), (358, 125) and (267, 215). The [export test](../../tests/layout.test.ts) checks the circular aperture and six cross-sections of the curved tube. The measurements are image-plane estimates. The profile depth, rear walls and clearances remain illustrative. The owner's pixels stay local.

## Surface details — checkpoint 038

The impeller now uses curved blades that taper from the hub to the intake perimeter. The fan crop shows a curved vane pattern, but blade count and thickness are illustrative. Both memory modules have individual raised metallic fingers aligned to the existing label artwork. The two banks follow the visible split in the artwork. They do not represent a verified connector pinout.

The drive cutaway adds a spindle cap, screw slots, pivot recess, arm markings and curved conductors. These are educational shapes beneath the cover. The service portrait shows only the covered bay. None of these internal details establish the actual mechanism inside the owner's drive. The photo and the five embedded image assets are unchanged.

The [platter finish](../../src/features/viewer/platter.ts) uses circumferential tangents and a physically based anisotropic material for the full-detail pass. Its directional reflection comes from the studio environment and lights. No photograph of an opened drive was used.

## Board inspection details — checkpoint 039

The two larger USB openings and the adjacent compact opening use separate metal walls, a recessed backing, an insulating tongue and raised contacts. Stamped retention tabs distinguish the larger shells. Board close-ups add terminal ends and switching-package leads around the example inductors, plus end stops and solder pads on the flex connector. Existing portrait, service manual and PSREF references inform the layout. These features illustrate construction. The pin counts, shape of the interior, solder pads and electrical routing have not been verified against the owner’s board.

## Fan and cell finishes — checkpoint 040

The intake lip follows the existing 23 mm radius opening and its fitted centre. The raised hub ridge, bearing cap and two pairs of latch seams suggest moulded construction. The rolled metal rim and twin spring fingers illustrate how a cell can be retained. The service portrait informs the relative locations and overall appearance. These profiles, materials and small dimensions are estimates. They do not establish the cell chemistry, model or service procedure. No owner image or identifying mark is embedded in the GLB.

## Machined surfaces — checkpoint 041

The [viewer finish](../../src/features/viewer/finishes.ts) generates a repeatable, linear height and roughness texture in memory. It adds fine machining lines and occasional short scratches to the copper tube and cold plate, fin stack and steel cover in the inspection view. The pattern, relief and orientation illustrate metal fabrication. They are not measurements of wear on the owner's laptop. The original colour texture coordinates, seven private photo crops and exported meshes are unchanged.

## Processor surfaces — checkpoint 042

The [processor finish](../../src/features/viewer/processor.ts) reads the underside contacts of the exported Brushed edge primitive. It replaces the 144 cylindrical placeholders with rounded solder profiles on the same grid while keeping the upper terminals and package height. The original shapes stay in the GLB for compatibility. The runtime mesh adds 27,072 triangles, bringing the internal source geometry after replacement to 69,360 triangles before motion-only copies.

The green substrate, corner marker, trace patterns and plated vias are original procedural illustrations. The processor was under the cooler in the E41-55 portrait. The teaching model does not establish the actual package routing, solder count, pin assignment or material composition. The source photo is unchanged.

## Wireless module · checkpoint 043

The viewer uses the two antenna socket positions and cable exits from `overview.py`. The curved jackets, shield grain and educational 8822CE label are original illustrations. The cable bends and label typography are estimates. No device address, barcode or serial number is reproduced. The optional service photograph stays local.

## RTC metal finish · checkpoint 044

The local RTC study uses a generated 512 × 512 relief and roughness texture centred on the cell at Blender coordinates (−24, −94) mm. The circular tooling marks and shallow annular groove are illustrative. The second UV set keeps the original photo alignment. No cell type, voltage or manufacturer is inferred.

## Memory contact finish · checkpoint 045

The contact relief and roughness texture is generated locally. It follows the insertion direction on both rows of plated fingers in `overview.py`. Grain, scratches and the smoother contact band illustrate socket wear. They do not establish the condition of the owner's modules. The original artwork, labels and service photo mapping are unchanged.

## Battery film · checkpoint 046

The original procedural wrap finish uses the 166 × 108 mm pack film from `overview.py`. Fine grain, shallow folds and a recessed seal vary the roughness and relief along the margins. These are visual estimates. The separate label artwork, service photo coordinates and connector geometry are unchanged.

## Fan duct finish — checkpoint 047

The procedural grain and smoothed band on the moulded plastic follow the reconstruction's intake centre and 23 mm radius. Their depth, width and roughness are illustrative. The secondary texture coordinates leave the service photograph and identification strip unchanged.

## Fan wiring and label — checkpoint 048

The owner's 697 × 942 portrait shows a bundle along the fan edge, light retaining strips and a pale connector near (289, 432). The harness follows that visible route in the 330 × 230 mm plan. Each tube ends inside the modelled plug. The four conductors, colours, heights, hidden route and clip construction are estimates. They do not establish an electrical pinout or a service procedure.

The original 21 × 10 mm raised strip now uses a matte paper material. Its impeller icon and type are original illustrative artwork. The strip does not reproduce any serial number, code or verified fan specification. The private viewer can still overlay the owner's image.

## Heatpipe and cold plate — checkpoint 049

The 697 × 942 E41-55 portrait shows a short transverse strap, four round marks and a narrowed copper end near the processor. The fitted [service corners](../../src/features/viewer/projection.ts) put these landmarks on the 330 × 230 mm chassis plan. Coordinates use the unrotated portrait, measured from its top left. Three.js uses positive Z towards the front of the chassis.

| Visible feature | Portrait pixels (x, y) | Chassis millimetres (X, Z) |
|---|---|---|
| Long rail, lower mark | 358, 257 | 84.34, 12.69 |
| Long rail, upper mark | 357, 166 | 117.20, 12.67 |
| Short strap, lower mark | 305, 222 | 98.03, −6.64 |
| Short strap, upper mark | 305, 205 | 104.19, −6.56 |
| Narrowed end | 331, 290 | 72.40, 2.64 |

These values describe the image fit. The photograph cannot establish the exact dimensions, attachment method or internal construction. The raised rims, tip profile and mottled copper colour are illustrative. The colour variation is generated procedurally and does not contain photograph pixels. The private seven-crop preset retains the original photo overlay.

## Board and module inspection · checkpoint 050

The owner supplied one 697 × 942 JPEG in `laptop.zip`. It matches the previous portrait. Neither the image nor the private HTML is distributed with the repository. The [local texture definitions](../../src/features/viewer/serviceTextures.ts) add two regions to the original seven.

- **Board.** The rectangle (478, 354)–(557, 506) covers blue laminate between the memory sockets and wireless card. The chassis transform places the visible pad rows near (516, 377) and (517, 396) and the pale square near (522, 475). Its function is unknown.
- **RAM.** The loose module has corners near (441, 174), (630, 80), (665, 160) and (479, 250). The separate perspective transform uses the two modules’ existing texture coordinates. Only the upper 19% of the laminate gets the photograph, fading after 15.5%. Both installed modules share this sample. The reconstructed labels and plated contacts remain visible. Chassis sliders do not move the loose module’s independently aligned strip.
- **Drive bay.** The five visible marks near (578, 640) inform the contact bridge. Three points near (615, 625), (625, 688) and (628, 883) guide the edge brackets. These stay on the chassis when the disk is lifted. The black sheet retains its existing crop. The image cannot establish the hidden drive electronics, fastener profiles or connector pinout.

The [inspection geometry](../../src/features/viewer/interconnects.ts) also adds socket clips and terminated passives. Heights, counts, colours and positions under the modules are estimates. The [tests](../../tests/interconnects.test.ts) check registration to the source, bounds and motion exclusions. They cannot independently verify physical dimensions.
