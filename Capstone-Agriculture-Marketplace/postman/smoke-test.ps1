$base = "http://localhost:8080/api"
$user = "smoke_farmer_" + (Get-Random -Maximum 9999)
$reg = Invoke-RestMethod -Method Post -Uri "$base/auth/register" -ContentType "application/json" `
  -Body (@{ username=$user; email="$user@agrimarket.com"; password="Password@123"; role="FARMER" } | ConvertTo-Json)
$headers = @{ Authorization = "Bearer $($reg.token)" }

Write-Host "Registered: $($reg.username) (id=$($reg.userId))"
Invoke-RestMethod -Method Get -Uri "$base/products" -Headers $headers | Out-Null
Invoke-RestMethod -Method Get -Uri "$base/orders" -Headers $headers | Out-Null
Invoke-RestMethod -Method Get -Uri "$base/notifications" -Headers $headers | Out-Null
Write-Host "Gateway + JWT + downstream routes OK"
