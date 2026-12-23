import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

const products = [
  ["목재·DIY 재단", "wood-diy-cutting"],
  ["합판/보드", "plywood-board"],
  ["집성판/계단재", "laminated-timber-stairs"],
  ["내장재", "interior-material"],
  ["외장재", "exterior-material"],
  ["옥상·지붕재", "roofing"],
  ["단열/기밀/방습", "insulation-moisture"],
  ["중문/도어", "doors"],
  ["창호", "windows"],
  ["공구/철물", "tools-hardware"],
  ["기타부자재", "other-materials"],
  ["특가상품", "special-price"],
];

export default function ProductsPage() {
  return (
    <main>
      <SiteHeader />
      <section className="category-listing page-shell">
        <nav className="category-breadcrumb" aria-label="브레드크럼">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">전체판매상품</span>
        </nav>
        <header className="category-listing-heading">
          <div>
            <p className="eyebrow">DR MATERIALS</p>
            <h1>전체판매상품</h1>
          </div>
        </header>
        <nav className="category-filter-chips" aria-label="상품 카테고리">
          {products.map(([label, slug]) => (
            <Link href={`/products?category=${slug}`} key={slug}>
              {label}
            </Link>
          ))}
        </nav>
      </section>
    </main>
  );
}
