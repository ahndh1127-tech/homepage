import type { Metadata } from "next";
import BoardShell from "@/components/board/BoardShell";
import { BoardRequestForm } from "@/components/board/BoardWidgets";

export const metadata: Metadata = {
  title: "견적문의 | 고객게시판 | 디알",
  description: "필요한 자재와 수량을 남기면 디알 담당자가 견적 상담을 안내합니다.",
};

export default function QuotesPage() {
  return (
    <BoardShell
      title="견적문의"
      description="자재명, 규격과 수량을 남겨주시면 확인 후 안내드리겠습니다."
      activeHref="/board/quotes"
    >
      <BoardRequestForm kind="quote" />
    </BoardShell>
  );
}
