import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {root} from './site.mjs'
import {plan,verifyAndSend,endpoint,keyLocation} from './indexnow.mjs'
const dir='docs/.vitepress/dist/'
const current=JSON.parse(read(dir+'page-digests.json','utf8'))
const old={...current,'privacy.html':'0'.repeat(64)}
function mock(status=200,bad=''){
 let count=0
 return {count:()=>count,async request(url,options){
   if(url===endpoint){
     count++
     assert.equal(options.method,'POST')
     assert.deepEqual(JSON.parse(options.body),plan(current,old))
     return new Response('',{status})
   }
   assert.ok(url.startsWith(root))
   if(url===bad)return new Response('bad')
   return new Response(read(dir+(url.slice(root.length)||'index.html')))
 }}
}
test('first deployment, no changes, incremental',async()=>{
 assert.ok(plan(current).urlList.length>=4)
 assert.deepEqual(plan(current,old).urlList,[root+'privacy.html'])
 assert.equal(await verifyAndSend(current,current,()=>assert.fail()),'No changes')
})
test('reject foreign and relative paths',()=>{for(const p of ['../outside.html','https://example.org','a.html?x','//a.html'])assert.throws(()=>plan({[p]:'a'.repeat(64)}))})
for(const status of [200,202,403,429,500])test('mock HTTP '+status,async()=>{
 const x=mock(status),pending=verifyAndSend(current,old,x.request)
 if(status<300)assert.match(await pending,new RegExp('HTTP '+status))
 else await assert.rejects(pending)
 assert.equal(x.count(),1)
})
for(const u of [keyLocation,root+'privacy.html',root+'sitemap.xml',root+'page-digests.json'])test('fail closed '+u,async()=>{
 const x=mock(200,u)
 await assert.rejects(verifyAndSend(current,old,x.request))
 assert.equal(x.count(),0)
})
test('stale HTML with correct canonical must not pass',async()=>{
 const x=mock()
 await assert.rejects(verifyAndSend(current,old,async (url,opts)=>{
   const response=await x.request(url,opts)
   if(url===root+'privacy.html')return new Response((await response.text()).replace('<h1','<h1 data-stale="yes"'))
   return response
 }))
 assert.equal(x.count(),0)
})
import {checkLinks,promotion,official} from './links.mjs'
const service=read(dir+'shulangyun.html','utf8')
test('brand page contains exact links and disclosure',()=>checkLinks('shulangyun.html',service))
test('wrong attribution, duplicate URLs and missing disclosure blocked',()=>{
 for(const html of [service.replace(promotion,promotion.replace('GitHub','other')),service+official,service.replaceAll('广告','')])assert.throws(()=>checkLinks('shulangyun.html',html))
})
test('tutorial cannot embed registration URL',()=>assert.throws(()=>checkLinks('privacy.html',promotion)))

test('keep the ad label attached to the exact sponsored registration link',()=>{
 for(const html of [service.replaceAll('sponsored nofollow','nofollow'),service.replaceAll('推广链接','注册')+'广告 · 推广链接'])assert.throws(()=>checkLinks('shulangyun.html',html))
})
test('personal Pages copy does not include relationship statements',()=>{
 for(const path of Object.keys(JSON.parse(read(dir+'page-digests.json','utf8')))){
   const html=read(dir+(path||'index.html'),'utf8')
   assert.doesNotMatch(html,/推广关系|推广合作|推广披露|获得收益|获得佣金/)
   if(path!=='shulangyun.html')assert.doesNotMatch(html,/推广链接|aff=GitHub/)
 }
})
