import assert from 'node:assert/strict'
import {readFileSync, writeFileSync} from 'node:fs'
import {setTimeout as wait} from 'node:timers/promises'

const path = '/users/jihoon-bong'
export const today = new Date(Date.now()+9*3600000).toISOString().slice(0,10)
export const link = b => 'https://www.credly.com/badges/'+b.id+'/public_url'
export const read = file => readFileSync(file,'utf8').replace(/\r\n/g,'\n')
export const write = (file,text) => writeFileSync(file,text.trimEnd()+'\n')
function date(value) {
  assert(/^\d{4}-\d\d-\d\d$/.test(value) && new Date(value).toISOString().startsWith(value),'Unexpected date')
  return value
}
function plain(value) {
  assert.equal(typeof value,'string')
  const safe = value.replace(/[^\p{L}\p{N} .,:()&+/#–—-]/gu,'').trim()
  assert(safe.length && safe.length<240)
  return safe
}
export function normalize(rows) {
  const badges = rows.filter(b => b.public===true && b.is_private_badge===false && b.state==='accepted')
    .map(b=>{
      assert.equal(b.earner_path,path)
      assert(/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(b.id),'Unexpected badge ID')
      const name=plain(b.badge_template.name)
      const aws=b.badge_template.owner_vanity_slug==='amazon-web-services'
      const kind=aws && name.startsWith('AWS Certified ')?'cert':aws && name.startsWith('AWS Partner:')?'partner':'other'
      const image=b.image_url
      assert(/^https:\/\/images\.credly\.com\/images\/[a-f0-9-]+\/[a-zA-Z0-9_.%-]+$/.test(image),'Unexpected badge image')
      return {id:b.id,name,kind,issuer:plain(b.issuer.summary.replace(/^issued by /i,'')),
        issued:date(b.issued_at_date),expires:b.expires_at_date?date(b.expires_at_date):null,image}
    })
  assert(badges.length && new Set(badges.map(b=>b.id)).size===badges.length,'Empty or duplicate badge list')
  return badges.sort((a,b)=>b.issued.localeCompare(a.issued)||a.name.localeCompare(b.name,'en'))
}
async function fetchPage(n) {
  const url='https://www.credly.com'+path+'/badges.json'+(n===1?'':'?page='+n)
  for(let attempt=0;attempt<3;attempt++){
    try{
      const res=await fetch(url,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(20000),redirect:'error'})
      if(!res.ok) throw Error('Credly returned '+res.status)
      return await res.json()
    }catch(err){
      if(attempt===2) throw err
      await wait(2000*(attempt+1))
    }
  }
}
export async function collect(get=fetchPage) {
  const rows=[]
  for(let n=1;n<=50;n++){
    const {metadata:m,data}=await get(n)
    assert(m.current_page===n && m.total_pages>=n && Array.isArray(data))
    rows.push(...data)
    if(n===m.total_pages){
      assert.equal(rows.length,m.total_count,'Partial Credly response')
      return normalize(rows)
    }
  }
  throw Error('Unexpected number of pages')
}
