#!/bin/sh
set -eu

frontend_port="${FRONTEND_PORT:-3000}"
backend_upstream="${BACKEND_UPSTREAM:-http://host.docker.internal:8080}"

if ! printf '%s\n' "$frontend_port" | grep -Eq '^[0-9]{1,5}$'; then
  echo "FRONTEND_PORT deve ser um número de porta." >&2
  exit 1
fi

if [ "$frontend_port" -lt 1 ] || [ "$frontend_port" -gt 65535 ]; then
  echo "FRONTEND_PORT está fora do intervalo 1-65535." >&2
  exit 1
fi

if ! printf '%s\n' "$backend_upstream" | grep -Eq '^http://(127\.0\.0\.1|localhost|host\.docker\.internal):[0-9]{1,5}$'; then
  echo "BACKEND_UPSTREAM deve ser http://127.0.0.1:PORTA, http://localhost:PORTA ou http://host.docker.internal:PORTA, sem caminho." >&2
  exit 1
fi

backend_port="${backend_upstream##*:}"

if [ "$backend_port" -lt 1 ] || [ "$backend_port" -gt 65535 ]; then
  echo "A porta do backend está fora do intervalo 1-65535." >&2
  exit 1
fi

if [ "$frontend_port" -eq "$backend_port" ] || [ "$frontend_port" -eq 5432 ] || [ "$frontend_port" -eq 8080 ]; then
  echo "FRONTEND_PORT=$frontend_port conflita com a API (8080), o PostgreSQL (5432) ou BACKEND_UPSTREAM." >&2
  exit 1
fi
