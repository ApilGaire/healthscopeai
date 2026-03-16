import{c as o,j as e,h as k,l as j,a as x,A as N,r as h,B as m,X as w,u as g,S as v,F as $}from"./index-DvgenskF.js";import{D as L}from"./DisclaimerBanner-DOGnzFN0.js";import{P as M}from"./PageHeader-Cs2Xfl2w.js";import{C as d}from"./Card-BirOIV2O.js";import{H as R}from"./heart-pulse-BOIVv_oG.js";import{L as C}from"./loader-circle-Dj62qEiE.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],_=o("circle-alert",S);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]],D=o("clipboard-list",A);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],G=o("download",E);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],z=o("eye",P);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],B=o("lightbulb",H);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F=[["path",{d:"M11 2v2",key:"1539x4"}],["path",{d:"M5 2v2",key:"1yf1q8"}],["path",{d:"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1",key:"rb5t3r"}],["path",{d:"M8 15a6 6 0 0 0 12 0v-3",key:"x18d4x"}],["circle",{cx:"20",cy:"10",r:"2",key:"ts1r5v"}]],U=o("stethoscope",F);function f({children:s,className:a}){return e.jsx("span",{className:k("inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold tracking-wide",a),children:s})}const I=[{key:"symptomsSummary",label:"Symptoms summary",icon:R},{key:"patternAnalysis",label:"Pattern analysis",icon:N},{key:"riskFactors",label:"Risk factors",icon:_},{key:"recommendations",label:"Recommendations",icon:B},{key:"followUpNote",label:"Follow-up note",icon:U}];function T({report:s}){const a=j(s.riskLevel);return e.jsxs("div",{className:"space-y-5",children:[e.jsxs(d,{className:"bg-white",children:[e.jsxs("div",{className:"flex flex-col gap-4 md:flex-row md:items-start md:justify-between",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-medium text-brand-700",children:"Generated report"}),e.jsx("h2",{className:"mt-2 text-2xl font-semibold text-slate-900",children:s.title}),e.jsx("p",{className:"mt-2 text-sm text-slate-500",children:x(s.date)})]}),e.jsxs(f,{className:a.classes,children:[a.label," risk"]})]}),e.jsxs("div",{className:"mt-5 rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4",children:[e.jsxs("div",{className:"mb-2 flex items-center gap-2 text-sm font-semibold text-slate-800",children:[e.jsx(D,{className:"h-4 w-4 text-brand-700"}),"Executive summary"]}),e.jsx("p",{className:"text-sm leading-7 text-slate-600",children:s.summary})]})]}),e.jsx("div",{className:"grid gap-5 lg:grid-cols-2",children:I.map(t=>{const i=s.sections[t.key],l=t.icon;return e.jsxs(d,{className:"bg-white",children:[e.jsxs("div",{className:"mb-4 flex items-center gap-3",children:[e.jsx("div",{className:"flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700",children:e.jsx(l,{className:"h-5 w-5"})}),e.jsx("h3",{className:"text-base font-semibold text-slate-900",children:t.label})]}),Array.isArray(i)?e.jsx("ul",{className:"space-y-3 text-sm leading-7 text-slate-600",children:i.map(n=>e.jsxs("li",{className:"flex gap-3",children:[e.jsx("span",{className:"mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-500"}),e.jsx("span",{children:n})]},n))}):e.jsx("p",{className:"text-sm leading-7 text-slate-600",children:i})]},t.key)})})]})}function O({open:s,onClose:a,title:t,children:i,action:l}){return h.useEffect(()=>{if(!s)return;const n=c=>{c.key==="Escape"&&a()};return window.addEventListener("keydown",n),()=>window.removeEventListener("keydown",n)},[s,a]),s?e.jsxs("div",{className:"fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/35 px-4 py-6 backdrop-blur-sm sm:py-10",children:[e.jsx("div",{className:"absolute inset-0",onClick:a,"aria-hidden":"true"}),e.jsxs("div",{className:"relative z-10 w-full max-w-4xl rounded-[32px] border border-white/50 bg-slate-50 shadow-soft",children:[e.jsxs("div",{className:"sticky top-0 z-10 flex items-center justify-between rounded-t-[32px] border-b border-slate-200 bg-white/90 px-6 py-5 backdrop-blur",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-semibold text-slate-900",children:t}),e.jsx("p",{className:"text-sm text-slate-500",children:"Detailed AI-generated report view"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[l,e.jsx(m,{type:"button",variant:"secondary",size:"icon",onClick:a,"aria-label":"Close modal",children:e.jsx(w,{className:"h-4 w-4"})})]})]}),e.jsx("div",{className:"p-6",children:i})]})]}):null}function u(s,a){const t=`# ${s.title}

Date: ${s.date}
Risk level: ${s.riskLevel}

## Summary
${s.summary}

## Symptoms summary
${s.sections.symptomsSummary}

## Pattern analysis
${s.sections.patternAnalysis}

## Risk factors
${s.sections.riskFactors.map(c=>`- ${c}`).join(`
`)}

## Recommendations
${s.sections.recommendations.map(c=>`- ${c}`).join(`
`)}

## Follow-up note
${s.sections.followUpNote}

Generated for: ${a.firstName} ${a.lastName}
`,i=new Blob([t],{type:"text/markdown;charset=utf-8"}),l=URL.createObjectURL(i),n=document.createElement("a");n.href=l,n.download=`${s.title.toLowerCase().replace(/\s+/g,"-")}.md`,n.click(),URL.revokeObjectURL(l)}function W(){const{user:s,reports:a,latestReport:t,generateNewReport:i}=g(),[l,n]=h.useState(null),[c,p]=h.useState(!1),b=async()=>{p(!0);try{const r=await i();n(r)}finally{p(!1)}};return e.jsxs("div",{children:[e.jsx(M,{eyebrow:"Reports",title:"AI-generated health reports",description:"Turn your health logs into concise summaries with pattern analysis, risks, and follow-up recommendations.",action:e.jsxs(m,{type:"button",onClick:b,disabled:c,children:[c?e.jsx(C,{className:"h-4 w-4 animate-spin"}):e.jsx(v,{className:"h-4 w-4"}),c?"Generating...":"Generate new report"]})}),e.jsx(L,{compact:!0}),e.jsxs("div",{className:"mt-6 grid gap-5 md:grid-cols-3",children:[e.jsxs(d,{children:[e.jsx("p",{className:"text-sm font-medium text-slate-500",children:"Reports created"}),e.jsx("p",{className:"mt-3 text-3xl font-semibold text-slate-900",children:a.length}),e.jsx("p",{className:"mt-2 text-sm text-slate-500",children:"Stored in local demo state for hackathon-friendly persistence."})]}),e.jsxs(d,{children:[e.jsx("p",{className:"text-sm font-medium text-slate-500",children:"Latest report"}),e.jsx("p",{className:"mt-3 text-xl font-semibold text-slate-900",children:(t==null?void 0:t.title)??"No report yet"}),e.jsx("p",{className:"mt-2 text-sm text-slate-500",children:t?x(t.date):"Generate one now."})]}),e.jsxs(d,{children:[e.jsx("p",{className:"text-sm font-medium text-slate-500",children:"Current risk level"}),e.jsx("p",{className:"mt-3 text-xl font-semibold text-slate-900",children:(t==null?void 0:t.riskLevel)??"Pending"}),e.jsx("p",{className:"mt-2 text-sm text-slate-500",children:"Risk levels are demo estimates and not clinical guidance."})]})]}),e.jsx("div",{className:"mt-6 grid gap-5 xl:grid-cols-2",children:a.map(r=>{const y=j(r.riskLevel);return e.jsxs(d,{children:[e.jsxs("div",{className:"flex flex-col gap-4 md:flex-row md:items-start md:justify-between",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm font-medium text-brand-700",children:x(r.date)}),e.jsx("h3",{className:"mt-2 text-xl font-semibold text-slate-900",children:r.title})]}),e.jsxs(f,{className:y.classes,children:[y.label," risk"]})]}),e.jsx("p",{className:"mt-4 text-sm leading-7 text-slate-600",children:r.summary}),e.jsxs("div",{className:"mt-6 flex flex-wrap gap-3",children:[e.jsxs(m,{type:"button",variant:"secondary",onClick:()=>n(r),children:[e.jsx(z,{className:"h-4 w-4"}),"Open"]}),e.jsxs(m,{type:"button",variant:"secondary",onClick:()=>u(r,s),children:[e.jsx(G,{className:"h-4 w-4"}),"Download"]})]})]},r.id)})}),e.jsx(O,{open:!!l,onClose:()=>n(null),title:(l==null?void 0:l.title)??"Report details",action:l?e.jsxs(m,{type:"button",variant:"secondary",onClick:()=>u(l,s),children:[e.jsx($,{className:"h-4 w-4"}),"Download"]}):null,children:l?e.jsx(T,{report:l}):null})]})}export{W as default};
