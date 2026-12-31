// Estimates are engineer-days, assuming a single shared skill pool.
export const work = [
  {name:'API compatibility', cost:9},
  {name:'Settlement migration', cost:12, needs:'API compatibility'},
  {name:'Audit dashboard', cost:8, needs:'Settlement migration'},
  {name:'On-call handbook', cost:3}
]
export function plan(people,days,leave,reserve,items=work){
  if (![people,days,leave,reserve].every(Number.isSafeInteger) ||
      people<1 || people>100 || days<1 || days>30 || reserve<0 || reserve>100 ||
      leave<0 || leave>people*days) throw Error('Check team size (1–100), days (1–30), leave and support percentage (0–100). Use whole numbers.')
  const available=people*days-leave
  const support=Math.ceil(available*reserve/100)
  const capacity=available-support
  let free=capacity
  const included=new Set()
  const rows=items.map(item=>{
    let reason='Planned'
    if(item.needs&&!included.has(item.needs))reason='Waiting for '+item.needs
    else if(item.cost>free)reason='Needs '+(item.cost-free)+' more days'
    else {included.add(item.name);free-=item.cost}
    return {...item,reason}
  })
  return {capacity,free,support,rows}
}
