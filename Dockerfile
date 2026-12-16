# Build do site com Node 26.15.0. A imagem final só tem nginx 1.30.9.
FROM node:26.15.0-alpine AS build

WORKDIR /app
RUN chown node:node /app
USER node

COPY --chown=node:node package.json package-lock.json ./
RUN npm ci

COPY --chown=node:node . .
RUN npm run build

FROM nginx:1.30.9-alpine-slim

COPY docker/nginx.conf /etc/nginx/nginx.conf
COPY docker/default.conf.template /etc/nginx/templates/default.conf.template
COPY scripts/check-env.sh /check-env.sh
COPY docker/entrypoint.sh /entrypoint.sh
COPY --from=build /app/dist /usr/share/nginx/html

RUN rm -f \
      /docker-entrypoint.d/10-listen-on-ipv6-by-default.sh \
      /docker-entrypoint.d/30-tune-worker-processes.sh \
      /etc/nginx/conf.d/default.conf \
    && chmod 755 /entrypoint.sh /check-env.sh \
    && chown -R 65532:65532 /usr/share/nginx/html \
    && find /usr/share/nginx/html -type d -exec chmod 755 {} \; \
    && find /usr/share/nginx/html -type f -exec chmod 644 {} \;

ENV FRONTEND_PORT=3000 \
    BACKEND_UPSTREAM=http://host.docker.internal:8080

EXPOSE 3000
USER 65532:65532
ENTRYPOINT ["/entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]
