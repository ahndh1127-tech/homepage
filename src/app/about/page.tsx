import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { siteConfig } from "@/config/site";

const strengths = [
  ["01", "전문 상담", "현장 용도와 예산에 맞는 자재를 제안합니다."],
  ["02", "품질 중심", "도어, 몰딩, 목재부터 마감 자재까지 기준을 갖고 선정합니다."],
  ["03", "맞춤 발주", "규격, 수량, 재단 등 현장 조건에 맞춰 주문을 구성합니다."],
  ["04", "빠른 응대", "대표번호와 빠른상담으로 필요한 정보를 신속하게 안내합니다."],
];

const materials = [
  "도어·중문",
  "몰딩·내장재",
  "목재·보드",
  "외장·옥상 자재",
  "단열·방습 자재",
  "공구·철물",
];

export default function AboutPage() {
  return (
    <main>
      <SiteHeader />
      <section className="about-page">
        <div className="about-hero">
          <p>ABOUT DR</p>
          <h1>좋은 공간을 만드는<br />건축자재 파트너</h1>
          <span>도어 · 몰딩 · 목재 · 건축자재 · 공구</span>
        </div>

        <div className="about-content page-shell">
          <section className="about-intro">
            <p className="eyebrow">DR BUILDING MATERIALS</p>
            <h2>현장에 맞는 자재를<br />정확하게 제안합니다.</h2>
            <p>
              디알 건축자재는 건축 현장과 인테리어 공간에 필요한 자재를
              한 곳에서 상담하고 선택할 수 있도록 돕습니다. 품질, 규격,
              예산을 함께 검토해 실용적인 자재 구성과 합리적인 구매를 안내합니다.
            </p>
          </section>

          <section className="about-strengths" aria-label="핵심 경쟁력">
            {strengths.map(([number, title, description]) => (
              <article key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </section>

          <section className="about-materials">
            <div>
              <p className="eyebrow">PRODUCT RANGE</p>
              <h2>취급 품목</h2>
            </div>
            <ul>
              {materials.map((material) => (
                <li key={material}>{material}</li>
              ))}
            </ul>
          </section>

          <section className="about-cta" id="quote">
            <div>
              <p className="eyebrow">PROJECT CONSULTING</p>
              <h2>필요한 자재와 수량을 알려주세요.</h2>
            </div>
            <div className="about-cta-contact">
              <a href={siteConfig.contact.mainPhoneHref}>
                <small>대표번호</small>
                <strong>{siteConfig.contact.mainPhone}</strong>
              </a>
              <a href={siteConfig.contact.quickConsultPhoneHref}>
                <small>빠른상담</small>
                <strong>{siteConfig.contact.quickConsultPhone}</strong>
              </a>
              <Link href="/board?category=estimate">견적문의</Link>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
