"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DownloadButton } from "@/components/download-button";
import {
  isGrantDownloadReady,
  selectPreferredLibraryGrants,
  type LibraryGrant,
  type LibraryOrderState,
} from "@/lib/library-entitlements";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

type LibraryRow = LibraryGrant & {
  products: {
    title: string;
    slug: string;
    display_year: number | null;
  } | null;
  product_versions: {
    version: string;
    edition_year: number | null;
    artifact_codes: string[] | null;
  } | null;
};

const NOTE_COMPONENT_LABELS: Record<string, string> = {
  core: "핵심개념 요약노트",
  sheet: "공식·수치 한눈표",
  check: "시험 직전 체크리스트",
};

function noteComponents(row: LibraryRow) {
  const codes = row.product_versions?.artifact_codes ?? [];
  return ["core", "sheet", "check"].filter((code) => codes.includes(code));
}

export function LibraryClient() {
  const router = useRouter();
  const [rows, setRows] = useState<LibraryRow[]>([]);
  const [orders, setOrders] = useState<Record<string, LibraryOrderState>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const supabase = getSupabaseBrowserClient();

    async function load() {
      const { data: userData } = await supabase.auth.getUser();
      if (!active) return;

      if (!userData.user) {
        // A document navigation avoids replacing the mobile library layout mid-paint.
        if (window.matchMedia("(max-width: 767px)").matches) {
          window.location.replace("/account/login/?next=/library/");
        } else {
          router.replace("/account/login/?next=/library/");
        }
        return;
      }

      const { data, error: queryError } = await supabase
        .from("entitlements")
        .select(
          "id,status,granted_at,product_id,product_version_id,source_order_id,products(title,slug,display_year),product_versions(version,edition_year,artifact_codes)"
        )
        .eq("status", "active")
        .order("granted_at", { ascending: false });

      if (!active) return;

      if (queryError) {
        setError(
          "구매 자료를 불러오지 못했습니다. 잠시 후 다시 시도해주세요."
        );
        setLoading(false);
        return;
      }

      const entitlementRows = (data ?? []) as unknown as LibraryRow[];
      const orderIds = [
        ...new Set(
          entitlementRows
            .map((row) => row.source_order_id)
            .filter((value): value is string => Boolean(value))
        ),
      ];

      let orderMap: Record<string, LibraryOrderState> = {};

      if (orderIds.length > 0) {
        const { data: orderData, error: orderQueryError } = await supabase
          .from("orders")
          .select("id,status,fulfillment_status")
          .in("id", orderIds);

        if (!active) return;

        if (orderQueryError) {
          setError(
            "구매 자료 상태를 확인하지 못했습니다. 잠시 후 다시 시도해주세요."
          );
          setLoading(false);
          return;
        }

        orderMap = Object.fromEntries(
          ((orderData ?? []) as LibraryOrderState[]).map((order) => [
            order.id,
            order,
          ])
        );
      }

      if (!active) return;

      setRows(selectPreferredLibraryGrants(entitlementRows, orderMap));
      setOrders(orderMap);
      setLoading(false);
    }

    void load();
    return () => {
      active = false;
    };
  }, [router]);

  if (loading) {
    return <p className="library-loading">내 자료를 확인하는 중입니다...</p>;
  }

  if (error) {
    return <p className="auth-message auth-message--error">{error}</p>;
  }

  if (rows.length === 0) {
    return (
      <div className="empty-state">
        <h2>아직 구매한 자료가 없습니다.</h2>
        <Link className="button button-primary" href="/products/">
          요약노트 둘러보기
        </Link>
      </div>
    );
  }

  return (
    <div className="library-grid">
      {rows.map((row) => {
        const ready = isGrantDownloadReady(row, orders);
        const date = new Date(row.granted_at);
        const dateParts = Number.isFinite(date.getTime()) ? new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date) : [];
        const purchaseDate = dateParts.length ? ["year", "month", "day"].map(type => dateParts.find(part => part.type === type)?.value).join(".") : "구매일 확인 필요";
        const version = row.product_versions?.version;
        const displayVersion = version ? (version.startsWith("v") ? version : "v" + version) : "";

        return (
          <article className="library-item" key={row.id}>
            <div>
              <h3>
                {row.products?.title ?? "PASSMATE 요약노트"}
              </h3>
              <p className="library-meta muted">{purchaseDate} 구매{displayVersion ? " · " + displayVersion : ""}</p>
            </div>

            <div className="library-item-action">
              {noteComponents(row).length > 0 ? (
                noteComponents(row).map((code) => (
                  <DownloadButton
                    key={code}
                    entitlementId={row.id}
                    ready={ready}
                    artifactCode={code}
                    label={NOTE_COMPONENT_LABELS[code]}
                  />
                ))
              ) : (
                <DownloadButton
                  entitlementId={row.id}
                  ready={ready}
                />
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
