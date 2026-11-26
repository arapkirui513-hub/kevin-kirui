#!/usr/bin/env bash
# Deletes contact rate-limit keys from the Preview Upstash database so the
# smoke test starts from an empty limit. Only keys matching
# portfolio-contact* are touched (covers portfolio-contact: and
# portfolio-contact-fallback:). Never runs FLUSHDB.
#
# Required env: UPSTASH_PREVIEW_REST_URL, UPSTASH_PREVIEW_REST_TOKEN.
# Aborts without deleting if more than MAX_KEYS keys match, since a Preview
# limiter should never hold that many and a larger count suggests the
# wrong database is configured.
set -euo pipefail

MATCH_PATTERN="portfolio-contact*"
MAX_KEYS=1000
DEL_BATCH=100

if [[ -z "${UPSTASH_PREVIEW_REST_URL:-}" || -z "${UPSTASH_PREVIEW_REST_TOKEN:-}" ]]; then
  echo "UPSTASH_PREVIEW_REST_URL and UPSTASH_PREVIEW_REST_TOKEN must be set" >&2
  exit 1
fi

work_dir="$(mktemp -d)"
trap 'rm -rf "$work_dir"' EXIT
chmod 700 "$work_dir"

# Keep the token out of the process argument list.
header_file="$work_dir/headers"
printf 'authorization: Bearer %s\ncontent-type: application/json\n' \
  "$UPSTASH_PREVIEW_REST_TOKEN" > "$header_file"

response_file="$work_dir/response.json"

upstash() {
  local command_json="$1" status
  status="$(curl --silent --show-error --max-time 30 \
    --header "@$header_file" --request POST --data "$command_json" \
    --output "$response_file" --write-out '%{http_code}' \
    "$UPSTASH_PREVIEW_REST_URL")"
  if [[ "$status" != "200" ]] || jq -e 'has("error")' "$response_file" >/dev/null; then
    echo "Upstash command failed (HTTP $status): $(jq -r '.error // "no error message"' "$response_file" 2>/dev/null)" >&2
    exit 1
  fi
}

keys_file="$work_dir/keys"
: > "$keys_file"
cursor="0"
while :; do
  upstash "$(jq -cn --arg c "$cursor" --arg m "$MATCH_PATTERN" \
    '["SCAN", $c, "MATCH", $m, "COUNT", "100"]')"
  cursor="$(jq -r '.result[0] | tostring' "$response_file")"
  jq -r '.result[1][]' "$response_file" >> "$keys_file"
  sort -u -o "$keys_file" "$keys_file"
  if (( $(wc -l < "$keys_file") > MAX_KEYS )); then
    echo "Aborting: more than $MAX_KEYS keys match $MATCH_PATTERN; check that the Preview database is configured" >&2
    exit 1
  fi
  [[ "$cursor" == "0" ]] && break
done

total="$(wc -l < "$keys_file")"
if (( total == 0 )); then
  echo "No rate-limit keys to delete"
  exit 0
fi

deleted=0
while IFS= read -r batch; do
  upstash "$batch"
  deleted=$((deleted + $(jq -r '.result' "$response_file")))
done < <(jq -Rn --argjson n "$DEL_BATCH" \
  '[inputs] | range(0; length; $n) as $i | ["DEL"] + .[$i:$i+$n] | tojson' -r "$keys_file")

echo "Deleted $deleted of $total rate-limit key(s) matching $MATCH_PATTERN"
