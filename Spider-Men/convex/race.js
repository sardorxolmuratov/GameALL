import {query,mutation} from "./_generated/server";
import {v,ConvexError} from "convex/values";
import {current} from "./players";
import * as loop from "../src/game/routes/course.js";
import * as island from "../src/game/routes/manhattan.js";
const day=()=>new Date().toISOString().slice(0,10);
async function requirePlayer(ctx,route){
  const s=await current(ctx);
  if(!s?.player)throw new ConvexError("Avval kiring");
  const course=[loop,island].find(c=>c.version===route);
  if(!course)throw new ConvexError("Trassa topilmadi");
  return {user:s.user,nick:s.player.nick,course};
}
const personal=(ctx,user,route,period)=>ctx.db.query("finishes")
  .withIndex("personal",q=>q.eq("user",user).eq("route",route).eq("period",period)).unique();
const ordered=(ctx,route,period)=>ctx.db.query("finishes")
  .withIndex("race",q=>q.eq("route",route).eq("period",period));
async function ranking(ctx,user,route,period){
  const mine=await personal(ctx,user,route,period);
  const top=await ordered(ctx,route,period).take(1001);
  const rank=mine?top.findIndex(t=>t.time===mine.time)+1:0;
  return {rows:top.slice(0,50).map(({nick:name,time,day:date})=>({name,time,date})),
          total:top.length,rank:rank&&rank<=1000?rank:null,best:mine?.time??null};
}
export const board=query({args:{route:v.string()},handler:async(ctx,{route})=>{
  const {user}=await requirePlayer(ctx,route);
  const today=day();
  return {route,day:today,deep:1000,boards:{day:await ranking(ctx,user,route,today),all:await ranking(ctx,user,route,"all")}};
}});
export const start=mutation({args:{route:v.string()},handler:async(ctx,{route})=>{
  const {user}=await requirePlayer(ctx,route);
  const old=await ctx.db.query("tickets").withIndex("user",q=>q.eq("user",user)).first();
  if(old)await ctx.db.delete(old._id);
  return {token:await ctx.db.insert("tickets",{user,route})};
}});
export const submit=mutation({
  args:{route:v.string(),token:v.id("tickets"),splits:v.array(v.number())},
  handler:async(ctx,{route,token,splits})=>{
    const {user,nick,course}=await requirePlayer(ctx,route);
    const ticket=await ctx.db.get(token);
    if(!ticket||ticket.user!==user||ticket.route!==route||Date.now()-ticket._creationTime>120000)return {error:"token"};
    await ctx.db.delete(token);
    const time=splits.at(-1),today=day();
    if(splits.length!==course.rings.length||time<course.fastestRun||time>360000||
      splits.some((t,i)=>!Number.isSafeInteger(t)||t-(splits[i-1]??0)<Math.max(1,course.fastest[i])))return {error:"run"};
    const best={},rank={};
    for(const [span,period] of [["all","all"],["day",today]]){
      const prior=await personal(ctx,user,route,period);
      const row={route,period,user,nick,time,day:today};
      if(!prior)await ctx.db.insert("finishes",row);
      else if(prior.time>time)await ctx.db.replace(prior._id,row);
      const res=await ranking(ctx,user,route,period);
      best[span]=res.best;rank[span]=res.rank;
    }
    return {name:nick,day:today,best,rank};
  }
});
