"use strict";
const navText={zh:{switch:"EN",theme:"深色",light:"浅色"},en:{switch:"中文",theme:"Dark",light:"Light"}};
const c=window.COURSE, all=window.ENTRIES;
const $=id=>document.getElementById(id);
const loc=new URL(location.href);
let en=loc.searchParams.get("lang")==="en", dark=loc.searchParams.has("theme")?loc.searchParams.get("theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const t=(zh,eng)=>en?eng:zh, pair=a=>a[Number(en)];
const msg=(id,text)=>$(id).textContent=text;
const add=(parent,tag,text,cls)=>{
 const el=document.createElement(tag);
 el.textContent=text;
 if(cls)el.className=cls;
 parent.appendChild(el);
 return el;
};
const toggle=(button,yes)=>button.setAttribute("aria-pressed",String(yes));
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[\s·–—-]/gu,"");
let selected=all.find(x=>x.id===loc.searchParams.get("id"))||all.find(x=>x.id===c.first)||all[0],mode="question";
function sync(){
 loc.searchParams.set("lang",en?"en":"zh");
 loc.searchParams.set("theme",dark?"dark":"light");
 if(selected)loc.searchParams.set("id",selected.id);
 else loc.searchParams.delete("id");
 loc.hash=location.hash;
 if(location.protocol!=="file:")history.replaceState(null,"",loc);
}
function link(el,url,label){
 el.href=url;el.textContent=label;
}
function prompt(item,cmd){
 const intent=c.drill?(mode==="question"?
 t("只返回题面、题图路径、题号和题源。保留原条件，等我作答后再给提示或解答。","Return only the problem, figure paths, ID and source. Preserve the given conditions. Wait for my attempt before giving hints or solutions."):
 t("只解释选定的"+pair(c.views[mode])+"，标明题源及 answer.origin。","Explain only the requested view ("+pair(c.views[mode])+"). Cite the source and answer.origin.")):
 pair(item.request);
 return t("使用 "+c.repo+" 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 "+cmd+"。"+intent+"附上实测命令和出处。"+c.guard[0]+" 执行失败就报告原因。",
 "Use a local checkout of "+c.repo+". Read AGENTS.md and preserve existing changes. From the root run "+cmd+". "+intent+" Cite the command and sources. "+c.guard[1]+" Report any failure.");
}
function pick(){
 msg("confirmation","");
 const panel=$("selection"), methods=$("methods");
 panel.replaceChildren();methods.replaceChildren();
 const none=!selected;
 for(const id of ["copy","prompt-copy"])$(id).disabled=none;
 $("visit").hidden=none;
 if(none){
  add(panel,"b",t("没有找到匹配内容","No matching results"));
  msg("note",t("试试更短的关键词，或清除搜索框。","Shorten or clear the search term."));
  msg("example","—");msg("prompt","—");return;
 }
 const x=selected;
 add(panel,"span",x.id,"tag");
 add(panel,"b",t(x.title,x.en));
 add(panel,"p",c.drill?x.source.section+" · "+x.source.page:pair(x.evidence));
 if(c.drill){
  for(const view of ["question",...x.methods]){
   const b=add(methods,"button",pair(c.views[view]));
   toggle(b,view===mode);
   b.onclick=()=>{mode=view;pick();methods.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  }
 }
 const cmd=c.drill?"node cli.mjs show "+x.id+(mode==="question"?"":" "+mode):x.command;
 const note=c.drill?(mode==="question"?t("先独立作答。此命令只取题面和出处。","Try it first. This command retrieves the prompt and source only."):t("这条命令包含所选解答。","This command includes the selected answer.")):pair(x.expected);
 msg("note",note);
 link($("visit"),c.drill?"../?q="+encodeURIComponent(x.id):x.url,c.drill?t("打开练习题 ↗","Open exercise ↗"):t("查看源文件 ↗","Inspect source ↗"));
 msg("example",cmd);msg("prompt",prompt(x,cmd));
}
function find(reset){
 const terms=$("lookup").value.trim().split(/\s+/u).map(norm).filter(Boolean);
 const matches=all.filter(x=>{
  const text=norm([x.id,x.title,x.en,...(x.tags||[]),x.chapter,x.source?.section,x.path].join("|"));
  return terms.every(k=>text.includes(k));
 });
 const exact=matches.find(x=>x.id.toLowerCase()===$("lookup").value.trim().toLowerCase());
 if(exact)selected=exact;
 else if(reset||!matches.includes(selected))selected=matches[0];
 if(reset)mode="question";
 msg("hits",matches.length+" / "+all.length);
 const block=$("items");
 block.replaceChildren();
 for(const x of matches){
  const b=add(block,"button","");
  add(b,"span",x.id,"tag");add(b,"span",t(x.title,x.en));
  toggle(b,x===selected);
  b.onclick=()=>{
   selected=x;mode="question";
   for(const other of block.children)toggle(other,other===b);
   pick();sync();
  };
 }
 const chosen=block.querySelector('[aria-pressed="true"]');
 if(chosen)block.scrollTop=Math.max(0,chosen.offsetTop-block.firstElementChild.offsetTop-50);
 pick();
}
const rehearsal=window.PRODUCT_DATA, samples=rehearsal.cases;
const caseKeys=Object.keys(samples);
let draftCase=caseKeys[0],currentCase=caseKeys.includes(loc.searchParams.get("sample"))?loc.searchParams.get("sample"):caseKeys[0];
let priorDraft=null,classification="",observation=null;
const pretty=value=>JSON.stringify(value,null,2);
const natural=s=>typeof s==="string"&&s.trim().length>0;
function downloadFile(name,data,type){
 const a=document.createElement("a");
 const file=URL.createObjectURL(new Blob([data],{type}));
 a.download=name;a.href=file;document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(file),30000);
}
function assess(m){
 const result=[];
 const row=(ok,head,detail)=>result.push([Boolean(ok),head,detail]);
 const obj=m&&typeof m==="object"&&!Array.isArray(m);
 const base=obj&&m.schema_version===1&&natural(m.name)&&natural(m.version);
 row(base,t("技能身份","Skill identity"),base?t("名称、版本和格式版本齐全。","Name, version and schema version are present."):t("填写 name、version，并将 schema_version 设为数字 1。","Add name and version, then set schema_version to the number 1."));
 const files=Array.isArray(m?.files)?m.files:[];
 const valid=files.every(natural);
 const blocked=[".env",".git","__pycache__","node_modules",".venv","sessions","installed.json"];
 const invalidName=x=>[...x].some(ch=>ch.charCodeAt(0)<32||'<>"|?*'.includes(ch))||
   /^(CON|PRN|AUX|NUL|CONIN[$]|CONOUT[$]|(COM|LPT)[123456789¹²³])$/i.test(x.split(".")[0].trimEnd());
 const problem=files.findIndex(f=>!natural(f)||f.includes(":")||f.includes(String.fromCharCode(92))||
   f.toLowerCase()==="delivery.json"||/[.](zip|7z|dll|exe|pyc)$/i.test(f)||
   f.toLowerCase().split("/").some(x=>!x||invalidName(x)||/[. ]$/.test(x)||blocked.includes(x)||x.startsWith(".env.")));
 const entry=files.includes("SKILL.md");
 const unique=valid&&new Set(files.map(x=>x.toLowerCase())).size===files.length;
 const fileHint=!entry?t("在 files 中加入根目录的 SKILL.md。","List the root SKILL.md in files."):
  problem!==-1?t("检查第 "+(problem+1)+" 项。使用包内相对路径和合法的 Windows 文件名，去掉生成记录、环境文件和压缩包。","Check item "+(problem+1)+". Use relative paths and valid Windows names. Remove generated records, local environments and archives."):
  !unique?t("发现重复文件名。大小写不同的同名路径也会冲突。","Duplicate path. Check names differing only by case."):
  t(files.length+" 份文件，另生成发布清单与安装记录。",files.length+" files plus the manifest and installation record.");
 row(entry&&unique&&problem===-1,t("交付文件","Files to send"),fileHint);
 const modules=lang=>files.filter(x=>typeof x==="string"&&x.startsWith("references/"+lang+"/")&&x.endsWith(".md")).map(x=>x.split("/").slice(2).join("/"));
 const zh=new Set(modules("zh-CN")),english=new Set(modules("en"));
 const missing=[...[...zh].filter(f=>!english.has(f)).map(f=>"references/en/"+f),...[...english].filter(f=>!zh.has(f)).map(f=>"references/zh-CN/"+f)];
 row(zh.size&&english.size&&!missing.length,t("双语模块","Language pairs"),missing.length?
  t("缺少 ","Missing ")+missing.slice(0,2).map(x=>x.slice(0,150)).join(" · "):
  zh.size?t(zh.size+" 对模块。还需要核对文中的步骤编号。",zh.size+" matched pair(s). Check step IDs in the files next."):
  t("在 references/zh-CN 和 references/en 各声明对应的 Markdown 文件。","Add matching Markdown files under references/zh-CN and references/en."));
 const req=m?.requirements, kinds=["bundle","rebuild","host","configure","input","unsupported"];
 const deps=Array.isArray(req)&&req.every(x=>x&&natural(x.id)&&natural(x.handling)&&kinds.includes(x.kind)&&
  (x.probe===undefined||(["command","env_present"].includes(x.probe?.type)&&natural(x.probe?.name))))&&
  new Set(req.map(x=>x.id.trim().toLowerCase())).size===req.length;
 row(deps,t("接收端依赖","Recipient setup"),deps?
   (req.length?t(req.length+" 项已声明。接收方仍需实测。",req.length+" declared. Confirm them on the target host."):t("空清单。再确认宿主是否还要提供工具。","Empty list. Confirm whether the host needs to supply a tool.")):
   t("requirements 应为数组。每项填写唯一 id、有效 kind 和 handling，使用 probe 时写 type 和 name。","Use a requirements array. Include a unique id, valid kind and handling. Optional probes need type and name."));
 return result;
}
function reviewManifest(){
 let results=[],data;
 const raw=$("manifest").value;
 try{
   if(raw.length>120000)throw Error();
   data=JSON.parse(raw);
   results=assess(data);
 }catch{
   results=[[false,"JSON",t("检查括号、双引号和逗号。请使用 120,000 字符以内的 JSON。","Check quotes, commas and braces. Use JSON under 120,000 characters.")]];
 }
 const failed=results.filter(r=>!r[0]).length;
 msg("pulse",failed?t(failed+" 处待检查",failed+" to review"):t("声明齐全","Fields complete"));
 $("pulse").classList.toggle("issue",!!failed);
 $("pcChecks").replaceChildren();
 for(const [ok,title,detail] of results){
    const li=add($("pcChecks"),"li","",ok?"good":"issue");
    add(li,"span",ok?"✓":"!");
    const wrap=add(li,"div","");
    add(wrap,"b",title);add(wrap,"p",detail);
 }
 $("takeList").disabled=failed>0;
 $("takeList").onclick=()=>{if(!failed)downloadFile("delivery.json",raw+"\n","application/json;charset=utf-8")};
 $("undoDraft").hidden=priorDraft===null;
}
function editPreset(key,example=""){
 const value=structuredClone(samples[key].manifest);
 if(example==="missing")value.files=value.files.filter(x=>!x.startsWith("references/en/"));
 if(example==="repeat")value.files.push("SKILL.md");
 const old=$("manifest").value;
 if(old&&old!==pretty(samples[draftCase].manifest)&&priorDraft===null)priorDraft=old;
 draftCase=key;
 $("manifest").value=pretty(value);$("manifest").scrollTop=0;reviewManifest();
}
function showSample(){
 const key=currentCase,data=samples[key],idx=caseKeys.indexOf(key);
 for(const b of document.querySelectorAll("[data-sample]")){
   toggle(b,b.dataset.sample===key);
   b.onclick=()=>{currentCase=b.dataset.sample;loc.searchParams.set("sample",currentCase);sync();showSample()};
 }
 msg("packLabel",t(data.fileCount+" 份文件 · 结构已核验",data.fileCount+" files · structure checked"));
 msg("pcName",key);
 msg("pcWhat",t([
  "把对象数组转换成 CSV。接收方要核对逗号、中文和 0 是否原样保留。",
  "把四行事项分组。只看输入的明确标记，原文和顺序都要保留。",
  "请接收方打开一张公开网页，记下最终网址、标题、时间和一个能复核的事实。"
 ][idx],[
  "Turn an array of objects into a CSV. Check that Chinese text, a comma inside a name and zero all survive.",
  "Group four lines using only their explicit markers. Preserve the original text and order.",
  "Open a public page on the receiving host. Record the final URL, title, time and one checkable fact."
 ][idx]));
 msg("requirement",t(["重建依赖 · Python 3.12 标准库。演练使用 "+rehearsal.python+"，没有安装额外的包。","纯指令 · 交付清单没有额外运行时。用下面的原始输入复验判断。","宿主依赖 · 核对浏览器能否实际读到页面。公开页面通过后，登录权限仍要另测。"][idx],
 ["Rebuilt dependency · Python 3.12 standard library. The rehearsal ran on "+rehearsal.python+" with no extra packages.","Instructions only · No extra runtime is declared. Check a decision against the original input.","Host dependency · Verify actual page access. Public access leaves account permissions untested."][idx]));
 link($("caseSource"),"samples/"+key+"/delivery.json",t("查看原始清单","Original manifest")+" ↗");
 $("loadList").onclick=()=>{editPreset(key);$("review").scrollIntoView();$("manifest").focus({preventScroll:true})};
 const pane=$("exampleView");
 pane.replaceChildren();
 if(idx===0){
   add(pane,"h3",t("分发包里的输入","Bundled input"));
   add(pane,"pre",data.input.map(v=>JSON.stringify(v)).join(",\n ").replace(/^/,"[").concat("]"),"trial-block");
   add(pane,"h3",t("实际转换结果 · 同机新目录","Observed CSV · same machine, new folder"));
   add(pane,"pre",data.output,"trial-block").id="checkedCsv";
   const a=add(pane,"div","","tools-row");
   add(a,"button",t("下载实测 CSV","Save CSV"),"cta primary").onclick=()=>downloadFile("observed.csv",data.output,"text/csv;charset=utf-8");
   const input=add(a,"a","","");
   link(input,"samples/input.json",t("取输入文件","Download input")+" ↓");input.download="input.json";
 }else if(idx===1){
   add(pane,"h3",t("原始事项","Original lines"));
   add(pane,"pre",data.input.join("\n"),"trial-block");
   add(pane,"p",t("最后一行应该放在哪一组？","How should you classify the last line?"));
   const a=add(pane,"div","","tools-row");
   for(const answer of ["TODO","DONE","BLOCKED","unknown"]){
     const b=add(a,"button",answer);toggle(b,classification===answer);
     b.onclick=()=>{classification=answer;showSample();Array.from($("exampleView").querySelectorAll("button")).find(el=>el.textContent===answer).focus({preventScroll:true})};
   }
   const result=add(pane,"p",classification===""?"":classification==="unknown"?
    t("正确。check tomorrow 没有状态标记，应保留原文放入 unknown。","Correct. There is no explicit marker. Keep “check tomorrow” unchanged under unknown."):
    t("再核对一下。最后一行没有明确状态，不能仅凭语气推断。","Look again. The last line has no status marker. Do not infer status from its wording."));
   result.id="trialReply";result.setAttribute("role","status");
 }else{
   add(pane,"h3",t("用当前公开页面试一次","Try an observation on this page"));
   add(pane,"p",t("只记录页面标题、浏览器时间和下方可见的步骤标题。网址省略查询参数。","Use the page title, browser timestamp and visible setup heading below. Omit query parameters from the URL."));
   if(observation)add(pane,"pre",pretty(observation),"trial-block").id="observed";
   const buttons=add(pane,"div","","tools-row");
   add(buttons,"button",t("读取当前页面","Read this page"),"cta primary").onclick=()=>{
    observation={url:location.origin+location.pathname,title:document.title,observedAt:new Date().toISOString(),heading:document.querySelector("#handoff h2").innerText.trim()};
    showSample();
   };
   if(observation)add(buttons,"button",t("保存记录","Save record"),"textlink").onclick=()=>downloadFile("page-evidence.json",pretty(observation)+"\n","application/json;charset=utf-8");
 }
}
let editorReady=false;
function product(){
 if(!editorReady){editPreset(currentCase);editorReady=true}
 $("resetDraft").onclick=()=>editPreset(draftCase);
 $("manifest").oninput=()=>{priorDraft=null;reviewManifest()};
 $("omit").onclick=()=>editPreset(draftCase,"missing");
 $("repeat").onclick=()=>editPreset(draftCase,"repeat");
 $("undoDraft").onclick=()=>{if(priorDraft!==null){$("manifest").value=priorDraft;priorDraft=null;reviewManifest()}};
 $("pythonHelp").href=c.repo+t("#快速开始","/blob/main/README.en.md#quick-start");
 $("takeRun").onclick=()=>take($("pcRun").textContent);
 reviewManifest();showSample();
}

