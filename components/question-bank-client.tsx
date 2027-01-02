"use client";

import { QuestionAnswerInfo } from "@/components/question-answer-info";
import { historySummary } from "@/lib/cbt-history-summary";
import { preload } from "react-dom";
import { homeCatalog, publicQualifications } from "@/lib/cbt-home-catalog";
import { acceptedAnswers, isCorrectAnswer, gradingAnswerLabel, reviewGroups } from "@/lib/question-bank-answers";
import { QuestionChoiceContent } from "@/components/question-choice-content";
import { QuestionBody } from "@/components/question-body";
import { CbtMateLogo } from "@/components/logo";
import { SiteHeader } from "@/components/site-header";
import { AnswerChoices, CBT_RIGHTS_NOTICE, ExamViewSettings, MockExamGuide, toggleAnswerSelection } from "@/components/cbt-exam-ui";
import Link from "next/link";
import { GuideReviewLink } from "@/components/guide-review-link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import { timeLeftSeconds } from "@/lib/exam-time";
import { contentBase, learningSources, loadContentCatalog, loadContentDataset } from "@/lib/question-bank-content";
import { loadQuestionCorrections } from "@/lib/question-bank-corrections";
import { AiQuestionExplanation } from "@/components/ai-question-explanation";
import { QuestionMemo, QuestionResponseStats } from "@/components/cbt-question-review";
import { recordQuestionResponses } from "@/lib/cbt-question-stats";
import { recordInstantReview, saveQuestionMemo } from "@/lib/cbt-review-state";
import { DailyPractice, ResultCard } from "@/components/study-daily";
import { SavedQualifications } from "@/components/saved-qualifications";
import { ResumeExam } from "@/components/learning-shortcuts";
import { ReturnStudy, Reminder } from "@/components/return-study";
import { StudyLinks } from "@/components/study-links";
import { QuestionBankLoading } from "@/components/question-bank-loading";
import { drawMockExam, planMockExam, shuffleFair } from "@/lib/mock-exam";
import { ArchivePreview, CatalogSkeleton, ExamSkeleton, PracticalSkeleton, RecordsSkeleton, ResultSkeleton, SubjectSkeleton } from "@/components/skeleton";
import type { LoadOptions, LoadProgress } from "@/lib/question-bank-download";
import { HighlightQuery } from "@/components/highlight-query";
import { trackAnalyticsEvent, recordLearningTransition, flushLearningEvents } from "@/lib/analytics";
import { ResultRateBar } from "@/components/result-rate-bar";
import { belongsToQualification, examSelectionLabel, isHistoricalTitle, qualificationGroups, sourceVariantLabel } from "@/lib/question-bank-groups";
import { loadingDisplayName } from "@/lib/question-bank-loading";
import dynamic from "next/dynamic";
import { PRACTICAL_SLUGS } from "@/lib/practical-slugs";
import { byName, certCategory, matchItems, normalizeWord, searchFields, orderCategories, popularItems, PREVIEW_COUNT, sortSearchResults, topByQuestions } from "@/lib/cbt-catalog-layout";
import { qualificationIcon } from "@/lib/qualification-icon";
import Image from "next/image";
import { CbtHomeSearch } from "@/components/cbt-home-search";
import { CbtMyStudy, firstUnanswered, hasMyStudy, resumableAttempt, VerdictText } from "@/components/cbt-my-study";
import { CbtIcon } from "@/components/cbt-icons";
import { readAttemptMeta, writeAttemptMeta } from "@/lib/cbt-attempt-meta";
import { formatScore, judgeAttempt } from "@/lib/cbt-pass-rule";

// 실기 탭과 안내 자료는 탭을 열 때만 불러온다 (92종목 안내가 모든 종목 페이지의 첫 화면에 실리지 않게)
const PracticalTabBySlug = dynamic(() => import("@/components/practical/practical-tab").then((mod) => mod.PracticalTabBySlug), { loading: () => <PracticalSkeleton /> });
import {
  certSlug, EMPTY_STORE, findCert, STORE_KEY,
  loadPublishedDataset, makeId, mergeAccountStore, readLocalStore, submitIssueReport, syncAccountStore, writeLocalStore,
  type Cert, type Dataset, type GradeMode, type IssueReport, type LocalAttempt,
  type LocalStore, type Question, type QuestionTarget,
} from "@/lib/question-bank";

type Mode = "home" | "cert" | "exam" | "wrong-notes" | "bookmarks" | "history";
type ModalName = "menu" | "interim" | "exit" | "submit" | "expired" | null;

function shuffle<T>(items: T[]) { return shuffleFair(items); }
function formatSeconds(value: number) { const seconds = Math.max(0, value); return `${Math.floor(seconds / 60).toString().padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`; }
function scoreAttempt(attempt: LocalAttempt, questions: Question[]) { const correct = questions.filter((question) => isCorrectAnswer(question, attempt.answers[question.id])).length; return questions.length ? Math.round(correct / questions.length * 100) : 0; }
function displayDate(value?: string) { return value ? new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium" }).format(new Date(value)) : "-"; }

export function QuestionBankClient({ mode = "home", certParam = "", attemptId = "", initialYears }: { mode?: Mode; certParam?: string; attemptId?: string; initialYears?: [string, number][] }) {
  // Start the same anonymous request while the CBT page hydrates. This hint is
  // server-only, so client navigations still benefit from the in-memory TTL.
  const official = contentBase() === "https://content.mypassmate.com";
  if (official && typeof window === "undefined") {
    preload("https://content.mypassmate.com/catalog.json", { as: "fetch", crossOrigin: "anonymous" });
  }
  const [dataset, setDataset] = useState<Dataset | null>(null);
  // Use the already validated public directory for navigation only. No exam,
  // question, answer or private data can be sourced from this snapshot.
  const directory = useMemo<Dataset | null>(() => mode === "home" && official ? {
    certs: homeCatalog.qualifications.map(item => ({ id: item.code, name: item.title, examCount: item.exams, questionCount: item.questions })),
    subjects: [], exams: [], questions: [],
  } : null, [mode, official]);
  const [store, setStore] = useState<LocalStore>(EMPTY_STORE);
  const [hydrated, setHydrated] = useState(false);
  const [dataState, setDataState] = useState<"loading" | "live" | "error" | "cancelled">("loading");
  const [loadSequence, setLoadSequence] = useState(0);
  const [loadProgress, setLoadProgress] = useState<LoadProgress>();
  const [user, setUser] = useState<User | null>(null);
  const [loadingProfile, setLoadingProfile] = useState<{ id: string; name: unknown } | null>(null);
  const loadingUserId = user?.id;
  const [authReady, setAuthReady] = useState(false);
  const [storageError, setStorageError] = useState("");
  const syncTimer = useRef<number | null>(null);
  const loadVersion = useRef(0);
  const loadController = useRef<AbortController | null>(null);
  const persistStore = useCallback((next: LocalStore) => {
    try { writeLocalStore(next); setStorageError(""); return true; }
    catch { setStorageError("학습 기록을 저장하지 못했어요. 브라우저 저장소 설정과 여유 공간을 확인한 뒤 다시 시도해주세요."); return false; }
  }, []);

  const needsAccount = !!contentBase() && ["exam", "history", "bookmarks", "wrong-notes"].includes(mode);
  const accountKey = needsAccount ? (authReady ? loadingUserId ?? "" : null) : "";
  const retryDataset = useCallback(() => {
    const version = ++loadVersion.current;
    loadController.current?.abort();
    const controller = new AbortController();
    loadController.current = controller;
    const options: LoadOptions = { signal: controller.signal, onProgress: progress => { if (version === loadVersion.current && !controller.signal.aborted) setLoadProgress(progress); } };
    setLoadProgress(undefined);
    setLoadSequence(version);
    setDataState("loading");
    const load = async () => {
      if (!contentBase()) { options.onProgress?.({ stage: "bundle" }); return loadPublishedDataset(controller.signal); }
      let current = readLocalStore();
      let selection: ReturnType<typeof learningSources> = undefined;
      let legacyRecords = false;
      if (needsAccount) {
        options.onProgress?.({ stage: "account" });
        // Independent reads. The dataset uses the same fresh catalog promise.
        const [merged, catalog] = await Promise.all([mergeAccountStore(current), loadContentCatalog({ signal: controller.signal })]);
        controller.signal.throwIfAborted();
        current = merged;
        setStore(current);
        persistStore(current);
        selection = learningSources(mode, current);
        if (selection) {
          const known = new Set(catalog.qualifications.map(item => item.code));
          legacyRecords = [...selection.ids].some(id => !/^[a-f0-9]{20}$/.test(id))
            || selection.attempts.some(item => !known.has(item.config.certId));
        }
      }
      const [live, oldRecords] = await Promise.all([
        loadContentDataset(mode, certParam, attemptId, selection ?? current, options),
        legacyRecords ? loadPublishedDataset(controller.signal) : undefined,
      ]);
      // Retain old UUID-based exams, but a different tab's legacy bookmark or
      // an unfinished exam must not trigger a full legacy download for history.
      const legacy = oldRecords ?? ((mode === "cert" && !findCert(live, certParam))
        || (mode === "exam" && current.attempts.some(item => item.id === attemptId && !live.certs.some(cert => cert.id === item.config.certId)))
        ? await loadPublishedDataset(controller.signal) : undefined);
      if (legacy) {
        live.certs.push(...legacy.certs); live.exams.push(...legacy.exams); live.subjects.push(...legacy.subjects);
        for (const question of legacy.questions) if (!selection || selection.ids.has(question.id)) live.questions.push(question);
      }
      return live;
    };
    void load().then((live) => { options.onProgress?.({ stage: "corrections" }); return live; }).then((live) => loadQuestionCorrections(live, options)).then((live) => { if (version !== loadVersion.current || controller.signal.aborted) return; setDataset(live); setDataState("live"); }).catch((error) => {
      if (version !== loadVersion.current) return;
      console.error("[CBT MATE] 운영 문제 데이터를 불러오지 못했습니다.", error);
      setDataset(null); setDataState("error");
    });
  }, [mode, certParam, attemptId, persistStore, needsAccount]);

  const cancelDataset = useCallback(() => {
    loadVersion.current++;
    loadController.current?.abort();
    setDataset(null);
    setDataState("cancelled");
  }, []);

  useEffect(() => {
    setStore(readLocalStore()); setHydrated(true);
    const supabase = getSupabaseBrowserClient();
    void supabase.auth.getSession().then(({ data }) => { setUser(data.session?.user ?? null); setAuthReady(true); });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => { setUser(session?.user ?? null); setAuthReady(true); });
    return () => data.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (accountKey === null) return;
    retryDataset();
    return () => { loadVersion.current++; loadController.current?.abort(); };
  }, [accountKey, retryDataset]);
  useEffect(() => {
    if (!loadingUserId) { setLoadingProfile(null); return; }
    const controller = new AbortController();
    void getSupabaseBrowserClient().from("profiles").select("display_name").eq("id", loadingUserId).abortSignal(controller.signal).maybeSingle().then(({ data }) => {
      if (!controller.signal.aborted) setLoadingProfile({ id: loadingUserId, name: data?.display_name });
    }, () => { /* Name lookup is optional and never blocks data loading. */ });
    return () => controller.abort();
  }, [loadingUserId]);
  useEffect(() => {
    if (needsAccount || !loadingUserId) return;
    let active = true;
    void mergeAccountStore(readLocalStore()).then(next => {
      if (active) { setStore(next); persistStore(next); }
    });
    return () => { active = false; };
  }, [needsAccount, loadingUserId, persistStore]);
  useEffect(() => { const refresh = (event: StorageEvent) => { if (event.key === STORE_KEY) setStore(readLocalStore()); }; window.addEventListener("storage", refresh); return () => window.removeEventListener("storage", refresh); }, []);
  const saveStore = useCallback((next: LocalStore) => {
    const current = readLocalStore();
    const attempts = next.attempts.map((item) => item.status === "in_progress" ? current.attempts.find((saved) => saved.id === item.id && saved.status === "submitted") || item : item);
    const questionCerts = { ...current.questionCerts, ...next.questionCerts };
    const refs = new Set([...next.bookmarks, ...Object.keys(next.wrongNotes)]);
    dataset?.questions.forEach((question) => { if (refs.has(question.id)) questionCerts[question.id] = question.certId; });
    const safe = { ...next, attempts, questionCerts };
    const started = attempts.some((item) => item.status === "in_progress" && !current.attempts.some((saved) => saved.id === item.id));
    if (!persistStore(safe)) return false;
    setStore(safe);
    if (user) { if (syncTimer.current) window.clearTimeout(syncTimer.current); if (started) void syncAccountStore(safe); else syncTimer.current = window.setTimeout(() => void syncAccountStore(safe), 400); }
    return true;
  }, [user, dataset, persistStore]);
  const withStorageNotice = (content: React.ReactNode) => <>{storageError && <div className="container" role="alert"><p>{storageError}</p></div>}{content}</>;

  if (hydrated && dataState === "loading" && directory) {
    return withStorageNotice(<CbtHome dataset={directory} store={store} />);
  }
  if (!hydrated || dataState === "loading") {
    const practical = mode === "cert" && PRACTICAL_SLUGS.some(slug => certParam === slug || certParam === encodeURIComponent(slug));
    const attempt = mode === "exam" ? store.attempts.find(item => item.id === attemptId) : undefined;
    const result = attempt?.status === "submitted";
    const notice = hydrated && <div className="sk-status"><QuestionBankLoading key={loadSequence}
      context={result ? "result" : mode}
      displayName={loadingDisplayName(loadingProfile?.id === user?.id ? loadingProfile?.name : undefined, user?.user_metadata)}
      onCancel={cancelDataset} onRetry={retryDataset} progress={loadProgress} /></div>;
    const catalog = mode === "cert" ? publicQualifications.find(item => item.slug === certParam || encodeURIComponent(item.slug) === certParam || item.code === certParam) : undefined;
    const pending = mode === "home" ? <PageShell><CatalogSkeleton /></PageShell>
      : mode === "cert" ? <PageShell><SubjectSkeleton initialYears={initialYears} practical={practical} papers={catalog?.exams} subjectCount={catalog?.codes.length} signedIn={!!user} social={certParam === "사회복지사-1급" || certParam === encodeURIComponent("사회복지사-1급")} /></PageShell>
      : mode === "exam" ? result
        ? <section className="exam-page exam-redesign bk-result-page"><SiteHeader showOnExam /><ResultSkeleton practice={!attempt.config.examIds.length || attempt.config.certSlug === "사회복지사-1급"} /></section>
        : <ExamSkeleton count={attempt?.questionIds.length} social={attempt?.config.certSlug === "사회복지사-1급"} />
      : <LearningFrame mode={mode} store={store} guest={authReady && !user} />;
    return <>{pending}{notice}</>;
  }
  if (mode === "cert" && initialYears?.length && (dataState === "cancelled" || dataState === "error" || !dataset)) {
    const cancelled = dataState === "cancelled";
    return <PageShell>
      <div className="cbt-load-error" role={cancelled ? "status" : "alert"}>
        <h2>{cancelled ? "데이터 불러오기를 취소했습니다." : "문제 데이터를 불러오지 못했습니다."}</h2>
        <p>수록 연도와 자료 수는 아래에서 확인할 수 있습니다. 문제를 풀려면 다시 시도해 주세요.</p>
        <button type="button" className="button button-primary" onClick={retryDataset}>다시 시도</button>
      </div>
      <ArchivePreview initialYears={initialYears} social={certParam === "사회복지사-1급" || certParam === encodeURIComponent("사회복지사-1급")} />
    </PageShell>;
  }
  if (dataState === "cancelled") return <PageShell><div className="cbt-load-error" role="status"><h1>데이터 불러오기를 취소했습니다.</h1><p>다시 시도하면 문제 데이터를 불러옵니다.</p><button type="button" className="button button-primary" onClick={retryDataset}>다시 시도</button></div></PageShell>;
  if (dataState === "error" || !dataset) return <PageShell><div className="cbt-load-error" role="alert"><h1>문제 데이터를 불러오지 못했습니다.</h1><p>잠시 후 다시 시도해 주세요. 문제가 계속되면 관리자에게 알려 주세요.</p><button type="button" className="button button-primary" onClick={retryDataset}>다시 시도</button></div></PageShell>;
  if (mode === "home") return withStorageNotice(<CbtHome dataset={dataset} store={store} />);
  if (mode === "exam") return withStorageNotice(<ExamScreen key={attemptId} dataset={dataset} store={store} saveStore={saveStore} certParam={certParam} attemptId={attemptId} user={user} />);
  if (mode === "wrong-notes" || mode === "bookmarks" || mode === "history") return withStorageNotice(<LearningScreen mode={mode} dataset={dataset} store={store} saveStore={saveStore} user={user} authReady={authReady} />);
  const cert = findCert(dataset, certParam);
  if (!cert) return <PageShell><EmptyState title="종목을 찾을 수 없습니다." href="/cbt/" action="종목 선택으로" /></PageShell>;
  return withStorageNotice(<CertDetail dataset={dataset} cert={cert} store={store} saveStore={saveStore} user={user} />);
}

