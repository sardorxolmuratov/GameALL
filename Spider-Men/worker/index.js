import {identity,agree,context} from '../src/delivery.js'
import {cloud} from '../account/cloud.js'
import {assetTypes,fileOf,guarded} from './files.js'

// Authenticate before reading any scene bytes. The Convex query also
// checks that the session still exists and has a registered nickname.
async function permitted(request){
  const authorization=request.headers.get('authorization')
  if(!authorization?.startsWith('Bearer '))return false
  try{
    const res=await fetch(cloud+'/api/query',{
      method:'POST',headers:{Authorization:authorization,'Content-Type':'application/json'},
      body:JSON.stringify({path:'players:me',args:{},format:'json'}),redirect:'error',
      signal:AbortSignal.timeout(10000)
    })
    if(!res.ok)return false
    const data=await res.json()
    return data.status==='success'&&!!data.value?.nick
  }catch{return false}
}

// Scene blocks are only served to same-origin POSTs carrying an ephemeral
// public key, encrypted per request. Each response is one bounded block.
// The browser still decodes the data in memory to render it.
async function scene(request,env,url){
  if(request.method!=='POST'||request.headers.get('origin')!==url.origin||
    Number(request.headers.get('content-length'))!==65)return new Response(null,{status:404})
  if(!await permitted(request))return new Response(null,{status:401,headers:{'Cache-Control':'no-store'}})
  const peer=await request.arrayBuffer()
  const server=await identity()
  let key
  try{key=await agree(server.privateKey,peer,'encrypt')}
  catch{return new Response(null,{status:400})}
  const block=await env.ASSETS.fetch(new URL(url.pathname,url.origin))
  if(!block.ok)return new Response(null,{status:404})
  const iv=crypto.getRandomValues(new Uint8Array(12))
  const body=await crypto.subtle.encrypt(context(url.pathname,iv),key,await block.arrayBuffer())
  const response=new Uint8Array(77+body.byteLength)
  response.set(new Uint8Array(server.bytes))
  response.set(iv,65)
  response.set(new Uint8Array(body),77)
  return new Response(response,{headers:{
    'Content-Type':'application/octet-stream',
    'Cache-Control':'private, no-store',
    'Cross-Origin-Resource-Policy':'same-origin'
  }})
}

// The main page may be framed by itself and by X, which plays the game
// inside a post. Posts keep framing the link they were made with, so the
// main page must never refuse it. Nothing else may be framed.
export const embedders="'self' https://x.com https://twitter.com https://*.x.com https://*.twitter.com"
export {assetTypes}

// The page, and the files of files.js. The page is revalidated on every
// visit so a release is picked up at once. Deployed, the asset host sends
// most files itself with the same headers (files.js, `_headers`), so this
// answers only for what it does not hold, the page and the files asked for
// under another name.
async function serve(request,env,url,path){
  const entry=path==='/'||path==='/index.html'
  if(/^\/scene\/[0-9a-f]{16}-\d+$/.test(path))return scene(request,env,url)
  const file=fileOf(path)
  if(!(entry||file)||!['GET','HEAD'].includes(request.method))return new Response(null,{status:404})
  const source=await env.ASSETS.fetch(file&&file.source!==path?new Request(new URL(file.source,url),request):request)
  // A file not there is a plain 404, whatever the asset host's rules for
  // the name: never one a browser would keep.
  if(source.status===404)return new Response(null,{status:404})
  const response=new Response(source.body,source)
  if(source.ok){
    response.headers.set('Cache-Control',file?file.cache:'no-cache')
    if(file)response.headers.set('Content-Type',file.type)
  }
  return response
}

// A site served at more than one address can name one of them its home
// (HOME, e.g. https://example.com). The page, and what else the Worker
// serves, asked for anywhere else move there for good, keeping the path and
// query; the files the asset host sends by itself are sent where asked. What the game posts is
// still answered where it arrives, so a page opened before a move can finish
// its session: a browser turns a redirected POST into a GET, and the reply
// would come from another origin.
export function moved(request,home){
  if(!home||!['GET','HEAD'].includes(request.method))return null
  const url=new URL(request.url),target=new URL(home)
  if(url.host===target.host)return null
  return new Response(null,{status:301,headers:{
    'Location':target.origin+url.pathname+url.search,
    // Browsers keep a permanent redirect without one; a day leaves room to undo it.
    'Cache-Control':'public,max-age=86400'
  }})
}

export default {
  async fetch(request,env,ctx){
    const url=new URL(request.url),path=url.pathname
    const move=moved(request,env.HOME)
    if(move)return move
    const response=await serve(request,env,url,path)
    response.headers.set('X-Content-Type-Options','nosniff')
    response.headers.set('Referrer-Policy','strict-origin-when-cross-origin')
    if(path==='/'||path==='/index.html'){
      response.headers.set('Content-Security-Policy','frame-ancestors '+embedders)
    }else{
      for(const [name,value] of Object.entries(guarded))response.headers.set(name,value)
    }
    return response
  },
}
