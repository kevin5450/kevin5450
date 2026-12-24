import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {link,read,write,today} from './credly.mjs'

const known = new Map([
  ['Generative AI Developer','aip'],['Solutions Architect','saa'],
  ['Machine Learning Engineer','mla'],['Data Engineer','dea']
])
const start='<!-- credentials:start -->', end='<!-- credentials:end -->'
const title=b=>b.name.replace(/^AWS Certified /,'').replace(/ [–-] (Professional|Associate|Specialty|Foundational)$/,'')
function badge(b) {
  const file=known.get(title(b))
  const cached='assets/'+new URL(b.image).pathname.split('/')[2]+'.png'
  const src=file && (b.name.endsWith('Associate') || file==='aip')?'assets/'+file+'.png':
    existsSync(cached)?cached:b.image
  const width=b.kind==='cert'?'10%':'8%'
  return '  <a href="'+link(b)+'"><img width="'+width+'" src="'+src+'" alt="'+b.name+'"></a>'
}
const newestFirst=(a,b)=>b.issued.localeCompare(a.issued)||a.name.localeCompare(b.name,'en')
const isFdeAdvanced=b=>/\bFDE\)?\s*[-–—]?\s*Advanced$/i.test(b.name)
export function render(text,badges,asOf=today) {
  const a=text.indexOf(start), z=text.indexOf(end)
  assert(a>=0 && z>a && a===text.lastIndexOf(start) && z===text.lastIndexOf(end))
  const active=badges.filter(b=>!b.expires||b.expires>=asOf)
  const certs=active.filter(b=>b.kind==='cert').sort(newestFirst)
  const others=active.filter(b=>b.kind!=='cert')
    .sort((a,b)=>b.issued.localeCompare(a.issued)
      ||Number(isFdeAdvanced(b))-Number(isFdeAdvanced(a))
      ||a.name.localeCompare(b.name,'en'))
  const lines=[start,'','## AWS Certifications','']
  if(certs.length){
    lines.push('<p align="center">',...certs.map(badge),'</p>','',
      '<details>','<summary>자격증 취득 타임라인 · '+certs.length+'개</summary>','',
      '| 취득일 | 자격증 | 등급 |','| --- | --- | --- |')
    for(const b of certs){
      const level=b.name.match(/ [–-] (Professional|Associate|Specialty|Foundational)$/)?.[1]||'AWS'
      lines.push('| '+b.issued+' | ['+title(b)+']('+link(b)+') | '+level+' |')
    }
    lines.push('','</details>','')
  } else lines.push('현재 공개된 유효 AWS 자격증이 없습니다.','')
  if(others.length){
    lines.push('## AWS Partner & Learning Badges','',
      '<p align="center">',...others.map(badge),'</p>','',
      '<details>','<summary>파트너 및 학습 배지 · '+others.length+'개</summary>','',
      '| 취득일 | 공개 배지 |','| --- | --- |')
    for(const b of others) lines.push('| '+b.issued+' | ['+b.name+']('+link(b)+') |')
    lines.push('','</details>','')
  }
  return text.slice(0,a)+lines.concat(end).join('\n')+text.slice(z+end.length)
}
export function sync(badges) {
  write('README.md',render(read('README.md'),badges))
}
