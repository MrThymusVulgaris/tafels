#!/usr/bin/env bash
# Bouwt de hele GitHub Pages-site:
#   <uit>/                  = de echte app (de commit die uitgecheckt is, normaal main)
#   <uit>/preview/pr-<nr>/  = elke open PR uit deze repo, als losse preview
# Gebruik: build.sh <uitvoermap>
# Nodig: git, gh (met GH_TOKEN), node, GITHUB_REPOSITORY (bv. MrThymusVulgaris/tafels).
# Schrijft previews=[{"nr":..,"sha":"..","ver":"v1.NN.x"}] naar $GITHUB_OUTPUT (voor de PR-tekst).
set -euo pipefail

out=${1:?uitvoermap ontbreekt}
repo=${GITHUB_REPOSITORY:?GITHUB_REPOSITORY ontbreekt}
here=$(cd "$(dirname "$0")" && pwd)

rm -rf "$out"
mkdir -p "$out"

# 1. De echte app: precies de bestanden van deze commit, zonder .github en android.
git archive --format=tar HEAD | tar -x -C "$out"
rm -rf "$out/.github" "$out/android"

# 2. Previews: alleen PR's met een branch in deze repo (niet van forks).
prs=$(gh api "repos/$repo/pulls?state=open&per_page=100" \
  --jq ".[] | select((.head.repo.full_name // \"\" | ascii_downcase) == (\"$repo\" | ascii_downcase)) | .number")

list=""
for nr in $prs; do
  if ! git fetch -q --no-tags --depth=1 origin "refs/pull/$nr/head"; then
    echo "::warning::PR $nr: ophalen mislukt, geen preview"
    continue
  fi
  sha=$(git rev-parse FETCH_HEAD)
  dir="$out/preview/pr-$nr"
  mkdir -p "$dir"
  git archive --format=tar "$sha" | tar -x -C "$dir"
  rm -rf "$dir/.github" "$dir/android"
  # Appversie uit index.html (const APP_VERSION = '90.3' -> v1.90.3), voor het rode lipje en de PR-tekst
  ver=$(sed -n "s/.*const APP_VERSION = '\([0-9][0-9.]*\)'.*/\1/p" "$dir/index.html" | head -n 1)
  ver=${ver:+v1.$ver}
  # Lukt het scheiden van opslag/caches niet, dan liever geen preview dan een die de echte app raakt.
  if node "$here/preview.mjs" "$dir" "$nr" "$sha" "$ver"; then
    list="$list${list:+,}{\"nr\":$nr,\"sha\":\"$sha\",\"ver\":\"$ver\"}"
  else
    rm -rf "$dir"
    echo "::warning::PR $nr: preview niet gemaakt"
  fi
done

echo "Previews: [$list]"
if [ -n "${GITHUB_OUTPUT:-}" ]; then
  echo "previews=[$list]" >> "$GITHUB_OUTPUT"
fi
