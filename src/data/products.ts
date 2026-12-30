import { categories, categoryNavigation, FILTER_SLUGS } from "./categories";
import { woodDiyProducts } from "./woodDiyProducts";

export type JointGroup =
  | "사이드핑거"
  | "솔리드"
  | "탑핑거조인"
  | "탑핑거";

export type ProductVariant = {
  id: string;
  label: string;
  value: string;
  keywords: string[];
  price: 0;
};

export type ProductVariantGroup = {
  id: string;
  name: string;
  keywords: string[];
  count: number;
  summary?: string;
  variants: ProductVariant[];
  price: 0;
};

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
  price: 0;
  categorySlug: string;
  categoryName: string;
  summary: string;
  specs: { label: string; value: string; price: 0 }[];
  variants: ProductVariant[];
  variantGroups: ProductVariantGroup[];
  purchaseNotes: string[];
  filterSlugs: string[];
  createdAt: string;
  badge?: string;
  image: string;
};

const lengths = [
  "8˝(2400mm)",
  "10˝(3000mm)",
  "12˝(3600mm)",
  "14˝(4200mm)",
  "16˝(4800mm)",
  "18˝(5400mm)",
  "20˝(6000mm)",
];
const longLengths = lengths.slice(2);

function variantGroup(
  productSlug: string,
  name: string,
  count: number,
  specs: string[],
  summary?: string,
  keywords: string[] = [],
): ProductVariantGroup {
  return {
    id: `${productSlug}-${name.toLowerCase().replace(/[^a-z0-9가-힣]+/g, "-")}`,
    name,
    keywords: [...new Set([name, ...keywords])],
    count,
    summary:
      summary ??
      (specs.length === 0 && count > 0
        ? `${count}종 · 세부 규격은 직접 입력해 주세요.`
        : undefined),
    variants: specs.map((spec, index) => ({
      id: `${productSlug}-${index + 1}`,
      label: spec,
      value: spec,
      keywords: [...new Set([name, spec, ...keywords])],
      price: 0,
    })),
    price: 0,
  };
}

function structureGroups(
  productSlug: string,
  lengthsForSize: Record<string, string[]>,
  requestedCounts: Record<string, number>,
  grades: string[],
): ProductVariantGroup[] {
  return Object.entries(lengthsForSize).flatMap(([size, options]) =>
    grades.map((grade) =>
      variantGroup(
        `${productSlug}-${size}-${grade}`,
        `${size} · ${grade}`,
        requestedCounts[size] ?? options.length,
        options,
        `${requestedCounts[size] ?? options.length}종 요청 · 원본 목록에 있는 ${options.length}개 규격${options.length < (requestedCounts[size] ?? options.length) ? " (나머지는 직접입력)" : ""}`,
        [size, size.replace("×", "x"), grade],
      ),
    ),
  );
}

