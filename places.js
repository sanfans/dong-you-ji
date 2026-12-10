/* Places worth visiting: a pool of ideas, not an itinerary. One entry per place.
   id   unique, kebab-case (also used as #link: places.html#jiuzhaigou)
   n    name in English · zh  name in Chinese
   r    region key from regions.js (decides the weather badge): north, northeast, mongolia, northwest, tibet, sichuan, yunnan, karst, east, south
   type nature | culture | food | activity
   at   [longitude, latitude]
   what what to do / see · tip  optional warning or practical note
   src  list of source keys from SOURCES below
   status optional: 'must' | 'maybe' (leave out = just an idea)
   PUBLIC REPO: no private info here (see CLAUDE.md). */
window.SOURCES={
 'yt-june':{t:'Best places to visit in China in June (YouTube)',url:'https://www.youtube.com/watch?v=pf8inqQE9sk'}
};
window.PLACES=[
 {id:'chengdu-pandas',n:'Chengdu Panda Base',zh:'成都大熊猫繁育研究基地',r:'sichuan',type:'nature',at:[104.146,30.733],
  what:'See giant pandas up close, playing and eating. Go early in the morning, when they are most active.',
  tip:'The video mentions a volunteer programme where you help care for the pandas; check it still runs and book ahead.',src:['yt-june']},
 {id:'chengdu-food',n:'Chengdu: hot pot and Jinli Street',zh:'成都 · 锦里古街',r:'sichuan',type:'food',at:[104.048,30.646],
  what:'Fiery Sichuan hot pot, Dan Dan noodles and street snacks on Jinli Ancient Street. Parks, temples and teahouses; about 28 °C in June.',src:['yt-june']},
 {id:'jiuzhaigou',n:'Jiuzhaigou National Park',zh:'九寨沟',r:'sichuan',type:'nature',at:[103.92,33.26],
  what:'UNESCO valley of multicoloured lakes, waterfalls and snowy peaks. Hike to Five Flower Lake (五花海), which mirrors the mountains. About 20 °C in June.',src:['yt-june']},
 {id:'li-river',n:'Li River cruise, Guilin to Yangshuo',zh:'漓江',r:'karst',type:'nature',at:[110.42,25.08],
  what:'The classic China postcard: karst peaks, misty hills and traditional fishing boats along the river.',
  tip:'Late May to June is the peak rainy season; cruises can be cancelled when the river floods.',src:['yt-june']},
 {id:'yangshuo',n:'Yangshuo countryside',zh:'阳朔 · 遇龙河',r:'karst',type:'activity',at:[110.49,24.78],
  what:'Rent a bike through the karst countryside, or float down the Yulong River on a bamboo raft.',
  tip:'Rafting can stop after heavy rain.',src:['yt-june']},
 {id:'longji',n:'Longji rice terraces',zh:'龙脊梯田',r:'karst',type:'nature',at:[110.11,25.75],
  what:'Rice terraces wrapping whole mountains in patterns; go for sunrise or sunset. In late spring the terraces are filled with water and freshly planted.',
  tip:'Fog and rain are likely in June.',src:['yt-june']},
 {id:'zhangjiajie',n:'Zhangjiajie National Forest Park',zh:'张家界国家森林公园',r:'karst',type:'nature',at:[110.48,29.33],
  what:'Towering sandstone pillars, the "floating mountains" that inspired Avatar. Ride the Bailong Elevator, the tallest outdoor lift in the world, for the view.',
  tip:'Mist is atmospheric but often hides the pillars; June is rainy.',src:['yt-june']},
 {id:'zhangjiajie-glass',n:'Zhangjiajie glass bridge',zh:'张家界大峡谷玻璃桥',r:'karst',type:'activity',at:[110.43,29.40],
  what:'One of the highest and longest glass-bottomed bridges in the world, over the Grand Canyon of Zhangjiajie. Terrifying and exhilarating.',src:['yt-june']},
 {id:'dali',n:'Dali',zh:'大理',r:'yunnan',type:'culture',at:[100.23,25.61],
  what:'Old town between the Cangshan mountains and Erhai Lake; Bai ethnic culture, local festivals.',src:['yt-june']},
 {id:'lijiang',n:'Lijiang old town',zh:'丽江古城',r:'yunnan',type:'culture',at:[100.23,26.87],
  what:'Ancient town of canals and wooden houses, Naxi culture. Gateway to Jade Dragon Snow Mountain and Tiger Leaping Gorge.',src:['yt-june']},
 {id:'shangri-la',n:'Shangri-La',zh:'香格里拉',r:'yunnan',type:'nature',at:[99.70,27.83],
  what:'Vast grasslands, traditional Tibetan villages and lakes. Peaceful; great for photography.',
  tip:'At 3,300 m: cold nights and strong sun.',src:['yt-june']},
 {id:'ili',n:'Ili Valley: lavender and grasslands',zh:'伊犁',r:'northwest',type:'nature',at:[80.87,44.05],
  what:'Lavender fields bloom in June. Horse riding on the grasslands, Kazakh culture, lamb skewers and naan bread.',src:['yt-june']},
 {id:'shapotou',n:'Desert near Zhongwei (Shapotou)',zh:'沙坡头 · 腾格里沙漠',r:'northwest',type:'activity',at:[105.0,37.46],
  what:'Sand sledding, camel trekking, dune buggies, and camping in the desert under a sky full of stars.',
  tip:'The video does not name the spot; Shapotou on the Tengger Desert in Ningxia is the classic one.',src:['yt-june']},
 {id:'helan-wine',n:'Helan Mountain wineries',zh:'贺兰山东麓',r:'northwest',type:'food',at:[105.95,38.45],
  what:'China\'s best-known wine region, at the foot of the Helan Mountains near Yinchuan (Ningxia). Tastings at the wineries.',src:['yt-june']}
];
