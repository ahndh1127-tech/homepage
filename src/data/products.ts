import {
  CATEGORY_SLUGS,
  FILTER_SLUGS,
  timberHandrailFilterGroup,
  timberHandrailSetFilterGroup,
  timberJointFilterGroups,
  premiumLaminatedFilterGroup,
  roundTimberFilterGroup,
  timberSquareFilterGroup,
  timberStairTreadFilterGroups,
} from "./categories";

export type JointGroup =
  | "사이드핑거"
  | "솔리드"
  | "탑 핑거조인"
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
  price: number;
  vat: "포함" | "별도";
  unit: string;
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

const standardPurchaseNotes = [
  "재단 및 주문 제작 상품은 주문 확정 후 교환·반품이 어렵습니다. 규격과 수량을 확인해 주세요.",
  "천연 목재는 수종 특성상 휘는 방향, 옹이, 색상과 결이 제품마다 다를 수 있습니다.",
  "상품 크기와 배송 지역에 따라 택배 또는 화물차 직배송으로 출고되며 배송비가 달라질 수 있습니다.",
  "화물 직배송은 현장 진입 여건과 하차 조건을 사전에 확인해 주세요.",
];

function createDemoProduct(
  id: string,
  name: string,
  categorySlug: string,
  categoryName: string,
  filterSlugs: string[],
  detail = "규격별 문의",
): Product {
  return {
    id,
    slug: id,
    name,
    detail,
    price: 35000,
    vat: "별도",
    unit: "개",
    categorySlug,
    categoryName,
    summary: `${name} 상품입니다.`,
    specs: [
      { label: "규격", value: "규격별 문의" },
      { label: "판매 단위", value: "개" },
    ],
    purchaseNotes: standardPurchaseNotes,
    filterSlugs,
    createdAt: "2026-07-10",
    image:
      "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=900&q=85",
  };
}

type StructuralProductInput = {
  id: string;
  name: string;
  sizeGroup: string;
  spec: string;
  originFilter: string;
  originName: string;
};

function createStructuralProduct({
  id,
  name,
  sizeGroup,
  spec,
  originFilter,
  originName,
}: StructuralProductInput): Product {
  return {
    id,
    slug: id,
    name,
    detail: `${sizeGroup} · ${spec}`,
    subcategoryName: "구조재",
    spec,
    sizeGroup,
    price: 35000,
    vat: "별도",
    unit: "개",
    categorySlug: CATEGORY_SLUGS.woodDiy,
    categoryName: "목재·DIY 재단",
    summary: `${name} 상품입니다. 길이와 재단 가능 여부는 주문 전 확인해 주세요.`,
    specs: [
      { label: "규격", value: spec },
      { label: "규격 분류", value: sizeGroup },
      { label: "원산지", value: originName },
      { label: "판매 단위", value: "개" },
    ],
    purchaseNotes: standardPurchaseNotes,
    filterSlugs: [FILTER_SLUGS.structural.lumber, originFilter],
    createdAt: "2026-12-24",
    image:
      "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=900&q=85",
  };
}

const structuralProducts: Product[] = [
  ...([
    ["european-2x4-08", "유럽산 구조목 각재 2x4-8자 (38x89x2400mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조재", "2×4", "38x89x2400mm"],
    ["european-2x4-09", "유럽산 구조재 2x4-9자 (38x89mm) 목조주택 건축용 구조목", "2×4", "38x89mm"],
    ["european-2x4-10", "유럽산 구조재 2x4-10자 (38x89mm) 목조주택 건축용 구조목", "2×4", "38x89mm"],
    ["european-2x4-12", "유럽산 구조목 각재 2x4-12자 (38x89x3600mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조재", "2×4", "38x89x3600mm"],
    ["european-2x4-14", "유럽산 구조재 2x4-14자 (38x89x4200mm) 목조주택 건축용 구조목", "2×4", "38x89x4200mm"],
    ["european-2x4-16", "유럽산 구조재 2x4-16자 (38x89x4800mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×4", "38x89x4800mm"],
    ["european-2x4-18", "유럽산 구조재 2x4-18자 (38x89x5400mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×4", "38x89x5400mm"],
    ["european-2x4-20", "유럽산 구조재 2x4-20자 (38x89mm) 목조주택 건축용 구조목", "2×4", "38x89mm"],
    ["european-2x6-08", "유럽산 구조재 2x6-8자 (38x140x2400mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×6", "38x140x2400mm"],
    ["european-2x6-09", "유럽산 구조재 2x6-9자 (38x140mm) 목조주택 구조목 건축용", "2×6", "38x140mm"],
    ["european-2x6-10", "유럽산 구조재 2x6-10자 (38x140mm) DIY 맞춤재단 CNC가공 목조주택 구조목 건축용", "2×6", "38x140mm"],
    ["european-2x6-12", "유럽산 구조재 2x6-12자 (38x140x3600mm) 목조주택 건축용 구조목", "2×6", "38x140x3600mm"],
    ["european-2x6-14", "유럽산 구조재 2x6-14자 (38x140x4200mm) 목조주택 건축용 구조목", "2×6", "38x140x4200mm"],
    ["european-2x6-16", "유럽산 구조재 2x6-16자 (38x140x4800mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×6", "38x140x4800mm"],
    ["european-2x6-18", "유럽산 구조재 2x6-18자 (38x140mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×6", "38x140mm"],
    ["european-2x6-20", "유럽산 구조재 2x6-20자 (38x140mm) 목조주택 건축용 구조목", "2×6", "38x140mm"],
    ["european-2x10-14", "유럽산 구조재 2x10-14자 (38x235mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×10", "38x235mm"],
    ["european-2x10-16", "유럽산 구조재 2x10-16자 (38x235mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×10", "38x235mm"],
    ["european-2x10-18", "유럽산 구조재 2x10-18자 (38x235mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×10", "38x235mm"],
    ["european-2x10-20", "유럽산 구조재 2x10-20자 (38x235mm) 목조주택 건축용 구조목", "2×10", "38x235mm"],
    ["european-2x12-12", "유럽산 구조재 2x12-12자 (38x286x3600mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×12", "38x286x3600mm"],
    ["european-2x12-14", "유럽산 구조재 2x12-14자 (38x286mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×12", "38x286mm"],
    ["european-2x12-16", "유럽산 구조재 2x12-16자 (38x286x4800mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×12", "38x286x4800mm"],
    ["european-2x12-18", "유럽산 구조재 2x12-18자 (38x286x5400mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×12", "38x286x5400mm"],
    ["european-2x12-20", "유럽산 구조재 2x12-20자 (38x286mm) 목조주택 건축용 구조목", "2×12", "38x286mm"],
  ] as const).map(([id, name, sizeGroup, spec]) =>
    createStructuralProduct({
      id,
      name,
      sizeGroup,
      spec,
      originFilter: FILTER_SLUGS.structural.european,
      originName: "유럽산",
    }),
  ),
  ...([
    ["canadian-2x4-08", "캐나다산 구조재 2x4-8자 (38x89x2400mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×4", "38x89x2400mm"],
    ["canadian-2x4-10", "캐나다산 구조재 2x4-10자 (38x89x3000mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×4", "38x89x3000mm"],
    ["canadian-2x4-12", "캐나다산 구조재 2x4-12자 (38x89x3600mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×4", "38x89x3600mm"],
    ["canadian-2x4-14", "캐나다산 구조재 2x4-14자 (38x89x4200mm) 목조주택 건축용 구조목", "2×4", "38x89x4200mm"],
    ["canadian-2x4-16", "캐나다산 구조재 2x4-16자 (38x89x4800mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×4", "38x89x4800mm"],
    ["canadian-2x4-18", "캐나다산 구조재 2x4-18자 (38x89x5400mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×4", "38x89x5400mm"],
    ["canadian-2x4-20", "캐나다산 구조재 2x4-20자 (38x89x6000mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×4", "38x89x6000mm"],
    ["canadian-2x6-08", "캐나다산 구조재 2x6-8자 (38x140x2400mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×6", "38x140x2400mm"],
    ["canadian-2x6-10", "캐나다산 구조재 2x6-10자 (38x140x3000mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×6", "38x140x3000mm"],
    ["canadian-2x6-12", "캐나다산 구조재 2x6-12자 (38x140x3600mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×6", "38x140x3600mm"],
    ["canadian-2x6-14", "캐나다산 구조재 2x6-14자 (38x140x4200mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×6", "38x140x4200mm"],
    ["canadian-2x6-16", "캐나다산 구조재 2x6-16자 (38x140x4800mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×6", "38x140x4800mm"],
    ["canadian-2x6-18", "캐나다산 구조재 2x6-18자 (38x140x5400mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×6", "38x140x5400mm"],
    ["canadian-2x6-20", "캐나다산 구조재 2x6-20자 (38x140x6000mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×6", "38x140x6000mm"],
    ["canadian-2x8-12", "캐나다산 구조재 2x8-12자 (38x184x3600mm) DIY 맞춤재단 CNC가공 목조주택 구조목 건축용", "2×8", "38x184x3600mm"],
    ["canadian-2x8-14", "캐나다산 구조목 2x8-14자 (38x184x4200mm) 가구 DIY 맞춤재단", "2×8", "38x184x4200mm"],
    ["canadian-2x8-16", "캐나다산 구조재 2x8-16자 (38x184x4800mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×8", "38x184x4800mm"],
    ["canadian-2x8-18", "캐나다산 구조재 2x8-18자 (38x184x5400mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×8", "38x184x5400mm"],
    ["canadian-2x8-20", "캐나다산 구조재 2x8-20자 (38x184x6000mm) DIY 맞춤재단 CNC가공 목조주택 구조목 건축용", "2×8", "38x184x6000mm"],
    ["canadian-2x10-08", "캐나다산 구조재 2x10-08자 (38x235x2400mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×10", "38x235x2400mm"],
    ["canadian-2x10-12", "캐나다산 구조재 2x10-12자 (38x235x3600mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×10", "38x235x3600mm"],
    ["canadian-2x10-14", "캐나다산 구조재 2x10-14자 (38x235x4200mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×10", "38x235x4200mm"],
    ["canadian-2x10-16", "캐나다산 구조재 2x10-16자 (38x235x4800mm) 목조주택 건축용 구조목", "2×10", "38x235x4800mm"],
    ["canadian-2x10-18", "캐나다산 구조재 2x10-18자 (38x235x5400mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×10", "38x235x5400mm"],
    ["canadian-2x10-20", "캐나다산 구조재 2x10-20자 (38x235x6000mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×10", "38x235x6000mm"],
    ["canadian-2x12-12", "캐나다산 구조재 2x12-12자 (38x286x3600mm) 목조주택 건축용 구조목", "2×12", "38x286x3600mm"],
    ["canadian-2x12-14", "캐나다산 구조재 2x12-14자 (38x286x4200mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×12", "38x286x4200mm"],
    ["canadian-2x12-16", "캐나다산 구조재 2x12-16자 (38x286x4800mm) 목조주택 건축용 구조목", "2×12", "38x286x4800mm"],
    ["canadian-2x12-18", "캐나다산 구조재 2x12-18자 (38x286mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×12", "38x286mm"],
    ["canadian-2x12-20", "캐나다산 구조재 2x12-20자 (38x286x6000mm) DIY 맞춤재단 CNC가공 목조주택 건축용 구조목", "2×12", "38x286x6000mm"],
  ] as const).map(([id, name, sizeGroup, spec]) =>
    createStructuralProduct({
      id,
      name,
      sizeGroup,
      spec,
      originFilter: FILTER_SLUGS.structural.canadian,
      originName: "캐나다산",
    }),
  ),
  ...([
    ["north-american-2x10-20", "북미산 구조재 2x10 -20자 (38x235x6000mm) DIY 맞춤재단 CNC가공 목조주택 구조목 건축용", "2×10", "38x235x6000mm"],
    ["north-american-2x12-18", "북미산 구조재 2x12 -18자 (38x286x5400mm) DIY 맞춤재단 CNC가공 목조주택 구조목 건축용", "2×12", "38x286x5400mm"],
    ["north-american-2x12-20", "북미산 구조재 2x12 -20자 (38x286x6000mm) DIY 맞춤재단 CNC가공 목조주택 구조목 건축용", "2×12", "38x286x6000mm"],
  ] as const).map(([id, name, sizeGroup, spec]) =>
    createStructuralProduct({
      id,
      name,
      sizeGroup,
      spec,
      originFilter: FILTER_SLUGS.structural.northAmerican,
      originName: "북미산",
    }),
  ),
  ...([
    ["medium-il-j-grade-3660", "IL J-Grade 중목 구조재 간주 (38x105x3660mm) DIY 각재 CNC가공", "간주", "38x105x3660mm"],
    ["medium-il-j-grade-2985", "IL J-Grade 중목 구조재 간주 (38x105x2985mm) DIY 각재 CNC가공", "간주", "38x105x2985mm"],
  ] as const).map(([id, name, sizeGroup, spec]) =>
    createStructuralProduct({
      id,
      name,
      sizeGroup,
      spec,
      originFilter: FILTER_SLUGS.structural.medium,
      originName: "IL J-Grade",
    }),
  ),
];

