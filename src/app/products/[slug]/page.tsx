import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import BuilderOrder from "@/components/BuilderOrder";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { siteConfig } from "@/config/site";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return { title: "상품을 찾을 수 없습니다 | 디알" };

  return {
    title: `${product.name} | 디알 건축자재`,
    description: product.summary,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const category = categories.find(
    (item) => item.slug === product.categorySlug,
  );

  return (
    <main>
      <SiteHeader />
      <section className="product-detail-page page-shell">
        <nav className="category-breadcrumb" aria-label="브레드크럼">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/category/${product.categorySlug}`}>
            {category?.name ?? product.categoryName}
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="product-detail-hero">
          <div
            className="product-detail-image"
            role="img"
            aria-label={product.name}
            style={{
              backgroundImage: `url("${product.image || category?.image || ""}")`,
            }}
          />
          <div className="product-detail-summary">
            <p className="eyebrow">{product.categoryName}</p>
            <h1>{product.name}</h1>
            <p className="product-detail-spec">
              {[
                product.categoryName,
                product.subcategoryName,
                product.subGroup !== product.subcategoryName
                  ? product.subGroup
                  : undefined,
              ]
                .filter(Boolean)
                .join(" > ")}
            </p>
            <p className="product-detail-description">{product.summary}</p>
            <BuilderOrder initialProductSlug={product.slug} />
            <div className="product-detail-actions">
              <Link href="/board?category=estimate">견적 문의</Link>
              <a href={siteConfig.contact.quickConsultPhoneHref}>빠른 상담</a>
            </div>
          </div>
        </div>

        <section className="product-detail-section">
          <h2>제품정보</h2>
          <dl className="product-spec-table">
            {product.specs.map((spec) => (
              <div key={spec.label}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="product-detail-section product-notes">
          <h2>배송·구매 유의사항</h2>
          <ul>
            {product.purchaseNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
      </section>
    </main>
  );
}
