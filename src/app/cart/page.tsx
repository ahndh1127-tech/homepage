import type { Metadata } from "next";
import QuoteCartPage from "@/components/QuoteCartPage";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "견적함·장바구니 | 디알",
  description: "담아 둔 자재 규격과 수량을 확인합니다.",
};

export default function CartPage() {
  return (
    <main>
      <SiteHeader />
      <QuoteCartPage />
    </main>
  );
}
