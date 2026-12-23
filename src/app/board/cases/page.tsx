import type { Metadata } from "next";
import BoardShell from "@/components/board/BoardShell";
import { BoardCaseGallery } from "@/components/board/BoardWidgets";
import { cases } from "@/data/board";

export const metadata: Metadata = {
  title: "시공사례 | 고객게시판 | 디알",
  description: "목재, 도어, 내장재 등 디알 자재가 적용된 시공사례를 확인하세요.",
};

export default function CasesPage() {
  return (
    <BoardShell
      title="시공사례"
      description="자재가 공간에 적용된 현장 사례를 살펴보세요."
      activeHref="/board/cases"
    >
      <BoardCaseGallery items={cases} />
    </BoardShell>
  );
}
