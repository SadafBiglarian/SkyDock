import "@/app/globals.css";
import type { Metadata } from "next";
import { vazir } from "./fonts";
import ClientWrapper from "@/components/core/ClientWrapper";

export const metadata: Metadata = {
  title: "SkyDock",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${vazir.variable} font-vazir `}>
        <ClientWrapper>
          {children}
          <div id="portal-root"></div>
        </ClientWrapper>
      </body>
    </html>
  );
}
