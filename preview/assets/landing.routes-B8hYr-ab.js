import{Ar as e,Bt as t,Cn as n,Ct as r,Dn as i,Dr as a,Dt as o,Ft as s,Gt as c,Nr as l,On as ee,Or as u,Sn as d,Sr as f,Vt as p,_t as m,cn as h,en as g,fr as _,gn as v,gt as y,ht as b,in as x,jn as S,kn as C,kr as w,ln as T,lt as E,pt as D,qt as O,wn as k,zt as A}from"./_debug_node-chunk-PklpZaxa.js";import{S as j,y as M}from"./core-BknD2leg.js";import{o as N}from"./_number-property-chunk-8UgL1_wg.js";import{i as P}from"./_location-chunk-DuBqaMT9.js";import{t as F}from"./tap-DduDOkCA.js";import{_ as I,n as L,t as R,v as z}from"./ng-doc-ui-kit-services-overlay-Bq6R3Kpx.js";import{t as B}from"./_router_module-chunk-BYxuR8U-.js";import{r as V}from"./rxjs-interop-DZJv3-kV.js";import{l as H}from"./proj-WgbdRJFz.js";import{l as U}from"./Layer-C8_o4cG9.js";import{t as W}from"./tile-oIxUH8Gi.js";import{t as G}from"./view-DOG_3RIk.js";import{t as K}from"./osm-BrEc0kf_.js";var q=(()=>{class e{constructor(){this.overlayService=_(R),this.notify$=new l,this.notify$.pipe(F(()=>this.overlayRef?.close()),F(e=>this.openOverlay(e)),P(()=>N(2e3)),V()).subscribe(()=>this.overlayRef?.close())}notify(e){this.notify$.next(e)}openOverlay(e){this.overlayRef=this.overlayService.open(e,{overlayContainer:L,panelClass:`ng-doc-notify`,positionStrategy:this.overlayService.globalPositionStrategy().bottom(`10px`).centerHorizontally(),openAnimation:z,closeAnimation:I})}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵprov=o({token:e,factory:e.ɵfac})}}return e})(),J=(e,t)=>t.name;function Y(n,r){if(n&1){let n=p();t(0,`button`,16),c(`click`,function(){let t=e(n).$implicit,r=O();return w(r.selectLocation(t))}),d(1),A()}if(n&2){let e=r.$implicit,t=O();D(`aria-pressed`,t.selectedLocation()===e),E(),k(` `,e.name,` `)}}function X(e,n){e&1&&(t(0,`p`,9),d(1,` Map tiles could not load. Check your connection, then choose a location to try again. `),A())}var Z=class e{locations=[{name:`Alps`,longitudeLatitude:[7.6586,45.9763],zoom:9},{name:`London`,longitudeLatitude:[-.1276,51.5072],zoom:11},{name:`Tokyo`,longitudeLatitude:[139.7671,35.6812],zoom:11}];center=f(H(this.locations[0].longitudeLatitude));zoom=f(this.locations[0].zoom);selectedLocation=j(()=>{let e=this.center(),t=this.zoom();return this.locations.find(n=>{let r=H(n.longitudeLatitude);return e!==void 0&&t!==void 0&&Math.abs(t-n.zoom)<1e-6&&r.every((t,n)=>Math.abs(e[n]-t)<.01)})});tileError=f(!1);centerCode=j(()=>(this.center()??[]).map(e=>Number(e.toFixed(2))).join(`, `));zoomCode=j(()=>Number((this.zoom()??0).toFixed(2)));source=M(K);selectLocation(e){this.tileError()&&this.source()?.getInstance()?.refresh(),this.center.set(H(e.longitudeLatitude)),this.zoom.set(e.zoom),this.tileError.set(!1)}static ɵfac=function(t){return new(t||e)};static ɵcmp=r({type:e,selectors:[[`wol-docs-hero-banner`]],viewQuery:function(e,t){e&1&&S(t.source,K,5),e&2&&x()},decls:61,vars:5,consts:[[1,`map-preview`],[1,`preview-toolbar`],[1,`preview-title`],[`role`,`group`,`aria-label`,`Map location`,1,`location-controls`],[`type`,`button`],[1,`map-stage`],[`tabindex`,`0`,`role`,`region`,`aria-label`,`Interactive OpenStreetMap preview`],[3,`wolCenterChange`,`wolZoomChange`,`wolCenter`,`wolZoom`],[3,`wolTileLoadError`],[`role`,`status`,1,`map-error`],[1,`code-dock`],[1,`code-caption`],[`role`,`region`,`aria-label`,`Live map Angular template`,`tabindex`,`0`],[1,`code-tag`],[1,`code-attribute`],[1,`code-value`],[`type`,`button`,3,`click`]],template:function(e,n){e&1&&(t(0,`div`,0)(1,`div`,1)(2,`span`,2),d(3,`Live map`),A(),t(4,`div`,3),T(5,Y,2,2,`button`,4,J),A()(),t(7,`div`,5)(8,`wol-map`,6)(9,`wol-view`,7),ee(`wolCenterChange`,function(e){return i(n.center,e)||(n.center=e),e})(`wolZoomChange`,function(e){return i(n.zoom,e)||(n.zoom=e),e}),A(),t(10,`wol-tile-layer`)(11,`wol-osm-source`,8),c(`wolTileLoadError`,function(){return n.tileError.set(!0)}),A()()(),m(12,X,2,0,`p`,9),A(),t(13,`div`,10)(14,`div`,11)(15,`span`),d(16,`map.component.html`),A(),t(17,`span`),d(18,`Angular template`),A()(),t(19,`pre`,12)(20,`code`)(21,`span`,13),d(22,`<wol-map`),A(),d(23,` `),t(24,`span`,14),d(25,`tabindex`),A(),d(26,`=`),t(27,`span`,15),d(28,`"0"`),A(),t(29,`span`,13),d(30,`>`),A(),d(31,`
  `),t(32,`span`,13),d(33,`<wol-view`),A(),d(34,`
    `),t(35,`span`,14),d(36,`[wolCenter]`),A(),d(37,`=`),t(38,`span`,15),d(39),A(),d(40,`
    `),t(41,`span`,14),d(42,`[wolZoom]`),A(),d(43,`=`),t(44,`span`,15),d(45),A(),d(46,` `),t(47,`span`,13),d(48,`/>`),A(),d(49,`
  `),t(50,`span`,13),d(51,`<wol-tile-layer>`),A(),d(52,`
    `),t(53,`span`,13),d(54,`<wol-osm-source />`),A(),d(55,`
  `),t(56,`span`,13),d(57,`</wol-tile-layer>`),A(),d(58,`
`),t(59,`span`,13),d(60,`</wol-map>`),A()()()()()),e&2&&(E(5),h(n.locations),E(4),C(`wolCenter`,n.center)(`wolZoom`,n.zoom),E(3),y(n.tileError()?12:-1),E(27),k(`"[`,n.centerCode(),`]"`),E(6),k(`"`,n.zoomCode(),`"`))},dependencies:[U,G,W,K],styles:[`[_nghost-%COMP%] {
  display: block;
  min-width: 0;
  color: var(--%NS%landing-ink, #172b3a);
  font: inherit;
}

.map-preview[_ngcontent-%COMP%] {
  overflow: hidden;
  border: 1px solid var(--%NS%landing-line, #dbe4eb);
  border-radius: 12px;
  background: var(--%NS%landing-paper, #fff);
}

.preview-toolbar[_ngcontent-%COMP%] {
  display: flex;
  min-height: 48px;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 6px 16px;
  background: var(--%NS%landing-paper, #fff);
}

.preview-title[_ngcontent-%COMP%] {
  flex-shrink: 0;
  font-size: 13px;
  font-weight: 700;
}

.location-controls[_ngcontent-%COMP%] {
  display: flex;
  gap: 2px;
}

.location-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  min-height: 32px;
  padding: 5px 10px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--%NS%landing-muted, #586774);
  cursor: pointer;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  transition:
    color 160ms ease,
    background-color 160ms ease;
}

.location-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {
  background: var(--%NS%landing-surface, #f4f7fa);
  color: var(--%NS%landing-ink, #172b3a);
}

.location-controls[_ngcontent-%COMP%]   button[aria-pressed='true'][_ngcontent-%COMP%] {
  background: var(--%NS%landing-surface, #f4f7fa);
  color: var(--%NS%landing-accent, #0c6cbd);
}

.location-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible, 
wol-map[_ngcontent-%COMP%]:focus-visible, 
pre[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--%NS%landing-accent, #0c6cbd);
  outline-offset: -2px;
}

.map-stage[_ngcontent-%COMP%] {
  position: relative;
  height: 220px;
  background: var(--%NS%landing-surface, #f4f7fa);
}

wol-map[_ngcontent-%COMP%] {
  width: 100%;
  height: 100%;
}

.map-error[_ngcontent-%COMP%] {
  position: absolute;
  right: 12px;
  bottom: 26px;
  left: 12px;
  margin: 0;
  padding: 10px 12px;
  border-radius: 6px;
  background: var(--%NS%landing-paper, #fff);
  color: var(--%NS%landing-ink, #172b3a);
  font-size: 12px;
  line-height: 1.5;
  pointer-events: none;
}

.code-dock[_ngcontent-%COMP%] {
  background: #172b3a;
  color: #e4eef5;
}

.code-caption[_ngcontent-%COMP%] {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 18px 0;
  color: #a8bbc9;
  font-size: 11px;
  line-height: 1.5;
}

pre[_ngcontent-%COMP%] {
  overflow-x: auto;
  margin: 0;
  padding: 10px 18px 16px;
  scrollbar-color: #6b8293 #172b3a;
  scrollbar-width: thin;
  white-space: pre-wrap;
}

code[_ngcontent-%COMP%] {
  font-family: var(--%NS%ng-doc-code-font-family, ui-monospace, monospace);
  font-size: 13px;
  line-height: 1.65;
}

.code-tag[_ngcontent-%COMP%] {
  color: #9bd3f3;
}

.code-attribute[_ngcontent-%COMP%] {
  color: #e4eef5;
}

.code-value[_ngcontent-%COMP%] {
  color: #b8ddbb;
}

[_ngcontent-%COMP%]::selection {
  background: #b8ddbb;
  color: #172b3a;
}

@media (max-width: 640px) {
  .preview-toolbar[_ngcontent-%COMP%] {
    padding-inline: 12px;
  }

  .map-stage[_ngcontent-%COMP%] {
    height: 240px;
  }

  .location-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
    min-width: 44px;
    min-height: 44px;
    padding-inline: 9px;
  }

  wol-map[_ngcontent-%COMP%] {
    
    font-size: 32px;
  }

  .code-caption[_ngcontent-%COMP%], 
   pre[_ngcontent-%COMP%] {
    padding-inline: 14px;
  }

  .code-caption[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:last-child {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .location-controls[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
    transition: none;
  }
}`]})},Q=(e,t)=>t.name;function $(e,t){e&1&&(u(),s(0,`path`,13))}function te(e,t){e&1&&(u(),s(0,`rect`,46)(1,`path`,47))}function ne(e,t){e&1&&d(0,` Command copied. Your first map is next. `)}function re(e,t){e&1&&d(0,` Copy unavailable. Select and copy the command above. `)}function ie(e,n){if(e&1&&(t(0,`a`,18),s(1,`img`,48),A()),e&2){let e=n.$implicit;g(`href`,e.link,v),E(),g(`src`,e.img)(`alt`,e.name)}}var ae=[{path:``,component:class e{installCommand=`ng add @workletjs/ngx-openlayers@22.2.0`;copyState=f(`idle`);notifyService=_(q);badges=[{name:`npm version`,img:`https://img.shields.io/npm/v/@workletjs/ngx-openlayers.svg?style=flat&label=npm&color=0c6cbd`,link:`https://www.npmjs.com/package/@workletjs/ngx-openlayers`},{name:`GitHub stars`,img:`https://img.shields.io/github/stars/workletjs/workletjs?style=flat&color=0c6cbd`,link:`https://github.com/workletjs/workletjs/stargazers`},{name:`MIT license`,img:`https://img.shields.io/github/license/workletjs/workletjs.svg?style=flat&color=0c6cbd`,link:`https://github.com/workletjs/workletjs/blob/main/LICENSE`}];async copyInstallCommand(){this.copyState.set(`copying`);try{await navigator.clipboard.writeText(this.installCommand),this.copyState.set(`copied`),this.notifyService.notify(`Command copied. Your first map is next.`)}catch{this.copyState.set(`error`),this.notifyService.notify(`Copy unavailable. Select and copy the command above.`)}}static ɵfac=function(t){return new(t||e)};static ɵcmp=r({type:e,selectors:[[`wol-docs-landing`]],decls:150,vars:8,consts:[[`aria-labelledby`,`landing-title`,1,`hero`,`page-width`],[1,`hero-copy`],[`id`,`landing-title`],[1,`hero-description`],[1,`actions`],[`routerLink`,`/guides/get-started/installation`,1,`button`,`button-primary`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`],[`d`,`M5 12h14m-6-6 6 6-6 6`],[`routerLink`,`/guides/get-started/first-map`,1,`button`,`button-secondary`],[1,`install`],[1,`install-command`],[`aria-hidden`,`true`,1,`terminal-prompt`],[`type`,`button`,3,`click`,`disabled`,`title`],[`d`,`m5 12 4 4L19 6`],[1,`install-note`],[`routerLink`,`/guides/reference/compatibility`],[`role`,`status`,`aria-live`,`polite`,`aria-atomic`,`true`,1,`copy-feedback`],[`aria-label`,`Project on npm and GitHub`,1,`package-badges`],[`target`,`_blank`,`rel`,`noopener noreferrer`,3,`href`],[1,`hero-demo`],[1,`demo-caption`],[`aria-labelledby`,`capabilities-title`,1,`capabilities`],[1,`page-width`,`capabilities-layout`],[1,`section-intro`],[`id`,`capabilities-title`],[`routerLink`,`/components`,1,`text-link`],[`aria-hidden`,`true`],[`aria-label`,`Component composition`,1,`composition`],[1,`composition-branch`],[1,`composition-leaf`],[1,`feature-list`],[`routerLink`,`/guides/development/component-usage`,1,`text-link`],[`routerLink`,`/components/layers/webgl-tile`,1,`text-link`],[`routerLink`,`/components/general/view`,1,`text-link`],[`aria-labelledby`,`getting-started-title`,1,`getting-started`,`page-width`],[1,`getting-started-heading`],[`id`,`getting-started-title`],[1,`steps`],[`aria-hidden`,`true`,1,`step-number`],[1,`step-code`],[`routerLink`,`/guides/get-started/installation`,1,`text-link`],[`routerLink`,`/guides/get-started/first-map`,1,`text-link`],[`routerLink`,`/components/general/map`,1,`text-link`],[`aria-labelledby`,`closing-title`,1,`closing`,`page-width`],[`id`,`closing-title`],[`routerLink`,`/guides/get-started/first-map`,1,`button`,`button-primary`],[`x`,`8`,`y`,`8`,`width`,`12`,`height`,`12`,`rx`,`2`],[`d`,`M15 8V4H4v11h4`],[`height`,`20`,3,`src`,`alt`]],template:function(e,r){if(e&1&&(t(0,`section`,0)(1,`div`,1)(2,`h1`,2),d(3,`OpenLayers power.`),s(4,`br`),t(5,`span`),d(6,`Angular simplicity.`),A()(),t(7,`p`,3),d(8,` Build interactive maps with Angular components. Compose layers, connect your data, and let OpenLayers do what it does best. `),A(),t(9,`div`,4)(10,`a`,5),d(11,` Get started `),u(),t(12,`svg`,6),s(13,`path`,7),A()(),a(),t(14,`a`,8),d(15,` Build your first map `),A()(),t(16,`div`,9)(17,`div`,10)(18,`span`,11),d(19,`$`),A(),t(20,`code`),d(21),A(),t(22,`button`,12),c(`click`,function(){return r.copyInstallCommand()}),u(),t(23,`svg`,6),m(24,$,1,0,`path`,13)(25,te,2,0),A()()(),a(),t(26,`p`,14),d(27,` Check `),t(28,`a`,15),d(29,`version compatibility`),A(),d(30,` before installing. `),A(),t(31,`p`,16),m(32,ne,1,0)(33,re,1,0),A()(),t(34,`div`,17),T(35,ie,2,3,`a`,18,Q),A()(),t(37,`div`,19),s(38,`wol-docs-hero-banner`),t(39,`p`,20),d(40,`Choose a location or move the map. The Angular values update below.`),A()()(),t(41,`section`,21)(42,`div`,22)(43,`div`,23)(44,`h2`,24),d(45,`Built the Angular way.`),s(46,`br`),d(47,`OpenLayers underneath.`),A(),t(48,`p`),d(49,` Familiar templates for your map. The flexibility of OpenLayers for everything you build on top. `),A(),t(50,`a`,25),d(51,` Explore the components `),t(52,`span`,26),d(53,`→`),A()(),t(54,`div`,27)(55,`code`),d(56,`wol-map`),A(),t(57,`span`,28)(58,`code`),d(59,`wol-view`),A()(),t(60,`span`,28)(61,`code`),d(62,`wol-tile-layer`),A()(),t(63,`span`,29)(64,`code`),d(65,`wol-osm-source`),A()()()(),t(66,`div`,30)(67,`article`)(68,`h3`),d(69,`Compose, don’t configure.`),A(),t(70,`p`),d(71,` Put views, layers, and sources together in your template. Keep the structure of your map as clear as the rest of your app. `),A(),t(72,`a`,31),d(73,` Component composition `),t(74,`span`,26),d(75,`→`),A()()(),t(76,`article`)(77,`h3`),d(78,`Your data. Your layers.`),A(),t(79,`p`),d(80,` Start with map tiles, add vector features, or work with WebGL layers. Choose the OpenLayers source that fits your data. `),A(),t(81,`a`,32),d(82,` Explore WebGL layers `),t(83,`span`,26),d(84,`→`),A()()(),t(85,`article`)(86,`h3`),d(87,`Stay in control.`),A(),t(88,`p`),d(89,` Bind your view’s center and zoom, handle map events, and access the underlying OpenLayers instance when you need it. `),A(),t(90,`a`,33),d(91,` Meet the view component `),t(92,`span`,26),d(93,`→`),A()()()()()(),t(94,`section`,34)(95,`div`,35)(96,`h2`,36),d(97,`From install to your first map.`),A(),t(98,`p`),d(99,`Start in your Angular app. Build from there.`),A()(),t(100,`ol`,37)(101,`li`)(102,`span`,38),d(103,`1`),A(),t(104,`h3`),d(105,`Add the library`),A(),t(106,`p`),d(107,`Install the package and its peers. Include the OpenLayers stylesheet in your app.`),A(),t(108,`code`,39),d(109,`$ ng add @workletjs/ngx-openlayers@22.2.0`),A(),t(110,`a`,40),d(111,` Installation guide `),t(112,`span`,26),d(113,`→`),A()()(),t(114,`li`)(115,`span`,38),d(116,`2`),A(),t(117,`h3`),d(118,`Compose your map`),A(),t(119,`p`),d(120,`Import the components, compose your map, and give its container a height.`),A(),t(121,`code`,39),d(122,`wol-map { height: 400px; }`),A(),t(123,`a`,41),d(124,` First map walkthrough `),t(125,`span`,26),d(126,`→`),A()()(),t(127,`li`)(128,`span`,38),d(129,`3`),A(),t(130,`h3`),d(131,`Make it yours`),A(),t(132,`p`),d(133,`Bind your view, add controls, and explore the component API.`),A(),t(134,`code`,39),d(135,`[(wolZoom)]="zoom"`),A(),t(136,`a`,42),d(137,` Map component API `),t(138,`span`,26),d(139,`→`),A()()()()(),t(140,`section`,43)(141,`div`)(142,`h2`,44),d(143,`Your next map starts here.`),A(),t(144,`p`),d(145,`Follow the guide. Put your first map on the page.`),A()(),t(146,`a`,45),d(147,` Build your first map `),u(),t(148,`svg`,6),s(149,`path`,7),A()()()),e&2){let e;E(21),n(r.installCommand),E(),b(`is-copied`,r.copyState()===`copied`),g(`disabled`,r.copyState()===`copying`)(`title`,r.copyState()===`copied`?`Copied!`:`Copy install command`),D(`aria-label`,r.copyState()===`copied`?`Install command copied`:`Copy install command`),E(2),y(r.copyState()===`copied`?24:25),E(8),y((e=r.copyState())===`copied`?32:e===`error`?33:-1),E(3),h(r.badges)}},dependencies:[B,Z],styles:[`[_nghost-%COMP%] {
  --%NS%landing-ink: var(--%NS%ng-doc-heading-color, #172b3a);
  --%NS%landing-muted: var(--%NS%ng-doc-text, #586774);
  --%NS%landing-accent: var(--%NS%ng-doc-primary, #0c6cbd);
  --%NS%landing-success: var(--%NS%ng-doc-success, #15803d);
  --%NS%landing-line: var(--%NS%ng-doc-border-color, #dbe4eb);
  --%NS%landing-surface: var(--%NS%ng-doc-base-1, #f4f7fa);
  --%NS%landing-paper: var(--%NS%ng-doc-base-0, #fff);
  --%NS%landing-code-font: 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
  display: block;
  color: var(--%NS%landing-ink);
  background: var(--%NS%landing-paper);
  font-family: "Nunito Sans", sans-serif;
  font-size: 16px;
  line-height: 1.65;
}

*[_ngcontent-%COMP%] {
  box-sizing: border-box;
}

[_ngcontent-%COMP%]::selection {
  background: color-mix(in srgb, var(--%NS%landing-accent) 22%, transparent);
}

[_ngcontent-%COMP%]:is(a, button):focus-visible {
  outline: 3px solid var(--%NS%landing-accent);
  outline-offset: 5px;
}

svg[_ngcontent-%COMP%] {
  width: 19px;
  height: 19px;
  flex: 0 0 auto;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.page-width[_ngcontent-%COMP%] {
  width: min(1200px, 100% - 80px);
  margin-inline: auto;
}

h1[_ngcontent-%COMP%], 
h2[_ngcontent-%COMP%], 
h3[_ngcontent-%COMP%], 
p[_ngcontent-%COMP%] {
  margin: 0;
}

h1[_ngcontent-%COMP%], 
h2[_ngcontent-%COMP%], 
h3[_ngcontent-%COMP%] {
  color: var(--%NS%landing-ink);
  font-family: inherit;
  text-wrap: balance;
}

h1[_ngcontent-%COMP%] {
  font-size: clamp(40px, 4.35vw, 62px);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.035em;
}
h1[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {
  color: var(--%NS%landing-accent);
}

h2[_ngcontent-%COMP%] {
  font-size: clamp(28px, 3vw, 38px);
  font-weight: 800;
  line-height: 1.22;
  letter-spacing: -0.025em;
}

h3[_ngcontent-%COMP%] {
  font-size: 21px;
  font-weight: 800;
  line-height: 1.35;
  letter-spacing: -0.015em;
}

p[_ngcontent-%COMP%] {
  color: var(--%NS%landing-muted);
  text-wrap: pretty;
}

a[_ngcontent-%COMP%] {
  color: var(--%NS%landing-accent);
  text-underline-offset: 4px;
}

code[_ngcontent-%COMP%] {
  font-family: var(--%NS%landing-code-font);
}

.hero[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.06fr);
  align-items: center;
  gap: 58px;
  padding-block: 96px 88px;
}

.hero-description[_ngcontent-%COMP%] {
  max-width: 440px;
  margin-top: 24px;
  font-size: 18px;
  line-height: 1.7;
}

.actions[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
}

.button[_ngcontent-%COMP%] {
  display: inline-flex;
  min-height: 46px;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 10px 19px;
  border: 1px solid transparent;
  border-radius: 7px;
  font-size: 15px;
  font-weight: 700;
  line-height: 1.5;
  text-decoration: none;
  transition: background-color 180ms ease-out, border-color 180ms ease-out;
}

.button-primary[_ngcontent-%COMP%] {
  color: var(--%NS%ng-doc-primary-text, #fff);
  background: var(--%NS%landing-accent);
}
.button-primary[_ngcontent-%COMP%]:hover {
  background: color-mix(in srgb, var(--%NS%landing-accent) 85%, var(--%NS%landing-ink));
}

.button-secondary[_ngcontent-%COMP%] {
  color: var(--%NS%landing-ink);
  border-color: var(--%NS%landing-line);
}
.button-secondary[_ngcontent-%COMP%]:hover {
  background: var(--%NS%landing-surface);
  border-color: var(--%NS%landing-muted);
}

.install[_ngcontent-%COMP%] {
  max-width: 450px;
  margin-top: 26px;
}

.install-command[_ngcontent-%COMP%] {
  display: flex;
  min-height: 58px;
  align-items: center;
  gap: 12px;
  padding: 10px 10px 10px 16px;
  border: 1px solid var(--%NS%landing-line);
  border-radius: 7px;
  background: var(--%NS%landing-surface);
}
.install-command[_ngcontent-%COMP%]   code[_ngcontent-%COMP%] {
  min-width: 0;
  font-size: 12px;
  line-height: 1.8;
  overflow-wrap: anywhere;
}
.install-command[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
  display: grid;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  place-items: center;
  margin-left: auto;
  padding: 0;
  border: 0;
  border-radius: 4px;
  color: var(--%NS%landing-muted);
  background: transparent;
  cursor: pointer;
}
.install-command[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {
  color: var(--%NS%landing-accent);
  background: var(--%NS%landing-paper);
}
.install-command[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {
  opacity: 0.55;
  cursor: wait;
}
.install-command[_ngcontent-%COMP%]   button.is-copied[_ngcontent-%COMP%] {
  color: var(--%NS%landing-success);
  background: color-mix(in srgb, var(--%NS%landing-success) 12%, transparent);
}
.install-command[_ngcontent-%COMP%]   button.is-copied[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {
  stroke-width: 2.4;
}

.terminal-prompt[_ngcontent-%COMP%] {
  color: var(--%NS%landing-muted);
  font-family: var(--%NS%landing-code-font);
  font-size: 13px;
  user-select: none;
}

.install-note[_ngcontent-%COMP%] {
  min-height: 20px;
  margin-top: 8px;
  font-size: 12px;
}

.copy-feedback[_ngcontent-%COMP%] {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  margin: -1px;
  padding: 0;
  border: 0;
  clip-path: inset(50%);
  white-space: nowrap;
}

.package-badges[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 23px;
}
.package-badges[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], 
.package-badges[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {
  display: block;
}
.package-badges[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {
  min-height: 24px;
  padding-block: 2px;
}

.hero-demo[_ngcontent-%COMP%] {
  min-width: 0;
}

.demo-caption[_ngcontent-%COMP%] {
  margin-top: 14px;
  font-size: 12px;
  text-align: center;
}

.capabilities[_ngcontent-%COMP%] {
  padding-block: 80px;
  border-block: 1px solid var(--%NS%landing-line);
  background: var(--%NS%landing-surface);
}

.capabilities-layout[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.06fr);
  gap: 100px;
}

.section-intro[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] {
  max-width: 390px;
  margin-block: 20px;
}

.text-link[_ngcontent-%COMP%] {
  display: inline-flex;
  min-height: 30px;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
}
.text-link[_ngcontent-%COMP%]:hover {
  text-decoration: underline;
}

.composition[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  margin-top: 36px;
  color: var(--%NS%landing-muted);
  font-size: 13px;
}
.composition[_ngcontent-%COMP%]    > code[_ngcontent-%COMP%] {
  color: var(--%NS%landing-accent);
}

.composition-branch[_ngcontent-%COMP%], 
.composition-leaf[_ngcontent-%COMP%] {
  position: relative;
  margin-left: 8px;
  padding-left: 25px;
}
.composition-branch[_ngcontent-%COMP%]::before, 
.composition-leaf[_ngcontent-%COMP%]::before {
  position: absolute;
  top: -10px;
  left: 0;
  width: 16px;
  height: 23px;
  border-bottom: 1px solid var(--%NS%landing-line);
  border-left: 1px solid var(--%NS%landing-line);
  content: "";
}

.composition-leaf[_ngcontent-%COMP%] {
  margin-left: 41px;
}

.feature-list[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] {
  padding-block: 26px;
  border-bottom: 1px solid var(--%NS%landing-line);
}
.feature-list[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]:first-child {
  padding-top: 0;
}
.feature-list[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}
.feature-list[_ngcontent-%COMP%]   article[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin-block: 10px 9px;
  font-size: 15px;
}

.getting-started[_ngcontent-%COMP%] {
  padding-block: 82px 88px;
}

.getting-started-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin-top: 14px;
}

.steps[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 42px;
  margin: 44px 0 0;
  padding: 0;
  list-style: none;
}
.steps[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {
  min-width: 0;
}
.steps[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {
  margin-top: 17px;
}
.steps[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  min-height: 78px;
  margin-top: 12px;
  font-size: 15px;
}

.step-number[_ngcontent-%COMP%] {
  display: grid;
  width: 30px;
  height: 30px;
  place-items: center;
  border: 1px solid var(--%NS%landing-line);
  border-radius: 50%;
  color: var(--%NS%landing-accent);
  font-size: 13px;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.step-code[_ngcontent-%COMP%] {
  display: block;
  margin-block: 16px 12px;
  padding-block: 12px;
  border-block: 1px solid var(--%NS%landing-line);
  font-size: 12px;
  overflow-wrap: anywhere;
}

.closing[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  margin-bottom: 72px;
  padding: 38px 42px;
  border-radius: 12px;
  background: var(--%NS%landing-surface);
}
.closing[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {
  font-size: 30px;
}
.closing[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
  margin-top: 8px;
  font-size: 15px;
}
.closing[_ngcontent-%COMP%]   .button[_ngcontent-%COMP%] {
  flex-shrink: 0;
}

@media (max-width: 1100px) {
  .hero[_ngcontent-%COMP%] {
    gap: 32px;
    padding-top: 72px;
  }
  .capabilities-layout[_ngcontent-%COMP%] {
    gap: 60px;
  }
}
@media (max-width: 800px) {
  .page-width[_ngcontent-%COMP%] {
    width: calc(100% - 48px);
  }
  .hero[_ngcontent-%COMP%] {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
    padding-block: 54px 50px;
  }
  h1[_ngcontent-%COMP%] {
    font-size: clamp(36px, 6.5vw, 54px);
  }
  .hero-description[_ngcontent-%COMP%] {
    max-width: 540px;
  }
  .install[_ngcontent-%COMP%] {
    max-width: 510px;
  }
  .install-command[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {
    width: 44px;
    height: 44px;
  }
  .capabilities[_ngcontent-%COMP%] {
    padding-block: 52px;
  }
  .capabilities-layout[_ngcontent-%COMP%] {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
  }
  .composition[_ngcontent-%COMP%] {
    display: none;
  }
  .section-intro[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] {
    max-width: 540px;
  }
  .steps[_ngcontent-%COMP%] {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
    margin-top: 32px;
  }
  .steps[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {
    min-height: 0;
  }
  .getting-started[_ngcontent-%COMP%] {
    padding-block: 52px;
  }
  .closing[_ngcontent-%COMP%] {
    align-items: flex-start;
    flex-direction: column;
    gap: 24px;
    margin-bottom: 40px;
    padding: 28px;
  }
}
@media (max-width: 380px) {
  h1[_ngcontent-%COMP%] {
    font-size: clamp(30px, 8.5vw, 32px);
  }
  .hero[_ngcontent-%COMP%] {
    gap: 28px;
    padding-top: 36px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .button[_ngcontent-%COMP%] {
    transition: none;
  }
}`]})}}];export{ae as default};