"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getPublicSupabaseConfig } from "@/lib/public-supabase-config";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

type OrderState = {
  status: string;
  fulfillment_status: string;
};

export function CheckoutCompleteClient() {
  const router = useRouter();
  const [state, setState] = useState<
    "checking" | "paid" | "failed" | "timeout" | "invalid"
  >("checking");
  const [detail, setDetail] = useState("결제 결과를 확인하고 있습니다.");

  useEffect(() => {
    let cancelled = false;
    const params = new URLSearchParams(window.location.search);
    const paymentId = params.get("paymentId");
    const providerCode = params.get("code");

    if (!paymentId) {
      setState("invalid");
      setDetail("결제 정보를 확인할 수 없습니다.");
      return;
    }

    const supabase = getSupabaseBrowserClient();

    async function reconcile(accessToken: string) {
      const { url, key } = getPublicSupabaseConfig();
      try {
        const response = await fetch(url + "/functions/v1/payment-sync", {
          method: "POST",
          headers: {
            Authorization: "Bearer " + accessToken,
            apikey: key,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ paymentId }),
        });

        if (response.status === 401 || response.status === 404) {
          return "not_found" as const;
        }

        if (response.status === 409) {
          console.error("[PASSMATE] payment reconciliation requires review");
          return "review" as const;
        }

        if (!response.ok && response.status !== 202) {
          console.error("[PASSMATE] payment reconciliation failed", response.status);
        }
      } catch (error) {
        console.error("[PASSMATE] payment reconciliation request failed", error);
      }

      return "ok" as const;
    }

    async function check() {
      const { data: userData } = await supabase.auth.getUser();

      if (cancelled) return;

      if (!userData.user) {
        const next =
          window.location.pathname + window.location.search;
        router.replace(
          "/account/login/?next=" + encodeURIComponent(next)
        );
        return;
      }

      const { data: sessionData } = await supabase.auth.getSession();
      const accessToken = sessionData.session?.access_token;
      if (!accessToken) {
        const next =
          window.location.pathname + window.location.search;
        router.replace(
          "/account/login/?next=" + encodeURIComponent(next)
        );
        return;
      }

      // Browser success is not authoritative. Ask the authenticated server
      // endpoint to re-fetch PortOne once, then observe the own-order state.
      const reconcileResult = await reconcile(accessToken);
      if (cancelled) return;

      if (reconcileResult === "not_found") {
        setState("invalid");
        setDetail("이 계정의 결제 정보를 확인할 수 없습니다.");
        return;
      }

      if (reconcileResult === "review") {
        setState("failed");
        setDetail(
          "결제 정보 확인 중 확인이 필요한 상태가 발견되었습니다. 고객센터에 문의해주세요."
        );
        return;
      }

      for (let attempt = 0; attempt < 15; attempt += 1) {
        const { data, error } = await supabase
          .from("orders")
          .select("status,fulfillment_status")
          .eq("provider_order_id", paymentId)
          .maybeSingle();

        if (cancelled) return;

        if (error) {
          setState("failed");
          setDetail(
            "결제 결과를 조회하지 못했습니다. 잠시 후 내 자료를 확인해주세요."
          );
          return;
        }

        const order = data as OrderState | null;

        if (order?.status === "paid") {
          setState("paid");
          setDetail(
            order.fulfillment_status === "ready"
              ? "결제가 완료되었고 자료 준비도 끝났습니다."
              : "결제가 완료되었습니다. 자료를 준비하고 있습니다."
          );
          return;
        }

        if (order?.status === "refunded" || order?.status === "cancelled") {
          setState("failed");
          setDetail(order.status === "refunded" ? "전액 환불된 주문입니다." : "승인 전에 취소된 결제입니다.");
          return;
        }
        if (order?.status === "failed") {
          setState("failed");
          setDetail("결제가 완료되지 않았습니다.");
          return;
        }
        // An SDK close/failure alone is not an authoritative cancellation.
        if (providerCode && order?.status === "payment_pending") {
          setState("timeout");
          setDetail("결제창이 닫혔습니다. 다시 결제하기 전에 내 자료에서 승인 여부를 확인해 주세요.");
          return;
        }

        await new Promise((resolve) =>
          window.setTimeout(resolve, 1000)
        );
      }

      if (!cancelled) {
        setState("timeout");
        setDetail(
          "결제 확인이 조금 지연되고 있습니다. 잠시 후 내 자료에서 확인해주세요."
        );
      }
    }

    void check();

    return () => {
      cancelled = true;
    };
  }, [router]);

  const title =
    state === "paid"
      ? "결제가 완료되었습니다."
      : state === "checking"
        ? "결제를 확인하고 있습니다."
        : "결제 상태를 확인해주세요.";

  return (
    <div className="container checkout-result-wrap">
      <h1 className="page-title">{title}</h1>
      <p className="page-lead">{detail.replace(/^결제가 완료되었고 자료 준비도 끝났습니다\./, "자료 준비가 끝났습니다.").replace(/^결제가 완료되었습니다\. /, "")}</p>

      <div className={"checkout-result-card checkout-result-card--" + state}>
        <div className="checkout-result-icon">
          {state === "paid"
            ? "✓"
            : state === "checking"
              ? "…"
              : "!"}
        </div>
        <strong className="sr-only">
          {state === "paid"
            ? "구매 완료"
            : state === "checking"
              ? "확인 중"
              : "확인 필요"}
        </strong>
      </div>

      <div className="account-actions">
        <Link className="button button-primary" href="/library/">
          내 자료 보기
        </Link>
        <Link className="button button-ghost" href="/products/">
          요약노트 보기
        </Link>
      </div>
    </div>
  );
}
