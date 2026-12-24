import {test} from 'node:test'
import assert from 'node:assert/strict'
import {normalize,collect} from './credly.mjs'
import {render} from './profile.mjs'

const badge={id:'aaaa0000-1111-2222-3333-444444444444',issued_at_date:'2026-01-01',expires_at_date:'2027-01-01',
  earner_path:'/users/jihoon-bong',public:true,is_private_badge:false,state:'accepted',
  badge_template:{name:'AWS Certified Sample - Associate',owner_vanity_slug:'amazon-web-services'},
  issuer:{summary:'issued by Example'},image_url:'https://images.credly.com/images/aa/image.png'}
const badges=normalize([badge])
test('exclude private and pending records',()=>{
  assert.deepEqual(normalize([badge,{...badge,public:false},{...badge,state:'pending'},{...badge,is_private_badge:true}]),badges)
  assert.throws(()=>normalize([{...badge,earner_path:'/users/example'}]))
})
test('reject empty or duplicate lists',()=>{
  assert.throws(()=>normalize([]))
  assert.throws(()=>normalize([badge,badge]))
})
test('pagination requires complete results',async ()=>{
  const page=n=>({data:[{...badge,id:badge.id.slice(0,-1)+n}],metadata:{current_page:n,total_pages:2,total_count:2}})
  assert.equal((await collect(page)).length,2)
  await assert.rejects(collect(n=>({...page(n),data:[]})))
})
test('repeat sync and expiry preserve surrounding profile',()=>{
  const md='intro<!-- credentials:start --><!-- credentials:end -->footer'
  const rendered=render(md,badges,'2026-12-31')
  assert.equal(rendered,render(rendered,badges,'2026-12-31'))
  assert.ok(rendered.includes(badge.id) && rendered.startsWith('intro') && rendered.endsWith('footer'))
  assert.ok(!render(rendered,badges,'2027-01-02').includes(badge.id))
  assert.throws(()=>render('no markers',badges))
})
test('newest first, with FDE Advanced leading badges issued on the same day',()=>{
  const md='<!-- credentials:start --><!-- credentials:end -->'
  const entries=[
    {...badges[0],id:'old',name:'AWS Certified Earlier - Professional'},
    {...badges[0],id:'advanced',kind:'partner',issued:'2026-12-21',name:'AWS Partner: Forward Deployed Engineer (FDE) - Advanced'},
    {...badges[0],id:'validated',kind:'partner',issued:'2026-11-26',name:'FDE - Validated'},
    {...badges[0],id:'new',issued:'2026-12-16'},
    {...badges[0],id:'ai',kind:'other',issued:'2026-12-21',name:'AWS Agentic AI Demonstrated'}
  ]
  const output=render(md,entries,'2026-12-24')
  assert.deepEqual([...output.matchAll(/badges\/(\w+)\/public_url/g)].map(m=>m[1]),
    ['new','old','new','old','advanced','ai','validated','advanced','ai','validated'])
  assert.deepEqual([...output.matchAll(/<img width="([0-9]+%)"/g)].map(m=>m[1]),
    ['10%','10%','8%','8%','8%'])
  const later={...entries[4],id:'later',issued:'2026-12-22'}
  const updated=render(output,[...entries,later],'2026-12-24')
  assert.ok(updated.indexOf('/later/') < updated.indexOf('/advanced/'))
  assert.ok(updated.includes('/later/'))
  assert.equal(render(output,[...entries].reverse(),'2026-12-24'),output)
})
