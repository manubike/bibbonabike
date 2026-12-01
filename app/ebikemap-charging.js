/* ===== Stazioni di ricarica e-bike · Livorno + Pisa · multi-fonte (eBikeMap, OSM, DINAclub) ===== */
const CHARGING_LAYER_ACTIVE_DEFAULT = false;
const EBIKEMAP_DEDUP_RADIUS_M = 5;
const CROSS_SOURCE_RADIUS_M = 25;
const CHARGING_PROVINCES = ["livorno", "pisa"];
const CHARGING_SOURCES = { eBikeMap: 3, OSM: 2, DINAclub: 1 };

/* Riquadri di ritaglio usati SOLO se nel dato manca la provincia. Non sono coordinate dei punti. */
const CHARGING_PROVINCE_BOXES = {
  livorno: { s: 42.9, n: 43.6, w: 9.8, e: 10.9 },
  pisa:    { s: 43.3, n: 43.8, w: 10.0, e: 10.9 }
};

const EBIKEMAP_CATEGORIES = {
  station:     { label: "Stazione di ricarica", color: "#059669", icon: "⚡" },
  socket:      { label: "Presa semplice", color: "#0284c7", icon: "🔌" },
  hospitality: { label: "Ristoro / Hotel", color: "#d97706", icon: "🍽️" },
  shop:        { label: "Bike shop / Servizio", color: "#7c3aed", icon: "🔧" },
  public:      { label: "Pubblico / Turismo", color: "#4f46e5", icon: "🏛️" },
  other:       { label: "Altro", color: "#64748b", icon: "•" }
};

const EBIKEMAP_TYPE_RULES = [
  { re: /dedicated|charging.?station|ladestation|stanica|stanice/i, category: "station" },
  { re: /socket|presa|steckdose|zasuvka|outlet|plug/i, category: "socket" },
  { re: /restaurant|cafe|caf[eé]|bar|hotel|hut|rifugio|gasthaus|ristor/i, category: "hospitality" },
  { re: /shop|repair|service|officina|bicycle/i, category: "shop" },
  { re: /tourism|tourist|info|town.?hall|municipal|comune|rathaus|public/i, category: "public" }
];

