# syntax=docker/dockerfile:1
# Angular SSR (Express). Dokploy : type « Dockerfile », port 4000.
FROM node:24-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
# URL publique de l'API Laravel, figée dans le bundle navigateur.
ARG API_URL=https://andrivebackoffice.microsoftusergroupgabon.ga/api
RUN test -n "$API_URL" || (echo "Build arg API_URL obligatoire" && exit 1) \
    && sed -i "s#__API_URL__#${API_URL}#" src/environments/environment.prod.ts \
    && npm run build

FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production PORT=4000
# Anti-SSRF Angular : domaine(s) public(s) du front, séparés par des virgules (à définir dans Dokploy).
# Derrière Traefik, on fait confiance aux en-têtes X-Forwarded-*.
ENV NG_ALLOWED_HOSTS=localhost,andrive.microsoftusergroupgabon.ga NG_TRUST_PROXY_HEADERS=x-forwarded-host,x-forwarded-proto
# Le bundle SSR embarque ses dépendances : seul dist/ est nécessaire.
COPY --from=build --chown=node:node /app/dist ./dist
USER node
EXPOSE 4000
HEALTHCHECK --interval=15s --timeout=5s --start-period=20s --retries=5 \
  CMD node -e "fetch('http://localhost:4000/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "dist/digitalisation-pool-chauffeur/server/server.mjs"]