// Learning tabs are page state, not a second URL for the same content. Crawlers follow
// server-rendered links, so the tab is carried in the fragment (never sent to the server)
// and a legacy ?tab= link keeps working for people who already have one.
const TAB_VALUES = ["subjects", "mock", "builder", "practical", "records"] as const;
type TabValue = (typeof TAB_VALUES)[number];
function isTabValue(value: string | null | undefined): value is TabValue { return !!value && (TAB_VALUES as readonly string[]).includes(value); }
function readTabState(): TabValue | null {
  const hash = window.location.hash.replace(/^#/, "");
  if (isTabValue(hash)) return hash;
  const legacy = new URLSearchParams(window.location.search).get("tab");
  return isTabValue(legacy) ? legacy : null;
}
function subscribeToLearningLocation(sync: () => void) {
  sync();
  window.addEventListener("hashchange", sync);
  window.addEventListener("popstate", sync);
  return () => {
    window.removeEventListener("hashchange", sync);
    window.removeEventListener("popstate", sync);
  };
}
function writeTabState(value: TabValue | "exams") {
  const url = new URL(window.location.href);
  url.searchParams.delete("tab");
  window.history.replaceState({}, "", `${url.pathname}${url.search}${value === "exams" ? "" : `#${value}`}`);
}

function PageShell({ children }: { children: React.ReactNode }) { return <section className="question-bank-page"><div className="container question-bank-container">{children}</div></section>; }

function CbtHome({ dataset, store }: { dataset: Dataset; store: LocalStore }) {
  // query: 검색창에서 "결과 모두 보기"로 넘어온 검색어 (아래 목록을 거른다)
  const [query, setQuery] = useState(""); const [category, setCategory] = useState("전체"); const [builder, setBuilder] = useState(false);
  const [sort, setSort] = useState<"count" | "name">("count");
  useEffect(() => subscribeToLearningLocation(() => {
    const search = new URLSearchParams(window.location.search);
    setCategory(search.get("cat") || "전체");
    setQuery((search.get("q") || "").trim().slice(0, 80));
    setBuilder(readTabState() === "builder");
  }), []);
  const certs = useMemo(() => qualificationGroups(dataset.certs).map((cert) => ({ ...cert, category: cert.category || certCategory(cert.name) })), [dataset]);
  const categories = useMemo(() => orderCategories(certs.map((cert) => cert.category!)), [certs]);
  const examCount = (cert: (typeof certs)[number]) => cert.examCount ?? dataset.exams.filter((exam) => belongsToQualification(cert, exam.certId)).length;
  const questionCount = (cert: (typeof certs)[number]) => cert.questionCount ?? dataset.questions.filter((question) => belongsToQualification(cert, question.certId)).length;
  const href = (cert: (typeof certs)[number]) => `/cbt/${encodeURIComponent(certSlug(cert))}/${builder ? "#builder" : ""}`;
  const searchItems = useMemo(() => certs.map(cert => ({
    id: cert.id, name: cert.name, href: href(cert), category: cert.category!, questions: questionCount(cert),
    ...searchFields(cert.name, cert.sourceNames, cert.memberIds),
  })), [certs, builder]);
  const word = normalizeWord(query);
  const matchedIds = useMemo(() => new Set(matchItems(searchItems, query).map((item) => item.id)), [searchItems, query]);
  const matching = word ? certs.filter(cert => matchedIds.has(cert.id)) : certs;
  const filtered = category === "전체" ? matching : matching.filter(cert => cert.category === category);
  const groups = categories.map((item) => ({ name: item, certs: filtered.filter((cert) => cert.category === item), total: certs.filter((cert) => cert.category === item).length })).filter((group) => group.certs.length);
  const popular = popularItems(searchItems);
  const [limit,setLimit] = useState(12);
  const priority = ["사회복지사 1급",...popular.map(item=>item.name)];
  const rank=(name:string)=>priority.indexOf(name)<0 ? priority.length : priority.indexOf(name);
  // 전체(검색어 없음): 분류마다 문제 많은 종목만 먼저. 분류를 고르면 그 분류 전부. 검색 결과면 맞는 종목 전부
  const preview = category === "전체" && !word && certs.length > PREVIEW_COUNT;
  const listTop = useRef<HTMLDivElement>(null);
  const chipBar = useRef<HTMLDivElement>(null);
  // 휴대폰에서 분류 칩이 옆으로 넘칠 때, 고른 칩이 보이도록 칩 줄만 가로로 옮긴다 (페이지는 움직이지 않음)
  useEffect(() => {
    const bar = chipBar.current; const chip = bar?.querySelector<HTMLElement>("button.is-active");
    if (bar && chip && bar.scrollWidth > bar.clientWidth) bar.scrollLeft = Math.max(0, chip.offsetLeft - (bar.clientWidth - chip.offsetWidth) / 2);
  }, [category, certs.length]);
  const scrollToList = () => requestAnimationFrame(() => listTop.current?.scrollIntoView({ block: "start" }));
  function chooseCategory(value: string, scroll = false, term = query) {
    setQuery(term);
    setCategory(value);
    const url = new URL(window.location.href);
    if (term) url.searchParams.set("q", term);
    else url.searchParams.delete("q");
    if (value === "전체") url.searchParams.delete("cat");
    else url.searchParams.set("cat", value);
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
    if (scroll) scrollToList();
  }
  const item = (cert: (typeof certs)[number]) => (
    <li key={cert.id}>
      <Link href={href(cert)} className="cbt-dir-item" prefetch={false} title={`기출 시험지 ${examCount(cert).toLocaleString()}개 · 문제 ${questionCount(cert).toLocaleString()}문항`}>
        <i aria-hidden="true"><Image src={qualificationIcon(cert.name)} width={36} height={36} unoptimized alt="" /></i>
        <strong><HighlightQuery text={cert.name} query={query} /></strong>
        <span>자료 {examCount(cert).toLocaleString()}개 · {questionCount(cert).toLocaleString()}문항</span>
        <CbtIcon name="chevron" size={17}/>
      </Link>
    </li>
  );
  const sorted = (list: typeof certs) => sort === "name" ? [...list].sort(byName) : topByQuestions(list, list.length);
  const multi = certs.length > 1;
  const finder = <CbtHomeSearch key={query} items={searchItems} initialQuery={query}
    onClear={() => chooseCategory(category, false, "")}
    onShowAll={value => chooseCategory("전체", true, value)} />;
  const top = preview ? [...certs].sort((a,b)=>rank(a.name)-rank(b.name)||questionCount(b)-questionCount(a)) : [];
  return <PageShell>
    <div className="clean-bank">
    <h2>{builder ? "맞춤 시험지 만들기" : "문제은행"}</h2>
    {finder}
    <div ref={listTop} className="cbt-dir-anchor" id="browse" />
    {multi && <div ref={chipBar} className="study-filters" role="group" aria-label="종목 분류">{["전체", ...categories].map((name) => <button className={category === name ? "is-active" : ""} aria-pressed={category === name} onClick={() => chooseCategory(name, (listTop.current?.getBoundingClientRect().top ?? 0) < 0)} key={name}>{name}<small>{(name === "전체" ? matching.length : matching.filter((cert) => cert.category === name).length).toLocaleString()}</small></button>)}</div>}
    {word && <div className="cbt-dir-query"><span role="status">‘{query.trim()}’ 검색 결과 <b>{filtered.length.toLocaleString()}개</b></span><button type="button" onClick={() => chooseCategory(category, false, "")}>검색 지우기</button></div>}
    {!preview && !word && multi && category !== "전체" && <div className="cbt-dir-sort" role="group" aria-label="정렬"><button type="button" aria-pressed={sort === "count"} onClick={() => setSort("count")}>문제 많은 순</button><button type="button" aria-pressed={sort === "name"} onClick={() => setSort("name")}>가나다순</button></div>}
    {preview ? <section className="cbt-dir-section">
      <h3>종목 {top.length}개</h3>
      <ul className="cbt-dir-list">{top.slice(0,limit).map(item)}</ul>
      {limit<top.length && <button className="show-more" onClick={()=>setLimit(limit+24)}>더 보기 <CbtIcon name="down" size={18}/></button>}
    </section> : groups.length ? groups.map((group) => {
      return <section className="cbt-dir-section" key={group.name}>
        {multi && <div className="cbt-dir-head"><h2>{group.name}<small>{group.certs.length.toLocaleString()}개</small></h2></div>}
        <ul className="cbt-dir-list">{(word ? sortSearchResults(group.certs, word) : sorted(group.certs)).map(item)}</ul>
      </section>;
    }) : <EmptyState title="검색 결과가 없습니다." action="검색 초기화" onAction={() => chooseCategory("전체", false, "")} />}
    </div>
  </PageShell>;
}

function CertDetail({ dataset, cert, store, saveStore, user }: { dataset: Dataset; cert: Cert; store: LocalStore; saveStore: (store: LocalStore) => boolean; user: User | null }) {
  const router = useRouter();
  useEffect(() => { trackAnalyticsEvent("qualification_view", { qualification_slug: certSlug(cert) }, window.location.pathname); }, [cert]);
  const certExams = useMemo(() => dataset.exams.filter((exam) => belongsToQualification(cert, exam.certId)).sort((a, b) => b.year - a.year || b.round.localeCompare(a.round)), [dataset, cert]);
  const subjects = useMemo(() => dataset.subjects.filter((subject) => belongsToQualification(cert, subject.certId)), [dataset, cert]);
  const sourceCerts = dataset.certs.filter((source) => belongsToQualification(cert, source.id));
  const practicePool = useMemo(() => {
    const eligible = dataset.certs.filter(source => belongsToQualification(cert, source.id));
    const current = eligible.filter(source => !isHistoricalTitle(source.name));
    const ids = new Set((current.length ? current : eligible).map(source => source.id));
    return dataset.questions.filter(q => ids.has(q.certId) && q.status === "published");
  }, [cert, dataset]);
  const subjectCollection = "subjectCollection" in cert && Boolean(cert.subjectCollection);
  const currentSources = sourceCerts.filter((source) => !isHistoricalTitle(source.name));
  const [mockSourceId, setMockSourceId] = useState(subjectCollection ? (currentSources[0] || sourceCerts[0])?.id || "" : "current");
  const mockQuestions = dataset.questions.filter((question) => belongsToQualification(cert, question.certId) && (mockSourceId === "all" || (mockSourceId === "current" ? !currentSources.length || currentSources.some((source) => source.id === question.certId) : question.certId === mockSourceId)));
  const examLabel = (exam: Dataset["exams"][number]) => examSelectionLabel(exam, dataset.certs);
  const subjectLabel = (subject: Dataset["subjects"][number]) => {
    const source = sourceCerts.find((item) => item.id === subject.certId);
    const variant = source ? sourceVariantLabel(source) : "";
    return subject.name + (variant && variant !== subject.name ? " · " + variant : "");
  };
  const years = Array.from(new Set(certExams.map((exam) => exam.year))).sort((a, b) => b - a);
  const practical = PRACTICAL_SLUGS.includes(certSlug(cert));
  const [tab, setTabState] = useState<"exams" | TabValue>("exams"); const [year, setYear] = useState(years[0] || 0);
  const [selectedExamId, setSelectedExamId] = useState(certExams[0]?.id || ""); const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]); const [selectedExamIds, setSelectedExamIds] = useState(certExams.filter((exam) => !currentSources.length || currentSources.some((source) => source.id === exam.certId)).map((exam) => exam.id));
  const [startExamId, setStartExamId] = useState(""); const [gradeMode, setGradeMode] = useState<GradeMode>("submit");
  const [count] = useState(60); const [order, setOrder] = useState<"ordered" | "random">("random"); const [target, setTarget] = useState<QuestionTarget>("all"); const [timeLimit, setTimeLimit] = useState<number | null>(60); const [toast, setToast] = useState("");
  const [builderCounts, setBuilderCounts] = useState<Record<string, number>>(() => {
    let selected = 0;
    return Object.fromEntries(subjects.map((subject) => [subject.id, (!currentSources.length || currentSources.some((source) => source.id === subject.certId)) && selected++ < 3 ? 20 : 0]));
  });
  const [showGuide, setShowGuide] = useState(false);
  const [roundMode, setRoundMode] = useState<GradeMode>("instant");
  // 회차 선택은 마지막으로 푼 회차(풀이 중 우선)가 있는 연도에서 연다. 직접 고른 뒤에는 바꾸지 않는다.
  const [pickOpen,setPickOpen] = useState(false);
  const [period,setPeriod] = useState(0);
  const [showYears,setShowYears] = useState(false);
  const roundPicked = useRef(false);
  useEffect(() => {
    if (roundPicked.current) return;
    const ids = new Set(certExams.map((exam) => exam.id));
    const mine = store.attempts.filter((attempt) => attempt.config.examIds.length === 1 && ids.has(attempt.config.examIds[0]));
    if (!mine.length) return;
    const last = [...mine].sort((a, b) => Number(b.status === "in_progress") - Number(a.status === "in_progress") || (b.submittedAt || b.startedAt).localeCompare(a.submittedAt || a.startedAt))[0];
    const exam = certExams.find((item) => item.id === last.config.examIds[0]);
    roundPicked.current = true;
    if (exam) { setYear(exam.year); setSelectedExamId(exam.id); }
  }, [store.attempts, certExams]);
  const [guideOpen, setGuideOpen] = useState(false);
  const displayName = typeof user?.user_metadata?.display_name === "string" ? user.user_metadata.display_name : "수험자";
  useEffect(() => subscribeToLearningLocation(() => {
    const next = readTabState();
    setPickOpen(window.location.hash==="#rounds");
    setTabState(next === "practical" && !practical ? "exams" : next ?? "exams");
  }), [practical]);
  function setTab(value: typeof tab) { setTabState(value); writeTabState(value); }
  function begin(questionIds: string[], examIds: string[], mode: GradeMode, minutes: number | null, exact = false, subjectIds = selectedSubjects, learningMethod: "past" | "mock" | "custom" = "past", label?: string) {
    const ids = exact ? questionIds : order === "random" ? shuffle(questionIds).slice(0, count) : questionIds.slice(0, count);
    if (!ids.length) { setToast("선택한 범위에 출제 가능한 문제가 없습니다."); return; }
    const id = makeId("attempt"); const now = new Date();
    const attempt: LocalAttempt = { id, config: { certId: cert.id, certSlug: certSlug(cert), sourceCertIds: Array.from(new Set(dataset.questions.filter((question) => ids.includes(question.id)).map((question) => question.certId))), examIds, subjectIds, count: ids.length, order: exact ? "ordered" : order, target, gradeMode: mode, timeLimitMinutes: minutes }, questionIds: ids, answers: {}, lockedIds: [], startedAt: now.toISOString(), endAt: minutes ? new Date(now.getTime() + minutes * 60000).toISOString() : null, status: "in_progress" };
    if (!saveStore({ ...store, attempts: [attempt, ...store.attempts] })) { setStartExamId(""); return; }
    writeAttemptMeta(id, { label: label || (learningMethod === "mock" ? "모의시험" : learningMethod === "custom" ? "맞춤 시험지" : undefined) });
    recordLearningTransition({ kind: "start", qualificationSlug: certSlug(cert), method: learningMethod, count: ids.length, localAttemptKey: id, persisted: true });
    router.push(`/cbt/${encodeURIComponent(certSlug(cert))}/exam/${id}/`);
  }
  function beginBuilder() { const scopedSubjects = selectedSubjects.length ? selectedSubjects : subjects.map((subject) => subject.id); const ids = scopedSubjects.flatMap((subjectId) => { const available = pool.filter((question) => question.subjectId === subjectId); const ordered = order === "random" ? shuffle(available) : available.sort((a, b) => a.no - b.no); return ordered.slice(0, Math.max(0, builderCounts[subjectId] || 0)).map((question) => question.id); }); begin(ids, selectedExamIds, gradeMode, timeLimit, true, selectedSubjects, "custom"); }
  function beginExam(examId = startExamId, mode = gradeMode) { const exam = certExams.find((item) => item.id === examId); if (exam) begin(dataset.questions.filter((question) => question.examId === exam.id).sort((a, b) => a.no - b.no).map((question) => question.id), [exam.id], mode, exam.durationMinutes, true, selectedSubjects, "past", `${exam.year}년 ${examLabel(exam)}`); }
  function beginMock() { begin(drawMockExam(mockQuestions, mockPlan), Array.from(new Set(mockQuestions.map((question) => question.examId))), "submit", mockPlan.durationMinutes, true, [], "mock"); }
  const allBuilderQuestions = dataset.questions.filter((question) => belongsToQualification(cert, question.certId) && selectedExamIds.includes(question.examId) && (!selectedSubjects.length || selectedSubjects.includes(question.subjectId)));
  const attempted = new Set(store.attempts.flatMap((attempt) => Object.keys(attempt.answers)));
  const pool = allBuilderQuestions.filter((question) => target === "all" || (target === "unanswered" && !attempted.has(question.id)) || (target === "wrong" && (store.wrongNotes[question.id]?.wrongCount || 0) > 0) || (target === "bookmark" && store.bookmarks.includes(question.id)));
  
  // 실제 시험지처럼 과목별 문항 수를 맞춘다 (고른 자료 범위의 가장 최근 시험지 기준)
  const mockPlan = useMemo(() => planMockExam(mockQuestions, certExams), [mockQuestions, certExams]);
  const mockExam = { id: "__mock__", certId: cert.id, year: new Date().getFullYear(), round: "모의시험", title: `${cert.name} 모의시험`, durationMinutes: mockPlan.durationMinutes, passScore: mockPlan.passScore, questionCount: mockPlan.total };
  const tabPanel = { role: "tabpanel", id: "qb-tabpanel", "aria-labelledby": `qb-tab-${tab}` } as const;
  return <PageShell>
    {/* 종목 이름·회차 수·경로는 서버에서 그린 위쪽 소개(QualificationIntro)에 있어 여기서 다시 보여 주지 않는다 */}
    {tab === "exams" && <DailyPractice key={cert.id} title={cert.name} slug={certSlug(cert)} questions={practicePool} store={store}
      launch={(ids, label) => begin(ids, [], "instant", null, true, [], "custom", label)} />}
    <div id="paper-start" className="paper-controls">
    {tab==="exams" && !pickOpen && <div className="year-index" {...tabPanel}>
      <div className="clean-heading"><h2>연도별 기출문제</h2>
        {certSlug(cert)==="사회복지사-1급" && <select aria-label="교시 선택" value={period} onChange={e=>setPeriod(Number(e.target.value))}>
          <option value={0}>전체 교시</option>{[1,2,3].map(n=><option value={n} key={n}>{n}교시</option>)}</select>}
      </div>
      {(showYears ? years : years.slice(0,6)).map(y=>{
        const entries=certExams.filter(e=>e.year===y);
        const matches=period ? entries.filter(e=>sourceCerts.some(c=>c.id===e.certId&&c.name.includes(period+"교시"))) : entries;
        if(!matches.length) return null;
        return <button key={y} className="year-row" type="button" onClick={()=>{
          roundPicked.current=true;setYear(y);setSelectedExamId(matches[0].id);setPickOpen(true);
          requestAnimationFrame(()=>document.querySelector<HTMLButtonElement>(".bk-opt.is-on")?.focus());
        }}><CbtIcon name="note" size={20}/><strong>{y}년 기출문제</strong><small>{period ? period+"교시" : certSlug(cert)==="사회복지사-1급" && entries.length===3?"1~3교시":entries.length+"개 자료"}</small><b>풀기 <CbtIcon name="chevron" size={16}/></b></button>;
      })}
      {years.length > 6 && <button type="button" className="more-years" aria-expanded={showYears} onClick={()=>setShowYears(value=>!value)}>{showYears?"최근 연도만 보기":"이전 연도 "+(years.length-6)+"개 더 보기"}</button>}
    </div>}
    {tab==="exams" && pickOpen && <button type="button" className="back-years" onClick={()=>{setTab("exams");setPickOpen(false)}}>‹ 연도별 기출문제</button>}
    <div className="paper-modes">
    <div className="question-bank-tabs" role="tablist" aria-label="학습 방식" onKeyDown={(event) => { if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return; event.preventDefault(); const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')); const index = tabs.indexOf(event.target as HTMLButtonElement); const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (index + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length; tabs[next]?.click(); tabs[next]?.focus(); tabs[next]?.scrollIntoView({ block: "nearest", inline: "nearest" }); }}>{([['exams','회차별 기출'],['subjects','단원별'],['mock','모의시험'],['builder','맞춤 시험지'],...(practical ? [['practical','실기']] as const : []),['records','내 기록']] as const).map(([value, label]) => <button type="button" role="tab" id={`qb-tab-${value}`} aria-controls="qb-tabpanel" aria-selected={tab === value} tabIndex={tab === value ? 0 : -1} className={tab === value ? "is-active" : ""} onClick={() => {setPickOpen(value==="exams");setTab(value)}} key={value} aria-label={label}>{value === "exams" || value === "builder" ? <>
      <span className="tab-full">{label}</span><span className="tab-short">{value === "exams" ? "회차별" : "맞춤"}</span>
    </> : label}</button>)}</div>
    </div>
    {tab === "exams" && pickOpen && <RoundPicker tabPanel={tabPanel} exams={certExams} years={years} year={year} setYear={(item) => { roundPicked.current = true; setYear(item); setSelectedExamId(certExams.find((exam) => exam.year === item)?.id || ""); }} selectedId={selectedExamId} setSelectedId={(id) => { roundPicked.current = true; setSelectedExamId(id); }} examLabel={examLabel} store={store} mode={roundMode} setMode={setRoundMode} onStart={(examId) => beginExam(examId, roundMode)} onResume={(attempt) => router.push(`/cbt/${encodeURIComponent(certSlug(cert))}/exam/${attempt.id}/`)} />}
    {tab === "subjects" && <div className="question-bank-grid" {...tabPanel}><section className="question-library-card cbt-subject-card"><CardHead no="02" title="단원 선택" /><div className="cbt-select-all"><button onClick={() => setSelectedSubjects(selectedSubjects.length === subjects.length ? [] : subjects.map((subject) => subject.id))}>{selectedSubjects.length === subjects.length ? "전체 해제" : "전체 선택"}</button><span>{selectedSubjects.length.toLocaleString()}개 선택</span></div><div className="cbt-subject-list">{subjects.map((subject) => { const checked = selectedSubjects.includes(subject.id); const total = dataset.questions.filter((question) => question.subjectId === subject.id).length; return <label className={`cbt-subject-row${checked ? " is-selected" : ""}`} key={subject.id}><CustomCheckbox checked={checked} onChange={() => setSelectedSubjects(checked ? selectedSubjects.filter((id) => id !== subject.id) : [...selectedSubjects, subject.id])} /><strong>{subjectLabel(subject)}</strong><small>{total.toLocaleString()}문항</small></label>; })}</div></section><aside className="question-selection-panel"><span className="eyebrow">단원 연습</span><h2>선택한 단원으로 연습</h2><div className="question-selection-actions"><button className="button button-primary" disabled={!selectedSubjects.length} onClick={() => begin(dataset.questions.filter((question) => selectedSubjects.includes(question.subjectId)).map((question) => question.id), certExams.map((exam) => exam.id), "submit", null)}>시험 시작</button>{!selectedSubjects.length && <small className="cbt-guidance">단원을 1개 이상 선택해 주세요.</small>}</div></aside></div>}
    {tab === "builder" && <div className="question-builder-grid custom-builder" {...tabPanel}><section className="builder-card"><div className="custom-builder-heading"><div><span className="eyebrow">맞춤 출제</span><h2>맞춤 시험지</h2></div><span className="builder-limit-chip">최대 120문항</span></div><fieldset className="cbt-builder-group"><legend>회차 선택</legend><div className="builder-quick"><button type="button" onClick={() => setSelectedExamIds(certExams.map((exam) => exam.id))}>전체</button><button type="button" onClick={() => setSelectedExamIds(certExams.slice(0, 5).map((exam) => exam.id))}>최근 5회</button><button type="button" onClick={() => setSelectedExamIds([])}>해제</button><span>{selectedExamIds.length.toLocaleString()}/{certExams.length.toLocaleString()}회차 선택</span></div><div className="builder-chip-row builder-paper-grid">{certExams.map((exam) => <button type="button" className={selectedExamIds.includes(exam.id) ? "is-active" : ""} aria-pressed={selectedExamIds.includes(exam.id)} onClick={() => setSelectedExamIds(selectedExamIds.includes(exam.id) ? selectedExamIds.filter((id) => id !== exam.id) : [...selectedExamIds, exam.id])} key={exam.id}>{exam.year}년 {examLabel(exam)}</button>)}</div></fieldset><fieldset className="cbt-builder-group"><legend>출제 대상</legend><div className="builder-chip-row">{([['all','전체'],['unanswered','안 푼 문제'],['wrong','틀렸던 문제'],['bookmark','북마크']] as const).map(([value, label]) => <button type="button" className={target === value ? "is-active" : ""} aria-pressed={target === value} onClick={() => setTarget(value)} key={value}>{label}</button>)}</div></fieldset><label className="builder-field-label">문제 순서<select value={order} onChange={(event) => setOrder(event.target.value as typeof order)}><option value="random">섞어서</option><option value="ordered">회차순</option></select></label></section><aside className="builder-summary-card custom-builder-summary"><span className="eyebrow">시험지 구성</span><h2>문항 수와 진행 방식</h2><div className="builder-subject-counts">{subjects.map((subject) => <div className="builder-subject-count" key={subject.id}><div><label htmlFor={`builder-count-${subject.id}`}>{subjectLabel(subject)}</label><small>가용 {dataset.questions.filter((question) => question.subjectId === subject.id).length.toLocaleString()}문항</small></div><QuestionCountInput id={`builder-count-${subject.id}`} label={subjectLabel(subject)} value={builderCounts[subject.id] ?? 0} onChange={(value) => setBuilderCounts((counts) => ({ ...counts, [subject.id]: value }))} /></div>)}</div><div className="builder-total"><span>총 문항 수</span><strong>{Object.values(builderCounts).reduce((sum, value) => sum + value, 0)}문항</strong></div>{Object.values(builderCounts).reduce((sum, value) => sum + value, 0) > 120 && <p className="builder-warning" role="alert">120문항을 넘었습니다. 한 문제씩 학습 모드로 풀어 보세요.</p>}<div className="builder-summary-fields"><label>제한시간<select value={timeLimit === null ? "none" : timeLimit} onChange={(event) => setTimeLimit(event.target.value === "none" ? null : Number(event.target.value))}><option value="60">60분</option><option value="30">30분</option><option value="90">90분</option><option value="none">제한 없음</option></select></label><label>채점 방식<select value={gradeMode} onChange={(event) => setGradeMode(event.target.value as GradeMode)}><option value="submit">제출 후 채점</option><option value="instant">즉시 채점</option></select></label></div><div className="builder-action-row"><button className="button button-primary" disabled={!selectedExamIds.length || !pool.length || Object.values(builderCounts).reduce((sum, value) => sum + value, 0) < 1 || Object.values(builderCounts).reduce((sum, value) => sum + value, 0) > 120} onClick={beginBuilder}>시험지 시작</button>{user && <button className="button button-secondary" onClick={() => { const builderTotal = Object.values(builderCounts).reduce((sum, value) => sum + value, 0); const config = { certId: cert.id, certSlug: certSlug(cert), examIds: selectedExamIds, subjectIds: selectedSubjects, count: builderTotal, order, target, gradeMode, timeLimitMinutes: timeLimit }; saveStore({ ...store, presets: [...store.presets, { name: `${cert.name} 맞춤 시험지`, config }] }); setToast("맞춤 시험지를 저장했습니다."); }}>시험지 저장</button>}</div></aside></div>}
    {tab === "mock" && <div className="mock-exam-layout" {...tabPanel}><section className="mock-exam-card mock-preflight"><h2>{cert.name}</h2><label className="builder-field-label">연습할 자료<select aria-label="모의시험 자료 범위" value={mockSourceId} onChange={(event) => setMockSourceId(event.target.value)}>{!subjectCollection && <><option value="current">{currentSources.length ? "개편 전 표시 없는 자료" : "보유 과거 기출"}</option><option value="all">전체 자료 · 개편 전 기출 포함</option></>}{sourceCerts.map((source) => <option value={source.id} key={source.id}>{sourceVariantLabel(source) || source.name}</option>)}</select></label><strong className="mock-preflight-total">{mockExam.questionCount}문항 · {mockExam.durationMinutes}분</strong><p>100점 만점 · 합격 기준 {mockExam.passScore}점 이상</p><div className="mock-subject-list">{mockPlan.quotas.filter((quota) => quota.count > 0).map((quota) => { const subject = subjects.find((item) => item.id === quota.subjectId); return <div key={quota.subjectId}><span>{subject ? subjectLabel(subject) : "기타"}</span><strong>{quota.count}문항</strong></div>; })}</div>{mockPlan.reference && <p className="mock-reference">{mockPlan.papers > 1 ? `최근 ${mockPlan.papers}회차` : `${mockPlan.reference.year}년 ${mockPlan.reference.round}`} 시험지 과목 구성 기준</p>}<div className="mock-candidate"><span>수험자 <b>{displayName}</b></span></div></section><aside className="mock-exam-start"><h2>모의시험</h2><p className="mock-rights">{CBT_RIGHTS_NOTICE}</p><label className="mock-guide-toggle"><input type="checkbox" checked={showGuide} onChange={(event) => setShowGuide(event.target.checked)} />시험 전 안내 보기</label><button className="button button-primary" disabled={!mockExam.questionCount} onClick={() => showGuide ? setGuideOpen(true) : setStartExamId("__mock__")}>{showGuide ? "안내 보기 →" : "시험 시작"}</button><small>전체 {mockQuestions.length.toLocaleString()}문항에서 과목별 무작위 출제</small></aside></div>}
    {tab === "practical" && practical && <div {...tabPanel}><PracticalTabBySlug slug={certSlug(cert)} /></div>}
    {tab === "records" && <div {...tabPanel}><Records cert={cert} dataset={dataset} store={store} /></div>}
    {sourceCerts.some((source) => isHistoricalTitle(source.name)) && <p className="cbt-guidance">개편 전 기출도 보관되어 있습니다. 과거 문항의 과목·법령·시험 구성은 현재와 다를 수 있습니다.</p>}
    {subjectCollection && <p className="cbt-guidance">과목별 기출을 모은 목록입니다. 직렬이나 선택과목을 추정해 완성된 실전 시험지로 합치지 않습니다.</p>}
    </div>
    {startExamId && <StartModal exam={startExamId === "__mock__" ? mockExam : certExams.find((exam) => exam.id === startExamId)!} gradeMode={gradeMode} setGradeMode={setGradeMode} onClose={() => setStartExamId("")} onStart={startExamId === "__mock__" ? beginMock : () => beginExam()} />}
    {guideOpen && <Modal title="시험 전 안내" onClose={() => setGuideOpen(false)}><MockExamGuide name={displayName} onStart={() => { setGuideOpen(false); setStartExamId("__mock__"); }} /></Modal>}
    <Toast message={toast} onDone={() => setToast("")} />
  </PageShell>;
}

