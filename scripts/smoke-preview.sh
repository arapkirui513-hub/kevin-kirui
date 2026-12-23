#!/usr/bin/env bash
# Smoke test for a Preview deployment.
#
# Usage: scripts/smoke-preview.sh <base-url>
#   BYPASS  optional; sent as the x-vercel-protection-bypass header.
#
# The target deployment must run with CONTACT_DRY_RUN=1, otherwise the
# contact submissions would send real email. The script stops after the
# first submission if the response does not report dryRun.
#
# The contact limit is 5 per hour per client IP. The rotating
# x-forwarded-for values must not reset it, so submission 6 must be 429.
# Re-running within the hour from the same runner IP fails by design.
set -euo pipefail

BASE_URL="${1:-${BASE_URL:-}}"
if [[ -z "$BASE_URL" ]]; then
  echo "usage: $0 <base-url>" >&2
  exit 2
fi
BASE_URL="${BASE_URL%/}"

curl_args=(--silent --show-error --max-time 30)
if [[ -n "${BYPASS:-}" ]]; then
  curl_args+=(--header "x-vercel-protection-bypass: ${BYPASS}")
fi

failures=0
body_file="$(mktemp)"
trap 'rm -f "$body_file"' EXIT

check_status() {
  local label="$1" expected="$2" actual="$3"
  if [[ "$actual" == "$expected" ]]; then
    echo "PASS  $label -> $actual"
  else
    echo "FAIL  $label -> $actual (expected $expected)"
    failures=$((failures + 1))
  fi
}

get_status() {
  curl "${curl_args[@]}" --output /dev/null --write-out '%{http_code}' "$BASE_URL$1"
}

echo "== Route checks against $BASE_URL"
root_response="$(curl "${curl_args[@]}" --output /dev/null --write-out '%{http_code}\n%{redirect_url}' "$BASE_URL/")"
root_status="${root_response%%$'\n'*}"
root_location="${root_response#*$'\n'}"
check_status "GET /" 307 "$root_status"
check_status "GET / redirect destination" "$BASE_URL/about" "$root_location"
for path in /about /work /blog /contact /robots.txt /sitemap.xml; do
  check_status "GET $path" 200 "$(get_status "$path")"
done
check_status "GET /smoke-test-missing-route" 404 "$(get_status /smoke-test-missing-route)"

payload='{"name":"Preview Smoke Test","email":"smoke-test@example.com","message":"Automated Preview smoke test submission."}'

post_contact() {
  local forwarded_for="${1:-}"
  local extra=()
  if [[ -n "$forwarded_for" ]]; then
    extra=(--header "x-forwarded-for: ${forwarded_for}")
  fi
  curl "${curl_args[@]}" ${extra[@]+"${extra[@]}"} \
    --output "$body_file" --write-out '%{http_code}' \
    --request POST --header 'content-type: application/json' \
    --data "$payload" "$BASE_URL/api/contact"
}

echo "== Contact submissions"
status="$(post_contact)"
check_status "POST /api/contact #1" 200 "$status"
if ! grep -q '"dryRun":true' "$body_file"; then
  echo "FAIL  response did not report dryRun; aborting to avoid sending email"
  echo "      body: $(cat "$body_file")"
  exit 1
fi

spoofed_ips=(198.51.100.11 198.51.100.12 198.51.100.13 198.51.100.14 198.51.100.15)
for i in "${!spoofed_ips[@]}"; do
  n=$((i + 2))
  status="$(post_contact "${spoofed_ips[$i]}")"
  if (( n < 6 )); then
    check_status "POST /api/contact #$n (xff ${spoofed_ips[$i]})" 200 "$status"
  else
    check_status "POST /api/contact #$n (xff ${spoofed_ips[$i]})" 429 "$status"
  fi
done

if (( failures > 0 )); then
  echo "== $failures check(s) failed"
  exit 1
fi
echo "== All checks passed"
