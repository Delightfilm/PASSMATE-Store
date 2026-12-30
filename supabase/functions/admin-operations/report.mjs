const sources=['blog','youtube','instagram','organic','chatgpt','copilot','perplexity','gemini','other'];
export function sourceGroup(raw){
  const [site,medium]=raw.toLowerCase().trim().split(/\s+\/\s+/);
  const domain=name=>site===name||site.endsWith('.'+name);
  if(['naver_blog','naver-blog','naverblog'].includes(site)||domain('blog.naver.com'))return 'blog';
  if(['youtube','yt','youtube_shorts'].includes(site)||domain('youtube.com')||domain('youtu.be'))return 'youtube';
  if(['instagram','ig','instagram_reels'].includes(site)||domain('instagram.com'))return 'instagram';
  if(site==='chatgpt'||domain('chatgpt.com')||domain('chat.openai.com'))return 'chatgpt';
  if(site==='perplexity'||domain('perplexity.ai'))return 'perplexity';
  if(site==='copilot'||domain('copilot.microsoft.com'))return 'copilot';
  if(site==='gemini'||domain('gemini.google.com'))return 'gemini';
  if(medium==='organic')return 'organic';
  return 'other';
}
function count(value){
  const n=Number(value);
  if(value==null||!Number.isSafeInteger(n)||n<0)throw Error('invalid_count');
  return n;
}
export function channelTotals(reply){
  if(!reply.rows?.length)return null;
  const totals=Object.fromEntries(sources.map(key=>[key,{sessions:0,views:0}]));
  for(const row of reply.rows){
    const group=totals[sourceGroup(row.dimensionValues[0].value)];
    group.sessions+=count(row.metricValues[0].value);
    group.views+=count(row.metricValues[1].value);
  }
  return {totals,partial:Boolean(reply.metadata?.subjectToThresholding||reply.metadata?.dataLossFromOtherRow||reply.rowCount>reply.rows.length)};
}
const host={filter:{fieldName:'hostName',inListFilter:{values:['mypassmate.com','www.mypassmate.com']}}};
export async function analytics(ga,startDate,endDate){
  const run=(metrics,params)=>ga.runReport({
    dateRanges:[{startDate,endDate}],metrics:metrics.map(name=>({name})),dimensionFilter:host,...params
  });
  const users=async returning=>{
    const filter={filter:{fieldName:'newVsReturning',stringFilter:{matchType:'EXACT',value:'returning'}}};
    const reply=await run(['totalUsers'],returning?{dimensionFilter:{andGroup:{expressions:[host,filter]}}}:{});
    if(!reply.rows?.length)return null;
    return count(reply.rows[0].metricValues[0].value);
  };
  const [channels,total,repeat]=await Promise.all([
    run(['sessions','screenPageViews'],{dimensions:[{name:'sessionSourceMedium'}],limit:'10000'}).then(channelTotals).catch(()=>null),
    users(false).catch(()=>null),users(true).catch(()=>null)
  ]);
  return {channels,audience:total&&repeat!==null&&repeat<=total?{total,repeat}:null};
}
export async function searchReport(search,now,days){
  const date=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Los_Angeles'}).format(now);
  const ago=n=>new Date(Date.parse(date)-86400000*n).toISOString().slice(0,10);
  const base={type:'web',dataState:'final',startDate:ago(days+2),endDate:ago(3)};
  const [total,queries]=await Promise.all([search(base),search({...base,dimensions:['query'],rowLimit:12})]);
  if(!total.rows?.length)throw Error('no_data');
  const pair=row=>({clicks:count(row.clicks),impressions:count(row.impressions)});
  const rows=(queries.rows||[]).flatMap(row=>{
    const query=row.keys[0];
    if(!/^[\p{L}\d .+()_-]{1,70}$/u.test(query)||/\d{7}/.test(query.replace(/[- .]/g,'')))return [];
    return [{query,...pair(row)}];
  }).slice(0,8);
  return {start:base.startDate,end:base.endDate,...pair(total.rows[0]),rows,at:now.toISOString()};
}

const endpoints={bank:'health.json',catalog:'catalog.json',cache:'ai-cache/health'};
export async function health(fetcher){
  const result=await Promise.all(Object.entries(endpoints).map(async ([key,path])=>{
    const start=performance.now(),signal=AbortSignal.timeout(4500);
    const ms=()=>Math.max(1,Math.round(performance.now()-start));
    try{
      const res=await fetcher('https://content.mypassmate.com/'+path,{signal,redirect:'error',headers:{'Cache-Control':'no-cache'}});
      if(!res.ok)return {key,state:'HTTP '+res.status,ms:ms()};
      const data=await res.json();
      const ok=key==='bank'?data.status==='ok'&&data.releaseId:
        key==='cache'?data.ok===true:
        data.schemaVersion==='passmate.question-bank.catalog.v1'&&data.totals?.questions>0&&data.releaseId;
      return {key,state:ok?'ok':'invalid',ms:ms(),release:data.releaseId,questions:key==='catalog'&&ok?count(data.totals.questions):undefined};
    }catch{return {key,state:signal.aborted?'timeout':'error',ms:ms()};}
  }));
  if(result[0].release&&result[1].release&&result[0].release!==result[1].release)result[1].state='mismatch';
  return result.map(({key,state,ms,questions})=>({key,state,ms,questions}));
}
export function monthly(today,month){
  if(!month)return null;
  const [year,m,day]=today.split('-').map(Number);
  const length=new Date(Date.UTC(year,m,0)).getUTCDate();
  const target=30000,remaining=Math.max(0,target-month.views);
  const pace=month.complete&&day>1?month.closed/(day-1):null;
  const rest=pace===null?0:Math.max(0,pace-(month.views-month.closed));
  const due=pace?day+Math.ceil(Math.max(0,remaining-rest)/pace):null;
  const forecast=pace===null?null:Math.round(month.views+rest+pace*(length-day));
  return {views:month.views,target,remaining,forecast,due:remaining&&due&&due<=length?due:null};
}