const shortDate = (value?: string) => value ? new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric" }).format(new Date(value)) : "";
function examDate(exam: Dataset["exams"][number]) {
  const value = exam.id.startsWith(exam.certId) ? exam.id.slice(exam.certId.length) : "";
  return /^\d{8}$/.test(value) && Number(value.slice(0, 4)) === exam.year ? `${value.slice(0, 4)}.${value.slice(4, 6)}.${value.slice(6, 8)}` : "";
}
const GRADE_MODES = [["instant", "한 문제씩 채점"], ["submit", "시험처럼 풀기"]] as const;

type ExamItem = Dataset["exams"][number];
function RoundPicker({ tabPanel, exams, years, year, setYear, selectedId, setSelectedId, examLabel, store, mode, setMode, onStart, onResume }: { tabPanel: Record<string, string>; exams: ExamItem[]; years: number[]; year: number; setYear: (year: number) => void; selectedId: string; setSelectedId: (id: string) => void; examLabel: (exam: ExamItem) => string; store: LocalStore; mode: GradeMode; setMode: (mode: GradeMode) => void; onStart: (examId: string) => void; onResume: (attempt: LocalAttempt) => void }) {
  const [expanded, setExpanded] = useState(false);
  const meta = useMemo(() => readAttemptMeta(), [store]);
  const shown = expanded ? years : years.filter((item, index) => index < 6 || item === year);
  const rounds = exams.filter((exam) => exam.year === year);
  const selected = exams.find((exam) => exam.id === selectedId);
  const attemptsOf = (exam: ExamItem) => store.attempts.filter((attempt) => attempt.config.examIds.length === 1 && attempt.config.examIds[0] === exam.id);
  const resumeOf = (exam: ExamItem) => resumableAttempt(attemptsOf(exam));
  const lastOf = (exam: ExamItem) => attemptsOf(exam).filter((attempt) => attempt.status === "submitted").sort((a, b) => (b.submittedAt || "").localeCompare(a.submittedAt || ""))[0];
  const resume = selected ? resumeOf(selected) : undefined;
  const resumeDone = resume ? Object.keys(resume.answers).length : 0;
  const resumeMode = resume?.config.gradeMode;
  useEffect(() => { if (resumeMode) setMode(resumeMode); }, [resume?.id, resumeMode, setMode]);
  // 이어 풀기는 그 풀이의 방식일 때만 — 다른 방식을 고르면 새로 시작한다.
  const active = resume && resumeMode === mode ? resume : undefined;
  const ctaMode = GRADE_MODES.find(([value]) => value === mode)?.[1];
  return <div className="bk-cert" {...tabPanel}>
    <section className="bk-cert-main">
      <h2 className="bk-label">시행 연도</h2>
      <div className="bk-years">{shown.map((item) => <button type="button" className={`bk-yr${item === year ? " is-on" : ""}`} aria-pressed={item === year} onClick={() => setYear(item)} key={item}>{item}</button>)}{years.length > 6 && <button type="button" className="bk-yr is-more" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? "접기" : "더 보기"}</button>}</div>
      <h2 className="bk-label">기출 회차</h2>
      <div className="bk-opts" role="radiogroup" aria-label="기출 회차">{rounds.map((exam) => {
        const open = resumeOf(exam); const last = open ? undefined : lastOf(exam); const done = open ? Object.keys(open.answers).length : 0; const date = examDate(exam);
        return <button type="button" role="radio" aria-checked={exam.id === selectedId} className={`bk-opt${exam.id === selectedId ? " is-on" : ""}`} onClick={() => setSelectedId(exam.id)} key={exam.id}>
          <i className="bk-rad" aria-hidden="true" />
          <span className="bk-opt-main"><b>{examLabel(exam)}</b><small>{date ? `${date} · ` : ""}{exam.questionCount.toLocaleString()}문항</small></span>
          {open ? <span className="bk-opt-side is-blue">풀이 중 {done}/{open.questionIds.length}<i className="bk-mini" aria-hidden="true"><b style={{ width: `${done / Math.max(1, open.questionIds.length) * 100}%` }} /></i></span>
            : last ? <span className="bk-opt-side"><VerdictText meta={meta[last.id]} score={last.score} /><small>{shortDate(last.submittedAt)}</small></span> : null}
        </button>;
      })}</div>
    </section>
    <aside className="bk-cert-side" aria-label="선택한 시험">
      {selected ? <>
        <div className="bk-side-head"><small>선택한 시험</small><h3>{selected.year}년 {examLabel(selected)}</h3><p>{selected.questionCount.toLocaleString()}문항{resume ? ` · ${resumeDone}문제 풀었어요` : ""}</p></div>
        <h2 className="bk-label bk-m">풀이 방식</h2>
        <div className="bk-opts" role="radiogroup" aria-label="풀이 방식">{GRADE_MODES.map(([value, label]) => <button type="button" role="radio" aria-checked={mode === value} className={`bk-opt${mode === value ? " is-on" : ""}`} onClick={() => setMode(value)} key={value}><i className="bk-rad" aria-hidden="true" /><span className="bk-opt-main"><b>{label}</b><small>{value === "instant" ? "답을 고르면 정답과 해설을 바로 확인해요" : `제한 시간 ${selected.durationMinutes.toLocaleString()}분 · 제출 후 채점`}</small></span></button>)}</div>
        <div className="bk-cta">
          <small className="bk-m">{selected.year}년 {examLabel(selected)} · {ctaMode}</small>
          {active ? <>
            <button type="button" className="bk-btn" onClick={() => onResume(active)}>{firstUnanswered(active) + 1}번{resumeDone ? "부터" : ""} 이어 풀기<CbtIcon name="arrow" size={18} /></button>
            <button type="button" className="bk-text-btn" onClick={() => onStart(selected.id)}>처음부터 다시 풀기</button>
          </> : <button type="button" className="bk-btn" onClick={() => onStart(selected.id)}>이 회차 시작하기<CbtIcon name="arrow" size={18} /></button>}
        </div>
      </> : <EmptyState title="회차를 선택해 주세요." />}
    </aside>
  </div>;
}

