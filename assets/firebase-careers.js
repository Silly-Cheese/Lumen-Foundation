import {initializeApp} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import {getAuth,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendEmailVerification,sendPasswordResetEmail,signOut,reload} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
import {getFirestore,collection,doc,getDoc,getDocs,query,where,addDoc,setDoc,updateDoc,deleteDoc,writeBatch,serverTimestamp,Timestamp} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";
const app=initializeApp({apiKey:"AIzaSyCzfW1o6_vv6s3j35M9ONnPHwUN_Kdy3WI",authDomain:"lumen-foundation.firebaseapp.com",projectId:"lumen-foundation",storageBucket:"lumen-foundation.firebasestorage.app",messagingSenderId:"759191034968",appId:"1:759191034968:web:91acef0f602177276cfe2d"});
const auth=getAuth(app),db=getFirestore(app);
export {auth,db,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendEmailVerification,sendPasswordResetEmail,signOut,reload,collection,doc,getDoc,getDocs,query,where,addDoc,setDoc,updateDoc,deleteDoc,writeBatch,serverTimestamp,Timestamp};
export const $=id=>document.getElementById(id);
export const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
export const message=(text)=>{$("message").textContent=text};
export const areas={governance:"Governance",administration:"Administration",programs:"Ministry & programs",technology:"Technology & communications",other:"Other"};
export const date=t=>t?.toDate().toLocaleString()||"Not specified";
export function busy(form,fn){form.addEventListener("submit",async e=>{e.preventDefault();const b=form.querySelector('button[type=submit]');if(b)b.disabled=true;try{await fn(new FormData(form))}catch(err){message(err.code==="permission-denied"?"Access denied or recruitment is closed.": "Unable to complete the request. "+(err.code||err.message))}finally{if(b)b.disabled=false}})}
