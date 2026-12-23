import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { siteConfig } from "@/config/site";

export const boardTabs = [
  { label: "공지사항", href: "/board/notices" },
  { label: "견적문의", href: "/board/quotes" },
  { label: "시공사례", href: "/board/cases" },
  { label: "재단/제작/맞춤주문", href: "/board/custom-orders" },
  { label: "각종서류신청", href: "/board/documents" },
  { label: "자재산출서식", href: "/board/estimation-sheets" },
  { label: "시방서출력", href: "/board/specifications" },
  { label: "카탈로그다운로드", href: "/board/catalogs" },
  { label: "인증서/시험성적서", href: "/board/certificates" },
];

type BoardShellProps = {
  title: string;
  description: string;
  activeHref?: string;
  children: React.ReactNode;
};

export default function BoardShell({
  title,
  description,
  activeHref,
  children,
}: BoardShellProps) {
  return (
    <main>
      <SiteHeader />
      <div className="board-shell page-shell">
        <nav className="category-breadcrumb" aria-label="브레드크럼">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/board">고객게시판</Link>
          {activeHref && (
            <>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{title}</span>
            </>
          )}
        </nav>

        <header className="board-page-heading">
          <p className="eyebrow">DR CUSTOMER BOARD</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </header>

        <div className="board-layout">
          <aside className="board-sidebar">
            <nav className="board-tabs" aria-label="게시판 메뉴">
              {boardTabs.map((tab) => (
                <Link
                  href={tab.href}
                  key={tab.href}
                  className={activeHref === tab.href ? "is-active" : ""}
                  aria-current={activeHref === tab.href ? "page" : undefined}
                >
                  {tab.label}
                  <span aria-hidden="true">›</span>
                </Link>
              ))}
            </nav>
            <div className="board-consult-box">
              <span>자재 상담이 필요하신가요?</span>
              <a href={siteConfig.contact.mainPhoneHref}>
                {siteConfig.contact.mainPhone}
              </a>
              <small>{siteConfig.operatingHours}</small>
              <a
                className="board-consult-mobile"
                href={siteConfig.contact.quickConsultPhoneHref}
              >
                빠른상담 {siteConfig.contact.quickConsultPhone}
              </a>
            </div>
          </aside>
          <section className="board-content">{children}</section>
        </div>
      </div>
    </main>
  );
}
