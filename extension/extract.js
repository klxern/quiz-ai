/* Quiz AI — extraction of visible content. No hidden Kahoot data is accessed. */
(function(root){
const normalize=s=>String(s||"").replace(/\s+/g," ").trim();
const visible=el=>{if(!el||!el.getBoundingClientRect)return false;const r=el.getBoundingClientRect();const st=getComputedStyle(el);return r.width>0&&r.height>0&&st.display!=="none"&&st.visibility!=="hidden"&&Number(st.opacity)!==0};
function extract(doc=document){const all=Array.from(doc.querySelectorAll("h1,h2,h3,[data-testid*='question'],[class*='question'],button,[role='button']"))
.filter(visible).map(el=>({tag:el.tagName.toLowerCase(),text:normalize(el.innerText||el.textContent),question:/question/i.test(el.getAttribute("data-testid")||"")+" "+(el.className||""),button:el.matches("button,[role='button']")})).filter(e=>e.text.length>=(e.button?1:2)&&e.text.length<350);
const questionCandidates=all.filter(e=>e.tag==="h1"||e.tag==="h2"||e.tag==="h3"||e.question.includes("true")||/[?？]$/.test(e.text));
const question=questionCandidates.sort((a,b)=>(/[?？]$/.test(b.text)?3:0)-(/[?？]$/.test(a.text)?3:0))[0]?.text||"";
const ignored=/^(submit|next|continue|leave|join|settings|skip|confirm|answer|correct|incorrect|close|fullscreen|退出|提交|下一题)$/i;
const options=[...new Set(all.filter(e=>e.button).map(e=>e.text).filter(t=>t&&t!==question&&!ignored.test(t)&&t.length<=150))].slice(0,4);
return{question,options,complete:!!question&&options.length===4}}
function localSolve(q,opts){const x=normalize(q).replace(/×/g,"*").replace(/÷/g,"/");const m=x.match(/(-?\d+(?:\.\d+)?)\s*([+*\/-])\s*(-?\d+(?:\.\d+)?)/);if(!m)return null;let a=+m[1],b=+m[3],v=m[2]==="+"?a+b:m[2]==="-"?a-b:m[2]==="*"?a*b:b?a/b:NaN;const i=opts.findIndex(o=>Number(o.replace(/,/g,"").trim())===v);return i<0?null:i}
const api={extract,localSolve,normalize};root.QuizAIExtract=api;if(typeof module!=="undefined")module.exports=api;
})(typeof globalThis!=="undefined"?globalThis:this);