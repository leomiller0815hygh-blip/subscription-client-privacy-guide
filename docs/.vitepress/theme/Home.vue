<script setup>
import {withBase} from 'vitepress'
const entries=[
 ['clash-verge-rev-tun','开启 TUN 后断网','Windows 11 上，关掉 TUN 又能联网？对照开关状态，找到第一条异常日志。','开始排查','M3 12h5l3-8 4 16 3-8h3'],
 ['subscription-update-feedback','订阅更新失败','先分清首次导入、手动更新和自动更新，再复制一份能说明问题的反馈。','查看反馈模板','M20 10a8 8 0 0 0-14-3L3 10m0-6v6h6m-5 4a8 8 0 0 0 14 3l3-3m0 6v-6h-6'],
 ['privacy','截图或日志要打码吗？','检查链接、二维码和授权信息。如果地址已经公开，先处理泄露的凭据。','打开检查清单','M12 2l8 3v6q0 7-8 11-8-4-8-11V5z M9 12l2 2 4-5']
]
</script>
<template>
<main class="guide">
<section class="intro">
 <div class="words"><div class="eyebrow"><i/> CLASH VERGE REV　 /　 中文指南</div>
 <h1>网络出了问题，<br><em>先从现象查起。</em></h1>
 <p>一次只改一个设置，记下结果。<br>已有订阅就查故障，初次使用先看导入方法。</p><a class="start" :href="withBase('/getting-started.html')">刚装好客户端，没有节点？看新手入门 →</a></div>
 <svg class="diagram" viewBox="0 0 420 260" fill="none" aria-hidden="true">
 <defs><pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="currentColor" opacity=".20"/></pattern></defs>
 <rect x="0" y="0" width="420" height="260" fill="url(#dots)"/>
 <g stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
 <path d="M90 130h23q15 0 15-15V74q0-15 15-15h149q16 0 16 16v40q0 15 15 15h29"/>
 <path d="M105 130q23 0 23 18v38q0 15 15 15h149q16 0 16-16v-36q0-19 18-19" stroke-dasharray="5 7"/>
 <g fill="var(--paper)"><rect x="19" y="97" width="78" height="57" rx="8"/><path d="M12 162h92l-6 6H18z"/><path d="M34 126h12l6-13 9 26 6-13h15"/>
 <rect x="170" y="31" width="98" height="56" rx="15"/><rect x="170" y="173" width="98" height="56" rx="15"/>
 <path d="M351 151c-26 0-25-32-7-34 4-32 45-31 48 1 24 4 20 33 1 33z"/>
 <circle cx="128" cy="130" r="5"/><circle cx="308" cy="130" r="5"/></g>
 <circle cx="286" cy="59" r="7" fill="#7ce3aa"/><circle cx="286" cy="201" r="8" fill="#ffc072"/>
 </g>
 <g fill="currentColor" text-anchor="middle" font-weight="600" font-size="15"><text x="219" y="65">系统代理</text><text x="219" y="207" font-family="monospace">TUN</text><text x="57" y="193" font-size="13">应用</text><text x="371" y="178" font-size="13">网络</text></g>
 </svg>
</section>
<div class="section-title"><h2>你遇到了什么？</h2><span>按问题选择指南</span></div>
<section class="topics">
<a v-for="([slug,title,desc,link,path],i) in entries" :key="slug" :href="withBase('/'+slug+'.html')">
<div class="row"><svg viewBox="0 0 24 24"><path :d="path"/></svg><span>0{{i+1}}</span></div>
<h3>{{title}}</h3><p>{{desc}}</p><strong>{{link}}　→</strong>
</a>
</section>
<aside><b>订阅地址已经发出去了？</b><a :href="withBase('/privacy.html#leak')">先撤销凭据，再删除副本　→</a></aside>
<section class="service">
<div><span>初次使用　/　广告 · 推广合作</span>
<h2>还没有订阅，怎么选？</h2>
<p>先看设备能否同时使用、流量何时重置，再核对续费条件。<br>已有订阅突然断网？先排查原因，通常不必急着换服务。</p></div>
<a :href="withBase('/shulangyun.html')">了解树懒云订阅服务　→</a>
</section>
<footer>独立技术手册 · 非客户端官方文档。维护者与树懒云有推广合作，可能获得推广收益。</footer>
</main>
</template>
