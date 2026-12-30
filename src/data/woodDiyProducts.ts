import { categories, categoryNavigation } from "./categories";
import type { Product, ProductVariant, ProductVariantGroup } from "./products";

type WoodDiyProductDefinition = {
  key: string;
  section: string;
  subgroup: string;
  name: string;
  options: string[];
  optionCount?: number;
  optionSummary?: string;
  sizeGroup?: string;
};

const lengthMeters: Record<string, string> = {
  "8자": "2400mm",
  "08자": "2400mm",
  "9자": "2700mm",
  "10자": "3000mm",
  "11자": "3300mm",
  "12자": "3600mm",
  "13자": "3900mm",
  "14자": "4200mm",
  "16자": "4800mm",
  "18자": "5400mm",
  "20자": "6000mm",
};

function lumberOptions(country: string, size: string, lengths: string[]) {
  return lengths.map(
    (length) => `${country} ${size} ${length} (${lengthMeters[length]})`,
  );
}

const definitions: WoodDiyProductDefinition[] = [
  {
    key: "structural-european-2x4",
    section: "구조재",
    subgroup: "유럽산 구조재",
    name: "2x4",
    sizeGroup: "2x4",
    options: [
      "유럽산 2x4 8자 38x89x24000mm",
      "유럽산 2x4 9자 38x89mm",
      "유럽산 2x4 10자 38x89mm",
      "유럽산 2x4 12자 38x89x3600mm",
      "유럽산 2x4 14자 38x89x4200mm",
      "유럽산 2x4 16자 38x89x4800mm",
      "유럽산 2x4 18자 38x89x5400mm",
      "유럽산 2x4 20자 38x89mm",
    ],
  },
  {
    key: "structural-european-2x6",
    section: "구조재",
    subgroup: "유럽산 구조재",
    name: "2x6",
    sizeGroup: "2x6",
    options: lumberOptions("유럽산", "2x6", [
      "8자",
      "9자",
      "10자",
      "12자",
      "14자",
      "16자",
      "18자",
      "20자",
    ]),
  },
  {
    key: "structural-european-2x8",
    section: "구조재",
    subgroup: "유럽산 구조재",
    name: "2x8",
    sizeGroup: "2x8",
    options: lumberOptions("유럽산", "2x8", [
      "12자",
      "14자",
      "16자",
      "18자",
      "20자",
    ]),
  },
  {
    key: "structural-european-2x10",
    section: "구조재",
    subgroup: "유럽산 구조재",
    name: "2x10",
    sizeGroup: "2x10",
    options: lumberOptions("유럽산", "2x10", [
      "11자",
      "12자",
      "13자",
      "14자",
      "16자",
      "18자",
      "20자",
    ]),
  },
  {
    key: "structural-european-2x12",
    section: "구조재",
    subgroup: "유럽산 구조재",
    name: "2x12",
    sizeGroup: "2x12",
    options: lumberOptions("유럽산", "2x12", [
      "12자",
      "14자",
      "16자",
      "18자",
      "20자",
    ]),
  },
  {
    key: "structural-canadian-2x4",
    section: "구조재",
    subgroup: "캐나다산 구조재",
    name: "2x4",
    sizeGroup: "2x4",
    options: lumberOptions("캐나다산", "2x4", [
      "8자",
      "10자",
      "12자",
      "14자",
      "16자",
      "18자",
      "20자",
    ]),
  },
  {
    key: "structural-canadian-2x6",
    section: "구조재",
    subgroup: "캐나다산 구조재",
    name: "2x6",
    sizeGroup: "2x6",
    options: lumberOptions("캐나다산", "2x6", [
      "8자",
      "10자",
      "12자",
      "14자",
      "16자",
      "18자",
      "20자",
    ]),
  },
  {
    key: "structural-canadian-2x8",
    section: "구조재",
    subgroup: "캐나다산 구조재",
    name: "2x8",
    sizeGroup: "2x8",
    options: lumberOptions("캐나다산", "2x8", [
      "12자",
      "14자",
      "16자",
      "18자",
      "20자",
    ]),
  },
  {
    key: "structural-canadian-2x10",
    section: "구조재",
    subgroup: "캐나다산 구조재",
    name: "2x10",
    sizeGroup: "2x10",
    options: lumberOptions("캐나다산", "2x10", [
      "08자",
      "12자",
      "14자",
      "16자",
      "18자",
      "20자",
    ]),
  },
  {
    key: "structural-canadian-2x12",
    section: "구조재",
    subgroup: "캐나다산 구조재",
    name: "2x12",
    sizeGroup: "2x12",
    options: lumberOptions("캐나다산", "2x12", [
      "12자",
      "14자",
      "16자",
      "18자",
      "20자",
    ]),
  },
  {
    key: "structural-north-american-2x10",
    section: "구조재",
    subgroup: "북미산 구조재",
    name: "2x10",
    sizeGroup: "2x10",
    options: ["북미산 구조재 2x10-20자 38x235x6000mm"],
  },
  {
    key: "structural-north-american-2x12",
    section: "구조재",
    subgroup: "북미산 구조재",
    name: "2x12",
    sizeGroup: "2x12",
    options: [
      "북미산 구조재 2x12-18자 38x286x5400mm",
      "북미산 구조재 2x12-20자 38x286x6000mm",
    ],
  },
  {
    key: "structural-medium",
    section: "구조재",
    subgroup: "중목 구조재",
    name: "중목 구조재",
    options: [
      "IL J-Grade 중목 구조재 간주 DIY 각재 CNC가공 38x105x3660mm",
      "IL J-Grade 중목 구조재 간주 DIY 각재 CNC가공 38x105x2985mm",
    ],
  },
  {
    key: "engineered-glulam-120",
    section: "공학목재",
    subgroup: "글루램",
    name: "글루램 폭 120mm",
    options: [],
    optionCount: 7,
    optionSummary:
      "120x120~120x300x11700mm 총 7종. 세부 규격은 직접 입력해 주세요.",
  },
  {
    key: "engineered-glulam-140",
    section: "공학목재",
    subgroup: "글루램",
    name: "글루램 폭 140mm",
    options: [
      "140x240x7200mm",
      "140x240x11700mm",
      "140x300x7200mm",
      "140x300x11700mm",
      "140x400x11700mm",
    ],
  },
  {
    key: "engineered-paralam-89",
    section: "공학목재",
    subgroup: "페러램",
    name: "페러램빔 PSL 폭 89mm",
    options: [
      "89x241x7320mm",
      "89x241x11890mm",
      "89x302x7320mm",
      "89x302x11890mm",
    ],
  },
  {
    key: "engineered-paralam-133",
    section: "공학목재",
    subgroup: "페러램",
    name: "페러램빔 PSL 폭 133mm",
    options: [
      "133x241x7320mm",
      "133x241x11890mm",
      "133x302x7320mm",
      "133x302x11890mm",
    ],
  },
  {
    key: "engineered-paralam-board",
    section: "공학목재",
    subgroup: "페러램",
    name: "페러램 PSL 보드",
    options: ["9T 9x89x2400mm", "12T 12x89x2400mm"],
  },
  {
    key: "engineered-rimboard",
    section: "공학목재",
    subgroup: "림보드",
    name: "림보드",
    options: [
      "림보드 LSL 공학목재 구조용 30x302x4873mm",
      "림보드 LSL 공학목재 구조용 32x241x4873mm",
    ],
  },
  {
    key: "treated-lumber",
    section: "방부목",
    subgroup: "방부목",
    name: "방부목 각재 · 주문제작",
    options: ["ACQ H3등급 방부목 12자 각재"],
    optionCount: 9,
    optionSummary:
      "ACQ H3등급 방부목 12자 각재 외 총 9종. 나머지 규격은 직접 입력해 주세요.",
  },
  {
    key: "treated-deck",
    section: "방부목",
    subgroup: "방부목",
    name: "방부목 데크재",
    options: [
      "15Tx95x3600mm",
      "21Tx120x3600mm",
      "25Tx140x3600mm",
    ],
  },
  {
    key: "treated-rainscreen",
    section: "방부목",
    subgroup: "방부목",
    name: "레인스크린 방부 쫄대 · 찬넬 사이딩",
    options: [
      "레인스크린 방부 쫄대 20개입",
      "레인스크린 방부 쫄대 15개입",
      "방부 찬넬 사이딩 17T",
    ],
  },
  {
    key: "synthetic-deck",
    section: "합성데크재",
    subgroup: "합성데크재",
    name: "합성목재 데크재 · 커버보드",
    options: [
      "K-DECK 솔리드",
      "K-DECK 중공형",
      "ㄱ자 커버보드",
      "커버보드",
    ],
  },
  {
    key: "synthetic-accessories",
    section: "합성데크재",
    subgroup: "합성데크재",
    name: "데크 클립 · 발포폼 부자재",
    options: ["스타트 클립", "연결 클립", "전용 발포폼"],
  },
  {
    key: "hardwood-deck",
    section: "데크재",
    subgroup: "데크재",
    name: "하드우드 데크재",
    options: ["멀바우", "모말라", "큐링", "이페", "꾸메아", "캠파스", "방킬라이"],
  },
  {
    key: "lunawood-deck",
    section: "데크재",
    subgroup: "데크재",
    name: "루나우드",
    options: ["루나우드 천연데크재 95", "루나우드 천연데크재 120"],
  },
  {
    key: "red-cedar-deck",
    section: "데크재",
    subgroup: "데크재",
    name: "적삼목",
    options: ["적삼목 유절 데크재 S4S 민자 27T 외부용 27x120x2400mm"],
  },
  {
    key: "siberian-larch-deck",
    section: "데크재",
    subgroup: "데크재",
    name: "시베리안 라취 데크재",
    options: ["시베리안 라취데크 21T 21x120x3900mm"],
  },
  {
    key: "acq-deck",
    section: "데크재",
    subgroup: "데크재",
    name: "ACQ H3등급 방부목 데크재",
    options: [
      "15x95x3600mm",
      "21Tx120x3600mm",
      "25x140x3600mm",
    ],
  },
  {
    key: "wpc-solid-deck",
    section: "데크재",
    subgroup: "데크재",
    name: "합성목재 데크 솔리드",
    options: ["WPC 합성목재 데크 K-DECK 솔리드 20T 20x140x2400mm", "WPC 합성목재 데크 K-DECK 솔리드 20T 20x140x3000mm"],
  },
  {
    key: "wpc-hollow-deck",
    section: "데크재",
    subgroup: "데크재",
    name: "합성목재 데크 중공형",
    options: ["WPC 합성목재 데크 K-DECK 중공형 25T 25x140x2400mm"],
  },
  {
    key: "wpc-cover-board",
    section: "데크재",
    subgroup: "데크재",
    name: "합성목재 커버보드",
    options: [
      "ㄱ자 커버보드 25x123.5x2400mm",
      "커버보드 10x138x2400mm",
    ],
  },
  {
    key: "deck-clips",
    section: "데크재",
    subgroup: "데크재",
    name: "데크 클립",
    options: ["스타트 클립", "연결 클립"],
  },
  {
    key: "thermowood-trim",
    section: "열처리목재",
    subgroup: "열처리목재",
    name: "루바 / 인테리어 마감재",
    options: ["베네시안", "베네시안3", "U형 T&G", "브러쉬 V형 T&G", "V형 T&G"],
  },
  {
    key: "thermowood-deck",
    section: "열처리목재",
    subgroup: "열처리목재",
    name: "천연데크재",
    options: ["루나우드 천연데크재 120", "루나우드 천연데크재 95"],
  },
];

