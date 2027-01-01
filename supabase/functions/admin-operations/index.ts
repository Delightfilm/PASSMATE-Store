import {createSupabaseContext} from 'npm:@supabase/server@1.7.0';
import {createGoogleAnalyticsClient,createGoogleSearchClient} from '../_shared/analytics-google.mjs';
import {analytics,health,monthly,searchReport} from './report.mjs';

const headers={
  'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods':'POST, OPTIONS','Content-Type':'application/json','Cache-Control':'private, no-store'
};
const reply=(status:number,value:unknown)=>new Response(JSON.stringify(value),{status,headers});
function googleConfig(){
  if(Deno.env.get('PASSMATE_ANALYTICS_REPORTS_ENABLED')!=='true')return null;
  try{
    const serviceAccount=JSON.parse(Deno.env.get('GA4_SERVICE_ACCOUNT_JSON')||'null');
    const propertyId=Deno.env.get('GA4_PROPERTY_ID')||'';
    if(!serviceAccount||!propertyId)return null;
    return {serviceAccount,propertyId,fetch,now:()=>new Date()};
  }catch{return null;}
}
async function bounded<T>(task:()=>Promise<T>){
  let id:ReturnType<typeof setTimeout>|undefined;
  try{
    return await Promise.race([task(),new Promise<null>(resolve=>{id=setTimeout(()=>resolve(null),7800);})]);
  }catch{return null;}finally{clearTimeout(id);}
}
Deno.serve(async request=>{
  if(request.method==='OPTIONS')return new Response('ok',{headers});
  if(request.method!=='POST')return reply(405,{error:'method_not_allowed'});
  try{
    const {data:ctx,error}=await createSupabaseContext(request,{auth:'user'});
    if(error||!ctx?.userClaims?.id)return reply(401,{error:'login_required'});
    const {data:profile,error:denied}=await ctx.supabase.from('profiles').select('role').eq('id',ctx.userClaims.id).maybeSingle();
    if(denied||profile?.role!=='admin')return reply(403,{error:'admin_required'});
    const input=await request.json().catch(()=>null);
    if(![1,7,30].includes(input?.days)||!['summary','report'].includes(input?.view)||
      Object.keys(input).some(k=>k!=='days'&&k!=='view'))return reply(400,{error:'invalid_request'});
    const summary=input.view==='summary';
    const {data,error:dbError}=await ctx.supabaseAdmin.rpc('admin_operations_report',{
      p_admin_user_id:ctx.userClaims.id,p_days:input.days,p_summary:summary
    });
    if(dbError||!data)return reply(dbError?.code==='42501'?403:503,{error:'unavailable'});
    const {snapshots,month,...stats}=data;
    const result={...stats,month:monthly(stats.today,month)};
    if(summary)return reply(200,result);
    const config=googleConfig();
    const [nas,ga,search]=await Promise.all([
      health(fetch),
      config?bounded(()=>analytics(createGoogleAnalyticsClient(config),stats.start,stats.today)):null,
      config&&Deno.env.get('PASSMATE_SEARCH_REPORTS_ENABLED')==='true'?
        bounded(()=>searchReport(createGoogleSearchClient(config),new Date(),input.days)):null
    ]);
    return reply(200,{...result,nas,ga,search:search??snapshots?.search??null,
      searchLive:Boolean(search),explanations:snapshots?.explanations??null});
  }catch{return reply(503,{error:'unavailable'});}
});
