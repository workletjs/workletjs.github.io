import{n as e,t}from"./geozarr-source-example.component-JNCaT5M-.js";var n={component:t,descriptionHtml:`<p>This example follows the
<a href="https://openlayers.org/en/latest/examples/geozarr.html">OpenLayers GeoZarr example</a>. It
automatically loads the first of two Sentinel-2 L2A presets. Select another scene, or choose Custom
and enter a URL, then click Load. Editing the controls prepares the next request; Load applies it. A
blank custom URL cannot be loaded, and clicking Load again retries the same URL with a fresh map.</p>
<p>An OSM basemap sits beneath a true-color rendering of <code>b04</code>, <code>b03</code>, and <code>b02</code> in RGB order.
Reflectance from <code>0</code> to <code>0.5</code> maps to channel values from <code>0</code> to <code>255</code>, with gamma <code>1.5</code>. Metadata
provides the projection and extent; the view extends the available resolutions by one lower and two
higher levels, uses the extent center, and starts at zoom <code>2</code>.</p>
<p>Custom URLs must include the relevant group path, such as <code>store.zarr/measurements/reflectance</code>, and
provide these three bands. This example does not discover arbitrary band layouts or adapt the style
automatically. It displays metadata loading, initialization failures, and tile failures separately,
and ignores results from earlier loads.</p>`,sources:e.WolGeoZarrSourceExampleComponent??[]};export{n as default};