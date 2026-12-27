# Portable test harness. No Windows counters, prompts, or real delays.
$ErrorActionPreference = 'Stop'
function Read-Host { return '' }
function Start-Sleep { param($Seconds) if ($Seconds -ne 30) { throw 'Incorrect delay' } }
function Get-CimInstance {
    param($ClassName,$Filter)
    if ($ClassName -eq 'Win32_Process') {
        $script:calls++
        $created = if ($case -eq 'restart' -and $script:calls -gt 1) { 2 } else { 1 }
        [pscustomobject]@{ ProcessId=12; CreationDate=$created; CommandLine='browser --type=gpu-process' }
        [pscustomobject]@{ ProcessId=23; CreationDate=1; CommandLine='browser --type=renderer' }
        if ($case -eq 'multiple') {
            [pscustomobject]@{ ProcessId=123; CreationDate=1; CommandLine='browser --type=gpu-process' }
        }
        return
    }
    if ($case -eq 'missing') { return }
    if ($case -eq 'invalid') {
        [pscustomobject]@{ Name='pid_12_luid_A'; DedicatedUsage=0 }
        return
    }
    [pscustomobject]@{ Name='pid_12_luid_A'; DedicatedUsage=0; SharedUsage=2MB }
    [pscustomobject]@{ Name='pid_12_luid_B'; DedicatedUsage=1MB; SharedUsage=3MB }
    [pscustomobject]@{ Name='pid_123_luid_C'; DedicatedUsage=9MB; SharedUsage=9MB }
}
$tool = Join-Path $PSScriptRoot '../scripts/Measure-ViewerGpu.ps1'
foreach ($case in 'single','multiple','restart','missing','invalid') {
    $script:calls = 0
    if ($case -in 'single','multiple') {
        $params = @{}
        if ($case -eq 'multiple') { $params.GpuProcessId = 12 }
        $table = @(& $tool @params 6>$null)
        if ($table.Count -ne 7) { throw 'Expected seven samples' }
        foreach ($sample in $table) {
            if ($sample.DedicatedMiB -ne 1 -or $sample.SharedMiB -ne 5) { throw 'Unexpected memory total' }
        }
        if ($case -eq 'single') { continue }
    }
    $expected = @{ multiple='Select one'; restart='GPU process changed'; missing='No counters'; invalid='GPU memory counter missing' }
    try { & $tool 6>$null; throw "Unexpected success for $case" }
    catch { if ($_.Exception.Message -notlike ($expected[$case] + '*')) { throw } }
}
Write-Host 'GPU sampler fixture checks passed.'
