"use client";

import Link from "next/link";
import { useState } from "react";
import { categories } from "@/data/categories";
import { formatPrice, products } from "@/data/products";
import SiteHeader from "@/components/SiteHeader";
import { siteConfig } from "@/config/site";

const buyingGuides = [
  {
    number: "01",
    icon: "delivery",
    title: "택배출고 안내",
    highlight: "상품별 출고일을 확인해 주세요",
    description: "재고 및 상품 크기에 따라 출고 일정이 달라질 수 있습니다.",
  },
  {
    number: "02",
    icon: "fragile",
    title: "파손 안내",
    highlight: "수령 즉시 상품을 확인해 주세요",
    description: "파손·누락은 수령 후 사진과 함께 고객센터로 접수해 주세요.",
  },
  {
    number: "03",
    icon: "truck",
    title: "화물직배송 안내",
    highlight: "배송 가능 지역과 비용을 확인해 주세요",
    description: "지역 및 현장 여건에 따라 배송비가 추가될 수 있습니다.",
  },
  {
    number: "04",
    icon: "vat",
    title: "부가세 안내",
    highlight: "상품 금액은 부가세 별도입니다",
    description: "결제 및 세금계산서 발행 시 부가세가 포함됩니다.",
  },
  {
    number: "05",
    icon: "select",
    title: "선별출고 불가",
    highlight: "목재 특성상 무늬 선택은 어렵습니다",
    description: "천연 소재의 색상과 결은 상품마다 다를 수 있습니다.",
  },
  {
    number: "06",
    icon: "cut",
    title: "재단 서비스 안내",
    highlight: "재단 상품은 교환·반품이 어렵습니다",
    description: "주문 전 규격과 수량을 꼼꼼히 확인해 주세요.",
  },
];

function GuideIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    delivery: (
      <>
        <path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z" />
        <circle cx="7.5" cy="18" r="1.5" />
        <circle cx="17.5" cy="18" r="1.5" />
      </>
    ),
    fragile: (
      <>
        <path d="M12 3 21 20H3L12 3Z" />
        <path d="M12 9v5m0 3h.01" />
      </>
    ),
    truck: (
      <>
        <path d="M2 7h12v10H2zM14 10h4l4 4v3h-8z" />
        <circle cx="6" cy="18" r="1.5" />
        <circle cx="18" cy="18" r="1.5" />
      </>
    ),
    vat: (
      <>
        <path d="M5 3h14v18H5zM8 8h8M8 12h3m5 4-6-4m0 4 6-4" />
      </>
    ),
    select: (
      <>
        <path d="M4 5h16M4 12h16M4 19h16" />
        <path d="m8 3-2 2 2 2m8 3 2 2-2 2m-8 3-2 2 2 2" />
      </>
    ),
    cut: (
      <>
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="6" cy="18" r="2.5" />
        <path d="m8 8 12 10M8 16 20 6m-7 0h7v7" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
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

export default function Home() {
  const [showPopularWidget, setShowPopularWidget] = useState(true);

  return (
    <main>
      <SiteHeader />

      <section className="split-hero" aria-label="디알 건축자재 소개">
        <div className="split-hero-text">
          <p className="split-hero-badge">예림도어/몰딩 우수대리점</p>
          <h1>{siteConfig.heroCopy}</h1>
          <div className="split-hero-bottom">
            <p className="split-hero-products">
              도어 · 몰딩 · 인테리어 자재 · 목재 · 공구
            </p>
            <p className="split-hero-description">
              공간을 완성하는 문과 몰딩부터 건축 현장에 필요한 자재까지,
              믿을 수 있는 품질과 합리적인 상담을 제공합니다.
              전문가의 경험을 바탕으로 목적에 맞는 자재를 함께 선택합니다.
            </p>
          </div>
        </div>
      </section>

      <section className="section page-shell buying-guide-section" id="buying-guide">
        <div className="section-heading">
          <div>
            <p className="eyebrow">BEFORE YOU ORDER</p>
            <h2>구매 전 꼭 확인해 주세요</h2>
            <p className="section-subtitle">
              원활한 주문과 배송을 위해 아래 내용을 확인해 주세요.
            </p>
          </div>
        </div>
        <div className="buying-guide-grid">
          {buyingGuides.map((guide) => (
            <article className="buying-guide-card" key={guide.number}>
              <div className="guide-card-top">
                <span className="guide-icon">
                  <GuideIcon name={guide.icon} />
                </span>
                <span className="guide-number">{guide.number}</span>
              </div>
              <h3>{guide.title}</h3>
              <strong>{guide.highlight}</strong>
              <p>{guide.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-shell contact-banner" id="quote">
        <p className="eyebrow light">WE ARE HERE TO HELP</p>
        <h2>구매 전 상담이 필요하신가요?</h2>
        <div className="contact-columns">
          <div className="contact-item">
            <span>고객센터</span>
            <a className="contact-phone" href={siteConfig.contact.mainPhoneHref}>
              {siteConfig.contact.mainPhone}
            </a>
            <small>{siteConfig.operatingHours}</small>
          </div>
          <div className="contact-item">
            <span>대량구매 · 견적문의</span>
            <a className="contact-email" href={`mailto:${siteConfig.contact.email}`}>
              {siteConfig.contact.email}
            </a>
            <small>프로젝트에 필요한 자재와 수량을 알려주시면</small>
            <small>담당자가 확인 후 빠르게 답변드리겠습니다.</small>
          </div>
        </div>
        <div className="contact-actions">
          <a
            className="contact-button kakao-button"
            href="https://pf.kakao.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            카카오톡 상담 <ArrowIcon />
          </a>
          <a
            className="contact-button naver-button"
            href="https://talk.naver.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            네이버 톡톡 상담 <ArrowIcon />
          </a>
        </div>
      </section>

      <section className="benefit-strip" aria-label="디알 서비스 특징">
        <div className="page-shell benefit-inner">
          <div>
            <span className="benefit-number">01</span>
            <p>
              <strong>엄선한 품질</strong>
              <small>좋은 자재만 꼼꼼하게</small>
            </p>
          </div>
          <div>
            <span className="benefit-number">02</span>
            <p>
              <strong>전문가 상담</strong>
              <small>시공부터 구매까지 맞춤 안내</small>
            </p>
          </div>
          <div>
            <span className="benefit-number">03</span>
            <p>
              <strong>간편한 자재 쇼핑</strong>
              <small>필요한 자재를 한 번에</small>
            </p>
          </div>
          <a href="#quote">
            사업자 전용 맞춤 견적 <ArrowIcon />
          </a>
        </div>
      </section>

      <section
        className="section page-shell category-section scroll-mt-8"
        id="materials-section"
      >
        <div className="section-heading" id="categories">
          <div>
            <p className="eyebrow">DR MATERIALS</p>
            <h2>어떤 자재를 찾으세요?</h2>
            <p className="section-subtitle">
              필요한 자재를 카테고리별로 편리하게 찾아보세요.
            </p>
          </div>
          <Link className="text-link" href="#materials-section">
            전체 카테고리 보기 <ArrowIcon />
          </Link>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <Link
              className="category-card"
              href={`/category/${category.slug}`}
              key={category.shortName}
            >
              <div
                className="category-image"
                style={{ backgroundImage: `url("${category.image}")` }}
              >
                <span>0{index + 1}</span>
              </div>
              <div className="category-copy">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <span className="category-arrow">
                  <ArrowIcon />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="featured-band" id="brand-story">
        <div className="featured-photo" />
        <div className="featured-copy">
          <p className="eyebrow light">A BETTER WAY TO BUILD</p>
          <h2>
            짓는 사람의 마음으로,
            <br />
            좋은 자재를 고릅니다.
          </h2>
          <p>
            작은 자재 하나에도 기준을 세웁니다.
            <br />
            디알이 제안하는 믿을 수 있는 건축 자재를 만나보세요.
          </p>
          <a className="button button-outline" href="/about">
            디알 이야기 <ArrowIcon />
          </a>
        </div>
      </section>

      <section className="section page-shell product-section" id="products">
        <div className="section-heading">
          <div>
            <p className="eyebrow">GOOD CHOICE</p>
            <h2>지금 많이 찾는 자재</h2>
            <p className="section-subtitle">
              디알 고객들이 선택한 베스트 상품을 만나보세요.
            </p>
          </div>
          <a className="text-link" href="#products">
            상품 전체보기 <ArrowIcon />
          </a>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <Link
                href={`/products/${product.slug}`}
                className="product-card-link"
              >
                <span className="product-image-wrap">
                  <span
                    className="product-image"
                    style={{ backgroundImage: `url("${product.image}")` }}
                  />
                  {product.badge && (
                    <span className="product-badge">{product.badge}</span>
                  )}
                </span>
                <span className="product-info">
                  <span className="product-detail">{product.detail}</span>
                  <strong className="product-card-name">{product.name}</strong>
                  <span className="product-price">
                    <strong>{formatPrice(product.price)}</strong>원
                    <span> / {product.unit}</span>
                  </span>
                </span>
              </Link>
              <button className="cart-add" aria-label={`${product.name} 장바구니 담기`}>
                <CartIcon />
              </button>
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer" id="support">
        <div className="page-shell footer-inner">
          <div className="footer-brand">
            <span className="brand-mark">DR</span>
            <strong>{siteConfig.company.name}</strong>
          </div>
          <div className="footer-info">
            <p>
              회사소개 <span /> 이용약관 <span /> 개인정보처리방침
            </p>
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

      {showPopularWidget && (
        <aside className="popular-widget" aria-label="인기 상품 추천">
          <div className="popular-widget-heading">
            <div>
              <span>DR BEST</span>
              <h2>지금 인기 상품</h2>
            </div>
            <button
              type="button"
              aria-label="인기 상품 추천 닫기"
              onClick={() => setShowPopularWidget(false)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <div className="popular-widget-products">
            {products.slice(0, 3).map((product) => (
              <Link className="popular-widget-product" href={`/products/${product.slug}`} key={product.id}>
                <span
                  className="popular-widget-image"
                  style={{ backgroundImage: `url("${product.image}")` }}
                />
                <span className="popular-widget-product-copy">
                  <strong>{product.name}</strong>
                  <span>{formatPrice(product.price)}원</span>
                </span>
              </Link>
            ))}
          </div>
        </aside>
      )}
    </main>
  );
}
