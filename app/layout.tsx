import type { Metadata } from "next";
import { IBM_Plex_Mono, Instrument_Sans, Inter } from "next/font/google";
import "./globals.css";
import { ModeProvider } from "@/components/ModeContext";
import MotionShell from "@/components/MotionShell";
import TopBar from "@/components/TopBar";
import Starfield from "@/components/Starfield";
import { buildJsonLdObject, profile } from "@/data/profile";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} | Founder, Compact Intelligence`,
    template: `%s | ${profile.name}`,
  },
  description: profile.summary,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: profile.siteUrl,
    title: `${profile.name} | Founder, Compact Intelligence`,
    description: profile.summary,
    siteName: profile.name,
    images: [{ url: "/images/hero-cosmos.webp", width: 1600, height: 900 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | Founder, Compact Intelligence`,
    description: profile.summary,
    creator: "@varun_daiya_",
    images: ["/images/hero-cosmos.webp"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildJsonLdObject();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <Starfield />
        <MotionShell>
          <ModeProvider>
            <TopBar />
            {children}
          </ModeProvider>
        </MotionShell>
      </body>
    </html>
  );
}
