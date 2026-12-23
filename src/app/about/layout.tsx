import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "회사소개 | 디알 건축자재",
  description:
    "디알 건축자재는 도어, 몰딩, 목재, 공구 등 건축 자재의 합리적인 선택과 전문 상담을 제공합니다.",
};

export default function AboutLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
