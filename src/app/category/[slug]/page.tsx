import Link from "next/link";
import { notFound } from "next/navigation";
import CategoryFilterTabs from "@/components/CategoryFilterTabs";
import CategorySortSelect from "@/components/CategorySortSelect";
import SiteHeader from "@/components/SiteHeader";
import {
  categories,
  categoryNavigation,
  getCategoryFilterOptions,
} from "@/data/categories";
import { products, type Product } from "@/data/products";
import { siteConfig } from "@/config/site";

type SortOrder = "newest";
type GroupKey = string;
type GroupFilterState = Record<GroupKey, string>;
type SearchParams = Record<string, string | string[] | undefined>;

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchParams>;
};

function listingHref(
  slug: string,
  groupFilters: GroupFilterState,
  selectedGroups: GroupKey[],
  sort: SortOrder,
  nextGroup?: GroupKey,
  nextFilter?: string,
  standaloneFilter?: string,
) {
  const params = new URLSearchParams();
  const groups = new Set(selectedGroups);
  const toggleOff =
    nextGroup !== undefined &&
    selectedGroups.includes(nextGroup) &&
    groupFilters[nextGroup] === (nextFilter ?? "");
  if (nextGroup) {
    if (toggleOff) groups.delete(nextGroup);
    else groups.add(nextGroup);
  }
  groups.forEach((groupKey) => {
    params.set(
      `filters[${groupKey}]`,
      groupKey === nextGroup ? nextFilter ?? "" : groupFilters[groupKey] ?? "",
    );
  });
  if (standaloneFilter) params.set("filter", standaloneFilter);
  if (sort !== "newest") params.set("sort", sort);
  const query = params.toString();
  return query ? `/category/${slug}?${query}` : `/category/${slug}`;
}

function isSortOrder(value: string): value is SortOrder {
  return value === "newest";
}

