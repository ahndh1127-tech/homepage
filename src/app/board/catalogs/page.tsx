import type { Metadata } from "next";
import BoardShell from "@/components/board/BoardShell";
import { BoardResourceList } from "@/components/board/BoardWidgets";
import { catalogs } from "@/data/board";

export const metadata: Metadata = {
  title: "카탈로그다운로드 | 고객게시판 | 디알",
  description: "디알 건축자재 카탈로그 안내 자료를 검색하고 내려받으세요.",
};

export default function CatalogsPage() {
  return (
    <BoardShell
      title="카탈로그다운로드"
      description="품목별 카탈로그 자료를 확인하고 다운로드하세요."
      activeHref="/board/catalogs"
    >
      <BoardResourceList resources={catalogs} />
    </BoardShell>
  );
}