type CategorizedWoodProductInput = {
  id: string;
  name: string;
  subcategoryName: string;
  subGroup: string;
  spec: string;
  filterGroup: string;
  filterSlug: string;
  additionalFilterSlugs?: readonly string[];
};

function createCategorizedWoodProduct({
  id,
  name,
  subcategoryName,
  subGroup,
  spec,
  filterGroup,
  filterSlug,
  additionalFilterSlugs = [],
}: CategorizedWoodProductInput): Product {
  const isPack = spec.includes("/단");
  return {
    id,
    slug: id,
    name,
    detail: spec,
    subcategoryName,
    subGroup,
    spec,
    price: 35000,
    vat: "별도",
    unit: isPack ? "단" : "개",
    categorySlug: CATEGORY_SLUGS.woodDiy,
    categoryName: "목재·DIY 재단",
    summary: `${name} 상품입니다. 규격 및 재단 가능 여부는 주문 전 확인해 주세요.`,
    specs: [
      { label: "중분류", value: subcategoryName },
      { label: "세부 유형", value: subGroup },
      { label: "규격", value: spec },
      { label: "판매 단위", value: isPack ? "단" : "개" },
    ],
    purchaseNotes: standardPurchaseNotes,
    filterSlugs: [filterGroup, filterSlug, ...additionalFilterSlugs],
    createdAt: "2026-12-24",
    image:
      "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=900&q=85",
  };
}

const engineeredProducts: Product[] = [
  ...([
    ["glulam-120x120-11700", "공학목재 구조빔 글루램 120x120x11700mm 건축용 집성보", "120x120x11700mm"],
    ["glulam-120x180-11700", "공학목재 구조빔 글루램 120x180x11700mm 건축용 집성보", "120x180x11700mm"],
    ["glulam-120x210-11700", "공학목재 구조빔 글루램 120x210x11700mm 건축용 집성보", "120x210x11700mm"],
    ["glulam-120x240-11700", "공학목재 구조빔 글루램 120x240x11700mm 건축용 집성보", "120x240x11700mm"],
    ["glulam-120x270-11700", "공학목재 구조빔 글루램 120x270x11700mm 건축용 집성보", "120x270x11700mm"],
    ["glulam-120x300-11700", "공학목재 구조빔 글루램 120x300x11700mm 건축용 집성보", "120x300x11700mm"],
    ["glulam-140x240-7200", "공학목재 구조빔 글루램 140x240x7200mm 건축용 집성보", "140x240x7200mm"],
    ["glulam-140x240-11700", "공학목재 구조빔 글루램 140x240x11700mm 건축용 집성보", "140x240x11700mm"],
    ["glulam-140x300-7200", "공학목재 구조빔 글루램 140x300x7200mm 건축용 집성보", "140x300x7200mm"],
    ["glulam-140x300-11700", "공학목재 구조빔 글루램 140x300x11700mm 건축용 집성보", "140x300x11700mm"],
    ["glulam-140x400-11700", "공학목재 구조빔 글루램 140x400x11700mm 건축용 집성보", "140x400x11700mm"],
    ["glulam-120x150-11700", "공학목재 구조빔 글루램 120x150x11700mm 건축용 집성보", "120x150x11700mm"],
  ] as const).map(([id, name, spec]) =>
    createCategorizedWoodProduct({
      id,
      name,
      subcategoryName: "공학목재",
      subGroup: "글루램",
      spec,
      filterGroup: FILTER_SLUGS.engineered.lumber,
      filterSlug: FILTER_SLUGS.engineered.glulam,
    }),
  ),
  ...([
    ["paralam-89x302-7320", "웨어하우저 공학목재 페러램빔 PSL 89x302x7320mm 구조용", "89x302x7320mm"],
    ["paralam-89x241-7320", "웨어하우저 공학목재 페러램빔 PSL 89x241x7320mm 구조용", "89x241x7320mm"],
    ["paralam-board-12t", "페러램 PSL 보드 12T (10개/단)", "12T · 10개/단"],
    ["paralam-89x241-11890", "웨어하우저 공학목재 페러램빔 PSL 89x241x11890mm 구조용", "89x241x11890mm"],
    ["paralam-89x302-11890", "웨어하우저 공학목재 페러램빔 PSL 89x302x11890mm 구조용", "89x302x11890mm"],
    ["paralam-133x241-7320", "웨어하우저 공학목재 페러램빔 PSL 133x241x7320mm 구조용", "133x241x7320mm"],
    ["paralam-133x241-11890", "웨어하우저 공학목재 페러램빔 PSL 133x241x11890mm 구조용", "133x241x11890mm"],
    ["paralam-133x302-7320", "웨어하우저 공학목재 페러램빔 PSL 133x302x7320mm 구조용", "133x302x7320mm"],
    ["paralam-133x302-11890", "웨어하우저 공학목재 페러램빔 PSL 133x302x11890mm 구조용", "133x302x11890mm"],
    ["paralam-board-9t", "페러램 PSL 보드 9T (10개/단)", "9T · 10개/단"],
  ] as const).map(([id, name, spec]) =>
    createCategorizedWoodProduct({
      id,
      name,
      subcategoryName: "공학목재",
      subGroup: "페러램",
      spec,
      filterGroup: FILTER_SLUGS.engineered.lumber,
      filterSlug: FILTER_SLUGS.engineered.paralam,
    }),
  ),
  ...([
    ["rimboard-lsl-30x302-4873", "림보드 LSL 공학목재 30x302x4873mm 구조용", "30x302x4873mm"],
    ["rimboard-lsl-32x241-4873", "림보드 LSL 공학목재 32x241x4873mm 구조용", "32x241x4873mm"],
  ] as const).map(([id, name, spec]) =>
    createCategorizedWoodProduct({
      id,
      name,
      subcategoryName: "공학목재",
      subGroup: "림보드",
      spec,
      filterGroup: FILTER_SLUGS.engineered.lumber,
      filterSlug: FILTER_SLUGS.engineered.rimboard,
    }),
  ),
];

const treatedProducts: Product[] = [
  ...([
    ["treated-square-12ft-size-options", "ACQ H3등급 방부목 12자 각재 2x2~2x12 규격선택 외부용 DIY 맞춤재단 CNC가공", "방부목 각재·구조재", "12자 · 2x2~2x12 규격선택"],
    ["treated-square-2x2-12ft-six-pack", "ACQ H3등급 방부목 각재 2x2~12자 (38x38mm 6개/단) 외부용 구조재 DIY 맞춤재단 CNC가공", "방부목 각재·구조재", "2x2~12자 · 38x38mm · 6개/단"],
    ["treated-2x6-12ft", "[ACQ H3등급] 방부목 2x6-12자 (38x140mm) DIY 맞춤재단 CNC가공", "방부목 각재·구조재", "2x6-12자 · 38x140mm"],
    ["treated-2x6-16ft", "ACQ H3등급 방부목 각재 2x6-16자 (38x140mm) DIY 맞춤재단 CNC가공", "방부목 각재·구조재", "2x6-16자 · 38x140mm"],
    ["treated-square-4x4-4x6-options", "ACQ H3등급 방부목 각재 4x4 / 4x6 규격선택 외부용 DIY 맞춤재단 CNC가공", "방부목 각재·구조재", "4x4 / 4x6 규격선택"],
    ["treated-clover-5x5-12ft", "[ACQ 크로바] 방부목 5x5-12자 (120x120mm) DIY 맞춤재단 CNC가공", "방부목 각재·구조재", "5x5-12자 · 120x120mm"],
    ["treated-clover-6x6-12ft", "ACQ 크로바 방부목 6x6-12자 (143x143mm) DIY 맞춤재단 CNC가공", "방부목 각재·구조재", "6x6-12자 · 143x143mm"],
    ["treated-h3-2x4-12ft", "[ACQ H3등급] 방부목 2*4-12'", "방부목 각재·구조재", "2*4-12'"],
    ["treated-deck-15x95x3600", "ACQ H3등급 방부목 데크재 15Tx95x3600mm 외부용 야외 목재 DIY 맞춤재단", "방부목 데크재", "15Tx95x3600mm", [FILTER_SLUGS.wood.decking, FILTER_SLUGS.wood.naturalDeck]],
    ["treated-deck-21x120x3600", "ACQ H3등급 방부목 데크재 21Tx120x3600mm 외부용 야외 목재 DIY 맞춤재단", "방부목 데크재", "21Tx120x3600mm", [FILTER_SLUGS.wood.decking, FILTER_SLUGS.wood.naturalDeck]],
    ["treated-deck-25x140x3600", "ACQ H3등급 방부목 데크재 25Tx140x3600mm 외부용 야외 목재 DIY 맞춤재단", "방부목 데크재", "25Tx140x3600mm", [FILTER_SLUGS.wood.decking, FILTER_SLUGS.wood.naturalDeck]],
    ["treated-rainscreen-15t-20-pack", "ACQ H3등급 레인스크린 방부 쫄대 15T 20개입 DIY 맞춤재단 CNC가공 외벽 동기층 자재", "레인스크린 쫄대·사이딩", "15T · 20개입"],
    ["treated-rainscreen-15t-15-pack", "ACQ H3등급 레인스크린 방부 쫄대 15T 15개입 DIY 맞춤재단 CNC가공 외벽 동기층 자재", "레인스크린 쫄대·사이딩", "15T · 15개입"],
    ["treated-channel-siding-17t", "17T DIY 맞춤재단 CNC가공 외벽 히부 구조재", "방부 찬넬 사이딩", "17T"],
    ["treated-custom-h3-h4", "[H3,H4등급] 방부목 주문제작 원형 사각 가공 가능 DIY 맞춤재단 CNC가공", "주문제작 방부목", "H3/H4 등급 · 원형/사각 주문제작"],
  ] as const).map(([id, name, subGroup, spec, additionalFilterSlugs]) =>
    createCategorizedWoodProduct({
      id,
      name,
      subcategoryName: "목재/데크",
      subGroup,
      spec,
      filterGroup: "wood-deck",
      filterSlug: FILTER_SLUGS.wood.treated,
      additionalFilterSlugs,
    }),
  ),
];

const syntheticAndDeckProducts: Product[] = [
  ...([
    ["synthetic-kdeck-solid-20t", "WPC 합성목재 데크 K-DECK 솔리드 20T", "WPC 합성목재 데크재", "K-DECK 솔리드 · 20T", FILTER_SLUGS.wood.wpcDeck, true],
    ["synthetic-kdeck-hollow-25t", "WPC 합성목재 데크 K-DECK 중공형 25T", "WPC 합성목재 데크재", "K-DECK 중공형 · 25T", FILTER_SLUGS.wood.wpcDeck, true],
    ["synthetic-kdeck-angle-coverboard", "WPC 합성목재 데크 K-DECK ㄱ자 커버보드", "WPC 합성목재 데크재", "K-DECK ㄱ자 커버보드", FILTER_SLUGS.wood.wpcDeck, true],
    ["synthetic-kdeck-coverboard", "WPC 합성목재 데크 K-DECK 커버보드", "WPC 합성목재 데크재", "K-DECK 커버보드", FILTER_SLUGS.wood.wpcDeck, true],
    ["synthetic-deck-foam", "합성데크 전용 발포폼 데크 시공 부자재", "합성데크 시공 부자재·클립", "발포폼 데크 시공 부자재", FILTER_SLUGS.wood.syntheticDeckAccessories, false],
    ["synthetic-kdeck-start-clip", "합성목재 데크 스타트 클립 K-DECK", "합성데크 시공 부자재·클립", "K-DECK 스타트 클립", FILTER_SLUGS.wood.syntheticDeckAccessories, true],
    ["synthetic-kdeck-connecting-clip", "합성목재 데크 연결 클립 K-DECK", "합성데크 시공 부자재·클립", "K-DECK 연결 클립", FILTER_SLUGS.wood.syntheticDeckAccessories, true],
  ] as const).map(([id, name, subGroup, spec, syntheticFilter, alsoDeck]) =>
    createCategorizedWoodProduct({
      id,
      name,
      subcategoryName: "합성데크",
      subGroup,
      spec,
      filterGroup: FILTER_SLUGS.wood.syntheticDeck,
      filterSlug: syntheticFilter,
      additionalFilterSlugs: alsoDeck
        ? [FILTER_SLUGS.wood.decking, FILTER_SLUGS.wood.deckWpc]
        : [],
    }),
  ),
  ...([
    ["deck-bangkirai-19x90x3900", "방킬라이 데크재 19T 19x90x3900mm 외부용", "방킬라이 데크재", "19T · 19x90x3900mm"],
    ["deck-merbau-19t", "멀바우 데크재 19T", "멀바우 데크재", "19T"],
    ["deck-momala-19t", "모말라 데크재 19T", "모말라 데크재", "19T"],
    ["deck-qring-19t", "큐링 데크재 19T", "큐링 데크재", "19T"],
    ["deck-ipe-19t", "이페 데크재 19T", "이페 데크재", "19T"],
    ["deck-kumea-19t", "꾸메아 데크재 19T 외부용 하드우드", "꾸메아 데크재", "19T"],
    ["deck-kampas-19t", "캠파스 데크재 19T", "캠파스 데크재", "19T"],
    ["deck-red-cedar-27t", "적삼목 유절 데크재 S4S 민자 27T 외부용", "적삼목 데크재", "S4S 민자 · 27T"],
    ["deck-siberian-larch-21t", "시베리안 라취데크 21T", "라취 데크재", "21T"],
  ] as const).map(([id, name, subGroup, spec]) =>
    createCategorizedWoodProduct({
      id,
      name,
      subcategoryName: "데크",
      subGroup,
      spec,
      filterGroup: FILTER_SLUGS.wood.decking,
      filterSlug: FILTER_SLUGS.wood.naturalDeck,
    }),
  ),
  ...([
    ["deck-lunawood-95", "루나우드 천연데크재 95 (5장/단)", "루나우드 천연데크재", "95 · 5장/단"],
    ["deck-lunawood-120", "루나우드 천연데크재 120 (5장/단)", "루나우드 천연데크재", "120 · 5장/단"],
  ] as const).map(([id, name, subGroup, spec]) =>
    createCategorizedWoodProduct({
      id,
      name,
      subcategoryName: "데크",
      subGroup,
      spec,
      filterGroup: FILTER_SLUGS.wood.decking,
      filterSlug: FILTER_SLUGS.wood.naturalDeck,
      additionalFilterSlugs: [
        FILTER_SLUGS.wood.thermowood,
        FILTER_SLUGS.wood.thermowoodDeck,
      ],
    }),
  ),
];

