/* USMID Kano demo: sample data, pages, roles and logic. Edit the sample data (D) below to change records. */
const LG=["Nasarawa","Fagge","Dala","Gwale","Tarauni","Kumbotso","Ungogo","Kano Municipal","Dawakin Tofa","Gezawa","Wudil","Bichi"],
OR=["Vigilante Group A","Neighbourhood Watch","Youth Safety Corps","Market Security Association","Farmers’ Guard Association"],
RO=["Team Leader","Patrol Officer","Checkpoint Officer","Coordinator","Records Officer"],
FN=["Abdullahi","Musa","Ibrahim","Aminu","Sani","Yusuf","Bashir","Hadiza","Zainab","Aisha","Usman","Garba","Lawan","Nasiru","Hauwa","Kabiru","Salisu","Rabiu","Fatima","Idris"],
LN=["Danladi","Yakubu","Bello","Mukhtar","Abubakar","Suleiman","Shehu","Tijjani","Gambo","Dauda","Haruna","Umar","Lawal","Ado"],
COST=[["Registration and data capture",500],["Verification, processing and enrolment",600],["Record creation and secure storage",300],["Administrative and deployment",700],["Plastic card production and personalisation",1200],["QR barcode generation and integration",300],["Quality control and card issuance",300],["Logistics and contingency",100]];
let s=11;const rnd=()=>(s=s*16807%2147483647)/2147483647,pick=a=>a[Math.floor(rnd()*a.length)];
const D=[];for(let i=0;i<64;i++){const x=rnd(),st=x<.6?"Verified":x<.8?"Pending":x<.9?"Suspended":"Rejected";
D.push({name:pick(FN)+" "+pick(LN)+" "+pick(LN),id:"KN-USMID-"+String(417+i*7).padStart(4,"0"),org:pick(OR),lga:pick(LG),ward:"Ward "+(1+Math.floor(rnd()*10)),role:pick(RO),status:st,
card:st==="Verified"&&rnd()<.7?"Issued":"Not issued",date:"2026-0"+(3+Math.floor(rnd()*7))+"-"+String(1+Math.floor(rnd()*27)).padStart(2,"0"),phone:"080"+String(Math.floor(rnd()*1e8)).padStart(8,"0"),
gn:i%13===5?"":pick(FN)+" "+pick(LN),gp:"081"+String(Math.floor(rnd()*1e8)).padStart(8,"0")})}
[[60,10],[61,22],[62,35]].forEach(([a,b])=>D[a].name=D[b].name);
const LOG=["Super Admin opened the personnel database","Verifying Officer checked KN-USMID-0417"];
const $=id=>document.getElementById(id),role=()=>$("role").value,mask=p=>role()==="Super Admin"||role()==="Registration Officer"?p:p.slice(0,4)+"•••••"+p.slice(-2);
const ini=n=>n.split(" ").map(w=>w[0]).slice(0,2).join("");
const log=t=>{LOG.unshift(role()+" "+t);LOG.length=Math.min(LOG.length,8)};
/* hero qr + verify */
new QRCode($("heroqr"),{text:"KN-USMID-0417",width:96,height:96});
$("vform").onsubmit=e=>{e.preventDefault();const v=$("vin").value.trim().toUpperCase(),p=D.find(d=>d.id===v),r=$("vres");
if(!v){r.innerHTML="<div class='vno'>Enter a USMID number to check.</div>";return}
if(!p){r.innerHTML="<div class='vno'>No record found for "+v+". Check the number and try again.</div>";return}
log("checked "+v);r.innerHTML=prof(p)};
const prof=p=>"<div class='pf'><div class='pic'><svg viewBox='0 0 60 74' width='84' aria-label='Photo placeholder'><circle cx='30' cy='28' r='14' fill='#0d4a36'/><path d='M4 74c2-22 14-30 26-30s24 8 26 30z' fill='#0d4a36'/></svg></div><div><h3 style='margin:0 0 4px'>"+p.name+"</h3><span class='chip "+p.status+"'>"+(p.status==="Verified"?"Verified and active":p.status)+"</span><dl><dt>USMID no.</dt><dd>"+p.id+"</dd><dt>Organisation</dt><dd>"+p.org+"</dd><dt>Designation</dt><dd>"+p.role+"</dd><dt>Area</dt><dd>"+p.lga+" LGA, "+p.ward+"</dd><dt>Registered</dt><dd>"+p.date+"</dd><dt>Card status</dt><dd>"+p.card+"</dd></dl></div></div>";
const vlog=()=>$("vlog").innerHTML=LOG.filter(t=>/checked/.test(t)).slice(0,6).map(t=>"<li>"+t+"</li>").join("")||"<li>No checks yet.</li>";
$("vform2").onsubmit=e=>{e.preventDefault();const v=$("vin2").value.trim().toUpperCase(),p=D.find(d=>d.id===v);$("vres2").innerHTML=!v?"<p>Enter a USMID number to check.</p>":!p?"<p>No record found for "+v+". Check the number and try again.</p>":(log("checked "+v),prof(p));vlog()};
$("vin").placeholder=D[0].id;$("vin2").placeholder=D[0].id;
/* database */
let page=0,sk="name",sd=1;const PS=10;
LG.forEach(l=>$("fl").add(new Option(l,l)));
function list(){const q=$("q").value.toLowerCase(),l=$("fl").value,st=$("fs").value;
return D.filter(d=>(!q||(d.name+d.id+d.org).toLowerCase().includes(q))&&(!l||d.lga===l)&&(!st||d.status===st)).sort((a,b)=>a[sk]>b[sk]?sd:-sd)}
function rows(){const L=list(),mx=Math.max(0,Math.ceil(L.length/PS)-1);page=Math.min(page,mx);
$("tb").innerHTML=L.slice(page*PS,page*PS+PS).map(d=>"<tr data-i='"+d.id+"'><td><span class='av'>"+ini(d.name)+"</span>"+d.name+"</td><td>"+d.id+"</td><td>"+d.org+"</td><td>"+d.lga+"</td><td>"+d.role+"</td><td><span class='chip "+d.status+"'>"+d.status+"</span></td><td><span class='chip "+d.card.split(" ")[0]+"'>"+d.card+"</span></td></tr>").join("")||"<tr><td colspan=7>No officers match these filters. Clear a filter to see more.</td></tr>";
$("cnt").textContent="Showing "+Math.min(L.length,page*PS+1)+"–"+Math.min(L.length,page*PS+PS)+" of "+L.length;
$("rolenote").textContent=role()==="Verifying Officer"?"Verifying Officer view: contact numbers are masked and records are read-only.":role()==="Registration Officer"?"Registration Officer view: you can edit records but cannot suspend cards.":"Super Admin view: full access to every record and action."}
["q","fl","fs"].forEach(i=>$(i).oninput=()=>{page=0;rows()});
$("pv").onclick=()=>{page=Math.max(0,page-1);rows()};$("nx").onclick=()=>{page++;rows()};
document.querySelectorAll("th").forEach(h=>h.onclick=()=>{sd=sk===h.dataset.k?-sd:1;sk=h.dataset.k;rows()});
$("tb").onclick=e=>{const r=e.target.closest("tr");if(r&&r.dataset.i)open(r.dataset.i)};
$("csv").onclick=()=>{if(role()==="Verifying Officer"){alert("Verifying Officers cannot export records.");return}
const c="Name,USMID,Organisation,LGA,Role,Status,Card\n"+list().map(d=>[d.name,d.id,d.org,d.lga,d.role,d.status,d.card].join(",")).join("\n");
const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([c],{type:"text/csv"}));a.download="usmid-demo.csv";a.click();log("exported CSV")};
function open(id){const d=D.find(x=>x.id===id);log("opened "+id);
$("cf").innerHTML="<div class='hd'><span>KANO STATE · USMID</span><span>★</span></div><div class='row'><div class='ph'>"+ini(d.name)+"</div><div><b>"+d.name+"</b>"+d.org+"<br>"+d.role+" · "+d.lga+" LGA<div class='no'>"+d.id+"</div></div></div><div class='band'></div>";
$("cb").innerHTML="<div class='hd'><span>Verify by scanning</span><span>"+d.status+"</span></div><div class='row'><div class='qr' id='dq'></div><small>Guarantor: "+(d.gn||"Not provided")+"<br>Issued: "+d.date+"</small></div><div class='band'></div>";
new QRCode($("dq"),{text:d.id,width:72,height:72});$("dn2").textContent=d.name;
$("dl").innerHTML="<dt>USMID</dt><dd>"+d.id+"</dd><dt>Organisation</dt><dd>"+d.org+"</dd><dt>Area</dt><dd>"+d.lga+", "+d.ward+"</dd><dt>Registered</dt><dd>"+d.date+"</dd><dt>Status</dt><dd>"+d.status+"</dd><dt>Phone</dt><dd>"+mask(d.phone)+"</dd><dt>Guarantor</dt><dd>"+(d.gn?d.gn+" · "+mask(d.gp):"Missing")+"</dd>";
const R=role();$("acts").innerHTML=R==="Verifying Officer"?"<small>Read-only access for this role.</small>":(R==="Super Admin"?"<button class='btn' id='sus'>"+(d.status==="Suspended"?"Reactivate":"Suspend")+"</button> ":"")+"<button class='btn alt' id='iss'>Issue card</button>";
if($("sus"))$("sus").onclick=()=>{d.status=d.status==="Suspended"?"Verified":"Suspended";log(d.status.toLowerCase()+" "+id);rows();$("dlg").close()};
if($("iss"))$("iss").onclick=()=>{if(d.status!=="Verified"){alert("Only verified officers can be issued a card.");return}d.card="Issued";log("issued card to "+id);rows();$("dlg").close()};
$("dlg").showModal()}
$("cl").onclick=()=>$("dlg").close();
/* dashboard */
function dash(){const c=k=>D.filter(d=>d.status===k).length,ci=D.filter(d=>d.card==="Issued").length;
$("kp").innerHTML=[["Registered",D.length],["Verified",c("Verified")],["Pending",c("Pending")],["Cards issued",ci],["Suspended",c("Suspended")]].map(a=>"<div class='k'><b>"+a[1]+"</b><span>"+a[0]+"</span></div>").join("");
const by=LG.map(l=>[l,D.filter(d=>d.lga===l).length]).sort((a,b)=>b[1]-a[1]).slice(0,8),m=by[0][1];
$("bars").innerHTML=by.map(a=>"<div class='bl'><span>"+a[0]+"</span><div class='bt'><i style='width:"+a[1]/m*100+"%'></i></div><b>"+a[1]+"</b></div>").join("");
const cs={Verified:"#157a58",Pending:"#c8a13a",Suspended:"#b3362e",Rejected:"#7b8a82"};let acc=0;
$("don").style.background="conic-gradient("+Object.keys(cs).map(k=>{const a=acc/D.length*100;acc+=c(k);return cs[k]+" "+a+"% "+acc/D.length*100+"%"}).join(",")+")";$("dn").textContent=D.length;
$("lg").innerHTML=Object.keys(cs).map(k=>"<span><i style='background:"+cs[k]+"'></i>"+k+" "+c(k)+"</span>").join("");
const P=[["Planning and coordination",100],["Registration and data capture",100],["Database development",72],["Verification and quality control",46],["USMID production",22],["Deployment and administration",0]];
$("pipe").innerHTML=P.map(a=>"<div class='bl' style='grid-template-columns:190px 1fr 40px'><span>"+a[0]+"</span><div class='bt'><i style='width:"+a[1]+"%'></i></div><b>"+a[1]+"%</b></div>").join("");
const nm={};D.forEach(d=>nm[d.name]=(nm[d.name]||0)+1);
const q=D.filter(d=>nm[d.name]>1||!d.gn).map(d=>"<li><b>"+d.name+"</b> ("+d.id+")<br><small>"+(nm[d.name]>1?"Possible duplicate name":"Guarantor details missing")+"</small></li>");
$("qc").innerHTML=q.slice(0,6).join("")+"<li><small>"+q.length+" records need review</small></li>";cost();pend();$("lgb").innerHTML=LOG.map(t=>"<li>"+t+"</li>").join("")}
function cost(){const n=Math.max(1,+$("n").value||0),f=v=>"₦"+(v).toLocaleString("en-NG");
$("ct").innerHTML=COST.map(a=>"<tr><td>"+a[0]+"</td><td>"+f(a[1])+"</td><td><b>"+f(a[1]*n)+"</b></td></tr>").join("")+"<tr><td><b>Total per officer</b></td><td><b>₦4,000</b></td><td><b>"+f(4000*n)+"</b></td></tr>"}
$("n").oninput=cost;
function pend(){const L=D.filter(d=>d.status==="Pending");$("pa").innerHTML=L.slice(0,6).map(d=>"<li><b>"+d.name+"</b> ("+d.id+") · "+d.org+"<br><button class='btn' data-a='"+d.id+"'>Approve</button> <button class='btn alt' data-r='"+d.id+"'>Reject</button></li>").join("")||"<li>No pending records.</li>"}
$("pa").onclick=e=>{const b=e.target.closest("button");if(!b)return;const id=b.dataset.a||b.dataset.r,d=D.find(x=>x.id===id);d.status=b.dataset.a?"Verified":"Rejected";log((b.dataset.a?"approved ":"rejected ")+id);dash()};
const fill=(id,a)=>a.forEach(x=>$(id).add(new Option(x,x)));fill("ro",OR);fill("rl",LG);fill("rr",RO);const mine=[];
const recent=()=>$("rrec").innerHTML=mine.map(d=>"<li><b>"+d.name+"</b> ("+d.id+")<br><small>"+d.org+" · "+d.lga+" · Pending approval</small></li>").join("")||"<li><small>No registrations yet. Fill in the form to add one.</small></li>";
$("rf").onsubmit=e=>{e.preventDefault();const n=$("rn").value.trim();if(!n)return;const d={name:n,id:"KN-USMID-"+String(417+D.length*7).padStart(4,"0"),org:$("ro").value,lga:$("rl").value,ward:$("rw").value||"Ward 1",role:$("rr").value,status:"Pending",card:"Not issued",date:new Date().toISOString().slice(0,10),phone:$("rp").value||"08000000000",gn:$("rg").value.trim(),gp:$("rq").value||"08100000000"};D.push(d);mine.unshift(d);log("registered "+d.id);$("rmsg").textContent=n+" was added as "+d.id+" and is waiting for Super Admin approval.";$("rf").reset();recent()};
/* routing, role, theme */
function route(){const h=(location.hash.slice(1)||"home");const v=["home","database","dashboard","registrar","verifier"].includes(h)?h:"home";const rr={dashboard:"Super Admin",registrar:"Registration Officer",verifier:"Verifying Officer"};if(rr[v])$("role").value=rr[v];
document.querySelectorAll(".view").forEach(e=>e.classList.toggle("on",e.id==="v-"+v));
document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.dataset.v===v));
if(v==="database")rows();if(v==="dashboard")dash();if(v==="registrar")recent();if(v==="verifier")vlog();window.scrollTo(0,0)}
addEventListener("hashchange",route);$("role").onchange=()=>{log("switched role");route()};
$("th").onclick=()=>{const r=document.documentElement,d=r.dataset.theme?r.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;r.dataset.theme=d?"light":"dark"};
route();