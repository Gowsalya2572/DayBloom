const USERS_KEY='daybloom_auth_users';
const LOCAL_SESSION_KEY='daybloom_auth_session';
const TAB_SESSION_KEY='daybloom_auth_tab_session';
const ITERATIONS=600_000;
const encoder=new TextEncoder();

function accounts(){
 try{const value=JSON.parse(localStorage.getItem(USERS_KEY)||'[]');return Array.isArray(value)?value.filter(user=>user&&user.id&&user.email&&user.passwordHash):[];}
 catch{return [];}
}
function saveAccounts(users){localStorage.setItem(USERS_KEY,JSON.stringify(users));}
function normalizedEmail(email){return email.trim().toLowerCase();}
function bytesToHex(bytes){return [...bytes].map(byte=>byte.toString(16).padStart(2,'0')).join('');}
function hexToBytes(hex){if(!/^(?:[0-9a-f]{2})+$/i.test(hex))return new Uint8Array();return Uint8Array.from(hex.match(/.{2}/g),part=>parseInt(part,16));}
function getCrypto(){if(!globalThis.crypto?.subtle||!globalThis.crypto?.getRandomValues)throw new Error('Secure password hashing is unavailable in this browser. Open DayBloom on localhost or a secure HTTPS connection.');return globalThis.crypto;}
async function derivePasswordHash(password,salt,iterations=ITERATIONS){
 const cryptoApi=getCrypto();const key=await cryptoApi.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveBits']);
 const bits=await cryptoApi.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt,iterations},key,256);return new Uint8Array(bits);
}
const safeUser=({id,name,email,createdAt})=>({id,name,email,createdAt});

export async function registerAccount({name,email,password}){
 const users=accounts(),cleanEmail=normalizedEmail(email);
 if(users.some(user=>normalizedEmail(user.email)===cleanEmail))throw new Error('An account with this email already exists.');
 const cryptoApi=getCrypto(),salt=cryptoApi.getRandomValues(new Uint8Array(16));
 const hash=await derivePasswordHash(password,salt);
 const account={id:cryptoApi.randomUUID(),name:name.trim(),email:cleanEmail,createdAt:new Date().toISOString(),passwordHash:{algorithm:'PBKDF2-SHA256',iterations:ITERATIONS,salt:bytesToHex(salt),hash:bytesToHex(hash)}};
 saveAccounts([...users,account]);
 return safeUser(account);
}

export async function authenticateAccount({email,password}){
 const cleanEmail=normalizedEmail(email),account=accounts().find(user=>normalizedEmail(user.email)===cleanEmail);
 if(!account)return null;
 const stored=account.passwordHash;
 if(stored.algorithm!=='PBKDF2-SHA256'||!Number.isInteger(stored.iterations)||stored.iterations<100_000||stored.iterations>1_000_000)return null;
 const salt=hexToBytes(stored.salt),expected=hexToBytes(stored.hash);
 if(salt.length!==16||expected.length!==32)return null;
 const actual=await derivePasswordHash(password,salt,stored.iterations);
 let diff=actual.length^expected.length;for(let i=0;i<Math.min(actual.length,expected.length);i++)diff|=actual[i]^expected[i];
 return diff===0?safeUser(account):null;
}

export function saveSession(user,{rememberMe=true}={}){
 const session=JSON.stringify({userId:user.id});
 if(rememberMe){localStorage.setItem(LOCAL_SESSION_KEY,session);sessionStorage.removeItem(TAB_SESSION_KEY);}
 else{sessionStorage.setItem(TAB_SESSION_KEY,session);localStorage.removeItem(LOCAL_SESSION_KEY);}
}
export function restoreSession(){
 try{
  const session=JSON.parse(localStorage.getItem(LOCAL_SESSION_KEY)||sessionStorage.getItem(TAB_SESSION_KEY)||'null');
  if(!session?.userId)return null;
  const account=accounts().find(user=>user.id===session.userId);
  return account?safeUser(account):null;
 }catch{return null;}
}
export function clearSession(){localStorage.removeItem(LOCAL_SESSION_KEY);sessionStorage.removeItem(TAB_SESSION_KEY);}
export function listAccountsForTesting(){return accounts();}
