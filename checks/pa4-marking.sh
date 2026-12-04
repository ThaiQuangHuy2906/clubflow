#!/usr/bin/env bash
set -euo pipefail

repository=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd -P)
run_name="clubflow-pa4-${GITHUB_RUN_ID:-$$}-${GITHUB_RUN_ATTEMPT:-1}"
network="${run_name}-offline"
database="${run_name}-database"
database_password=$(openssl rand -hex 24)
signing_secret=$(openssl rand -hex 32)
if [[ ${GITHUB_ACTIONS:-} == true ]]; then
  printf '::add-mask::%s\n' "$database_password" "$signing_secret"
fi

cleanup() {
  docker rm -f "$database" >/dev/null 2>&1 || true
  docker network rm "$network" >/dev/null 2>&1 || true
}
trap cleanup EXIT

docker pull node:22-slim
docker pull postgres:17
docker run --rm --mount "type=bind,src=$repository/server,dst=/clubflow/server" \
  --workdir /clubflow/server node:22-slim npm ci --ignore-scripts

docker network create --internal "$network" >/dev/null
test "$(docker network inspect --format '{{.Internal}}' "$network")" = true
docker run --detach --name "$database" --network "$network" --network-alias database \
  --env "POSTGRES_PASSWORD=$database_password" --env POSTGRES_DB=pa4_tests postgres:17 >/dev/null

for attempt in $(seq 1 30); do
  if docker exec "$database" pg_isready -h 127.0.0.1 -U postgres -d pa4_tests >/dev/null; then
    break
  fi
  sleep 1
done
docker exec "$database" pg_isready -h 127.0.0.1 -U postgres -d pa4_tests
docker exec "$database" psql -v ON_ERROR_STOP=1 -U postgres -d pa4_tests \
  -c 'CREATE DATABASE pa4_seed' -c "SELECT current_setting('server_version') AS postgres_version"

mkdir -p "$repository/server/uploads"
docker run --rm -i --init --cpus 1 --memory 1g --memory-swap 1g --pids-limit 256 \
  --network "$network" --tmpfs /clubflow/server/uploads:rw,size=96m \
  --mount "type=bind,src=$repository,dst=/clubflow,readonly" \
  --workdir /clubflow/server --env "JWT_SECRET=$signing_secret" \
  --env "DATABASE_URL=postgresql://postgres:$database_password@database:5432/pa4_tests" \
  --env "PA4_SEED_URL=postgresql://postgres:$database_password@database:5432/pa4_seed" \
  --env UPLOAD_DIR=/clubflow/server/uploads/marking --env PORT=3001 \
  --env APP_TODAY=2026-11-16T08:00:00+07:00 --env DEMO_ENABLED=true node:22-slim sh -eu <<'MARKING'
node --version
timeout 300 npm test
export DATABASE_URL="$PA4_SEED_URL"
timeout 30 npm run seed
timeout 30 npm run seed
npm start &
server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
node --input-type=module <<'SMOKE'
import assert from 'node:assert/strict';
import { setTimeout } from 'node:timers/promises';

const started = performance.now();
while (true) {
  let response;
  try {
    response = await fetch('http://127.0.0.1:3001/api/campaign', { signal: AbortSignal.timeout(1_000) });
  } catch {
    assert.ok(performance.now() - started < 29_000, 'The marking server did not start within 30 seconds');
    await setTimeout(100);
    continue;
  }
  assert.equal(response.status, 200);
  assert.equal((await response.json()).campaign.id, 'CF-2026-01');
  console.log(`Offline marking seed and public HTTP control ready in ${Math.round(performance.now() - started)} ms.`);
  break;
}
SMOKE
MARKING