/* ----- DATI: incolla qui gli export delle fonti (array, FeatureCollection GeoJSON, {elements:[]} Overpass o {items:[]}) ----- */
const EBIKEMAP_EXPORT = [];
const OSM_EXPORT = [
 {
  "type": "node",
  "id": 1349418276,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "fixme": "verificare la posizione",
   "name": "DINAclub - Stazione di Ricarica e-Bike",
   "network": "DINAclub",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "operator:wikipedia": "it:Repower",
   "website": "https://www.repower.com/it/dina/"
  },
  "province": "Livorno",
  "lat": 42.7697104,
  "lon": 10.3878953
 },
 {
  "type": "node",
  "id": 1993637849,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "fixme": "verificare la posizione",
   "name": "DINAclub - Stazione di Ricarica e-Bike",
   "network": "DINAclub",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "operator:wikipedia": "it:Repower",
   "website": "https://www.repower.com/dina/"
  },
  "province": "Livorno",
  "lat": 43.1272581,
  "lon": 10.6432448
 },
 {
  "type": "node",
  "id": 2997522781,
  "tags": {
   "access": "yes",
   "addr:street": "Piazza del Municipio",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "covered": "no",
   "description": "JuicePole 2.1",
   "fee": "yes",
   "indoor": "no",
   "motorcar": "yes",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref": "22XP22T3QQ1AN00495",
   "ref:EU:EVSE": "22T3QQ1AN00495*1;22T3QQ1AN00495*2",
   "socket:type2": "2",
   "socket:type2:output": "15kW"
  },
  "province": "Livorno",
  "lat": 43.5516892,
  "lon": 10.3086991
 },
 {
  "type": "node",
  "id": 3172209218,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "name": "DINAclub - Stazione di Ricarica e-Bike",
   "network": "DINAclub",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "operator:wikipedia": "it:Repower",
   "website": "https://www.repower.com/dina/"
  },
  "province": "Livorno",
  "lat": 43.4656742,
  "lon": 10.3418056
 },
 {
  "type": "node",
  "id": 4128056506,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "fixme": "verificare la posizione",
   "name": "DINAclub - Stazione di Ricarica e-Bike",
   "network": "DINAclub",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "operator:wikipedia": "it:Repower",
   "website": "https://www.repower.com/dina/"
  },
  "province": "Livorno",
  "lat": 43.2497141,
  "lon": 10.5976169
 },
 {
  "type": "node",
  "id": 4281693638,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "fixme": "verificare la posizione",
   "name": "DINAclub - Stazione di Ricarica e-Bike",
   "network": "DINAclub",
   "operator": "Repower",
   "operator:website": "https://www.repower.com/dina/",
   "operator:wikidata": "Q674712",
   "operator:wikipedia": "it:Repower"
  },
  "province": "Livorno",
  "lat": 43.2362227,
  "lon": 10.5360381
 },
 {
  "type": "node",
  "id": 6409675080,
  "tags": {
   "amenity": "charging_station",
   "authentication:none": "yes",
   "fee": "no",
   "level": "0",
   "maxstay": "30 minutes",
   "motorcar": "yes",
   "opening_hours": "08:00-21:00",
   "operator": "Lidl",
   "operator:wikidata": "Q151954",
   "socket:type2": "2"
  },
  "province": "Livorno",
  "lat": 43.5572762,
  "lon": 10.3264967
 },
 {
  "type": "node",
  "id": 6614773957,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "fixme": "verificare la posizione",
   "name": "DINAclub",
   "network": "DINAclub",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "operator:wikipedia": "it:Repower",
   "website": "https://www.repower.com/it/dina/"
  },
  "province": "Livorno",
  "lat": 43.5931774,
  "lon": 10.4029941
 },
 {
  "type": "node",
  "id": 6789664562,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "fixme": "verificare la posizione",
   "name": "DINAclub - Stazione di Ricarica e-Bike",
   "network": "DINAclub",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "operator:wikipedia": "it:Repower",
   "website": "https://www.repower.com/dina/"
  },
  "province": "Livorno",
  "lat": 43.2003494,
  "lon": 10.6137338
 },
 {
  "type": "node",
  "id": 8309265309,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "covered": "no",
   "indoor": "no",
   "name": "ricarica",
   "opening_hours": "24/7"
  },
  "province": "Livorno",
  "lat": 43.5555633,
  "lon": 10.3404569
 },
 {
  "type": "node",
  "id": 8309350412,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "covered": "no",
   "description": "Enel fast recharge plus",
   "fee": "yes",
   "indoor": "no",
   "name": "Enel X",
   "opening_hours": "24/7",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref": "1SXM32T7CB3W000224",
   "socket:chademo": "1",
   "socket:chademo:output": "50 kW",
   "socket:chademo:voltage": "50-500 V",
   "socket:type2": "1",
   "socket:type2:output": "43 kW",
   "socket:type2:voltage": "230-400 V",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "50 kW",
   "socket:type2_combo:voltage": "50-500 V"
  },
  "province": "Livorno",
  "lat": 43.52937,
  "lon": 10.32938
 },
 {
  "type": "node",
  "id": 8309350413,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "covered": "no",
   "fee": "yes",
   "indoor": "no",
   "name": "Enel X",
   "opening_hours": "24/7",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 43.5294381,
  "lon": 10.3293934
 },
 {
  "type": "node",
  "id": 8309350414,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "covered": "no",
   "fee": "yes",
   "indoor": "no",
   "name": "Enel X",
   "opening_hours": "24/7",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 43.5294925,
  "lon": 10.3294055
 },
 {
  "type": "node",
  "id": 8309353033,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:iso_15118": "yes",
   "authentication:rfid": "yes",
   "brand": "ricarica",
   "capacity": "2",
   "email": "ricarica@ferasrl.it",
   "fee": "yes",
   "location": "parking",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Fera Srl",
   "operator:phone": "+39 02 37069908",
   "operator:website": "https://ricarica.biz",
   "parking:position": "surface",
   "ref": "DE0240B1GR4C00035K",
   "ref:EU:EVSE": "IT*GES*EUDT;IT*GES*ETYE",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "95 kW"
  },
  "province": "Livorno",
  "lat": 43.5303807,
  "lon": 10.325814
 },
 {
  "type": "node",
  "id": 8312114770,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "capacity": "4",
   "covered": "yes",
   "fee": "yes",
   "indoor": "yes",
   "level": "0",
   "motorcar": "yes",
   "opening_hours": "08:00-22:00",
   "operator": "Enerhub",
   "socket:type2": "4",
   "socket:type2:output": "22 kW",
   "support": "wall_mounted"
  },
  "province": "Livorno",
  "lat": 43.551738,
  "lon": 10.3405243
 },
 {
  "type": "node",
  "id": 8734554394,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "fixme": "verificare la posizione",
   "name": "DINAclub - Stazione di Ricarica e-Bike",
   "network": "DINAclub",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "operator:wikipedia": "it:Repower",
   "website": "https://www.repower.com/it/dina/"
  },
  "province": "Livorno",
  "lat": 42.9657557,
  "lon": 10.625618
 },
 {
  "type": "node",
  "id": 8734616871,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "motorcar": "yes",
   "name": "ricarica"
  },
  "province": "Livorno",
  "lat": 42.9554904,
  "lon": 10.6206599
 },
 {
  "type": "node",
  "id": 8954379226,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "phone": "+39 051 506 0875",
   "ref": "22T3KK4AL00203",
   "ref:EU:EVSE": "IT*ENX*E22T3KK4AL00203*1;IT*ENX*E22T3KK4AL00203*2",
   "socket:type2": "2",
   "socket:type2:output": "14 kW"
  },
  "province": "Livorno",
  "lat": 43.3091214,
  "lon": 10.5356206
 },
 {
  "type": "node",
  "id": 8971975047,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Plenitude",
   "brand:wikidata": "Q113577101",
   "capacity": "2",
   "covered": "yes",
   "fee": "yes",
   "indoor": "yes",
   "level": "-1",
   "location": "parking",
   "manufacturer": "Ensto",
   "motorcar": "designated",
   "opening_hours": "Mo-Sa 07:30-22:00; Su 08:00-20:00",
   "operator": "Plenitude",
   "operator:phone": "+39 02 30329066",
   "operator:wikidata": "Q96240525",
   "parking:position": "surface",
   "ref": "E005344",
   "ref:EU:EVSE": "IT*BEC*EE005344*1;IT*BEC*EE005344*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW",
   "socket:type2:ref": "E005344-1;E005344-2"
  },
  "province": "Livorno",
  "lat": 43.544377,
  "lon": 10.3278525
 },
 {
  "type": "node",
  "id": 8971975048,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Plenitude",
   "brand:wikidata": "Q113577101",
   "capacity": "2",
   "covered": "yes",
   "fee": "yes",
   "indoor": "yes",
   "level": "-1",
   "location": "parking",
   "motorcar": "designated",
   "opening_hours": "Mo-Sa 07:30-22:00; Su 08:00-20:00",
   "operator": "Plenitude",
   "operator:phone": "+39 02 30329066",
   "operator:wikidata": "Q96240525",
   "parking:position": "surface",
   "ref": "W000046",
   "ref:EU:EVSE": "IT*BEC*EW000046*1;IT*BEC*EW000046*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "60 kW"
  },
  "province": "Livorno",
  "lat": 43.5443527,
  "lon": 10.3279517
 },
 {
  "type": "node",
  "id": 8975290122,
  "tags": {
   "amenity": "charging_station"
  },
  "province": "Livorno",
  "lat": 43.0940069,
  "lon": 10.5453529
 },
 {
  "type": "node",
  "id": 9035738931,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "name": "Enel X",
   "operator": "Enel X"
  },
  "province": "Livorno",
  "lat": 43.1788955,
  "lon": 10.538962
 },
 {
  "type": "node",
  "id": 9464362659,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "phone": "+39 051 5060 875",
   "ref": "22T3KK1AL00207",
   "ref:EU:EVSE": "IT*ENX*E22T3KK1AL00207*1;IT*ENX*E22T3KK1AL00207*2",
   "socket:type2": "2",
   "socket:type2:output": "14 kW"
  },
  "province": "Livorno",
  "lat": 43.302765,
  "lon": 10.5003583
 },
 {
  "type": "node",
  "id": 9581014210,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "phone": "+39 051 5060 875",
   "ref": "22T3KK4AL00223",
   "ref:EU:EVSE": "IT*ENX*E22T3KK4AL00223*1;IT*ENX*E22T3KK4AL00223*2",
   "socket:type2": "2",
   "socket:type2:output": "14 kW"
  },
  "province": "Livorno",
  "lat": 43.3029297,
  "lon": 10.5255934
 },
 {
  "type": "node",
  "id": 9656426204,
  "tags": {
   "addr:city": "Livorno",
   "addr:postcode": "57127",
   "addr:street": "Viale Giovanni Boccaccio",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "brand": "Q8",
   "brand:wikidata": "Q1634762",
   "capacity": "2",
   "charging_station:output": "300 kW",
   "covered": "no",
   "description": "hypercharger di alpitronic S.r.l., modello HYC_300",
   "fee": "yes",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "operator": "Ewiva",
   "operator:wikidata": "Q123272416",
   "ref": "21BZ0567B",
   "socket:chademo": "1",
   "socket:chademo:current": "200",
   "socket:chademo:voltage": "500",
   "socket:type2_combo": "2",
   "socket:type2_combo:current": "500",
   "socket:type2_combo:voltage": "1000"
  },
  "province": "Livorno",
  "lat": 43.5361116,
  "lon": 10.323462
 },
 {
  "type": "node",
  "id": 9656426205,
  "tags": {
   "addr:city": "Livorno",
   "addr:postcode": "57127",
   "addr:street": "Viale Giovanni Boccaccio",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "brand": "Q8",
   "brand:wikidata": "Q1634762",
   "capacity": "2",
   "charging_station:output": "300 kW",
   "covered": "no",
   "description": "hypercharger di alpitronic S.r.l., modello HYC_300",
   "fee": "yes",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "operator": "Ewiva",
   "operator:wikidata": "Q123272416",
   "ref": "21BZ0564B",
   "socket:chademo": "1",
   "socket:chademo:current": "200",
   "socket:chademo:voltage": "500",
   "socket:type2_combo": "2",
   "socket:type2_combo:current": "500",
   "socket:type2_combo:voltage": "1000",
   "wikimedia_commons": "File:Colonnina di ricarica Q8 Electric Ewiva,Viale Boccaccio,Livorno 2026.jpg"
  },
  "province": "Livorno",
  "lat": 43.5360839,
  "lon": 10.3235496
 },
 {
  "type": "node",
  "id": 9656426207,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "authentication:rfid": "yes",
   "brand": "Plenitude",
   "brand:wikidata": "Q113550882",
   "capacity": "2",
   "covered": "no",
   "fee": "yes",
   "manufacturer": "Alpitronic",
   "manufacturer:wikidata": "Q61063110",
   "model": "HYC 300",
   "opening_hours": "24/7",
   "operator": "Plenitude",
   "operator:wikidata": "Q96240525",
   "payment:app": "yes",
   "payment:cards": "no",
   "payment:cash": "no",
   "payment:membership_card": "yes",
   "payment:qr_code": "no",
   "phone": "+39 02 3032 9066",
   "ref": "21BZ1720A",
   "ref:EU:EVSE": "IT*BEC*H000162-1;IT*BEC*H000162-2;IT*BEC*H000162-3",
   "socket:type2": "1",
   "socket:type2:current": "32",
   "socket:type2:output": "22 kW",
   "socket:type2:voltage": "230",
   "socket:type2_combo": "2",
   "socket:type2_combo:current": "500 A",
   "socket:type2_combo:output": "110 kW",
   "socket:type2_combo:voltage": "1000 V",
   "start_date": "2022",
   "website": "https://eniplenitude.com/"
  },
  "province": "Livorno",
  "lat": 43.5443524,
  "lon": 10.3268021
 },
 {
  "type": "node",
  "id": 9708011919,
  "tags": {
   "access": "customers",
   "amenity": "charging_station",
   "covered": "no",
   "location": "outdoor"
  },
  "province": "Livorno",
  "lat": 43.3960552,
  "lon": 10.4259617
 },
 {
  "type": "node",
  "id": 9722095243,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "phone": "+39 051 5060875",
   "ref": "25BZ2125C",
   "ref:EU:EVSE": "IT*EV0*E25BZ2125C*1;IT*EV0*E25BZ2125C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90 kW"
  },
  "province": "Livorno",
  "lat": 43.1693834,
  "lon": 10.5647216
 },
 {
  "type": "node",
  "id": 9722400514,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "phone": "+39 051 5060 875",
   "ref": "22T3KK4AK00290",
   "ref:EU:EVSE": "IT*ENX*E22T3KK4AK00290*1;IT*ENX*E22T3KK4AK00290*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 43.2980385,
  "lon": 10.524111
 },
 {
  "type": "node",
  "id": 9722468527,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "operator:wikipedia": "en:Enel X",
   "ref": "32T7CB4W000022",
   "ref:EU:EVSE": "32T7CB4W000022*1,32T7CB4W000022*2,32T7CB4W000022*3",
   "socket:chademo": "1",
   "socket:chademo:output": "50 kW",
   "socket:type2": "1",
   "socket:type2:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "50 kW"
  },
  "province": "Livorno",
  "lat": 43.3083438,
  "lon": 10.528324
 },
 {
  "type": "node",
  "id": 9925050513,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Plenitude",
   "capacity": "2",
   "fee": "yes",
   "operator": "Plenitude",
   "operator:wikidata": "Q96240525",
   "ref": "E002946",
   "ref:EU:EVSE": "IT*PLN*EE002946*1, IT*PLN*EE002946*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 42.9233661,
  "lon": 10.5223509
 },
 {
  "type": "node",
  "id": 9925412165,
  "tags": {
   "amenity": "charging_station",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836"
  },
  "province": "Livorno",
  "lat": 43.1111061,
  "lon": 10.5409308
 },
 {
  "type": "node",
  "id": 9942490207,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "capacity": "2",
   "fixme": "check position and capacity",
   "motor_vehicle": "no",
   "motorcar": "no",
   "name": "Stazione di ricarica e-bike",
   "operator": "Elba Gravity Park"
  },
  "province": "Livorno",
  "lat": 42.8138247,
  "lon": 10.4029337
 },
 {
  "type": "node",
  "id": 10013951490,
  "tags": {
   "amenity": "charging_station",
   "bicycle": "yes",
   "capacity": "2",
   "motorcar": "no",
   "motorcycle": "no"
  },
  "province": "Livorno",
  "lat": 42.9535672,
  "lon": 10.6494085
 },
 {
  "type": "node",
  "id": 10172361874,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Plenitude",
   "brand:wikidata": "Q113577101",
   "capacity": "3",
   "description": "Modello Hypercharger di Alpitronic S.r.l.",
   "fee": "yes",
   "location": "parking",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Plenitude",
   "operator:phone": "+39 02 30329066",
   "operator:wikidata": "Q96240525",
   "parking:position": "surface",
   "ref": "H000328",
   "ref:EU:EVSE": "IT*BEC*EH000328*1;IT*BEC*EH000328*2;IT*BEC*EH000328*3",
   "socket:type2": "1",
   "socket:type2:output": "22 kW",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "110 kW",
   "start_date": "2022"
  },
  "province": "Livorno",
  "lat": 43.5324994,
  "lon": 10.3189757
 },
 {
  "type": "node",
  "id": 10587625041,
  "tags": {
   "access": "private",
   "amenity": "charging_station"
  },
  "province": "Livorno",
  "lat": 43.5742584,
  "lon": 10.3353184
 },
 {
  "type": "node",
  "id": 10679502918,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "socket:chademo": "1",
   "socket:chademo:output": "50kW",
   "socket:type2_cable": "1",
   "socket:type2_cable:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "50kW"
  },
  "province": "Livorno",
  "lat": 42.9785412,
  "lon": 10.6824326
 },
 {
  "type": "node",
  "id": 10937126846,
  "tags": {
   "access": "customers",
   "amenity": "charging_station"
  },
  "province": "Livorno",
  "lat": 43.4636583,
  "lon": 10.4457866
 },
 {
  "type": "node",
  "id": 10942323357,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "fee": "yes",
   "opening_hours": "24/7",
   "operator": "ricarica",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "40kW"
  },
  "province": "Livorno",
  "lat": 43.0905463,
  "lon": 10.5413093
 },
 {
  "type": "node",
  "id": 10996650849,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "colour": "red",
   "motorcar": "no",
   "network": "DINAclub",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "operator:wikipedia": "it:Repower",
   "website": "https://www.repower.com/it"
  },
  "province": "Livorno",
  "lat": 43.3166048,
  "lon": 10.4881184
 },
 {
  "type": "node",
  "id": 11033080828,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "ricarica",
   "capacity": "2",
   "covered": "no",
   "email": "ricarica@ferasrl.it",
   "fee": "yes",
   "location": "parking",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Fera Srl",
   "parking:position": "surface",
   "phone": "+39 02 37069908",
   "ref": "6M0H222A0460",
   "socket:type2": "1",
   "socket:type2:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "50 kW"
  },
  "province": "Livorno",
  "lat": 42.9676644,
  "lon": 10.6778649
 },
 {
  "type": "node",
  "id": 11104049100,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "yes",
   "operator": "Scapigliato",
   "phone": "+39 0471 986004",
   "phone:IT": "800 832855",
   "socket:type2": "2"
  },
  "province": "Livorno",
  "lat": 43.4816779,
  "lon": 10.4432672
 },
 {
  "type": "node",
  "id": 11189859175,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Plenitude",
   "brand:wikidata": "Q113550882",
   "capacity": "2",
   "fee": "yes",
   "operator": "Plenitude",
   "operator:wikidata": "Q96240525",
   "ref": "E002743",
   "ref:EU:EVSE": "IT*BEC*E002743*1;IT*BEC*E002743*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 42.7615176,
  "lon": 10.3551989
 },
 {
  "type": "node",
  "id": 11281228375,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060875",
   "operator:wikidata": "Q116116836",
   "ref": "22BZ3173A",
   "ref:EU:EVSE": "IT*EV0*E22BZ3173A*1;IT*EV0*E22BZ3173A*2;IT*EV0*E22BZ3173A*3",
   "socket:chademo": "1",
   "socket:chademo:output": "62 kW",
   "socket:type2": "1",
   "socket:type2:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "75 kW"
  },
  "province": "Livorno",
  "lat": 43.5484141,
  "lon": 10.3386429
 },
 {
  "type": "node",
  "id": 11778655291,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Plenitude",
   "brand:wikidata": "Q113550882",
   "capacity": "2",
   "fee": "yes",
   "operator": "Plenitude",
   "operator:wikidata": "Q96240525",
   "ref": "E002729",
   "ref:EU:EVSE": "IT*BEC*E002729*1;IT*BEC*E002729*2",
   "socket:type2": "2",
   "socket:type2:output": "22"
  },
  "province": "Livorno",
  "lat": 42.7595138,
  "lon": 10.3126694
 },
 {
  "type": "node",
  "id": 11783480755,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "e.co Energia Corrente",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "designated",
   "operator": "Fortech S.r.l.",
   "phone": "+39 06 89685300",
   "ref": "12004057700004",
   "ref:EU:EVSE": "IT*EC0*E12004057700004*1;IT*EC0*E12004057700004*2",
   "socket:type2": "2",
   "socket:type2:output": "21 kW"
  },
  "province": "Livorno",
  "lat": 43.4635797,
  "lon": 10.4160161
 },
 {
  "type": "node",
  "id": 11807306379,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836"
  },
  "province": "Livorno",
  "lat": 43.0330976,
  "lon": 10.5992621
 },
 {
  "type": "node",
  "id": 11807443310,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "operator": "Enel X Way"
  },
  "province": "Livorno",
  "lat": 43.1096331,
  "lon": 10.5420421
 },
 {
  "type": "node",
  "id": 11809331836,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "brand": "Enerhub",
   "capacity": "2",
   "fee": "yes",
   "location": "parking",
   "opening_hours": "24/7",
   "operator": "Enerhub",
   "ref": "T2P2223S000237",
   "ref:EU:EVSE": "IT*ENH*ET2P2223S000237*1;IT*ENH*ET2P2223S000237*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 43.3296016,
  "lon": 10.5234235
 },
 {
  "type": "node",
  "id": 11889432669,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Plenitude",
   "brand:wikidata": "Q113550882",
   "capacity": "2",
   "fee": "yes",
   "operator": "Plenitude",
   "operator:wikidata": "Q96240525",
   "ref": "E002730",
   "ref:EU:EVSE": "IT*BEC*E002730*1;IT*BEC*E002730*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 42.7432068,
  "lon": 10.3820248
 },
 {
  "type": "node",
  "id": 11982141325,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "capacity": "4",
   "motorcar": "no",
   "operator": "Comune di Suvereto",
   "operator:type": "public",
   "scooter": "no"
  },
  "province": "Livorno",
  "lat": 43.0435429,
  "lon": 10.7091224
 },
 {
  "type": "node",
  "id": 11991214788,
  "tags": {
   "access": "customers",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Plenitude",
   "brand:wikidata": "Q113577101",
   "capacity": "2",
   "description": "all'interno della concessionaria BMW\n• Vendite: Lun–Ven 09:00–13:00 / 15:00–19:00; Sab 09:00–13:00 / 15:30–19:30\n• Service: Lun–Ven 08:30–13:00 / 15:00–18:30; Sab 09:00–13:00\n• Telefono: 0586 188147",
   "fee": "yes",
   "fixme": "all'interno della concessionaria, da capire gli orari di apertura",
   "location": "parking",
   "motorcar": "designated",
   "opening_hours": "Mo-Fr 08:30-13:00,15:00-19:00; Sa 09:00-13:00,15:30-19:30; Su off",
   "operator": "Plenitude",
   "operator:phone": "+39 02 30329066",
   "operator:wikidata": "Q96240525",
   "ref:EU:EVSE": "IT*BEC*EH001704*1;IT*BEC*EH001704*2;IT*BEC*EE007890*1",
   "socket:type2_cable": "1",
   "socket:type2_cable:output": "22 kW",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "50 kW"
  },
  "province": "Livorno",
  "lat": 43.5667664,
  "lon": 10.3135074
 },
 {
  "type": "node",
  "id": 12046777369,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "capacity": "4",
   "motorcar": "no",
   "operator": "Comune di Suvereto",
   "operator:type": "public",
   "scooter": "no"
  },
  "province": "Livorno",
  "lat": 43.0893347,
  "lon": 10.6740609
 },
 {
  "type": "node",
  "id": 12046777370,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "capacity": "4",
   "motorcar": "no",
   "operator": "Comune di Suvereto",
   "operator:type": "public",
   "scooter": "no"
  },
  "province": "Livorno",
  "lat": 43.0780193,
  "lon": 10.6789062
 },
 {
  "type": "node",
  "id": 12078889817,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2"
  },
  "province": "Livorno",
  "lat": 43.5561854,
  "lon": 10.3096776
 },
 {
  "type": "node",
  "id": 12177801942,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "fee": "yes",
   "opening_hours": "24/7",
   "operator": "Plenitude",
   "operator:wikidata": "Q96240525",
   "ref": "E003817",
   "ref:EU:EVSE": "IT*BEC*EE003817*1;IT*BEC*EE003817*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 42.8058706,
  "lon": 10.139391
 },
 {
  "type": "node",
  "id": 12193806158,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "motorcar": "yes"
  },
  "province": "Livorno",
  "lat": 43.5290628,
  "lon": 10.3425577
 },
 {
  "type": "node",
  "id": 12254004787,
  "tags": {
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "4",
   "motorcar": "yes",
   "operator": "Eni Plenitude"
  },
  "province": "Livorno",
  "lat": 43.0779172,
  "lon": 10.6768512
 },
 {
  "type": "node",
  "id": 12259509866,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060875",
   "operator:wikidata": "Q116116836",
   "ref": "23BZ5326A",
   "ref:EU:EVSE": "IT*EV0*E23BZ5326A*1;IT*EV0*E23BZ5326A*2;IT*EV0*E23BZ5326A*3",
   "socket:chademo": "1",
   "socket:chademo:output": "62 kW",
   "socket:type2": "1",
   "socket:type2:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "75 kW",
   "wikimedia_commons": "File:Colonnina ricarica Enel X Way,Via Guadalajara,Livorno,2024.jpg"
  },
  "province": "Livorno",
  "lat": 43.530854,
  "lon": 10.3428692
 },
 {
  "type": "node",
  "id": 12259525430,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "description": "Juicepump 75trio",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060875",
   "operator:wikidata": "Q116116836",
   "ref": "22BZ3760A",
   "ref:EU:EVSE": "IT*EV0*E22BZ3760A*1;IT*EV0*E22BZ3760A*2;IT*EV0*E22BZ3760A*3",
   "socket:chademo": "1",
   "socket:chademo:output": "62 kW",
   "socket:type2": "1",
   "socket:type2:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "75 kW"
  },
  "province": "Livorno",
  "lat": 43.5274832,
  "lon": 10.346227
 },
 {
  "type": "node",
  "id": 12262904370,
  "tags": {
   "amenity": "charging_station",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836"
  },
  "province": "Livorno",
  "lat": 43.0976379,
  "lon": 10.5881882
 },
 {
  "type": "node",
  "id": 12263147471,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815"
  },
  "province": "Livorno",
  "lat": 43.1030113,
  "lon": 10.5394858
 },
 {
  "type": "node",
  "id": 12278750685,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Plenitude",
   "brand:wikidata": "Q113577101",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Plenitude",
   "operator:phone": "+39 02 30329066",
   "operator:wikidata": "Q96240525",
   "ref": "H000994",
   "ref:EU:EVSE": "IT*BEC*EH000994*1;IT*BEC*EH000994*2;IT*BEC*EH000994*3",
   "socket:type2_cable": "1",
   "socket:type2_cable:output": "22 kW",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "110 kW",
   "wikimedia_commons": "File:Colonnina ricarica Be Charge,Via Masi,Livorno,2024.jpg"
  },
  "province": "Livorno",
  "lat": 43.5541851,
  "lon": 10.337855
 },
 {
  "type": "node",
  "id": 12355276806,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "motorcar": "yes",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535",
   "socket:type2": "2"
  },
  "province": "Livorno",
  "lat": 43.5408766,
  "lon": 10.3303782
 },
 {
  "type": "node",
  "id": 12367048861,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "covered": "no",
   "fee": "yes",
   "indoor": "no",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060875",
   "operator:wikidata": "Q116116836",
   "ref": "23BZ5329A",
   "ref:EU:EVSE": "IT*EV0*E23BZ5329A*1;IT*EV0*E23BZ5329A*2;IT*EV0*E23BZ5329A*3",
   "socket:chademo": "1",
   "socket:chademo:output": "62 kW",
   "socket:type2_cable": "1",
   "socket:type2_cable:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "75 kW"
  },
  "province": "Livorno",
  "lat": 43.5484932,
  "lon": 10.3285563
 },
 {
  "type": "node",
  "id": 12384051927,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Be Charge",
   "capacity": "2",
   "motorcar": "yes",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535"
  },
  "province": "Livorno",
  "lat": 43.5600111,
  "lon": 10.3261061
 },
 {
  "type": "node",
  "id": 12385279425,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "covered": "no",
   "motorcar": "yes",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535"
  },
  "province": "Livorno",
  "lat": 43.5544674,
  "lon": 10.3334838
 },
 {
  "type": "node",
  "id": 12526839805,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "covered": "no",
   "motorcar": "yes",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535"
  },
  "province": "Livorno",
  "lat": 43.5462349,
  "lon": 10.3161095
 },
 {
  "type": "node",
  "id": 12585539213,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Plenitude",
   "capacity": "2",
   "fee": "yes",
   "operator": "Plenitude",
   "operator:wikidata": "Q96240525",
   "ref": "EE003232",
   "ref:EU:EVSE": "IT*PLN*EE003232*1, IT*PLN*EE003232*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 42.9256452,
  "lon": 10.5219149
 },
 {
  "type": "node",
  "id": 12609898788,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060875",
   "operator:wikidata": "Q116116836",
   "ref": "23BZ4009A",
   "ref:EU:EVSE": "IT*EV0*E23BZ4009A*1;IT*EV0*E23BZ4009A*2;IT*EV0*E23BZ4009A*3",
   "socket:chademo": "1",
   "socket:chademo:output": "62 kW",
   "socket:type2_cable": "1",
   "socket:type2_cable:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "75 kW"
  },
  "province": "Livorno",
  "lat": 43.5570607,
  "lon": 10.337654
 },
 {
  "type": "node",
  "id": 12642190684,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "covered": "no",
   "motorcar": "yes",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535"
  },
  "province": "Livorno",
  "lat": 43.5659572,
  "lon": 10.3245903
 },
 {
  "type": "node",
  "id": 12663643817,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Plenitude",
   "brand:wikidata": "Q113577101",
   "capacity": "2",
   "description": "colonnina di tipo fast con cavi e connettori",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Plenitude",
   "operator:phone": "+39 02 30329066",
   "operator:wikidata": "Q96240525",
   "ref": "H000995",
   "ref:EU:EVSE": "IT*BEC*EH000995*1;IT*BEC*EH000995*2;IT*BEC*EH000995*3",
   "socket:type2_cable": "1",
   "socket:type2_cable:output": "22 kW",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "110 kW"
  },
  "province": "Livorno",
  "lat": 43.556697,
  "lon": 10.3411925
 },
 {
  "type": "node",
  "id": 12670946484,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "capacity": "2",
   "covered": "no",
   "fee": "yes",
   "model": "Ensto",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "operator": "Plenitude",
   "operator:wikidata": "Q96240525",
   "ref:EU:EVSE": "E007357-1;E007357-2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW",
   "wikimedia_commons": "File:Colonnina ricarica Be Charge, Via Enrico Pollastrini, Livorno, 2025.jpg"
  },
  "province": "Livorno",
  "lat": 43.5527597,
  "lon": 10.3081201
 },
 {
  "type": "node",
  "id": 12720397083,
  "tags": {
   "amenity": "charging_station",
   "fee": "yes",
   "motorcar": "yes",
   "motorcycle": "yes",
   "network": "Plenitude"
  },
  "province": "Livorno",
  "lat": 43.6211707,
  "lon": 10.4967473
 },
 {
  "type": "node",
  "id": 12743383796,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "covered": "no",
   "indoor": "no",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535"
  },
  "province": "Livorno",
  "lat": 43.5353719,
  "lon": 10.3413997
 },
 {
  "type": "node",
  "id": 12785289501,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "ricarica",
   "capacity": "1",
   "email": "ricarica@ferasrl.it",
   "fee": "yes",
   "location": "parking",
   "opening_hours": "24/7",
   "operator": "Fera Srl",
   "parking:position": "surface",
   "phone": "+390237069908",
   "ref": "AE0022G1GR2C00121D",
   "ref:EU:EVSE": "IT*GES*EV3V",
   "socket:type2": "1",
   "socket:type2:output": "22 kW",
   "website": "https://ricarica.biz"
  },
  "province": "Livorno",
  "lat": 42.7435693,
  "lon": 10.3815165
 },
 {
  "type": "node",
  "id": 12785707001,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "brand": "plenitude",
   "capacity": "2",
   "capacity:motorcar": "2",
   "fee": "yes",
   "man_made": "charge_point",
   "manufacturer": "Alpitronic",
   "name": "Parcheggio Centro Procchio",
   "opening_hours": "24/7",
   "operator": "Plenitude",
   "operator:wikidata": "Q96240525",
   "ref": "H000196",
   "ref:EU:EVSE": "IT*PLN*EH000196*1;IT*PLN*EH000196*2;IT*PLN*EH000196*3",
   "socket:type2:output": "22 kW",
   "socket:type2_cable": "1",
   "socket:type2_cable:output": "22 kW",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "110 kW"
  },
  "province": "Livorno",
  "lat": 42.7852733,
  "lon": 10.2454511
 },
 {
  "type": "node",
  "id": 12797340802,
  "tags": {
   "amenity": "charging_station"
  },
  "province": "Livorno",
  "lat": 42.7874659,
  "lon": 10.2847671
 },
 {
  "type": "node",
  "id": 12801876662,
  "tags": {
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "covered": "no",
   "description": "JuicePole",
   "fee": "yes",
   "indoor": "no",
   "motorcar": "yes",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "socket:type2": "2"
  },
  "province": "Livorno",
  "lat": 43.5407034,
  "lon": 10.3245668
 },
 {
  "type": "node",
  "id": 12806062043,
  "tags": {
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "covered": "no",
   "description": "JuicePole",
   "fee": "yes",
   "indoor": "no",
   "motorcar": "yes",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "socket:type2": "2"
  },
  "province": "Livorno",
  "lat": 43.5330652,
  "lon": 10.3192795
 },
 {
  "type": "node",
  "id": 12847048155,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "covered": "no",
   "description": "Enel X Way fast con i cavi",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q116116836",
   "ref": "23BZ5266A",
   "ref:EU:EVSE": "IT*EV0*E23BZ5266A*1;IT*EV0*E23BZ5266A*2;IT*EV0*E23BZ5266A*3",
   "socket:chademo": "1",
   "socket:chademo:output": "62 kW",
   "socket:type2_cable": "1",
   "socket:type2_cable:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "75 kW"
  },
  "province": "Livorno",
  "lat": 43.5555213,
  "lon": 10.3359699
 },
 {
  "type": "node",
  "id": 12848802798,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "covered": "no",
   "motorcar": "yes",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535"
  },
  "province": "Livorno",
  "lat": 43.5538687,
  "lon": 10.3213321
 },
 {
  "type": "node",
  "id": 12884215234,
  "tags": {
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "covered": "no",
   "description": "JuicePole",
   "fee": "yes",
   "indoor": "no",
   "motorcar": "yes",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "socket:type2": "2",
   "wikimedia_commons": "File:Colonnina ricarica Enel X Way, Via di Salviano, Livorno, 2025.jpg"
  },
  "province": "Livorno",
  "lat": 43.5322099,
  "lon": 10.342639
 },
 {
  "type": "node",
  "id": 12898613532,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "covered": "no",
   "fee": "yes",
   "motorcar": "yes",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "socket:type2": "2",
   "wikimedia_commons": "File:Colonnina ricarica Enel X Way, parcheggio Via dei condotti vecchi, Livorno, 2025.jpg"
  },
  "province": "Livorno",
  "lat": 43.554205,
  "lon": 10.3410771
 },
 {
  "type": "node",
  "id": 12898613533,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "covered": "no",
   "fee": "yes",
   "motorcar": "yes",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "socket:type2": "2"
  },
  "province": "Livorno",
  "lat": 43.5541297,
  "lon": 10.3410979
 },
 {
  "type": "node",
  "id": 12922031280,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "check_date": "2025-06-17",
   "covered": "no",
   "socket:type2_cable": "2"
  },
  "province": "Livorno",
  "lat": 43.357938,
  "lon": 10.4443394
 },
 {
  "type": "node",
  "id": 12959922563,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "capacity": "4",
   "motorcar": "no",
   "operator": "Comune di Suvereto",
   "operator:type": "public",
   "scooter": "no"
  },
  "province": "Livorno",
  "lat": 43.0138132,
  "lon": 10.7613023
 },
 {
  "type": "node",
  "id": 12989297653,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "designated",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref": "32T7KK3AR00093",
   "ref:EU:EVSE": "32T7KK3AR00093*1;32T7KK3AR00093*2;32T7KK3AR00093*3",
   "socket:chademo": "1",
   "socket:chademo:output": "50 kW",
   "socket:type2": "1",
   "socket:type2:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "50 kW"
  },
  "province": "Livorno",
  "lat": 43.0261593,
  "lon": 10.6102359
 },
 {
  "type": "node",
  "id": 13013883652,
  "tags": {
   "amenity": "charging_station"
  },
  "province": "Livorno",
  "lat": 43.5605322,
  "lon": 10.3161453
 },
 {
  "type": "node",
  "id": 13017056959,
  "tags": {
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "covered": "no",
   "description": "JuicePole",
   "fee": "yes",
   "indoor": "no",
   "motorcar": "yes",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "socket:type2": "2"
  },
  "province": "Livorno",
  "lat": 43.5303117,
  "lon": 10.3063036
 },
 {
  "type": "node",
  "id": 13025401673,
  "tags": {
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "covered": "no",
   "description": "JuicePole",
   "fee": "yes",
   "indoor": "no",
   "motorcar": "yes",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "socket:type2": "2"
  },
  "province": "Livorno",
  "lat": 43.500713,
  "lon": 10.321846
 },
 {
  "type": "node",
  "id": 13039598469,
  "tags": {
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "brand": "Enel X Way",
   "brand:wikidata": "Q116116836",
   "capacity": "2",
   "covered": "no",
   "description": "Waypole 2.1",
   "fee": "yes",
   "indoor": "no",
   "motorcar": "yes",
   "name": "Enel X Way",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref": "24XP22T3QQJAN00468",
   "socket:type2": "2"
  },
  "province": "Livorno",
  "lat": 43.5419096,
  "lon": 10.3233345
 },
 {
  "type": "node",
  "id": 13068558087,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "check_date": "2025-08-13",
   "fee": "yes",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535",
   "ref:EU:EVSE": "IT*PLN*EE002947*1, IT*PLN*EE002947*2"
  },
  "province": "Livorno",
  "lat": 42.9217214,
  "lon": 10.5316055
 },
 {
  "type": "node",
  "id": 13227714799,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "operator": "E.Co"
  },
  "province": "Livorno",
  "lat": 43.1706742,
  "lon": 10.5655505
 },
 {
  "type": "node",
  "id": 13267332940,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "covered": "no",
   "motorcar": "yes",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535"
  },
  "province": "Livorno",
  "lat": 43.5406995,
  "lon": 10.3019179
 },
 {
  "type": "node",
  "id": 13522924460,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Atlante",
   "brand:wikidata": "Q126913632",
   "capacity": "8",
   "fee": "yes",
   "fixme": "da verificare posizione e funzionalità e se dividere in 4 colonnine",
   "location": "parking",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Atlante",
   "operator:phone": "+39 800 961 624",
   "operator:wikidata": "Q126913632",
   "ref:EU:EVSE": "IT*ATE*E000606*1;IT*ATE*E000606*2;IT*ATE*E000607*1;IT*ATE*E000607*2;IT*ATE*E000608*1;IT*ATE*E000608*2",
   "socket:type2_combo": "8",
   "socket:type2_combo:output": "150 kW"
  },
  "province": "Livorno",
  "lat": 43.5571645,
  "lon": 10.3417283
 },
 {
  "type": "node",
  "id": 13705966261,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "MENNEKES",
   "capacity": "2",
   "fee": "yes",
   "manufacturer": "MENNEKES",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Mennekes Electric Italia Srl",
   "ref": "2025029",
   "ref:EU:EVSE": "IT*MDS*E2025029*001;IT*MDS*E2025029*002",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 43.3875709,
  "lon": 10.4574661
 },
 {
  "type": "node",
  "id": 13706456815,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "fee": "yes",
   "fixme": "check me",
   "opening_hours": "24/7",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "socket:chademo": "1",
   "socket:chademo:output": "50 kW",
   "socket:type2_cable": "1",
   "socket:type2_cable:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "75kW"
  },
  "province": "Livorno",
  "lat": 43.3535851,
  "lon": 10.4614611
 },
 {
  "type": "node",
  "id": 13721680965,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "ricarica",
   "capacity": "3",
   "email": "ricarica@ferasrl.it",
   "fee": "yes",
   "location": "parking",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Fera Srl",
   "operator:phone": "+39 02 37069908",
   "operator:website": "https://ricarica.biz",
   "parking:position": "surface",
   "ref": "INGE-6H0520212860",
   "ref:EU:EVSE": "IT*GES*EQGJ;IT*GES*EVBB;IT*GES*EQJP",
   "socket:chademo": "1",
   "socket:chademo:output": "50 kW",
   "socket:type2": "1",
   "socket:type2:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "50 kW",
   "start_date": "2026-04-10"
  },
  "province": "Livorno",
  "lat": 43.5320448,
  "lon": 10.3270385
 },
 {
  "type": "node",
  "id": 13768572381,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "capacity": "2",
   "covered": "no",
   "fee": "yes",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 43.525015,
  "lon": 10.3356178
 },
 {
  "type": "node",
  "id": 13768618132,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "capacity": "2",
   "covered": "no",
   "fee": "yes",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 43.5106079,
  "lon": 10.3202954
 },
 {
  "type": "node",
  "id": 13816039075,
  "tags": {
   "access": "customers",
   "amenity": "charging_station",
   "brand": "Scame",
   "covered": "no",
   "indoor": "no",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "socket:type2": "2"
  },
  "province": "Livorno",
  "lat": 43.4885176,
  "lon": 10.3294343
 },
 {
  "type": "node",
  "id": 13833854726,
  "tags": {
   "access": "private",
   "amenity": "charging_station",
   "fee": "yes",
   "operator": "E-corner",
   "operator:wikidata": "Q139817327",
   "socket:scame": "3",
   "socket:type2": "4",
   "socket:type2_combo": "2"
  },
  "province": "Livorno",
  "lat": 43.5555725,
  "lon": 10.303376
 },
 {
  "type": "node",
  "id": 13846906540,
  "tags": {
   "amenity": "charging_station",
   "socket:type2": "2"
  },
  "province": "Livorno",
  "lat": 43.0611837,
  "lon": 10.6148311
 },
 {
  "type": "node",
  "id": 13849449928,
  "tags": {
   "amenity": "charging_station",
   "bicycle": "yes",
   "capacity": "2",
   "motorcar": "no"
  },
  "province": "Livorno",
  "lat": 43.0611618,
  "lon": 10.6154837
 },
 {
  "type": "node",
  "id": 13876697784,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:contactless": "yes",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "designated",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref:EU:EVSE": "IT*ENX*E20XP22T3KK1AL00446*1, IT*ENX*E20XP22T3KK1AL00446*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 42.9238324,
  "lon": 10.5331226
 },
 {
  "type": "node",
  "id": 13891662628,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "capacity": "3",
   "colour": "red",
   "name": "DINAclub - Stazione di Ricarica e-Bike",
   "network": "DINAclub",
   "operator": "Repower",
   "operator:website": "https://www.repower.com/dina/",
   "operator:wikidata": "Q674712",
   "operator:wikipedia": "it:Repower"
  },
  "province": "Livorno",
  "lat": 43.0588479,
  "lon": 10.6168594
 },
 {
  "type": "node",
  "id": 13927197639,
  "tags": {
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "covered": "no",
   "description": "JuicePole",
   "fee": "yes",
   "indoor": "no",
   "motorcar": "yes",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "socket:type2": "2"
  },
  "province": "Livorno",
  "lat": 43.5193211,
  "lon": 10.3238782
 },
 {
  "type": "node",
  "id": 13949995716,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "fee": "yes",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref": "20XP22T3KK1AL00447",
   "ref:EU:EVSE": "IT*ENX*E20XP22T3KK1AL00447*1;IT*ENX*E20XP22T3KK1AL00447*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 42.9244517,
  "lon": 10.5258591
 },
 {
  "type": "node",
  "id": 13950391917,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref:EU:EVSE": "IT*ENX*E20XP22T3KK1AL00449*1, IT*ENX*E20XP22T3KK1AL00449*2"
  },
  "province": "Livorno",
  "lat": 42.9231919,
  "lon": 10.5304824
 },
 {
  "type": "node",
  "id": 13978887702,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "fee": "yes",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535",
   "ref:EU:EVSE": "IT*PLN*EE002945*1, IT*PLN*EE002945*2"
  },
  "province": "Livorno",
  "lat": 42.9250769,
  "lon": 10.5314398
 },
 {
  "type": "node",
  "id": 13978887703,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "fee": "yes",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535",
   "ref:EU:EVSE": "IT*PLN*EE002966*1, IT*PLN*EE002966*2"
  },
  "province": "Livorno",
  "lat": 42.9302172,
  "lon": 10.5212252
 },
 {
  "type": "node",
  "id": 13978887704,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref:EU:EVSE": "IT*ENX*E21XP22T3KK4AK548RJ*1, IT*ENX*E21XP22T3KK4AK548RJ*2"
  },
  "province": "Livorno",
  "lat": 42.9333993,
  "lon": 10.5197985
 },
 {
  "type": "node",
  "id": 13978887705,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "fee": "yes",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535",
   "ref:EU:EVSE": "IT*PLN*EE002968*1, IT*PLN*EE002968*2"
  },
  "province": "Livorno",
  "lat": 42.9368439,
  "lon": 10.5179191
 },
 {
  "type": "node",
  "id": 13978887706,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref:EU:EVSE": "IT*ENX*E20XP22T3KK1AL00436*1, IT*ENX*E20XP22T3KK1AL00436*2"
  },
  "province": "Livorno",
  "lat": 42.9381665,
  "lon": 10.5224732
 },
 {
  "type": "node",
  "id": 13978887707,
  "tags": {
   "amenity": "charging_station",
   "brand": "ricarica",
   "capacity": "2",
   "fee": "yes",
   "operator": "Go Electric Stations SRLS",
   "ref:EU:EVSE": "IT*GES*E799579229, IT*GES*E799579230"
  },
  "province": "Livorno",
  "lat": 42.9383371,
  "lon": 10.504013
 },
 {
  "type": "node",
  "id": 13978887708,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Plenitude",
   "capacity": "3",
   "fee": "yes",
   "operator": "Plenitude",
   "operator:wikidata": "Q96240525",
   "ref": "EH000335",
   "ref:EU:EVSE": "IT*PLN*EH000335*1, IT*PLN*EH000335*2, IT*PLN*EH000335*3",
   "socket:type2": "1",
   "socket:type2:output": "22 kW",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "110 kW"
  },
  "province": "Livorno",
  "lat": 42.9370248,
  "lon": 10.5073497
 },
 {
  "type": "node",
  "id": 13978887709,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "fee": "yes",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref": "E25BZ1418C",
   "ref:EU:EVSE": "IT*EVO*E25BZ1418C*1D, IT*EVO*E25BZ1418C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90 kW"
  },
  "province": "Livorno",
  "lat": 42.9346636,
  "lon": 10.5046577
 },
 {
  "type": "node",
  "id": 13978887710,
  "tags": {
   "access": "unknown",
   "amenity": "charging_station",
   "capacity": "2",
   "fee": "yes",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535",
   "ref:EU:EVSE": "IT*PLN*EE003654*1, IT*PLN*EE003654*2"
  },
  "province": "Livorno",
  "lat": 42.9890697,
  "lon": 10.4902139
 },
 {
  "type": "node",
  "id": 13978887711,
  "tags": {
   "access": "unknown",
   "amenity": "charging_station",
   "capacity": "2",
   "fee": "yes",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535",
   "ref:EU:EVSE": "IT*PLN*EE003651*1, IT*PLN*EE003651*2"
  },
  "province": "Livorno",
  "lat": 42.9883811,
  "lon": 10.4908741
 },
 {
  "type": "node",
  "id": 13978887712,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "fee": "yes",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535",
   "ref:EU:EVSE": "IT*PLN*EE002967*1, IT*PLN*EE002967*2"
  },
  "province": "Livorno",
  "lat": 42.93319,
  "lon": 10.5080432
 },
 {
  "type": "node",
  "id": 13978887713,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "fee": "yes",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535",
   "ref:EU:EVSE": "IT*PLN*EE002909*1, IT*PLN*EE002909*2"
  },
  "province": "Livorno",
  "lat": 42.9974008,
  "lon": 10.5193982
 },
 {
  "type": "node",
  "id": 14069176740,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "covered": "no",
   "name": "Enel X",
   "opening_hours": "24/7",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90"
  },
  "province": "Livorno",
  "lat": 43.0429265,
  "lon": 10.708692
 },
 {
  "type": "node",
  "id": 14091835714,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "ricarica",
   "capacity": "2",
   "email": "ricarica@ferasrl.it",
   "fee": "yes",
   "location": "parking",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Fera Srl",
   "parking:position": "surface",
   "phone": "+39 02 37069908",
   "ref": "6S0A222A3364",
   "socket:type2": "2",
   "socket:type2:output": "22 kW",
   "website": "https://ricarica.biz"
  },
  "province": "Livorno",
  "lat": 43.3501834,
  "lon": 10.4625009
 },
 {
  "type": "node",
  "id": 14091857228,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "e.co Energia Corrente",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "designated",
   "operator": "Fortech S.r.l.",
   "phone": "+39 06 89685300",
   "ref": "12004057700005",
   "ref:EU:EVSE": "IT*EC0*E12004057700005*1;IT*EC0*E12004057700005*2",
   "socket:type2": "2",
   "socket:type2:output": "21 kW"
  },
  "province": "Livorno",
  "lat": 43.3518698,
  "lon": 10.4549554
 },
 {
  "type": "node",
  "id": 14106312919,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Plenitude",
   "brand:wikidata": "Q113577101",
   "capacity": "2",
   "covered": "no",
   "description": "Modello Hypercharger di Alpitronic S.r.l.",
   "fee": "yes",
   "location": "street",
   "manufacturer": "Alpitronic S.r.l.",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Plenitude",
   "operator:phone": "+39 02 30329066",
   "operator:wikidata": "Q96240525",
   "ref": "H000993",
   "ref:EU:EVSE": "IT*BEC*EH000993*1;IT*BEC*EH000993*2;IT*BEC*EH000993*3",
   "socket:type2_cable": "1",
   "socket:type2_cable:output": "22 kW",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "110 kW",
   "start_date": "2026"
  },
  "province": "Livorno",
  "lat": 43.5450929,
  "lon": 10.3044301
 },
 {
  "type": "node",
  "id": 14129320080,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "covered": "no",
   "fee": "yes",
   "model": "JuiceMedia 2.0",
   "motorcar": "yes",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref": "22XU22T3NNXU100015",
   "socket:type2": "2",
   "start_date": "2022"
  },
  "province": "Livorno",
  "lat": 43.5473515,
  "lon": 10.3383845
 },
 {
  "type": "node",
  "id": 14129320081,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:membership_card": "yes",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "covered": "no",
   "fee": "yes",
   "model": "JuiceMedia 2.0",
   "motorcar": "yes",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref": "22XU22T3NNXU100016",
   "socket:type2": "2",
   "start_date": "2022"
  },
  "province": "Livorno",
  "lat": 43.5473596,
  "lon": 10.3383252
 },
 {
  "type": "node",
  "id": 14155920149,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "2",
   "fee": "yes",
   "object:city": "Marciana",
   "object:housenumber": "10",
   "object:postcode": "57030",
   "object:street": "Via delle Fonti",
   "operator": "Plenitude",
   "operator:wikidata": "Q96240525",
   "ref": "E003822",
   "ref:EU:EVSE": "IT*BEC*E003822*1;IT*BEC*E003822*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 42.7907703,
  "lon": 10.1674537
 },
 {
  "type": "node",
  "id": 14163218834,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:iso_15118": "yes",
   "authentication:rfid": "yes",
   "brand": "ricarica",
   "capacity": "2",
   "email": "ricarica@ferasrl.it",
   "fee": "yes",
   "location": "parking",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Fera Srl",
   "operator:phone": "+39 02 37069908",
   "operator:website": "https://ricarica.biz",
   "parking:position": "surface",
   "ref": "DE4040B1GS7C00225T",
   "ref:EU:EVSE": "IT*GES*ETVE;IT*GES*ETYY",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "50 kW"
  },
  "province": "Livorno",
  "lat": 42.8113804,
  "lon": 10.3193485
 },
 {
  "type": "node",
  "id": 14219763958,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2"
  },
  "province": "Livorno",
  "lat": 43.331528,
  "lon": 10.4592198
 },
 {
  "type": "node",
  "id": 14366941501,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "fee": "yes",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref": "E22BZ3963A",
   "ref:EU:EVSE": "IT*EVO*E22BZ3963A*1, IT*EVO*E22BZ3963A*2, IT*EVO*E22BZ3963A*3",
   "socket:chademo": "1",
   "socket:chademo:output": "62 kW",
   "socket:type2": "1",
   "socket:type2:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "75 kW"
  },
  "province": "Livorno",
  "lat": 43.0279023,
  "lon": 10.6106758
 },
 {
  "type": "node",
  "id": 14372483195,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref:EU:EVSE": "IT*EVO*E25BZ2124C*1, IT*EVO*E25BZ2124C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90 kW"
  },
  "province": "Livorno",
  "lat": 43.1590488,
  "lon": 10.611593
 },
 {
  "type": "node",
  "id": 14372555695,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref:EU:EVSE": "EVO*E25BZ1426C*1, EVO*E25BZ1426C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90 kW"
  },
  "province": "Livorno",
  "lat": 43.1643782,
  "lon": 10.6104437
 },
 {
  "type": "node",
  "id": 14372729528,
  "tags": {
   "access": "permissive",
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "yes",
   "operator": "Electrip",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "60kW"
  },
  "province": "Livorno",
  "lat": 43.3518568,
  "lon": 10.4660217
 },
 {
  "type": "node",
  "id": 14372758998,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "ricarica",
   "capacity": "2",
   "email": "ricarica@ferasrl.it",
   "fee": "yes",
   "location": "parking",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Fera Srl",
   "parking:position": "surface",
   "phone": "+39 02 37069908",
   "socket:type2": "2",
   "socket:type2:output": "22 kW",
   "website": "https://ricarica.biz"
  },
  "province": "Livorno",
  "lat": 43.3964659,
  "lon": 10.4300562
 },
 {
  "type": "node",
  "id": 14379133993,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "socket:chademo": "2",
   "socket:chademo:output": "50 kW",
   "socket:type2_cable": "2",
   "socket:type2_cable:output": "22 kW",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "50 kW"
  },
  "province": "Livorno",
  "lat": 43.0899771,
  "lon": 10.5420114
 },
 {
  "type": "node",
  "id": 14379174053,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q116116836",
   "ref": "20XM32T7KK4AR00240",
   "ref:EU:EVSE": "IT*EV0*E20XM32T7KK4AR00240*1;IT*EV0*E20XM32T7KK4AR00240*2;IT*EV0*E20XM32T7KK4AR00240*3",
   "socket:chademo": "1",
   "socket:chademo:output": "50 kW",
   "socket:type2_cable": "1",
   "socket:type2_cable:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "50 kW"
  },
  "province": "Livorno",
  "lat": 43.245546,
  "lon": 10.5312608
 },
 {
  "type": "node",
  "id": 14379255601,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "1",
   "fee": "yes",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "operator": "ricarica",
   "socket:type2": "1",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 43.028601,
  "lon": 10.5989941
 },
 {
  "type": "node",
  "id": 14379259085,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref:EU:EVSE": "EVO*E25BZ1424C*1;EVO*E25BZ1424C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90kW"
  },
  "province": "Livorno",
  "lat": 43.182194,
  "lon": 10.5504706
 },
 {
  "type": "node",
  "id": 14384647655,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "operator": "Plenitude",
   "operator:wikidata": "Q96240525",
   "ref": "E003816",
   "ref:EU:EVSE": "IT*BEC*E003816*1;IT*BEC*E003816*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 42.7483356,
  "lon": 10.1196849
 },
 {
  "type": "node",
  "id": 14384702740,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref": "22T3QQJAN00697",
   "ref:EU:EVSE": "IT*ELX*E22T3QQJAN00697*1;IT*ELX*E22T3QQJAN00697*2",
   "socket:type2": "2",
   "socket:type2:output": "15 kW"
  },
  "province": "Livorno",
  "lat": 42.8051413,
  "lon": 10.1969527
 },
 {
  "type": "node",
  "id": 14384709460,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref": "22T3KK4AL00247",
   "ref:EU:EVSE": "IT*ELX*E22T3KK4AL00247*1;IT*ELX*E22T3KK4AL00247*2",
   "socket:type2": "2",
   "socket:type2:output": "14 kW"
  },
  "province": "Livorno",
  "lat": 42.8027038,
  "lon": 10.1986621
 },
 {
  "type": "node",
  "id": 14384722219,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "brand": "Be Charge",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535",
   "ref": "E003814",
   "ref:EU:EVSE": "IT*BEC*E003814*1;IT*BEC*E003814*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 42.7591258,
  "lon": 10.1123361
 },
 {
  "type": "node",
  "id": 14384745135,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "operator": "Plenitude",
   "operator:wikidata": "Q96240525",
   "ref": "E003821",
   "ref:EU:EVSE": "IT*BEC*E003821*1;IT*BEC*E003821*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 42.7864408,
  "lon": 10.1847438
 },
 {
  "type": "node",
  "id": 14384771828,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref": "25BZ1429C",
   "ref:EU:EVSE": "IT*EVO*E25BZ1429C*1;IT*EVO*E25BZ1429C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90 kW"
  },
  "province": "Livorno",
  "lat": 42.7657003,
  "lon": 10.394912
 },
 {
  "type": "node",
  "id": 14384773366,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref": "25BZ1420C",
   "ref:EU:EVSE": "IT*EVO*E25BZ1420C*1;IT*EVO*E25BZ1420C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90 kW"
  },
  "province": "Livorno",
  "lat": 42.7682497,
  "lon": 10.3927338
 },
 {
  "type": "node",
  "id": 14384817633,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref": "25BZ1430C",
   "ref:EU:EVSE": "IT*EVO*E25BZ1430C*1;IT*EVO*E25BZ1430C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90 kW"
  },
  "province": "Livorno",
  "lat": 42.7678511,
  "lon": 10.4006634
 },
 {
  "type": "node",
  "id": 14391264575,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref": "22T5HK1AL00074",
   "ref:EU:EVSE": "IT*ENX*E22T5HK1AL00074*1;IT*ENX*E22T5HK1AL00074*2",
   "socket:type2": "1",
   "socket:type2:output": "22",
   "socket:type3a": "1",
   "socket:type3a:output": "3.7"
  },
  "province": "Livorno",
  "lat": 42.8003137,
  "lon": 10.2704148
 },
 {
  "type": "node",
  "id": 14391274828,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Poste Italiane",
   "brand:wikidata": "Q495026",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref": "22T3QQJCZ00455",
   "ref:EU:EVSE": "IT*ENX*E22T3QQJCZ00455*1;IT*ENX*E22T3QQJCZ00455*2",
   "socket:type2": "2",
   "socket:type2:output": "22"
  },
  "province": "Livorno",
  "lat": 42.7444211,
  "lon": 10.2320035
 },
 {
  "type": "node",
  "id": 14391297083,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Be Charge",
   "capacity": "2",
   "fee": "yes",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535",
   "ref": "E004110",
   "ref:EU:EVSE": "IT*BEC*E004110*1;IT*BEC*E004110*2",
   "socket:type2": "2",
   "socket:type2:output": "22"
  },
  "province": "Livorno",
  "lat": 42.746014,
  "lon": 10.2325965
 },
 {
  "type": "node",
  "id": 14391297194,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Be Charge",
   "capacity": "2",
   "fee": "yes",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535",
   "ref": "E004113",
   "ref:EU:EVSE": "IT*BEC*E004113*1;IT*BEC*E004113*2",
   "socket:type2": "2",
   "socket:type2:output": "22"
  },
  "province": "Livorno",
  "lat": 42.744155,
  "lon": 10.2325043
 },
 {
  "type": "node",
  "id": 14391305592,
  "tags": {
   "access": "unknown",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Repower",
   "capacity": "1",
   "fee": "yes",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "ref": "GRP00727",
   "ref:EU:EVSE": "IT*REV*EGRP00727*1",
   "socket:type2": "1",
   "socket:type2:output": "22"
  },
  "province": "Livorno",
  "lat": 42.7518403,
  "lon": 10.2449694
 },
 {
  "type": "node",
  "id": 14391387280,
  "tags": {
   "access": "unknown",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Repower",
   "capacity": "1",
   "fee": "yes",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "ref": "GSP00504",
   "ref:EU:EVSE": "IT*REV*EGSP00504*1",
   "socket:type2": "1",
   "socket:type2:output": "22"
  },
  "province": "Livorno",
  "lat": 42.7516263,
  "lon": 10.2378904
 },
 {
  "type": "node",
  "id": 14391411702,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Plenitude",
   "brand:wikidata": "Q113550882",
   "capacity": "2",
   "fee": "yes",
   "operator": "Plenitude",
   "operator:wikidata": "Q96240525",
   "ref": "E004111",
   "ref:EU:EVSE": "IT*BEC*E004111*1;IT*BEC*E004111*2",
   "socket:type2": "2",
   "socket:type2:output": "22"
  },
  "province": "Livorno",
  "lat": 42.7529722,
  "lon": 10.2114154
 },
 {
  "type": "node",
  "id": 14391441401,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Plenitude",
   "brand:wikidata": "Q113550882",
   "capacity": "2",
   "fee": "yes",
   "operator": "Plenitude",
   "operator:wikidata": "Q96240525",
   "ref": "E004112",
   "ref:EU:EVSE": "IT*BEC*E004112*1;IT*BEC*E004112*2",
   "socket:type2": "2",
   "socket:type2:output": "22"
  },
  "province": "Livorno",
  "lat": 42.7642242,
  "lon": 10.234867
 },
 {
  "type": "node",
  "id": 14392609614,
  "tags": {
   "access": "unknown",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Vivono",
   "capacity": "2",
   "fee": "yes",
   "manufacturer": "Mennekes",
   "manufacturer:wikidata": "Q1920572",
   "operator": "Vivono",
   "ref": "2025200",
   "ref:EU:EVSE": "IT*MDS*E2025200*001;IT*MDS*E2025200*002",
   "socket:type2": "2",
   "socket:type2:output": "22"
  },
  "province": "Livorno",
  "lat": 42.7614083,
  "lon": 10.3009766
 },
 {
  "type": "node",
  "id": 14392647824,
  "tags": {
   "access": "unknown",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Repower",
   "capacity": "1",
   "fee": "yes",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "ref": "GSP01199",
   "ref:EU:EVSE": "IT*REV*EGRP01199*1",
   "socket:type2": "1",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 42.7612312,
  "lon": 10.3567879
 },
 {
  "type": "node",
  "id": 14392661547,
  "tags": {
   "access": "unknown",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Repower",
   "capacity": "1",
   "fee": "yes",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "ref": "GSP00586",
   "ref:EU:EVSE": "IT*REV*EGRP00586*1",
   "socket:type2": "1",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 42.7580003,
  "lon": 10.36038
 },
 {
  "type": "node",
  "id": 14392718485,
  "tags": {
   "access": "unknown",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Repower",
   "capacity": "1",
   "fee": "yes",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "ref": "GSP00589",
   "ref:EU:EVSE": "IT*REV*EGRP00589*1",
   "socket:type2": "1",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 42.7580202,
  "lon": 10.3604454
 },
 {
  "type": "node",
  "id": 14392750134,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "ricarica",
   "capacity": "1",
   "email": "ricarica@ferasrl.it",
   "fee": "yes",
   "location": "parking",
   "opening_hours": "24/7",
   "operator": "Fera Srl",
   "parking:position": "surface",
   "phone": "+39 02 37069908",
   "ref": "AE0022G1GR2C00034G",
   "ref:EU:EVSE": "IT*FER*AE0022G1GR2C00034G*1",
   "socket:type2": "1",
   "socket:type2:output": "22 kW",
   "website": "https://ricarica.biz"
  },
  "province": "Livorno",
  "lat": 42.7591116,
  "lon": 10.3767541
 },
 {
  "type": "node",
  "id": 14392773682,
  "tags": {
   "access": "unknown",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Repower",
   "capacity": "1",
   "fee": "yes",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "ref": "TACR2240422S0058",
   "ref:EU:EVSE": "IT*REV*ETACR2240422S0058*1",
   "socket:type2": "1",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 42.7713146,
  "lon": 10.4084195
 },
 {
  "type": "node",
  "id": 14392811416,
  "tags": {
   "access": "unknown",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Repower",
   "capacity": "1",
   "fee": "yes",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "ref": "GSS00253",
   "ref:EU:EVSE": "IT*REV*EGSS00253*1",
   "socket:type2": "1",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 42.7234379,
  "lon": 10.4222017
 },
 {
  "type": "node",
  "id": 14392850863,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref": "20XP22T3KK4AZ00056",
   "ref:EU:EVSE": "IT*ENX*E20XP22T3KK4AZ00056*1;IT*ENX*E20XP22T3KK4AZ00056*2",
   "socket:type2": "2",
   "socket:type2:output": "20 kW"
  },
  "province": "Livorno",
  "lat": 42.8027803,
  "lon": 10.307711
 },
 {
  "type": "node",
  "id": 14392859782,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref": "22T3QQ1AN00420",
   "ref:EU:EVSE": "IT*ENX*E22T3QQ1AN00420*1;IT*ENX*E22T3QQ1AN00420*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 42.8194633,
  "lon": 10.4293401
 },
 {
  "type": "node",
  "id": 14392866729,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Duferco Energia",
   "capacity": "2",
   "fee": "yes",
   "operator": "Duferco Energia",
   "operator:wikidata": "Q113465226",
   "ref": "E000568",
   "ref:EU:EVSE": "IT*DUF*E000568*1;IT*DUF*E000568*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 42.7958014,
  "lon": 10.3533098
 },
 {
  "type": "node",
  "id": 14392877823,
  "tags": {
   "access": "unknown",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "opening_hours": "24/7",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref": "20XP22T5HK4AL00102",
   "ref:EU:EVSE": "IT*ENX*E20XP22T5HK4AL00102*1;IT*ENX*E20XP22T5HK4AL00102*2",
   "socket:type2": "1",
   "socket:type2:output": "22 kW",
   "socket:type3a": "1",
   "socket:type3a:output": "3.7 kW"
  },
  "province": "Livorno",
  "lat": 42.8021769,
  "lon": 10.3179067
 },
 {
  "type": "node",
  "id": 14392992556,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref": "20XP22T3KK1AL00486",
   "ref:EU:EVSE": "IT*ENX*E20XP22T3KK1AL00486*1;IT*ENX*E20XP22T3KK1AL00486*2",
   "socket:type2": "2",
   "socket:type2:output": "14.48 kW"
  },
  "province": "Livorno",
  "lat": 42.8089315,
  "lon": 10.3064579
 },
 {
  "type": "node",
  "id": 14392995494,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "ricarica",
   "capacity": "2",
   "fee": "yes",
   "location": "parking",
   "opening_hours": "24/7",
   "operator": "Fera Srl",
   "operator:email": "ricarica@ferasrl.it",
   "operator:phone": "+39 02 37069908",
   "operator:website": "https://ricarica.biz",
   "parking:position": "surface",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 42.8114009,
  "lon": 10.3193571
 },
 {
  "type": "node",
  "id": 14393008501,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref": "22T3KKJAL00576",
   "ref:EU:EVSE": "IT*ENX*E22T3KKJAL00576*1;IT*ENX*E22T3KKJAL00576*2",
   "socket:type2": "2",
   "socket:type2:output": "15 kW"
  },
  "province": "Livorno",
  "lat": 42.8082411,
  "lon": 10.3108547
 },
 {
  "type": "node",
  "id": 14393008502,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref": "22T3KK1AL00500",
   "ref:EU:EVSE": "IT*ENX*E22T3KK1AL00500*1;IT*ENX*E22T3KK1AL00500*2",
   "socket:type2": "2",
   "socket:type2:output": "15 kW"
  },
  "province": "Livorno",
  "lat": 42.8082391,
  "lon": 10.310947
 },
 {
  "type": "node",
  "id": 14393089728,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref": "22T3KKJAK01464",
   "ref:EU:EVSE": "IT*ENX*E22T3KKJAK01464*1;IT*ENX*E22T3KKJAK01464*2",
   "socket:type2": "2",
   "socket:type2:output": "15 kW"
  },
  "province": "Livorno",
  "lat": 42.8125101,
  "lon": 10.3151417
 },
 {
  "type": "node",
  "id": 14393235701,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref": "22T3KK1AL00746",
   "ref:EU:EVSE": "IT*ENX*E22T3KK1AL00746*1;IT*ENX*E22T3KK1AL00746*2",
   "socket:type2": "2",
   "socket:type2:output": "15 kW"
  },
  "province": "Livorno",
  "lat": 42.8131035,
  "lon": 10.3225073
 },
 {
  "type": "node",
  "id": 14398979362,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref": "22T3KK4AD00255",
   "ref:EU:EVSE": "IT*ENX*E22T3KK4AD00255*1;IT*ENX*E22T3KK4AD00255*2",
   "socket:type2": "2",
   "socket:type2:output": "20 kW"
  },
  "province": "Livorno",
  "lat": 43.3103202,
  "lon": 10.525706
 },
 {
  "type": "node",
  "id": 14398986527,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "phone": "+39 051 5060 875",
   "ref": "22T3KKJAK01252",
   "ref:EU:EVSE": "IT*ENX*E22T3KKJAK01252*1;IT*ENX*E22T3KKJAK01252*2",
   "socket:type2": "2",
   "socket:type2:output": "15 kW"
  },
  "province": "Livorno",
  "lat": 43.3133139,
  "lon": 10.5131433
 },
 {
  "type": "node",
  "id": 14399004917,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "phone": "+39 051 5060 875",
   "ref": "22T3KK4AD00262",
   "ref:EU:EVSE": "IT*ENX*E22T3KK4AD00262*1;IT*ENX*E22T3KK4AD00262*2",
   "socket:type2": "2",
   "socket:type2:output": "15 kW"
  },
  "province": "Livorno",
  "lat": 43.3286936,
  "lon": 10.5126474
 },
 {
  "type": "node",
  "id": 14399009647,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "phone": "+39 051 5060 875",
   "ref": "22T3KK4AL00210",
   "ref:EU:EVSE": "IT*ENX*E22T3KK4AL00210*1;IT*ENX*E22T3KK4AL00210*2",
   "socket:type2": "2",
   "socket:type2:output": "15 kW"
  },
  "province": "Livorno",
  "lat": 43.3267132,
  "lon": 10.5070873
 },
 {
  "type": "node",
  "id": 14399016580,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "brand": "Enerhub",
   "capacity": "2",
   "fee": "yes",
   "location": "parking",
   "opening_hours": "24/7",
   "operator": "Enerhub",
   "ref": "T2P2223S000245",
   "ref:EU:EVSE": "IT*ENH*ET2P2223S000245*1;IT*ENH*ET2P2223S000245*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 43.3296487,
  "lon": 10.5236808
 },
 {
  "type": "node",
  "id": 14399016581,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "brand": "Enerhub",
   "capacity": "2",
   "fee": "yes",
   "location": "parking",
   "opening_hours": "24/7",
   "operator": "Enerhub",
   "ref": "T2P2223S000246",
   "ref:EU:EVSE": "IT*ENH*ET2P2223S000246*1;IT*ENH*ET2P2223S000246*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 43.329786,
  "lon": 10.5236379
 },
 {
  "type": "node",
  "id": 14399016582,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "brand": "Enerhub",
   "capacity": "2",
   "fee": "yes",
   "location": "parking",
   "opening_hours": "24/7",
   "operator": "Enerhub",
   "ref": "T2P2223S000285",
   "ref:EU:EVSE": "IT*ENH*ET2P2223S000285*1;IT*ENH*ET2P2223S000285*2;IT*ENH*ET2P2223S000285*3;IT*ENH*ET2P2223S000285*4",
   "socket:schuko": "2",
   "socket:schuko:output": "3.7 kW",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 43.3299133,
  "lon": 10.5235395
 },
 {
  "type": "node",
  "id": 14399043327,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "brand": "Enerhub",
   "capacity": "2",
   "fee": "yes",
   "location": "parking",
   "opening_hours": "24/7",
   "operator": "Enerhub",
   "ref": "T2P2223S000240",
   "ref:EU:EVSE": "IT*ENH*ET2P2223S000240*1;IT*ENH*ET2P2223S000240*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 43.3306877,
  "lon": 10.5234952
 },
 {
  "type": "node",
  "id": 14403956227,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "ricarica",
   "capacity": "1",
   "email": "ricarica@ferasrl.it",
   "fee": "yes",
   "location": "parking",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Fera Srl",
   "parking:position": "surface",
   "phone": "+39 02 37069908",
   "ref": "6K04222A2510",
   "ref:EU:EVSE": "IT*GES*EIUG",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "50 kW",
   "website": "https://ricarica.biz"
  },
  "province": "Livorno",
  "lat": 43.3964782,
  "lon": 10.4300936
 },
 {
  "type": "node",
  "id": 14403956296,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "e.co Energia Corrente",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "designated",
   "operator": "Fortech S.r.l.",
   "phone": "+39 06 89685300",
   "ref": "12004057700007",
   "ref:EU:EVSE": "IT*EC0*E12004057700007*1;IT*EC0*E12004057700007*2",
   "socket:type2": "2",
   "socket:type2:output": "21 kW"
  },
  "province": "Livorno",
  "lat": 43.4078291,
  "lon": 10.4732894
 },
 {
  "type": "node",
  "id": 14403979138,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "e.co Energia Corrente",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "designated",
   "operator": "Fortech S.r.l.",
   "phone": "+39 06 89685300",
   "ref": "12004057700009",
   "ref:EU:EVSE": "IT*EC0*E12004057700009*1;IT*EC0*E12004057700009*2",
   "socket:type2": "2",
   "socket:type2:output": "21 kW"
  },
  "province": "Livorno",
  "lat": 43.385043,
  "lon": 10.4668205
 },
 {
  "type": "node",
  "id": 14404092780,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "e.co Energia Corrente",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "designated",
   "operator": "Fortech S.r.l.",
   "phone": "+39 06 89685300",
   "ref": "5570000118",
   "ref:EU:EVSE": "IT*EC0*E5570000118*1;IT*EC0*E5570000118*2",
   "socket:type2": "2",
   "socket:type2:output": "21 kW"
  },
  "province": "Livorno",
  "lat": 43.3916077,
  "lon": 10.4317868
 },
 {
  "type": "node",
  "id": 14404095510,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "e.co Energia Corrente",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "designated",
   "operator": "Fortech S.r.l.",
   "phone": "+39 06 89685300",
   "ref": "12004057700008",
   "ref:EU:EVSE": "IT*EC0*E12004057700008*1;IT*EC0*E12004057700008*2",
   "socket:type2": "2",
   "socket:type2:output": "21 kW"
  },
  "province": "Livorno",
  "lat": 43.3956748,
  "lon": 10.4494934
 },
 {
  "type": "node",
  "id": 14404099180,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "e.co Energia Corrente",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "designated",
   "operator": "Fortech S.r.l.",
   "phone": "+39 06 89685300",
   "ref": "12004057700010",
   "ref:EU:EVSE": "IT*EC0*E12004057700010*1;IT*EC0*E12004057700010*2",
   "socket:type2": "2",
   "socket:type2:output": "21 kW"
  },
  "province": "Livorno",
  "lat": 43.3937195,
  "lon": 10.4349686
 },
 {
  "type": "node",
  "id": 14404099776,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "MENNEKES",
   "capacity": "1",
   "fee": "yes",
   "location": "street",
   "manufacturer": "MENNEKES",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Mennekes Electric Italia Srl",
   "ref": "2025486",
   "ref:EU:EVSE": "IT*MDS*E2025486*001",
   "socket:type2": "1",
   "socket:type2:output": "11 kW"
  },
  "province": "Livorno",
  "lat": 43.3866236,
  "lon": 10.4671266
 },
 {
  "type": "node",
  "id": 14404118217,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "e.co Energia Corrente",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "designated",
   "operator": "Fortech S.r.l.",
   "phone": "+39 06 89685300",
   "ref": "12004057700003",
   "ref:EU:EVSE": "IT*EC0*E12004057700003*1;IT*EC0*E12004057700003*2",
   "socket:type2": "2",
   "socket:type2:output": "21 kW"
  },
  "province": "Livorno",
  "lat": 43.4038788,
  "lon": 10.4218593
 },
 {
  "type": "node",
  "id": 14404204323,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Repower",
   "capacity": "1",
   "fee": "yes",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "ref": "ETACR2245022S1271*1",
   "ref:EU:EVSE": "IT*REVETACR2245022S1271*1*1",
   "socket:type2": "1",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 43.4656651,
  "lon": 10.3418359
 },
 {
  "type": "node",
  "id": 14406026008,
  "tags": {
   "access": "unknown",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "REPOWER",
   "capacity": "1",
   "fee": "yes",
   "fixme": "posizione e disponibilità da verificare",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "ref": "ETACR2244822S0588*1",
   "ref:EU:EVSE": "IT*REVETACR2244822S0588*1*1",
   "socket:type2": "1",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "lat": 43.2909838,
  "lon": 10.5116911
 },
 {
  "type": "node",
  "id": 14406072801,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "phone": "+39 051 5060875",
   "ref": "23XP22T3KK4AK383RJ",
   "ref:EU:EVSE": "IT*ENX*E23XP22T3KK4AK383RJ*1;IT*ENX*E23XP22T3KK4AK383RJ*2",
   "socket:type2": "2",
   "socket:type2:output": "15 kW"
  },
  "province": "Livorno",
  "lat": 43.2694174,
  "lon": 10.5448318
 },
 {
  "type": "node",
  "id": 14406120937,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "phone": "+39 051 5060875",
   "ref": "25BZ2120C",
   "ref:EU:EVSE": "IT*EV0*E25BZ2120C*1;IT*EV0*E25BZ2120C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90 kW"
  },
  "province": "Livorno",
  "lat": 43.1713997,
  "lon": 10.5669554
 },
 {
  "type": "way",
  "id": 1300550435,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "phone": "+39 051 5060 875",
   "ref": "22T3KKJCK00833",
   "ref:EU:EVSE": "IT*ENX*E22T3KKJCK00833*1;IT*ENX*E22T3KKJCK00833*2",
   "socket:type2": "2",
   "socket:type2:output": "15 kW"
  },
  "province": "Livorno",
  "center": {
   "lat": 43.2964573,
   "lon": 10.5021254
  }
 },
 {
  "type": "way",
  "id": 1506423220,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "brand": "Tesla Supercharger",
   "brand:website": "https://www.tesla.com/supercharger",
   "brand:wikidata": "Q17089620",
   "capacity": "8",
   "fee": "yes",
   "frequency": "0",
   "motorcar": "designated",
   "name": "Tesla Supercharger",
   "network:en": "Supercharger",
   "network:website": "https://www.tesla.com/supercharger",
   "network:wikidata": "Q17089620",
   "opening_hours": "07:30-21:00",
   "operator": "Tesla",
   "operator:wikidata": "Q478214",
   "ref:tesla": "30295",
   "socket:type2_combo": "16",
   "socket:type2_combo:output": "250 kW",
   "website": "https://www.tesla.com/findus/location/supercharger/30295",
   "wikimedia_commons": "File:Tesla supercharger station, Livorno, 2026, 02.jpg"
  },
  "province": "Livorno",
  "center": {
   "lat": 43.5497695,
   "lon": 10.3395965
  }
 },
 {
  "type": "way",
  "id": 1511117317,
  "tags": {
   "access": "private",
   "amenity": "charging_station",
   "operator": "Poste Italiane",
   "operator:wikidata": "Q495026"
  },
  "province": "Livorno",
  "center": {
   "lat": 43.5553453,
   "lon": 10.33826
  }
 },
 {
  "type": "way",
  "id": 1514428756,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "6",
   "covered": "no",
   "fee": "yes",
   "motorcar": "yes",
   "operator": "Neogy",
   "operator:wikidata": "Q126912835",
   "phone": "+39 0471 986 004",
   "phone:IT": "800 832 855",
   "socket:type2": "6"
  },
  "province": "Livorno",
  "center": {
   "lat": 43.5548549,
   "lon": 10.3047483
  }
 },
 {
  "type": "way",
  "id": 1518973992,
  "tags": {
   "access": "private",
   "amenity": "charging_station",
   "capacity": "4",
   "motorcar": "yes"
  },
  "province": "Livorno",
  "center": {
   "lat": 42.92708,
   "lon": 10.545567
  }
 },
 {
  "type": "way",
  "id": 1530616015,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "IPlanet",
   "capacity": "6",
   "covered": "yes",
   "fee": "yes",
   "frequency": "0",
   "motorcar": "designated",
   "name": "IPlanet",
   "operator": "IPlanet",
   "operator:phone": "(+39) 800 069 442",
   "ref:EU:EVSE": "IT*IPE*E313508370033*1;IT*IPE*E313508370033*2;IPE*E170002647*1;IPE*E170002647*2;IPE*E170002647*3;IT*IPE*E170002442*1;IPE*E170002442*2",
   "socket:chademo": "1",
   "socket:chademo:output": "150 kW",
   "socket:type2": "1",
   "socket:type2:output": "22 kW",
   "socket:type2_combo": "4",
   "socket:type2_combo:output": "300 kW"
  },
  "province": "Livorno",
  "center": {
   "lat": 43.0902619,
   "lon": 10.5519749
  }
 },
 {
  "type": "way",
  "id": 1530696899,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "ricarica",
   "capacity": "2",
   "operator": "ricarica",
   "ref:EU:EVSE": "IT*GES*EJNE,IT*GES*EXAV",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "50 kW"
  },
  "province": "Livorno",
  "center": {
   "lat": 43.3090916,
   "lon": 10.5291507
  }
 },
 {
  "type": "way",
  "id": 1531285342,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q116116836",
   "ref": "20XM32T7KK4AR00129",
   "ref:EU:EVSE": "IT*EV0*E20XM32T7KK4AR00129*1;IT*EV0*E20XM32T7KK4AR00129*2;IT*EV0*E20XM32T7KK4AR00129*3",
   "socket:chademo": "1",
   "socket:chademo:output": "50 kW",
   "socket:type2_cable": "1",
   "socket:type2_cable:output": "30 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "50 kW"
  },
  "province": "Livorno",
  "center": {
   "lat": 43.3134174,
   "lon": 10.5330112
  }
 },
 {
  "type": "way",
  "id": 1533216804,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "4",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836"
  },
  "province": "Livorno",
  "center": {
   "lat": 43.0275889,
   "lon": 10.6087628
  }
 },
 {
  "type": "way",
  "id": 1534584085,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "capacity": "2",
   "fee": "yes",
   "name": "Enel",
   "operator": "Enel",
   "operator:wikidata": "Q651222",
   "ref": "25BZ1421C",
   "ref:EU:EVSE": "EVO*E25BZ1421C*1, EVO*E25BZ1421C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90 kW"
  },
  "province": "Livorno",
  "center": {
   "lat": 42.9379983,
   "lon": 10.5034298
  }
 },
 {
  "type": "way",
  "id": 1553184847,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "FastWay",
   "brand:wikidata": "Q138795551",
   "capacity": "2",
   "fee": "yes",
   "operator": "FastWay",
   "ref": "E000633",
   "ref:EU:EVSE": "IT*FWY*E000633*01;IT*FWY*E000633*02",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "120 kW"
  },
  "province": "Livorno",
  "center": {
   "lat": 42.9426012,
   "lon": 10.5355251
  }
 },
 {
  "type": "way",
  "id": 1577191215,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "IPlanet",
   "capacity": "4",
   "fee": "yes",
   "frequency": "0",
   "opening_hours": "24/7",
   "operator": "IPlanet",
   "panoramax": "742aa21e-98c3-406a-84e7-d4a759f50859",
   "socket:type2_combo": "4",
   "socket:type2_combo:output": "300kW"
  },
  "province": "Livorno",
  "center": {
   "lat": 43.2712109,
   "lon": 10.5423263
  }
 },
 {
  "type": "way",
  "id": 1577555710,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "FastWay",
   "brand:wikidata": "Q138795551",
   "capacity": "2",
   "fee": "yes",
   "name": "FastWay",
   "operator": "FastWay",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "120 kW"
  },
  "province": "Livorno",
  "center": {
   "lat": 43.313857,
   "lon": 10.5329569
  }
 },
 {
  "type": "way",
  "id": 1577560755,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "fee": "yes",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref": "32T7CB4W000022",
   "ref:EU:EVSE": "32T7CB4W000022*1,32T7CB4W000022*2,32T7CB4W000022*3"
  },
  "province": "Livorno",
  "center": {
   "lat": 43.3083459,
   "lon": 10.5283215
  }
 },
 {
  "type": "way",
  "id": 1577711909,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "fee": "yes",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref": "E22BZ3963A",
   "ref:EU:EVSE": "IT*EVO*E22BZ3963A*1, IT*EVO*E22BZ3963A*2, IT*EVO*E22BZ3963A*3"
  },
  "province": "Livorno",
  "center": {
   "lat": 43.0278913,
   "lon": 10.6106805
  }
 },
 {
  "type": "way",
  "id": 1579527839,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "area": "yes",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "6",
   "fee": "yes",
   "name": "Poste Italiane",
   "opening_hours": "24/7",
   "operator": "Poste Italiane",
   "operator:wikidata": "Q495026",
   "socket:type2": "6",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "center": {
   "lat": 43.0280275,
   "lon": 10.6009377
  }
 },
 {
  "type": "way",
  "id": 1581249880,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "area": "yes",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "ref": "22T3KK4AD00251",
   "ref:EU:EVSE": "IT*ENX*E22T3KK4AD00251*1;IT*ENX*E22T3KK4AD00251*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Livorno",
  "center": {
   "lat": 42.8029451,
   "lon": 10.1932725
  }
 },
 {
  "type": "node",
  "id": 1950723278,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "1",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "socket:type2": "2",
   "socket:type2:output": "22 kW",
   "socket:type3a": "1",
   "socket:type3a:output": "25 kW"
  },
  "province": "Pisa",
  "lat": 43.7175673,
  "lon": 10.409155
 },
 {
  "type": "node",
  "id": 2263005279,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel",
   "capacity": "2",
   "check_date": "2025-09-26",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "payment:cash": "no",
   "payment:credit_cards": "yes",
   "payment:debit_cards": "yes",
   "ref:enel:serial_number": "N.13EP22T5311F000015"
  },
  "province": "Pisa",
  "lat": 43.7097583,
  "lon": 10.409329
 },
 {
  "type": "node",
  "id": 2263007597,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel",
   "capacity": "1",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815"
  },
  "province": "Pisa",
  "lat": 43.7117545,
  "lon": 10.3970362
 },
 {
  "type": "node",
  "id": 2263260060,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "capacity": "2",
   "charging_station:output": "22 kW",
   "name": "Enel",
   "operator": "Enel",
   "operator:wikidata": "Q651222",
   "ref": "S.Caterina1 - 11EP21T2302C000179"
  },
  "province": "Pisa",
  "lat": 43.7213834,
  "lon": 10.4033984
 },
 {
  "type": "node",
  "id": 2263274980,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "socket:type2": "1",
   "socket:type2:output": "22 kW",
   "socket:type3a": "1"
  },
  "province": "Pisa",
  "lat": 43.7076038,
  "lon": 10.4324342
 },
 {
  "type": "node",
  "id": 2263275667,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "1",
   "charging_station:output": "22 kW",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815"
  },
  "province": "Pisa",
  "lat": 43.7102934,
  "lon": 10.4002603
 },
 {
  "type": "node",
  "id": 2401540225,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "charging_station:output": "22 kW",
   "name": "Enel - stazione di ricarica",
   "operator": "Enel",
   "operator:wikidata": "Q651222",
   "ref:enel:code": "ENEL_00000034",
   "ref:enel:serial_number": "N.10EP21T2302A000038"
  },
  "province": "Pisa",
  "lat": 43.728657,
  "lon": 10.389432
 },
 {
  "type": "node",
  "id": 2401540287,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "charging_station:output": "22 kW",
   "name": "Enel - stazione di ricarica",
   "operator": "Enel",
   "operator:wikidata": "Q651222",
   "ref:enel:code": "ENEL_00000063",
   "ref:enel:serial_number": "N.10EP21T2302A000031"
  },
  "province": "Pisa",
  "lat": 43.72869,
  "lon": 10.38942
 },
 {
  "type": "node",
  "id": 2401540408,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "operator:wikipedia": "en:Enel X",
   "ref:enel:code": "ENEL_00000076",
   "ref:enel:serial_number": "N.10EP21T2302A000027"
  },
  "province": "Pisa",
  "lat": 43.7101,
  "lon": 10.42166
 },
 {
  "type": "node",
  "id": 2401540415,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "operator:wikipedia": "en:Enel X",
   "ref:enel:code": "ENEL_00000077",
   "ref:enel:serial_number": "N.10EP21T2302A000021"
  },
  "province": "Pisa",
  "lat": 43.71018,
  "lon": 10.42165
 },
 {
  "type": "node",
  "id": 2401540416,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel",
   "charging_station:output": "22 kW",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref:enel:code": "ENEL_00000078",
   "ref:enel:serial_number": "N.10EP21T2302A000008"
  },
  "province": "Pisa",
  "lat": 43.72235,
  "lon": 10.41366
 },
 {
  "type": "node",
  "id": 2401540417,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel",
   "charging_station:output": "22 kW",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref:enel:code": "ENEL_00000079",
   "ref:enel:serial_number": "N.10EP21T2302A000032"
  },
  "province": "Pisa",
  "lat": 43.72241,
  "lon": 10.41372
 },
 {
  "type": "node",
  "id": 2401540418,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel",
   "name": "Enel - stazione di ricarica",
   "ref:enel:code": "ENEL_00000080",
   "ref:enel:serial_number": "N.10EP21T2302A000018"
  },
  "province": "Pisa",
  "lat": 43.7139623,
  "lon": 10.4098772
 },
 {
  "type": "node",
  "id": 2401540419,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel",
   "name": "Enel - stazione di ricarica",
   "ref:enel:code": "ENEL_00000081",
   "ref:enel:serial_number": "N.10EP21T2302A000007"
  },
  "province": "Pisa",
  "lat": 43.71377,
  "lon": 10.4093
 },
 {
  "type": "node",
  "id": 2401540421,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel X",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "operator:wikipedia": "en:Enel X",
   "ref:enel:code": "ENEL_00000083",
   "ref:enel:serial_number": "18DP22T5HK1U000103",
   "socket:type2": "1",
   "socket:type2:output": "22 kW",
   "socket:type3": "1",
   "socket:type3:output": "22 kW"
  },
  "province": "Pisa",
  "lat": 43.7259219,
  "lon": 10.3985097
 },
 {
  "type": "node",
  "id": 2401540422,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "operator": "Enel",
   "ref:enel:code": "ENEL_00000084",
   "ref:enel:serial_number": "N.10EP21T2302A000015"
  },
  "province": "Pisa",
  "lat": 43.71225,
  "lon": 10.42127
 },
 {
  "type": "node",
  "id": 2401540423,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "brand:wikipedia": "en:Enel",
   "name": "Enel",
   "ref:enel:code": "ENEL_00000085",
   "ref:enel:serial_number": "N.10EP21T2302A000017"
  },
  "province": "Pisa",
  "lat": 43.7123308,
  "lon": 10.4212898
 },
 {
  "type": "node",
  "id": 2401540431,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "brand:wikipedia": "en:Enel",
   "charging_station:output": "22 kW",
   "name": "Enel",
   "operator": "Enel",
   "operator:wikidata": "Q651222",
   "ref:enel:code": "ENEL_00000088",
   "ref:enel:serial_number": "N.10EP21T2302A000020"
  },
  "province": "Pisa",
  "lat": 43.724368,
  "lon": 10.4106112
 },
 {
  "type": "node",
  "id": 2401540432,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "brand:wikipedia": "en:Enel",
   "charging_station:output": "22 kW",
   "name": "Enel",
   "operator": "Enel",
   "operator:wikidata": "Q651222",
   "ref:enel:code": "ENEL_00000089",
   "ref:enel:serial_number": "N.10EP21T2302A000013"
  },
  "province": "Pisa",
  "lat": 43.7243535,
  "lon": 10.4106712
 },
 {
  "type": "node",
  "id": 2401540433,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref:enel:code": "ENEL_00000096",
   "ref:enel:serial_number": "N.10EP21T2302B000112"
  },
  "province": "Pisa",
  "lat": 43.7110501,
  "lon": 10.3914801
 },
 {
  "type": "node",
  "id": 2401540434,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "brand:wikipedia": "en:Enel",
   "charging_station:output": "22 kW",
   "name": "Enel",
   "operator": "Enel",
   "operator:wikidata": "Q651222",
   "ref:enel:code": "ENEL_00000105",
   "ref:enel:serial_number": "N.10EP21T2302A000023"
  },
  "province": "Pisa",
  "lat": 43.7243872,
  "lon": 10.4105442
 },
 {
  "type": "node",
  "id": 2401540495,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel",
   "capacity": "1",
   "charging_station:output": "22 kW",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref:enel:code": "ENEL_00000205",
   "ref:enel:serial_number": "N.16ZP22T5AB1R000119"
  },
  "province": "Pisa",
  "lat": 43.7160389,
  "lon": 10.394612
 },
 {
  "type": "node",
  "id": 2401540497,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref:enel:code": "ENEL_00000210",
   "ref:enel:serial_number": "N.10EP21T2302B000113"
  },
  "province": "Pisa",
  "lat": 43.7110165,
  "lon": 10.3914643
 },
 {
  "type": "node",
  "id": 2401540539,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref:enel:code": "ENEL_00000289",
   "ref:enel:serial_number": "N.11EP21T2302C000181"
  },
  "province": "Pisa",
  "lat": 43.67142,
  "lon": 10.27439
 },
 {
  "type": "node",
  "id": 2401540573,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel",
   "capacity": "2",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref:enel:code": "ENEL_00000290",
   "ref:enel:serial_number": "N.11EP21T2302C000182",
   "socket:type2": "2",
   "socket:type2:output": "22 kW",
   "socket:type3a": "2"
  },
  "province": "Pisa",
  "lat": 43.6273587,
  "lon": 10.2890695
 },
 {
  "type": "node",
  "id": 2401540576,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref:enel:code": "ENEL_00000292",
   "ref:enel:serial_number": "N.11EP21T2302C000184"
  },
  "province": "Pisa",
  "lat": 43.65151,
  "lon": 10.28458
 },
 {
  "type": "node",
  "id": 2401540692,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "brand:wikipedia": "en:Enel",
   "capacity": "1",
   "name": "Enel",
   "ref:enel:code": "ENEL_00000377",
   "ref:enel:serial_number": "N.10EP21T2302B000115"
  },
  "province": "Pisa",
  "lat": 43.7148577,
  "lon": 10.4209132
 },
 {
  "type": "node",
  "id": 2401540693,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "brand:wikipedia": "en:Enel",
   "capacity": "1",
   "name": "Enel",
   "ref:enel:code": "ENEL_00000378",
   "ref:enel:serial_number": "N.11EP21T2301C000012"
  },
  "province": "Pisa",
  "lat": 43.7148618,
  "lon": 10.420884
 },
 {
  "type": "node",
  "id": 2401541793,
  "tags": {
   "access": "yes",
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "brand:wikipedia": "en:Enel",
   "capacity": "1",
   "fee": "yes",
   "name": "Enel",
   "opening_hours": "24/7",
   "operator": "Enel",
   "operator:wikidata": "Q651222",
   "operator:wikipedia": "en:Enel",
   "ref:enel:code": "ENEL_00000599",
   "ref:enel:serial_number": "N.10EP21T2302B000111",
   "socket:type2": "1",
   "socket:type2:output": "22 kW"
  },
  "province": "Pisa",
  "lat": 43.70518,
  "lon": 10.40137
 },
 {
  "type": "node",
  "id": 2690148375,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "brand:wikipedia": "en:Enel",
   "capacity": "4",
   "charging_station:output": "22 kW",
   "name": "Enel",
   "operator": "Enel",
   "operator:wikidata": "Q651222",
   "ref:enel:serial_number": "N.10EP21T2302A000019"
  },
  "province": "Pisa",
  "lat": 43.720831,
  "lon": 10.3893824
 },
 {
  "type": "node",
  "id": 2941198539,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel",
   "capacity": "1",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815"
  },
  "province": "Pisa",
  "lat": 43.7117102,
  "lon": 10.3970543
 },
 {
  "type": "node",
  "id": 2941198540,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel",
   "capacity": "1",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815"
  },
  "province": "Pisa",
  "lat": 43.7116685,
  "lon": 10.3970712
 },
 {
  "type": "node",
  "id": 4073757193,
  "tags": {
   "access": "yes",
   "addr:city": "Volterra",
   "addr:country": "IT",
   "addr:postcode": "56048",
   "addr:street": "Piazza Caduti nei Lager Nazisti",
   "amenity": "charging_station",
   "brand": "Enel X Way",
   "capacity": "2",
   "description": "Punto di Ricarica: AEEG 242 - Enel Distribuzione Serial number: 14EP22T5BA1F000006 Tipi di prese: Type 2 (22kW), Type 3a",
   "fee": "yes",
   "name": "Pole Station EnelDrive",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836",
   "website": "https://www.eneldrive.it/"
  },
  "province": "Pisa",
  "lat": 43.4037062,
  "lon": 10.8609517
 },
 {
  "type": "node",
  "id": 4236958722,
  "tags": {
   "amenity": "charging_station",
   "name": "Pole Station EnelDrive",
   "operator": "Enel Distribuzione",
   "website": "https://www.eneldrive.it/"
  },
  "province": "Pisa",
  "lat": 43.2379754,
  "lon": 10.8860563
 },
 {
  "type": "node",
  "id": 5473706604,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "capacity": "2",
   "charging_station:output": "22 kW",
   "name": "Enel",
   "operator": "Enel",
   "operator:wikidata": "Q651222",
   "ref": "10EP21T2302A000029"
  },
  "province": "Pisa",
  "lat": 43.7213806,
  "lon": 10.4034305
 },
 {
  "type": "node",
  "id": 5473725481,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel",
   "capacity": "1",
   "charging_station:output": "22 kW",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref:enel:code": "ENEL_00000206",
   "ref:enel:serial_number": "N.10EP21T2302A000042"
  },
  "province": "Pisa",
  "lat": 43.7160715,
  "lon": 10.3946025
 },
 {
  "type": "node",
  "id": 5473729746,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel X",
   "charging_station:output": "22 kW",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "operator:wikipedia": "en:Enel X",
   "ref:enel:serial_number": "21XP22T5HKJAL00007"
  },
  "province": "Pisa",
  "lat": 43.7141584,
  "lon": 10.4090078
 },
 {
  "type": "node",
  "id": 5473729747,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel X",
   "charging_station:output": "22 kW",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "operator:wikipedia": "en:Enel X",
   "ref:enel:serial_number": "21XP22T5HKJAL00002"
  },
  "province": "Pisa",
  "lat": 43.7141635,
  "lon": 10.4089869
 },
 {
  "type": "node",
  "id": 5784598707,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel X",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "operator:wikipedia": "en:Enel X",
   "ref:enel:serial_number": "18DP22T5HK5U000055",
   "socket:type2": "1",
   "socket:type2:output": "22 kW",
   "socket:type3": "1",
   "socket:type3:output": "22 kW"
  },
  "province": "Pisa",
  "lat": 43.7259574,
  "lon": 10.39852
 },
 {
  "type": "node",
  "id": 6903247049,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel",
   "capacity": "2",
   "fee": "yes",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref:enel": "19XP22T3KK4AD00385",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Pisa",
  "lat": 43.709891,
  "lon": 10.4331802
 },
 {
  "type": "node",
  "id": 7612907830,
  "tags": {
   "amenity": "charging_station",
   "authentication:none": "yes",
   "capacity": "2",
   "fee": "no",
   "maxstay": "30 minutes",
   "opening_hours": "08:00-21:00",
   "operator": "Lidl",
   "operator:wikidata": "Q151954",
   "socket:type2": "2"
  },
  "province": "Pisa",
  "lat": 43.7150901,
  "lon": 10.3830933
 },
 {
  "type": "node",
  "id": 7685033882,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "charge": "0.37 EUR",
   "fee": "yes",
   "name": "Ricarica",
   "operator": "Next Charge",
   "socket:type2_cable": "2",
   "socket:type2_cable:output": "22 kW",
   "website": "https://nextcharge.network/"
  },
  "province": "Pisa",
  "lat": 43.759421,
  "lon": 10.4391475
 },
 {
  "type": "node",
  "id": 7773382765,
  "tags": {
   "amenity": "charging_station",
   "bicycle": "no",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "brand:wikipedia": "en:Enel",
   "capacity": "2",
   "name": "Enel X"
  },
  "province": "Pisa",
  "lat": 43.69139,
  "lon": 10.7945382
 },
 {
  "type": "node",
  "id": 8068763428,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q116116836",
   "ref": "25BZ2034C",
   "ref:EU:EVSE": "IT*EV0*E25BZ2034C*1;IT*EV0*E25BZ2034C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:current": "250",
   "socket:type2_combo:output": "90 kW",
   "socket:type2_combo:voltage": "1000"
  },
  "province": "Pisa",
  "lat": 43.7617385,
  "lon": 10.4363582
 },
 {
  "type": "node",
  "id": 8137207329,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "fixme": "verificare la posizione",
   "name": "DINAclub - Stazione di Ricarica e-Bike",
   "network": "DINAclub",
   "operator": "Repower",
   "operator:website": "https://www.repower.com/dina/",
   "operator:wikidata": "Q674712",
   "operator:wikipedia": "it:Repower"
  },
  "province": "Pisa",
  "lat": 43.3915667,
  "lon": 10.6150178
 },
 {
  "type": "node",
  "id": 8214033260,
  "tags": {
   "addr:country": "IT",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "ref:enel:code": "ENEL_00000288",
   "ref:enel:serial_number": "N.11EP21T2302C000180"
  },
  "province": "Pisa",
  "lat": 43.6714524,
  "lon": 10.274483
 },
 {
  "type": "node",
  "id": 8303591214,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:EnelX",
   "capacity": "2",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "operator:wikipedia": "en:Enel X"
  },
  "province": "Pisa",
  "lat": 43.5653465,
  "lon": 10.5915529
 },
 {
  "type": "node",
  "id": 8303591215,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "brand:wikipedia": "en:Enel",
   "name": "Enel",
   "operator": "Enel"
  },
  "province": "Pisa",
  "lat": 43.5585799,
  "lon": 10.5977179
 },
 {
  "type": "node",
  "id": 8988537003,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815"
  },
  "province": "Pisa",
  "lat": 43.7797303,
  "lon": 10.4006182
 },
 {
  "type": "node",
  "id": 9576356942,
  "tags": {
   "amenity": "charging_station",
   "bicycle": "yes",
   "bus": "no",
   "fee": "no",
   "hgv": "no",
   "motorcar": "no",
   "opening_hours": "24/7",
   "scooter": "no"
  },
  "province": "Pisa",
  "lat": 43.7270473,
  "lon": 10.5171066
 },
 {
  "type": "node",
  "id": 9577867696,
  "tags": {
   "amenity": "charging_station",
   "bicycle": "yes",
   "fixme": "Check tariff, plugs and amperage",
   "wikimedia_commons": "File:Colonnina di riparazione bici e ricarica e-bike, Marina di Pisa, 2022.jpg"
  },
  "province": "Pisa",
  "lat": 43.6646314,
  "lon": 10.2817648
 },
 {
  "type": "node",
  "id": 9714216355,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Blitz Power",
   "capacity": "2",
   "fee": "yes",
   "location": "parking",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Blitz Power",
   "operator:phone": "+39 0824 995311",
   "operator:website": "https://www.ivpc.com",
   "ref": "19BZ00750",
   "ref:EU:EVSE": "IT*GES*EHNF;IT*GES*EHNG;IT*GES*EHNH",
   "socket:chademo": "1",
   "socket:chademo:output": "62 kW",
   "socket:type2": "1",
   "socket:type2:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "75 kW"
  },
  "province": "Pisa",
  "lat": 43.6694577,
  "lon": 10.35985
 },
 {
  "type": "node",
  "id": 9726421255,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "check_date": "2026-11-22",
   "covered": "no",
   "description": "solo biciclette",
   "fee": "no",
   "opening_hours": "24/7"
  },
  "province": "Pisa",
  "lat": 43.6846042,
  "lon": 10.3429738
 },
 {
  "type": "node",
  "id": 9770680391,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "yes",
   "name": "Enel X",
   "opening_hours": "24/7",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "operator:wikipedia": "en:Enel X"
  },
  "province": "Pisa",
  "lat": 43.7099386,
  "lon": 10.7741512
 },
 {
  "type": "node",
  "id": 9838843632,
  "tags": {
   "amenity": "charging_station",
   "name": "becharge",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535"
  },
  "province": "Pisa",
  "lat": 43.698425,
  "lon": 10.3880449
 },
 {
  "type": "node",
  "id": 9856090855,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "capacity": "2",
   "name": "Enel",
   "operator": "Enel",
   "operator:wikidata": "Q651222"
  },
  "province": "Pisa",
  "lat": 43.6847231,
  "lon": 10.5023898
 },
 {
  "type": "node",
  "id": 9957667502,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815"
  },
  "province": "Pisa",
  "lat": 43.6882305,
  "lon": 10.8955459
 },
 {
  "type": "node",
  "id": 9983288984,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535"
  },
  "province": "Pisa",
  "lat": 43.6831033,
  "lon": 10.6183547
 },
 {
  "type": "node",
  "id": 9983350855,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815"
  },
  "province": "Pisa",
  "lat": 43.6524636,
  "lon": 10.6236282
 },
 {
  "type": "node",
  "id": 9983389147,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815"
  },
  "province": "Pisa",
  "lat": 43.6543559,
  "lon": 10.6261137
 },
 {
  "type": "node",
  "id": 10058174560,
  "tags": {
   "amenity": "charging_station",
   "bicycle": "yes",
   "name": "DINAclub",
   "network": "DINAclub",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "operator:wikipedia": "it:Repower",
   "website": "https://www.repower.com/dina/"
  },
  "province": "Pisa",
  "lat": 43.3469335,
  "lon": 10.5743209
 },
 {
  "type": "node",
  "id": 10082393091,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "brand:wikipedia": "en:Enel",
   "capacity": "1",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815"
  },
  "province": "Pisa",
  "lat": 43.7116238,
  "lon": 10.3970894
 },
 {
  "type": "node",
  "id": 10287611713,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535"
  },
  "province": "Pisa",
  "lat": 43.6831052,
  "lon": 10.6183964
 },
 {
  "type": "node",
  "id": 10827323693,
  "tags": {
   "amenity": "charging_station"
  },
  "province": "Pisa",
  "lat": 43.5277856,
  "lon": 10.6149956
 },
 {
  "type": "node",
  "id": 10876541596,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836"
  },
  "province": "Pisa",
  "lat": 43.4024913,
  "lon": 10.8757629
 },
 {
  "type": "node",
  "id": 11003030403,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "name": "DINAclub",
   "network": "DINAclub",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "operator:wikipedia": "it:Repower",
   "website": "https://www.repower.com/dina/"
  },
  "province": "Pisa",
  "lat": 43.2986454,
  "lon": 10.8728693
 },
 {
  "type": "node",
  "id": 11025250022,
  "tags": {
   "amenity": "charging_station",
   "capacity": "4",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Pisa",
  "lat": 43.6708645,
  "lon": 10.5824222
 },
 {
  "type": "node",
  "id": 11025250023,
  "tags": {
   "amenity": "charging_station",
   "capacity": "4",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Pisa",
  "lat": 43.6708297,
  "lon": 10.5824149
 },
 {
  "type": "node",
  "id": 11078219068,
  "tags": {
   "access": "permissive",
   "amenity": "charging_station",
   "brand": "Tesla, Inc.",
   "brand:wikidata": "Q478214",
   "capacity": "1",
   "charging_station:output": "17kW",
   "fee": "no",
   "name": "Tesla Destination Charger",
   "operator": "Villa Lena",
   "short_name": "Tesla"
  },
  "province": "Pisa",
  "lat": 43.5924635,
  "lon": 10.8209547
 },
 {
  "type": "node",
  "id": 11107006623,
  "tags": {
   "access": "customers",
   "amenity": "charging_station",
   "bicycle": "yes",
   "fee": "yes",
   "name": "DINAclub e-bike charging station",
   "name:it": "Stazione di ricarica e-Bike DINAclub",
   "network": "DINAclub",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "operator:wikipedia": "it:Repower",
   "payment:app": "yes",
   "website": "https://www.repower.com/dina/"
  },
  "province": "Pisa",
  "lat": 43.6825035,
  "lon": 10.5684117
 },
 {
  "type": "node",
  "id": 11194827354,
  "tags": {
   "amenity": "charging_station",
   "authentication:none": "yes",
   "fee": "no",
   "maxstay": "30 minutes",
   "opening_hours": "08:00-21:00",
   "operator": "Lidl",
   "operator:wikidata": "Q151954",
   "socket:type2": "2"
  },
  "province": "Pisa",
  "lat": 43.6784065,
  "lon": 10.4758996
 },
 {
  "type": "node",
  "id": 11204902660,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "capacity": "2",
   "name": "Enel",
   "operator": "Enel",
   "operator:wikidata": "Q651222"
  },
  "province": "Pisa",
  "lat": 43.6863757,
  "lon": 10.4863932
 },
 {
  "type": "node",
  "id": 11225406625,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "name": "Enel",
   "operator": "Enel",
   "operator:wikidata": "Q651222"
  },
  "province": "Pisa",
  "lat": 43.722358,
  "lon": 10.4995404
 },
 {
  "type": "node",
  "id": 11225423438,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "name": "Enel",
   "operator": "Enel",
   "operator:wikidata": "Q651222"
  },
  "province": "Pisa",
  "lat": 43.7217838,
  "lon": 10.4967483
 },
 {
  "type": "node",
  "id": 11232696845,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel",
   "name": "Enel",
   "operator": "Enel",
   "operator:wikidata": "Q651222"
  },
  "province": "Pisa",
  "lat": 43.6765603,
  "lon": 10.5485432
 },
 {
  "type": "node",
  "id": 11232722276,
  "tags": {
   "amenity": "charging_station"
  },
  "province": "Pisa",
  "lat": 43.6989806,
  "lon": 10.5155154
 },
 {
  "type": "node",
  "id": 11267055248,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815"
  },
  "province": "Pisa",
  "lat": 43.6935561,
  "lon": 10.7053703
 },
 {
  "type": "node",
  "id": 11289472218,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:iso_15118": "yes",
   "authentication:rfid": "yes",
   "brand": "Ewiva",
   "brand:wikidata": "Q123272416",
   "capacity": "1",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Ewiva",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q123272416",
   "ref": "EW0112S1",
   "ref:EU:EVSE": "IT*EWI*EEW0112S1*1",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "100 kW"
  },
  "province": "Pisa",
  "lat": 43.7059835,
  "lon": 10.4328703
 },
 {
  "type": "node",
  "id": 11673319486,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel",
   "brand:wikidata": "Q651222",
   "name": "Enel",
   "operator": "Enel",
   "operator:wikidata": "Q651222"
  },
  "province": "Pisa",
  "lat": 43.725415,
  "lon": 10.5157734
 },
 {
  "type": "node",
  "id": 11911905070,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2x 11kW",
   "fee": "no"
  },
  "province": "Pisa",
  "lat": 43.4032753,
  "lon": 10.8605977
 },
 {
  "type": "node",
  "id": 12007783284,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "fixme": "verificare la posizione",
   "motorcar": "no",
   "motorcycle": "no",
   "name": "DINAclub",
   "network": "DINAclub",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "operator:wikipedia": "it:Repower",
   "website": "https://www.repower.com/dina/"
  },
  "province": "Pisa",
  "lat": 43.3003017,
  "lon": 10.6561582
 },
 {
  "type": "node",
  "id": 12244253654,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "fixme": "verificare la posizione",
   "network": "DINAclub",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "operator:wikipedia": "it:Repower",
   "website": "https://www.repower.com/it"
  },
  "province": "Pisa",
  "lat": 43.7375517,
  "lon": 10.4297653
 },
 {
  "type": "node",
  "id": 12355287903,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "motorcar": "yes",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535",
   "socket:type2": "2"
  },
  "province": "Pisa",
  "lat": 43.4820649,
  "lon": 10.6431113
 },
 {
  "type": "node",
  "id": 12355287904,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "motorcar": "yes",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535",
   "socket:type2": "2"
  },
  "province": "Pisa",
  "lat": 43.4820485,
  "lon": 10.6431346
 },
 {
  "type": "node",
  "id": 12695323247,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q116116836",
   "ref": "22T3KKJAL299RJ",
   "ref:EU:EVSE": "IT*EV0*E22T3KKJAL299RJ*1;IT*EV0*E22T3KKJAL299RJ*2",
   "socket:type2": "2",
   "socket:type2:output": "15 kW"
  },
  "province": "Pisa",
  "lat": 43.7060938,
  "lon": 10.4327817
 },
 {
  "type": "node",
  "id": 12776633436,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836"
  },
  "province": "Pisa",
  "lat": 43.4018333,
  "lon": 10.8541975
 },
 {
  "type": "node",
  "id": 12776633437,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q116116836",
   "ref": "22BZ2133A",
   "ref:EU:EVSE": "IT*EV0*E22BZ2133A*1;IT*EV0*E22BZ2133A*2;IT*EV0*E22BZ2133A*3",
   "socket:chademo": "1",
   "socket:chademo:output": "62 kW",
   "socket:type2_cable": "1",
   "socket:type2_cable:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "75 kW"
  },
  "province": "Pisa",
  "lat": 43.4085089,
  "lon": 10.8530356
 },
 {
  "type": "node",
  "id": 13062483616,
  "tags": {
   "amenity": "charging_station",
   "capacity": "1"
  },
  "province": "Pisa",
  "lat": 43.6665829,
  "lon": 10.3700881
 },
 {
  "type": "node",
  "id": 13083770946,
  "tags": {
   "amenity": "charging_station",
   "fee": "yes",
   "motorcar": "yes",
   "motorcycle": "yes"
  },
  "province": "Pisa",
  "lat": 43.1659184,
  "lon": 10.8660907
 },
 {
  "type": "node",
  "id": 13129036854,
  "tags": {
   "access": "customers",
   "amenity": "charging_station",
   "covered": "no",
   "fee": "no"
  },
  "province": "Pisa",
  "lat": 43.5618382,
  "lon": 10.8061605
 },
 {
  "type": "node",
  "id": 13195888422,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q116116836",
   "ref": "25BZ2042C",
   "ref:EU:EVSE": "IT*EV0*E25BZ2042C*1;IT*EV0*E25BZ2042C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90 kW"
  },
  "province": "Pisa",
  "lat": 43.6845403,
  "lon": 10.6092579
 },
 {
  "type": "node",
  "id": 13198335934,
  "tags": {
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity:motorcar": "2",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836"
  },
  "province": "Pisa",
  "lat": 43.6669078,
  "lon": 10.6489569
 },
 {
  "type": "node",
  "id": 13227263427,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836"
  },
  "province": "Pisa",
  "lat": 43.6635789,
  "lon": 10.6349425
 },
 {
  "type": "node",
  "id": 13231415826,
  "tags": {
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "2",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836"
  },
  "province": "Pisa",
  "lat": 43.6625685,
  "lon": 10.6295622
 },
 {
  "type": "node",
  "id": 13704375728,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "check_date": "2026-04-03",
   "motorcar": "designated",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535"
  },
  "province": "Pisa",
  "lat": 43.693168,
  "lon": 10.3813488
 },
 {
  "type": "node",
  "id": 13705016076,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "check_date": "2026-04-03",
   "motorcar": "designated",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535"
  },
  "province": "Pisa",
  "lat": 43.6934175,
  "lon": 10.3814846
 },
 {
  "type": "node",
  "id": 13705016077,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "check_date": "2026-04-03",
   "motorcar": "designated",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535"
  },
  "province": "Pisa",
  "lat": 43.6933343,
  "lon": 10.3814394
 },
 {
  "type": "node",
  "id": 13705016078,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "check_date": "2026-04-03",
   "motorcar": "designated",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535"
  },
  "province": "Pisa",
  "lat": 43.6932512,
  "lon": 10.3813941
 },
 {
  "type": "node",
  "id": 13705016079,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "check_date": "2026-04-03",
   "motorcar": "designated",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535"
  },
  "province": "Pisa",
  "lat": 43.6930849,
  "lon": 10.3813036
 },
 {
  "type": "node",
  "id": 13705545663,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815"
  },
  "province": "Pisa",
  "lat": 43.6450147,
  "lon": 10.8140959
 },
 {
  "type": "node",
  "id": 13728328038,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Plenitude",
   "operator:wikidata": "Q96240525",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "110kW"
  },
  "province": "Pisa",
  "lat": 43.694024,
  "lon": 10.3820429
 },
 {
  "type": "node",
  "id": 13728328039,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Plenitude",
   "operator:wikidata": "Q96240525"
  },
  "province": "Pisa",
  "lat": 43.6941525,
  "lon": 10.3821331
 },
 {
  "type": "node",
  "id": 13728328040,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Plenitude",
   "operator:wikidata": "Q96240525",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Pisa",
  "lat": 43.694111,
  "lon": 10.3821089
 },
 {
  "type": "node",
  "id": 13728328041,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Plenitude",
   "brand:wikidata": "Q96240525",
   "capacity": "2",
   "fee": "yes",
   "manufacturer": "Alpitronic",
   "model": "HYC 300",
   "opening_hours": "24/7",
   "operator": "Plenitude",
   "operator:phone": "+39 02 3032 9066",
   "operator:website": "https://eniplenitude.com/",
   "operator:wikidata": "Q96240525",
   "payment:app": "yes",
   "payment:cards": "no",
   "payment:cash": "no",
   "payment:membership_card": "yes",
   "payment:qr_code": "no",
   "ref": "22BZ6935B",
   "ref:EU:EVSE": "IT*BEC*H000798-1;IT*BEC*H000798-2;IT*BEC*H000798-3",
   "socket:type2": "1",
   "socket:type2:current": "32",
   "socket:type2:output": "22 kW",
   "socket:type2:voltage": "230",
   "socket:type2_combo": "2",
   "socket:type2_combo:current": "500 A",
   "socket:type2_combo:output": "110 kW",
   "socket:type2_combo:voltage": "1000 V"
  },
  "province": "Pisa",
  "lat": 43.6940594,
  "lon": 10.3820938
 },
 {
  "type": "node",
  "id": 13728328042,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:none": "yes",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Plenitude",
   "operator:wikidata": "Q96240525",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "110kW"
  },
  "province": "Pisa",
  "lat": 43.6940839,
  "lon": 10.3820653
 },
 {
  "type": "node",
  "id": 13739252710,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel",
   "name": "Enel Way",
   "operator": "Enel",
   "operator:wikidata": "Q651222"
  },
  "province": "Pisa",
  "lat": 43.7168383,
  "lon": 10.5147998
 },
 {
  "type": "node",
  "id": 13761889777,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "designated",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535",
   "socket:type2": "2"
  },
  "province": "Pisa",
  "lat": 43.4125723,
  "lon": 10.5766472
 },
 {
  "type": "node",
  "id": 13767238714,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836"
  },
  "province": "Pisa",
  "lat": 43.7111336,
  "lon": 10.4760985
 },
 {
  "type": "node",
  "id": 13949606295,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:contactless": "yes",
   "authentication:rfid": "yes",
   "brand": "Electra",
   "brand:wikidata": "Q128592938",
   "capacity": "2",
   "covered": "no",
   "fee": "yes",
   "manufacturer": "Alpitronic",
   "manufacturer:wikidata": "Q61063110",
   "model": "HYC 300",
   "opening_hours": "24/7",
   "operator": "Electra",
   "operator:wikidata": "Q128592938",
   "payment:app": "yes",
   "payment:contactless": "yes",
   "payment:credit_cards": "yes",
   "payment:debit_cards": "yes",
   "payment:membership_card": "yes",
   "ref": "23BZ7252B",
   "ref:EU:EVSE": "IT*ELC*ELCSEXUGK;IT*ELC*ELCSE8K6J",
   "socket:type2_combo": "2",
   "socket:type2_combo:current": "500 A",
   "socket:type2_combo:output": "300 kW",
   "socket:type2_combo:voltage": "1000 V",
   "start_date": "2023",
   "website": "https://www.go-electra.com/it/"
  },
  "province": "Pisa",
  "lat": 43.7018393,
  "lon": 10.3860461
 },
 {
  "type": "node",
  "id": 13949606296,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:contactless": "yes",
   "authentication:rfid": "yes",
   "brand": "Electra",
   "brand:wikidata": "Q128592938",
   "capacity": "2",
   "covered": "no",
   "fee": "yes",
   "manufacturer": "Alpitronic",
   "manufacturer:wikidata": "Q61063110",
   "model": "HYC 300",
   "opening_hours": "24/7",
   "operator": "Electra",
   "operator:wikidata": "Q128592938",
   "payment:app": "yes",
   "payment:contactless": "yes",
   "payment:credit_cards": "yes",
   "payment:debit_cards": "yes",
   "payment:membership_card": "yes",
   "ref": "23BZ7253B",
   "ref:EU:EVSE": "IT*ELC*ELCSE288Z;IT*ELC*ELCSELXBJ",
   "socket:type2_combo": "2",
   "socket:type2_combo:current": "500 A",
   "socket:type2_combo:output": "300 kW",
   "socket:type2_combo:voltage": "1000 V",
   "start_date": "2023",
   "website": "https://www.go-electra.com/it/"
  },
  "province": "Pisa",
  "lat": 43.7018886,
  "lon": 10.3859883
 },
 {
  "type": "node",
  "id": 14059904802,
  "tags": {
   "amenity": "charging_station"
  },
  "province": "Pisa",
  "lat": 43.666957,
  "lon": 10.6477403
 },
 {
  "type": "node",
  "id": 14154907502,
  "tags": {
   "amenity": "charging_station",
   "operator": "https://www.diacceroni.com/"
  },
  "province": "Pisa",
  "lat": 43.4977349,
  "lon": 10.7771026
 },
 {
  "type": "node",
  "id": 14182562420,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q116116836",
   "ref": "25BZ2014C",
   "ref:EU:EVSE": "IT*EV0*E25BZ2014C*1;IT*EV0*E25BZ2014C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90 kW"
  },
  "province": "Pisa",
  "lat": 43.6799825,
  "lon": 10.6209994
 },
 {
  "type": "node",
  "id": 14375116653,
  "tags": {
   "amenity": "charging_station",
   "capacity": "2",
   "operator": "Enel X Way",
   "operator:wikidata": "Q116116836"
  },
  "province": "Pisa",
  "lat": 43.631308,
  "lon": 10.6583213
 },
 {
  "type": "node",
  "id": 14378713102,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "operator": "Repower",
   "operator:wikidata": "Q674712",
   "socket:type2": "2",
   "socket:type2:output": "22 kW"
  },
  "province": "Pisa",
  "lat": 43.6980405,
  "lon": 10.41395
 },
 {
  "type": "node",
  "id": 14378717655,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "160kW"
  },
  "province": "Pisa",
  "lat": 43.6884859,
  "lon": 10.4331123
 },
 {
  "type": "node",
  "id": 14378736782,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "1",
   "fee": "yes",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "socket:chademo": "1",
   "socket:chademo:output": "50 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "50 kW"
  },
  "province": "Pisa",
  "lat": 43.690388,
  "lon": 10.4290599
 },
 {
  "type": "node",
  "id": 14378748605,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "no",
   "capacity": "2",
   "fee": "yes",
   "motorcar": "yes",
   "opening_hours": "24/7",
   "operator": "OMV",
   "operator:wikidata": "Q168238",
   "socket:chademo": "1",
   "socket:chademo:output": "50 kW",
   "socket:type2": "1",
   "socket:type2:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "60kW"
  },
  "province": "Pisa",
  "lat": 43.6755823,
  "lon": 10.4300807
 },
 {
  "type": "node",
  "id": 14400694568,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Plenitude",
   "brand:wikidata": "Q112604038",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Plenitude",
   "operator:phone": "+39 02 30329066",
   "operator:wikidata": "Q96240525",
   "ref": "H002245",
   "ref:EU:EVSE": "IT*BEC*EH002245*1;IT*BEC*EH002245*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "50 kW"
  },
  "province": "Pisa",
  "lat": 43.432523,
  "lon": 10.566551
 },
 {
  "type": "node",
  "id": 14406682027,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "bicycle": "yes",
   "check_date": "2026-11-22",
   "covered": "yes",
   "fee": "no",
   "manufacturer": "Clorofilla Bike Repair & Charge",
   "socket:schuko": "4"
  },
  "province": "Pisa",
  "lat": 43.2994995,
  "lon": 10.8697155
 },
 {
  "type": "node",
  "id": 14407524672,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q116116836",
   "ref": "23BZ5142A",
   "ref:EU:EVSE": "IT*EV0*E23BZ5142A*1;IT*EV0*E23BZ5142A*2;IT*EV0*E23BZ5142A*3",
   "socket:chademo": "1",
   "socket:chademo:output": "62 kW",
   "socket:type2_cable": "1",
   "socket:type2_cable:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "75 kW"
  },
  "province": "Pisa",
  "lat": 43.7150413,
  "lon": 10.4272677
 },
 {
  "type": "node",
  "id": 14419884529,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q116116836",
   "ref": "25BZ1645C",
   "ref:EU:EVSE": "IT*EV0*E25BZ1645C*1;IT*EV0*E25BZ1645C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90 kW"
  },
  "province": "Pisa",
  "lat": 43.2985269,
  "lon": 10.8710501
 },
 {
  "type": "node",
  "id": 14419885471,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Atlante",
   "brand:wikidata": "Q126913632",
   "capacity": "2",
   "fee": "yes",
   "location": "parking",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Atlante",
   "operator:phone": "+39 800 961 624",
   "operator:wikidata": "Q126913632",
   "ref": "E00244",
   "ref:EU:EVSE": "IT*ATE*E00244*1;IT*ATE*E00244*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "60 kW"
  },
  "province": "Pisa",
  "lat": 43.4971864,
  "lon": 10.7253371
 },
 {
  "type": "node",
  "id": 14423523525,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Atlante",
   "brand:wikidata": "Q126913632",
   "capacity": "2",
   "fee": "yes",
   "location": "parking",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Atlante",
   "operator:phone": "+39 800 961 624",
   "operator:wikidata": "Q126913632",
   "ref": "E00324",
   "ref:EU:EVSE": "IT*ATE*E00324*1;IT*ATE*E00324*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "50 kW"
  },
  "province": "Pisa",
  "lat": 43.6181929,
  "lon": 10.5271318
 },
 {
  "type": "node",
  "id": 14423553901,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q116116836",
   "ref": "25BZ1628C",
   "ref:EU:EVSE": "IT*EV0*E25BZ1628C*1;IT*EV0*E25BZ1628C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90 kW"
  },
  "province": "Pisa",
  "lat": 43.5843308,
  "lon": 10.6791394
 },
 {
  "type": "node",
  "id": 14423563526,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q116116836",
   "ref": "25BZ2025C",
   "ref:EU:EVSE": "IT*EV0*E25BZ2025C*1;IT*EV0*E25BZ2025C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90 kW"
  },
  "province": "Pisa",
  "lat": 43.6065624,
  "lon": 10.7741888
 },
 {
  "type": "node",
  "id": 14426746683,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q116116836",
   "ref": "25BZ2030C",
   "ref:EU:EVSE": "IT*EV0*E25BZ2030C*1;IT*EV0*E25BZ2030C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90 kW"
  },
  "province": "Pisa",
  "lat": 43.7168144,
  "lon": 10.6246019
 },
 {
  "type": "node",
  "id": 14426752919,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "parking",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q116116836",
   "ref": "25BZ2039C",
   "ref:EU:EVSE": "IT*EV0*E25BZ2039C*1;IT*EV0*E25BZ2039C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90 kW"
  },
  "province": "Pisa",
  "lat": 43.6717062,
  "lon": 10.5892485
 },
 {
  "type": "node",
  "id": 14427450346,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Ricarica",
   "capacity": "2",
   "fee": "yes",
   "location": "parking",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Ricarica",
   "operator:email": "ricarica@ferasrl.it",
   "operator:phone": "+39 02 3706 9908",
   "operator:website": "https://ricarica.biz",
   "ref": "DE4040B1GSCC00005V",
   "ref:EU:EVSE": "IT*GES*EJTJ;IT*GES*EJTD",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "50 kW"
  },
  "province": "Pisa",
  "lat": 43.7837929,
  "lon": 10.3798578
 },
 {
  "type": "node",
  "id": 14427835878,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q116116836",
   "ref": "25BZ2044C",
   "ref:EU:EVSE": "IT*EV0*E25BZ2044C*1;IT*EV0*E25BZ2044C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90 kW"
  },
  "province": "Pisa",
  "lat": 43.3557247,
  "lon": 10.8137867
 },
 {
  "type": "node",
  "id": 14429495701,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "brand:wikidata": "Q116116836",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q116116836",
   "ref": "25BZ1425C",
   "ref:EU:EVSE": "IT*EV0*E25BZ1425C*1;IT*EV0*E25BZ1425C*2",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "90 kW"
  },
  "province": "Pisa",
  "lat": 43.6829324,
  "lon": 10.7403929
 },
 {
  "type": "node",
  "id": 14429500664,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Plenitude",
   "brand:wikidata": "Q96240525",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Plenitude",
   "operator:phone": "+39 02 3032 9066",
   "operator:website": "https://www.eniplenitude.com/",
   "operator:wikidata": "Q96240525",
   "ref": "H000180",
   "ref:EU:EVSE": "H000180-1;H000180-2;H000180-3",
   "socket:type2_cable": "1",
   "socket:type2_cable:output": "22 kW",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "110 kW"
  },
  "province": "Pisa",
  "lat": 43.6879212,
  "lon": 10.8060271
 },
 {
  "type": "way",
  "id": 481566663,
  "tags": {
   "amenity": "charging_station",
   "bicycle": "yes",
   "motorcar": "no",
   "operator": "Podere La Regola",
   "source": "Bing"
  },
  "province": "Pisa",
  "center": {
   "lat": 43.3634385,
   "lon": 10.598497
  }
 },
 {
  "type": "way",
  "id": 1272498636,
  "tags": {
   "amenity": "charging_station"
  },
  "province": "Pisa",
  "center": {
   "lat": 43.7021474,
   "lon": 10.7426786
  }
 },
 {
  "type": "way",
  "id": 1272498637,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815"
  },
  "province": "Pisa",
  "center": {
   "lat": 43.7012504,
   "lon": 10.7462992
  }
 },
 {
  "type": "way",
  "id": 1289662726,
  "tags": {
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "4",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815"
  },
  "province": "Pisa",
  "center": {
   "lat": 43.7236405,
   "lon": 10.7683356
  }
 },
 {
  "type": "way",
  "id": 1297667612,
  "tags": {
   "amenity": "charging_station",
   "operator": "Be Charge",
   "operator:wikidata": "Q113289535"
  },
  "province": "Pisa",
  "center": {
   "lat": 43.6684863,
   "lon": 10.7060592
  }
 },
 {
  "type": "way",
  "id": 1347059311,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "2",
   "name": "Enel X",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815"
  },
  "province": "Pisa",
  "center": {
   "lat": 43.6637662,
   "lon": 10.6648347
  }
 },
 {
  "type": "way",
  "id": 1580782509,
  "tags": {
   "access": "yes",
   "addr:country": "IT",
   "amenity": "charging_station",
   "area": "yes",
   "brand": "Enel X",
   "brand:wikidata": "Q5376815",
   "capacity": "10",
   "check_date": "2026-11-17",
   "check_date:opening_hours": "2026-06-01",
   "fee": "yes",
   "name": "Enel X",
   "opening_hours": "24/7",
   "operator": "Enel X",
   "operator:wikidata": "Q5376815",
   "socket:chademo": "1",
   "socket:chademo:output": "50 kW",
   "socket:type2": "5",
   "socket:type2:output": "22 kW",
   "socket:type2_cable": "1",
   "socket:type2_cable:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "50 kW",
   "socket:type3a": "3",
   "socket:type3a:output": "3,7 kW",
   "website": "https://eneldrive.enelx.com/"
  },
  "province": "Pisa",
  "center": {
   "lat": 43.6748281,
   "lon": 10.474806
  }
 },
 {
  "type": "way",
  "id": 1583419443,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "area": "yes",
   "brand": "Powy",
   "capacity": "12",
   "fee": "yes",
   "location": "parking",
   "motorcar": "designated",
   "opening_hours": "24/7",
   "operator": "Powy",
   "operator:phone": "+39 800 596 704",
   "ref": "P0073",
   "ref:EU:EVSE": "IT*PWY*EP0073*01*01;IT*PWY*EP0073*01*02;IT*PWY*EP0073*02*01;IT*PWY*EP0073*02*02;IT*PWY*EP0073*03*01;IT*PWY*EP0073*03*02;IT*PWY*EP0073*04*01;IT*PWY*EP0073*04*02;IT*PWY*EP0073*05*01;IT*PWY*EP0073*05*02;IT*PWY*EP0073*06*01;IT*PWY*EP0073*06*02",
   "socket:type2": "10",
   "socket:type2:output": "22 kW",
   "socket:type2_cable": "1",
   "socket:type2_cable:output": "22 kW",
   "socket:type2_combo": "1",
   "socket:type2_combo:output": "90 kW"
  },
  "province": "Pisa",
  "center": {
   "lat": 43.7093138,
   "lon": 10.3951833
  }
 },
 {
  "type": "way",
  "id": 1583423319,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Plenitude",
   "brand:wikidata": "Q113577101",
   "capacity": "6",
   "fee": "yes",
   "location": "parking",
   "motorcar": "designated",
   "operator": "Plenitude",
   "operator:phone": "+39 02 30329066",
   "operator:wikidata": "Q96240525",
   "ref": "H000069;E001422;E001425",
   "ref:EU:EVSE": "IT*BEC*EH000069*1;IT*BEC*EH000069*2;IT*BEC*EH000069*3;IT*BEC*EE001422*1;IT*BEC*EE001422*2;IT*BEC*EE001425*1;IT*BEC*EE001425*2",
   "socket:type2": "4",
   "socket:type2:output": "22 kW",
   "socket:type2_cable": "1",
   "socket:type2_cable:output": "22 kW",
   "socket:type2_combo": "2",
   "socket:type2_combo:output": "110 kW"
  },
  "province": "Pisa",
  "center": {
   "lat": 43.7247398,
   "lon": 10.4182191
  }
 },
 {
  "type": "way",
  "id": 1585451292,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "area": "yes",
   "authentication:app": "yes",
   "authentication:iso15118": "yes",
   "authentication:rfid": "yes",
   "brand": "Ewiva",
   "brand:wikidata": "Q123272416",
   "capacity": "6",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Ewiva",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q123272416",
   "ref": "EW013401;EW013402;EW013403",
   "ref:EU:EVSE": "IT*EWI*EEW013401*1;IT*EWI*EEW013401*2;IT*EWI*EEW013402*1;IT*EWI*EEW013402*2;IT*EWI*EEW013403*1;IT*EWI*EEW013403*2",
   "socket:type2_combo": "6",
   "socket:type2_combo:output": "300 kW"
  },
  "province": "Pisa",
  "center": {
   "lat": 43.6426111,
   "lon": 10.6175931
  }
 },
 {
  "type": "way",
  "id": 1585802301,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "4",
   "fee": "yes",
   "location": "parking",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q116116836",
   "ref": "C6E06BCC22PJPDSCUM;6BCC22EAYVYLVN",
   "ref:EU:EVSE": "IT*EV0*EC6E06BCC22PJPDSCUM*1;IT*EV0*EC6E06BCC22PJPDSCUM*2;IT*EV0*E6BCC22EAYVYLVN*1;IT*EV0*E6BCC22EAYVYLVN*2",
   "socket:type2_combo": "4",
   "socket:type2_combo:output": "60 kW"
  },
  "province": "Pisa",
  "center": {
   "lat": 43.6535243,
   "lon": 10.6349149
  }
 },
 {
  "type": "way",
  "id": 1586198544,
  "tags": {
   "access": "yes",
   "amenity": "charging_station",
   "authentication:app": "yes",
   "authentication:rfid": "yes",
   "brand": "Enel X Way",
   "capacity": "2",
   "fee": "yes",
   "location": "street",
   "motorcar": "designated",
   "operator": "Enel X Way",
   "operator:phone": "+39 051 5060 875",
   "operator:wikidata": "Q116116836",
   "ref": "16ZP22T5AB1R000139;18XP22T5AB5U000193",
   "ref:EU:EVSE": "IT*EV0*E16ZP22T5AB1R000139*1;IT*EV0*E16ZP22T5AB1R000139*2;IT*EV0*E18XP22T5AB5U000193*1;IT*EV0*E18XP22T5AB5U000193*2",
   "socket:type2": "2",
   "socket:type2:output": "22 kW",
   "socket:type3a": "2",
   "socket:type3a:output": "3.7 kW"
  },
  "province": "Pisa",
  "center": {
   "lat": 43.7005013,
   "lon": 10.399768
  }
 }
];
const DINACLUB_EXPORT = [];

