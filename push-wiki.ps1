# Push local wiki to GitHub (run after first wiki page created in browser)
$env:GIT_SSH_COMMAND = "ssh -i C:/Users/hbmwa/.ssh/id_ed25519_generalexchange -o IdentitiesOnly=yes"
$env:GIT_AUTHOR_NAME = "General Exchange"
$env:GIT_AUTHOR_EMAIL = "robberbaron.ai@gmail.com"
$env:GIT_COMMITTER_NAME = "General Exchange"
$env:GIT_COMMITTER_EMAIL = "robberbaron.ai@gmail.com"
Set-Location $PSScriptRoot
git remote set-url origin git@github.com:generalexchange/RobberBaron.wiki.git
git push -u origin master
if ($LASTEXITCODE -ne 0) {
  git fetch origin
  git pull origin master --allow-unrelated-histories --no-edit
  git push -u origin master
}
