"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { categoryNavigation } from "@/data/categories";
import { siteConfig } from "@/config/site";

type MenuNode = {
  label: string;
  href: string;
  children?: MenuNode[];
};

function categoryHref(slug: string, filter?: string, group?: string) {
  const params = new URLSearchParams();
  if (group) params.set(`filters[${group}]`, filter ?? "");
  else if (filter) params.set("filter", filter);
  const query = params.toString();
  return query ? `/category/${slug}?${query}` : `/category/${slug}`;
}

function makeItemNode(
  categorySlug: string,
  item: (typeof categoryNavigation)[number]["items"][number],
): MenuNode {
  const children = item.children?.map((child) => ({
    label: child.name,
    href: categoryHref(categorySlug, child.slug),
  }));
  return {
    label: item.name,
    href: categoryHref(categorySlug, item.slug),
    ...(children?.length ? { children } : {}),
  };
}

function makeGroupedItemNode(
  categorySlug: string,
  group: NonNullable<(typeof categoryNavigation)[number]["filterGroups"]>[number],
): MenuNode {
  return {
    label: group.name,
    href: categoryHref(categorySlug, undefined, group.slug),
    children: group.options.map((option) => ({
      label: option.name,
      href: categoryHref(
        categorySlug,
        option.slug || undefined,
        group.slug,
      ),
    })),
  };
}

function makeTimberStairGroups(
  category: (typeof categoryNavigation)[number],
): MenuNode[] {
  return category.items
    .filter((item) => item.slug !== "all")
    .map((item) => {
      const filterGroup = category.filterGroups?.find(
        (group) => group.slug === item.slug,
      );
      const children = item.children?.map((child) => {
        const childGroup = category.filterGroups?.find(
          (group) => group.slug === child.slug,
        );
        const childOptionGroup = category.filterGroups?.find((group) =>
          group.options.some((option) => option.slug === child.slug),
        );
        return {
          label: child.name,
          href: childGroup
            ? categoryHref(category.slug, undefined, childGroup.slug)
            : childOptionGroup
              ? categoryHref(
                  category.slug,
                  child.slug,
                  childOptionGroup.slug,
                )
              : categoryHref(category.slug, child.slug),
        };
      });
      return {
        label: item.name,
        href: filterGroup
          ? categoryHref(category.slug, undefined, filterGroup.slug)
          : categoryHref(category.slug, item.slug),
        ...(children?.length ? { children } : {}),
      };
    });
}

function makeCategoryMenuGroups(
  category: (typeof categoryNavigation)[number],
): MenuNode[] {
  const filterGroups = category.filterGroups ?? [];
  return [
    { label: "전체", href: categoryHref(category.slug) },
    ...category.items
      .filter((item) => item.slug !== "all")
      .map((item) => {
        const itemGroup = filterGroups.find(
          (group) => group.slug === item.slug,
        );
        const children = item.children?.map((child) => {
          const childGroup = filterGroups.find(
            (group) => group.slug === child.slug,
          );
          return {
            label: child.name,
            href: childGroup
              ? categoryHref(category.slug, undefined, childGroup.slug)
              : categoryHref(category.slug, child.slug),
          };
        });
        return {
          label: item.name,
          href: itemGroup
            ? categoryHref(category.slug, undefined, itemGroup.slug)
            : categoryHref(category.slug, item.slug),
          ...(children?.length ? { children } : {}),
        };
      }),
  ];
}

const productLinks: MenuNode[] = categoryNavigation.map((category) => {
  if (category.slug === "wood-diy" || category.slug === "plywood-board") {
    return {
      label: category.name,
      href: categoryHref(category.slug),
      children: makeCategoryMenuGroups(category),
    };
  }

  if (category.slug === "timber-stair") {
    return {
      label: category.name,
      href: categoryHref(category.slug),
      children: makeTimberStairGroups(category),
    };
  }

  if (category.filterGroups?.length) {
    const groupedSlugs = new Set(
      category.filterGroups.flatMap((group) => [
        group.slug,
        ...group.options.map((option) => option.slug),
      ]),
    );
    const standaloneItems = category.items.filter(
      (item) => item.slug !== "all" && !groupedSlugs.has(item.slug),
    );

    return {
      label: category.name,
      href: categoryHref(category.slug),
      children: [
        { label: "전체", href: categoryHref(category.slug) },
        ...category.filterGroups.map((group) =>
          makeGroupedItemNode(category.slug, group),
        ),
        ...standaloneItems.map((item) => makeItemNode(category.slug, item)),
      ],
    };
  }

  return {
    label: category.name,
    href: categoryHref(category.slug),
    children: category.items
      .filter((item) => item.slug !== "all")
      .map((item) => makeItemNode(category.slug, item)),
  };
});

