<script setup>
import {ref} from 'vue'
import {withBase} from 'vitepress'
import {posts,library} from '../posts.mjs'
const active=ref('全部')
const filters=['全部',...new Set(posts.map(p=>p.topic))]
</script>
<template>
<main class="journal">
 <section class="feature">
  <div class="feature-copy">
   <div class="eyebrow"><span>置顶笔记</span>CLASH VERGE REV</div>
   <h1><a :href="withBase('/node-timeout.html')">Clash 订阅更新成功，<br>为什么节点全部超时？</a></h1>
   <p>{{ posts[0].summary }}</p>
   <a class="more" :href="withBase('/node-timeout.html')">读这篇笔记 <span>→</span></a>
  </div>
  <img :src="withBase('/desk.svg')" width="480" height="330" alt="一只趴在笔记本电脑旁的黑猫，桌上有路由器和咖啡">
 </section>
 <section id="notes" class="archive">
  <div class="listing"><h2>我的笔记</h2>
   <div class="filters" role="group" aria-label="按主题筛选笔记"><button v-for="f in filters" :key="f" :aria-pressed="active===f" @click="active=f">{{ f }}</button></div>
  </div>
  <article v-for="p in [...posts.slice(1),posts[0]]" :key="p.slug" :data-topic="p.topic" v-show="active==='全部'||active===p.topic">
   <span class="topic">{{p.topic}}</span>
   <div><h3><a :href="withBase('/'+p.slug+'.html')">{{ p.title }}</a></h3><p>{{ p.summary }}</p></div>
   <span class="arrow" aria-hidden="true">↗</span>
  </article>
 </section>
 <footer id="about"><div><h2>你好，我是 Leo。</h2>
 <p>我在这里写网络工具和订阅节点的使用笔记。比起一键重置，我更喜欢先记下第一条报错，试着把问题缩小一点。这里是个人分享，和客户端官方无关。</p>
 <p><a :href="library">我整理的 Awesome 排障资源库 ↗</a>　<a :href="withBase('/privacy.html#leak')">误发订阅地址怎么办？</a></p></div>
 <small>部分内容由 AI 辅助整理。<a :href="withBase('/shulangyun.html')">看我怎么算两台设备的订阅用量</a></small>
 </footer>
</main>
</template>
