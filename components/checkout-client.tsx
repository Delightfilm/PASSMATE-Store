"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getPublicSupabaseConfig } from "@/lib/public-supabase-config";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import { getFamilySlug } from "@/lib/cart";
import { REFUND_CONSENT } from "@/lib/legal-config";

type PaymentItem = {
  slug: string;
  code: string;
  title: string;
  version: string;
  amountKrw: number;
};

type PaymentStart = {
  provider: "portone_inicis";
  orderId: string;
  paymentAttemptId: string;
  paymentId: string;
  idempotencyKey: string;
  storeId: string;
  channelKey: string;
  productCode: string;
  productVersion: string;
  orderName: string;
  items: PaymentItem[];
  amountKrw: number;
  currency: "KRW";
  payMethod: "CARD";
};

type PortOneResponse = {
  code?: string;
  message?: string;
  paymentId?: string;
  pgCode?: string;
  pgMessage?: string;
};

declare global {
  interface Window {
    PortOne?: {
      requestPayment(input: {
        storeId: string;
        channelKey: string;
        paymentId: string;
        orderName: string;
        totalAmount: number;
        currency: "CURRENCY_KRW";
        payMethod: "CARD";
        customer?: { email: string; fullName: string; phoneNumber: string };
        redirectUrl?: string;
      }): Promise<PortOneResponse | undefined>;
    };
  }
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.length > 0;
}

function isPaymentItem(value: unknown): value is PaymentItem {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;

  const item = value as Record<string, unknown>;
  return (
    isNonEmptyString(item.slug) &&
    isNonEmptyString(item.code) &&
    isNonEmptyString(item.title) &&
    isNonEmptyString(item.version) &&
    typeof item.amountKrw === "number" &&
    Number.isInteger(item.amountKrw) &&
    item.amountKrw >= 0
  );
}

function isPaymentStart(value: unknown): value is PaymentStart {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;

  const payment = value as Record<string, unknown>;
  if (!Array.isArray(payment.items) || payment.items.length === 0) return false;
  if (!payment.items.every(isPaymentItem)) return false;

  const itemTotal = payment.items.reduce(
    (sum, item) => sum + item.amountKrw,
    0
  );

  return (
    payment.provider === "portone_inicis" &&
    isNonEmptyString(payment.orderId) &&
    isNonEmptyString(payment.paymentAttemptId) &&
    isNonEmptyString(payment.paymentId) &&
    isNonEmptyString(payment.idempotencyKey) &&
    isNonEmptyString(payment.storeId) &&
    isNonEmptyString(payment.channelKey) &&
    isNonEmptyString(payment.productCode) &&
    isNonEmptyString(payment.productVersion) &&
    isNonEmptyString(payment.orderName) &&
    typeof payment.amountKrw === "number" &&
    Number.isInteger(payment.amountKrw) &&
    payment.amountKrw > 0 &&
    payment.amountKrw === itemTotal &&
    payment.currency === "KRW" &&
    payment.payMethod === "CARD"
  );
}

function formatKrw(amountKrw: number) {
  return amountKrw.toLocaleString("ko-KR") + "원";
}

function checkoutQuery(productSlugs: string[]) {
  return productSlugs.length === 1
    ? "?product=" + encodeURIComponent(productSlugs[0])
    : "?products=" + encodeURIComponent(productSlugs.join(","));
}

