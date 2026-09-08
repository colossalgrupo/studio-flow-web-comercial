import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Bundle mínimo e autocontido — a mesma t3.micro roda também o backend
  // Java e o painel de gestão.
  output: "standalone",
};

export default nextConfig;
