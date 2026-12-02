import{t as e}from"./demo-assets-CFyuxalq.js";import{t}from"./webgl-sea-level-example.component-DijGaEWH.js";var n={component:t,descriptionHtml:`<p>The <code>wolStyle</code> property of a WebGL tile layer accepts a <code>color</code> expression that can be used to
modify pixel values before rendering. Here, RGB tiles representing elevation data are loaded and
rendered so that values at or below sea level are blue, and values above sea level are transparent.
The <code>color</code> expression operates on normalized pixel values ranging from 0 to 1. The <code>band</code> operator
is used to select normalized values from a single band.</p>
<p>After converting the normalized RGB values to elevation, the <code>case</code> expression is used to pick
colors to apply at a given elevation. Instead of using constant numeric values as the stops in the
colors array, the <code>var</code> operator allows you to use a value that can be modified by your application.
When the user drags the sea level slider, the <code>wolVariables</code> property updates. These updates contain
the <code>level</code> style variable from the slider.</p>`,sources:e.WolWebGLSeaLevelExampleComponent??[]};export{n as default};