import type { Metadata } from "next";
import BoardShell from "@/components/board/BoardShell";
import { BoardNoticeList } from "@/components/board/BoardWidgets";
import { notices } from "@/data/board";

export const metadata: Metadata = {
  title: "공지사항 | 고객게시판 | 디알",
  description: "디알 건축자재의 배송, 주문 및 서비스 공지사항을 확인하세요.",
};

export default function NoticesPage() {
  return (
    <BoardShell
      title="공지사항"
      description="주문과 배송에 필요한 안내를 확인해 주세요."
      activeHref="/board/notices"
    >
      <BoardNoticeList items={notices} />
    </BoardShell>
  );
}
