import type { Metadata } from "next";
import BoardShell from "@/components/board/BoardShell";
import { BoardRequestForm } from "@/components/board/BoardWidgets";

export const metadata: Metadata = {
  title: "재단·제작·맞춤주문 | 고객게시판 | 디알",
  description: "목재 재단, 제작 및 맞춤주문 상담을 신청하세요.",
};

export default function CustomOrdersPage() {
  return (
    <BoardShell
      title="재단/제작/맞춤주문"
      description="원하시는 규격, 수량과 제작 내용을 작성해 주세요."
      activeHref="/board/custom-orders"
    >
      <BoardRequestForm kind="custom-order" />
    </BoardShell>
  );
}
