import Usage from './Usage.vue'
import DefaultTheme from 'vitepress/theme-without-fonts'
import {h} from 'vue'
import {useData,withBase} from 'vitepress'
import {posts,author,date} from '../posts.mjs'
import Home from './Home.vue'
import './style.css'
export default {...DefaultTheme,enhanceApp({app}){app.component('UsageCalc',Usage)},Layout(){
 const {page}=useData()
 const post=posts.find(p=>p.slug+'.md'===page.value.relativePath)
 return h(DefaultTheme.Layout,null,{
 'home-hero-before':()=>h(Home),
 'doc-before':()=>post?h('div',{class:'byline'},[h('a',{href:withBase('/')},'← 全部笔记'),h('span',post.topic),h('span',author+' 整理'),h('time',{datetime:date},'修订于 '+date)]):null,
 'doc-after':()=>post?h('div',{class:'endnote'},[h('a',{href:withBase('/')},'← 回到 Leo 的网络笔记'),h('p','个人技术分享 · 部分笔记由 AI 辅助整理。示例中的配置、用量和设备记录仅用于解释方法。')]):null
 })
}}