let chargingStationsLayer = null;
let chargingStationsVisible = CHARGING_LAYER_ACTIVE_DEFAULT;
let chargingStations = [];
const chargingCategoryFilter = new Set(Object.keys(EBIKEMAP_CATEGORIES));

function cleanEbikeValue(v) {
  return v === undefined || v === null ? "" : String(v).trim();
}

function classifyEbikeType(rawType) {
  const s = cleanEbikeValue(rawType);
  const rule = EBIKEMAP_TYPE_RULES.find((r) => r.re.test(s));
  return { category: rule ? rule.category : "other", originalType: s || "unknown" };
}

function inChargingTargetProvince(provinceField, coords) {
  const p = cleanEbikeValue(provinceField).toLowerCase();
  if (p) return CHARGING_PROVINCES.some((k) => p.includes(k));
  return CHARGING_PROVINCES.some((k) => {
    const b = CHARGING_PROVINCE_BOXES[k];
    return coords[0] >= b.s && coords[0] <= b.n && coords[1] >= b.w && coords[1] <= b.e;
  });
}

function itemsOf(src) {
  return Array.isArray(src) ? src
    : Array.isArray(src?.features) ? src.features
    : Array.isArray(src?.elements) ? src.elements
    : Array.isArray(src?.items) ? src.items
    : [];
}

