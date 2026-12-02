import{t as e}from"./demo-assets-CFyuxalq.js";import{t}from"./webgl-layer-swipe-example.component-CQPqBycT.js";var n={component:t,descriptionHtml:`<p>The <code>prerender</code> and <code>postrender</code> events on a WebGL tile layer can be used to manipulate the WebGL
context before and after rendering. In this case, the
<a href="https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/scissor">gl.scissor()</a>
method is called to clip the top layer based on the position of a slider.</p>
<p><code>Note:</code> This example is minimalist and works as there is only one WebGL layer rendered. That might
works as well if the layers are drawn to different contexts. This does not apply to to several
layers drawn to a single context, such as set with the &#39;className&#39; property to &#39;canvas3d&#39; on
multiple layers. In such case, it&#39;s would be wise adapt your code using &#39;gl.clear&#39; and other tweaks
to the prerender/postrender event.</p>`,sources:e.WolWebGLLayerSwipeExampleComponent??[]};export{n as default};