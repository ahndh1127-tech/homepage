import { CATEGORY_SLUGS, FILTER_SLUGS } from "./categories";

export type Product = {
  id: string;
  slug: string;
  name: string;
  detail: string;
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
    name: "자작합판",
    detail: "12T · 1220 × 2440mm",
    price: 78500,
    vat: "별도",
    unit: "장",
    categorySlug: "plywood-board",
    categoryName: "합판/보드",
    summary: "가구와 내장 마감에 두루 쓰이는 자작합판입니다.",
    specs: [
      { label: "규격", value: "1220 × 2440mm" },
      { label: "두께", value: "12T" },
      { label: "수종/재질", value: "자작합판" },
      { label: "원산지", value: "제품별 상이 (구매 전 문의)" },
      { label: "판매 단위", value: "장" },
      { label: "재단", value: "규격별 가능 여부 문의" },
    ],
    purchaseNotes: standardPurchaseNotes,
    filterSlugs: ["plywood", "birch-plywood"],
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
    id: "european-structural-lumber",
    slug: "european-structural-lumber",
    name: "유럽산 구조재",
    detail: "38 × 140mm · 3.6m",
    price: 24800,
    vat: "별도",
    unit: "개",
    categorySlug: "wood-diy",
    categoryName: "목재·DIY 재단",
    summary: "목조 구조 및 보강 작업에 사용하는 유럽산 구조용 목재입니다.",
    specs: [
      { label: "규격", value: "38 × 140mm · 길이 3.6m" },
      { label: "두께", value: "38mm" },
      { label: "수종/재질", value: "구조용 목재 (수종 등급별 상이)" },
      { label: "원산지", value: "유럽산" },
      { label: "판매 단위", value: "개" },
      { label: "재단", value: "주문 재단 가능 여부 문의" },
    ],
    purchaseNotes: standardPurchaseNotes,
    filterSlugs: ["structural-lumber", "european-structural-lumber"],
    createdAt: "2026-07-06",
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "canadian-structural-lumber",
    slug: "canadian-structural-lumber",
    name: "캐나다산 구조재",
    detail: "38 × 89mm · 3.6m",
    price: 19600,
    vat: "별도",
    unit: "개",
    categorySlug: "wood-diy",
    categoryName: "목재·DIY 재단",
    summary: "목조주택과 실내 구조 작업에 활용하는 캐나다산 구조용 목재입니다.",
    specs: [
      { label: "규격", value: "38 × 89mm · 길이 3.6m" },
      { label: "두께", value: "38mm" },
      { label: "수종/재질", value: "구조용 목재 (수종 등급별 상이)" },
      { label: "원산지", value: "캐나다산" },
      { label: "판매 단위", value: "개" },
      { label: "재단", value: "주문 재단 가능 여부 문의" },
    ],
    purchaseNotes: standardPurchaseNotes,
    filterSlugs: ["structural-lumber", "canadian-structural-lumber"],
    createdAt: "2026-06-30",
    image:
      "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&w=900&q=85",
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
  createDemoProduct("north-american-structural-lumber", "북미산 구조재", CATEGORY_SLUGS.woodDiy, "목재·DIY 재단", [FILTER_SLUGS.structural.lumber, FILTER_SLUGS.structural.northAmerican]),
  createDemoProduct("medium-structural-lumber", "중목 구조재", CATEGORY_SLUGS.woodDiy, "목재·DIY 재단", [FILTER_SLUGS.structural.lumber, FILTER_SLUGS.structural.medium]),
  createDemoProduct("glulam-beam", "글루램", CATEGORY_SLUGS.woodDiy, "목재·DIY 재단", [FILTER_SLUGS.engineered.lumber, FILTER_SLUGS.engineered.glulam]),
  createDemoProduct("paralam-beam", "패러램", CATEGORY_SLUGS.woodDiy, "목재·DIY 재단", [FILTER_SLUGS.engineered.lumber, FILTER_SLUGS.engineered.paralam]),
  createDemoProduct("rimboard", "림보드", CATEGORY_SLUGS.woodDiy, "목재·DIY 재단", [FILTER_SLUGS.engineered.lumber, FILTER_SLUGS.engineered.rimboard]),
  createDemoProduct("treated-lumber", "방부목", CATEGORY_SLUGS.woodDiy, "목재·DIY 재단", [FILTER_SLUGS.wood.treated]),
  createDemoProduct("synthetic-decking", "합성데크재", CATEGORY_SLUGS.woodDiy, "목재·DIY 재단", [FILTER_SLUGS.wood.syntheticDeck]),
  createDemoProduct("natural-decking", "데크재", CATEGORY_SLUGS.woodDiy, "목재·DIY 재단", [FILTER_SLUGS.wood.decking]),
  createDemoProduct("thermowood", "열처리목재", CATEGORY_SLUGS.woodDiy, "목재·DIY 재단", [FILTER_SLUGS.wood.thermowood]),
  createDemoProduct("general-plywood", "일반합판", CATEGORY_SLUGS.plywoodBoard, "합판/보드", ["plywood", FILTER_SLUGS.plywood.general]),
  createDemoProduct("waterproof-plywood", "방수(내수)합판", CATEGORY_SLUGS.plywoodBoard, "합판/보드", ["plywood", FILTER_SLUGS.plywood.waterproof]),
  createDemoProduct("arauco-plywood", "아라우코합판", CATEGORY_SLUGS.plywoodBoard, "합판/보드", ["plywood", FILTER_SLUGS.plywood.arauco]),
  createDemoProduct("larch-plywood", "낙엽송합판", CATEGORY_SLUGS.plywoodBoard, "합판/보드", ["plywood", FILTER_SLUGS.plywood.larch]),
  createDemoProduct("okoume-plywood", "오쿠메합판", CATEGORY_SLUGS.plywoodBoard, "합판/보드", ["plywood", FILTER_SLUGS.plywood.okoume]),
  createDemoProduct("yokko-plywood", "요꼬(오징어)합판", CATEGORY_SLUGS.plywoodBoard, "합판/보드", ["plywood", FILTER_SLUGS.plywood.yokko]),
  createDemoProduct("osb-board", "OSB 보드", CATEGORY_SLUGS.plywoodBoard, "합판/보드", [FILTER_SLUGS.board.osb]),
  createDemoProduct("structural-donghwa-board", "구조용보드(동화)", CATEGORY_SLUGS.plywoodBoard, "합판/보드", [FILTER_SLUGS.board.structuralDonghwa]),
  createDemoProduct("gypsum-cement-board", "석고/시멘트보드", CATEGORY_SLUGS.plywoodBoard, "합판/보드", [FILTER_SLUGS.board.gypsumCement]),
  createDemoProduct("gypsum-board-accessories", "석고보드 부자재", CATEGORY_SLUGS.plywoodBoard, "합판/보드", [FILTER_SLUGS.board.gypsumParts]),
  createDemoProduct("zip-system", "ZIP 시스템", CATEGORY_SLUGS.plywoodBoard, "합판/보드", [FILTER_SLUGS.board.zip]),
  createDemoProduct("laminated-stair-tread", "집성계단(디딤판)", CATEGORY_SLUGS.timberStair, "집성목/계단재", [FILTER_SLUGS.timber.stair]),
  createDemoProduct("laminated-solid-handrail", "핸드레일(집성/솔리드)", CATEGORY_SLUGS.timberStair, "집성목/계단재", [FILTER_SLUGS.timber.handrail]),
  createDemoProduct("laminated-square", "집성각재", CATEGORY_SLUGS.timberStair, "집성목/계단재", [FILTER_SLUGS.timber.square]),
  createDemoProduct("handrail-set", "핸드레일SET(소봉/대봉/손스침)", CATEGORY_SLUGS.timberStair, "집성목/계단재", [FILTER_SLUGS.timber.handrailSet]),
  createDemoProduct("dongwon-solid-custom", "동원목 솔리드/주문제", CATEGORY_SLUGS.timberStair, "집성목/계단재", [FILTER_SLUGS.timber.dongwon]),
  createDemoProduct("premium-north-american-laminated", "프리미엄 집성판(북미산)", CATEGORY_SLUGS.timberStair, "집성목/계단재", [FILTER_SLUGS.timber.premium]),
];

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("ko-KR").format(price);
