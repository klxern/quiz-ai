import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('ai-lab.html','utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script,'Local AI Lab must contain executable JavaScript');
const fakeElement=()=>({value:'',textContent:'',disabled:false,replaceChildren(){},append(){}});
const els=new Map();
const ctx={document:{getElementById(id){if(!els.has(id))els.set(id,fakeElement());return els.get(id)},createElement(){return fakeElement()}},globalThis:{},console};
const scriptObj=new vm.Script(script,{filename:'ai-lab-inline.js'});
scriptObj.runInNewContext(ctx);
for(const [q,opts,want] of [
['12 × 8 ?', ['86','108','96','84'],2],
['18 ÷ 3 ?', ['4','6','8','9'],1],
['7 + 5 ?', ['10','12','14','15'],1],
['12 - 8 ?', ['3','5','4','6'],2],
['Capital of France?', ['London','Paris','Rome','Berlin'],null],
['10 / 0 ?', ['0','10','Infinity','1'],null]
]){
test(q,()=>assert.equal(vm.runInNewContext('localMath('+JSON.stringify(q)+','+JSON.stringify(opts)+')',ctx),want));
}
test('no paid endpoint or secret in local lab',()=>{assert.ok(!html.includes('api.openai.com'));assert.ok(!html.includes('sk-'));});
