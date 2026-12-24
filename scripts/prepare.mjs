import {readFileSync as read,writeFileSync as write,readdirSync} from 'node:fs'
import {digest} from './digest.mjs'
import {root} from './site.mjs'
const dir='docs/.vitepress/dist/'
const key=read('scripts/key.txt','utf8').trim()
if(!/^[a-f0-9]{32}$/.test(key))throw Error('Invalid key')
import {checkLinks} from './links.mjs'
checkLinks('README.md',read('README.md','utf8'))
const pages={}
for(const file of readdirSync(dir).filter(f=>f.endsWith('.html')&&f!=='404.html').sort()){
 const html=read(dir+file,'utf8')
 const path=file==='index.html'?'':file
 const canonical=root+path
 if(!html.includes('<link rel="canonical" href="'+canonical+'">')||!html.includes('property="og:url" content="'+canonical+'"')||html.includes('noindex'))throw Error(file)
 checkLinks(file,html)
 pages[path]=digest(html,file)
}
if(!['','getting-started.html','shulangyun.html','clash-verge-rev-tun.html','privacy.html','subscription-update-feedback.html'].every(url=>pages[url]))throw Error('Missing pages')
write(dir+'sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+Object.keys(pages).map(p=>'  <url><loc>'+root+p+'</loc></url>').join('\n')+'\n</urlset>\n')
write(dir+key+'.txt',key)
write(dir+'page-digests.json',JSON.stringify(pages))
console.log('Validated URLs:',Object.keys(pages).map(p=>root+p))
