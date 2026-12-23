import type { Metadata } from "next";
import BoardShell from "@/components/board/BoardShell";
import { BoardResourceList } from "@/components/board/BoardWidgets";
import { certificates } from "@/data/board";

export const metadata: Metadata = {
  title: "인증서·시험성적서 | 고객게시판 | 디알",
  description: "제품 관련 인증서 및 시험성적서 안내 자료를 확인하세요.",
};

export default function CertificatesPage() {
  return (
    <BoardShell
      title="인증서/시험성적서"
      description="제품명과 규격에 맞는 품질 자료 보유 여부를 확인해 드립니다."
      activeHref="/board/certificates"
    >
      <BoardResourceList resources={certificates} />
    </BoardShell>
  );
}
