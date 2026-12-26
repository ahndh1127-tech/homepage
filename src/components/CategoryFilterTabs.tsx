"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type CategoryFilterTab = {
  key: string;
  label: string;
  href: string;
  isActive: boolean;
  options: {
    label: string;
    href: string;
    isActive: boolean;
  }[];
};

export default function CategoryFilterTabs({
  tabs,
}: {
  tabs: CategoryFilterTab[];
}) {
  const [openGroupKey, setOpenGroupKey] = useState<string | null>(null);
  const tabsRef = useRef<HTMLElement>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  function cancelClose() {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    closeTimeout.current = null;
  }

  function scheduleClose() {
    cancelClose();
    closeTimeout.current = setTimeout(() => setOpenGroupKey(null), 140);
  }

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        tabsRef.current?.contains(event.target)
      ) {
        return;
      }
      setOpenGroupKey(null);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      if (closeTimeout.current) clearTimeout(closeTimeout.current);
    };
  }, []);

  return (
    <nav
      className="category-filter-tabs"
      aria-label="상품 카테고리"
      ref={tabsRef}
    >
      {tabs.map((tab) => {
        const hasOptions = tab.options.length > 0;
        const isOpen = openGroupKey === tab.key;
        const popoverId = `category-filter-options-${tab.key}`;

        return (
          <div
            className={`category-filter-tab${tab.isActive ? " is-active" : ""}${
              isOpen ? " is-open" : ""
            }${hasOptions ? " has-options" : ""}`}
            key={tab.key}
            onMouseEnter={hasOptions ? () => {
              cancelClose();
              setOpenGroupKey(tab.key);
            } : undefined}
            onMouseLeave={hasOptions ? scheduleClose : undefined}
            onFocusCapture={hasOptions ? () => {
              cancelClose();
              setOpenGroupKey(tab.key);
            } : undefined}
            onBlurCapture={
              hasOptions
                ? (event) => {
                    if (
                      !event.currentTarget.contains(
                        event.relatedTarget as Node | null,
                      )
                    ) {
                      scheduleClose();
                    }
                  }
                : undefined
            }
          >
            <Link
              className="category-filter-tab-link"
              href={tab.href}
              aria-current={tab.isActive ? "page" : undefined}
            >
              {tab.label}
            </Link>
            {hasOptions && (
              <>
                <button
                  className="category-filter-tab-toggle"
                  type="button"
                  aria-label={`${tab.label} 하위 분류 열기`}
                  aria-expanded={isOpen}
                  aria-controls={popoverId}
                  onClick={() => {
                    cancelClose();
                    setOpenGroupKey(tab.key);
                  }}
                >
                  <span aria-hidden="true" />
                </button>
                <div
                  className="category-filter-popover"
                  id={popoverId}
                  aria-label={`${tab.label} 하위 분류`}
                  aria-hidden={!isOpen}
                >
                  {tab.options.map((option) => (
                    <Link
                      className={option.isActive ? "is-active" : ""}
                      href={option.href}
                      key={option.href}
                      aria-current={option.isActive ? "page" : undefined}
                    >
                      {option.label}
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        );
      })}
    </nav>
  );
}