function normalizeChargingRecord(src, source = "eBikeMap") {
  const isFeature = src && src.type === "Feature";
  const r = isFeature
    ? { ...(src.properties || {}) }
    : { ...(src?.tags || {}), ...(src || {}) };
  let lat, lng;
  if (isFeature && src.geometry && Array.isArray(src.geometry.coordinates)) {
    lng = Number(src.geometry.coordinates[0]);
    lat = Number(src.geometry.coordinates[1]);
  } else if (Array.isArray(r.coords)) {
    lat = Number(r.coords[0]);
    lng = Number(r.coords[1]);
  } else {
    lat = Number(r.lat ?? r.center?.lat ?? r.latitude);
    lng = Number(r.lng ?? r.lon ?? r.center?.lon ?? r.longitude);
  }
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180 || (lat === 0 && lng === 0)) return null;

  const coords = [lat, lng];
  if (!inChargingTargetProvince(r.province ?? r.provincia ?? r["addr:province"], coords)) return null;

  const rawType = r.type ?? r.category ?? r.kind ?? r.tipo ?? r.amenity ?? "";
  const { category, originalType } = classifyEbikeType(rawType);
  return {
    id: `${source}:${cleanEbikeValue(r.id) || `${lat.toFixed(6)},${lng.toFixed(6)}`}`,
    name: cleanEbikeValue(r.name),
    coords,
    category,
    originalType,
    badge: cleanEbikeValue(r.badge) || originalType,
    details: {
      operator: cleanEbikeValue(r.operator ?? r.manufacturer ?? r.provider),
      connectors: cleanEbikeValue(r.connectors ?? r.sockets ?? r.socket),
      power: cleanEbikeValue(r.power ?? r["socket:output"]),
      fee: cleanEbikeValue(r.fee),
      openingHours: cleanEbikeValue(r.openingHours ?? r.opening_hours),
      status: cleanEbikeValue(r.status)
    },
    source,
    sources: [source]
  };
}

