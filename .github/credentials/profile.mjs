import assert from 'node:assert/strict'
import {link,read,write,today} from './credly.mjs'

const known = new Map([
  ['Generative AI Developer','aip'],['Solutions Architect','saa'],
  ['Machine Learning Engineer','mla'],['Data Engineer','dea']
])
const start='<!-- credentials:start -->', end='<!-- credentials:end -->'
const title=b=>b.name.replace(/^AWS Certified /,'').replace(/ [–-] (Professional|Associate|Specialty|Foundational)$/,'')
function badge(b) {
  const file=known.get(title(b))
  const src=file && (b.name.endsWith('Associate') || file==='aip')?'assets/'+file+'.png':b.image
  return '  <a href="'+link(b)+'"><img width="21%" src="'+src+'" alt="'+b.name+'"></a>'
}
export function render(text,badges,asOf=today) {
  const a=text.indexOf(start), z=text.indexOf(end)
  assert(a>=0 && z>a && a===text.lastIndexOf(start) && z===text.lastIndexOf(end))
  const active=badges.filter(b=>!b.expires||b.expires>=asOf)
  const certs=active.filter(b=>b.kind==='cert')
  const others=active.filter(b=>b.kind!=='cert')
  const lines=[start,'','## AWS Certifications','']
  if(certs.length){
    const rank=b=>b.name.endsWith('Professional')?0:1
    const ordered=[...certs].sort((a,b)=>rank(a)-rank(b)||a.issued.localeCompare(b.issued))
    lines.push('<p align="center">',...ordered.map(badge),'</p>','',
      '<details>','<summary>자격증 취득 타임라인 · '+certs.length+'개</summary>','',
      '| 취득일 | 자격증 | 등급 |','| --- | --- | --- |')
    for(const b of [...certs].reverse()){
      const level=b.name.match(/ [–-] (Professional|Associate|Specialty|Foundational)$/)?.[1]||'AWS'
      lines.push('| '+b.issued+' | ['+title(b)+']('+link(b)+') | '+level+' |')
    }
    lines.push('','</details>','')
  } else lines.push('현재 공개된 유효 AWS 자격증이 없습니다.','')
  if(others.length){
    lines.push('<details>','<summary>파트너 및 학습 배지 · '+others.length+'개</summary>','',
      '| 취득일 | 공개 배지 |','| --- | --- |')
    for(const b of others) lines.push('| '+b.issued+' | ['+b.name+']('+link(b)+') |')
    lines.push('','</details>','')
  }
  return text.slice(0,a)+lines.concat(end).join('\n')+text.slice(z+end.length)
}
export function sync(badges) {
  write('README.md',render(read('README.md'),badges))
}
