#!/bin/sh
set -eu

/check-env.sh

mkdir -p \
  /tmp/client_temp \
  /tmp/proxy_temp \
  /tmp/fastcgi_temp \
  /tmp/uwsgi_temp \
  /tmp/scgi_temp \
  /etc/nginx/conf.d

envsubst '${BACKEND_UPSTREAM}' \
  < /etc/nginx/templates/default.conf.template \
  > /etc/nginx/conf.d/default.conf

exec "$@"
