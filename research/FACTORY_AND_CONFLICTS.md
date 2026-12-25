# Lenovo E41-55 82FJ00A0IH — factory configuration and conflicts

Lenovo's [exact model sheet](https://psref.lenovo.com/api/model/pdfexport/singleModel?model_code=82FJ00A0IH&country_code=IN) names **82FJ00A0IH** on both pages, matching the label recorded in D01. This resolves the published configuration for R9. The model was announced on 19 November 2021. The sheet describes the sales configuration. It provides neither a serial-specific factory parts list nor a service history. Lenovo marks the product image as illustrative.

## Published configuration compared with device evidence

The middle column is **Exact SKU documented** (S59 p. 2, also p. 1 for key specifications). The right column uses [device evidence](EVIDENCE_TABLE.md) D01–D08 (photograph transcriptions) and D09 (owner report) and [U07](DEVICE_RESULTS.md) (Windows output). Unobserved details remain unknown.

| ID | Lenovo sales configuration | What is established about this unit |
|---|---|---|
| F01 | Ryzen 3 3250U, 2 cores/4 threads, integrated Radeon, AMD SoC | D02 agrees on CPU and thread count. CPU revision still open |
| F02 | One 8 GB DDR4-2400 SO-DIMM | D03 shows **16 GB**, 2/2 slots used, displayed 2400 MHz. U07 reports 2 × 8 GiB, one rank each. [U09](CPU_Z_RESULTS.md) confirms active dual-channel mode at DDR4-2400 |
| F03 | 1 TB 5400 rpm 2.5-inch HDD | D05 identifies Toshiba MQ04ABF100. Its ratings agree. S59 names no drive vendor and lists no SSD |
| F04 | FreeDOS, no bundled software | D09 reports Windows 10. D06 records UEFI. The Windows boot lesson describes the reported environment |
| F05 | 14-inch 1366 × 768 TN, 220 nits, anti-glare, 45% NTSC, non-touch | HD is the exact sales option. U07 reports active display CMN14D6 |
| F06 | 802.11ac 2×2 with Bluetooth 5.1, 100/1000M Ethernet | D08 shows wireless hardware and antenna leads. U07 identifies Realtek 8822CE. Connection rate remains unknown |
| F07 | Stereo speakers, mono microphone, 720p camera, English (India) non-backlit keyboard | These specify the original options. Current part numbers and condition are unknown |
| F08 | Integrated 45 Wh battery and 45 W round-tip three-pin adapter | D07 confirms a 45 W label at 20 V, 2.25 A. D08 shows a battery. U08 reports 45.28 Wh design and 39.63 Wh full (87.52% retained) |
| F09 | Iron Grey textured PC-ABS top and bottom, firmware TPM 2.0 enabled, no fingerprint reader, optical drive or card reader | Current firmware state and part revisions were not checked |

## Decisions for the research and teaching material

**R03 — memory and software.** Use 16 GB for the observed laptop and 1 × 8 GB for Lenovo's published configuration. D09 reports no replacements. A model sheet, a later screenshot and an owner account cannot date or explain a change. Do not infer a module addition, replacement or installation history. Use the same distinction for FreeDOS and Windows 10.

**Memory ceiling.** The December 2020 shared guide (S60 p. 5) says up to 16 GB. The July 2023 E41-55 PSREF (S01 p. 3) lists two slots and up to 32 GB based on Lenovo testing. U08 reports a legacy memory array maximum of 64 GiB (S84). No 64 GiB configuration was tested here. Use 32 GB as the later platform test result. It is neither the shipping amount nor a guarantee for an arbitrary kit. The 16 GB observation fits both documents.

**R01 — USB-C direction matters.** S02 p. 22 discusses checking a USB-C adapter. Its port map on p. 27 separates power and USB-C. S60 p. 3 directs AC input to the power connector and describes USB-C power **out to accessories** at 5 V, 3 A. That statement does not establish laptop charging through USB-C. S01 pp. 4–5 lists round-tip adapters and USB-C data transfer only. S59 confirms the 45 W round-tip selection. Teach round-tip laptop power and USB-C data. Do not promise USB-C laptop charging, video or a specific accessory current on this unit. The shared guide's accessory rating remains unverified here.

**Charging time.** The family Rapid Charge claim of up to 80% in one hour requires a 65 W adapter (S01 p. 3). The sales and photographed ratings are 45 W. The shared guide's approximate full-charge time (S60 pp. 13–14) describes a different endpoint and varies with usage and environment. Neither figure is a diagnostic threshold.

**R02 — M.2.** S01 p. 3 lists a 2242 PCIe 3.0 ×4 slot. S02 pp. 38–39 describes both 2242 and 2280 service procedures for selected models. S59 lists HDD storage only and makes no mounting claim. Teach 2242 as the platform option. Leave 2280 compatibility and the presence of the bracket and fasteners open pending applicable parts or board evidence. No SSD purchase recommendation follows.

**Owner review still needed.** The published SKU settles the HD versus FHD, stereo versus single speaker and Wi-Fi 5 versus Wi-Fi 6 sales choices. It cannot settle individual component substitutions, actual board wiring, RAM history or model-specific mounting details. Keep these limitations visible in the [checklist](PHASE_1_CHECKLIST.md) until verified or accepted for the project.
