const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
class Element {
 constructor(tag='div'){this.tag=tag;this.children=[];this.value='';this.checked=false;this.disabled=false;this.textContent='';this.innerHTML='';this.events={};}
 append(...c){this.children.push(...c)} replaceChildren(...c){this.children=c} setAttribute(){} addEventListener(n,f){this.events[n]=f} remove(){} click(){this.onclick?.()} select(){} scrollIntoView(){}
 querySelectorAll(tag){let a=[];for(const c of this.children){if(c instanceof Element){if(c.tag===tag)a.push(c);a.push(...c.querySelectorAll(tag));}}return a}
}
const els={};const get=id=>els[id]??=new Element();let exported;
const mock={getElementById:get,createElement:t=>{const e=new Element(t);if(t==='a')e.click=()=>{exported=e.download};return e},createTextNode:t=>t,body:new Element(),querySelectorAll:()=>[]};
const ctx=vm.createContext({document:mock,navigator:{clipboard:{writeText:async()=>{}}},Intl,Blob,URL,setTimeout:()=>{},console});
const code=fs.readFileSync(__dirname+'/index.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];vm.runInContext(code,ctx);
const run=s=>vm.runInContext(s,ctx);
assert.equal(run('accounts.length'),8);assert.equal(run('flows.length'),7);assert.equal(run('accounts.reduce((s,a)=>s+a.mrr*12,0)'),1827600);
assert.equal(get('accounts').children.length,8);get('segment').value='SLED';get('segment').onchange();assert.equal(get('accounts').children.length,4);
get('accountSelect').value='S01';get('accountSelect').onchange();assert.match(get('evidence').textContent,/S01/);
run("flow=flows.find(f=>f.id==='security');renderAll()");assert.match(get('draft').textContent,/SASE/);assert.equal(get('copy').disabled,true);get('gate').checked=true;get('gate').onchange();assert.equal(get('copy').disabled,false);get('downloadPrompt').onclick();assert.equal(exported,'security-copilot-prompt.txt');
get('manual').value='30';get('assisted').value='12';get('frequency').value='5';get('rate').value='0';get('manual').oninput();assert.match(get('benchSummary').textContent,/1.50 hours/);assert.equal(get('saveRun').disabled,true);get('validation').querySelectorAll('input').forEach(i=>i.checked=true);run('benchmark()');assert.equal(get('saveRun').disabled,false);get('saveRun').onclick();assert.equal(get('runs').children.length,1);
for(const id of ['renewal','brief','security','meeting','qbr','crm','daily']){run("flow=flows.find(f=>f.id==="+JSON.stringify(id)+");renderAll()");assert.ok(get('draft').textContent.length>100);assert.ok(get('prompt').value.includes('EVIDENCE'));assert.equal(get('gate').checked,false)}
get('csv').onclick();assert.equal(exported,'synthetic-customer-portfolio.csv');get('exportRuns').onclick();assert.equal(exported,'copilot-benchmark.csv');get('clearRuns').onclick();assert.equal(get('runs').children.length,0);console.log('PASS: synthetic totals, segmentation, account selection, all seven workflows, review gate, prompt and CSV downloads, benchmark calculation/log and reset.');
