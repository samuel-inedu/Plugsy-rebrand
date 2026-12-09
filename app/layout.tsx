import type { Metadata, Viewport } from "next";
import { TabBar } from "@/components/app/tab-bar";
import { HideOnAuth } from "@/components/hide-on-auth";
import { AppShell } from "@/components/app/app-shell";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.plugsy.ng"),
  title: {
    default: "Plugsy | Sell digital products, show your work, get paid",
    template: "%s | Plugsy",
  },
  description:
    "Plugsy is one account for your digital store, your portfolio and your wallet. Protected checkout, naira payouts and up to 30% referral earnings. Smart, low cost and for all.",
  openGraph: {
    title: "Plugsy | Build. Sell. Get paid.",
    description: "One account for your digital store, your portfolio and your wallet.",
    url: "https://www.plugsy.ng",
    siteName: "Plugsy",
    locale: "en_NG",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fb" },
    { media: "(prefers-color-scheme: dark)", color: "#070b1a" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        {/* Decide before first paint whether the opening screen plays */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!sessionStorage.getItem("plugsy-opened")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-intro","")}catch(e){}`,
          }}
        />
      </head>
      <body>
        <Providers>
          <AppShell>{children}</AppShell>
          <HideOnAuth>
            <TabBar />
          </HideOnAuth>
        </Providers>
      </body>
    </html>
  );
}
