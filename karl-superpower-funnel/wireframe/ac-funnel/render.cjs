const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const dir=process.argv[2];const out={};
for(const [n,w] of [['desktop',1440],['mobile',390]]){const p=await b.newPage({viewport:{width:w,height:900},deviceScaleFactor:2});
await p.goto('file://'+dir+'/wireframe-ac.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
out[n]=await p.evaluate((n)=>{const sel=n==='desktop'?'body>section,body>div,.main>.blk,.faq':'body>section,body>div,.blk,.main>.mob,.card,.t,.step,.faq>div,.ow,.benefits';const ys=new Set();for(const e of document.querySelectorAll(sel)){if(e.offsetParent===null&&e.tagName!=='BODY')continue;const r=e.getBoundingClientRect();ys.add(Math.round(r.top+scrollY));}return {h:document.body.scrollHeight,ys:[...ys].sort((a,b)=>a-b)};},n);
await p.screenshot({path:dir+'/ac-'+n+'.png',fullPage:true});await p.close();}
fs.writeFileSync(dir+'/bounds.json',JSON.stringify(out));await b.close();})();