function groupProductsBySubgroup(items: Product[]) {
  const groups = new Map<string, Product[]>();
  items.forEach((product) => {
    const subgroup = product.subGroup ?? product.detail;
    groups.set(subgroup, [...(groups.get(subgroup) ?? []), product]);
  });
  return Array.from(groups.entries()).map(([name, products]) => ({
    name,
    products,
  }));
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
  const filterGroups = navigationCategory.filterGroups ?? [];
  const groupFilters: GroupFilterState = Object.fromEntries(
    filterGroups.map((filterGroup) => [filterGroup.slug, ""]),
  );
  const selectedGroups = new Set<GroupKey>();

  filterGroups.forEach((filterGroup) => {
    const requestedGroupFilter = query[`filters[${filterGroup.slug}]`];
    if (
      typeof requestedGroupFilter === "string" &&
      filterGroup.options.some(
        (option) => option.slug === requestedGroupFilter,
      )
    ) {
      groupFilters[filterGroup.slug] = requestedGroupFilter;
      selectedGroups.add(filterGroup.slug);
    }
  });

  if (selectedGroups.size === 0) {
    const requestedGroup = typeof query.group === "string" ? query.group : "";
    const legacyGroup =
      filterGroups.find((filterGroup) => filterGroup.slug === requestedGroup) ??
      filterGroups.find((filterGroup) =>
        filterGroup.options.some(
          (option) => option.slug && option.slug === requestedFilter,
        ),
      ) ??
      filterGroups.find(
        (filterGroup) => filterGroup.slug === requestedFilter,
      );
    if (legacyGroup) {
      const legacyFilter =
        legacyGroup.slug === requestedFilter
          ? ""
          : legacyGroup.options.some(
                (option) => option.slug === requestedFilter,
              )
            ? requestedFilter
            : "";
      groupFilters[legacyGroup.slug] = legacyFilter;
      selectedGroups.add(legacyGroup.slug);
    }
  }

  const selectedGroupKeys = Array.from(selectedGroups);
  const filter = filterOptions.some((option) => option.slug === requestedFilter)
    ? requestedFilter
    : "";
  const requestedSort = typeof query.sort === "string" ? query.sort : "";
  const sort: SortOrder = isSortOrder(requestedSort)
    ? requestedSort
    : "newest";
  const categoryFilterTabs = filterGroups.map((filterGroup) => ({
    key: filterGroup.slug,
    label: filterGroup.name,
    href: listingHref(
      slug,
      groupFilters,
      selectedGroupKeys,
      sort,
      filterGroup.slug,
      "",
    ),
    isActive: selectedGroups.has(filterGroup.slug),
    options: filterGroup.showOnlyAll
      ? []
      : filterGroup.options
          .filter((option) => option.slug)
          .map((option) => ({
            label: option.name,
            href: listingHref(
              slug,
              groupFilters,
              selectedGroupKeys,
              sort,
              filterGroup.slug,
              option.slug,
            ),
            isActive:
              selectedGroups.has(filterGroup.slug) &&
              groupFilters[filterGroup.slug] === option.slug,
          })),
  }));
  function productMatchesGroup(
    product: Product,
    filterGroup: (typeof filterGroups)[number],
  ) {
    const groupFilterSlugs = [
      filterGroup.slug,
      ...filterGroup.options.map((option) => option.slug),
    ].filter(Boolean);
    return groupFilterSlugs.some((filterSlug) =>
      product.filterSlugs.includes(filterSlug),
    );
  }

  const isSectionedCategory = [
    "wood-diy",
    "plywood-board",
    "timber-stair",
  ].includes(slug);
  const listingSections = isSectionedCategory
    ? filterGroups.map((filterGroup) => ({
        filterGroup,
        products: products
          .filter(
            (product) =>
              product.categorySlug === slug &&
              productMatchesGroup(product, filterGroup) &&
              (!selectedGroups.has(filterGroup.slug) ||
                !groupFilters[filterGroup.slug] ||
                product.filterSlugs.includes(groupFilters[filterGroup.slug])),
          )
          .sort((first, second) =>
            second.createdAt.localeCompare(first.createdAt),
          ),
      }))
    : [];
  const listingProducts = isSectionedCategory
    ? listingSections.flatMap((section) => section.products)
    : products
        .filter(
          (product) =>
            product.categorySlug === slug &&
            (selectedGroupKeys.length === 0
              ? !filter || product.filterSlugs.includes(filter)
              : selectedGroupKeys.some((groupKey) => {
                  const filterGroup = filterGroups.find(
                    (candidate) => candidate.slug === groupKey,
                  );
                  const selectedFilter = groupFilters[groupKey];
                  return Boolean(
                    filterGroup &&
                      productMatchesGroup(product, filterGroup) &&
                      (!selectedFilter ||
                        product.filterSlugs.includes(selectedFilter)),
                  );
                })),
        )
        .sort((first, second) =>
          second.createdAt.localeCompare(first.createdAt),
        );
  const categoryProductCount = products.filter(
    (product) => product.categorySlug === slug,
  ).length;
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
              총{" "}
              <strong>
                {products.filter((product) => product.categorySlug === slug).length}
              </strong>
              개의 상품이 있습니다.
            </p>
          )}
        </header>

        {navigationCategory.filterGroups ? (
          <CategoryFilterTabs tabs={categoryFilterTabs} />
        ) : (
          <nav className="category-filter-chips" aria-label="세부 카테고리 필터">
            {filterOptions.map((option) => (
              <Link
                className={filter === option.slug ? "is-active" : ""}
                href={listingHref(
                  slug,
                  groupFilters,
                  selectedGroupKeys,
                  sort,
                  undefined,
                  undefined,
                  option.slug,
                )}
                key={option.slug || "all"}
                aria-current={filter === option.slug ? "page" : undefined}
              >
                {option.name}
              </Link>
            ))}
          </nav>
        )}

        <div className="category-listing-toolbar">
          <p>
            <strong>{listingProducts.length}</strong> items
            {selectedGroupKeys.map((groupKey) => {
              const filterGroup = filterGroups.find(
                (candidate) => candidate.slug === groupKey,
              );
              const selectedFilter = filterGroup?.options.find(
                (option) => option.slug === groupFilters[groupKey],
              );
              return filterGroup ? (
                <span key={groupKey}>
                  {" "}
                  · {filterGroup.name}
                  {selectedFilter?.slug ? ` · ${selectedFilter.name}` : ""}
                </span>
              ) : null;
            })}
          </p>
          <CategorySortSelect
            value={sort}
            groupFilters={groupFilters}
            selectedGroups={selectedGroupKeys}
          />
        </div>

        {isSectionedCategory ? (
          <div className="category-product-sections">
            {listingSections.map(({ filterGroup, products: sectionProducts }, index) => (
              <section
                className="category-product-section"
                key={filterGroup.slug}
              >
                <h2>
                  {index + 1}. {filterGroup.name}
                </h2>
                {slug === "wood-diy"
                  ? groupProductsBySubgroup(sectionProducts).map(
                      ({ name, products: subgroupProducts }) => (
                        <div
                          className="category-product-subgroup"
                          key={name}
                        >
                          {name !== filterGroup.name && <h3>{name}</h3>}
                          <div className="category-subcategory-grid">
                            {subgroupProducts.map((product) => (
                              <Link
                                className="category-subcategory-card"
                                href={`/products/${product.slug}`}
                                key={product.id}
                              >
                                <span
                                  className="category-subcategory-image"
                                  role="img"
                                  aria-label={product.name}
                                  style={{
                                    backgroundImage: `url("${product.image || category.image}")`,
                                  }}
                                />
                                <span className="category-subcategory-card-copy">
                                  {product.sizeGroup && (
                                    <span className="category-subcategory-tag">
                                      {product.sizeGroup}
                                    </span>
                                  )}
                                  <strong>{product.name}</strong>
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      ),
                    )
                  : (
                    <div className="category-subcategory-grid">
                      {sectionProducts.map((product) => (
                        <Link
                          className="category-subcategory-card"
                          href={`/products/${product.slug}`}
                          key={product.id}
                        >
                          <span
                            className="category-subcategory-image"
                            role="img"
                            aria-label={product.name}
                            style={{
                              backgroundImage: `url("${product.image || category.image}")`,
                            }}
                          />
                          <strong>{product.name}</strong>
                        </Link>
                      ))}
                    </div>
                  )}
              </section>
            ))}
          </div>
        ) : listingProducts.length > 0 ? (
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
                </div>
              </Link>
            ))}
          </div>
        ) : categoryProductCount === 0 ? (
          <div className="category-empty-state">
            <strong>등록된 상품이 없습니다.</strong>
            <p>상품을 준비 중입니다. 조금만 기다려 주세요.</p>
          </div>
        ) : (
          <div className="category-empty-state">
            <strong>조건에 맞는 상품이 없습니다.</strong>
            <p>다른 필터를 선택하거나 전체 상품을 확인해 주세요.</p>
            <Link
              href={listingHref(
                slug,
                groupFilters,
                selectedGroupKeys,
                sort,
                selectedGroupKeys[selectedGroupKeys.length - 1],
                "",
              )}
            >
              전체 상품 보기
            </Link>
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
