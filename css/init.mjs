var F;(c=>(c.isTouch="ontouchstart"in window||navigator.maxTouchPoints>0,c.isChrome=navigator.userAgent.toLowerCase().includes("chrome/"),c.isWebKit=navigator.userAgent.toLowerCase().includes("applewebkit/"),c.isSafari=c.isWebKit&&!c.isChrome,c.isSafariDesktop=c.isSafari&&!c.isTouch,c.isWindows=/Win/u.test(navigator.platform),c.isMacOS=/Mac/u.test(navigator.platform),c.isAndroidWebView=c.isChrome&&navigator.userAgent.toLowerCase().includes("; wv)"),c.isIosWebView=c.isWebKit&&!navigator.userAgent.toLowerCase().includes("safari/"),c.isWebView=c.isAndroidWebView||c.isIosWebView))(F||={});var v=class extends Promise{_state="initial";resolve;reject;get state(){return this._state}pending(){return this._state="pending",this}isResolved(){return this._state==="fulfilled"||this._state==="rejected"}constructor(){let o,s;super((i,t)=>{o=i,s=t}),this.resolve=i=>{this._state="fulfilled",o(i)},this.reject=i=>{this._state="rejected",s(i)}}};v.prototype.constructor=Promise;var G="framer_",E="editSite";var U="__framer_hide_editorbar_until",D="2147483647";var P="__framer-editorbar-smooth-gutter-transition";function W(e,o){return function(i,t){let[a,r]=o(!1);return e(()=>{let p=d=>{d.origin===i&&typeof d.data=="object"&&d.data&&"apiVersion"in d.data&&"type"in d.data&&"component"in d.data&&d.data.apiVersion===1&&d.data.type==="initializeComponent"&&d.data.component===t&&r(!0)};return window.addEventListener("message",p),()=>{window.removeEventListener("message",p)}},[i,t]),a}}function X(e,o){let s=W(e,o);function i(t,a){let r=()=>{t?.current&&t.current.contentWindow?.postMessage({apiVersion:1,type:"updateScrollPosition",position:{top:window.scrollY}},a)};return r(),window.addEventListener("scroll",r,{passive:!0}),()=>window.removeEventListener("scroll",r)}return function(a,r){let p=s(r,"OnPageSandboxStore/scrollRelayer");e(()=>{if(!p)return;let d=i(a,r);return()=>d()},[r,a,p])}}function Z(e,o,s,i,t){return function(){let r=e(),p=s()?.activeLocale??void 0,{collectionUtils:d}=i(),[y,c]=t(),h=r?.id,O=r?.collectionId,A=r?.pathVariables;return o(()=>{if(!h)return;let x=!1;return ue(p,O,d,A).then(B=>{x||c({collectionItemNodeId:B,webPageNodeId:h})}).catch(()=>{x||c({collectionItemNodeId:void 0,webPageNodeId:h})}),()=>{x=!0}},[p,O,d,A,h]),y}}async function ue(e,o,s,i){if(!o)return;let t=Object.values(i??{}),[a]=t;if(t.length!==1||!a||typeof a!="string")return;let r=s?.[o];return(await r?.())?.getRecordIdBySlug(a,e)}function $(e,o,s,i,t){let a=Z(e,o,s,i,t),r=W(o,t);return function(d,y){let c=a(),h=r(y,"OnPageActiveRouteStore");o(()=>{h&&d.current?.contentWindow?.postMessage({apiVersion:1,type:"updateNodeIds",nodeIds:c},y)},[d,c,y,h])}}var k=12,K="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAAXNSR0IArs4c6QAAApNJREFUSA2tlUtLlFEYgEe7mtFFQ8NLFBG1SJAwahtiLVy5ceVSEPQH1LZf0Lp9FO1bdYNyI7gyBFcS2kAzilYq3sfxeYZ55Zv6FGfohWfOd97vnPd23u9MXeZoaeb1Q7gPHXAFzsAS5GACxiEPqVKXqs1kmtAPQi+cAtedToz1PJ8ExxPwDl7CAlRImoN7rBiF86ABHTiGAzMIh8n3O+ifwWc4EL0n5TGTYQijvjNSxbUadozInUeGZ3nuh1WYgpIkM+hGMwYajAgdrfUn+AaLoLTCAxiAOxCZxL4RdB+gZMjxEjwHo4hS8Jh5DR9hz0mKaNizegoNEI7Wee6FXJTISG6AUgDr+QImoAiHie+mwZJow/PRps4uwnsnRj8Epqc4voVJJ8eULOtW4BFYYjPpgjc+3IWI2sh/wFeoVl6xYQ48dDGLfjOwc/ygQqz595hUMVouS9QHBm4l6k3HWpnBLqicgVrlCxujSbR1Swd+UDpQYRS/oVaZZ2MWwlZBB9Zdxf+QTYw8SRgq6sAvz7vH6JULEB9USVHFjzZskgPRQR4ayxoXXIdaHdg9HrB2rErByWxZERnYtrWUzD0esDbtTmXPhzXwHrKLxEUbYGbVyDkWWwkdadfqbPmwDXZSCyh2VAf8BM/nOOJH5Y0QopMt2I5U/KO4DZZJB47XwEX+ex0mGroMV8sLwp56gyuGwiyW4SZ4c8bt2cZzO7jBNeqtsRHbeZ1g9krsMbhfYPv/c5gecA+4yAVuitFszE5Hjva872OMdXagF19JIoOYWyozMTI3J0tmA6gLvXPfO1cc/XOqOLe/HbjwD8yCXRD3VNJROEgatiRZMJsKsbZHia3nAdphtq8fkiWyXJbBe8uM1aXKPouNnz2Bm1kwAAAAAElFTkSuQmCC",z="__framer-editorbar-container",_="__framer-editorbar-label",w="__framer-editorbar-button",H="__framer-editorbar-loading-spinner",le=`
#${z} {
    align-items: center;
    bottom: 50%;
    display: flex;
    gap: 8px;
    position: fixed;
    right: 10px;
    transform: translateY(50%);
    z-index: ${D};
}

#${_} {
    background-color: #111;
    border-radius: 8px;
    font-family: "Inter", "Inter-Regular", system-ui, Arial, sans-serif;
    font-size: 12px;
    height: fit-content;
    opacity: 0;
    padding: 4px 8px;
    transition: opacity 0.4s ease-out;
    font-weight: 500;
}

#${w} {
    all: unset;
    align-items: center;
    border-radius: 15px;
    cursor: pointer;
    display: flex;
    height: 30px;
    justify-content: center;
    width: 30px;
}

#${_}:has(+ #${w}:hover) {
    opacity: 1;
}

#${_}, #${w} {
    background-color: #111;
    box-shadow: 0 10px 20px 0 rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.1);
    color: #fff;
}

#${_}, #${w}:hover {
    background-color: #282828;
}

#${H} {
    width: ${k}px;
    height: ${k}px;
    -webkit-mask: url(${K});
    mask: url(${K});
    -webkit-mask-size: ${k}px;
    mask-size: ${k}px;
    background-color: #fff;


    animation-duration: 800ms;
    animation-iteration-count: infinite;
    animation-name: __framer-loading-spin;
    animation-timing-function: linear;
}

@keyframes __framer-loading-spin {
    0% {
        transform: rotate(0deg);
    }

    100% {
        transform: rotate(360deg);
    }
}
`,V=document.createElement("style");V.type="text/css";V.innerHTML=le;document.head.appendChild(V);function J(e){function o(){return e("svg",{xmlns:"http://www.w3.org/2000/svg",width:"13",height:"13",fill:"none",children:[e("path",{d:"M 0 1.414 C 0 0.633 0.633 0 1.414 0 L 1.414 0 C 2.195 0 2.828 0.633 2.828 1.414 L 2.828 12.021 L 1.414 13.435 L 0 12.021 Z",transform:"translate(4.336 -0.468) rotate(45 1.5 6.75)",fill:"transparent",strokeWidth:"1.5",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round"}),e("path",{d:"M 7 11 L 11 11",fill:"transparent",strokeWidth:"1.5",stroke:"currentColor",strokeLinecap:"round"})]})}function s(){return e("div",{id:H})}return function({isLoading:t,onClick:a}){return e("div",{children:[e("span",{"aria-label":"Edit Framer Content",children:"Edit Content",id:_}),e("button",{"aria-labelledby":_,children:t?s():o(),id:w,onClick:a})],id:z})}}var C="data-original-href",q="link[rel*='icon']",pe=`${q}:not([${C}])`,fe="https://framerusercontent.com/sites/icons/writing-hand-favicon.png";function Q(){document.querySelectorAll(pe).forEach(e=>{e instanceof HTMLLinkElement&&(e.setAttribute(C,e.href),e.setAttribute("href",fe))})}function ee(){document.querySelectorAll(q).forEach(e=>{e instanceof HTMLLinkElement&&e.getAttribute(C)&&(e.setAttribute("href",e.getAttribute(C)??""),e.removeAttribute(C))})}function re(e,o){return function(i=!0){let[t,a]=o(te);return e(()=>{if(!i)return;let r=new ResizeObserver(()=>{a(te())});return r.observe(document.documentElement),()=>{r.disconnect()}},[i]),t}}function te(){return window.innerWidth-document.documentElement.clientWidth}var ge=300;function oe(e,o){let s=re(e,o);return function(t){let r=s(t)>0;e(()=>{if(t&&r)document.documentElement.classList.add(P);else{let p=()=>document.documentElement.classList.remove(P);if(r){let d=window.setTimeout(p,300+ge);return()=>{window.clearTimeout(d)}}else p()}},[t,r])}}var he=Date.now();function Ee(){let e=localStorage.getItem(U);if(!e)return!1;let o=Date.now(),s=Number(e);return o>=s||Number.isNaN(s)?(localStorage.removeItem(U),!1):!0}function ye(){return window.self!==window.top}var Re=`
#__framer-editorbar {
    --padding-right: 10px;
    color-scheme: light;
    overflow: hidden;
    position: fixed;
    right: var(--padding-right);
    border: none;
    z-index: ${D};
    top: 0;
    width: calc(100vw - var(--padding-right));
    height: 100vh;
}

#__framer-editorbar.status_hidden {
    display: none;
}

#__framer-editorbar.status_visually_hidden {
    --padding-right: 0px;
    clip-path: circle(1px at calc(100% - 20px) calc(50% + 4px));
    z-index: ${Number(D)-1};
}

#__framer-editorbar.status_measuring {
    clip-path: unset;
}

#__framer-editorbar.fullscreen {
    --padding-right: 0px;
    left: 0;
    right: initial;
}

body:has(#__framer-editorbar.fullscreen) {
    overflow: hidden;
}

html.${P}:has(#__framer-editorbar:not(.status_hidden)) {
    scrollbar-gutter: stable;
}
`,j=document.createElement("style");j.type="text/css";j.innerHTML=Re;document.head.appendChild(j);var S=new URL(import.meta.url).origin;function Ie(){let e=new URL(window.location.href),o=e.searchParams.has(E),s=e.searchParams.has(E.toLowerCase());if(!o&&!s)return!1;let i=o?E:E.toLowerCase(),t=e.searchParams.get(i);if(t!==""&&t!==null)return!1;for(let a of e.searchParams.keys())if(a!==E&&a!==E.toLowerCase()&&!a.startsWith(G))return!1;return e.searchParams.delete(E),e.searchParams.delete(E.toLowerCase()),window.history.replaceState({},"",e.toString()),!0}var _e=Ie();function et({dependencies:e}){if(e.__version!==1)throw new Error("Unsupported dependencies version");if(Ee()||ye()||F.isWebView)return function(){return null};let{createElement:o,memo:s,useCallback:i,useEffect:t,useRef:a,useState:r}=e.react,{createPortal:p}=e["react-dom"],{useCurrentRoute:d,useLocaleInfo:y,useRouter:c}=e.framer,h=X(t,r);function O(){let[m,l]=r(!1),u=i(()=>{"requestIdleCallback"in window?requestIdleCallback(()=>{l(!0)}):setTimeout(()=>{l(!0)},300)},[]);return t(()=>{document.readyState==="complete"?u():document.addEventListener("readystatechange",()=>{document.readyState==="complete"&&u()},{once:!0})},[u]),m}let A=oe(t,r);function x(m){let[l,u]=r({className:"status_hidden"});return A(!m&&l.className!=="status_hidden"&&l.className!=="fullscreen"),t(()=>{if(m)return;function f(n){n.origin===S&&typeof n.data=="object"&&n.data?.apiVersion===1&&(n.data.type==="beginSizeMeasuring"&&u({className:"status_measuring"}),n.data.type==="updateStyle"&&u({style:{clipPath:n.data.clipPath}}),n.data.type==="editorBarHidden"&&(u({className:"status_hidden"}),window.removeEventListener("message",f)),n.data.type==="enterFullscreen"&&u({className:"fullscreen"}))}return window.addEventListener("message",f),()=>{window.removeEventListener("message",f)}},[]),l}function B(m){let[l,u]=r(!1);return t(()=>{if(l||m)return;function f(n){if(n.origin===S&&typeof n.data=="object"&&n.data?.apiVersion===1&&n.data.type==="editorBarHidden"&&!l){let I=Date.now()+6048e5;localStorage.setItem(U,I.toString()),u(!0),window.removeEventListener("message",f)}}return window.addEventListener("message",f),()=>{window.removeEventListener("message",f)}},[]),l}function ne(m,l){let[u,f]=r(!1),[n,R]=r(!0),[I,T]=r(!1),[M,b]=r("hidden"),L=a();return L.current??=new v,A(l&&u&&(M!=="fullscreen"||n)),t(()=>{if(!l)return;function N(g){g.origin===S&&typeof g.data=="object"&&g.data?.apiVersion===1&&(g.data.type==="accessResult"&&g.data.data.status==="success"?f(!0):g.data.type==="exitFullscreen"?b("hidden"):g.data.type==="sandboxReadyState"&&g.data.data.status==="ready"&&(R(!1),setTimeout(()=>{L.current?.resolve()},50)))}return window.addEventListener("message",N),()=>{window.removeEventListener("message",N)}},[f,R,b]),{showEntrypointButton:u,entrypointButtonLoading:I?n:!1,iframeState:M,onEditContent:()=>{m.current?.contentWindow?.postMessage({apiVersion:1,type:"enterOnPageEditing"},S),b("fullscreen"),T(!0),L.current?.then(()=>{m.current?.contentWindow?.postMessage({apiVersion:1,type:"showCanvas",position:{top:window.scrollY}},S),T(!1)})}}}let ie=$(d,t,y,c,r);function ae({framerSiteId:m,features:l,iframeRef:u,measuringProps:f}){ie(u,S);let n=new URL(import.meta.url),R=n.pathname.lastIndexOf("/");if(R<0)throw new Error("Invalid pathname");let I=l?.editorBarDisableFrameAncestorsSecurity?"fake-domain.example":window.location.hostname;return n.pathname=n.pathname.slice(0,R),n.searchParams.set("framerSiteId",m),n.searchParams.set("source",I),n.searchParams.set("features",JSON.stringify(l||{})),n.searchParams.set("loadStart",he.toString()),_e&&n.searchParams.set("forceShow","true"),o("iframe",{...f,id:"__framer-editorbar",ref:u,src:n.href})}let se=J(o);function ce({framerSiteId:m,features:l}){let u=l?.editorBarOnPageEditing||!1,f=a(null),n=a(document.title),R=O(),I=x(u);B(u),h(f,S);let{showEntrypointButton:T,entrypointButtonLoading:M,iframeState:b,onEditContent:L}=ne(f,u),N=b==="fullscreen";if(t(()=>{N?(document.title="Editing Page...",Q()):(document.title=n.current,ee())},[N]),!R)return null;let g;b==="fullscreen"?g="fullscreen":T?g="status_visually_hidden":g="status_hidden";let Y=o(ae,{framerSiteId:m,features:l,iframeRef:f,measuringProps:u?{className:g}:I}),de=T?o(se,{isLoading:M,onClick:L}):null;return p(u?[de,Y]:Y,document.body)}return s(ce)}export{et as createEditorBar};
