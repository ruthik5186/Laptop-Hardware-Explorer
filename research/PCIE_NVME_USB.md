# How a host exchanges data with devices

Lenovo lists an M.2 2242 PCIe 3.0 ×4 SSD path and NVMe options for the E41-55 family (S01 p. 3). The recorded drive is the [Toshiba SATA HDD](STORAGE_PATHS.md). The NVMe example describes a possible expansion device. The USB example uses a hypothetical external peripheral. Neither example describes captured traffic.

## PCIe after link training (N18)

[Link training](PROTOCOL_AND_POWER_FOUNDATIONS.md) establishes communication and negotiates lane width. Once the link is active, the transaction layer carries requests and responses in transaction layer packets (TLPs). The requester can be the host or an endpoint such as an SSD performing direct memory access (DMA).

| Operation | What travels over PCIe | How the requester tracks it |
|---|---|---|
| Memory Write | Destination address and payload | Posted request. No transaction-layer Completion is returned for this write |
| Memory Read | Address and requested length | Non-posted request. Successful data returns in one or more Completions with Data |
| Completion with Data | Status, matching identifiers and returned bytes | Requester ID and Tag associate responses with the outstanding request |

A read can split across multiple responses. Responses to distinct requests can arrive out of order. For example, a controller may fetch two command entries and receive the second response first. The tags distinguish them. A posted write to a controller register alone gives no evidence that the device has finished a storage command (S36).

## One 4 KiB NVMe read (N19–N20)

Assume an initialized, local PCIe SSD with an I/O queue pair in host memory and ordinary memory-mapped doorbell registers. In the SPDK example, the submission queue holds 64-byte commands and the completion queue holds 16-byte results. Each is a circular array. The 4096-byte payload travels separately (S37–S38).

| Step | Action | PCIe activity in this example |
|---|---|---|
| 1. Prepare | The driver puts a read command, command ID and destination buffer references in a free submission slot | Local CPU writes to host memory |
| 2. Notify | The driver advances the submission tail and writes the new index to the SSD's doorbell register | Host sends a posted Memory Write |
| 3. Fetch | The controller fetches the command from host memory | SSD sends a Memory Read. Host returns Completion data containing the command |
| 4. Deliver | Once it has the requested data, the SSD transfers the payload to the host buffer using DMA | SSD sends Memory Writes toward host memory |
| 5. Report | The controller posts a completion entry containing command identity, status and phase | SSD writes the completion queue in host memory |
| 6. Reclaim | The driver checks for a fresh entry, matches the command ID within its submission queue, checks status and advances the completion head | Host writes the completion head doorbell to release consumed slots |

The **PCIe Completion** in step 3 returns command bytes. The **NVMe completion** in step 5 reports the storage result. The PCIe Tag and NVMe command ID therefore describe separate operations. A storage read produces PCIe writes because the SSD delivers data into RAM. For a storage write the SSD can instead fetch the source buffer with PCIe reads.

In a four-slot completion ring, consuming slot 3 moves the head back to slot 0. The driver flips the expected phase bit on wrap so that the old contents of slot 0 cannot masquerade as a fresh result. The Linux example tests phase before reading the rest of the entry and uses a DMA read barrier. SPDK illustrates polling and batching several submissions behind one doorbell. These examples leave the laptop's driver, queue count, interrupt policy and negotiated link open.

## USB discovery and transfers (N21–N22)

A USB host manages a tree of hubs and devices. During enumeration, it uses the bidirectional default endpoint zero for control requests. For example, GET_DESCRIPTOR retrieves information, SET_ADDRESS assigns a device address and SET_CONFIGURATION selects a configuration. The configuration describes interfaces and their endpoints (S08, S39–S41). The device address identifies a device on the bus. An endpoint number identifies a communication point within that device.

For a classic USB control read such as a descriptor request, the host sends a setup packet, receives the requested data and sends an OUT status transaction. Other control requests can omit the data stage. IN and OUT are named from the host's perspective (S40–S42).

| Transfer type | Scheduling and error behavior | Example |
|---|---|---|
| Control | Setup, optional data, then status | Read a descriptor |
| Interrupt | Host schedules periodic opportunities. A device with no report ready can respond NAK on USB 2.0 | External keyboard report |
| Bulk | Uses available bandwidth and can retry corrupted data. No fixed latency | Printer data |
| Isochronous | Reserves periodic bandwidth. Missed or corrupt data is not retransmitted at this layer | Live audio stream |

A USB 2.0 keyboard can wait for the host's next IN poll, return a report and receive an acknowledgement. The term *interrupt transfer* describes this service type. The example does not identify the internal keyboard bus or specify SuperSpeed packet behavior.

S01 p. 5 lists USB-C as data only. S60 p. 3 describes power out to accessories. The [USB-C review](FACTORY_AND_CONFLICTS.md) explains why S02 p. 22 cannot establish laptop charging. The connector shape alone cannot establish charging, video output, internal hub topology or a negotiated speed.

[Source register](SOURCE_REGISTER.md) · [Evidence table](EVIDENCE_TABLE.md)
