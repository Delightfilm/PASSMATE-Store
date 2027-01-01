"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getPublicSupabaseConfig } from "@/lib/public-supabase-config";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import { QuestionBankAdmin } from "@/components/question-bank-admin";
import { AdminIcon, AdminMenuDialog, AdminNavigation, menuTitle, type MenuKey } from "./admin-navigation";
import { CbtIcon } from "./cbt-icons";

const AdminAnalytics = dynamic(() => import("@/components/admin-analytics").then(module => module.AdminAnalytics), { loading: () => <p role="status">방문 분석을 여는 중입니다.</p> });
const AdminTrafficAggregate = dynamic(() => import("@/components/admin-traffic-aggregate").then(module => module.AdminTrafficAggregate), { loading: () => <p role="status">자체 집계를 여는 중입니다.</p> });
const AdminExamUsage = dynamic(() => import("@/components/admin-exam-usage").then(module => module.AdminExamUsage), { loading: () => <p role="status">인기 시험을 여는 중입니다.</p> });
const AdminOperations = dynamic(() => import("@/components/admin-operations"), { loading: () => <p role="status">운영 현황을 여는 중입니다.</p> });
const AdminMembers = dynamic(() => import("@/components/admin-members").then(module => module.AdminMembers), { loading: () => <p role="status">회원 관리를 여는 중입니다.</p> });
const AdminAudienceOverview = dynamic(() => import("@/components/admin-members").then(module => module.AdminAudienceOverview), { loading: () => <p role="status">방문·회원 현황을 여는 중입니다.</p> });

type Summary = {
  orders_total: number;
  orders_paid: number;
  orders_payment_pending: number;
  orders_ready: number;
  orders_fulfillment_failed: number;
  jobs_queued: number;
  jobs_leased: number;
  jobs_retry_wait: number;
  jobs_dead_letter: number;
  payment_failures: number;
  downloads_today: number;
  artifacts_active: number;
  artifacts_integrity_attention: number;
};

type OrderRow = {
  order_id: string;
  created_at: string;
  status: string;
  fulfillment_status: string;
  total_amount_krw: number;
  channel: string;
  payment_provider: string | null;
  state_version: number;
  product_summary: string;
  latest_payment_status: string | null;
};

type JobRow = {
  job_id: string;
  order_id: string;
  product_code: string;
  product_version: string;
  status: string;
  generation: number;
  attempt_count: number;
  max_attempts: number;
  next_attempt_at: string;
  lease_owner: string | null;
  last_error_code: string | null;
  completed_at: string | null;
  created_at: string;
};

type ArtifactRow = {
  artifact_id: string;
  internal_ref: string;
  order_id: string;
  product_code: string;
  product_version: string;
  artifact_code: string;
  generation: number;
  lifecycle_status: string;
  integrity_status: string;
  sha256: string;
  size_bytes: number;
  registered_at: string;
  last_verified_at: string | null;
};

type CatalogRow = {
  product_id: string;
  code: string;
  title: string;
  price_krw: number;
  is_active: boolean;
  latest_version: string | null;
  latest_version_status: string | null;
  version_count: number;
};

