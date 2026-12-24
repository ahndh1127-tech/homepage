export type Category = {
  name: string;
  slug: string;
  shortName: string;
  description: string;
  image: string;
};

export const CATEGORY_SLUGS = {
  woodDiy: "wood-diy",
  plywoodBoard: "plywood-board",
  timberStair: "timber-stair",
  interior: "interior",
  exterior: "exterior",
  roofing: "roofing",
  insulation: "insulation",
  doors: "doors",
  windows: "windows",
  toolsHardware: "tools-hardware",
  accessories: "accessories",
  sale: "sale",
} as const;

export const categories: Category[] = [
  {
    name: "목재·DIY 재단",
    slug: CATEGORY_SLUGS.woodDiy,
    shortName: "목재",
    description: "원하는 사이즈로 정확하게",
    image:
      "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=720&q=85",
  },
  {
    name: "합판/보드",
    slug: CATEGORY_SLUGS.plywoodBoard,
    shortName: "합판",
    description: "용도에 맞는 다양한 규격",
    image:
      "https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=720&q=85",
  },
  {
    name: "집성목/계단재",
    slug: CATEGORY_SLUGS.timberStair,
    shortName: "집성판",
    description: "탄탄한 구조와 고운 결",
    image:
      "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&w=720&q=85",
  },
  {
    name: "내장재",
    slug: CATEGORY_SLUGS.interior,
    shortName: "내장재",
    description: "공간의 완성도를 높이는 마감",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=720&q=85",
  },
  {
    name: "외장재",
    slug: CATEGORY_SLUGS.exterior,
    shortName: "외장재",
    description: "자연을 닮은 견고한 외관",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=720&q=85",
  },
  {
    name: "옥상·지붕재",
    slug: CATEGORY_SLUGS.roofing,
    shortName: "지붕재",
    description: "비바람에도 든든하게",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=720&q=85",
  },
  {
    name: "단열/기밀/방습",
    slug: CATEGORY_SLUGS.insulation,
    shortName: "단열재",
    description: "쾌적한 집을 위한 기본",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=720&q=85",
  },
  {
    name: "중문/도어",
    slug: CATEGORY_SLUGS.doors,
    shortName: "도어",
    description: "공간에 맞는 문과 하드웨어",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=720&q=85",
  },
  {
    name: "창호",
    slug: CATEGORY_SLUGS.windows,
    shortName: "창호",
    description: "빛과 바람을 들이는 창",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=720&q=85",
  },
  {
    name: "공구/철물",
    slug: CATEGORY_SLUGS.toolsHardware,
    shortName: "공구",
    description: "시공의 완성도를 높이는 도구",
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=720&q=85",
  },
  {
    name: "기타부자재",
    slug: CATEGORY_SLUGS.accessories,
    shortName: "부자재",
    description: "작은 차이가 만드는 큰 완성",
    image:
      "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=720&q=85",
  },
  {
    name: "특가상품",
    slug: CATEGORY_SLUGS.sale,
    shortName: "특가",
    description: "좋은 자재를 합리적인 가격에",
    image:
      "https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=720&q=85",
  },
];

export type CategoryMenuItem = {
  name: string;
  slug: string;
  children?: { name: string; slug: string }[];
};

export type CategoryNavigationItem = {
  name: string;
  slug: string;
  items: CategoryMenuItem[];
  filterGroups?: {
    name: string;
    slug: string;
    options: { name: string; slug: string }[];
    showOnlyAll?: boolean;
  }[];
};

export const FILTER_SLUGS = {
  all: "",
  structural: {
    lumber: "structural-lumber",
    european: "european-structural-lumber",
    canadian: "canadian-structural-lumber",
    northAmerican: "north-american-structural-lumber",
    medium: "medium-structural-lumber",
  },
  engineered: {
    lumber: "engineered-wood",
    glulam: "glulam",
    paralam: "paralam",
    rimboard: "rimboard",
  },
  wood: {
    treated: "treated-lumber",
    syntheticDeck: "synthetic-decking",
    decking: "decking",
    thermowood: "thermowood",
    wpcDeck: "wpc-deck-materials",
    deckWpc: "deck-wpc-materials",
    syntheticDeckAccessories: "synthetic-deck-accessories",
    naturalDeck: "natural-wood-deck",
    thermowoodCladding: "lunawood-interior",
    thermowoodDeck: "lunawood-deck",
  },
  plywood: {
    general: "standard-plywood",
    waterproof: "waterproof-plywood",
    birch: "birch-plywood",
    arauco: "arauco-plywood",
    larch: "larch-plywood",
    okoume: "okoume-plywood",
    yokko: "yokko-plywood",
  },
  board: {
    osb: "osb-board",
    structuralDonghwa: "structural-donghwa-board",
    gypsumCement: "gypsum-cement-board",
    gypsum: "gypsum-board",
    cement: "cement-board",
    cementPanels: "cement-board-panels",
    gypsumParts: "gypsum-board-accessories",
    installationAccessories: "board-installation-accessories",
    finishing: "board-finishing-materials",
    tools: "board-installation-tools",
    zip: "zip-system",
  },
  timber: {
    solidFingerJoint: "laminated-solid-finger-joint",
    stair: "laminated-stair-tread",
    handrail: "laminated-solid-handrail",
    square: "laminated-square",
    handrailSet: "handrail-set",
    dongwon: "dongwon-solid-custom",
    premium: "premium-north-american-laminated",
  },
} as const;

