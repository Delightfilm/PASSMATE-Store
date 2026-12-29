"use client";

import { SaveQualification } from "./saved-qualifications";
import { useEffect, useState, type ReactNode } from "react";

const sections = [["exams","기출문제"],["study-tools","학습도구"],["exam-info","시험정보"],["how-to","공부법"]] as const;
function sectionOf(hash:string) {
  if (hash === "#how-to" || hash === "#exam-info") return hash.slice(1);
  if (/^#(study-tools|weekly-plan|today-practice|review-(?:wrong|[123])|daily=)/.test(hash)) return "study-tools";
  return "exams";
}

// All public links and guidance are server children. The bank stays mounted while switching views.
export function QualificationSections({slug,intro,tools,info,guide,children}:{slug:string;intro:ReactNode;tools:ReactNode;info:ReactNode;guide:ReactNode;children:ReactNode}) {
  const [pane,setPane] = useState("exams");
  useEffect(()=>{
    function restore(){
      const hash = window.location.hash;
      setPane(sectionOf(hash));
      requestAnimationFrame(()=>{
        if(hash==="#study-tools"){
          const calc=document.querySelector<HTMLDetailsElement>("#study-tools details");
          if(calc) calc.open=true;
        }
        if(hash==="#how-to"){
          const details=document.querySelector<HTMLDetailsElement>("#how-to .cbt-study-details");
          if(details) details.open=true;
        }
        if(/^#(weekly-plan|today-practice|review-(wrong|[123])|daily=)/.test(hash)){
          const id = hash==="#weekly-plan" ? "#weekly-plan" : hash==="#review-wrong" ? hash : "#today-practice";
          document.querySelector(id)?.scrollIntoView({block:"center"});
        }
      });
    }
    restore();
    window.addEventListener("hashchange",restore);
    window.addEventListener("popstate",restore);
    return ()=>{window.removeEventListener("hashchange",restore);window.removeEventListener("popstate",restore)};
  },[]);
  function open(key:string) {
    const url = new URL(window.location.href);
    url.searchParams.delete("tab");
    url.hash = key;
    if (url.href !== window.location.href) window.history.pushState(window.history.state,"",url);
    window.dispatchEvent(new Event("hashchange"));
    if(key==="rounds") requestAnimationFrame(()=>document.getElementById("paper-start")?.scrollIntoView({block:"start"}));
  }
  return <div className="clean-cert" data-pane={pane}>
    <div className="cert-heading"><div className="cert-title">{intro}<SaveQualification slug={slug}/></div>
      <div className="cert-actions"><button onClick={()=>open("rounds")}>기출문제 풀기</button>
        <button onClick={()=>open("today-practice")}>오늘의 10문제</button></div>
    </div>
    <nav className="cert-nav" aria-label="종목 메뉴">{sections.map(([key,label])=>
      <button type="button" aria-pressed={pane===key} key={key} onClick={()=>open(key)}>{label}</button>)}</nav>
    <div className="cert-tools">{tools}</div>
    <div id="exam-info">{info}</div>
    <div className="cert-bank">{children}</div>
    <div id="how-to">{guide}</div>
  </div>;
}
