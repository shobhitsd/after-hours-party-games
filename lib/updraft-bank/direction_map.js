export default {
 id: 'direction_map',
 title: 'Name a map or navigation word',
 icon: '🧭',
 note: 'Directions, map features, GPS, coordinates or charts.',
 common: `North|South|East|West|Left|Right|Up|Down|Forward|Backward|Straight|Turn|U-turn|Map|Compass|GPS|
  Google Maps|Navigation|Route|Direction|Directions|Location|Pin|Address|Street|Road|Highway|Distance|
  Scale|Legend|Key|Atlas|Globe|Latitude|Longitude|Equator|North Pole|South Pole|Landmark|Sign|Signpost|
  Destination|Origin|Start|Finish|Exit|Entrance|Shortcut`,
 uncommon: `Northeast|Northwest|Southeast|Southwest|Compass rose|Cardinal directions|Needle|Magnetic north|True north|
  Grid|Coordinates|Prime Meridian|Greenwich|Tropic of Cancer|Tropic of Capricorn|Arctic Circle|Antarctic Circle|
  Hemisphere|Northern Hemisphere|Southern Hemisphere|Eastern Hemisphere|Western Hemisphere|Time zone|Border|
  Boundary|Contour|Contour line|Elevation|Altitude|Topography|Terrain|Satellite|Satellite view|Street view|
  Traffic|Detour|Roundabout|Intersection|Crossroads|Junction|Flyover|Bridge|Overpass|Underpass|Mile|Kilometre|
  Nautical mile|Waypoint|Checkpoint|Itinerary|Pin drop|Live location|ETA|Speed limit|Toll|Radar|Sonar|
  Sextant|Astrolabe|Chart|Nautical chart|Road map|World map|Treasure map|Floor plan`,
 rare: `Bearing|Azimuth|Heading|Course|Track|Trajectory|Vector|Geocache|Geolocation|Geotag|Triangulation|
  Trilateration|GLONASS|Galileo|BeiDou|NavIC|IRNSS|Cartography|Cartographer|Projection|Mercator|Peters|
  Robinson|Winkel tripel|Goode homolosine|Rhumb line|Loxodrome|Great circle|Geodesic|Datum|WGS84|UTM|
  Grid reference|Northing|Easting|Declination|Magnetic declination|Variation|Inclination|Dip|Gyrocompass|
  Dead reckoning|Celestial navigation|Polaris|North Star|Southern Cross|Trade winds|Knot|Fathom|League|
  Sounding|Bathymetry|Isobar|Isotherm|Isohyet|Topographic map|Political map|Physical map|Thematic map|
  Choropleth|Heat map|Metro map|Transit map|Trail map|Relief|Shaded relief|Spot height|Bench mark|Trigonometric point`,
 deep: `Portolan chart|Mappa mundi|Ordnance Survey|Survey of India|Albers projection|Lambert conformal|Azimuthal|
  Gnomonic|Stereographic|Orthographic|Equirectangular|Mollweide|Sinusoidal|Eckert|Dymaxion map|Peirce quincuncial|
  Antipodes|Antimeridian|International Date Line|180th meridian|Horse latitudes|Doldrums|Coriolis effect|
  Wayfinding|Orienteering|Pace count|Back azimuth|Resection|Contour interval|Index contour|
  Saddle|Ridge|Spur|Draw|Re-entrant|Depression|Col|Escarpment|Escarpment symbol|Hachure|Form lines|
  Tissot's indicatrix|Scale bar|Representative fraction|RF|Graticule|Neatline|Inset map|Locator map|
  GIS|Geographic Information System|Shapefile|GeoJSON|KML|GPX|Waze|Apple Maps|MapMyIndia|Mappls|OpenStreetMap|
  OSM|Here Maps|TomTom|Garmin|Satnav|Chronometer|Log line|Pelorus|Binnacle|Gimbals|Lead line|Fathometer`,
 aliases: {
  'N': 'North', 'S': 'South', 'E': 'East', 'W': 'West', 'NE': 'Northeast', 'NW': 'Northwest',
  'SE': 'Southeast', 'SW': 'Southwest', 'North-east': 'Northeast', 'North-west': 'Northwest',
  'South-east': 'Southeast', 'South-west': 'Southwest', 'U turn': 'U-turn', 'Lat': 'Latitude', 'Long': 'Longitude',
  'Global positioning system': 'GPS', 'Sat nav': 'Satnav', 'Satellite navigation': 'Satnav',
  'Google Map': 'Google Maps', 'Gmaps': 'Google Maps', 'Estimated time of arrival': 'ETA',
  'Km': 'Kilometre', 'Kilometer': 'Kilometre', 'Miles': 'Mile', 'Benchmark': 'Bench mark',
  'Cardinal points': 'Cardinal directions', 'Compass needle': 'Needle', 'Rose': 'Compass rose',
  'Mercator projection': 'Mercator', 'Topographical map': 'Topographic map', 'Topo map': 'Topographic map',
  'Contour lines': 'Contour line', 'Meridian': 'Prime Meridian', 'IDL': 'International Date Line',
  'Date line': 'International Date Line', 'True bearing': 'Bearing', 'Magnetic bearing': 'Bearing',
  'Nav-IC': 'NavIC', 'Pole star': 'Polaris', 'Star': 'Polaris', 'Cross roads': 'Crossroads',
  'Traffic circle': 'Roundabout', 'Rotary': 'Roundabout', 'Turn around': 'U-turn',
  'Go straight': 'Straight', 'Backwards': 'Backward', 'Forwards': 'Forward', 'Map key': 'Key',
  'Map legend': 'Legend', 'Map scale': 'Scale', 'Dropped pin': 'Pin drop', 'Location pin': 'Pin',
  'Heatmap': 'Heat map', 'Subway map': 'Transit map', 'Tube map': 'Metro map', 'Street map': 'Road map',
  'Geo tag': 'Geotag', 'Geo-location': 'Geolocation', 'Geo-cache': 'Geocache', 'Orientation': 'Orienteering',
  'Great circle route': 'Great circle', 'Trig point': 'Trigonometric point', 'Trigonometrical station': 'Trigonometric point'
 }
};
