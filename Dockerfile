FROM oven/bun:latest
WORKDIR /usr/src/app

# Kopiujemy absolutnie wszystko
COPY ./dist ./dist
COPY ./node_modules ./node_modules
COPY package.json ./

# Wstrzykujemy własny, pancerny skrypt startowy dla Buna
RUN cat <<'EOF' > serve.js
import app from "./dist/server/server.js";
Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);
    // 1. Spróbuj zaserwować plik statyczny (CSS/JS/Obrazki) z folderu client
    const file = Bun.file("./dist/client" + url.pathname);
    if (await file.exists()) {
      return new Response(file);
    }
    // 2. Jeśli to nie plik, oddaj robotę do TanStack Start (SSR)
    return app.fetch(req);
  }
});
console.log("Nabla Marketplace z załadowanym CSS działa na porcie 3000!");
EOF

# Ustawienia środowiska
ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000

# Odpalamy nasz nowy skrypt
CMD ["bun", "serve.js"]