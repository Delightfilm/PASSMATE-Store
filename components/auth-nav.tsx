"use client";

import { CbtIcon } from "./cbt-icons";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { AuthForm } from "./auth-form";
import { usePathname, useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";
import { readLocalStore, type LocalAttempt } from "@/lib/question-bank";
import { accountDisplayName } from "@/lib/account-display-name";
import { STORE_ENABLED } from "@/lib/store-availability";

export function AuthNav({ service = "passmate" }: { service?: "passmate" | "cbt" }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [ready, setReady] = useState(false);
  const [ongoing, setOngoing] = useState<LocalAttempt | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const [loginPath, setLoginPath] = useState("");
  const [signOutError, setSignOutError] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (loginPath) dialog.current?.showModal(); }, [loginPath]);
  useEffect(() => { dialog.current?.close(); }, [pathname, user?.id]);
  function openLogin() {
    setMenuOpen(false);
    if (pathname.startsWith("/account/")) {
      router.push("/account/login/?next=/account/");
      return;
    }
    setLoginPath(window.location.pathname + window.location.search + window.location.hash);
  }
  async function logout() {
    setSignOutError(false);
    try {
      const { error } = await getSupabaseBrowserClient().auth.signOut();
      if (error) throw error;
      setMenuOpen(false);
      router.replace("/");
      router.refresh();
    } catch { setSignOutError(true); }
  }
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => { setMenuOpen(false); }, [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const outside = (event: PointerEvent) => {
      if (menuRef.current?.contains(event.target as Node)) return;
      if (menuRef.current?.contains(document.activeElement)) triggerRef.current?.focus();
      setMenuOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setMenuOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [menuOpen]);

  function moveMenu(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const visibleLinks = () => Array.from(menuRef.current?.querySelectorAll<HTMLAnchorElement>(".auth-menu-panel a") || []).filter((link) => link.getClientRects().length > 0);
    if (!menuOpen) {
      event.preventDefault();
      setMenuOpen(true);
      requestAnimationFrame(() => {
        const links = visibleLinks();
        links[event.key === "ArrowUp" || event.key === "End" ? links.length - 1 : 0]?.focus();
      });
      return;
    }
    const links = visibleLinks();
    if (!links.length) return;
    event.preventDefault();
    const index = links.indexOf(document.activeElement as HTMLAnchorElement);
    const next = event.key === "Home" ? 0 : event.key === "End" ? links.length - 1 : event.key === "ArrowDown" ? (index + 1) % links.length : (index - 1 + links.length) % links.length;
    links[next].focus();
  }

  useEffect(() => {
    const search = new URLSearchParams(window.location.search);
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const oauthError =
      search.get("error_description") ||
      search.get("error") ||
      hash.get("error_description") ||
      hash.get("error");

    if (oauthError && !window.location.pathname.startsWith("/account/")) {
      const loginUrl = new URL("/account/login/", window.location.origin);
      loginUrl.searchParams.set("next", "/library/");
      loginUrl.searchParams.set(
        "oauth_error",
        /access_denied|cancel/i.test(oauthError) ? "cancelled" : "failed"
      );
      window.location.replace(`${loginUrl.pathname}${loginUrl.search}`);
      return;
    }

    const supabase = getSupabaseBrowserClient();
    let active = true, revision = 0;
    let syncTimer: ReturnType<typeof setTimeout>;
    let profileController: AbortController | null = null;

    async function sync(sessionUser: User | null) {
      const current = ++revision;
      profileController?.abort();
      if (!active) return;
      setUser(sessionUser);
      setIsAdmin(false);
      setDisplayName(accountDisplayName(sessionUser));
      setReady(true);

      if (sessionUser) {
        const controller = new AbortController();
        profileController = controller;
        const timeout = setTimeout(() => controller.abort(), 5000);
        try {
        const { data } = await supabase
          .from("profiles")
          .select("role,display_name")
          .eq("id", sessionUser.id)
          .abortSignal(controller.signal).maybeSingle();

        if (!active || current !== revision) return;
        setIsAdmin(data?.role === "admin");
        setDisplayName(accountDisplayName(sessionUser, data?.display_name));
        } catch { /* Keep the metadata greeting if the profile is unavailable. */ }
        finally { clearTimeout(timeout); }
      }

    }

    void supabase.auth.getSession().then(({ data }) => {
      void sync(data.session?.user ?? null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        clearTimeout(syncTimer);
        syncTimer = setTimeout(() => { void sync(session?.user ?? null); }, 0);
      }
    );

    return () => { active = false; ++revision; clearTimeout(syncTimer); profileController?.abort(); listener.subscription.unsubscribe(); };
  }, []);

  useEffect(() => {
    const update = (event: Event) => {
      const detail = (event as CustomEvent<{ userId: string; displayName: string }>).detail;
      if (detail?.userId === user?.id && typeof detail.displayName === "string") setDisplayName(detail.displayName.trim());
    };
    window.addEventListener("passmate-profile-updated", update);
    return () => window.removeEventListener("passmate-profile-updated", update);
  }, [user?.id]);

  useEffect(() => {
    if (service !== "cbt") return;
    const sync = () => setOngoing(readLocalStore().attempts.find((item) => item.status === "in_progress") ?? null);
    sync();
    window.addEventListener("cbt-store", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("cbt-store", sync);
      window.removeEventListener("storage", sync);
    };
  }, [service]);

  if (!ready) {
    return <div className="auth-nav" aria-hidden="true" />;
  }

  const label = displayName || "내 계정";
  const masked = user?.email?.replace(/^(.).*@/u, "$1•••@");
  return (
    <div className={`auth-nav clean-auth${user ? " auth-nav--signed-in" : ""}`}>
      {!user && <button className="pm-login" type="button" aria-haspopup="dialog" onClick={openLogin}>로그인</button>}
      <div className="auth-menu" ref={menuRef} onKeyDown={moveMenu} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false); }}>
        <button ref={triggerRef} type="button" className="pm-person" aria-label={user ? "계정 메뉴" : "전체 메뉴"} aria-expanded={menuOpen} aria-controls="account-menu-panel" onClick={() => setMenuOpen(!menuOpen)}>
          {user && <><span className="pm-avatar">{Array.from(label)[0]}</span><span className="pm-name">{label}{displayName && " 님"}</span><CbtIcon name="down" size={16}/></>}
          <span className="pm-hamb"><CbtIcon name="bars" size={22}/></span>
        </button>
        <nav id="account-menu-panel" className="auth-menu-panel pm-options" aria-label="계정 및 서비스 메뉴" hidden={!menuOpen}>
          <button type="button" className="pm-close-menu" aria-label="메뉴 닫기" onClick={()=>{setMenuOpen(false);triggerRef.current?.focus()}}><CbtIcon name="x" size={20}/></button>
          {user && <div className="pm-identity"><span className="pm-avatar">{Array.from(label)[0]}</span><div><strong>{label}{displayName && " 님"}</strong><small>{masked}</small></div></div>}
          <Link href="/cbt/history/"><CbtIcon name="book" size={19}/>내 학습</Link>
          {service === "cbt" && ongoing && <ResumeLink attempt={ongoing} />}
          <Link href="/library/"><CbtIcon name="checklist" size={19}/>내 자료</Link>
          {user && <Link href="/account/profile/"><CbtIcon name="grid" size={19}/>내 정보</Link>}
          {user && <Link href="/account/"><CbtIcon name="history" size={19}/>계정 학습 통계</Link>}
          {isAdmin && <Link href="/admin/">관리자</Link>}
          <Link href="/store/" className="pm-mobile-store"><CbtIcon name="book" size={19}/>스토어</Link>
          {STORE_ENABLED && <Link href="/products/">요약노트</Link>}
          {STORE_ENABLED && service === "passmate" && <Link href={user ? "/cart/" : "/account/login/?next=%2Fcart%2F"}>장바구니</Link>}
          {!user && <><Link href="/terms/" prefetch={false}>이용약관</Link><Link href="/privacy/" prefetch={false}>개인정보처리방침</Link></>}
          {user && <button type="button" className="pm-signout" onClick={logout}>로그아웃</button>}
          {signOutError && <span role="alert">로그아웃하지 못했습니다.</span>}
        </nav>
      </div>
      <dialog ref={dialog} className="pm-dialog" aria-labelledby="pm-login-heading" onClose={()=>setLoginPath("")} onClick={e=>{if(e.target===e.currentTarget) dialog.current?.close()}}>
        {loginPath && <div className="pm-login-inner">
          <button type="button" className="pm-login-x" aria-label="로그인 닫기" onClick={()=>dialog.current?.close()}><CbtIcon name="x" size={22}/></button>
          <AuthForm mode="login" returnPath={loginPath} onDismiss={()=>dialog.current?.close()} />
        </div>}
      </dialog>
    </div>
  );
}

function ResumeLink({ attempt }: { attempt: LocalAttempt }) {
  const cert = attempt.config.certSlug || attempt.config.certId;
  return <Link className="auth-menu-resume" href={`/cbt/${encodeURIComponent(cert)}/exam/${attempt.id}/`}>이어서 풀기</Link>;
}