const thermowoodProducts: Product[] = [
  ...([
    ["lunawood-venetian-cladding", "루나우드 베네시안 루바 인테리어 마감재 5장입", "베네시안 루바", "5장입"],
    ["lunawood-venetian3-cladding", "루나우드 베네시안3 루바 인테리어 마감재 5장입", "베네시안3 루바", "5장입"],
    ["lunawood-u-groove-tongue-groove", "[루나우드] 루바 U형 T&G (5장/단)", "루바 U형 T&G", "5장/단"],
    ["lunawood-brushed-v-groove-tongue-groove", "[루나우드] 브러쉬 루바 V형 T&G (8장/단)", "브러쉬 루바 V형 T&G", "8장/단"],
    ["lunawood-v-groove-tongue-groove", "[루나우드] 루바 V형 T&G (8장/단)", "루바 V형 T&G", "8장/단"],
  ] as const).map(([id, name, subGroup, spec]) =>
    createCategorizedWoodProduct({
      id,
      name,
      subcategoryName: "열처리 목재",
      subGroup,
      spec,
      filterGroup: FILTER_SLUGS.wood.thermowood,
      filterSlug: FILTER_SLUGS.wood.thermowoodCladding,
    }),
  ),
];

type PlywoodProductInput = {
  id: string;
  name: string;
  section: string;
  subGroup: string;
  spec: string;
  groupSlug: string;
  filterSlug?: string;
  additionalFilterSlugs?: readonly string[];
  unit?: string;
};

function createPlywoodProduct({
  id,
  name,
  section,
  subGroup,
  spec,
  groupSlug,
  filterSlug,
  additionalFilterSlugs = [],
  unit = "장",
}: PlywoodProductInput): Product {
  return {
    id,
    slug: id,
    name,
    detail: spec,
    subcategoryName: section,
    subGroup,
    spec,
    price: 35000,
    vat: "별도",
    unit,
    categorySlug: CATEGORY_SLUGS.plywoodBoard,
    categoryName: "합판/보드",
    summary: `${name} 상품입니다. 용도와 규격을 확인해 주세요.`,
    specs: [
      { label: "중분류", value: section },
      { label: "세부 유형", value: subGroup },
      { label: "규격", value: spec },
      { label: "판매 단위", value: unit },
    ],
    purchaseNotes: standardPurchaseNotes,
    filterSlugs: [
      groupSlug,
      ...(filterSlug ? [filterSlug] : []),
      ...additionalFilterSlugs,
    ],
    createdAt: "2026-12-24",
    image:
      "https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=900&q=85",
  };
}

type LaminatedBoardSeries = {
  id: string;
  productName: string;
  subGroup: string;
  specs: readonly string[];
  keywords?: readonly string[];
};

function createLaminatedBoardProducts(
  jointGroup: (typeof timberJointFilterGroups)[number],
  seriesList: readonly LaminatedBoardSeries[],
): Product[] {
  return seriesList.flatMap((series) => {
    const subgroupFilter = jointGroup.options.find(
      (option) => option.name === series.subGroup,
    );
    if (!subgroupFilter) {
      throw new Error(
        `Missing ${jointGroup.name} filter option for ${series.subGroup}`,
      );
    }

    return series.specs.map((spec, index) => {
      const id = `laminated-${series.id}-${String(index + 1).padStart(2, "0")}`;
      const tags = ["우드슬랩", "무절"].filter(
        (tag) => series.productName.includes(tag) || spec.includes(tag),
      );
      return {
        id,
        slug: id,
        name: `${series.productName} ${spec}`,
        detail: spec,
        subcategoryName: "집성판 (솔리드/핑거조인트)",
        subGroup: series.subGroup,
        jointType: jointGroup.name,
        jointGroup: jointGroup.name,
        woodSpecies: series.subGroup,
        tags,
        spec,
        price: 35000,
        vat: "별도",
        unit: "장",
        categorySlug: CATEGORY_SLUGS.timberStair,
        categoryName: "집성목/계단재",
        summary: `${series.productName} 상품입니다. 규격과 마감 정보를 확인해 주세요.`,
        specs: [
          { label: "중분류", value: "집성판 (솔리드/핑거조인트)" },
          { label: "조인트 유형", value: jointGroup.name },
          { label: "수종 / 세부 유형", value: series.subGroup },
          { label: "규격", value: spec },
          { label: "판매 단위", value: "장" },
        ],
        purchaseNotes: standardPurchaseNotes,
        filterSlugs: [
          FILTER_SLUGS.timber.solidFingerJoint,
          jointGroup.slug,
          subgroupFilter.slug,
        ],
        createdAt: "2026-12-25",
        keywords: Array.from(
          new Set([
            series.subGroup,
            series.productName,
          ...tags,
            ...(series.keywords ?? []),
          ]),
        ),
        image:
          "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&w=900&q=85",
      };
    });
  });
}

type StairTreadSeries = {
  id: string;
  productName: string;
  woodSpecies: string;
  keywords?: readonly string[];
  specs: readonly string[];
};

function createStairTreadProducts(
  jointGroup: (typeof timberStairTreadFilterGroups)[number],
  seriesList: readonly StairTreadSeries[],
): Product[] {
  return seriesList.flatMap((series) => {
    const speciesFilter = jointGroup.options.find(
      (option) => option.name === series.woodSpecies,
    );
    if (!speciesFilter) {
      throw new Error(
        `Missing ${jointGroup.name} filter option for ${series.woodSpecies}`,
      );
    }

    return series.specs.map((spec, index) => {
      const id = `stair-tread-${series.id}-${String(index + 1).padStart(2, "0")}`;
      return {
        id,
        slug: id,
        name: `${series.productName} ${spec}`,
        detail: spec,
        subcategoryName: "집성계단(디딤판)",
        subGroup: series.woodSpecies,
        jointType: jointGroup.name,
        jointGroup: jointGroup.name,
        woodSpecies: series.woodSpecies,
        spec,
        price: 35000,
        vat: "별도",
        unit: "장",
        categorySlug: CATEGORY_SLUGS.timberStair,
        categoryName: "집성목/계단재",
        summary: `${series.productName} 상품입니다. 규격을 확인해 주세요.`,
        specs: [
          { label: "중분류", value: "집성계단(디딤판)" },
          { label: "조인트 유형", value: jointGroup.name },
          { label: "수종", value: series.woodSpecies },
          { label: "규격", value: spec },
          { label: "판매 단위", value: "장" },
        ],
        purchaseNotes: standardPurchaseNotes,
        filterSlugs: [
          FILTER_SLUGS.timber.stair,
          jointGroup.slug,
          speciesFilter.slug,
        ],
        createdAt: "2026-12-26",
        keywords: Array.from(
          new Set([
            series.woodSpecies,
            series.productName,
            ...(series.keywords ?? []),
          ]),
        ),
        image:
          "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&w=900&q=85",
      };
    });
  });
}

type HandrailProductInput = {
  id: string;
  name: string;
  filterSlug: string;
  detail: string;
  specs: { label: string; value: string }[];
  keywords?: readonly string[];
};

function createHandrailProduct({
  id,
  name,
  filterSlug,
  detail,
  specs,
  keywords = [],
}: HandrailProductInput): Product {
  const filterOption = timberHandrailFilterGroup.options.find(
    (option) => option.slug === filterSlug,
  );
  if (!filterOption) {
    throw new Error(`Missing handrail filter option for ${name}`);
  }

  return {
    id,
    slug: id,
    name,
    detail,
    subcategoryName: timberHandrailFilterGroup.name,
    subGroup: filterOption.name,
    price: 35000,
    vat: "별도",
    unit: "개",
    categorySlug: CATEGORY_SLUGS.timberStair,
    categoryName: "집성목/계단재",
    summary: `${name} 상품입니다. 규격과 가공 조건을 확인해 주세요.`,
    specs: [
      { label: "소항목", value: timberHandrailFilterGroup.name },
      { label: "대소항목", value: filterOption.name },
      ...specs,
    ],
    purchaseNotes: standardPurchaseNotes,
    filterSlugs: [timberHandrailFilterGroup.slug, filterOption.slug],
    createdAt: "2026-12-26",
    keywords: Array.from(
      new Set([
        name,
        filterOption.name,
        ...keywords,
        ...specs.map((spec) => spec.value),
      ]),
    ),
    image:
      "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&w=900&q=85",
  };
}

type TimberSquareProductInput = {
  id: string;
  name: string;
  woodSpecies: string;
  specs: readonly string[];
  keywords?: readonly string[];
};

function createTimberSquareProduct({
  id,
  name,
  woodSpecies,
  specs,
  keywords = [],
}: TimberSquareProductInput): Product {
  const speciesFilter = timberSquareFilterGroup.options.find(
    (option) => option.name === woodSpecies,
  );
  if (!speciesFilter) {
    throw new Error(`Missing glulam square filter option for ${woodSpecies}`);
  }

  return {
    id,
    slug: id,
    name,
    detail: `규격 옵션 ${specs.length}종`,
    subcategoryName: timberSquareFilterGroup.name,
    subGroup: woodSpecies,
    woodSpecies,
    spec: specs.join(" / "),
    price: 35000,
    vat: "별도",
    unit: "개",
    categorySlug: CATEGORY_SLUGS.timberStair,
    categoryName: "집성목/계단재",
    summary: `${name} 상품입니다. 규격 옵션을 확인해 주세요.`,
    specs: [
      { label: "소항목", value: timberSquareFilterGroup.name },
      { label: "수종", value: woodSpecies },
      ...specs.map((value, index) => ({
        label: `규격 ${index + 1}`,
        value,
      })),
    ],
    purchaseNotes: standardPurchaseNotes,
    filterSlugs: [timberSquareFilterGroup.slug, speciesFilter.slug],
    createdAt: "2026-12-26",
    keywords: Array.from(
      new Set([woodSpecies, name, ...keywords, ...specs]),
    ),
    image:
      "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&w=900&q=85",
  };
}

type TimberProductFilterGroup = {
  name: string;
  slug: string;
  options: { name: string; slug: string }[];
};

type TimberGroupedProductInput = {
  id: string;
  name: string;
  filterGroup: TimberProductFilterGroup;
  filterOptionName: string;
  detail: string;
  specs: readonly { label: string; value: string }[];
  woodSpecies?: string;
  keywords?: readonly string[];
};

