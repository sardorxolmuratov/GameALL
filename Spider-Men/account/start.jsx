import React,{useEffect,useState} from "react";
import {createRoot} from "react-dom/client";
import {ConvexReactClient,useQuery,useConvexAuth} from "convex/react";
import {ConvexAuthProvider,useAuthActions,useAuthToken} from "@convex-dev/auth/react";
import {api} from "../convex/_generated/api";
import {identify} from "./session.js";
import {cloud} from "./cloud.js";
import {Entry,Profile} from "./account.jsx";
import styles from "./auth.css?inline";
const client=new ConvexReactClient(cloud);
const host=document.createElement("div");
host.id="spider-account";
const shadow=host.attachShadow({mode:"open"});
const sheet=document.createElement('style');
sheet.textContent=styles;
const root=document.createElement("div");
shadow.append(sheet,root);
document.body.append(host);
let started=false;
function App(){
 const {isLoading,isAuthenticated}=useConvexAuth();
 const {signOut}=useAuthActions();
 const token=useAuthToken();
 const player=useQuery(api.players.me,isAuthenticated?{}:"skip");
 const [pending,setPending]=useState("");
 const [failure,setFailure]=useState(false);
 const nick=player?.nick;
 useEffect(()=>{
   if(isLoading)return;
   if(!isAuthenticated||player===null){
     identify(null);
     if(started)location.reload();
     return;
   }
   if(!nick||!token)return;
   identify({client,api,token,nick});
   if(started)return;
   started=true;
   if(__HAS_SCENE__)import("../src/main.js").catch(e=>{console.error(e);setFailure(true)});
 },[isLoading,isAuthenticated,nick,token,player]);
 if(!isLoading&&isAuthenticated&&nick&&token&&!failure&&__HAS_SCENE__){
   return <div className="identity"><b>{nick}</b><button onClick={()=>signOut()}>Chiqish</button></div>
 }
 let content;
 if(isLoading||isAuthenticated&&player===undefined)content=<p>Hisob tekshirilmoqda…</p>;
 else if(!isAuthenticated)content=<Entry onPending={setPending}/>;
 else if(!player)content=<button onClick={()=>signOut()}>Qayta kirish</button>;
 else if(!nick)content=<Profile pending={pending} clear={()=>setPending("")}/>;
 else content=<><small>Spider Men</small><h1>{nick}</h1><p>{failure?"O‘yin yuklanmadi. Sahifani yangilang.":"Hisob tayyor. Asl o‘yin modeli hali serverga joylanmagan."}</p><button onClick={()=>signOut()}>Chiqish</button></>;
 return <section className="gate"><main><div id="account">{content}</div></main></section>
}
createRoot(root).render(<ConvexAuthProvider client={client}><App/></ConvexAuthProvider>);
