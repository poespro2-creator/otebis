# Kocaeli e-komobil Parallel Transit Data Scraper
$secret = "ekomobil_web_2024_secure_key"
$outputPath = Join-Path $PSScriptRoot "kocaeli_routes_data.js"

Write-Host "Starting Kocaeli Transit Scraper..."
Write-Host "Scanning for all unique bus routes..."

# Phase 1: Search all routes using digits 0-9, double digits 10-99, and letters a-z
$routes = @{}
$scanTerms = @()
$scanTerms += "0".."9"
$scanTerms += 10..99 | ForEach-Object { $_.ToString() }
$scanTerms += 97..122 | ForEach-Object { [char]$_ }

$md5 = [System.Security.Cryptography.MD5]::Create()

foreach ($term in $scanTerms) {
    $timestamp = [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
    $hashInput = "$timestamp$secret"
    $hashBytes = $md5.ComputeHash([System.Text.Encoding]::UTF8.GetBytes($hashInput))
    $token = ($hashBytes | ForEach-Object { $_.ToString("x2") }) -join ""
    
    $headers = @{
      "X-Security-Token" = $token
      "X-Security-Timestamp" = $timestamp.ToString()
      "User-Agent" = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
      "X-Requested-With" = "XMLHttpRequest"
    }
    
    $url = "https://e-komobil.com/yolcu_bilgilendirme_operations.php?cmd=searchRoute&term=$term"
    try {
        $res = Invoke-RestMethod -Uri $url -Headers $headers -Method Get -TimeoutSec 15
        if ($res) {
            foreach ($r in $res) {
                if ($r.route_code) {
                    $code = $r.route_code.Trim()
                    $label = $r.label
                    $routes[$code] = $label
                }
            }
        }
    } catch {
        # ignore error
    }
}

$uniqueRouteCodes = $routes.Keys | Sort-Object
$totalRoutes = $uniqueRouteCodes.Count
Write-Host "Found $totalRoutes unique route codes."

# Phase 2: Create a Runspace Pool for parallel scraping
Write-Host "Initializing parallel runspace pool (15 threads)..."
$sessionState = [System.Management.Automation.Runspaces.InitialSessionState]::CreateDefault()
$pool = [System.Management.Automation.Runspaces.RunspaceFactory]::CreateRunspacePool(1, 15, $sessionState, $Host)
$pool.Open()

$runspaces = New-Object System.Collections.ArrayList

$scriptBlock = {
    param($code, $routeName, $secret)
    
    $md5 = [System.Security.Cryptography.MD5]::Create()
    
    function Get-Headers($sec) {
        $timestamp = [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
        $token = (($md5.ComputeHash([System.Text.Encoding]::UTF8.GetBytes("$timestamp$sec"))) | ForEach-Object { $_.ToString("x2") }) -join ""
        return @{
          "X-Security-Token" = $token
          "X-Security-Timestamp" = $timestamp.ToString()
          "User-Agent" = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)"
          "X-Requested-With" = "XMLHttpRequest"
        }
    }

    function Invoke-RestMethodWithRetry {
        param(
            [string]$Uri,
            [hashtable]$Headers,
            [hashtable]$Body,
            [int]$TimeoutSec = 10
        )
        for ($retry = 0; $retry -lt 3; $retry++) {
            try {
                $res = Invoke-RestMethod -Uri $Uri -Headers $Headers -Method Post -Body $Body -TimeoutSec $TimeoutSec
                if ($res) { return $res }
            } catch {
                Start-Sleep -Milliseconds 500
            }
        }
        return $null
    }
    
    $direct0 = "Gidiş Yönü"
    $direct1 = "Dönüş Yönü"
    try {
        $headers = Get-Headers $secret
        $dirRes = Invoke-RestMethodWithRetry -Uri "https://e-komobil.com/yolcu_bilgilendirme_operations.php?cmd=searchRouteDirections" -Headers $headers -Body @{route_code=$code} -TimeoutSec 10
        if ($dirRes -and $dirRes.direct0) { $direct0 = $dirRes.direct0 }
        if ($dirRes -and $dirRes.direct1) { $direct1 = $dirRes.direct1 }
    } catch {
        # ignore
    }
    
    $directions = [Ordered]@{}
    
    foreach ($dir in (0, 1)) {
        $dirName = if ($dir -eq 0) { $direct0 } else { $direct1 }
        
        # 1. Scrape stops
        $stops = @()
        $stopsUrl = "https://e-komobil.com/yolcu_bilgilendirme_operations.php?cmd=searchRouteStops&route_code=$code&direction=$dir"
        $headers = Get-Headers $secret
        try {
            $stopsHtml = Invoke-RestMethodWithRetry -Uri $stopsUrl -Headers $headers -Body @{route_code=$code; direction=$dir.ToString()} -TimeoutSec 15
            if ($stopsHtml) {
                $inputPattern = 'value="([^"]+)"'
                $stopMatches = [regex]::Matches($stopsHtml, $inputPattern)
                $stops = foreach ($m in $stopMatches) {
                    $parts = $m.Groups[1].Value -split '\+'
                    if ($parts.Count -ge 4) {
                        $latStr = $parts[2].Replace(",", ".")
                        $lngStr = $parts[3].Replace(",", ".")
                        [PSCustomObject]@{
                            code = $parts[0]
                            name = $parts[1]
                            lat  = [double]$latStr
                            lng  = [double]$lngStr
                        }
                    }
                }
            }
        } catch {
            # ignore
        }
        
        # 2. Scrape schedule
        $weekdayTimes = @()
        $saturdayTimes = @()
        $sundayTimes = @()
        $scheduleUrl = "https://e-komobil.com/yolcu_bilgilendirme_operations.php?cmd=searchRouteSchedule&route_code=$code&direction=$dir"
        $headers = Get-Headers $secret
        try {
            $scheduleHtml = Invoke-RestMethodWithRetry -Uri $scheduleUrl -Headers $headers -Body @{route_code=$code; direction=$dir.ToString()} -TimeoutSec 15
            if ($scheduleHtml) {
                $rowsPattern = '(?s)<tr>\s*<td scope="row">.*?</tr>'
                $rows = [regex]::Matches($scheduleHtml, $rowsPattern)
                
                $wList = New-Object System.Collections.Generic.List[string]
                $saList = New-Object System.Collections.Generic.List[string]
                $suList = New-Object System.Collections.Generic.List[string]
                
                foreach ($row in $rows) {
                    $tdsPattern = '(?s)<td[^>]*>(.*?)</td>'
                    $tdMatches = [regex]::Matches($row.Value, $tdsPattern)
                    if ($tdMatches.Count -ge 4) {
                        $w = if ($tdMatches[1].Groups[1].Value -match '(\d{2}:\d{2})') { $Matches[1] } else { $null }
                        $sa = if ($tdMatches[2].Groups[1].Value -match '(\d{2}:\d{2})') { $Matches[1] } else { $null }
                        $su = if ($tdMatches[3].Groups[1].Value -match '(\d{2}:\d{2})') { $Matches[1] } else { $null }
                        if ($w) { $wList.Add($w) }
                        if ($sa) { $saList.Add($sa) }
                        if ($su) { $suList.Add($su) }
                    }
                }
                $weekdayTimes = $wList.ToArray()
                $saturdayTimes = $saList.ToArray()
                $sundayTimes = $suList.ToArray()
            }
        } catch {
            # ignore
        }
        
        if ($stops.Count -gt 0 -or $weekdayTimes.Count -gt 0) {
            $directions[$dir.ToString()] = [Ordered]@{
                name = $dirName
                stops = $stops
                schedule = [Ordered]@{
                    weekday = $weekdayTimes
                    saturday = $saturdayTimes
                    sunday = $sundayTimes
                }
            }
        }
    }
    
    if ($directions.Keys.Count -gt 0) {
        $resObj = [Ordered]@{
            num = $code
            name = $routeName
            directions = $directions
        }
        return $resObj
    }
    return $null
}

# Start runspaces
foreach ($code in $uniqueRouteCodes) {
    $powershell = [PowerShell]::Create().AddScript($scriptBlock).AddArgument($code).AddArgument($routes[$code]).AddArgument($secret)
    $powershell.RunspacePool = $pool
    
    $runspaces.Add(@{
        Instance = $powershell
        Handle   = $powershell.BeginInvoke()
        Code     = $code
    }) | Out-Null
}

Write-Host "All parallel tasks scheduled. Monitoring progress..."

$completedCount = 0
$scrapedData = [Ordered]@{}

while ($runspaces.Count -gt 0) {
    $completed = $runspaces | Where-Object { $_.Handle.IsCompleted }
    foreach ($r in $completed) {
        try {
            $res = $r.Instance.EndInvoke($r.Handle)
            if ($res) {
                if ($res -is [System.Array] -or $res -is [System.Collections.IList]) {
                    $scrapedData[$r.Code] = $res[0]
                } else {
                    $scrapedData[$r.Code] = $res
                }
            }
        } catch {
            Write-Host "Error ending runspace for $($r.Code): $_"
        }
        $r.Instance.Dispose()
        $runspaces.Remove($r) | Out-Null
        $completedCount++
        if ($completedCount % 20 -eq 0 -or $runspaces.Count -eq 0) {
            Write-Host "Completed $completedCount of $totalRoutes..."
        }
    }
    if ($runspaces.Count -gt 0) {
        Start-Sleep -Milliseconds 100
    }
}

# Close runspace pool
$pool.Close()
$pool.Dispose()

# Phase 3: Export scraped database
Write-Host "Scraping finished. Formatting and exporting data..."
$jsonData = $scrapedData | ConvertTo-Json -Depth 6
$jsContent = "window.KOCAELI_ROUTES_DATA = $jsonData;"

# Ensure UTF8 encoding is used
[System.IO.File]::WriteAllText($outputPath, $jsContent, [System.Text.Encoding]::UTF8)

Write-Host "DATABASE GENERATED SUCCESSFULLY AT: $outputPath"
Write-Host "Scraped $($scrapedData.Count) active routes out of $totalRoutes total."
