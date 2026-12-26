import { categories, categoryNavigation, FILTER_SLUGS } from "./categories";

export type JointGroup =
  | "사이드핑거"
  | "솔리드"
  | "탑핑거조인"
  | "탑핑거";

export type Product = {
  id: string;
  slug: string;
  name: string;
  detail: string;
  subcategoryName?: string;
  subGroup?: string;
  jointType?: string;
  jointGroup?: JointGroup;
  woodSpecies?: string;
  tags?: string[];
  keywords?: string[];
  spec?: string;
  sizeGroup?: string;
  price?: number;
  categorySlug: string;
  categoryName: string;
  summary: string;
  specs: { label: string; value: string }[];
  purchaseNotes: string[];
  filterSlugs: string[];
  createdAt: string;
  badge?: string;
  image: string;
};

const productCategorySlugs = new Set([
  "wood-diy",
  "plywood-board",
  "timber-stair",
]);

export const products: Product[] = categoryNavigation
  .filter((category) => productCategorySlugs.has(category.slug))
  .flatMap((category) => {
    const image =
      categories.find((item) => item.slug === category.slug)?.image ?? "";

    return (category.filterGroups ?? []).flatMap((filterGroup) => {
      const subItems = filterGroup.options.filter((option) => option.slug);
      const preferredOrder: string[] =
        category.slug === "wood-diy" &&
        filterGroup.slug === FILTER_SLUGS.structural.lumber
          ? [
              FILTER_SLUGS.structural.canadian,
              FILTER_SLUGS.structural.european,
              FILTER_SLUGS.structural.northAmerican,
              FILTER_SLUGS.structural.medium,
            ]
          : [];
      const orderedSubItems = preferredOrder.length
        ? [
            ...preferredOrder.flatMap((slug) =>
              subItems.filter((item) => item.slug === slug),
            ),
            ...subItems.filter((item) => !preferredOrder.includes(item.slug)),
          ]
        : subItems;
      const cardItems = orderedSubItems.length
        ? orderedSubItems
        : [{ name: filterGroup.name, slug: filterGroup.slug }];

      return cardItems.map((item) => {
        const slug = `${category.slug}-${filterGroup.slug}-${item.slug}`;
        return {
          id: slug,
          slug,
          name: item.name,
          detail: filterGroup.name,
          subcategoryName: filterGroup.name,
          categorySlug: category.slug,
          categoryName: category.name,
          summary: `${item.name} 상품 정보입니다.`,
          specs: [{ label: "소항목", value: filterGroup.name }],
          purchaseNotes: [],
          filterSlugs: [filterGroup.slug, item.slug],
          createdAt: "2026-12-26",
          image,
        };
      });
    });
  });
