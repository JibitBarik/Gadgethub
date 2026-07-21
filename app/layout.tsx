import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "GadgetHub", template: "%s | GadgetHub" },
  description: "Smart gadgets, electronics and innovative products at great prices."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
