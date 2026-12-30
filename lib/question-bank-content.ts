import type { Cert, Dataset, Exam, LocalStore, Question, Subject } from "./question-bank";
import { createContentRequest, readContentJson, watchContentRequest, notifyLoadProgress, type ContentRequest, type LoadOptions } from "./question-bank-download";
import { groupSourceIdsForAttempt, resolveQualificationGroup } from "./question-bank-groups";

export type CatalogEntry = { code: string; title: string; bundle: string; sha256: string; questions: number; exams: number; images: number; uncompressedBytes?: number };
export type ContentCatalog = { schemaVersion: string; releaseId: string; totals: { questions: number; qualifications: number }; qualifications: CatalogEntry[] };
type Bundle = { schemaVersion: string; releaseId: string; qualification: { code: string }; exams: Exam[]; subjects: Subject[]; questions: Question[] };

export function contentBase() { return (process.env.NEXT_PUBLIC_QUESTION_BANK_CONTENT_URL || "").trim().replace(/\/+$/, ""); }
const bundles = new Map<string, ContentRequest<Dataset>>();
let catalogCache: { expires: number; value: ContentRequest<ContentCatalog> } | undefined;

async function fetchContent(url: string, cache: RequestCache, signal?: AbortSignal) {
  try { return await fetch(url, { cache, signal }); }
  catch (error) {
    // One retry for a transient transport failure only; HTTP/access errors are
    // left to the normal error UI, and the existing dataset is never replaced by samples.
    if (!(error instanceof TypeError) || signal?.aborted) throw error;
    await new Promise((resolve) => setTimeout(resolve, 500));
    signal?.throwIfAborted();
    return fetch(url, { cache, signal });
  }
}

export async function loadContentCatalog(options: LoadOptions = {}): Promise<ContentCatalog> {
  options.signal?.throwIfAborted();
  if (catalogCache && catalogCache.expires > Date.now() && !catalogCache.value.controller.signal.aborted) return watchContentRequest(catalogCache.value, options);
  const value = createContentRequest(async (requestOptions) => {
    const url = `${contentBase()}/catalog.json`;
    const response = await fetchContent(url, "no-store", requestOptions.signal);
    if (!response.ok) throw new Error(`question_bank_catalog_${response.status}`);
    const catalog = await readContentJson<ContentCatalog>(response, requestOptions);
    if (catalog.schemaVersion !== "passmate.question-bank.catalog.v1" || !Array.isArray(catalog.qualifications)) throw new Error("question_bank_catalog_invalid");
    return catalog;
  });
  catalogCache = { expires: Date.now() + 60_000, value };
  void value.promise.catch(() => { if (catalogCache?.value === value) catalogCache = undefined; });
  return watchContentRequest(value, options);
}

export async function loadContentBundle(catalog: ContentCatalog, code: string, options: LoadOptions = {}): Promise<Dataset> {
  options.signal?.throwIfAborted();
  const entry = catalog.qualifications.find((item) => item.code === code);
  if (!entry || !/^bundles\/[a-z0-9-]+\.json\.gz$/i.test(entry.bundle)) throw new Error("question_bank_qualification_missing");
  const key = `${contentBase()}:${catalog.releaseId}:${entry.sha256}`;
  const cached = bundles.get(key);
  if (cached && !cached.controller.signal.aborted) { bundles.delete(key); bundles.set(key, cached); return watchContentRequest(cached, options); }
  const value = createContentRequest(async (requestOptions) => {
    // The catalog stays fresh; a changed digest selects a distinct HTTP cache
    // entry. Legacy metadata retains origin revalidation until it has a digest.
    const version = /^[a-f0-9]{64}$/i.test(entry.sha256) ? entry.sha256.toLowerCase() : null;
    const directUrl = `${contentBase()}/${entry.bundle}${version ? `?v=${version}` : ""}`;
    const browserHost = typeof window !== "undefined" && window.location.protocol === "https:" ? window.location.hostname : "";
    const useSiteEdge = version && contentBase() === "https://content.mypassmate.com" && (browserHost === "www.mypassmate.com" || browserHost === "mypassmate.com" || /^passmate-store-[a-z0-9-]+\.vercel\.app$/i.test(browserHost));
    const url = useSiteEdge ? `/question-bank-content/${entry.bundle}?v=${version}` : directUrl;
    const readBundle = async (requestUrl: string, cache: RequestCache) => {
      const response = await fetchContent(requestUrl, cache, requestOptions.signal);
      if (!response.ok) throw new Error(`question_bank_bundle_${response.status}`);
      let data: Bundle;
      try { data = await readContentJson<Bundle>(response, { ...requestOptions, totalBytes: entry.uncompressedBytes }); }
      catch (error) { if ((error as Error)?.name === "SyntaxError") throw new Error("question_bank_bundle_invalid"); throw error; }
      if (!data || data.schemaVersion !== "passmate.question-bank.bundle.v1" || data.releaseId !== catalog.releaseId || data.qualification?.code !== code || data.questions?.length !== entry.questions || data.exams?.length !== entry.exams) throw new Error("question_bank_bundle_invalid");
      return data;
    };
    let bundle: Bundle;
    try { bundle = await readBundle(url, version ? "default" : "no-cache"); }
    catch (error) {
      if (!version || requestOptions.signal?.aborted || !/^question_bank_bundle_(invalid|404|5\d\d)$/.test((error as Error)?.message || "")) throw error;
      // A release swap can leave a stale/error response under an old digest.
      // One fresh query bypasses both browser and shared caches after rollback;
      // keep the retry inside this coalesced request, never bypass access errors.
      const nonce = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      bundle = await readBundle(`${directUrl}&_retry=${nonce}`, "no-store");
    }
    const imageUrl = (image: string) => {
      if (!/^images\/[a-f0-9]{2}\/[a-f0-9]{64}\.[a-z0-9]+$/i.test(image)) throw new Error("question_bank_image_invalid");
      return `${contentBase()}/${image}`;
    };
    return { certs: [{ id: code, name: entry.title, questionCount: entry.questions, examCount: entry.exams }], subjects: bundle.subjects, exams: bundle.exams, questions: bundle.questions.map((question) => ({ ...question, status: "published" as const,
      images: question.images.map(imageUrl), choices: (question.choices || []).map((choice) => ({ ...choice,
        ...(choice.images ? { images: choice.images.map(imageUrl) } : {}) })) })) };
  });
  bundles.set(key, value);
  if (bundles.size > 4) bundles.delete(bundles.keys().next().value!);
  void value.promise.catch(() => { if (bundles.get(key) === value) bundles.delete(key); });
  return watchContentRequest(value, options);
}

