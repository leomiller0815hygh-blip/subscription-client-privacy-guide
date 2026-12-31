<script setup>
import {ref,onMounted} from 'vue'
import {bindUsage} from './usage.js'
const box=ref(null)
onMounted(()=>bindUsage(box.value))
</script>
<template>
<fieldset ref="box" class="usage">
 <legend>换成你的数字算一遍</legend>
 <div>
  <label>手机每天（GB）<input type="number" min="0" max="1000000" step="0.01" required value="0.8"></label>
  <label>电脑每个工作日（GB）<input type="number" min="0" max="1000000" step="0.01" required value="2.5"></label>
  <label>工作日（天）<input type="number" min="0" max="30" step="1" required value="20"></label>
  <label>额外下载（GB）<input type="number" min="0" max="1000000" step="0.01" required value="12"></label>
  <label>这次下载的流量倍率<input type="number" min="0.01" max="1000" step="0.01" required value="1"></label>
  <label>总额度（GB）<input type="number" min="0" max="1000000" step="0.01" required value="100"></label>
 </div>
 <output aria-live="polite">预计用量 86 GB，剩余 14 GB。</output>
 <small>按 30 天估算，只有额外下载使用指定倍率。数字仅在本页计算，不上传。</small>
 <button type="button">恢复示例</button>
</fieldset>
</template>
