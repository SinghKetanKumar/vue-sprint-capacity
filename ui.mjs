import {JSDOM} from 'jsdom'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {setTimeout as pause} from 'node:timers/promises'
const {window}=new JSDOM(readFileSync('dist/index.html','utf8'),{url:'http://127.0.0.1:3100/'})
for(const key of ['window','document','MutationObserver','HTMLElement','SVGElement','Element','Node','Document','ShadowRoot','FormData']) globalThis[key]=window[key]
const q=selector=>document.querySelector(selector)
const bundle='.'+q('script').getAttribute('src')
await import('./dist/'+bundle)
assert.match(q('strong').textContent,/28 engineer/)
q('input').value='3'
q('input').dispatchEvent(new window.Event('input'))
await pause(20)
assert.match(q('strong').textContent,/20 engineer/)
q('button').click()
await pause(20)
assert.match(q('strong').textContent,/28 engineer/)
