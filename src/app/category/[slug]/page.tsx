import Link from "next/link";
import { notFound } from "next/navigation";
import CategorySortSelect from "@/components/CategorySortSelect";
import SiteHeader from "@/components/SiteHeader";
import {
  categories,
  categoryNavigation,
  getCategoryFilterOptions,
} from "@/data/categories";
import { formatPrice, products } from "@/data/products";
import { siteConfig } from "@/config/site";

type SortOrder = "newest" | "price-asc" | "price-desc";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    filter?: string | string[];
    sort?: string | string[];
  }>;
};

function listingHref(slug: string, filter: string, sort: SortOrder) {
  const params = new URLSearchParams();
  if (filter) params.set("filter", filter);
  if (sort !== "newest") params.set("sort", sort);
  const query = params.toString();
  return query ? `/category/${slug}?${query}` : `/category/${slug}`;
}

function isSortOrder(value: string): value is SortOrder {
  return value === "newest" || value === "price-asc" || value === "price-desc";
}

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const category = categories.find((item) => item.slug === slug);
  const navigationCategory = categoryNavigation.find(
    (item) => item.slug === slug,
  );

  if (!category || !navigationCategory) notFound();

  const filterOptions = getCategoryFilterOptions(navigationCategory);
  const requestedFilter =
    typeof query.filter === "string" ? query.filter : "";
  const filter = filterOptions.some((option) => option.slug === requestedFilter)
    ? requestedFilter
    : "";
  const requestedSort = typeof query.sort === "string" ? query.sort : "";
  const sort: SortOrder = isSortOrder(requestedSort)
    ? requestedSort
    : "newest";
  const selectedFilter = filterOptions.find((option) => option.slug === filter);

  const listingProducts = products
    .filter(
      (product) =>
        product.categorySlug === slug &&
        (!filter || product.filterSlugs.includes(filter)),
    )
    .sort((first, second) => {
      if (sort === "price-asc") return first.price - second.price;
      if (sort === "price-desc") return second.price - first.price;
      return second.createdAt.localeCompare(first.createdAt);
    });

  return (
    <main>
      <SiteHeader />
      <section className="category-listing page-shell">
        <nav className="category-breadcrumb" aria-label="브레드크럼">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{category.name}</span>
        </nav>

        <header className="category-listing-heading">
          <div>
            <p className="eyebrow">DR MATERIALS</p>
            <h1>{category.name}</h1>
            <p>{category.description}</p>
          </div>
          {slug === "timber-stair" && (
            <p className="category-total-count">
              총 <strong>{listingProducts.length}</strong>개의 상품이 있습니다.
            </p>
          )}
        </header>

        {navigationCategory.filterGroups ? (
          <div className="category-filter-groups" aria-label="세부 카테고리 필터">
            {navigationCategory.filterGroups.map((group) => (
              <nav className="category-filter-group" key={group.slug}>
                <span>{group.name}</span>
                <div className="category-filter-chips">
                  {group.options.map((option) => (
                    <Link
                      className={filter === option.slug ? "is-active" : ""}
                      href={listingHref(slug, option.slug, sort)}
                      key={`${group.slug}-${option.slug || "all"}`}
                      aria-current={filter === option.slug ? "page" : undefined}
                    >
                      {option.name}
                    </Link>
                  ))}
                </div>
              </nav>
            ))}
          </div>
        ) : (
          <nav className="category-filter-chips" aria-label="세부 카테고리 필터">
            {filterOptions.map((option) => (
              <Link
                className={filter === option.slug ? "is-active" : ""}
                href={listingHref(slug, option.slug, sort)}
                key={option.slug || "all"}
                aria-current={filter === option.slug ? "page" : undefined}
              >
                {option.name}
              </Link>
            ))}
          </nav>
        )}

        {slug === "timber-stair" && (
          <nav className="timber-subcategory-grid" aria-label="집성목/계단재 세부 카테고리">
            {navigationCategory.items
              .filter((item) => item.slug !== "all")
              .map((item) => {
                const count = products.filter(
                  (product) =>
                    product.categorySlug === slug &&
                    product.filterSlugs.includes(item.slug),
                ).length;
                return (
                  <Link
                    className={filter === item.slug ? "is-active" : ""}
                    href={listingHref(slug, item.slug, sort)}
                    key={item.slug}
                    aria-current={filter === item.slug ? "page" : undefined}
                  >
                    <span>{item.name}</span>
                    <strong>{count}</strong>
                  </Link>
                );
              })}
          </nav>
        )}

        <div className="category-listing-toolbar">
          <p>
            <strong>{listingProducts.length}</strong> items
            {selectedFilter && selectedFilter.slug && (
              <span> · {selectedFilter.name}</span>
            )}
          </p>
          <CategorySortSelect value={sort} filter={filter} />
        </div>

        {listingProducts.length > 0 ? (
          <div className="category-product-grid">
            {listingProducts.map((product) => (
              <Link
                className="category-product-card"
                href={`/products/${product.slug}`}
                key={product.id}
              >
                <div
                  className="category-product-image"
                  role="img"
                  aria-label={product.name}
                  style={{ backgroundImage: `url("${product.image}")` }}
                >
                  {product.badge && (
                    <span className="product-badge">{product.badge}</span>
                  )}
                </div>
                <div className="category-product-info">
                  <h2>{product.name}</h2>
                  <p>{product.detail}</p>
                  <strong>
                    {formatPrice(product.price)}원
                    <span> / {product.unit}</span>
                  </strong>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="category-empty-state">
            <strong>조건에 맞는 상품이 없습니다.</strong>
            <p>다른 필터를 선택하거나 전체 상품을 확인해 주세요.</p>
            <Link href={listingHref(slug, "", sort)}>전체 상품 보기</Link>
          </div>
        )}
      </section>

      <footer className="site-footer">
        <div className="page-shell footer-inner">
          <Link className="footer-brand" href="/">
            <span className="brand-mark">DR</span>
            <strong>{siteConfig.company.name}</strong>
          </Link>
          <div className="footer-info">
            <p>
              {siteConfig.company.name}　 대표자 {siteConfig.company.representative}　
              사업자등록번호 {siteConfig.company.businessRegistrationNumber}
              <br />
              {siteConfig.company.address}
              <br />
              대표번호 {siteConfig.contact.mainPhone}　 빠른상담{" "}
              {siteConfig.contact.quickConsultPhone}
              <br />
              이메일{" "}
              <a href={`mailto:${siteConfig.contact.email}`}>
                {siteConfig.contact.email}
              </a>
            </p>
            <small>© 2026 DR. All rights reserved.</small>
          </div>
          <div className="footer-customer">
            <span>고객센터</span>
            <a className="footer-phone" href={siteConfig.contact.mainPhoneHref}>
              {siteConfig.contact.mainPhone}
            </a>
            <small>{siteConfig.operatingHours}</small>
          </div>
        </div>
      </footer>
    </main>
  );
}
