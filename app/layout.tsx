import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agenda Aviva · Comunidade Cristã Aviva",
  description: "Agenda Aviva: o aplicativo oficial de agenda da Comunidade Cristã Aviva, com cultos, eventos, avisos e escalas da igreja.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/favicon.png", apple: "/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: "Aviva", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#E4731D",
  width: "device-width",
  initialScale: 1,
};

// Verificação do domínio no Google Search Console (é um código público, aparece no HTML).
// Pode ser trocado pela variável GOOGLE_SITE_VERIFICATION na Vercel.
const GOOGLE_VERIFICATION = process.env.GOOGLE_SITE_VERIFICATION || "M4fQ_SWx-t5UGq1jD92ryu1MCKOUw1B0_1J15MotP0";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta name="google-site-verification" content={GOOGLE_VERIFICATION} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=Caveat:wght@600&family=Montserrat:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-dvh font-sans antialiased">{children}</body>
    </html>
  );
}