function QuestionCountInput({ id, label, value, onChange }: { id: string; label: string; value: number; onChange: (value: number) => void }) {
  return <div className="number-stepper">
    <button type="button" disabled={value <= 0} onClick={() => onChange(Math.max(0, value - 1))} aria-label={`${label} 문항 수 줄이기`}>−</button>
    <input id={id} type="number" inputMode="numeric" step="1" min="0" max="120" value={value} onChange={(event) => onChange(Math.min(120, Math.max(0, Number(event.target.value) || 0)))} aria-label={`${label} 문항 수`} />
    <button type="button" disabled={value >= 120} onClick={() => onChange(Math.min(120, value + 1))} aria-label={`${label} 문항 수 늘리기`}>+</button>
  </div>;
}

function StartModal({ exam, gradeMode, setGradeMode, onClose, onStart }: { exam: Dataset["exams"][number]; gradeMode: GradeMode; setGradeMode: (mode: GradeMode) => void; onClose: () => void; onStart: () => void }) { return <Modal title="지금 시험을 시작할까요?" onClose={onClose}><p className="cbt-start-info"><strong>{exam.questionCount.toLocaleString()}문항 · {exam.durationMinutes.toLocaleString()}분</strong><span>시작하면 제한시간이 흐릅니다.</span></p>{exam.id !== "__mock__" && <fieldset className="cbt-mode-options"><legend>채점 방식 선택</legend><label><input type="radio" name="grade-mode" checked={gradeMode === "submit"} onChange={() => setGradeMode("submit")} />한번에 채점</label><label><input type="radio" name="grade-mode" checked={gradeMode === "instant"} onChange={() => setGradeMode("instant")} />즉시 채점</label></fieldset>}<div className="cbt-modal-actions"><button className="button button-ghost" onClick={onClose}>취소</button><button className="button button-primary" onClick={onStart}>시작 확정</button></div></Modal>; }

