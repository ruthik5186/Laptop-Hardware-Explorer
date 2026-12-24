# Following a storage request on the E41-55

The recorded drive is a [Toshiba MQ04ABF100](TOSHIBA_MQ04ABF100.md) (D05). Consider a request for eight consecutive 512-byte logical sectors, starting at logical block address (LBA) 2048. That gives **4096 bytes** at a byte offset of **1 MiB**. Assume a read that reaches the drive. An operating system cache hit could skip this path entirely. This worked example uses the model's 512e format (S15) and makes no claim about actual partitions or physical track placement.

## How the HDD finds the bytes (T09)

In the general disk model (S30 §§37.1–37.4), the spindle motor rotates magnetic platters. A read/write head serves a recording surface. An actuator moves the arm across tracks, then the head settles over the target track. As sectors rotate past, the head reads their magnetic recording. The drive presents a linear sequence of logical blocks to the host and handles physical positioning internally.

For a media read, separate **seek and settle**, **rotational wait** and **transfer time**. At 5400 rpm the Toshiba takes about 11.11 ms per revolution. With a uniformly random arrival angle, mean rotational wait is half of that, 5.56 ms. Nearby sequential blocks can pass the head without repeated seeks. A drive cache hit can avoid movement entirely. Queueing and controller work can add delay. None of these cases yields a measured access time from rpm alone.

Toshiba describes drive-managed shingled magnetic recording (S14). Partially overlapping tracks mean rewriting one region can involve preserving neighboring data. The particulars of remapping, buffering, platter count, head count and actuator design remain unknown.

## HDD and SSD comparison (T10)

| Question | Toshiba SATA HDD | Illustrative SATA SSD | Illustrative PCIe NVMe SSD |
|---|---|---|---|
| Where do bits live? | Magnetic tracks | NAND flash cells | NAND flash cells |
| How does a random read find them? | Position head and wait for rotation on a media access | Controller looks up flash pages | Controller looks up flash pages |
| How does the host issue work? | ATA over SATA | ATA over SATA | NVMe queues over PCIe |
| What can slow updates? | Mechanical movement and SMR management | Page relocation and block reclamation | Page relocation and block reclamation |
| Evidence for this laptop | Model recorded in D05 | Comparison only | Lenovo lists an M.2 2242 PCIe 3.0 ×4 path and NVMe offerings (S01 p. 3) |

In a typical NAND SSD, reads and programming operate on pages. Erasing frees a larger block containing several pages. A log-structured flash translation layer maps logical addresses to physical locations. To update data, it can program a fresh page, redirect the mapping and mark the old copy obsolete. Garbage collection copies remaining live pages before erasing a block. This can cause more internal writes than the host requested. Wear leveling distributes erase cycles (S31 §§44.1–44.10).

A SATA SSD removes mechanical positioning while retaining the SATA interface. A local NVMe SSD also changes the command protocol and link (S32). M.2 describes the module format. Lenovo's listed 2242 option and offerings up to 512 GB establish neither a universal capacity ceiling nor exact 2280 support. SSD presence, mounting hardware and negotiated lane width remain unverified. The comparison predicts no particular speedup.

## What crosses SATA (T11–T12, N15–N17)

Toshiba S16 pp. 9–10 assigns pins S2/S3 to the drive's differential receive pair and S5/S6 to its transmit pair. S1/S4/S7 are grounds. The separate power segment uses **5 V only** for this model. This connector description stops at the drive. Board rail generation and trace routing are unknown.

In this **illustrative successful non-queued read**, AHCI defines how software directs a host controller. SATA carries frames between the controller and drive. A Frame Information Structure (FIS) carries command, data or status information (S33 §§4.2, 5.5–5.6).

1. The driver prepares a command slot in memory. Its command table contains the command FIS and a physical region descriptor table pointing to destination buffers. The driver sets the slot's command issue bit (PxCI).
2. The controller sends a host-to-device Register FIS. In the Linux example (S34), byte 0 is 0x27 for this FIS type. Byte 2 holds the ATA opcode, here READ DMA EXT (0x25). Bytes 4–6 and 8–10 carry the LBA, and bytes 12–13 carry the sector count, here eight.
3. The drive obtains the bytes and sends one or more Data FISes. The controller uses direct memory access (DMA) to place the payload into the described memory regions.
4. On success, a device-to-host Register FIS conveys final status. The controller clears the command issue bit and can signal an interrupt. Software must check completion and errors before using the buffer.

At the link layer, the LiteSATA example (S35) exchanges X_RDY and R_RDY to establish readiness. SOF and EOF mark frame boundaries. The receiver checks a cyclic redundancy check (CRC) and signals R_OK or R_ERR. An accepted frame acknowledges one transmission. Completing the whole read also requires the data and command status above.

For WRITE DMA EXT (0x35) the payload travels toward the drive. In the non-queued AHCI example the drive requests data with DMA Activate. Toshiba also lists READ and WRITE FPDMA QUEUED (0x60 and 0x61). Native Command Queuing allows several tagged requests to be outstanding. AHCI tracks active commands with PxSACT and can report completions via a Set Device Bits FIS (S16 pp. 1, 11–12 and S33 §§3.3.13–14, 5.6.2, 5.6.4).

These references establish command support and an example transfer. No controller mode, driver, NCQ enablement, negotiated speed or live trace has been observed on this unit. The drive's 6 Gbit/s interface rating alone cannot establish sustained media throughput.

[Source register](SOURCE_REGISTER.md) · [Evidence table](EVIDENCE_TABLE.md) · [PCIe link training](PROTOCOL_AND_POWER_FOUNDATIONS.md)
