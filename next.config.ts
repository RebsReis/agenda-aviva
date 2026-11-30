import type { NextConfig } from "next";

// Cabeçalhos de segurança aplicados a todas as páginas
const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Coloca <title> e <meta> sempre dentro do <head> (necessário para a
  // verificação do Google Search Console encontrar a tag google-site-verification)
  htmlLimitedBots: /.*/,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
