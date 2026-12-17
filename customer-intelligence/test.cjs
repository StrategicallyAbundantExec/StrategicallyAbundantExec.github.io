const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const html=fs.readFileSync(require('path').join(__dirname,'index.html'),'utf8'),code=html.split('<script>')[1].split('</script>')[0];
const nodes=new Map();const doc={getElementById(id){if(!nodes.has(id))nodes.set(id,{id,value:'',innerHTML:'',textContent:'',checked:false,disabled:false,addEventListener(){}});return nodes.get(id)}};
const ctx=vm.createContext({document:doc,console,Set,Map,Math,Number,Date,Blob,URL});
vm.runInContext(code,ctx);
vm.runInContext(`
function verify(condition,message){if(!condition) throw Error(message)}
verify(base.length===6,"account count");
verify(risk(base[0])===74,"baseline risk");
verify(risk({...base[0],issues:0})<risk(base[0]),"risk sensitivity");
verify(base.reduce((s,a)=>s+a.arr,0)===7860000,"ARR sum");
for(const a of base){const c=classify(a.notes); verify(c.matches[0]?.id===a.lead,"classification "+a.name+" "+JSON.stringify(c));}
verify(classify("zebra kiwi nonsense").matches.length===0,"abstention");
verify($("accounts").innerHTML.includes("Cedarline Health"),"table render");
$("filter").value="High";renderTable();verify(!$("accounts").innerHTML.includes("Evergreen Research"),"filter");
$("filter").value="";selected=base[5];renderAccount();verify($("results").innerHTML.includes("Network-as-a-Service"),"selection");
$("review").checked=true;resetBrief();verify(!$("build").disabled,"review enables");buildBrief();
verify(briefText.includes("Evergreen Research")&&briefText.includes("weighted opportunity"),"brief");verify(promptText.includes("ONLY"),"prompt");
$("notes").value="edited";invalidate();verify($("build").disabled&&$("copy").disabled,"stale brief invalidated");
console.log("Risk, totals, all 6 classifications, abstention, table, filter, account selection, review, brief and invalidation passed");
`,ctx)
