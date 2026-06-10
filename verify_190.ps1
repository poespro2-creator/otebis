# Mimic the JavaScript calculations for Route 190 at 16:01
$nowMins = 16 * 60 + 1  # 961
$stopsCount = 114
$targetStopIdx = 101  # Ali Fuat Cebesoy stop

# cruiseSpeed = 50, isExpress = false, isLong = true
$cruiseSpeed = 50
$speedCoeff = 0.70
$avgSpeed = $cruiseSpeed * $speedCoeff  # 35
$dwellTime = 0.1
$km = 15 + (1 % 5) * 8.5  # Let's say index is 1, so km = 23.5
$dist = $km / $stopsCount
$travelTime = ($dist / $avgSpeed) * 60 + $dwellTime

# minCap for stopsCount > 90 is 0.5
$minCap = 0.5
$perStop = [Math]::Max($minCap, $travelTime)

Write-Output "Calculated perStop: $perStop minutes"

# Weekday departures for 190 Direction 0
$departures = @("06:20", "07:00", "07:20", "08:00", "08:30", "09:00", "09:30", "10:00", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30", "14:15", "14:45", "15:20", "16:00", "16:30", "17:00", "17:30", "18:30", "19:30", "21:00", "22:00", "23:00")

$minsArray = @()
foreach ($tStr in $departures) {
    $p = $tStr.Split(':')
    $minsArray += [int]$p[0] * 60 + [int]$p[1]
}

# Find first departure reaching target stop in the future
$foundDep = $null
$foundArrival = $null
foreach ($dep in $minsArray) {
    $arrival = $dep + $targetStopIdx * $perStop
    if ($arrival -ge $nowMins) {
        $foundDep = $dep
        $foundArrival = $arrival
        break
    }
}

$depHour = [Math]::Floor($foundDep / 60)
$depMin = $foundDep % 60
$arrHour = [Math]::Floor($foundArrival / 60)
$arrMin = [Math]::Floor($foundArrival % 60)
$eta = [Math]::Round($foundArrival - $nowMins)

Write-Output "Selected Departure: $( "{0:d2}:{1:d2}" -f $depHour, $depMin ) ($foundDep mins)"
Write-Output "Arrival at stop 101: $( "{0:d2}:{1:d2}" -f $arrHour, $arrMin ) ($foundArrival mins)"
Write-Output "ETA remaining: $eta minutes"