function render(){
 document.documentElement.lang=en?"en":"zh-CN";
 document.documentElement.dataset.theme=dark?"dark":"light";
 document.title=c.name+" · "+pair(c.title);
 const nav=navText[en?"en":"zh"];
 msg("language",nav.switch);msg("theme",dark?nav.light:nav.theme);
 toggle($("theme"),dark);
 msg("runtime",c.runtime);
 msg("heading",pair(c.heading)); msg("introSearch",pair(c.search));
 $("lookup").placeholder=pair(c.placeholder);
 msg("source-title",pair(c.sourceTitle));msg("source",pair(c.source));
 msg("limits",pair(c.limits));msg("rights",pair(c.rights));
 link($("docs"),c.docs[Number(en)],t("使用手册 ↗","User guide ↗"));
 link($("maintain"),c.maintain,t("维护说明 ↗","Maintenance ↗"));
 $("assets").replaceChildren();
 for(const [name,url] of c.assets)link(add($("assets"),"a",name),url,name);
 for(const el of document.querySelectorAll("[data-label]")){
   el.setAttribute("aria-label",pair(el.dataset.label.split("|")));
 }
 if(typeof product==="function")product();
 find(false);
 document.body.dataset.ready="true";
}
let notification;
async function take(text){
 try{
   await navigator.clipboard.writeText(text);
   msg("notice",t("已复制","Copied"));
   $("notice").hidden=false;
   clearTimeout(notification);
   notification=setTimeout(()=>$("notice").hidden=true,2400);
 }catch{
   const manual=add(document.body,"dialog","","manual");
   const field=add(manual,"textarea",text);
   field.value=text;
   const done=add(manual,"button",t("完成","Done"));
   done.onclick=()=>manual.close();
   manual.onclose=()=>manual.remove();
   manual.showModal();field.focus();field.select();
 }
}
function chooseTask(id,scroll=true){
 $("lookup").value=id;find(true);sync();
 if(scroll)$("find").scrollIntoView();
}
for(const button of document.querySelectorAll("[data-task]"))button.onclick=()=>chooseTask(button.dataset.task);
for(const button of document.querySelectorAll("[data-prompt]"))button.onclick=()=>{
 const x=all.find(a=>a.id===button.dataset.prompt);
 if(!x)return;
 const command=c.drill?"node cli.mjs show "+x.id:x.command;
 const prev=mode;mode="question";
 const text=prompt(x,command);mode=prev;
 take(text);
};
$("lookup").oninput=()=>{find(true);sync()};
$("copy").onclick=()=>take($("example").textContent);
$("prompt-copy").onclick=()=>take($("prompt").textContent);
$("language").onclick=()=>{en=!en;render();sync()};
$("theme").onclick=()=>{dark=!dark;render();sync()};
render();
