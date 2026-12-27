// Each illustration uses a zero baseline. Run after editing data/guide-charts.json.
import {readFile,mkdir,writeFile} from "node:fs/promises";
import sharp from "sharp";
const charts=JSON.parse(await readFile("data/guide-charts.json","utf8"));
await mkdir("public/study",{recursive:true});
const safe = t=>String(t).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const text=(x,y,size,t,color="#10243e",weight=600,anchor="start")=>
  `<text x="${x}" y="${y}" font-weight="${weight}" font-size="${size}" text-anchor="${anchor}" fill="${color}">${safe(t)}</text>`;
const alt={};
for(const [slug,id,title,subtitle,...rows] of charts){
  const note=rows.pop();
  const label=slug.replace(/-(?=\d급)/," ");
  const max=Math.max(...rows.map(row=>row[1]));
  const color="#135cda";
  let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Malgun Gothic, Noto Sans CJK KR, sans-serif"><rect width="1200" height="630" fill="#f1f6fe"/>';
  svg+=text(54,65,29,"PASSMATE    /    "+label,color,700);
  svg+=text(54,143,52,title)+text(54,201,32,subtitle,"#394f6c",400);
  for(const [i,[name,n,units]] of rows.entries()){
    const y=(rows.length===2?314:278)+i*(rows.length===2?121:94);
    svg+=text(54,y+10,32,name);
    svg+='<rect x="340" y="'+(y-21)+'" width="575" height="42" rx="9" fill="#dce7f7"/>';
    svg+='<rect x="340" y="'+(y-21)+'" width="'+(575*n/max)+'" height="42" rx="9" fill="'+(i===rows.length-1?color:"#6698d2")+'"/>';
    svg+=text(1146,y+11,35,n.toLocaleString("ko-KR")+" "+units,"#143d77",700,"end");
  }
  const captionSize=Math.min(32,Math.floor(1080/[...note].reduce((n,c)=>n+(/[가-힣]/.test(c)?1:.56),0)));
  svg+='<rect x="0" y="528" width="1200" height="102" fill="#102c54"/>'+text(54,590,captionSize,note,"white",500)+'</svg>';
  await sharp(Buffer.from(svg)).png({palette:true}).toFile("public/study/"+id+".png");
  alt[slug]={image:"/study/"+id+".png",alt:label+" "+title+". "+rows.map(([a,b,c])=>a+" "+b+" "+c).join(", ")+". "+note};
}
await writeFile("data/guide-illustrations.generated.json",JSON.stringify(alt,null,2)+"\n");