function ebikeRecordScore(r) {
  return Object.values(r.details).filter(Boolean).length + (r.name ? 1 : 0);
}

function normalizeChargingName(s) {
  return String(s || "").toLowerCase().replace(/[^a-z0-9àèéìòù]+/g, " ").trim();
}

function sameChargingName(a, b) {
  const x = normalizeChargingName(a);
  const y = normalizeChargingName(b);
  return !x || !y || x === y || x.includes(y) || y.includes(x);
}

function mergeChargingRecords(a, b) {
  const base = ebikeRecordScore(b) > ebikeRecordScore(a) ? b : a;
  const other = base === a ? b : a;
  const details = {};
  for (const k of Object.keys(base.details)) {
    details[k] = base.details[k] || other.details[k] || "";
  }
  return {
    ...base,
    name: base.name || other.name,
    badge: base.badge || other.badge,
    details,
    sources: [...new Set([...a.sources, ...b.sources])]
  };
}

function dedupeChargingRecords(records) {
  const grid = new Map();
  const out = [];
  for (const rec of records) {
    const cLat = Math.floor(rec.coords[0] * 1000);
    const cLng = Math.floor(rec.coords[1] * 1000);
    let dup = null;
    for (let dy = -1; dy <= 1 && !dup; dy++) {
      for (let dx = -1; dx <= 1 && !dup; dx++) {
        const bucket = grid.get(`${cLat + dy}:${cLng + dx}`) || [];
        dup = bucket.find((o) => {
          const sameSource = o.sources.includes(rec.source);
          const radius = sameSource ? EBIKEMAP_DEDUP_RADIUS_M : CROSS_SOURCE_RADIUS_M;
          return (!sameSource || o.category === rec.category) &&
            sameChargingName(o.name, rec.name) &&
            haversineMeters(o.coords, rec.coords) <= radius;
        }) || null;
      }
    }
    if (dup) {
      Object.assign(dup, mergeChargingRecords(dup, rec));
      continue;
    }
    out.push(rec);
    const key = `${cLat}:${cLng}`;
    if (!grid.has(key)) grid.set(key, []);
    grid.get(key).push(rec);
  }
  return out;
}

