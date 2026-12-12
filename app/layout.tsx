import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PitchLens — Sponsorship Intelligence",
  description: "Discover sponsorship signals, map brand relationships and find your next opportunity."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
