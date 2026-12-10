import {db,collection,getDocs,query,where,el} from "./firebase-careers.js";
import {publishedDocuments} from "./public-content.js";
import {publications} from "./newsroom-data.js";
const root=document.getElementById("resource-list"),status=document.getElementById("resource-live-status");
function addGroup(title,category,rows){if(!rows.length)return;const group=el("section",undefined,"resource-group");group.append(el("h2",title));for(const r of rows){const a=el("article",undefined,"resource-row");a.dataset.category=category;const h=el("h3"),link=el("a",r.title);link.href=r.href;h.append(link);a.append(el("span",r.meta,"meta"),h,el("p",r.summary));group.append(a)}root.append(group)}
status.textContent="Loading published resources…";
const results=await Promise.allSettled([publishedDocuments(),publications(),getDocs(query(collection(db,"careersRoles"),where("status","==","published")))]);
if(results[0].status==="fulfilled")addGroup("Published documents","Resources",results[0].value.map(r=>({title:r.title,meta:"DOCUMENT · "+r.reference,summary:r.summary,href:"public-document.html?id="+encodeURIComponent(r.id)})));
if(results[1].status==="fulfilled")addGroup("Official publications","Resources",results[1].value.map(r=>({title:r.title,meta:"PUBLICATION",summary:r.summary,href:"article.html?id="+encodeURIComponent(r.id)})));
if(results[2].status==="fulfilled")addGroup("Open volunteer positions","Careers",results[2].value.docs.filter(d=>d.data().deadline?.toMillis()>Date.now()).map(d=>({title:d.data().title,meta:"UNPAID VOLUNTEER SERVICE",summary:d.data().description.slice(0,300),href:"apply.html?id="+encodeURIComponent(d.id)})));
status.textContent=results.some(r=>r.status==="rejected")?"Some live resources could not be loaded. Static pages remain available.":"Search includes currently published documents, communications and open positions.";
document.dispatchEvent(new Event("lumen-resources-updated"));