function createTimberGroupedProduct({
  id,
  name,
  filterGroup,
  filterOptionName,
  detail,
  specs,
  woodSpecies,
  keywords = [],
}: TimberGroupedProductInput): Product {
  const option = filterGroup.options.find(
    (item) => item.name === filterOptionName,
  );
  if (!option) {
    throw new Error(
      `Missing ${filterGroup.name} filter option for ${filterOptionName}`,
    );
  }

  return {
    id,
    slug: id,
    name,
    detail,
    subcategoryName: filterGroup.name,
    subGroup: option.name,
    ...(woodSpecies ? { woodSpecies } : {}),
    price: 35000,
    vat: "별도",
    unit: "개",
    categorySlug: CATEGORY_SLUGS.timberStair,
    categoryName: "집성목/계단재",
    summary: `${name} 상품입니다. 규격과 구성 정보를 확인해 주세요.`,
    specs: [
      { label: "소항목", value: filterGroup.name },
      { label: "대소항목", value: option.name },
      ...(woodSpecies ? [{ label: "수종", value: woodSpecies }] : []),
      ...specs,
    ],
    purchaseNotes: standardPurchaseNotes,
    filterSlugs: [filterGroup.slug, option.slug],
    createdAt: "2026-12-26",
    keywords: Array.from(
      new Set([
        name,
        option.name,
        ...(woodSpecies ? [woodSpecies] : []),
        ...keywords,
        ...specs.map((spec) => spec.value),
      ]),
    ),
    image:
      "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&w=900&q=85",
  };
}

function variantSpecs(label: string, variants: readonly string[]) {
  return variants.map((value, index) => ({
    label: `${label} ${index + 1}`,
    value,
  }));
}

const sideFingerLaminatedSeries: LaminatedBoardSeries[] = [
  {
    id: "side-oak",
    productName: "오크 집성판(사이드핑거)",
    subGroup: "오크",
    specs: [
      "T12X915X2300MM",
      "12X1220X2440MM",
      "T15X915X2300MM",
      "15X1220X2440MM",
      "T18X915X2300MM",
      "18X1220X2440MM",
      "T24X915X2300MM",
      "24X1220X2440MM",
      "T30X915X2300MM",
      "30X1220X2440MM",
    ],
  },
  {
    id: "side-ash",
    productName: "애쉬 집성판(사이드핑거)",
    subGroup: "애쉬",
    keywords: ["애쉬-집성판", "애쉬 집성판", "애시", "Ash"],
    specs: [
      "T12X915X2300MM",
      "12X1220X2440MM",
      "T15X915X2300MM",
      "15X1220X2440MM",
      "T18X915X2300MM",
      "18X1220X2440MM",
      "T24X915X2300MM",
      "24X1220X2440MM",
      "T30X915X2300MM",
      "30X1220X2440MM",
    ],
  },
  {
    id: "side-merbau",
    productName: "멀바우 집성판(사이드핑거)",
    subGroup: "멀바우",
    specs: [
      "T12X915X2300MM",
      "12X1220X2440MM",
      "T15X915X2300MM",
      "15X1220X2440MM",
      "T18X915X2300MM",
      "18X1220X2440MM",
      "T24X915X2300MM",
      "24X1220X2440MM",
      "T30X915X2300MM",
      "30X1220X2440MM",
    ],
  },
  {
    id: "side-lauan",
    productName: "라왕 집성판(사이드핑거)",
    subGroup: "라왕",
    specs: [
      "T12X915X2300MM",
      "12X1220X2440MM",
      "T15X915X2300MM",
      "15X1220X2440MM",
      "T18X915X2300MM",
      "18X1220X2440MM",
      "T24X915X2300MM",
      "24X1220X2440MM",
      "T30X915X2300MM",
      "30X1220X2440MM",
      "T18X600X3600MM",
      "T30X600X3600MM",
    ],
  },
  {
    id: "side-lauan-antique-brush",
    productName: "라왕집성판(사이드핑거)앤틱브러쉬",
    subGroup: "라왕 앤틱브러쉬",
    specs: ["T24X910X2440MM"],
  },
  {
    id: "side-rubberwood",
    productName: "고무나무 집성판(사이드핑거)",
    subGroup: "고무나무",
    specs: [
      "T12X1220X2440MM",
      "T15X1220X2440MM",
      "T18X1220X2440MM",
      "T24X1220X2440MM",
      "T30X1220X2440MM",
    ],
  },
  {
    id: "side-hinoki",
    productName: "히노끼 집성판(사이드핑거)",
    subGroup: "히노끼",
    specs: [
      "T12*1220*2440mm(유절)",
      "T12*1220*2440mm(무절)",
      "T15*1220*2440mm(유절)",
      "T15*1220*2440mm(무절)",
      "T18*1220*2440mm(유절)",
      "T18*1220*2440mm(무절)",
      "T24*1220*2440mm(유절)",
      "T24*1220*2440mm(무절)",
      "T30*1220*2440mm(유절)",
      "T30*1220*2440mm(무절)",
    ],
  },
  {
    id: "side-teak",
    productName: "티크 집성판(사이드핑거)",
    subGroup: "티크",
    specs: [
      "T12*910*2400mm",
      "12*1220*2440mm",
      "T15*910*2400mm",
      "15*1220*2440mm",
      "T18*910*2400mm",
      "18*1220*2440mm",
      "T24*910*2400mm",
      "24*1220*2440mm",
      "T30*910*2400mm",
      "30*1220*2440mm",
      "T35*890*2300mm",
    ],
  },
  {
    id: "side-teak-live-edge",
    productName: "티크 집성판(사이드핑거)라이브엣지",
    subGroup: "티크 라이브엣지",
    specs: [
      "T18*820전,후*1800mm",
      "T18*820전,후*1800mm(오일도장)",
    ],
  },
  {
    id: "side-teak-gibri",
    productName: "티크 집성판(사이드핑거)지브리",
    subGroup: "티크 지브리",
    specs: [
      "T15*910*2440mm",
      "T18*910*2440mm",
      "T24*910*2440mm",
      "T30*1220*2440mm",
    ],
  },
  {
    id: "side-acacia",
    productName: "아카시아 집성판(사이드핑거)",
    subGroup: "아카시아",
    specs: [
      "T12*1220*2440mm",
      "T15*1220*2440mm",
      "T18*1220*2440mm",
      "T24*1220*2440mm",
      "T30*1220*2440mm",
    ],
  },
  {
    id: "side-walnut",
    productName: "월넛 집성판(사이드핑거)",
    subGroup: "월넛",
    specs: [
      "T15*910*2440mm",
      "T15*1220*2440mm",
      "T18*910*2440mm",
      "T18*1220*2440mm",
      "T24*910*2440mm",
      "T24*1220*2440mm",
      "T30*910*2440mm",
      "T30*1220*2440mm",
    ],
  },
  {
    id: "side-sonokeling",
    productName: "소노클링 집성판(사이드핑거)",
    subGroup: "소노클링",
    specs: [
      "T15*910*2400mm",
      "T18*910*2400mm",
      "T24*910*2400mm",
      "T30*910*2400mm",
    ],
  },
  {
    id: "side-sonokeling-zebra",
    productName: "소노클링 집성판(사이드핑거)지브라",
    subGroup: "소노클링 지브라",
    specs: [
      "T15*910*2400mm",
      "T18*910*2400mm",
      "T24*910*2400mm",
      "T30*910*2400mm",
      "T38*610*2400mm",
    ],
  },
  {
    id: "side-albizia",
    productName: "알비지아 집성판(사이드핑거)",
    subGroup: "알비지아",
    specs: ["T18*910*2440mm", "T18*1220*2440mm"],
  },
  {
    id: "side-elder",
    productName: "엘너 집성판(사이드핑거)",
    subGroup: "엘너",
    keywords: ["엘더", "엘더 집성판", "elder", "alder"],
    specs: [
      "T20*915*2300mm",
      "20*1220*2440mm",
      "T25*915*2300mm",
      "25*1220*2440mm",
      "T33*915*2300mm",
      "33*1220*2440mm",
      "T20*910*2000mm(솔리드)",
      "T20*910*2200mm(솔리드)",
    ],
  },
  {
    id: "side-mahogany",
    productName: "마호니 집성판(사이드핑거)",
    subGroup: "마호니",
    specs: [
      "T12*910*2400mm",
      "T12*1220*2440mm",
      "T15*910*2400mm",
      "T15*1220*2440mm",
      "T18*910*2400mm",
      "T18*1220*2440mm",
      "T24*910*2400mm",
      "T24*1220*2440mm",
      "T30*910*2400mm",
      "T30*1220*2440mm",
    ],
  },
  {
    id: "side-birch",
    productName: "자작 집성판(사이드핑거)",
    subGroup: "자작",
    specs: [
      "T15*910*2440mm",
      "T15*1220*2440mm",
      "T18*910*2440mm",
      "T18*1220*2440mm",
      "T24*910*2440mm",
      "T24*1220*2440mm",
      "T30*910*2440mm",
      "T30*1220*2440mm",
      "T18*915*1800mm(솔리드)",
      "T20*915*1800mm(솔리드)",
      "T30*915*1800mm(솔리드)",
    ],
  },
  {
    id: "side-kempas",
    productName: "켐파스 집성판(사이드핑거)",
    subGroup: "켐파스",
    specs: ["T18*910*2400mm", "T18*1220*2440mm(4*8)"],
  },
  {
    id: "side-beech",
    productName: "비치 집성판(사이드핑거)",
    subGroup: "비치",
    specs: ["T18*1220*2440mm(4*8)", "T20*610*3600mm"],
  },
  {
    id: "side-red-cedar",
    productName: "적삼목 집성판(사이드핑거)",
    subGroup: "적삼목",
    specs: [
      "T24*1200*2400mm(무절)",
      "T24*1200*2440mm(유절)솔리드",
    ],
  },
];

const topFingerLaminatedSeries: LaminatedBoardSeries[] = [
  {
    id: "top-radiata",
    productName: "리디에타 집성판(탑핑거)",
    subGroup: "리디에타",
    specs: [
      "T12*915*2300mm",
      "12*1220*2440mm",
      "T15*915*2300mm",
      "15*1220*2440mm",
      "T18*915*2300mm",
      "18*1220*2440mm",
      "T24*915*2300mm",
      "24*1220*2440mm",
      "T30*915*2300mm",
      "30*1220*2440mm",
    ],
  },
  {
    id: "top-cedar",
    productName: "삼목 집성판(탑핑거)",
    subGroup: "삼목",
    specs: [
      "T12*1220*2440mm",
      "T15*1220*2440mm",
      "T18*1220*2440mm",
      "T24*1220*2440mm",
      "T30*1220*2440mm",
    ],
  },
  {
    id: "top-red-pine",
    productName: "레드파인 집성판(탑핑거)",
    subGroup: "레드파인",
    specs: [
      "T12*915*2300mm",
      "T15*915*2300mm",
      "T18*915*2300mm",
      "T24*915*2300mm",
      "T30*915*2300mm",
      "T15*1220*2440mm(4*8)",
      "T18*1220*2440mm(4*8)",
    ],
  },
];

