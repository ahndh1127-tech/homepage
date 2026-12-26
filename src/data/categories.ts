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
    parentSlug?: string;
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
    mdf: "mdf-board",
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
    sideFinger: "laminated-side-finger-joint",
    topFinger: "laminated-top-finger-joint",
    solid: "laminated-solid",
    stair: "laminated-stair-tread",
    stairSideFinger: "stair-tread-side-finger",
    stairTopFingerJoin: "stair-tread-top-finger-join",
    stairTopFinger: "stair-tread-top-finger",
    handrailOval: "laminated-handrail-oval",
    handrailRound: "laminated-handrail-round",
    handrailSquare: "laminated-handrail-square",
    handrailRodGlulam: "laminated-handrail-rod-glulam",
    handrailHalfRound: "laminated-handrail-half-round",
    handrail: "laminated-solid-handrail",
    square: "laminated-square",
    handrailSet: "handrail-set",
    roundTimber: "round-timber-solid-custom",
    premium: "premium-north-american-laminated",
  },
} as const;

export const timberJointFilterGroups = [
  {
    name: "사이드핑거",
    slug: FILTER_SLUGS.timber.sideFinger,
    options: [
      { name: "오크", slug: "laminated-side-oak" },
      { name: "애쉬", slug: "laminated-side-ash" },
      { name: "멀바우", slug: "laminated-side-merbau" },
      { name: "라왕", slug: "laminated-side-lauan" },
      { name: "라왕 앤틱브러쉬", slug: "laminated-side-lauan-antique-brush" },
      { name: "고무나무", slug: "laminated-side-rubberwood" },
      { name: "히노끼", slug: "laminated-side-hinoki" },
      { name: "티크", slug: "laminated-side-teak" },
      { name: "티크 라이브엣지", slug: "laminated-side-teak-live-edge" },
      { name: "티크 지브리", slug: "laminated-side-teak-gibri" },
      { name: "아카시아", slug: "laminated-side-acacia" },
      { name: "월넛", slug: "laminated-side-walnut" },
      { name: "소노클링", slug: "laminated-side-sonokeling" },
      { name: "소노클링 지브라", slug: "laminated-side-sonokeling-zebra" },
      { name: "알비지아", slug: "laminated-side-albizia" },
      { name: "엘너", slug: "laminated-side-elder" },
      { name: "마호니", slug: "laminated-side-mahogany" },
      { name: "자작", slug: "laminated-side-birch" },
      { name: "켐파스", slug: "laminated-side-kempas" },
      { name: "비치", slug: "laminated-side-beech" },
      { name: "적삼목", slug: "laminated-side-red-cedar" },
    ],
  },
  {
    name: "솔리드",
    slug: FILTER_SLUGS.timber.solid,
    options: [
      { name: "멀바우", slug: "laminated-solid-merbau" },
      { name: "라왕", slug: "laminated-solid-lauan" },
      { name: "히노끼", slug: "laminated-solid-hinoki" },
      { name: "티크", slug: "laminated-solid-teak" },
      { name: "라디에타", slug: "laminated-solid-radiata" },
      { name: "삼목", slug: "laminated-solid-cedar" },
      { name: "아카시아", slug: "laminated-solid-acacia" },
      { name: "월넛", slug: "laminated-solid-walnut" },
      { name: "스프러스", slug: "laminated-solid-spruce" },
      { name: "소노클링", slug: "laminated-solid-sonokeling" },
      { name: "알비지아", slug: "laminated-solid-albizia" },
      { name: "레드파인", slug: "laminated-solid-red-pine" },
      { name: "마호니", slug: "laminated-solid-mahogany" },
      { name: "오동나무", slug: "laminated-solid-paulownia" },
      { name: "박달나무", slug: "laminated-solid-birch" },
    ],
  },
  {
    name: "탑핑거",
    slug: FILTER_SLUGS.timber.topFinger,
    options: [
      { name: "리디에타", slug: "laminated-top-radiata" },
      { name: "삼목", slug: "laminated-top-cedar" },
      { name: "레드파인", slug: "laminated-top-red-pine" },
    ],
  },
] as const;

