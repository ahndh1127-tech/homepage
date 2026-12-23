import Link from "next/link";
import BoardShell from "@/components/board/BoardShell";

export default function BoardNotFound() {
  return (
    <BoardShell
      title="게시판을 찾을 수 없습니다"
      description="요청하신 게시판 주소가 없거나 이동되었습니다."
    >
      <div className="board-not-found">
        <p>게시판 메뉴에서 원하는 화면을 선택해 주세요.</p>
        <Link href="/board">고객게시판으로 이동</Link>
      </div>
    </BoardShell>
  );
}
