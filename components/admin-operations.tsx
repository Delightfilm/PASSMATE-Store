"use client";

import { useState } from "react";
import { useAdminReport } from "./admin-members";
import type { MenuKey } from "./admin-navigation";

type Props = { days: 1 | 7 | 30; revision: number; summary?: boolean; navigate: (key: MenuKey) => void };
type SearchRow = { query: string; clicks: number; impressions: number };
type Report = {
  at: string; start: string; today: string;
  month: { views: number; target: number; remaining: number; forecast: number | null; due: number | null } | null;
  newMembers: number; solvers: number; issues: number; pending: number; reviews: number; reviewRows: number;
  popular: { qualification: string; starts: number; completions: number }[];
  ga: {
    channels: { totals: Record<string,{ sessions: number; views: number }>; partial: boolean } | null;
    audience: { repeat: number; total: number } | null;
  } | null;
  search: { start: string; end: string; at: string; clicks: number; impressions: number; approx?: boolean; rows: SearchRow[] } | null;
  searchLive: boolean;
  explanations: { at: string; ready: number; failed: number; refused: number; generating: number; stale: number } | null;
  nas: { key: "bank" | "catalog" | "cache"; state: string; ms: number; questions?: number }[];
};
const fmt = (n:number) => n.toLocaleString("ko-KR");
const stamp = (time:string) => new Date(time).toLocaleString("ko-KR", {
  timeZone: "Asia/Seoul", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false
});
const pct = (n:number,d:number) => (100*n/d).toFixed(1) + "%";
const sources = {blog:"네이버 블로그",youtube:"유튜브",instagram:"인스타그램",organic:"자연 검색"};
const engines = {chatgpt:"ChatGPT",perplexity:"Perplexity",gemini:"Gemini",copilot:"Copilot"};
const services = {bank:"문제은행",catalog:"문제 목록",cache:"해설 서버"};
const states:Record<string,string> = {ok:"정상",invalid:"응답 확인 필요",timeout:"시간 초과",error:"연결 실패",mismatch:"버전 불일치"};

function Goal({report,open}:{report:Report;open?:()=>void}) {
  const {month,today}=report;
  const label=Number(today.slice(5,7))+"월";
  return <section className="admin-panel op-goal" aria-label="월간 페이지 조회 목표">
    <div><h2>{label} 조회 목표</h2>
      <span>{month ? <><strong>{fmt(month.views)}</strong> / {fmt(month.target)} PV</> : "집계 확인 필요"}</span>
    </div>
    {month && <div className="op-meter">
      <div><b>{pct(month.views,month.target)}</b>
        <span>{month.remaining===0?"목표 달성":month.due?label+" "+month.due+"일 달성 예상":month.forecast===null?"예측 자료 부족":"이달 목표 미달 예상"}</span>
      </div>
      <progress aria-label="월간 PV 달성률" value={Math.min(month.views,month.target)} max={month.target}/>
      {!open && <p>자체 집계 · 한국 시간 매월 1일부터 오늘까지{month.forecast!==null && <> · 전날까지의 일평균 기준 월말 예상 {fmt(month.forecast)} PV</>}</p>}
    </div>}
    {open && <button type="button" onClick={open}>운영 리포트 보기 <span aria-hidden="true">→</span></button>}
  </section>;
}

