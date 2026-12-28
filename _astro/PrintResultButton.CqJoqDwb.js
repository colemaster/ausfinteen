import{r}from"./rolldown-runtime.BLXQ4ufn.js";import{C as t,S,c}from"./lucide-icons.DpFSvmxf.js";import{n,t as a}from"./jsx-runtime.CRLlRcaZ.js";import{t as o}from"./utils.z3WqYNBQ.js";import{t as s}from"./sound-lazy.NhXmTcwE.js";var e={name:`download`,size:24,node:[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]};e.node;var l=S(e),u=n(),d=r(t(),1),f=a(),p=`data-print-section`;`${p}`;var m=`ausfintools-print-styles`;function h(){typeof document<`u`&&(document.getElementById(m)?.remove(),document.documentElement.classList.remove(`print-multi`))}function g(){if(typeof document>`u`)return()=>{};let r=document.querySelectorAll(`[${p}]`).length;if(r===0)return h(),()=>{};let t=document.getElementById(m);return document.documentElement.classList.toggle(`print-multi`,r>1),t||(t=document.createElement(`style`),t.id=m,t.textContent=`
      @media print {
        @page { margin: 14mm; }
        html, body { background: #ffffff !important; color: #000000 !important; }
        body * { visibility: hidden !important; }
        [data-print-section],
        [data-print-section] * { visibility: visible !important; }
        html:not(.print-multi) [data-print-section] {
          position: absolute !important;
          left: 0 !important;
          top: 0 !important;
          width: 100% !important;
          max-width: none !important;
          box-shadow: none !important;
        }
        .no-print { display: none !important; }
        a { text-decoration: none !important; }
      }
    `,document.head.appendChild(t)),typeof window<`u`&&(window.addEventListener(`afterprint`,h,{once:!0}),document.addEventListener(`astro:before-swap`,h,{once:!0})),h}function _(r){let t=u.c(12),{label:S,className:n,selector:a,variant:e}=r,l=S===void 0?`Print / Save PDF`:S,p=e===void 0?`outline`:e,m=a??`[data-print-section]`,_;t[0]===Symbol.for(`react.memo_cache_sentinel`)?(_={intercept:!0},t[0]=_):_=t[0];let{print:v}=function(r){let t=u.c(12),S;t[0]===r?S=t[1]:(S=r===void 0?{}:r,t[0]=r,t[1]=S);let{soundTick:c,onPrint:n,intercept:a}=S,o=c===void 0||c,e=a!==void 0&&a,l;t[2]!==n||t[3]!==o?(l=function(r,t){return()=>{let S=g();if(r&&s.isSoundEnabled()&&s.playTick(),t?.(),typeof window<`u`)try{window.print()}catch{S()}}}(o,n),t[2]=n,t[3]=o,t[4]=l):l=t[4];let f=l,p,m,_;return t[5]!==e||t[6]!==f||t[7]!==o?(p=function(r,t,S){return()=>{let c=c=>{(c.ctrlKey||c.metaKey)&&c.key.toLowerCase()===`p`&&(r?(c.preventDefault(),t()):(g(),S&&s.isSoundEnabled()&&s.playTick()))};return window.addEventListener(`keydown`,c),()=>{window.removeEventListener(`keydown`,c),h()}}}(e,f,o),m=[f,e,o],t[5]=e,t[6]=f,t[7]=o,t[8]=p,t[9]=m):(p=t[8],m=t[9]),d.useEffect(p,m),t[10]===f?_=t[11]:(_={print:f},t[10]=f,t[11]=_),_}(_),y;t[1]!==m||t[2]!==v?(y=()=>{typeof document<`u`&&document.querySelector(m)&&v()},t[1]=m,t[2]=v,t[3]=y):y=t[3];let b=y,x=p===`solid`?`bg-primary text-primary-foreground hover:opacity-90 hover:shadow-lg hover:shadow-primary/20`:`bg-card border border-border text-foreground hover:border-primary/40 hover:bg-card/80`,i,C,w;return t[4]!==n||t[5]!==x?(i=o(`no-print inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all`,x,n),t[4]=n,t[5]=x,t[6]=i):i=t[6],t[7]===Symbol.for(`react.memo_cache_sentinel`)?(C=f.jsx(c,{className:`w-3.5 h-3.5`}),t[7]=C):C=t[7],t[8]!==b||t[9]!==l||t[10]!==i?(w=f.jsxs(`button`,{type:`button`,onClick:b,className:i,children:[C,l]}),t[8]=b,t[9]=l,t[10]=i,t[11]=w):w=t[11],w}export{l as n,_ as t};