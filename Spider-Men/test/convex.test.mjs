import test from 'node:test'
import assert from 'node:assert/strict'
import {identify,raceCall} from '../account/session.js'
import worker from '../worker/index.js'
import {leaderboard} from '../src/game/routes/board.js'
import {version} from '../src/game/routes/course.js'
import {readFileSync} from 'node:fs'

test('No anonymous scene delivery or legacy databases',async()=>{
 const origin='https://example.org'
 const req=new Request(origin+'/scene/0123456789abcdef-0',{method:'POST',body:new Uint8Array(65),headers:{origin,'Content-Length':'65'}})
 const env={get ASSETS(){throw Error('unexpected read')},get PLAY(){throw Error('legacy binding')}}
 assert.equal((await worker.fetch(req,env)).status,401)
 for(const path of ['/play/live','/play','/race/board','/crowd','/crowd/rooms','/vitals','/courses/list'])
   assert.equal((await worker.fetch(new Request(origin+path),env)).status,404)
 assert.equal((await raceCall('/race/start',{route:version})).status,401)
})
test('Original board uses the signed-in nickname and calls Convex',async()=>{
 globalThis.location={origin:'https://example.org'}
 const api={race:{board:'board',start:'start',submit:'submit'}}
 const stub={boards:{day:{rows:[]},all:{rows:[]}}}
 const requests=[]
 identify({nick:'Atlas_7',api,client:{
   async query(fn,args){requests.push([fn,args]);return stub},
   async mutation(fn,args){requests.push([fn,args]);return {token:'test'}}
 }})
 try{
  const game=leaderboard()
  assert.equal(game.name,'Atlas_7')
  assert.deepEqual(await game.load(),stub)
  assert.deepEqual(requests[0],['board',{route:version}])
  const res=await raceCall('/race/submit',{route:version,name:'Fake',id:'Fake',token:'test',splits:[112]})
  assert.equal(res.status,200)
  assert.deepEqual(requests[1],['submit',{route:version,token:'test',splits:[112]}])
 }finally{identify(null);delete globalThis.location}
})
test('No room controls or live count are mounted',()=>{
 const main=readFileSync('src/main.js','utf8')
 assert.doesNotMatch(main,/livePill\(|multiplayerPanel\(|import\('\.\/crowd\//)
 assert.doesNotMatch(readFileSync('src/game/input/menu.js','utf8'),/tile\('crowd'/)
})
