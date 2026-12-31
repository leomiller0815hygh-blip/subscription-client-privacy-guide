import {defineConfig} from 'vitepress'
import {base,root,repo,account} from '../../scripts/site.mjs'
import {posts,author,blog,date,library} from './posts.mjs'
const profile='https://github.com/'+account
const person={'@type':'Person',name:author,url:profile}
export default defineConfig({
 markdown:{config(md){
   md.core.ruler.after('inline','table-labels',state=>{
     let cols=[],i=0
     state.tokens.forEach((token,n)=>{
       if(token.type==='table_open')cols=[]
       if(token.type==='th_open')cols.push(state.tokens[n+1].content)
       if(token.type==='tr_open')i=0
       if(token.type==='td_open')token.attrSet('data-column',cols[i++]||'')
     })
   })
   md.core.ruler.before('normalize','brand-paths',state=>{state.src=state.src.replaceAll('src="./public/sl-logo.png"','src="/sl-logo.png"').replaceAll('href="./shulangyun.md"','href="./shulangyun.html"')})}},
 base,lang:'zh-CN',title:blog,head:[['link',{rel:'icon',href:base+'mark.svg'}]],
 transformPageData(p){
   const item=posts.find(x=>x.slug+'.md'===p.relativePath)
   if(item){p.description=item.summary;p.title=item.title}
 },
 transformHead({pageData:p}){
   if(p.isNotFound||p.relativePath==='404.md')return [['meta',{name:'robots',content:'noindex'}]]
   const slug=p.relativePath.slice(0,-3),home=slug==='index'
   const url=home?root:root+slug+'.html',image=root+'share/'+slug+'.png'
   const data={'@context':'https://schema.org',url,inLanguage:'zh-CN',description:p.description,author:person,
    ...(home?{'@type':'Blog',name:blog,blogPost:posts.map(x=>({'@type':'BlogPosting',headline:x.title,url:root+x.slug+'.html'}))}:
    {'@type':'BlogPosting',headline:p.title,mainEntityOfPage:url,dateModified:date,isPartOf:{'@type':'Blog',name:blog,url:root},articleSection:posts.find(x=>x.slug===slug).topic})}
   return [['meta',{name:'author',content:author}],['meta',{name:'twitter:card',content:'summary_large_image'}],['link',{rel:'canonical',href:url}],
   ['script',{type:'application/ld+json'},JSON.stringify(data).replaceAll('<','\\u003c')],
   ...Object.entries({title:p.title,description:p.description,url,type:home?'website':'article',locale:'zh_CN',image,'image:width':'1280','image:height':'640','image:alt':p.title,site_name:blog}).map(([k,v])=>['meta',{property:'og:'+k,content:v}])]
 },
 themeConfig:{
  logo:'/mark.svg',nav:[{text:'笔记',link:'/#notes'},{text:'关于我',link:'/#about'},{text:'Awesome',link:library},{text:'GitHub',link:repo}],
  sidebar:false,outline:{label:'这篇写了什么'},returnToTopLabel:'回到开头',
  darkModeSwitchLabel:'外观',lightModeSwitchTitle:'浅色模式',darkModeSwitchTitle:'深色模式',
  docFooter:{prev:'上一篇',next:'下一篇'},externalLinkIcon:false,
  notFound:{title:'笔记没找到',quote:'回首页试试按问题查找。',linkText:'返回笔记本',linkLabel:'返回笔记本'},
  search:{provider:'local',options:{
    miniSearch:{options:{tokenize:(s)=>s.toLowerCase().match(/[a-z0-9]+|[\u3400-\u9fff]/g)||[]},searchOptions:{combineWith:'AND',prefix:true,fuzzy:false}},
    translations:{button:{buttonText:'搜索笔记',buttonAriaLabel:'搜索笔记'},modal:{displayDetails:'显示详情',resetButtonTitle:'清除',backButtonTitle:'返回',noResultsText:'未找到结果',footer:{selectText:'打开',navigateText:'选择',closeText:'关闭'}}}
  }}
 }
})
