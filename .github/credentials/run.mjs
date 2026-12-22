import {collect} from './credly.mjs'
import {sync} from './profile.mjs'
const badges=await collect()
sync(badges)
console.log('Public badges checked:',badges.length)
