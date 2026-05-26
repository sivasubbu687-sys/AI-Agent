if (-not $env:GH_TOKEN -or $env:GH_TOKEN -eq "") {
  Write-Output "NO_TOKEN"
  exit 1
}

$token = $env:GH_TOKEN
$headers = @{ Authorization = "Bearer $token"; 'User-Agent' = 'upload-script'; Accept = 'application/vnd.github+json' }

try {
  $user = Invoke-RestMethod -Uri 'https://api.github.com/user' -Headers $headers
} catch {
  Write-Output "AUTH_FAILED"
  exit 1
}

$body = @{ name = 'AI-Agent'; private = $false; description = 'Uploaded from local project' } | ConvertTo-Json

try {
  $repo = Invoke-RestMethod -Uri 'https://api.github.com/user/repos' -Method Post -Headers $headers -Body $body -ContentType 'application/json'
} catch {
  Write-Output "REPO_CREATE_FAILED"
  Write-Output $_.Exception.Message
  exit 1
}

git remote remove origin 2>$null
git remote add origin $repo.clone_url
git branch -M main
git -c "http.https://github.com/.extraheader=AUTHORIZATION: bearer $token" push -u origin main

Write-Output "REPO_CREATED:$($repo.html_url)"
