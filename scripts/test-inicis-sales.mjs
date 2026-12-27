// No production credentials or external traffic. PortOne I/O and auth are fixtures.
// The SQL, Edge code, webhook verifier, processor and download signer are the real implementations.
import assert from "node:assert/strict";
import { createHash,randomUUID } from "node:crypto";
import { createServer } from "node:http";
import { spawnSync } from "node:child_process";
import { once } from "node:events";
import { setup } from "./fixtures/inicis-edge.mjs";

const {db,query,client,user,other,adminId,slug,env,provider,call,webhook,pg,cancels}=await setup();
const checkout=(key=randomUUID())=>call("payment-start",{productSlugs:[slug],idempotencyKey:key});
const sync=(paymentId,who=user)=>call("payment-sync",{paymentId},who);
const consent=orderId=>call("order-consent",{orderId,policyKey:"digital_content_immediate_delivery",policyVersion:"2026-12-11"});
const state=async orderId=>(await query("select status,fulfillment_status from orders where id=$1",[orderId]))[0];
const countJobs=async id=>(await query("select count(*) n from issuance_jobs where order_id=$1",[id]))[0].n;
const hash=(b,algo="sha256",enc="hex")=>createHash(algo).update(b).digest(enc);
async function test() {
  assert.equal((await checkout()).http,503);
  env.PORTONE_INICIS_SALES_ENABLED="true";
  const saved=env.PORTONE_INICIS_CHANNEL_KEY;
  delete env.PORTONE_INICIS_CHANNEL_KEY;
  assert.equal((await checkout()).http,503);
  env.PORTONE_INICIS_CHANNEL_KEY=saved;
  assert.equal((await call("payment-start",{productSlug:slug,price:1})).http,400);
  assert.equal((await call("payment-start",{productSlug:slug},"")).http,401);
  const key=randomUUID();
  const order=await checkout(key);
  const {orderId:id,paymentId:pid}=order;
  assert.equal(order.http,200);
  assert.equal(order.provider,"portone_inicis");
  assert.match(pid,/^[a-z0-9-]{1,40}$/);
  assert.equal(order.channelKey,saved);
  assert.equal(order.amountKrw,5900);
  assert.equal((await checkout(key)).paymentId,pid);
  assert.equal((await sync(pid)).http,202);
  const paid=provider(pid);
  assert.equal((await sync(pid,other)).http,404);
  assert.equal((await webhook(pid,false)).http,400);
  assert.equal((await sync(pid)).error,"order_consent_missing");
  assert.equal((await consent(id)).http,200);
  for (const [obj,field,bad] of [[paid,"currency","USD"],[paid,"id","unrelated"],[paid.amount,"total",1],
    [paid.channel,"type","TEST"],[paid.channel,"pgProvider","KCP"],[paid.channel,"key","other"],
    [paid,"status","PARTIAL_CANCELLED"],[paid.amount,"cancelled",100],[paid.method,"type","PaymentMethodTransfer"]]) {
    const prev=obj[field];obj[field]=bad;
    assert.equal((await sync(pid)).http,409,field);
    obj[field]=prev;
  }
  assert.equal(await countJobs(id),0);
  paid.cancellations=[{status:"REQUESTED"}];
  assert.equal((await sync(pid)).http,202);
  assert.equal(await countJobs(id),0);
  delete paid.cancellations;
  assert.equal((await webhook(pid)).result,"paid");
  assert.equal((await webhook(pid)).result,"duplicate");
  assert.equal((await sync(pid)).result,"already_applied");
  assert.equal((await sync(pid)).result,"duplicate");
  assert.equal(await countJobs(id),3);
  console.log("PASS checkout, consent, owner, signed webhook, provider & amount checks, replay, exactly three jobs");

  const [{id:entitlementId}]=await query("select id from entitlements where source_order_id=$1 and status='active'",[id]);
  const download=(artifactCode,who=user)=>call("download-url",{artifactCode,entitlementId},who);
  assert.equal((await download("core")).http,409);
  const jobs=[];
  for(let n=0;n<3;n++)jobs.push((await query("select * from claim_issuance_job('pm-local-only',300)"))[0]);
  assert.equal((await query("select * from claim_issuance_job('pm-local-only',300)")).length,0);
  assert.deepEqual(jobs.map(j=>j.artifact_code).sort(),["check","core","sheet"]);
  const args=["-B","-X","utf8","scripts/fixtures/issue-notes.py"];
  if (process.env.PM_QA_RELEASE) args.push(process.env.PM_QA_RELEASE);
  const run=spawnSync(process.env.PYTHON||"python",args,{input:JSON.stringify(jobs),encoding:"utf8",maxBuffer:64*1024*1024});
  if(run.status!==0)throw Error(run.stderr?.slice(-750)||String(run.error));
  const files=JSON.parse(run.stdout);
  const byKey=new Map();
  for(const [i,file] of files.entries()){
    const job=jobs[i], bytes=Buffer.from(file.body,"base64");
    assert.equal(hash(bytes),file.sha256);
    assert.equal(bytes.length,file.size_bytes);
    assert.equal(bytes.subarray(0,5).toString(),"%PDF-");
    byKey.set("/"+file.storage_key,bytes);
    await query("select complete_issuance_job($1,$2,$3,$4,$5)",[job.job_id,job.lease_token,file.storage_key,file.sha256,bytes.length]);
    if(i<2) assert.equal((await download(file.code)).http,409);
    console.log("PASS issued",file.code,file.pages,"pages with correct order stamp and hash");
  }
  assert.equal((await state(id)).fulfillment_status,"ready");
  assert.equal((await download("core",other)).http,409);
  assert.equal((await download("invalid")).http,400);

  // Loopback stand-in for nginx secure_link. Files never leave this machine.
  let clock=Math.floor(Date.now()/1000);
  const server=createServer((req,res)=>{
    const u=new URL(req.url,"http://127.0.0.1");
    const rawName=req.url.split("&name=")[1];
    const exp=Number(u.searchParams.get("expires"));
    const sig=hash(String(exp)+u.pathname+rawName+" "+env.NAS_DOWNLOAD_SECRET,"md5","base64url");
    const data=byKey.get(u.pathname);
    if(!data||sig!==u.searchParams.get("md5"))return res.writeHead(403).end();
    if(exp<clock)return res.writeHead(410).end();
    res.writeHead(200,{"Content-Type":"application/pdf","Cache-Control":"private, no-store"}).end(data);
  });
  server.listen(0,"127.0.0.1");
  await once(server,"listening");
  try{
    const get=link=>fetch("http://127.0.0.1:"+server.address().port+link.pathname+link.search);
    let savedLink;
    for(const f of files){
      const link=await download(f.code);
      assert.equal(link.http,200);
      assert.equal(link.expiresIn,60);
      assert.equal(link.sha256,f.sha256);
      const u=new URL(link.url);
      assert.equal(u.hostname,"nas.invalid");
      const response=await get(u);
      assert.equal(response.status,200);
      assert.equal(hash(new Uint8Array(await response.arrayBuffer())),f.sha256);
      savedLink=u;
    }
    console.log("PASS 3 signed PDF downloads over loopback, SHA-256 and access restrictions");
    const refund=(who=adminId,amount=5900)=>call("admin-action",{action:"refund_inicis_full",orderId:id,expectedAmount:amount},who);
    assert.equal((await refund()).http,503);
    env.PORTONE_INICIS_REFUNDS_ENABLED="true";
    assert.equal((await refund(other)).http,403);
    assert.equal((await refund(adminId,1)).http,409);
    const actualTx=paid.transactionId;
    paid.transactionId=randomUUID();
    assert.equal((await refund()).http,409);
    paid.transactionId=actualTx;
    paid.cancellations=[{status:"REQUESTED"}];
    assert.equal((await refund()).http,202);
    delete paid.cancellations;
    paid.status="CANCELLED";paid.amount.cancelled=1;
    assert.equal((await refund()).error,"refund_amount_mismatch");
    paid.status="PAID";paid.amount.cancelled=0;
    assert.equal(cancels.length,0);
    pg.mode="error";
    assert.equal((await refund()).http,502);
    assert.equal((await state(id)).status,"paid");
    pg.mode="pending";
    assert.equal((await refund()).http,202);
    assert.equal((await state(id)).status,"paid");
    pg.mode="complete";
    const response=await refund();
    assert.equal(response.result,"refunded");
    assert.equal((await refund()).result,"already_refunded");
    assert.equal(cancels.length,3);
    assert.equal((await webhook(pid,true,false,"Transaction.Cancelled")).result,"already_applied");
    assert.deepEqual(await state(id),{status:"refunded",fulfillment_status:"revoked"});
    for(const f of files)assert.equal((await download(f.code)).http,409);
    const ent=await query("select status from entitlements where id=$1",[entitlementId]);
    assert.equal(ent[0].status,"revoked");
    assert.equal((await get(savedLink)).status,200); // existing capabilities last until expiry
    clock+=65;
    assert.equal((await get(savedLink)).status,410);
    console.log("PASS full refund, admin-only, rejection, pending, idempotent retry, all new links denied, old link expires");
  }finally{ server.close(); }
  for (const status of ["CANCELLED","FAILED"]) {
    const o=await checkout();
    assert.equal(o.http,200);
    provider(o.paymentId,status);
    assert.equal((await sync(o.paymentId)).result,status.toLowerCase());
    assert.equal(await countJobs(o.orderId),0);
  }
  const retry=await checkout();
  await consent(retry.orderId);
  const row=provider(retry.paymentId);
  assert.equal((await sync(retry.paymentId)).result,"paid");
  row.status="CANCELLED"; row.amount.cancelled=5900;
  assert.equal((await webhook(retry.paymentId,true,false,"Transaction.Cancelled")).result,"refunded");
  assert.equal((await query("select count(*) n from issuance_jobs where order_id=$1 and status='cancelled'",[retry.orderId]))[0].n,3);
  console.log("PASS abandoned payment cancellation, failed payment, refund before worker and cancelled queue");
  const legacy="pm-"+randomUUID();
  const old=await client.rpc("create_direct_checkout",{p_user_id:other,p_product_slug:slug,p_product_slugs:[slug],
    p_provider:"portone_kcp",p_merchant_order_id:legacy,p_idempotency_key:randomUUID()});
  assert(old.data);
  provider(legacy,"PAID",true);
  assert.equal((await webhook(legacy,true,false)).result,"unknown_payment");
  assert.equal((await webhook(legacy,true,true)).result,"paid");
  assert.equal((await sync(legacy,other)).result,"already_applied");
  console.log("PASS historical KCP isolated from KG store");
}
try { await test(); } finally { await db.close(); }
