import type { Metadata } from "next";
import BoardShell from "@/components/board/BoardShell";
import { BoardRequestForm } from "@/components/board/BoardWidgets";

export const metadata: Metadata = {
  title: "각종서류신청 | 고객게시판 | 디알",
  description: "거래 및 제품 관련 서류 발급을 신청하세요.",
};

export default function DocumentsPage() {
  return (
    <BoardShell
      title="각종서류신청"
      description="필요한 서류 종류와 주문 정보를 입력해 주세요."
      activeHref="/board/documents"
    >
      <BoardRequestForm kind="documents" />
    </BoardShell>
  );
}
