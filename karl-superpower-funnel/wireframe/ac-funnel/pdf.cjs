const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const d=process.argv[2];
await p.goto('file://'+d+'/pdf.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:d+'/../Karl-Jacobi-AC-Funnel-Wireframe.pdf',format:'Letter',printBackground:true,preferCSSPageSize:true});await b.close();})();
