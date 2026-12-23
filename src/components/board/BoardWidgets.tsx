"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { BoardResource } from "@/data/board";
import { siteConfig } from "@/config/site";

type RequestFormKind = "quote" | "custom-order" | "documents";

const requestFormFields: Record<
  RequestFormKind,
  { name: string; label: string; type: string; required?: boolean; options?: string[] }[]
> = {
  quote: [
    { name: "name", label: "이름/업체명", type: "text", required: true },
    { name: "phone", label: "연락처", type: "tel", required: true },
    { name: "email", label: "이메일", type: "email" },
    { name: "material", label: "문의 자재", type: "text", required: true },
    { name: "details", label: "문의 내용", type: "textarea", required: true },
  ],
  "custom-order": [
    { name: "name", label: "이름/업체명", type: "text", required: true },
    { name: "phone", label: "연락처", type: "tel", required: true },
    {
      name: "orderType",
      label: "요청 유형",
      type: "select",
      required: true,
      options: ["재단", "제작", "맞춤주문"],
    },
    { name: "dimensions", label: "규격 및 수량", type: "text", required: true },
    { name: "details", label: "요청 사항", type: "textarea", required: true },
  ],
  documents: [
    { name: "name", label: "신청자/업체명", type: "text", required: true },
    { name: "phone", label: "연락처", type: "tel", required: true },
    {
      name: "documentType",
      label: "신청 서류",
      type: "select",
      required: true,
      options: ["거래명세서", "세금계산서", "제품 관련 서류", "기타"],
    },
    { name: "orderInfo", label: "주문번호/제품명", type: "text", required: true },
    { name: "details", label: "요청 사항", type: "textarea", required: true },
  ],
};

const formTitles: Record<RequestFormKind, string> = {
  quote: "견적 문의 접수",
  "custom-order": "맞춤 주문 신청",
  documents: "서류 신청 접수",
};

