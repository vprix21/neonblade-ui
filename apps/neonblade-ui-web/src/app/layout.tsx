import type { Metadata } from "next";
import Script from "next/script";
import { Rajdhani, Orbitron } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NeonBlade UI",
  description: "Free and open-source futuristic React UI component library.",
  icons: {
    icon: "/neonblade_ui_logo_rounded.png",
    shortcut: "/neonblade_ui_logo_rounded.png",
    apple: "/neonblade_ui_logo_rounded.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${rajdhani.variable} ${orbitron.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <head>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=G-244SGNCKG8"
          strategy="beforeInteractive"
        />
        <Script id="google-tag" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <meta
          name="google-site-verification"
          content="QAD1AMG8SogfS8OcbMtSolJstIdF0EeBiDo6BSqqsHM"
        />
      </head>
      <body
        className="min-h-full flex flex-col bg-background text-foreground dark"
        suppressHydrationWarning
      >
        {children}

        <Analytics />
      </body>
    </html>
  );
}