const solidLaminatedSeries: LaminatedBoardSeries[] = [
  {
    id: "solid-merbau",
    productName: "멀바우 집성판(솔리드)",
    subGroup: "멀바우",
    specs: [
      "T18X910X1800MM",
      "T18X910X2000MM",
      "T18X910X2400MM",
      "T24X910X2100MM",
      "T24X910X2400MM",
      "T38X910X1800MM",
      "T40X800X1800MM",
      "T40X800X2000MM",
      "T45X910X1800MM",
      "T18X600X1600MM(코팅)",
    ],
  },
  {
    id: "solid-merbau-slab",
    productName: "멀바우 집성판(솔리드)우드슬랩",
    subGroup: "멀바우",
    specs: [
      "T40X780~820X1800MM",
      "T40X780~820X2000MM",
      "T40X780~820X2100MM",
      "T40X830~850X1800MM",
      "T40X830~850X2000MM",
      "T40X830~850X2100MM",
      "T40X860~880X1800MM",
      "T40X860~880X2000MM",
      "T40X860~880X2100MM",
      "T40X830X1800MM(코팅)",
      "T40X830X2000MM(코팅)",
      "T40X830X2200MM(코팅)",
    ],
  },
  {
    id: "solid-lauan",
    productName: "라왕 집성판(솔리드)",
    subGroup: "라왕",
    specs: [
      "T18X910X2440MM",
      "18X1220X2440MM",
      "T24X910X2440MM",
      "24X1220X2440MM",
      "T30X910X2440MM",
      "30X1220X2440MM",
    ],
  },
  {
    id: "solid-hinoki",
    productName: "히노끼 집성판(솔리드)",
    subGroup: "히노끼",
    specs: [
      "T12*1220*2440mm",
      "T15*1220*2440mm",
      "T18*1220*2440mm",
      "T18*1220*2440mm(무절)",
      "T24*1220*2440mm",
      "T30*1220*2440mm",
    ],
  },
  {
    id: "solid-teak",
    productName: "티크 집성판(솔리드)",
    subGroup: "티크",
    specs: [
      "T18*910*1800~2200mm(A급)",
      "T24*910*1800~2000mm(A급)",
      "T30*910*1800~2200mm(A급)",
    ],
  },
  {
    id: "solid-teak-slab",
    productName: "티크 집성판(솔리드)우드슬랩",
    subGroup: "티크",
    specs: [
      "T40*830*1800mm",
      "T40*830*1900mm",
      "T40*830*2000mm",
    ],
  },
  {
    id: "solid-radiata",
    productName: "라디에타 집성판(솔리드)",
    subGroup: "라디에타",
    specs: [
      "T12*1220*2440mm(유절)",
      "T12*1220*2440mm(무절)",
      "T12*1220*2440mm(1면무절)",
      "T15*1220*2440mm(유절)",
      "T15*1220*2440mm(무절)",
      "T15*1220*2440mm(1면무절)",
      "T18*1220*2440mm(유절)",
      "T18*1220*2440mm(무절)",
      "T18*1220*2440mm(1면무절)",
      "T24*1220*2440mm(유절)",
      "T24*1220*2440mm(무절)",
      "T24*1220*2440mm(1면무절)",
      "T30*1220*2440mm(유절)",
      "T30*1220*2440mm(무절)",
      "T30*1220*2440mm(1면무절)",
    ],
  },
  {
    id: "solid-cedar",
    productName: "삼목 집성판(솔리드)",
    subGroup: "삼목",
    specs: [
      "T12*1220*2440mm",
      "T15*1220*2440mm",
      "T18*1220*2440mm",
      "T24*1220*2440mm",
      "T30*1220*2440mm",
    ],
  },
  {
    id: "solid-acacia",
    productName: "아카시아 집성판(무절)",
    subGroup: "아카시아",
    specs: [
      "T12*1220*2440mm",
      "T15*1220*2440mm",
      "T18*1220*2440mm",
      "T24*1220*2440mm",
      "T30*1220*2440mm",
    ],
  },
  {
    id: "solid-walnut",
    productName: "월넛 집성판(솔리드)",
    subGroup: "월넛",
    specs: [
      "T18*1220*2440mm",
      "T19*910*2400mm",
      "T20*1000*1800mm",
      "T20*1000*2100mm",
      "T20*1000*2400mm",
    ],
  },
  {
    id: "solid-spruce",
    productName: "스프러스 집성판(솔리드)",
    subGroup: "스프러스",
    specs: [
      "T12*1220*2440mm",
      "T15*1220*2440mm",
      "T18*1220*2440mm",
      "T24*1220*2440mm",
      "T30*1220*2440mm",
      "T40*1220*2440mm",
      "T45*1220*2440mm",
      "T18*1220*2440mm(무절/탑핑거)",
      "T24*1220*2440mm(무절/탑핑거)",
    ],
  },
  {
    id: "solid-sonokeling-slab",
    productName: "소노클링 집성판(솔리드)우드슬랩",
    subGroup: "소노클링",
    specs: [
      "T40*780~820*2010mm",
      "T40*830~850*2010mm",
      "T40*860~880*2010mm",
    ],
  },
  {
    id: "solid-albizia",
    productName: "알비지아 집성판(솔리드)",
    subGroup: "알비지아",
    specs: [
      "T18*910*1800mm",
      "T18*910*2000mm",
      "T20*850*1800mm",
      "T30*850*2100mm",
    ],
  },
  {
    id: "solid-albizia-slab",
    productName: "알비지아 집성판(솔리드)우드슬랩",
    subGroup: "알비지아",
    specs: [
      "T40*810~840*1900mm",
      "T40*830~860*1900mm(코팅)",
      "T40*830~860*2000mm(코팅)",
    ],
  },
  {
    id: "solid-red-pine",
    productName: "레드파인 집성판(솔리드)",
    subGroup: "레드파인",
    specs: [
      "T12*1220*2440mm(유절)",
      "T15*1220*2440mm(유절)",
      "T18*1220*2440mm(유절)",
      "T24*1220*2440mm(유절)",
      "T30*1220*2440mm(유절)",
    ],
  },
  {
    id: "solid-mahogany",
    productName: "마호니 집성판(솔리드)",
    subGroup: "마호니",
    specs: [
      "T18*910*1800mm",
      "T18*910*2100mm",
      "T18*910*2200mm",
      "T18*910*2300mm",
      "T18*910*2400mm",
      "T18*1220*2130mm(4*7)",
    ],
  },
  {
    id: "solid-paulownia",
    productName: "오동나무 집성판(솔리드)",
    subGroup: "오동나무",
    specs: [
      "T9*1220*2440mm",
      "T12*1220*2440mm",
      "T15*1220*2440mm",
      "T18*1220*2440mm",
    ],
  },
  {
    id: "solid-birch",
    productName: "박달나무 집성판(솔리드)",
    subGroup: "박달나무",
    specs: [
      "T18*915*1500mm",
      "T18*915*1600mm",
      "T18*915*1700mm",
      "T18*915*2110mm",
      "T24*915*1900mm",
      "T24*915*2100mm",
    ],
  },
];

const laminatedBoardProducts = [
  ...createLaminatedBoardProducts(
    timberJointFilterGroups[0],
    sideFingerLaminatedSeries,
  ),
  ...createLaminatedBoardProducts(
    timberJointFilterGroups[1],
    solidLaminatedSeries,
  ),
  ...createLaminatedBoardProducts(
    timberJointFilterGroups[2],
    topFingerLaminatedSeries,
  ),
];

const sideFingerStairTreadSeries: StairTreadSeries[] = [
  {
    id: "side-oak",
    productName: "오크 집성판(사이드핑거)계단재",
    woodSpecies: "오크",
    specs: [
      "T30*300*3600mm",
      "T33*300*3600mm",
      "T38*300*3600mm",
      "T38*610*3600mm",
    ],
  },
  {
    id: "side-merbau",
    productName: "멀바우 집성판(사이드핑거)계단재",
    woodSpecies: "멀바우",
    specs: [
      "T30*300*3600mm",
      "T33*300*3600mm",
      "T38*300*3600mm",
      "T30*600*3600mm",
      "T38*600*3600mm",
    ],
  },
  {
    id: "side-ash",
    productName: "애쉬 집성판(사이드핑거)계단재",
    woodSpecies: "애쉬",
    keywords: ["애쉬-집성판", "애쉬 집성판", "Ash"],
    specs: [
      "T30*300*3600mm",
      "T33*300*3600mm",
      "T38*300*3600mm",
      "T38*610*3600mm",
    ],
  },
  {
    id: "side-lauan",
    productName: "라왕 집성판(사이드핑거)계단재",
    woodSpecies: "라왕",
    specs: [
      "T30*300*3600mm",
      "T38*300*3600mm",
      "T40*600*3600mm",
      "T45*1220*2440mm",
    ],
  },
  {
    id: "side-acacia",
    productName: "아카시아 집성목(사이드핑거)계단재",
    woodSpecies: "아카시아",
    specs: ["T30*300*3600mm", "T38*300*3600mm"],
  },
  {
    id: "side-rubberwood",
    productName: "고무나무 집성판(사이드핑거)계단재",
    woodSpecies: "고무나무",
    specs: [
      "T30*300*3600mm",
      "T33*300*3600mm",
      "T38*300*3600mm",
      "T30*600*3600mm",
      "T33*600*3600mm",
      "T38*600*3600mm",
    ],
  },
  {
    id: "side-teak",
    productName: "티크 집성판(사이드핑거)계단재",
    woodSpecies: "티크",
    specs: [
      "T30*300*3600mm",
      "T33*300*3600mm",
      "T36*300*3600mm",
      "T38*600*3600mm",
    ],
  },
  {
    id: "side-walnut",
    productName: "월넛 집성판(사이드핑거)계단재",
    woodSpecies: "월넛",
    specs: ["T30*300*3600mm", "T36*300*3600mm", "T38*300*3600mm"],
  },
  {
    id: "side-sonokeling",
    productName: "소노클링 집성판(사이드핑거)계단재",
    woodSpecies: "소노클링",
    specs: ["T30*300*3600mm"],
  },
  {
    id: "side-albizia",
    productName: "알비지아 집성판(사이드핑거)계단재",
    woodSpecies: "알비지아",
    specs: ["T33*300*3600mm", "T36*300*3600mm"],
  },
  {
    id: "side-birch",
    productName: "자작나무 집성판(사이드핑거)계단재",
    woodSpecies: "자작나무",
    specs: [
      "T33*300*3600mm",
      "T38*300*3600mm",
      "T33*610*3600mm",
    ],
  },
  {
    id: "side-torem",
    productName: "토렘 집성판(사이드핑거)계단재",
    woodSpecies: "토렘",
    keywords: ["마사란두바"],
    specs: ["T33*300*3600mm"],
  },
  {
    id: "side-beech",
    productName: "비치 집성판(사이드핑거)계단재",
    woodSpecies: "비치",
    specs: ["T40*300*3600mm"],
  },
];

const topFingerJoinStairTreadSeries: StairTreadSeries[] = [
  {
    id: "top-finger-join-red-pine",
    productName: "레드파인 집성판(탑 핑거조인)계단재",
    woodSpecies: "레드파인",
    specs: [
      "T33*300*3600mm",
      "T38*300*3600mm",
      "T30*610*3600mm",
      "T33*610*3600mm",
      "T38*610*3600mm",
    ],
  },
];

const topFingerStairTreadSeries: StairTreadSeries[] = [
  {
    id: "top-finger-radiata-pine",
    productName: "라디에타파인 집성판(탑핑거)계단재",
    woodSpecies: "라디에타파인",
    specs: [
      "T30*300*3600mm",
      "T30*600*3600mm",
      "T33*300*3600mm",
      "T33*600*3600mm",
      "T38*300*3600mm",
      "T38*600*3600mm",
    ],
  },
];

const stairTreadProducts = [
  ...createStairTreadProducts(
    timberStairTreadFilterGroups[0],
    sideFingerStairTreadSeries,
  ),
  ...createStairTreadProducts(
    timberStairTreadFilterGroups[1],
    topFingerJoinStairTreadSeries,
  ),
  ...createStairTreadProducts(
    timberStairTreadFilterGroups[2],
    topFingerStairTreadSeries,
  ),
];

const handrailProducts: Product[] = [
  createHandrailProduct({
    id: "glulam-handrail-oval-standard",
    name: "집성핸드레일 계란형(타원형)",
    filterSlug: FILTER_SLUGS.timber.handrailOval,
    detail: "기성 규격 3종",
    specs: [
      {
        label: "규격 옵션",
        value: "T36*60*3600mm / T36*68*3600mm / T38*68*3600mm",
      },
    ],
    keywords: ["기성", "타원형", "계란형"],
  }),
  createHandrailProduct({
    id: "glulam-handrail-oval-coated",
    name: "집성핸드레일 계란형(타원형) 코팅",
    filterSlug: FILTER_SLUGS.timber.handrailOval,
    detail: "코팅 및 홈 가공 규격 2종",
    specs: [
      {
        label: "규격 및 홈",
        value:
          "T36*60*3600mm(코팅) 42mm홈 / T38*68*3600mm(코팅) 52mm홈",
      },
    ],
    keywords: ["코팅", "42mm홈", "52mm홈"],
  }),
  createHandrailProduct({
    id: "glulam-handrail-oval-custom",
    name: "핸드레일 계란형(타원형) 주문재",
    filterSlug: FILTER_SLUGS.timber.handrailOval,
    detail: "추천 규격 2종",
    specs: [
      {
        label: "추천 규격 옵션",
        value:
          "T36*60*3600mm(추천규격) / T36*68*3600mm(추천규격)",
      },
    ],
    keywords: ["주문재", "주문 제작", "추천규격"],
  }),
  createHandrailProduct({
    id: "glulam-handrail-round",
    name: "집성핸드레일 원주형(원형) ∮38*3600mm",
    filterSlug: FILTER_SLUGS.timber.handrailRound,
    detail: "홈 규격 선택 · ∮38*3600mm",
    specs: [
      { label: "규격", value: "∮38*3600mm" },
      { label: "홈 규격 옵션", value: "22mm / 25mm / 27mm" },
    ],
    keywords: [
      "원주형",
      "원형",
      "홈22mm",
      "홈25mm",
      "홈27mm",
      "∮38*3600mm 홈22/25/27mm",
    ],
  }),
  createHandrailProduct({
    id: "glulam-handrail-square",
    name: "집성핸드레일 각재형",
    filterSlug: FILTER_SLUGS.timber.handrailSquare,
    detail: "홈 규격 선택 · T36*60*3600mm",
    specs: [
      { label: "규격", value: "T36*60*3600mm" },
      { label: "홈 규격 옵션", value: "42mm / 52mm" },
    ],
    keywords: ["각재형", "사각", "홈42mm", "홈52mm"],
  }),
  createHandrailProduct({
    id: "glulam-handrail-square-custom",
    name: "핸드레일 각재형(사각) 주문재",
    filterSlug: FILTER_SLUGS.timber.handrailSquare,
    detail: "두께 및 폭 주문 가공",
    specs: [
      { label: "두께 범위", value: "T 20~60mm 이상 가능" },
      { label: "폭 범위", value: "W 30~100mm 이상 가능" },
    ],
    keywords: ["각재형", "사각", "주문재", "주문 가공"],
  }),
  createHandrailProduct({
    id: "glulam-round-rod-pine",
    name: "환봉(원형)집성 미송 ∮38*3600mm",
    filterSlug: FILTER_SLUGS.timber.handrailRodGlulam,
    detail: "미송 · 12자",
    specs: [
      { label: "수종", value: "미송" },
      { label: "규격", value: "∮38*3600mm(12자)" },
    ],
    keywords: ["환봉", "원형", "미송", "12자"],
  }),
  createHandrailProduct({
    id: "glulam-round-rod-oak",
    name: "환봉(원형)집성 오크 ∮38*3600mm",
    filterSlug: FILTER_SLUGS.timber.handrailRodGlulam,
    detail: "오크 · 12자",
    specs: [
      { label: "수종", value: "오크" },
      { label: "규격", value: "∮38*3600mm(12자)" },
    ],
    keywords: ["환봉", "원형", "오크", "12자"],
  }),
  createHandrailProduct({
    id: "glulam-round-rod-custom",
    name: "환봉(원형)집성 주문재",
    filterSlug: FILTER_SLUGS.timber.handrailRodGlulam,
    detail: "직경 및 길이 주문 가공",
    specs: [
      { label: "직경 범위", value: "∮30~300mm 이상 가능" },
      { label: "길이 범위", value: "2400~3600mm 이상 가능" },
    ],
    keywords: ["환봉", "원형", "주문재", "주문 가공"],
  }),
  createHandrailProduct({
    id: "glulam-half-round-custom",
    name: "반원주목(집성 or 솔리드) 주문재",
    filterSlug: FILTER_SLUGS.timber.handrailHalfRound,
    detail: "추천 규격 및 주문 가공",
    specs: [
      {
        label: "추천 규격 옵션",
        value:
          "∮40(20)*3600mm / ∮50(25)*3600mm / ∮60(30)*3600mm",
      },
      {
        label: "주문 가공 범위",
        value: "∮최대 120mm 이상 모든 규격 가공 가능",
      },
    ],
    keywords: ["반원주목", "반원형", "집성", "솔리드", "주문재"],
  }),
];