type Sources = Pick<LocalStore, "attempts" | "questionCerts"> & { ids?: Set<string> };
type LearningSources = Sources & { ids: Set<string> };

// A read plan only. Never replace the saved store with a view-specific selection.
export function learningSources(mode: string, store: LocalStore): LearningSources | undefined {
  if (mode !== "history" && mode !== "bookmarks" && mode !== "wrong-notes") return;
  const submitted = mode === "history" ? store.attempts.filter(a => a.status === "submitted") : [];
  const ids = new Set(mode === "history" ? submitted.flatMap(a => a.questionIds)
    : mode === "bookmarks" ? store.bookmarks
    : Object.keys(store.wrongNotes).filter(id => store.wrongNotes[id].wrongCount > 0));
  const mapped = store.questionCerts || {};
  const questionCerts = Object.fromEntries(Object.entries(mapped).filter(([id]) => ids.has(id)));
  // Older saves may lack per-question source codes. Retain the original discovery
  // order for their papers, including historical and multi-session qualifications.
  const attempts = mode === "history" ? submitted
    : store.attempts.filter(a => a.questionIds.some(id => ids.has(id)));
  if (mode !== "history") {
    // Very old notes can be missing both a mapping and their original attempt.
    // The question may still be in a bundle known from another saved item.
    const missing = new Set([...ids].filter(id => !questionCerts[id] && /^[a-f0-9]{20}$/.test(id)));
    for (const attempt of attempts) for (const id of attempt.questionIds) missing.delete(id);
    if (missing.size) return { attempts: store.attempts, questionCerts: mapped, ids };
  }
  return { attempts, questionCerts, ids };
}

export async function loadContentDataset(mode: string, certParam: string, attemptId: string, store: Sources, options: LoadOptions = {}): Promise<Dataset> {
  notifyLoadProgress(options.onProgress, { stage: "catalog" });
  const catalog = await loadContentCatalog(options);
  const certs: Cert[] = catalog.qualifications.map((entry) => ({ id: entry.code, name: entry.title, questionCount: entry.questions, examCount: entry.exams }));
  const selected = mode === "cert" ? resolveQualificationGroup(certs, certParam) : undefined;
  const codes = new Set<string>();
  if (selected && mode === "cert") selected.memberIds.forEach((code) => codes.add(code));
  if (mode === "exam") { const attempt = store.attempts.find((item) => item.id === attemptId); if (attempt) groupSourceIdsForAttempt(certs, attempt.config).forEach((code) => codes.add(code)); }
  if (["history", "bookmarks", "wrong-notes"].includes(mode)) {
    store.attempts.forEach((attempt) => groupSourceIdsForAttempt(certs, attempt.config).forEach((code) => codes.add(code)));
    Object.values(store.questionCerts || {}).forEach((code) => codes.add(code));
  }
  const dataset: Dataset = { certs, subjects: [], exams: [], questions: [], totalQuestions: catalog.totals.questions };
  const known = new Set(certs.map(cert => cert.id));
  const ordered = [...codes].filter(code => known.has(code));
  // Bound concurrent reads and decoding. Commit in source order, even if a later
  // file arrives first. No partial dataset is returned on errors or cancellation.
  const ids = store.ids;
  const batchSize = 3;
  for (let i = 0; i < ordered.length; i += batchSize) {
    options.signal?.throwIfAborted();
    notifyLoadProgress(options.onProgress, { stage: "bundle" });
    const part = ordered.slice(i, i + batchSize);
    const loaded = await Promise.all(part.map(code => loadContentBundle(catalog, code,
      part.length === 1 ? options : { signal: options.signal })));
    options.signal?.throwIfAborted();
    for (const bundle of loaded) {
      dataset.subjects.push(...bundle.subjects);
      dataset.exams.push(...bundle.exams);
      for (const question of bundle.questions) if (!ids || ids.has(question.id)) dataset.questions.push(question);
    }
  }
  return dataset;
}
