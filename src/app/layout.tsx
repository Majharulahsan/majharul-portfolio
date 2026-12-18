import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Majharul Ahsan | Aspiring SOC Analyst",
  description:
    "Portfolio of Majharul Ahsan — Aspiring SOC Analyst specializing in defensive security, network traffic analysis, and log analysis.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="dark h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
