import{o as e}from"./geotiff-CYJDCzHT.js";import{t}from"./geotiff-reprojection-example.component-CQTCXYWI.js";var n={component:t,descriptionHtml:`<p>This example demonstrates how data from a GeoTIFF in one projection can be displayed on a map with a
different projection. For other source types, it is necessary to specify the source projection when
it differs from the map view projection. In this example, information about the source projection is
included in the GeoTIFF metadata, so it doesn&#39;t need to be specified in the application code.</p>
<p>The <code>source.getView()</code> method returns a promise that resolves after the GeoTIFF metadata has been
fetched. This can be used to get the image projection information along with the image extent and
center coordinates. The <code>transform()</code> function is used to transform the source imagery center
coordinate when updating the view.</p>`,sources:e.WolGeoTIFFReprojectionExampleComponent??[]};export{n as default};