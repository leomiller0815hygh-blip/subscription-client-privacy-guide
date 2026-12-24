import {createHash} from 'node:crypto'
export function digest(html,file){
 const main=html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0]
 if(!main||!html.includes('<h1')) throw Error('Empty page '+file)
 const content=html.match(/<title>.*?<\/title>/)?.[0]+html.match(/<meta name="description".*?>/)?.[0]+main
 return createHash('sha256').update(content).digest('hex')
}
