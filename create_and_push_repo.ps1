if (-not $env:GH_TOKEN -or $env:GH_TOKEN -eq "") {
  Write-Output "NO_TOKEN"
  exit 1
}

$token = $env:GH_TOKEN
$headers = @{ Authorization = "Bearer $token"; 'User-Agent' = 'upload-script'; Accept = 'application/vnd.github+json' }
$owner = 'sivasubbu687-sys'
$repoName = 'AI-Agent'

try {
  $user = Invoke-RestMethod -Uri 'https://api.github.com/user' -Headers $headers
} catch {
  Write-Output "AUTH_FAILED"
  exit 1
}

if ($user.login -ne $owner) {
  Write-Output "WRONG_ACCOUNT:$($user.login)"
  Write-Output "Use a GH_TOKEN created from https://github.com/$owner"
  exit 1
}

$body = @{ name = $repoName; private = $false; description = 'Uploaded from local project' } | ConvertTo-Json

try {
  $repo = Invoke-RestMethod -Uri 'https://api.github.com/user/repos' -Method Post -Headers $headers -Body $body -ContentType 'application/json'
} catch {
  $createError = $_
  try {
    $repo = Invoke-RestMethod -Uri "https://api.github.com/repos/$owner/$repoName" -Headers $headers
    Write-Output "REPO_ALREADY_EXISTS:$($repo.html_url)"
  } catch {
    Write-Output "REPO_CREATE_FAILED"
    Write-Output $createError.Exception.Message
    if ($createError.ErrorDetails.Message) {
      Write-Output $createError.ErrorDetails.Message
    }
    Write-Output "Check that your token belongs to $owner and has permission to create public repositories."
    exit 1
  }
}

git remote remove origin 2>$null
git remote add origin $repo.clone_url
git branch -M main
git fetch origin main
$basicAuth = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes("x-access-token:$token"))
git -c "http.https://github.com/.extraheader=AUTHORIZATION: basic $basicAuth" push --force-with-lease -u origin main

Write-Output "REPO_READY:$($repo.html_url)"
