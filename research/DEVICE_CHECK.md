# Checking the remaining device-specific details

**Highest value for the model:** confirm the CPU signature and RAM layout. For physical accuracy the next priority is the board revision. Lenovo's sales sheet cannot answer these questions for the present unit. The public 82FJ CPU reports in [the CPU comparison](RYZEN_3250U_ARCHITECTURE.md) explain why a local result matters.

## One optional Windows check

On the E41-55 itself, disconnect external displays and USB drives if convenient. Open ordinary Windows PowerShell and paste this whole block. It displays selected fields only, writes no report and sends nothing. Missing providers produce an unavailable marker. Review the output and share only the relevant lines. No full system report, account details, serial numbers or new disassembly are needed.

```powershell
& {
    function Read-Section($label, [scriptblock]$query) {
        try {
            $ErrorActionPreference = 'Stop'
            $rows = @(& $query)
            if ($rows.Count -eq 0) { throw 'Empty' }
            $label
            $rows | Format-List | Out-String -Width 180
        } catch { "$label unavailable" }
    }
    Read-Section 'CPU' {
        $id = (Get-ItemProperty -Path 'HKLM:\HARDWARE\DESCRIPTION\System\CentralProcessor\0' -Name Identifier).Identifier
        if ($id -match 'Family (\d+) Model (\d+) Stepping (\d+)') {
            [pscustomobject]@{ Family=$Matches[1]; Model=$Matches[2]; Stepping=$Matches[3] }
        }
    }
    Read-Section 'RAM' {
        Get-CimInstance Win32_PhysicalMemory | Select-Object DeviceLocator,
            @{n='GiB';e={if ($_.Capacity) { $_.Capacity / 1GB }}},
            Manufacturer, PartNumber, ConfiguredClockSpeed, Attributes
    }
    Read-Section 'Board' {
        Get-CimInstance Win32_BaseBoard | Select-Object Product, Version
    }
    Read-Section 'Wi-Fi candidates' {
        Get-CimInstance Win32_NetworkAdapter -Filter 'PhysicalAdapter=True' |
            Where-Object { $_.Name -match 'Wi-Fi|Wireless|WLAN|802\.11' } |
            Select-Object Name
    }
    Read-Section 'Active displays' {
        Get-CimInstance -Namespace root\wmi -ClassName WmiMonitorID -Filter 'Active=True' |
            Select-Object @{n='Vendor';e={-join [char[]]($_.ManufacturerName -ne 0)}},
                @{n='Product';e={-join [char[]]($_.ProductCodeID -ne 0)}}
    }
    Read-Section 'Battery' {
        Get-CimInstance Win32_Battery | Select-Object Name, DesignCapacity, FullChargeCapacity
    }
    Read-Section 'Drives' {
        Get-CimInstance Win32_DiskDrive | Select-Object Index, Model, FirmwareRevision, Size
    }
    Read-Section 'Storage status' {
        Get-PhysicalDisk | Select-Object DeviceId, BusType, MediaType, HealthStatus, Size
    }
}
```

For supported sleep states only, Windows also provides `powercfg /a` (S65). This reports available states, not the board's electrical sequence.

## How to use the results

| Priority | Evidence | Interpretation |
|---|---|---|
| High — D16 | CPU family/model/stepping, decimal | 23/24/1 means 17h/18h stepping 1. 23/32/1 means 17h/20h stepping 1. Keep other results as reported. A VM can expose a different signature |
| High — D10 | Each RAM row and its capacity | Two 8 GiB rows would support a 2 × 8 layout. Attributes is the firmware rank field, with zero or missing treated as unknown. Use an existing memory controller report for active channels and timings. Slot count cannot establish channel mode |
| High for a physical board model — D11, D14 | Board Product and Version are leads | Only readable PCB revision and FRU markings or matched service records establish the board. Existing wide and close-up images could locate parts. Electrical nets require matching documentation |
| Useful for exact variants — D12–D13 | Adapter name, active monitor vendor/product, battery name and capacities | Check names against manufacturer records. A wireless name filter can miss cards. Display IDs can be generic. Battery values may be zero or unavailable. Omit non-internal devices |
| Useful for storage — D17 | Disk model and firmware, bus and provider health | Match disk records carefully. Index and DeviceId need not correspond. HealthStatus is a coarse provider assessment. Negotiated speed, remaining life and empty-slot mounting cannot be inferred |

**Lower priority for the educational model.** Keep the existing reference explanations for boot policy and thermal behavior. Leave exact rail timing, USB-C accessory current, 2280 mounting and change history open unless applicable records appear. None should be guessed for a repair or upgrade recommendation.

Field references are in [S67 and S76–S81](SOURCE_REGISTER.md). The CPU line extracts only the three numeric fields from the Windows processor description. This is a research aid, independent of the application.
