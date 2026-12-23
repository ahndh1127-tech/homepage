import type { Metadata } from "next";
import BoardShell from "@/components/board/BoardShell";
import { BoardResourceList } from "@/components/board/BoardWidgets";
import { specifications } from "@/data/board";

export const metadata: Metadata = {
  title: "시방서출력 | 고객게시판 | 디알",
  description: "자재 시방서 샘플을 확인하고 인쇄하거나 다운로드하세요.",
};

export default function SpecificationsPage() {
  return (
    <BoardShell
      title="시방서출력"
      description="시방서 샘플을 검색하고 인쇄할 수 있습니다."
      activeHref="/board/specifications"
    >
      <BoardResourceList resources={specifications} printable />
    </BoardShell>
  );
}
