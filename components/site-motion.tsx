"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * 사이트 전체의 스크롤·클릭 반응 (화면에 그리는 것은 '맨 위로' 버튼 하나).
 * - 스크롤: 머리말에 그림자, 화면 아래에 있던 카드·섹션이 들어올 때 살짝 떠오름
 * - 클릭: 버튼·칩·카드를 누른 자리에서 물결이 퍼짐
 * 내용은 처음부터 보이는 상태가 기본이다. 첫 화면에 이미 보이는 요소는 움직이지 않고,
 * 동작 줄이기 설정이면 아무 효과도 넣지 않는다.
 */
const REVEAL = [
  ".cbt-cert-card", ".learning-quick-grid a", ".practical-hub__grid a",
  ".question-library-card", ".question-selection-panel", ".mock-exam-card", ".mock-exam-start", ".builder-card",
  ".records-card", ".ptab-block", ".ptab-chooser", ".cbt-section-head", ".practical-hub__group > h2",
  ".account-card", ".learning-guide-page > section", ".home-section",
].join(",");
const RIPPLE = [
  ".button", ".cbt-chip-list button", "[role=tab]", ".cbt-cert-card", ".learning-quick-grid a",
  ".practical-hub__grid a", ".service-switcher a", ".question-bank-tabs button", ".cbt-category-tabs button",
].join(",");

export function SiteMotion() {
  const pathname = usePathname();
  const [showTop, setShowTop] = useState(false);

  // 스크롤: 머리말 그림자 + 맨 위로 버튼
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (y > 8) document.documentElement.dataset.scrolled = ""; else delete document.documentElement.dataset.scrolled;
      setShowTop(y > window.innerHeight * 1.5);
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); if (frame) window.cancelAnimationFrame(frame); };
  }, []);

  // 화면 아래 요소가 들어올 때 떠오르기 (탭을 바꿔 새로 그려진 요소도 포함)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    // React가 그린 요소의 class·style은 건드리지 않는다(하이드레이션 불일치 방지). 애니메이션 API로만 움직인다
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver((entries) => {
      // 한 번에 들어온 요소들은 위→아래, 왼쪽→오른쪽 순서로 조금씩 늦게
      const batch = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => (a.boundingClientRect.top - b.boundingClientRect.top) || (a.boundingClientRect.left - b.boundingClientRect.left));
      batch.forEach((entry, order) => {
        const el = entry.target as HTMLElement;
        io.unobserve(el);
        el.animate(
          [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }],
          { duration: 520, delay: Math.min(order, 6) * 35, easing: "cubic-bezier(.16, 1, .3, 1)", fill: "backwards" },
        );
      });
    }, { rootMargin: "0px 0px -2% 0px", threshold: 0 });
    const scan = (root: ParentNode) => {
      const fold = window.innerHeight;
      root.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (el.getBoundingClientRect().top < fold * 0.98) return; // 이미 보이는 요소는 그대로
        io.observe(el);
      });
    };
    scan(document);
    let pending = 0;
    const mo = new MutationObserver(() => {
      if (pending) return;
      pending = window.requestAnimationFrame(() => { pending = 0; scan(document); });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); if (pending) window.cancelAnimationFrame(pending); };
  }, [pathname]);

  // 클릭: 누른 자리에서 물결
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      const target = (event.target as Element | null)?.closest<HTMLElement>(RIPPLE);
      if (!target || target.matches(":disabled, [aria-disabled=true]")) return;
      // 누른 요소 위에 같은 크기·모서리의 겹침 막을 body에 띄워 그 안에서 물결을 그린다 (요소 자체는 그대로)
      const rect = target.getBoundingClientRect();
      const style = window.getComputedStyle(target);
      const size = Math.max(rect.width, rect.height) * 2;
      const layer = document.createElement("span");
      layer.className = "ripple-layer";
      Object.assign(layer.style, { left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px`, borderRadius: style.borderRadius });
      const wave = document.createElement("span");
      wave.className = "ripple-wave";
      const light = target.matches(".button-primary, .is-active, [aria-selected=true], [aria-pressed=true]");
      Object.assign(wave.style, { width: `${size}px`, height: `${size}px`, left: `${event.clientX - rect.left - size / 2}px`, top: `${event.clientY - rect.top - size / 2}px`, background: light ? "#fff" : "#1d4ed8", opacity: light ? "0.32" : "0.14" });
      layer.appendChild(wave);
      document.body.appendChild(layer);
      wave.addEventListener("animationend", () => layer.remove(), { once: true });
    };
    document.addEventListener("pointerdown", onDown, { passive: true });
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  // 시험·연습 화면은 아래 고정 막대가 있어 맨 위로 버튼을 두지 않는다
  if (/\/exam\/|\/practical\/[a-z]+\/?$/.test(pathname ?? "")) return null;
  return <button type="button" className={`to-top${showTop ? " is-shown" : ""}`} aria-label="맨 위로" tabIndex={showTop ? 0 : -1} aria-hidden={!showTop}
    onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6" /></svg>
  </button>;
}
