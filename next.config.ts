import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Bundle mínimo e autocontido — a mesma t3.micro roda também o backend
  // Java e o painel de gestão.
  // Na Vercel o standalone quebra o build (next-server.js.nft.json ausente).
  output: process.env.VERCEL ? undefined : "standalone",
  // HSTS: o navegador passa a usar sempre HTTPS neste domínio.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "Strict-Transport-Security", value: "max-age=31536000" }],
      },
    ];
  },
};

export default nextConfig;