type ProductRow = {
  id: string;
  code: string;
  slug: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  display_year: number | null;
  badge: string | null;
  features: unknown;
  price_krw: number;
  currency: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

type VersionRow = {
  id: string;
  product_id: string;
  version: string;
  edition_year: number | null;
  status: string;
  published_at: string | null;
  created_at: string;
};

type AdminActionEventRow = {
  id: number;
  actor_user_id: string | null;
  action: string;
  target_type: string;
  target_id: string | null;
  detail: unknown;
  created_at: string;
};

type ProductForm = {
  code: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  displayYear: string;
  badge: string;
  featuresText: string;
  priceKrw: string;
  isActive: boolean;
  initialVersion: string;
};

const EMPTY_PRODUCT_FORM: ProductForm = {
  code: "",
  slug: "",
  title: "",
  subtitle: "",
  description: "",
  displayYear: "2026",
  badge: "2026 EDITION",
  featuresText: "",
  priceKrw: "5900",
  isActive: false,
  initialVersion: "2026-v0.1-draft",
};

async function callAdmin<T>(
  path: "admin-data" | "admin-action",
  token: string,
  body: Record<string, unknown>
): Promise<T> {
  const { url, key } = getPublicSupabaseConfig();
  const response = await fetch(url + "/functions/v1/" + path, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      apikey: key,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const payload = (await response.json().catch(() => ({}))) as Record<string, unknown>;

  if (!response.ok) {
    const code = typeof payload.error === "string" ? payload.error : path + ":" + response.status;
    throw new Error(code);
  }

  return payload as T;
}

function shortId(value: string): string {
  return value.slice(0, 8);
}

function actionLabel(value: string): string {
  const labels: Record<string, string> = {
    create_product: "상품 생성",
    update_product: "상품 수정",
    expedite_retry_wait: "발행 재시도",
    reissue_dead_letter: "발행 재생성",
    verify_issuance_artifact: "무결성 확인",
  };
  return labels[value] ?? value;
}

function featureStrings(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function statusLabel(value: string | null): string {
  const labels: Record<string, string> = {
    pending: "주문 대기",
    payment_pending: "결제 중",
    paid: "결제 완료",
    failed: "실패",
    cancelled: "취소",
    refunded: "환불",
    not_started: "준비 전",
    queued: "발행 대기",
    issuing: "발행 중",
    ready: "자료 완료",
    revoked: "회수",
    leased: "작업 중",
    retry_wait: "재시도 대기",
    succeeded: "발행 완료",
    dead_letter: "수동 확인",
    active: "현재본",
    superseded: "이전본",
    unchecked: "미확인",
    verified: "정상",
    mismatch: "불일치",
    unavailable: "확인 불가",
    draft: "초안",
    published: "게시됨",
    archived: "보관됨",
  };
  return value ? labels[value] ?? value : "-";
}

export function AdminClient() {
  const router = useRouter();
  const [access, setAccess] = useState<"loading" | "admin" | "denied">("loading");
  const [activeMenu, setActiveMenu] = useState<MenuKey>("overview");
  const [days, setDays] = useState<1 | 7 | 30>(1);
  const [refreshing, setRefreshing] = useState(false);
  const editorTrigger = useRef<HTMLButtonElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  function navigate(menu: MenuKey) {
    setActiveMenu(menu);
    window.scrollTo({ top: 0, behavior: "instant" });
    requestAnimationFrame(() => titleRef.current?.focus({ preventScroll: true }));
  }

  const [audienceRevision, setAudienceRevision] = useState(0);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [jobs, setJobs] = useState<JobRow[]>([]);
  const [artifacts, setArtifacts] = useState<ArtifactRow[]>([]);
  const [catalog, setCatalog] = useState<CatalogRow[]>([]);
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [versions, setVersions] = useState<VersionRow[]>([]);
  const [events, setEvents] = useState<AdminActionEventRow[]>([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [refundOrder, setRefundOrder] = useState<string | null>(null);
  const [busyJob, setBusyJob] = useState<string | null>(null);
  const [busyArtifact, setBusyArtifact] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");
  const [editorMode, setEditorMode] = useState<"create" | "edit" | null>(null);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductForm>(EMPTY_PRODUCT_FORM);

  async function refundOrderInFull(order: OrderRow) {
    if (refundOrder || order.status !== "paid" || order.payment_provider !== "portone_inicis") return;
    const amount = order.total_amount_krw.toLocaleString("ko-KR") + "원";
    if (!window.confirm([order.product_summary, "주문 " + order.order_id,
      amount + " 전액을 환불하고 이 주문의 다운로드 권한을 회수할까요?",
      "다운로드 이력과 환불 사유를 확인한 경우에만 진행해 주세요. 승인된 취소는 되돌릴 수 없습니다."].join("\n"))) return;
    const accessToken = await token();
    if (!accessToken) return;
    setRefundOrder(order.order_id);
    setNotice("");
    setError("");
    try {
      const response = await callAdmin<{status?:string}>("admin-action", accessToken, {
        action:"refund_inicis_full", orderId:order.order_id, expectedAmount:order.total_amount_krw,
      });
      await loadAll(accessToken);
      setNotice(response.status === "CANCELLED" ? "전액 환불과 자료 권한 회수를 확인했습니다." :
        "취소 처리 중입니다. 결제 상태를 새로 확인해 주세요.");
    } catch {
      setError("환불 완료를 확인할 수 없습니다. 다시 요청하기 전에 포트원 거래 상태와 주문 내역을 확인해 주세요.");
    } finally {
      setRefundOrder(null);
    }
  }

  const activeProducts = useMemo(
    () => products.filter((product) => product.is_active).length,
    [products]
  );

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((product) => {
      const statusOk =
        statusFilter === "all" ||
        (statusFilter === "active" && product.is_active) ||
        (statusFilter === "inactive" && !product.is_active);
      const queryOk =
        !q ||
        product.title.toLowerCase().includes(q) ||
        product.code.toLowerCase().includes(q) ||
        product.slug.toLowerCase().includes(q);
      return statusOk && queryOk;
    });
  }, [products, search, statusFilter]);

  const versionsByProduct = useMemo(() => {
    const map = new Map<string, VersionRow[]>();
    for (const version of versions) {
      const list = map.get(version.product_id) ?? [];
      list.push(version);
      map.set(version.product_id, list);
    }
    return map;
  }, [versions]);

  async function token(): Promise<string | null> {
    const supabase = getSupabaseBrowserClient();
    const { data } = await supabase.auth.getSession();
    return data.session?.access_token ?? null;
  }

  async function loadAll(accessToken: string) {
    const supabase = getSupabaseBrowserClient();

    const [
      summaryResult,
      orderResult,
      jobResult,
      artifactResult,
      catalogResult,
      eventResult,
      productResult,
      versionResult,
    ] = await Promise.all([
      callAdmin<{ data: Summary }>("admin-data", accessToken, { view: "summary" }),
      callAdmin<{ data: OrderRow[] }>("admin-data", accessToken, {
        view: "orders",
        limit: 100,
      }),
      callAdmin<{ data: JobRow[] }>("admin-data", accessToken, {
        view: "jobs",
        limit: 150,
      }),
      callAdmin<{ data: ArtifactRow[] }>("admin-data", accessToken, {
        view: "artifacts",
        limit: 150,
      }),
      callAdmin<{ data: CatalogRow[] }>("admin-data", accessToken, {
        view: "catalog",
      }),
      callAdmin<{ data: AdminActionEventRow[] }>("admin-data", accessToken, {
        view: "events",
        limit: 100,
      }),
      supabase
        .from("products")
        .select(
          "id,code,slug,title,subtitle,description,display_year,badge,features,price_krw,currency,is_active,created_at,updated_at"
        )
        .order("created_at", { ascending: false }),
      supabase
        .from("product_versions")
        .select("id,product_id,version,edition_year,status,published_at,created_at")
        .order("created_at", { ascending: false }),
    ]);

    if (productResult.error) throw new Error("product_read_failed");
    if (versionResult.error) throw new Error("version_read_failed");

    setSummary(summaryResult.data);
    setOrders(orderResult.data ?? []);
    setJobs(jobResult.data ?? []);
    setArtifacts(artifactResult.data ?? []);
    setCatalog(catalogResult.data ?? []);
    setEvents(eventResult.data ?? []);
    setProducts((productResult.data ?? []) as ProductRow[]);
    setVersions((versionResult.data ?? []) as VersionRow[]);
  }

  useEffect(() => {
    let active = true;
    const supabase = getSupabaseBrowserClient();

    async function boot() {
      const { data: userData } = await supabase.auth.getUser();
      if (!active) return;

      if (!userData.user) {
        router.replace("/account/login/?next=/admin/");
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", userData.user.id)
        .maybeSingle();

      if (!active) return;

      if (profile?.role !== "admin") {
        setAccess("denied");
        return;
      }

      setAccess("admin");
      const accessToken = await token();
      if (!accessToken) return;

      try {
        await loadAll(accessToken);
      } catch (loadError) {
        console.error("[PASSMATE] admin load failed", loadError);
        setError("관리 데이터를 불러오지 못했습니다.");
      }
    }

    void boot();
    return () => {
      active = false;
    };
  }, [router]);

  async function refresh() {
    if (refreshing) return;
    setAudienceRevision(value => value + 1);
    const accessToken = await token();
    if (!accessToken) return;
    setError("");
    setNotice("");
    setRefreshing(true);
    try {
      await loadAll(accessToken);
    } catch (refreshError) {
      console.error("[PASSMATE] admin refresh failed", refreshError);
      setError("새로고침에 실패했습니다.");
    } finally {
      setRefreshing(false);
    }
  }

  function openCreate() {
    setEditorMode("create");
    setEditingProductId(null);
    setForm(EMPTY_PRODUCT_FORM);
    setError("");
    setNotice("");
  }

  function openEdit(product: ProductRow) {
    setEditorMode("edit");
    setEditingProductId(product.id);
    setForm({
      code: product.code,
      slug: product.slug,
      title: product.title,
      subtitle: product.subtitle ?? "",
      description: product.description ?? "",
      displayYear: String(product.display_year ?? 2026),
      badge: product.badge ?? "",
      featuresText: featureStrings(product.features).join("\n"),
      priceKrw: String(product.price_krw),
      isActive: product.is_active,
      initialVersion: "",
    });
    setError("");
    setNotice("");
  }

  async function saveProduct() {
    const accessToken = await token();
    if (!accessToken || busy) return;

    const features = form.featuresText
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

    const displayYear = Number.parseInt(form.displayYear, 10);
    const priceKrw = Number.parseInt(form.priceKrw, 10);

    if (!form.title.trim() || !Number.isFinite(displayYear) || !Number.isFinite(priceKrw)) {
      setError("상품명, 연도, 가격을 확인해주세요.");
      return;
    }

    setBusy(true);
    setError("");
    setNotice("");

    try {
      if (editorMode === "create") {
        await callAdmin<{ result: string }>("admin-action", accessToken, {
          action: "create_product",
          code: form.code.trim().toUpperCase(),
          slug: form.slug.trim().toLowerCase(),
          title: form.title.trim(),
          subtitle: form.subtitle.trim(),
          description: form.description.trim(),
          displayYear,
          badge: form.badge.trim(),
          features,
          priceKrw,
          initialVersion: form.initialVersion.trim(),
        });
        setNotice("새 상품을 비공개 초안으로 만들었습니다.");
      } else if (editingProductId) {
        await callAdmin<{ result: string }>("admin-action", accessToken, {
          action: "update_product",
          productId: editingProductId,
          title: form.title.trim(),
          subtitle: form.subtitle.trim(),
          description: form.description.trim(),
          displayYear,
          badge: form.badge.trim(),
          features,
          priceKrw,
          isActive: form.isActive,
        });
        setNotice("상품 데이터를 저장했습니다.");
      }

      await loadAll(accessToken);
      setEditorMode(null);
      setEditingProductId(null);
    } catch (saveError) {
      const code = saveError instanceof Error ? saveError.message : "";
      if (code === "published_version_required") {
        setError("판매중으로 바꾸려면 먼저 게시된(published) 버전이 필요합니다.");
      } else if (code === "product_already_exists") {
        setError("같은 상품 코드 또는 주소(slug)가 이미 있습니다.");
      } else {
        setError("상품 저장에 실패했습니다. 입력값을 다시 확인해주세요.");
      }
    } finally {
      setBusy(false);
    }
  }

  async function retryJob(jobId: string) {
    const accessToken = await token();
    if (!accessToken || busyJob) return;

    setBusyJob(jobId);
    setError("");
    try {
      await callAdmin<{ result: string }>("admin-action", accessToken, {
        action: "retry_issuance",
        jobId,
      });
      await loadAll(accessToken);
    } catch (actionError) {
      console.error("[PASSMATE] admin retry failed", actionError);
      setError("재시도 요청을 처리하지 못했습니다.");
    } finally {
      setBusyJob(null);
    }
  }

  async function verifyArtifact(artifactId: string) {
    const accessToken = await token();
    if (!accessToken || busyArtifact) return;

    setBusyArtifact(artifactId);
    setError("");
    try {
      await callAdmin<{ result: string }>("admin-action", accessToken, {
        action: "verify_artifact",
        artifactId,
      });
      await loadAll(accessToken);
    } catch (actionError) {
      console.error("[PASSMATE] artifact verification failed", actionError);
      setError("발행본 확인을 완료하지 못했습니다.");
    } finally {
      setBusyArtifact(null);
    }
  }

  if (access === "loading") {
    return <p className="admin-loading" role="status">관리자 계정을 확인하고 있습니다...</p>;
  }

  if (access === "denied") {
    return (
      <div className="admin-denied">
        <strong>관리자 전용 페이지입니다.</strong>
        <p>지정된 카카오 관리자 계정으로 로그인해주세요.</p>
        <Link className="button button-primary" href="/account/login/?next=/admin/">
          관리자 로그인
        </Link>
      </div>
    );
  }

  return (
    <div className="store-admin-shell">
      <aside className="store-admin-sidebar">
        <AdminNavigation active={activeMenu} select={navigate} />
      </aside>

      <div className="store-admin-main">
        <header className="store-admin-topbar">
          <AdminMenuDialog active={activeMenu} select={navigate} />
          <h1 tabIndex={-1} ref={titleRef}>{menuTitle(activeMenu)}</h1>
          {(activeMenu === "overview" || activeMenu === "operations") && (
            <div className="ops-period" role="group" aria-label="방문과 가입 집계 기간">
              {([1, 7, 30] as const).map(n => <button type="button" key={n} aria-pressed={n === days} onClick={() => setDays(n)}>{n === 1 ? "오늘 1일" : `최근 ${n}일`}</button>)}
            </div>
          )}
          {!["analytics", "ga4Analytics", "examUsage", "members", "questionBank"].includes(activeMenu) &&
            <button className="ops-refresh" type="button" aria-label="새로고침" title="새로고침" disabled={refreshing} onClick={refresh}>
              <AdminIcon name="refresh" />
            </button>}
        </header>

        {error && <p className="auth-message auth-message--error" role="alert">{error}</p>}
        {notice && <p className="auth-message auth-message--success" role="status">{notice}</p>}

        {activeMenu === "operations" && <AdminOperations revision={audienceRevision} days={days} navigate={navigate} />}
        {activeMenu === "questionBank" && <QuestionBankAdmin />}
        {activeMenu === "analytics" && <AdminTrafficAggregate initialDays={days} />}
        {activeMenu === "ga4Analytics" && <AdminAnalytics initialDays={days} />}
        {activeMenu === "examUsage" && <AdminExamUsage initialDays={days} />}
        {activeMenu === "members" && <AdminMembers revision={audienceRevision} initialDays={days} />}

        {activeMenu === "overview" && (
          <section className="store-admin-view">
            <AdminAudienceOverview days={days} revision={audienceRevision} onMembers={() => navigate("members")} onTraffic={() => navigate("analytics")} />
            <AdminOperations summary revision={audienceRevision} days={days} navigate={navigate} />
            <div className="ops-lower">
              <section className="admin-panel ops-tasks">
                <h2>확인할 항목</h2>
                <div className="admin-attention-list">
                  <StatusLine label="발행 대기" value={summary && summary.jobs_queued + summary.jobs_retry_wait} onClick={() => navigate("issuance")} />
                  <StatusLine label="수동 확인 필요" value={summary?.jobs_dead_letter} onClick={() => navigate("issuance")} alert />
                  <StatusLine label="자료 무결성 확인" value={summary?.artifacts_integrity_attention} onClick={() => navigate("issuance")} alert />
                  <StatusLine label="결제 대기 주문" value={summary?.orders_payment_pending} onClick={() => navigate("orders")} />
                  <StatusLine label="비공개 상품" value={summary && products.length - activeProducts} onClick={() => { setSearch(""); setStatusFilter("inactive"); navigate("products"); }} />
                </div>
              </section>
              <section className="admin-panel ops-store">
                <h2>상품과 주문</h2>
                <div className="admin-overview">
                  <DashboardMetric label="전체 상품" value={summary && products.length} />
                  <DashboardMetric label="공개 상품" value={summary && activeProducts} />
                  <DashboardMetric label="전체 주문" value={summary?.orders_total} />
                  <DashboardMetric label="결제 완료" value={summary?.orders_paid} />
                  <DashboardMetric label="자료 준비 완료" value={summary?.orders_ready} />
                  <DashboardMetric label="오늘 다운로드" value={summary?.downloads_today} />
                </div>
                <div className="ops-links">
                  <button type="button" onClick={() => navigate("products")}>상품 수정</button>
                  <Link href="/admin/products/preview/?code=PM-SS3-CORE">무대음향 미리보기</Link>
                  <button type="button" onClick={() => navigate("versions")}>버전 확인</button>
                  <button type="button" onClick={() => navigate("test")}>판매 흐름 테스트</button>
                </div>
              </section>
            </div>
          </section>
        )}

        {activeMenu === "products" && (
          <section className="store-admin-view">
            <div className="admin-toolbar-row">
              <div className="admin-filter-row">
                <input
                  className="admin-search" aria-label="상품 검색" type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="상품명, 코드, 주소 검색"
                />
                <select
                  className="admin-select" aria-label="상품 공개 상태"
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value as typeof statusFilter)}
                >
                  <option value="all">전체 상태</option>
                  <option value="active">판매중</option>
                  <option value="inactive">비공개</option>
                </select>
              </div>
              <button className="button button-primary" type="button" onClick={event => { editorTrigger.current = event.currentTarget; openCreate(); }}>
                + 상품 추가
              </button>
            </div>

            <div className={`admin-product-manage-grid ${editorMode ? "admin-product-manage-grid--editing" : ""}`}>
              <section className="admin-panel admin-product-table-panel">
                <div className="admin-panel-head">
                  <div>
                    <span className="eyebrow">상품 정보</span>
                    <h2>상품 목록</h2>
                  </div>
                  <span>{filteredProducts.length}개</span>
                </div>

                <div className="admin-data-table-wrap">
                  <table className="admin-data-table">
                    <thead>
                      <tr>
                        <th>상품</th>
                        <th>가격</th>
                        <th>상태</th>
                        <th>최신 버전</th>
                        <th>관리</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => {
                        const cat = catalog.find((row) => row.product_id === product.id);
                        return (
                          <tr key={product.id}>
                            <td data-label="상품">
                              <strong>{product.title}</strong>
                              <small>{product.code} · /{product.slug}</small>
                            </td>
                            <td data-label="가격">{product.price_krw.toLocaleString("ko-KR")}원</td>
                            <td data-label="상태">
                              <span className={product.is_active ? "admin-state admin-state--on" : "admin-state"}>
                                {product.is_active ? "판매중" : "비공개"}
                              </span>
                            </td>
                            <td data-label="최신 버전">
                              <strong>{cat?.latest_version ?? "-"}</strong>
                              <small>{statusLabel(cat?.latest_version_status ?? null)}</small>
                            </td>
                            <td data-label="관리">
                              <div className="admin-row-actions">
                                <button type="button" onClick={event => { editorTrigger.current = event.currentTarget; openEdit(product); }}>수정</button>
                                <Link href={`/admin/products/preview/?code=${encodeURIComponent(product.code)}`}>
                                  미리보기
                                </Link>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                      {filteredProducts.length === 0 && (
                        <tr><td colSpan={5}>조건에 맞는 상품이 없습니다.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </section>

              {editorMode && (
                <ProductEditor
                  key={editingProductId ?? "create"}
                  mode={editorMode}
                  form={form}
                  setForm={setForm}
                  busy={busy}
                  onSave={saveProduct}
                  onClose={() => {
                    setEditorMode(null);
                    setEditingProductId(null);
                    requestAnimationFrame(() => editorTrigger.current?.focus());
                  }}
                />
              )}
            </div>
          </section>
        )}

        {activeMenu === "versions" && (
          <section className="store-admin-view">
            <section className="admin-panel">
              <div className="admin-panel-head">
                <div>
                  <span className="eyebrow">CONTENT DATA</span>
                  <h2>상품별 콘텐츠 · 버전</h2>
                  <p>현재는 버전 상태를 확인하는 화면입니다. 게시 전에는 초안으로 유지합니다.</p>
                </div>
              </div>

              <div className="admin-version-groups">
                {products.map((product) => {
                  const rows = versionsByProduct.get(product.id) ?? [];
                  return (
                    <article className="admin-version-group" key={product.id}>
                      <div className="admin-version-product">
                        <div>
                          <strong>{product.title}</strong>
                          <span>{product.code}</span>
                        </div>
                        <Link href={`/admin/products/preview/?code=${encodeURIComponent(product.code)}`}>
                          상품 미리보기
                        </Link>
                      </div>
                      <div className="admin-version-list">
                        {rows.map((version) => (
                          <div key={version.id}>
                            <div>
                              <b>{version.version}</b>
                              <span>{version.edition_year ?? "-"} EDITION</span>
                            </div>
                            <span className={version.status === "published" ? "admin-state admin-state--on" : "admin-state"}>
                              {statusLabel(version.status)}
                            </span>
                            <small>
                              {version.published_at
                                ? new Date(version.published_at).toLocaleString("ko-KR")
                                : "아직 게시 안 됨"}
                            </small>
                          </div>
                        ))}
                        {rows.length === 0 && <p className="admin-empty">버전이 없습니다.</p>}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </section>
        )}

        {activeMenu === "orders" && (
          <section className="store-admin-view">
            <section className="admin-panel">
              <div className="admin-panel-head">
                <div>
                  <span className="eyebrow">ORDERS</span>
                  <h2>주문 데이터</h2>
                </div>
                <span>{orders.length}건</span>
              </div>
              <div className="admin-data-table-wrap">
                <table className="admin-data-table">
                  <thead>
                    <tr>
                      <th>주문</th>
                      <th>상품</th>
                      <th>금액</th>
                      <th>결제</th>
                      <th>자료</th>
                      <th>일시</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.order_id}>
                        <td data-label="주문"><code>{shortId(order.order_id)}</code></td>
                        <td data-label="상품">{order.product_summary}</td>
                        <td data-label="금액">{order.total_amount_krw.toLocaleString("ko-KR")}원</td>
                        <td data-label="결제">{statusLabel(order.status)}
                          {order.status === "paid" && order.payment_provider === "portone_inicis" && (
                            <button type="button" disabled={!!refundOrder} onClick={() => refundOrderInFull(order)}>
                              {refundOrder === order.order_id ? "확인 중…" : "전액 환불"}
                            </button>
                          )}
                        </td>
                        <td data-label="자료">{statusLabel(order.fulfillment_status)}</td>
                        <td data-label="일시">{new Date(order.created_at).toLocaleString("ko-KR")}</td>
                      </tr>
                    ))}
                    {orders.length === 0 && <tr><td colSpan={6}>아직 주문이 없습니다.</td></tr>}
                  </tbody>
                </table>
              </div>
            </section>
          </section>
        )}

        {activeMenu === "issuance" && (
          <section className="store-admin-view">
            <div className="admin-overview admin-overview--four">
              <DashboardMetric label="발행 대기" value={summary?.jobs_queued} note="발행 시작 전" />
              <DashboardMetric label="처리 중" value={summary?.jobs_leased} note="자료 생성 중" />
              <DashboardMetric label="재시도 대기" value={summary?.jobs_retry_wait} note="재처리 예정" />
              <DashboardMetric label="수동 확인" value={summary?.jobs_dead_letter} note="확인 필요" />
            </div>

            <section className="admin-panel">
              <div className="admin-panel-head">
                <div>
                  <span className="eyebrow">ISSUANCE JOBS</span>
                  <h2>PDF 발행 작업</h2>
                </div>
              </div>
              <div className="admin-data-table-wrap">
                <table className="admin-data-table">
                  <thead>
                    <tr>
                      <th>상품</th>
                      <th>버전</th>
                      <th>상태</th>
                      <th>세대</th>
                      <th>시도</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobs.map((job) => {
                      const canRetry = job.status === "dead_letter" || job.status === "retry_wait";
                      return (
                        <tr key={job.job_id}>
                          <td data-label="상품">{job.product_code}</td>
                          <td data-label="버전">{job.product_version}</td>
                          <td data-label="상태">{statusLabel(job.status)}</td>
                          <td data-label="세대">G{job.generation}</td>
                          <td data-label="시도">{job.attempt_count}/{job.max_attempts}</td>
                          <td data-label="관리">
                            {canRetry && (
                              <button
                                className="admin-mini-button"
                                type="button"
                                onClick={() => retryJob(job.job_id)}
                                disabled={busyJob === job.job_id}
                              >
                                {busyJob === job.job_id ? "처리 중" : "재시도"}
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                    {jobs.length === 0 && <tr><td colSpan={6}>발행 작업이 없습니다.</td></tr>}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="admin-panel">
              <div className="admin-panel-head">
                <div>
                  <span className="eyebrow">ARTIFACTS</span>
                  <h2>발행된 자료</h2>
                </div>
              </div>
              <div className="admin-data-table-wrap">
                <table className="admin-data-table">
                  <thead>
                    <tr>
                      <th>상품</th>
                      <th>버전</th>
                      <th>상태</th>
                      <th>무결성</th>
                      <th>크기</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {artifacts.map((artifact) => (
                      <tr key={artifact.artifact_id}>
                        <td data-label="상품">{artifact.product_code}</td>
                        <td data-label="버전">{artifact.product_version}</td>
                        <td data-label="상태">{statusLabel(artifact.lifecycle_status)}</td>
                        <td data-label="무결성">{statusLabel(artifact.integrity_status)}</td>
                        <td data-label="크기">{artifact.size_bytes.toLocaleString("ko-KR")} B</td>
                        <td data-label="관리">
                          <button
                            className="admin-mini-button"
                            type="button"
                            onClick={() => verifyArtifact(artifact.artifact_id)}
                            disabled={busyArtifact === artifact.artifact_id}
                          >
                            {busyArtifact === artifact.artifact_id ? "확인 중" : "무결성 확인"}
                          </button>
                        </td>
                      </tr>
                    ))}
                    {artifacts.length === 0 && <tr><td colSpan={6}>발행된 자료가 없습니다.</td></tr>}
                  </tbody>
                </table>
              </div>
            </section>
          </section>
        )}

        {activeMenu === "test" && (
          <section className="store-admin-view">
            <section className="admin-panel">
              <div className="admin-panel-head">
                <div>
                  <span className="eyebrow">TEST CENTER</span>
                  <h2>화면 · 상품 테스트</h2>
                  <p>운영 전에 실제 고객 화면을 빠르게 확인합니다.</p>
                </div>
              </div>
              <div className="admin-test-grid">
                <Link href="/admin/products/preview/?code=PM-SS3-CORE">
                  <b>무대음향 3급 미리보기</b>
                  <span>비공개 상품도 관리자 권한으로 확인</span>
                </Link>
                <Link href="/products/">
                  <b>고객 상품 목록</b>
                  <span>실제로 공개된 상품만 보이는지 확인</span>
                </Link>
                <Link href="/library/">
                  <b>내 자료</b>
                  <span>구매권한과 다운로드 화면 확인</span>
                </Link>
                <Link href="/account/">
                  <b>내 계정</b>
                  <span>로그인/관리자 진입 확인</span>
                </Link>
              </div>
            </section>

            <section className="admin-panel">
              <div className="admin-panel-head">
                <div>
                  <span className="eyebrow">CURRENT TEST PRODUCT</span>
                  <h2>PM-SS3-CORE</h2>
                </div>
              </div>
              <div className="admin-check-grid">
                <StatusCheck label="DB 상품 등록" ok={products.some((product) => product.code === "PM-SS3-CORE")} />
                <StatusCheck label="비공개 유지" ok={products.some((product) => product.code === "PM-SS3-CORE" && !product.is_active)} />
                <StatusCheck label="Draft 버전 존재" ok={versions.some((version) => {
                  const product = products.find((item) => item.id === version.product_id);
                  return product?.code === "PM-SS3-CORE" && version.status === "draft";
                })} />
                <StatusCheck label="상품 미리보기 경로" ok />
              </div>
            </section>
          </section>
        )}

        {activeMenu === "settings" && (
          <section className="store-admin-view">
            <section className="admin-panel admin-settings-panel">
              <div className="admin-panel-head">
                <div>
                  <span className="eyebrow">ADMIN SECURITY</span>
                  <h2>관리자 계정</h2>
                </div>
              </div>
              <dl className="admin-definition-list">
                <div><dt>관리자 이메일</dt><dd>jhpodong@naver.com</dd></div>
                <div><dt>로그인 방식</dt><dd>Kakao OAuth</dd></div>
                <div><dt>권한</dt><dd>단일 관리자 · DB 강제</dd></div>
                <div><dt>Supabase Project</dt><dd>fmecqeadghrdisirucqm</dd></div>
              </dl>
              <p className="admin-help">
                관리자 권한은 화면의 이메일 비교가 아니라 Supabase Auth 사용자, profile role,
                DB allowlist를 모두 통과해야 합니다.
              </p>
            </section>

            <section className="admin-panel">
              <div className="admin-panel-head">
                <div>
                  <span className="eyebrow">AUDIT LOG</span>
                  <h2>운영 변경 이력</h2>
                </div>
                <span>최근 {events.length}건</span>
              </div>
              <div className="admin-data-table-wrap">
                <table className="admin-data-table">
                  <thead>
                    <tr>
                      <th>작업</th>
                      <th>대상</th>
                      <th>상세</th>
                      <th>관리자</th>
                      <th>일시</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.map((event) => (
                      <tr key={event.id}>
                        <td data-label="작업"><strong>{actionLabel(event.action)}</strong><small>{event.action}</small></td>
                        <td data-label="대상">{event.target_type}{event.target_id ? ` · ${shortId(event.target_id)}` : ""}</td>
                        <td data-label="상세"><code>{JSON.stringify(event.detail) ?? "-"}</code></td>
                        <td data-label="관리자">{event.actor_user_id ? shortId(event.actor_user_id) : "-"}</td>
                        <td data-label="일시">{new Date(event.created_at).toLocaleString("ko-KR")}</td>
                      </tr>
                    ))}
                    {events.length === 0 && <tr><td colSpan={5}>아직 운영 변경 이력이 없습니다.</td></tr>}
                  </tbody>
                </table>
              </div>
            </section>
          </section>
        )}
      </div>
    </div>
  );
}

function ProductEditor({
  mode,
  form,
  setForm,
  busy,
  onSave,
  onClose,
}: {
  mode: "create" | "edit";
  form: ProductForm;
  setForm: React.Dispatch<React.SetStateAction<ProductForm>>;
  busy: boolean;
  onSave: () => void;
  onClose: () => void;
}) {
  const editor = useRef<HTMLElement>(null);
  useEffect(() => {
    editor.current?.focus({ preventScroll: true });
    editor.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, []);
  const set = (key: keyof ProductForm, value: string | boolean) =>
    setForm((current) => ({ ...current, [key]: value }));

  return (
    <aside className="admin-product-editor" tabIndex={-1} aria-label="상품 편집" ref={editor}>
      <div className="admin-editor-head">
        <div>
          <span className="eyebrow">{mode === "create" ? "NEW PRODUCT" : "EDIT PRODUCT"}</span>
          <h2>{mode === "create" ? "상품 추가" : form.title}</h2>
        </div>
        <button type="button" onClick={onClose}>닫기</button>
      </div>

      {mode === "create" && (
        <div className="admin-editor-grid admin-editor-grid--two">
          <label>
            <span>상품 코드</span>
            <input value={form.code} onChange={(event) => set("code", event.target.value)} placeholder="PM-EXAMPLE" />
          </label>
          <label>
            <span>주소(slug)</span>
            <input value={form.slug} onChange={(event) => set("slug", event.target.value)} placeholder="example-product" />
          </label>
        </div>
      )}

      <label>
        <span>상품명</span>
        <input value={form.title} onChange={(event) => set("title", event.target.value)} />
      </label>

      <label>
        <span>한 줄 설명</span>
        <input value={form.subtitle} onChange={(event) => set("subtitle", event.target.value)} />
      </label>

      <label>
        <span>상세 설명</span>
        <textarea rows={4} value={form.description} onChange={(event) => set("description", event.target.value)} />
      </label>

      <div className="admin-editor-grid admin-editor-grid--two">
        <label>
          <span>표시 연도</span>
          <input inputMode="numeric" value={form.displayYear} onChange={(event) => set("displayYear", event.target.value)} />
        </label>
        <label>
          <span>가격(원)</span>
          <input inputMode="numeric" value={form.priceKrw} onChange={(event) => set("priceKrw", event.target.value)} />
          <small>저장한 가격은 이후 생성되는 신규 주문의 서버 기준 결제금액으로 사용됩니다.</small>
        </label>
      </div>

      <label>
        <span>배지</span>
        <input value={form.badge} onChange={(event) => set("badge", event.target.value)} placeholder="2026 EDITION" />
      </label>

      <label>
        <span>구성품 · 특징</span>
        <textarea
          rows={6}
          value={form.featuresText}
          onChange={(event) => set("featuresText", event.target.value)}
          placeholder={"한 줄에 하나씩 입력\n핵심개념 요약노트\n공식·수치 한눈표\n시험 직전 체크리스트"}
        />
      </label>

      {mode === "create" ? (
        <label>
          <span>초기 버전</span>
          <input value={form.initialVersion} onChange={(event) => set("initialVersion", event.target.value)} />
          <small>새 상품은 항상 비공개 + draft로 생성됩니다.</small>
        </label>
      ) : (
        <label className="admin-toggle-row">
          <div>
            <span>판매 공개</span>
            <small>게시된 버전이 있어야 판매중으로 변경할 수 있습니다.</small>
          </div>
          <input
            type="checkbox"
            checked={form.isActive}
            onChange={(event) => set("isActive", event.target.checked)}
          />
        </label>
      )}

      <div className="admin-editor-actions">
        <button className="button button-ghost" type="button" onClick={onClose}>
          취소
        </button>
        <button className="button button-primary" type="button" onClick={onSave} disabled={busy}>
          {busy ? "저장 중..." : mode === "create" ? "비공개 상품 만들기" : "변경사항 저장"}
        </button>
      </div>
    </aside>
  );
}

function DashboardMetric({
  label,
  value,
  note,
}: {
  label: string;
  value?: number | null;
  note?: string;
}) {
  return (
    <article className="admin-overview-card">
      <span>{label}</span>
      <strong>{value?.toLocaleString("ko-KR") ?? "—"}</strong>
      {note && <small>{note}</small>}
    </article>
  );
}

function StatusLine({label, value, alert, onClick}: {
  label: string;
  value?: number | null;
  alert?: boolean;
  onClick: () => void;
}) {
  const count = value?.toLocaleString("ko-KR");
  return (
    <button type="button" className={alert && value ? "admin-attention-row admin-attention-row--alert" : "admin-attention-row"} onClick={onClick}>
      <span>{label}</span>
      <strong>{count ?? "—"}</strong>
      <CbtIcon name="chevron" size={16} />
    </button>
  );
}

function StatusCheck({ label, ok }: { label: string; ok: boolean }) {
  return (
    <div className={ok ? "admin-check admin-check--ok" : "admin-check"}>
      <span>{ok ? "✓" : "!"}</span>
      <strong>{label}</strong>
    </div>
  );
}
