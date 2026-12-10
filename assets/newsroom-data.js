import {db,collection,getDocs,query,where,doc,getDoc,el} from "./firebase-careers.js";
export const categories={announcement:"Announcement",statement:"Official statement",governance:"Governance notice",programs:"Program update",careers:"Careers update"};
export const pubdate=t=>t?.toDate().toLocaleDateString(undefined,{year:"numeric",month:"long",day:"numeric"})||"";
export async function publications(){const s=await getDocs(query(collection(db,"publications"),where("status","==","published")));return s.docs.map(d=>({...d.data(),id:d.id})).sort((a,b)=>b.publishedAt.toMillis()-a.publishedAt.toMillis())}
export function card(r,featured=false){const a=el("article",undefined,featured?"news-feature":"news-item");a.append(el("p",categories[r.category]+" · "+pubdate(r.publishedAt),"meta"),el(featured?"h2":"h3",r.title),el("p",r.summary));const link=el("a","Read publication →");link.href="article.html?id="+encodeURIComponent(r.id);a.append(link);return a}
export async function publication(id){if(!/^[A-Za-z0-9_-]{1,128}$/.test(id||""))return null;const d=await getDoc(doc(db,"publications",id));return d.exists()&&d.data().status==="published"?d.data():null}
