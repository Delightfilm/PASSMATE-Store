"use client";

/**
 * PC(1024px 이상 + 마우스 + WebGL2)에서는 3D 시뮬레이션, 그 밖(휴대폰·태블릿)에서는 2D 시뮬레이션.
 * three.js 는 3D 화면을 고른 PC에서만 불러온다 (2D·휴대폰은 내려받지 않음).
 */
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { Mode, Segment } from "@/lib/practical/forklift-sim";
import { ForkliftSimulator } from "./forklift-simulator";

const ForkliftSimulator3D = dynamic(() => import("./forklift-simulator-3d").then((m) => m.ForkliftSimulator3D), {
  ssr: false,
  loading: () => <div className="fsim-loading" role="status">3D 시험장을 불러오는 중이에요</div>,
});

const VIEW_KEY = "passmate:practical:forklift:view";
type View = "3d" | "2d";

function supportsDesktop3D() {
  if (!window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) return false;
  try { return Boolean(document.createElement("canvas").getContext("webgl2")); } catch { return false; }
}

export function ForkliftSimulatorSwitch(props: { backHref: string; initialMode?: Mode; initialSegment?: Segment }) {
  const [desktop, setDesktop] = useState<boolean | null>(null);
  const [view, setView] = useState<View>("3d");
  useEffect(() => {
    const ok = supportsDesktop3D();
    setDesktop(ok);
    if (ok) { try { if (window.localStorage.getItem(VIEW_KEY) === "2d") setView("2d"); } catch { /* 기본값 3D */ } }
  }, []);
  if (desktop === null) return <div className="fsim-loading" role="status">시뮬레이션을 준비하는 중이에요</div>;
  if (!desktop) return <ForkliftSimulator {...props} />;

  const choose = (v: View) => { setView(v); try { window.localStorage.setItem(VIEW_KEY, v); } catch { /* 이번만 적용 */ } };
  const picker = <fieldset className="fsim-viewpick">
    <legend>화면</legend>
    <div>
      <button type="button" aria-pressed={view === "3d"} onClick={() => choose("3d")}><b>3D 시험장</b><span>운전석·추적·측면 시점, 핸들·페달 조작</span></button>
      <button type="button" aria-pressed={view === "2d"} onClick={() => choose("2d")}><b>2D 평면도</b><span>위에서 내려다보는 가벼운 화면</span></button>
    </div>
  </fieldset>;
  return view === "3d" ? <ForkliftSimulator3D {...props} setupExtra={picker} /> : <ForkliftSimulator {...props} setupExtra={picker} />;
}
