"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  QUOTE_CART_EVENT,
  readQuoteCart,
  writeQuoteCart,
  type QuoteCartLine,
} from "@/lib/quoteCart";
import PurchaseRequestModal from "@/components/PurchaseRequestModal";

export default function QuoteCartPage() {
  const [lines, setLines] = useState<QuoteCartLine[]>([]);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const syncCart = () => {
      try {
        setLines(readQuoteCart());
        setError("");
      } catch (loadError) {
        setError(
          loadError instanceof Error
            ? loadError.message
            : "견적함을 불러오지 못했습니다.",
        );
      }
    };
    syncCart();
    window.addEventListener("storage", syncCart);
    window.addEventListener(QUOTE_CART_EVENT, syncCart);
    return () => {
      window.removeEventListener("storage", syncCart);
      window.removeEventListener(QUOTE_CART_EVENT, syncCart);
    };
  }, []);

  function save(nextLines: QuoteCartLine[]) {
    try {
      writeQuoteCart(nextLines);
      setLines(nextLines);
      setError("");
      setStatus("");
    } catch {
      setError("변경 내용을 저장하지 못했습니다. 브라우저 저장 공간을 확인해 주세요.");
    }
  }

  return (
    <section className="quote-cart page-shell">
      <nav className="category-breadcrumb" aria-label="브레드크럼">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">견적함·장바구니</span>
      </nav>
      <header className="quote-cart-heading">
        <div>
          <p className="eyebrow">YOUR MATERIALS</p>
          <h1>견적함·장바구니</h1>
          <p>선택한 규격과 수량을 확인하고 필요에 따라 조정해 주세요.</p>
        </div>
        {lines.length > 0 && (
          <button type="button" onClick={() => save([])}>
            전체 비우기
          </button>
        )}
      </header>
      {error && <p className="builder-status is-error" role="alert">{error}</p>}
      {status && <p className="builder-status" role="status">{status}</p>}
      {lines.length ? (
        <>
          <div className="builder-table-wrap">
            <table>
              <thead>
                <tr>
                  <th>항목</th>
                  <th>등급/종류</th>
                  <th>규격</th>
                  <th>수량</th>
                  <th>삭제</th>
                </tr>
              </thead>
              <tbody>
                {lines.map((line) => (
                  <tr key={line.id}>
                    <td>{line.item}</td>
                    <td>{line.grade}</td>
                    <td>{line.spec}</td>
                    <td>
                      <input
                        aria-label={`${line.item} 수량`}
                        type="number"
                        min="0.01"
                        step="any"
                        value={line.quantity}
                        onChange={(event) => {
                          const quantity = Number(event.target.value);
                          if (!Number.isFinite(quantity) || quantity <= 0) return;
                          save(
                            lines.map((item) =>
                              item.id === line.id ? { ...item, quantity } : item,
                            ),
                          );
                        }}
                      />
                    </td>
                    <td>
                      <button
                        type="button"
                        aria-label={`${line.item} 삭제`}
                        onClick={() =>
                          save(lines.filter((item) => item.id !== line.id))
                        }
                      >
                        삭제
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="quote-cart-actions">
            <Link href="/order">계속 품목 선택</Link>
            <button type="button" onClick={() => setModalOpen(true)}>
              구매하기
            </button>
          </div>
        </>
      ) : (
        <div className="category-empty-state">
          <strong>담긴 품목이 없습니다.</strong>
          <p>상품 규격을 선택한 뒤 견적함이나 장바구니에 담아 주세요.</p>
          <Link href="/order">자재 선택하기</Link>
        </div>
      )}
      {modalOpen && (
        <PurchaseRequestModal
          lines={lines}
          onClose={() => setModalOpen(false)}
          onSubmitted={() => setStatus("메일 앱에 접수 내용을 열었습니다. 메일을 전송해 주세요.")}
        />
      )}
    </section>
  );
}
