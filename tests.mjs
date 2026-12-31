import {plan} from './plan.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
test('baseline',()=>assert.equal(plan(4,10,5,20).capacity,28))
test('round support up',()=>assert.equal(plan(3,10,4,20).support,6))
test('full support',()=>assert.equal(plan(4,10,5,100).free,0))
test('dependency blocks a smaller item',()=>assert.match(plan(3,10,5,20).rows[2].reason,/Waiting/))
test('independent work fills gaps',()=>assert.equal(plan(3,10,5,20).rows[3].reason,'Planned'))
test('full absence',()=>assert.equal(plan(2,10,20,0).capacity,0))
test('reject impossible leave',()=>assert.throws(()=>plan(2,10,21,0)))
test('reject empty number',()=>assert.throws(()=>plan('',10,0,0)))
test('reserve and allocations conserve capacity',()=>{
  for(let pct=0;pct<=100;pct++){
    const {rows,support,free}=plan(5,10,2,pct)
    assert.equal(rows.filter(r=>r.reason==='Planned').reduce((n,r)=>n+r.cost,0)+support+free,48)
  }
})
