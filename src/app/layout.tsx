import type { ReactNode } from "react";
import type { Viewport } from "next";
import { defaultMetadata } from "@/lib/metadata";
import "./globals.css";

export const metadata = defaultMetadata;

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return children;
}