const woodDiyNavigation = categoryNavigation.find(
  (category) => category.slug === "wood-diy",
);
const woodDiyCategory = categories.find((category) => category.slug === "wood-diy");

if (!woodDiyNavigation || !woodDiyCategory) {
  throw new Error("목재+DIY 재단 카테고리 데이터를 찾을 수 없습니다.");
}

function makeVariantGroup(
  slug: string,
  subgroup: string,
  options: string[],
  optionCount: number,
  optionSummary?: string,
): ProductVariantGroup {
  const keywords = [...new Set([subgroup, ...options])];
  const variants: ProductVariant[] = options.map((option, index) => ({
    id: `${slug}-option-${index + 1}`,
    label: option,
    value: option,
    keywords: [...new Set([subgroup, option])],
    price: 0,
  }));

  return {
    id: `${slug}-options`,
    name: subgroup,
    keywords,
    count: optionCount,
    summary:
      optionSummary ??
      (optionCount > options.length
        ? `${optionCount}종 · 나머지 규격은 직접 입력해 주세요.`
        : undefined),
    variants,
    price: 0,
  };
}

export const woodDiyProducts: Product[] = definitions.map((definition) => {
  const filterGroup = woodDiyNavigation.filterGroups?.find(
    (group) => group.name === definition.section,
  );
  if (!filterGroup) {
    throw new Error(`목재+DIY 재단 필터를 찾을 수 없습니다: ${definition.section}`);
  }

  const subgroupOption = filterGroup.options.find(
    (option) => option.name === definition.subgroup && option.slug,
  );
  const slug = `wood-diy-${definition.key}`;
  const optionCount = definition.optionCount ?? definition.options.length;
  const group = makeVariantGroup(
    slug,
    definition.subgroup,
    definition.options,
    optionCount,
    definition.optionSummary,
  );
  const detail = [definition.section, definition.subgroup]
    .filter((name, index, names) => index === 0 || name !== names[index - 1])
    .join(" · ");

  return {
    id: slug,
    slug,
    name: definition.name,
    detail,
    subcategoryName: definition.section,
    subGroup: definition.subgroup,
    ...(definition.sizeGroup ? { sizeGroup: definition.sizeGroup } : {}),
    categorySlug: woodDiyNavigation.slug,
    categoryName: woodDiyNavigation.name,
    summary: `${definition.name} 규격을 선택해 주세요.`,
    keywords: [
      woodDiyNavigation.name,
      definition.section,
      definition.subgroup,
      definition.name,
      ...(definition.sizeGroup ? [definition.sizeGroup] : []),
      ...group.keywords,
    ],
    specs: [
      { label: "소항목", value: definition.section, price: 0 },
      { label: "대소항목", value: definition.subgroup, price: 0 },
      ...(definition.sizeGroup
        ? [{ label: "서브그룹", value: definition.sizeGroup, price: 0 as const }]
        : []),
      {
        label: "선택옵션",
        value: `${optionCount}종`,
        price: 0,
      },
    ],
    variants: group.variants,
    variantGroups: [group],
    purchaseNotes: [],
    filterSlugs: [
      filterGroup.slug,
      subgroupOption?.slug ?? filterGroup.slug,
    ],
    createdAt: "2026-12-30",
    image: woodDiyCategory.image,
    price: 0,
  };
});