function unifyChargingSources(batches) {
  const records = batches
    .flatMap(({ source, items }) => itemsOf(items).map((it) => normalizeChargingRecord(it, source)))
    .filter(Boolean)
    .sort((a, b) => (CHARGING_SOURCES[b.source] || 0) - (CHARGING_SOURCES[a.source] || 0));
  return dedupeChargingRecords(records);
}

function loadChargingStations() {
  chargingStations = unifyChargingSources([
    { source: "eBikeMap", items: EBIKEMAP_EXPORT },
    { source: "OSM", items: OSM_EXPORT },
    { source: "DINAclub", items: DINACLUB_EXPORT }
  ]);
  return chargingStations.length;
}

function createChargingDivIcon(category) {
  const m = EBIKEMAP_CATEGORIES[category] || EBIKEMAP_CATEGORIES.other;
  return L.divIcon({
    className: "charging-div-icon",
    html: `<div class="charging-pin" style="background:${m.color}">${m.icon}</div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
    popupAnchor: [0, -13]
  });
}

function buildChargingPopup(s) {
  const meta = EBIKEMAP_CATEGORIES[s.category] || EBIKEMAP_CATEGORIES.other;
  const rows = [
    ["Tipo originale", s.originalType],
    ["Operatore", s.details.operator],
    ["Connettori", s.details.connectors],
    ["Potenza", s.details.power],
    ["Costo", s.details.fee],
    ["Orari", s.details.openingHours],
    ["Stato", s.details.status]
  ].filter(([, v]) => v);
  const [lat, lng] = s.coords;
  const nav = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  return `<div class="text-sm min-w-[200px]">
    <div class="font-bold">${meta.icon} ${escapeHtml(s.name || meta.label)}</div>
    <div class="text-xs opacity-70 mb-1">${escapeHtml(s.badge)} · ${escapeHtml(s.sources.join(" + "))}</div>
    <dl class="text-xs grid grid-cols-[auto_1fr] gap-x-2">${rows.map(([k, v]) =>
      `<dt class="opacity-70">${k}</dt><dd>${escapeHtml(v)}</dd>`).join("")}</dl>
    <a href="${nav}" target="_blank" rel="noopener" class="mt-2 inline-block px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-bold">🧭 Guida fin qui</a>
  </div>`;
}

function updateChargingToggleVisual() {
  const btn = document.getElementById("overlay-toggle-chargers");
  const countEl = document.getElementById("charging-count");
  const legend = document.getElementById("charging-legend");
  if (countEl) countEl.textContent = String(chargingStations.length);
  if (btn) {
    btn.classList.toggle("opacity-60", !chargingStationsVisible);
    btn.setAttribute("aria-pressed", String(chargingStationsVisible));
  }
  if (legend) legend.hidden = !chargingStationsVisible;
}

function renderChargingLegend() {
  const el = document.getElementById("charging-legend");
  if (!el) return;
  const counts = {};
  chargingStations.forEach((s) => { counts[s.category] = (counts[s.category] || 0) + 1; });
  el.innerHTML = Object.entries(EBIKEMAP_CATEGORIES)
    .filter(([k]) => counts[k])
    .map(([k, m]) => `<label class="flex items-center gap-2 cursor-pointer">
      <input type="checkbox" data-cat="${k}" ${chargingCategoryFilter.has(k) ? "checked" : ""} class="accent-emerald-600">
      <span>${m.icon} ${escapeHtml(m.label)}</span>
      <span class="ml-auto opacity-70">${counts[k]}</span></label>`)
    .join("");
}

function renderChargingStationsOnMap() {
  if (!map) return;
  updateChargingToggleVisual();
  if (!chargingStationsVisible) {
    if (chargingStationsLayer && map.hasLayer(chargingStationsLayer)) map.removeLayer(chargingStationsLayer);
    return;
  }
  if (!chargingStationsLayer) chargingStationsLayer = L.layerGroup();
  if (!map.hasLayer(chargingStationsLayer)) chargingStationsLayer.addTo(map);
  chargingStationsLayer.clearLayers();

  const view = map.getBounds().pad(0.2);
  chargingStations.forEach((s) => {
    if (!chargingCategoryFilter.has(s.category) || !view.contains(s.coords)) return;
    L.marker(s.coords, { icon: createChargingDivIcon(s.category), title: s.name || s.originalType, keyboard: true })
      .bindPopup(buildChargingPopup(s), { className: "charging-popup", maxWidth: 260 })
      .addTo(chargingStationsLayer);
  });
}

function toggleChargingStationsLayer() {
  chargingStationsVisible = !chargingStationsVisible;
  renderChargingStationsOnMap();
  showToast(chargingStationsVisible ? "Stazioni di ricarica visibili" : "Stazioni di ricarica nascoste");
}

function initChargingStations() {
  if (!map) return;
  loadChargingStations();
  renderChargingLegend();
  const legend = document.getElementById("charging-legend");
  if (legend) {
    legend.addEventListener("change", (e) => {
      const cat = e.target.dataset?.cat;
      if (!cat) return;
      if (e.target.checked) chargingCategoryFilter.add(cat);
      else chargingCategoryFilter.delete(cat);
      renderChargingStationsOnMap();
    });
  }
  map.on("moveend", () => { if (chargingStationsVisible) renderChargingStationsOnMap(); });
  renderChargingStationsOnMap();
}
