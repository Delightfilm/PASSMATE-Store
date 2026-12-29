"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { publicQualifications, qualificationHref } from "@/lib/cbt-home-catalog";
import { CbtIcon } from "./cbt-icons";

// Device preference only. Never rewrite an attempt or a question bookmark.
const key = "passmate.saved-qualifications.v1";
function read(): string[] {
  const saved: unknown = JSON.parse(localStorage.getItem(key) || "[]");
  return Array.isArray(saved) ? saved.filter(item => typeof item === "string") : [];
}

function useSaved() {
  const [saved, setSaved] = useState<string[]>([]);
  useEffect(() => {
    const reload = () => {
      try { setSaved(read()); } catch { /* Browser storage is optional. */ }
    };
    reload();
    window.addEventListener("pageshow", reload);
    window.addEventListener("storage", reload);
    return () => {
      window.removeEventListener("pageshow", reload);
      window.removeEventListener("storage", reload);
    };
  }, []);
  return { saved, setSaved };
}

export function SaveQualification({ slug }: { slug: string }) {
  const { saved, setSaved } = useSaved();
  const [message, setMessage] = useState("");
  const isSaved = saved.includes(slug);
  useEffect(() => {
    if (!message) return;
    const timeout = setTimeout(() => setMessage(""), 3000);
    return () => clearTimeout(timeout);
  }, [message]);
  function toggle() {
    try {
      const previous = read();
      const next = isSaved ? previous.filter(s => s !== slug) : [slug, ...previous.filter(s => s !== slug)];
      localStorage.setItem(key, JSON.stringify(next));
      setSaved(next);
      setMessage(isSaved ? "이 기기에서 종목 저장을 해제했어요." : "이 기기에 저장했어요. 내 학습의 북마크에서 확인하세요.");
    } catch { setMessage("이 브라우저에서는 종목을 저장할 수 없어요."); }
  }
  return <>
    <button type="button" className="save-cert" aria-label="이 기기에 종목 저장" aria-pressed={isSaved} onClick={toggle}>
      <CbtIcon name="bookmark" size={21}/>
    </button>
    {message && <p role="status" className="save-cert-message">{message}</p>}
  </>;
}

export function SavedQualifications() {
  const { saved } = useSaved();
  if (!saved.length) return null;
  return <section className="saved-certs">
    <h2>이 기기에 저장한 종목</h2>
    {saved.map(slug => {
      const item = publicQualifications.find(q => q.slug === slug);
      return item && <Link href={qualificationHref(item.slug)} key={slug} prefetch={false}>
        {item.title}<CbtIcon name="chevron" size={17}/>
      </Link>;
    })}
  </section>;
}
