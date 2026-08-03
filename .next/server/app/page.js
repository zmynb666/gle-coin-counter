(()=>{var e={};e.id=931,e.ids=[931],e.modules={5403:e=>{"use strict";e.exports=require("next/dist/client/components/request-async-storage.external")},4749:e=>{"use strict";e.exports=require("next/dist/client/components/static-generation-async-storage.external")},399:e=>{"use strict";e.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},5528:e=>{"use strict";e.exports=require("next/dist\\client\\components\\action-async-storage.external.js")},1877:e=>{"use strict";e.exports=require("next/dist\\client\\components\\request-async-storage.external.js")},5319:e=>{"use strict";e.exports=require("next/dist\\client\\components\\static-generation-async-storage.external.js")},1017:e=>{"use strict";e.exports=require("path")},2781:e=>{"use strict";e.exports=require("stream")},7310:e=>{"use strict";e.exports=require("url")},7334:(e,t,n)=>{"use strict";n.r(t),n.d(t,{GlobalError:()=>l.a,__next_app__:()=>p,originalPathname:()=>u,pages:()=>d,routeModule:()=>f,tree:()=>s});var r=n(7096),i=n(6132),o=n(7284),l=n.n(o),a=n(2564),c={};for(let e in a)0>["default","tree","pages","GlobalError","originalPathname","__next_app__","routeModule"].indexOf(e)&&(c[e]=()=>a[e]);n.d(t,c);let s=["",{children:["__PAGE__",{},{page:[()=>Promise.resolve().then(n.bind(n,8203)),"D:\\rubbish\\moneycount\\gle-coin-counter\\src\\app\\page.tsx"],metadata:{icon:[async e=>(await Promise.resolve().then(n.bind(n,3881))).default(e)],apple:[],openGraph:[],twitter:[],manifest:void 0}}]},{layout:[()=>Promise.resolve().then(n.bind(n,3021)),"D:\\rubbish\\moneycount\\gle-coin-counter\\src\\app\\layout.tsx"],"not-found":[()=>Promise.resolve().then(n.t.bind(n,9291,23)),"next/dist/client/components/not-found-error"],metadata:{icon:[async e=>(await Promise.resolve().then(n.bind(n,3881))).default(e)],apple:[],openGraph:[],twitter:[],manifest:void 0}}],d=["D:\\rubbish\\moneycount\\gle-coin-counter\\src\\app\\page.tsx"],u="/page",p={require:n,loadChunk:()=>Promise.resolve()},f=new r.AppPageRouteModule({definition:{kind:i.x.APP_PAGE,page:"/page",pathname:"/",bundlePath:"",filename:"",appPaths:[]},userland:{loaderTree:s}})},1703:(e,t,n)=>{Promise.resolve().then(n.bind(n,3793))},3793:(e,t,n)=>{"use strict";n.r(t),n.d(t,{default:()=>Home});var r=n(784),i=n(9885),o=n(9817),l=n(5570),a=n.n(l);let c=o.default.div.withConfig({componentId:"sc-82e5fccb-0"})`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`,s=o.default.div.withConfig({componentId:"sc-82e5fccb-1"})`
  background-color: #000000;
  color: #AAAAAA;
  font-size: 0.75rem;
  text-align: center;
  padding: 0.25rem 1rem;
  border-radius: 0 0 6px 6px;
  letter-spacing: 0.05em;
`,d=o.default.div.withConfig({componentId:"sc-82e5fccb-2"})`
  text-align: center;
  margin: 1rem 0;
`,u=o.default.h2.withConfig({componentId:"sc-82e5fccb-3"})`
  font-size: 1.8rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
`,p=o.default.p.withConfig({componentId:"sc-82e5fccb-4"})`
  font-size: 3rem;
  font-weight: 700;
  color: #4CAF50;
`,CoinCounterSummary=({count:e})=>(0,r.jsxs)(c,{children:[r.jsx(s,{children:"● 检测完成 \xb7 Hough Circle Detection"}),(0,r.jsxs)(d,{children:[r.jsx(u,{children:"检测到硬币"}),(0,r.jsxs)(p,{children:[e," 个"]})]})]}),f=o.default.div.withConfig({componentId:"sc-ea809305-0"})`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  margin: 1rem 0;
`,g=o.default.div.withConfig({componentId:"sc-ea809305-1"})`
  position: relative;
  padding: 1rem;
  margin-bottom: 1rem;
  background-color: #1D1E20;
  border-radius: 4px;
`,m=o.default.div.withConfig({componentId:"sc-ea809305-2"})`
  position: relative;
  line-height: 0;
`,h=o.default.canvas.withConfig({componentId:"sc-ea809305-3"})`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
`,x=o.default.div.withConfig({componentId:"sc-ea809305-4"})`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.75rem;
  margin-top: 1rem;
  flex-wrap: wrap;
`,v=o.default.button.withConfig({componentId:"sc-ea809305-5"})`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 500;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 0.4rem;
`,w=(0,o.default)(v).withConfig({componentId:"sc-ea809305-6"})`
  background-color: #4CAF50;
  color: white;
  &:hover { background-color: #43A047; }
`,b=(0,o.default)(v).withConfig({componentId:"sc-ea809305-7"})`
  background-color: #424242;
  color: #e0e0e0;
  &:hover { background-color: #616161; }
`,C=(0,o.default)(v).withConfig({componentId:"sc-ea809305-8"})`
  background-color: #FF9800;
  color: white;
  &:hover { background-color: #F57C00; }
`,y=o.default.div.withConfig({componentId:"sc-ea809305-9"})`
  display: flex;
  background-color: #333;
  border-radius: 8px;
  overflow: hidden;
`,F=o.default.button.withConfig({componentId:"sc-ea809305-10"})`
  padding: 0.5rem 1.2rem;
  border: none;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  background-color: ${e=>e.$active?"#4CAF50":"transparent"};
  color: ${e=>e.$active?"white":"#999"};
  transition: all 0.2s;
  &:hover { color: white; }
`,I=o.default.img.withConfig({componentId:"sc-ea809305-11"})`
  width: 100%;
  max-width: 640px;
  border-radius: 4px;
`,detectCoinsOnSource=(e,t,n,r,i)=>{let o=document.createElement("canvas");o.width=n,o.height=r;let l=o.getContext("2d");l.drawImage(t,0,0,n,r);let a=e.imread(o),c=new e.Mat;e.cvtColor(a,c,e.COLOR_RGBA2GRAY);let s=new e.Mat;e.GaussianBlur(c,s,new e.Size(9,9),2,2);let d=new e.Mat;e.HoughCircles(s,d,e.HOUGH_GRADIENT,1.2,40,100,30,20,100);let u=[];for(let e=0;e<d.cols;e++)u.push({x:d.data32F[3*e],y:d.data32F[3*e+1],r:d.data32F[3*e+2]});return i&&(i.clearRect(0,0,n,r),i.drawImage(t,0,0,n,r),u.forEach((e,t)=>{i.strokeStyle="#00FF00",i.lineWidth=2,i.beginPath(),i.arc(e.x,e.y,e.r,0,2*Math.PI),i.stroke(),i.fillStyle="#00FF00",i.beginPath(),i.arc(e.x,e.y,3,0,2*Math.PI),i.fill();let n=e.x+.7*e.r,r=e.y-.7*e.r;i.fillStyle="#FF5722",i.beginPath(),i.arc(n,r,14,0,2*Math.PI),i.fill(),i.fillStyle="#FFFFFF",i.font="bold 16px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(`${t+1}`,n,r)})),a.delete(),c.delete(),s.delete(),d.delete(),{count:u.length,circles:u}},generateSaveImage=(e,t,n,r,i)=>{let o=document.createElement("canvas");o.width=t,o.height=n+52;let l=o.getContext("2d");return l.fillStyle="#FFFFFF",l.fillRect(0,0,o.width,o.height),l.drawImage(e,0,0,t,n),r.forEach((e,t)=>{l.strokeStyle="#00FF00",l.lineWidth=3,l.beginPath(),l.arc(e.x,e.y,e.r,0,2*Math.PI),l.stroke();let n=e.x+.7*e.r,r=e.y-.7*e.r;l.fillStyle="#FF5722",l.beginPath(),l.arc(n,r,16,0,2*Math.PI),l.fill(),l.fillStyle="#FFFFFF",l.font="bold 18px sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText(`${t+1}`,n,r)}),l.fillStyle="#1D1E20",l.fillRect(0,n,t,52),l.fillStyle="#FFFFFF",l.font="bold 22px sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText(`共检测到 ${i} 个硬币`,t/2,n+26),o.toDataURL("image/png")},CoinCounter=()=>{let e=(0,i.useRef)(null),t=(0,i.useRef)(null),[n,o]=(0,i.useState)("live"),[l,c]=(0,i.useState)("environment"),[s,d]=(0,i.useState)(null),[u,p]=(0,i.useState)(0),[v,_]=(0,i.useState)(!1),j=(0,i.useRef)(!1),D=(0,i.useRef)({count:0,circles:[]}),k=(0,i.useCallback)((e,n,r,i)=>{if(!j.current){j.current=!0;try{let o=window.cv;if(!o)return;let l=t.current,a=null;i&&l&&(l.width=n,l.height=r,a=l.getContext("2d"));let c=detectCoinsOnSource(o,e,n,r,a);D.current=c,p(c.count),v||_(!0)}catch(e){console.error("Detection error:",e)}j.current=!1}},[v]);(0,i.useEffect)(()=>{if("live"!==n)return;let t=setInterval(()=>{let t=e.current?.video;t&&4===t.readyState&&k(t,t.videoWidth,t.videoHeight,!0)},300);return()=>clearInterval(t)},[n,k]);let P=(0,i.useCallback)(()=>{let t=e.current?.getScreenshot();t&&d(t)},[]);(0,i.useEffect)(()=>{if(!s||"capture"!==n)return;let e=new Image;e.onload=()=>{k(e,e.naturalWidth,e.naturalHeight,!0)},e.src=s},[s,n,k]);let S=(0,i.useCallback)(()=>{d(null),p(0),_(!1),D.current={count:0,circles:[]}},[]),A=(0,i.useCallback)(()=>{c(e=>"user"===e?"environment":"user")},[]),E=(0,i.useCallback)(()=>{let{circles:t,count:r}=D.current;if(0!==r){if("live"===n){let n=e.current?.video;if(!n)return;let i=generateSaveImage(n,n.videoWidth,n.videoHeight,t,r);downloadImage(i)}else if("capture"===n&&s){let e=new Image;e.onload=()=>{let n=generateSaveImage(e,e.naturalWidth,e.naturalHeight,t,r);downloadImage(n)},e.src=s}}},[n,s]);return(0,r.jsxs)(f,{children:[r.jsx("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",gap:"1rem",marginBottom:"0.75rem",flexWrap:"wrap"},children:(0,r.jsxs)(y,{children:[r.jsx(F,{$active:"live"===n,onClick:()=>{o("live"),d(null),_(!1)},children:"\uD83D\uDCF9 实时检测"}),r.jsx(F,{$active:"capture"===n,onClick:()=>{o("capture"),d(null),_(!1)},children:"\uD83D\uDCF7 拍照检测"})]})}),(0,r.jsxs)(g,{children:[(0,r.jsxs)(m,{children:[("live"===n||!s)&&r.jsx(a(),{ref:e,audio:!1,screenshotFormat:"image/jpeg",videoConstraints:{facingMode:l},style:{width:"100%",maxWidth:"640px",borderRadius:"4px"}},l),"live"===n&&r.jsx(h,{ref:t}),"capture"===n&&s&&(0,r.jsxs)("div",{style:{position:"relative",lineHeight:0},children:[r.jsx(I,{src:s,alt:"captured"}),r.jsx(h,{ref:t})]})]}),v&&r.jsx(CoinCounterSummary,{count:u}),(0,r.jsxs)(x,{children:[("live"===n||!s)&&r.jsx(b,{onClick:A,children:"\uD83D\uDD04 翻转摄像头"}),"capture"===n&&!s&&r.jsx(w,{onClick:P,children:"\uD83D\uDCF8 拍照"}),"capture"===n&&s&&r.jsx(b,{onClick:S,children:"\uD83D\uDD01 重新拍照"}),v&&u>0&&r.jsx(C,{onClick:E,children:"\uD83D\uDCBE 保存结果"})]})]})]})};function downloadImage(e){let t=document.createElement("a");t.href=e,t.download=`coin-count-${new Date().toISOString().slice(0,19).replace(/:/g,"-")}.png`,document.body.appendChild(t),t.click(),document.body.removeChild(t)}let _=o.default.div.withConfig({componentId:"sc-c23c3427-0"})`
  display: flex;
  flex-direction: column;
  text-align: center;
  min-height: 100dvh;
  padding-top: 1rem;
`,Loading=()=>r.jsx(_,{children:r.jsx("h2",{children:"\uD83C\uDF00 Loading..."})}),j=o.default.div.withConfig({componentId:"sc-cdf62c8b-0"})`
  display: flex;
  flex-direction: column;
  padding: 0 10%
`;function Home(){let[e,t]=(0,i.useState)(!1);return(0,i.useEffect)(()=>{let e=setInterval(()=>{window.cv&&(clearInterval(e),console.log("OpenCV.js ready"),t(!0))},100);return()=>clearInterval(e)},[]),(0,r.jsxs)(j,{children:[e&&r.jsx(CoinCounter,{}),!e&&r.jsx(Loading,{})]})}},8203:(e,t,n)=>{"use strict";n.r(t),n.d(t,{$$typeof:()=>l,__esModule:()=>o,default:()=>c});var r=n(5153);let i=(0,r.createProxy)(String.raw`D:\rubbish\moneycount\gle-coin-counter\src\app\page.tsx`),{__esModule:o,$$typeof:l}=i,a=i.default,c=a},3881:(e,t,n)=>{"use strict";n.r(t),n.d(t,{default:()=>__WEBPACK_DEFAULT_EXPORT__});var r=n(8531);let __WEBPACK_DEFAULT_EXPORT__=e=>{let t=(0,r.fillMetadataSegment)(".",e.params,"favicon.ico");return[{type:"image/x-icon",sizes:"16x16",url:t+""}]}}};var t=require("../webpack-runtime.js");t.C(e);var __webpack_exec__=e=>t(t.s=e),n=t.X(0,[417,619,998],()=>__webpack_exec__(7334));module.exports=n})();