import DefaultTheme from 'vitepress/theme-without-fonts'
import {h} from 'vue'
import {useData,withBase} from 'vitepress'
import Home from './Home.vue'
import './style.css'
export default {...DefaultTheme,Layout(){
 const {page}=useData()
 return h(DefaultTheme.Layout,null,{
 'home-hero-before':()=>h(Home),
 'doc-before':()=>h('nav',{class:'crumb','aria-label':'当前位置'},[h('a',{href:withBase('/')},'首页'),'   /   '+(({'privacy.md':'隐私保护','getting-started.md':'新手入门','shulangyun.md':'订阅服务'})[page.value.relativePath]||'客户端排障')]),
 'doc-after':()=>page.value.relativePath==='shulangyun.md'?null:h('p',{class:'note'},'独立技术手册 · 维护者与树懒云有推广合作，可能获得推广收益。')
 })
}}
