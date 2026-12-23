import type { Metadata } from "next";
import Link from "next/link";
import BoardShell, { boardTabs } from "@/components/board/BoardShell";

export const metadata: Metadata = {
  title: "고객게시판 | 디알 건축자재",
  description: "공지, 견적, 서류 및 건축자재 관련 고객 게시판입니다.",
};

export default function BoardPage() {
  return (
    <BoardShell
      title="고객게시판"
      description="필요한 안내와 상담 메뉴를 선택해 주세요."
    >
      <div className="board-hub-grid">
        {boardTabs.map((tab) => (
          <Link className="board-hub-card" href={tab.href} key={tab.href}>
            <span>DR BOARD</span>
            <strong>{tab.label}</strong>
            <b aria-hidden="true">↗</b>
          </Link>
        ))}
      </div>
    </BoardShell>
  );
}