export const timberStairTreadFilterGroups = [
  {
    name: "사이드핑거",
    slug: FILTER_SLUGS.timber.stairSideFinger,
    options: [
      { name: "오크", slug: "stair-tread-side-oak" },
      { name: "멀바우", slug: "stair-tread-side-merbau" },
      { name: "애쉬", slug: "stair-tread-side-ash" },
      { name: "라왕", slug: "stair-tread-side-lauan" },
      { name: "아카시아", slug: "stair-tread-side-acacia" },
      { name: "고무나무", slug: "stair-tread-side-rubberwood" },
      { name: "티크", slug: "stair-tread-side-teak" },
      { name: "월넛", slug: "stair-tread-side-walnut" },
      { name: "소노클링", slug: "stair-tread-side-sonokeling" },
      { name: "알비지아", slug: "stair-tread-side-albizia" },
      { name: "자작나무", slug: "stair-tread-side-birch" },
      { name: "토렘", slug: "stair-tread-side-torem" },
      { name: "비치", slug: "stair-tread-side-beech" },
    ],
  },
  {
    name: "탑 핑거조인",
    slug: FILTER_SLUGS.timber.stairTopFingerJoin,
    options: [{ name: "레드파인", slug: "stair-tread-top-finger-join-red-pine" }],
  },
  {
    name: "탑핑거",
    slug: FILTER_SLUGS.timber.stairTopFinger,
    options: [
      { name: "라디에타파인", slug: "stair-tread-top-finger-radiata-pine" },
    ],
  },
] as const;

export const timberHandrailFilterGroup = {
  name: "핸드레일(집성/솔리드)",
  slug: FILTER_SLUGS.timber.handrail,
  options: [
    { name: "전체", slug: "" },
    { name: "계란형(타원형)", slug: FILTER_SLUGS.timber.handrailOval },
    { name: "원주형(원형)", slug: FILTER_SLUGS.timber.handrailRound },
    { name: "각재형(사각·주문재)", slug: FILTER_SLUGS.timber.handrailSquare },
    { name: "환봉(원형)집성", slug: FILTER_SLUGS.timber.handrailRodGlulam },
    { name: "반원주목(주문재)", slug: FILTER_SLUGS.timber.handrailHalfRound },
  ],
};

export const timberSquareFilterGroup = {
  name: "집성각재",
  slug: FILTER_SLUGS.timber.square,
  options: [
    { name: "전체", slug: "" },
    { name: "오크", slug: "laminated-square-oak" },
    { name: "애쉬", slug: "laminated-square-ash" },
    { name: "레드파인", slug: "laminated-square-red-pine" },
    { name: "고무나무", slug: "laminated-square-rubberwood" },
    { name: "히노끼", slug: "laminated-square-hinoki" },
    { name: "삼목", slug: "laminated-square-cedar" },
    { name: "엘더", slug: "laminated-square-elder" },
    { name: "자작나무", slug: "laminated-square-birch" },
  ],
};

export const timberHandrailSetFilterGroup = {
  name: "핸드레일SET(소봉/대봉/손스침)",
  slug: FILTER_SLUGS.timber.handrailSet,
  options: [
    { name: "전체", slug: "" },
    { name: "오크", slug: "handrail-set-oak" },
    { name: "멀바우", slug: "handrail-set-merbau" },
    { name: "라왕", slug: "handrail-set-lauan" },
    { name: "미송", slug: "handrail-set-pine" },
    { name: "월넛", slug: "handrail-set-walnut" },
    { name: "티크", slug: "handrail-set-teak" },
  ],
};

