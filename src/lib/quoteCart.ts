export const QUOTE_CART_KEY = "dr-quote-cart-v1";
export const QUOTE_CART_EVENT = "dr-quote-cart-change";

export type QuoteCartLine = {
  id: string;
  category: string;
  item: string;
  grade: string;
  spec: string;
  quantity: number;
  price: 0;
};

function isQuoteCartLine(value: unknown): value is QuoteCartLine {
  if (!value || typeof value !== "object") return false;
  const line = value as Record<string, unknown>;
  return (
    typeof line.id === "string" &&
    typeof line.category === "string" &&
    typeof line.item === "string" &&
    typeof line.grade === "string" &&
    typeof line.spec === "string" &&
    typeof line.quantity === "number" &&
    Number.isFinite(line.quantity) &&
    line.quantity > 0 &&
    line.price === 0
  );
}

export function notifyQuoteCartChanged() {
  window.dispatchEvent(new Event(QUOTE_CART_EVENT));
}

export function readQuoteCart(): QuoteCartLine[] {
  const raw = window.localStorage.getItem(QUOTE_CART_KEY);
  if (!raw) return [];
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed) || !parsed.every(isQuoteCartLine)) {
    throw new Error("견적함 저장 데이터 형식이 올바르지 않습니다.");
  }
  return parsed;
}

export function writeQuoteCart(lines: QuoteCartLine[]) {
  window.localStorage.setItem(QUOTE_CART_KEY, JSON.stringify(lines));
  notifyQuoteCartChanged();
}
