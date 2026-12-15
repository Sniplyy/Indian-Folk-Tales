import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { RealtimeRoot } from "@/components/RealtimeRoot";
import { FluidMotionProvider } from "@/components/FluidMotionProvider";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Indian Folk Talkies — Independent Film & Documentary Production House",
    template: "%s | Indian Folk Talkies",
  },
  description:
    "Mumbai-based independent film and documentary production house. Stories. People. Culture. Cinema. Feature films, documentaries, docuseries, advertising films & branded content.",
  keywords: [
    "Indian Folk Talkies",
    "Independent Film Production House Mumbai",
    "Documentary Filmmaking India",
    "Shailesh Yadav",
    "Advertising Films Mumbai",
    "Branded Content India",
    "Folk Culture Documentaries",
  ],
  openGraph: {
    title: "Indian Folk Talkies — Stories. People. Culture. Cinema.",
    description:
      "Independent Film & Documentary Production House based in Mumbai, Maharashtra, India.",
    type: "website",
    locale: "en_IN",
    siteName: "Indian Folk Talkies",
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
      className={`${fraunces.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#0b0a09] text-[#f7f4ee] antialiased">
        <FluidMotionProvider>
          <RealtimeRoot>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </RealtimeRoot>
        </FluidMotionProvider>
      </body>
    </html>
  );
}
