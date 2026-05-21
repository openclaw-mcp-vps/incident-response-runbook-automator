import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Incident Response Runbook Automator",
  description: "Turn incident alerts into automated response playbooks. Built for SRE teams, DevOps engineers, and on-call engineers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="94330ae4-5cdf-4a32-a376-23d18a7c288c"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
