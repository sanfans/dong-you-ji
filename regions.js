/* Shared climate data for all pages of the site (typical averages, not forecasts).
   R = regions: provinces (pr, Chinese names as in ECharts china.js), period a (late Apr–early May) and b (late May–early June):
   verdict v (best/good/mixed/rainy), day hi / night lo °C, wear w (hot/day/fleece/cold), text t. */
(function(){
var VERD={best:{l:'Best time',c:'--best'},good:{l:'Good',c:'--good'},mixed:{l:'Mixed',c:'--mixed'},rainy:{l:'Rainy',c:'--rainy'}};
var WEAR={hot:{l:'T-shirt all day',c:'--hot'},day:{l:'T-shirt by day, jacket at night',c:'--day'},fleece:{l:'Long sleeves or fleece',c:'--fleece'},cold:{l:'Real jacket, nights under 5 °C',c:'--cold'}};
var R={
north:{n:'North China',zh:'华北 · 西安',pl:'Beijing, Great Wall, Xi\'an, Pingyao',pr:['北京','天津','河北','山西','陕西','河南','山东'],
 a:{v:'good',hi:'22–28',lo:'10–15',w:'day',t:'Sunny and dry, the best season for the north. Windy; dust storms possible in April.'},
 b:{v:'good',hi:'28–32',lo:'16–20',w:'hot',t:'Hotter but still fairly dry; the rainy season only comes in July–August.'}},
northeast:{n:'Northeast',zh:'东北',pl:'Harbin, Changbai Mountain, Dalian',pr:['黑龙江','吉林','辽宁'],
 a:{v:'mixed',hi:'15–22',lo:'4–10',w:'fleece',t:'Cool spring, trees only just leafing out. Mountains still partly closed.'},
 b:{v:'good',hi:'20–26',lo:'10–15',w:'day',t:'Pleasant and green; Changbai Mountain becomes accessible around June.'}},
mongolia:{n:'Inner Mongolia',zh:'内蒙古',pl:'Hohhot, Hulunbuir grasslands',pr:['内蒙古'],
 a:{v:'mixed',hi:'15–20',lo:'2–8',w:'fleece',t:'Windy and cool; the grasslands are still brown.'},
 b:{v:'mixed',hi:'22–26',lo:'8–12',w:'day',t:'Warming up, but the grasslands only turn properly green from mid-June.'}},
northwest:{n:'Xinjiang & Gansu',zh:'新疆 · 甘肃',pl:'Urumqi, Kashgar, Ili, Tian Shan, Dunhuang',pr:['新疆','甘肃','宁夏'],
 a:{v:'good',hi:'20–30',lo:'8–15',w:'day',t:'Dry and warm in the valleys; high passes can still be snowy. Meadows start greening in late May.'},
 b:{v:'best',hi:'25–32',lo:'12–18',w:'day',t:'Meadows green, wildflowers, high passes open. One of the best moments. Turpan is already very hot (35 °C+).'}},
tibet:{n:'Tibet & Qinghai',zh:'西藏 · 青海',pl:'Lhasa, Everest base camp, Qinghai Lake',pr:['西藏','青海'],
 a:{v:'good',hi:'15–20',lo:'2–7',w:'cold',t:'Sunny and dry, strong sun. Cold nights, high altitude, permits needed for foreigners.'},
 b:{v:'good',hi:'20–23',lo:'7–10',w:'fleece',t:'Still sunny and dry; the rains come in July–August. Base camp stays near freezing.'}},
sichuan:{n:'Sichuan & Chongqing',zh:'四川 · 重庆',pl:'Chengdu, Jiuzhaigou, Siguniang, Garzê',pr:['四川','重庆'],
 a:{v:'good',hi:'24–28',lo:'15–18',w:'day',t:'Chengdu humid and often grey. Jiuzhaigou green (15–20 °C), lakes at their best colour from May.'},
 b:{v:'good',hi:'27–30',lo:'19–22',w:'day',t:'Western Sichuan at its best: rhododendrons, lush valleys, 15–22 °C in the mountains. Chongqing already hot.'}},
yunnan:{n:'Yunnan',zh:'云南',pl:'Kunming, Dali, Lijiang, Tiger Leaping Gorge',pr:['云南'],
 a:{v:'best',hi:'20–26',lo:'8–14',w:'day',t:'Dry season: sunny days, cool nights. One of the best picks in China. Shangri-La is colder (nights ~3 °C).'},
 b:{v:'mixed',hi:'22–26',lo:'14–16',w:'day',t:'Rainy season starts: mostly afternoon showers, sunny mornings, very green. Still very OK.'}},
karst:{n:'Guilin, Guizhou & Hunan',zh:'广西 · 贵州 · 湖南',pl:'Guilin, Yangshuo, Zhangjiajie, Guizhou villages',pr:['广西','贵州','湖南'],
 a:{v:'mixed',hi:'24–30',lo:'18–22',w:'hot',t:'Wet season starts: very green and misty, atmospheric, but views can vanish in fog.'},
 b:{v:'rainy',hi:'28–32',lo:'22–24',w:'hot',t:'Peak rainy season; Li River flooding possible. Avoid.'}},
east:{n:'East China',zh:'华东',pl:'Shanghai, Hangzhou, Suzhou, Huangshan',pr:['上海','江苏','浙江','安徽','江西','湖北'],
 a:{v:'good',hi:'20–27',lo:'14–19',w:'day',t:'Pleasant but humid, some showers. Huangshan summit cooler (15–20 °C).'},
 b:{v:'mixed',hi:'26–30',lo:'19–22',w:'hot',t:'Fine until early June; the plum rain (梅雨) usually starts around 10–20 June with weeks of drizzle.'}},
south:{n:'South China',zh:'华南',pl:'Guangzhou, Hong Kong, Xiamen, Hainan',pr:['广东','海南','福建','香港','澳门'],
 a:{v:'mixed',hi:'27–32',lo:'22–25',w:'hot',t:'Hot, humid and stormy. Hainan is beach weather (30–32 °C).'},
 b:{v:'rainy',hi:'30–33',lo:'24–26',w:'hot',t:'Heavy downpours; first typhoons possible. Sticky.'}}};
window.DYJ={VERD,WEAR,R};
})();
