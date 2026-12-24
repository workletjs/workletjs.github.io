import{Bt as e,Ct as t,Dn as n,Ft as r,Gt as i,On as a,Sn as o,Sr as s,en as c,kn as l,lt as u,tn as d,zt as f}from"./_debug_node-chunk-PklpZaxa.js";import{t as p}from"./_router_module-chunk-BYxuR8U-.js";import{t as m}from"./_button-chunk-DlgqNwb0.js";import{l as h}from"./Layer-C8_o4cG9.js";import{t as g}from"./tile-oIxUH8Gi.js";import{t as _}from"./map.module-DjpnpJWi.js";import{t as v}from"./tile-layer.module-DjpnpJWi.js";import{t as y}from"./view-DOG_3RIk.js";import{t as b}from"./view.module-DjpnpJWi.js";import{t as x}from"./osm-BrEc0kf_.js";import{t as S}from"./osm-source.module-DjpnpJWi.js";var C=()=>[0,0],w=class w{zoom=s(2);zoomIn(){this.zoom.update(e=>e+1)}zoomOut(){this.zoom.update(e=>e-1)}static ɵfac=function(e){return new(e||w)};static ɵcmp=t({type:w,selectors:[[`wol-accessible-map-example`]],decls:11,vars:3,consts:[[`routerLink`,`./`,`fragment`,`accessible-map-fragment`,1,`skiplink`],[`tabindex`,`0`,`id`,`accessible-map-fragment`,1,`m-0.5`,`h-96`,`outline-blue-700`,`focus:outline`,`focus:outline-2`],[3,`wolZoomChange`,`wolCenter`,`wolZoom`],[1,`mt-4`,`flex`,`gap-2`],[`matButton`,`tonal`,3,`click`]],template:function(t,s){t&1&&(e(0,`a`,0),o(1,`Go to map`),f(),e(2,`wol-map`,1)(3,`wol-view`,2),a(`wolZoomChange`,function(e){return n(s.zoom,e)||(s.zoom=e),e}),f(),e(4,`wol-tile-layer`),r(5,`wol-osm-source`),f()(),e(6,`div`,3)(7,`button`,4),i(`click`,function(){return s.zoomOut()}),o(8,`Zoom out`),f(),e(9,`button`,4),i(`click`,function(){return s.zoomIn()}),o(10,`Zoom in`),f()()),t&2&&(u(3),c(`wolCenter`,d(2,C)),l(`wolZoom`,s.zoom))},dependencies:[p,m,_,h,b,y,v,g,S,x],styles:[`[_nghost-%COMP%]   .skiplink[_ngcontent-%COMP%] {
  position: absolute;
  clip: rect(1px, 1px, 1px, 1px);
  padding: 0;
  border: 0;
  height: 1px;
  width: 1px;
  overflow: hidden;
}

[_nghost-%COMP%]   .skiplink[_ngcontent-%COMP%]:focus {
  clip: auto;
  height: auto;
  width: auto;
  background-color: #fff;
  padding: 0.3em;
}`],changeDetection:1})};export{w as t};