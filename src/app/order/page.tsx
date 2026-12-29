import type { Metadata } from "next";
import BuilderOrder from "@/components/BuilderOrder";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "자재 규격 선택 | 디알",
  description: "상품 항목, 등급과 규격을 선택해 견적함에 담아 보세요.",
};

export default function OrderPage() {
  return (
    <main>
      <SiteHeader />
      <BuilderOrder />
    </main>
  );
}