function Rows({title,columns,items}:{title:string;columns:[string,string,string];items:(string|number)[][]}){
  return <table aria-label={title} className="op-table">
    <thead><tr>{columns.map(label=><th key={label} scope="col">{label}</th>)}</tr></thead>
    <tbody>{items.map((row,i)=><tr key={i}>{row.map((value,j)=><td key={j}>{typeof value==="number"?fmt(value):value}</td>)}</tr>)}</tbody>
  </table>;
}
function Metrics({items}:{items:[string,string][]}) {
  return <dl className="op-metrics">{items.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}
export default function AdminOperations({days,revision,summary,navigate}:Props) {
  const [retry,setRetry]=useState(0);
  const {data:r,busy,error}=useAdminReport<Report>("admin-operations",{view:summary?"summary":"report",days},revision+retry);
  if(busy)return <section className="admin-panel op-wait" role="status">{summary?"월간 조회수를 확인하고 있습니다.":"운영 지표와 서버 연결을 확인하고 있습니다."}</section>;
  if(!r)return <section className="admin-panel op-wait" role="alert">{error}<button type="button" onClick={()=>setRetry(n=>n+1)}>다시 조회</button></section>;
  if(summary)return <Goal report={r} open={()=>navigate("operations")}/>;
  const {ga,search,explanations:ai}=r;
  const channels=ga?.channels;
  const audience=ga?.audience;
  const groupRows=(group:Record<string,string>)=>Object.entries(group).map(([key,label])=>{
    const item=channels!.totals[key];
    return [label,item.sessions,item.views];
  });
  return <div className="store-admin-view op-report">
    <p className="op-period">{r.start === r.today ? "오늘 0시부터" : r.start+" ~ "+r.today} · {stamp(r.at)} 조회 (한국 시간)</p>
    <Goal report={r}/>
    <div className="op-grid">
      <section className="admin-panel">
        <header><h2>회원과 학습</h2><button onClick={()=>navigate("members")}>회원 관리 →</button></header>
        <Metrics items={[["신규 가입",fmt(r.newMembers)+"명"],["문제 풀이",fmt(r.solvers)+"명"],["재방문율",audience?pct(audience.repeat,audience.total):"—"]]}/>
        <p>문제 풀이는 기간 내 시작한 시험에 답을 하나 이상 저장한 회원을 한 번씩 셉니다.</p>
        <p>{audience?"GA4 분석 동의자 "+fmt(audience.total)+"명 중 "+fmt(audience.repeat)+"명이 재방문했습니다.":"GA4 재방문율을 계산할 자료가 부족하거나 조회할 수 없습니다."}</p>
      </section>
      <section className="admin-panel">
        <header><h2>NAS 연결 상태</h2><button onClick={()=>setRetry(n=>n+1)}>다시 확인</button></header>
        <ul className="op-health">{r.nas.map(service=><li key={service.key}>
          <span>{services[service.key]}</span><b data-ok={service.state==="ok"}>{states[service.state]||service.state}</b><span>{fmt(service.ms)} ms</span>
        </li>)}</ul>
        <p>조회 시점에 서버에서 측정한 응답 시간입니다.{r.nas.find(s=>s.key==="catalog"&&s.state==="ok")?.questions && <> · 목록 {fmt(r.nas.find(s=>s.key==="catalog")!.questions!)}문항</>}</p>
      </section>
      <section className="admin-panel">
        <header><h2>채널별 유입</h2><button onClick={()=>navigate("ga4Analytics")}>GA4 분석 →</button></header>
        <p>GA4 분석 동의자 · 세션 유입 출처 기준</p>
        {channels?<><Rows title="채널별 유입" columns={["유입 경로","세션","조회"]} items={groupRows(sources)}/>
          <h3>AI 서비스에서 온 방문</h3>
          <Rows title="AI 유입" columns={["서비스","세션","조회"]} items={groupRows(engines)}/>
          <p>출처를 식별한 방문만 표시합니다. AI 답변에 인용된 횟수는 집계되지 않습니다.{channels.partial&&" 일부 소규모 데이터는 제한될 수 있습니다."}</p>
        </>:<p>해당 기간의 유입 출처를 확인할 수 없습니다.</p>}
      </section>
      <section className="admin-panel">
        <header><h2>검색 실적 · SEO/GEO</h2><a href="https://search.google.com/search-console/performance/search-analytics?resource_id=https%3A%2F%2Fwww.mypassmate.com%2F" target="_blank" rel="noreferrer">원본 ↗</a></header>
        {search?<><p>Google Search Console · {search.start} ~ {search.end} (미국 태평양 시간)</p>
          <Metrics items={[["검색 노출",(search.approx?"약 ":"")+fmt(search.impressions)],["클릭",fmt(search.clicks)],["클릭률",search.impressions?pct(search.clicks,search.impressions):"—"]]}/>
          {search.rows.length>0 && <Rows title="인기 검색어" columns={["검색어","클릭","노출"]} items={search.rows.map(q=>[q.query,q.clicks,q.impressions])}/>}
          <p>{stamp(search.at)} {r.searchLive?"조회 · 최근 3일 제외":"저장본 · 자동 조회 미연결 시 위 기간을 유지합니다."}</p>
        </>:<p>Search Console 연결을 확인해 주세요.</p>}
      </section>
      <section className="admin-panel">
        <header><h2>문제은행 검수</h2><button onClick={()=>navigate("questionBank")}>관리하기 →</button></header>
        <Metrics items={[["새 신고",fmt(r.issues)+"건"],["미처리 신고",fmt(r.pending)+"건"],["검수 대기",fmt(r.reviewRows)+"행"]]}/>
        <p>기간 내 검수 활동 {fmt(r.reviews)}건 · 미처리 신고와 업로드 검수 대기는 현재 전체 기준입니다.</p>
        <h3>AI 해설 저장 현황</h3>
        {ai?<><Metrics items={[["저장 완료",fmt(ai.ready)],["생성 거절",fmt(ai.refused)],["실패",fmt(ai.failed)]]}/>
          <p>{stamp(ai.at)} 집계{Date.parse(r.at)-Date.parse(ai.at)>36*3600000?" · 갱신 필요":""} · 생성 중 {fmt(ai.generating-ai.stale)}건 · 지연 {fmt(ai.stale)}건</p>
          <p>해설 버전별 저장 건수로 한 문제에 여러 건이 포함될 수 있습니다.</p></>:<p>저장 현황을 확인할 수 없습니다.</p>}
      </section>
      <section className="admin-panel">
        <header><h2>많이 시작한 시험</h2><button onClick={()=>navigate("examUsage")}>전체 보기 →</button></header>
        {r.popular.length?<Rows title="인기 시험" columns={["자격증","시작","제출"]} items={r.popular.map(row=>[row.qualification.replaceAll("-"," "),row.starts,row.completions])}/>:<p>기간에 해당하는 시험 기록이 없습니다.</p>}
        <p>회원이 시작한 시험 기준 상위 5개 종목입니다.</p>
      </section>
    </div>
  </div>;
}