function ExamScreen({ dataset, store, saveStore, certParam, attemptId, user }: { dataset: Dataset; store: LocalStore; saveStore: (store: LocalStore) => boolean; certParam: string; attemptId: string; user: User | null }) {
  const router = useRouter(); const attempt = store.attempts.find((item) => item.id === attemptId); const cert = findCert(dataset, certParam) || dataset.certs.find((item) => item.id === attempt?.config.certId);
  useEffect(() => { if (attempt?.status === "in_progress" && cert) flushLearningEvents(); }, [attempt?.id, attempt?.status, cert]);
  const byId = useMemo(() => new Map(dataset.questions.map(item => [item.id, item])), [dataset.questions]);
  const questions = useMemo(() => attempt?.questionIds.map(id => byId.get(id)).filter((item): item is Question => !!item) || [], [attempt?.questionIds, byId]);
  const [selected, setSelected] = useState(() => attempt?.status === "in_progress" ? Math.max(0, firstUnanswered(attempt)) : 0);
  const [pageStart, setPageStart] = useState(() => Math.floor(selected / 60) * 60);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null); const [modal, setModal] = useState<ModalName>(null); const [toast, setToast] = useState(""); const [submitting, setSubmitting] = useState(false); const [reportQuestion, setReportQuestion] = useState<Question | null>(null); const [reshuffle, setReshuffle] = useState(false); const [layoutMode, setLayoutMode] = useState<"a" | "b">("a"); const [fontSize, setFontSize] = useState<"base" | "large" | "xlarge">("base"); const [choiceLayout, setChoiceLayout] = useState<"one" | "two" | "focus">("one"); const [sheetOpen, setSheetOpen] = useState(false); const [reviewOpen, setReviewOpen] = useState(false); const finishedIds = useRef(new Set<string>()); const sheetOpener = useRef<HTMLElement | null>(null); const warned = useRef(new Set<number>()); const [sheetFilter, setSheetFilter] = useState<"all" | "unanswered" | "bookmarked">("all"); const question = questions[selected];
  const statsPage = Math.floor(selected / 100);
  const statsQuestions = useMemo(() => questions.slice(statsPage * 100, statsPage * 100 + 100), [questions, statsPage]);
  useEffect(() => { if (!sheetOpen) return; const previous = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = previous; }; }, [sheetOpen]);
  useEffect(() => { if (!sheetOpen) return; const close = (event: KeyboardEvent) => { if (event.key === "Escape") setSheetOpen(false); }; window.addEventListener("keydown", close); return () => window.removeEventListener("keydown", close); }, [sheetOpen]);
  useEffect(() => { if (!sheetOpen) { sheetOpener.current?.focus({ preventScroll: true }); sheetOpener.current = null; return; } const sheet = document.querySelector<HTMLElement>(".cbt-answer-sheet.is-open"); sheet?.querySelector<HTMLElement>(".cbt-answer-close")?.focus(); const trap = (event: KeyboardEvent) => { if (event.key !== "Tab" || !sheet) return; const buttons = Array.from(sheet.querySelectorAll<HTMLButtonElement>('button:not(:disabled):not([tabindex="-1"])')); const first = buttons[0]; const last = buttons.at(-1); if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); } }; window.addEventListener("keydown", trap); return () => window.removeEventListener("keydown", trap); }, [sheetOpen]);
  useEffect(() => { document.body.classList.toggle("cbt-exam-active", attempt?.status === "in_progress"); return () => document.body.classList.remove("cbt-exam-active"); }, [attempt?.status]);
  useEffect(() => { try { const saved = localStorage.getItem("cbt-answer-position"); if (saved === "a" || saved === "b") setLayoutMode(saved); } catch { /* Storage can be disabled. */ } }, []);
  function setAnswerPosition(position: "a" | "b") { setLayoutMode(position); setSheetOpen(false); try { localStorage.setItem("cbt-answer-position", position); } catch { /* Keep the in-memory preference. */ } }
  // Paging through the sheet or the submission review must not change the active question.
  useEffect(() => {
    setPageStart(Math.floor(selected / 60) * 60);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [selected, reviewOpen]);
  useEffect(() => {
    const box = document.querySelector<HTMLElement>('.cbt-answer-scroll');
    if (!box) return;
    const row = box.querySelector<HTMLElement>('.cbt-answer-row.is-current');
    if (!row) { box.scrollTop = 0; return; }
    if (box.scrollHeight <= box.clientHeight) return;
    // 페이지는 건드리지 않고 답안지 목록만 움직인다. 위아래 한 줄 여유 안에 있으면 그대로 둔다.
    const r = row.getBoundingClientRect(), b = box.getBoundingClientRect();
    if (r.top < b.top + r.height || r.bottom > b.bottom - r.height) box.scrollTop += r.top - b.top - (box.clientHeight - r.height) / 2;
  }, [selected, sheetOpen, layoutMode, pageStart, sheetFilter, reviewOpen]);
  useEffect(() => { if (!attempt || attempt.status !== "in_progress") return; const beforeUnload = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ""; }; const back = () => { window.history.pushState({ cbtGuard: true }, "", window.location.href); setModal("exit"); }; window.history.pushState({ cbtGuard: true }, "", window.location.href); window.addEventListener("beforeunload", beforeUnload); window.addEventListener("popstate", back); return () => { window.removeEventListener("beforeunload", beforeUnload); window.removeEventListener("popstate", back); }; }, [attempt?.id, attempt?.status]);
  const finish = useCallback(async () => {
    if (!attempt || attempt.status !== "in_progress" || finishedIds.current.has(attempt.id)) return;
    finishedIds.current.add(attempt.id);
    setSubmitting(true);
    try {
      const session = (await getSupabaseBrowserClient().auth.getSession()).data.session;
      if (user && !session) throw new Error("로그인 정보를 확인할 수 없습니다. 다시 로그인해 주세요.");
      const score = scoreAttempt(attempt, questions);
      let result: { answers: Record<string, number>; submittedAt: string; score: number; alreadySubmitted: boolean };
      if (session) {
        const response = await fetch(`/api/cbt/attempts/${encodeURIComponent(attempt.id)}/submit/`, {
          method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
          body: JSON.stringify({ ...attempt, score }),
        });
        if (!response.ok) throw new Error("결과를 저장하지 못했습니다. 다시 시도해 주세요.");
        result = await response.json();
      } else {
        const saved = readLocalStore().attempts.find((item) => item.id === attempt.id);
        result = saved?.status === "submitted"
          ? { answers: saved.answers, submittedAt: saved.submittedAt || new Date().toISOString(), score: saved.score ?? score, alreadySubmitted: true }
          : { answers: attempt.answers, submittedAt: new Date().toISOString(), score, alreadySubmitted: false };
      }
      const latest = readLocalStore();
      const wrongNotes = { ...latest.wrongNotes };
      if (!latest.attempts.some((item) => item.id === attempt.id && item.status === "submitted")) {
        questions.forEach((item) => { if (attempt.reviewedQuestionIds?.includes(item.id)) return; const correct = isCorrectAnswer(item, result.answers[item.id]); const old = wrongNotes[item.id]; if (!correct) wrongNotes[item.id] = { wrongCount: (old?.wrongCount || 0) + 1, lastWrongAt: result.submittedAt, memo: old?.memo || "", mastered: false }; else if (old) wrongNotes[item.id] = { ...old, mastered: true }; });
      }
      const submitted: LocalAttempt = { ...attempt, answers: result.answers, status: "submitted", submittedAt: result.submittedAt, score: result.score };
      const resultSaved = saveStore({ ...latest, wrongNotes, attempts: latest.attempts.map((item) => item.id === attempt.id ? submitted : item) });
      if (!resultSaved) {
        finishedIds.current.delete(attempt.id);
        setModal(null);
        return;
      }
      if (cert) recordLearningTransition({ kind: "complete", qualificationSlug: certSlug(cert), count: attempt.questionIds.length, localAttemptKey: attempt.id, persisted: true, alreadySubmitted: result.alreadySubmitted });
      recordQuestionResponses(questions, result.answers, attempt.id);
      setModal(null);
    } catch (error) {
      finishedIds.current.delete(attempt.id);
      setModal(null);
      setToast(error instanceof Error ? error.message : "결과를 저장하지 못했습니다.");
    } finally { setSubmitting(false); }
  }, [attempt, questions, saveStore, user]);
  useEffect(() => { if (!attempt?.endAt || attempt.status !== "in_progress") return; const tick = () => { const left = timeLeftSeconds(attempt.endAt); setSecondsLeft(left); if (left === 0) { setSheetOpen(false); setModal("expired"); } else if (left !== null) { const due = [600, 300, 60].filter((mark) => left <= mark && !warned.current.has(mark)); if (due.length) { due.forEach((mark) => warned.current.add(mark)); const mark = Math.min(...due); setToast(mark === 60 ? "종료까지 1분 미만 남았습니다." : `종료까지 ${mark / 60}분 남았습니다.`); } } return left; }; if (tick() === 0) return; const timer = window.setInterval(() => { if (tick() === 0) window.clearInterval(timer); }, 1000); return () => window.clearInterval(timer); }, [attempt?.endAt, attempt?.status]);
  function updateAttempt(next: LocalAttempt) { return saveStore({ ...store, attempts: store.attempts.map((item) => item.id === next.id ? next : item) }); }
  const answerQuestion = useCallback((questionId: string, index: number) => {
    if (!attempt || timeLeftSeconds(attempt.endAt) === 0 || attempt.lockedIds.includes(questionId) || !attempt.questionIds.includes(questionId)) return;
    const answers = attempt.config.gradeMode === "instant" ? { ...attempt.answers, [questionId]: index } : toggleAnswerSelection(attempt.answers, questionId, index);
    const next = { ...attempt, answers, lockedIds: attempt.config.gradeMode === "instant" ? [...attempt.lockedIds, questionId] : attempt.lockedIds };
    const item = questions.find((question) => question.id === questionId);
    let saved: boolean;
    if (attempt.config.gradeMode === "instant" && item) {
      saved = saveStore(recordInstantReview({ ...store, attempts: store.attempts.map((saved) => saved.id === next.id ? next : saved) }, next, item, index));
      recordQuestionResponses([item], { [item.id]: index }, attempt.id);
    } else saved = updateAttempt(next);
    if (saved) setToast(answers[questionId] === undefined ? "선택을 해제했습니다." : "답안을 이 브라우저에 저장했습니다.");
  }, [attempt, store, questions, saveStore]);
  const answer = useCallback((index: number) => { if (question) answerQuestion(question.id, index); }, [answerQuestion, question]);
  const toggleBookmark = useCallback(() => { if (!question) return; const active = store.bookmarks.includes(question.id); if (saveStore({ ...store, bookmarks: active ? store.bookmarks.filter((id) => id !== question.id) : [...store.bookmarks, question.id] })) setToast(active ? "이 브라우저에서 북마크를 해제했습니다." : "✓ 북마크를 이 브라우저에 저장했습니다."); }, [question, saveStore, store]);
  function leave(discard: boolean) { if (!attempt || !cert) return; if (discard) saveStore({ ...store, attempts: store.attempts.filter((item) => item.id !== attempt.id) }); router.replace(`/cbt/${encodeURIComponent(certSlug(cert))}/`); }
  function retry(ids: string[]) { if (!attempt || !cert) return; const id = makeId("attempt"); const now = new Date(); const next: LocalAttempt = { ...attempt, id, config: { ...attempt.config, count: ids.length }, reviewedQuestionIds: [], questionIds: reshuffle ? shuffle(ids) : ids, answers: {}, lockedIds: [], startedAt: now.toISOString(), endAt: attempt.config.timeLimitMinutes ? new Date(now.getTime() + attempt.config.timeLimitMinutes * 60000).toISOString() : null, submittedAt: undefined, score: undefined, status: "in_progress" }; const saved = saveStore({ ...store, attempts: [next, ...store.attempts] }); if (!saved) return; recordLearningTransition({ kind: "start", qualificationSlug: certSlug(cert), method: "retry", count: ids.length, localAttemptKey: id, persisted: saved }); router.replace(`/cbt/${encodeURIComponent(certSlug(cert))}/exam/${id}/`); }
  useEffect(() => { if (!attempt || attempt.status !== "in_progress") return; const keyboard = (event: KeyboardEvent) => { if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.isComposing || modal || sheetOpen || reviewOpen || (event.target as HTMLElement)?.closest('input,textarea,select,[role="radiogroup"],[role="dialog"],dialog')) return; if (/^[1-9]$/.test(event.key) && Number(event.key) <= (question?.choices.length || 0)) answer(Number(event.key) - 1); else if(event.key === "0" && question?.choices.length === 10) answer(9); else if (event.key === "ArrowLeft") setSelected((value) => Math.max(0, value - 1)); else if (event.key === "ArrowRight") setSelected((value) => Math.min(questions.length - 1, value + 1)); else if (event.key.toLowerCase() === "b") toggleBookmark(); }; window.addEventListener("keydown", keyboard); return () => window.removeEventListener("keydown", keyboard); }, [answer, attempt, question?.choices.length, questions.length, toggleBookmark, modal, sheetOpen, reviewOpen]);
  if (!attempt || !cert || !questions.length || !question) return <PageShell><EmptyState title="응시 기록을 찾을 수 없습니다." href="/cbt/" action="종목 선택으로" /></PageShell>;
  if (attempt.status === "submitted") return <ResultScreen guest={!user} displayName={typeof user?.user_metadata?.display_name === "string" ? user.user_metadata.display_name : "수험자"} dataset={dataset} cert={cert} attempt={attempt} questions={questions} reshuffle={reshuffle} setReshuffle={setReshuffle} onRetry={retry} onReport={setReportQuestion} reportQuestion={reportQuestion} onReportClose={() => setReportQuestion(null)} store={store} saveStore={saveStore} toast={toast} setToast={setToast} />;
  const answered = Object.keys(attempt.answers).length;
  const paperExam = attempt.config.examIds.length === 1 ? dataset.exams.find((item) => item.id === attempt.config.examIds[0]) : undefined;
  const paperLabel = paperExam ? `${paperExam.year}년 ${examSelectionLabel(paperExam, dataset.certs)}` : readAttemptMeta()[attempt.id]?.label || `${questions.length.toLocaleString()}문항`;
  const openSheet = (opener: HTMLElement) => {
    setPageStart(Math.floor(selected / 60) * 60);
    setSheetFilter("all");
    if (layoutMode === "b" || window.matchMedia("(max-width: 1023px)").matches) {
      sheetOpener.current = opener;
      setSheetOpen(true);
    } else {
      requestAnimationFrame(() => document.querySelector<HTMLElement>(".cbt-answer-row.is-current button")?.focus());
    }
  };
  const bookmarkedNow = store.bookmarks.includes(question.id);
  const answerOk = isCorrectAnswer(question, attempt.answers[question.id]);
  const selectedAnswer = question ? attempt.answers[question.id] : undefined;
  const expired = secondsLeft === 0 && !!attempt.endAt;
  const locked = question ? attempt.lockedIds.includes(question.id) : false;
  const interimQuestions = questions.filter((item) => attempt.answers[item.id] !== undefined);
  const interimCorrect = interimQuestions.filter((item) => isCorrectAnswer(item, attempt.answers[item.id])).length;
  const bookmarked = questions.filter((item) => store.bookmarks.includes(item.id)).length;
  const displayName = typeof user?.user_metadata?.display_name === "string" ? user.user_metadata.display_name : "수험자";

  const paletteItems = questions.slice(pageStart, pageStart + 60).map((item, offset) => ({ item, index: pageStart + offset }));
  const shownItems = sheetFilter === "all" ? paletteItems : paletteItems.filter(({ item }) => sheetFilter === "unanswered" ? attempt.answers[item.id] === undefined : store.bookmarks.includes(item.id));
  const paletteSections = shownItems.reduce((sections, entry) => {
    const name = dataset.subjects.find((subject) => subject.id === entry.item.subjectId)?.name || "과목 미분류";
    const section = sections.find((item) => item.name === name);
    if (section) section.entries.push(entry); else sections.push({ name, entries: [entry] });
    return sections;
  }, [] as { name: string; entries: typeof paletteItems }[]);
  const filterSheet = (value: typeof sheetFilter, opener: HTMLElement) => { setSheetFilter(sheetFilter === value ? "all" : value); if (window.matchMedia("(max-width: 1023px)").matches) { sheetOpener.current = opener; setSheetOpen(true); } };
  const subjectProgress = dataset.subjects.filter((subject) => questions.some((item) => item.subjectId === subject.id)).map((subject) => {
    const scoped = questions.filter((item) => item.subjectId === subject.id);
    return { name: subject.name, total: scoped.length, done: scoped.filter((item) => attempt.answers[item.id] !== undefined).length };
  });
  const unansweredNumbers = questions.map((item, index) => attempt.answers[item.id] === undefined ? index : -1).filter((index) => index >= 0);
  const bookmarkedNumbers = questions.map((item, index) => store.bookmarks.includes(item.id) ? index : -1).filter((index) => index >= 0);
  const goToQuestion = (index: number) => { setSelected(index); setSheetOpen(false); setReviewOpen(false); };
  const answerSheet = <aside className={`cbt-answer-sheet${sheetOpen ? " is-open" : ""}`} aria-label="답안지" role={sheetOpen ? "dialog" : undefined} aria-modal={sheetOpen || undefined}>
    <div className="cbt-answer-head"><div><h2>답안지</h2><p>현재 구간 {paletteItems.length}문항 · 응답 {paletteItems.filter(({ item }) => attempt.answers[item.id] !== undefined).length}문항</p></div><button type="button" className="cbt-answer-close" onClick={() => setSheetOpen(false)} aria-label="답안지 닫기">×</button></div>
    <div className="bk-sheet-filter" role="group" aria-label="답안지 보기 범위">{([["all", `전체 ${questions.length.toLocaleString()}`], ["unanswered", `안 푼 문제 ${(questions.length - answered).toLocaleString()}`], ["bookmarked", `북마크 ${bookmarked.toLocaleString()}`]] as const).map(([value, label]) => <button type="button" aria-pressed={sheetFilter === value} onClick={() => setSheetFilter(value)} key={value}>{label}</button>)}</div>
    {questions.length > 60 && <div className="cbt-answer-pages"><button type="button" disabled={pageStart === 0} onClick={() => setPageStart(pageStart - 60)}>이전 구간</button><span>{pageStart + 1}–{Math.min(pageStart + 60, questions.length)} / {questions.length.toLocaleString()}</span><button type="button" disabled={pageStart + 60 >= questions.length} onClick={() => setPageStart(pageStart + 60)}>다음 구간</button></div>}
    {sheetFilter !== "all" && <div className="cbt-answer-filter"><span>{sheetFilter === "unanswered" ? "미응답" : "북마크"} {shownItems.length.toLocaleString()}문항만 보는 중</span><button type="button" onClick={() => setSheetFilter("all")}>전체 보기</button></div>}<div className={`cbt-answer-scroll${layoutMode === "b" ? " is-number-only" : ""}`}>{!shownItems.length && <p className="cbt-answer-empty">{sheetFilter === "unanswered" ? "이 구간에 미응답 문항이 없습니다" : "이 구간에 북마크한 문항이 없습니다"}</p>}{paletteSections.map((section) => <section className="cbt-answer-section" key={section.name}><h3>{section.name} <small>응답 {section.entries.filter(({ item }) => attempt.answers[item.id] !== undefined).length}/{section.entries.length}</small></h3>{section.entries.map(({ item, index }) => { const chosen = attempt.answers[item.id]; const current = selected === index; const saved = store.bookmarks.includes(item.id); const graded = attempt.config.gradeMode === "instant" && attempt.lockedIds.includes(item.id); return <div className={`cbt-answer-row${current ? " is-current" : ""}${chosen !== undefined ? " is-answered" : ""}${graded ? isCorrectAnswer(item, chosen) ? " is-correct" : " is-wrong" : ""}`} key={item.id}><button type="button" onClick={() => goToQuestion(index)} aria-label={`${index + 1}번 ${chosen === undefined ? "미응답" : `${chosen + 1}번 보기 선택`}${saved ? ", 북마크" : ""} 문제로 이동`} aria-current={current ? "step" : undefined}>{index + 1}{saved ? " ◇" : ""}{layoutMode === "b" && chosen !== undefined ? ` ${"①②③④⑤⑥⑦⑧⑨⑩"[chosen]}` : ""}</button>{layoutMode === "a" && <AnswerChoices number={index + 1} count={item.choices.length} selected={chosen} disabled={expired || graded} onSelect={(value) => answerQuestion(item.id, value)} />}</div>; })}</section>)}</div>
    <div className="cbt-answer-legend" aria-label="답안지 표시 안내"><span><i className="is-answered" />선택한 답</span><span><i className="is-current" />현재 문제</span>{attempt.config.gradeMode === "instant" && <><span><i className="is-correct" />정답</span><span><i className="is-wrong" />오답</span></>}</div>
    <div className="bk-sheet-foot"><button type="button" onClick={() => { setSheetOpen(false); setModal("interim"); }}>중간 채점</button><button type="button" onClick={() => { setSheetOpen(false); setModal("exit"); }}>나가기</button></div>
  </aside>;
  return <section className="exam-page exam-redesign bk-exam">
    <header className="bk-xbar">
      <button type="button" className="bk-xbar-logo" onClick={() => setModal("exit")} aria-label="CBT MATE 홈으로"><CbtMateLogo /></button>
      <button type="button" className="bk-xbar-back" onClick={() => setModal("exit")} aria-label="시험 나가기"><CbtIcon name="back" size={20} /></button>
      <div className="bk-xbar-id"><strong>{cert.name}</strong><small>{paperLabel}</small></div>
      <div className={`bk-timer${secondsLeft !== null && secondsLeft <= 300 && attempt.endAt ? " is-urgent" : secondsLeft !== null && secondsLeft <= 600 && attempt.endAt ? " is-warning" : ""}`} role="timer" aria-label="남은 시간"><CbtIcon name="clock" size={16} /><strong>{attempt.endAt ? secondsLeft === null ? "확인 중" : formatSeconds(secondsLeft) : "무제한"}</strong></div>
      <ExamViewSettings fontSize={fontSize} choiceLayout={choiceLayout} position={layoutMode} onFontSize={setFontSize} onChoiceLayout={setChoiceLayout} onPosition={setAnswerPosition} />
      <button type="button" className="bk-submit" onClick={() => expired ? setModal("expired") : setReviewOpen(true)}>{expired ? "결과 저장" : "제출"}</button>
      <i className="bk-xbar-progress" role="progressbar" aria-label="응답 진행률" aria-valuenow={answered} aria-valuemin={0} aria-valuemax={questions.length}><b style={{ width: `${answered / questions.length * 100}%` }} /></i>
    </header>
    {expired && <p className="exam-expired-notice" role="alert">제한 시간이 끝났습니다. 답안은 잠겼으며 결과 저장은 확인 후 진행됩니다.</p>}
    {reviewOpen ? <section className="cbt-submit-review"><div className="cbt-review-heading"><span className="eyebrow">제출 전 마지막 확인</span><h1>답안을 점검해 주세요</h1><p>응답 {answered.toLocaleString()}문항 · 미응답 {unansweredNumbers.length.toLocaleString()}문항 · 북마크 {bookmarkedNumbers.length.toLocaleString()}문항</p></div><div className="cbt-review-grid"><div className="cbt-review-card"><h2>과목별 진행</h2>{subjectProgress.map((item) => <div className="cbt-review-progress" key={item.name}><span>{item.name}</span><i role="progressbar" aria-label={`${item.name} 응답`} aria-valuenow={item.done} aria-valuemin={0} aria-valuemax={item.total}><b style={{ width: `${item.total ? item.done / item.total * 100 : 0}%` }} /></i><strong>{item.done}/{item.total}</strong></div>)}<p className="cbt-review-notice">{unansweredNumbers.length ? `미응답 ${unansweredNumbers.length.toLocaleString()}문항을 확인한 뒤 제출하세요.` : "모든 문항에 답했습니다."}</p><div className="cbt-review-actions"><button className="button button-ghost" onClick={() => setReviewOpen(false)}>답안 수정</button><button className="button button-primary" onClick={() => setModal("submit")}>최종 제출</button></div></div><div className="cbt-review-card"><h2>다시 볼 문제</h2>{questions.length > 60 && <div className="cbt-review-range"><button type="button" disabled={pageStart === 0} onClick={() => setPageStart(pageStart - 60)}>이전 구간</button><span>{pageStart + 1}–{Math.min(pageStart + 60, questions.length)}</span><button type="button" disabled={pageStart + 60 >= questions.length} onClick={() => setPageStart(pageStart + 60)}>다음 구간</button></div>}<h3>미응답 {unansweredNumbers.length.toLocaleString()}문항</h3><div className="cbt-review-numbers">{unansweredNumbers.filter((index) => index >= pageStart && index < pageStart + 60).map((index) => <button type="button" onClick={() => goToQuestion(index)} key={index}>{index + 1}</button>)}</div><h3>북마크 {bookmarkedNumbers.length.toLocaleString()}문항</h3><div className="cbt-review-numbers">{bookmarkedNumbers.filter((index) => index >= pageStart && index < pageStart + 60).map((index) => <button type="button" onClick={() => goToQuestion(index)} key={index}>{index + 1} ◇</button>)}</div></div></div></section> : <>
<div className={`cbt-live-layout bk-xlayout is-${layoutMode}${choiceLayout === "focus" ? " is-focus" : ""}`}><div className="cbt-live-main"><article className={`bk-q font-${fontSize} layout-${choiceLayout}`}>
      <div className="bk-qmeta"><b>{selected + 1}번</b>{(() => { const name = dataset.subjects.find((subject) => subject.id === question.subjectId)?.name || ""; return name && !/과목 (구분 없음|미분류)/.test(name) ? <span className="bk-qsub">{name}</span> : null; })()}<QuestionResponseStats question={question} prefetch={statsQuestions} /><span className="bk-qtools"><button type="button" className={`bk-icon-btn${bookmarkedNow ? " is-on" : ""}`} onClick={toggleBookmark} aria-pressed={bookmarkedNow} aria-label="북마크"><CbtIcon name="bookmark" size={20} stroke={1.8} /></button><button type="button" className="bk-icon-btn" onClick={() => setReportQuestion(question)} aria-label="오류 신고"><CbtIcon name="flag" size={20} stroke={1.8} /></button></span></div>
      <div className="bk-stem"><QuestionAnswerInfo question={question} reveal={locked} /><QuestionBody question={question} /></div>
      <div className="bk-choices">{question.choices.map((choice, index) => { const chosen = selectedAnswer === index; const correct = locked && isCorrectAnswer(question, index); const wrong = locked && chosen && !correct; return <button type="button" className={`bk-ch${chosen ? " is-selected" : ""}${correct ? " is-correct" : ""}${wrong ? " is-wrong" : ""}`} aria-pressed={chosen} disabled={locked || expired} onClick={() => answer(index)} key={`${choice.label}-${index}`}><span className="bk-cn">{index + 1}</span><span className="bk-ch-body"><QuestionChoiceContent choice={choice} sourceImage={question.displayMode === "source_image"} /></span>{correct && <span className="bk-tag"><CbtIcon name="check" size={13} stroke={2.6} />{gradingAnswerLabel(question)}</span>}{wrong && <span className="bk-tag"><CbtIcon name="x" size={13} stroke={2.6} />내 답</span>}</button>; })}</div>
      {locked && <section className={`bk-feedback ${answerOk ? "is-ok" : "is-bad"}`} aria-live="polite"><div className="bk-fb-head"><b>{answerOk ? "맞았어요" : "틀렸어요"}</b>{!answerOk && selectedAnswer !== undefined && <span>내 답 {selectedAnswer + 1}번 · {gradingAnswerLabel(question)} {acceptedAnswers(question).map((value) => value + 1).join("·")}번</span>}</div><AiQuestionExplanation question={question} selectedAnswer={selectedAnswer} collapsible={answerOk} onReport={() => setReportQuestion(question)} /></section>}
      <QuestionMemo questionId={question.id} value={store.wrongNotes[question.id]?.memo || ""} guest={!user} onSave={(memo) => saveStore(saveQuestionMemo(locked && selectedAnswer !== undefined ? recordInstantReview(readLocalStore(), attempt, question, selectedAnswer) : readLocalStore(), question, memo))} />
      <nav className="bk-xnav" aria-label="문제 이동"><button type="button" className="bk-xnav-prev" disabled={!selected} onClick={() => setSelected(selected - 1)}><CbtIcon name="back" size={18} />이전</button><button type="button" className="bk-xnav-count" onClick={(event) => openSheet(event.currentTarget)} aria-label={`답안지 보기, ${questions.length.toLocaleString()}문제 중 ${selected + 1}번`}><CbtIcon name="grid" size={18} stroke={1.8} />{selected + 1} / {questions.length.toLocaleString()}</button><span className="bk-xnav-keys">{question.choices.length === 10 ? "1~9·0" : `1–${question.choices.length}`} 보기 · ←→ 이동 · B 북마크</span>{selected === questions.length - 1 ? <button type="button" className="bk-xnav-next" onClick={() => expired ? setModal("expired") : setReviewOpen(true)}>제출<CbtIcon name="chevron" size={18} /></button> : <button type="button" className="bk-xnav-next" onClick={() => setSelected(selected + 1)}>다음<CbtIcon name="chevron" size={18} /></button>}</nav>
    </article>
      {layoutMode === "b" && <section className="cbt-number-strip" aria-label="가로 번호 스트립"><div><h2>이웃 문제</h2><span>현재 {selected + 1}/{questions.length.toLocaleString()}</span></div><nav>{questions.slice(Math.max(0, selected - 5), Math.min(questions.length, Math.max(0, selected - 5) + 10)).map((item) => { const index = questions.indexOf(item); return <button type="button" className={`${attempt.answers[item.id] !== undefined ? "is-answered" : ""}${index === selected ? " is-current" : ""}${store.bookmarks.includes(item.id) ? " is-bookmarked" : ""}`} onClick={() => setSelected(index)} aria-current={index === selected ? "step" : undefined} key={item.id}>{index + 1}{store.bookmarks.includes(item.id) ? "◇" : ""}</button>; })}</nav><div className="cbt-number-strip-footer"><span>전체 {questions.length.toLocaleString()} · 남은 {(questions.length - answered).toLocaleString()} · 북마크 {bookmarked.toLocaleString()}</span><button type="button" onClick={(event) => openSheet(event.currentTarget)}>전체 번호 보기 →</button></div></section>}
    </div>{answerSheet}</div>
    </>}
    {sheetOpen && <button type="button" className="cbt-answer-backdrop" onClick={() => setSheetOpen(false)} aria-label="답안지 닫기" />}
    {modal === "menu" && <Modal title="문제 목록" onClose={() => setModal(null)} initialFocus><div className="cbt-menu-actions"><button className="button button-primary" autoFocus onClick={() => setModal(null)}>계속 풀기</button><button className="button button-ghost" onClick={() => setModal("interim")}>중간 채점</button><button className="button button-ghost" onClick={() => setModal("exit")}>목록으로 나가기</button></div></Modal>}
    {modal === "interim" && <Modal title="중간 채점 결과" onClose={() => setModal(null)}><div className="cbt-interim-summary"><strong>{interimQuestions.length ? Math.round(interimCorrect / interimQuestions.length * 100) : 0}%</strong><span>정답률</span><span>푼 문제 {interimQuestions.length.toLocaleString()}개</span><span>안 푼 문제 {(questions.length - interimQuestions.length).toLocaleString()}개</span></div><div className="result-grid">{questions.slice(pageStart, pageStart + 60).map((item, offset) => { const index = pageStart + offset; return <div className={`result-q${attempt.answers[item.id] === undefined ? "" : isCorrectAnswer(item, attempt.answers[item.id]) ? " is-correct" : " is-wrong"}`} key={item.id}><b>{index + 1}</b><span>{attempt.answers[item.id] === undefined ? "-" : isCorrectAnswer(item, attempt.answers[item.id]) ? "O" : "X"}</span></div>; })}</div><div className="cbt-modal-actions"><button className="button button-primary" onClick={() => setModal(null)}>계속 풀기</button></div></Modal>}
    {modal === "exit" && <Modal title="시험을 나갈까요?" onClose={() => setModal(null)}><p>답안은 선택할 때마다 자동 저장됩니다.</p><div className="cbt-menu-actions"><button className="button button-primary" autoFocus onClick={() => leave(false)}>저장하고 나가기</button><button className="button button-ghost" onClick={() => leave(true)}>저장하지 않고 나가기</button><button className="button button-ghost" onClick={() => setModal(null)}>계속 풀기</button></div></Modal>}
    {modal === "submit" && <Modal title="답안을 제출할까요?" onClose={() => setModal(null)} initialFocus><p>안 푼 문제 <strong>{(questions.length - answered).toLocaleString()}개</strong>가 있습니다. 제출하면 시험이 종료됩니다.</p><div className="cbt-modal-actions"><button className="button button-ghost" disabled={submitting} onClick={() => setModal(null)}>계속 풀기</button><button className="button button-primary" disabled={submitting} onClick={finish}>{submitting ? "저장 중…" : "제출하고 채점"}</button></div></Modal>}
    {modal === "expired" && <Modal title="제한 시간이 끝났습니다" onClose={() => setModal(null)} initialFocus><p>답안은 더 수정할 수 없습니다. 결과를 저장하고 확인할까요? 안 푼 문제 {(questions.length - answered).toLocaleString()}개도 오답으로 채점됩니다.</p><div className="cbt-modal-actions"><button className="button button-ghost" disabled={submitting} onClick={() => setModal(null)}>나중에 결정</button><button className="button button-primary" disabled={submitting} onClick={finish}>{submitting ? "저장 중…" : "결과 저장하고 보기"}</button></div></Modal>}
    {reportQuestion && <ReportModal question={reportQuestion} attemptId={attempt.id} store={store} saveStore={saveStore} onClose={() => setReportQuestion(null)} onDone={() => { setReportQuestion(null); setToast("오류 신고를 접수했습니다."); }} />}<Toast message={toast} onDone={() => setToast("")} />
  </section>;
}

