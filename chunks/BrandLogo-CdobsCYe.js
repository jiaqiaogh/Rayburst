import{$n as e,$r as t,An as n,Bn as r,Ct as i,Di as a,Dr as o,En as s,Fi as c,Gr as l,In as u,Ir as d,Jn as f,Jr as p,Kn as m,Kr as h,Ln as g,Mi as _,Ni as v,Oi as y,On as b,Or as x,Ot as S,Pi as C,Q as ee,Qn as te,Ri as w,Rn as ne,Rr as re,S as T,St as E,T as D,Ti as ie,Tr as ae,Ui as O,Vi as oe,Vn as se,Wr as k,X as ce,Y as A,Yr as j,Z as le,Zt as M,_i as N,ai as P,bi as ue,bt as de,c as F,ci as fe,di as pe,dr as me,dt as he,er as ge,et as _e,fi as I,fr as ve,ft as ye,gi as L,gt as R,hi as z,ht as B,i as be,it as xe,li as V,mi as H,mt as U,n as Se,nr as Ce,pt as we,qn as Te,qr as W,rt as Ee,si as De,sr as G,ti as Oe,tt as ke,ui as Ae,ur as je,ut as Me,vi as Ne,vn as Pe,wr as Fe,xt as Ie,yi as Le,yt as K,zi as q,zt as Re}from"./CollapsePanel-oZOQpFFK.js";var ze=je(`.v-x-scroll`,{overflow:`auto`,scrollbarWidth:`none`},[je(`&::-webkit-scrollbar`,{width:0,height:0})]),Be=L({name:`XScroll`,props:{disabled:Boolean,onScroll:Function},setup(){let e=w(null);function t(e){!(e.currentTarget.offsetWidth<e.currentTarget.scrollWidth)||e.deltaY===0||(e.currentTarget.scrollLeft+=e.deltaY+e.deltaX,e.preventDefault())}let n=ve();return ze.mount({id:`vueuc/x-scroll`,head:!0,anchorMetaName:me,ssr:n}),Object.assign({selfRef:e,handleWheel:t},{scrollTo(...t){var n;(n=e.value)==null||n.scrollTo(...t)}})},render(){return N(`div`,{ref:`selfRef`,onScroll:this.onScroll,onWheel:this.disabled?void 0:this.handleWheel,class:`v-x-scroll`},this.$slots)}}),Ve=/\s/;function He(e){for(var t=e.length;t--&&Ve.test(e.charAt(t)););return t}var Ue=/^\s+/;function We(e){return e&&e.slice(0,He(e)+1).replace(Ue,``)}var Ge=NaN,Ke=/^[-+]0x[0-9a-f]+$/i,qe=/^0b[01]+$/i,Je=/^0o[0-7]+$/i,Ye=parseInt;function Xe(e){if(typeof e==`number`)return e;if(g(e))return Ge;if(u(e)){var t=typeof e.valueOf==`function`?e.valueOf():e;e=u(t)?t+``:t}if(typeof e!=`string`)return e===0?e:+e;e=We(e);var n=qe.test(e);return n||Je.test(e)?Ye(e.slice(2),n?2:8):Ke.test(e)?Ge:+e}var Ze=function(){return ne.Date.now()},Qe=`Expected a function`,$e=Math.max,et=Math.min;function tt(e,t,n){var r,i,a,o,s,c,l=0,d=!1,f=!1,p=!0;if(typeof e!=`function`)throw TypeError(Qe);t=Xe(t)||0,u(n)&&(d=!!n.leading,f=`maxWait`in n,a=f?$e(Xe(n.maxWait)||0,t):a,p=`trailing`in n?!!n.trailing:p);function m(t){var n=r,a=i;return r=i=void 0,l=t,o=e.apply(a,n),o}function h(e){return l=e,s=setTimeout(v,t),d?m(e):o}function g(e){var n=e-c,r=e-l,i=t-n;return f?et(i,a-r):i}function _(e){var n=e-c,r=e-l;return c===void 0||n>=t||n<0||f&&r>=a}function v(){var e=Ze();if(_(e))return y(e);s=setTimeout(v,g(e))}function y(e){return s=void 0,p&&r?m(e):(r=i=void 0,o)}function b(){s!==void 0&&clearTimeout(s),l=0,r=c=i=s=void 0}function x(){return s===void 0?o:y(Ze())}function S(){var e=Ze(),n=_(e);if(r=arguments,i=this,c=e,n){if(s===void 0)return h(c);if(f)return clearTimeout(s),s=setTimeout(v,t),m(c)}return s===void 0&&(s=setTimeout(v,t)),o}return S.cancel=b,S.flush=x,S}var nt=`Expected a function`;function rt(e,t,n){var r=!0,i=!0;if(typeof e!=`function`)throw TypeError(nt);return u(n)&&(r=`leading`in n?!!n.leading:r,i=`trailing`in n?!!n.trailing:i),tt(e,t,{leading:r,maxWait:t,trailing:i})}var it=Fe(`n-tabs`),at={tab:[String,Number,Object,Function],name:{type:[String,Number],required:!0},disabled:Boolean,displayDirective:{type:String,default:`if`},closable:{type:Boolean,default:void 0},tabProps:Object,label:[String,Number,Object,Function]},ot=L({__TAB_PANE__:!0,name:`TabPane`,alias:[`TabPanel`],props:at,slots:Object,setup(e){v(()=>{e.label!==void 0&&Ce(`tab-pane`,"`label` is deprecated, please use `tab` instead.")});let t=Ne(it,null);return t||ge(`tab-pane`,"`n-tab-pane` must be placed inside `n-tabs`."),{style:t.paneStyleRef,class:t.paneClassRef,mergedClsPrefix:t.mergedClsPrefixRef}},render(){return N(`div`,{class:[`${this.mergedClsPrefix}-tab-pane`,this.class],style:this.style},this.$slots)}}),st=L({__TAB__:!0,inheritAttrs:!1,name:`Tab`,props:Object.assign({internalLeftPadded:Boolean,internalAddable:Boolean,internalCreatedByPane:Boolean},f(at,[`displayDirective`])),setup(e){let{mergedClsPrefixRef:t,valueRef:n,typeRef:r,closableRef:i,tabStyleRef:a,addTabStyleRef:o,tabClassRef:s,addTabClassRef:c,tabChangeIdRef:l,onBeforeLeaveRef:u,triggerRef:d,handleAdd:f,activateTab:p,handleClose:m}=Ne(it);return{trigger:d,mergedClosable:fe(()=>{if(e.internalAddable)return!1;let{closable:t}=e;return t===void 0?i.value:t}),style:a,addStyle:o,tabClass:s,addTabClass:c,clsPrefix:t,value:n,type:r,handleClose(t){t.stopPropagation(),!e.disabled&&m(e.name)},activateTab(){if(e.disabled)return;if(e.internalAddable){f();return}let{name:t}=e,r=++l.id;if(t!==n.value){let{value:i}=u;i?Promise.resolve(i(e.name,n.value)).then(e=>{e&&l.id===r&&p(t)}):p(t)}}}},render(){let{internalAddable:e,clsPrefix:t,name:n,disabled:r,label:i,tab:a,value:o,mergedClosable:c,trigger:l,$slots:{default:u}}=this,d=i??a;return N(`div`,{class:`${t}-tabs-tab-wrapper`},this.internalLeftPadded?N(`div`,{class:`${t}-tabs-tab-pad`}):null,N(`div`,Object.assign({key:n,"data-name":n,"data-disabled":r?!0:void 0},Le({class:[`${t}-tabs-tab`,o===n&&`${t}-tabs-tab--active`,r&&`${t}-tabs-tab--disabled`,c&&`${t}-tabs-tab--closable`,e&&`${t}-tabs-tab--addable`,e?this.addTabClass:this.tabClass],onClick:l===`click`?this.activateTab:void 0,onMouseenter:l===`hover`?this.activateTab:void 0,style:e?this.addStyle:this.style},this.internalCreatedByPane?this.tabProps||{}:this.$attrs)),N(`span`,{class:`${t}-tabs-tab__label`},e?N(P,null,N(`div`,{class:`${t}-tabs-tab__height-placeholder`},`\xA0`),N(b,{clsPrefix:t},{default:()=>N(s,null)})):u?u():typeof d==`object`?d:Te(d??n)),c&&this.type===`card`?N(Pe,{clsPrefix:t,class:`${t}-tabs-tab__close`,onClick:this.handleClose,disabled:r}):null))}}),ct=l(`tabs`,`
 box-sizing: border-box;
 width: 100%;
 display: flex;
 flex-direction: column;
 transition:
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
`,[W(`segment-type`,[l(`tabs-rail`,[k(`&.transition-disabled`,[l(`tabs-capsule`,`
 transition: none;
 `)])])]),W(`top`,[l(`tab-pane`,`
 padding: var(--n-pane-padding-top) var(--n-pane-padding-right) var(--n-pane-padding-bottom) var(--n-pane-padding-left);
 `)]),W(`left`,[l(`tab-pane`,`
 padding: var(--n-pane-padding-right) var(--n-pane-padding-bottom) var(--n-pane-padding-left) var(--n-pane-padding-top);
 `)]),W(`left, right`,`
 flex-direction: row;
 `,[l(`tabs-bar`,`
 width: 2px;
 right: 0;
 transition:
 top .2s var(--n-bezier),
 max-height .2s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `),l(`tabs-tab`,`
 padding: var(--n-tab-padding-vertical); 
 `)]),W(`right`,`
 flex-direction: row-reverse;
 `,[l(`tab-pane`,`
 padding: var(--n-pane-padding-left) var(--n-pane-padding-top) var(--n-pane-padding-right) var(--n-pane-padding-bottom);
 `),l(`tabs-bar`,`
 left: 0;
 `)]),W(`bottom`,`
 flex-direction: column-reverse;
 justify-content: flex-end;
 `,[l(`tab-pane`,`
 padding: var(--n-pane-padding-bottom) var(--n-pane-padding-right) var(--n-pane-padding-top) var(--n-pane-padding-left);
 `),l(`tabs-bar`,`
 top: 0;
 `)]),l(`tabs-rail`,`
 position: relative;
 padding: 3px;
 border-radius: var(--n-tab-border-radius);
 width: 100%;
 background-color: var(--n-color-segment);
 transition: background-color .3s var(--n-bezier);
 display: flex;
 align-items: center;
 `,[l(`tabs-capsule`,`
 border-radius: var(--n-tab-border-radius);
 position: absolute;
 pointer-events: none;
 background-color: var(--n-tab-color-segment);
 box-shadow: 0 1px 3px 0 rgba(0, 0, 0, .08);
 transition: transform 0.3s var(--n-bezier);
 `),l(`tabs-tab-wrapper`,`
 flex-basis: 0;
 flex-grow: 1;
 display: flex;
 align-items: center;
 justify-content: center;
 `,[l(`tabs-tab`,`
 overflow: hidden;
 border-radius: var(--n-tab-border-radius);
 width: 100%;
 display: flex;
 align-items: center;
 justify-content: center;
 `,[W(`active`,`
 font-weight: var(--n-font-weight-strong);
 color: var(--n-tab-text-color-active);
 `),k(`&:hover`,`
 color: var(--n-tab-text-color-hover);
 `)])])]),W(`flex`,[l(`tabs-nav`,`
 width: 100%;
 position: relative;
 `,[l(`tabs-wrapper`,`
 width: 100%;
 `,[l(`tabs-tab`,`
 margin-right: 0;
 `)])])]),l(`tabs-nav`,`
 box-sizing: border-box;
 line-height: 1.5;
 display: flex;
 transition: border-color .3s var(--n-bezier);
 `,[h(`prefix, suffix`,`
 display: flex;
 align-items: center;
 `),h(`prefix`,`padding-right: 16px;`),h(`suffix`,`padding-left: 16px;`)]),W(`top, bottom`,[k(`>`,[l(`tabs-nav`,[l(`tabs-nav-scroll-wrapper`,[k(`&::before`,`
 top: 0;
 bottom: 0;
 left: 0;
 width: 20px;
 `),k(`&::after`,`
 top: 0;
 bottom: 0;
 right: 0;
 width: 20px;
 `),W(`shadow-start`,[k(`&::before`,`
 box-shadow: inset 10px 0 8px -8px rgba(0, 0, 0, .12);
 `)]),W(`shadow-end`,[k(`&::after`,`
 box-shadow: inset -10px 0 8px -8px rgba(0, 0, 0, .12);
 `)])])])])]),W(`left, right`,[l(`tabs-nav-scroll-content`,`
 flex-direction: column;
 `),k(`>`,[l(`tabs-nav`,[l(`tabs-nav-scroll-wrapper`,[k(`&::before`,`
 top: 0;
 left: 0;
 right: 0;
 height: 20px;
 `),k(`&::after`,`
 bottom: 0;
 left: 0;
 right: 0;
 height: 20px;
 `),W(`shadow-start`,[k(`&::before`,`
 box-shadow: inset 0 10px 8px -8px rgba(0, 0, 0, .12);
 `)]),W(`shadow-end`,[k(`&::after`,`
 box-shadow: inset 0 -10px 8px -8px rgba(0, 0, 0, .12);
 `)])])])])]),l(`tabs-nav-scroll-wrapper`,`
 flex: 1;
 position: relative;
 overflow: hidden;
 `,[l(`tabs-nav-y-scroll`,`
 height: 100%;
 width: 100%;
 overflow-y: auto; 
 scrollbar-width: none;
 `,[k(`&::-webkit-scrollbar, &::-webkit-scrollbar-track-piece, &::-webkit-scrollbar-thumb`,`
 width: 0;
 height: 0;
 display: none;
 `)]),k(`&::before, &::after`,`
 transition: box-shadow .3s var(--n-bezier);
 pointer-events: none;
 content: "";
 position: absolute;
 z-index: 1;
 `)]),l(`tabs-nav-scroll-content`,`
 display: flex;
 position: relative;
 min-width: 100%;
 min-height: 100%;
 width: fit-content;
 box-sizing: border-box;
 `),l(`tabs-wrapper`,`
 display: inline-flex;
 flex-wrap: nowrap;
 position: relative;
 `),l(`tabs-tab-wrapper`,`
 display: flex;
 flex-wrap: nowrap;
 flex-shrink: 0;
 flex-grow: 0;
 `),l(`tabs-tab`,`
 cursor: pointer;
 white-space: nowrap;
 flex-wrap: nowrap;
 display: inline-flex;
 align-items: center;
 color: var(--n-tab-text-color);
 font-size: var(--n-tab-font-size);
 background-clip: padding-box;
 padding: var(--n-tab-padding);
 transition:
 box-shadow .3s var(--n-bezier),
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `,[W(`disabled`,{cursor:`not-allowed`}),h(`close`,`
 margin-left: 6px;
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `),h(`label`,`
 display: flex;
 align-items: center;
 z-index: 1;
 `)]),l(`tabs-bar`,`
 position: absolute;
 bottom: 0;
 height: 2px;
 border-radius: 1px;
 background-color: var(--n-bar-color);
 transition:
 left .2s var(--n-bezier),
 max-width .2s var(--n-bezier),
 opacity .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `,[k(`&.transition-disabled`,`
 transition: none;
 `),W(`disabled`,`
 background-color: var(--n-tab-text-color-disabled)
 `)]),l(`tabs-pane-wrapper`,`
 position: relative;
 overflow: hidden;
 transition: max-height .2s var(--n-bezier);
 `),l(`tab-pane`,`
 color: var(--n-pane-text-color);
 width: 100%;
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 opacity .2s var(--n-bezier);
 left: 0;
 right: 0;
 top: 0;
 `,[k(`&.next-transition-leave-active, &.prev-transition-leave-active, &.next-transition-enter-active, &.prev-transition-enter-active`,`
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 transform .2s var(--n-bezier),
 opacity .2s var(--n-bezier);
 `),k(`&.next-transition-leave-active, &.prev-transition-leave-active`,`
 position: absolute;
 `),k(`&.next-transition-enter-from, &.prev-transition-leave-to`,`
 transform: translateX(32px);
 opacity: 0;
 `),k(`&.next-transition-leave-to, &.prev-transition-enter-from`,`
 transform: translateX(-32px);
 opacity: 0;
 `),k(`&.next-transition-leave-from, &.next-transition-enter-to, &.prev-transition-leave-from, &.prev-transition-enter-to`,`
 transform: translateX(0);
 opacity: 1;
 `)]),l(`tabs-tab-pad`,`
 box-sizing: border-box;
 width: var(--n-tab-gap);
 flex-grow: 0;
 flex-shrink: 0;
 `),W(`line-type, bar-type`,[l(`tabs-tab`,`
 font-weight: var(--n-tab-font-weight);
 box-sizing: border-box;
 vertical-align: bottom;
 `,[k(`&:hover`,{color:`var(--n-tab-text-color-hover)`}),W(`active`,`
 color: var(--n-tab-text-color-active);
 font-weight: var(--n-tab-font-weight-active);
 `),W(`disabled`,{color:`var(--n-tab-text-color-disabled)`})])]),l(`tabs-nav`,[W(`line-type`,[W(`top`,[h(`prefix, suffix`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),l(`tabs-nav-scroll-content`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),l(`tabs-bar`,`
 bottom: -1px;
 `)]),W(`left`,[h(`prefix, suffix`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),l(`tabs-nav-scroll-content`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),l(`tabs-bar`,`
 right: -1px;
 `)]),W(`right`,[h(`prefix, suffix`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),l(`tabs-nav-scroll-content`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),l(`tabs-bar`,`
 left: -1px;
 `)]),W(`bottom`,[h(`prefix, suffix`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),l(`tabs-nav-scroll-content`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),l(`tabs-bar`,`
 top: -1px;
 `)]),h(`prefix, suffix`,`
 transition: border-color .3s var(--n-bezier);
 `),l(`tabs-nav-scroll-content`,`
 transition: border-color .3s var(--n-bezier);
 `),l(`tabs-bar`,`
 border-radius: 0;
 `)]),W(`card-type`,[h(`prefix, suffix`,`
 transition: border-color .3s var(--n-bezier);
 `),l(`tabs-pad`,`
 flex-grow: 1;
 transition: border-color .3s var(--n-bezier);
 `),l(`tabs-tab-pad`,`
 transition: border-color .3s var(--n-bezier);
 `),l(`tabs-tab`,`
 font-weight: var(--n-tab-font-weight);
 border: 1px solid var(--n-tab-border-color);
 background-color: var(--n-tab-color);
 box-sizing: border-box;
 position: relative;
 vertical-align: bottom;
 display: flex;
 justify-content: space-between;
 font-size: var(--n-tab-font-size);
 color: var(--n-tab-text-color);
 `,[W(`addable`,`
 padding-left: 8px;
 padding-right: 8px;
 font-size: 16px;
 justify-content: center;
 `,[h(`height-placeholder`,`
 width: 0;
 font-size: var(--n-tab-font-size);
 `),p(`disabled`,[k(`&:hover`,`
 color: var(--n-tab-text-color-hover);
 `)])]),W(`closable`,`padding-right: 8px;`),W(`active`,`
 background-color: #0000;
 font-weight: var(--n-tab-font-weight-active);
 color: var(--n-tab-text-color-active);
 `),W(`disabled`,`color: var(--n-tab-text-color-disabled);`)])]),W(`left, right`,`
 flex-direction: column; 
 `,[h(`prefix, suffix`,`
 padding: var(--n-tab-padding-vertical);
 `),l(`tabs-wrapper`,`
 flex-direction: column;
 `),l(`tabs-tab-wrapper`,`
 flex-direction: column;
 `,[l(`tabs-tab-pad`,`
 height: var(--n-tab-gap-vertical);
 width: 100%;
 `)])]),W(`top`,[W(`card-type`,[l(`tabs-scroll-padding`,`border-bottom: 1px solid var(--n-tab-border-color);`),h(`prefix, suffix`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),l(`tabs-tab`,`
 border-top-left-radius: var(--n-tab-border-radius);
 border-top-right-radius: var(--n-tab-border-radius);
 `,[W(`active`,`
 border-bottom: 1px solid #0000;
 `)]),l(`tabs-tab-pad`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),l(`tabs-pad`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `)])]),W(`left`,[W(`card-type`,[l(`tabs-scroll-padding`,`border-right: 1px solid var(--n-tab-border-color);`),h(`prefix, suffix`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),l(`tabs-tab`,`
 border-top-left-radius: var(--n-tab-border-radius);
 border-bottom-left-radius: var(--n-tab-border-radius);
 `,[W(`active`,`
 border-right: 1px solid #0000;
 `)]),l(`tabs-tab-pad`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),l(`tabs-pad`,`
 border-right: 1px solid var(--n-tab-border-color);
 `)])]),W(`right`,[W(`card-type`,[l(`tabs-scroll-padding`,`border-left: 1px solid var(--n-tab-border-color);`),h(`prefix, suffix`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),l(`tabs-tab`,`
 border-top-right-radius: var(--n-tab-border-radius);
 border-bottom-right-radius: var(--n-tab-border-radius);
 `,[W(`active`,`
 border-left: 1px solid #0000;
 `)]),l(`tabs-tab-pad`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),l(`tabs-pad`,`
 border-left: 1px solid var(--n-tab-border-color);
 `)])]),W(`bottom`,[W(`card-type`,[l(`tabs-scroll-padding`,`border-top: 1px solid var(--n-tab-border-color);`),h(`prefix, suffix`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),l(`tabs-tab`,`
 border-bottom-left-radius: var(--n-tab-border-radius);
 border-bottom-right-radius: var(--n-tab-border-radius);
 `,[W(`active`,`
 border-top: 1px solid #0000;
 `)]),l(`tabs-tab-pad`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),l(`tabs-pad`,`
 border-top: 1px solid var(--n-tab-border-color);
 `)])])])]),lt=rt,ut=L({name:`Tabs`,props:Object.assign(Object.assign({},n.props),{value:[String,Number],defaultValue:[String,Number],trigger:{type:String,default:`click`},type:{type:String,default:`bar`},closable:Boolean,justifyContent:String,size:String,placement:{type:String,default:`top`},tabStyle:[String,Object],tabClass:String,addTabStyle:[String,Object],addTabClass:String,barWidth:Number,paneClass:String,paneStyle:[String,Object],paneWrapperClass:String,paneWrapperStyle:[String,Object],addable:[Boolean,Object],tabsPadding:{type:Number,default:0},animated:Boolean,onBeforeLeave:Function,onAdd:Function,"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],onClose:[Function,Array],labelSize:String,activeName:[String,Number],onActiveNameChange:[Function,Array]}),slots:Object,setup(t,{slots:i}){v(()=>{t.labelSize!==void 0&&Ce(`tabs`,"`label-size` is deprecated, please use `size` instead."),t.activeName!==void 0&&Ce(`tabs`,"`active-name` is deprecated, please use `value` instead."),t.onActiveNameChange!==void 0&&Ce(`tabs`,"`on-active-name-change` is deprecated, please use `on-update:value` instead.")});let{mergedClsPrefixRef:a,inlineThemeDisabled:s,mergedComponentPropsRef:c}=se(t),l=n(`Tabs`,`-tabs`,ct,S,t,a),u=w(null),f=w(null),p=w(null),m=w(null),h=w(null),g=w(null),b=w(!0),C=w(!0),ee=ae(t,[`labelSize`,`size`]),ne=fe(()=>ee.value?ee.value:c?.value?.Tabs?.size||`medium`),T=ae(t,[`activeName`,`value`]),E=w(T.value??t.defaultValue??(i.default?te(i.default())[0]?.props?.name:null)),D=o(T,E),O={id:0},oe=fe(()=>{if(!(!t.justifyContent||t.type===`card`))return{display:`flex`,justifyContent:t.justifyContent}});_(D,()=>{O.id=0,M(),N()});function k(){let{value:e}=D;return e===null?null:u.value?.querySelector(`[data-name="${e}"]`)}function ce(e){if(t.type===`card`)return;let{value:n}=f;if(!n)return;let r=n.style.opacity===`0`;if(e){let i=`${a.value}-tabs-bar--disabled`,{barWidth:o,placement:s}=t;if(e.dataset.disabled===`true`?n.classList.add(i):n.classList.remove(i),[`top`,`bottom`].includes(s)){if(le([`top`,`maxHeight`,`height`]),typeof o==`number`&&e.offsetWidth>=o){let t=Math.floor((e.offsetWidth-o)/2)+e.offsetLeft;n.style.left=`${t}px`,n.style.maxWidth=`${o}px`}else n.style.left=`${e.offsetLeft}px`,n.style.maxWidth=`${e.offsetWidth}px`;n.style.width=`8192px`,r&&(n.style.transition=`none`),n.offsetWidth,r&&(n.style.transition=``,n.style.opacity=`1`)}else{if(le([`left`,`maxWidth`,`width`]),typeof o==`number`&&e.offsetHeight>=o){let t=Math.floor((e.offsetHeight-o)/2)+e.offsetTop;n.style.top=`${t}px`,n.style.maxHeight=`${o}px`}else n.style.top=`${e.offsetTop}px`,n.style.maxHeight=`${e.offsetHeight}px`;n.style.height=`8192px`,r&&(n.style.transition=`none`),n.offsetHeight,r&&(n.style.transition=``,n.style.opacity=`1`)}}}function A(){if(t.type===`card`)return;let{value:e}=f;e&&(e.style.opacity=`0`)}function le(e){let{value:t}=f;if(t)for(let n of e)t.style[n]=``}function M(){if(t.type===`card`)return;let e=k();e?ce(e):A()}function N(){let e=h.value?.$el;if(!e)return;let t=k();if(!t)return;let{scrollLeft:n,offsetWidth:r}=e,{offsetLeft:i,offsetWidth:a}=t;n>i?e.scrollTo({top:0,left:i,behavior:`smooth`}):i+a>n+r&&e.scrollTo({top:0,left:i+a-r,behavior:`smooth`})}let P=w(null),de=0,F=null;function pe(e){let t=P.value;if(t){de=e.getBoundingClientRect().height;let n=`${de}px`,r=()=>{t.style.height=n,t.style.maxHeight=n};F?(r(),F(),F=null):F=r}}function me(e){let t=P.value;if(t){let n=e.getBoundingClientRect().height,r=()=>{document.body.offsetHeight,t.style.maxHeight=`${n}px`,t.style.height=`${Math.max(de,n)}px`};F?(F(),F=null,r()):F=r}}function he(){let e=P.value;if(e){e.style.maxHeight=``,e.style.height=``;let{paneWrapperStyle:n}=t;if(typeof n==`string`)e.style.cssText=n;else if(n){let{maxHeight:t,height:r}=n;t!==void 0&&(e.style.maxHeight=t),r!==void 0&&(e.style.height=r)}}}let ge={value:[]},_e=w(`next`);function I(e){let t=D.value,n=`next`;for(let r of ge.value){if(r===t)break;if(r===e){n=`prev`;break}}_e.value=n,ve(e)}function ve(n){let{onActiveNameChange:r,onUpdateValue:i,"onUpdate:value":a}=t;r&&e(r,n),i&&e(i,n),a&&e(a,n),E.value=n}function ye(n){let{onClose:r}=t;r&&e(r,n)}let L=!0;function R(){let{value:e}=f;if(!e)return;L||=!1;let t=`transition-disabled`;e.classList.add(t),M(),e.classList.remove(t)}let z=w(null);function B({transitionDisabled:e}){let t=u.value;if(!t)return;e&&t.classList.add(`transition-disabled`);let n=k();n&&z.value&&(z.value.style.width=`${n.offsetWidth}px`,z.value.style.height=`${n.offsetHeight}px`,z.value.style.transform=`translateX(${n.offsetLeft-d(getComputedStyle(t).paddingLeft)}px)`,e&&z.value.offsetWidth),e&&t.classList.remove(`transition-disabled`)}_([D],()=>{t.type===`segment`&&ue(()=>{B({transitionDisabled:!1})})}),ie(()=>{t.type===`segment`&&B({transitionDisabled:!0})});let be=0;function xe(e){if(e.contentRect.width===0&&e.contentRect.height===0||be===e.contentRect.width)return;be=e.contentRect.width;let{type:n}=t;if((n===`line`||n===`bar`)&&(L||t.justifyContent?.startsWith(`space`))&&R(),n!==`segment`){let{placement:e}=t;Te((e===`top`||e===`bottom`?h.value?.$el:g.value)||null)}}let V=lt(xe,64);_([()=>t.justifyContent,()=>t.size],()=>{ue(()=>{let{type:e}=t;(e===`line`||e===`bar`)&&R()})});let H=w(!1);function U(e){let{target:n,contentRect:{width:r,height:i}}=e,a=n.parentElement.parentElement.offsetWidth,o=n.parentElement.parentElement.offsetHeight,{placement:s}=t;if(!H.value)s===`top`||s===`bottom`?a<r&&(H.value=!0):o<i&&(H.value=!0);else{let{value:e}=m;if(!e)return;s===`top`||s===`bottom`?a-r>e.$el.offsetWidth&&(H.value=!1):o-i>e.$el.offsetHeight&&(H.value=!1)}Te(h.value?.$el||null)}let Se=lt(U,64);function we(){let{onAdd:e}=t;e&&e(),ue(()=>{let e=k(),{value:t}=h;!e||!t||t.scrollTo({left:e.offsetLeft,top:0,behavior:`smooth`})})}function Te(e){if(!e)return;let{placement:n}=t;if(n===`top`||n===`bottom`){let{scrollLeft:t,scrollWidth:n,offsetWidth:r}=e;b.value=t<=0,C.value=t+r>=n}else{let{scrollTop:t,scrollHeight:n,offsetHeight:r}=e;b.value=t<=0,C.value=t+r>=n}}let W=lt(e=>{Te(e.target)},64);y(it,{triggerRef:q(t,`trigger`),tabStyleRef:q(t,`tabStyle`),tabClassRef:q(t,`tabClass`),addTabStyleRef:q(t,`addTabStyle`),addTabClassRef:q(t,`addTabClass`),paneClassRef:q(t,`paneClass`),paneStyleRef:q(t,`paneStyle`),mergedClsPrefixRef:a,typeRef:q(t,`type`),closableRef:q(t,`closable`),valueRef:D,tabChangeIdRef:O,onBeforeLeaveRef:q(t,`onBeforeLeave`),activateTab:I,handleClose:ye,handleAdd:we}),x(()=>{M(),N()}),v(()=>{let{value:e}=p;if(!e)return;let{value:t}=a,n=`${t}-tabs-nav-scroll-wrapper--shadow-start`,r=`${t}-tabs-nav-scroll-wrapper--shadow-end`;b.value?e.classList.remove(n):e.classList.add(n),C.value?e.classList.remove(r):e.classList.add(r)});let Ee={syncBarPosition:()=>{M()}},De=()=>{B({transitionDisabled:!0})},G=fe(()=>{let{value:e}=ne,{type:n}=t,r=`${e}${{card:`Card`,bar:`Bar`,line:`Line`,segment:`Segment`}[n]}`,{self:{barColor:i,closeIconColor:a,closeIconColorHover:o,closeIconColorPressed:s,tabColor:c,tabBorderColor:u,paneTextColor:d,tabFontWeight:f,tabBorderRadius:p,tabFontWeightActive:m,colorSegment:h,fontWeightStrong:g,tabColorSegment:_,closeSize:v,closeIconSize:y,closeColorHover:b,closeColorPressed:x,closeBorderRadius:S,[j(`panePadding`,e)]:C,[j(`tabPadding`,r)]:ee,[j(`tabPaddingVertical`,r)]:te,[j(`tabGap`,r)]:w,[j(`tabGap`,`${r}Vertical`)]:T,[j(`tabTextColor`,n)]:E,[j(`tabTextColorActive`,n)]:D,[j(`tabTextColorHover`,n)]:ie,[j(`tabTextColorDisabled`,n)]:ae,[j(`tabFontSize`,e)]:O},common:{cubicBezierEaseInOut:oe}}=l.value;return{"--n-bezier":oe,"--n-color-segment":h,"--n-bar-color":i,"--n-tab-font-size":O,"--n-tab-text-color":E,"--n-tab-text-color-active":D,"--n-tab-text-color-disabled":ae,"--n-tab-text-color-hover":ie,"--n-pane-text-color":d,"--n-tab-border-color":u,"--n-tab-border-radius":p,"--n-close-size":v,"--n-close-icon-size":y,"--n-close-color-hover":b,"--n-close-color-pressed":x,"--n-close-border-radius":S,"--n-close-icon-color":a,"--n-close-icon-color-hover":o,"--n-close-icon-color-pressed":s,"--n-tab-color":c,"--n-tab-font-weight":f,"--n-tab-font-weight-active":m,"--n-tab-padding":ee,"--n-tab-padding-vertical":te,"--n-tab-gap":w,"--n-tab-gap-vertical":T,"--n-pane-padding-left":re(C,`left`),"--n-pane-padding-right":re(C,`right`),"--n-pane-padding-top":re(C,`top`),"--n-pane-padding-bottom":re(C,`bottom`),"--n-font-weight-strong":g,"--n-tab-color-segment":_}}),Oe=s?r(`tabs`,fe(()=>`${ne.value[0]}${t.type[0]}`),G,t):void 0;return Object.assign({mergedClsPrefix:a,mergedValue:D,renderedNames:new Set,segmentCapsuleElRef:z,tabsPaneWrapperRef:P,tabsElRef:u,barElRef:f,addTabInstRef:m,xScrollInstRef:h,scrollWrapperElRef:p,addTabFixed:H,tabWrapperStyle:oe,handleNavResize:V,mergedSize:ne,handleScroll:W,handleTabsResize:Se,cssVars:s?void 0:G,themeClass:Oe?.themeClass,animationDirection:_e,renderNameListRef:ge,yScrollElRef:g,handleSegmentResize:De,onAnimationBeforeLeave:pe,onAnimationEnter:me,onAnimationAfterEnter:he,onRender:Oe?.onRender},Ee)},render(){let{mergedClsPrefix:e,type:t,placement:n,addTabFixed:r,addable:i,mergedSize:a,renderNameListRef:o,onRender:s,paneWrapperClass:c,paneWrapperStyle:l,$slots:{default:u,prefix:d,suffix:f}}=this;s?.();let p=u?te(u()).filter(e=>e.type.__TAB_PANE__===!0):[],h=u?te(u()).filter(e=>e.type.__TAB__===!0):[],g=!h.length,_=t===`card`,v=t===`segment`,y=!_&&!v&&this.justifyContent;o.value=[];let b=()=>{let t=N(`div`,{style:this.tabWrapperStyle,class:`${e}-tabs-wrapper`},y?null:N(`div`,{class:`${e}-tabs-scroll-padding`,style:n===`top`||n===`bottom`?{width:`${this.tabsPadding}px`}:{height:`${this.tabsPadding}px`}}),g?p.map((e,t)=>(o.value.push(e.props.name),mt(N(st,Object.assign({},e.props,{internalCreatedByPane:!0,internalLeftPadded:t!==0&&(!y||y===`center`||y===`start`||y===`end`)}),e.children?{default:e.children.tab}:void 0)))):h.map((e,t)=>(o.value.push(e.props.name),mt(t!==0&&!y?pt(e):e))),!r&&i&&_?ft(i,(g?p.length:h.length)!==0):null,y?null:N(`div`,{class:`${e}-tabs-scroll-padding`,style:{width:`${this.tabsPadding}px`}}));return N(`div`,{ref:`tabsElRef`,class:`${e}-tabs-nav-scroll-content`},_&&i?N(G,{onResize:this.handleTabsResize},{default:()=>t}):t,_?N(`div`,{class:`${e}-tabs-pad`}):null,_?null:N(`div`,{ref:`barElRef`,class:`${e}-tabs-bar`}))},x=v?`top`:n;return N(`div`,{class:[`${e}-tabs`,this.themeClass,`${e}-tabs--${t}-type`,`${e}-tabs--${a}-size`,y&&`${e}-tabs--flex`,`${e}-tabs--${x}`],style:this.cssVars},N(`div`,{class:[`${e}-tabs-nav--${t}-type`,`${e}-tabs-nav--${x}`,`${e}-tabs-nav`]},m(d,t=>t&&N(`div`,{class:`${e}-tabs-nav__prefix`},t)),v?N(G,{onResize:this.handleSegmentResize},{default:()=>N(`div`,{class:`${e}-tabs-rail`,ref:`tabsElRef`},N(`div`,{class:`${e}-tabs-capsule`,ref:`segmentCapsuleElRef`},N(`div`,{class:`${e}-tabs-wrapper`},N(`div`,{class:`${e}-tabs-tab`}))),g?p.map((e,t)=>(o.value.push(e.props.name),N(st,Object.assign({},e.props,{internalCreatedByPane:!0,internalLeftPadded:t!==0}),e.children?{default:e.children.tab}:void 0))):h.map((e,t)=>(o.value.push(e.props.name),t===0?e:pt(e))))}):N(G,{onResize:this.handleNavResize},{default:()=>N(`div`,{class:`${e}-tabs-nav-scroll-wrapper`,ref:`scrollWrapperElRef`},[`top`,`bottom`].includes(x)?N(Be,{ref:`xScrollInstRef`,onScroll:this.handleScroll},{default:b}):N(`div`,{class:`${e}-tabs-nav-y-scroll`,onScroll:this.handleScroll,ref:`yScrollElRef`},b()))}),r&&i&&_?ft(i,!0):null,m(f,t=>t&&N(`div`,{class:`${e}-tabs-nav__suffix`},t))),g&&(this.animated&&(x===`top`||x===`bottom`)?N(`div`,{ref:`tabsPaneWrapperRef`,style:l,class:[`${e}-tabs-pane-wrapper`,c]},dt(p,this.mergedValue,this.renderedNames,this.onAnimationBeforeLeave,this.onAnimationEnter,this.onAnimationAfterEnter,this.animationDirection)):dt(p,this.mergedValue,this.renderedNames)))}});function dt(e,n,r,i,a,o,s){let l=[];return e.forEach(e=>{let{name:t,displayDirective:i,"display-directive":a}=e.props,o=e=>i===e||a===e,s=n===t;if(e.key!==void 0&&(e.key=t),s||o(`show`)||o(`show:lazy`)&&r.has(t)){r.has(t)||r.add(t);let n=!o(`if`);l.push(n?c(e,[[Oe,s]]):e)}}),s?N(t,{name:`${s}-transition`,onBeforeLeave:i,onEnter:a,onAfterEnter:o},{default:()=>l}):l}function ft(e,t){return N(st,{ref:`addTabInstRef`,key:`__addable`,name:`__addable`,internalCreatedByPane:!0,internalAddable:!0,internalLeftPadded:t,disabled:typeof e==`object`&&e.disabled})}function pt(e){let t=De(e);return t.props?t.props.internalLeftPadded=!0:t.props={internalLeftPadded:!0},t}function mt(e){return Array.isArray(e.dynamicProps)?e.dynamicProps.includes(`internalLeftPadded`)||e.dynamicProps.push(`internalLeftPadded`):e.dynamicProps=[`internalLeftPadded`],e}var ht={xmlns:`http://www.w3.org/2000/svg`,"xmlns:xlink":`http://www.w3.org/1999/xlink`,viewBox:`0 0 512 512`},gt=L({name:`ArrowUpCircleOutline`,render:function(e,t){return a(),I(`svg`,ht,t[0]||=[V(`path`,{fill:`none`,stroke:`currentColor`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"stroke-width":`32`,d:`M176 249.38L256 170l80 79.38`},null,-1),V(`path`,{fill:`none`,stroke:`currentColor`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"stroke-width":`32`,d:`M256 181.03V342`},null,-1),V(`path`,{d:`M448 256c0-106-86-192-192-192S64 150 64 256s86 192 192 192s192-86 192-192z`,fill:`none`,stroke:`currentColor`,"stroke-miterlimit":`10`,"stroke-width":`32`},null,-1)])}}),_t={xmlns:`http://www.w3.org/2000/svg`,"xmlns:xlink":`http://www.w3.org/1999/xlink`,viewBox:`0 0 512 512`},vt=L({name:`CloseOutline`,render:function(e,t){return a(),I(`svg`,_t,t[0]||=[V(`path`,{fill:`none`,stroke:`currentColor`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"stroke-width":`32`,d:`M368 368L144 144`},null,-1),V(`path`,{fill:`none`,stroke:`currentColor`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"stroke-width":`32`,d:`M368 144L144 368`},null,-1)])}}),yt={xmlns:`http://www.w3.org/2000/svg`,"xmlns:xlink":`http://www.w3.org/1999/xlink`,viewBox:`0 0 512 512`},bt=L({name:`CloudDownloadOutline`,render:function(e,t){return a(),I(`svg`,yt,t[0]||=[V(`path`,{d:`M320 336h76c55 0 100-21.21 100-75.6s-53-73.47-96-75.6C391.11 99.74 329 48 256 48c-69 0-113.44 45.79-128 91.2c-60 5.7-112 35.88-112 98.4S70 336 136 336h56`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"stroke-width":`32`},null,-1),V(`path`,{fill:`none`,stroke:`currentColor`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"stroke-width":`32`,d:`M192 400.1l64 63.9l64-63.9`},null,-1),V(`path`,{fill:`none`,stroke:`currentColor`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"stroke-width":`32`,d:`M256 224v224.03`},null,-1)])}}),xt={xmlns:`http://www.w3.org/2000/svg`,"xmlns:xlink":`http://www.w3.org/1999/xlink`,viewBox:`0 0 512 512`},St=L({name:`SettingsOutline`,render:function(e,t){return a(),I(`svg`,xt,t[0]||=[V(`path`,{d:`M262.29 192.31a64 64 0 1 0 57.4 57.4a64.13 64.13 0 0 0-57.4-57.4zM416.39 256a154.34 154.34 0 0 1-1.53 20.79l45.21 35.46a10.81 10.81 0 0 1 2.45 13.75l-42.77 74a10.81 10.81 0 0 1-13.14 4.59l-44.9-18.08a16.11 16.11 0 0 0-15.17 1.75A164.48 164.48 0 0 1 325 400.8a15.94 15.94 0 0 0-8.82 12.14l-6.73 47.89a11.08 11.08 0 0 1-10.68 9.17h-85.54a11.11 11.11 0 0 1-10.69-8.87l-6.72-47.82a16.07 16.07 0 0 0-9-12.22a155.3 155.3 0 0 1-21.46-12.57a16 16 0 0 0-15.11-1.71l-44.89 18.07a10.81 10.81 0 0 1-13.14-4.58l-42.77-74a10.8 10.8 0 0 1 2.45-13.75l38.21-30a16.05 16.05 0 0 0 6-14.08c-.36-4.17-.58-8.33-.58-12.5s.21-8.27.58-12.35a16 16 0 0 0-6.07-13.94l-38.19-30A10.81 10.81 0 0 1 49.48 186l42.77-74a10.81 10.81 0 0 1 13.14-4.59l44.9 18.08a16.11 16.11 0 0 0 15.17-1.75A164.48 164.48 0 0 1 187 111.2a15.94 15.94 0 0 0 8.82-12.14l6.73-47.89A11.08 11.08 0 0 1 213.23 42h85.54a11.11 11.11 0 0 1 10.69 8.87l6.72 47.82a16.07 16.07 0 0 0 9 12.22a155.3 155.3 0 0 1 21.46 12.57a16 16 0 0 0 15.11 1.71l44.89-18.07a10.81 10.81 0 0 1 13.14 4.58l42.77 74a10.8 10.8 0 0 1-2.45 13.75l-38.21 30a16.05 16.05 0 0 0-6.05 14.08c.33 4.14.55 8.3.55 12.47z`,fill:`none`,stroke:`currentColor`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"stroke-width":`32`},null,-1)])}}),Ct=class extends Error{name=`KyError`;get isKyError(){return!0}},wt=class extends Ct{name=`HTTPError`;response;request;options;data;constructor(e,t,n){let r=`${e.status||e.status===0?e.status:``} ${e.statusText??``}`.trim(),i=r?`status code ${r}`:`an unknown error`;super(`Request failed with ${i}: ${t.method} ${t.url}`),this.response=e,this.request=t,this.options=n}},Tt=class extends Ct{name=`NetworkError`;request;constructor(e,t){super(`Request failed due to a network error: ${e.method} ${e.url}`,t),this.request=e}},Et=class extends Error{name=`NonError`;value;constructor(e){let t=`Non-error value was thrown`;try{typeof e==`string`?t=e:e&&typeof e==`object`&&`message`in e&&typeof e.message==`string`&&(t=e.message)}catch{}super(t),this.value=e}},Dt=class extends Ct{name=`ForceRetryError`;customDelay;code;customRequest;constructor(e){let t=e?.cause?e.cause instanceof Error?e.cause:new Et(e.cause):void 0;super(e?.code?`Forced retry: ${e.code}`:`Forced retry`,t?{cause:t}:void 0),this.customDelay=e?.delay,this.code=e?.code,this.customRequest=e?.request}},Ot=class extends Error{name=`SchemaValidationError`;issues;constructor(e){super(`Response schema validation failed`),this.issues=e}},J=class extends Ct{name=`TimeoutError`;request;constructor(e){super(`Request timed out: ${e.method} ${e.url}`),this.request=e}},kt=(()=>{let e=!1,t=!1,n=typeof globalThis.ReadableStream==`function`,r=typeof globalThis.Request==`function`;if(n&&r)try{t=new globalThis.Request(`https://empty.invalid`,{body:new globalThis.ReadableStream,method:`POST`,get duplex(){return e=!0,`half`}}).headers.has(`Content-Type`)}catch(e){if(e instanceof Error&&e.message===`unsupported BodyInit type`)return!1;throw e}return e&&!t})(),At=typeof globalThis.AbortController==`function`,jt=typeof globalThis.AbortSignal==`function`&&typeof globalThis.AbortSignal.any==`function`,Mt=typeof globalThis.ReadableStream==`function`,Nt=typeof globalThis.FormData==`function`,Pt=[`get`,`post`,`put`,`patch`,`head`,`delete`],Ft={json:`application/json`,text:`text/*`,formData:`multipart/form-data`,arrayBuffer:`*/*`,blob:`*/*`,bytes:`*/*`},It=2147483647,Lt=Symbol(`stop`),Rt=class{options;constructor(e){this.options=e}},zt=e=>new Rt(e),Bt={json:!0,parseJson:!0,stringifyJson:!0,searchParams:!0,baseUrl:!0,prefix:!0,retry:!0,timeout:!0,totalTimeout:!0,hooks:!0,throwHttpErrors:!0,onDownloadProgress:!0,onUploadProgress:!0,fetch:!0,context:!0},Vt={method:!0,headers:!0,body:!0,mode:!0,credentials:!0,cache:!0,redirect:!0,referrer:!0,referrerPolicy:!0,integrity:!0,keepalive:!0,signal:!0,window:!0,duplex:!0},Ht=new TextEncoder,Ut=e=>{if(!e)return 0;if(e instanceof FormData){let t=0;for(let[n,r]of e)t+=40,t+=Ht.encode(`Content-Disposition: form-data; name="${n}"`).byteLength,t+=typeof r==`string`?Ht.encode(r).byteLength:r.size;return t}return e instanceof Blob?e.size:e instanceof ArrayBuffer||ArrayBuffer.isView(e)?e.byteLength:typeof e==`string`?Ht.encode(e).byteLength:e instanceof URLSearchParams?Ht.encode(e.toString()).byteLength:0},Wt=(e,t,n)=>{let r,i=0;return e.pipeThrough(new TransformStream({transform(e,a){if(a.enqueue(e),r){i+=r.byteLength;let e=t===0?0:i/t;e>=1&&(e=1-2**-52),n?.({percent:e,totalBytes:Math.max(t,i),transferredBytes:i},r)}r=e},flush(){r&&(i+=r.byteLength,n?.({percent:1,totalBytes:Math.max(t,i),transferredBytes:i},r))}}))},Gt=(e,t)=>{if(!e.body)return e;let n={status:e.status,statusText:e.statusText,headers:e.headers};if(e.status===204)return new Response(null,n);let r=Math.max(0,Number(e.headers.get(`content-length`))||0);return new Response(Wt(e.body,r,t),n)},Kt=(e,t,n)=>{if(!e.body)return e;let r=Ut(n??e.body);return new Request(e,{duplex:`half`,body:Wt(e.body,r,t)})},Y=e=>typeof e==`object`&&!!e,qt=Symbol(`replaceOption`),Jt=e=>Y(e)&&e[qt]===!0?{isReplace:!0,value:e.value}:{isReplace:!1,value:e},Yt=(...e)=>{for(let t of e)if((!Y(t)||Array.isArray(t))&&t!==void 0)throw TypeError("The `options` argument must be an object");return rn({},...e)},Xt=(e={},t={})=>{let n=new globalThis.Headers(e),r=t instanceof globalThis.Headers,i=new globalThis.Headers(t);for(let[e,t]of i.entries())r&&t===`undefined`||t===void 0?n.delete(e):n.set(e,t);return n},Zt=e=>{if(!Y(e)||Array.isArray(e))return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null},X=e=>{if(e instanceof URLSearchParams){let t=new URLSearchParams(e),n=e[Z];return n&&(t[Z]=new Set(n)),t}return e instanceof globalThis.Headers?new globalThis.Headers(e):Array.isArray(e)?[...e]:Zt(e)?{...e}:e},Qt=e=>Object.fromEntries(Object.entries(e).filter(e=>e[1]!==void 0)),$t=(e,t)=>Zt(e)&&Zt(t)?Qt({...e,...t}):Xt(e,t);function en(e,t,n){return Object.hasOwn(t,n)&&t[n]===void 0?[]:rn(e[n]??[],t[n]??[])}var tn=(e={},t={})=>({init:en(e,t,`init`),beforeRequest:en(e,t,`beforeRequest`),beforeRetry:en(e,t,`beforeRetry`),beforeError:en(e,t,`beforeError`),afterResponse:en(e,t,`afterResponse`)}),Z=Symbol(`deletedParameters`),nn=(e,t)=>{let n=new URLSearchParams,r=new Set;for(let i of[e,t])if(i!==void 0)if(i instanceof URLSearchParams){for(let[e,t]of i.entries())n.append(e,t),r.delete(e);let e=i[Z];if(e)for(let t of e)n.delete(t),r.add(t)}else if(Array.isArray(i))for(let e of i){if(!Array.isArray(e)||e.length!==2)throw TypeError(`Array search parameters must be provided in [[key, value], ...] format`);n.append(String(e[0]),String(e[1])),r.delete(String(e[0]))}else if(Y(i))for(let[e,t]of Object.entries(i))t===void 0?(n.delete(e),r.add(e)):(n.append(e,String(t)),r.delete(e));else{let e=new URLSearchParams(i);for(let[t,i]of e.entries())n.append(t,i),r.delete(t)}return r.size>0&&(n[Z]=r),n},rn=(...e)=>{let t={},n={},r={},i,a=[];for(let o of e)if(Array.isArray(o))Array.isArray(t)||(t=[]),t=[...t,...o];else if(Y(o)){for(let[e,n]of Object.entries(o)){if(e===`signal`&&n instanceof globalThis.AbortSignal){a.push(n);continue}let r=Jt(n),{isReplace:o}=r;if(n=r.value,e===`context`){if(n!=null&&(!Y(n)||Array.isArray(n)))throw TypeError("The `context` option must be an object");t={...t,context:n==null?{}:o?{...n}:{...t.context,...n}};continue}if(e===`searchParams`){i=n==null?void 0:o||i===void 0?n:nn(i,n);continue}Y(n)&&!o&&e in t&&(n=rn(t[e],n)),t={...t,[e]:n}}if(Y(o.hooks)){let{value:e,isReplace:n}=Jt(o.hooks);r=tn(n?{}:r,e),t.hooks=r}if(Y(o.headers)){let{value:e,isReplace:r}=Jt(o.headers);n=r?X(e):$t(n,e),t.headers=n}}return i!==void 0&&(t.searchParams=i),a.length>0&&(a.length===1?t.signal=a[0]:jt?t.signal=AbortSignal.any(a):t.signal=a.at(-1)),t},an=e=>Pt.includes(e)?e.toUpperCase():e,on={limit:2,methods:[`get`,`put`,`head`,`delete`,`options`,`trace`],statusCodes:[408,413,429,500,502,503,504],afterStatusCodes:[413,429,503],maxRetryAfter:1/0,backoffLimit:1/0,delay:e=>.3*2**(e-1)*1e3,jitter:void 0,retryOnTimeout:!1},sn=(e={})=>{if(typeof e==`number`)return{...on,limit:e};if(e.methods&&!Array.isArray(e.methods))throw Error(`retry.methods must be an array`);if(e.statusCodes&&!Array.isArray(e.statusCodes))throw Error(`retry.statusCodes must be an array`);let t=Object.fromEntries(Object.entries({...e,methods:e.methods?.map(e=>e.toLowerCase())}).filter(([,e])=>e!==void 0));return{...on,...t}};async function cn(e,t,n,r){return new Promise((i,a)=>{let o=setTimeout(()=>{n&&n.abort(),a(new J(e))},r.timeout);r.fetch(e,t).then(i).catch(a).then(()=>{clearTimeout(o)})})}async function ln(e,{signal:t}){return new Promise((n,r)=>{t&&(t.throwIfAborted(),t.addEventListener(`abort`,i,{once:!0}));function i(){clearTimeout(a),r(t.reason)}let a=setTimeout(()=>{t?.removeEventListener(`abort`,i),n()},e)})}var un=e=>{let t={};for(let n in e)Object.hasOwn(e,n)&&!(n in Vt)&&!(n in Bt)&&(t[n]=e[n]);return t},dn=e=>e===void 0?!1:Array.isArray(e)?e.length>0:e instanceof URLSearchParams?e.size>0||!!e[Z]?.size:typeof e==`object`?Object.keys(e).length>0:typeof e==`string`?e.trim().length>0:!!e,fn=Object.prototype.toString,pn=e=>fn.call(e)===`[object Error]`,mn=new Set([`network error`,`NetworkError when attempting to fetch resource.`,`The Internet connection appears to be offline.`,`Network request failed`,`fetch failed`,`terminated`,` A network error occurred.`,`Network connection lost`]);function hn(e){if(!(e&&pn(e)&&e.name===`TypeError`&&typeof e.message==`string`))return!1;let{message:t,stack:n}=e;return t===`Load failed`?n===void 0||`__sentry_captured__`in e:t.startsWith(`error sending request for url`)||t===`Failed to fetch`||t.startsWith(`Failed to fetch (`)&&t.endsWith(`)`)?!0:mn.has(t)}var gn=(e,t)=>e instanceof t||e?.name===t.name;function _n(e){return gn(e,wt)}function vn(e){return gn(e,Tt)}function yn(e){return gn(e,J)}var bn=10*1024*1024,xn="The `prefixUrl` option has been renamed `prefix` in v2 and enhanced to allow slashes in input. See also the new `baseUrl` option for improved flexibility with standard URL resolution: https://github.com/sindresorhus/ky#baseurl",Sn=Symbol(`timedOutResponseData`),Cn=e=>{let t=/;\s*charset\s*=\s*(?:"([^"]+)"|([^;,\s]+))/i.exec(e),n=t?.[1]??t?.[2];if(n)try{return new TextDecoder(n)}catch{}return new TextDecoder},wn="The `schema` argument must follow the Standard Schema specification",Tn=e=>typeof e==`object`?{...e,...e.methods&&{methods:[...e.methods]},...e.statusCodes&&{statusCodes:[...e.statusCodes]},...e.afterStatusCodes&&{afterStatusCodes:[...e.afterStatusCodes]}}:e,En=Object.prototype.toString,Dn=e=>e instanceof globalThis.Request||En.call(e)===`[object Request]`,On=e=>e instanceof globalThis.Response||En.call(e)===`[object Response]`,kn=e=>Array.isArray(e)?e.map(e=>[...e]):X(e);function An(e){let t={...e,json:X(e.json),context:X(e.context),headers:X(e.headers),searchParams:kn(e.searchParams)};return e.retry!==void 0&&(t.retry=Tn(e.retry)),t}var jn=async(e,t)=>{if(typeof t!=`object`&&typeof t!=`function`||t===null)throw TypeError(wn);let n=t[`~standard`];if(typeof n!=`object`||!n||typeof n.validate!=`function`)throw TypeError(wn);let r=await n.validate(e);if(r.issues)throw new Ot(r.issues);return r.value},Mn=class e{static create(t,n){let r=n.hooks?.init??[],i=r.length>0?An(n):n;for(let e of r)e(i);let a=new e(t,i),o=async()=>{if(typeof a.#i.timeout==`number`&&a.#i.timeout>2147483647)throw RangeError(`The \`timeout\` option cannot be greater than ${It}`);if(typeof a.#i.totalTimeout==`number`&&a.#i.totalTimeout>2147483647)throw RangeError(`The \`totalTimeout\` option cannot be greater than ${It}`);await Promise.resolve();let e=await a.#w(),t=e??await a.#E(async()=>a.#k()),n=e!==void 0||a.#O();for(;;){if(t===void 0)return t;if(On(t))try{t=await a.#T(t)}catch(e){if(!(e instanceof Dt))throw e;let r=await a.#D(e,async()=>a.#k());if(r===void 0)return r;t=r,n=a.#O();continue}let e=t;if(!e.ok&&e.type!==`opaque`&&(typeof a.#i.throwHttpErrors==`function`?a.#i.throwHttpErrors(e.status):a.#i.throwHttpErrors)){let r=new wt(e,a.#P(e),a.#M()),i=r;if(r.data=await a.#h(e),n)throw i;let o=await a.#D(r,async()=>a.#k());if(o===void 0)return o;t=o,n=a.#O();continue}break}if(!On(t))return t;if(a.#m(t),a.#i.onDownloadProgress){if(typeof a.#i.onDownloadProgress!=`function`)throw TypeError("The `onDownloadProgress` option must be a function");if(!Mt)throw Error("Streams are not supported in your environment. `ReadableStream` is missing.");let e=t.clone();return a.#x(t),Gt(e,a.#i.onDownloadProgress)}return t},s=(async()=>{try{return await o()}catch(e){if(!(e instanceof Error)||a.#s.has(e))throw e;let t=e;for(let e of a.#i.hooks.beforeError){let n=await e({request:a.request,options:a.#M(),error:t,retryCount:a.#n});n instanceof Error&&(t=n)}throw t}finally{let e=a.#a;a.#b(e?.body??void 0),a.request!==e&&a.#b(a.request.body??void 0)}})();for(let[e,t]of Object.entries(Ft))e===`bytes`&&typeof globalThis.Response?.prototype?.bytes!=`function`||(s[e]=async n=>{a.request.headers.set(`accept`,a.request.headers.get(`accept`)||t);let r=await s;if(e!==`json`)return r[e]();let o=await r.text();if(o===``)return n===void 0?JSON.parse(o):jn(void 0,n);let c=i.parseJson?await i.parseJson(o,{request:a.#P(r),response:r}):JSON.parse(o);return n===void 0?c:jn(c,n)});return s}static#e(e){return e&&typeof e==`object`&&!Array.isArray(e)&&!(e instanceof URLSearchParams)?Object.fromEntries(Object.entries(e).filter(([,e])=>e!==void 0)):e}request;#t;#n=0;#r;#i;#a;#o;#s=new WeakSet;#c;#l;#u=!1;#d=new WeakMap;constructor(t,n={}){if(this.#r=t,Object.hasOwn(n,`prefixUrl`))throw Error(xn);if(this.#i={...n,headers:Xt(this.#r.headers,n.headers),hooks:tn({},n.hooks),method:an(n.method??this.#r.method??`GET`),prefix:String(n.prefix||``),retry:sn(n.retry),throwHttpErrors:n.throwHttpErrors??!0,timeout:n.timeout??1e4,totalTimeout:n.totalTimeout??!1,fetch:n.fetch??globalThis.fetch.bind(globalThis),context:n.context??{}},typeof this.#r!=`string`&&!(this.#r instanceof URL||this.#r instanceof globalThis.Request))throw TypeError("`input` must be a string, URL, or Request");if(typeof this.#r==`string`&&(this.#i.prefix&&(this.#r=`${this.#i.prefix.replace(/\/+$/,``)}/${this.#r.replace(/^\/+/,``)}`),this.#i.baseUrl)){let e;try{e=new URL(this.#r)}catch{}e||(this.#r=new URL(this.#r,new Request(this.#i.baseUrl).url))}At&&jt&&(this.#o=this.#i.signal??this.#r.signal,this.#t=new globalThis.AbortController,this.#i.signal=this.#S()),kt&&(this.#i.duplex=`half`),this.#i.json!==void 0&&(this.#i.body=this.#i.stringifyJson?.(this.#i.json)??JSON.stringify(this.#i.json),this.#i.headers.set(`content-type`,this.#i.headers.get(`content-type`)??`application/json`));let r=n.headers&&new globalThis.Headers(n.headers).has(`content-type`);if(this.#r instanceof globalThis.Request&&(Nt&&this.#i.body instanceof globalThis.FormData||this.#i.body instanceof URLSearchParams)&&!r&&this.#i.headers.delete(`content-type`),this.request=new globalThis.Request(this.#r,this.#i),dn(this.#i.searchParams)){let t=new URL(this.request.url),n=this.#i.searchParams?.[Z];if(n)for(let e of n)t.searchParams.delete(e);if(typeof this.#i.searchParams==`string`){let e=this.#i.searchParams.replace(/^\?/,``);e!==``&&(t.search=t.search?`${t.search}&${e}`:`?${e}`)}else{let n=new URLSearchParams(e.#e(this.#i.searchParams));for(let[e,r]of n.entries())t.searchParams.append(e,r)}if(this.#i.searchParams&&typeof this.#i.searchParams==`object`&&!Array.isArray(this.#i.searchParams)&&!(this.#i.searchParams instanceof URLSearchParams))for(let[e,n]of Object.entries(this.#i.searchParams))n===void 0&&t.searchParams.delete(e);this.request=new globalThis.Request(t,this.#i)}if(this.#i.onUploadProgress&&typeof this.#i.onUploadProgress!=`function`)throw TypeError("The `onUploadProgress` option must be a function");this.#l=typeof this.#i.totalTimeout==`number`?this.#j():void 0}#f(){let e=this.#i.retry.delay(this.#n+1),t=e;return this.#i.retry.jitter===!0?t=Math.random()*e:typeof this.#i.retry.jitter==`function`&&(t=this.#i.retry.jitter(e),(!Number.isFinite(t)||t<0)&&(t=e)),Math.min(this.#i.retry.backoffLimit,t)}async#p(e){if(this.#n>=this.#i.retry.limit)throw e;let t=e instanceof Error?e:new Et(e);if(t instanceof Dt)return t.customDelay??this.#f();if(!this.#i.retry.methods.includes(this.request.method.toLowerCase()))throw e;if(this.#i.retry.shouldRetry!==void 0){let n=await this.#i.retry.shouldRetry({error:t,retryCount:this.#n+1});if(n===!1)throw e;if(n===!0)return this.#f()}if(yn(e)){if(!this.#i.retry.retryOnTimeout)throw e;return this.#f()}if(_n(e)){if(!this.#i.retry.statusCodes.includes(e.response.status))throw e;let t=e.response.headers.get(`Retry-After`)??e.response.headers.get(`RateLimit-Reset`)??e.response.headers.get(`X-RateLimit-Retry-After`)??e.response.headers.get(`X-RateLimit-Reset`)??e.response.headers.get(`X-Rate-Limit-Reset`);if(t&&this.#i.retry.afterStatusCodes.includes(e.response.status)){let e=Number(t)*1e3;return Number.isNaN(e)?e=Date.parse(t)-Date.now():e>=Date.parse(`2024-01-01`)&&(e-=Date.now()),Number.isFinite(e)?(e=Math.max(0,e),Math.min(this.#i.retry.maxRetryAfter,e)):Math.min(this.#i.retry.maxRetryAfter,this.#f())}if(e.response.status===413)throw e;return this.#f()}if(!vn(e))throw e;return this.#f()}#m(e){let t=this.#P(e);return this.#i.parseJson&&(e.json=async()=>{let n=await e.text();return n===``?JSON.parse(n):this.#i.parseJson(n,{request:t,response:e})}),e}async#h(e){let t=await this.#v(e,this.#g());if(t===Sn){this.#C();return}if(!t)return;if(!this.#_(e.headers.get(`content-type`)??``))return t;let n=await this.#y(t,e,this.#g(),this.#P(e));if(n===Sn){this.#C();return}return n}#g(){let e=this.#i.timeout===!1?1e4:this.#i.timeout,t=this.#A();if(t===void 0)return e;if(t<=0)throw new J(this.request);return Math.min(e,t)}#_(e){let t=(e.split(`;`,1)[0]??``).trim().toLowerCase();return/\/(?:.*[.+-])?json$/.test(t)}async#v(e,t){let{body:n}=e;if(!n)try{return await e.text()}catch{return}let r;try{r=n.getReader()}catch{return}let i=Cn(e.headers.get(`content-type`)??``),a=[],o=0,s=(async()=>{try{for(;;){let{done:e,value:t}=await r.read();if(e)break;if(o+=t.byteLength,o>bn){r.cancel().catch(()=>void 0);return}a.push(i.decode(t,{stream:!0}))}}catch{return}return a.push(i.decode()),a.join(``)})(),c=new Promise(e=>{let n=setTimeout(()=>{e(Sn)},t);s.finally(()=>{clearTimeout(n)})}),l=await Promise.race([s,c]);return l===Sn&&r.cancel().catch(()=>void 0),l}async#y(e,t,n,r){let i;try{return await Promise.race([Promise.resolve().then(()=>this.#i.parseJson?this.#i.parseJson(e,{request:r,response:t}):JSON.parse(e)),new Promise(e=>{i=setTimeout(()=>{e(Sn)},n)})])}catch{return}finally{clearTimeout(i)}}#b(e){e&&e.cancel().catch(()=>void 0)}#x(e){this.#b(e.body??void 0)}#S(){return this.#o?AbortSignal.any([this.#o,this.#t.signal]):this.#t.signal}#C(){let e=this.#A();if(e!==void 0&&e<=0)throw new J(this.request)}async#w(){for(let e of this.#i.hooks.beforeRequest){let t=await e({request:this.request,options:this.#M(),retryCount:0});if(Dn(t))this.#N(t);else if(On(t))return t}}async#T(e){let t=this.#P(e);for(let n of this.#i.hooks.afterResponse){let r=this.#F(e.clone(),t);this.#m(r);let i;try{i=await n({request:this.request,options:this.#M(),response:r,retryCount:this.#n})}catch(t){throw r!==e&&this.#x(r),this.#x(e),t}if(i instanceof Rt)throw r!==e&&this.#x(r),this.#x(e),new Dt(i.options);let a=On(i)?this.#F(i,t):e;r!==e&&r!==a&&r.body!==a.body&&this.#x(r),e!==a&&e.body!==a.body&&this.#x(e),e=a}return e}async#E(e){try{return await e()}catch(t){return this.#D(t,e)}}async#D(e,t){this.#u=!1;let n=Math.min(await this.#p(e),It),r={signal:this.#o},i=this.#A();if(i!==void 0){if(i<=0)throw new J(this.request);if(n>=i)throw await ln(i,r),new J(this.request)}if(await ln(n,r),this.#C(),e instanceof Dt&&e.customRequest){let t=new globalThis.Request(e.customRequest,this.#i.signal?{signal:this.#i.signal}:void 0);this.#N(t)}for(let t of this.#i.hooks.beforeRetry){let n;try{n=await t({request:this.request,options:this.#M(),error:e,retryCount:this.#n+1})}catch(t){throw t instanceof Error&&t!==e&&this.#s.add(t),t}if(Dn(n)){this.#N(n);break}if(On(n))return this.#u=!0,this.#n++,n;if(n===Lt)return}return this.#C(),this.#n++,this.#E(t)}#O(){let e=this.#u;return this.#u=!1,e}async#k(){this.#t?.signal.aborted&&(this.#t=new globalThis.AbortController,this.#i.signal=this.#S(),this.request=new globalThis.Request(this.request,{signal:this.#i.signal}));let e=un(this.#i),t=this.#i.retry.limit>0?this.request.clone():void 0,n=this.#I(this.request,this.#i.body??void 0);this.#a=n,t&&(this.request=t);try{let t=this.#A();if(t!==void 0&&t<=0)throw new J(this.request);let r=this.#i.timeout===!1?t:t===void 0?this.#i.timeout:Math.min(this.#i.timeout,t),i=r===void 0?await this.#i.fetch(n,e):await cn(n,e,this.#t,{timeout:r,fetch:this.#i.fetch});return this.#F(i,n)}catch(e){throw hn(e)?new Tt(this.request,{cause:e}):e}}#A(){if(this.#l===void 0)return;let e=this.#j()-this.#l;return Math.max(0,this.#i.totalTimeout-e)}#j(){return globalThis.performance?.now()??Date.now()}#M(){if(!this.#c){let{hooks:e,json:t,parseJson:n,stringifyJson:r,searchParams:i,timeout:a,totalTimeout:o,throwHttpErrors:s,fetch:c,...l}=this.#i;this.#c=Object.freeze(l)}return this.#c}#N(e){this.#c=void 0,this.request=e}#P(e){return this.#d.get(e)??this.request}#F(e,t){return this.#d.set(e,t),e}#I(e,t){return!this.#i.onUploadProgress||!e.body||!kt?e:Kt(e,this.#i.onUploadProgress,t??this.#i.body??void 0)}},Nn=e=>{let t=(t,n)=>Mn.create(t,Yt(e,n));for(let n of Pt)t[n]=(t,r)=>Mn.create(t,Yt(e,r,{method:n}));return t.create=e=>Nn(Yt(e)),t.extend=t=>(typeof t==`function`&&(t=t(e??{})),Nn(Yt(e,t))),t.stop=Lt,t.retry=zt,t},Pn=Nn();R({url:K(),finalUrl:K().optional(),referer:K().optional(),cookie:K().optional(),filename:K().optional(),filenameSource:Me([`browser`,`suggested`]).optional(),userAgent:K().optional(),requestHeaders:he(R({name:K(),value:K()})).optional(),verify:ye().optional(),ack:Me([`early`,`final`]).optional(),mime:K().optional(),size:B().int().optional()});var Fn=we(`action`,[R({action:U(`accepted`)}),R({action:U(`added`),gid:K().min(1)}),R({action:U(`cancelled`)}),R({action:U(`fallback`),reason:K()})]);function In(e){return e.protocol===3?null:`${e.product===`motrix-next`?`Motrix Next`:`Rayburst`} ${e.version}`}function Ln(e){return e.product===void 0&&/^[1-3]\.\d+\.\d+(?:[-+].*)?$/.test(e.version)}function Rn(e,t){let{verify:n,mime:r,size:i,ack:a,filenameSource:o,...s}=e;return t===2?{id:crypto.randomUUID(),...s,filenameSource:o}:s}function zn(e){return e===1?R({action:K()}).transform(()=>({action:`added`,gid:``})):R({action:Me([`submitted`,`cancelled`,`needs-confirmation`]),gid:K().optional()}).transform(({action:e,gid:t})=>e===`cancelled`?{action:`cancelled`}:{action:`added`,gid:t??``})}i({jitless:!0});var Bn=5e3,Vn=15e4,Hn=1,Q=class extends Error{constructor(e,t){super(e),this.cause=t,this.name=`ApiError`}},Un=class extends Q{constructor(e){super(`Cannot connect to Rayburst API`,e),this.name=`ApiUnreachableError`}},Wn=class extends Q{constructor(e){super(`HTTP 401 Unauthorized: API secret is incorrect`,e),this.name=`ApiAuthError`}},Gn=class extends Q{constructor(e=null,t){super(`Install the latest Rayburst to connect`,t),this.version=e,this.name=`ApiCompatibilityError`}},Kn=class extends Q{constructor(e){super(`API call timed out after ${e}ms`),this.name=`ApiTimeoutError`}},qn=class extends Q{constructor(e){super(e===`engine_starting`?`Rayburst engine is starting`:`Rayburst engine is unavailable`),this.code=e,this.name=e===`engine_starting`?`ApiEngineStartingError`:`ApiEngineUnavailableError`}},Jn=class extends Q{constructor(e){super(`Media request failed`),this.code=e,this.name=`MediaApiError`}},Yn=R({product:K().optional(),status:U(`ok`),version:K().min(1)}),Xn=R({product:U(`rayburst`),protocolVersion:de([U(2),U(3)])}),Zn=R({app:K(),engine:K().optional()}),Qn=R({downloadSpeed:K(),uploadSpeed:K(),numActive:K(),numWaiting:K(),numStopped:K(),numStoppedTotal:K()}),$=R({status:K(),error:K().optional()}),$n=R({stat:Qn,tasks:he(R({gid:K(),name:K(),status:K(),totalLength:K(),completedLength:K(),downloadSpeed:K(),errorMessage:K().optional()}))}),er=class e{config;http;constructor(e,t){this.onIdentify=t,this.config={...e,host:e.host||`127.0.0.1`},this.http=this.createHttpClient()}updateConfig(e){this.config={...e,host:e.host||`127.0.0.1`},this.http=this.createHttpClient()}createHttpClient(){return Pn.create({prefix:`http://${this.config.host}:${this.config.port}`,credentials:`omit`,cache:`no-store`,timeout:Bn,retry:{limit:Hn,methods:[`get`]}})}authHeaders(){return{"X-Rayburst-Client":`rayburst-connect`,...this.config.secret?{Authorization:`Bearer ${this.config.secret}`}:{}}}async request(e,t,n,r){try{let r=await this.http(e,n).json();return t.parse(r)}catch(t){if(e===`downloads/capabilities`&&(t instanceof E||t instanceof wt&&[404,405].includes(t.response.status)))throw new Gn(null,t);if(e.startsWith(`media/v2`)){if(t instanceof E)throw new Jn(`invalid_response`);if(t instanceof wt&&t.response.status!==401){let e=ee.safeParse(t.data);throw new Jn(e.success?e.data.error:[404,405].includes(t.response.status)?`integration_unavailable`:t.response.status===410?`expired`:`desktop_error`)}}throw tr(t,r,typeof n.timeout==`number`?n.timeout:Bn)}}async ping(){let e=await this.request(`ping`,Yn,{timeout:500,retry:0},`Ping`);if(e.product===`rayburst`)return{product:`rayburst`,version:e.version};if(Ln(e))return{product:`motrix-next`,version:e.version};throw new Gn(e.version)}async getStat(){return this.request(`stat`,Qn,{method:`GET`,headers:this.authHeaders()},`Get stat`)}async downloadProtocol(e){return e===`motrix-next`?1:(await this.request(`downloads/capabilities`,Xn,{method:`GET`,headers:this.authHeaders(),retry:0},`Check download support`)).protocolVersion}async identify(){let e=await this.ping(),t={...e,protocol:await this.downloadProtocol(e.product)};return this.onIdentify?.(t),t}addDownload(t){return new e(this.config,this.onIdentify).submitDownload(t)}async submitDownload(e){let{protocol:t}=await this.identify(),n=setInterval(()=>{Promise.resolve().then(()=>D.runtime.getPlatformInfo()).catch(()=>void 0)},2e4);try{return await this.request(`add`,t===3?Fn:zn(t),{method:`POST`,headers:this.authHeaders(),json:t===3?e:Rn(e,t),retry:0,timeout:Vn},`Add download`)}finally{clearInterval(n)}}async getTasks(){return this.request(`tasks`,$n,{method:`GET`,headers:this.authHeaders()},`List tasks`)}async pauseTask(e){return this.request(`tasks/${encodeURIComponent(e)}/pause`,$,{method:`POST`,headers:this.authHeaders()},`Pause task`)}async resumeTask(e){return this.request(`tasks/${encodeURIComponent(e)}/resume`,$,{method:`POST`,headers:this.authHeaders()},`Resume task`)}async revealTask(e){return this.request(`tasks/${encodeURIComponent(e)}/reveal`,$,{method:`POST`,headers:this.authHeaders()},`Show task in folder`)}async createCapture(e){return this.request(`${A}/assets/${e}`,R({id:Ie()}),{method:`POST`,headers:this.authHeaders(),retry:0},`Create capture`)}async appendCapture(e,t,n,r){return this.request(`${A}/assets/${e}/${t}`,R({offset:B().int().nonnegative()}),{method:`PUT`,headers:{...this.authHeaders(),"Content-Type":`application/octet-stream`,"X-Upload-Offset":String(n)},body:r,retry:0,timeout:15e3},`Save capture`)}async discardCapture(e){return this.request(`${A}/assets/${e}`,R({id:Ie()}),{method:`DELETE`,headers:this.authHeaders(),retry:0},`Discard empty capture`)}async sealCapture(e){return this.request(`${A}/assets/${e}/seal`,R({id:Ie(),streams:he(R({stream:B(),size:B()}))}),{method:`POST`,headers:this.authHeaders(),retry:0},`Finish capture`)}captureResource(e,t){return{url:`http://${this.config.host}:${this.config.port}/${A}/assets/${e}/${t}`,headers:Object.entries(this.authHeaders()).map(([e,t])=>({name:e.toLowerCase(),value:t}))}}async mediaCapabilities(){return this.request(`${A}/capabilities`,le,{headers:this.authHeaders(),retry:0},`Media capabilities`)}async createMediaProbe(e){return this.request(`${A}/probes`,ke,{method:`POST`,headers:this.authHeaders(),json:_e.parse(e),retry:0},`Probe media`)}async getMediaProbe(e){return this.request(`${A}/probes/${encodeURIComponent(e)}`,ke,{headers:this.authHeaders(),retry:0},`Read media probe`)}async submitMediaProbe(e,t){return this.request(`${A}/probes/${encodeURIComponent(e)}/submit`,xe,{method:`POST`,headers:this.authHeaders(),json:Ee.parse(t),retry:0},`Submit media`)}async cancelMediaProbe(e){return this.request(`${A}/probes/${encodeURIComponent(e)}/cancel`,ce,{method:`POST`,headers:this.authHeaders(),json:{},retry:0},`Cancel media probe`)}async pauseAll(){return this.request(`pause-all`,$,{method:`POST`,headers:this.authHeaders()},`Pause all`)}async resumeAll(){return this.request(`resume-all`,$,{method:`POST`,headers:this.authHeaders()},`Resume all`)}async engineState(){return(await this.request(`version`,Zn,{timeout:500,retry:0},`Check engine`)).engine}async checkReady(){let e=await this.ping(),t=e.product===`rayburst`?await this.engineState():void 0;if(t!==void 0){if(t===`failed`)throw new qn(`engine_unavailable`);if(t!==`running`)return!1}else await this.request(`stat`,Qn,{method:`GET`,headers:this.authHeaders(),retry:0},`Check readiness`);return this.onIdentify?.({...e,protocol:await this.downloadProtocol(e.product)}),!0}async isRunning(){try{return await this.ping(),!0}catch{return!1}}async isReady(){try{return await this.checkReady()}catch{return!1}}};function tr(e,t,n){if(e instanceof wt){if(e.response.status===401)return new Wn(e);let n=R({error:Me([`engine_starting`,`engine_unavailable`])}).safeParse(e.data);if(e.response.status===503&&n.success)return new qn(n.data.error);let r=typeof e.data==`string`&&e.data?` — ${e.data.slice(0,200)}`:``;return new Q(`${t} failed: HTTP ${e.response.status}${r}`,e)}return e instanceof J?new Kn(n):e instanceof Tt?new Un(e):e}async function nr(e){let t=null;try{let n=await e.ping();t=n.version;let r=await e.getStat(),i=await e.downloadProtocol(n.product);return{status:`connected`,...n,protocol:i,stat:r}}catch(e){return{status:`disconnected`,version:e instanceof Gn?e.version??t:t,error:e instanceof Error?e.name:`UnknownError`}}}var rr=L({__name:`LegacyDesktopNotice`,props:{name:{type:String,required:!0},layout:{type:String,required:!1,default:`card`}},emits:[`dismiss`],setup(e,{expose:t}){t();let{t:n,tSub:r}=T(),i={t:n,tSub:r,get NButton(){return M},get NIcon(){return Re},get ArrowUpCircleOutline(){return gt},get CloseOutline(){return vt},get DownloadOutline(){return F}};return Object.defineProperty(i,`__isScriptSetup`,{enumerable:!1,value:!0}),i}}),ir={class:`legacy-notice__badge`},ar={class:`legacy-notice__copy`},or={class:`legacy-notice__title`},sr={class:`legacy-notice__hint`};function cr(e,t,n,r,i,o){return a(),I(`div`,{class:oe([`legacy-notice`,`legacy-notice--${n.layout}`]),role:`note`},[V(`span`,ir,[z(r.NIcon,{size:n.layout===`popup`?16:18},{default:C(()=>[z(r.ArrowUpCircleOutline)]),_:1},8,[`size`])]),V(`div`,ar,[V(`p`,or,O(r.t(`connection_legacy_title`)),1),V(`p`,sr,O(r.tSub(`connection_legacy_hint`,[n.name])),1)]),z(r.NButton,{class:`legacy-notice__action`,size:n.layout===`popup`?`tiny`:`small`,secondary:``,type:`primary`,tag:`a`,href:`https://github.com/AnInsomniacy/rayburst/releases`,target:`_blank`,rel:`noopener noreferrer`},{icon:C(()=>[z(r.NIcon,null,{default:C(()=>[z(r.DownloadOutline)]),_:1})]),default:C(()=>[H(` `+O(r.t(`connection_get_rayburst`)),1)]),_:1},8,[`size`]),n.layout===`popup`?(a(),Ae(r.NButton,{key:0,class:`legacy-notice__close`,size:`tiny`,quaternary:``,circle:``,"aria-label":r.t(`connection_legacy_dismiss`),title:r.t(`connection_legacy_dismiss`),onClick:t[0]||=t=>e.$emit(`dismiss`)},{icon:C(()=>[z(r.NIcon,null,{default:C(()=>[z(r.CloseOutline)]),_:1})]),_:1},8,[`aria-label`,`title`])):pe(`v-if`,!0)],2)}var lr=Se(rr,[[`render`,cr],[`__scopeId`,`data-v-3458ec03`],[`__file`,`/home/runner/work/rayburst-connect/rayburst-connect/shared/components/LegacyDesktopNotice.vue`]]),ur=L({__name:`UnsupportedDesktop`,props:{version:{type:[String,null],required:!0},checking:{type:Boolean,required:!1,default:!1},layout:{type:String,required:!1,default:`card`}},emits:[`retry`],setup(e,{expose:t}){t();let{t:n}=T(),r={t:n,get NButton(){return M},get NIcon(){return Re},get ArrowUpCircleOutline(){return gt},get DownloadOutline(){return F},get RefreshOutline(){return be}};return Object.defineProperty(r,`__isScriptSetup`,{enumerable:!1,value:!0}),r}}),dr={class:`unsupported-desktop__body`},fr={class:`unsupported-desktop__badge`},pr={class:`unsupported-desktop__copy`},mr={class:`unsupported-desktop__title`},hr={class:`unsupported-desktop__hint`},gr={key:0,class:`unsupported-desktop__version`},_r={class:`unsupported-desktop__actions`};function vr(e,t,n,r,i,o){return a(),I(`div`,{class:oe([`unsupported-desktop`,`unsupported-desktop--${n.layout}`]),role:`status`,"aria-live":`polite`},[V(`div`,dr,[V(`span`,fr,[z(r.NIcon,{size:n.layout===`page`?24:18},{default:C(()=>[z(r.ArrowUpCircleOutline)]),_:1},8,[`size`])]),V(`div`,pr,[V(`p`,mr,O(r.t(`connection_unsupported_title`)),1),V(`p`,hr,O(r.t(`connection_upgrade_hint`)),1),n.version?(a(),I(`span`,gr,`v`+O(n.version),1)):pe(`v-if`,!0)])]),V(`div`,_r,[z(r.NButton,{size:n.layout===`page`?`tiny`:`small`,quaternary:``,loading:n.checking,onClick:t[0]||=t=>e.$emit(`retry`)},{icon:C(()=>[z(r.NIcon,null,{default:C(()=>[z(r.RefreshOutline)]),_:1})]),default:C(()=>[H(` `+O(r.t(`connection_check_again`)),1)]),_:1},8,[`size`,`loading`]),z(r.NButton,{size:n.layout===`page`?`tiny`:`small`,type:`primary`,tag:`a`,href:`https://github.com/AnInsomniacy/rayburst/releases`,target:`_blank`,rel:`noopener noreferrer`},{icon:C(()=>[z(r.NIcon,null,{default:C(()=>[z(r.DownloadOutline)]),_:1})]),default:C(()=>[H(` `+O(r.t(`connection_get_rayburst`)),1)]),_:1},8,[`size`])])],2)}var yr=Se(ur,[[`render`,vr],[`__scopeId`,`data-v-dc91d0b3`],[`__file`,`/home/runner/work/rayburst-connect/rayburst-connect/shared/components/UnsupportedDesktop.vue`]]),br=L({__name:`BrandLogo`,setup(e,{expose:t}){t();let n={source:D.runtime.getURL(`/icon/icon.svg`)};return Object.defineProperty(n,`__isScriptSetup`,{enumerable:!1,value:!0}),n}}),xr=[`src`];function Sr(e,t,n,r,i,o){return a(),I(`img`,{src:r.source,alt:`Rayburst Connect`,width:`32`,height:`32`},null,8,xr)}var Cr=Se(br,[[`render`,Sr],[`__file`,`/home/runner/work/rayburst-connect/rayburst-connect/shared/components/BrandLogo.vue`]]);export{nr as a,bt as c,st as d,ot as f,er as i,vt as l,yr as n,In as o,lr as r,St as s,Cr as t,ut as u};