export function CheckoutClient() {
  const router = useRouter();
  const checkoutIdempotencyKey = useRef<string | null>(null);
  const [productSlugs, setProductSlugs] = useState<string[]>([]);
  const [email, setEmail] = useState<string | null>(null);
  const buyerName = useRef<HTMLInputElement>(null);
  const buyerPhone = useRef<HTMLInputElement>(null);
  const [ready, setReady] = useState(false);
  const [phase, setPhase] = useState<"idle" | "preparing" | "paying">("idle");
  const [payment, setPayment] = useState<PaymentStart | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [refundAgreed, setRefundAgreed] = useState(false);
  const [statusKind, setStatusKind] = useState<"info" | "error" | "success">("info");
  const [statusText, setStatusText] = useState(
    "결제할 상품과 금액을 서버에서 확인해주세요."
  );
  const busy = phase !== "idle";

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const rawProducts = params.get("products");
    const singleProduct = params.get("product");
    const nextSlugs = (
      rawProducts
        ? rawProducts.split(",")
        : singleProduct
          ? [singleProduct]
          : []
    )
      .map((slug) => slug.trim())
      .filter(Boolean);

    setProductSlugs(nextSlugs);
    if (nextSlugs.length === 0) {
      setStatusKind("error");
      setStatusText(
        "결제할 상품이 없습니다. 장바구니에서 상품을 선택해주세요."
      );
    }

    const supabase = getSupabaseBrowserClient();
    void supabase.auth.getUser().then(({ data }) => {
      setEmail(data.user?.email ?? null);
      setReady(true);
    });
  }, []);

  function loginNext() {
    return "/checkout/" + checkoutQuery(productSlugs);
  }

  function goToResult(paymentId: string) {
    router.replace(
      "/checkout/complete/?paymentId=" + encodeURIComponent(paymentId)
    );
  }

  async function preparePayment() {
    if (productSlugs.length === 0) return;

    if (!email) {
      router.replace(
        "/account/login/?next=" + encodeURIComponent(loginNext())
      );
      return;
    }

    setPhase("preparing");
    setPayment(null);
    setConfirmed(false);
    setRefundAgreed(false);
    setStatusKind("info");
    setStatusText(
      "서버에서 최신 상품과 결제 금액을 확인하고 있습니다."
    );

    try {
      const supabase = getSupabaseBrowserClient();
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData.session?.access_token;

      if (!token) {
        router.replace(
          "/account/login/?next=" + encodeURIComponent(loginNext())
        );
        return;
      }

      checkoutIdempotencyKey.current ??= crypto.randomUUID();

      const { url, key } = getPublicSupabaseConfig();
      const response = await fetch(url + "/functions/v1/payment-start", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + token,
          apikey: key,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productSlugs,
          idempotencyKey: checkoutIdempotencyKey.current,
        }),
      });

      if (!response.ok) {
        if (response.status === 503) {
          setStatusKind("info");
          setStatusText(
            "결제 오픈을 준비하고 있습니다. 결제 설정이 완료되면 바로 이용할 수 있습니다."
          );
          return;
        }

        if (response.status === 409) {
          setStatusKind("info");
          setStatusText(
            "선택한 상품 중 아직 판매 준비가 완료되지 않은 상품이 있습니다."
          );
          return;
        }

        if (response.status === 400) {
          setStatusKind("error");
          setStatusText(
            "장바구니 구성을 확인해주세요. 같은 자격증의 패키지는 한 종류만 선택할 수 있습니다."
          );
          return;
        }

        throw new Error("payment-start:" + response.status);
      }

      const preparedPayment: unknown = await response.json();
      if (!isPaymentStart(preparedPayment)) {
        throw new Error("invalid-payment-start-response");
      }

      if (preparedPayment.idempotencyKey !== checkoutIdempotencyKey.current) {
        throw new Error("checkout-idempotency-mismatch");
      }

      setPayment(preparedPayment);
      setStatusKind("success");
      setStatusText(
        "서버에서 확정된 상품과 금액입니다. 아래 내용을 확인하고 결제에 동의해주세요."
      );
    } catch (error) {
      console.error("[PASSMATE] payment preparation failed", error);
      setStatusKind("error");
      setStatusText(
        "결제 정보를 확인하지 못했습니다. 잠시 후 다시 시도해주세요."
      );
    } finally {
      setPhase("idle");
    }
  }

  async function recordRefundConsent(orderId: string) {
    const supabase = getSupabaseBrowserClient();
    const { data: sessionData } = await supabase.auth.getSession();
    const token = sessionData.session?.access_token;
    if (!token) return false;

    const { url, key } = getPublicSupabaseConfig();
    const response = await fetch(url + "/functions/v1/order-consent", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
        apikey: key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        orderId,
        policyKey: REFUND_CONSENT.policyKey,
        policyVersion: REFUND_CONSENT.policyVersion,
      }),
    });
    if (!response.ok) return false;

    const recorded: unknown = await response.json();
    if (!recorded || typeof recorded !== "object") return false;
    const consent = recorded as Record<string, unknown>;
    return (
      consent.orderId === orderId &&
      consent.policyKey === REFUND_CONSENT.policyKey &&
      consent.policyVersion === REFUND_CONSENT.policyVersion &&
      typeof consent.consentedAt === "string"
    );
  }

  async function confirmPayment() {
    if (!payment || !confirmed || !refundAgreed || busy || !email) return;

    const fullName = buyerName.current?.value.trim() ?? "";
    const phoneNumber = buyerPhone.current?.value.replace(/[ -]/g, "") ?? "";
    if (!fullName || new TextEncoder().encode(fullName).length > 30) {
      setStatusKind("error");
      setStatusText("구매자 이름을 30바이트 이내로 입력해 주세요.");
      buyerName.current?.focus();
      return;
    }
    if (!/^01[016789]\d{7,8}$/.test(phoneNumber)) {
      setStatusKind("error");
      setStatusText("구매자 휴대폰 번호를 확인해 주세요.");
      buyerPhone.current?.focus();
      return;
    }
    setPhase("paying");
    setStatusKind("info");
    setStatusText("확인한 금액으로 결제창을 여는 중입니다.");

    try {
      if (!window.PortOne) {
        throw new Error("portone-sdk-not-ready");
      }

      const consentRecorded = await recordRefundConsent(payment.orderId);
      if (!consentRecorded) {
        setStatusKind("error");
        setStatusText(
          "동의 내용을 저장하지 못해 결제를 시작하지 않았습니다. 다시 시도해주세요."
        );
        return;
      }

      const result = await window.PortOne.requestPayment({
        storeId: payment.storeId,
        channelKey: payment.channelKey,
        paymentId: payment.paymentId,
        orderName: payment.orderName,
        totalAmount: payment.amountKrw,
        currency: "CURRENCY_KRW",
        payMethod: "CARD",
        customer: { email, fullName, phoneNumber },
        redirectUrl: window.location.origin + "/checkout/complete/",
      });

      if (!result) {
        setStatusText("결제창을 닫았습니다. 승인 여부는 내 자료에서 확인해 주세요.");
        return;
      }

      if (result.code) {
        // The provider can report a failure after the user has already paid.
        // Only the server may settle or cancel the order.
        router.replace("/checkout/complete/?paymentId=" + encodeURIComponent(payment.paymentId) + "&code=checkout_closed");
        return;
      }

      goToResult(payment.paymentId);
    } catch {
      setStatusKind("error");
      setStatusText(
        "결제를 시작하지 못했습니다. 잠시 후 다시 시도해주세요."
      );
    } finally {
      setPhase("idle");
    }
  }

  const backHref =
    productSlugs.length === 1
      ? "/products/" +
        encodeURIComponent(getFamilySlug(productSlugs[0])) +
        "/"
      : "/cart/";

  return (
    <div className="container checkout-grid">
      <div>
        <h1 className="page-title">구매하기</h1>
        <p className="page-lead">
          결제 완료 후 구매한 자료는 내 자료에서 확인할 수 있습니다.
        </p>


        <p
          className={"checkout-status checkout-status--" + statusKind}
          role="status"
        >
          {statusText}
        </p>
      </div>

      <aside className="order-box">
        {payment ? (
          <>
            {payment.items.length > 1 && (
              <small>{payment.items.length}개 상품 묶음 결제</small>
            )}

            <div className="checkout-item-list">
              {payment.items.map((item) => (
                <div className="checkout-item-row" key={item.slug}>
                  <span>
                    {item.title}
                    <small>{item.version}</small>
                  </span>
                  <b>{formatKrw(item.amountKrw)}</b>
                </div>
              ))}
            </div>

            <div className="checkout-total-row">
              <span>총 결제금액</span>
              <strong>{formatKrw(payment.amountKrw)}</strong>
            </div>


            <fieldset className="checkout-buyer" disabled={busy}>
              <legend>구매자 정보</legend>
              <label>이름
                <input ref={buyerName} type="text" autoComplete="name" maxLength={30} required />
              </label>
              <label>휴대폰 번호
                <input ref={buyerPhone} type="tel" inputMode="tel" autoComplete="tel-national" maxLength={13} required />
              </label>
              <p className="checkout-refund-note">카드 결제를 위해 이름과 휴대폰 번호, 로그인 이메일을 포트원과 KG이니시스에 전달합니다. 입력한 이름과 번호는 스토어 주문에 저장하지 않습니다.</p>
            </fieldset>

            <label>
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(event) => setConfirmed(event.target.checked)}
                disabled={busy}
              />{" "}
              위 상품과 {formatKrw(payment.amountKrw)} 결제에 동의합니다.
            </label>

            <p className="checkout-refund-note">
              {REFUND_CONSENT.notice}{" "}
              <Link href="/refund/" prefetch={false} target="_blank" rel="noopener">환불정책</Link>
            </p>

            <label>
              <input
                type="checkbox"
                checked={refundAgreed}
                onChange={(event) => setRefundAgreed(event.target.checked)}
                disabled={busy}
              />{" "}
              {REFUND_CONSENT.checkbox}
            </label>

            <button
              type="button"
              onClick={confirmPayment}
              disabled={!confirmed || !refundAgreed || busy}
              className="checkout-pay-button"
            >
              {phase === "paying"
                ? "결제창 여는 중..."
                : formatKrw(payment.amountKrw) + " 결제창 열기"}
            </button>
          </>
        ) : (
          <>
            <span>결제 상품 및 금액</span>
            <strong>서버 확인 전</strong>

            {!ready ? (
              <button disabled>계정 확인 중</button>
            ) : (
              <button
                type="button"
                onClick={preparePayment}
                disabled={busy || productSlugs.length === 0}
                className="checkout-pay-button"
              >
                {phase === "preparing"
                  ? "결제 정보 확인 중..."
                  : email
                    ? "결제 정보 확인하기"
                    : "로그인 후 구매"}
              </button>
            )}
          </>
        )}

        {email && <p className="checkout-account-note">{email} 계정으로 구매합니다.</p>}

        <Link href={backHref}>
          ← {productSlugs.length > 1
            ? "장바구니로 돌아가기"
            : "상품으로 돌아가기"}
        </Link>
      </aside>
    </div>
  );
}
