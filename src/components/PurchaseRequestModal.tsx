"use client";

import type { FormEvent } from "react";
import { siteConfig } from "@/config/site";
import type { QuoteCartLine } from "@/lib/quoteCart";

export default function PurchaseRequestModal({
  lines,
  onClose,
  onSubmitted,
}: {
  lines: QuoteCartLine[];
  onClose: () => void;
  onSubmitted: () => void;
}) {
  function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const labels = ["빌더/회사명", "연락처", "현장주소", "CNC가공·납기 메모"];
    const fields = ["builder", "phone", "address", "memo"] as const;
    const body = fields
      .map((field, index) => `${labels[index]}: ${String(formData.get(field) ?? "")}`)
      .concat([
        "",
        "요청 품목:",
        ...lines.map(
          (line) =>
            `- ${line.item} / ${line.grade} / ${line.spec} / 수량 ${line.quantity}`,
        ),
      ])
      .join("\n");
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
      "디알 발주·견적 접수",
    )}&body=${encodeURIComponent(body)}`;
    onClose();
    onSubmitted();
  }

  return (
    <div
      className="builder-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="builder-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="builder-modal-title"
      >
        <button
          className="builder-modal-close"
          type="button"
          aria-label="모달 닫기"
          onClick={onClose}
        >
          ×
        </button>
        <h2 id="builder-modal-title">발주·견적 접수</h2>
        <form onSubmit={submitRequest}>
          <label>
            빌더/회사명
            <input name="builder" required />
          </label>
          <label>
            연락처
            <input name="phone" type="tel" required />
          </label>
          <label>
            현장주소
            <input name="address" required />
          </label>
          <label>
            CNC가공·납기 메모
            <textarea name="memo" rows={3} />
          </label>
          <div className="builder-company-info">
            <strong>{siteConfig.company.name}</strong> · 대표자 {siteConfig.company.representative}
            <br />
            대표번호 {siteConfig.contact.mainPhone} · 빠른상담 {siteConfig.contact.quickConsultPhone}
            <br />
            <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
            <br />
            {siteConfig.company.address}
            <br />
            운영시간 월~토 08:00~18:00
          </div>
          <button className="button button-dark" type="submit">
            접수 내용 이메일로 열기
          </button>
        </form>
      </section>
    </div>
  );
}