function ResultScreen({ guest, displayName, dataset, cert, attempt, questions, reshuffle, setReshuffle, onRetry, onReport, reportQuestion, onReportClose, store, saveStore, toast, setToast }: { guest: boolean; displayName: string; dataset: Dataset; cert: Cert; attempt: LocalAttempt; questions: Question[]; reshuffle: boolean; setReshuffle: (value: boolean) => void; onRetry: (ids: string[]) => void; onReport: (question: Question) => void; reportQuestion: Question | null; onReportClose: () => void; store: LocalStore; saveStore: (store: LocalStore) => boolean; toast: string; setToast: (message: string) => void }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  useEffect(() => { flushLearningEvents(); }, [attempt.id]);
  useEffect(() => { document.title = "시험 결과 | CBT MATE"; window.scrollTo({ top: 0 }); }, []);
  const groups = useMemo(() => reviewGroups(questions, attempt.answers), [questions, attempt.answers]);
  const unanswered = groups.unanswered.length;
  const correct = questions.length - groups.wrong.length - unanswered;
  const score = attempt.score ?? (questions.length ? Math.round(correct / questions.length * 100) : 0);
  const timedOut = !!attempt.endAt && !!attempt.submittedAt && new Date(attempt.submittedAt).getTime() >= new Date(attempt.endAt).getTime();
  const wrongIds = groups.wrong.map(index => questions[index].id);
  const skippedIds = groups.unanswered.map(index => questions[index].id);
  const retryIds = wrongIds.length ? wrongIds : skippedIds;
  const retryLabel = wrongIds.length || !unanswered ? "틀린 문제" : "안 푼 문제";
  const exam = dataset.exams.find((item) => attempt.config.examIds.includes(item.id));
  const spent = Math.max(0, Math.round((new Date(attempt.submittedAt || Date.now()).getTime() - new Date(attempt.startedAt).getTime()) / 60000));
  const subjectStats = dataset.subjects.filter((subject) => questions.some((question) => question.subjectId === subject.id)).map((subject) => {
    const scoped = questions.filter((question) => question.subjectId === subject.id);
    const right = scoped.filter((question) => isCorrectAnswer(question, attempt.answers[question.id])).length;
    return { name: subject.name, total: scoped.length, right, score: right / scoped.length * 100 };
  });
  const selected = questions[selectedIndex];
  const [gridFilter, setGridFilter] = useState<"all" | "wrong" | "unanswered">("all");
  const verdict = judgeAttempt(cert.name, subjectStats, score, exam?.passScore || 60);
  // Short sets have no whole exam. A social worker paper also covers only one of the three subjects.
  const practiceOnly = !attempt.config.examIds.length || certSlug(cert) === "사회복지사-1급";
  const bySubject = !practiceOnly && verdict.rule.kind === "subject";
  const cutoffs = practiceOnly ? [] : verdict.failedSubjects;
  const paperLabel = exam && attempt.config.examIds.length === 1 ? `${exam.year}년 ${examSelectionLabel(exam, dataset.certs)}` : readAttemptMeta()[attempt.id]?.label;
  const verdictKind = practiceOnly ? undefined : verdict.passed ? "pass" : cutoffs.length ? "cutoff" : "fail";
  useEffect(() => { writeAttemptMeta(attempt.id, { label: paperLabel, verdict: verdictKind, cutoffCount: cutoffs.length, score: practiceOnly ? score : verdict.score }); }, [attempt.id, paperLabel, verdictKind, cutoffs.length, verdict.score, practiceOnly, score]);
  const subjectWord = (item: { name: string; score: number }) => `${item.name} ${formatScore(Math.round(item.score))}점`;
  const reason = bySubject
    ? cutoffs.length
      ? <>평균 <b>{formatScore(verdict.score)}점</b>{verdict.score >= 60 ? "으로 60점은 넘었지만, " : "으로 60점보다 낮고, "}<em>{cutoffs.map(subjectWord).join(", ")}</em>{cutoffs.length > 1 ? "이 모두" : "이"} 과락 기준 40점보다 낮아요</>
      : verdict.passed ? <>모든 과목이 40점 이상이고, 평균 <b>{formatScore(verdict.score)}점</b>으로 합격 기준 60점을 넘었어요</> : <>모든 과목이 40점을 넘었지만, 평균 <b>{formatScore(verdict.score)}점</b>으로 60점보다 낮아요</>
    : verdict.passed ? <><b>{verdict.score}점</b>으로 합격 기준 {verdict.rule.kind === "total" ? verdict.rule.pass : 60}점을 넘었어요</> : <><b>{verdict.score}점</b>으로 합격 기준 {verdict.rule.kind === "total" ? verdict.rule.pass : 60}점보다 {(verdict.rule.kind === "total" ? verdict.rule.pass : 60) - verdict.score}점 낮아요</>;
  const ruleText = practiceOnly ? "연습 점수는 이 문제 세트의 정답률입니다." : bySubject ? "과목마다 40점 이상, 평균 60점 이상이면 합격이에요" : `${verdict.rule.kind === "total" ? verdict.rule.pass : 60}점 이상이면 합격이에요`;
  // Paginate matching questions only. Keep the original numbers for the answer detail.
  const visibleIndices = groups[gridFilter];
  const resultStart = Math.floor(Math.max(0, visibleIndices.indexOf(selectedIndex)) / 60) * 60;
  function chooseFilter(value: typeof gridFilter, fromStart = false) {
    const indices = groups[value];
    if (!indices.length) return;
    setGridFilter(value);
    if (fromStart || !indices.includes(selectedIndex)) setSelectedIndex(indices[0]);
  }
  function showWrongExplanation() {
    chooseFilter(wrongIds.length ? "wrong" : "unanswered", true);
    document.getElementById("cbt-result-review")?.scrollIntoView({ block: "start" });
  }
  return <section className="exam-page exam-redesign bk-result-page"><SiteHeader showOnExam /><div className="result-page bk-result">
    <p className="bk-rmeta">{cert.name}{paperLabel ? ` · ${paperLabel}` : ""} · {attempt.config.gradeMode === "instant" ? "한 문제씩 채점" : "시험처럼 풀기"} · {shortDate(attempt.submittedAt)}</p>
    {timedOut && <p className="cbt-result-timeout" role="status">시간 종료 · 저장된 답안으로 채점했어요</p>}
    {practiceOnly ? <section className="bk-practice-result">
      <h1>연습 결과 · {score}점</h1>
      <p>{questions.length}문제 중 {questions.filter(q=>isCorrectAnswer(q,attempt.answers[q.id])).length}문제 정답 · 연습 정답률로는 실제 합격 여부를 판단할 수 없습니다.</p>
      <ResultCard title={cert.name} score={score} total={questions.length} />
      {certSlug(cert)==="사회복지사-1급"&&<Link href="/cbt/사회복지사-1급/#study-tools">세 과목 합격점수 계산하기</Link>}
    </section> : <section className={`bk-verdict ${verdict.passed ? "is-pass" : "is-fail"}`} aria-labelledby="bk-verdict-word">
      <div className="bk-vhead">
        <div className="bk-vscore"><small>{bySubject ? "평균 점수" : "점수"}</small><p><b>{formatScore(verdict.score)}</b><span>점</span></p></div>
        <h1 id="bk-verdict-word" className="bk-vword"><span className="bk-m" aria-hidden="true"><CbtIcon name={verdict.passed ? "check" : "info"} size={14} stroke={2.2} /></span>{verdict.passed ? "합격" : "불합격"}</h1>
        {cutoffs.length > 0 && <span className="bk-pill is-bad bk-pc">과락 {cutoffs.length}과목</span>}
      </div>
      <p className={`bk-vwhy${cutoffs.length ? " bk-pc" : ""}`}>{reason}</p>
      {cutoffs.length > 0 && <div className="bk-vcut bk-m"><CbtIcon name="down" size={16} stroke={2.2} /><div><b>{cutoffs[0].name} · {formatScore(Math.round(cutoffs[0].score))}점{cutoffs.length > 1 ? ` 외 ${cutoffs.length - 1}과목` : ""}</b><p>과락 기준 40점보다 {formatScore(Math.round((40 - cutoffs[0].score) * 10) / 10)}점 낮아요</p></div></div>}
    </section>}
    <dl className="bk-stats">
      <div className="bk-pc"><dt>{bySubject ? "평균" : "점수"}</dt><dd>{formatScore(practiceOnly ? score : verdict.score)}점</dd></div>
      <div><dt>맞힌 문제</dt><dd>{correct} / {questions.length}</dd></div>
      <div><dt>안 푼 문제</dt><dd>{unanswered}문제</dd></div>
      <div><dt>걸린 시간</dt><dd>{spent}분</dd></div>
    </dl>
    <div className="bk-ractions">
      <button type="button" className="bk-btn" disabled={!retryIds.length} onClick={showWrongExplanation}>{retryLabel} 해설 보기<CbtIcon name="arrow" size={18} /></button>
      <button type="button" className="bk-btn-line" disabled={!retryIds.length} onClick={() => onRetry(retryIds)}><CbtIcon name="redo" size={18} />{retryLabel}만 다시 풀기</button>
    </div>
    <div className="bk-rmore"><Link href="/cbt/wrong-notes/">오답노트 보기</Link><GuideReviewLink slug={certSlug(cert)} name={cert.name} />{wrongIds.length > 0 && unanswered > 0 && <button type="button" onClick={() => onRetry(skippedIds)}>안 푼 문제만 풀기</button>}<button type="button" onClick={() => onRetry(attempt.questionIds)}>전체 다시 풀기</button><Link href={`/cbt/${encodeURIComponent(certSlug(cert))}/`}>종목으로 돌아가기</Link><label className="cbt-reshuffle"><CustomCheckbox checked={reshuffle} onChange={() => setReshuffle(!reshuffle)} />다시 풀 때 순서 섞기</label></div>
    <Reminder slug={certSlug(cert)} title={cert.name} />
    {subjectStats.length > 1 && <section className="bk-subj-sec" aria-labelledby="bk-subj-title">
      <h2 id="bk-subj-title">과목별 점수</h2><p>{ruleText}</p>
      <table className={`bk-subj${bySubject ? " has-verdict" : ""}`}>
        <thead><tr><th scope="col">과목</th><th scope="col" className="bk-pc">맞은 문제</th><th scope="col" className="bk-m"><span className="sr-only">점수 막대</span></th><th scope="col">점수</th>{bySubject && <th scope="col" className="bk-pc">판정</th>}</tr></thead>
        <tbody>{subjectStats.map((item) => { const cut = bySubject && item.score < 40; return <tr className={cut ? "is-cut" : ""} key={item.name}>
          <th scope="row">{item.name}</th>
          <td className="bk-pc">{item.right} / {item.total}</td>
          <td className="bk-m"><span className="bk-sbar" role="img" aria-label={`${Math.round(item.score)}점`}><b style={{ width: `${item.score}%` }} />{bySubject && <i />}</span></td>
          <td className="bk-snum">{formatScore(Math.round(item.score))}점</td>
          {bySubject && <td className="bk-pc"><span className={`bk-pill ${cut ? "is-bad" : "is-ok"}`}>{cut ? "과락" : "통과"}</span></td>}
        </tr>; })}</tbody>
        {bySubject && <tfoot><tr><th scope="row">평균</th><td className="bk-pc" /><td className="bk-m" /><td className="bk-snum">{formatScore(verdict.score)}점</td><td className="bk-pc"><span className={`bk-pill ${verdict.passed ? "is-ok" : "is-bad"}`}>{verdict.passed ? "합격" : "불합격"}</span></td></tr></tfoot>}
      </table>
    </section>}
    <section className="result-review bk-review" id="cbt-result-review"><h2>문항별 결과</h2><p>번호를 누르면 문제와 해설을 볼 수 있어요. 틀린 문제는 오답노트에 자동 저장돼요</p>
      <div className="bk-chips" role="group" aria-label="문항 보기 범위">
        {([["all", "전체", questions.length], ["wrong", "틀린 문제", wrongIds.length], ["unanswered", "안 푼 문제", unanswered]] as const).map(([value, label, count]) =>
          <button type="button" key={value} disabled={!count} aria-pressed={gridFilter === value} onClick={() => chooseFilter(value)}>{label} {count}</button>)}
      </div>
      {visibleIndices.length > 60 && <div className="cbt-result-range">
        <button type="button" disabled={resultStart === 0} onClick={() => setSelectedIndex(visibleIndices[resultStart - 60])}>이전 구간</button>
        <strong>{resultStart + 1}–{Math.min(resultStart + 60, visibleIndices.length)} / {visibleIndices.length}</strong>
        <button type="button" disabled={resultStart + 60 >= visibleIndices.length} onClick={() => setSelectedIndex(visibleIndices[resultStart + 60])}>다음 구간</button>
      </div>}
      <div className="result-number-grid" aria-label="문항별 결과">{visibleIndices.slice(resultStart, resultStart + 60).map(index => {
        const question = questions[index];
        const status = attempt.answers[question.id] === undefined ? "미응답" : isCorrectAnswer(question, attempt.answers[question.id]) ? "정답" : "오답";
        return <button type="button" className={`result-number is-${status === "정답" ? "correct" : status === "오답" ? "wrong" : "unanswered"}`} aria-label={`${index + 1}번 ${status} 상세 보기`} aria-pressed={selectedIndex === index} onClick={() => setSelectedIndex(index)} key={question.id}><b>{index + 1}</b><span aria-hidden="true">{status === "정답" ? <CbtIcon name="check" size={14} stroke={2.6} /> : status === "오답" ? <CbtIcon name="x" size={14} stroke={2.6} /> : "–"}</span></button>;
      })}</div>
      {selected && <article className="result-detail"><div className="result-detail-head"><strong>{selectedIndex + 1}번 · {attempt.answers[selected.id] === undefined ? "미응답" : isCorrectAnswer(selected, attempt.answers[selected.id]) ? "정답" : "오답"}</strong><button className="cbt-report-link" onClick={() => onReport(selected)}>오류 신고</button></div><QuestionAnswerInfo question={selected} /><QuestionBody question={selected} heading="h3" /><ol className="result-choice-list">{selected.choices.map((choice, index) => <li className={`${isCorrectAnswer(selected, index) ? "is-correct" : ""}${index === attempt.answers[selected.id] && !isCorrectAnswer(selected, index) ? " is-wrong" : ""}`} key={`${choice.label}-${index}`}><div className="result-choice-heading"><b className="choice-number">{index + 1}</b>{isCorrectAnswer(selected, index) && <b className="result-choice-badge">{gradingAnswerLabel(selected)}</b>}{index === attempt.answers[selected.id] && !isCorrectAnswer(selected, index) && <b className="result-choice-badge">내 답</b>}</div><QuestionChoiceContent choice={choice} sourceImage={selected.displayMode === "source_image"} /></li>)}</ol><div className="result-explanation"><strong>해설</strong><AiQuestionExplanation question={selected} selectedAnswer={attempt.answers[selected.id]} onReport={() => onReport(selected)} /></div>{<QuestionMemo questionId={selected.id} value={store.wrongNotes[selected.id]?.memo || ""} guest={guest} onSave={(memo) => saveStore(saveQuestionMemo(readLocalStore(), selected, memo))} />}</article>}
    </section><p className="cbt-rights-footer">{CBT_RIGHTS_NOTICE}</p></div>{reportQuestion && <ReportModal question={reportQuestion} attemptId={attempt.id} store={store} saveStore={saveStore} onClose={onReportClose} onDone={() => { onReportClose(); setToast("오류 신고를 접수했습니다."); }} />}<Toast message={toast} onDone={() => setToast("")} /></section>;
}

