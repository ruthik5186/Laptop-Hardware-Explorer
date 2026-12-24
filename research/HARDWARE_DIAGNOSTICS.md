# Hardware diagnostics and failure mechanisms

**Scope.** These are engineering inferences for teaching (K01–K08). No fault was reported, no test ran on the laptop and no component has been diagnosed. Lenovo warns against replacing a field-replaceable unit after a single unreproducible failure (S02 p. 21). The user guide describes Lenovo Vantage hardware scans (S60 pp. 9, 24). An available scan result is one piece of evidence.

Start with the last known working stage. Record the symptom, time, power source, workload, recurrence and exact error text. Compare one condition at a time. A repeatable observation narrows the possible causes. A named part requires evidence that distinguishes it from adjacent parts and software. Preserve existing logs before changing anything.

## Following a symptom

| ID and symptom | Possible mechanism | Evidence that changes the assessment |
|---|---|---|
| K01 — no visible startup | Loss of input power, protection inhibiting startup, or a working computer with no internal display | Compare power indicators, sounds, firmware logo and known working HDMI output. A visible firmware screen establishes some initialization. A blank screen alone cannot locate a board failure (S02 pp. 21–23, 27, S04, J05) |
| K02 — unexpected restart | Power interruption, a Windows Stop error or overheating can end a session | Match the restart time with preceding events, bugcheck data and workload. Kernel-Power event 41 records an unclean shutdown on the next boot. Even zero error fields do not identify a failed supply (S61) |
| K03 — crashes or memory errors | Data can be corrupted along the memory path. Software faults can produce similar crashes | Compare repeat memory-test results and the relevant Windows Hardware Error Architecture (WHEA) record section. A platform memory section differs from a PCIe section. A mismatch alone does not identify a specific SO-DIMM. Installed versus usable memory is a separate accounting question (S62–S63, D03–D04) |
| K04 — slow reads or boot failure | Mechanical seek delays, stalled storage requests or an OS loader failure may look similar | Separate firmware drive detection from Windows Boot Manager and later OS startup. A disk visible to firmware can still have unreadable data. Record disk identity, repeated I/O symptoms and available health results before assigning a cause (S04, S16, S64, T09) |
| K05 — loud fan and reduced performance | Poor thermal contact limits conduction. Restricted airflow limits heat rejection. Higher workload alone raises heat production | Compare sustained load, temperature, clock and fan behavior under comparable conditions. Audible rotation does not prove sufficient airflow. Neither the 95 °C junction limit nor a single clock sample proves throttling (A04, X07, J01–J03) |
| K06 — plugged in but slow or paused charging | A recharge threshold, thermal policy, shared adapter budget or pack protection can limit charging | Compare charge level, adapter identity, ambient conditions, load and battery history. See the example below. Powering the system does not prove the battery accepts current (S60 pp. 13–14, S65, N23–N26) |
| K07 — intermittent Wi-Fi | Radio link loss, driver behavior and upstream network outages affect different stages | Compare session disconnect reasons, adapter and driver details with whether other devices lost service. A stable Wi-Fi association with no internet leaves the upstream path in scope. Two antenna leads do not establish link health (S66, J04) |
| K08 — time lost after shutdown | Loss of RTC backup or a software clock correction can change displayed time | Compare firmware time before OS startup with time after network synchronization. A change only after startup weakens a battery-only explanation. No coin-cell condition follows from one incorrect date (S02 pp. 40–41, S58) |

## Two examples of misleading evidence

**Paused at 97%.** After a full charge the shared Lenovo guide says charging can wait until the battery falls to 94% or below. It recommends a battery temperature of 10–35 °C for charging (S60 p. 14). A pause at 97% after full charge fits that policy. Persistent failure at low charge under ordinary conditions calls for a different investigation. These are guide statements, not measured thresholds for this firmware. The [45 W power budget](BOARD_POWER_AND_CHARGING.md) illustrates why charging can also slow under load.

**A storage retry.** Microsoft describes event 153 as a retried I/O associated with a miniport timeout and event 129 as a storage port timeout and reset. S64 is Windows Server guidance. These are illustrative Storport events, not evidence of a driver or event on this Windows 10 system. A retry does not distinguish media failure from controller, transport or workload problems. The drive's 5.56 ms mean rotational delay is unrelated to an OS timeout threshold.

## Evidence and closure

Where supported on Windows, `powercfg /batteryreport` summarizes battery usage and `netsh wlan show wlanreport` summarizes recent connection sessions (S65–S66). Reports can contain identifying details. Retain only relevant observations for the project. No raw reports are required for this lesson.

For a future incident, record the competing explanations, evidence for and against each, and what remains unknown. After any independently documented correction, compare the same symptom under the original conditions. One successful boot or one clean scan cannot establish that an intermittent fault is gone.

[Sources](SOURCE_REGISTER.md) · [Evidence](EVIDENCE_TABLE.md) · [Factory and current configuration](FACTORY_AND_CONFLICTS.md)
