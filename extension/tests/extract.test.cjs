const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const vm=require('node:vm');
const moduleShim={exports:{}};const context={module:moduleShim,getComputedStyle:()=>({display:'block',visibility:'visible',opacity:'1'})};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','extract.js'),'utf8'),context);
const {localSolve,extract}=moduleShim.exports;
test('addition',()=>assert.equal(localSolve('12 + 8 = ?', ['18','20','21','19']),1));
test('multiplication',()=>assert.equal(localSolve('12 × 8 = ?', ['86','108','96','84']),2));
test('division',()=>assert.equal(localSolve('18 ÷ 3 = ?', ['7','5','6','8']),2));
test('unknown is not fabricated',()=>assert.equal(localSolve('Capital of France?', ['London','Paris','Rome','Berlin']),null));
test('extract visible question and 4 options',()=>{
const elements=[{tagName:'H2',innerText:'What is 2 + 2?',className:'question',getAttribute:()=>null,matches:()=>false},{tagName:'BUTTON',innerText:'1',className:'',getAttribute:()=>null,matches:()=>true},{tagName:'BUTTON',innerText:'2',className:'',getAttribute:()=>null,matches:()=>true},{tagName:'BUTTON',innerText:'4',className:'',getAttribute:()=>null,matches:()=>true},{tagName:'BUTTON',innerText:'5',className:'',getAttribute:()=>null,matches:()=>true}];for(const el of elements)el.getBoundingClientRect=()=>({width:100,height:50});const x=extract({querySelectorAll:()=>elements});assert.equal(x.question,'What is 2 + 2?');assert.deepEqual(Array.from(x.options),['1','2','4','5']);assert.equal(x.complete,true);assert.equal(localSolve(x.question,x.options),2);
});