# Assembly coverage · checkpoint 024

Each ID maps to one [catalog](catalog.json) entry. Scope applies to each individual property. The observed interior reflects a historical photograph. Rows with only unknown claims represent unresolved functions or identities.

| ID | Assembly | Scope and source | Properties |
|---|---|---|---|
| `cpu` | Processor | observed U09 | cores, l1-data-total, l1-instruction-total, l2-total, l3-total, model, package, revision, threads |
| `board` | Motherboard | observed U09, unknown U09 | model, part, pcb-revision |
| `memory` | System memory | observed U09, platform S01, sales S59 | capacity, cas, channels, command-rate, dram-clock, memory-type, slots, tested-maximum, tras, trc, trcd, trp |
| `dimm-1` | CPU-Z slot 1 | observed U09, reported U08, unknown U09 | binary-capacity, capacity, configured-rate, part, profile, ranks, spd-display, windows-speed |
| `dimm-2` | CPU-Z slot 2 | observed U09, reported U08, unknown U09 | binary-capacity, capacity, configured-rate, part, profile, ranks, spd-display, windows-speed |
| `hdd` | Hard drive | model S15, observed U03, reported U07 | buffer, capacity, firmware, interface, link-maximum, model, rotation, voltage |
| `adapter` | Power adapter | observed U04 | current, model, rated-power, voltage |
| `graphics` | Integrated graphics | observed U09 | memory-type, name, revision |
| `system` | Lenovo E41-55 | observed U05 | model |
| `case` | Enclosure | sales S59 | material |
| `uefi` | UEFI firmware | observed U09 | firmware |
| `ec` | Embedded controller | observed U02, unknown U02 | firmware, part |
| `bios-flash` | Firmware storage | unknown S68 | part |
| `tpm` | Firmware TPM | sales S59 | configuration |
| `memory-controller` | Memory controller | model S03 | channels |
| `memory-circuits` | Memory circuitry | unknown S01 | configuration |
| `pcie` | PCI Express | model S03 | interface |
| `sata` | Storage controller | unknown U07 | controller-mode |
| `drive-bay` | Hard drive bay | observed U06 | visible |
| `m2` | M.2 expansion | platform S01, unknown S01 | form-factor, populated |
| `nvme` | Optional SSD | platform S01 | capacity, interface |
| `battery` | Main battery | observed U06, reported U08, sales S59, unknown U06 | chemistry, cycles, design-energy, full-energy, model, nominal-energy, part, visible |
| `fan` | Cooling fan | observed U06, unknown U06 | part, visible |
| `heatsink` | Heatsink | observed U06, unknown U06 | part, visible |
| `heatpipe` | Heatpipe | observed U06, unknown U06 | part, visible |
| `rtc` | RTC backup cell | observed U06, unknown U06 | part, visible |
| `antenna` | WLAN antenna leads | observed U06, unknown U06 | part, visible |
| `wifi` | Wireless card | observed U06, reported U07, unknown U06 | interface, model, part, visible |
| `thermal-interface` | Thermal interface | unknown S02 | material |
| `charging` | Charging circuit | platform S01, unknown S43 | part, rapid-charge-adapter |
| `pmic` | Power-management IC | unknown S11 | part |
| `regulator` | Voltage regulator | unknown S11 | part |
| `mosfet` | Switching MOSFET | unknown S11 | part |
| `capacitor` | Filter capacitor | unknown S11 | part |
| `inductor` | Power inductor | unknown S11 | part |
| `pack-protection` | Battery protection | unknown S45 | part |
| `display` | Internal display | reported U07, sales S59 | diagonal, height, id-code, panel, width |
| `bluetooth` | Bluetooth | sales S59 | technology |
| `ethernet` | Ethernet | sales S59 | interface |
| `speakers` | Speakers | sales S59 | configuration |
| `microphone` | Microphone | sales S59 | configuration |
| `camera` | Webcam | sales S59 | configuration |
| `keyboard` | Keyboard | sales S59 | backlit, language |
| `fingerprint` | Fingerprint reader | sales S59 | included |
| `optical` | Optical drive | sales S59 | included |
| `card-reader` | Card reader | sales S59 | included |
| `touchpad` | Touchpad | platform S01 | configuration |
| `codec` | Audio codec | platform S01 | model |
| `internal-cables` | Internal connector and cable groups | platform S02 | configuration |
| `dc-in` | Power input | platform S01 | interface |
| `usb-a` | USB Type-A ports | platform S01 | interface |
| `usb-c` | USB Type-C port | platform S01 | interface |
| `hdmi` | Display output | platform S01 | interface |
| `audio-jack` | Audio jack | platform S01 | interface |
| `rj45` | Network port | platform S01 | interface |

