import type { Metadata } from "next";
import BoardShell from "@/components/board/BoardShell";
import { BoardResourceList } from "@/components/board/BoardWidgets";
import { estimationSheets } from "@/data/board";

export const metadata: Metadata = {
  title: "자재산출서식 | 고객게시판 | 디알",
  description: "건축자재 수량 산출에 활용할 수 있는 샘플 서식을 확인하고 내려받으세요.",
};

export default function EstimationSheetsPage() {
  return (
    <BoardShell
      title="자재산출서식"
      description="샘플 산출 양식과 발주 전 확인용 체크리스트입니다."
      activeHref="/board/estimation-sheets"
    >
      <BoardResourceList resources={estimationSheets} />
    </BoardShell>
  );
}
