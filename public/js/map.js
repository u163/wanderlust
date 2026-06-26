// <!-- Inside views/listings/show.ejs -->

// <!-- 1. Explicitly pull MapLibre CSS styles -->
// <link href="https://unpkg.com@^4.0.0/dist/maplibre-gl.css" rel="stylesheet" />

// <script>
//     // 2. Programmatically force-inject the MapLibre Javascript Engine
//     const mapScript = document.createElement('script');
//     mapScript.src = "https://unpkg.com@^4.0.0/dist/maplibre-gl.js";
    
//     mapScript.onload = () => {
//         // This code executes ONLY after maplibregl is 100% loaded in the browser
//         let mapToken = "<%= process.env.MAP_TOKEN %>";
        
//         const map = new maplibregl.Map({
//             container: 'map', 
//             style: `https://maptiler.com{mapToken}`,
//             center: [-74.5, 40], 
//             zoom: 9 
//         });

//         // Optional: Add map navigation controls
//         map.addControl(new maplibregl.NavigationControl());
//     };
    
//     document.head.appendChild(mapScript);
// </script>
