"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { categories } from "@/data/categories";
import { products, type Product, type ProductVariantGroup } from "@/data/products";
import PurchaseRequestModal from "@/components/PurchaseRequestModal";
import {
  QUOTE_CART_EVENT,
  readQuoteCart,
  writeQuoteCart,
  type QuoteCartLine,
} from "@/lib/quoteCart";

type BuilderOrderProps = {
  initialProductSlug?: string;
  isAdmin?: boolean;
};

function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
}

function downloadCsv(lines: QuoteCartLine[]) {
  const escapeCell = (value: string | number) => {
    const text = String(value);
    return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
  };
  const rows = [
    ["항목", "등급/종류", "규격", "수량"],
    ...lines.map((line) => [line.item, line.grade, line.spec, line.quantity]),
  ];
  const blob = new Blob(
    ["\uFEFF", rows.map((row) => row.map(escapeCell).join(",")).join("\r\n")],
    { type: "text/csv;charset=utf-8" },
  );
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "디알-견적내역.csv";
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function productGroups(categoryName: string) {
  const categoryProducts = products.filter(
    (product) => product.categoryName === categoryName,
  );
  const groups = new Map<string, Product[]>();
  categoryProducts.forEach((product) => {
    groups.set(product.detail, [...(groups.get(product.detail) ?? []), product]);
  });
  return Array.from(groups.entries()).map(([name, items]) => ({ name, items }));
}

export default function BuilderOrder({
  initialProductSlug,
  isAdmin = false,
}: BuilderOrderProps) {
  const initialProduct = products.find(
    (product) => product.slug === initialProductSlug,
  );
  const [categoryName, setCategoryName] = useState(
    initialProduct?.categoryName ?? "",
  );
  const [productSlug, setProductSlug] = useState(initialProduct?.slug ?? "");
  const [groupId, setGroupId] = useState(
    initialProduct?.variantGroups[0]?.id ?? "",
  );
  const [variantId, setVariantId] = useState("");
  const [customItemMode, setCustomItemMode] = useState(false);
  const [customGradeMode, setCustomGradeMode] = useState(false);
  const [customSpecMode, setCustomSpecMode] = useState(
    Boolean(
      initialProduct?.variantGroups[0] &&
        initialProduct.variantGroups[0].variants.length === 0,
    ),
  );
  const [customItem, setCustomItem] = useState("");
  const [customGrade, setCustomGrade] = useState("");
  const [customSpec, setCustomSpec] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [pickedLines, setPickedLines] = useState<QuoteCartLine[]>([]);
  const [cartCount, setCartCount] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [editMode, setEditMode] = useState(false);
  const isProductDetailMode = Boolean(initialProductSlug);

  const categoryNames = Array.from(
    new Set(products.map((product) => product.categoryName)),
  );
  const categoryProductGroups = useMemo(
    () => productGroups(categoryName),
    [categoryName],
  );
  const selectedProduct = products.find((product) => product.slug === productSlug);
  const selectedGroup = selectedProduct?.variantGroups.find(
    (group) => group.id === groupId,
  );
  const selectedVariant = selectedGroup?.variants.find(
    (variant) => variant.id === variantId,
  );
  const itemName = customItemMode
    ? customItem.trim()
    : selectedProduct?.name ?? "";
  const gradeName = customGradeMode
    ? customGrade.trim()
    : selectedGroup?.name ?? "";
  const specValue = customSpecMode
    ? customSpec.trim()
    : selectedVariant?.value ?? "";

  useEffect(() => {
    const syncCartCount = () => {
      try {
        setCartCount(readQuoteCart().length);
      } catch (error) {
        setMessage(
          error instanceof Error ? error.message : "견적함을 불러오지 못했습니다.",
        );
      }
    };
    syncCartCount();
    window.addEventListener("storage", syncCartCount);
    window.addEventListener(QUOTE_CART_EVENT, syncCartCount);
    return () => {
      window.removeEventListener("storage", syncCartCount);
      window.removeEventListener(QUOTE_CART_EVENT, syncCartCount);
    };
  }, []);

  function chooseCategory(name: string) {
    setCategoryName(name);
    setProductSlug("");
    setGroupId("");
    setVariantId("");
    setCustomItemMode(false);
    setCustomGradeMode(false);
    setCustomSpecMode(false);
  }

  function chooseProduct(product: Product) {
    setProductSlug(product.slug);
    setGroupId("");
    setVariantId("");
    setCustomItemMode(false);
    setCustomGradeMode(false);
    setCustomSpecMode(false);
  }

  function chooseGroup(group: ProductVariantGroup) {
    setGroupId(group.id);
    setVariantId("");
    setCustomGradeMode(false);
    setCustomSpecMode(false);
  }

  function chooseVariant(id: string) {
    setVariantId(id);
    setCustomSpecMode(false);
  }

  function createLine(): QuoteCartLine | null {
    if (!categoryName || !itemName || !gradeName || !specValue) {
      setMessage("항목, 등급/종류와 규격을 선택하거나 직접 입력해 주세요.");
      return null;
    }
    const quantityValue = Number(quantity);
    if (!Number.isFinite(quantityValue) || quantityValue <= 0) {
      setMessage("수량은 0보다 큰 숫자로 입력해 주세요.");
      return null;
    }
    return {
      id: makeId(),
      category: categoryName,
      item: itemName,
      grade: gradeName,
      spec: specValue,
      quantity: quantityValue,
      price: 0,
    };
  }

  function addPickedLine() {
    const line = createLine();
    if (!line) return;
    setPickedLines((current) => [...current, line]);
    setMessage("선택 품목을 목록에 추가했습니다.");
  }

  function addLinesToQuote(lines: QuoteCartLine[]) {
    if (!lines.length) {
      setMessage("먼저 규격을 선택해 주세요.");
      return false;
    }
    try {
      const current = readQuoteCart();
      writeQuoteCart([...current, ...lines]);
      setCartCount(current.length + lines.length);
      setMessage("견적함에 품목을 담았습니다.");
      return true;
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "견적함을 저장하지 못했습니다. 브라우저 저장 공간을 확인해 주세요.",
      );
      return false;
    }
  }

  async function addLinesAndExport(lines: QuoteCartLine[]) {
    if (!addLinesToQuote(lines)) return false;
    downloadCsv(lines);
    try {
      await navigator.clipboard.writeText(
        lines
          .map(
            (line) =>
              `${line.item}\t${line.grade}\t${line.spec}\t${line.quantity}`,
          )
          .join("\n"),
      );
      setMessage("견적함에 담고 CSV를 내려받았습니다. 내역도 복사했습니다.");
    } catch {
      setMessage("견적함에 담고 CSV를 내려받았습니다. 클립보드 복사는 사용할 수 없습니다.");
    }
    return true;
  }

  async function addQuoteAndExport() {
    await addLinesAndExport(pickedLines);
  }

  async function addCurrentQuoteAndExport() {
    const line = createLine();
    if (!line) return;
    if (await addLinesAndExport([line])) {
      setPickedLines((current) => [...current, line]);
    }
  }

  function addToCart() {
    const line = createLine();
    if (!line || !addLinesToQuote([line])) return;
    setPickedLines((current) => [...current, line]);
  }

  function openPurchaseModal() {
    const line = createLine();
    if (!line) return;
    if (!addLinesToQuote([line])) return;
    setPickedLines((current) => [...current, line]);
    setModalOpen(true);
  }

  const selectedCategory = categories.find(
    (category) => category.name === categoryName,
  );

  return (
    <section
      className={`builder-order${
        isProductDetailMode ? " is-product-detail-builder" : ""
      }`}
    >
      <header className="builder-order-heading">
        <div>
          {!isProductDetailMode && <p className="eyebrow">MATERIAL ORDER</p>}
          <h2>{isProductDetailMode ? "선택옵션" : "자재 규격 선택"}</h2>
          {!isProductDetailMode && (
            <p>항목부터 규격까지 순서대로 선택해 견적함에 담아 주세요.</p>
          )}
        </div>
        <Link className="builder-cart-link" href="/cart">
          장바구니{cartCount > 0 ? ` (${cartCount})` : ""}
        </Link>
      </header>

      {!isProductDetailMode && (
        <div className="builder-category-chips" aria-label="상품 카테고리">
          {categoryNames.map((name) => (
            <button
              className={categoryName === name ? "is-active" : ""}
              type="button"
              key={name}
              onClick={() => chooseCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>
      )}

      {!isProductDetailMode && (
        <div className="builder-step">
          <h3>1. 항목</h3>
          <div className="builder-chips">
            {categoryProductGroups.flatMap((group) =>
              group.items.map((product) => (
                <button
                  type="button"
                  key={product.slug}
                  className={!customItemMode && productSlug === product.slug ? "is-active" : ""}
                  onClick={() => chooseProduct(product)}
                >
                  {product.name}
                </button>
              )),
            )}
            <button
              type="button"
              className={customItemMode ? "is-active" : ""}
              onClick={() => {
                setCustomItemMode(true);
                setProductSlug("");
                setGroupId("");
                setVariantId("");
                setCustomGradeMode(true);
                setCustomSpecMode(true);
              }}
            >
              직접입력
            </button>
          </div>
          {customItemMode && (
            <input
              aria-label="항목 직접 입력"
              value={customItem}
              onChange={(event) => setCustomItem(event.target.value)}
              placeholder="항목 입력"
            />
          )}
        </div>
      )}

      {isProductDetailMode && selectedProduct && selectedGroup && (
        <div className="builder-product-detail-fields">
          <label htmlFor="product-detail-option">길이 / 규격 선택</label>
          <select
            id="product-detail-option"
            value={customSpecMode ? "__custom__" : variantId}
            onChange={(event) => {
              const { value } = event.target;
              if (value === "__custom__") {
                setVariantId("");
                setCustomSpecMode(true);
              } else {
                setVariantId(value);
                setCustomSpecMode(false);
              }
            }}
          >
            <option value="">선택해 주세요</option>
            {selectedGroup.variants.map((variant) => (
              <option
                key={variant.id}
                value={variant.id}
              >
                {variant.label}
              </option>
            ))}
            <option value="__custom__">직접 입력</option>
          </select>
          {selectedGroup.summary && (
            <p className="builder-source-note">{selectedGroup.summary}</p>
          )}
          <label className="builder-direct-input-toggle">
            <input
              type="checkbox"
              checked={customSpecMode}
              onChange={(event) => {
                setCustomSpecMode(event.target.checked);
                if (event.target.checked) setVariantId("");
              }}
            />
            규격 직접입력
          </label>
          {customSpecMode && (
            <input
              className="builder-detail-custom-spec"
              aria-label="규격 직접입력"
              value={customSpec}
              onChange={(event) => setCustomSpec(event.target.value)}
              placeholder="직접 입력할 규격"
            />
          )}
          <div className="builder-quantity">
            <label>
              수량
              <input
                type="number"
                min="0.01"
                step="any"
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
              />
            </label>
          </div>
          <div className="builder-actions builder-detail-actions">
            <button type="button" onClick={addCurrentQuoteAndExport}>
              견적담기
            </button>
            <button type="button" onClick={addToCart}>
              장바구니 담기
            </button>
            <button
              className="button-dark"
              type="button"
              onClick={openPurchaseModal}
            >
              구매하기
            </button>
          </div>
        </div>
      )}

      {!isProductDetailMode && itemName && (
        <div className="builder-step">
          <h3>2. 등급/종류</h3>
          <div className="builder-chips">
            {(selectedProduct?.variantGroups ?? []).map((group) => (
              <button
                type="button"
                className={!customGradeMode && groupId === group.id ? "is-active" : ""}
                key={group.id}
                onClick={() => chooseGroup(group)}
              >
                {group.name}
              </button>
            ))}
            <button
              type="button"
              className={customGradeMode ? "is-active" : ""}
              onClick={() => {
                setCustomGradeMode(true);
                setGroupId("");
                setVariantId("");
                setCustomSpecMode(true);
              }}
            >
              직접입력
            </button>
          </div>
          {customGradeMode && (
            <input
              aria-label="등급 또는 종류 직접 입력"
              value={customGrade}
              onChange={(event) => setCustomGrade(event.target.value)}
              placeholder="등급/종류 입력"
            />
          )}
          {selectedGroup?.summary && (
            <p className="builder-source-note">{selectedGroup.summary}</p>
          )}
        </div>
      )}

      {!isProductDetailMode && gradeName && (
        <div className="builder-step">
          <h3>3. 규격</h3>
          <div className="builder-chips">
            {(selectedGroup?.variants ?? []).map((variant) => (
              <button
                type="button"
                className={!customSpecMode && variantId === variant.id ? "is-active" : ""}
                key={variant.id}
                onClick={() => chooseVariant(variant.id)}
              >
                {variant.label}
              </button>
            ))}
            <button
              type="button"
              className={customSpecMode ? "is-active" : ""}
              onClick={() => {
                setCustomSpecMode(true);
                setVariantId("");
              }}
            >
              직접입력
            </button>
          </div>
          {(customSpecMode || !selectedGroup?.variants.length) && (
            <input
              aria-label="규격 직접 입력"
              value={customSpec}
              onChange={(event) => setCustomSpec(event.target.value)}
              placeholder="재단/CNC가공/비규격 등을 입력"
            />
          )}
          <div className="builder-quantity">
            <label>
              수량
              <input
                type="number"
                min="0.01"
                step="any"
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
              />
            </label>
            <button className="button button-dark" type="button" onClick={addPickedLine}>
              선택 목록에 추가
            </button>
          </div>
        </div>
      )}

      {!isProductDetailMode && pickedLines.length > 0 && (
        <div className="builder-lines">
          <div className="builder-lines-heading">
            <h3>선택 품목</h3>
            <button type="button" onClick={() => setPickedLines([])}>
              선택 비우기
            </button>
          </div>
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
                {pickedLines.map((line) => (
                  <tr key={line.id}>
                    <td>{line.item}</td>
                    <td>{line.grade}</td>
                    <td>{line.spec}</td>
                    <td>{line.quantity}</td>
                    <td>
                      <button
                        type="button"
                        aria-label={`${line.item} 삭제`}
                        onClick={() =>
                          setPickedLines((current) =>
                            current.filter((entry) => entry.id !== line.id),
                          )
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
          <div className="builder-actions">
            <button type="button" onClick={addQuoteAndExport}>
              견적담기
            </button>
            <button type="button" onClick={addToCart}>
              장바구니
            </button>
            <button className="button button-dark" type="button" onClick={openPurchaseModal}>
              구매하기
            </button>
          </div>
        </div>
      )}

      {message && <p className="builder-status" role="status">{message}</p>}
      {isAdmin && (
        <button
          className="builder-admin-toggle"
          type="button"
          aria-pressed={editMode}
          onClick={() => setEditMode((current) => !current)}
        >
          {editMode ? "목록 편집 종료" : "목록 편집"}
        </button>
      )}

      {modalOpen && (
        <PurchaseRequestModal
          lines={pickedLines}
          onClose={() => setModalOpen(false)}
          onSubmitted={() =>
            setMessage("메일 앱에 접수 내용을 열었습니다. 메일을 전송해 주세요.")
          }
        />
      )}
      {selectedCategory && <span className="sr-only">{selectedCategory.description}</span>}
    </section>
  );
}
