import {convexAuth,retrieveAccount} from "@convex-dev/auth/server";
import {Password} from "@convex-dev/auth/providers/Password";
import {ConvexCredentials} from "@convex-dev/auth/providers/ConvexCredentials";
import Google from "@auth/core/providers/google";
import {internal} from "./_generated/api";
const password=Password({
  profile({email}){
    if(typeof email!=="string"||email.length>254||!/^\S+@[^@\s]+\.[^@\s]+$/.test(email.trim()))throw Error("Emailni tekshiring");
    return {email:email.trim().toLowerCase()};
  },
  validatePasswordRequirements(value){
    if(typeof value!=="string"||value.length<10||value.length>128)throw Error("Parol uzunligini tekshiring");
  }
});
const login=ConvexCredentials({
  id:"login",
  async authorize({nick,password},ctx){
    if(typeof nick!=="string"||!/^\w{3,20}$/.test(nick)||typeof password!=="string"||!password||password.length>128)return null;
    const email=await ctx.runQuery(internal.players.account,{key:nick.toLowerCase()});
    if(!email)return null;
    const result=await retrieveAccount(ctx,{provider:"password",account:{id:email,secret:password}});
    return result?{userId:result.user._id}:null;
  }
});
const google=process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET;
export const {auth,signIn,signOut,store,isAuthenticated}=convexAuth({
  providers:[password,login,...(google?[Google({clientId:process.env.AUTH_GOOGLE_ID,clientSecret:process.env.AUTH_GOOGLE_SECRET})]:[])],
  callbacks:{async redirect({redirectTo}){
    const base=process.env.SITE_URL;
    const u=new URL(redirectTo||"/",base);
    if(u.origin!==new URL(base).origin||u.pathname!=="/")return base+"/";
    return base+u.pathname;
  }}
});
