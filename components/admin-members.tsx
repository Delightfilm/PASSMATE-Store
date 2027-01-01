"use client";

import {useEffect,useMemo,useRef,useState} from 'react';
import {getSupabaseBrowserClient} from '@/lib/supabase-browser';
import {getPublicSupabaseConfig} from '@/lib/public-supabase-config';
import {memberPeriod,type Member,type MemberSummary,type MemberList,type MemberDetail,type MemberResponse} from '@/lib/admin-members.mjs';
import type {AnalyticsResponse} from '@/supabase/functions/_shared/analytics-contract.mjs';
import {formatAggregateTime, type AggregateResponse} from '@/lib/admin-traffic-aggregate-view.mjs';

import { AdminIcon } from "./admin-navigation";
import { CbtIcon } from "./cbt-icons";
import { VisitTrend } from "./admin-visit-trend";

const number=(value:number|null|undefined)=>typeof value==='number'?value.toLocaleString('ko-KR'):'—';
const date=(value:string|null)=>value?new Date(value).toLocaleString('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}):'기록 없음';
const providerName=(value:string)=>({email:'이메일',google:'Google',kakao:'카카오'})[value]||'기타';

export function useAdminReport<T>(name:string,input:object,revision=0){
  const key=JSON.stringify(input);
  const [state,setState]=useState<{key:string;data:T|null;error:string;busy:boolean}>({key:'',data:null,error:'',busy:true});
  useEffect(()=>{
    const controller=new AbortController();let active=true;
    const timeout=setTimeout(()=>controller.abort(),15000);
    setState({key,data:null,error:'',busy:true});
    void (async()=>{
      try{
        const {data}=await getSupabaseBrowserClient().auth.getSession();
        if(!data.session)throw Error('session');
        const config=getPublicSupabaseConfig();
        const response=await fetch(`${config.url}/functions/v1/${name}`,{method:'POST',cache:'no-store',credentials:'omit',headers:{Authorization:`Bearer ${data.session.access_token}`,apikey:config.key,'Content-Type':'application/json'},body:key,signal:controller.signal});
        if(!response.ok)throw Error(response.status===401||response.status===403?'permission':response.status===404?'configuration':'network');
        const result=await response.json() as T;
        if(active)setState({key,data:result,error:'',busy:false});
      }catch(error){
        if(active){const code=error instanceof Error?error.message:'';setState({key,data:null,busy:false,error:code==='permission'||code==='session'?'관리자 로그인과 권한을 확인해 주세요.':code==='configuration'?'관리자 조회 서버 연결이 필요합니다. 배포 설정을 확인한 뒤 다시 조회해 주세요.':'데이터를 불러오지 못했습니다. 다시 조회해 주세요.'});}
      }finally{clearTimeout(timeout);}
    })();
    return()=>{active=false;clearTimeout(timeout);controller.abort();};
  },[name,key,revision]);
  return state.key===key?state:{key,data:null,error:'',busy:true};
}

export function AudienceMetric({label,value,note,busy=false,icon}:{
  label:string; value?:number|null; note:string; busy?:boolean; icon?: "views" | "analytics" | "members" | "visitor";
}) {
  return <div className="audience-metric">
    <span>{icon && <i className={"ops-symbol " + icon}><AdminIcon name={icon} /></i>}{label}</span>
    <strong>{busy ? <span className="audience-skeleton" aria-label="불러오는 중"/> : number(value)}</strong>
    <small>{note}</small>
  </div>;
}

export function SignupTrend({rows}:{rows:MemberSummary['trend']}){
  if(!rows.length)return null;
  const max=Math.ceil(Math.max(2,...rows.map(row=>row.count))/2)*2;
  const width=640/rows.length;
  return <figure className="audience-trend"><figcaption className="sr-only">일별 회원가입</figcaption>
    <div className="audience-plot"><div className="audience-axis" aria-hidden="true"><span>{number(max)}</span><span>{number(max/2)}</span><span>0</span></div><div>
      <svg viewBox="0 0 640 160" preserveAspectRatio="none" role="img" aria-label="한국 시간 기준 일별 가입 수. 아래 수치 보기에서 날짜별 값을 확인할 수 있습니다.">
        {[0,.5,1].map(ratio=><line key={ratio} x1="0" x2="640" y1={152-ratio*144} y2={152-ratio*144}/>)}
        {rows.map((row,index)=><rect key={row.date} x={(index + .2) * width} y={152-row.count/max*144} width={width * .6} height={row.count/max*144} rx="5"><title>{`${row.date}: ${row.count}명 가입`}</title></rect>)}
      </svg><div className="audience-axis-dates"> {rows.map((row,i) => (rows.length <= 7 || i % 6 === 0 || i === rows.length-1) && <span key={row.date}>{row.date.slice(5).replace('-','.')}</span>)}</div>
    </div></div>
    <details><summary>날짜별 수치 보기</summary><div className="audience-trend-values">{rows.map(row=><div key={row.date}><span>{row.date}</span><strong>{number(row.count)}명</strong></div>)}</div></details>
  </figure>;
}

export function AdminAudienceOverview({onMembers,onTraffic,days,revision=0}:{days:number;onMembers:()=>void;onTraffic:()=>void;revision?:number}){
  const [retry,setRetry]=useState(0);
  const period=memberPeriod(days);
  const members=useAdminReport<MemberResponse<MemberSummary>>('admin-members',{view:'summary',...period},revision+retry);
  const traffic=useAdminReport<AggregateResponse>('admin-traffic-aggregate',{dimension:'date',...period},revision+retry);
  const ga=useAdminReport<AnalyticsResponse>('admin-analytics',{report:'overview',...period},revision+retry);
  const totals=members.data?.data.totals;
  const trafficOk=traffic.data?.status==='ok';
  const gaOk=ga.data?.status==='ok'||ga.data?.status==='stale';
  const problems=[members.error,traffic.error,ga.error,
    traffic.data&&!trafficOk?'방문 집계가 없거나 연결되지 않았습니다. 방문 분석에서 상태를 확인하세요.':'',
    ga.data&&!gaOk?'GA4 동의자 분석이 연결되지 않았거나 수집된 데이터가 없습니다.':'',
    ga.data?.status==='stale'?'GA4 최근 조회에 실패해 이전 집계를 표시합니다.':''].filter(Boolean);
  const visits = trafficOk ? traffic.data?.data : null;
  return <section className="admin-audience ops-audience" aria-label="방문과 회원">
    <div className="audience-metrics" aria-busy={members.busy||traffic.busy||ga.busy}>
      <AudienceMetric icon="views" label="페이지 조회수" value={visits?.totals.pageViews} busy={traffic.busy} note="자체 집계 · 반복 조회 포함"/>
      <AudienceMetric icon="analytics" label="방문 시작 수" value={visits?.totals.visitStarts} busy={traffic.busy} note="자체 집계 · 재방문 포함"/>
      <AudienceMetric icon="visitor" label="순방문자" value={gaOk?ga.data?.data?.totals.totalUsers:null} busy={ga.busy} note="GA4 · 상세 분석 동의자"/>
      <AudienceMetric icon="members" label="전체 회원" value={totals?.totalMembers} busy={members.busy} note="현재 회원 · 관리자 포함"/>
    </div>
    {problems.length>0 && <div className="audience-message" role="status">
      {[...new Set(problems)].map(problem=><p key={problem}>{problem}</p>)}
      <button type="button" onClick={()=>setRetry(value=>value+1)}>다시 조회</button>
    </div>}
    {days===1 ? <div className="ops-charts ops-daily">
      <section>
        <header><h2>오늘의 이용 현황</h2>
          <button type="button" onClick={onTraffic}>방문 분석 <CbtIcon name="chevron" size={15}/></button>
        </header>
        <dl className="ops-day-stats">
          <div><dt>방문 시작당 조회</dt><dd>{visits?.totals.visitStarts ? (visits.totals.pageViews / visits.totals.visitStarts).toFixed(2)+"회" : "—"}</dd></div>
          <div><dt>조회당 활성 시간</dt><dd>{visits ? formatAggregateTime(visits.totals.activeMs,visits.totals.pageViews) : "—"}</dd></div>
        </dl>
      </section>
      <section>
        <header><h2>신규 가입</h2>
          <button type="button" onClick={onMembers}>회원 관리 <CbtIcon name="chevron" size={15}/></button>
        </header>
        <dl className="ops-day-stats">
          <div><dt>오늘 가입한 회원</dt><dd>{totals ? number(totals.joinedToday)+"명" : "—"}</dd></div>
        </dl>
      </section>
    </div> : <div className="ops-charts">
      <section>
        <header><h2>일별 방문 추이</h2>
          <button type="button" onClick={onTraffic}>방문 분석 <CbtIcon name="chevron" size={15}/></button>
        </header>
        {visits?.rows.length ? <VisitTrend key={period.startDate} rows={visits.rows} days={days} startDate={period.startDate}/> :
          <p className="ops-placeholder" role="status">{traffic.busy ? "방문 추이를 불러오는 중입니다." : "표시할 일별 방문 기록이 없습니다."}</p>}
      </section>
      <section>
        <header><h2>신규 가입</h2>
          <button type="button" onClick={onMembers}>회원 관리 <CbtIcon name="chevron" size={15}/></button>
        </header>
        <div className="ops-joined">
          <span>오늘 <strong>{totals ? number(totals.joinedToday)+"명" : "—"}</strong></span>
          <span>최근 7일 <strong>{totals ? number(totals.joined7Days)+"명" : "—"}</strong></span>
          {days !== 7 && <span>최근 {days}일 <strong>{totals ? number(totals.joinedInPeriod)+"명" : "—"}</strong></span>}
        </div>
        {members.data?.data.trend.length ? <SignupTrend rows={members.data.data.trend}/> :
          <p className="ops-placeholder" role="status">{members.busy ? "가입 추이를 불러오는 중입니다." : "표시할 일별 가입 기록이 없습니다."}</p>}
      </section>
    </div>}
    <details className="ops-source">
      <summary>{days===1 ? period.endDate+" · 오늘 0시부터 집계 중" : period.startDate+" ~ "+period.endDate} <span>집계 기준</span><CbtIcon name="down" size={14}/></summary>
      <p>한국 시간 기준입니다. 오늘 수치는 집계 중이며, 기록이 없는 날짜는 방문 그래프에서 비워 둡니다. 순방문자는 GA4 상세 분석에 동의한 방문자만 포함합니다.</p>
      <p>가입 추이는 현재 남아 있는 회원 기준입니다. 탈퇴·삭제된 계정과 익명 계정은 제외합니다.</p>
      {members.data && <p>회원 조회 {date(members.data.meta.fetchedAt)}</p>}
      {traffic.data?.meta.fetchedAt && <p>방문 조회 {date(traffic.data.meta.fetchedAt)}</p>}
      {ga.data?.meta.fetchedAt && <p>GA4 조회 {date(ga.data.meta.fetchedAt)}</p>}
    </details>
  </section>;
}

export function MemberRows({rows,onSelect}:{rows:Member[];onSelect:(id:string)=>void}){
  return <ul className="audience-member-list">{rows.map(member=><li key={member.id}>
    <div className="audience-member-name"><i aria-hidden="true">{Array.from(member.displayName)[0]}</i><strong>{member.displayName}</strong><span>{member.email||'이메일 없음'}</span></div>
    <div className="audience-member-date"><span>가입 {date(member.createdAt)}</span><span>최근 로그인 {date(member.lastSignInAt)}</span></div>
    <div className="audience-member-state"><span>{member.providers.map(providerName).join(' · ')}</span><span>{member.emailConfirmed?'이메일 인증됨':'이메일 미인증'}</span></div>
    <button type="button" onClick={()=>onSelect(member.id)} aria-label={`${member.displayName} 회원 상세 보기`}>상세 보기</button>
  </li>)}</ul>;
}

function MemberDetails({id,period,onClose,revision}:{id:string;period:{startDate:string;endDate:string};onClose:()=>void;revision:number}){
  const [retry,setRetry]=useState(0);
  const report=useAdminReport<MemberResponse<MemberDetail>>('admin-members',{view:'detail',...period,memberId:id},revision+retry);
  const focus=useRef<HTMLElement>(null);
  useEffect(()=>{focus.current?.focus();},[id]);
  const detail=report.data?.data;
  return <section className="audience-detail" ref={focus} tabIndex={-1} aria-labelledby="member-detail-title" aria-busy={report.busy}>
    <header className="audience-heading"><h3 id="member-detail-title">회원 상세</h3><button type="button" onClick={onClose}>상세 닫기</button></header>
    {report.busy&&<p role="status">회원 정보를 불러오는 중입니다.</p>}
    {report.error&&<div role="alert"><p>{report.error}</p><button type="button" onClick={()=>setRetry(value=>value+1)}>다시 조회</button></div>}
    {detail&&!detail.member&&<p role="status">회원이 없거나 삭제된 계정입니다.</p>}
    {detail?.member&&<><dl className="audience-member-info">
      {[['이름',detail.member.displayName],['이메일',detail.member.email||'이메일 없음'],['가입일',date(detail.member.createdAt)],['최근 로그인',date(detail.member.lastSignInAt)],['로그인 방식',detail.member.providers.map(providerName).join(' · ')],['이메일 인증',detail.member.emailConfirmed?'인증됨':'미인증']].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>{detail.learning&&<><h4>저장된 학습 요약</h4><div className="audience-learning">
      {[['시작한 시험',detail.learning.starts],['완료한 시험',detail.learning.completed],['오답 기록 문항',detail.learning.wrongNotes],['북마크',detail.learning.bookmarks]].map(([label,value])=><div key={label}><span>{label}</span><strong>{number(Number(value))}</strong></div>)}
      <div><span>완료 시험 평균 점수</span><strong>{detail.learning.averageScore===null?'—':`${detail.learning.averageScore}점`}</strong></div>
    </div><p className="audience-note">계정에 저장된 전체 기간의 요약입니다. 오답 기록은 복습을 완료한 문항도 포함합니다. 비로그인·기기 안에만 저장된 기록은 포함하지 않습니다.</p></>}</>}
  </section>;
}

export function AdminMembers({revision=0,initialDays=1}:{revision?:number;initialDays?:number}){
  const [days,setDays]=useState(initialDays),[query,setQuery]=useState(''),[provider,setProvider]=useState('all'),[periodOnly,setPeriodOnly]=useState(false);
  const [filters,setFilters]=useState({query:'',provider:'all',periodOnly:false}),[page,setPage]=useState(1),[retry,setRetry]=useState(0),[selected,setSelected]=useState<string|null>(null);
  const period=memberPeriod(days);
  const input=useMemo(()=>({view:'members',...period,...filters,page}),[period.startDate,period.endDate,filters,page]);
  const report=useAdminReport<MemberResponse<MemberList>>('admin-members',input,revision+retry);
  const list=report.data?.data;
  const lastTrigger=useRef<HTMLButtonElement|null>(null);
  const closeDetail=()=>{setSelected(null);lastTrigger.current?.focus();};
  return <section className="admin-audience" aria-labelledby="members-title">
    <header className="audience-heading"><div><h2 id="members-title">회원 검색</h2><p>가입 정보와 저장된 학습 기록을 확인하세요.</p></div><button type="button" onClick={()=>setRetry(value=>value+1)}>다시 조회</button></header>
    <form className="audience-filters" onSubmit={event=>{event.preventDefault();setFilters({query:query.trim(),provider,periodOnly});setPage(1);setSelected(null);setRetry(value=>value+1);}}>
      <label className="audience-search">회원 검색<input type="search" placeholder="이름 또는 이메일" maxLength={100} value={query} onChange={event=>setQuery(event.target.value)}/></label>
      <label>로그인 방식<select value={provider} onChange={event=>setProvider(event.target.value)}><option value="all">전체</option><option value="email">이메일</option><option value="google">Google</option><option value="kakao">카카오</option></select></label>
      <label>가입 기간<select value={days} onChange={event=>{setDays(Number(event.target.value));setPage(1);setSelected(null);}}><option value="1">오늘 1일</option><option value="7">최근 7일</option><option value="30">최근 30일</option></select></label>
      <label className="audience-check"><input type="checkbox" checked={periodOnly} onChange={event=>setPeriodOnly(event.target.checked)}/>선택 기간 가입자만</label>
      <button className="audience-primary" type="submit">검색</button>
    </form>
    <div aria-busy={report.busy}>
      {report.busy&&<p className="audience-message" role="status">회원 목록을 불러오는 중입니다.</p>}
      {report.error&&<div className="audience-message" role="alert"><p>{report.error}</p><button type="button" onClick={()=>setRetry(value=>value+1)}>다시 조회</button></div>}
      {list&&<><p className="audience-list-count" role="status">검색 결과 <strong>{number(list.total)}명</strong><span>{filters.periodOnly?`${period.startDate} ~ ${period.endDate} 가입`:'전체 가입 기간'} · 한국 시간 기준</span></p>
        {list.rows.length?<div onClickCapture={event=>{const button=(event.target as HTMLElement).closest('button');if(button)lastTrigger.current=button;}}><MemberRows rows={list.rows} onSelect={setSelected}/></div>:<p className="audience-message">조건에 맞는 회원이 없습니다. 검색어와 필터를 확인해 주세요.</p>}
        <nav className="audience-pagination" aria-label="회원 목록 페이지"><button type="button" disabled={page<=1} onClick={()=>{setPage(value=>value-1);setSelected(null);}}>이전</button><span>{page} / {Math.max(1,Math.ceil(list.total/20))} 페이지</span><button type="button" disabled={page*20>=list.total} onClick={()=>{setPage(value=>value+1);setSelected(null);}}>다음</button></nav>
      </>}
    </div>
    {selected&&<MemberDetails id={selected} period={period} onClose={closeDetail} revision={revision+retry}/>}
    <p className="audience-note">현재 회원만 표시하며 관리자 계정을 포함합니다. 삭제·익명 계정은 제외합니다. 회원 정보는 운영 목적으로만 확인해 주세요.</p>
  </section>;
}