const timberSquareProducts: Product[] = [
  createTimberSquareProduct({
    id: "glulam-square-oak",
    name: "오크 집성목(집성각재)솔리드",
    woodSpecies: "오크",
    keywords: ["솔리드", "레드", "화이트"],
    specs: [
      "T60*60*750mm(레드)",
      "T60*60*750mm(화이트)",
      "T80*80*750mm(레드)",
      "T80*80*750mm(화이트)",
    ],
  }),
  createTimberSquareProduct({
    id: "glulam-square-ash",
    name: "애쉬 집성목(집성각재)",
    woodSpecies: "애쉬",
    keywords: ["애쉬-집성목", "Ash"],
    specs: [
      "T45*45*750mm",
      "T45*45*1500mm",
      "T60*60*750mm",
      "T60*60*1500mm",
      "T80*80*750mm",
    ],
  }),
  createTimberSquareProduct({
    id: "glulam-square-red-pine",
    name: "레드파인 집성목(집성각재)",
    woodSpecies: "레드파인",
    specs: [
      "T40*40*2400mm",
      "T45*45*2400mm",
      "T55*55*2400mm",
      "T60*60*2400mm",
      "T70*70*2400mm",
      "T75*75*2400mm",
    ],
  }),
  createTimberSquareProduct({
    id: "glulam-square-rubberwood",
    name: "고무나무 집성목(집성각재)",
    woodSpecies: "고무나무",
    specs: [
      "T45*45*2440mm",
      "T50*50*2440mm",
      "T60*60*2400mm",
      "T70*70*2440mm",
    ],
  }),
  createTimberSquareProduct({
    id: "glulam-square-hinoki",
    name: "히노끼 집성목(집성각재)",
    woodSpecies: "히노끼",
    keywords: ["히노끼", "편백", "1000mm", "2000mm", "1200mm", "2400mm"],
    specs: [
      "T40*40*900mm",
      "T60*60*1000/2000mm",
      "T90*90*1200/2400mm",
      "T50*150*1000mm",
    ],
  }),
  createTimberSquareProduct({
    id: "glulam-square-cedar",
    name: "삼목 집성목(집성각재)",
    woodSpecies: "삼목",
    specs: [
      "T40*40*3600mm",
      "T50*50*2300mm",
      "T60*60*2400mm",
      "T60*70*3600mm",
      "T90*90*3600mm",
    ],
  }),
  createTimberSquareProduct({
    id: "glulam-square-elder",
    name: "엘더 집성목(집성각재)",
    woodSpecies: "엘더",
    keywords: ["엘더", "엘너", "Alder"],
    specs: ["T60*60*2300mm", "T80*80*2300mm", "T80*80*2400mm"],
  }),
  createTimberSquareProduct({
    id: "glulam-square-birch",
    name: "자작나무 집성목(집성각재)",
    woodSpecies: "자작나무",
    specs: ["T60*60*2440mm", "T70*70*2000mm", "T72*72*2400mm"],
  }),
];

const handrailSetProducts: Product[] = [
  ...([
    ["oak", "오크", "T60*70*3600mm(핸드레일)오메가"],
    ["merbau", "멀바우", "T60*70*3600mm(핸드레일)오메가"],
    ["lauan", "라왕", "T60*70*3600mm(핸드레일)오메가"],
    ["pine", "미송", "T66*66*3600mm(핸드레일)오메가"],
    ["walnut", "월넛", "T66*66*3600mm(핸드레일)오메가"],
    ["teak", "티크", "T60*70*3600mm(핸드레일)오메가"],
  ] as const).map(([speciesId, species, handrailSpec]) =>
    createTimberGroupedProduct({
      id: `handrail-set-${speciesId}`,
      name: `${species} 집성목(핸드레일 세트)`,
      filterGroup: timberHandrailSetFilterGroup,
      filterOptionName: species,
      detail: "핸드레일 오메가 · 대봉 · 반봉 · 소봉 구성",
      woodSpecies: species,
      specs: [
        { label: "핸드레일 규격", value: handrailSpec },
        { label: "대봉 규격", value: "T90*90*1200mm(대봉)" },
        { label: "반봉 규격", value: "T45*90*1200mm(반봉)" },
        { label: "소봉 규격", value: "T40*40*900mm(소봉)" },
      ],
      keywords: ["(핸드레일)오메가", "(대봉)", "(반봉)", "(소봉)"],
    }),
  ),
];

const roundTimberProducts: Product[] = [
  createTimberGroupedProduct({
    id: "round-timber-lauan",
    name: "라왕 솔리드(통목)계단재",
    filterGroup: roundTimberFilterGroup,
    filterOptionName: "라왕",
    detail: "규격 옵션 9종",
    woodSpecies: "라왕",
    specs: variantSpecs("규격", [
      "T30*290*3600mm",
      "T30*300*2700mm",
      "T30*310*3000mm",
      "T30*310*3600mm",
      "T35*300*2700mm",
      "T40*230*3600mm",
      "T40*230*3900mm",
      "T40*250*3600mm",
      "T40*90*2700mm",
    ]),
    keywords: ["솔리드", "통목", "계단재"],
  }),
  createTimberGroupedProduct({
    id: "round-timber-merbau",
    name: "멀바우 솔리드(통목)계단재",
    filterGroup: roundTimberFilterGroup,
    filterOptionName: "멀바우",
    detail: "규격 옵션 2종",
    woodSpecies: "멀바우",
    specs: variantSpecs("규격", [
      "T30*305*3600mm",
      "T38*295*3600mm",
    ]),
    keywords: ["솔리드", "통목", "계단재"],
  }),
  ...([
    ["oak", "오크", "오크"],
    ["ash", "애쉬", "애쉬"],
    ["massaranduba", "마사란두바", "마사란두바"],
    ["pencil-cedar", "펜슬시다", "펜슬시다"],
  ] as const).map(([id, species, optionName]) =>
    createTimberGroupedProduct({
      id: `round-timber-${id}`,
      name: `${species} 솔리드(통목)주문재`,
      filterGroup: roundTimberFilterGroup,
      filterOptionName: optionName,
      detail: "추천 규격 4종",
      woodSpecies: species,
      specs: variantSpecs("추천 규격", [
        "T30*300*3600mm(추천)",
        "T38*300*3600mm(추천)",
        "T40*300*3600mm(추천)",
        "T45*300*3600mm(추천)",
      ]),
      keywords: ["솔리드", "통목", "주문재", "추천"],
    }),
  ),
];

const premiumLaminatedProducts: Product[] = [
  ...([
    ["oak-white", "오크", "오크 집성판(솔리드)북미산/화이트", "오크 화이트", [
      "T20*1000*1800mm",
      "T20*1000*2100mm",
      "T20*1000*2400mm",
      "T26*1000*1800mm",
      "T26*1000*2100mm",
      "T26*1000*2400mm",
      "T30*1000*1800mm",
      "T30*1000*2100mm",
      "T30*1000*2400mm",
    ], ["화이트", "(북미산)", "솔리드"]],
    ["oak-red", "오크", "오크 집성판(솔리드)북미산/레드", "오크 레드", [
      "T20*1000*1800mm",
      "T20*1000*2100mm",
      "T20*1000*2400mm",
      "T26*1000*1800mm",
      "T26*1000*2100mm",
      "T26*1000*2400mm",
      "T30*1000*1800mm",
      "T30*1000*2100mm",
      "T30*1000*2400mm",
    ], ["레드", "(북미산)", "솔리드"]],
    ["ash-white-red", "애쉬", "애쉬 집성판(솔리드)북미산/화이트&레드", "애쉬 화이트&레드", [
      "T17*915*2000~2400mm",
      "T20*1000*1500~2400mm",
      "T25*915*1500~2400mm",
      "T30*915*1500~2400mm",
      "T26*1220*2400mm(4*8)",
      "T30*1220*2440mm(4*8)",
    ], ["화이트&레드", "화이트", "레드", "(북미산)", "솔리드", "(4*8)"]],
    ["ash-gray-brown", "애쉬", "애쉬 집성판(솔리드)북미산/그레이&브라운", "애쉬 그레이&브라운", [
      "T17*915*2000~2400mm",
      "T20*1000*1500~2400mm",
      "T25*915*1500~2400mm",
      "T30*915*1500~2400mm",
      "T26*1220*2400mm(4*8)",
      "T30*1220*2440mm(4*8)",
    ], ["그레이&브라운", "그레이", "브라운", "(북미산)", "솔리드", "(4*8)"]],
    ["maple-carbonized", "메이플", "메이플 집성판(side)탄화처리", "메이플 탄화처리", [
      "T18*1220*2440mm(4*8)",
    ], ["메이플", "side", "탄화처리", "(4*8)"]],
  ] as const).map(([id, species, name, filterOptionName, variants, keywords]) =>
    createTimberGroupedProduct({
      id: `premium-laminated-${id}`,
      name,
      filterGroup: premiumLaminatedFilterGroup,
      filterOptionName,
      detail: `규격 옵션 ${variants.length}종`,
      woodSpecies: species,
      specs: variantSpecs("규격", variants),
      keywords,
    }),
  ),
];

const osbProducts: Product[] = [
  ...([
    ["osb-board", "캐나다 OSB 합판 11.1T 1220×2440mm 목조주택 건축 구조용", "11.1T · 1220×2440mm"],
    ["osb-malaysia-11t", "말레이시아산 OSB 합판 11T 1220×2440mm 구조용", "11T · 1220×2440mm"],
    ["osb-donghwa-ssb-11-1t", "동화 구조용 보드 SSB 합판 11.1T (11.1x1220x2440mm)", "11.1T · 1220x2440mm", [FILTER_SLUGS.board.structuralDonghwa]],
    ["osb-donghwa-wsb", "[동화] 방수구조용 보드 WSB 합판 (11.1Tx1220x2440mm)", "11.1T · 1220x2440mm", [FILTER_SLUGS.board.structuralDonghwa]],
    ["osb-donghwa-fsb-18t-tng", "동화 구조용 보드 FSB T&G 바닥용 18Tx1220x2440mm", "18T · 1220x2440mm", [FILTER_SLUGS.board.structuralDonghwa]],
    ["osb-canada-tng-18-3t", "캐나다산 OSB 합판 T&G 18.3Tx1220x2440mm 구조용 바닥재", "18.3T · 1220x2440mm"],
    ["osb-malaysia-tng-18-3t", "말레이시아산 OSB 합판 T&G 18.3Tx1220x2440mm 구조용", "18.3T · 1220x2440mm"],
    ["osb-brazil-tng-18-3t", "브라질산 OSB 합판 T&G 18.3T 1220×2440mm 목조주택 바닥 구조용", "18.3T · 1220×2440mm"],
    ["osb-malaysia-8t", "말레이시아산 OSB 합판 8Tx1220x2440mm 건축 구조용", "8T · 1220x2440mm"],
    ["osb-donghwa-csb-9t", "동화 구조용 보드 CSB 합판 9Tx1220x2440mm 건축 내장재 마감용", "9T · 1220x2440mm", [FILTER_SLUGS.board.structuralDonghwa]],
    ["osb-lp-weatherlogic-11-1t", "LP 웨더로직 OSB합판 11.1T 1220x2440mm 외벽용 방수 구조보드", "11.1T · 1220x2440mm"],
    ["osb-lp-techshield-11-1t", "LP 테크쉴드 OSB 휠레산 11.1x1220x2440mm 방열 지붕용 구조보드", "11.1x1220x2440mm"],
  ] as const).map(([id, name, spec, additionalFilterSlugs]) =>
    createPlywoodProduct({
      id,
      name,
      section: "OSB 합판",
      subGroup: "OSB 합판",
      spec,
      groupSlug: FILTER_SLUGS.board.osb,
      additionalFilterSlugs,
    }),
  ),
];

