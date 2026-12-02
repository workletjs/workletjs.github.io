import{An as e,Ct as t,Dt as n,En as r,Er as i,Et as a,Ht as o,Jn as s,Jt as c,Lt as l,Mn as ee,Nn as u,Nr as d,P as te,Pr as f,S as ne,St as p,Tt as m,Un as h,Ut as g,Vt as _,Yn as v,Yt as y,_t as b,bt as x,dt as S,en as re,f as C,hr as w,ht as T,in as E,jn as D,kn as O,kr as k,kt as A,ln as j,lr as ie,nn as M,on as ae,qn as N,qt as P,rn as oe,sn as F,tn as se,ut as ce,vt as I,wn as L,yt as R}from"./_debug_node-chunk-BsN_wTg3.js";import{h as z,n as B,o as V,t as H,y as U}from"./core-DcCHwaYz.js";import{o as W,t as G}from"./bidi-DIDTWTgj.js";import{g as le,m as ue,u as de,y as fe}from"./forms-BrwmHIDZ.js";import{r as pe,s as me,t as he}from"./_structural-styles-chunk-CC7bh0pC.js";import{i as ge,r as _e}from"./rxjs-interop-Bfuso8Ep.js";import{t as K}from"./_id-generator-chunk-BWb83lkS.js";import{n as ve}from"./_focus-monitor-chunk-DSykvS2U.js";import{i as ye,t as be}from"./form-field-BiO8SGdR.js";import{n as xe,r as Se,t as Ce}from"./select-lrncMJ91.js";import{t as q}from"./_ripple-module-chunk-YJhL45Gv.js";import{t as we}from"./_internal-form-field-chunk-B1tvIxy9.js";import{l as Te}from"./Layer-CAyoANq1.js";import{t as Ee}from"./tile-CGHuDllp.js";import{t as De}from"./map.module-Dy3DC1Qe.js";import{t as Oe}from"./tile-layer.module-Dy3DC1Qe.js";import{t as ke}from"./view-DTkCz5MT.js";import{t as Ae}from"./view.module-Dy3DC1Qe.js";import{t as je}from"./osm-KYehCUp2.js";import{t as Me}from"./osm-source.module-Dy3DC1Qe.js";import{n as J,t as Ne}from"./select-CCuwkonW.js";import{n as Pe,s as Fe,t as Ie}from"./vector-CHq4zRsk.js";import{t as Le}from"./vector-layer.module-Dy3DC1Qe.js";import{t as Re}from"./draw-BAEHa_QS.js";import{n as ze,t as Be}from"./modify-DOZ5E_Kq.js";import{n as Ve,t as He}from"./snap-C2T0XsNM.js";import{t as Ue}from"./draw-interaction.module-Dy3DC1Qe.js";var We=(()=>{class e{_listeners=[];notify(e,t){for(let n of this._listeners)n(e,t)}listen(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(t=>e!==t)}}ngOnDestroy(){this._listeners=[]}static ɵfac=function(t){return new(t||e)};static ɵprov=A({token:e,factory:e.ɵfac})}return e})(),Y=class{source;value;constructor(e,t){this.source=e,this.value=t}},X={provide:ue,useExisting:ie(()=>Q),multi:!0},Z=new N(`MatRadioGroup`),Ge=new N(`mat-radio-default-options`,{providedIn:`root`,factory:()=>({color:`accent`,disabledInteractive:!1})}),Q=(()=>{class e{_changeDetector=w(H);_value=null;_name=w(K).getId(`mat-radio-group-`);_selected=null;_isInitialized=!1;_labelPosition=`after`;_disabled=!1;_required=!1;_buttonChanges;_controlValueAccessorChangeFn=()=>{};onTouched=()=>{};change=new h;_radios;color;get name(){return this._name}set name(e){this._name=e,this._updateRadioButtonNames()}get labelPosition(){return this._labelPosition}set labelPosition(e){this._labelPosition=e===`before`?`before`:`after`,this._markRadiosForCheck()}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this._updateSelectedRadioFromValue(),this._checkSelectedRadioButton())}_checkSelectedRadioButton(){this._selected&&!this._selected.checked&&(this._selected.checked=!0)}get selected(){return this._selected}set selected(e){this._selected=e,this.value=e?e.value:null,this._checkSelectedRadioButton()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markRadiosForCheck()}get required(){return this._required}set required(e){this._required=e,this._markRadiosForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markRadiosForCheck()}_disabledInteractive=!1;ngAfterContentInit(){this._isInitialized=!0,this._buttonChanges=this._radios.changes.subscribe(()=>{this.selected&&!this._radios.find(e=>e===this.selected)&&(this._selected=null)})}ngOnDestroy(){this._buttonChanges?.unsubscribe()}_touch(){this.onTouched&&this.onTouched()}_updateRadioButtonNames(){this._radios&&this._radios.forEach(e=>{e.name=this.name,e._markForCheck()})}_updateSelectedRadioFromValue(){let e=this._selected!==null&&this._selected.value===this._value;this._radios&&!e&&(this._selected=null,this._radios.forEach(e=>{e.checked=this.value===e.value,e.checked&&(this._selected=e)}))}_emitChangeEvent(){this._isInitialized&&this.change.emit(new Y(this._selected,this._value))}_markRadiosForCheck(){this._radios&&this._radios.forEach(e=>e._markForCheck())}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this.onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetector.markForCheck()}static ɵfac=function(t){return new(t||e)};static ɵdir=a({type:e,selectors:[[`mat-radio-group`]],contentQueries:function(e,t,n){if(e&1&&x(n,$,5),e&2){let e;F(e=c())&&(t._radios=e)}},hostAttrs:[`role`,`radiogroup`,1,`mat-mdc-radio-group`],inputs:{color:`color`,name:`name`,labelPosition:`labelPosition`,value:`value`,selected:`selected`,disabled:[2,`disabled`,`disabled`,V],required:[2,`required`,`required`,V],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,V]},outputs:{change:`change`},exportAs:[`matRadioGroup`],features:[ce([X,{provide:Z,useExisting:e}])]})}return e})(),$=(()=>{class e{_elementRef=w(C);_changeDetector=w(H);_focusMonitor=w(ve);_radioDispatcher=w(We);_defaultOptions=w(Ge,{optional:!0});_ngZone=w(v);_renderer=w(ne);_uniqueId=w(K).getId(`mat-radio-`);_cleanupClick;id=this._uniqueId;name;ariaLabel;ariaLabelledby;ariaDescribedby;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked!==e&&(this._checked=e,e&&this.radioGroup&&this.radioGroup.value!==this.value?this.radioGroup.selected=this:!e&&this.radioGroup&&this.radioGroup.value===this.value&&(this.radioGroup.selected=null),e&&this._radioDispatcher.notify(this.id,this.name),this._changeDetector.markForCheck())}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this.radioGroup!==null&&(this.checked||=this.radioGroup.value===e,this.checked&&(this.radioGroup.selected=this)))}get labelPosition(){return this._labelPosition||this.radioGroup&&this.radioGroup.labelPosition||`after`}set labelPosition(e){this._labelPosition=e}_labelPosition;get disabled(){return this._disabled||this.radioGroup!==null&&this.radioGroup.disabled}set disabled(e){this._setDisabled(e)}get required(){return this._required||this.radioGroup&&this.radioGroup.required}set required(e){e!==this._required&&this._changeDetector.markForCheck(),this._required=e}get color(){return this._color||this.radioGroup&&this.radioGroup.color||this._defaultOptions&&this._defaultOptions.color||`accent`}set color(e){this._color=e}_color;get disabledInteractive(){return this._disabledInteractive||this.radioGroup!==null&&this.radioGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new h;radioGroup;get inputId(){return`${this.id||this._uniqueId}-input`}_checked=!1;_disabled=!1;_required=!1;_value=null;_removeUniqueSelectionListener=()=>{};_previousTabIndex;_inputElement;_rippleTrigger;_noopAnimations=me();_injector=w(s);constructor(){w(W).load(he);let e=w(Z,{optional:!0}),t=w(new B(`tabindex`),{optional:!0});this.radioGroup=e,this._disabledInteractive=this._defaultOptions?.disabledInteractive??!1,t&&(this.tabIndex=z(t,0))}focus(e,t){t?this._focusMonitor.focusVia(this._inputElement,t,e):this._inputElement.nativeElement.focus(e)}_markForCheck(){this._changeDetector.markForCheck()}ngOnInit(){this.radioGroup&&(this.checked=this.radioGroup.value===this._value,this.checked&&(this.radioGroup.selected=this),this.name=this.radioGroup.name),this._removeUniqueSelectionListener=this._radioDispatcher.listen((e,t)=>{e!==this.id&&t===this.name&&(this.checked=!1)})}ngDoCheck(){this._updateTabIndex()}ngAfterViewInit(){this._updateTabIndex(),this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{!e&&this.radioGroup&&this.radioGroup._touch()}),this._ngZone.runOutsideAngular(()=>{this._cleanupClick=this._renderer.listen(this._inputElement.nativeElement,`click`,this._onInputClick)})}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._removeUniqueSelectionListener()}_emitChangeEvent(){this.change.emit(new Y(this,this._value))}_isRippleDisabled(){return this.disableRipple||this.disabled}_onInputInteraction(e){if(e.stopPropagation(),!this.checked&&!this.disabled){let e=this.radioGroup&&this.value!==this.radioGroup.value;this.checked=!0,this._emitChangeEvent(),this.radioGroup&&(this.radioGroup._controlValueAccessorChangeFn(this.value),e&&this.radioGroup._emitChangeEvent())}}_setDisabled(e){this._disabled!==e&&(this._disabled=e,this._changeDetector.markForCheck())}_onInputClick=e=>{this.disabled&&this.disabledInteractive&&e.preventDefault()};_updateTabIndex(){let e=this.radioGroup,t;if(t=!e||!e.selected||this.disabled||e.selected===this?this.tabIndex:-1,t!==this._previousTabIndex){let n=this._inputElement?.nativeElement;n&&(n.setAttribute(`tabindex`,t+``),this._previousTabIndex=t,te(()=>{queueMicrotask(()=>{e&&e.selected&&e.selected!==this&&document.activeElement===n&&(e.selected?._inputElement.nativeElement.focus(),document.activeElement===n&&this._inputElement.nativeElement.blur())})},{injector:this._injector}))}}static ɵfac=function(t){return new(t||e)};static ɵcmp=(function(){let t=[`input`],n=[`formField`];return m({type:e,selectors:[[`mat-radio-button`]],viewQuery:function(e,r){if(e&1&&ee(t,5)(n,7,C),e&2){let e;F(e=c())&&(r._inputElement=e.first),F(e=c())&&(r._rippleTrigger=e.first)}},hostAttrs:[1,`mat-mdc-radio-button`],hostVars:19,hostBindings:function(e,t){e&1&&P(`focus`,function(){return t._inputElement.nativeElement.focus()}),e&2&&(T(`id`,t.id)(`tabindex`,null)(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null),b(`mat-primary`,t.color===`primary`)(`mat-accent`,t.color===`accent`)(`mat-warn`,t.color===`warn`)(`mat-mdc-radio-checked`,t.checked)(`mat-mdc-radio-disabled`,t.disabled)(`mat-mdc-radio-disabled-interactive`,t.disabledInteractive)(`_mat-animation-noopable`,t._noopAnimations))},inputs:{id:`id`,name:`name`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],disableRipple:[2,`disableRipple`,`disableRipple`,V],tabIndex:[2,`tabIndex`,`tabIndex`,e=>e==null?0:z(e)],checked:[2,`checked`,`checked`,V],value:`value`,labelPosition:`labelPosition`,disabled:[2,`disabled`,`disabled`,V],required:[2,`required`,`required`,V],color:`color`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,V]},outputs:{change:`change`},exportAs:[`matRadioButton`],ngContentSelectors:[`*`],decls:13,vars:17,consts:[[`formField`,``],[`input`,``],[`mat-internal-form-field`,``,3,`labelPosition`,`for`],[1,`mdc-radio`],[1,`mat-mdc-radio-touch-target`],[`type`,`radio`,`aria-invalid`,`false`,1,`mdc-radio__native-control`,3,`change`,`id`,`checked`,`disabled`,`required`],[`aria-hidden`,`true`,1,`mdc-radio__background`],[1,`mdc-radio__outer-circle`],[1,`mdc-radio__inner-circle`],[`mat-ripple`,``,`aria-hidden`,`true`,1,`mat-radio-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mat-ripple-element`,`mat-radio-persistent-ripple`],[1,`mat-internal-form-field-label`,`mdc-label`]],template:function(e,t){e&1&&(se(),o(0,`label`,2,0)(2,`span`,3),l(3,`span`,4),o(4,`input`,5,1),P(`change`,function(e){return t._onInputInteraction(e)}),_(),o(6,`span`,6),l(7,`span`,7)(8,`span`,8),_(),o(9,`span`,9),l(10,`span`,10),_()(),o(11,`span`,11),re(12),_()()),e&2&&(M(`labelPosition`,t.labelPosition)(`for`,t.inputId),S(2),b(`mdc-radio--disabled`,t.disabled),S(2),M(`id`,t.inputId)(`checked`,t.checked)(`disabled`,t.disabled&&!t.disabledInteractive)(`required`,t.required),T(`name`,t.name)(`value`,t.value)(`aria-label`,t.ariaLabel)(`aria-labelledby`,t.ariaLabelledby)(`aria-describedby`,t.ariaDescribedby)(`aria-disabled`,t.disabled&&t.disabledInteractive?`true`:null),S(5),M(`matRippleTrigger`,t._rippleTrigger.nativeElement)(`matRippleDisabled`,t._isRippleDisabled())(`matRippleCentered`,!0))},dependencies:[pe,we],styles:[`.mat-mdc-radio-button {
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
`],encapsulation:2})})()}return e})(),Ke=(()=>{class e{static ɵfac=function(t){return new(t||e)};static ɵmod=n({type:e,imports:[q,Q,$],exports:[G,Q,$]});static ɵinj=k({imports:[q,$,G]})}return e})(),qe=e=>[e,46e5],Je=()=>({"fill-color":`rgba(255, 255, 255, 0.2)`,"stroke-color":`#ffcc33`,"stroke-width":2,"circle-radius":7,"circle-fill-color":`#ffcc33`});function Ye(e,t){if(e&1&&l(0,`wol-modify-interaction`,6),e&2){let e=y();M(`wolActive`,e.interactionType()===`modify`)(`wolFeatures`,t.getFeatures())}}function Xe(e,t){if(e&1){let e=g();l(0,`wol-draw-interaction`,18)(1,`wol-draw-interaction`,18)(2,`wol-draw-interaction`,18)(3,`wol-draw-interaction`,18),o(4,`wol-snap-interaction`,19),P(`wolSnap`,function(){f(e);let t=y();return d(t.snapped.set(!0))})(`wolUnsnap`,function(){f(e);let t=y();return d(t.snapped.set(!1))}),_()}if(e&2){let e=t,n=y();M(`wolActive`,n.interactionType()===`draw`&&n.drawType()===`Point`)(`wolType`,`Point`)(`wolSource`,e),S(),M(`wolActive`,n.interactionType()===`draw`&&n.drawType()===`LineString`)(`wolType`,`LineString`)(`wolSource`,e),S(),M(`wolActive`,n.interactionType()===`draw`&&n.drawType()===`Polygon`)(`wolType`,`Polygon`)(`wolSource`,e),S(),M(`wolActive`,n.interactionType()===`draw`&&n.drawType()===`Circle`)(`wolType`,`Circle`)(`wolSource`,e),S(),M(`wolSource`,e)(`wolIntersection`,!0)}}var Ze=class n{interactionType=i(`draw`);drawType=i(`Point`);snapped=i(!1);selectRef=U.required(J);constructor(){ge(this.interactionType).pipe(_e()).subscribe(()=>{let e=this.selectRef().getInstance();if(!e)return;let t=e.getFeatures();t.forEach(e=>{t.remove(e)})})}static ɵfac=function(e){return new(e||n)};static ɵcmp=m({type:n,selectors:[[`wol-snap-interaction-example`]],viewQuery:function(e,t){e&1&&u(t.selectRef,J,5),e&2&&ae()},decls:31,vars:16,consts:[[`vectorSourceRef`,``],[`selectRef`,``],[1,`h-96`],[3,`wolZoom`,`wolCenter`],[3,`wolStyle`],[3,`wolActive`],[3,`wolActive`,`wolFeatures`],[1,`mt-4`],[1,`flex`,`flex-col`,3,`ngModelChange`,`ngModel`],[`value`,`draw`],[1,`flex`,`items-center`,`gap-4`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`],[3,`ngModelChange`,`ngModel`],[`value`,`Point`],[`value`,`LineString`],[`value`,`Polygon`],[`value`,`Circle`],[`value`,`modify`],[3,`wolActive`,`wolType`,`wolSource`],[3,`wolSnap`,`wolUnsnap`,`wolSource`,`wolIntersection`]],template:function(n,i){if(n&1){let n=g();o(0,`wol-map`,2),l(1,`wol-view`,3),o(2,`wol-tile-layer`),l(3,`wol-osm-source`),_(),o(4,`wol-vector-layer`,4),l(5,`wol-vector-source`,null,0),_(),l(7,`wol-select-interaction`,5,1),R(9,Ye,1,2,`wol-modify-interaction`,6),R(10,Xe,5,14),_(),o(11,`div`,7),L(12),_(),o(13,`div`,7)(14,`mat-radio-group`,8),t(),e(`ngModelChange`,function(e){return f(n),O(i.interactionType,e)||(i.interactionType=e),d(e)}),o(15,`mat-radio-button`,9)(16,`div`,10)(17,`span`),L(18,`Draw`),_(),o(19,`mat-form-field`,11)(20,`mat-select`,12),t(),e(`ngModelChange`,function(e){return f(n),O(i.drawType,e)||(i.drawType=e),d(e)}),o(21,`mat-option`,13),L(22,`Point`),_(),o(23,`mat-option`,14),L(24,`LineString`),_(),o(25,`mat-option`,15),L(26,`Polygon`),_(),o(27,`mat-option`,16),L(28,`Circle`),_()()()()(),o(29,`mat-radio-button`,17),L(30,`Modify`),_()()()}if(n&2){let e,t,n=j(6),a=j(8);b(`cursor-grabbing`,i.snapped())(`cursor-default`,!i.snapped()),S(),M(`wolZoom`,4)(`wolCenter`,E(13,qe,-11e6)),S(3),M(`wolStyle`,oe(15,Je)),S(3),M(`wolActive`,i.interactionType()===`modify`),S(2),I((e=a.getInstance())?9:-1,e),S(),I((t=n.vectorSourceInstance())?10:-1,t),S(2),r(`Snapped: `,i.snapped()),S(2),D(`ngModel`,i.interactionType),p(),S(6),D(`ngModel`,i.drawType),p()}},dependencies:[de,le,fe,be,ye,xe,Ce,Se,Ke,Q,$,De,Te,Ae,ke,Ue,Re,Be,ze,Ne,J,He,Ve,Oe,Ee,Le,Fe,Ie,Pe,Me,je],encapsulation:2})};export{Ze as t};