import {db,doc,getDoc,getDocs,collection,query,where,el} from "./firebase-careers.js";
export const documentCategories={website:"Website information",governance:"Governance",reports:"Reports",policies:"Policies",other:"Other"};
export async function publishedDocuments(){const s=await getDocs(query(collection(db,"publicDocuments"),where("status","==","published")));return s.docs.map(d=>({...d.data(),id:d.id})).sort((a,b)=>(b.updatedAt?.toMillis()||0)-(a.updatedAt?.toMillis()||0))}
export function safeLink(value){try{const u=new URL(value);return u.protocol==="https:"?u.href:null}catch{return null}}
export async function homepage(){const d=await getDoc(doc(db,"websiteContent","homepage"));return d.exists()&&d.data().status==="published"?d.data():null}
export async function notices(){const s=await getDocs(query(collection(db,"websiteNotices"),where("status","==","published")));return s.docs.map(d=>d.data()).sort((a,b)=>b.start.toMillis()-a.start.toMillis())}