const woodVariants: Record<string, ProductVariantGroup[]> = {
  [FILTER_SLUGS.structural.european]: structureGroups(
    "european",
    {
      "2×4": lengths,
      "2×6": lengths,
      "2×8": longLengths,
      "2×10": longLengths,
      "2×12": longLengths,
    },
    { "2×4": 8, "2×6": 8, "2×8": 5, "2×10": 7, "2×12": 5 },
    ["유럽 PRIMUM"],
  ),
  [FILTER_SLUGS.structural.canadian]: structureGroups(
    "canadian",
    {
      "2×4": lengths,
      "2×6": lengths,
      "2×8": longLengths,
      "2×10": ["08˝(2400mm)", ...longLengths],
      "2×12": longLengths,
    },
    { "2×4": 7, "2×6": 7, "2×8": 5, "2×10": 6, "2×12": 5 },
    ["캐나다 JAS", "캐나다 TWIN BEDA"],
  ),
  [FILTER_SLUGS.structural.northAmerican]: [
    variantGroup("north-american-2x10", "2×10", 1, ["20˝(6000mm) · 38×235×6000mm"]),
    variantGroup("north-american-2x12", "2×12", 2, [
      "18˝(5400mm) · 38×286×5400mm",
      "20˝(6000mm) · 38×286×6000mm",
    ]),
  ],
  [FILTER_SLUGS.structural.medium]: [
    variantGroup("il-j-grade", "IL J-Grade 중목 구조재", 2, [
      "간주 DIY 각재 CNC가공 · 38×105×3660mm",
      "간주 DIY 각재 CNC가공 · 38×105×2985mm",
    ]),
  ],
  [FILTER_SLUGS.engineered.glulam]: [
    variantGroup(
      "glulam-120",
      "글루램 폭 120mm",
      7,
      [],
      "7종 · 120×120~120×300×11700mm (세부 치수는 직접입력)",
    ),
    variantGroup("glulam-140", "글루램 폭 140mm", 5, [
      "140×240×7200mm",
      "140×240×11700mm",
      "140×300×7200mm",
      "140×300×11700mm",
      "140×400×11700mm",
    ]),
  ],
  [FILTER_SLUGS.engineered.paralam]: [
    variantGroup("paralam-89", "PSL 폭 89mm", 4, [], "PSL 폭 89mm (4종)"),
    variantGroup("paralam-133", "PSL 폭 133mm", 4, [], "PSL 폭 133mm (4종)"),
    variantGroup("paralam-board", "PSL 보드", 2, ["9T", "12T"]),
  ],
  [FILTER_SLUGS.engineered.rimboard]: [
    variantGroup("rimboard-lsl", "LSL", 2, [
      "30×302×4873mm",
      "32×241×4873mm",
    ]),
  ],
  [FILTER_SLUGS.wood.treated]: [
    variantGroup("treated-lumber", "방부목 각재·주문제작", 9, []),
    variantGroup("treated-deck", "방부목 데크재", 3, []),
    variantGroup("treated-rainscreen", "레인스크린 방부 쫄대·찬넬 사이딩", 3, []),
  ],
  [FILTER_SLUGS.wood.syntheticDeck]: [
    variantGroup("synthetic-deck", "합성목재 데크재·커버보드", 4, []),
    variantGroup("synthetic-accessories", "데크 클립·발포폼 부자재", 3, []),
  ],
  [FILTER_SLUGS.wood.decking]: [
    variantGroup("hardwood-deck", "하드우드 데크재", 7, []),
    variantGroup("softwood-deck", "루나우드·적삼목·시베리안 라취 데크재", 4, []),
    variantGroup("acq-deck", "ACQ H3등급 방부목 데크재", 3, []),
    variantGroup("wpc-deck", "합성목재 데크·커버보드", 4, []),
    variantGroup("deck-clips", "데크 클립", 2, []),
  ],
  [FILTER_SLUGS.wood.thermowood]: [
    variantGroup("thermowood-cladding", "루바/인테리어 마감재", 5, []),
    variantGroup("thermowood-deck", "천연데크재", 2, []),
  ],
};