// A grouped exam's representative ID may belong to a different period.
// Prefer the actual paper or drawn sources without rewriting old records.
function historyMatches(attempt: LocalAttempt, dataset: Dataset, certId: string) {
  if (attempt.status !== "submitted") return false;
  if (certId === "all") return true;
  const { examIds, sourceCertIds } = attempt.config;
  const paper = examIds.length === 1 ? dataset.exams.find(exam => exam.id === examIds[0]) : undefined;
  if (paper) return paper.certId === certId;
  return sourceCertIds?.length ? sourceCertIds.includes(certId) : attempt.config.certId === certId;
}

// Keep the title, tabs and local shortcuts in their actual grid while server data arrives.
function LearningFrame({ mode, store, guest, dataset, children }: {
  mode: "history" | "wrong-notes" | "bookmarks"; store: LocalStore; guest: boolean; dataset?: Dataset; children?: React.ReactNode;
}) {
  // 비회원 기록은 이 브라우저(localStorage)에만 있다. 서버로 보내거나 기기를 식별하지 않고 그대로 보여 준다.
  const guestNote = !guest ? null : <div className="cbt-guest-note" role="note"><p>이 기록은 <b>이 브라우저에만</b> 저장돼요. 로그인하면 다른 기기에서도 이어서 볼 수 있어요</p><Link href={`/account/login/?next=${encodeURIComponent(`/cbt/${mode}/`)}`}>로그인</Link></div>;

  const recTabs = [["history", "학습 기록"], ["wrong-notes", "오답노트"], ["bookmarks", "북마크"]] as const;
  return <PageShell><div className="bk-rec">
    <div className="bk-rec-head"><h1>{mode === "history" ? "내 학습" : mode === "bookmarks" ? "북마크" : "오답노트"}</h1>
      <nav className="bk-rec-tabs" aria-label="내 학습">{recTabs.map(([key, label]) => <Link href={`/cbt/${key}/`} aria-current={key === mode ? "page" : undefined} key={key}>{label}</Link>)}</nav>
    </div>
    {mode==="history" && <><ResumeExam inHistory/><ReturnStudy/>{hasMyStudy(store) && <details className="history-more" inert={!dataset}><summary>이어 풀기 · 최근 학습</summary>{dataset && <CbtMyStudy dataset={dataset} store={store} finder={<Link href="/cbt/">다른 시험 찾기</Link>}/> }</details>}</>}
    {mode==="bookmarks" && <SavedQualifications/>}
    {guestNote}
    {children ?? <RecordsSkeleton mode={mode} count={mode === "bookmarks" ? store.bookmarks.length
      : mode === "history" ? store.attempts.filter(item => item.status === "submitted").length
      : Object.values(store.wrongNotes).filter(note => note.wrongCount > 0).length} />}
  </div></PageShell>;
}

