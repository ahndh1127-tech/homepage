"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { categories } from "@/data/categories";
import { siteConfig } from "@/config/site";

const slideNotes = [
  "목재부터 맞춤 재단까지",
  "현장에 맞는 다양한 규격",
  "공간을 완성하는 목재의 결",
  "디테일을 더하는 마감 자재",
  "오래도록 견고한 외장",
  "안락한 공간을 위한 선택",
  "공간에 어울리는 문과 자재",
];

const slides = categories.slice(0, 7).map((category, index) => ({
  ...category,
  badge: index === 0 ? "DR MATERIALS" : `MATERIALS 0${index + 1}`,
  description:
    index === 0
      ? "좋은 자재가 만드는 좋은 공간. 필요한 자재를 디알에서 찾아보세요."
      : `${category.description}. 좋은 자재가 만드는 좋은 공간을 위한 디알의 제안입니다.`,
  note: slideNotes[index],
}));

function Arrow({ direction }: { direction: "previous" | "next" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {direction === "previous" ? (
        <path d="M20 12H4m6 6-6-6 6-6" />
      ) : (
        <path d="M4 12h16m-6-6 6 6-6 6" />
      )}
    </svg>
  );
}

export default function HomeHeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [timerResetKey, setTimerResetKey] = useState(0);
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 1500);

    return () => window.clearInterval(timer);
  }, [isPaused, timerResetKey]);

  function move(direction: -1 | 1) {
    setActiveIndex((current) => (current + direction + slides.length) % slides.length);
    setTimerResetKey((current) => current + 1);
  }

  function scrollToMaterials() {
    document.getElementById("materials-section")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function slideAt(offset: number) {
    return slides[(activeIndex + offset + slides.length) % slides.length];
  }

  return (
    <section
      className="materials-hero"
      aria-label="디알 건축자재 소개"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="materials-hero-heading">
        <p>DR MATERIALS · SINCE 2011</p>
        <h1>{siteConfig.heroCopy}</h1>
      </div>

      <div className="materials-carousel">
        <div className="materials-carousel-track" aria-live="polite">
          {([-1, 0, 1] as const).map((offset) => {
            const slide = slideAt(offset);
            return (
              <Link
                className={`materials-slide${offset === 0 ? " is-active" : ""}${
                  offset === -1 ? " is-previous" : ""
                }${offset === 1 ? " is-next" : ""}`}
                href={`/category/${slide.slug}`}
                key={slide.slug}
                aria-hidden={offset !== 0}
                tabIndex={offset === 0 ? 0 : -1}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToMaterials();
                }}
              >
                <span
                  className="materials-slide-image"
                  style={{ backgroundImage: `url("${slide.image}")` }}
                />
                <span className="materials-slide-shade" />
                <span className="materials-slide-copy">
                  <span className="materials-slide-badge">{slide.badge}</span>
                  <strong>{slide.name}</strong>
                  <span className="materials-slide-description">
                    {slide.description}
                  </span>
                  <span className="materials-slide-note">{slide.note}</span>
                </span>
              </Link>
            );
          })}
        </div>

        <button
          className="materials-carousel-arrow is-previous"
          type="button"
          aria-label="이전 자재 보기"
          onClick={(event) => {
            event.stopPropagation();
            move(-1);
          }}
        >
          <Arrow direction="previous" />
        </button>
        <button
          className="materials-carousel-arrow is-next"
          type="button"
          aria-label="다음 자재 보기"
          onClick={(event) => {
            event.stopPropagation();
            move(1);
          }}
        >
          <Arrow direction="next" />
        </button>

        <Link
          className="materials-brochure"
          href="/board/catalogs"
          onClick={(event) => event.stopPropagation()}
        >
          <span className="materials-brochure-cover" aria-hidden="true">
            DR
          </span>
          <span>
            <small>DR CATALOG</small>
            <strong>자재 카탈로그</strong>
            <em>브로슈어 보기 ↗</em>
          </span>
        </Link>

        <button
          className="materials-carousel-counter"
          type="button"
          aria-label="다음 자재 보기"
          onClick={(event) => {
            event.stopPropagation();
            move(1);
          }}
        >
          <span>{String(activeIndex + 1).padStart(2, "0")}</span>
          <i />
          <span>{String(slides.length).padStart(2, "0")}</span>
        </button>
      </div>
      <p className="sr-only">
        {activeSlide.name}: {activeSlide.description}
      </p>
    </section>
  );
}