const plywoodVariants: Record<string, ProductVariantGroup[]> = {
  [FILTER_SLUGS.board.osb]: [
    variantGroup("osb-canada", "캐나다", 3, ["8mm · 4×8(1220×2440mm)", "11.1mm · 4×8(1220×2440mm)", "18.3mm · 4×8(1220×2440mm)"]),
    variantGroup("osb-malaysia", "말레이지아", 3, ["8mm · 4×8(1220×2440mm)", "11.1mm · 4×8(1220×2440mm)", "18.3mm · 4×8(1220×2440mm)"]),
    variantGroup("osb-chile", "칠레", 3, ["8mm · 4×8(1220×2440mm)", "11.1mm · 4×8(1220×2440mm)", "18.3mm · 4×8(1220×2440mm)"]),
    variantGroup("osb-brazil", "브라질", 1, ["9mm · 4×8(1220×2440mm)"]),
  ],
  [FILTER_SLUGS.board.mdf]: [
    variantGroup("mdf", "M·D·F", 9, ["3mm", "6mm", "9mm", "12mm", "15mm", "18mm", "22mm", "25mm", "30mm"].map((size) => `${size} · 4×8(1220×2440mm)`)),
  ],
  [FILTER_SLUGS.plywood.general]: [
    variantGroup("plywood-general", "일반합판", 5, [
      "2.7mm · 3×6(910×1820mm)", "2.7mm · 4×8(1220×2440mm)",
      "4.8mm · 4×8(1220×2440mm)", "8.5mm · 4×8(1220×2440mm)", "11.5mm · 4×8(1220×2440mm)",
    ]),
  ],
  [FILTER_SLUGS.plywood.waterproof]: [
    variantGroup("plywood-waterproof", "내수합판", 7, [
      "12mm · 3×6(910×1820mm)", "12mm · 4×8(1220×2440mm)",
      "15mm · 4×8(1220×2440mm)", "18mm · 4×8(1220×2440mm)",
      "22mm · 4×8(1220×2440mm)", "25mm · 4×8(1220×2440mm)", "30mm · 4×8(1220×2440mm)",
    ]),
  ],
};

const timberVariants: Record<string, ProductVariantGroup[]> = {
  [FILTER_SLUGS.timber.solidFingerJoint]: [
    variantGroup("solid-finger-joint", "집성판 규격 문의", 0, [], "세부 규격은 직접 입력해 주세요."),
  ],
  [FILTER_SLUGS.timber.stair]: [
    variantGroup("stair-tread", "집성계단 디딤판", 4, [
      "15mm · 300×3600mm(챌판)",
      "18mm · 300×3600mm(챌판)",
      "24mm · 300×3600mm(챌판)",
      "38mm · 300×3600mm(디딤판)",
    ]),
  ],
};

function variantsFor(
  categorySlug: string,
  filterGroupSlug: string,
  itemSlug: string,
): ProductVariantGroup[] {
  const catalog =
    categorySlug === "wood-diy"
      ? woodVariants
      : categorySlug === "plywood-board"
        ? plywoodVariants
        : timberVariants;
  return catalog[itemSlug] ?? catalog[filterGroupSlug] ?? [];
}

const productCategorySlugs = new Set([
  "wood-diy",
  "plywood-board",
  "timber-stair",
]);

export const products: Product[] = categoryNavigation
  .filter((category) => productCategorySlugs.has(category.slug))
  .flatMap((category) => {
    if (category.slug === "wood-diy") return woodDiyProducts;

    const image =
      categories.find((item) => item.slug === category.slug)?.image ?? "";

    return (category.filterGroups ?? []).flatMap((filterGroup) => {
      const subItems = filterGroup.options.filter((option) => option.slug);
      const cardItems = subItems.length
        ? subItems
        : [{ name: filterGroup.name, slug: filterGroup.slug }];

      return cardItems.map((item) => {
        const slug = `${category.slug}-${filterGroup.slug}-${item.slug}`;
        const variantGroups = variantsFor(category.slug, filterGroup.slug, item.slug);
        const variants = variantGroups.flatMap((group) => group.variants);
        return {
          id: slug,
          slug,
          name: item.name,
          detail: filterGroup.name,
          subcategoryName: filterGroup.name,
          categorySlug: category.slug,
          categoryName: category.name,
          summary: `${item.name} 상품 정보입니다.`,
          keywords: [
            category.name,
            filterGroup.name,
            item.name,
            ...variantGroups.flatMap((group) => group.keywords),
          ],
          specs: [
            { label: "소항목", value: filterGroup.name, price: 0 },
            ...variantGroups.map((group) => ({
              label: group.name,
              value: group.summary ?? `${group.count}종`,
              price: 0 as const,
            })),
          ],
          variants,
          variantGroups,
          purchaseNotes: [],
          filterSlugs: [filterGroup.slug, item.slug],
          createdAt: "2026-12-26",
          image,
          price: 0 as const,
        };
      });
    });
  });
