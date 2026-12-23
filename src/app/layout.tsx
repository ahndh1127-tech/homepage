import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "(주)디알 | 건축·목조주택 자재 전문몰",
  description:
    "좋은 자재의 기준, (주)디알. 목재부터 건축 부자재까지 한 곳에서 만나보세요.",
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
