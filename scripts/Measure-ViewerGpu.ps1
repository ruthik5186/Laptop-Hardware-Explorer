#Requires -Version 5.1
# Run in Windows PowerShell with the browser open on a blank tab.
# Only the summary is printed. No file paths or command lines are reported.
[CmdletBinding()]
param([ValidateRange(1,2147483647)][int]$GpuProcessId)

$ErrorActionPreference = 'Stop'
function Get-BrowserGpuProcess {
    Get-CimInstance -ClassName Win32_Process -Filter "Name='chrome.exe' OR Name='msedge.exe'" |
        Where-Object { $_.CommandLine -match '(?:^|\s)--type=gpu-process(?:\s|$)' }
}

$gpu = @(Get-BrowserGpuProcess)
if ($GpuProcessId) {
    $gpu = @($gpu | Where-Object { $_.ProcessId -eq $GpuProcessId })
}
if ($gpu.Count -ne 1) {
    throw 'Select one Chrome or Edge GPU process. Open the browser task manager with Shift+Esc and run again with -GpuProcessId followed by its process ID.'
}
$target = $gpu[0]
$prefix = 'pid_' + $target.ProcessId + '_'
function Read-ViewerMemory([int]$Cycle, [string]$Stage) {
    $rows = @(Get-CimInstance -ClassName Win32_PerfFormattedData_GPUPerformanceCounters_GPUProcessMemory |
        Where-Object { $_.Name -like ($prefix + '*') })
    $same = @(Get-BrowserGpuProcess | Where-Object {
        $_.ProcessId -eq $target.ProcessId -and $_.CreationDate -eq $target.CreationDate
    })
    if ($same.Count -ne 1) { throw 'GPU process changed. Restart the measurements.' }
    if (!$rows.Count) { throw 'No counters for this GPU process. Use the Task Manager procedure.' }
    [long]$dedicated = 0
    [long]$shared = 0
    foreach ($row in $rows) {
        if ($null -eq $row.DedicatedUsage -or $null -eq $row.SharedUsage) {
            throw 'GPU memory counter missing. Use the Task Manager procedure.'
        }
        $dedicated += [long]$row.DedicatedUsage
        $shared += [long]$row.SharedUsage
    }
    [pscustomobject]@{
        Cycle = $Cycle
        Stage = $Stage
        DedicatedMiB = [math]::Round($dedicated / 1MB, 2)
        SharedMiB = [math]::Round($shared / 1MB, 2)
    }
}

Write-Host 'Keep the same browser open and other tabs unchanged throughout.'
$report = @(Read-ViewerMemory 0 'Blank tab')
foreach ($cycle in 1,2) {
    [void](Read-Host "Cycle $cycle - Open the private HTML in the blank tab. Wait for the nine-texture view, then press Enter here")
    $report += Read-ViewerMemory $cycle 'Loaded'
    [void](Read-Host 'Switch to 2D diagram and back to Open 3D four times. Wait for the final assembly, then press Enter')
    $report += Read-ViewerMemory $cycle 'Four switches'
    [void](Read-Host 'Navigate the viewer tab to about:blank. Keep the browser open and press Enter to start a 30-second wait')
    Start-Sleep -Seconds 30
    $report += Read-ViewerMemory $cycle 'Closed + 30 s'
}
Write-Host 'Compare matching stages. Browser process totals include other tabs and caches.'
$report
