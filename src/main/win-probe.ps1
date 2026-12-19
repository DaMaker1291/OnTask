# OnTask Windows probe. Read-only: finds the foreground window's process, or lists
# processes that own a visible window. Prints one line of JSON.
param([string]$Mode = 'front')

Add-Type @"
using System;
using System.Runtime.InteropServices;
public class OnTaskWinProbe {
  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint pid);
}
"@

if ($Mode -eq 'list') {
  $rows = @()
  foreach ($p in Get-Process) {
    try {
      if ($p.Id -le 4) { continue }
      if ($p.MainWindowHandle -eq 0) { continue }
      $rows += [pscustomobject]@{ pid = [int]$p.Id; exe = [string]$p.ProcessName; title = [string]$p.MainWindowTitle }
    } catch { }
  }
  if ($rows.Count -eq 0) { Write-Output '[]' } else { Write-Output ($rows | ConvertTo-Json -Compress -Depth 3) }
  exit 0
}

$h = [OnTaskWinProbe]::GetForegroundWindow()
if ($h -eq [IntPtr]::Zero) {
  Write-Output '{"pid":null,"exe":"","title":""}'
  exit 0
}
$winPid = [uint32]0
[void][OnTaskWinProbe]::GetWindowThreadProcessId($h, [ref]$winPid)
$p = $null
try { $p = Get-Process -Id ([int]$winPid) -ErrorAction Stop } catch { }
if ($null -eq $p) {
  Write-Output ('{"pid":' + [int]$winPid + ',"exe":"","title":""}')
} else {
  Write-Output ([pscustomobject]@{ pid = [int]$winPid; exe = [string]$p.ProcessName; title = [string]$p.MainWindowTitle } | ConvertTo-Json -Compress)
}
