import {defineConfig} from 'vitepress'
import {base,root,repo} from '../../scripts/site.mjs'
const items=[
 {text:'开启 TUN 后断网',link:'/clash-verge-rev-tun'},
 {text:'订阅更新失败',link:'/subscription-update-feedback'},
 {text:'脱敏与泄露处理',link:'/privacy'}]
const starter={text:'新手入门',link:'/getting-started'}
const service={text:'订阅服务',link:'/shulangyun'}
const summaries={
 'getting-started':'安装 Clash Verge Rev 后没有节点，如何检查订阅地址、导入本地配置、核对设备与流量条件。',
 'shulangyun':'了解树懒云订阅服务。注册前核对设备支持、用量、续费和售后条件，已有订阅可直接查阅导入指南。含推广合作说明。',
 'clash-verge-rev-tun':'Windows 11 上对照系统代理与 TUN，按启动、DNS、接口变化和单个应用异常查找原因。',
 'subscription-update-feedback':'区分首次导入、手动更新和定时更新失败，复制脱敏的订阅反馈模板。',
 'privacy':'分享订阅客户端日志和截图前检查敏感信息，了解误发链接后如何撤销凭据和处理副本。'
}
export default defineConfig({
 base,lang:'zh-CN',title:'订阅排障手册',head:[['link',{rel:'icon',href:base+'mark.svg'}]],
 transformPageData(data){const slug=data.relativePath.replace(/\.md$/,'');if(summaries[slug]) data.description=summaries[slug]},
 transformHead({pageData:p}){
   if(p.isNotFound||p.relativePath==='404.md')return [['meta',{name:'robots',content:'noindex'}]]
   const url=root+p.relativePath.replace(/(^|\/)index\.md$/,'$1').replace(/\.md$/,'.html')
   return [['link',{rel:'canonical',href:url}],...Object.entries({title:p.title,description:p.description,url,type:p.relativePath==='index.md'?'website':'article',locale:'zh_CN',site_name:'订阅排障手册'}).map(([k,v])=>['meta',{property:'og:'+k,content:v}])]
 },
 themeConfig:{
  logo:'/mark.svg',nav:[{text:'首页',link:'/'},starter,{text:'排障指南',items},{text:'实用资源',link:'/getting-started#实用资源'},service,{text:'GitHub ↗',link:repo,noIcon:true}],
  sidebar:[{text:'开始使用',items:[starter,service]},{text:'按问题查找',items}],outline:{label:'本页目录'},sidebarMenuLabel:'目录',returnToTopLabel:'返回顶部',
  darkModeSwitchLabel:'外观',lightModeSwitchTitle:'浅色模式',darkModeSwitchTitle:'深色模式',
  docFooter:{prev:'上一篇',next:'下一篇'},externalLinkIcon:false,
  notFound:{title:'找不到这个页面',quote:'请从首页按现象重新查找。',linkLabel:'返回首页',linkText:'返回首页'},
  search:{provider:'local',options:{
    miniSearch:{options:{tokenize:(s)=>s.toLowerCase().match(/[a-z0-9]+|[\u3400-\u9fff]/g)||[]},searchOptions:{combineWith:'AND',prefix:true,fuzzy:false}},
    translations:{button:{buttonText:'搜索手册',buttonAriaLabel:'搜索手册'},modal:{displayDetails:'显示详情',resetButtonTitle:'清除',backButtonTitle:'返回',noResultsText:'未找到结果',footer:{selectText:'打开',navigateText:'选择',closeText:'关闭'}}}
  }}
 }
})