export function BoardRequestForm({ kind }: { kind: RequestFormKind }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <div className="board-form-wrap">
      {submitted && (
        <p className="board-form-success" role="status">
          {formTitles[kind]}가 접수되었습니다. 담당자가 확인 후 안내드리겠습니다.
        </p>
      )}
      <form className="board-form" onSubmit={handleSubmit}>
        {requestFormFields[kind].map((field) => (
          <label
            className={`board-form-field${field.type === "textarea" ? " is-wide" : ""}`}
            key={field.name}
          >
            <span>
              {field.label}
              {field.required && <b aria-hidden="true"> *</b>}
            </span>
            {field.type === "textarea" ? (
              <textarea name={field.name} required={field.required} rows={5} />
            ) : field.type === "select" ? (
              <select name={field.name} required={field.required} defaultValue="">
                <option value="" disabled>
                  선택해 주세요
                </option>
                {field.options?.map((option) => (
                  <option value={option} key={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={field.type}
                name={field.name}
                required={field.required}
              />
            )}
          </label>
        ))}
        <label className="board-form-consent is-wide">
          <input type="checkbox" required />
          <span>상담을 위한 개인정보 수집 및 이용에 동의합니다.</span>
        </label>
        <button className="board-primary-button is-wide" type="submit">
          접수하기
        </button>
      </form>
      <p className="board-form-note">
        현재 온라인 접수는 화면 내 확인용으로 처리되며, 실제 문의는{" "}
        <a href={siteConfig.contact.mainPhoneHref}>
          대표번호 {siteConfig.contact.mainPhone}
        </a>
        로 연락해 주세요.
      </p>
    </div>
  );
}

export function BoardResourceList({
  resources,
  printable = false,
}: {
  resources: BoardResource[];
  printable?: boolean;
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("전체");
  const categories = ["전체", ...new Set(resources.map((item) => item.category))];
  const filtered = resources.filter((item) => {
    const matchesCategory = category === "전체" || item.category === category;
    const matchesSearch = `${item.title} ${item.description} ${item.category}`
      .toLocaleLowerCase()
      .includes(search.toLocaleLowerCase());
    return matchesCategory && matchesSearch;
  });

  function downloadResource(resource: BoardResource) {
    const content = [
      resource.title,
      resource.description,
      "",
      "디알 건축자재 샘플 자료입니다. 자세한 내용은 고객센터로 문의해 주세요.",
    ].join("\n");
    const url = URL.createObjectURL(
      new Blob([content], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = resource.filename;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="board-resource-wrap">
      <div className="board-resource-tools">
        <label className="board-search">
          <span className="sr-only">자료 검색</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="자료명 또는 내용 검색"
          />
        </label>
        <label className="board-filter">
          <span className="sr-only">자료 유형</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((value) => (
              <option value={value} key={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
        {printable && (
          <button
            className="board-secondary-button print-hide"
            type="button"
            onClick={() => window.print()}
          >
            인쇄하기
          </button>
        )}
      </div>
      <div className="board-resource-list board-print-area">
        {filtered.length > 0 ? (
          filtered.map((resource) => (
            <article className="board-resource-card" key={resource.filename}>
              <div>
                <small>{resource.category}</small>
                <h2>{resource.title}</h2>
                <p>{resource.description}</p>
              </div>
              <button
                className="board-secondary-button print-hide"
                type="button"
                onClick={() => downloadResource(resource)}
              >
                {printable ? "자료 받기" : "다운로드"}
              </button>
            </article>
          ))
        ) : (
          <p className="board-empty">검색 결과가 없습니다.</p>
        )}
      </div>
      {printable && (
        <p className="board-form-note print-hide">
          인쇄용 미리보기 자료입니다. 제품별 정식 시방서는 고객센터에 문의해 주세요.
        </p>
      )}
    </div>
  );
}

export function BoardNoticeList({
  items,
}: {
  items: { date: string; title: string; body: string }[];
}) {
  return (
    <div className="board-notice-list">
      {items.map((item, index) => (
        <details className="board-notice-item" key={item.title}>
          <summary>
            <span className="board-notice-number">
              {String(items.length - index).padStart(2, "0")}
            </span>
            <strong>{item.title}</strong>
            <time>{item.date}</time>
            <b aria-hidden="true">+</b>
          </summary>
          <p>{item.body}</p>
        </details>
      ))}
    </div>
  );
}

export function BoardCaseGallery({
  items,
}: {
  items: {
    title: string;
    category: string;
    materials: string;
    memo: string;
    image: string;
  }[];
}) {
  const [selected, setSelected] = useState<(typeof items)[number] | null>(null);
  const [category, setCategory] = useState("전체");
  const categories = ["전체", ...new Set(items.map((item) => item.category))];
  const filtered =
    category === "전체"
      ? items
      : items.filter((item) => item.category === category);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);
    }
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <>
      <div className="board-gallery-filters" aria-label="시공 유형 필터">
        {categories.map((item) => (
          <button
            type="button"
            className={category === item ? "is-active" : ""}
            aria-pressed={category === item}
            key={item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="board-gallery-grid">
        {filtered.map((item) => (
          <button
            className="board-gallery-card"
            type="button"
            key={item.title}
            onClick={() => setSelected(item)}
          >
            <span
              className="board-gallery-image"
              style={{ backgroundImage: `url("${item.image}")` }}
            />
            <span className="board-gallery-copy">
              <small>{item.category}</small>
              <strong>{item.title}</strong>
              <span>{item.materials}</span>
            </span>
          </button>
        ))}
      </div>
      {selected && (
        <div
          className="board-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <section
            className="board-case-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <button
              className="board-modal-close"
              type="button"
              aria-label="상세 보기 닫기"
              onClick={() => setSelected(null)}
            >
              ×
            </button>
            <div
              className="board-modal-image"
              role="img"
              aria-label={selected.title}
              style={{ backgroundImage: `url("${selected.image}")` }}
            />
            <div className="board-modal-copy">
              <small>{selected.category}</small>
              <h2>{selected.title}</h2>
              <p>
                <strong>적용 자재</strong>
                {selected.materials}
              </p>
              <p>
                <strong>현장 메모</strong>
                {selected.memo}
              </p>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
