export function bindUsage(el){
 if(!el||el.dataset.ready)return
 el.dataset.ready='1'
 const fields=[...el.querySelectorAll('input')]
 const out=el.querySelector('output')
 function recalc(){
  if(fields.some(f=>!f.value||!f.validity.valid)){
   out.textContent='请填写有效的非负数。工作日填 0 到 30 的整数，倍率须大于 0。'
   return
  }
  const [phone,pc,days,download,multiple,limit]=fields.map(f=>f.valueAsNumber)
  const total=Math.round((phone*30+pc*days+download*multiple)*10000)/10000
  const val=n=>n.toLocaleString('zh-CN',{maximumFractionDigits:4})
  out.textContent='预计用量 '+val(total)+' GB，'+(limit>=total?'剩余 ':'超出 ')+val(Math.abs(limit-total))+' GB。'
 }
 el.addEventListener('input',recalc)
 el.querySelector('button').onclick=()=>{fields.forEach(f=>f.value=f.defaultValue);recalc()}
 recalc()
}
