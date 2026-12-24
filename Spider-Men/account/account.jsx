import React,{useEffect,useState} from "react";
import {useQuery,useMutation} from "convex/react";
import {useAuthActions} from "@convex-dev/auth/react";
import {api} from "../convex/_generated/api";
const title="Spider Men",slug=true;
const nickInput=<label>Nik<input name="nick" autoComplete="nickname" required minLength="3" maxLength="12" pattern="[a-zA-Z0-9_]{3,12}" title="3–12 ta lotin harfi, raqam yoki pastki chiziq" placeholder="Masalan, Sardor_7"/></label>;
export function Entry({onPending}){
 const {signIn}=useAuthActions();
 const google=useQuery(api.players.google);
 const [join,setJoin]=useState(true),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 async function submit(e){
   e.preventDefault();if(busy)return;
   const f=new FormData(e.currentTarget),id=f.get("email").trim(),password=f.get("password");
   setBusy(true);setError("");
   try{
     onPending(join?f.get("nick").trim():"");
     const result=await (join||id.includes("@")?signIn("password",{flow:join?"signUp":"signIn",email:id,password}):signIn("login",{nick:id,password}));
     if(!result.signingIn)throw Error();
   }catch{onPending("");setError(join?"Ro‘yxatdan o‘tib bo‘lmadi. Emailni tekshiring yoki hisobga kiring.":"Login yoki parol xato. Qaytadan urinib ko‘ring.");}
   finally{setBusy(false)}
 }
 return <><small>{title||"GameALL"}</small><h1>{join?"Ro‘yxatdan o‘tish":"Hisobga kirish"}</h1>
 {slug&&<p>O‘yinni boshlash uchun hisobingizga kiring.</p>}
 <div className="tabs">{["Ro‘yxatdan o‘tish","Kirish"].map((s,i)=><button key={s} aria-pressed={join===!i} onClick={()=>{setJoin(!i);setError("")}}>{s}</button>)}</div>
 {google&&<><button className="google" onClick={async()=>{try{await signIn("google",{redirectTo:location.pathname})}catch{setError("Google orqali kirib bo‘lmadi.")}}}>Google bilan davom etish</button><p>yoki</p></>}
 <form onSubmit={submit} key={String(join)}>
 {join&&nickInput}
 <label>{join?"Email":"Email yoki nik"}<input name="email" autoComplete="username" required type={join?"email":"text"} maxLength="254" placeholder={join?"ism@example.com":"Email yoki nik"}/></label>
 <label>Parol<input type="password" name="password" required minLength="10" maxLength="128" autoComplete={join?"new-password":"current-password"} placeholder="Kamida 10 ta belgi"/></label>
 <p role="alert">{error}</p><button className="go" disabled={busy}>{busy?"Kuting…":join?"Hisob ochish":"Kirish"} →</button>
 </form></>
}
export function Profile({pending,clear}){
 const claim=useMutation(api.players.claim),{signOut}=useAuthActions();
 const [error,setError]=useState(""),[busy,setBusy]=useState(false);
 async function save(nick){
  setBusy(true);setError("");
  try{await claim({nick})}catch(e){setError(typeof e.data==="string"?e.data:"Nikni saqlab bo‘lmadi. Qayta urinib ko‘ring.")}
  finally{setBusy(false);clear()}
 }
 useEffect(()=>{if(pending)save(pending)},[]);
 return <><small>GameALL</small><h1>Nik tanlang</h1><p>Bu nom Spider Men o‘yinida ko‘rinadi.</p>
 <form onSubmit={e=>{e.preventDefault();save(new FormData(e.currentTarget).get("nick"))}}>{nickInput}<p role="alert">{error}</p><button className="go" disabled={busy}>Saqlash →</button></form>
 <button onClick={()=>signOut()}>Chiqish</button></>
}