const boardLinks = [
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

const navItems = [
  {
    label: "전체판매상품",
    href: "/#materials-section",
    children: productLinks,
  },
  { label: "고객게시판", href: "/board", children: boardLinks },
];

const utilityLinks = [
  { label: "회사소개", href: "/about" },
  { label: "현장사진", href: "/projects" },
  { label: "견적문의", href: "/board/quotes" },
  { label: "자재 선택", href: "/order" },
  { label: "견적함", href: "/cart" },
];

function Logo() {
  return (
    <Link className="redesign-brand" href="/" aria-label="디알 홈">
      <Image
        src="/images/logo-dr-gold.png"
        alt="(주)디알"
        width={313}
        height={100}
        priority
      />
      <span>{siteConfig.heroCopy}</span>
    </Link>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className={`redesign-menu-icon${open ? " is-open" : ""}`} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

function MobileMenuBranch({
  nodes,
  path,
  openPath,
  setOpenPath,
  closeDrawer,
}: {
  nodes: MenuNode[];
  path: string;
  openPath: string | null;
  setOpenPath: (path: string | null) => void;
  closeDrawer: () => void;
}) {
  return (
    <div className="redesign-mobile-submenu">
      {nodes.map((node) => {
        const nodePath = `${path}/${node.label}`;
        const hasChildren = Boolean(node.children?.length);
        const isOpen = openPath === nodePath;
        return (
          <div className="redesign-mobile-branch" key={nodePath}>
            <div className="redesign-mobile-row">
              <Link href={node.href} onClick={closeDrawer}>
                {node.label}
              </Link>
              {hasChildren && (
                <button
                  type="button"
                  aria-label={`${node.label} 하위 메뉴 ${
                    isOpen ? "닫기" : "열기"
                  }`}
                  aria-expanded={isOpen}
                  onClick={() => setOpenPath(isOpen ? null : nodePath)}
                >
                  {isOpen ? "−" : "+"}
                </button>
              )}
            </div>
            {hasChildren && isOpen && (
              <MobileMenuBranch
                nodes={node.children ?? []}
                path={nodePath}
                openPath={openPath}
                setOpenPath={setOpenPath}
                closeDrawer={closeDrawer}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function SiteHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState<string | null>(null);
  const [activeProductCategory, setActiveProductCategory] = useState(
    productLinks[0]?.label ?? null,
  );
  const [activeThirdLevelKey, setActiveThirdLevelKey] = useState<string | null>(null);
  const [flipSecondLevelPanel, setFlipSecondLevelPanel] = useState(false);
  const [flipThirdLevelPanel, setFlipThirdLevelPanel] = useState(false);
  const [alignProductCategoryToBottom, setAlignProductCategoryToBottom] =
    useState(false);
  const [alignProductItemToBottom, setAlignProductItemToBottom] = useState(false);
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);
  const [openMobileBranch, setOpenMobileBranch] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const productMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        setOpenDesktopMenu(null);
        setOpenMobileMenu(null);
        setOpenMobileBranch(null);
      }
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  useLayoutEffect(() => {
    if (openDesktopMenu !== "전체판매상품") return;

    function updateProductMenuDirection() {
      const dropdown = productMenuRef.current;
      const activeCategory = dropdown?.querySelector<HTMLElement>(
        ".redesign-menu-category-wrap.is-active",
      );
      const secondary = activeCategory?.querySelector<HTMLElement>(
        ".redesign-menu-secondary",
      );
      const tertiary = dropdown?.querySelector<HTMLElement>(".redesign-menu-tertiary");
      if (!dropdown || !activeCategory || !secondary) return;

      const categoryBounds = activeCategory.getBoundingClientRect();
      const outwardWidth = secondary.offsetWidth + (tertiary?.offsetWidth ?? 0);
      const shouldFlip =
        categoryBounds.right + outwardWidth > window.innerWidth - 8 &&
        categoryBounds.left >= outwardWidth + 8;
      setFlipSecondLevelPanel((current) =>
        current === shouldFlip ? current : shouldFlip,
      );
      setFlipThirdLevelPanel((current) =>
        current === Boolean(tertiary && shouldFlip) ? current : Boolean(tertiary && shouldFlip),
      );
    }

    updateProductMenuDirection();
    window.addEventListener("resize", updateProductMenuDirection);
    return () => window.removeEventListener("resize", updateProductMenuDirection);
  }, [openDesktopMenu, activeProductCategory, activeThirdLevelKey]);

  function clearCloseTimer() {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function scheduleDesktopClose() {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpenDesktopMenu(null), 150);
  }

  function activateProductCategory(node: MenuNode, element: HTMLElement) {
    setActiveProductCategory(node.label);
    setActiveThirdLevelKey(null);
    setAlignProductItemToBottom(false);

    const bounds = element.parentElement?.getBoundingClientRect();
    const panelHeight = Math.min(
      (node.children?.length ?? 0) * 44 + 20,
      window.innerHeight * 0.7,
      640,
    );
    setAlignProductCategoryToBottom(
      Boolean(bounds && bounds.top + panelHeight > window.innerHeight),
    );
  }

  function activateProductItem(
    node: MenuNode,
    element: HTMLElement,
  ) {
    setActiveThirdLevelKey(node.children?.length ? node.label : null);
    if (node.children?.length) {
      const wrapper = element.parentElement;
      const bounds = wrapper?.getBoundingClientRect();
      const panelHeight = Math.min(node.children.length * 44 + 20, window.innerHeight * 0.7, 640);
      setAlignProductItemToBottom(
        Boolean(bounds && bounds.top + panelHeight > window.innerHeight),
      );
    } else {
      setAlignProductItemToBottom(false);
    }
  }

  function openDesktop(label: string) {
    clearCloseTimer();
    setOpenDesktopMenu(label);
    if (label === "전체판매상품") {
      setActiveProductCategory(productLinks[0]?.label ?? null);
      setActiveThirdLevelKey(null);
      setFlipSecondLevelPanel(false);
      setFlipThirdLevelPanel(false);
      setAlignProductCategoryToBottom(false);
      setAlignProductItemToBottom(false);
    }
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
    setDrawerOpen(false);
    setOpenMobileMenu(null);
    setOpenMobileBranch(null);
  }

  function closeDesktopMenu() {
    clearCloseTimer();
    setOpenDesktopMenu(null);
  }

  function closeDrawer() {
    setDrawerOpen(false);
    setOpenMobileMenu(null);
    setOpenMobileBranch(null);
  }

  return (
    <header className="redesign-header">
      <div className="redesign-header-main">
        <Logo />
        <div className="redesign-header-right">
          <nav className="redesign-utilities" aria-label="빠른 메뉴">
            {utilityLinks.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <a className="redesign-header-phone" href={siteConfig.contact.mainPhoneHref}>
            {siteConfig.contact.mainPhone}
          </a>
        </div>
        <button
          className="redesign-drawer-toggle"
          type="button"
          aria-label={drawerOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={drawerOpen}
          aria-controls="mobile-navigation"
          onClick={() => setDrawerOpen((open) => !open)}
        >
          <MenuIcon open={drawerOpen} />
        </button>
      </div>

      <nav className="redesign-category-bar" aria-label="주요 메뉴">
        <div className="redesign-category-inner">
          {navItems.map((item) => (
            <div
              className={`redesign-nav-item${
                openDesktopMenu === item.label ? " is-open" : ""
              }`}
              key={item.label}
              onMouseEnter={() => openDesktop(item.label)}
              onMouseLeave={scheduleDesktopClose}
              onFocus={() => {
                if (openDesktopMenu !== item.label) {
                  openDesktop(item.label);
                }
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  scheduleDesktopClose();
                }
              }}
            >
              <Link
                href={item.href}
                onClick={item.label === "전체판매상품" ? navigateToMaterials : undefined}
              >
                {item.label}
              </Link>
              <button
                type="button"
                aria-label={`${item.label} 하위 메뉴 ${
                  openDesktopMenu === item.label ? "닫기" : "열기"
                }`}
                aria-expanded={openDesktopMenu === item.label}
                onClick={() => {
                  if (openDesktopMenu === item.label) {
                    closeDesktopMenu();
                  } else {
                    openDesktop(item.label);
                  }
                }}
              >
                <span aria-hidden="true">
                  {openDesktopMenu === item.label ? "−" : "+"}
                </span>
              </button>
              {openDesktopMenu === item.label && (
                item.label === "전체판매상품" ? (
                  <div
                    className="redesign-dropdown is-products"
                    ref={productMenuRef}
                    onMouseEnter={clearCloseTimer}
                    onMouseLeave={scheduleDesktopClose}
                  >
                    <div className="redesign-menu-column redesign-menu-primary">
                      {productLinks.map((category) => (
                        <div
                          className={`redesign-menu-category-wrap${
                            activeProductCategory === category.label ? " is-active" : ""
                          }`}
                          key={category.label}
                        >
                          <Link
                            className={`redesign-menu-row${
                              activeProductCategory === category.label ? " is-active" : ""
                            }`}
                            href={category.href}
                            onMouseEnter={(event) =>
                              activateProductCategory(category, event.currentTarget)
                            }
                            onFocus={(event) =>
                              activateProductCategory(category, event.currentTarget)
                            }
                            onClick={closeDesktopMenu}
                          >
                            <span>{category.label}</span>
                            {category.children?.length ? (
                              <b aria-hidden="true">&gt;</b>
                            ) : null}
                          </Link>
                          {activeProductCategory === category.label && (
                            <div
                              className={`redesign-menu-column redesign-menu-secondary${
                                flipSecondLevelPanel ? " is-flipped" : ""
                              }${
                                alignProductCategoryToBottom ? " is-bottom-aligned" : ""
                              }`}
                            >
                              {category.children?.map((node) => (
                                <div
                                  className={`redesign-menu-item-wrap${
                                    activeThirdLevelKey === node.label ? " is-active" : ""
                                  }`}
                                  key={node.label}
                                >
                                  <Link
                                    className={`redesign-menu-row${
                                      activeThirdLevelKey === node.label
                                        ? " is-active"
                                        : ""
                                    }`}
                                    href={node.href}
                                    onMouseEnter={(event) =>
                                      activateProductItem(node, event.currentTarget)
                                    }
                                    onFocus={(event) =>
                                      activateProductItem(node, event.currentTarget)
                                    }
                                    onClick={closeDesktopMenu}
                                  >
                                    <span>{node.label}</span>
                                    {node.children?.length ? (
                                      <b aria-hidden="true">&gt;</b>
                                    ) : null}
                                  </Link>
                                  {node.children?.length &&
                                    activeThirdLevelKey === node.label && (
                                      <div
                                        className={`redesign-menu-column redesign-menu-tertiary${
                                          flipThirdLevelPanel ? " is-flipped" : ""
                                        }${
                                          alignProductItemToBottom
                                            ? " is-bottom-aligned"
                                            : ""
                                        }`}
                                      >
                                        {node.children.map((child) => (
                                          <Link
                                            className="redesign-menu-row"
                                            href={child.href}
                                            key={child.href}
                                            onClick={closeDesktopMenu}
                                          >
                                            <span>{child.label}</span>
                                          </Link>
                                        ))}
                                      </div>
                                    )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div
                    className="redesign-dropdown is-board"
                    onMouseEnter={clearCloseTimer}
                    onMouseLeave={scheduleDesktopClose}
                  >
                    {boardLinks.map((child) => (
                      <Link href={child.href} key={child.href} onClick={closeDesktopMenu}>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )
              )}
            </div>
          ))}
          <Link href="/about">회사소개</Link>
          <Link href="/projects">현장사진</Link>
          <Link href="/#materials-section" onClick={navigateToMaterials}>
            자재 둘러보기
          </Link>
        </div>
      </nav>

      <div
        className={`redesign-drawer-backdrop${drawerOpen ? " is-open" : ""}`}
        aria-hidden="true"
        onClick={closeDrawer}
      />
      <aside
        className={`redesign-drawer${drawerOpen ? " is-open" : ""}`}
        id="mobile-navigation"
        aria-label="모바일 메뉴"
        aria-hidden={!drawerOpen}
        inert={!drawerOpen}
      >
        <div className="redesign-drawer-top">
          <Logo />
          <button type="button" aria-label="메뉴 닫기" onClick={closeDrawer}>
            ×
          </button>
        </div>
        <nav>
          {navItems.map((item) => (
            <div className="redesign-mobile-nav-item" key={item.label}>
              <div className="redesign-mobile-row">
                <Link
                  href={item.href}
                  onClick={item.label === "전체판매상품" ? navigateToMaterials : closeDrawer}
                >
                  {item.label}
                </Link>
                <button
                  type="button"
                  aria-label={`${item.label} 하위 메뉴 ${
                    openMobileMenu === item.label ? "닫기" : "열기"
                  }`}
                  aria-expanded={openMobileMenu === item.label}
                  onClick={() => {
                    setOpenMobileBranch(null);
                    setOpenMobileMenu((current) =>
                      current === item.label ? null : item.label,
                    );
                  }}
                >
                  {openMobileMenu === item.label ? "−" : "+"}
                </button>
              </div>
              {openMobileMenu === item.label && (
                <MobileMenuBranch
                  nodes={item.children}
                  path={item.label}
                  openPath={openMobileBranch}
                  setOpenPath={setOpenMobileBranch}
                  closeDrawer={closeDrawer}
                />
              )}
            </div>
          ))}
          {utilityLinks.map((item) => (
            <Link
              className="redesign-mobile-single"
              href={item.href}
              key={item.href}
              onClick={closeDrawer}
            >
              {item.label}
            </Link>
          ))}
          <Link
            className="redesign-mobile-single"
            href="/#materials-section"
            onClick={navigateToMaterials}
          >
            자재 둘러보기
          </Link>
        </nav>
        <div className="redesign-drawer-contact">
          <span>대표번호</span>
          <a href={siteConfig.contact.mainPhoneHref}>{siteConfig.contact.mainPhone}</a>
          <span>빠른상담</span>
          <a href={siteConfig.contact.quickConsultPhoneHref}>
            {siteConfig.contact.quickConsultPhone}
          </a>
          <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
        </div>
      </aside>
    </header>
  );
}
