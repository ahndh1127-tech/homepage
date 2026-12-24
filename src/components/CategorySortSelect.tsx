"use client";

import { usePathname, useRouter } from "next/navigation";

type SortOrder = "newest" | "price-asc" | "price-desc";

export default function CategorySortSelect({
  value,
  groupFilters,
  selectedGroups,
}: {
  value: SortOrder;
  groupFilters: Record<string, string>;
  selectedGroups: string[];
}) {
  const router = useRouter();
  const pathname = usePathname();

  function updateSort(nextSort: SortOrder) {
    const params = new URLSearchParams();
    selectedGroups.forEach((groupKey) => {
      params.set(`filters[${groupKey}]`, groupFilters[groupKey] ?? "");
    });
    if (nextSort !== "newest") params.set("sort", nextSort);

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return (
    <label className="category-sort">
      <span className="sr-only">상품 정렬</span>
      <select
        value={value}
        onChange={(event) => updateSort(event.target.value as SortOrder)}
      >
        <option value="newest">신상품순</option>
        <option value="price-asc">낮은가격순</option>
        <option value="price-desc">높은가격순</option>
      </select>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m7 10 5 5 5-5" />
      </svg>
    </label>
  );
}
