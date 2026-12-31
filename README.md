# Amatrice 3D

[Explore the historic centre](https://xor76.github.io/amatrice-3d/). **Walk Corso** follows the street from the western bend to the eastern edge of the model. Drag to stop and look around. Choose **Palazzo Comunale** and walk straight ahead toward Piazza Orsini.

![Corso Umberto I](Corso.jpg)

## Evidence and interpretation

[Four corners at Via Roma — evidence and uncertainties](Via-Roma.md)

The 59 buildings selected in streets.py lie within 10 m of the modelled Corso centreline. Their historic outlines come from the January 2017 OpenStreetMap extract, with January 2016 used for street comparison. Most heights are estimated. The tower and town hall are separate models. OSM ways 438754590 and 438805064 record a 12 m municipal building and covered passage.

Google Street View at 95 Corso Umberto I (42.62916, 13.28914), September 2008 and December 2011, informed the two open arches, two wooden doors, balcony, awnings, lamps and pedestrian crossing. No panorama pixels are distributed. [December 2011 street survey](Corso-sources.md) documents additional views along the Corso. Elsewhere, façades, shop uses, windows, shutters, rooflines and colours are interpretations informed by [2008](https://commons.wikimedia.org/wiki/File:Amatrice_-_Corso.jpg) and [2012](https://commons.wikimedia.org/wiki/File:2012-02-26_Corso_Amatrice.jpg) street photographs. Shop displays, subdivisions within long mapped outlines, roof pitches and street furniture positions are illustrative. The parasols and pharmacy cross draw on the historical junction views. This is a composite study of the pre-earthquake town, not a survey of each address.

![Palazzo Comunale](Palazzo-Comunale.jpg)

## Build

Run python refine.py with Shapely and NumPy installed to rebuild index.html and tiles/. The viewer combines viewer, corso.js, streets.py, municipio.js, tower, data, three.js and LICENSE. Run python pack.py first if changing geometry in streets.py or the map data. See README.txt for the original Minecraft export and additional Python dependencies. The architectural refinements are specific to the browser edition.

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. LICENSE covers Three.js.

The top-left build number advances when refine.py changes the viewer. Keep the existing index.html when rebuilding so the counter carries forward. Build 007 follows six earlier viewer commits.

## San Francesco · Piazza

![San Francesco](San-Francesco.jpg)

The [26 February 2012 photograph](https://commons.wikimedia.org/wiki/File:Chiesa_di_San_Francesco,_Amatrice.jpg) informed the stone façade, gridded circular window, carved portal and convent gate. OSM ways 438759237, 438798658, 438789362 and 439074101 locate the church, steps and forecourt. The adjoining buildings (438759240 and 438759242) extend past the southern map boundary. Their visible portions are simplified. Rooflines, heights, ornaments, paving, lamps and neighbouring façades are estimates. Exterior only. Run python pack.py followed by python refine.py to rebuild.

## Sant’Agostino

![Sant’Agostino](Sant-Agostino.jpg)

OSM ways 438743996 and 438790785 locate the nave and bell tower. The [façade photograph](https://commons.wikimedia.org/wiki/File:Chiesa_sant_agostino_(amatrice).JPG) and [portal detail](https://commons.wikimedia.org/wiki/File:Sant_agostino_amatrice_portale.jpg) informed the exterior, benches and crossing. The [architectural description](https://it.wikipedia.org/wiki/Chiesa_di_Sant%27Agostino_(Amatrice)) gives 34 metres for the tower, compared with 30 in OSM. This reconstruction uses 34 metres to approximate the photographed silhouette. Tracery, carvings, dimensions, bell, roof and side windows are interpretive. The last strand of seasonal lights ends before the church to leave the view clear. Rebuild with python pack.py and python refine.py.

## Piazza Cacciatori del Tevere and San Giovanni

![Piazza Cacciatori del Tevere](Piazza-Cacciatori.jpg)

OpenStreetMap ways 299122307, 438794976 and 438807401 identify the square, church footprint and entrance steps. [Node 4364709470](https://www.openstreetmap.org/node/4364709470) marks drinking water at 42.6293362 N, 13.2892120 E. The July 2011 Street View screenshot supplied by the user informed the upright fountain, tap and trough, the salmon plaster and stone trim of San Giovanni, curved steps, paving, benches and flowered balcony. Dimensions, hidden details and the opposite side of the façade remain estimates. The screenshot is not embedded.

![San Giovanni](San-Giovanni.jpg)

## Sampietrini

The browser viewer uses a continuous 12.5 cm sett pattern on mapped streets. The size and colour are artistic estimates. Running python pack.py regenerates roads.json from the road mask. Run python refine.py afterwards.

## Monti della Laga

![Mountain panorama](Monti-della-Laga.jpg)

Select **Monti della Laga** for an elevated, narrower-angle view. The same 3D terrain surrounds all street views. The 35.84 km square uses an 80 m grid from [Copernicus DEM GLO-30, N42 E013](https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N42_00_E013_00_DEM/Copernicus_DSM_COG_10_N42_00_E013_00_DEM.tif). The town remains level, blending into the measured landscape between 430 and 980 m from the model origin. Winter snow, lighting, vegetation and haze are artistic estimates. Photographs informed the palette and snow pattern and are not embedded.

- [Amatrice side, August 2023](https://commons.wikimedia.org/wiki/File:Catena_Monti_Della_Laga_%28versante_Amatriciano%29.jpg)
- [Winter panorama from Foltrone, January 2024](https://commons.wikimedia.org/wiki/File:Monti_della_Laga,_panorama_dalla_vestta_del_Foltrone.jpg)
- [Cima della Laghetta, April 2025](https://commons.wikimedia.org/wiki/File:Panorama_dall%27anticima_nord_della_Cima_della_Laghetta.jpg)
- [Macera della Morte, June 2025](https://commons.wikimedia.org/wiki/File:Macera_della_Morte,_Monti_della_Laga,_Italy.jpg)

Produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA. [Dataset and licence](https://registry.opendata.aws/copernicus-dem/).

To regenerate terrain.json, run python terrain.py with the downloaded GeoTIFF path, then python refine.py. Requires gdal_translate, NumPy, SciPy and Pillow. Normal viewer builds use the checked-in terrain.json.

## Local building detail (026)

Serve the repository with `python3 -m http.server 8000` and open http://localhost:8000/. Deploy `index.html` and `tiles/` together. Opening the HTML directly from disk prevents the browser from fetching the building files.

The viewer requests 48 m cells intersecting a 62 m radius around the camera (46 m on narrow screens or coarse pointers). A 12 m buffer keeps loaded cells available during small reversals. Above 65 m only the simplified skyline and shared scenery remain. The street network, landmarks, terrain and collision map stay available throughout. Materials, glass reflections and surface wear are procedural interpretations.
