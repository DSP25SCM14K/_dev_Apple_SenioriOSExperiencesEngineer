import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dev Kumar — iOS Experience Engineer",
  description: "Production mobile experiences where SwiftUI craft, UIKit depth, reliable state, and thoughtful intelligence work together.",
  metadataBase: new URL("https://dsp25scm14k.github.io/_dev_Apple_SenioriOSExperiencesEngineer/"),
  openGraph: { title: "Dev Kumar — iOS Experience Engineer", description: "Technology fades. The feeling remains.", images: ["og.png"] },
  icons: { icon: "favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#090a0d", colorScheme: "dark" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body className={`${sans.variable} ${mono.variable}`}>{children}</body></html>; }