const mdfProducts: Product[] = [
  ...([
    ["mdf-board-9t", "9T"],
    ["mdf-board-12t", "12T"],
    ["mdf-board-15t", "15T"],
    ["mdf-board-18t", "18T"],
    ["mdf-board-4-5t", "4.5T"],
    ["mdf-board-8t", "8T"],
    ["mdf-board-20t", "20T"],
    ["mdf-board-22t", "22T"],
    ["mdf-board-25t", "25T"],
    ["mdf-board-30t", "30T"],
  ] as const).map(([id, thickness]) =>
    createPlywoodProduct({
      id,
      name: `고밀도 MDF 합판 ${thickness}x1200x2400mm`,
      section: "MDF",
      subGroup: "MDF",
      spec: `${thickness} · 1200x2400mm`,
      groupSlug: FILTER_SLUGS.board.mdf,
    }),
  ),
];

const zipSystemProducts: Product[] = [
  ...([
    ["zip-system", "ZIP System 집시스템 구조용 패널 11.1mm", "11.1mm", "장"],
    ["zip-system-panel-12-7mm", "ZIP System 집시스템 구조용 패널 12.7mm", "12.7mm", "장"],
    ["zip-system-advantech-panel-18-3mm", "집시스템 어드반텍 구조용 패널 18.3mm", "18.3mm", "장"],
    ["zip-system-waterproof-tape-95mm", "ZIP System 집시스템 방수 기밀 테이프 95mm", "폭 95mm", "롤"],
    ["zip-system-waterproof-tape-152mm", "ZIP System 집시스템 방수 기밀 테이프 152mm", "폭 152mm", "롤"],
    ["zip-system-stretch-tape", "집시스템 스트레치 기밀 테이프", "규격별 문의", "롤"],
    ["zip-system-tape-gun-roller-kit", "집시스템 테이프건 키트 시공용 롤러", "테이프건 · 시공용 롤러 키트", "세트"],
    ["zip-system-tape-gun-kit", "집시스템 전용 테이프 건 키트", "전용 테이프 건 키트", "세트"],
  ] as const).map(([id, name, spec, unit]) =>
    createPlywoodProduct({
      id,
      name,
      section: "ZIP 시스템",
      subGroup: "ZIP 시스템",
      spec,
      groupSlug: FILTER_SLUGS.board.zip,
      unit,
    }),
  ),
];

const plywoodProducts: Product[] = [
  ...([
    ["general-plywood", "E1등급 일반합판 2.7Tx1220x2440mm", "2.7T · 1220x2440mm"],
    ["general-plywood-4-8t", "E1등급 일반합판 4.8Tx1220x2440mm", "4.8T · 1220x2440mm"],
    ["general-plywood-8-5t", "E1등급 일반합판 8.5Tx1220x2440mm", "8.5T · 1220x2440mm"],
    ["general-plywood-11-5t", "E1등급 일반합판 11.5Tx1220x2440mm", "11.5T · 1220x2440mm"],
    ["general-plywood-14-5t", "E1등급 일반합판 14.5Tx1220x2440mm", "14.5T · 1220x2440mm"],
  ] as const).map(([id, name, spec]) =>
    createPlywoodProduct({
      id,
      name,
      section: "합판",
      subGroup: "일반합판",
      spec,
      groupSlug: "plywood",
      filterSlug: FILTER_SLUGS.plywood.general,
    }),
  ),
  ...([
    ["waterproof-plywood", "태고합판 12(11.5)T 1220x2440mm DIY 맞춤재단", "12(11.5)T · 1220x2440mm"],
    ["waterproof-plywood-roofone-12t", "구조용 루프원 합판 12Tx1220x2440mm 지붕·벽체용", "12T · 1220x2440mm"],
    ["waterproof-plywood-cp-12-18t", "CP합판 구조용 내수·방수 합판 12T 18T", "12T · 18T"],
  ] as const).map(([id, name, spec]) =>
    createPlywoodProduct({
      id,
      name,
      section: "합판",
      subGroup: "방수(내수)합판",
      spec,
      groupSlug: "plywood",
      filterSlug: FILTER_SLUGS.plywood.waterproof,
    }),
  ),
  ...([
    ["birch-long-grain-4t", "자작나무합판 Long Grain 4Tx1200x2400mm", "4T · 1200x2400mm"],
    ["birch-long-grain-6t", "자작나무합판 Long Grain 6Tx1200x2400mm", "6T · 1200x2400mm"],
    ["birch-long-grain-9t", "자작나무합판 Long Grain 9Tx1200x2400mm", "9T · 1200x2400mm"],
    ["birch-long-grain-15t", "자작나무합판 Long Grain 15Tx1200x2400mm", "15T · 1200x2400mm"],
    ["birch-long-grain-18t", "자작나무합판 Long Grain 18Tx1200x2400mm", "18T · 1200x2400mm"],
    ["birch-long-grain-21t", "자작나무합판 Long Grain 21Tx1200x2400mm", "21T · 1200x2400mm"],
    ["birch-long-grain-24t", "자작나무합판 Long Grain 24Tx1200x2400mm", "24T · 1200x2400mm"],
    ["birch-long-grain-30t", "자작나무합판 Long Grain 30Tx1200×2400mm", "30T · 1200×2400mm"],
  ] as const).map(([id, name, spec]) =>
    createPlywoodProduct({
      id,
      name,
      section: "합판",
      subGroup: "자작합판",
      spec,
      groupSlug: "plywood",
      filterSlug: FILTER_SLUGS.plywood.birch,
    }),
  ),
  ...([
    ["arauco-plywood", "아라우코 합판 S2S 샌딩 9Tx1220x2440mm", "9T · 1220x2440mm"],
    ["arauco-s2s-12t", "아라우코 합판 S2S 샌딩 12x1220x2440mm", "12T · 1220x2440mm"],
    ["arauco-s2s-15t", "아라우코 합판 S2S 샌딩 15x1220x2440mm", "15T · 1220x2440mm"],
    ["arauco-r-rough-12t", "아라우코 합판 R 러프 12x1220x2440mm", "12T · 1220x2440mm"],
    ["arauco-bc-rough-tmp-4in-12t", "아라우코 합판 BC 러프 TMP 4인치 12Tx1220x2440mm", "12T · 1220x2440mm"],
    ["arauco-bc-rough-tmp-4in-15t", "아라우코 합판 BC 러프 TMP 4인치 15Tx1220x2440mm", "15T · 1220x2440mm"],
    ["arauco-bc-rough-tmp-8in-15t", "아라우코 합판 BC 러프 TMP 8인치 15Tx1220x2440mm", "15T · 1220x2440mm"],
  ] as const).map(([id, name, spec]) =>
    createPlywoodProduct({
      id,
      name,
      section: "합판",
      subGroup: "아라우코합판",
      spec,
      groupSlug: "plywood",
      filterSlug: FILTER_SLUGS.plywood.arauco,
    }),
  ),
  ...([
    ["larch-plywood", "라취 낙엽송 엠보합판 4.8Tx1220x2440mm", "4.8T · 1220x2440mm"],
    ["larch-embossed-7-5t", "라취 낙엽송 엠보합판 7.5Tx1220x2440mm 건축용", "7.5T · 1220x2440mm"],
    ["larch-embossed-11-5t", "라취 낙엽송 엠보합판 11.5Tx1220x2440mm", "11.5T · 1220x2440mm"],
    ["larch-embossed-14-5t", "라취 낙엽송 엠보합판 14.5Tx1220x2440mm", "14.5T · 1220x2440mm"],
    ["larch-embossed-18t", "라취 낙엽송 엠보합판 18T 1220×2440mm 건축용", "18T · 1220×2440mm"],
  ] as const).map(([id, name, spec]) =>
    createPlywoodProduct({
      id,
      name,
      section: "합판",
      subGroup: "낙엽송합판",
      spec,
      groupSlug: "plywood",
      filterSlug: FILTER_SLUGS.plywood.larch,
    }),
  ),
  ...([
    ["okoume-plywood", "오쿠메 합판 17.5T 1220x2440mm FSC 가구 인테리어 목공용", "17.5T · 1220x2440mm"],
    ["okoume-plywood-14-5t", "오쿠메 합판 14.5T 1220x2440mm FSC 친환경 가구 인테리어 목공용", "14.5T · 1220x2440mm"],
    ["okoume-plywood-11-5t", "오쿠메 합판 11.5T 1220x2440mm 가구 인테리어 목공", "11.5T · 1220x2440mm"],
    ["okoume-plywood-8-5t", "오쿠메 합판 8.5T 1220x2440mm SE0 FSC 친환경 인테리어 가구 목공", "8.5T · 1220x2440mm"],
    ["okoume-plywood-4-8t", "오쿠메 합판 4.8T 1220x2440mm SE0 FSC 가구 인테리어 목공", "4.8T · 1220x2440mm"],
  ] as const).map(([id, name, spec]) =>
    createPlywoodProduct({
      id,
      name,
      section: "합판",
      subGroup: "오쿠메합판",
      spec,
      groupSlug: "plywood",
      filterSlug: FILTER_SLUGS.plywood.okoume,
    }),
  ),
  createPlywoodProduct({
    id: "yokko-plywood",
    name: "요꼬 오징어합판 4Tx1220x2440mm 휘어지는 곡면 가구 인테리어 마감용",
    section: "합판",
    subGroup: "요꼬(오징어)합판",
    spec: "4T · 1220x2440mm",
    groupSlug: "plywood",
    filterSlug: FILTER_SLUGS.plywood.yokko,
  }),
];

const gypsumProducts: Product[] = [
  ...([
    ["gypsum-cement-board", "크나우프 평보드 천연 석고보드 12.5T 1220×2440mm 건축 내장재용", "12.5T · 1220×2440mm"],
    ["gypsum-usg-wood32-9-5t", "USG 목조주택 전용 석고보드 우드32 9.5T 813×2440mm", "9.5T · 813×2440mm"],
    ["gypsum-general-9-5t-900x1800", "일반 석고보드 9.5Tx900x1800mm 건축 내장 판재", "9.5T · 900x1800mm"],
    ["gypsum-knauf-moisture-9-5t-900x1800", "크나우프 방수석고보드 9.5Tx900x1800mm 건축 습식공간 내장용", "9.5T · 900x1800mm"],
    ["gypsum-tapered-12-5t", "테파드 일반 석고보드 12.5T 1220×2440mm 건축 내장재", "12.5T · 1220×2440mm"],
    ["gypsum-gp-toughrock-12-7t", "GP 터프락 실내용 천연 석고보드 12.7T 1219×2438mm", "12.7T · 1219×2438mm"],
    ["gypsum-knauf-general-9-5t-900x1800", "크나우프 일반석고보드 9.5T 900x1800mm 벽체 천장용", "9.5T · 900x1800mm"],
    ["gypsum-knauf-moisture-9-5t-900x2400", "크나우프 방수석고보드 9.5x900x2400mm 건축 습식공간 내장용", "9.5T · 900x2400mm"],
    ["gypsum-tapered-moisture-12-5t", "테파드 방수 석고보드 12.5T 1220×2440mm 습식공간 내장용", "12.5T · 1220×2440mm"],
    ["gypsum-gp-densshield-12-7t", "GP 덴스쉴드 고강도 방수 석고보드 욕실용 12.7Tx1220x2440mm", "12.7T · 1220x2440mm"],
  ] as const).map(([id, name, spec]) =>
    createPlywoodProduct({
      id,
      name,
      section: "시멘트보드",
      subGroup: "석고보드",
      spec,
      groupSlug: FILTER_SLUGS.board.cement,
      filterSlug: FILTER_SLUGS.board.gypsum,
    }),
  ),
];

