// Uraga Simulator 296cee8, MIT. See LICENSE.txt and README.md for sources.
// Profiles from src/boats.js and its builders, stern to bow. Each station is
// [fraction of length, fraction of half beam, signed rake / length].
window.UragaFleet = {
 sections: {
  ferry: [[0,0.8533,0],[0.0368,0.9733,0],[0.1059,1,0],[0.7781,1,0],[0.8668,0.9667,0.0077],[0.9341,0.8178,0.0167],[0.9772,0.5411,0.0384],[1,0.0278,0.0533]],
  ferry144: [[0,0.86,0],[0.025,0.96,0],[0.13,1,0],[0.74,1,0],[0.82,0.98,0],[0.9,0.79,0.0069],[0.955,0.496,0.0174],[1,0.008,0.0417]],
  ferry224: [[0,0.86,0],[0.025,0.96,0],[0.13,1,0],[0.74,1,0],[0.82,0.98,0],[0.9,0.79,0.0045],[0.955,0.496,0.0111],[1,0.008,0.0267]],
  passenger: [[0,0.9456,0],[0.0667,1,0],[0.8556,1,0],[0.9444,0.68,0.0233],[1,0.0233,0.0522]],
  coastal499: [[0,0.706,-0.0184],[0.034,0.89,-0.0112],[0.093,0.977,-0.0035],[0.151,1,0],[0.812,1,0],[0.857,0.914,0],[0.859,0.913,0],[0.907,0.76,0.0033],[0.95,0.55,0.0075],[0.983,0.29,0.0167],[1,0.0158,0.0289]],
  box499: [[0,0.706,-0.0178],[0.034,0.89,-0.0108],[0.093,0.977,-0.0034],[0.151,1,0],[0.812,1,0],[0.857,0.914,0],[0.859,0.913,0],[0.907,0.76,0.0032],[0.95,0.55,0.0072],[0.983,0.29,0.0161],[1,0.0152,0.028]],
  oil499: [[0,0.706,-0.0219],[0.034,0.89,-0.0133],[0.093,0.977,-0.0041],[0.151,1,0],[0.812,1,0],[0.857,0.914,0],[0.859,0.913,0],[0.907,0.76,0.004],[0.95,0.55,0.0089],[0.983,0.29,0.0198],[1,0.019,0.0344]],
  container: [[0,0.8438,-0.0237],[0.01,0.9194,-0.02],[0.04,0.9675,-0.015],[0.11,0.9969,-0.005],[0.21,1,0],[0.71,1,0],[0.79,0.98,0],[0.855,0.9094,0.005],[0.9045,0.7813,0.011],[0.905,0.7806,0.011],[0.935,0.67,0.0175],[0.965,0.4781,0.025],[0.985,0.2625,0.03],[1,0.0088,0.0325]],
  bulk190: [[0,0.7409,-0.0111],[0.0316,0.9206,-0.0058],[0.0737,0.9845,0],[0.1368,1,0],[0.8211,1,0],[0.9053,0.889,0],[0.9158,0.8617,0],[0.9474,0.7192,0.0089],[0.979,0.3782,0.0211],[1,0.0198,0.0316]],
  cape290: [[0,0.7289,-0.0086],[0.0137,0.8356,-0.0065],[0.0411,0.9244,-0.0038],[0.0856,0.9822,0],[0.1336,1,0],[0.7877,1,0],[0.8356,0.9711,0],[0.8801,0.8889,0],[0.9134,0.7911,0],[0.9144,0.7867,0.0014],[0.9452,0.6489,0.0045],[0.9692,0.4889,0.0089],[0.9897,0.2578,0.0144],[1,0.0147,0.0168]],
  tanker: [[0,0.7586,0],[0.0222,0.9434,0],[0.15,1,0],[0.8111,1,0],[0.9,0.8559,0.0075],[0.9611,0.5483,0.0222],[1,0.02,0.0389]],
  lng: [[0,0.7184,-0.0131],[0.0199,0.849,-0.0052],[0.0544,0.9429,0],[0.0993,0.9837,0],[0.1615,1,0],[0.7694,1,0],[0.8247,0.9633,0],[0.8689,0.9061,0],[0.8731,0.8939,0.0017],[0.9007,0.8245,0.0045],[0.9421,0.6449,0.0086],[0.9732,0.4204,0.0145],[0.9905,0.2082,0.0207],[1,0.0094,0.0276]],
  jpCoaster: [[0,0.8152,-0.0136],[0.0167,0.9062,-0.0072],[0.0556,0.9745,-0.0031],[0.1444,1,0],[0.8333,1,0],[0.9056,0.8586,0.0061],[0.9061,0.8579,0.0061],[0.9444,0.711,0.0122],[0.9778,0.4455,0.0222],[1,0.0131,0.0361]],
  vehicleCarrier: [[0,0.9333,-0.0278],[0.1,1,0],[0.8111,1,0],[0.9,0.8667,0.0056],[0.9611,0.5333,0.0111],[1,0.0267,0.0278]],
  tug: [[0,0.6727,0],[0.1,0.8909,0],[0.3333,1,0],[0.7667,1,0],[0.8667,0.9091,0.0167],[0.9667,0.6473,0.0333],[1,0.3273,0.05]],
  fishing: [[0,0.8167,0],[0.2083,1,0],[0.7083,1,0],[0.875,0.77,0.0292],[1,0.04,0.0775]],
  pleasure: [[0,0.7613,0],[0.0132,0.8516,0],[0.0528,0.9097,0],[0.1364,0.9484,0],[0.2959,0.9806,0],[0.4939,1,0],[0.6106,0.9806,0],[0.736,0.9226,0.0077],[0.8262,0.8065,0.0176],[0.8966,0.6387,0.0319],[0.9505,0.4258,0.0528],[0.9824,0.2129,0.0715],[1,0.0161,0.0792]],
  jetfoil: [[0,0.7929,0],[0.0473,0.9271,0],[0.1701,1,0],[0.7383,1,0],[0.8292,0.8871,0.0129],[0.911,0.6776,0.0227],[0.961,0.4235,0.0398],[1,0.0188,0.0538]]
 },
 // Dimensions and shaft spacing in metres. One blade count per rotor.
 // Bow tunnel positions are fractions of length aft of the bow.
 ships: {
  ropax: {ja: "カーフェリー79m級",en: "Bay car ferry",length: 79,beam: 18,draft: 3.2,family: "ferry",shape: "ferry",blades: [4,4],thrusters: [],spacing: 8,bulb: false},
  shirahama: {ja: "しらはま丸",en: "Shirahama Maru",length: 79.09,beam: 16,draft: 3.4,family: "ferry",shape: "ferry",blades: [4,4],thrusters: [],spacing: 8,bulb: false},
  ferry144: {ja: "フェリー144m級",en: "Medium car ferry",length: 144,beam: 23,draft: 5.9,family: "ferry",shape: "ferry144",blades: [4,4],thrusters: [0.125],spacing: 10.2},
  ferry224: {ja: "フェリー224m級",en: "Fast car ferry",length: 224.5,beam: 26,draft: 7.4,family: "ferry",shape: "ferry224",blades: [5,4],thrusters: [0.12,0.146],spacing: 11.6,drive: "pod"},
  passenger: {ja: "旅客船",en: "Passenger ship",length: 90,beam: 18,draft: 3.9,family: "ferry",shape: "passenger",blades: [4,4],thrusters: [0.14],spacing: 7.4},
  coastal499: {ja: "内航一般貨物船499総トン型",en: "Steel coaster",length: 75,beam: 12,draft: 4.2,family: "cargo",shape: "coastal499",blades: [4,5],thrusters: [0.135],drive: "crp"},
  box499: {ja: "内航コンテナ船499総トン型",en: "Coastal container ship",length: 77.5,beam: 12.5,draft: 3.8,family: "container",shape: "box499",blades: [4],thrusters: [0.135]},
  oil499: {ja: "内航ケミカル・油タンカー499総トン型",en: "Coastal tanker",length: 63,beam: 10,draft: 4.2,family: "tanker",shape: "oil499",blades: [4],thrusters: [0.135]},
  cement499: {ja: "内航セメント・石灰石船499総トン型",en: "Cement carrier",length: 75,beam: 12,draft: 4.2,family: "cargo",shape: "coastal499",blades: [4],thrusters: [0.135]},
  container: {ja: "コンテナ船",en: "Container ship",length: 200,beam: 32,draft: 13,family: "container",shape: "container",blades: [5],thrusters: [0.117]},
  container364: {ja: "コンテナ船364m級",en: "Large container ship",length: 364,beam: 50.6,draft: 16,family: "container",shape: "container",blades: [6],thrusters: [0.104,0.128]},
  bulk190: {ja: "ばら積み船190m級",en: "Bulk carrier",length: 189.99,beam: 32.26,draft: 13.048,family: "bulk",shape: "bulk190",blades: [4],thrusters: []},
  cape290: {ja: "ケープサイズ級バルカー 292m",en: "Capesize bulker",length: 292,beam: 45,draft: 18.2,family: "bulk",shape: "cape290",blades: [4],thrusters: []},
  tanker: {ja: "タンカー180m級",en: "Tanker",length: 180,beam: 32.2,draft: 11,family: "tanker",shape: "tanker",blades: [4],thrusters: []},
  vlcc: {ja: "VLCC 330m級",en: "Supertanker",length: 330,beam: 60,draft: 20,family: "tanker",shape: "tanker",blades: [5],thrusters: []},
  lng: {ja: "LNG船",en: "LNG carrier",length: 289.5,beam: 49,draft: 11.9,family: "lng",shape: "lng",blades: [5],thrusters: []},
  generalCargo: {ja: "一般貨物船",en: "General cargo ship",length: 180,beam: 29,draft: 10,family: "cargo",shape: "tanker",blades: [4],thrusters: [0.129]},
  jpCoaster: {ja: "内航貨物船",en: "Coaster",length: 180,beam: 29,draft: 9,family: "cargo",shape: "jpCoaster",blades: [4],thrusters: [0.148]},
  jpGrab: {ja: "荷役クレーン船",en: "Grab unloader",length: 180,beam: 29,draft: 9,family: "bulk",shape: "jpCoaster",blades: [4],thrusters: [0.148]},
  jpTanker: {ja: "内航タンカー",en: "Product tanker",length: 180,beam: 29,draft: 10,family: "tanker",shape: "jpCoaster",blades: [4],thrusters: [0.131]},
  jpFeeder: {ja: "内航コンテナ船",en: "Container feeder",length: 200,beam: 32,draft: 11,family: "container",shape: "container",blades: [5],thrusters: [0.115]},
  vehicleCarrier: {ja: "自動車運搬船",en: "Vehicle carrier",length: 180,beam: 30,draft: 9,family: "ferry",shape: "vehicleCarrier",blades: [5],thrusters: [0.109,0.134]},
  tug: {ja: "タグボート",en: "Harbour tug",length: 30,beam: 11,draft: 3.8,family: "work",shape: "tug",blades: [4,4],thrusters: [],spacing: 5.4,drive: "azimuth"},
  fishing: {ja: "漁船",en: "Fishing boat",length: 24,beam: 6,draft: 1.9,family: "work",shape: "fishing",blades: [4],thrusters: []},
  utility: {ja: "作業船",en: "Workboat",length: 24,beam: 6,draft: 1.65,family: "work",shape: "fishing",blades: [3],thrusters: []},
  pleasure: {ja: "プレジャーボート",en: "Motorboat",length: 10,beam: 3.1,draft: 0.8,family: "work",shape: "pleasure",blades: [3],thrusters: [],drive: "outboard"},
  jetfoil: {ja: "高速ジェット船",en: "Jetfoil",length: 27.4,beam: 8.5,draft: 5.64,family: "work",shape: "jetfoil",blades: [],thrusters: [],drive: "jet"}
 },
 // Positions are WGS84 degrees. Japan Coast Guard 11th Region, 2024/907
 // and 2025/510, give Okinawa positions to the nearest tenth of a minute.
 marks: {
  uraga: [
    {ja: "浦賀水道航路中央第1号灯浮標", en: "Uraga centre No. 1 buoy", lat: 35.21194444, lon: 139.77666667, type: "buoy", color: "striped", ais: "URAGA-CENTER-NO1LB"},
    {ja: "浦賀水道航路中央第2号灯浮標", en: "Uraga centre No. 2 buoy", lat: 35.25611111, lon: 139.77638889, type: "buoy", color: "striped"},
    {ja: "浦賀水道航路中央第3号灯浮標", en: "Uraga centre No. 3 buoy", lat: 35.27341667, lon: 139.76169444, type: "buoy", color: "striped"},
    {ja: "浦賀水道航路中央第4号灯浮標", en: "Uraga centre No. 4 buoy", lat: 35.29061111, lon: 139.74700000, type: "buoy", color: "striped"},
    {ja: "浦賀水道航路中央第5号灯浮標", en: "Uraga centre No. 5 buoy", lat: 35.30780556, lon: 139.73219444, type: "buoy", color: "striped"},
    {ja: "浦賀水道航路中央第6号灯浮標", en: "Uraga centre No. 6 buoy", lat: 35.32944444, lon: 139.71361111, type: "buoy", color: "striped"},
    {ja: "浦賀水道航路第1号灯浮標", en: "Uraga No. 1 buoy", lat: 35.21194444, lon: 139.76722222, type: "buoy", color: "green"},
    {ja: "浦賀水道航路第2号灯浮標", en: "Uraga No. 2 buoy", lat: 35.21194444, lon: 139.78638889, type: "buoy", color: "red"},
    {ja: "浦賀水道航路第3号灯浮標", en: "Uraga No. 3 buoy", lat: 35.25611111, lon: 139.76666667, type: "buoy", color: "green"},
    {ja: "浦賀水道航路第4号灯浮標", en: "Uraga No. 4 buoy", lat: 35.25611111, lon: 139.78583333, type: "buoy", color: "red"},
    {ja: "浦賀水道航路第5号灯浮標", en: "Uraga No. 5 buoy", lat: 35.29480556, lon: 139.73375000, type: "buoy", color: "green"},
    {ja: "浦賀水道航路第7号灯浮標", en: "Uraga No. 7 buoy", lat: 35.32933333, lon: 139.70427778, type: "buoy", color: "green"},
    {ja: "浦賀水道航路第8号灯浮標", en: "Uraga No. 8 buoy", lat: 35.32972222, lon: 139.72305556, type: "buoy", color: "red"},
    {ja: "中ノ瀬航路第1号灯標", en: "Nakanose No. 1 beacon", lat: 35.34805556, lon: 139.74138889, type: "beacon", color: "green"},
    {ja: "中ノ瀬航路第2号灯標", en: "Nakanose No. 2 beacon", lat: 35.34583333, lon: 139.74888889, type: "beacon", color: "red"},
    {ja: "中ノ瀬航路第3号灯標", en: "Nakanose No. 3 beacon", lat: 35.36805556, lon: 139.75083333, type: "beacon", color: "green"},
    {ja: "中ノ瀬航路第4号灯標", en: "Nakanose No. 4 beacon", lat: 35.36805556, lon: 139.75916667, type: "beacon", color: "red"},
    {ja: "中ノ瀬航路第5号灯標", en: "Nakanose No. 5 beacon", lat: 35.38833333, lon: 139.76027778, type: "beacon", color: "green"},
    {ja: "中ノ瀬航路第6号灯標", en: "Nakanose No. 6 beacon", lat: 35.38611111, lon: 139.76750000, type: "beacon", color: "red"},
    {ja: "中ノ瀬航路第7号灯標", en: "Nakanose No. 7 beacon", lat: 35.40861111, lon: 139.76972222, type: "beacon", color: "green"},
    {ja: "中ノ瀬航路第8号灯標", en: "Nakanose No. 8 beacon", lat: 35.40611111, lon: 139.77694444, type: "beacon", color: "red"}
  ],
  okinawa: [
    {ja: "金武中城港太陽石油第1号灯浮標", en: "Kin-Nakagusuku · Taiyo Oil No. 1", lat: 26.22000000, lon: 127.82500000, type: "buoy", color: "green"},
    {ja: "金武中城港太陽石油第3号灯浮標", en: "Kin-Nakagusuku · Taiyo Oil No. 3", lat: 26.21500000, lon: 127.80833333, type: "buoy", color: "green"},
    {ja: "金武中城港太陽石油第4号灯浮標", en: "Kin-Nakagusuku · Taiyo Oil No. 4", lat: 26.22333333, lon: 127.81166667, type: "buoy", color: "red"},
    {ja: "金武中城港具志川火力発電第1号灯浮標", en: "Kin-Nakagusuku · Gushikawa No. 1", lat: 26.39833333, lon: 127.91500000, type: "buoy", color: "green"}
  ]
 }
};
