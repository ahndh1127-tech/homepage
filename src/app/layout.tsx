import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `${siteConfig.company.name} | 건축·목조주택 자재 전문몰`,
  description:
    `${siteConfig.heroCopy}. ${siteConfig.company.name}에서 목재부터 건축 부자재까지 만나보세요. ${siteConfig.company.address} · ${siteConfig.contact.email}`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <div className="main-layout">{children}</div>
      </body>
    </html>
  );
}
