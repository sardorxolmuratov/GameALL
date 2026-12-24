import {query,mutation,internalQuery} from "./_generated/server";
import {getAuthSessionId} from "@convex-dev/auth/server";
import {v,ConvexError} from "convex/values";
import {check} from "../src/game/routes/names.js";
export async function current(ctx){
  const id=await getAuthSessionId(ctx);
  const session=id && await ctx.db.get(id);
  if(!session||session.expirationTime<=Date.now())return null;
  const user=session.userId;
  const player=await ctx.db.query("players").withIndex("by_user",q=>q.eq("user",user)).unique();
  return {user,player};
}
const byKey=(ctx,key)=>ctx.db.query("players").withIndex("by_key",q=>q.eq("key",key)).unique();
export const account=internalQuery({args:{key:v.string()},handler:async(ctx,{key})=>{
  const player=await byKey(ctx,key);
  if(!player)return null;
  const acc=await ctx.db.query("authAccounts").withIndex("userIdAndProvider",q=>q.eq("userId",player.user).eq("provider","password")).first();
  return acc?.providerAccountId??null;
}});
export const google=query({args:{},handler:()=>Boolean(process.env.AUTH_GOOGLE_ID&&process.env.AUTH_GOOGLE_SECRET)});
export const me=query({args:{},handler:async ctx=>{
  const s=await current(ctx);
  return s?{nick:s.player?.nick??"",}:null;
}});
export const claim=mutation({args:{nick:v.string()},handler:async(ctx,{nick})=>{
  const s=await current(ctx);
  if(!s)throw new ConvexError("Avval hisobga kiring.");
  if(s.player)return s.player.nick;
  if(!/^[a-zA-Z0-9_]{3,12}$/.test(nick))throw new ConvexError("Nik uchun 3–12 ta lotin harfi, raqam yoki _ ishlating.");
  const valid=check(nick);
  if(valid.error||valid.reserved)throw new ConvexError("Boshqa nik tanlang.");
  const key=nick.toLowerCase();
  if(await byKey(ctx,key))throw new ConvexError("Bu nik band. Boshqasini tanlang.");
  await ctx.db.insert("players",{user:s.user,nick,key});
  return nick;
}});
