# Toshiba MQ04ABF100 — manufacturer specifications

Checkpoint 012. Sources retrieved 2026-12-23; consolidated 2026-12-24 (workspace UTC). This resolves the earlier model-specific documentation gap. It does not establish actual drive health, negotiated interface speed, firmware, partitions or measured performance.

## Model applicability and discovery

D05 is the earlier Device Manager observation of **TOSHIBA MQ04ABF100**. Toshiba's current [PC-drive catalog](https://toshiba.semicon-storage.com/ap-en/storage/product/internal-specialty/pc.html) links to [MQ04AB series](https://toshiba.semicon-storage.com/ap-en/storage/product/internal-specialty/pc/articles/mq04ab-series.html) (S14), whose lineup explicitly maps MQ04ABF100 to 1 TB. That page links directly to:

- **S15:** [MQ04AB Series Product Overview](https://toshiba.semicon-storage.com/content/dam/toshiba-ss-v3/master/en/storage/product/internal-specialty/cHDD-MQ04AB_product-overview_r2s.pdf), Rev. 02, April 2020, 2 pages.
- **S16:** [MQ04AB Series Product Manual](https://toshiba.semicon-storage.com/content/dam/toshiba-ss-v3/master/en/storage/product/internal-specialty/cHDD-MQ04AB_Product-Manual.pdf), Rev. 01, February 2018, 13 pages.

Both PDFs explicitly identify MQ04ABF100. Their tables also contain **MQ04ABD200**, a different, 2 TB/9.5 mm model; its values must not be substituted. The installed model is photograph verified; the following model ratings are Manufacturer verified. Matching D05 to the datasheet is not a new physical inspection.

## Published ratings

| ID | Property | MQ04ABF100 specification | Source / limit |
|---|---|---|---|
| T01 | Capacity | 1 TB (decimal) | S15 p1; S16 pp1–2; not current usable/free space |
| T02 | Interface | SATA, supporting 1.5/3.0/6.0 Gbit/s; 6.0 Gbit/s maximum | S15 p1; actual negotiated mode uncollected; not platter throughput |
| T03 | Rotation / average latency / buffer | 5,400 rpm; 5.56 ms; 128 MiB | S15 p1; latency is not complete random-read access time |
| T04 | Sector presentation | Host 512 B; disk 4,096 B (512e); read-modify-write supported | S15 p1 and p2 footnote 6; not a partition-alignment measurement |
| T05 | Recording / features | Drive-managed SMR; NCQ and SMART listed | S14 Key Features; S15 p1; feature support does not prove enabled settings or a healthy drive |
| T06 | Form factor / dimensions / mass | 2.5-inch class; width 69.85 mm, length 100.0 mm, height 7.0 mm; 92 g maximum | S15 p2; S16 p5; overview dimensions, not a full mechanical tolerance drawing |
| T07 | Electrical / typical power | 5 V ±5%; read/write 1.65 W typical; low-power idle 0.60 W typical | S15 p1 with p2 footnotes 7–9; specified conditions, not measurements of the laptop |
| T08 | Acoustics / temperature | Average sound power: idle 19 dB, seek 21 dB; operating 0–60°C | S15 pp1–2; not sound pressure at the user's ear or a measured drive temperature |

Power-condition details matter: S15 footnote 8 bases read/write power on three operations of 63-sector read/write per 100 ms. Footnote 9 specifies SATA power-management conditions; in low-power idle the motor is rotating and heads are unloaded onto the ramp. These values are not universal workload maxima. The 5 V drive supply is not a claim about the route or regulator generating it on this motherboard.

The manual predates the overview. S15 explicitly states drive-managed SMR; the absence of that bullet in the older manual is not evidence of a different recording method. S15 also contains an unrelated model-string footer on p2; identity is established by its title, manufacturer catalog link, explicit model columns and agreement with S16, not that stray footer.

## Educational interpretation

**Capacity — Engineering inference:** using Toshiba's decimal convention, 1 TB divided by 2^30 is approximately **931.32 GiB**, before filesystem/partition effects. This explains unit conversion; it does not predict the owner's available disk space.

**Rotation — Engineering inference:** 5,400 revolutions/minute equals 90 revolutions/second. A revolution takes about 11.11 ms, and half a revolution about **5.56 ms**, consistent with the published average rotational latency. A request can also wait for head positioning, command handling and data transfer; do not label 5.56 ms as total random-access latency.

**Sector format — Manufacturer verified plus interpretation:** S15 distinguishes 512-byte host blocks from 4,096-byte disk blocks. The documented read-modify-write support permits a lesson explaining why host-level and physical block sizes differ. The datasheet does not establish actual partition alignment or write behavior of a particular request.

**SMR — Manufacturer verified:** S14 describes tracks partially overlapping previous tracks. The drive-managed qualification means the recording technology must be taught as a drive property, not an assumption that this Windows installation uses host-managed commands. Exact zone layout, media cache, firmware policy and sustained-write performance are not established here.

**Lifetime — limitation:** S15 gives an MTTF of 600,000 hours but explicitly states that it is a population statistic, not a guarantee or prediction of an individual drive's life. No remaining-life estimate or failure diagnosis follows from it.

[U07](DEVICE_RESULTS.md) reports JU0A2E and a SATA HDD marked Healthy by Windows. The provider size difference is consistent with geometry rounding.

## What remains unknown

- Actual SMART attributes, detailed condition, power-on hours, temperature, link negotiation and measured performance.
- Platter/head count and detailed actuator/servo construction; do not infer these from a generic product illustration. Toshiba warns that the image may be a design model.
- Actual partitions, free space and filesystem behavior.
- Exact motherboard SATA routing and power regulation.

The model-specific specification retrieval task is complete for the properties above. Checkpoint 014 adds [HDD mechanics, SSD comparisons and SATA transfers](STORAGE_PATHS.md), including connector and command details from S16 pp. 9–12. Diagnostics remain open. No drive tests or disassembly were performed.