export const roundTimberFilterGroup = {
  name: "통원목 솔리드/주문재",
  slug: FILTER_SLUGS.timber.roundTimber,
  options: [
    { name: "전체", slug: "" },
    { name: "라왕", slug: "round-timber-lauan" },
    { name: "멀바우", slug: "round-timber-merbau" },
    { name: "오크", slug: "round-timber-oak" },
    { name: "애쉬", slug: "round-timber-ash" },
    { name: "마사란두바", slug: "round-timber-massaranduba" },
    { name: "펜슬시다", slug: "round-timber-pencil-cedar" },
  ],
};

export const premiumLaminatedFilterGroup = {
  name: "프리미엄 집성판(북미산)",
  slug: FILTER_SLUGS.timber.premium,
  options: [
    { name: "전체", slug: "" },
    { name: "오크 화이트", slug: "premium-oak-white" },
    { name: "오크 레드", slug: "premium-oak-red" },
    { name: "애쉬 화이트&레드", slug: "premium-ash-white-red" },
    { name: "애쉬 그레이&브라운", slug: "premium-ash-gray-brown" },
    { name: "메이플 탄화처리", slug: "premium-maple-carbonized" },
  ],
};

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
      { name: "MDF", slug: FILTER_SLUGS.board.mdf },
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
        name: "MDF",
        slug: FILTER_SLUGS.board.mdf,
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
      {
        name: "집성판 (솔리드/핑거조인트)",
        slug: FILTER_SLUGS.timber.solidFingerJoint,
        children: timberJointFilterGroups.map((group) => ({
          name: group.name,
          slug: group.slug,
        })),
      },
      {
        name: timberSquareFilterGroup.name,
        slug: timberSquareFilterGroup.slug,
        children: timberSquareFilterGroup.options
          .filter((option) => option.slug)
          .map((option) => ({ name: option.name, slug: option.slug })),
      },
      {
        name: roundTimberFilterGroup.name,
        slug: roundTimberFilterGroup.slug,
        children: roundTimberFilterGroup.options
          .filter((option) => option.slug)
          .map((option) => ({ name: option.name, slug: option.slug })),
      },
      {
        name: premiumLaminatedFilterGroup.name,
        slug: premiumLaminatedFilterGroup.slug,
        children: premiumLaminatedFilterGroup.options
          .filter((option) => option.slug)
          .map((option) => ({ name: option.name, slug: option.slug })),
      },
      {
        name: "집성계단(디딤판)",
        slug: FILTER_SLUGS.timber.stair,
        children: timberStairTreadFilterGroups.map((group) => ({
          name: group.name,
          slug: group.slug,
        })),
      },
      {
        name: "핸드레일(집성/솔리드)",
        slug: FILTER_SLUGS.timber.handrail,
        children: timberHandrailFilterGroup.options
          .filter((option) => option.slug)
          .map((option) => ({ name: option.name, slug: option.slug })),
      },
      {
        name: timberHandrailSetFilterGroup.name,
        slug: timberHandrailSetFilterGroup.slug,
        children: timberHandrailSetFilterGroup.options
          .filter((option) => option.slug)
          .map((option) => ({ name: option.name, slug: option.slug })),
      },
    ],
    filterGroups: [
      {
        name: "집성판 (솔리드/핑거조인트)",
        slug: FILTER_SLUGS.timber.solidFingerJoint,
        showOnlyAll: true,
        options: [{ name: "전체", slug: "" }],
      },
      ...timberJointFilterGroups.map((group) => ({
        ...group,
        parentSlug: FILTER_SLUGS.timber.solidFingerJoint,
        options: [{ name: "전체", slug: "" }, ...group.options],
      })),
      {
        name: "집성계단(디딤판)",
        slug: FILTER_SLUGS.timber.stair,
        showOnlyAll: true,
        options: [{ name: "전체", slug: "" }],
      },
      ...timberStairTreadFilterGroups.map((group) => ({
        ...group,
        parentSlug: FILTER_SLUGS.timber.stair,
        options: [{ name: "전체", slug: "" }, ...group.options],
      })),
      timberHandrailFilterGroup,
      timberSquareFilterGroup,
      timberHandrailSetFilterGroup,
      roundTimberFilterGroup,
      premiumLaminatedFilterGroup,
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
