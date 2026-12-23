export type BoardResource = {
  title: string;
  category: string;
  description: string;
  filename: string;
};

export const notices = [
  {
    date: "2026.12.01",
    title: "연말 배송 일정 안내",
    body: "연말 물량 증가로 상품별 출고 및 화물 배송 일정이 달라질 수 있습니다. 주문 전 고객센터로 배송 일정을 확인해 주세요.",
  },
  {
    date: "2026.11.14",
    title: "재단 상품 주문 전 확인사항",
    body: "재단 상품은 주문 확정 후 규격 변경 및 취소가 어려우니, 수량과 치수를 확인한 뒤 주문해 주세요.",
  },
  {
    date: "2026.10.20",
    title: "화물 직배송 가능 지역 안내",
    body: "화물 배송 가능 여부와 비용은 지역, 현장 진입 조건 및 하차 여건에 따라 달라집니다. 주문 전 상담을 권장합니다.",
  },
];

export const cases = [
  {
    title: "내추럴 오크 중문 시공",
    category: "도어·중문",
    materials: "슬림 중문 · 도어 몰딩",
    memo: "거실 채광을 살리면서 공간을 구분하도록 오크 톤 슬림 중문을 적용했습니다.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "원목 루바 포인트 벽체",
    category: "내장재",
    materials: "삼목 루바 · 걸레받이",
    memo: "목재의 자연스러운 결을 강조해 따뜻한 분위기의 포인트 벽체를 완성했습니다.",
    image:
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "목조주택 구조재 현장",
    category: "목재·구조재",
    materials: "구조재 · 합판",
    memo: "현장 규격에 맞춰 구조재와 보드 자재를 준비한 목조주택 시공 사례입니다.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "밝은 톤 실내 도어 교체",
    category: "도어·중문",
    materials: "ABS 도어 · 문선 몰딩",
    memo: "기존 인테리어와 자연스럽게 이어지는 밝은 컬러의 도어와 문선을 적용했습니다.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
  },
];

export const estimationSheets: BoardResource[] = [
  {
    title: "목재 수량 산출 기초 양식",
    category: "목재",
    description: "목재 규격과 수량을 정리하는 산출용 샘플 서식입니다.",
    filename: "timber-estimation-sample.txt",
  },
  {
    title: "단열재 필요량 계산 양식",
    category: "단열",
    description: "시공 면적과 자재 규격별 필요 수량을 기록하는 서식입니다.",
    filename: "insulation-estimation-sample.txt",
  },
  {
    title: "도어·몰딩 발주 체크리스트",
    category: "도어·몰딩",
    description: "도어 방향, 개구부 규격과 몰딩 수량을 확인하는 체크리스트입니다.",
    filename: "door-molding-checklist.txt",
  },
];

export const specifications: BoardResource[] = [
  {
    title: "목재 자재 시방서 샘플",
    category: "목재",
    description: "목재 자재의 규격, 보관 및 시공 전 확인 항목을 담은 샘플입니다.",
    filename: "timber-specification-sample.txt",
  },
  {
    title: "단열·방습 자재 시방서 샘플",
    category: "단열·방습",
    description: "단열재 및 방습 자재의 시공 참고 항목을 정리한 샘플입니다.",
    filename: "insulation-specification-sample.txt",
  },
];

export const catalogs: BoardResource[] = [
  {
    title: "도어·중문 카탈로그 안내",
    category: "도어",
    description: "도어 및 중문 제품군 카탈로그 샘플 안내 자료입니다.",
    filename: "door-catalog-guide.txt",
  },
  {
    title: "목재·내장재 카탈로그 안내",
    category: "목재",
    description: "목재와 내장 마감재 카탈로그 샘플 안내 자료입니다.",
    filename: "wood-catalog-guide.txt",
  },
];

export const certificates: BoardResource[] = [
  {
    title: "구조재 품질 문서 안내",
    category: "품질 문서",
    description: "제품별 인증서 및 시험성적서 요청 시 필요한 정보를 안내합니다.",
    filename: "structural-lumber-documents-guide.txt",
  },
  {
    title: "단열재 시험 자료 안내",
    category: "시험성적서",
    description: "정확한 품명과 규격을 알려주시면 보유 자료를 확인해 드립니다.",
    filename: "insulation-test-report-guide.txt",
  },
];
