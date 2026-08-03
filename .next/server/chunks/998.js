exports.id=998,exports.ids=[998],exports.modules={4453:(e,r,o)=>{Promise.resolve().then(o.t.bind(o,3724,23)),Promise.resolve().then(o.t.bind(o,5365,23)),Promise.resolve().then(o.t.bind(o,4900,23)),Promise.resolve().then(o.t.bind(o,4714,23)),Promise.resolve().then(o.t.bind(o,5392,23)),Promise.resolve().then(o.t.bind(o,8898,23))},6804:(e,r,o)=>{Promise.resolve().then(o.bind(o,7742))},7742:(e,r,o)=>{"use strict";o.r(r),o.d(r,{PageLayout:()=>PageLayout});var t=o(784),n=o(9817),i=o(9885),a=o(7114);function StyledComponentsRegistry({children:e}){let[r]=(0,i.useState)(()=>new n.ServerStyleSheet);return(0,a.useServerInsertedHTML)(()=>{let e=r.getStyleElement();return r.instance.clearTag(),t.jsx(t.Fragment,{children:e})}),t.jsx(n.StyleSheetManager,{sheet:r.instance,children:e})}let d=n.css`
  // your global styles
  :root {
    --font: Roboto, Oxygen, Ubuntu, Fira, 'Droid Sans', san-serif;
    --font-mono: 'Roboto Mono', 'Oxygen Mono', 'Ubuntu Monospace', 'Source Code Pro',
    'Fira Mono', 'Droid Sans Mono', 'Courier New', monospace;
  }

  @media (prefers-color-scheme: light) {
    :root {
    }
  }

  @media (prefers-color-scheme: dark) {
    :root {
    }
  }

  * {
    box-sizing: border-box;
    padding: 0;
    margin: 0;
  }

  html,
  body {
    max-width: 100vw;
    overflow-x: hidden;
  }

  body {
    font-family: var(--font);
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  pre, code {
    font-family: var(--font-mono);
  }

  @media (prefers-color-scheme: light) {
    html {
      color-scheme: dark;
    }
  }

  @media (prefers-color-scheme: dark) {
    html {
      color-scheme: dark;
    }
  }
`,l=n.createGlobalStyle`
  ${d}
`;var s=o(3288),c=o(1235);let h={white:"#FFFFFF ",black:"#202020",grey:{base:"#909090",light1:"#A6A6A6",light2:"#BCBCBC",light3:"#D2D2D2",light4:"#E9E9E9",light5:"#F5F6F7",light6:"#F9F9F9",dark1:"#797979",dark2:"#636363",dark3:"#4D4D4D",dark4:"#363636",dark5:"#2C2C2C",dark6:"#202020"},blue:{base:"#2196f3",light1:"#5aa4f5",light2:"#7cb3f7",light3:"#9ac1f9",light4:"#b5d0fb",light5:"#cee0fc",light6:"#e7effe",dark1:"#257fcc",dark2:"#2669a7",dark3:"#245383",dark4:"#203f61",dark5:"#1a2b41",dark6:"#121923"}},g={card:"0px 14px 26px 0px rgba(0, 0, 0, 0.08)",inner:"inset 0 3px 0 0 rgba(0, 0, 0, 0.05)",outerBorder:`0 0 0 1px ${h.blue.dark2}, 0 0 0 4px ${h.blue.light5}`},u={XS:400,S:640,M:768,L:1024,XL:1440};u.XS,u.S,u.M,u.L,u.XL;let m={buttonBackground:h.grey.light2,buttonBackgroundHover:h.grey.light3,buttonForeground:h.grey.dark6,buttonActiveBorderColor:h.grey.dark6,buttonPrimaryBackground:h.blue.light1,buttonPrimaryBackgroundHover:h.blue.light2,buttonPrimaryForeground:h.blue.dark6,buttonPrimaryActiveBorderColor:h.blue.dark6,menuContainerBackground:h.grey.light2,screenForeground:h.black,screenBackground:h.white,white:h.white,black:h.black},b={borderRadius:{xs:"4px",s:"8px",m:"16px",l:"24px",xl:"32px",xxl:"40px",round:"50%"},boxShadow:g,color:m,fonts:{family:"NunitoSans, sans-serif"},name:"light",spacing:{xxs:"0.25em",xs:"0.5em",s:"1em",m:"1.25em",l:"2em",xl:"3.25em",xxl:"5.25em"},typography:{fontSize:{body:"1.125rem",bodyS:"1rem",bodyXS:"0.9rem",bodyXXS:"0.72rem",heading1:"2.74rem",heading2:"2.19rem",heading3:"1.75rem",heading4:"1.4rem"},fontWeight:{black:"900",bold:"700",medium:"500",regular:"400"}}},f={...b,...(0,c.p)()},ThemeProvider=({theme:e,children:r})=>{let o=Object.assign({},f,e);return t.jsx(n.ThemeProvider,{theme:o,children:t.jsx(s.v4,{theme:s.bS,children:r})})},x={...b,boxShadow:{...g,outerBorder:`0 0 0 2px ${h.blue.dark5}, 0 0 0 4px ${h.blue.base}`},color:{...b.color,buttonBackground:h.grey.dark3,buttonBackgroundHover:h.grey.dark1,buttonForeground:h.white,buttonActiveBorderColor:h.grey.light5,buttonPrimaryBackground:h.blue.dark3,buttonPrimaryBackgroundHover:h.blue.dark1,buttonPrimaryForeground:h.blue.light5,buttonPrimaryActiveBorderColor:h.white,menuContainerBackground:h.grey.dark3,screenForeground:h.white,screenBackground:h.grey.dark6},name:"dark"},AppStyleProvider=({children:e})=>t.jsx(StyledComponentsRegistry,{children:(0,t.jsxs)(ThemeProvider,{theme:x,children:[t.jsx(l,{}),e]})});var y=o(7625),p=o(1440),k=o.n(p);let v=n.default.div.withConfig({componentId:"sc-f8af12d9-0"})`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 20px 1rem 0;
  color: #efefef;
  background-color: #1D1E20;
`,j=n.default.div.withConfig({componentId:"sc-f8af12d9-1"})`
  font-size: 1.5rem;
  font-weight: bold;
`,C=(0,n.default)(s.yk).withConfig({componentId:"sc-f8af12d9-2"})`
  color: black;
`,P=(0,n.default)(y.r$n).withConfig({componentId:"sc-f8af12d9-3"})`
  font-size: 32px;
  margin-right: 4px;
  vertical-align: text-top;
  
  &:hover {
    color: white;
  }
`,Navbar=()=>{let[e,r]=(0,i.useState)(!1);return(0,t.jsxs)(v,{children:[t.jsx(j,{children:t.jsx(k(),{href:"/",children:"Coin Counter"})}),(0,t.jsxs)(s.J2,{open:e,onOpenChange:r,children:[t.jsx(s.xo,{asChild:!0,onClick:()=>r(e=>!e),children:t.jsx("span",{children:t.jsx(P,{})})}),(0,t.jsxs)(C,{children:[t.jsx(s.bj,{children:"Directions"}),t.jsx(s.Ej,{children:"Point your webcam at a set of coins to get a monetary total."})]})]})]})},w=n.default.div.withConfig({componentId:"sc-56ae92b1-0"})`
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 1rem 0;
  background-color: #1D1E20;
`,S=n.default.p.withConfig({componentId:"sc-56ae92b1-1"})`
  font-size: 0.8rem;
  color: #9B9C9D;
`,Footer=()=>t.jsx(t.Fragment,{children:t.jsx(w,{children:t.jsx(S,{children:"Coin Counter"})})}),F=n.default.body.withConfig({componentId:"sc-39dfa436-0"})`
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  font-family: Roboto, serif;
`,B=n.default.main.withConfig({componentId:"sc-39dfa436-1"})`
  flex: 1;
`,PageLayout=({children:e})=>t.jsx(F,{children:(0,t.jsxs)(AppStyleProvider,{children:[t.jsx(Navbar,{}),t.jsx(B,{children:e}),t.jsx(Footer,{})]})})},3021:(e,r,o)=>{"use strict";o.r(r),o.d(r,{default:()=>RootLayout,metadata:()=>s});var t=o(4656),n=o(5153);let i=(0,n.createProxy)(String.raw`D:\rubbish\moneycount\gle-coin-counter\src\components\PageLayout\PageLayout.tsx`),{__esModule:a,$$typeof:d}=i;i.default;let l=i.PageLayout,s={title:"Coin Counter",description:"Counting coins using Hough Circle detection"};function RootLayout({children:e}){return(0,t.jsxs)("html",{lang:"en",children:[(0,t.jsxs)("head",{children:[t.jsx("link",{rel:"stylesheet",href:"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.1/css/all.min.css",integrity:"sha512-MV7K8+y+gLIBoVD59lQIYicR65iaqukzvf/nwasF0nqhPay5w/9lJmVM2hMDcnK1OnMGCdVK+iQrJ7lzPJQd1w==",crossOrigin:"anonymous",referrerPolicy:"no-referrer"}),t.jsx("script",{async:!0,src:"https://unpkg.com/opencv.js@1.2.1/opencv.js"})]}),t.jsx(l,{children:e})]})}}};