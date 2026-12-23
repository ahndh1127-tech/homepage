"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/data/categories";
import { siteConfig } from "@/config/site";

const navItems = [
  { label: "회사소개", href: "/about", children: null },
  {
    label: "전체판매상품",
    href: "/#materials-section",
    children: categories.map((category) => ({
      label: category.name,
      href: `/category/${category.slug}`,
    })),
  },
  {
    label: "고객게시판",
    href: "/board",
    children: [
      { label: "공지사항", href: "/board/notices" },
      { label: "견적문의", href: "/board/quotes" },
      { label: "시공사례", href: "/board/cases" },
      { label: "재단/제작/맞춤주문", href: "/board/custom-orders" },
      { label: "각종서류신청", href: "/board/documents" },
      { label: "자재산출서식", href: "/board/estimation-sheets" },
      { label: "시방서출력", href: "/board/specifications" },
      { label: "카탈로그다운로드", href: "/board/catalogs" },
      { label: "인증서/시험성적서", href: "/board/certificates" },
    ],
  },
  { label: "현장사진", href: "/projects", children: null },
];

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className={`drawer-menu-icon${open ? " is-open" : ""}`} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

export default function SiteHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState<string | null>(null);
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenDesktopMenu(null);
        setOpenMobileMenu(null);
      }
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  function clearCloseTimer() {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function openDesktop(label: string) {
    clearCloseTimer();
    setOpenDesktopMenu(label);
  }

  function scheduleDesktopClose() {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpenDesktopMenu(null), 120);
  }

  function closeDrawer() {
    setDrawerOpen(false);
    setOpenMobileMenu(null);
  }

  function navigateToMaterials(event: React.MouseEvent<HTMLAnchorElement>) {
    if (window.location.pathname === "/") {
      const section = document.getElementById("materials-section");
      if (section) {
        event.preventDefault();
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
    setOpenDesktopMenu(null);
  }

  return (
    <>
      <aside className="split-sidebar" aria-label="주요 메뉴">
        <Link className="sidebar-brand" href="/" aria-label="디알 홈">
          <Image
            className="sidebar-brand-image"
            src="/images/logo-dr-gold.png"
            alt="(주)디알"
            width={313}
            height={100}
            priority
          />
        </Link>

        <nav className="sidebar-nav" aria-label="전체 메뉴">
          {navItems.map((item) =>
            item.children ? (
              <div
                className={`sidebar-nav-item${
                  openDesktopMenu === item.label ? " is-open" : ""
                }`}
                key={item.label}
                onMouseEnter={() => openDesktop(item.label)}
                onMouseLeave={scheduleDesktopClose}
                onFocus={() => openDesktop(item.label)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    scheduleDesktopClose();
                  }
                }}
              >
                <Link
                  className="sidebar-nav-link"
                  href={item.href}
                  onClick={navigateToMaterials}
                >
                  <span>{item.label}</span>
                  <b aria-hidden="true">
                    {openDesktopMenu === item.label ? "-" : "+"}
                  </b>
                </Link>
                {openDesktopMenu === item.label && (
                  <div
                    className="sidebar-submenu"
                    onMouseEnter={clearCloseTimer}
                    onMouseLeave={scheduleDesktopClose}
                  >
                    {item.children.map((child) => (
                      <Link
                        href={child.href}
                        key={child.href}
                        onClick={() => setOpenDesktopMenu(null)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="sidebar-nav-item" key={item.label}>
                <Link className="sidebar-nav-link" href={item.href}>
                  <span>{item.label}</span>
                  <b aria-hidden="true">+</b>
                </Link>
              </div>
            ),
          )}
        </nav>

        <div className="sidebar-contact">
          <div>
            <span>대표번호</span>
            <a href={siteConfig.contact.mainPhoneHref}>
              {siteConfig.contact.mainPhone}
            </a>
          </div>
          <div>
            <span>빠른상담</span>
            <a href={siteConfig.contact.quickConsultPhoneHref}>
              {siteConfig.contact.quickConsultPhone}
            </a>
          </div>
          <small>친절히 상담해드립니다.</small>
        </div>
      </aside>

      <header className="mobile-top-header">
        <Link className="mobile-brand" href="/" aria-label="디알 홈">
          <Image
            className="header-brand-image"
            src="/images/logo-dr-gold.png"
            alt="(주)디알"
            width={313}
            height={100}
            priority
          />
        </Link>
        <button
          className="drawer-toggle"
          type="button"
          aria-label={drawerOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={drawerOpen}
          onClick={() => setDrawerOpen((open) => !open)}
        >
          <MenuIcon open={drawerOpen} />
        </button>
      </header>

      <div
        className={`mobile-drawer-backdrop${drawerOpen ? " is-open" : ""}`}
        aria-hidden={!drawerOpen}
        onClick={() => setDrawerOpen(false)}
      />
      <aside
        className={`mobile-drawer${drawerOpen ? " is-open" : ""}`}
        aria-label="모바일 메뉴"
      >
        <div className="mobile-drawer-brand">
          <Image
            className="header-brand-image"
            src="/images/logo-dr-gold.png"
            alt="(주)디알"
            width={313}
            height={100}
          />
        </div>
        <nav>
          {navItems.map((item) =>
            item.children ? (
              <div className="mobile-nav-item" key={item.label}>
                <div className="mobile-nav-row">
                  <Link
                    href={item.href}
                    onClick={(event) => {
                      navigateToMaterials(event);
                      closeDrawer();
                    }}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-label={`${item.label} 하위 메뉴 ${
                      openMobileMenu === item.label ? "닫기" : "열기"
                    }`}
                    aria-expanded={openMobileMenu === item.label}
                    onClick={() =>
                      setOpenMobileMenu((current) =>
                        current === item.label ? null : item.label,
                      )
                    }
                  >
                    {openMobileMenu === item.label ? "-" : "+"}
                  </button>
                </div>
                {openMobileMenu === item.label && (
                  <div className="mobile-submenu">
                    {item.children.map((child) => (
                      <Link
                        href={child.href}
                        key={child.href}
                        onClick={closeDrawer}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="mobile-nav-item" key={item.label}>
                <div className="mobile-nav-row mobile-nav-single">
                  <Link href={item.href} onClick={closeDrawer}>
                    {item.label}
                  </Link>
                </div>
              </div>
            ),
          )}
        </nav>
        <div className="mobile-drawer-contact">
          <span>대표번호</span>
          <a href={siteConfig.contact.mainPhoneHref}>
            {siteConfig.contact.mainPhone}
          </a>
          <span>빠른상담</span>
          <a href={siteConfig.contact.quickConsultPhoneHref}>
            {siteConfig.contact.quickConsultPhone}
          </a>
          <small>친절히 상담해드립니다.</small>
        </div>
      </aside>
    </>
  );
}