export const categoryNavigation: CategoryNavigationItem[] = [
  {
    name: "목재·DIY 재단",
    slug: "wood-diy",
    items: [
      { name: "전체", slug: "all" },
      { name: "구조재", slug: FILTER_SLUGS.structural.lumber },
      { name: "유럽산 구조재", slug: FILTER_SLUGS.structural.european },
      { name: "캐나다산 구조재", slug: FILTER_SLUGS.structural.canadian },
      { name: "북미산 구조재", slug: FILTER_SLUGS.structural.northAmerican },
      { name: "중목 구조재", slug: FILTER_SLUGS.structural.medium },
      { name: "공학목재", slug: FILTER_SLUGS.engineered.lumber },
      { name: "글루램", slug: FILTER_SLUGS.engineered.glulam },
      { name: "페러램", slug: FILTER_SLUGS.engineered.paralam },
      { name: "림보드", slug: FILTER_SLUGS.engineered.rimboard },
      { name: "방부목", slug: FILTER_SLUGS.wood.treated },
      { name: "합성데크재", slug: FILTER_SLUGS.wood.syntheticDeck },
      { name: "데크재", slug: FILTER_SLUGS.wood.decking },
      { name: "열처리목재", slug: FILTER_SLUGS.wood.thermowood },
    ],
    filterGroups: [
      {
        name: "구조재",
        slug: FILTER_SLUGS.structural.lumber,
        options: [
          { name: "전체", slug: "" },
          { name: "유럽산 구조재", slug: FILTER_SLUGS.structural.european },
          { name: "캐나다산 구조재", slug: FILTER_SLUGS.structural.canadian },
          { name: "북미산 구조재", slug: FILTER_SLUGS.structural.northAmerican },
          { name: "중목 구조재", slug: FILTER_SLUGS.structural.medium },
        ],
      },
      {
        name: "공학목재",
        slug: FILTER_SLUGS.engineered.lumber,
        options: [
          { name: "전체", slug: "" },
          { name: "글루램", slug: FILTER_SLUGS.engineered.glulam },
          { name: "페러램", slug: FILTER_SLUGS.engineered.paralam },
          { name: "림보드", slug: FILTER_SLUGS.engineered.rimboard },
        ],
      },
      {
        name: "방부목",
        slug: "wood-deck",
        options: [
          { name: "전체", slug: "" },
          { name: "방부목", slug: FILTER_SLUGS.wood.treated },
        ],
      },
      {
        name: "합성데크",
        slug: FILTER_SLUGS.wood.syntheticDeck,
        showOnlyAll: true,
        options: [
          { name: "전체", slug: "" },
          { name: "WPC 합성목재 데크재", slug: FILTER_SLUGS.wood.wpcDeck },
          {
            name: "합성데크 시공 부자재·클립",
            slug: FILTER_SLUGS.wood.syntheticDeckAccessories,
          },
        ],
      },
      {
        name: "데크",
        slug: FILTER_SLUGS.wood.decking,
        showOnlyAll: true,
        options: [
          { name: "전체", slug: "" },
          { name: "WPC 합성목재 데크재·부자재", slug: FILTER_SLUGS.wood.deckWpc },
          { name: "방부목·천연목재 데크재", slug: FILTER_SLUGS.wood.naturalDeck },
        ],
      },
      {
        name: "열처리 목재",
        slug: FILTER_SLUGS.wood.thermowood,
        showOnlyAll: true,
        options: [
          { name: "전체", slug: "" },
          {
            name: "루나우드 루바·인테리어 마감재",
            slug: FILTER_SLUGS.wood.thermowoodCladding,
          },
          {
            name: "루나우드 천연데크재",
            slug: FILTER_SLUGS.wood.thermowoodDeck,
          },
        ],
      },
    ],
  },
  {
    name: "합판/보드",
    slug: "plywood-board",
    items: [
      { name: "전체", slug: "all" },
      { name: "합판", slug: "plywood" },
      { name: "일반합판", slug: FILTER_SLUGS.plywood.general },
      { name: "방수(내수)합판", slug: FILTER_SLUGS.plywood.waterproof },
      { name: "자작합판", slug: FILTER_SLUGS.plywood.birch },
      { name: "아라우코합판", slug: FILTER_SLUGS.plywood.arauco },
      { name: "낙엽송합판", slug: FILTER_SLUGS.plywood.larch },
      { name: "오쿠메합판", slug: FILTER_SLUGS.plywood.okoume },
      { name: "요꼬(오징어)합판", slug: FILTER_SLUGS.plywood.yokko },
      { name: "OSB 합판", slug: FILTER_SLUGS.board.osb },
      { name: "구조용보드(동화)", slug: FILTER_SLUGS.board.structuralDonghwa },
      { name: "시멘트보드", slug: FILTER_SLUGS.board.cement },
      { name: "석고보드", slug: FILTER_SLUGS.board.gypsum },
      { name: "피스 / 시공 부자재", slug: FILTER_SLUGS.board.installationAccessories },
      { name: "마감재 / 테이프 / 퍼티", slug: FILTER_SLUGS.board.finishing },
      { name: "공구", slug: FILTER_SLUGS.board.tools },
      { name: "ZIP 시스템", slug: FILTER_SLUGS.board.zip },
    ],
    filterGroups: [
      {
        name: "OSB 합판",
        slug: FILTER_SLUGS.board.osb,
        showOnlyAll: true,
        options: [{ name: "전체", slug: "" }],
      },
      {
        name: "ZIP 시스템",
        slug: FILTER_SLUGS.board.zip,
        showOnlyAll: true,
        options: [{ name: "전체", slug: "" }],
      },
      {
        name: "합판",
        slug: "plywood",
        options: [
          { name: "전체", slug: "" },
          { name: "일반합판", slug: FILTER_SLUGS.plywood.general },
          { name: "방수(내수)합판", slug: FILTER_SLUGS.plywood.waterproof },
          { name: "자작합판", slug: FILTER_SLUGS.plywood.birch },
          { name: "아라우코합판", slug: FILTER_SLUGS.plywood.arauco },
          { name: "낙엽송합판", slug: FILTER_SLUGS.plywood.larch },
          { name: "오쿠메합판", slug: FILTER_SLUGS.plywood.okoume },
          { name: "요꼬(오징어)합판", slug: FILTER_SLUGS.plywood.yokko },
        ],
      },
      {
        name: "구조용보드(동화)",
        slug: FILTER_SLUGS.board.structuralDonghwa,
        showOnlyAll: true,
        options: [{ name: "전체", slug: "" }],
      },
      {
        name: "시멘트보드",
        slug: FILTER_SLUGS.board.cement,
        options: [
          { name: "전체", slug: "" },
          { name: "석고보드", slug: FILTER_SLUGS.board.gypsum },
          { name: "시멘트보드", slug: FILTER_SLUGS.board.cementPanels },
          { name: "피스 / 시공 부자재", slug: FILTER_SLUGS.board.installationAccessories },
          { name: "마감재 / 테이프 / 퍼티", slug: FILTER_SLUGS.board.finishing },
          { name: "공구 (T자 / 비트 / 대패)", slug: FILTER_SLUGS.board.tools },
        ],
      },
    ],
  },
  {
    name: "집성목/계단재",
    slug: "timber-stair",
    items: [
      { name: "전체", slug: "all" },
      { name: "집성판(솔리드/핑거조인트)", slug: FILTER_SLUGS.timber.solidFingerJoint },
      { name: "집성계단(디딤판)", slug: FILTER_SLUGS.timber.stair },
      { name: "핸드레일(집성/솔리드)", slug: FILTER_SLUGS.timber.handrail },
      { name: "집성각재", slug: FILTER_SLUGS.timber.square },
      { name: "핸드레일SET(소봉/대봉/손스침)", slug: FILTER_SLUGS.timber.handrailSet },
      { name: "동원목 솔리드/주문제", slug: FILTER_SLUGS.timber.dongwon },
      { name: "프리미엄 집성판(북미산)", slug: FILTER_SLUGS.timber.premium },
    ],
  },
  {
    name: "내장재",
    slug: "interior",
    items: [
      { name: "전체", slug: "all" },
      {
        name: "루바/패널",
        slug: "cladding",
        children: [
          { name: "삼목 루바", slug: "cedar-cladding" },
          { name: "편백 루바", slug: "cypress-cladding" },
        ],
      },
      {
        name: "몰딩/걸레받이",
        slug: "molding",
        children: [{ name: "원목 몰딩", slug: "wood-molding" }],
      },
    ],
  },
  {
    name: "외장재",
    slug: "exterior",
    items: [
      { name: "전체", slug: "all" },
      {
        name: "사이딩",
        slug: "siding",
        children: [
          { name: "목재 사이딩", slug: "wood-siding" },
          { name: "시멘트 사이딩", slug: "cement-siding" },
        ],
      },
      {
        name: "외장 마감재",
        slug: "exterior-finish",
        children: [{ name: "외부용 오일스테인", slug: "exterior-stain" }],
      },
    ],
  },
  {
    name: "옥상·지붕재",
    slug: "roofing",
    items: [
      { name: "전체", slug: "all" },
      {
        name: "지붕 마감재",
        slug: "roofing-material",
        children: [
          { name: "아스팔트 싱글", slug: "asphalt-shingles" },
          { name: "금속 지붕재", slug: "metal-roofing" },
        ],
      },
      {
        name: "방수 자재",
        slug: "roof-waterproofing",
        children: [{ name: "지붕 방수시트", slug: "roofing-membrane" }],
      },
    ],
  },
  {
    name: "단열/기밀/방습",
    slug: "insulation",
    items: [
      { name: "전체", slug: "all" },
      {
        name: "투습방수지",
        slug: "vapor-barrier",
        children: [{ name: "외벽용 투습방수지", slug: "wall-vapor-barrier" }],
      },
      {
        name: "미네랄 울",
        slug: "mineral-wool",
        children: [{ name: "미네랄 울 단열재", slug: "mineral-wool-insulation" }],
      },
      {
        name: "에코배트",
        slug: "ecobatt",
        children: [{ name: "에코배트 단열재", slug: "ecobatt-insulation" }],
      },
      {
        name: "기타 단열재",
        slug: "other-insulation",
        children: [{ name: "압출법 단열재", slug: "xps-insulation" }],
      },
    ],
  },
  {
    name: "중문/도어",
    slug: "doors",
    items: [
      { name: "전체", slug: "all" },
      {
        name: "실내 도어",
        slug: "interior-door",
        children: [
          { name: "ABS 도어", slug: "abs-door" },
          { name: "원목 도어", slug: "wood-door" },
        ],
      },
      {
        name: "도어 하드웨어",
        slug: "door-hardware",
        children: [{ name: "도어 손잡이", slug: "door-handle" }],
      },
    ],
  },
  {
    name: "창호",
    slug: "windows",
    items: [
      { name: "전체", slug: "all" },
      {
        name: "창문",
        slug: "window",
        children: [
          { name: "시스템 창호", slug: "system-window" },
          { name: "목재 창호", slug: "wood-window" },
        ],
      },
      {
        name: "창호 부자재",
        slug: "window-hardware",
        children: [{ name: "창호 손잡이", slug: "window-handle" }],
      },
    ],
  },
  {
    name: "공구/철물",
    slug: "tools-hardware",
    items: [
      { name: "전체", slug: "all" },
      {
        name: "전동공구",
        slug: "power-tools",
        children: [
          { name: "충전 드릴", slug: "cordless-drill" },
          { name: "원형톱", slug: "circular-saw" },
        ],
      },
      {
        name: "철물",
        slug: "fasteners",
        children: [{ name: "피스/나사", slug: "screws" }],
      },
    ],
  },
  {
    name: "기타부자재",
    slug: "accessories",
    items: [
      { name: "전체", slug: "all" },
      {
        name: "접착/실링",
        slug: "adhesives",
        children: [
          { name: "목공용 접착제", slug: "wood-adhesive" },
          { name: "실리콘/실란트", slug: "sealant" },
        ],
      },
      {
        name: "보호용품",
        slug: "protective-gear",
        children: [{ name: "안전장갑", slug: "safety-gloves" }],
      },
    ],
  },
  {
    name: "특가상품",
    slug: "sale",
    items: [
      { name: "전체", slug: "all" },
      {
        name: "이달의 특가",
        slug: "monthly-deals",
        children: [{ name: "한정 특가", slug: "limited-deals" }],
      },
      {
        name: "스크래치/리퍼",
        slug: "clearance",
        children: [{ name: "전시/리퍼 상품", slug: "refurbished" }],
      },
    ],
  },
];

export const primaryNavigation = categoryNavigation.map(
  (category) => category.name,
);

export function getCategoryFilterOptions(category: CategoryNavigationItem) {
  if (category.filterGroups?.length) {
    const options = category.filterGroups.flatMap((group) => group.options);
    const unique = new Map<string, { name: string; slug: string }>();
    options.forEach((option) => {
      if (option.slug && !unique.has(option.slug)) unique.set(option.slug, option);
    });
    return [
      { name: "전체", slug: "" },
      ...Array.from(unique.values()),
    ];
  }
  return [
    { name: "전체", slug: "" },
    ...category.items
      .filter((item) => item.slug !== "all")
      .flatMap((item) => [
        { name: item.name, slug: item.slug },
        ...(item.children ?? []),
      ]),
  ];
}
