import {readFileSync as read, appendFileSync} from 'node:fs'
import {digest} from './digest.mjs'
import {pathToFileURL} from 'node:url'
import {root,host,account,name} from './site.mjs'
import {setTimeout as wait} from 'node:timers/promises'
const key=read(new URL('./key.txt',import.meta.url),'utf8').trim()
export const keyLocation=root+key+'.txt'
export const endpoint='https://api.indexnow.org/indexnow'
export function plan(current,previous={}){
 for(const obj of [current,previous]){
   if(!obj||typeof obj!=='object'||Array.isArray(obj))throw Error('Invalid manifest')
   for(const [path,hash] of Object.entries(obj)){
     if((path!==''&&!/^[a-z0-9-]+\.html$/.test(path))||!/^[a-f0-9]{64}$/.test(hash))throw Error('Invalid path or digest')
   }
 }
 return {host,key,keyLocation,urlList:Object.keys(current).filter(p=>current[p]!==previous[p]).map(p=>root+p)}
}
async function get(url,request){
 const response=await request(url,{redirect:'error',signal:AbortSignal.timeout(12000),cache:'no-store'})
 if(response.status!==200)throw Error(url+' HTTP '+response.status)
 return response.text()
}
export async function verifyAndSend(current,previous,request){
 const data=plan(current,previous)
 if(!data.urlList.length)return 'No changes'
 if((await get(keyLocation,request)).trim()!==key)throw Error('Key mismatch')
 const remote=JSON.parse(await get(root+'page-digests.json',request))
 if(JSON.stringify(remote)!==JSON.stringify(current))throw Error('Deployment not ready')
 const sitemap=await get(root+'sitemap.xml',request)
 for(const url of data.urlList){
   const html=await get(url,request)
   if(digest(html,url)!==current[url.slice(root.length)]||!sitemap.includes('<loc>'+url+'</loc>')||!html.includes('<link rel="canonical" href="'+url+'">')||!html.includes('<h1')||html.includes('noindex'))throw Error('Invalid page '+url)
 }
 const res=await request(endpoint,{method:'POST',redirect:'error',headers:{'Content-Type':'application/json; charset=utf-8'},body:JSON.stringify(data),signal:AbortSignal.timeout(15000)})
 if(![200,202].includes(res.status))throw Error('IndexNow HTTP '+res.status)
 return 'HTTP '+res.status+(res.status===202?' pending verification':' received')+' '+data.urlList.join(' ')
}
function approved(env){
 return env.GITHUB_EVENT_NAME==='workflow_dispatch'&&env.GITHUB_REPOSITORY===account+'/'+name&&env.GITHUB_REF==='refs/heads/main'&&env.APPROVED_SHA===env.GITHUB_SHA&&/^[a-f0-9]{40}$/.test(env.GITHUB_SHA)&&env.NOTIFY==='true'
}
async function main(){
 const mode=process.argv[2]
 const env=process.env
 if(!mode){console.log('DRY RUN · initial launch only',plan(JSON.parse(read('docs/.vitepress/dist/page-digests.json','utf8'))));return}
 if(!approved(env))throw Error('Manual approval required')
 const current=JSON.parse(read('docs/.vitepress/dist/page-digests.json','utf8'))
 if(mode==='--baseline'){
   const previous=env.FULL==='true'?{}:JSON.parse(await get(root+'page-digests.json',fetch))
   if(env.FULL!=='true'&&!previous[''])throw Error('Missing homepage in baseline')
   console.log('Planned URLs',plan(current,previous).urlList)
   appendFileSync(env.GITHUB_OUTPUT,'previous='+JSON.stringify(previous)+'\n')
 }else if(mode==='--send'){
   if(env.DEPLOYED_URL!==root)throw Error('Unexpected deployment URL')
   const previous=JSON.parse(env.PREVIOUS)
   // Retry only read checks. Never retry a POST automatically.
   for(let attempt=0;attempt<5;attempt++){
     let posted=false
     try{
       const result=await verifyAndSend(current,previous,(url,options)=>{
         if(options.method==='POST')posted=true
         return fetch(url,options)
       })
       console.log(result);appendFileSync(env.GITHUB_STEP_SUMMARY,result+'\n');return
     }catch(e){
       if(posted||attempt===4)throw e
       await wait(10000)
     }
   }
 }else throw Error('Unknown mode')
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await main()
