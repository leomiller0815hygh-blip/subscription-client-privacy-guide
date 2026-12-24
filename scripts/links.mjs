export const official='https://shulangyun.com/'
export const promotion='https://lanlan.shulangyun.com/?aff=GitHub#/register?code=drpH1TgN'
export function checkLinks(file,html){
 const allowed=['README.md','shulangyun.html'].includes(file)
 let rest=html
 if(allowed){
   for(const url of [official,promotion]){
     const token=file==='README.md'?'('+url+')':'href="'+url+'"'
     if(!rest.includes(token))throw Error('Missing approved link in '+file)
     rest=rest.replace(token,'')
   }
   if(!html.includes('广告')||!html.includes('推广链接')||!html.includes('收益'))throw Error('Disclosure missing')
 }
 if(/shulangyun\.com|[?&]aff=|#\/register/i.test(rest))throw Error('Unexpected campaign URL in '+file)
}
