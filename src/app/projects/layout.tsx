import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "현장사진 | 디알 건축자재",
  description:
    "도어, 몰딩, 목재 및 건축자재가 적용된 디알 건축 현장 사례를 확인하세요.",
};

export default function ProjectsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
