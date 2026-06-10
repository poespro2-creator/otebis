$content = Get-Content "C:\Users\poesp\.gemini\antigravity\scratch\kocaeli_routes_data.js" -Raw
$json = $content.Replace("window.KOCAELI_ROUTES_DATA =", "").Trim()
if ($json.EndsWith(";")) {
    $json = $json.Substring(0, $json.Length - 1)
}
$data = ConvertFrom-Json $json

$keys = @()
foreach ($prop in $data.psobject.properties) {
    $keys += $prop.Name
}

$idx = $keys.IndexOf("190")
Write-Output "Index of 190: $idx"
$km = 15 + ($idx % 5) * 8.5
Write-Output "KM of 190: $km"
