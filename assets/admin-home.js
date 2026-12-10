import {auth,db,$,el,message,friendlyError,onAuthStateChanged,doc,getDoc,getDocs,collection,statusLabel,roleStatus,date} from "./firebase-careers.js";
import {wireAuth,session} from "./careers-auth.js";
wireAuth();
let epoch=0,request=0,authorized=false;
const states=["submitted","review","interview","recommended","selected","not-selected","withdrawn"];
const millis=t=>t?.toMillis()||0;
const route=(id,review=false)=>"recruitment-admin.html?position="+encodeURIComponent(id)+(review?"#app-heading":"");
function reset(){for(const k of ["open","total","review","drafts"])$("dash-"+k).textContent="—";for(const id of ["attention-list","pipeline","recent-activity"])$(id).replaceChildren(el("p","Loading…","muted"));$("dashboard-time").textContent="Loading current records…"}
function row(title,detail,right,href){const a=el("a",undefined,"dashboard-row");a.href=href;const s=el("span");s.append(el("strong",title),el("small",detail));a.append(s,el("span",right,"count"));return a}
async function load(){
 if(!authorized)return;const token=epoch,seq=++request;const valid=()=>token===epoch&&seq===request&&authorized;
 const button=$("dashboard-refresh");button.disabled=true;reset();
 try{
 const [rolesSnap,pubsSnap]=await Promise.all([getDocs(collection(db,"careersRoles")),getDocs(collection(db,"publications"))]);
 if(!valid())return;
 const roles=rolesSnap.docs.map(d=>({...d.data(),id:d.id})),pubs=pubsSnap.docs.map(d=>({...d.data(),id:d.id}));
 const apps=[];let failures=0;
 // Limit concurrent queries and avoid reading private review notes.
 for(let i=0;i<roles.length;i+=6){const group=await Promise.allSettled(roles.slice(i,i+6).map(async r=>{const s=await getDocs(collection(db,"careersRoles",r.id,"applications"));return s.docs.map(d=>({...d.data(),role:r}))}));if(!valid())return;for(const g of group){if(g.status==="fulfilled")apps.push(...g.value);else failures++}}
 const now=Date.now(),open=roles.filter(r=>roleStatus(r)==="published"),expiring=open.filter(r=>millis(r.deadline)-now<=7*86400000).sort((a,b)=>millis(a.deadline)-millis(b.deadline)),expired=roles.filter(r=>roleStatus(r)==="expired"),drafts=pubs.filter(p=>p.status==="draft");
 const counts=Object.fromEntries(states.map(s=>[s,apps.filter(a=>a.status===s).length]));
 $("dash-open").textContent=open.length;$("dash-total").textContent=failures?"—":apps.length;$("dash-review").textContent=failures?"—":counts.submitted;$("dash-drafts").textContent=drafts.length;
 const attention=$("attention-list");attention.replaceChildren();
 if(failures)attention.append(el("p","Some application records could not be loaded. Application counts are unavailable.","muted"));
 else if(counts.submitted){for(const r of roles){const n=apps.filter(a=>a.role.id===r.id&&a.status==="submitted").length;if(n)attention.append(row(r.title,"New applications awaiting review",String(n),route(r.id,true)))}}
 for(const r of expiring)attention.append(row(r.title,"Closes "+date(r.deadline),"Soon",route(r.id)));
 for(const r of expired)attention.append(row(r.title,"Deadline passed","Expired",route(r.id)));
 if(drafts.length)attention.append(row("Draft publications","Review before public release",String(drafts.length),"communications-admin.html"));
 if(!attention.children.length)attention.append(el("p","No items requiring attention.","muted"));
 const pipe=$("pipeline");pipe.replaceChildren();
 if(failures)pipe.append(el("p","Pipeline unavailable until all application records load.","muted"));else for(const s of states){const item=el("div",undefined,"pipeline-row"),track=el("div",undefined,"pipeline-track"),bar=el("span");bar.style.width=(apps.length?counts[s]/apps.length*100:0)+"%";track.setAttribute("aria-hidden","true");track.append(bar);item.append(el("span",statusLabel(s)),track,el("strong",String(counts[s])));pipe.append(item)}
 const events=[...roles.map(r=>({title:r.title,detail:"Position updated · "+statusLabel(roleStatus(r)),time:r.updatedAt,href:route(r.id)})),...pubs.map(p=>({title:p.title,detail:"Publication updated · "+statusLabel(p.status),time:p.updatedAt,href:"communications-admin.html?publication="+encodeURIComponent(p.id)})),...apps.flatMap(a=>[{title:a.role.title,detail:"Application received",time:a.createdAt,href:route(a.role.id,true)},...(a.reviewedAt?[{title:a.role.title,detail:"Application reviewed · "+statusLabel(a.status),time:a.reviewedAt,href:route(a.role.id,true)}]:[])])].filter(e=>millis(e.time)).sort((a,b)=>millis(b.time)-millis(a.time)).slice(0,12);
 const recent=$("recent-activity");recent.replaceChildren();for(const e of events){const a=el("a",undefined,"dashboard-row"),s=el("span"),t=el("time",date(e.time));a.href=e.href;s.append(el("strong",e.title),el("small",e.detail));t.dateTime=e.time.toDate().toISOString();a.append(s,t);recent.append(a)}if(!events.length)recent.append(el("p","No record activity yet.","muted"));
 $("dashboard-time").textContent=(failures?"Partial data · ":"Updated ")+new Date().toLocaleString();
 }catch(e){if(valid()){$("dashboard-time").textContent=friendlyError(e);for(const id of ["attention-list","pipeline","recent-activity"])$(id).replaceChildren(el("p","Data unavailable. Select Refresh data to retry.","muted"))}}finally{if(valid())button.disabled=false}
}
$("dashboard-refresh").onclick=load;
onAuthStateChanged(auth,async u=>{const token=++epoch;request++;authorized=false;session(u);$("workspace").hidden=true;reset();if(!u){message("Sign in with your authorized account.");return}if(!u.emailVerified)return;try{const d=await getDoc(doc(db,"careersAdmins",u.uid));if(token!==epoch)return;if(!d.exists()||d.data().enabled!==true){message("This account is not authorized.");return}authorized=true;$("workspace").hidden=false;message("Website administration ready.");await load()}catch(e){if(token===epoch)message(friendlyError(e))}});
