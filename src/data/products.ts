export type Product = {
  id: string;
  name: string;
  detail: string;
  price: number;
  unit: string;
  categorySlug: string;
  filterSlugs: string[];
  createdAt: string;
  badge?: string;
  image: string;
};

export const products: Product[] = [
  {
    id: "pine-board",
    name: "레드파인 집성판",
    detail: "18T · 600 × 1200mm",
    price: 32900,
    unit: "장",
    categorySlug: "timber-stair",
    filterSlugs: ["laminated-board", "red-pine-board"],
    createdAt: "2026-06-12",
    badge: "BEST",
    image:
      "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "birch-plywood",
    name: "자작나무 합판",
    detail: "12T · 1220 × 2440mm",
    price: 78500,
    unit: "장",
    categorySlug: "plywood-board",
    filterSlugs: ["plywood", "birch-plywood"],
    createdAt: "2026-05-28",
    badge: "인기",
    image:
      "https://images.unsplash.com/photo-1513467655676-561b7d489a88?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "cedar-cladding",
    name: "삼목 루바",
    detail: "10T · 120 × 2400mm",
    price: 18900,
    unit: "묶음",
    categorySlug: "interior",
    filterSlugs: ["cladding", "cedar-cladding"],
    createdAt: "2026-04-19",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "insulation",
    name: "압출법 단열재 XPS",
    detail: "50T · 900 × 1800mm",
    price: 12500,
    unit: "장",
    categorySlug: "insulation",
    filterSlugs: ["other-insulation", "xps-insulation"],
    createdAt: "2026-03-08",
    badge: "무료배송",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "european-structural-lumber",
    name: "유럽산 구조재",
    detail: "38 × 140mm · 3.6m",
    price: 24800,
    unit: "개",
    categorySlug: "wood-diy",
    filterSlugs: ["structural-lumber", "european-structural-lumber"],
    createdAt: "2026-07-06",
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "canadian-structural-lumber",
    name: "캐나다산 구조재",
    detail: "38 × 89mm · 3.6m",
    price: 19600,
    unit: "개",
    categorySlug: "wood-diy",
    filterSlugs: ["structural-lumber", "canadian-structural-lumber"],
    createdAt: "2026-06-30",
    image:
      "https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "vapor-barrier-roll",
    name: "외벽용 투습방수지",
    detail: "폭 1.5m · 길이 30m",
    price: 89500,
    unit: "롤",
    categorySlug: "insulation",
    filterSlugs: ["vapor-barrier", "wall-vapor-barrier"],
    createdAt: "2026-07-02",
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "mineral-wool-insulation",
    name: "미네랄 울 단열재",
    detail: "가등급 · 100T · 600 × 1200mm",
    price: 28700,
    unit: "팩",
    categorySlug: "insulation",
    filterSlugs: ["mineral-wool", "mineral-wool-insulation"],
    createdAt: "2026-06-24",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "ecobatt-insulation",
    name: "에코배트 단열재",
    detail: "R-19 · 140T · 16인치",
    price: 35900,
    unit: "팩",
    categorySlug: "insulation",
    filterSlugs: ["ecobatt", "ecobatt-insulation"],
    createdAt: "2026-06-18",
    badge: "인기",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
  },
];

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("ko-KR").format(price);
