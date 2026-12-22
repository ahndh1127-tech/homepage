"use client";

import Link from "next/link";
import { useState } from "react";
import { categoryNavigation } from "@/data/categories";

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="3.6" />
      <path d="M4.8 20c.5-3.4 3.3-5.3 7.2-5.3s6.7 1.9 7.2 5.3" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 4h2l2.1 11.1a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.5L21 8H6" />
      <circle cx="9.5" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function categoryHref(categorySlug: string, filterSlug?: string) {
  const query =
    filterSlug && filterSlug !== "all"
      ? `?filter=${encodeURIComponent(filterSlug)}`
      : "";
  return `/category/${categorySlug}${query}`;
}

export default function SiteHeader() {
  const [activeCategorySlug, setActiveCategorySlug] = useState<string | null>(
    null,
  );
  const [activeItemSlug, setActiveItemSlug] = useState<string | null>(null);
  const activeCategory = categoryNavigation.find(
    (category) => category.slug === activeCategorySlug,
  );
  const activeItem = activeCategory?.items.find(
    (item) => item.slug === activeItemSlug,
  );
  const tertiaryItems =
    activeCategory && activeItem?.slug === "all"
      ? activeCategory.items.filter((item) => item.slug !== "all")
      : (activeItem?.children ?? []);

  function openCategory(slug: string) {
    const category = categoryNavigation.find((item) => item.slug === slug);
    setActiveCategorySlug(slug);
    setActiveItemSlug(
      category?.items.find((item) => item.slug !== "all")?.slug ?? "all",
    );
  }

  return (
    <>
      <div className="top-banner">
        <span>대량 구매 시 맞춤 견적 안내</span>
        <Link href="/#quote">
          지금 문의하기 <ArrowIcon />
        </Link>
      </div>

      <header className="site-header">
        <div className="header-main page-shell">
          <Link className="brand" href="/" aria-label="디알 홈">
            <span className="brand-mark">DR</span>
            <span className="brand-name">
              <strong>(주)디알</strong>
              <small>건축 · 목조주택 자재 전문몰</small>
            </span>
          </Link>

          <form className="search-form" role="search">
            <label className="sr-only" htmlFor="site-search">
              찾으시는 자재를 검색하세요
            </label>
            <input
              id="site-search"
              type="search"
              placeholder="찾으시는 자재를 검색하세요"
            />
            <button type="submit" aria-label="검색">
              <SearchIcon />
            </button>
          </form>

          <div className="header-tools">
            <Link href="/#brand-story">브랜드</Link>
            <Link href="/#support">고객지원</Link>
            <button className="icon-button mobile-search" aria-label="검색">
              <SearchIcon />
            </button>
            <Link className="tool-icon" href="/#account" aria-label="마이페이지">
              <UserIcon />
              <span>마이페이지</span>
            </Link>
            <Link className="tool-icon cart-tool" href="/#cart" aria-label="장바구니">
              <CartIcon />
              <span>장바구니</span>
              <b>0</b>
            </Link>
          </div>
        </div>

        <nav
          className="primary-nav"
          aria-label="주요 카테고리"
          onMouseLeave={() => setActiveCategorySlug(null)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setActiveCategorySlug(null);
          }}
        >
          <div className="page-shell nav-inner">
            <Link
              className="all-category"
              href="/category/wood-diy"
              onMouseEnter={() => openCategory("wood-diy")}
              onFocus={() => openCategory("wood-diy")}
            >
              <MenuIcon />
              <span>전체 카테고리</span>
            </Link>
            <div className="nav-links">
              {categoryNavigation.map((category) => (
                <Link
                  className={
                    activeCategorySlug === category.slug ? "is-active" : ""
                  }
                  href={categoryHref(category.slug)}
                  key={category.slug}
                  onMouseEnter={() => openCategory(category.slug)}
                  onFocus={() => openCategory(category.slug)}
                  aria-haspopup="true"
                  aria-expanded={activeCategorySlug === category.slug}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          {activeCategory && (
            <div
              className="mega-menu-panel"
              onMouseEnter={() => setActiveCategorySlug(activeCategory.slug)}
            >
              <div className="page-shell mega-menu-content">
                <div className="mega-menu-heading">
                  <span>카테고리</span>
                  <strong>{activeCategory.name}</strong>
                  <Link href={categoryHref(activeCategory.slug)}>
                    전체 상품 보기 <ArrowIcon />
                  </Link>
                </div>
                <div className="mega-menu-column">
                  <p>세부 카테고리</p>
                  <div className="mega-menu-links">
                    {activeCategory.items.map((item) => (
                      <Link
                        className={
                          activeItem?.slug === item.slug ? "is-active" : ""
                        }
                        href={categoryHref(activeCategory.slug, item.slug)}
                        key={item.slug}
                        onMouseEnter={() => setActiveItemSlug(item.slug)}
                        onFocus={() => setActiveItemSlug(item.slug)}
                      >
                        {item.name}
                        <span aria-hidden="true">›</span>
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="mega-menu-column mega-menu-tertiary">
                  <p>{activeItem?.name ?? "세부 상품"}</p>
                  <div className="mega-menu-links">
                    {tertiaryItems.length > 0 ? (
                      tertiaryItems.map((item) => (
                        <Link
                          href={categoryHref(activeCategory.slug, item.slug)}
                          key={item.slug}
                        >
                          {item.name}
                          <span aria-hidden="true">↗</span>
                        </Link>
                      ))
                    ) : (
                      <span className="mega-menu-empty">
                        해당 카테고리의 상품을 확인해 보세요.
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </nav>
      </header>
    </>
  );
}
