import{An as e,Er as t,Ht as n,Lt as r,Tt as i,Vt as a,dt as o,jn as s,kn as c,nn as l,qt as u,rn as d,wn as f}from"./_debug_node-chunk-BsN_wTg3.js";import{t as p}from"./_router_module-chunk-D7QVhYmX.js";import{t as m}from"./button-BC5KbGIF.js";import{l as h}from"./Layer-CAyoANq1.js";import{t as g}from"./tile-CGHuDllp.js";import{t as _}from"./map.module-Dy3DC1Qe.js";import{t as v}from"./tile-layer.module-Dy3DC1Qe.js";import{t as y}from"./view-DTkCz5MT.js";import{t as b}from"./view.module-Dy3DC1Qe.js";import{t as x}from"./osm-KYehCUp2.js";import{t as S}from"./osm-source.module-Dy3DC1Qe.js";var C=()=>[0,0],w=class w{zoom=t(2);zoomIn(){this.zoom.update(e=>e+1)}zoomOut(){this.zoom.update(e=>e-1)}static ɵfac=function(e){return new(e||w)};static ɵcmp=i({type:w,selectors:[[`wol-accessible-map-example`]],decls:11,vars:3,consts:[[`routerLink`,`./`,`fragment`,`accessible-map-fragment`,1,`skiplink`],[`tabindex`,`0`,`id`,`accessible-map-fragment`,1,`m-0.5`,`h-96`,`outline-blue-700`,`focus:outline`,`focus:outline-2`],[3,`wolZoomChange`,`wolCenter`,`wolZoom`],[1,`mt-4`,`flex`,`gap-2`],[`matButton`,`tonal`,3,`click`]],template:function(t,i){t&1&&(n(0,`a`,0),f(1,`Go to map`),a(),n(2,`wol-map`,1)(3,`wol-view`,2),e(`wolZoomChange`,function(e){return c(i.zoom,e)||(i.zoom=e),e}),a(),n(4,`wol-tile-layer`),r(5,`wol-osm-source`),a()(),n(6,`div`,3)(7,`button`,4),u(`click`,function(){return i.zoomOut()}),f(8,`Zoom out`),a(),n(9,`button`,4),u(`click`,function(){return i.zoomIn()}),f(10,`Zoom in`),a()()),t&2&&(o(3),l(`wolCenter`,d(2,C)),s(`wolZoom`,i.zoom))},dependencies:[p,m,_,h,b,y,v,g,S,x],styles:[`[_nghost-%COMP%]   .skiplink[_ngcontent-%COMP%] {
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