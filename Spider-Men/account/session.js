// Only the authentication boundary can attach the current Convex session.
let state=null
export function identify(value){state=value}
export function signedIn(){return state}
export async function raceCall(path,body){
  if(!state)return {status:401,data:null}
  const {client,api}=state
  try{
    const url=new URL(path,location.origin)
    const route=body?.route||url.searchParams.get('route')
    if(!route||route.startsWith('c-'))return {status:204,data:null}
    if(url.pathname==='/race/board')return {status:200,data:await client.query(api.race.board,{route})}
    if(path==='/race/start')return {status:200,data:await client.mutation(api.race.start,{route})}
    if(path==='/race/submit'){
      const {token,splits}=body
      const data=await client.mutation(api.race.submit,{route,token,splits})
      return {status:data.error?400:200,data}
    }
    if(path==='/race/name')return {status:200,data:{name:state.nick}}
    return {status:404,data:null}
  }catch{return {status:0,data:null}}
}