const cementBoardProducts: Product[] = [
  ...([
    ["cement-shera-6t", "쉐라 시멘트보드 6Tx1220x2440mm 건축 내외장용", "6T · 1220x2440mm"],
    ["cement-scg-9t", "SCG 시멘트보드 9Tx1200x2400mm 건축 내외장용", "9T · 1200x2400mm"],
    ["cement-aquapanel-universal-8t", "아쿠아패널 시멘트보드 유니버셜 8Tx1200x2400mm", "8T · 1200x2400mm"],
    ["cement-aquapanel-universal-12-5t", "아쿠아패널 시멘트보드 유니버셜 12.5Tx1200x2400mm", "12.5T · 1200x2400mm"],
  ] as const).map(([id, name, spec]) =>
    createPlywoodProduct({
      id,
      name,
      section: "시멘트보드",
      subGroup: "시멘트보드",
      spec,
      groupSlug: FILTER_SLUGS.board.cement,
      filterSlug: FILTER_SLUGS.board.cementPanels,
    }),
  ),
];

const boardAccessoryProducts: Product[] = [
  ...([
    ["gypsum-board-accessories", "센코 석고보드용 피스 #6(3.5mm)x38mm 외날 1000ea", "3.5x38mm · 1000ea"],
    ["senko-drywall-screw-32mm", "센코 석고보드용 피스 #6(3.5mm)x32mm 외날 1000ea", "3.5x32mm · 1000ea"],
    ["senko-drywall-screw-25mm", "센코 석고보드용 피스 #6(3.5mm)x25mm 외날 1000ea", "3.5x25mm · 1000ea"],
    ["senko-magazine-screw-32mm", "센코 매거진 피스 32mm 외날 1000개 목조 시공용", "32mm · 1000개"],
    ["senko-magazine-screw-38mm", "센코 매거진 피스 목조 시공용 38mm 외날 1000ea", "38mm · 1000ea"],
    ["senko-magazine-screw-25mm", "센코 매거진 피스 목조 시공용 25mm 외날 1000ea", "25mm · 1000ea"],
  ] as const).map(([id, name, spec]) =>
    createPlywoodProduct({
      id,
      name,
      section: "시멘트보드",
      subGroup: "피스 / 시공 부자재",
      spec,
      groupSlug: FILTER_SLUGS.board.cement,
      filterSlug: FILTER_SLUGS.board.installationAccessories,
      unit: "박스",
    }),
  ),
];

const boardFinishingProducts: Product[] = [
  ...([
    ["copex-drywall-corner-bead-tape", "COPEX 석고 코너비드 테이프 마감용", "석고 코너비드 테이프"],
    ["terraco-drywall-joint-paper-tape", "테라코 석고보드 이음부 조인트 종이테이프 마감 부자재", "조인트 종이테이프"],
    ["terraco-handcoat-ecolife-25kg", "테라코 핸드코트 에코라이프 25kg 내장 마감재", "25kg"],
    ["terraco-handcoat-washable-5kg", "테라코 핸드코트 워셔블 5kg 내장 마감재", "5kg"],
  ] as const).map(([id, name, spec]) =>
    createPlywoodProduct({
      id,
      name,
      section: "시멘트보드",
      subGroup: "마감재 / 테이프 / 퍼티",
      spec,
      groupSlug: FILTER_SLUGS.board.cement,
      filterSlug: FILTER_SLUGS.board.finishing,
      unit: spec.endsWith("kg") ? "통" : "롤",
    }),
  ),
];

const boardToolProducts: Product[] = [
  ...([
    ["drywall-dimple-bit", "석고보드 시공용 딤플 비트", "석고보드 시공용"],
    ["swanson-folding-drywall-t-square-ad124", "Swanson 접이형 석고보드 T자 AD124", "AD124"],
    ["johnson-folding-drywall-t-square-ads48", "Johnson 접이형 석고보드 T자 48인치 ADS48", "48인치 · ADS48"],
    ["johnson-fixed-drywall-t-square-jts48", "Johnson 고정형 석고보드 T자 48인치 JTS48", "48인치 · JTS48"],
    ["stanley-drywall-surform-21-399", "Stanley 스탠리 석고보드 마감용 대패 알루미늄 21-399", "알루미늄 · 21-399"],
  ] as const).map(([id, name, spec]) =>
    createPlywoodProduct({
      id,
      name,
      section: "시멘트보드",
      subGroup: "공구 (T자 / 비트 / 대패)",
      spec,
      groupSlug: FILTER_SLUGS.board.cement,
      filterSlug: FILTER_SLUGS.board.tools,
      unit: "개",
    }),
  ),
];

export const products: Product[] = [
  {
    id: "pine-board",
    slug: "pine-board",
    name: "집성판(솔리드/핑거조인트)",
    detail: "18T · 600 × 1200mm",
    price: 32900,
    vat: "별도",
    unit: "장",
    categorySlug: "timber-stair",
    categoryName: "집성목/계단재",
    summary: "가구 제작과 실내 마감에 활용하기 좋은 레드파인 집성판입니다.",
    specs: [
      { label: "규격", value: "600 × 1200mm" },
      { label: "두께", value: "18T" },
      { label: "수종/재질", value: "레드파인 집성목" },
      { label: "원산지", value: "제품별 상이 (구매 전 문의)" },
      { label: "판매 단위", value: "장" },
      { label: "재단", value: "규격별 가능 여부 문의" },
    ],
    purchaseNotes: standardPurchaseNotes,
    filterSlugs: ["laminated-solid-finger-joint"],
    createdAt: "2026-06-12",
    badge: "BEST",
    image:
      "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "birch-plywood",
    slug: "birch-plywood",
    name: "자작나무합판 Long Grain 12Tx1200x2400mm",
    detail: "12T · 1200x2400mm",
    subcategoryName: "합판",
    subGroup: "자작합판",
    spec: "12T · 1200x2400mm",
    price: 78500,
    vat: "별도",
    unit: "장",
    categorySlug: "plywood-board",
    categoryName: "합판/보드",
    summary: "가구와 내장 마감에 사용하는 Long Grain 자작나무합판입니다.",
    specs: [
      { label: "규격", value: "1200x2400mm" },
      { label: "두께", value: "12T" },
      { label: "수종/재질", value: "자작나무합판 Long Grain" },
      { label: "원산지", value: "제품별 상이 (구매 전 문의)" },
      { label: "판매 단위", value: "장" },
      { label: "재단", value: "규격별 가능 여부 문의" },
    ],
    purchaseNotes: standardPurchaseNotes,
    filterSlugs: ["plywood", FILTER_SLUGS.plywood.birch],
    createdAt: "2026-05-28",
    badge: "인기",
    image:
      "https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "cedar-cladding",
    slug: "cedar-cladding",
    name: "삼목 루바",
    detail: "10T · 120 × 2400mm",
    price: 18900,
    vat: "별도",
    unit: "묶음",
    categorySlug: "interior",
    categoryName: "내장재",
    summary: "벽과 천장 마감에 자연스러운 목재 질감을 더하는 삼목 루바입니다.",
    specs: [
      { label: "규격", value: "폭 120 × 길이 2400mm" },
      { label: "두께", value: "10T" },
      { label: "수종/재질", value: "삼목" },
      { label: "원산지", value: "제품별 상이 (구매 전 문의)" },
      { label: "판매 단위", value: "묶음" },
      { label: "재단", value: "재단 불가 (제품별 문의)" },
    ],
    purchaseNotes: standardPurchaseNotes,
    filterSlugs: ["cladding", "cedar-cladding"],
    createdAt: "2026-04-19",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "insulation",
    slug: "insulation",
    name: "압출법 단열재 XPS",
    detail: "50T · 900 × 1800mm",
    price: 12500,
    vat: "별도",
    unit: "장",
    categorySlug: "insulation",
    categoryName: "단열/기밀/방습",
    summary: "벽체와 바닥 단열에 사용하는 압출법 보온판(XPS)입니다.",
    specs: [
      { label: "규격", value: "900 × 1800mm" },
      { label: "두께", value: "50T" },
      { label: "수종/재질", value: "압출법 보온판 (XPS)" },
      { label: "원산지", value: "제품별 상이 (구매 전 문의)" },
      { label: "판매 단위", value: "장" },
      { label: "재단", value: "제품 특성상 재단 불가" },
    ],
    purchaseNotes: standardPurchaseNotes,
    filterSlugs: ["other-insulation", "xps-insulation"],
    createdAt: "2026-03-08",
    badge: "무료배송",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "vapor-barrier-roll",
    slug: "vapor-barrier-roll",
    name: "외벽용 투습방수지",
    detail: "폭 1.5m · 길이 30m",
    price: 89500,
    vat: "별도",
    unit: "롤",
    categorySlug: "insulation",
    categoryName: "단열/기밀/방습",
    summary: "외벽의 수분 배출과 빗물 유입 방지를 돕는 투습방수지입니다.",
    specs: [
      { label: "규격", value: "폭 1.5m × 길이 30m" },
      { label: "두께", value: "제품별 상이" },
      { label: "수종/재질", value: "투습방수 시트" },
      { label: "원산지", value: "제품별 상이 (구매 전 문의)" },
      { label: "판매 단위", value: "롤" },
      { label: "재단", value: "롤 단위 판매" },
    ],
    purchaseNotes: standardPurchaseNotes,
    filterSlugs: ["vapor-barrier", "wall-vapor-barrier"],
    createdAt: "2026-07-02",
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "mineral-wool-insulation",
    slug: "mineral-wool-insulation",
    name: "미네랄 울 단열재",
    detail: "가등급 · 100T · 600 × 1200mm",
    price: 28700,
    vat: "별도",
    unit: "팩",
    categorySlug: "insulation",
    categoryName: "단열/기밀/방습",
    summary: "벽체와 천장의 단열 및 흡음에 사용하는 미네랄 울 제품입니다.",
    specs: [
      { label: "규격", value: "600 × 1200mm" },
      { label: "두께", value: "100T" },
      { label: "수종/재질", value: "미네랄 울" },
      { label: "원산지", value: "제품별 상이 (구매 전 문의)" },
      { label: "판매 단위", value: "팩" },
      { label: "재단", value: "팩 단위 판매" },
    ],
    purchaseNotes: standardPurchaseNotes,
    filterSlugs: ["mineral-wool", "mineral-wool-insulation"],
    createdAt: "2026-06-24",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "ecobatt-insulation",
    slug: "ecobatt-insulation",
    name: "에코배트 단열재",
    detail: "R-19 · 140T · 16인치",
    price: 35900,
    vat: "별도",
    unit: "팩",
    categorySlug: "insulation",
    categoryName: "단열/기밀/방습",
    summary: "목조 주택의 스터드 간격에 맞춰 적용하는 에코배트 단열재입니다.",
    specs: [
      { label: "규격", value: "R-19 · 16인치 폭" },
      { label: "두께", value: "140T" },
      { label: "수종/재질", value: "에코배트 단열재" },
      { label: "원산지", value: "제품별 상이 (구매 전 문의)" },
      { label: "판매 단위", value: "팩" },
      { label: "재단", value: "팩 단위 판매" },
    ],
    purchaseNotes: standardPurchaseNotes,
    filterSlugs: ["ecobatt", "ecobatt-insulation"],
    createdAt: "2026-06-18",
    badge: "인기",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
  },
  ...structuralProducts,
  ...engineeredProducts,
  ...treatedProducts,
  ...syntheticAndDeckProducts,
  ...thermowoodProducts,
  ...osbProducts,
  ...mdfProducts,
  ...zipSystemProducts,
  ...laminatedBoardProducts,
  ...stairTreadProducts,
  ...handrailProducts,
  ...timberSquareProducts,
  ...handrailSetProducts,
  ...roundTimberProducts,
  ...premiumLaminatedProducts,
  ...plywoodProducts,
  ...gypsumProducts,
  ...cementBoardProducts,
  ...boardAccessoryProducts,
  ...boardFinishingProducts,
  ...boardToolProducts,
  createDemoProduct("laminated-stair-tread", "집성계단(디딤판)", CATEGORY_SLUGS.timberStair, "집성목/계단재", [FILTER_SLUGS.timber.stair]),
  createDemoProduct("laminated-solid-handrail", "핸드레일(집성/솔리드)", CATEGORY_SLUGS.timberStair, "집성목/계단재", [FILTER_SLUGS.timber.handrail]),
  createDemoProduct("laminated-square", "집성각재", CATEGORY_SLUGS.timberStair, "집성목/계단재", [FILTER_SLUGS.timber.square]),
  createDemoProduct("handrail-set", "핸드레일SET(소봉/대봉/손스침)", CATEGORY_SLUGS.timberStair, "집성목/계단재", [FILTER_SLUGS.timber.handrailSet]),
  createDemoProduct("dongwon-solid-custom", "통원목 솔리드/주문재", CATEGORY_SLUGS.timberStair, "집성목/계단재", [FILTER_SLUGS.timber.roundTimber]),
  createDemoProduct("premium-north-american-laminated", "프리미엄 집성판(북미산)", CATEGORY_SLUGS.timberStair, "집성목/계단재", [FILTER_SLUGS.timber.premium]),
];

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("ko-KR").format(price);
