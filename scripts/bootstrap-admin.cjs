const {initializeApp,applicationDefault}=require('firebase-admin/app');
const {getAuth}=require('firebase-admin/auth');
const {getFirestore,FieldValue}=require('firebase-admin/firestore');
(async()=>{
 let raw='';for await(const chunk of process.stdin)raw+=chunk;
 const {email,password}=JSON.parse(raw);raw='';
 if(typeof email!=='string'||typeof password!=='string'||password.length<12)throw Error('Invalid credentials.');
 initializeApp({credential:applicationDefault(),projectId:'lumen-foundation'});
 const auth=getAuth();let user;
 try{user=await auth.getUserByEmail(email)}catch(e){if(e.code!=='auth/user-not-found')throw e;user=await auth.createUser({email,password,emailVerified:false});}
 if(user.disabled)throw Error('Existing account is disabled; resolve that in Firebase first.');
 // Existing accounts retain their password and verification state.
 await getFirestore().collection('careersAdmins').doc(user.uid).set({enabled:true,updatedAt:FieldValue.serverTimestamp()},{merge:true});
 console.log('Administrator authorization saved. Existing accounts retain their existing password. Email verification is required before access.');
})().catch(e=>{console.error('Bootstrap failed:',e.code||e.message);process.exitCode=1});
