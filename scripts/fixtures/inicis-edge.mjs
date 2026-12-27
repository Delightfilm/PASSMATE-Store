// Evaluate the actual Edge handlers with an isolated database and a fake PortOne transport.
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { randomUUID, randomBytes, createHash, createHmac } from "node:crypto";
import { loadAnalyticsTs } from "../helpers/load-analytics-ts.mjs";
import * as nas from "../../supabase/functions/_shared/nas-download-link.mjs";
import { paymentDatabase } from "./inicis-db.mjs";
import assert from "node:assert/strict";

export async function setup() {
  const require = createRequire(resolve(process.env.PM_QA_DEPS || "tmp/inicis-qa", "package.json"));
  const Webhook = require("@portone/server-sdk/webhook");
  const db = await paymentDatabase();
  async function query(sql,args=[]) { return (await db.query(sql,args)).rows; }
  const user=randomUUID(), other=randomUUID(), adminId=randomUUID();
  for (const id of [user,other,adminId]) await query("insert into auth.users(id,email) values ($1,$2)",[id,id+"@example.invalid"]);
  await query("update profiles set role='admin' where id=$1",[adminId]);
  const [product]=await query("select slug from products where code='PM-C2'");
  const names = s => {assert.match(s,/^[a-z_][a-z0-9_]*$/);return s;};
  const client = {
    async rpc(fn,params) {
      const keys=Object.keys(params);
      const args=keys.map((n,i)=>names(n)+" => $"+(i+1)).join(",");
      const sql="select * from public."+names(fn)+"("+args+")";
      try {
        const rows=await query(sql,Object.values(params));
        for(const row of rows) if (row.consented_at instanceof Date) row.consented_at=row.consented_at.toISOString();
        return {data:fn==="apply_payment_event"?rows[0][fn]:rows};
      } catch(err) {
        console.error("local RPC",fn,err.message);
        return {error:{code:err.code}};
      }
    },
    from(table){
      const terms=[],values=[];
      let fields;
      const param=v=>"$"+values.push(v);
      return {
        select(s){fields=s.split(",").map(names).join(",");return this;},
        eq(k,v){terms.push(names(k)+"="+param(v));return this;},
        in(k,vs){terms.push(names(k)+" in ("+vs.map(param).join(",")+")");return this;},
        async maybeSingle(){
          const rows=await query("select "+fields+" from "+names(table)+" where "+terms.join(" and "),values);
          return rows.length>1?{error:{code:"multiple"}}:{data:rows[0]??null};
        },
        async insert(obj){
          await query("insert into "+names(table)+"("+Object.keys(obj).map(names).join(",")+") values ("+
            Object.values(obj).map(param).join(",")+")",values);
          return {error:null};
        }
      };
    }
  };
  const env={NAS_DOWNLOAD_BASE_URL:"https://nas.invalid",NAS_DOWNLOAD_SECRET:randomBytes(32).toString("hex"),
    PORTONE_STORE_ID:"store-"+randomUUID(),PORTONE_KCP_CHANNEL_KEY:"channel-key-"+randomUUID(),
    PORTONE_WEBHOOK_SECRET:randomBytes(32).toString("base64"),PORTONE_API_SECRET:randomUUID(),
    PORTONE_INICIS_STORE_ID:"store-"+randomUUID(),PORTONE_INICIS_CHANNEL_KEY:"channel-key-"+randomUUID(),
    PORTONE_INICIS_API_SECRET:randomUUID(),PORTONE_INICIS_WEBHOOK_SECRET:randomBytes(32).toString("base64")};
  const ledger=new Map(), cancels=[];
  const pg={mode:"complete"};
  async function transport(url,options) {
    const u=new URL(url);
    assert.equal(u.origin,"https://api.portone.io");
    const [, ,id,operation]=u.pathname.split("/");
    const stored=ledger.get(id);
    if (!stored) return Response.json({}, {status:404});
    const kcp=stored.storeId===env.PORTONE_STORE_ID;
    assert.equal(options.headers.Authorization,"PortOne "+(kcp?env.PORTONE_API_SECRET:env.PORTONE_INICIS_API_SECRET));
    if(operation==="cancel"){
      const body=JSON.parse(options.body);
      assert.equal(options.method,"POST");
      assert(!kcp && stored.status==="PAID");
      assert.equal(body.storeId,stored.storeId);
      assert.equal(body.amount,stored.amount.total);
      assert.equal(body.currentCancellableAmount,body.amount);
      assert.match(JSON.parse(options.headers["Idempotency-Key"]),/^pm-refund-[0-9a-f-]{36}$/);
      cancels.push(id);
      if(pg.mode==="error")return Response.json({}, {status:502});
      if(pg.mode==="complete"){ stored.status="CANCELLED";stored.amount.cancelled=body.amount; }
      return Response.json({cancellation:{status:pg.mode==="complete"?"SUCCEEDED":"REQUESTED"}});
    }
    assert(!operation && !options.method);
    return Response.json(stored);
  }
  const serve = {};
  for(const fn of ["payment-start","payment-sync","payment-webhook","order-consent","admin-action","download-url"]) {
    loadAnalyticsTs("supabase/functions/"+fn+"/index.ts",{
      Deno:{env:{get:k=>env[k]},serve:h=>{serve[fn]=h;}}, crypto, Response, Request, Buffer, fetch:transport,
    },{
      "npm:@supabase/server@1.7.0":{createSupabaseContext:async (req,opts)=>{
        const id=req.headers.get("x-test-user");
        if(opts.auth==="user"&&![user,adminId,other].includes(id)) return {error:{status:401}};
        return {data:{userClaims:{id},supabase:client,supabaseAdmin:client}};
      }},
      "jsr:@portone/server-sdk@0.19.0":{Webhook},
      "jsr:@std/crypto@1.0.5":{crypto:{subtle:{digest:(name,input)=>createHash(name).update(input).digest()}}},
      "../_shared/nas-download-link.mjs":nas
    });
  }
  async function call(fn,body,id=user,headers={}) {
    const response=await serve[fn](new Request("https://example.invalid/"+fn,{
      method:"POST",body:JSON.stringify(body),headers:{"x-test-user":id,...headers}}));
    return {status:response.status,...await response.json(),http:response.status};
  }
  function webhook(id,valid=true,legacy=false,type="Transaction.Paid"){
    const wid=randomUUID(),timestamp=Math.floor(Date.now()/1000).toString();
    const body={type,timestamp:new Date().toISOString(),data:{paymentId:id,
      storeId:legacy?env.PORTONE_STORE_ID:env.PORTONE_INICIS_STORE_ID,transactionId:ledger.get(id)?.transactionId}};
    const key=legacy?env.PORTONE_WEBHOOK_SECRET:env.PORTONE_INICIS_WEBHOOK_SECRET;
    const signature=createHmac("sha256",Buffer.from(key,"base64")).update([wid,timestamp,JSON.stringify(body)].join(".")).digest("base64");
    return call("payment-webhook",body,"",{"webhook-id":wid,"webhook-timestamp":timestamp,
      "webhook-signature":"v1,"+(valid?signature:"invalid")});
  }
  function provider(id, status="PAID",legacy=false) {
    const row={id,status,transactionId:randomUUID(),currency:"KRW",method:{type:"PaymentMethodCard"},
      storeId:legacy?env.PORTONE_STORE_ID:env.PORTONE_INICIS_STORE_ID,
      channel:{pgProvider:legacy?"KCP_V2":"INICIS_V2",key:legacy?env.PORTONE_KCP_CHANNEL_KEY:env.PORTONE_INICIS_CHANNEL_KEY,type:"LIVE"},
      amount:{total:5900,cancelled:status==="CANCELLED"?5900:0}};
    ledger.set(id,row);
    return row;
  }
  return {db,query,client,user,other,adminId,slug:product.slug,env,provider,call,webhook,pg,cancels};
}
