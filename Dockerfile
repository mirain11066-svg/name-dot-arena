# Standalone save / online server (also serves the built game
# when dist/ is present). Works on Render / Fly.io / Koyeb /
# any Docker host.
FROM oven/bun:1
WORKDIR /app
COPY package.json ./
RUN bun install --production
COPY . .
RUN bun scripts/build-pages.mjs || true
ENV PORT=8787
EXPOSE 8787
CMD ["bun", "server-standalone/main.ts"]
