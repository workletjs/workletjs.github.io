import{$t as e,An as t,Ar as n,Bt as r,Ct as i,Dn as a,Dt as o,Ft as s,Gn as c,Gt as l,Kn as u,Kt as d,N as f,On as p,Qt as m,Sn as h,Sr as g,Tr as ee,Tt as _,Vn as v,Vt as y,_t as b,an as x,bt as S,ct as te,d as C,en as w,fr as T,gt as E,ht as D,in as ne,jn as re,kn as O,kr as k,lt as A,nn as j,or as ie,pt as M,qn as ae,qt as N,sn as P,tn as oe,vt as se,wn as ce,wt as F,x as I,xt as L,zt as R}from"./_debug_node-chunk-PklpZaxa.js";import{h as z,n as B,o as V,t as H,y as U}from"./core-BknD2leg.js";import{h as W,l as G,p as le,v as ue}from"./forms-H43li-Y5.js";import{n as de}from"./_focus-monitor-chunk-DdG425XR.js";import{i as fe,r as pe}from"./rxjs-interop-DZJv3-kV.js";import{n as me}from"./_element-chunk-CUA-gAtl.js";import{t as K}from"./bidi-BDMm93jr.js";import{t as q}from"./_id-generator-chunk-6Q1uLM9O.js";import{r as he,s as ge,t as _e}from"./_structural-styles-chunk-_J0kCkEQ.js";import{n as ve,r as ye,t as J}from"./select-C2UTehPR.js";import{i as be,t as xe}from"./form-field-CJ-Xjboe.js";import{t as Se}from"./_internal-form-field-chunk-vd1hrdt_.js";import{l as Ce}from"./Layer-C8_o4cG9.js";import{t as we}from"./tile-oIxUH8Gi.js";import{t as Te}from"./map.module-DjpnpJWi.js";import{t as Ee}from"./tile-layer.module-DjpnpJWi.js";import{t as De}from"./view-DOG_3RIk.js";import{t as Oe}from"./view.module-DjpnpJWi.js";import{t as ke}from"./osm-BrEc0kf_.js";import{t as Ae}from"./osm-source.module-DjpnpJWi.js";import{n as Y,t as je}from"./select-DcxxIKAz.js";import{n as Me,s as Ne,t as Pe}from"./vector-DzbCZUTv.js";import{t as Fe}from"./vector-layer.module-DjpnpJWi.js";import{t as Ie}from"./draw-qorKgAm7.js";import{n as Le,t as Re}from"./modify-iBrt_x7c.js";import{n as ze,t as Be}from"./snap-ClW0XhAf.js";import{t as Ve}from"./draw-interaction.module-DjpnpJWi.js";var He=(()=>{class e{_listeners=[];notify(e,t){for(let n of this._listeners)n(e,t)}listen(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(t=>e!==t)}}ngOnDestroy(){this._listeners=[]}static ɵfac=function(t){return new(t||e)};static ɵprov=o({token:e,factory:e.ɵfac})}return e})(),X=class{source;value;constructor(e,t){this.source=e,this.value=t}},Ue={provide:le,useExisting:ie(()=>Q),multi:!0},Z=new c(`MatRadioGroup`),We=new c(`mat-radio-default-options`,{providedIn:`root`,factory:()=>({color:`accent`,disabledInteractive:!1})}),Q=(()=>{class e{_changeDetector=T(H);_value=null;_name=T(q).getId(`mat-radio-group-`);_selected=null;_isInitialized=!1;_labelPosition=`after`;_disabled=!1;_required=!1;_buttonChanges;_controlValueAccessorChangeFn=()=>{};onTouched=()=>{};change=new v;_radios;color;get name(){return this._name}set name(e){this._name=e,this._updateRadioButtonNames()}get labelPosition(){return this._labelPosition}set labelPosition(e){this._labelPosition=e===`before`?`before`:`after`,this._markRadiosForCheck()}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this._updateSelectedRadioFromValue(),this._checkSelectedRadioButton())}_checkSelectedRadioButton(){this._selected&&!this._selected.checked&&(this._selected.checked=!0)}get selected(){return this._selected}set selected(e){this._selected=e,this.value=e?e.value:null,this._checkSelectedRadioButton()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markRadiosForCheck()}get required(){return this._required}set required(e){this._required=e,this._markRadiosForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markRadiosForCheck()}_disabledInteractive=!1;ngAfterContentInit(){this._isInitialized=!0,this._buttonChanges=this._radios.changes.subscribe(()=>{this.selected&&!this._radios.find(e=>e===this.selected)&&(this._selected=null)})}ngOnDestroy(){this._buttonChanges?.unsubscribe()}_touch(){this.onTouched&&this.onTouched()}_updateRadioButtonNames(){this._radios&&this._radios.forEach(e=>{e.name=this.name,e._markForCheck()})}_updateSelectedRadioFromValue(){let e=this._selected!==null&&this._selected.value===this._value;this._radios&&!e&&(this._selected=null,this._radios.forEach(e=>{e.checked=this.value===e.value,e.checked&&(this._selected=e)}))}_emitChangeEvent(){this._isInitialized&&this.change.emit(new X(this._selected,this._value))}_markRadiosForCheck(){this._radios&&this._radios.forEach(e=>e._markForCheck())}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this.onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetector.markForCheck()}static ɵfac=function(t){return new(t||e)};static ɵdir=F({type:e,selectors:[[`mat-radio-group`]],contentQueries:function(e,t,n){if(e&1&&se(n,$,5),e&2){let e;x(e=d())&&(t._radios=e)}},hostAttrs:[`role`,`radiogroup`,1,`mat-mdc-radio-group`],inputs:{color:`color`,name:`name`,labelPosition:`labelPosition`,value:`value`,selected:`selected`,disabled:[2,`disabled`,`disabled`,V],required:[2,`required`,`required`,V],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,V]},outputs:{change:`change`},exportAs:[`matRadioGroup`],features:[te([Ue,{provide:Z,useExisting:e}])]})}return e})(),$=(()=>{class n{_elementRef=T(C);_changeDetector=T(H);_focusMonitor=T(de);_radioDispatcher=T(He);_defaultOptions=T(We,{optional:!0});_ngZone=T(ae);_renderer=T(I);_uniqueId=T(q).getId(`mat-radio-`);_cleanupClick;id=this._uniqueId;name;ariaLabel;ariaLabelledby;ariaDescribedby;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked!==e&&(this._checked=e,e&&this.radioGroup&&this.radioGroup.value!==this.value?this.radioGroup.selected=this:!e&&this.radioGroup&&this.radioGroup.value===this.value&&(this.radioGroup.selected=null),e&&this._radioDispatcher.notify(this.id,this.name),this._changeDetector.markForCheck())}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this.radioGroup!==null&&(this.checked||=this.radioGroup.value===e,this.checked&&(this.radioGroup.selected=this)))}get labelPosition(){return this._labelPosition||this.radioGroup&&this.radioGroup.labelPosition||`after`}set labelPosition(e){this._labelPosition=e}_labelPosition;get disabled(){return this._disabled||this.radioGroup!==null&&this.radioGroup.disabled}set disabled(e){this._setDisabled(e)}get required(){return this._required||this.radioGroup&&this.radioGroup.required}set required(e){e!==this._required&&this._changeDetector.markForCheck(),this._required=e}get color(){return this._color||this.radioGroup&&this.radioGroup.color||this._defaultOptions&&this._defaultOptions.color||`accent`}set color(e){this._color=e}_color;get disabledInteractive(){return this._disabledInteractive||this.radioGroup!==null&&this.radioGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new v;radioGroup;get inputId(){return`${this.id||this._uniqueId}-input`}_checked=!1;_disabled=!1;_required=!1;_value=null;_removeUniqueSelectionListener=()=>{};_previousTabIndex;_inputElement;_rippleTrigger;_noopAnimations=ge();_injector=T(u);constructor(){T(me).load(_e);let e=T(Z,{optional:!0}),t=T(new B(`tabindex`),{optional:!0});this.radioGroup=e,this._disabledInteractive=this._defaultOptions?.disabledInteractive??!1,t&&(this.tabIndex=z(t,0))}focus(e,t){t?this._focusMonitor.focusVia(this._inputElement,t,e):this._inputElement.nativeElement.focus(e)}_markForCheck(){this._changeDetector.markForCheck()}ngOnInit(){this.radioGroup&&(this.checked=this.radioGroup.value===this._value,this.checked&&(this.radioGroup.selected=this),this.name=this.radioGroup.name),this._removeUniqueSelectionListener=this._radioDispatcher.listen((e,t)=>{e!==this.id&&t===this.name&&(this.checked=!1)})}ngDoCheck(){this._updateTabIndex()}ngAfterViewInit(){this._updateTabIndex(),this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{!e&&this.radioGroup&&this.radioGroup._touch()}),this._ngZone.runOutsideAngular(()=>{this._cleanupClick=this._renderer.listen(this._inputElement.nativeElement,`click`,this._onInputClick)})}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._removeUniqueSelectionListener()}_emitChangeEvent(){this.change.emit(new X(this,this._value))}_isRippleDisabled(){return this.disableRipple||this.disabled}_onInputInteraction(e){if(e.stopPropagation(),!this.checked&&!this.disabled){let e=this.radioGroup&&this.value!==this.radioGroup.value;this.checked=!0,this._emitChangeEvent(),this.radioGroup&&(this.radioGroup._controlValueAccessorChangeFn(this.value),e&&this.radioGroup._emitChangeEvent())}}_setDisabled(e){this._disabled!==e&&(this._disabled=e,this._changeDetector.markForCheck())}_onInputClick=e=>{this.disabled&&this.disabledInteractive&&e.preventDefault()};_updateTabIndex(){let e=this.radioGroup,t;if(t=!e||!e.selected||this.disabled||e.selected===this?this.tabIndex:-1,t!==this._previousTabIndex){let n=this._inputElement?.nativeElement;n&&(n.setAttribute(`tabindex`,t+``),this._previousTabIndex=t,f(()=>{queueMicrotask(()=>{e&&e.selected&&e.selected!==this&&document.activeElement===n&&(e.selected?._inputElement.nativeElement.focus(),document.activeElement===n&&this._inputElement.nativeElement.blur())})},{injector:this._injector}))}}static ɵfac=function(e){return new(e||n)};static ɵcmp=(function(){let a=[`input`],o=[`formField`];return i({type:n,selectors:[[`mat-radio-button`]],viewQuery:function(e,n){if(e&1&&t(a,5)(o,7,C),e&2){let e;x(e=d())&&(n._inputElement=e.first),x(e=d())&&(n._rippleTrigger=e.first)}},hostAttrs:[1,`mat-mdc-radio-button`],hostVars:19,hostBindings:function(e,t){e&1&&l(`focus`,function(){return t._inputElement.nativeElement.focus()}),e&2&&(M(`id`,t.id)(`tabindex`,null)(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null),D(`mat-primary`,t.color===`primary`)(`mat-accent`,t.color===`accent`)(`mat-warn`,t.color===`warn`)(`mat-mdc-radio-checked`,t.checked)(`mat-mdc-radio-disabled`,t.disabled)(`mat-mdc-radio-disabled-interactive`,t.disabledInteractive)(`_mat-animation-noopable`,t._noopAnimations))},inputs:{id:`id`,name:`name`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],disableRipple:[2,`disableRipple`,`disableRipple`,V],tabIndex:[2,`tabIndex`,`tabIndex`,e=>e==null?0:z(e)],checked:[2,`checked`,`checked`,V],value:`value`,labelPosition:`labelPosition`,disabled:[2,`disabled`,`disabled`,V],required:[2,`required`,`required`,V],color:`color`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,V]},outputs:{change:`change`},exportAs:[`matRadioButton`],ngContentSelectors:[`*`],decls:13,vars:17,consts:[[`formField`,``],[`input`,``],[`mat-internal-form-field`,``,3,`labelPosition`,`for`],[1,`mdc-radio`],[1,`mat-mdc-radio-touch-target`],[`type`,`radio`,`aria-invalid`,`false`,1,`mdc-radio__native-control`,3,`change`,`id`,`checked`,`disabled`,`required`],[`aria-hidden`,`true`,1,`mdc-radio__background`],[1,`mdc-radio__outer-circle`],[1,`mdc-radio__inner-circle`],[`mat-ripple`,``,`aria-hidden`,`true`,1,`mat-radio-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mat-ripple-element`,`mat-radio-persistent-ripple`],[1,`mat-internal-form-field-label`,`mdc-label`]],template:function(t,n){t&1&&(e(),r(0,`label`,2,0)(2,`span`,3),s(3,`span`,4),r(4,`input`,5,1),l(`change`,function(e){return n._onInputInteraction(e)}),R(),r(6,`span`,6),s(7,`span`,7)(8,`span`,8),R(),r(9,`span`,9),s(10,`span`,10),R()(),r(11,`span`,11),m(12),R()()),t&2&&(w(`labelPosition`,n.labelPosition)(`for`,n.inputId),A(2),D(`mdc-radio--disabled`,n.disabled),A(2),w(`id`,n.inputId)(`checked`,n.checked)(`disabled`,n.disabled&&!n.disabledInteractive)(`required`,n.required),M(`name`,n.name)(`value`,n.value)(`aria-label`,n.ariaLabel)(`aria-labelledby`,n.ariaLabelledby)(`aria-describedby`,n.ariaDescribedby)(`aria-disabled`,n.disabled&&n.disabledInteractive?`true`:null),A(5),w(`matRippleTrigger`,n._rippleTrigger.nativeElement)(`matRippleDisabled`,n._isRippleDisabled())(`matRippleCentered`,!0))},dependencies:[he,Se],styles:[`.mat-mdc-radio-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-radio-button .mdc-radio {
  display: inline-block;
  position: relative;
  flex: 0 0 auto;
  box-sizing: content-box;
  width: 20px;
  height: 20px;
  will-change: opacity, transform, border-color, color;
  padding: calc((var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
  cursor: pointer;
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]):not(:focus) ~ .mdc-radio__background::before {
  opacity: 0.04;
  transform: scale(1);
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-hover-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-hover-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-hover-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-pressed-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-pressed-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-pressed-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__background {
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  width: 20px;
  height: 20px;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  position: absolute;
  transform: scale(0, 0);
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
  content: "";
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
  top: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
  left: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
}
.mat-mdc-radio-button .mdc-radio__outer-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border-width: 2px;
  border-style: solid;
  border-radius: 50%;
  transition: border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-radio-button .mdc-radio__inner-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  transform: scale(0);
  border-radius: 50%;
  transition: transform 90ms cubic-bezier(0.4, 0, 0.6, 1), background-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
@media (forced-colors: active) {
  .mat-mdc-radio-button .mdc-radio__inner-circle {
    background-color: CanvasText !important;
  }
}
.mat-mdc-radio-button .mdc-radio__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  top: 0;
  right: 0;
  left: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:focus + .mdc-radio__background::before {
  transform: scale(1);
  opacity: 0.12;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-unselected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  cursor: default;
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface, currentColor));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-focus-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-focus-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  transform: scale(0.5);
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled {
  pointer-events: auto;
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-unselected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--%NS%disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--%NS%disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface, currentColor));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__background::before,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__outer-circle,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__inner-circle {
  transition: none !important;
}
.mat-mdc-radio-button .mat-internal-form-field-label:empty {
  display: none;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button.mat-mdc-radio-checked .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-checked .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-checked-ripple-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mat-internal-form-field {
  color: var(--%NS%mat-radio-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-radio-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-radio-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-radio-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-radio-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-radio-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
  cursor: pointer;
}
.mat-mdc-radio-button .mdc-radio--disabled + .mat-internal-form-field-label {
  color: var(--%NS%mat-radio-disabled-label-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-radio-button .mat-radio-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: 50%;
}
.mat-mdc-radio-button .mat-radio-ripple > .mat-ripple-element {
  opacity: 0.14;
}
.mat-mdc-radio-button .mat-radio-ripple::before {
  border-radius: 50%;
}
.mat-mdc-radio-button .mdc-radio > .mdc-radio__native-control:focus:enabled:not(:checked) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-focus-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button.cdk-focused .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-radio-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-radio-disabled.mat-mdc-radio-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-radio-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-radio-touch-target-size, 48px);
  width: var(--%NS%mat-radio-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-radio-touch-target-display, block);
}
[dir=rtl] .mat-mdc-radio-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})})()}return n})(),Ge=(()=>{class e{static ɵfac=function(t){return new(t||e)};static ɵmod=_({type:e,imports:[Q,$],exports:[K,Q,$]});static ɵinj=ee({imports:[$,K]})}return e})(),Ke=e=>[e,46e5],qe=()=>({"fill-color":`rgba(255, 255, 255, 0.2)`,"stroke-color":`#ffcc33`,"stroke-width":2,"circle-radius":7,"circle-fill-color":`#ffcc33`});function Je(e,t){if(e&1&&s(0,`wol-modify-interaction`,6),e&2){let e=N();w(`wolActive`,e.interactionType()===`modify`)(`wolFeatures`,t.getFeatures())}}function Ye(e,t){if(e&1){let e=y();s(0,`wol-draw-interaction`,18)(1,`wol-draw-interaction`,18)(2,`wol-draw-interaction`,18)(3,`wol-draw-interaction`,18),r(4,`wol-snap-interaction`,19),l(`wolSnap`,function(){n(e);let t=N();return k(t.snapped.set(!0))})(`wolUnsnap`,function(){n(e);let t=N();return k(t.snapped.set(!1))}),R()}if(e&2){let e=t,n=N();w(`wolActive`,n.interactionType()===`draw`&&n.drawType()===`Point`)(`wolType`,`Point`)(`wolSource`,e),A(),w(`wolActive`,n.interactionType()===`draw`&&n.drawType()===`LineString`)(`wolType`,`LineString`)(`wolSource`,e),A(),w(`wolActive`,n.interactionType()===`draw`&&n.drawType()===`Polygon`)(`wolType`,`Polygon`)(`wolSource`,e),A(),w(`wolActive`,n.interactionType()===`draw`&&n.drawType()===`Circle`)(`wolType`,`Circle`)(`wolSource`,e),A(),w(`wolSource`,e)(`wolIntersection`,!0)}}var Xe=class e{interactionType=g(`draw`);drawType=g(`Point`);snapped=g(!1);selectRef=U.required(Y);constructor(){fe(this.interactionType).pipe(pe()).subscribe(()=>{let e=this.selectRef().getInstance();if(!e)return;let t=e.getFeatures();t.forEach(e=>{t.remove(e)})})}static ɵfac=function(t){return new(t||e)};static ɵcmp=i({type:e,selectors:[[`wol-snap-interaction-example`]],viewQuery:function(e,t){e&1&&re(t.selectRef,Y,5),e&2&&ne()},decls:31,vars:16,consts:[[`vectorSourceRef`,``],[`selectRef`,``],[1,`h-96`],[3,`wolZoom`,`wolCenter`],[3,`wolStyle`],[3,`wolActive`],[3,`wolActive`,`wolFeatures`],[1,`mt-4`],[1,`flex`,`flex-col`,3,`ngModelChange`,`ngModel`],[`value`,`draw`],[1,`flex`,`items-center`,`gap-4`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`],[3,`ngModelChange`,`ngModel`],[`value`,`Point`],[`value`,`LineString`],[`value`,`Polygon`],[`value`,`Circle`],[`value`,`modify`],[3,`wolActive`,`wolType`,`wolSource`],[3,`wolSnap`,`wolUnsnap`,`wolSource`,`wolIntersection`]],template:function(e,t){if(e&1){let e=y();r(0,`wol-map`,2),s(1,`wol-view`,3),r(2,`wol-tile-layer`),s(3,`wol-osm-source`),R(),r(4,`wol-vector-layer`,4),s(5,`wol-vector-source`,null,0),R(),s(7,`wol-select-interaction`,5,1),b(9,Je,1,2,`wol-modify-interaction`,6),b(10,Ye,5,14),R(),r(11,`div`,7),h(12),R(),r(13,`div`,7)(14,`mat-radio-group`,8),L(),p(`ngModelChange`,function(r){return n(e),a(t.interactionType,r)||(t.interactionType=r),k(r)}),r(15,`mat-radio-button`,9)(16,`div`,10)(17,`span`),h(18,`Draw`),R(),r(19,`mat-form-field`,11)(20,`mat-select`,12),L(),p(`ngModelChange`,function(r){return n(e),a(t.drawType,r)||(t.drawType=r),k(r)}),r(21,`mat-option`,13),h(22,`Point`),R(),r(23,`mat-option`,14),h(24,`LineString`),R(),r(25,`mat-option`,15),h(26,`Polygon`),R(),r(27,`mat-option`,16),h(28,`Circle`),R()()()()(),r(29,`mat-radio-button`,17),h(30,`Modify`),R()()()}if(e&2){let e,n,r=P(6),i=P(8);D(`cursor-grabbing`,t.snapped())(`cursor-default`,!t.snapped()),A(),w(`wolZoom`,4)(`wolCenter`,j(13,Ke,-11e6)),A(3),w(`wolStyle`,oe(15,qe)),A(3),w(`wolActive`,t.interactionType()===`modify`),A(2),E((e=i.getInstance())?9:-1,e),A(),E((n=r.vectorSourceInstance())?10:-1,n),A(2),ce(`Snapped: `,t.snapped()),A(2),O(`ngModel`,t.interactionType),S(),A(6),O(`ngModel`,t.drawType),S()}},dependencies:[G,W,ue,xe,be,J,ve,ye,Ge,Q,$,Te,Ce,Oe,De,Ve,Ie,Re,Le,je,Y,Be,ze,Ee,we,Fe,Ne,Pe,Me,Ae,ke],encapsulation:2})};export{Xe as t};