## Property dictionary

The [schema](catalog.schema.json) enforces the following non-null types and units. A dash means the JSON unit is null. Counts are integers. Values with unknown scope always have null value and unit.

| Key | Type | Unit |
|---|---|---|
| `backlit` | boolean | — |
| `binary-capacity` | integer | GiB |
| `buffer` | integer | MiB |
| `capacity` | integer | GB |
| `cas` | integer | — |
| `channels` | integer | — |
| `chemistry` | string | — |
| `command-rate` | integer | — |
| `configuration` | string | — |
| `configured-rate` | integer | MT/s |
| `controller-mode` | string | — |
| `cores` | integer | — |
| `current` | number | A |
| `cycles` | integer | — |
| `design-energy` | number | Wh |
| `diagonal` | number | in |
| `dram-clock` | number | MHz |
| `firmware` | string | — |
| `form-factor` | string | — |
| `full-energy` | number | Wh |
| `height` | integer | px |
| `id-code` | string | — |
| `included` | boolean | — |
| `interface` | string | — |
| `l1-data-total` | integer | KiB |
| `l1-instruction-total` | integer | KiB |
| `l2-total` | integer | KiB |
| `l3-total` | integer | KiB |
| `language` | string | — |
| `link-maximum` | integer | Gbit/s |
| `material` | string | — |
| `memory-type` | string | — |
| `model` | string | — |
| `name` | string | — |
| `nominal-energy` | number | Wh |
| `package` | string | — |
| `panel` | string | — |
| `part` | string | — |
| `pcb-revision` | string | — |
| `populated` | boolean | — |
| `profile` | string | — |
| `ranks` | integer | — |
| `rapid-charge-adapter` | integer | W |
| `rated-power` | integer | W |
| `revision` | string | — |
| `rotation` | integer | rpm |
| `slots` | integer | — |
| `spd-display` | number | MHz |
| `technology` | string | — |
| `tested-maximum` | integer | GB |
| `threads` | integer | — |
| `tras` | integer | — |
| `trc` | integer | — |
| `trcd` | integer | — |
| `trp` | integer | — |
| `visible` | boolean | — |
| `voltage` | number | V |
| `width` | integer | px |
| `windows-speed` | integer | — |

Memory capacity in GB preserves CPU-Z or vendor display labels. Binary capacity in GiB preserves Windows reporting. Drive GB is decimal. CPU-Z cache labels use binary conventions, summed across instances and normalized to KiB. CAS, tRCD, tRP, tRAS and tRC count DRAM clocks. Command rate 1 denotes 1T. Windows Speed preserves the raw integer. SPD display preserves the printed MHz label. Only configured-rate is the operating transfer rate in MT/s.

Individual board nets, physical socket ordering, exact FRUs, private identifiers, per-chip counts and internal HDD geometry are deferred under the [accepted research limits](../research/PHASE_1_REPORT.md#unresolved-hardware-details-and-review-decision). CPU cache levels are properties. Mechanical and semiconductor internals belong to lessons unless distinct installed parts are established.
