$content = [System.IO.File]::ReadAllText('C:\Users\poesp\.gemini\antigravity\scratch\kocaeli_routes_data.js')
$jsonStr = $content.Substring(29, $content.Length - 30)
$data = $jsonStr | ConvertFrom-Json

$sourceStop = "KREDİ YURTLAR KURUMU ALİ FUAT CEBESOY ÖĞRENCİ YURDU"
$destStop = "UMUTTEPE B KAPISI"

Write-Host "Searching for routes that pass through '$sourceStop':"
$routesWithSource = @()
foreach ($key in $data.PSObject.Properties.Name) {
    $route = $data.$key
    foreach ($dirKey in $route.directions.PSObject.Properties.Name) {
        $dir = $route.directions.$dirKey
        $hasSource = $dir.stops | Where-Object { $_.name -like "*CEBESOY*" }
        if ($hasSource) {
            $routesWithSource += [PSCustomObject]@{
                Code = $key
                Direction = $dirKey
                RouteName = $route.name
                DirName = $dir.name
            }
        }
    }
}

Write-Host "Found $($routesWithSource.Count) directions that contain the source stop:"
foreach ($r in $routesWithSource) {
    Write-Host "  - Route $($r.Code), Dir $($r.Direction): $($r.RouteName) ($($r.DirName))"
}

Write-Host "`nSearching for routes that go from source to dest (dest contains 'UMUTTEPE'):"
foreach ($key in $data.PSObject.Properties.Name) {
    $route = $data.$key
    foreach ($dirKey in $route.directions.PSObject.Properties.Name) {
        $dir = $route.directions.$dirKey
        $stops = $dir.stops
        
        $sourceIdx = -1
        $destIdx = -1
        
        for ($i=0; $i -lt $stops.Count; $i++) {
            if ($stops[$i].name -like "*CEBESOY*") {
                $sourceIdx = $i
            }
            if ($stops[$i].name -like "*UMUTTEPE*" -or $stops[$i].name -like "*KOÇ HASTANE*") {
                $destIdx = $i
            }
        }
        
        if ($sourceIdx -ne -1 -and $destIdx -ne -1 -and $destIdx -gt $sourceIdx) {
            Write-Host "  - Route $key ($($route.name)), Dir $dirKey ($($dir.name)) connects them! Source idx: $sourceIdx, Dest idx: $destIdx"
            Write-Host "    Source stop name: $($stops[$sourceIdx].name)"
            Write-Host "    Dest stop name: $($stops[$destIdx].name)"
        }
    }
}
