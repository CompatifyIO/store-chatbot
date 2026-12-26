import type { Metadata } from "next";
import { store } from "@/lib/store";
import "./globals.css";

export const metadata: Metadata = {
  title: store.name,
  description: "Ask what works with your device before you buy.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
