"use client";

import { useState } from "react";
import { categories } from "@/data/categories";
import { formatPrice, products } from "@/data/products";
import SiteHeader from "@/components/SiteHeader";

const heroSlides = [
  {
    title: "좋은 자재가\n좋은 공간을 만듭니다",
    description: "집을 짓는 모든 순간, 믿을 수 있는 자재 파트너",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    label: "자연을 담은 목조주택",
  },
  {
    title: "자연의 결을 담은\n목재와 함께",
    description: "공간에 어울리는 목재를 정성껏 골라보세요.",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85",
    label: "공간을 완성하는 목재",
  },
  {
    title: "튼튼한 시작,\n좋은 건축자재",
    description: "기초부터 마감까지 필요한 자재를 한 곳에서.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    label: "믿을 수 있는 건축자재",
  },
  {
    title: "내 손으로 만드는\n나만의 공간",
    description: "DIY와 셀프 인테리어를 위한 다양한 자재.",
    image:
      "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1200&q=85",
    label: "DIY 자재 모아보기",
  },
  {
    title: "필요한 만큼,\n간편하게 쇼핑",
    description: "전문가가 고른 자재를 편리하게 만나보세요.",
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=85",
    label: "디알 베스트 상품",
  },
];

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
  const [activeSlide, setActiveSlide] = useState(0);
  const [showPopularWidget, setShowPopularWidget] = useState(true);
  const visibleSlides = [-1, 0, 1].map(
    (offset) =>
      heroSlides[
        (activeSlide + offset + heroSlides.length) % heroSlides.length
      ],
  );

  return (
    <main>
      <SiteHeader />

      <section className="hero-carousel-section" aria-label="추천 콘텐츠">
        <div className="page-shell">
          <div className="hero-carousel-heading">
            <p className="eyebrow">BUILD BETTER, LIVE BETTER</p>
            <h1>좋은 자재로 시작하는 좋은 공간</h1>
          </div>
          <div className="hero-carousel">
            <button
              className="carousel-arrow carousel-previous"
              type="button"
              aria-label="이전 콘텐츠"
              onClick={() =>
                setActiveSlide(
                  (activeSlide - 1 + heroSlides.length) % heroSlides.length,
                )
              }
            >
              <ArrowIcon />
            </button>
            <div className="carousel-cards">
              {visibleSlides.map((slide, index) => {
                const isActive = index === 1;
                return (
                  <a
                    className={`carousel-card${isActive ? " is-active" : ""}`}
                    href={isActive ? "#categories" : "#products"}
                    key={`${slide.label}-${activeSlide}`}
                    style={{ backgroundImage: `url("${slide.image}")` }}
                    aria-label={`${slide.label} 둘러보기`}
                  >
                    <span className="carousel-card-shade" />
                    <span className="carousel-card-copy">
                      <span className="carousel-card-label">{slide.label}</span>
                      <strong>
                        {slide.title.split("\n").map((line) => (
                          <span key={line}>{line}</span>
                        ))}
                      </strong>
                      {isActive && (
                        <span className="carousel-card-description">
                          {slide.description}
                        </span>
                      )}
                    </span>
                    <span className="carousel-card-number">
                      {String(
                        (activeSlide + index + heroSlides.length - 1) %
                          heroSlides.length +
                          1,
                      ).padStart(2, "0")}
                    </span>
                  </a>
                );
              })}
            </div>
            <button
              className="carousel-arrow carousel-next"
              type="button"
              aria-label="다음 콘텐츠"
              onClick={() =>
                setActiveSlide((activeSlide + 1) % heroSlides.length)
              }
            >
              <ArrowIcon />
            </button>
          </div>
          <div className="carousel-pagination" aria-live="polite">
            <span>{String(activeSlide + 1).padStart(2, "0")}</span>
            <span aria-hidden="true">/</span>
            <div className="carousel-dots" aria-label="페이지 선택">
              {heroSlides.map((slide, index) => (
                <button
                  type="button"
                  key={slide.label}
                  className={index === activeSlide ? "is-active" : ""}
                  aria-label={`${index + 1}번째 콘텐츠 보기`}
                  aria-current={index === activeSlide ? "true" : undefined}
                  onClick={() => setActiveSlide(index)}
                />
              ))}
            </div>
            <span>{String(heroSlides.length).padStart(2, "0")}</span>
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
            <a className="contact-phone" href="tel:00000000">
              0000-0000
            </a>
            <small>평일 09:00 - 18:00 · 점심 12:00 - 13:00</small>
            <small>토·일요일 및 공휴일 휴무</small>
          </div>
          <div className="contact-item">
            <span>대량구매 · 견적문의</span>
            <a className="contact-email" href="mailto:email@company.com">
              email@company.com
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

      <section className="section page-shell category-section" id="categories">
        <div className="section-heading">
          <div>
            <p className="eyebrow">DR MATERIALS</p>
            <h2>어떤 자재를 찾으세요?</h2>
            <p className="section-subtitle">
              필요한 자재를 카테고리별로 편리하게 찾아보세요.
            </p>
          </div>
          <a className="text-link" href="#categories">
            전체 카테고리 보기 <ArrowIcon />
          </a>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <a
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
            </a>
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
          <a className="button button-outline" href="#brand-story">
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
              <a href="#products" className="product-image-wrap">
                <div
                  className="product-image"
                  style={{ backgroundImage: `url("${product.image}")` }}
                />
                {product.badge && (
                  <span className="product-badge">{product.badge}</span>
                )}
              </a>
              <div className="product-info">
                <p className="product-detail">{product.detail}</p>
                <h3>
                  <a href="#products">{product.name}</a>
                </h3>
                <p className="product-price">
                  <strong>{formatPrice(product.price)}</strong>원
                  <span> / {product.unit}</span>
                </p>
              </div>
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
            <strong>(주)디알</strong>
          </div>
          <div className="footer-info">
            <p>
              회사소개 <span /> 이용약관 <span /> 개인정보처리방침
            </p>
            <p>
              (주)디알　 대표자 홍길동　 사업자등록번호 000-00-00000
              <br />
              경기도 광주시 오포로 000　 고객센터 0000-0000
            </p>
            <small>© 2026 DR. All rights reserved.</small>
          </div>
          <div className="footer-customer">
            <span>고객센터</span>
            <strong>0000-0000</strong>
            <small>평일 09:00 - 18:00 (주말·공휴일 휴무)</small>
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
              <a className="popular-widget-product" href="#products" key={product.id}>
                <span
                  className="popular-widget-image"
                  style={{ backgroundImage: `url("${product.image}")` }}
                />
                <span className="popular-widget-product-copy">
                  <strong>{product.name}</strong>
                  <span>{formatPrice(product.price)}원</span>
                </span>
              </a>
            ))}
          </div>
        </aside>
      )}
    </main>
  );
}