function LearningScreen({ mode, dataset, store, saveStore, user, authReady }: { mode: "wrong-notes" | "bookmarks" | "history"; dataset: Dataset; store: LocalStore; saveStore: (store: LocalStore) => boolean; user: User | null; authReady: boolean }) {
  const router = useRouter();
  const [certId, setCertId] = useState("all");
  const [subjectId, setSubjectId] = useState("all");
  const [period, setPeriod] = useState("all");
  const [sort, setSort] = useState("recent");
  const [selectedNotes, setSelectedNotes] = useState<string[]>([]);
  const [expandedNotes, setExpandedNotes] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [editingMemoId, setEditingMemoId] = useState<string | null>(null);
  const [explanationQuestion, setExplanationQuestion] = useState<Question | null>(null);
  const [deletingQuestionId, setDeletingQuestionId] = useState<string | null>(null);
  const attemptMeta = useMemo(() => readAttemptMeta(), [store]);
  const attempts = useMemo(() => mode === "history" ? store.attempts.filter(attempt => historyMatches(attempt, dataset, certId)) : [], [mode, store.attempts, dataset, certId]);
  const history = useMemo(() => historySummary(dataset.questions, attempts), [dataset.questions, attempts]);
  if (!authReady) return <LearningFrame mode={mode} store={store} guest={false} />;

  const cutoff = period === "all" ? 0 : Date.now() - Number(period) * 86400000;
  const filterQuestion = (question: Question) => (certId === "all" || question.certId === certId) && (subjectId === "all" || question.subjectId === subjectId);
  const wrongQuestions = mode !== "wrong-notes" ? [] : dataset.questions.filter((question) => (store.wrongNotes[question.id]?.wrongCount || 0) > 0 && filterQuestion(question) && (!cutoff || new Date(store.wrongNotes[question.id].lastWrongAt).getTime() >= cutoff)).sort((a, b) => (sort === "frequent" ? store.wrongNotes[b.id].wrongCount - store.wrongNotes[a.id].wrongCount : 0) || new Date(store.wrongNotes[b.id].lastWrongAt).getTime() - new Date(store.wrongNotes[a.id].lastWrongAt).getTime());
  const bookmarkIds = new Set(mode === "bookmarks" ? store.bookmarks : []);
  const bookmarkQuestions = bookmarkIds.size ? dataset.questions.filter((question) => bookmarkIds.has(question.id) && filterQuestion(question)) : [];
  const hasBookmarks = bookmarkIds.size > 0 && (bookmarkQuestions.length > 0 || dataset.questions.some((question) => bookmarkIds.has(question.id)));
  const bookmarkBatch = bookmarkQuestions.filter((question) => question.certId === bookmarkQuestions[0]?.certId);
  const groups = mode === "history" ? qualificationGroups(dataset.certs) : [];
  const pageCount = Math.max(1, Math.ceil(wrongQuestions.length / 20));
  const currentPage = Math.min(page, pageCount);
  const visibleWrongQuestions = wrongQuestions.slice((currentPage - 1) * 20, currentPage * 20);
  const batchCertId = visibleWrongQuestions.find((question) => !selectedNotes.length || selectedNotes.includes(question.id))?.certId;
  const retryBatch = visibleWrongQuestions.filter((question) => question.certId === batchCertId && (!selectedNotes.length || selectedNotes.includes(question.id)));
  const batchCert = dataset.certs.find((cert) => cert.id === batchCertId);
  const resetPage = () => { setPage(1); setSelectedNotes([]); };

  function retry(questionIds: string[]) {
    const first = dataset.questions.find((question) => question.id === questionIds[0]);
    const cert = dataset.certs.find((item) => item.id === first?.certId);
    if (!first || !cert) return;
    const scopedIds = questionIds.filter((id) => dataset.questions.some((question) => question.id === id && question.certId === cert.id));
    const id = makeId("attempt");
    const attempt: LocalAttempt = {
      id,
      config: { certId: cert.id, certSlug: certSlug(cert), examIds: Array.from(new Set(scopedIds.map((qid) => dataset.questions.find((question) => question.id === qid)?.examId).filter(Boolean) as string[])), subjectIds: [], count: scopedIds.length, order: "ordered", target: mode === "bookmarks" ? "bookmark" : "wrong", gradeMode: "submit", timeLimitMinutes: null },
      questionIds: scopedIds, answers: {}, lockedIds: [], startedAt: new Date().toISOString(), endAt: null, status: "in_progress",
    };
    const saved = saveStore({ ...store, attempts: [attempt, ...store.attempts] });
    if (!saved) return;
    recordLearningTransition({ kind: "start", qualificationSlug: certSlug(cert), method: "retry", count: scopedIds.length, localAttemptKey: id, persisted: saved });
    router.push(`/cbt/${encodeURIComponent(certSlug(cert))}/exam/${id}/`);
  }

  return <LearningFrame mode={mode} store={store} guest={!user} dataset={dataset}>
    {(mode !== "bookmarks" || hasBookmarks) && <div className="cbt-learning-filters" aria-label="학습 필터">
      <select aria-label="종목 필터" value={certId} onChange={(event) => { setCertId(event.target.value); setSubjectId("all"); resetPage(); }}><option value="all">전체 종목</option>{dataset.certs.map((cert) => <option value={cert.id} key={cert.id}>{cert.name}</option>)}</select>
      {mode !== "history" && <select aria-label="단원 필터" value={subjectId} onChange={(event) => { setSubjectId(event.target.value); resetPage(); }}><option value="all">전체 단원</option>{dataset.subjects.filter((subject) => certId === "all" || subject.certId === certId).map((subject) => <option value={subject.id} key={subject.id}>{subject.name}</option>)}</select>}
      {mode === "wrong-notes" && <select aria-label="기간 필터" value={period} onChange={(event) => { setPeriod(event.target.value); resetPage(); }}><option value="all">전체 기간</option><option value="7">최근 7일</option><option value="30">최근 30일</option><option value="90">최근 90일</option></select>}
      {mode === "wrong-notes" && <select aria-label="오답 정렬" value={sort} onChange={(event) => { setSort(event.target.value); resetPage(); }}><option value="recent">최근 틀린 순</option><option value="frequent">많이 틀린 순</option></select>}
    </div>}
    {mode === "wrong-notes" && (wrongQuestions.length ? <section className="records-card">
      <div className="cbt-section-head"><h2>오답노트 <small>{wrongQuestions.length.toLocaleString()}문항</small></h2><button className="button button-primary" disabled={!retryBatch.length} onClick={() => retry(retryBatch.map((question) => question.id))}>{selectedNotes.length ? "선택한" : "이 목록"} {retryBatch.length}문항 풀기</button></div>
      <p className="cbt-list-range" aria-live="polite">{wrongQuestions.length.toLocaleString()}문항 중 {(currentPage - 1) * 20 + 1}~{Math.min(currentPage * 20, wrongQuestions.length)}번 표시 · 현재 페이지 문항을 다시 풉니다{batchCert ? ` (${batchCert.name})` : ""} {batchCert && <GuideReviewLink slug={certSlug(batchCert)} name={batchCert.name} />}</p>
      {visibleWrongQuestions.map((question) => { const note = store.wrongNotes[question.id]; const expanded = expandedNotes.includes(question.id); return <article className="cbt-learning-row cbt-wrong-row" key={question.id}>
        <label className="cbt-note-select"><input type="checkbox" aria-label={`${question.no}번 문제 선택`} checked={selectedNotes.includes(question.id)} onChange={(event) => setSelectedNotes(event.target.checked ? [...selectedNotes, question.id] : selectedNotes.filter((id) => id !== question.id))} /></label>
        <div className="cbt-note-content"><div className="cbt-note-meta"><small>{dataset.certs.find((cert) => cert.id === question.certId)?.name} · {dataset.subjects.find((subject) => subject.id === question.subjectId)?.name}</small><span className={`cbt-wrong-count${note.wrongCount >= 2 ? " is-repeated" : ""}`}>{note.wrongCount.toLocaleString()}회 틀림</span></div><strong className={expanded ? "" : "cbt-note-clamp"}>{question.no}. {question.stem}</strong><div className="cbt-note-foot"><span>최근 {displayDate(note.lastWrongAt)} {note.mastered ? "· 복습 완료" : ""}</span><button type="button" aria-expanded={expanded} onClick={() => setExpandedNotes(expanded ? expandedNotes.filter((id) => id !== question.id) : [...expandedNotes, question.id])}>{expanded ? "접기" : "펼치기"}</button></div></div>
        <div className="cbt-row-controls"><div className="cbt-row-actions"><button type="button" className="cbt-note-retry" onClick={() => retry([question.id])}>다시 풀기</button><button type="button" className="cbt-note-explanation" onClick={() => setExplanationQuestion(question)}>해설</button><details className="cbt-note-menu"><summary aria-label={`${question.no}번 문제 더 보기`}>⋯</summary><div><button type="button" aria-expanded={editingMemoId === question.id} onClick={(event) => { setEditingMemoId(editingMemoId === question.id ? null : question.id); event.currentTarget.closest("details")?.removeAttribute("open"); }}>{note.memo ? "메모 수정" : "메모"}</button><button type="button" onClick={(event) => { setDeletingQuestionId(question.id); event.currentTarget.closest("details")?.removeAttribute("open"); }}>삭제</button></div></details></div>{editingMemoId === question.id && <textarea aria-label={`${question.no}번 오답 메모`} rows={3} placeholder="오답 원인을 적어 보세요." value={note.memo} onChange={(event) => saveStore({ ...store, wrongNotes: { ...store.wrongNotes, [question.id]: { ...note, memo: event.target.value } } })} />}</div>
      </article>; })}
      {pageCount > 1 && <nav className="cbt-pagination" aria-label="오답노트 페이지"><button className="button button-ghost" disabled={currentPage === 1} onClick={() => { setPage(currentPage - 1); setSelectedNotes([]); }}>이전</button><span aria-live="polite">{currentPage} / {pageCount}</span><button className="button button-ghost" disabled={currentPage === pageCount} onClick={() => { setPage(currentPage + 1); setSelectedNotes([]); }}>다음</button></nav>}
    </section> : <EmptyState title="조건에 맞는 오답이 없습니다." href="/cbt/" action="문제 풀기" />)}
    {mode === "bookmarks" && (bookmarkQuestions.length ? <section className="records-card"><div className="cbt-section-head"><h2>저장한 문제</h2><button className="button button-primary" onClick={() => retry(bookmarkBatch.map((question) => question.id))}>{dataset.certs.find((cert) => cert.id === bookmarkQuestions[0].certId)?.name} {bookmarkBatch.length}문항 다시 풀기</button></div>{bookmarkQuestions.map((question) => <article className="cbt-learning-row" key={question.id}><div><small>{dataset.certs.find((cert) => cert.id === question.certId)?.name}</small><strong>{question.no}. {question.stem}</strong></div><button className="button button-ghost" onClick={() => saveStore({ ...store, bookmarks: store.bookmarks.filter((id) => id !== question.id) })}>북마크 해제</button></article>)}</section> : hasBookmarks ? <EmptyState title="조건에 맞는 북마크가 없습니다." action="필터 초기화" onAction={() => { setCertId("all"); setSubjectId("all"); }} /> : <EmptyState title="저장한 북마크가 없습니다." href="/cbt/" action="문제 풀기" />)}
    {mode === "history" && (attempts.length ? <div className="records-grid"><section className="records-card"><h2>응시 이력</h2>{attempts.map((attempt) => {
      const { examIds, certId: savedId, certSlug: savedSlug } = attempt.config;
      const exam = examIds.length === 1 ? dataset.exams.find(item => item.id === examIds[0]) : undefined;
      const source = exam?.certId ?? history.byId.get(attempt.questionIds[0])?.certId;
      const cert = groups.find(item => item.memberIds.includes(source || savedId))
        ?? groups.find(item => item.memberIds.includes(savedId) || item.slug === savedSlug);
      return <div className="record-row" key={attempt.id}><span>{cert?.name || "이전 모의고사"}<small>{exam ? `${exam.year}년 ${examSelectionLabel(exam, dataset.certs)}` : "모의고사"} · {displayDate(attempt.submittedAt)}</small></span><span className="bk-rec-verdict"><VerdictText meta={attemptMeta[attempt.id]} score={attempt.score} /></span>{cert ? <Link className="button button-ghost" href={`/cbt/${encodeURIComponent(certSlug(cert))}/exam/${attempt.id}/`}>결과 보기</Link> : <span className="record-unavailable">결과 확인 불가</span>}</div>; })}</section><section className="records-card"><h2>종목별 단원 정답률</h2>{dataset.subjects.map((subject) => { const rate = history.rates.get(subject.id); if (rate === undefined) return null; const cert = dataset.certs.find((item) => item.id === subject.certId); return <div className="cbt-rate-row" key={subject.id}><span>{cert?.name} · {subject.name}</span><i role="img" aria-label={`정답률 ${rate}%`}><b style={{ width: `${rate}%`, minWidth: rate ? 8 : 0 }} /></i><strong>{rate}%</strong></div>; })}</section></div> : <EmptyState title="응시 기록이 없습니다." href="/cbt/" action="종목 선택" />)}
    {explanationQuestion && <Modal title={`${explanationQuestion.no}번 해설`} onClose={() => setExplanationQuestion(null)}><QuestionAnswerInfo question={explanationQuestion} /><AiQuestionExplanation question={explanationQuestion} selectedAnswer={store.attempts.slice().reverse().find((attempt) => attempt.answers[explanationQuestion.id] !== undefined && !isCorrectAnswer(explanationQuestion, attempt.answers[explanationQuestion.id]))?.answers[explanationQuestion.id]} /><QuestionMemo questionId={explanationQuestion.id} value={store.wrongNotes[explanationQuestion.id]?.memo || ""} guest={!user} onSave={(memo) => saveStore(saveQuestionMemo(readLocalStore(), explanationQuestion, memo))} /><div className="cbt-modal-actions"><button className="button button-primary" onClick={() => setExplanationQuestion(null)}>닫기</button></div></Modal>}
    {deletingQuestionId && <Modal title="오답노트에서 삭제할까요?" onClose={() => setDeletingQuestionId(null)}><p>삭제한 문제는 다시 틀리면 오답노트에 저장됩니다.</p><div className="cbt-modal-actions"><button className="button button-ghost" onClick={() => setDeletingQuestionId(null)}>취소</button><button className="button button-primary" onClick={() => { const next = { ...store.wrongNotes }; delete next[deletingQuestionId]; saveStore({ ...store, wrongNotes: next }); setDeletingQuestionId(null); }}>삭제</button></div></Modal>}
  </LearningFrame>;
}

function Records({ cert, dataset, store }: { cert: Cert; dataset: Dataset; store: LocalStore }) { const attempts = store.attempts.filter((attempt) => belongsToQualification(cert, attempt.config.certId)); return attempts.length ? <section className="records-card"><h2>내 기록</h2>{attempts.map((attempt) => { const exam = dataset.exams.find((item) => attempt.config.examIds.length === 1 && attempt.config.examIds[0] === item.id); return <div className="record-row" key={attempt.id}><span>{exam ? `${exam.year}년 ${exam.round}` : "모의고사"}<small>{displayDate(attempt.submittedAt || attempt.startedAt)}</small></span><strong>{attempt.status === "submitted" ? `${attempt.score ?? 0}점` : attempt.endAt && timeLeftSeconds(attempt.endAt) === 0 ? "시간 종료" : "진행 중"}</strong><Link className="button button-ghost" href={`/cbt/${encodeURIComponent(certSlug(cert))}/exam/${attempt.id}/`}>{attempt.status === "submitted" ? "결과 보기" : attempt.endAt && timeLeftSeconds(attempt.endAt) === 0 ? "결과 저장" : "이어서 풀기"}</Link></div>; })}</section> : <EmptyState title="아직 학습 기록이 없습니다." />; }
function CardHead({ no, title, desc }: { no: string; title: string; desc?: string }) { return <div className="question-card-head"><span>{no}</span><div><strong>{title}</strong>{desc && <p>{desc}</p>}</div></div>; }
function CustomCheckbox({ checked, onChange, disabled = false }: { checked: boolean; onChange: () => void; disabled?: boolean }) { return <span className="cbt-checkbox"><input type="checkbox" checked={checked} onChange={onChange} disabled={disabled} /><span aria-hidden="true">{checked && <svg viewBox="0 0 16 16"><path d="m3 8 3 3 7-7" /></svg>}</span></span>; }
function Modal({ title, children, onClose, initialFocus = false }: { title: string; children: React.ReactNode; onClose: () => void; initialFocus?: boolean }) { const ref = useRef<HTMLDialogElement>(null); useEffect(() => { const dialog = ref.current; if (!dialog) return; if (!dialog.open) dialog.showModal(); if (initialFocus) dialog.querySelector<HTMLElement>(".cbt-modal-actions .button, .cbt-menu-actions .button")?.focus(); }, [initialFocus]); return <dialog className="cbt-modal" aria-labelledby="cbt-modal-title" ref={ref} onClose={onClose}><div className="cbt-modal-head"><h2 id="cbt-modal-title">{title}</h2><button onClick={() => ref.current?.close()} aria-label="닫기">×</button></div>{children}</dialog>; }
function EmptyState({ title, body, href, action, onAction }: { title: string; body?: string; href?: string; action?: string; onAction?: () => void }) { return <div className="question-empty cbt-empty"><strong>{title}</strong>{body && <p>{body}</p>}{href && action ? <Link className="button button-primary" href={href}>{action}</Link> : onAction && action ? <button onClick={onAction}>{action}</button> : null}</div>; }
function Toast({ message, onDone }: { message: string; onDone: () => void }) { const done = useRef(onDone); useEffect(() => { done.current = onDone; }, [onDone]); useEffect(() => { if (!message) return; const timer = window.setTimeout(() => done.current(), 1500); return () => window.clearTimeout(timer); }, [message]); return message ? <div className="cbt-toast" role="status">{message}</div> : null; }
function ReportModal({ question, attemptId, store, saveStore, onClose, onDone }: { question: Question; attemptId: string; store: LocalStore; saveStore: (store: LocalStore) => void; onClose: () => void; onDone: () => void }) {
  const [kind, setKind] = useState<IssueReport["kind"]>("wrong_answer"); const [memo, setMemo] = useState("");
  const [busy, setBusy] = useState(false); const [error, setError] = useState("");
  async function submit() {
    setBusy(true); setError("");
    const report: IssueReport = { id: makeId("report"), questionId: question.id, qualificationCode: question.certId, attemptId, kind, memo, createdAt: new Date().toISOString(), status: "open" };
    try { await submitIssueReport(report); saveStore({ ...store, issueReports: [report, ...store.issueReports] }); onDone(); }
    catch { setError("신고를 접수하지 못했습니다. 다시 시도해 주세요."); }
    finally { setBusy(false); }
  }
  return <Modal title="문제 오류 신고" onClose={onClose}><div className="builder-fields"><label>오류 유형<select disabled={busy} value={kind} onChange={(event) => setKind(event.target.value as IssueReport["kind"])}><option value="wrong_answer">잘못된 정답</option><option value="broken_image">이미지 깨짐</option><option value="missing_choice">보기 누락</option><option value="other">기타</option></select></label><label>메모<textarea maxLength={4000} disabled={busy} rows={4} value={memo} onChange={(event) => setMemo(event.target.value)} placeholder="확인할 내용을 적어 주세요." /></label></div>{error && <p role="alert">{error}</p>}<div className="cbt-modal-actions"><button className="button button-ghost" disabled={busy} onClick={onClose}>취소</button><button className="button button-primary" disabled={busy} onClick={() => void submit()}>{busy ? "접수 중…" : "신고 접수"}</button></div></Modal>;
}
