function langEdbDoc(d,miss){const CJ=/[\u3400-\u9fff]/,AT=['aria-label','alt','title'],nm=s=>s.replace(/\s+/g,m=>/　/.test(m)?'　':' ').trim(),M=new Map(),I=new Map();
 const put=(m,s)=>s.split('\n').forEach(l=>{const i=l.indexOf('⇒');if(i>0)m.set(l.slice(0,i),l.slice(i+1));});
 [langEdbHero,langEdb00,langEdb03,langEdb05,langEdb06,langEdb07,langEdb08,langEdb11].forEach(f=>put(M,f()));put(I,langEdbIds());
 const pun=s=>s.replace(/（/g,' (').replace(/）/g,')').replace(/；/g,'; ').replace(/、/g,', ').replace(/，/g,', ').replace(/ {2,}/g,' ');
 const one=z=>{const k=nm(z);let e=M.get(k);if(e!=null)return e;
  if(/^文獻：/.test(k))return k==='文獻：未附'?'References: none given':pun(k.slice(3).replace(/ 等 /g,' et al. ')).replace(/^/,'References: ');
  const m=k.match(/^((?:■ )?ED-\d\d-\d+[a-c]?(?:…\d+)?)(　| ｜ )(.*)$/);if(m){e=I.get(nm(m[3]));if(e!=null)return m[1]+(m[2]==='　'?'　':' ｜ ')+e;}
  if(/（暫譯）$/.test(k)&&!CJ.test(k.slice(0,-4)))return k.slice(0,-4)+' (provisional)';
  if(miss)miss.add(k);return null;};
 const at=e=>{for(const a of AT){const v=e.getAttribute(a);if(v&&CJ.test(v)){const r=one(v);if(r!=null)e.setAttribute(a,r);}}};
 const go=e=>{at(e);if(e.matches('.tm b')){e.setAttribute('data-noen','');return;}if(!CJ.test(e.textContent)){e.querySelectorAll('[aria-label],[alt],[title]').forEach(at);return;}
  const own=[...e.childNodes].filter(n=>n.nodeType===3&&CJ.test(n.data));
  if(e.localName==='text'&&e.closest('svg[aria-label$="(mobile)"]')){const z=e.textContent.trim(),s=/^ST\.\d/.test(z)?z.slice(0,4):z==='主星'?'Star':'';if(s){e.textContent=s;return;}} 
  if(own.length&&!e.matches('.id,.bh')){const r=one(e.innerHTML);if(r!=null){e.innerHTML=r;return;}}
  own.forEach(n=>{if(e.matches('.id,.bh')){const r=one(n.data);if(r!=null)n.data=r+(/\s$/.test(n.data)?' ':'');}});[...e.children].forEach(go);};
 const conv=h=>{const t=document.createElement('template');t.innerHTML=h;[...t.content.children].forEach(go); const w=document.createTreeWalker(t.content,4);let n;while(n=w.nextNode())if(/[、，；。（）：]/.test(n.data)&&!CJ.test(n.data))n.data=pun(n.data.replace(/：/g,': ').replace(/。/g,'. '));return t.innerHTML;};
 const ch={},memo={};Object.keys(d.ch).forEach(c=>Object.defineProperty(ch,c,{enumerable:true,get:()=>memo[c]||(memo[c]=conv(d.ch[c]))}));
  
 if(!document.getElementById('lang-edb-css')){const s=document.createElement('style');s.id='lang-edb-css';const E='html[data-lang="en"] .edb ';s.textContent=[E+'.val small{white-space:normal;letter-spacing:.02em}',E+'.tn-r{grid-template-columns:16px 78px minmax(0,1fr) 118px}',E+'.tn-r .rk{letter-spacing:0}',E+'.txb dl>div{grid-template-columns:66px minmax(0,1fr)}',E+'.txb dt{letter-spacing:0}',E+'.stg b{font-size:15px;white-space:normal;line-height:1.15}','@media (max-width:700px){'+E+'.slot.tbl{overflow-x:auto}'+E+'.stg b{font-size:10px;overflow-wrap:anywhere}'+E+'.tn-r{grid-template-columns:12px 64px minmax(0,1fr) auto;gap:0 6px}'+E+'.tn-r .ct{white-space:normal;max-width:84px;font-size:10px}'+E+'.rul .mk span{padding:5px 6px;font-size:10px}}'].join('');document.head.appendChild(s);}
 return{css:d.css,hero:conv(d.hero),foot:conv(d.foot),ch};}
function langEdbIds(){return`
A 讀數⇒A Reading
B 推論；X 滲出物的本質⇒B Inferred; X Nature of what seeps out
A 異常度；C 倒影；X 倒影的來歷⇒A Anomaly index; C Reflections; X Origin of the reflections
A 讀數；B 成因⇒A Reading; B Cause
A 表徵與遺傳；B 誘因；X 作用方式⇒A Traits and inheritance; B Trigger; X Mode of action
A 實測⇒A Measured
B 推論⇒B Inferred
B 推論 ｜⇒B Inferred ｜
A 光譜實測；B 共生關係⇒A Spectrum measured; B Symbiosis
A 實測；發光的起源為 B 推論⇒A Measured; origin of the glow B Inferred
A 林下光譜；B 其餘⇒A Understorey spectrum; B The rest
A 測站數值；B 其餘⇒A Station values; B The rest
A 環境因子（棲息地系統）；B 其餘⇒A Environmental factors (habitat system); B The rest
A 環境因子（棲息地系統）；X 光源⇒A Environmental factors (habitat system); X Light source
A 環境因子（棲息地系統）；X 全部⇒A Environmental factors (habitat system); X Everything
A 異常度；C 倒影；X 成因⇒A Anomaly index; C Reflections; X Cause
A 登錄資料⇒A Registry data
A 表徵與遺傳；X 誘因⇒A Traits and inheritance; X Trigger
A 表徵；B、X 成因⇒A Traits; B, X Cause
A 視直徑與盈虧；B 其餘⇒A Apparent diameter and phases; B The rest
A 讀數；X 成因⇒A Readings; X Cause
A 遺傳方式；B 成因⇒A Mode of inheritance; B Cause
A 重力；B 其餘⇒A Gravity; B The rest
A 順序；日期未定⇒A Order; dates undetermined
B 推論；X 過亮的部分⇒B Inferred; X The excess brightness
C 未證實⇒C Unverified
五種性狀⇒Five traits
分類樹⇒Classification tree
名錄表⇒Species list
檔案欄位⇒File fields
物種記錄卡：瑟瓦蓬蓬⇒Species record card: Serval Puff
生態設定正文⇒Ecology notes
證據等級⇒Evidence grades
`;}
function langEdbHero(){return`
ALGARANCE 星域邊境生態圈⇒ALGARANCE stellar frontier biosphere
圖版 01 ｜ ST.3 水域邊緣⇒Plate 01 ｜ ST.3 Water margin
暫名⇒Provisional name
紗潮淺灘⇒Veiltide Shallows
溫度⇒Temperature
光照強度⇒Light
濕度⇒Humidity
流動⇒Flow
上一個棲息地⇒Previous habitat
下一個棲息地⇒Next habitat
生態資料庫⇒Alien ecology database
章⇒Chapters
條目⇒Entries
圖版⇒Plates
↓ 往下看資料⇒↓ Go to the data
植物名與世界觀文字為草案，尚未定案。⇒Plant names and world-building text are drafts and not yet final.
形態⇒Form
中文名⇒Common name
骨衣⇒Bone coat
結皮⇒Teal crust
綱⇒Class
原軸綱⇒Axis class
叉骨枝⇒Forkbone branch
叉骨藻⇒Forkbone weed
彩骨礁⇒Painted-Bone Reef
白枝⇒Whitebranch
氫泉白林⇒Hydrogen-Spring White Grove
帶葉綱⇒Ribbon class
溺紗帶⇒Drowned-gauze ribbon
伏風絲⇒Windbow grass
骨星⇒Bonestar
霧絲⇒Fogcomb
霧岸沙漠⇒Fogshore Desert
絲旌草⇒Silk-pennant grass
極冠冰原⇒Polar Crown Icefield
珠簾⇒Bead-curtain ribbon
瀑簾⇒Cascade veil
霧瀑谷⇒Mistfall Valley
泉緣星⇒Springrim star
熱泉臺地⇒Hot Spring Terraces
節儲綱⇒Node-store class
節潮筍⇒Tidejoint shoot
沉壺⇒Sunken urn
窗節⇒Windowed joint
冰燈壺⇒Ice-lantern urn
夜珠⇒Night bead
正時潮原⇒Fixed-Hour Tideflat
盞葉綱⇒Bowl-leaf class
聚光盞⇒Lightbowl
影扇⇒Shadow fan
釣燈⇒Lure lamp
池盞⇒Pool bowl
泉盞⇒Spring chalice
午盞⇒Noon cup
響燈⇒Sounding lamp
響燈洞窟⇒Sounding-Lamp Cavern
木軸綱⇒Wood-axis class
垂燈樹⇒Lantern-veil tree
踩潮樹⇒Tidewalker tree
生態型⇒Ecotype
高桿型⇒Tall-stem form
矮張型⇒Low-spread form
枯立型⇒Standing-dead form
攀肋藤⇒Ribclimber vine
突冠樹⇒Crownbreaker tree
赤道低地林⇒Equatorial Lowland Forest
刺葉樹⇒Spineleaf tree
霜刺林⇒Frostspine Forest
換葉樹⇒Turnleaf tree
褪青林⇒Fading-Teal Forest
動物⇒Animals
節肢類比⇒Arthropod analogue
潮篩⇒Tide sieve
螺階⇒Helix stair
冰垂類⇒Ice pendants
垂園冰棚⇒Hanging-Garden Ice Shelf
巨肋獸⇒Great-rib beast
海溝魚群⇒Trench fish-like shoals
礁區魚群⇒Reef fish-like shoals
樹冠滑翔類⇒Canopy glider
瑟瓦蓬蓬⇒Serval Puff
亞種⇒Subspecies
學名⇒Scientific name
類群⇒Group
節狀肉質軸，沒有葉⇒Jointed fleshy axis, leafless
共生體⇒Symbionts
六鰭類⇒Hexapterygian
造礁類⇒Reef builders
繁殖方式⇒Reproduction
相關條目⇒Related entries
地球的動物有毛被與細胞內的共生藻。⇒Animals on Earth have symbiotic algae in their coats and inside their cells.
光囊⇒Lumen sac
溺影海溝⇒Drowned Trench
鯨骨丘陵⇒Whale Bone Hill
<i>Aeluropteryx</i> 未定⇒<i>Aeluropteryx</i> Undetermined
<i>Aeluropteryx serval</i> 瑟瓦蓬蓬<small>Serval Puff</small>⇒<i>Aeluropteryx serval</i> <small>Serval Puff</small>
植物名為暫名，定名後舊名列入名詞表。物種的名稱是俗名加學名。學名依外形暫擬，尚未正式發表；屬名的字尾表示它屬於哪一綱，近親放在同一屬。一整類的生物與資料不足的物種，學名欄寫「未定」。⇒Plant names are provisional; once a name is settled, the old one is listed in the glossary. Each species has a common name and a scientific name. Scientific names are provisional, based on form, and not formally published; the ending of the genus name shows the class, and close relatives share a genus. For whole groups of organisms, and species with too little data, the scientific name is given as “Undetermined”.
已知兩種。骨衣（<i>Osteocrusta costarum</i>，<a href="#ED-06-23">ED-06-23</a>）長在鯨骨丘陵的肋骨上，分解骨質取得磷與鈣。結皮（<i>Psammocrusta glauca</i>，暫定英文名 Teal crust）覆在霧岸沙漠的丘間低地，深水青色，乾時龜裂翹起，吸了霧水才轉亮並行光合作用，見 <a href="#ED-05-09">ED-05-09</a>。⇒Two species are known. The bone coat (<i>Osteocrusta costarum</i>, <a href="#ED-06-23">ED-06-23</a>) grows on the ribs of Whale Bone Hill and breaks down bone for phosphorus and calcium. The teal crust (<i>Psammocrusta glauca</i>, provisional English name) covers the hollows between dunes in the Fogshore Desert. It is deep teal, cracks and curls when dry, and only brightens and photosynthesises after absorbing fog water; see <a href="#ED-05-09">ED-05-09</a>.
`;}
function langEdb00(){return`
凡例⇒Legend
${TERMS.code}規則⇒Code format
ED-章-條⇒ED-chapter-entry
證據等級⇒Evidence grade
遺傳資料⇒Genetic data
基因庫⇒Gene library
環境數值⇒Environmental values
棲息地⇒Habitats
草案⇒Draft
實測⇒Measured
有量測或登錄資料。條目只有一部分經過量測時，等級分開標示，例如「A 重力；B 自轉」。⇒Measurement or registry data exist. When only part of an entry has been measured, the grades are given separately, for example “A gravity; B rotation”.
推論⇒Inferred
由實測資料推定，尚無直接量測。取得量測後改列 A，或修訂內容。⇒Inferred from measured data, with no direct measurement yet. Once measured, the entry is regraded A or revised.
未證實⇒Unverified
僅有目擊或單一來源。其他條目引用時一併寫出等級。⇒Based on sightings or a single source only. Other entries that cite it also state this grade.
異常⇒Anomalous
現象有記錄，試過的常規解釋都不成立。條目寫明試過哪些解釋，本質一律寫「未證實」。日後找到常規解釋，就改列其他等級。⇒The phenomenon is on record and every conventional explanation tried has failed. The entry lists what was tried and always gives the nature as “unverified”. If a conventional explanation is found later, the entry moves to another grade.
${TERMS.code}⇒Code
每一條目有固定${TERMS.code} ED-章-條。引用時寫${TERMS.code}，不寫頁碼。同一種之下的生態型在末尾加小寫字母，例如 ED-06-13a。⇒Every entry has a fixed code, ED-chapter-entry. Cite the code, not a page number. Ecotypes within one species add a lowercase letter at the end, for example ED-06-13a.
與其他分頁的關係⇒Relation to the other tabs
遺傳資料以「基因庫」為準，環境數值以「棲息地」為準；本資料庫只寫說明，不另存一份數值。兩邊的數字不一致時，以該分頁為準。⇒“Gene library” is authoritative for genetic data and “Habitats” for environmental values. This archive only describes them and keeps no second copy of the figures. Where the numbers disagree, those tabs take precedence.
名稱⇒Names
選汰壓力⇒Selective pressure
寫成 0–1，由棲息地的環境因子推算：冷取自溫度，暗取自光照強度，貧瘠取自食物豐度，輻射取自輻射量；流動在陸上算作風，在水域算作潮。0 表示該因子不造成篩選，1 為上限。植物條目的蠟被、儲存、光器亮度與高度再由這幾項推出。⇒Written as 0–1 and derived from the habitat's environmental factors: cold from temperature, dark from light, scarcity from food abundance, radiation from radiation level. Flow counts as wind on land and as tide in water. 0 means the factor does no filtering; 1 is the maximum. The wax coat, storage, light-organ brightness and height in the plant entries are derived from these in turn.
標記用語⇒Status labels
草案：內容可能修改。預留：位置已定，資料尚未填入。未定：還沒有結論。未查到：查過現有資料，沒有記錄。未證實：有說法，缺乏佐證。⇒Draft: the content may change. Reserved: the place is set but the data are not in yet. Undetermined: no conclusion yet. Not found: existing data were checked and hold no record. Unverified: claimed, but without supporting evidence.
設定類別⇒Setting category
證據等級說明探勘小隊掌握多少資料，設定類別說明現實科學支持到什麼程度。兩者分開標示，互不換算：一條可以是 A 實測，同時屬於假設。⇒The evidence grade says how much data the survey team holds. The setting category says how far real-world science supports the idea. The two are marked separately and do not convert into each other: an entry can be A, measured, and still be an assumption.
類別⇒Category
意思⇒Meaning
依據⇒Basis
確立⇒Established
現實中已確立的科學⇒Established science in the real world
附文獻；一般知識註明「未附」⇒References given; general knowledge is marked “none given”
外推⇒Extrapolated
由已確立的科學推出，或由設定值算得⇒Derived from established science, or calculated from the setting's own values
寫出由什麼推得⇒States what it was derived from
假設⇒Assumed
為本星設定，不違反已知科學⇒Set for this planet without contradicting known science
無法論證，照實標示⇒Cannot be argued for, and is marked as such
沒有常規解釋⇒No conventional explanation
只用於異常度大於 0 的區域，見 <a href="#ch-09">ED-09</a>⇒Used only for areas with an anomaly index above 0; see <a href="#ch-09">ED-09</a>
一條有多個部分時，各部分分開標類別。「現實對照」列出地球上的對應例子與文獻${TERMS.code}，點開可看。第 10～13 章是登錄史與索引，只在需要時標示。⇒When an entry has several parts, each part gets its own category. “Real-world comparison” lists the counterparts on Earth and the reference codes; click to open it. Chapters 10–13 are the survey history and indexes, and are marked only where needed.
星系與主星⇒Stellar system and host star
光譜型⇒Spectral type
主星質量⇒Stellar mass
0.80 太陽質量⇒0.80 solar masses
有效溫度⇒Effective temperature
年齡⇒Age
46 億年⇒4.6 billion years
設定類別＝現實科學支持的程度，與證據等級（A／B／C／X）分開標示。確立：已確立的科學；外推：由已確立的科學推出；假設：為本星設定，不違反已知科學；異常：沒有常規解釋。見 <a href="#ED-00-07">ED-00-07</a>。⇒Setting category = how far real-world science supports the idea; marked separately from the evidence grade (A / B / C / X). Established: established science. Extrapolated: derived from established science. Assumed: set for this planet without contradicting known science. Anomalous: no conventional explanation. See <a href="#ED-00-07">ED-00-07</a>.
主星⇒Host star
偏橙的恆星，光譜型 K2 V（橙矮星），年齡與太陽系同級。名稱未定。⇒An orange-tinted star of spectral type K2 V (an orange dwarf), about as old as the Solar System. Its name is undetermined.
質量⇒Mass
半徑⇒Radius
0.78 太陽半徑⇒0.78 solar radii
光度⇒Luminosity
0.356 太陽光度⇒0.356 solar luminosities
K 型矮星的壽命比太陽長，紫外線與閃焰比 M 型矮星溫和。⇒K dwarfs live longer than the Sun, and their ultraviolet output and flares are milder than those of M dwarfs.
光譜型、質量、半徑、有效溫度與年齡。⇒Spectral type, mass, radius, effective temperature and age.
光度，由半徑與有效溫度算得。⇒Luminosity, calculated from the radius and effective temperature.
現實對照⇒Real-world comparison
K2 V 恆星的有效溫度在 4900–5207 K 之間。K 型矮星被認為是對生命最有利的一類恆星。在比 K5（4400 K）熱的恆星周圍，生命起源所需的紫外光化學速率足夠。⇒K2 V stars have effective temperatures between 4900 and 5207 K. K dwarfs are regarded as the class of star most favourable to life. Around stars hotter than K5 (4400 K), the ultraviolet photochemistry needed for the origin of life runs fast enough.
光譜⇒Spectrum
光子通量最多的波長約 727 nm，太陽約 636 nm。到達地表的光偏紅橙、藍光少。⇒Photon flux peaks at about 727 nm, against about 636 nm for the Sun. The light reaching the ground leans red-orange and is poor in blue.
當地植物的主要捕光色素吸收紅橙光，植被因此呈水青到藍綠色，見 <a href="#ED-06-04">ED-06-04</a>。⇒The main light-harvesting pigments of local plants absorb red-orange light, so the vegetation looks teal to blue-green; see <a href="#ED-06-04">ED-06-04</a>.
恆星的溫度越低，光譜峰值越偏長波。⇒The cooler the star, the longer the wavelength at which its spectrum peaks.
峰值波長，由有效溫度算得。⇒The peak wavelength, calculated from the effective temperature.
上列波長是光子數分布的峰值。以能量計，主星的峰值在 574 nm。⇒These wavelengths are peaks of the photon-number distribution. Measured by energy, the host star peaks at 574 nm.
星系中的位置與金屬量⇒Galactic position and metallicity
位於盤狀星系的薄盤，在距星系中心約 7–9 千秒差距的環帶內，遠離核球與最密的恆星形成區。星系名稱未定。⇒The system lies in the thin disc of a disc galaxy, in the ring about 7–9 kiloparsecs from the galactic centre, away from the bulge and the densest star-forming regions. The galaxy's name is undetermined.
主星的金屬量 [Fe/H] 約 +0.1，重元素比太陽略多。系內有一顆外側的氣態巨行星，見 <a href="#ED-02-07">ED-02-07</a>。⇒The host star's metallicity [Fe/H] is about +0.1, slightly richer in heavy elements than the Sun. The system has one outer gas giant; see <a href="#ED-02-07">ED-02-07</a>.
恆星的金屬量越高，巨行星的出現率越高。⇒The higher a star's metallicity, the more often it has giant planets.
本星系的位置與主星的金屬量。⇒The system's galactic position and the host star's metallicity.
銀河系的星系適居帶估計在距中心 7–9 千秒差距，由 80–40 億年前形成的恆星組成：金屬量足以形成類地行星，超新星又不至於太頻繁。巨行星的出現率約正比於 10^(2[Fe/H])，+0.1 時約是太陽金屬量的 1.6 倍。⇒The Milky Way's galactic habitable zone is estimated to lie 7–9 kiloparsecs from the centre and to consist of stars formed 8–4 billion years ago: rich enough in metals to form terrestrial planets, yet without supernovae being too frequent. Giant-planet occurrence scales roughly as 10^(2[Fe/H]), so at +0.1 it is about 1.6 times that at solar metallicity.
星系圖：主星、本星與月亮、適居帶、雪線、小行星帶、外側巨行星⇒System map: host star, Glaumere and its moon, habitable zone, snow line, asteroid belt, outer gas giant
本星與月亮⇒Glaumere and its moon
0.64 AU，一年 193 本地日　<a href="#ED-02-05">ED-02-05</a>⇒0.64 AU, 193 local days per year <a href="#ED-02-05">ED-02-05</a>
適居帶⇒Habitable zone
約 0.59–1.07 AU　<a href="#ED-02-05">ED-02-05</a>⇒About 0.59–1.07 AU <a href="#ED-02-05">ED-02-05</a>
雪線⇒Snow line
約 1.6 AU　<a href="#ED-02-07">ED-02-07</a>⇒About 1.6 AU <a href="#ED-02-07">ED-02-07</a>
小行星帶⇒Asteroid belt
本星與巨行星之間　<a href="#ED-02-07">ED-02-07</a>⇒Between Glaumere and the giant planet <a href="#ED-02-07">ED-02-07</a>
氣態巨行星⇒Gas giant
2.4 AU，有環　<a href="#ED-02-07">ED-02-07</a>⇒2.4 AU, ringed <a href="#ED-02-07">ED-02-07</a>
圖 01 ｜ 星系圖（草案）。軌道半徑照比例，天體大小不照比例；小行星帶的位置與寬度為示意，各天體的方位沒有意義⇒Fig. 01 ｜ System map (draft). Orbital radii are to scale; body sizes are not. The position and width of the asteroid belt are schematic, and the bearings of the bodies carry no meaning
行星、月亮與天象⇒Planet, moon and sky
行星名⇒Planet name
青洋 Glaumere⇒Glaumere
地表重力⇒Surface gravity
一日⇒One day
26 標準時⇒26 standard hours
一年⇒One year
193 本地日⇒193 local days
月亮⇒Moons
圖版 01⇒Plate 01
圖版 01 ｜ 水域邊緣，主星低垂時（開場最後一格）⇒Plate 01 ｜ The water margin with the host star low in the sky (last frame of the opening)
地表重力 ｜ A⇒Surface gravity ｜ A
一日（標準時）｜ B⇒One day (standard hours) ｜ B
一年（本地日）｜ B⇒One year (local days) ｜ B
月亮 ｜ A⇒Moon ｜ A
重力與自轉⇒Gravity and rotation
本星名為青洋（Glaumere），取自拉丁文的藍綠色（glaucus）與海（mare），指水青色的植被與海洋。⇒The planet is named Glaumere, from the Latin for blue-green (glaucus) and sea (mare), after its teal vegetation and its oceans.
地表重力約 1.0 g。質量約 1.0 地球質量，半徑約 1.0 地球半徑。一日 26 標準時。⇒Surface gravity is about 1.0 g. Mass is about 1.0 Earth masses and radius about 1.0 Earth radii. One day lasts 26 standard hours.
各測站的重力都是 1 g。自轉週期由日照時數推定：鯨骨丘陵的日照為 13 小時，約合半日。自轉沒有被主星鎖定。⇒Gravity is 1 g at every station. The rotation period is inferred from day length: Whale Bone Hill has 13 hours of daylight, about half a day. The rotation is not tidally locked to the star.
各地重力相同，植物的高矮差異因此主要歸因於風與低溫。⇒Gravity is the same everywhere, so differences in plant height are attributed mainly to wind and cold.
質量、半徑與一日的長度。主星對本星的潮汐煞車力矩約為太陽對地球的 9 倍，另加月亮的部分；一日要停在 26 標準時，初始自轉須比地球快，或海洋的潮汐耗散須比地球低。牽強程度低到中。⇒Mass, radius and day length. The star's tidal braking torque on Glaumere is about 9 times the Sun's on Earth, plus the moon's share. For the day to stand at 26 standard hours, the planet must have started spinning faster than Earth did, or its oceans must dissipate less tidal energy. Strain: low to medium.
自轉沒有被鎖定。⇒The rotation is not locked.
地球的一日在 45 億年間由數小時慢到 24 小時。鎖定所需的時間與距離的六次方成正比，M 型矮星適居帶的行星距離近，才會被鎖定。⇒Earth's day slowed from a few hours to 24 hours over 4.5 billion years. The time needed for locking scales with the sixth power of distance; planets in the habitable zones of M dwarfs become locked because they orbit so close.
一顆月亮，名稱未定。視直徑 0.52°，和地球的月亮一樣大。⇒One moon, name undetermined. Its apparent diameter is 0.52°, the same as Earth's Moon.
地球月亮的 0.275 倍⇒0.275 times that of Earth's Moon
距離⇒Distance
250,000 公里⇒250,000 km
繞行一圈⇒One orbit
13.2 本地日（14.3 地球日）⇒13.2 local days (14.3 Earth days)
盈虧一輪⇒One cycle of phases
14.2 本地日（15.4 地球日）⇒14.2 local days (15.4 Earth days)
滿月亮度⇒Full-moon brightness
地球滿月的約 0.87 倍⇒About 0.87 times Earth's full moon
主星的視直徑為 0.65°，月亮蓋不住主星，日食只有日環食。月亮推定來自行星形成末期的巨大撞擊。⇒The host star has an apparent diameter of 0.65°, so the moon cannot cover it and solar eclipses are always annular. The moon is inferred to come from a giant impact late in the planet's formation.
月亮的數目、質量、距離與來源。質量與距離取視直徑等於地球月亮的一組值。⇒The number, mass, distance and origin of the moon. Mass and distance are one pair of values that gives the same apparent diameter as Earth's Moon.
繞行與盈虧的週期、滿月亮度、日環食。⇒The orbital and phase periods, full-moon brightness and annular eclipses.
月亮的距離為希爾半徑的 24%，穩定上限約 49%。地球的月亮同樣來自巨大撞擊。⇒The moon's distance is 24% of the Hill radius; the limit for stability is about 49%. Earth's Moon also came from a giant impact.
夜空⇒Night sky
主星呈橙黃色，圓面比地球上的太陽大四分之一。⇒The host star looks orange-yellow, and its disc is a quarter larger than the Sun's seen from Earth.
夜晚 13 小時。月亮 14 個本地日盈虧一輪，月光只有半個月，其餘的夜晚全黑。⇒Nights last 13 hours. The moon goes through its phases in 14 local days and gives light for only half the month; the other nights are fully dark.
外側的氣態巨行星是夜空中最亮的一顆星，看不出圓面，用望遠鏡才看得到環，見 <a href="#ED-02-07">ED-02-07</a>。高緯的夜空有極光，見 <a href="#ED-03-06">ED-03-06</a>。⇒The outer gas giant is the brightest star in the night sky. Its disc cannot be made out, and its ring shows only through a telescope; see <a href="#ED-02-07">ED-02-07</a>. High latitudes have auroras; see <a href="#ED-03-06">ED-03-06</a>.
主星、月亮與巨行星的外觀，由大小與距離推得。⇒How the star, the moon and the giant planet look, derived from their size and distance.
木星在地球的夜空也是一顆亮星，不用望遠鏡看不出圓面。⇒Jupiter, too, is a bright star in Earth's night sky, and its disc cannot be seen without a telescope.
季節與極夜⇒Seasons and polar night
自轉軸傾角 20°，季節比地球略溫和。四季各約 48 個本地日，起訖未定。⇒The axial tilt is 20°, so the seasons are slightly milder than Earth's. Each lasts about 48 local days; their start and end dates are undetermined.
極圈在緯度 70°，極圈內有極夜。極夜中的個體以發光遠距通訊，見 <a href="#ED-07-03">ED-07-03</a>。⇒The polar circles lie at latitude 70°, and polar night occurs within them. Individuals living through polar night signal over long distances with light; see <a href="#ED-07-03">ED-07-03</a>.
自轉軸傾角。⇒Axial tilt.
四季的長度與極圈的緯度，由一年的長度與傾角推得。⇒The length of the seasons and the latitude of the polar circles, derived from the length of the year and the tilt.
地球的自轉軸傾角為 23.4°，同樣有四季與極夜。⇒Earth's axial tilt is 23.4°, and it likewise has four seasons and polar night.
軌道與日照⇒Orbit and sunlight
軌道半長軸⇒Semi-major axis
0.64 AU，近圓⇒0.64 AU, nearly circular
收到的星光⇒Starlight received
與地球相比⇒Compared with Earth
0.87 倍⇒0.87 times
193 本地日（209 地球日）⇒193 local days (209 Earth days)
主星的光偏紅，冰雪與雲對紅光的反射較弱，水氣的吸收較強，同樣的日照下地表較暖。本星位在適居帶內，靠近溫暖的一側。⇒The star's light leans red. Ice, snow and clouds reflect red light less, and water vapour absorbs it more, so the ground is warmer for the same amount of light. Glaumere sits inside the habitable zone, towards the warm side.
主星越偏紅，適居帶越往日照較少的方向移。⇒The redder the star, the further the habitable zone shifts towards lower levels of starlight.
軌道半長軸。⇒Semi-major axis.
收到的星光與一年的長度，由主星與軌道算得。⇒The starlight received and the length of the year, calculated from the star and the orbit.
以有效溫度 5050 K 計算，適居帶的內緣為地球日照的 1.02 倍，外緣為 0.31 倍。⇒For an effective temperature of 5050 K, the inner edge of the habitable zone is at 1.02 times Earth's sunlight and the outer edge at 0.31 times.
潮汐⇒Tides
主星潮比月潮強。滿潮大致跟著主星走，每天在差不多的時刻漲潮，前後最多偏 1.6 小時。大潮與小潮每 7 個本地日一輪。依潮時分工的生態系見 <a href="#ED-05-15">ED-05-15</a>。⇒The stellar tide is stronger than the lunar tide. High water roughly follows the star and comes at about the same time every day, shifting by 1.6 hours at most either way. Spring and neap tides cycle every 7 local days. For an ecosystem divided up by tidal hour, see <a href="#ED-05-15">ED-05-15</a>.
地球的月潮＝1⇒Earth's lunar tide = 1
地球⇒Earth
本星⇒Glaumere
月潮⇒Lunar tide
主星潮⇒Stellar tide
大潮（相加）⇒Spring tide (sum)
小潮（相減）⇒Neap tide (difference)
大潮比小潮⇒Spring to neap ratio
2.7 倍⇒2.7 times
6 倍⇒6 times
大潮為地球的 1.6 倍，小潮為 0.7 倍。小潮期間海面幾乎不動，大潮期間潮間帶很寬，見 <a href="#ED-05-03">ED-05-03</a>。⇒Spring tides are 1.6 times Earth's and neap tides 0.7 times. During neaps the sea hardly moves; during springs the intertidal zone is very wide; see <a href="#ED-05-03">ED-05-03</a>.
引潮力正比於質量除以距離的三次方。⇒Tidal force is proportional to mass divided by the cube of distance.
各項潮高的比例、漲潮時刻與大小潮的節律。⇒The ratios of the tidal heights, the time of high water and the spring–neap rhythm.
地球的月潮比太陽潮強，漲潮時刻每天往後延 50 分鐘。⇒On Earth the lunar tide is stronger than the solar tide, so high water comes 50 minutes later each day.
行星系的其他成員⇒Other members of the system
外側 2.4 AU 有一顆氣態巨行星，約 2 倍木星質量，有環，名稱未定。它在雪線（約 1.6 AU）之外，替內側擋掉一部分彗星。棲息地分類的「行星環帶」指它的環；本星沒有環。⇒At 2.4 AU lies a ringed gas giant of about 2 Jupiter masses; its name is undetermined. It orbits beyond the snow line (about 1.6 AU) and shields the inner system from some comets. The habitat class “Planetary ring” refers to its ring; Glaumere itself has none.
本星與巨行星之間有一條小行星帶。⇒An asteroid belt lies between Glaumere and the giant planet.
巨行星、它的環與小行星帶。⇒The giant planet, its ring and the asteroid belt.
雪線的位置，由太陽系的 2.7 AU 按光度的平方根換算。⇒The position of the snow line, scaled from the Solar System's 2.7 AU by the square root of luminosity.
金屬量比太陽略高的恆星，巨行星的出現率較高，見 <a href="#ED-01-03">ED-01-03</a>。⇒Stars slightly richer in metals than the Sun have giant planets more often; see <a href="#ED-01-03">ED-01-03</a>.
天象曆⇒Astronomical calendar
項目⇒Item
數值⇒Value
說明⇒Notes
地球為 24 小時⇒Earth: 24 hours
夜晚⇒Night
13 小時⇒13 hours
月光只有半個月⇒Moonlight for only half the month
209 地球日⇒209 Earth days
四季⇒Seasons
各約 48 本地日⇒About 48 local days each
起訖未定⇒Start and end undetermined
月相⇒Moon phases
14.2 本地日一輪⇒14.2 local days per cycle
15.4 地球日⇒15.4 Earth days
大潮與小潮⇒Spring and neap tides
每 7 本地日一輪⇒One cycle every 7 local days
大潮為小潮的 6 倍⇒Springs are 6 times neaps
漲潮時刻⇒Time of high water
每天大致相同⇒About the same every day
地球每天往後延 50 分鐘⇒On Earth, 50 minutes later each day
極夜範圍⇒Extent of polar night
緯度 70° 以上⇒Latitude 70° and above
自轉軸傾角 20°⇒Axial tilt 20°
日食⇒Solar eclipses
只有日環食⇒Annular only
月亮的視直徑小於主星⇒The moon's apparent diameter is smaller than the star's
曆法的起算日與月份名稱未定。⇒The calendar's starting day and the names of its months are undetermined.
全表由各條目的參數推得，參數的類別見各條目。⇒The whole table is derived from the parameters in the entries; see each entry for their categories.
地球的對應值列在說明欄。⇒Earth's values are given in the notes column.
`;}
function langEdb03(){return`
地質、大氣與氣候⇒Geology, atmosphere and climate
大氣⇒Atmosphere
氮氧為主⇒Mainly nitrogen and oxygen
地表氣壓⇒Surface pressure
約 1–1.3 巴⇒About 1–1.3 bar
板塊運動⇒Plate tectonics
活躍⇒Active
海底熱液⇒Seafloor vents
有⇒Present
氣候與水⇒Climate and water
十七處測站的氣溫介於 −18 °C 與 30 °C 之間。極冠冰原終年結冰，霜刺林的地表水在冬季結冰，其餘各區都有液態水。濕度最低的是霧岸沙漠（0.1），綠幕林冠、赤道低地林、褪青林、霧瀑谷與響燈洞窟達 0.95，水域邊緣、彩骨礁、垂園冰棚與溺影海溝為 1。⇒Air temperatures at the seventeen stations range from −18 °C to 30 °C. The Polar Crown Icefield is frozen all year and surface water in the Frostspine Forest freezes in winter; every other region has liquid water. The driest is the Fogshore Desert (0.1). The Green-Veil Canopy, Equatorial Lowland Forest, Fading-Teal Forest, Mistfall Valley and Sounding-Lamp Cavern reach a humidity of 0.95, and the water margin, Painted-Bone Reef, Hanging-Garden Ice Shelf and Drowned Trench are at 1.
海洋覆蓋大部分表面，有深海溝。推定水氣主要來自海面，遇山地抬升後在林冠帶降下，越過山脊的空氣偏乾。大氣成分見 <a href="#ED-03-02">ED-03-02</a>。⇒Ocean covers most of the surface and includes deep trenches. Water vapour is inferred to come mainly from the sea, to fall over the canopy belt once mountains lift it, and to leave the air beyond the ridges dry. For the composition of the atmosphere, see <a href="#ED-03-02">ED-03-02</a>.
海洋的範圍與海溝。⇒The extent of the ocean and the trenches.
水氣的來源與降水的分布。⇒The source of water vapour and the distribution of rainfall.
地球的山地同樣是迎風坡多雨、背風坡偏乾。⇒Earth's mountains are likewise wet on the windward side and dry on the lee side.
氮氧為主，氧約兩成，地表氣壓約 1–1.3 巴。瑟瓦蓬蓬能在人類環境的養殖艙生活，與此相符。氣壓偏高有利滑翔。⇒Mainly nitrogen and oxygen, with about one-fifth oxygen; surface pressure is about 1–1.3 bar. This agrees with Serval Puffs being able to live in pods set to human conditions. The slightly high pressure favours gliding.
二氧化碳約 0.3%，是地球工業化前的十倍左右。本星收到的星光只有地球的 0.87 倍（<a href="#ED-02-05">ED-02-05</a>），氣溫卻與地球相近，靠兩件事補足：主星的光偏紅，水氣與冰雪吸收得較多；二氧化碳較多，保溫較強。這個濃度對人類與瑟瓦蓬蓬都沒有妨礙。⇒Carbon dioxide is about 0.3%, roughly ten times Earth's pre-industrial level. Glaumere receives only 0.87 times the starlight Earth does (<a href="#ED-02-05">ED-02-05</a>), yet its temperatures are close to Earth's. Two things make up the difference: the host star's light is redder, so water vapour, ice and snow absorb more of it; and the extra carbon dioxide holds in more heat. This concentration harms neither humans nor Serval Puffs.
白天的天空為藍色，比地球略淡；日出與日落偏橙粉。⇒The daytime sky is blue, slightly paler than Earth's. Sunrise and sunset lean orange-pink.
天空的藍色來自瑞利散射。⇒The blue of the sky comes from Rayleigh scattering.
大氣的成分與氣壓。⇒The composition and pressure of the atmosphere.
二氧化碳的濃度，由星光的缺口概算；天空的色調，主星偏橙使整體略暖。⇒The carbon dioxide level, estimated from the shortfall in starlight; and the tint of the sky, which the orange host star makes slightly warmer overall.
地球的大氣同樣以氮氧為主，工業化前的二氧化碳約 0.028%。⇒Earth's atmosphere is likewise mainly nitrogen and oxygen; before industry its carbon dioxide was about 0.028%.
地質與板塊⇒Geology and plates
板塊運動活躍，與地球同級。本星的年齡與地球相近，不需要額外的熱源。⇒Plate tectonics are active, on a par with Earth's. Glaumere is about as old as Earth, so no extra heat source is needed.
溺影海溝位在板塊邊界，鯨骨丘陵是抬升的海岸平原，見 <a href="#ED-03-05">ED-03-05</a>。⇒The Drowned Trench lies on a plate boundary, and Whale Bone Hill is an uplifted coastal plain; see <a href="#ED-03-05">ED-03-05</a>.
板塊運動的強度與測站的地質背景。⇒The vigour of plate tectonics and the geological setting of the stations.
地球的地熱平均為 0.092 W/m²。⇒Earth's geothermal heat flow averages 0.092 W/m².
海底有熱液，包括蛇紋岩化的鹼性熱液區。⇒The seafloor has hydrothermal vents, including alkaline vent fields formed by serpentinisation.
溺影海溝的溝壁上有這一類熱液區，是當地生態系的能量來源，見 <a href="#ED-05-06">ED-05-06</a>。⇒The walls of the Drowned Trench hold vent fields of this kind, which power the local ecosystem; see <a href="#ED-05-06">ED-05-06</a>.
地球的海底有蛇紋岩化的鹼性熱液區。⇒Earth's seafloor has alkaline vent fields formed by serpentinisation.
溺影海溝的熱液區。⇒The vent fields of the Drowned Trench.
地球的例子是「失落之城」熱液區：煙囪高 30–60 公尺，流體 pH 9–11。⇒The example on Earth is the Lost City vent field: chimneys 30–60 metres tall and fluids at pH 9–11.
氣候帶⇒Climate zones
寒帶、溫帶、亞熱帶、熱帶俱全。十七處測站的位置如下。⇒Boreal, temperate, subtropical and tropical zones are all present. The seventeen stations are located as follows.
ST.1 雪嚎稜線⇒ST.1 Snow-Howl Ridge
高緯山地⇒High-latitude mountains
ST.2 綠幕林冠⇒ST.2 Green-Veil Canopy
低緯迎風坡的雨林⇒Rainforest on low-latitude windward slopes
ST.3 紗潮淺灘⇒ST.3 Veiltide Shallows
開闊的潮汐海岸⇒Open tidal coast
ST.4 鯨骨丘陵⇒ST.4 Whale Bone Hill
溫帶抬升的海岸平原⇒Uplifted temperate coastal plain
ST.5 溺影海溝⇒ST.5 Drowned Trench
板塊邊界的深海⇒Deep sea on a plate boundary
ST.6 赤道低地林⇒ST.6 Equatorial Lowland Forest
赤道的沖積低地⇒Equatorial alluvial lowland
ST.7 霧岸沙漠⇒ST.7 Fogshore Desert
副熱帶大陸西岸⇒Subtropical west coast of a continent
ST.8 極冠冰原⇒ST.8 Polar Crown Icefield
極圈內的冰蓋邊緣⇒Edge of the ice sheet within the polar circle
ST.9 彩骨礁⇒ST.9 Painted-Bone Reef
熱帶的硬底淺海⇒Tropical shallow sea with a hard bottom
ST.10 霧瀑谷⇒ST.10 Mistfall Valley
低緯山地的雲霧帶⇒Cloud belt of low-latitude mountains
ST.11 熱泉臺地⇒ST.11 Hot Spring Terraces
火山活動區⇒Volcanically active area
ST.12 氫泉白林⇒ST.12 Hydrogen-Spring White Grove
蛇紋岩露出地表的谷地⇒Valley where serpentinite reaches the surface
ST.13 正時潮原⇒ST.13 Fixed-Hour Tideflat
寬平的泥質海岸⇒Broad, level muddy coast
ST.14 霜刺林⇒ST.14 Frostspine Forest
極圈外側的低地⇒Lowland just outside the polar circle
ST.15 褪青林⇒ST.15 Fading-Teal Forest
溫帶多雨的低山⇒Rainy low mountains of the temperate zone
ST.16 垂園冰棚⇒ST.16 Hanging-Garden Ice Shelf
冰蓋浮在海上的部分⇒The part of the ice sheet afloat on the sea
ST.17 響燈洞窟⇒ST.17 Sounding-Lamp Cavern
溫帶的石灰岩地下⇒Temperate limestone underground
氣候帶的分布。自轉軸傾角 20°、一日 26 標準時，大氣環流與地球同類。⇒The distribution of climate zones. With an axial tilt of 20° and a day of 26 standard hours, atmospheric circulation is of the same kind as Earth's.
測站的位置。⇒The locations of the stations.
地球的自轉軸傾角為 23.4°，一日 24 小時，氣候帶的種類相同。⇒Earth has an axial tilt of 23.4° and a day of 24 hours, and the same kinds of climate zone.
極光⇒Aurora
兩極常見，比地球頻繁。本星有磁場，強度與地球同級。⇒Common at both poles, and more frequent than on Earth. Glaumere has a magnetic field about as strong as Earth's.
基因庫裡 Boreal ssp. 有以極光命名的性狀：極光耐寒、極光熒耐寒、極光紋。⇒The gene library lists Boreal ssp. traits named after the aurora: aurora cold-hardiness, aurora-glow cold-hardiness and the aurora marking.
磁場，來自液態鐵核與自轉。⇒The magnetic field, from a liquid iron core and rotation.
極光的頻率。K 型矮星的磁活動比太陽強，本星離主星又較近。⇒The frequency of auroras. K dwarfs are more magnetically active than the Sun, and Glaumere orbits closer to its star.
地球的極光同樣集中在兩極附近。⇒Earth's auroras are likewise concentrated near the poles.
生命史⇒History of life
生命起源⇒Origin of life
約 41 億年前⇒About 4.1 billion years ago
登陸⇒Landfall
約 4.8 億年前⇒About 480 million years ago
大滅絕⇒Mass extinctions
2 次⇒2
生化基礎⇒Biochemical basis
以碳為骨架、水為溶劑。遺傳物質是線狀的聚合物，催化靠蛋白質類的分子，細胞膜由脂質類構成。⇒Life is built on carbon with water as the solvent. The genetic material is a linear polymer, catalysis relies on protein-like molecules, and cell membranes are made of lipids.
動植物為二倍體，以減數分裂產生配子，行有性生殖。瑟瓦蓬蓬的性狀因此依孟德爾遺傳，見 <a href="#ED-07-03">ED-07-03</a>。⇒Animals and plants are diploid, form gametes by meiosis and reproduce sexually. Traits in the Serval Puff therefore follow Mendelian inheritance; see <a href="#ED-07-03">ED-07-03</a>.
以碳與水為基礎。碳、氫、氧、氮是宇宙中最豐富的活性元素，地表溫度又在液態水的範圍內。⇒Carbon and water as the basis. Carbon, hydrogen, oxygen and nitrogen are the most abundant reactive elements in the universe, and surface temperatures lie within the range of liquid water.
遺傳物質、蛋白質與膜的種類，以及二倍體與有性生殖。生命是否必然走到這一套，無法論證。⇒The kinds of genetic material, protein and membrane, along with diploidy and sexual reproduction. Whether life must arrive at this set cannot be argued either way.
地球的生命使用同一套基礎。隕石裡找得到胺基酸，但不足以證明別處的生命會用同樣的分子。有性生殖在地球只起源過一次。⇒Life on Earth uses the same basis. Amino acids are found in meteorites, but that does not prove that life elsewhere would use the same molecules. Sexual reproduction arose only once on Earth.
分子的手性⇒Molecular handedness
胺基酸與糖的手性和地球生物相反：胺基酸為右旋型，糖為左旋型。⇒Amino acids and sugars have the opposite handedness to life on Earth: the amino acids are right-handed and the sugars left-handed.
本星與地球的病原體因此難以在對方的宿主體內增殖，瑟瓦蓬蓬與人類不會互相傳染。兩邊的食物也有大部分不能互相消化。⇒Pathogens from Glaumere and from Earth therefore struggle to multiply in each other's hosts, and Serval Puffs and humans do not infect one another. Most of the food on either side cannot be digested by the other.
地球生物的胺基酸幾乎都是左旋型，糖是右旋型，酵素只認得其中一種。⇒Almost all amino acids in Earth life are left-handed and the sugars right-handed, and enzymes recognise only one form.
本星的手性與地球相反。⇒Handedness on Glaumere is opposite to Earth's.
兩邊的病原體難以互相感染，食物大部分不能互相消化。⇒Pathogens rarely cross between the two sides, and most food cannot be digested by the other.
地球的生命為什麼選了這一邊，成因還沒有定論。相反的一邊在化學上同樣成立。⇒Why life on Earth took this side has not been settled. The opposite side works equally well chemically.
約 41 億年前。地點有兩種說法：海底的鹼性熱液區，或潮間帶乾濕交替的水池。⇒About 4.1 billion years ago. There are two proposals for the place: alkaline vent fields on the seafloor, or pools in the intertidal zone that dried and refilled in turn.
本星兩種環境都有：熱液區見 <a href="#ED-03-04">ED-03-04</a>；大潮與小潮相差 6 倍，潮間帶反覆乾濕，見 <a href="#ED-02-06">ED-02-06</a>。目前無法分辨。⇒Glaumere has both settings: for vent fields see <a href="#ED-03-04">ED-03-04</a>; spring and neap tides differ by a factor of 6, so the intertidal zone is wetted and dried repeatedly, see <a href="#ED-02-06">ED-02-06</a>. The two cannot be told apart at present.
鹼性熱液區會產生氫與甲烷；主星的紫外光足以推動起源所需的光化學。⇒Alkaline vent fields produce hydrogen and methane, and the star's ultraviolet light is enough to drive the photochemistry the origin requires.
起源的時間與地點。⇒The time and place of the origin.
兩種環境都是地球生命起源的候選。「失落之城」熱液區的流體 pH 9–11。在比 K5（4400 K）熱的恆星周圍，起源所需的紫外光化學速率足夠。⇒Both settings are candidates for the origin of life on Earth. Fluids in the Lost City vent field have a pH of 9–11. Around stars hotter than K5 (4400 K), the ultraviolet photochemistry needed for the origin runs fast enough.
胞器的來源⇒Origin of the organelles
細胞內有兩種胞器來自被吞入的細菌：呼吸胞器（約 19 億年前）與光合胞器（約 15 億年前）。兩者各帶自己的小型基因組。⇒Two organelles in the cell come from engulfed bacteria: the respiratory organelle (about 1.9 billion years ago) and the photosynthetic organelle (about 1.5 billion years ago). Each carries its own small genome.
胞器隨卵傳給子代，只由母親傳遞，由胞器基因組決定的性狀因此走母系遺傳。瑟瓦蓬蓬的發光也是母系遺傳，但來源是共生體，見 <a href="#ED-08-01">ED-08-01</a>。⇒Organelles pass to the young in the egg, from the mother only, so traits set by organelle genomes follow maternal inheritance. Bioluminescence in the Serval Puff is also maternally inherited, but its source is a symbiont; see <a href="#ED-08-01">ED-08-01</a>.
地球的呼吸胞器與光合胞器來自內共生。有論證指出，細胞沒有這類胞器就供不起大型基因組，複雜生命因此需要一次內共生。⇒Earth's respiratory and photosynthetic organelles come from endosymbiosis. It has been argued that a cell without them cannot power a large genome, so complex life needs one endosymbiosis.
本星同樣發生過兩次。⇒The same thing happened twice on Glaumere.
胞器由母親傳遞：卵大、精子小，胞器幾乎都來自卵。⇒Organelles are passed on by the mother: eggs are large and sperm small, so nearly all organelles come from the egg.
對應粒線體與葉綠體。地球的複雜細胞只起源過一次，別處是否也會發生沒有證據。胞器的母系遺傳在地球很普遍，但有例外。⇒They correspond to mitochondria and chloroplasts. Complex cells arose only once on Earth, and there is no evidence on whether it would happen elsewhere. Maternal inheritance of organelles is widespread on Earth, with exceptions.
年表⇒Chronology
距今⇒Time
事件⇒Event
46 億年前⇒4.6 billion years ago
主星與行星形成；巨大撞擊產生月亮⇒The star and planets form; a giant impact produces the moon
地球為 45.7⇒Earth: 4.57
44 億年前⇒4.4 billion years ago
海洋穩定存在⇒Stable oceans
41 億年前⇒4.1 billion years ago
地球在海洋穩定後數億年內出現生命⇒Life appeared on Earth within a few hundred million years of stable oceans
37 億年前⇒3.7 billion years ago
不產氧的光合細菌，利用紅光與近紅外光⇒Photosynthetic bacteria that release no oxygen, using red and near-infrared light
主星的光子在 727 nm 最多⇒The star's photons are most numerous at 727 nm
32 億年前⇒3.2 billion years ago
產氧光合作用；主要的捕光色素吸收橙紅光⇒Oxygen-producing photosynthesis; the main light-harvesting pigments absorb orange-red light
植被顏色的來源，見 <a href="#ED-06-04">ED-06-04</a>⇒Source of the vegetation's colour; see <a href="#ED-06-04">ED-06-04</a>
25–22 億年前⇒2.5–2.2 billion years ago
大氧化⇒Great Oxidation
地球約為 24⇒Earth: about 2.4
19 億年前⇒1.9 billion years ago
第一次內共生：呼吸胞器⇒First endosymbiosis: the respiratory organelle
見 <a href="#ED-04-04">ED-04-04</a>⇒See <a href="#ED-04-04">ED-04-04</a>
15 億年前⇒1.5 billion years ago
第二次內共生：光合胞器⇒Second endosymbiosis: the photosynthetic organelle
12 億年前⇒1.2 billion years ago
有性生殖固定下來⇒Sexual reproduction becomes fixed
9–7.5 億年前⇒900–750 million years ago
多細胞化，至少四條支系各自發生⇒Multicellularity arises separately in at least four lineages
地球的多細胞化也發生過多次⇒Multicellularity also arose several times on Earth
6.0 億年前⇒600 million years ago
動物輻射演化；六鰭類出現⇒Animals radiate; hexapterygians appear
六鰭類：有三對偶鰭的脊索類比動物⇒Hexapterygians: chordate-like animals with three pairs of fins
4.8 億年前⇒480 million years ago
光軸植物登陸⇒Axiphytes reach land
地球的陸生植物約為 4.7⇒Land plants on Earth: about 470 million
4.4 億年前⇒440 million years ago
節肢類比動物登陸⇒Arthropod analogues reach land
3.6 億年前⇒360 million years ago
六鰭類上岸，成為四足背翼類⇒Hexapterygians come ashore and become dorsal-winged tetrapods
兩對鰭變成腿，背側一對留作翼⇒Two pairs of fins become legs; the dorsal pair remains as wings
2.6 億年前⇒260 million years ago
第一次大滅絕⇒First mass extinction
見 <a href="#ED-04-06">ED-04-06</a>⇒See <a href="#ED-04-06">ED-04-06</a>
0.9 億年前⇒90 million years ago
第二次大滅絕⇒Second mass extinction
見 <a href="#ED-04-07">ED-04-07</a>⇒See <a href="#ED-04-07">ED-04-07</a>
0.9–0.3 億年前⇒90–30 million years ago
有絲被的恆溫背翼類輻射演化；瑟瓦蓬蓬的屬出現⇒Warm-blooded, filament-coated dorsal-winged tetrapods radiate; the genus of the Serval Puff appears
填補滅絕後的空位⇒They fill the gaps left by the extinction
80–30 萬年前⇒800,000–300,000 years ago
冰期循環把瑟瓦蓬蓬的祖先族群隔在寒帶、森林與海岸⇒Ice-age cycles isolate the Serval Puff's ancestral populations in boreal lands, forests and coasts
三個亞種的由來，見 <a href="#ED-07-08">ED-07-08</a>⇒Origin of the three subspecies; see <a href="#ED-07-08">ED-07-08</a>
數千年前⇒Several thousand years ago
巨肋獸在鯨骨丘陵擱淺；海岸抬升⇒Great-rib beasts strand at Whale Bone Hill; the coast is uplifted
見 <a href="#ED-05-05">ED-05-05</a>⇒See <a href="#ED-05-05">ED-05-05</a>
現在⇒Present
星盟探勘小隊抵達⇒The Star League survey team arrives
見 <a href="#ED-07-01">ED-07-01</a>⇒See <a href="#ED-07-01">ED-07-01</a>
年代為推定值，誤差未定。⇒Dates are inferred; their error margins are undetermined.
全表的年代與順序，依地球的紀錄排定。主星的年齡與太陽相近，見 <a href="#ED-01-01">ED-01-01</a>。⇒The dates and order of the whole table, set out after Earth's record. The star is about as old as the Sun; see <a href="#ED-01-01">ED-01-01</a>.
大氧化的快慢受火山氣體的成分影響，成因有多種假說。其餘的地球對應值列在說明欄。⇒The pace of the Great Oxidation depends on the make-up of volcanic gases, and there are several hypotheses for its cause. Earth's other values are given in the notes column.
約 2.6 億年前，大規模火山作用造成。板塊運動活躍，見 <a href="#ED-03-03">ED-03-03</a>。⇒About 260 million years ago, caused by large-scale volcanism. Plate tectonics are active; see <a href="#ED-03-03">ED-03-03</a>.
光軸植物的五個綱與四足背翼類都延續到現在。滅絕的種類未定。⇒The five classes of axiphytes and the dorsal-winged tetrapods all survive to the present. Which groups died out is undetermined.
大規模的火山噴發足以造成全球性的滅絕。⇒Large volcanic eruptions are enough to cause a global extinction.
發生的時間。⇒The time at which it happened.
地球二疊紀末的大滅絕與西伯利亞的大規模火山噴發同期。⇒Earth's end-Permian extinction coincided with the great eruptions in Siberia.
約 0.9 億年前，小行星撞擊造成。來源推定是本星與外側巨行星之間的小行星帶，見 <a href="#ED-02-07">ED-02-07</a>。⇒About 90 million years ago, caused by an asteroid impact. The source is inferred to be the asteroid belt between Glaumere and the outer giant planet; see <a href="#ED-02-07">ED-02-07</a>.
之後，有絲被的恆溫背翼類輻射演化，瑟瓦蓬蓬的屬在這段期間出現。⇒Warm-blooded, filament-coated dorsal-winged tetrapods then radiated, and the genus of the Serval Puff appeared in this period.
撞擊的時間與來源。⇒The time and source of the impact.
倖存的類群在滅絕後的空位上輻射演化。⇒Surviving groups radiated into the gaps left by the extinction.
地球白堊紀末有同類的撞擊事件，之後哺乳類與鳥類輻射演化。⇒Earth had an impact of the same kind at the end of the Cretaceous, after which mammals and birds radiated.
`;}
function langEdb05(){return`
生物地理區⇒Biogeographic regions
測站⇒Stations
ST.1 高山⇒ST.1 High mountain
雪嚎稜線⇒Snow-Howl Ridge
ST.2 雨林⇒ST.2 Rainforest
綠幕林冠⇒Green-Veil Canopy
ST.3 水域邊緣⇒ST.3 Water margin
立體世界地圖（預留）⇒3D world map (reserved)
全像沙盤式的立體地圖：可旋轉、拉近拉遠、點選棲息地查看。之後與棲息地系統互通。⇒A 3D map in the style of a holographic sand table: rotate it, zoom in and out, and select a habitat to view it. It will later link with the habitat system.
樣帶剖面圖⇒Transect profile
林冠⇒Canopy
大潮線⇒Spring tide line
ST.1 高山 雪嚎稜線⇒ST.1 Snow-Howl Ridge
ST.2 雨林 綠幕林冠⇒ST.2 Green-Veil Canopy
ST.3 水域邊緣 紗潮淺灘⇒ST.3 Veiltide Shallows
a_bowl 聚光盞⇒a_bowl Lightbowl
r_veil 垂燈樹⇒r_veil Lantern-veil tree
w_stilt 踩潮樹⇒w_stilt Tidewalker tree
w_joint 節潮筍⇒w_joint Tidejoint shoot
主星（偏橙）⇒Host star (orange-tinted)
樣帶剖面圖（手機）⇒Transect profile (mobile)
A ←——— 樣帶 A–A′（示意，未按比例）———→ A′⇒A ←——— Transect A–A′ (schematic, not to scale) ———→ A′
ST.1 ｜ 雪嚎稜線⇒ST.1 ｜ Snow-Howl Ridge
高山⇒High mountain
位置⇒Location
緯度帶⇒Latitude zone
高緯⇒High latitude
潮型⇒Tide type
無⇒None
地質背景⇒Geological setting
山地⇒Mountains
環境因子⇒Environmental factors
流動（水流／風）⇒Flow (current / wind)
食物豐度⇒Food abundance
重力⇒Gravity
輻射⇒Radiation
選汰壓力（0–1）⇒Selective pressure (0–1)
冷⇒Cold
暗⇒Dark
風⇒Wind
潮⇒Tide
貧瘠⇒Scarcity
代表植物⇒Representative plants
聚光盞<small>a_bowl</small>⇒Lightbowl<small>a_bowl</small>
對應亞種⇒Subspecies
ST.2 ｜ 綠幕林冠⇒ST.2 ｜ Green-Veil Canopy
雨林⇒Rainforest
低緯⇒Low latitude
迎風坡⇒Windward slope
垂燈樹<small>r_veil</small>⇒Lantern-veil tree<small>r_veil</small>
ST.3 ｜ 紗潮淺灘⇒ST.3 ｜ Veiltide Shallows
水域邊緣⇒Water margin
未定⇒Undetermined
主星潮為主，大潮為小潮的 6 倍⇒Mainly the stellar tide; springs are 6 times neaps
開闊的海岸⇒Open coast
節潮筍<small>w_joint</small>⇒Tidejoint shoot<small>w_joint</small>
踩潮樹<small>w_stilt</small>⇒Tidewalker tree<small>w_stilt</small>
ST.4 ｜ 鯨骨丘陵 ｜ 已登錄的棲息地⇒ST.4 ｜ Whale Bone Hill ｜ Registered habitat
草原⇒Grassland
位置 <span class="draft">草案</span>⇒Location <span class="draft">Draft</span>
溫帶⇒Temperate
抬升的海岸平原⇒Uplifted coastal plain
日照⇒Daylight
異常度⇒Anomaly index
伏風絲<small>b_grass</small>⇒Windbow grass<small>b_grass</small>
攀肋藤<small>b_vine</small>⇒Ribclimber vine<small>b_vine</small>
備註⇒Notes
Whale Bone Hill ｜ 異常度為晝夜平均，見 <a href="#ED-09-05">ED-09-05</a>⇒Whale Bone Hill ｜ The anomaly index is a day-and-night average, see <a href="#ED-09-05">ED-09-05</a>
ST.5 ｜ 溺影海溝 ｜ 已登錄的棲息地⇒ST.5 ｜ Drowned Trench ｜ Registered habitat
深淵⇒Abyss
板塊邊界的海溝⇒Trench on a plate boundary
0 小時⇒0 hours
溺紗帶<small>t_veil</small>⇒Drowned-gauze ribbon<small>t_veil</small>
釣燈<small>t_lure</small>⇒Lure lamp<small>t_lure</small>
Drowned Trench ｜ 能量來自熱液，見 <a href="#ED-05-07">ED-05-07</a>⇒Drowned Trench ｜ Powered by hydrothermal vents; see <a href="#ED-05-07">ED-05-07</a>
ST.6 ｜ 赤道低地林⇒ST.6 ｜ Equatorial Lowland Forest
熱帶森林⇒Tropical forest
Equatorial Lowland Forest（暫定英文名）⇒Equatorial Lowland Forest (provisional name)
赤道，緯度 0–10°⇒Equator, latitude 0–10°
沖積平原⇒Alluvial plain
突冠樹<small>Crownbreaker tree</small>⇒Crownbreaker tree
光照 0.3 是林下的數值，樹冠頂層約 0.9⇒Light 0.3 is the understorey value; the top of the canopy is at about 0.9
ST.7 ｜ 霧岸沙漠⇒ST.7 ｜ Fogshore Desert
沙漠⇒Desert
Fogshore Desert（暫定英文名）⇒Fogshore Desert (provisional name)
副熱帶，緯度約 25°⇒Subtropical, latitude about 25°
大陸西岸的沙丘⇒Dunes on the west coast of a continent
窗節<small>Windowed joint</small>⇒Windowed joint
霧絲<small>Fogcomb</small>⇒Fogcomb
沒有記錄⇒No record
日夜溫約 8–42 °C。乾旱沒有列入選汰壓力⇒About 8–42 °C between night and day. Drought is not counted as a selective pressure
ST.8 ｜ 極冠冰原⇒ST.8 ｜ Polar Crown Icefield
冰原⇒Icefield
Polar Crown Icefield（暫定英文名）⇒Polar Crown Icefield (provisional name)
極圈內，緯度 75° 以上⇒Within the polar circle, latitude 75° and above
主星潮，經冰下傳入⇒Stellar tide, arriving under the ice
冰蓋伸入海面的邊緣⇒Edge of the ice sheet where it reaches the sea
絲旌草<small>Silk-pennant grass</small>⇒Silk-pennant grass
冰燈壺<small>Ice-lantern urn</small>⇒Ice-lantern urn
Boreal ssp.，只到冰緣⇒Boreal ssp., as far as the ice edge only
夏季約 −6 °C、冬季約 −35 °C。日照為年平均，夏至 26 小時、冬至 0 小時⇒About −6 °C in summer and −35 °C in winter. Daylight is the yearly mean: 26 hours at the summer solstice, 0 hours at the winter solstice
ST.9 ｜ 彩骨礁⇒ST.9 ｜ Painted-Bone Reef
礁⇒Reef
Painted-Bone Reef（暫定英文名）⇒Painted-Bone Reef (provisional name)
熱帶⇒Tropical
主星潮為主，流向固定⇒Mainly the stellar tide, with a constant direction of flow
紗潮淺灘外側的硬底，深 0–30 公尺⇒Hard bottom outside the Veiltide Shallows, 0–30 metres deep
叉骨藻<small>Forkbone weed</small>⇒Forkbone weed
珠簾<small>Bead-curtain ribbon</small>⇒Bead-curtain ribbon
Tidal Veil ssp.，推定到此進食⇒Tidal Veil ssp., inferred to feed here
造礁的是動物，見 <a href="#ED-07-13">ED-07-13</a>⇒The reef is built by animals; see <a href="#ED-07-13">ED-07-13</a>
ST.10 ｜ 霧瀑谷⇒ST.10 ｜ Mistfall Valley
溪瀑⇒Streams and falls
Mistfall Valley（暫定英文名）⇒Mistfall Valley (provisional name)
低緯山地⇒Low-latitude mountains
急流切出的窄谷⇒Narrow valley cut by fast water
瀑簾<small>Cascade veil</small>⇒Cascade veil
Tidal Veil ssp.；Verdant ssp. 可能出現⇒Tidal Veil ssp.; Verdant ssp. may occur
急流的壓力記在「潮」一欄⇒The pressure of fast water is entered under “Tide”
ST.11 ｜ 熱泉臺地⇒ST.11 ｜ Hot Spring Terraces
熱泉⇒Hot springs
Hot Spring Terraces（暫定英文名）⇒Hot Spring Terraces (provisional name)
火山活動區的石灰華臺階⇒Travertine terraces in a volcanically active area
泉緣星<small>Springrim star</small>⇒Springrim star
溫度為氣溫，水溫 25–80 °C。高溫沒有列入選汰壓力⇒Temperature is that of the air; the water is 25–80 °C. Heat is not counted as a selective pressure
ST.12 ｜ 氫泉白林⇒ST.12 ｜ Hydrogen-Spring White Grove
鹼性泉⇒Alkaline springs
Hydrogen-Spring White Grove（暫定英文名）⇒Hydrogen-Spring White Grove (provisional name)
露出地表的蛇紋岩⇒Serpentinite exposed at the surface
白枝<small>Whitebranch</small>⇒Whitebranch
泉盞<small>Spring chalice</small>⇒Spring chalice
能量來自泉水中的氫。鹼性沒有列入環境因子⇒Powered by hydrogen in the spring water. Alkalinity is not counted as an environmental factor
ST.13 ｜ 正時潮原⇒ST.13 ｜ Fixed-Hour Tideflat
潮灘⇒Tideflat
Fixed-Hour Tideflat（暫定英文名）⇒Fixed-Hour Tideflat (provisional name)
主星潮為主，每天在正午與午夜前後退潮⇒Mainly the stellar tide; low water comes around noon and midnight every day
寬平的泥灘⇒Broad, level mudflat
午盞<small>Noon cup</small>⇒Noon cup
夜珠<small>Night bead</small>⇒Night bead
Tidal Veil ssp.，推定可到⇒Tidal Veil ssp., inferred to reach here
地球沒有相同的生態系⇒Earth has no ecosystem like it
ST.14 ｜ 霜刺林⇒ST.14 ｜ Frostspine Forest
寒帶森林⇒Boreal forest
Frostspine Forest（暫定英文名）⇒Frostspine Forest (provisional name)
寒帶，極圈外側⇒Boreal zone, just outside the polar circle
平緩的低地⇒Gentle lowland
9 小時⇒9 hours
刺葉樹<small>Spineleaf tree</small>⇒Spineleaf tree
日照 9 小時是冬半年的數值⇒Daylight of 9 hours is the value for the winter half of the year
ST.15 ｜ 褪青林⇒ST.15 ｜ Fading-Teal Forest
溫帶森林⇒Temperate forest
Fading-Teal Forest（暫定英文名）⇒Fading-Teal Forest (provisional name)
多雨的低山⇒Rainy low mountains
12 小時⇒12 hours
換葉樹<small>Turnleaf tree</small>⇒Turnleaf tree
Verdant ssp.；可能是指名亞種的原分布區⇒Verdant ssp.; possibly the original range of the nominate subspecies
光照 0.4 是林下的數值⇒Light 0.4 is the understorey value
ST.16 ｜ 垂園冰棚⇒ST.16 ｜ Hanging-Garden Ice Shelf
冰棚⇒Ice shelf
Hanging-Garden Ice Shelf（暫定英文名）⇒Hanging-Garden Ice Shelf (provisional name)
極區海域⇒Polar sea
主星潮，推動冰下的水流⇒Stellar tide, driving the currents under the ice
20 小時⇒20 hours
代表動物⇒Representative animals
冰垂類<small>Ice pendants</small>⇒Ice pendants
Boreal ssp.，只在冰面上⇒Boreal ssp., on top of the ice only
溫度為冰下的水溫。日照 20 小時是夏季的數值⇒Temperature is that of the water under the ice. Daylight of 20 hours is the summer value
ST.17 ｜ 響燈洞窟⇒ST.17 ｜ Sounding-Lamp Cavern
洞窟⇒Cavern
Sounding-Lamp Cavern（暫定英文名）⇒Sounding-Lamp Cavern (provisional name)
石灰岩地下，有地下河⇒Limestone underground, with a subterranean river
響燈<small>Sounding lamp</small>⇒Sounding lamp
光照 0.1 來自洞口的散射光與光囊⇒Light 0.1 comes from light scattered in at the entrance and from lumen sacs
棲息地參數表（動態，預留）⇒Habitat parameter table (live, reserved)
由棲息地系統帶入的參數放這裡，欄與列跟著資料增減。⇒Parameters from the habitat system will go here; the rows and columns will follow the data.
參數⇒Parameter
ST.4 草原⇒ST.4 Grassland
ST.5 深淵⇒ST.5 Abyss
場景 ｜ ST.6 赤道低地林⇒Scene ｜ ST.6 Equatorial Lowland Forest
場景 ｜ ST.7 霧岸沙漠⇒Scene ｜ ST.7 Fogshore Desert
場景 ｜ ST.8 極冠冰原⇒Scene ｜ ST.8 Polar Crown Icefield
場景 ｜ ST.9 彩骨礁⇒Scene ｜ ST.9 Painted-Bone Reef
場景 ｜ ST.10 霧瀑谷⇒Scene ｜ ST.10 Mistfall Valley
場景 ｜ ST.11 熱泉臺地⇒Scene ｜ ST.11 Hot Spring Terraces
場景 ｜ ST.12 氫泉白林⇒Scene ｜ ST.12 Hydrogen-Spring White Grove
場景 ｜ ST.13 正時潮原⇒Scene ｜ ST.13 Fixed-Hour Tideflat
場景 ｜ ST.14 霜刺林⇒Scene ｜ ST.14 Frostspine Forest
場景 ｜ ST.15 褪青林⇒Scene ｜ ST.15 Fading-Teal Forest
場景 ｜ ST.16 垂園冰棚⇒Scene ｜ ST.16 Hanging-Garden Ice Shelf
場景 ｜ ST.17 響燈洞窟⇒Scene ｜ ST.17 Sounding-Lamp Cavern
高緯的山地，位在雪線以上，低溫、強風。⇒High-latitude mountains above the snow line, cold and windy.
溫度 2 °C、流動 0.7，植株多貼地生長。光照 0.9 加上輻射 0.3，照進組織的光超過低溫下所能利用的量，表面的厚蠟被與反光組織把多餘的光反射掉，也減少散熱。食物豐度只有 0.3，儲存器官普遍膨大。⇒At 2 °C and a flow of 0.7, most plants grow close to the ground. Light of 0.9 plus radiation of 0.3 sends more light into the tissues than they can use at low temperature; a thick wax coat and reflective tissue on the surface throw the excess back and also cut heat loss. Food abundance is only 0.3, and storage organs are generally swollen.
代表種為聚光盞（<a href="#ED-06-12">ED-06-12</a>）。Boreal ssp. 的分布推定與本區重疊。⇒The representative species is the lightbowl (<a href="#ED-06-12">ED-06-12</a>). The range of Boreal ssp. is inferred to overlap this region.
植株的形態由環境因子推得。⇒Plant form, derived from the environmental factors.
測站的位置與環境因子。⇒The location of the station and its environmental factors.
地球的高山植物同樣多貼地生長，表面有蠟被或密毛。⇒Alpine plants on Earth likewise mostly grow close to the ground, with a wax coat or dense hairs.
高濕、林下昏暗、冷光體密度高。⇒High humidity, a dim understorey and a high density of cold-light symbionts.
光照 0.4，日光多在林冠層被截去，林下植物的捕光色素加濃，葉色由藍綠加深到靛黑。食物豐度 0.9、流動 0.1，喬木得以長高。夜間，林下可見冷光體的藍綠色冷光。⇒Light is 0.4. Most daylight is intercepted by the canopy, so understorey plants carry more light-harvesting pigment and their leaves deepen from blue-green to indigo-black. Food abundance of 0.9 and a flow of 0.1 let trees grow tall. At night the blue-green cold light of the symbionts can be seen in the understorey.
代表種為垂燈樹（<a href="#ED-06-10">ED-06-10</a>）。Verdant ssp. 分布於熱帶到溫帶的山區與森林，對應的測站是本區與赤道低地林（<a href="#ED-05-08">ED-05-08</a>）。⇒The representative species is the lantern-veil tree (<a href="#ED-06-10">ED-06-10</a>). Verdant ssp. ranges over mountains and forests from the tropical to the temperate zone; the matching stations are this region and the Equatorial Lowland Forest (<a href="#ED-05-08">ED-05-08</a>).
葉色、樹高與林下的發光由環境因子推得。⇒Leaf colour, tree height and the understorey glow, derived from the environmental factors.
地球雨林的林下植物同樣把捕光色素加濃，以利用微弱的光。⇒Understorey plants in Earth's rainforests likewise concentrate their light-harvesting pigments to use weak light.
潮間帶到高山湖泊與溪瀑。主星潮比月潮強，大潮是小潮的 6 倍，每 7 個本地日一輪：大潮時潮間帶很寬，小潮時海面幾乎不動，見 <a href="#ED-02-06">ED-02-06</a>。⇒From the intertidal zone to mountain lakes, streams and falls. The stellar tide is stronger than the lunar tide, and springs are 6 times neaps, cycling every 7 local days: at springs the intertidal zone is very wide, at neaps the sea hardly moves; see <a href="#ED-02-06">ED-02-06</a>.
潮間帶的植物要承受反覆淹沒、底泥缺氧與鹽分。支柱根、朝天的吸氣軸、能脫落的儲鹽節都見於本區。鹽度尚未列入環境因子，本條只作定性描述。⇒Intertidal plants must withstand repeated flooding, oxygen-poor mud and salt. Prop roots, upward-pointing breathing axes and salt-storing joints that can be shed are all found here. Salinity is not yet an environmental factor, so this entry describes it only qualitatively.
代表種為節潮筍（<a href="#ED-06-11">ED-06-11</a>）與踩潮樹（<a href="#ED-06-13">ED-06-13</a>）。Tidal Veil ssp. 的分布推定與本區重疊。⇒The representative species are the tidejoint shoot (<a href="#ED-06-11">ED-06-11</a>) and the tidewalker tree (<a href="#ED-06-13">ED-06-13</a>). The range of Tidal Veil ssp. is inferred to overlap this region.
支柱根與吸氣根是植物適應缺氧底泥的構造。⇒Prop roots and breathing roots are structures by which plants adapt to oxygen-poor mud.
潮間帶的寬度與節律，由主星潮和月潮推得。⇒The width and rhythm of the intertidal zone, derived from the stellar and lunar tides.
對應地球的紅樹林。地球的大潮約為小潮的 2.7 倍。⇒It corresponds to Earth's mangroves. Spring tides on Earth are about 2.7 times neap tides.
與「棲息地」分頁的對應⇒How this relates to the “Habitats” tab
本章是自然分布區；商店販售的「棲息地」是養殖艙環境，兩者不同。⇒This chapter covers natural ranges. The “Habitats” sold in the shop are pod environments; the two are different things.
ST.4 與 ST.5 的環境因子取自「棲息地」分頁已登錄的鯨骨丘陵與溺影海溝。ST.1 至 ST.3 採用該類型的代表值，沒有對應的單一登錄棲息地。ST.6 至 ST.13 的環境因子是設定值，尚未登錄為棲息地。ST.14 至 ST.17 的環境因子取自棲息地系統的資料，名稱為本章暫定。⇒The environmental factors of ST.4 and ST.5 are those of Whale Bone Hill and the Drowned Trench as registered in the “Habitats” tab. ST.1 to ST.3 use values typical of their type and have no single registered habitat behind them. The factors for ST.6 to ST.13 are set values not yet registered as habitats. Those for ST.14 to ST.17 come from the habitat system; the names are provisional to this chapter.
多風的緩丘，沒有樹；成排的巨大肋骨露出地面，丘間有青綠色的水窪。日照 13 小時，入夜有霧與星。⇒Gentle, windy hills without trees. Rows of giant ribs stand out of the ground, with teal pools between the hills. Daylight lasts 13 hours; fog and stars come at nightfall.
肋骨高約 5 公尺，是丘陵上最高的物體；水窪邊另有一列脊椎骨，部分沉在水裡。流動 0.7，植物多在膝蓋以下，只有攀附在骨上的種類能把光囊送到高處。⇒The ribs are about 5 metres tall, the highest objects on the hills. A line of vertebrae lies beside the pools, partly under water. With a flow of 0.7, most plants stay below knee height; only those climbing the bones can lift their lumen sacs high.
骸骨推定屬於海生的六鰭類（暫稱巨肋獸）。數千年前在大潮時擱淺，小潮時回不到海裡，之後海岸抬升成為丘陵；水窪是殘留的潟湖。見 <a href="#ED-04-05">ED-04-05</a> 與 <a href="#ED-09-05">ED-09-05</a>。⇒The bones are inferred to belong to marine hexapterygians (provisionally, great-rib beasts). Several thousand years ago they stranded at spring tide and could not return to the sea at neaps; the coast then rose to become hills. The pools are what remains of a lagoon. See <a href="#ED-04-05">ED-04-05</a> and <a href="#ED-09-05">ED-09-05</a>.
異常度 0.1，是背景的異常在洞口的光照不到、空氣幾乎不動的深處積存的結果，見 <a href="#ED-09-09">ED-09-09</a>。⇒The anomaly index of 0.1 is background anomaly that has built up in the deep part, beyond the light from the entrance, where the air hardly moves; see <a href="#ED-09-09">ED-09-09</a>.
異常度平均 1.5，來自埋藏過的骸骨，見 <a href="#ED-09-05">ED-09-05</a>。⇒The anomaly index averages 1.5 and comes from the once-buried bones; see <a href="#ED-09-05">ED-09-05</a>.
地球有海獸反覆集體擱淺、骨骼埋在近海地層的例子。⇒Earth has cases of marine mammals stranding in groups again and again, with their bones buried in nearshore sediments.
擱淺的經過與海岸抬升。肋骨直立排成兩排是牽強處，擱淺的骨架通常會散開。⇒The course of the stranding and the uplift of the coast. The ribs standing upright in two rows are the strained part; stranded skeletons usually fall apart.
肋骨的高度與擱淺的年代。⇒The height of the ribs and the date of the stranding.
智利阿塔卡馬的「鯨魚山」埋有四十多具鯨與其他海獸的骨骼，成因是反覆擱淺在有沙洲保護的潮上帶平地。⇒Cerro Ballena (“whale hill”) in Chile's Atacama holds the bones of more than forty whales and other marine mammals, the result of repeated strandings on a supratidal flat sheltered by sandbars.
沒有日光的海溝底：冷、幾乎沒有水流、食物極少。光來自生物和一座碎裂發光的穹狀殼（裂殼穹，暫名）。⇒A trench floor without daylight: cold, with hardly any current and very little food. Light comes from living things and from a cracked, glowing, dome-like shell (the shattered dome, provisional name).
水流 0.15，長帶狀的植物不受拉扯，靠浮力直立成林。光照 0.02，植株不留捕光色素，由白到淡藍。食物豐度 0.12，底棲種類以大型儲體度過缺少養分的時期。⇒With a current of 0.15, long ribbon-like plants are not pulled about and stand as a forest by buoyancy. At a light of 0.02 the plants keep no light-harvesting pigment and are white to pale blue. Food abundance is 0.12, and bottom-dwelling species get through lean periods with large storage bodies.
生態系的能量來自熱液，不靠日光，見 <a href="#ED-05-07">ED-05-07</a>。成群的白色魚影推定是海生的六鰭類。⇒The ecosystem is powered by hydrothermal vents, not daylight; see <a href="#ED-05-07">ED-05-07</a>. The shoals of white fish-like shapes are inferred to be marine hexapterygians.
不靠日光的深海生態系存在。⇒Deep-sea ecosystems independent of daylight exist.
植株的顏色與形態由環境因子推得。⇒The colour and form of the plants, derived from the environmental factors.
海溝的環境因子與海生六鰭類。⇒The trench's environmental factors and the marine hexapterygians.
地球的深海熱液區有完全不靠日光的生態系。⇒Deep-sea vent fields on Earth have ecosystems entirely independent of daylight.
熱液區與裂殼穹⇒Vent fields and the shattered dome
溺影海溝的溝壁有蛇紋岩化的鹼性熱液區（<a href="#ED-03-04">ED-03-04</a>），滲出氫與甲烷。光軸植物體內的化能菌以此為能源，供應宿主養分（<a href="#ED-08-02">ED-08-02</a>）。水中上升的氣泡是熱液區釋出的氣體。⇒The walls of the Drowned Trench hold alkaline vent fields formed by serpentinisation (<a href="#ED-03-04">ED-03-04</a>), which seep hydrogen and methane. Chemosynthetic bacteria inside the axiphytes use these as an energy source and feed their hosts (<a href="#ED-08-02">ED-08-02</a>). The bubbles rising through the water are gas released by the vents.
影扇（<a href="#ED-06-16">ED-06-16</a>）的圓片是接觸熱液流體的表面。沉壺（<a href="#ED-06-18">ED-06-18</a>）的大型儲體用來應付滲出量的起伏。⇒The discs of the shadow fan (<a href="#ED-06-16">ED-06-16</a>) are surfaces for contact with vent fluid. The large storage body of the sunken urn (<a href="#ED-06-18">ED-06-18</a>) copes with the ups and downs of the seepage.
裂殼穹推定是熱液沉積的碳酸鹽丘：白色、多孔、會崩裂。裂縫裡長著發光的菌膜，光由此透出。穹的亮度超過菌膜所能發出的光，超出的部分沒有常規解釋。⇒The shattered dome is inferred to be a carbonate mound laid down by the vents: white, porous and prone to cracking. Glowing bacterial films grow in the cracks, and the light comes through there. The dome is brighter than the films can account for, and the excess has no conventional explanation.
地球的蛇紋岩化熱液區會產生氫與甲烷，並堆出白色的碳酸鹽構造。⇒Serpentinising vent fields on Earth produce hydrogen and methane and build white carbonate structures.
海溝的能量來源、裂殼穹的成因與發光的菌膜。穹的外形像薄殼，不像煙囪，是牽強處。⇒The trench's energy source, the origin of the shattered dome and the glowing bacterial films. The dome looks like a thin shell rather than a chimney, which is the strained part.
裂殼穹超出菌膜亮度的部分。⇒The part of the shattered dome's brightness beyond what the bacterial films give.
對應「失落之城」熱液區，煙囪高 30–60 公尺。熱液口本身有微弱的光，有一種綠硫菌只靠這種光行光合作用；裂殼穹的亮度遠高於地球的任何熱液口。⇒It corresponds to the Lost City vent field, whose chimneys are 30–60 metres tall. Vents themselves give off a faint light, and one green sulfur bacterium photosynthesises by that light alone; the shattered dome is far brighter than any vent on Earth.
赤道兩側的沖積低地。全年日照都是 13 小時，沒有冷季，樹冠連成一片，鋪到地平線。清晨的霧積在河道與低處。⇒Alluvial lowland on both sides of the equator. Daylight is 13 hours all year, there is no cold season, and the unbroken canopy stretches to the horizon. In the early morning, fog gathers in river courses and hollows.
同一片林子有兩套顏色。樹冠頂層光照約 0.9，小葉有蠟被，呈淡水青色；往下光照降到 0.3，捕光色素加濃，葉色加深到靛黑。葉子吸走大部分可見光，照到地面的光以遠紅光為主。林地鋪著一層近黑色的薄膜（墨膜，暫名），推定靠遠紅光行光合作用。⇒One forest has two sets of colours. At the top of the canopy light is about 0.9, and the small wax-coated leaves are pale teal. Further down light falls to 0.3, pigment becomes denser and the leaves deepen to indigo-black. Leaves take up most of the visible light, so what reaches the ground is mainly far-red. The forest floor carries a nearly black film (the ink film, provisional name), inferred to photosynthesise with far-red light.
代表種為突冠樹（<a href="#ED-06-24">ED-06-24</a>），高出樹冠，枝端捲曲。與綠幕林冠（<a href="#ED-05-02">ED-05-02</a>）的差別在地形：那裡是多雨的迎風坡，這裡是平坦的低地。落葉由絲菌類比分解。⇒The representative species is the crownbreaker tree (<a href="#ED-06-24">ED-06-24</a>), which rises above the canopy with curled branch tips. The difference from the Green-Veil Canopy (<a href="#ED-05-02">ED-05-02</a>) is the terrain: rainy windward slopes there, flat lowland here. Fungal analogues break down the fallen leaves.
Verdant ssp. 的分布包含本區。26 °C 是牠適溫 8–26 °C 的上限，推定多在清晨與夜間活動。樹冠上空有成對的滑翔動物，見 <a href="#ED-07-12">ED-07-12</a>。⇒The range of Verdant ssp. includes this region. Its comfortable range is 8–26 °C, so 26 °C is the upper limit, and it is inferred to be active mainly in the early morning and at night. Pairs of gliding animals are seen above the canopy; see <a href="#ED-07-12">ED-07-12</a>.
樹冠濾過的光偏遠紅。地球有些藍綠菌能利用波長超過 700 奈米的光。⇒Light filtered through a canopy leans far-red. Some cyanobacteria on Earth can use light beyond 700 nanometres.
樹冠的兩套顏色與墨膜。墨膜的能量很少，不足以支撐另一個生態系。⇒The canopy's two sets of colours and the ink film. The film captures very little energy, not enough to support a separate ecosystem.
對應亞馬遜的低地雨林。⇒It corresponds to the lowland rainforest of the Amazon.
副熱帶大陸西岸。下沉的空氣乾燥，全年少雨；岸外有冷水湧升，入夜後霧由海上漫進沙丘之間。霧是主要的水源。⇒The subtropical west coast of a continent. Sinking air is dry and rain is scarce all year; cold water wells up offshore, and after nightfall fog drifts in from the sea between the dunes. Fog is the main source of water.
沙含鐵質，呈赭紅色。沙丘的緩坡朝海、陡坡背海，沙紋的谷裡積著紫黑色的重礦物。丘間低地覆著龜裂的深水青色結皮，由殼衣組成（<a href="#ED-08-04">ED-08-04</a>），平時乾縮，霧到了才吸水轉亮。⇒The sand contains iron and is ochre-red. The dunes' gentle slopes face the sea and their steep slopes face inland, and dark purple heavy minerals collect in the troughs of the ripples. The flats between the dunes are covered by a cracked, deep-teal crust made up of crust lichen analogues (<a href="#ED-08-04">ED-08-04</a>). It is usually dry and shrunken, and takes up water and brightens only when fog arrives.
植物靠兩種辦法取水。窗節（<a href="#ED-06-25">ED-06-25</a>）把水存在節裡，大半株埋在沙下；霧絲（<a href="#ED-06-26">ED-06-26</a>）成排橫在風口，用長絲攔下霧滴。光囊只在有霧的夜裡亮，這時濕度夠，孢子才活得下來。⇒Plants obtain water in two ways. The windowed joint (<a href="#ED-06-25">ED-06-25</a>) stores it in its joints, with most of the plant buried in sand. The fogcomb (<a href="#ED-06-26">ED-06-26</a>) stands in rows across the wind and catches fog droplets on long filaments. Lumen sacs light only on foggy nights, when the air is humid enough for spores to survive.
瑟瓦蓬蓬在本區沒有記錄。⇒There is no record of the Serval Puff in this region.
地球的副熱帶大陸西岸有靠霧維持的沙漠；乾旱地的表面有藍綠菌、地衣與苔構成的結皮。⇒Subtropical west coasts on Earth have deserts sustained by fog, and drylands carry surface crusts of cyanobacteria, lichens and mosses.
結皮的顏色，以及植物的取水方式。⇒The colour of the crust and the ways the plants obtain water.
對應納米比沙漠，當地有一種甲蟲在沙丘頂上攔霧取水。這類地表結皮估計約占地球陸地的 12%。⇒It corresponds to the Namib Desert, where a beetle collects water from fog on dune crests. Surface crusts of this kind are estimated to cover about 12% of Earth's land.
極圈內的冰蓋，測站設在冰蓋伸入海面的邊緣，附近有露出冰面的黑色岩柱。冬季約有 44 個本地日，主星整天不露出地平線；夏季則整天不落。極夜裡的光來自極光（<a href="#ED-03-06">ED-03-06</a>）與生物。⇒An ice sheet within the polar circle. The station stands at its edge, where it reaches the sea, near black rock pillars that rise through the ice. For about 44 local days in winter the star never rises above the horizon; in summer it never sets. Light during polar night comes from auroras (<a href="#ED-03-06">ED-03-06</a>) and from living things.
大潮時，海水每天在同一時刻從冰的裂縫湧上來，濺在洞口結冰，一年年堆成潮井丘（暫名），沿裂縫排列。海水帶來冰面上少有的養分，植物因此圍著潮井生長。⇒At spring tide, seawater wells up through cracks in the ice at the same hour each day, splashes and freezes around the openings, and year by year builds tide-well mounds (provisional name) in lines along the cracks. The seawater brings nutrients that are scarce on the ice, so plants grow around the tide wells.
夏季的冰面有藻類，以紫褐色的色素遮擋強光，在融水上形成條帶。這是遮光的色素，不是捕光的色素。深色的塵粒吸熱，在冰面融出小圓洞，洞裡有自己的微生物群落。冬季，這些生物停止活動，植物靠夏季的儲備度過。代表種為冰燈壺（<a href="#ED-06-28">ED-06-28</a>）與絲旌草（<a href="#ED-06-27">ED-06-27</a>）。⇒In summer the ice surface carries algae that block strong light with a purple-brown pigment and form bands on the meltwater. This pigment is for shading, not for harvesting light. Dark dust absorbs heat and melts small round holes in the ice, each with its own microbial community. In winter these organisms shut down, and the plants live on reserves from the summer. The representative species are the ice-lantern urn (<a href="#ED-06-28">ED-06-28</a>) and silk-pennant grass (<a href="#ED-06-27">ED-06-27</a>).
Boreal ssp. 的適溫為 −15 到 5 °C，推定只到冰緣，不進入冰蓋內部。⇒Boreal ssp. is comfortable at −15 to 5 °C and is inferred to reach only the ice edge, not the interior of the ice sheet.
冰面藻的深色色素使冰變暗；塵粒融出的小洞裡有微生物。恆星越紅，冰雪吸收的光越多，冰越難維持。⇒The dark pigment of ice-surface algae darkens the ice, and microbes live in the small holes melted by dust. The redder the star, the more of its light ice and snow absorb, and the harder it is for ice to persist.
極夜的日數，由傾角與緯度算得。潮井丘由主星潮的固定時刻推得，地球沒有相同的地形。⇒The number of days of polar night, calculated from the tilt and the latitude. The tide-well mounds are derived from the fixed hour of the stellar tide; Earth has no landform like them.
對應格陵蘭與南極的冰蓋邊緣。冰與恆星顏色的研究以更紅的 M 型星為主，套用到 K2 型星時效果較小。⇒It corresponds to the edges of the ice sheets of Greenland and Antarctica. Research on ice and star colour deals mainly with redder M-type stars; applied to a K2 star the effect is smaller.
紗潮淺灘外側的硬底淺海，深 0–30 公尺。礁由固著的群體動物造成（造礁類，<a href="#ED-07-13">ED-07-13</a>），不是植物。主星潮每天在同一時刻漲退，水流的方向固定，礁順著水流長成平行的牆，牆間是沖刷出來的潮溝；兩道牆在高處相連，成為潮拱。⇒A shallow sea with a hard bottom outside the Veiltide Shallows, 0–30 metres deep. The reef is made by sessile colonial animals (reef builders, <a href="#ED-07-13">ED-07-13</a>), not plants. The stellar tide rises and falls at the same hour each day, so the direction of flow is constant and the reef grows with it into parallel walls, with scoured tidal channels between them. Where two walls join at the top they form a tide arch.
礁有四種顏色來源。組織裡的光合共生體呈水青色。造礁類自製的色素蛋白有粉、紫、藍、黃，淺處光強，顏色最濃。紅光在水裡很快被吸收，深處的光合生物改用吸收綠光的色素，呈酒紅到紫。入夜後，有冷光體的種類發出藍綠光。同一塊礁在白天、深處與夜裡是三種配色。⇒The reef's colours come from four sources. Photosymbionts in the tissue are teal. Pigment proteins made by the reef builders are pink, purple, blue and yellow, and are strongest in the brightly lit shallows. Water soon absorbs red light, so photosynthetic life at depth switches to pigments that absorb green and looks wine-red to purple. After nightfall, species with cold-light symbionts give off blue-green light. The same piece of reef has three colour schemes: by day, at depth and at night.
造礁類把色素留在骨骼裡。水流沖開礁面後，露出一層層有顏色的老骨骼，稱為彩骨層，礁名由此而來。⇒Reef builders leave their pigments in the skeleton. Where currents have cut the reef open, layer upon layer of coloured old skeleton shows. These are the painted-bone layers that give the reef its name.
植物有叉骨藻（<a href="#ED-06-29">ED-06-29</a>）與珠簾（<a href="#ED-06-30">ED-06-30</a>），小型魚群在礁間活動。溫度與流動都在 Tidal Veil ssp. 能適應的範圍內，推定牠到這裡進食，沒有實測。⇒The plants are forkbone weed (<a href="#ED-06-29">ED-06-29</a>) and the bead-curtain ribbon (<a href="#ED-06-30">ED-06-30</a>), and shoals of small fish-like animals move among the reefs. Temperature and flow are within the range Tidal Veil ssp. can tolerate, so it is inferred to come here to feed; this has not been measured.
造礁動物體內有光合共生體，並自製色素蛋白。有些藍綠菌會隨光色更換捕光色素。⇒Reef-building animals hold photosymbionts and make their own pigment proteins. Some cyanobacteria change their light-harvesting pigments with the colour of the light.
礁牆的走向、色層與深處的顏色。以主星光譜估算，10 公尺深處的可見光裡，波長 650 奈米以上的只剩約 2%。⇒The direction of the reef walls, the colour layers and the colours at depth. Estimated from the star's spectrum, at a depth of 10 metres only about 2% of the visible light is at 650 nanometres or longer.
色素留在骨骼裡，以及顏色型的數量，牽強程度中。⇒Pigments being kept in the skeleton, and the number of colour forms. Strain: medium.
對應地球的熱帶珊瑚礁。珊瑚的色素蛋白能減輕強光傷害，但是否都有這個功能仍有爭論。⇒It corresponds to Earth's tropical coral reefs. Coral pigment proteins can reduce damage from strong light, but whether all of them do so is still debated.
低緯山地的雲霧帶，急流在岩層中切出窄谷，瀑布一段接一段。谷裡終日有水霧，日光被雲和谷壁擋去一半以上。本區是第一處流動的淡水測站。⇒The cloud belt of low-latitude mountains, where fast water cuts a narrow valley through the rock and one fall follows another. Spray fills the valley all day, and clouds and valley walls block more than half the daylight. It is the first station with running fresh water.
急流會沖走細小的植株，枝幹也容易折斷。這裡以帶葉綱為主：生長帶在基部，尖端斷了仍能繼續長。代表種為瀑簾（<a href="#ED-06-31">ED-06-31</a>）。岩壁上附生著盞葉綱的植物，接住水霧，推定與池盞（<a href="#ED-06-21">ED-06-21</a>）相近，尚未記錄。⇒Fast water washes away slender plants and easily snaps branches. The ribbon class dominates here: its growth zone is at the base, so it keeps growing after the tip breaks. The representative species is the cascade veil (<a href="#ED-06-31">ED-06-31</a>). Bowl-leaf plants grow on the rock walls and catch the spray; they are inferred to be close to the pool bowl (<a href="#ED-06-21">ED-06-21</a>) and have not yet been recorded.
Tidal Veil ssp. 的分布包含霧林與溪瀑，本區是對應的測站。氣溫與地形也合於 Verdant ssp. 的範圍，推定可能出現。植物的外形為草案。⇒The range of Tidal Veil ssp. includes cloud forest, streams and falls, and this is the matching station. The temperature and terrain also suit Verdant ssp., which is inferred to occur possibly. The look of the plants is a draft.
地形雨與雲霧帶，由水氣受山地抬升推得；植物的組成由水流推得。⇒Mountain rain and the cloud belt, derived from the lifting of moist air by mountains; the make-up of the vegetation, derived from the current.
對應地球的熱帶山地雲霧林。急流裡也有一科植物緊貼岩石生長，即川苔草科。⇒It corresponds to Earth's tropical montane cloud forests. Fast water there also has a plant family that grows pressed against the rock, the riverweeds (Podostemaceae).
地下水受火山活動加熱後湧出，水溫由泉眼的 80 °C 往外降到 25 °C。礦物沉澱成白色的石灰華臺階，薄水沿階流下。⇒Groundwater heated by volcanic activity wells up, cooling from 80 °C at the spring mouth to 25 °C further out. Minerals settle into white travertine terraces, and shallow water runs down the steps.
泉池的顏色排成同心環，每一環是一個水溫帶。由內而外：中央水深，呈深藍；近泉眼處太熱，沒有光合生物，露出乳白的池底；接著是黃橙，來自類胡蘿蔔素；再往外是水青，來自藻膽素類；最外緣乾濕交替，色素最濃，近於黑色。有顏色的各環是微生物墊，稱為色環墊（暫名）。⇒The colours of the pools form concentric rings, each a band of water temperature. From the inside out: the centre is deep and dark blue; near the spring mouth it is too hot for photosynthetic life and the milky floor shows; next comes yellow-orange, from carotenoids; then teal, from bilin pigments; and the outermost rim, wet and dry by turns, has the densest pigment and is nearly black. The coloured rings are microbial mats, called ring mats (provisional name).
植物只長在水溫降到 40 °C 以下的外緣與臺階縫隙，代表種為泉緣星（<a href="#ED-06-32">ED-06-32</a>）。熱泉在地表，和深海的熱液口同樣是地殼活動的結果，見 <a href="#ED-03-04">ED-03-04</a>。⇒Plants grow only at the outer rim, where the water has cooled below 40 °C, and in cracks in the terraces. The representative species is the springrim star (<a href="#ED-06-32">ED-06-32</a>). Hot springs at the surface, like deep-sea vents, are the result of activity in the crust; see <a href="#ED-03-04">ED-03-04</a>.
瑟瓦蓬蓬在本區沒有記錄。植物的外形為草案。⇒There is no record of the Serval Puff in this region. The look of the plants is a draft.
黃石淺水熱泉的顏色主要來自微生物墊，深水處的藍色主要來自水的吸收與散射。⇒The colours of Yellowstone's shallow hot springs come mainly from microbial mats, and the blue of deep water mainly from absorption and scattering by the water.
色環的順序，由各類色素與水溫推得。⇒The order of the coloured rings, derived from the pigments and the water temperature.
對應黃石國家公園的大稜鏡泉。那裡的外環為橙到褐色，沒有寬闊的水青環。⇒It corresponds to the Grand Prismatic Spring in Yellowstone National Park. The outer rings there are orange to brown, with no broad teal ring.
蛇紋岩露出地表的谷地。水與岩石反應，產生氫與強鹼性的泉水；泉水遇到空氣中的二氧化碳，沉澱出白色的碳酸鹽臺階。化學反應與溺影海溝的熱液區相同，見 <a href="#ED-03-04">ED-03-04</a>。⇒A valley where serpentinite reaches the surface. Water reacts with the rock and produces hydrogen and strongly alkaline springs; when the spring water meets carbon dioxide in the air, white carbonate terraces settle out. The chemistry is the same as in the vent fields of the Drowned Trench; see <a href="#ED-03-04">ED-03-04</a>.
泉邊的林子全白。代表種白枝（<a href="#ED-06-33">ED-06-33</a>）與泉盞（<a href="#ED-06-34">ED-06-34</a>）在日光下生長，但不行光合作用，養分來自體內的化能菌（<a href="#ED-08-02">ED-08-02</a>）。沒有捕光色素，所以是白色；反射日光也減少水分散失。⇒The grove by the springs is entirely white. The representative species, the whitebranch (<a href="#ED-06-33">ED-06-33</a>) and the spring chalice (<a href="#ED-06-34">ED-06-34</a>), grow in daylight but do not photosynthesise; they are fed by the chemosynthetic bacteria inside them (<a href="#ED-08-02">ED-08-02</a>). They have no light-harvesting pigments and so are white, and reflecting daylight also reduces water loss.
白林只長在泉水流過的範圍，外圍是一般的水青色植被，界線分明。⇒The white grove grows only where the spring water flows. Around it is ordinary teal vegetation, with a sharp boundary between them.
有日光可用卻放棄光合作用，推定是因為強鹼的水使磷與鐵難以溶解，製造捕光色素與葉片的代價太高，氫的供應則終年穩定。⇒Giving up photosynthesis where daylight is available is inferred to be due to the strongly alkaline water: phosphorus and iron hardly dissolve in it, so making light-harvesting pigments and leaves costs too much, while the supply of hydrogen is steady all year.
阿曼的蛇綠岩有強鹼性、含氫的地下水，裡面有活躍的產甲烷微生物。⇒The ophiolite of Oman has strongly alkaline groundwater containing hydrogen, with active methane-producing microbes in it.
光軸植物養化能菌的能力由海溝帶到陸上，或在陸上重新演化。牽強程度中：最弱的一環是放棄日光的理由。⇒The axiphytes' ability to keep chemosynthetic bacteria was brought from the trench to land, or evolved again on land. Strain: medium; the weakest link is the reason for giving up daylight.
地球有這樣的泉水與微生物，沒有靠化能菌維生的植物，所以沒有這樣的林子。⇒Earth has springs and microbes like these but no plants that live on chemosynthetic bacteria, and so no grove like this.
寬平的泥灘，每天在正午與午夜前後各露出一次。主星潮比月潮強（<a href="#ED-02-06">ED-02-06</a>），潮時被主星鎖住，14 個本地日裡最多前後偏 1.6 小時。海盆的形狀會使各地的潮時不同，但同一段海岸的落後固定，別處也有每天在晨昏退潮的灘地。⇒A broad, level mudflat, exposed once around noon and once around midnight every day. The stellar tide is stronger than the lunar tide (<a href="#ED-02-06">ED-02-06</a>), so the tidal hour is locked to the star and shifts by 1.6 hours at most either way over 14 local days. The shape of the sea basin makes the tidal hour differ from place to place, but the lag on any one stretch of coast is fixed, and elsewhere there are flats exposed at dawn and dusk every day.
潮汐的節律與晝夜幾乎重合，生物因此能按時刻分工。同一塊泥地，正午歸耐曬的光合植物，代表種為午盞（<a href="#ED-06-35">ED-06-35</a>）；午夜歸發光的植物，代表種為夜珠（<a href="#ED-06-36">ED-06-36</a>）。⇒The rhythm of the tides nearly coincides with day and night, so living things can divide the flat by the hour. On the same mud, noon belongs to sun-hardy photosynthetic plants, represented by the noon cup (<a href="#ED-06-35">ED-06-35</a>); midnight belongs to luminous plants, represented by the night bead (<a href="#ED-06-36">ED-06-36</a>).
大潮每 7 個本地日一次，最外側的灘地這時才露出；小潮時海面幾乎不動。灘面依露出的時間長短，排成與海岸平行的水青、金、紫色帶，顏色來自泥面的微生物墊。⇒Spring tides come once every 7 local days, and only then is the outermost flat exposed; at neaps the sea hardly moves. By length of exposure, the flat is ranked into teal, gold and purple bands parallel to the shore, coloured by microbial mats on the mud.
溫度與流動合於 Tidal Veil ssp. 的範圍，推定牠可到本區。植物的外形為草案。⇒Temperature and flow are within the range of Tidal Veil ssp., which is inferred to be able to reach this region. The look of the plants is a draft.
地球的潮間帶動物有約 12.4 小時的潮汐時鐘，與晝夜時鐘並存。⇒Intertidal animals on Earth have a tidal clock of about 12.4 hours alongside their day–night clock.
潮時的偏移量，由兩種潮的高度比算得；正午與午夜的分工。⇒The shift of the tidal hour, calculated from the ratio of the two tides' heights; the division between noon and midnight.
地球的月潮比太陽潮強，多數海岸的潮時每天往後延約 50 分鐘，生物無法固定在某個時刻利用同一片灘地。⇒On Earth the lunar tide is stronger than the solar tide, so on most coasts the tide comes about 50 minutes later each day, and living things cannot use the same flat at a fixed hour.
極圈外側的低地，冬季漫長，積雪期占去大半年，生長季短。樹冠擋住低斜的日光，林下昏暗而安靜。⇒Lowland just outside the polar circle. Winters are long, snow lies for more than half the year and the growing season is short. The canopy blocks the low, slanting daylight, and the understorey is dim and quiet.
代表種為刺葉樹（<a href="#ED-06-37">ED-06-37</a>）。葉縮成短刺，減少失水與積雪，全年不落：生長季太短，每年重長一次葉並不划算。樹形是窄錐，雪會順著枝滑下。葉的捕光色素濃，呈深青色。⇒The representative species is the spineleaf tree (<a href="#ED-06-37">ED-06-37</a>). Its leaves are reduced to short spines, which limits water loss and snow load, and they stay on all year: the growing season is too short for regrowing leaves every year to pay off. The tree is a narrow cone, so snow slides down along the branches. The leaves are dense in light-harvesting pigment and look deep teal.
落葉與枯枝在低溫下分解得慢，地面積成厚層。節肢類比多在雪下活動。⇒Fallen leaves and dead branches decay slowly in the cold and build up in a thick layer. Arthropod analogues are mostly active under the snow.
Boreal ssp. 的適溫為 −15 到 5 °C，本區是對應的測站。植物的外形為草案。⇒Boreal ssp. is comfortable at −15 to 5 °C, and this is its matching station. The look of the plants is a draft.
地球寒帶的樹木多為常綠、葉小、樹形窄。⇒Trees of Earth's boreal zone are mostly evergreen, with small leaves and a narrow shape.
刺葉與窄錐的樹形，由低溫、積雪與短生長季推得。⇒The spine leaves and narrow conical shape, derived from cold, snow and a short growing season.
對應西伯利亞與北美的寒帶針葉林。本區的樹是木軸綱，與地球的針葉樹沒有親緣關係，相似處是趨同。⇒It corresponds to the boreal conifer forests of Siberia and North America. The trees here belong to the wood-axis class and are not related to Earth's conifers; the likeness is convergence.
溫帶多雨的低山，四季分明，食物豐度 0.9。冬季光弱而冷，樹木在秋末落葉，春季重長。⇒Rainy low mountains of the temperate zone, with four distinct seasons and a food abundance of 0.9. Winters are dim and cold; trees drop their leaves in late autumn and regrow them in spring.
藻膽素類含有大量的氮。代表種換葉樹（<a href="#ED-06-38">ED-06-38</a>）在落葉前先把它分解，將氮收回枝幹，葉色因此由水青褪成黃綠，再轉為橙黃，區名由此而來。這和鯨骨丘陵的植物偏黃綠是同一種化學變化，見 <a href="#ED-06-04">ED-06-04</a>。⇒Bilin pigments contain a lot of nitrogen. Before dropping its leaves, the representative species, the turnleaf tree (<a href="#ED-06-38">ED-06-38</a>), breaks the pigment down and draws the nitrogen back into its branches, so the leaves fade from teal to yellow-green and then turn orange-yellow. This gives the region its name. It is the same chemical change that makes the plants of Whale Bone Hill lean yellow-green; see <a href="#ED-06-04">ED-06-04</a>.
落葉鋪成厚層，由絲菌類比分解，養著大量的節肢類比。這是食物豐度高的原因。⇒Fallen leaves form a thick layer, broken down by fungal analogues and home to large numbers of arthropod analogues. This is why food is so abundant.
Verdant ssp. 的分布包含本區。指名亞種留在溫帶的原分布區（<a href="#ED-07-08">ED-07-08</a>），推定也在這一類森林。植物的外形為草案。⇒The range of Verdant ssp. includes this region. The nominate subspecies stayed in the original temperate range (<a href="#ED-07-08">ED-07-08</a>) and is inferred to live in this kind of forest too. The look of the plants is a draft.
地球的落葉樹在落葉前分解葉中的色素，把養分收回枝幹。⇒Earth's deciduous trees break down the pigments in their leaves before dropping them and draw the nutrients back into the branches.
藻膽素類分解後的葉色變化。⇒The change in leaf colour once the bilin pigments are broken down.
對應東亞與北美東部的落葉林。地球的葉由綠轉黃，是葉綠素分解後露出類胡蘿蔔素；部分種類的紅色則是秋天新製造的色素。⇒It corresponds to the deciduous forests of East Asia and eastern North America. Leaves on Earth turn from green to yellow as chlorophyll breaks down and reveals the carotenoids; the red of some species is a pigment newly made in autumn.
冰蓋伸出海岸、浮在海面上的部分，與極冠冰原（<a href="#ED-05-10">ED-05-10</a>）相連。測站設在冰的底面，水溫約 −1 °C。⇒The part of the ice sheet that reaches beyond the coast and floats on the sea, joined to the Polar Crown Icefield (<a href="#ED-05-10">ED-05-10</a>). The station is set on the underside of the ice, in water at about −1 °C.
冰的底面是一片倒過來的底棲群落。夏季的日光透過冰層與裂縫，冰底長出一層藻（冰底藻，暫名）；固著的動物由冰面往下垂，濾食水中的顆粒，見 <a href="#ED-07-14">ED-07-14</a>。海生的六鰭類在其間進食。⇒The underside of the ice is a seafloor community turned upside down. In summer, daylight passes through the ice and its cracks and a layer of algae grows on the underside (under-ice algae, provisional name). Sessile animals hang down from the ice and filter particles from the water; see <a href="#ED-07-14">ED-07-14</a>. Marine hexapterygians feed among them.
冬季沒有日光，冰底藻停止生長，群落靠夏季沉積在冰上的有機物與潮流帶來的顆粒度過。⇒There is no daylight in winter and the under-ice algae stop growing. The community lives on organic matter laid down on the ice in summer and on particles brought by the tidal currents.
Boreal ssp. 只在冰面上活動，不下水。動物的外形為草案。⇒Boreal ssp. is active only on top of the ice and does not enter the water. The look of the animals is a draft.
地球的南極冰棚底面有埋在冰裡的海葵；海冰裡的藻類支撐極區的食物網。⇒On Earth, sea anemones live embedded in the underside of an Antarctic ice shelf, and algae in sea ice support the polar food web.
倒垂的群落，由冰底的光照與水流推得。⇒The hanging community, derived from the light and currents under the ice.
對應南極的羅斯冰棚。⇒It corresponds to the Ross Ice Shelf in Antarctica.
溫帶石灰岩地下的大廳，地下河在底部流過。洞廣而空，回聲很強，動物多靠聲音辨位，也有以模仿聲音狩獵的種類。⇒A great hall in temperate limestone, with an underground river along its floor. The cave is wide and empty and echoes strongly. Most animals find their way by sound, and some hunt by imitating it.
岩壁上附生著響燈（<a href="#ED-06-39">ED-06-39</a>）。它的光囊平時不亮，空氣或岩壁一震動便發光；一滴水落下，光由近到遠一圈圈亮起，再依序熄滅。推定發光的目的是照出靠近的小動物，或引來其他動物。⇒Sounding lamps (<a href="#ED-06-39">ED-06-39</a>) grow on the rock walls. Their lumen sacs are normally dark and light up when the air or the rock trembles: a drop of water falls, and light spreads outward ring by ring, then goes out in the same order. The glow is inferred to serve to reveal small animals coming near, or to attract other animals.
食物豐度 0.6，對沒有日光的洞窟偏高。推定有兩個來源：地下河帶進的有機物，以及以硫化物為能源的化能菌墊。⇒Food abundance is 0.6, high for a cave without daylight. Two sources are inferred: organic matter carried in by the underground river, and mats of chemosynthetic bacteria that run on sulfides.
地球有不靠日光的洞窟生態系，由化能菌支撐。有些海洋單細胞生物受到水流擾動便發光。⇒Earth has cave ecosystems independent of daylight, supported by chemosynthetic bacteria. Some single-celled marine organisms glow when the water around them is disturbed.
光囊改由震動觸發。牽強程度中。⇒Lumen sacs triggered by vibration instead. Strain: medium.
對應羅馬尼亞的莫維勒洞，洞中的無脊椎動物靠化能菌墊維生。⇒It corresponds to Movile Cave in Romania, where invertebrates live on mats of chemosynthetic bacteria.
`;}
function langEdb08(){return`
4 類⇒4 groups
宿主⇒Hosts
光軸植物、絲菌、瑟瓦蓬蓬、造礁類⇒Axiphytes, fungal analogues, Serval Puff, reef builders
冷光體⇒Cold-light symbiont
會發藍綠色冷光的細菌類比，住在宿主體內。宿主供應養分與棲所，冷光體供應光。主星的光偏紅，環境中藍綠光最少，冷光因此容易看見。⇒Bacterium analogues that give off blue-green cold light and live inside a host. The host supplies nutrients and shelter; the symbiont supplies light. The star's light leans red and blue-green light is the scarcest in the environment, so the cold light is easy to see.
已知兩支。自由生活的一支住在植物的光囊裡（<a href="#ED-06-02">ED-06-02</a>），每一代從環境取得。專性的一支住在瑟瓦蓬蓬皮膚光帶的細胞內，已不能獨立生活，只隨卵傳給子代，所以發光與否跟著母親（<a href="#ED-07-06">ED-07-06</a>）。⇒Two lineages are known. The free-living one lives in the lumen sacs of plants (<a href="#ED-06-02">ED-06-02</a>) and is taken up from the environment in every generation. The obligate one lives inside the cells of the Serval Puff's skin light-bands; it can no longer live on its own and passes to the young only in the egg, so whether an individual glows follows its mother (<a href="#ED-07-06">ED-07-06</a>).
瑟瓦蓬蓬的「夜光」與「閃爍夜光」是冷光體的兩個品系，「不發光」是體內沒有冷光體。發光的強度由宿主自身的基因調節。⇒“Night glow” and “flickering night glow” in the Serval Puff are two strains of the symbiont; “no glow” means there is none in the body. The brightness is regulated by the host's own genes.
動物體內養發光細菌、細菌隨卵傳給子代，在地球上各有實例。⇒Animals that keep luminous bacteria in the body, and bacteria passed to the young in the egg, each have examples on Earth.
兩支冷光體的分化，以及專性的一支隨卵傳遞。牽強程度中。⇒The split between the two lineages, and the egg transmission of the obligate one. Strain: medium.
深海鮟鱇體內的發光細菌基因組已大幅縮減，仍是每一代從環境取得。發光細菌隨卵傳遞在地球沒有確證的例子，只有火體蟲被推論可能如此。蚜蟲的共生菌則確定隨卵傳遞，但不發光。有些真菌只在夜間發光並引來昆蟲。⇒The luminous bacteria of deep-sea anglerfish have greatly reduced genomes yet are still taken up from the environment in every generation. Transmission of luminous bacteria in the egg has no confirmed example on Earth; only pyrosomes have been suggested to do it. Aphid symbionts are definitely passed on in the egg but do not glow. Some fungi glow only at night and attract insects.
化能菌⇒Chemosynthetic bacteria
以氫、甲烷或硫化物為能源的細菌類比，不需要日光。⇒Bacterium analogues that use hydrogen, methane or sulfides as their energy source and need no daylight.
溺影海溝的五種光軸植物體內養著化能菌，由它供應養分：溺紗帶（<a href="#ED-06-14">ED-06-14</a>）、叉骨枝（<a href="#ED-06-15">ED-06-15</a>）、影扇（<a href="#ED-06-16">ED-06-16</a>）、釣燈（<a href="#ED-06-17">ED-06-17</a>）、沉壺（<a href="#ED-06-18">ED-06-18</a>）。能量來自溝壁熱液區滲出的氫與甲烷，見 <a href="#ED-03-04">ED-03-04</a>。⇒Five axiphytes of the Drowned Trench keep chemosynthetic bacteria in their bodies and are fed by them: the drowned-gauze ribbon (<a href="#ED-06-14">ED-06-14</a>), forkbone branch (<a href="#ED-06-15">ED-06-15</a>), shadow fan (<a href="#ED-06-16">ED-06-16</a>), lure lamp (<a href="#ED-06-17">ED-06-17</a>) and sunken urn (<a href="#ED-06-18">ED-06-18</a>). The energy comes from hydrogen and methane seeping from the vent fields in the trench wall; see <a href="#ED-03-04">ED-03-04</a>.
這五種不行光合作用，也不製造捕光色素，所以由白到淡藍。養化能菌的培養腔原本用來養冷光體。⇒These five do not photosynthesise and make no light-harvesting pigments, so they are white to pale blue. The culture chambers that hold the bacteria originally held cold-light symbionts.
陸上另有三種：氫泉白林的白枝（<a href="#ED-06-33">ED-06-33</a>）與泉盞（<a href="#ED-06-34">ED-06-34</a>），能量來自鹼性泉水中的氫，見 <a href="#ED-05-14">ED-05-14</a>；響燈洞窟的響燈（<a href="#ED-06-39">ED-06-39</a>），能量來自滲水中的硫化物，見 <a href="#ED-05-19">ED-05-19</a>。三種都沒有捕光色素。⇒There are three more on land. The whitebranch (<a href="#ED-06-33">ED-06-33</a>) and spring chalice (<a href="#ED-06-34">ED-06-34</a>) of the Hydrogen-Spring White Grove run on hydrogen in alkaline spring water; see <a href="#ED-05-14">ED-05-14</a>. The sounding lamp (<a href="#ED-06-39">ED-06-39</a>) of the Sounding-Lamp Cavern runs on sulfides in seepage water; see <a href="#ED-05-19">ED-05-19</a>. None of the three has light-harvesting pigments.
地球的深海熱液生態系不靠日光，化能菌與動物的共生在許多動物門各自演化出來。⇒Earth's deep-sea vent ecosystems do not depend on daylight, and symbiosis between chemosynthetic bacteria and animals evolved separately in many animal phyla.
光軸植物改養化能菌。牽強程度中。⇒Axiphytes switching to chemosynthetic bacteria. Strain: medium.
地球上靠化能菌供養的宿主是動物，沒有已知的植物靠它維生。放棄光合作用的植物則有約 580 種，例如全株雪白的水晶蘭，養分來自真菌。⇒On Earth, the hosts fed by chemosynthetic bacteria are animals; no plant is known to live that way. About 580 plant species have given up photosynthesis, such as the all-white ghost plant, which is fed by fungi.
光合共生體⇒Photosymbiont
單細胞的光合生物，是光軸植物的近親。住在瑟瓦蓬蓬 Verdant ssp. 的毛被與皮膚的細胞內，體表因此出現苔蘚狀的披覆或葉脈狀的綠紋。⇒Single-celled photosynthetic organisms, close relatives of the axiphytes. They live in the coat and in the skin cells of the Serval Puff's Verdant ssp., which gives the body a moss-like covering or green, leaf-vein-like markings.
每年雨季從環境取得，旱季減少。能不能接納由宿主自身的基因決定（基因庫 Chl），依孟德爾遺傳。⇒They are taken up from the environment in each rainy season and decline in the dry season. Whether an individual can accept them is set by its own genes (gene library, Chl) and follows Mendelian inheritance.
光合作用最多補充基礎代謝的兩成，個體仍須進食，見 <a href="#ED-07-07">ED-07-07</a>。⇒Photosynthesis supplies at most one-fifth of basal metabolism, so the animals still have to eat; see <a href="#ED-07-07">ED-07-07</a>.
彩骨礁的造礁類（<a href="#ED-07-13">ED-07-13</a>）體內也有光合共生體，推定是另一支，全年都在，是宿主主要的能量來源。⇒The reef builders of the Painted-Bone Reef (<a href="#ED-07-13">ED-07-13</a>) also hold photosymbionts, inferred to be another lineage. They are present all year and are the host's main source of energy.
共生體的來源、季節變化，以及補充能量的比例：以體重 10 公斤估算，基礎代謝約 19 瓦，光合作用最多約 3.8 瓦。⇒The source of the symbionts, their seasonal change and the share of energy they supply: estimated for a body weight of 10 kg, basal metabolism is about 19 watts and photosynthesis at most about 3.8 watts.
樹懶的毛有溝槽，裡面長著綠藻。斑點鈍口螈的胚胎細胞內有綠藻，幼體長大後減少。⇒Sloth hair has grooves in which green algae grow. The embryos of the spotted salamander have green algae inside their cells, which decline as the larvae grow.
殼衣⇒Crust lichen analogue
絲菌與單細胞光合生物組成的複合體，呈殼狀，附著在骨、岩石或地面上。不是光軸植物。⇒A composite of fungal analogues and single-celled photosynthetic organisms that forms a crust on bone, rock or the ground. It is not an axiphyte.
真菌類比與光合生物的共生，以及分解骨質的能力。⇒The symbiosis of fungal analogues with photosynthetic organisms, and the ability to break down bone.
對應地球的地衣。深海鯨骨上也有靠分解骨骼維生的生物群落。⇒It corresponds to Earth's lichens. Whale bones in the deep sea also carry communities that live by breaking down bone.
共生關係總表⇒Table of symbioses
共生體供應⇒Symbiont supplies
宿主供應⇒Host supplies
取得方式⇒How it is acquired
冷光體：自由生活的一支⇒Cold-light symbiont: free-living lineage
有光囊的光軸植物⇒Axiphytes with lumen sacs
藍綠光，引來傳播者⇒Blue-green light that attracts dispersers
養分與棲所⇒Nutrients and shelter
每一代從環境取得⇒From the environment in every generation
冷光體：專性的一支⇒Cold-light symbiont: obligate lineage
皮膚光帶的細胞內⇒Cells of the skin light-bands
藍綠光，用於通訊⇒Blue-green light for signalling
由母親經卵傳遞⇒Passed on by the mother in the egg
溺影海溝的五種、氫泉白林的兩種與響燈洞窟的一種光軸植物⇒Five axiphytes of the Drowned Trench, two of the Hydrogen-Spring White Grove and one of the Sounding-Lamp Cavern
體內的培養腔或盞壁⇒Internal culture chambers, or the bowl wall
養分⇒Nutrients
棲所，以及接觸熱液、泉水或滲水的表面⇒Shelter, and a surface in contact with vent fluid, spring water or seepage
瑟瓦蓬蓬 Verdant ssp.⇒Serval Puff, Verdant ssp.
毛被；皮膚的細胞內⇒The coat; inside skin cells
少量養分⇒A small amount of nutrients
棲所⇒Shelter
每年雨季從環境取得⇒From the environment in each rainy season
光合共生體：另一支（推定）⇒Photosymbiont: another lineage (inferred)
軟組織的細胞內⇒Inside soft-tissue cells
大部分養分⇒Most of the nutrients
棲所、養分⇒Shelter, nutrients
單細胞的光合生物⇒Single-celled photosynthetic organisms
絲菌⇒Fungal analogues
殼狀的菌體內⇒Inside the crust-like fungal body
棲所、水分、礦物質⇒Shelter, water, minerals
全表由各條目整理，各項的類別見各條目。⇒The whole table is compiled from the entries; see each entry for the categories.
地球的對應例子見各條目。⇒For the counterparts on Earth, see each entry.
異常現象⇒Anomalous phenomena
異常度指數⇒Anomaly index
成因⇒Cause
滲出與累積⇒Seepage and build-up
深淵標記⇒Abyss mark
5 階段⇒5 stages
鯨骨丘陵 ｜ 1.5⇒Whale Bone Hill ｜ 1.5
溺影海溝 ｜ 異常度 3.5⇒Drowned Trench ｜ 3.5
純淨⇒Pure
潛伏⇒Latent
侵蝕⇒Eroding
墮落⇒Fallen
深淵之子⇒Child of the Abyss
野外攝影 ｜ ED-09-01 異常度指數⇒Field photograph ｜ ED-09-01 Anomaly index
待拍：環境照片⇒To be shot: photograph of the environment
野外攝影 ｜ ED-09-02 異界邊緣⇒Field photograph ｜ ED-09-02 Otherworld margin
野外攝影 ｜ ED-09-03 深淵標記⇒Field photograph ｜ ED-09-03 Abyss mark
局部「異常場」的讀數，0 為沒有，5 為上限。讀數越高，異常的效應越強；沒有發現低於某個數值就完全無效的界線。⇒A reading of the local “anomalous field”: 0 is none and 5 is the maximum. The higher the reading, the stronger the anomalous effects; no threshold below which they vanish entirely has been found.
地點⇒Place
突變等級⇒Mutation grade
亞熱帶開闊海域⇒Subtropical open waters
場景 ｜ ED-09-04 夢境域⇒Scene ｜ ED-09-04 Dreamscape
場景 ｜ ED-09-06 夜晚之書⇒Scene ｜ ED-09-06 Book of the Nights
夢境域⇒Dreamscape
夜晚之書⇒Book of the Nights
試過的解釋：<b>輻射</b>，高異常度地區的輻射只有 0.1 左右，沒有高於其他地區；<b>重力</b>，各地都是 1 g；<b>磁場</b>，沒有相符的變化。三者都不成立。讀數的高低如何形成，見 <a href="#ED-09-09">ED-09-09</a>。⇒Explanations tried: <b>radiation</b>, only about 0.1 in areas with a high anomaly index, no higher than elsewhere; <b>gravity</b>, 1 g everywhere; <b>magnetic field</b>, no matching variation. None of the three holds. For how high and low readings arise, see <a href="#ED-09-09">ED-09-09</a>.
指數的刻度。⇒The scale of the index.
各地的讀數，由滲出與清除的關係算得。⇒The reading at each place, calculated from the relation between seepage and clearing.
地球沒有對應的現象。⇒Earth has no corresponding phenomenon.
觀察守則⇒Rules of observation
異常只用來記錄試過常規解釋而不成立的現象。引用本章時遵守以下各條：⇒“Anomalous” is used only to record phenomena for which conventional explanations were tried and failed. When citing this chapter, observe the following:
<b>範圍：</b> 只適用於異常度大於 0 的地點。⇒<b>Scope:</b> Applies only to places with an anomaly index above 0.
<b>效應：</b> 已知三種。改變生物的遺傳標記；造成沒有光源的光與影像；使某些地點成為異常棲息地。⇒<b>Effects:</b> Three are known. It alters the hereditary marks of living things; it produces light and images without a source; it turns certain places into anomalous habitats.
<b>不得用來解釋：</b> 生態系的能量來源、物種的來歷與親緣、一般棲息地的地質與氣候、過去的演化。⇒<b>Not to be used to explain:</b> the energy source of ecosystems, the origin and kinship of species, the geology and climate of ordinary habitats, or past evolution.
<b>寫法：</b> 列出試過的解釋、不成立的理由與觀察到的規律。本質寫「未證實」。⇒<b>How to write it up:</b> List the explanations tried, why they fail and the regularities observed. Give the nature as “unverified”.
<b>修訂：</b> 找到常規解釋，就移出本章。⇒<b>Revision:</b> Once a conventional explanation is found, the item leaves this chapter.
異常度的形成⇒How the anomaly index arises
異常度是滲出與清除互相抵銷之後，留在當地的量。每個地點的讀數由三件事決定：⇒The anomaly index is the amount left in a place after seepage and clearing offset each other. Three things decide the reading:
<b>滲源：</b> 異常從哪裡進來、有多強，寫成 0–1。板塊邊界的深裂縫最強，為 1；埋藏過的大型骸骨會吸收並儲存，為 0.65；夢境域有一處來歷不明的微弱滲出，為 0.17；其他地方只有極弱的背景，為 0.005。⇒<b>Seep strength:</b> Where the anomaly enters and how strongly, written as 0–1. The deep fissure at a plate boundary is strongest, at 1; large bones that were once buried absorb and store it, at 0.65; the Dreamscape has a faint seep of unknown origin, at 0.17; everywhere else has only a very weak background of 0.005.
<b>清除：</b> 星光最有效，其次是流動的風與水。生物光沒有清除作用。⇒<b>Clearing:</b> Starlight works best, followed by moving wind and water. Light from living things does not clear it.
<b>滯留：</b> 在黑暗而靜止的地方留得最久。完全沒有星光與流動時仍會自行衰減，各地的速度相同。⇒<b>Retention:</b> It lasts longest where it is dark and still. Even without starlight or flow it decays by itself, at the same rate everywhere.
異常度 ＝ 5 × 滲源 ÷（滲源 ＋ 2 × 星光 ＋ 流動 ＋ 0.28）⇒Anomaly index = 5 × seep strength ÷ (seep strength + 2 × starlight + flow + 0.28)
星光取當地的光照強度，夜間與日照 0 小時的地點為 0。有晝夜的地點，按白天與夜間的時數取平均。不到 0.05 的記為 0。⇒Starlight is the local light level; it is 0 at night and in places with 0 hours of daylight. Where there is day and night, the value is averaged by the hours of each. Values below 0.05 are recorded as 0.
響燈洞窟（深處）⇒Sounding-Lamp Cavern (deep part)
滲源⇒Seep strength
星光⇒Starlight
鯨骨丘陵（夜間）⇒Whale Bone Hill (night)
鯨骨丘陵（白天）⇒Whale Bone Hill (day)
氫泉白林（白天）⇒Hydrogen-Spring White Grove (day)
鯨骨丘陵晝夜平均為 1.5。兩個地點可以用來對照。氫泉白林的化學反應與海溝的熱液區相同，讀數卻是 0，所以異常不是熱液造成的。響燈洞窟的深處同樣沒有星光，讀數只有 0.1，所以黑暗只能留住異常，不會產生異常。⇒Whale Bone Hill averages 1.5 over day and night. Two places serve as controls. The Hydrogen-Spring White Grove has the same chemistry as the trench vents, yet reads 0, so the vents do not cause the anomaly. The deep part of the Sounding-Lamp Cavern likewise has no starlight, yet reads only 0.1, so darkness can hold the anomaly but does not produce it.
沒有解釋的部分只剩滲出物本身：它是什麼、裂縫的另一側是什麼，未證實。⇒All that remains unexplained is what seeps out: what it is, and what lies on the far side of the fissure, are unverified.
三個例子只是規律相似。本星的異常不是鈾、礦物的蓄能，也不是氡：輻射的讀數沒有跟著升高。⇒The three cases are alike only in pattern. The anomaly on Glaumere is not uranium, energy stored in minerals or radon: the radiation readings do not rise with it.
埋藏的骨骼會從地下水吸收鈾。埋在黑暗中的礦物顆粒會累積能量，照到陽光便歸零。氡氣由岩石滲出，會積在不通風的洞穴裡。⇒Buried bone takes up uranium from groundwater. Mineral grains buried in the dark store energy, and sunlight resets it. Radon seeps from rock and collects in poorly ventilated caves.
滲出、累積與清除的關係，比照以上三例。⇒The relation between seepage, build-up and clearing, modelled on these three cases.
算式的係數與各地的滲源。⇒The coefficients in the formula and the seep strength of each place.
滲出物的本質。⇒The nature of what seeps out.
界線的位置。⇒The position of the line.
異界邊緣⇒Otherworld margin
異常度在 2.5 以上的地帶。依 <a href="#ED-09-09">ED-09-09</a> 的算式，2.5 是滲出剛好等於清除的界線；超過這條線，異常留在當地的部分就多於散去的部分。目前的測站只有溺影海溝（3.5）屬於這一類；鯨骨丘陵（1.5）與夢境域（0.9）未列入。在這類環境出生的個體較常出現深淵突變，見 <a href="#ED-09-03">ED-09-03</a>。⇒Zones with an anomaly index of 2.5 or more. By the formula in <a href="#ED-09-09">ED-09-09</a>, 2.5 is the line where seepage exactly equals clearing; above it, more of the anomaly stays than disperses. Among the present stations only the Drowned Trench (3.5) belongs here; Whale Bone Hill (1.5) and the Dreamscape (0.9) are not included. Individuals born in such environments show abyssal mutations more often; see <a href="#ED-09-03">ED-09-03</a>.
溺影海溝有兩項記錄沒有常規解釋。其一是目擊：水中漂浮著不屬於此地的倒影，未能取樣。海溝沒有日光，水面也遠在上方，附近沒有可供映照的景物。其二是裂殼穹的亮度，超過裂縫裡的菌膜所能發出的光，見 <a href="#ED-05-07">ED-05-07</a>。⇒Two records from the Drowned Trench have no conventional explanation. One is a sighting: reflections that do not belong to the place drift in the water, and none could be sampled. The trench has no daylight, the surface is far above, and there is nothing nearby to be reflected. The other is the brightness of the shattered dome, which exceeds what the bacterial films in its cracks can give off; see <a href="#ED-05-07">ED-05-07</a>.
海溝的生態系不需要異常來維持，能量由熱液供應，見 <a href="#ED-08-02">ED-08-02</a>。⇒The trench's ecosystem does not need the anomaly to sustain it; its energy comes from hydrothermal vents, see <a href="#ED-08-02">ED-08-02</a>.
倒影，以及裂殼穹多出來的亮度。⇒The reflections, and the excess brightness of the shattered dome.
地球的深海有生物發光，但不會成像。⇒Living things glow in Earth's deep sea, but they do not form images.
鯨骨丘陵的異常讀數⇒The anomaly reading at Whale Bone Hill
丘陵的異常度平均為 1.5，白天約 1.0，夜間約 2.0。舊記錄寫 2，是夜間量到的讀數。草原由風、日照與啃食維持，見 <a href="#ED-05-05">ED-05-05</a>，與異常無關。⇒The anomaly index of the hills averages 1.5: about 1.0 by day and 2.0 by night. Older records give 2, a reading taken at night. The grassland is maintained by wind, daylight and grazing, see <a href="#ED-05-05">ED-05-05</a>, and has nothing to do with the anomaly.
讀數來自骸骨。巨肋獸擱淺後，遺骨埋在近海的地層裡，在黑暗中吸收並儲存滲入地下水的異常。海岸抬升、風蝕露出肋骨之後，儲存的部分才慢慢放出。骨質本身與一般骸骨相同，異常是後來吸進去的。日照與長風不斷清除，所以丘陵有很強的滲源，讀數卻不高。推定再過數千年會降到 0。⇒The reading comes from the bones. After the great-rib beasts were stranded, their remains lay buried in coastal sediment, where in the dark they absorbed and stored the anomaly that had seeped into the groundwater. Only after the coast rose and the wind exposed the ribs did the stored part begin to escape. The bone tissue itself is ordinary; the anomaly was taken up later. Daylight and steady wind keep clearing it, so the hills have a strong seep but a modest reading. It is inferred to fall to 0 within several thousand years.
攀肋藤（<a href="#ED-06-22">ED-06-22</a>）與骨衣（<a href="#ED-06-23">ED-06-23</a>）直接長在骨上，目前沒有形態異常的記錄。⇒The ribclimber vine (<a href="#ED-06-22">ED-06-22</a>) and the bone coat (<a href="#ED-06-23">ED-06-23</a>) grow directly on the bones; no abnormal forms are on record so far.
埋藏的骨骼會從地下水吸收鈾。⇒Buried bone takes up uranium from groundwater.
骸骨以相同的方式儲存異常，以及晝夜讀數的差別。⇒That the bones store the anomaly in the same way, and the difference between day and night readings.
被吸收的是什麼。⇒What it is that was absorbed.
骸骨的現實對照見 <a href="#ED-05-05">ED-05-05</a>。⇒For the real-world comparison of the bones, see <a href="#ED-05-05">ED-05-05</a>.
階段：純淨、潛伏、侵蝕、墮落、深淵之子。本資料庫只記錄觀察到的表徵與繁殖代價。⇒Stages: Pure, Latent, Eroding, Fallen, Child of the Abyss. This archive records only the traits observed and the cost to breeding.
標記附在個體的基因座位置上，不改變基因本身，隨該位置遺傳給子代，也可能擴及同一基因座的另一個位置，或在傳代時消失。與純淨個體連續配種，標記通常逐代減少。⇒The mark is attached to positions on an individual's gene loci. It does not alter the genes themselves, is passed to the young with that position, and may also spread to the other position at the same locus or vanish between generations. Repeated crosses with pure individuals usually reduce the marks generation by generation.
<b>純淨：</b> 沒有標記。⇒<b>Pure:</b> No marks.
<b>潛伏：</b> 帶有少量標記，外觀與純淨個體沒有差別，經檢定才能確認。⇒<b>Latent:</b> Carries a few marks. Looks no different from a pure individual and can be confirmed only by testing.
<b>侵蝕：</b> 標記增多，已有的深淵突變較容易表現出來。⇒<b>Eroding:</b> More marks; abyssal mutations already present show more easily.
<b>墮落：</b> 母本每窩的子代減少，在一般棲息地的存活率下降。⇒<b>Fallen:</b> The dam has fewer young per litter, and survival in ordinary habitats drops.
<b>深淵之子：</b> 標記遍及大部分基因座。每窩子代更少，並可能整窩失敗。⇒<b>Child of the Abyss:</b> Marks reach most loci. Litters are smaller still, and a whole litter may fail.
標記的傳遞與消退有常規的對應，不列為異常。誘因是出生地的異常度：讀數越高，胚胎期接觸的量越多，出生的個體標記也越多；溫度、輻射與食物都沒有對應的關係。異常如何作用在標記上，未證實。各階段的實際數值以基因庫的設定為準。⇒The passing on and fading of marks have conventional counterparts and are not listed as anomalous. The trigger is the anomaly index of the birthplace: the higher the reading, the greater the exposure as an embryo and the more marks an individual is born with; temperature, radiation and food show no matching relation. How the anomaly acts on the marks is unverified. The actual values for each stage are those set in the gene library.
不改變基因序列的標記可以傳給子代，也可以影響同一基因座的另一個等位，稱為副突變。⇒Marks that leave the gene sequence unchanged can pass to the young and can also affect the other allele at the same locus, which is called paramutation.
深淵標記的傳遞方式與副突變相同。⇒The abyss mark is passed on in the same way as a paramutation.
異常作用在標記上的方式。⇒How the anomaly acts on the marks.
副突變最早在玉米發現，小鼠也有類似的例子。⇒Paramutation was first found in maize, and mice have similar cases.
深淵突變⇒Abyssal mutations
帶有標記的個體較容易表現出來的突變，多為器官的數量、位置或結構改變。依能不能以常規的發育過程解釋，分成兩類：⇒Mutations that show more easily in marked individuals, mostly changes in the number, position or structure of organs. They fall into two classes, by whether ordinary development can explain them:
突變⇒Mutation
解釋⇒Explanation
分類⇒Class
透明體腔⇒Transparent body cavity
色素與反光層缺失，組織透光。⇒Pigment and reflective layers are missing, so tissue lets light through.
常規⇒Conventional
多眼多翼畸變⇒Multiple eyes and wings
決定器官位置的基因在錯誤的地方表現，器官重複。⇒Genes that decide the position of organs are expressed in the wrong place, and organs are duplicated.
蛛肢畸生⇒Spider-limb malformation
同上，附肢的數量與長度改變。⇒As above, with changes in the number and length of limbs.
骨骼外露⇒Exposed skeleton
骨骼露在體表而沒有感染，個體能存活。傷口與皮膚缺損都不成立。⇒Bone shows at the body surface without infection, and the individual survives. Neither a wound nor missing skin accounts for it.
虛空臍帶⇒Void umbilical
帶狀構造的另一端找不到連接處。⇒A band-like structure whose far end has no point of attachment that can be found.
溺影之瞳⇒Drowned pupils
眼部像是空洞，個體仍有視覺反應。⇒The eyes look like hollows, yet the individual still responds to visual stimuli.
潮蝕腐面⇒Tide-eaten flesh
組織呈腐蝕狀，既不擴大也不癒合。⇒Tissue looks corroded, and neither spreads nor heals.
四項異常只指外觀的成因。突變的遺傳方式與其他基因座相同，見基因庫。⇒The four anomalous items concern only the cause of their appearance. The mutations are inherited in the same way as other loci; see the gene library.
有些動物的組織天生透明。發育受到壓力時，平常隱藏的遺傳變異會表現出來。⇒Some animals have naturally transparent tissue. When development is under stress, hidden genetic variation can show itself.
前三項的成因。⇒The causes of the first three.
後四項的表徵細節，依名稱擬定。⇒The trait details of the last four, drawn up from their names.
後四項的成因。⇒The causes of the last four.
玻璃蛙休息時把紅血球收進肝臟，身體因此更透明。果蠅的一種保護蛋白受到抑制時，會出現平常看不到的畸形，之後可以遺傳。⇒Glass frogs gather their red blood cells in the liver at rest, which makes the body more transparent. When a protective protein in fruit flies is suppressed, malformations not normally seen appear and can then be inherited.
常設的異常棲息地，登錄於溫帶，異常度 0.9。溫度 14 °C，流動 0.5，食物豐度 0.6，濕度 0.5，重力 1 g，輻射 0.1。⇒A permanent anomalous habitat, registered under the temperate zone with an anomaly index of 0.9. Temperature 14 °C, flow 0.5, food abundance 0.6, humidity 0.5, gravity 1 g, radiation 0.1.
兩側立著白色的細柱與鏤空構造，柱間以橫桿相連，下段鼓起成卵形，嵌著圓形與菱形的孔。地面平坦，白色，散著黑色的不規則紋路，材質未定。⇒White slender pillars and openwork structures stand on both sides, joined by crossbars. Their lower parts swell into ovals set with round and diamond-shaped holes. The ground is flat and white, scattered with irregular black markings; its material is undetermined.
一列白色的鳥形影像懸在半空，每一隻帶著一片錯開的黑影。影像上下起伏，隊形不變，也沒有前進。本星沒有鳥類的記錄，這些影像不視為生物。空中另有淡藍灰色的光點，並不時有細長的光痕由右上往左下劃過。天空由灰藍漸變到淡紫。⇒A line of white bird-shaped images hangs in mid-air, each with an offset black shadow. They rise and fall, but the formation does not change or advance. Glaumere has no record of birds, and these images are not regarded as living things. There are also pale blue-grey points of light in the air, and now and then a thin streak of light crosses from upper right to lower left. The sky shades from grey-blue to pale violet.
日照為 0 小時，光照卻有 0.4，與白天的雨林林下相同。試過的解釋：<b>月光</b>，比日光弱數十萬倍；<b>生物發光</b>，溺影海溝以生物光為主，只有 0.02。兩者都不成立，光源未證實。⇒Daylight is 0 hours, yet light is 0.4, the same as in a rainforest understorey by day. Explanations tried: <b>moonlight</b>, hundreds of thousands of times weaker than daylight; <b>bioluminescence</b>, which gives only 0.02 in the Drowned Trench, where it is the main light. Neither holds, and the light source is unverified.
這裡沒有星光，異常只靠流動帶走，見 <a href="#ED-09-09">ED-09-09</a>。它不在任何已知的裂縫上，滲源由讀數反推約為 0.17，屬於微弱的滲出；同樣的滲出若在有日照的地方，白天的讀數會降到 0.5 左右。⇒There is no starlight here and only flow carries the anomaly away, see <a href="#ED-09-09">ED-09-09</a>. It lies on no known fissure. Working back from the reading, its seep strength is about 0.17, a faint one; under daylight, the same seep would read only about 0.5.
滿月的照度約為直射日光的四十萬分之一。⇒The illuminance of a full moon is about one four-hundred-thousandth of direct sunlight.
各項環境因子。⇒The environmental factors.
光源、鳥形影像與柱狀構造的來歷。⇒The origin of the light, the bird-shaped images and the pillar structures.
地球沒有對應的環境。⇒Earth has no corresponding environment.
暫時形成的異常棲息地，異常度 3，之後不會再出現。不屬於任何生物地理區，也不適用本資料庫的天文、地質與演化設定。⇒A temporary anomalous habitat with an anomaly index of 3 that will not appear again. It belongs to no biogeographic region, and this archive's astronomical, geological and evolutionary setting does not apply to it.
溫度 15 °C，日照 0 小時，光照 0.4，流動 0.5，食物豐度 0.6，濕度 0.5，重力 1 g，輻射 0.1。⇒Temperature 15 °C, daylight 0 hours, light 0.4, flow 0.5, food abundance 0.6, humidity 0.5, gravity 1 g, radiation 0.1.
入口是一座黑色的雕花拱門，中央垂下一根短柱。拱門立在一本攤開的手寫日記上，書頁就是地面。拱門後方是兩層針葉狀的樹影，樹影後面立著一排書，樹影間露出幾座亮著金黃燈火的尖塔建築，其中一座有圓形花窗。林間飄著黃綠色的光團。⇒The entrance is a black carved arch with a short pendant at its centre. The arch stands on an open handwritten diary, whose pages are the ground. Behind it are two layers of needle-leaved tree silhouettes with a row of books standing behind them. Between the trees show several spired buildings with golden lights, one of which has a round rose window. Yellow-green balls of light drift through the wood.
天空可見三個盈虧不同的月形，本星只有一顆月亮（<a href="#ED-02-02">ED-02-02</a>）。空中飄著許多寫了字的信紙，其間散著帶橙色反光的暗褐色小點，內容與來歷未定。天空為深靛藍色。建造者未定。⇒Three moon shapes in different phases can be seen in the sky; Glaumere has only one moon (<a href="#ED-02-02">ED-02-02</a>). Many sheets of letter paper covered in writing drift in the air, with dark brown specks that glint orange scattered among them; their content and origin are undetermined. The sky is deep indigo. The builders are undetermined.
整個棲息地。⇒The whole habitat.
不求對應，屬於規則之外的特例。⇒No counterpart is sought; it is a special case outside the rules.
探勘與登錄史⇒Survey and registry history
探勘⇒Survey
星盟探勘小隊⇒Star League survey team
登錄⇒Registry
育種中心⇒Breeding centre
飼養環境⇒Housing
養殖艙⇒Pod
配種次數⇒Breeding limit
初始 P 世代 3 次⇒3 for the initial P generation
Algarance 生物改良及育種中心⇒Algarance Bio-Enhancement & Breeding Center
於 Algarance 星域邊境的生態圈發現瑟瓦蓬蓬。⇒Discovered the Serval Puff in the biosphere of the Algarance stellar frontier.
第 01～03 章與第 05 章的測站資料歸於小隊的探勘記錄。登陸日期、人員與登陸次數未定。⇒The station data in chapters 01–03 and 05 belong to the team's survey records. The landing date, the crew and the number of landings are undetermined.
建立遺傳登錄與人工養殖系統。⇒Set up the genetic registry and the captive breeding system.
登錄以個體為單位，記錄亞種、基因型、親代與世代，資料見「遺傳登錄」各分頁。成立日期未定。⇒The registry works by individual and records subspecies, genotype, parents and generation; for the data, see the tabs under “Genetic registry”. The founding date is undetermined.
登錄個體的飼養環境。⇒The housing for registered individuals.
艙內環境可更換為不同的棲息地。個體偏好有熟悉氣味的艙室（<a href="#ED-07-04">ED-07-04</a>）。與自然分布區的差別見 <a href="#ED-05-04">ED-05-04</a>。⇒The environment inside can be changed to different habitats. Individuals prefer pods with a familiar scent (<a href="#ED-07-04">ED-07-04</a>). For how these differ from natural ranges, see <a href="#ED-05-04">ED-05-04</a>.
配種次數制度⇒Breeding limit system
每隻登錄個體有固定的剩餘配種次數，初始 P 世代為 3 次。每配種一次，雙親各扣一次；次數為 0 的個體不能再配種。設限是為了避免少數個體的後代占比過高，維持基因庫的多樣性（<a href="#ED-07-04">ED-07-04</a>）。⇒Every registered individual has a fixed number of matings left, 3 for the initial P generation. Each mating takes one from both parents, and an individual at 0 can no longer breed. The limit keeps the offspring of a few individuals from making up too large a share, and so maintains the diversity of the gene pool (<a href="#ED-07-04">ED-07-04</a>).
個體${TERMS.code}與世代⇒Individual codes and generations
個體${TERMS.code}由亞種縮寫、登錄日期與流水號組成。亞種縮寫為 BR（Boreal ssp.）、VR（Verdant ssp.）與 TV（Tidal Veil ssp.）。⇒An individual's code consists of the subspecies abbreviation, the registration date and a serial number. The abbreviations are BR (Boreal ssp.), VR (Verdant ssp.) and TV (Tidal Veil ssp.).
世代記號中，P 與 W 是創始或野生個體，F1、F2 是同一品系內的第幾代，N1、N2 是回交到背景品系的第幾代。⇒In the generation symbols, P and W are founder or wild individuals, F1 and F2 give the generation within one strain, and N1 and N2 give the generation of backcrossing to the background strain.
沿革⇒Timeline
<b>發現：</b> 星盟探勘小隊記錄到瑟瓦蓬蓬。⇒<b>Discovery:</b> The Star League survey team records the Serval Puff.
<b>命名：</b> 依外形與受驚時蓬起的被毛取俗名，見 <a href="#ED-07-02">ED-07-02</a>。⇒<b>Naming:</b> The common name is taken from its looks and from the coat that puffs up when startled; see <a href="#ED-07-02">ED-07-02</a>.
<b>登錄：</b> 育種中心建立遺傳登錄。⇒<b>Registration:</b> The breeding centre sets up the genetic registry.
<b>養殖：</b> 育種中心歷代選育的個體進入養殖艙，並訂定配種次數。⇒<b>Husbandry:</b> Individuals bred by the centre over generations move into pods, and the breeding limit is set.
`;}
function langEdb11(){return`
名詞表⇒Glossary
詞條⇒Terms
語言⇒Languages
中文／English⇒Chinese / English
暫譯⇒Provisional
舊稱⇒Former names
狀態⇒Status
星球與環境 ｜ ENGLISH ｜ 見⇒Planet and environment ｜ ENGLISH ｜ See
異常與登錄 ｜ ENGLISH ｜ 見⇒Anomaly and registry ｜ ENGLISH ｜ See
植物 ｜ ENGLISH ｜ 見⇒Plants ｜ ENGLISH ｜ See
動物與共生體 ｜ ENGLISH ｜ 見⇒Animals and symbionts ｜ ENGLISH ｜ See
舊稱 ｜ 現在的說法⇒Former names ｜ Current wording
光合共生，見 <a href="#ED-08-03">ED-08-03</a>。基因庫 Chl 仍用此名⇒Photosymbiosis; see <a href="#ED-08-03">ED-08-03</a>. The gene library still uses the old name for Chl
已撤銷。本星沒有環，見 <a href="#ED-02-07">ED-02-07</a>⇒Withdrawn. Glaumere has no ring; see <a href="#ED-02-07">ED-02-07</a>
熱液與化能菌，見 <a href="#ED-03-04">ED-03-04</a>、<a href="#ED-08-02">ED-08-02</a>⇒Hydrothermal vents and chemosynthetic bacteria; see <a href="#ED-03-04">ED-03-04</a>, <a href="#ED-08-02">ED-08-02</a>
物種名錄與親緣樹⇒Species list and family tree
收錄⇒Included
32 種，另列 11 類⇒32 species, plus 11 groups
主幹⇒Main stem
種下⇒Below species
亞種 4／生態型 3⇒4 subspecies / 3 ecotypes
分類依據⇒Basis
依形態安排，名稱均為暫名，沒有遺傳資料；目、科尚未劃分⇒Arranged by form; all names are provisional and there are no genetic data. Orders and families have not been separated yet
階層⇒Rank
學名（拉丁）⇒Scientific name (Latin)
下屬種數⇒Species
細菌類比⇒Bacterium analogues
類⇒Group
兩支⇒Two lineages
絲菌類比⇒Fungal analogues
殼衣<small>與光合生物共生</small>⇒Crust lichen analogue<small>in symbiosis with photosynthetic organisms</small>
種⇒Species
光軸植物與近親⇒Axiphytes and relatives
單細胞與薄層類⇒Single-celled and thin-layer forms
含光合共生體⇒Includes photosymbionts
型⇒Type
＋7 暫名⇒+7 prov.
造礁類<small>固著群體</small>⇒Reef builders<small>sessile colonies</small>
門⇒Phylum
脊索類比⇒Chordate analogues
＋4 暫名⇒+4 prov.
六鰭類<small>三對偶鰭</small>⇒Hexapterygians<small>three pairs of fins</small>
海生的各支⇒Marine lineages
只有骸骨⇒Bones only
影像記錄⇒Images on record
四足背翼類⇒Dorsal-winged tetrapods
絲被恆溫類⇒Warm-blooded, filament-coated group
指名亞種<small>模式型</small>⇒Nominate subspecies<small>type form</small>
未定<small>BR ｜ Boreal ssp.</small>⇒Undetermined<small>BR ｜ Boreal ssp.</small>
未定<small>VR ｜ Verdant ssp.</small>⇒Undetermined<small>VR ｜ Verdant ssp.</small>
未定<small>TV ｜ Tidal Veil ssp.</small>⇒Undetermined<small>TV ｜ Tidal Veil ssp.</small>
篩選列（接主程式後啟用）⇒Filter bar (active once connected to the main program)
階層：全部 ▾⇒Rank: all ▾
棲息地：全部 ▾⇒Habitat: all ▾
狀態：全部 ▾⇒Status: all ▾
搜尋⇒Search
接主程式後啟用⇒Active once connected to the main program
條目${TERMS.code}⇒Entry code
生活型⇒Life form
分類地位⇒Classification
登錄狀態⇒Registry status
瑟瓦蓬蓬<small>Serval Puff</small>⇒Serval Puff
六鰭類<small>絲被恆溫類</small>⇒Hexapterygians<small>warm-blooded, filament-coated group</small>
依亞種：陸生、林棲、水生⇒By subspecies: land, forest, water
依亞種⇒By subspecies
未描述 <span class="draft">草案</span>⇒Undescribed <span class="draft">Draft</span>
已登錄⇒Registered
高處才分枝的喬木⇒Tree that branches only high up
蓮座＋一根短軸，頂上一圈苞⇒Rosette with a short axis and a ring of bracts on top
踩潮樹<small>w_stilt ｜ 生態型 13a～c</small>⇒Tidewalker tree<small>w_stilt ｜ ecotypes 13a–c</small>
支柱根喬木⇒Tree on prop roots
從基部生長的長帶，成林，靠浮力直立⇒Long ribbons growing from the base, forming forests, upright by buoyancy
叉骨枝<small>t_fork</small>⇒Forkbone branch<small>t_fork</small>
二叉分枝的鈣化硬枝⇒Hard calcified branches that fork in two
影扇<small>t_fan</small>⇒Shadow fan<small>t_fan</small>
斜伸的柄上互生圓片⇒Alternate discs on a slanting stalk
基部一圈苞，一根長柄吊一顆大光囊⇒A ring of bracts at the base and one long stalk hanging a large lumen sac
沉壺<small>t_urn</small>⇒Sunken urn<small>t_urn</small>
貼底的膨大儲體，壺口朝上⇒Swollen storage body on the bottom, mouth facing up
成片的細絲叢⇒Clumps of fine filaments in swathes
骨星<small>b_star</small>⇒Bonestar<small>b_star</small>
草間的低矮叢⇒Low tufts among the grass
池盞<small>b_cup</small>⇒Pool bowl<small>b_cup</small>
水窪邊的蓮座，中央一只杯⇒Rosette beside pools with a cup at its centre
纏著巨肋往上爬的細藤⇒Slender vine that climbs by winding around the great ribs
骨衣<small>b_crust</small>⇒Bone coat<small>b_crust</small>
覆在肋骨下段的殼狀複合體⇒Crust-like composite over the lower ribs
高出樹冠的巨木⇒Giant tree rising above the canopy
埋在沙中的節狀儲體⇒Jointed storage body buried in sand
成排的弓形長帶⇒Bow-shaped long ribbons in rows
貼近冰面的細絲叢⇒Clumps of fine filaments close to the ice
潮井邊的壺形儲體⇒Urn-shaped storage body beside tide wells
叢生的鈣化硬枝⇒Clustered, hard calcified branches
靠浮囊直立的帶叢⇒Ribbon clumps held upright by float bladders
貼著瀑布垂掛的長帶⇒Long ribbons hanging along waterfalls
臺階縫隙裡的低矮叢⇒Low tufts in the cracks of terraces
雪白的二叉枝，成林⇒Snow-white forking branches, forming groves
池邊的白色盞⇒White bowl beside pools
正午張開的盞⇒Bowl that opens at noon
半埋在泥裡的成串圓節⇒String of round joints half buried in mud
窄錐形的常綠樹⇒Evergreen tree shaped like a narrow cone
秋季變色的落葉喬木⇒Deciduous tree whose leaves change colour in autumn
附生在岩壁的垂燈⇒Hanging lamp growing on rock walls
結皮<small>Teal crust</small>⇒Teal crust
覆在地面的殼狀複合體⇒Crust-like composite covering the ground
冷光體<small>自由生活、專性各一支</small>⇒Cold-light symbiont<small>one free-living and one obligate lineage</small>
住在光囊，或瑟瓦蓬蓬的皮膚光帶⇒Lives in lumen sacs or in the skin light-bands of the Serval Puff
隨宿主⇒With the host
住在海溝植物的培養腔⇒Lives in the culture chambers of trench plants
住在 Verdant ssp. 的毛被與皮膚⇒Lives in the coat and skin of Verdant ssp.
小型，體外有分節的硬殼⇒Small, with a jointed hard shell outside the body
其餘未定⇒The rest undetermined
巨肋獸<small>暫名</small>⇒Great-rib beast<small>provisional name</small>
海生，大型⇒Marine, large
海溝魚群<small>暫名</small>⇒Trench fish-like shoals<small>provisional name</small>
海生，成群⇒Marine, in shoals
礁區魚群<small>暫名</small>⇒Reef fish-like shoals<small>provisional name</small>
樹冠滑翔類<small>Canopy glider</small>⇒Canopy glider
在樹冠上空滑翔⇒Glides above the canopy
潮篩<small>Tide sieve</small>⇒Tide sieve
固著，橫對潮流濾食⇒Sessile, filter-feeds broadside to the current
螺階<small>Helix stair</small>⇒Helix stair
固著，螺旋斜盤⇒Sessile, slanting discs in a spiral
固著在冰底，往下垂⇒Sessile on the underside of the ice, hanging down
欄位規格樣張：每筆物種資料都照這張的欄位⇒Specimen of the field format: every species record uses the fields on this card
02 分類 ｜ TAXONOMY⇒02 Classification ｜ TAXONOMY
域⇒Domain
<i>未定</i> 未定⇒<i>Undetermined</i> Undetermined
界⇒Kingdom
<i>未定</i> 動物⇒<i>Undetermined</i> Animals
<i>未定</i> 脊索類比⇒<i>Undetermined</i> Chordate analogues
<i>未定</i> 六鰭類⇒<i>Undetermined</i> Hexapterygians
目⇒Order
科⇒Family
屬⇒Genus
<i>未定</i> 瑟瓦蓬蓬<small>Serval Puff</small>⇒<i>Undetermined</i> Serval Puff
<i>未定</i> 未定<small>指名亞種（模式型）</small><small>BR Boreal ssp.</small><small>VR Verdant ssp.</small><small>TV Tidal Veil ssp.</small>⇒<i>Undetermined</i> Undetermined<small>Nominate subspecies (type form)</small><small>BR Boreal ssp.</small><small>VR Verdant ssp.</small><small>TV Tidal Veil ssp.</small>
變種⇒Variety
分類地位 <em class="tg" style="background:var(--bg);color:var(--ink)">未描述</em> <span class="draft">草案</span>⇒Classification <em class="tg" style="background:var(--bg);color:var(--ink)">Undescribed</em> <span class="draft">Draft</span>
01 命名⇒01 Naming
<i>未定</i>（屬名＋種小名）⇒<i>Undetermined</i> (genus + species epithet)
命名者與年份⇒Author and year
俗名／英文名⇒Common / English name
異名（曾用名）⇒Synonyms (former names)
語源⇒Etymology
Serval（藪貓）＋ Puff（絨球）→ <a href="#ED-07-02">ED-07-02</a>⇒Serval + Puff (fluffy ball) → <a href="#ED-07-02">ED-07-02</a>
名稱狀態⇒Name status
暫名 <span class="draft">草案</span>⇒Provisional <span class="draft">Draft</span>
03 模式與鑑別⇒03 Type and diagnosis
模式產地⇒Type locality
模式標本${TERMS.code}⇒Type specimen code
鑑別特徵⇒Diagnostic features
大型耳廓、修長四肢，受驚或愉悅時蓬起的被毛與胸鬃 → <a href="#ED-07-02">ED-07-02</a> <span class="draft">草案</span>⇒Large ears, long slender limbs, and a coat and chest ruff that puff up when startled or happy → <a href="#ED-07-02">ED-07-02</a> <span class="draft">Draft</span>
體型尺寸⇒Body size
與藪貓相近：肩高約 54–62 公分，體重約 7–18 公斤；亞種間的差異未定⇒Similar to a serval: shoulder height about 54–62 cm, weight about 7–18 kg; differences between subspecies undetermined
04 分布與生態⇒04 Range and ecology
<a href="#ch-05">ED-05</a> ST.1／ST.2／ST.3／ST.6／ST.10／ST.14／ST.15（依亞種）⇒<a href="#ch-05">ED-05</a> ST.1 / ST.2 / ST.3 / ST.6 / ST.10 / ST.14 / ST.15 (by subspecies)
高山／雨林／水域邊緣／熱帶森林／溪瀑／寒帶森林／溫帶森林⇒High mountain / Rainforest / Water margin / Tropical forest / Streams and falls / Boreal forest / Temperate forest
依亞種：Boreal 陸生、Verdant 棲於山區與森林、Tidal Veil 水生 <span class="draft">草案</span>⇒By subspecies: Boreal on land, Verdant in mountains and forests, Tidal Veil in water <span class="draft">Draft</span>
營養方式／食性⇒Nutrition / Diet
Verdant ssp. 食節肢類比與樹液，兼行光合共生；Boreal ssp. 食雪下的節肢類比；Tidal Veil ssp. 食小型水生六鰭類與濾食動物 → <a href="#ED-07-07">ED-07-07</a> <span class="draft">草案</span>⇒Verdant ssp. eats arthropod analogues and sap and also has photosymbiosis; Boreal ssp. eats arthropod analogues under the snow; Tidal Veil ssp. eats small aquatic hexapterygians and filter feeders → <a href="#ED-07-07">ED-07-07</a> <span class="draft">Draft</span>
有性生殖，XY 性別決定（基因庫）⇒Sexual reproduction, XY sex determination (gene library)
共生與相互關係⇒Symbioses and interactions
冷光體 → <a href="#ED-07-06">ED-07-06</a>；光合共生體 → <a href="#ED-08-03">ED-08-03</a> <span class="draft">草案</span>⇒Cold-light symbiont → <a href="#ED-07-06">ED-07-06</a>; photosymbiont → <a href="#ED-08-03">ED-08-03</a> <span class="draft">Draft</span>
活動時段／物候⇒Active hours / Phenology
05 登錄⇒05 Registry
首次記錄⇒First record
星盟探勘小隊 ｜ 日期未定 → <a href="#ED-10-01">ED-10-01</a>⇒Star League survey team ｜ date undetermined → <a href="#ED-10-01">ED-10-01</a>
可否馴化⇒Can be domesticated
可 → <a href="#ch-07">ED-07 可馴化生物</a>⇒Yes → <a href="#ch-07">ED-07 Domesticable animals</a>
保育／管制等級⇒Conservation / Control status
圖版 07-1～07-3⇒Plates 07-1 to 07-3
同源與趨同⇒Homology and convergence
<b>同源</b>，由同一個祖先器官變成：⇒<b>Homology</b>, from one ancestral organ:
<b>光囊：</b> 垂燈樹的光珠、骨星的白色小球、釣燈的大燈、沉壺壺口的一圈，都是光囊。踩潮樹的浮囊是充氣的不育光囊。⇒<b>Lumen sacs:</b> The light beads of the lantern-veil tree, the small white globes of the bonestar, the big lamp of the lure lamp and the ring at the mouth of the sunken urn are all lumen sacs. The float bladders of the tidewalker tree are gas-filled sterile lumen sacs.
<b>光珠絲：</b> 垂燈樹（<a href="#ED-06-10">ED-06-10</a>）與攀肋藤（<a href="#ED-06-22">ED-06-22</a>）同屬木軸綱，垂絲是同一種構造。⇒<b>Lumen strands:</b> The lantern-veil tree (<a href="#ED-06-10">ED-06-10</a>) and the ribclimber vine (<a href="#ED-06-22">ED-06-22</a>) both belong to the wood-axis class, and their hanging strands are the same structure.
<b>苞盞：</b> 聚光盞（<a href="#ED-06-12">ED-06-12</a>）與池盞（<a href="#ED-06-21">ED-06-21</a>）是近親，前者在高山聚熱，後者在水窪邊接水。⇒<b>Bract bowls:</b> The lightbowl (<a href="#ED-06-12">ED-06-12</a>) and the pool bowl (<a href="#ED-06-21">ED-06-21</a>) are close relatives; the former gathers heat on high mountains, the latter collects water beside pools.
<b>翼：</b> 瑟瓦蓬蓬的薄膜翼與羽翼是同一個器官，見 <a href="#ED-07-10">ED-07-10</a>。⇒<b>Wings:</b> The membrane wing and the feathered wing of the Serval Puff are the same organ; see <a href="#ED-07-10">ED-07-10</a>.
<b>趨同</b>，來源不同而長成相似的樣子：⇒<b>Convergence</b>, alike but from different sources:
<b>海溝的白色：</b> 溺影海溝的五種植物分屬四個綱，各自失去色素。⇒<b>White in the trench:</b> The five plants of the Drowned Trench belong to four classes and lost their pigment separately.
<b>儲體：</b> 節儲綱以外的綱也有膨大的儲體，見 <a href="#ED-06-05">ED-06-05</a>。⇒<b>Storage bodies:</b> Classes other than the node-store class also have swollen storage bodies; see <a href="#ED-06-05">ED-06-05</a>.
<b>與地球生物的相似：</b> 瑟瓦蓬蓬與哺乳類、木軸綱與地球的喬木，都沒有親緣關係。⇒<b>Likeness to life on Earth:</b> The Serval Puff is not related to mammals, nor is the wood-axis class to Earth's trees.
親緣的安排。⇒The arrangement of kinship.
同源與趨同的判斷，依形態推定。⇒The judgements of homology and convergence, inferred from form.
地球的闊葉至少在四個類群裡各自演化出來。⇒Broad leaves on Earth evolved separately in at least four groups.
現實對照與參考文獻⇒Real-world comparison and references
文獻⇒References
62 筆⇒62 items
核對⇒Checking
多數只到書目⇒Mostly bibliography only
引用與核對⇒Citation and checking
各條目的「現實對照」列出地球上的對應例子與文獻${TERMS.code}（R 加數字），書目見 <a href="#ED-13-03">ED-13-03</a>。設定類別的定義見 <a href="#ED-00-07">ED-00-07</a>。⇒“Real-world comparison” in each entry lists the counterparts on Earth and the reference codes (R plus a number); for the bibliography see <a href="#ED-13-03">ED-13-03</a>. For the definition of the setting categories see <a href="#ED-00-07">ED-00-07</a>.
文獻支持的是地球上的事實，不是本星的設定。一篇文獻能說明某種現象存在，不能證明本星也如此。⇒The references support facts about Earth, not the setting of this planet. A paper can show that a phenomenon exists; it cannot prove that Glaumere is the same.
多數文獻只核對到書目：確認該文存在，主題與結論符合引用的方向，沒有讀全文。例外標在各筆下方。${TERMS.code}不連續，缺號是查過而沒有採用的文獻。寫「文獻：未附」的條目，依據是一般知識或由本星的數值推算。⇒Most references were checked only at the bibliographic level: that the paper exists and that its topic and conclusions fit the way it is cited, without reading the full text. Exceptions are noted under each item. The codes are not continuous; missing numbers are papers that were checked but not used. Entries marked “References: none given” rest on general knowledge or on calculation from the planet's own values.
解釋最牽強的設定⇒The most strained parts of the setting
以下各項有解釋，但解釋不完整。它們不列為異常，因為異常只用於 <a href="#ED-09-08">ED-09-08</a> 所列的範圍。⇒The following have an explanation, but an incomplete one. They are not listed as anomalous, because “anomalous” is used only within the scope set out in <a href="#ED-09-08">ED-09-08</a>.
<b>與哺乳類的相似：</b> 趨同與選育不足以說明臉部相似的程度，見 <a href="#ED-07-11">ED-07-11</a>。⇒<b>Likeness to mammals:</b> Convergence and selective breeding are not enough to account for how similar the face is; see <a href="#ED-07-11">ED-07-11</a>.
<b>一日 26 小時：</b> 需要假設自轉的減速比預期慢，見 <a href="#ED-02-01">ED-02-01</a>。⇒<b>A 26-hour day:</b> The slowing of the rotation has to be assumed slower than expected; see <a href="#ED-02-01">ED-02-01</a>.
<b>孟德爾遺傳：</b> 外星生物剛好是二倍體並依孟德爾遺傳，只能設定，見 <a href="#ED-07-03">ED-07-03</a>。⇒<b>Mendelian inheritance:</b> That alien life happens to be diploid and to follow Mendelian inheritance can only be set as a premise; see <a href="#ED-07-03">ED-07-03</a>.
<b>裂殼穹的外形：</b> 像薄殼，不像熱液煙囪，見 <a href="#ED-05-07">ED-05-07</a>。⇒<b>The shape of the shattered dome:</b> It looks like a thin shell, not a vent chimney; see <a href="#ED-05-07">ED-05-07</a>.
<b>葉與苞：</b> 與地球植物的葉與花很像，以趨同解釋，見 <a href="#ED-06-01">ED-06-01</a>。⇒<b>Leaves and bracts:</b> They closely resemble the leaves and flowers of Earth plants, which is explained by convergence; see <a href="#ED-06-01">ED-06-01</a>.
<b>幾乎都會發光的植物：</b> 地球沒有整個類群都發光的例子，見 <a href="#ED-06-02">ED-06-02</a>。⇒<b>Plants that nearly all glow:</b> Earth has no example of an entire group that glows; see <a href="#ED-06-02">ED-06-02</a>.
<b>冰上的植物：</b> 地球沒有大型植物長在冰上，見 <a href="#ED-06-28">ED-06-28</a>。⇒<b>Plants on ice:</b> No large plant on Earth grows on ice; see <a href="#ED-06-28">ED-06-28</a>.
<b>陸上的化能林：</b> 有日光可用卻不行光合作用，理由最弱，見 <a href="#ED-05-14">ED-05-14</a>。⇒<b>Chemosynthetic groves on land:</b> Daylight is available but not used for photosynthesis, and the reason is the weakest; see <a href="#ED-05-14">ED-05-14</a>.
<b>礁的顏色層：</b> 色素要留在骨骼裡很久才看得到，見 <a href="#ED-05-11">ED-05-11</a>。⇒<b>The reef's colour layers:</b> Pigments must stay in the skeleton for a long time to be visible; see <a href="#ED-05-11">ED-05-11</a>.
文獻清單⇒List of references
核對：全文（部分）　｜　引用：<a href="#ED-02-02">ED-02-02</a>⇒Checked: full text (part) ｜ Cited in: <a href="#ED-02-02">ED-02-02</a>
核對：書目　｜　引用：<a href="#ED-01-01">ED-01-01</a>⇒Checked: bibliography only ｜ Cited in: <a href="#ED-01-01">ED-01-01</a>
核對：書目　｜　引用：<a href="#ED-01-03">ED-01-03</a>⇒Checked: bibliography only ｜ Cited in: <a href="#ED-01-03">ED-01-03</a>
核對：全文（部分）　｜　引用：<a href="#ED-01-03">ED-01-03</a>、<a href="#ED-02-07">ED-02-07</a>⇒Checked: full text (part) ｜ Cited in: <a href="#ED-01-03">ED-01-03</a>, <a href="#ED-02-07">ED-02-07</a>
Pecaut M. J., Mamajek E. E. (2013). 矮星的色溫序列；Mamajek 的 K2V 筆記。https://www.pas.rochester.edu/~emamajek/spt/K2V.txt<small>核對：數值部分為二手　｜　引用：<a href="#ED-01-01">ED-01-01</a></small>⇒Pecaut M. J., Mamajek E. E. (2013). Colour–temperature sequence of dwarf stars; Mamajek's notes on K2V. https://www.pas.rochester.edu/~emamajek/spt/K2V.txt<small>Checked: some values second-hand ｜ Cited in: <a href="#ED-01-01">ED-01-01</a></small>
Kopparapu R. K. 等 (2013). Habitable zones around main-sequence stars: new estimates. ApJ 765:131. https://arxiv.org/abs/1301.6674；係數用 Kopparapu 等 (2014) ApJL 787:L29. https://arxiv.org/abs/1404.5292<small>核對：書目　｜　引用：<a href="#ED-02-05">ED-02-05</a>、<a href="#ED-03-02">ED-03-02</a></small>⇒Kopparapu R. K. et al. (2013). Habitable zones around main-sequence stars: new estimates. ApJ 765:131. https://arxiv.org/abs/1301.6674; coefficients from Kopparapu et al. (2014) ApJL 787:L29. https://arxiv.org/abs/1404.5292<small>Checked: bibliography only ｜ Cited in: <a href="#ED-02-05">ED-02-05</a>, <a href="#ED-03-02">ED-03-02</a></small>
Rimmer P. B. 等 (2018). The origin of RNA precursors on exoplanets. Science Advances 4:eaar3302. https://arxiv.org/abs/1808.02718<small>核對：書目　｜　引用：<a href="#ED-01-01">ED-01-01</a>、<a href="#ED-04-03">ED-04-03</a></small>⇒Rimmer P. B. et al. (2018). The origin of RNA precursors on exoplanets. Science Advances 4:eaar3302. https://arxiv.org/abs/1808.02718<small>Checked: bibliography only ｜ Cited in: <a href="#ED-01-01">ED-01-01</a>, <a href="#ED-04-03">ED-04-03</a></small>
核對：書目　｜　引用：<a href="#ED-04-04">ED-04-04</a>⇒Checked: bibliography only ｜ Cited in: <a href="#ED-04-04">ED-04-04</a>
Kiang N. Y. 等 (2007). Spectral signatures of photosynthesis. I／II. Astrobiology 7(1):222–251、252–274. https://arxiv.org/abs/astro-ph/0701391<small>核對：書目　｜　引用：<a href="#ED-06-04">ED-06-04</a></small>⇒Kiang N. Y. et al. (2007). Spectral signatures of photosynthesis. I / II. Astrobiology 7(1):222–251, 252–274. https://arxiv.org/abs/astro-ph/0701391<small>Checked: bibliography only ｜ Cited in: <a href="#ED-06-04">ED-06-04</a></small>
Arp T. B. 等 (2020). Quieting a noisy antenna reproduces photosynthetic light-harvesting spectra. Science 368:1490–1495. https://arxiv.org/abs/1912.12281<small>核對：書目　｜　引用：<a href="#ED-06-04">ED-06-04</a></small>⇒Arp T. B. et al. (2020). Quieting a noisy antenna reproduces photosynthetic light-harvesting spectra. Science 368:1490–1495. https://arxiv.org/abs/1912.12281<small>Checked: bibliography only ｜ Cited in: <a href="#ED-06-04">ED-06-04</a></small>
核對：書目　｜　引用：<a href="#ED-06-04">ED-06-04</a>、<a href="#ED-06-19">ED-06-19</a>、<a href="#ED-06-38">ED-06-38</a>⇒Checked: bibliography only ｜ Cited in: <a href="#ED-06-04">ED-06-04</a>, <a href="#ED-06-19">ED-06-19</a>, <a href="#ED-06-38">ED-06-38</a>
核對：摘要　｜　引用：<a href="#ED-09-05">ED-09-05</a>、<a href="#ED-09-09">ED-09-09</a>⇒Checked: abstract ｜ Cited in: <a href="#ED-09-05">ED-09-05</a>, <a href="#ED-09-09">ED-09-09</a>
核對：書目　｜　引用：<a href="#ED-09-09">ED-09-09</a>⇒Checked: bibliography only ｜ Cited in: <a href="#ED-09-09">ED-09-09</a>
核對：摘要　｜　引用：<a href="#ED-09-09">ED-09-09</a>⇒Checked: abstract ｜ Cited in: <a href="#ED-09-09">ED-09-09</a>
核對：摘要　｜　引用：<a href="#ED-06-12">ED-06-12</a>⇒Checked: abstract ｜ Cited in: <a href="#ED-06-12">ED-06-12</a>
Oliveira A. G. 等 (2015). Circadian control sheds light on fungal bioluminescence. Current Biology. https://pmc.ncbi.nlm.nih.gov/articles/PMC4382382；反例：Omphalotus nidiformis 的研究（IMA Fungus, 2016）<small>核對：書目　｜　引用：<a href="#ED-06-02">ED-06-02</a>、<a href="#ED-06-10">ED-06-10</a>、<a href="#ED-06-20">ED-06-20</a>、<a href="#ED-08-01">ED-08-01</a>、<a href="#ED-06-36">ED-06-36</a></small>⇒Oliveira A. G. et al. (2015). Circadian control sheds light on fungal bioluminescence. Current Biology. https://pmc.ncbi.nlm.nih.gov/articles/PMC4382382; counterexample: study of Omphalotus nidiformis (IMA Fungus, 2016)<small>Checked: bibliography only ｜ Cited in: <a href="#ED-06-02">ED-06-02</a>, <a href="#ED-06-10">ED-06-10</a>, <a href="#ED-06-20">ED-06-20</a>, <a href="#ED-08-01">ED-08-01</a>, <a href="#ED-06-36">ED-06-36</a></small>
Tomescu A. M. F. (2009). Megaphylls, microphylls and the evolution of leaf development. Trends in Plant Science 14:5–12；Boyce C. K., Knoll A. H. (2002). Paleobiology 28:70–100；頂枝學說：Zimmermann W. (1930) Die Phylogenie der Pflanzen、(1952) Palaeobotanist 1:456–470<small>核對：書目　｜　引用：<a href="#ED-06-01">ED-06-01</a>、<a href="#ED-06-10">ED-06-10</a>、<a href="#ED-06-15">ED-06-15</a>、<a href="#ED-12-04">ED-12-04</a></small>⇒Tomescu A. M. F. (2009). Megaphylls, microphylls and the evolution of leaf development. Trends in Plant Science 14:5–12; Boyce C. K., Knoll A. H. (2002). Paleobiology 28:70–100; telome theory: Zimmermann W. (1930) Die Phylogenie der Pflanzen, (1952) Palaeobotanist 1:456–470<small>Checked: bibliography only ｜ Cited in: <a href="#ED-06-01">ED-06-01</a>, <a href="#ED-06-10">ED-06-10</a>, <a href="#ED-06-15">ED-06-15</a>, <a href="#ED-12-04">ED-12-04</a></small>
Beatty J. T. 等 (2005). An obligately photosynthetic bacterial anaerobe from a deep-sea hydrothermal vent. PNAS 102:9306–9310. https://pmc.ncbi.nlm.nih.gov/articles/PMC1166624<small>核對：書目　｜　引用：<a href="#ED-05-07">ED-05-07</a></small>⇒Beatty J. T. et al. (2005). An obligately photosynthetic bacterial anaerobe from a deep-sea hydrothermal vent. PNAS 102:9306–9310. https://pmc.ncbi.nlm.nih.gov/articles/PMC1166624<small>Checked: bibliography only ｜ Cited in: <a href="#ED-05-07">ED-05-07</a></small>
Kelley D. S. 等 (2005). A serpentinite-hosted ecosystem: the Lost City hydrothermal field. Science 307:1428–1434.<small>核對：全文（部分）　｜　引用：<a href="#ED-03-04">ED-03-04</a>、<a href="#ED-04-03">ED-04-03</a>、<a href="#ED-05-07">ED-05-07</a>、<a href="#ED-06-15">ED-06-15</a></small>⇒Kelley D. S. et al. (2005). A serpentinite-hosted ecosystem: the Lost City hydrothermal field. Science 307:1428–1434.<small>Checked: full text (part) ｜ Cited in: <a href="#ED-03-04">ED-03-04</a>, <a href="#ED-04-03">ED-04-03</a>, <a href="#ED-05-07">ED-05-07</a>, <a href="#ED-06-15">ED-06-15</a></small>
核對：書目　｜　引用：<a href="#ED-05-06">ED-05-06</a>、<a href="#ED-06-14">ED-06-14</a>、<a href="#ED-06-16">ED-06-16</a>、<a href="#ED-08-02">ED-08-02</a>、<a href="#ED-06-34">ED-06-34</a>⇒Checked: bibliography only ｜ Cited in: <a href="#ED-05-06">ED-05-06</a>, <a href="#ED-06-14">ED-06-14</a>, <a href="#ED-06-16">ED-06-16</a>, <a href="#ED-08-02">ED-08-02</a>, <a href="#ED-06-34">ED-06-34</a>
Merckx V.（編）(2013). Mycoheterotrophy: The Biology of Plants Living on Fungi. Springer。種數出自 Jacquemyn、Merckx (2019)，由 2020 年的回顧轉述<small>核對：書目；種數為二手　｜　引用：<a href="#ED-06-03">ED-06-03</a>、<a href="#ED-08-02">ED-08-02</a>、<a href="#ED-06-33">ED-06-33</a></small>⇒Merckx V. (ed.) (2013). Mycoheterotrophy: The Biology of Plants Living on Fungi. Springer. Species count from Jacquemyn, Merckx (2019), as quoted in a 2020 review<small>Checked: bibliography only; species count second-hand ｜ Cited in: <a href="#ED-06-03">ED-06-03</a>, <a href="#ED-08-02">ED-08-02</a>, <a href="#ED-06-33">ED-06-33</a></small>
Kerney R. 等 (2011). Intracellular invasion of green algae in a salamander host. PNAS 108:6497–6502. https://pmc.ncbi.nlm.nih.gov/articles/PMC3080989<small>核對：書目　｜　引用：<a href="#ED-07-07">ED-07-07</a>、<a href="#ED-08-03">ED-08-03</a></small>⇒Kerney R. et al. (2011). Intracellular invasion of green algae in a salamander host. PNAS 108:6497–6502. https://pmc.ncbi.nlm.nih.gov/articles/PMC3080989<small>Checked: bibliography only ｜ Cited in: <a href="#ED-07-07">ED-07-07</a>, <a href="#ED-08-03">ED-08-03</a></small>
Suutari M. 等 (2010). BMC Evolutionary Biology 10:86（樹懶毛的綠藻）；Pauli J. N. 等 (2014). A syndrome of mutualism reinforces the lifestyle of a sloth. Proc. R. Soc. B 281:20133006<small>核對：書目　｜　引用：<a href="#ED-07-07">ED-07-07</a>、<a href="#ED-08-03">ED-08-03</a></small>⇒Suutari M. et al. (2010). BMC Evolutionary Biology 10:86 (green algae in sloth hair); Pauli J. N. et al. (2014). A syndrome of mutualism reinforces the lifestyle of a sloth. Proc. R. Soc. B 281:20133006<small>Checked: bibliography only ｜ Cited in: <a href="#ED-07-07">ED-07-07</a>, <a href="#ED-08-03">ED-08-03</a></small>
Buffa V., Frey E., Steyer J.-S., Laurin M. (2022). Journal of Vertebrate Paleontology 42(1):e2108713；Pritchard 等 (2021). PeerJ 9:e11413<small>核對：書目　｜　引用：<a href="#ED-07-09">ED-07-09</a></small>⇒Buffa V., Frey E., Steyer J.-S., Laurin M. (2022). Journal of Vertebrate Paleontology 42(1):e2108713; Pritchard et al. (2021). PeerJ 9:e11413<small>Checked: bibliography only ｜ Cited in: <a href="#ED-07-09">ED-07-09</a></small>
核對：書目　｜　引用：<a href="#ED-07-09">ED-07-09</a>⇒Checked: bibliography only ｜ Cited in: <a href="#ED-07-09">ED-07-09</a>
Bachtrog D. 等 (2014). Sex determination: why so many ways of doing it? PLoS Biology 12:e1001899. https://pmc.ncbi.nlm.nih.gov/articles/PMC4077654<small>核對：書目　｜　引用：<a href="#ED-07-12">ED-07-12</a></small>⇒Bachtrog D. et al. (2014). Sex determination: why so many ways of doing it? PLoS Biology 12:e1001899. https://pmc.ncbi.nlm.nih.gov/articles/PMC4077654<small>Checked: bibliography only ｜ Cited in: <a href="#ED-07-12">ED-07-12</a></small>
Mou C. 等 (2011). Cryptic patterning of avian skin confers a developmental facility for loss of neck feathering. PLoS Biology. https://pmc.ncbi.nlm.nih.gov/articles/PMC3057954<small>核對：書目　｜　引用：<a href="#ED-07-10">ED-07-10</a></small>⇒Mou C. et al. (2011). Cryptic patterning of avian skin confers a developmental facility for loss of neck feathering. PLoS Biology. https://pmc.ncbi.nlm.nih.gov/articles/PMC3057954<small>Checked: bibliography only ｜ Cited in: <a href="#ED-07-10">ED-07-10</a></small>
核對：書目　｜　引用：<a href="#ED-07-10">ED-07-10</a>⇒Checked: bibliography only ｜ Cited in: <a href="#ED-07-10">ED-07-10</a>
Küpper C. 等 (2016). A supergene determines highly divergent male reproductive morphs in the ruff. Nature Genetics 48:79–83；Lamichhaney S. 等 (2016) 同期 84–88<small>核對：書目　｜　引用：<a href="#ED-07-08">ED-07-08</a></small>⇒Küpper C. et al. (2016). A supergene determines highly divergent male reproductive morphs in the ruff. Nature Genetics 48:79–83; Lamichhaney S. et al. (2016) same issue, 84–88<small>Checked: bibliography only ｜ Cited in: <a href="#ED-07-08">ED-07-08</a></small>
Colosimo P. F. 等 (2005). Widespread parallel evolution in sticklebacks by repeated fixation of Ectodysplasin alleles. Science 307:1928–1933<small>核對：摘要　｜　引用：<a href="#ED-07-08">ED-07-08</a></small>⇒Colosimo P. F. et al. (2005). Widespread parallel evolution in sticklebacks by repeated fixation of Ectodysplasin alleles. Science 307:1928–1933<small>Checked: abstract ｜ Cited in: <a href="#ED-07-08">ED-07-08</a></small>
核對：書目　｜　引用：<a href="#ED-07-04">ED-07-04</a>、<a href="#ED-07-11">ED-07-11</a>⇒Checked: bibliography only ｜ Cited in: <a href="#ED-07-04">ED-07-04</a>, <a href="#ED-07-11">ED-07-11</a>
Baker L. J. 等 (2019). Diverse deep-sea anglerfishes share a genetically reduced luminous symbiont that is acquired from the environment. eLife 8:e47606.<small>核對：書目　｜　引用：<a href="#ED-06-17">ED-06-17</a>、<a href="#ED-07-06">ED-07-06</a>、<a href="#ED-08-01">ED-08-01</a></small>⇒Baker L. J. et al. (2019). Diverse deep-sea anglerfishes share a genetically reduced luminous symbiont that is acquired from the environment. eLife 8:e47606.<small>Checked: bibliography only ｜ Cited in: <a href="#ED-06-17">ED-06-17</a>, <a href="#ED-07-06">ED-07-06</a>, <a href="#ED-08-01">ED-08-01</a></small>
Pyenson N. D. 等 (2014). Repeated mass strandings of Miocene marine mammals from Atacama Region of Chile point to sudden death at sea. Proc. R. Soc. B 281:20133316. https://pmc.ncbi.nlm.nih.gov/articles/PMC3953850<small>核對：書目　｜　引用：<a href="#ED-05-05">ED-05-05</a></small>⇒Pyenson N. D. et al. (2014). Repeated mass strandings of Miocene marine mammals from Atacama Region of Chile point to sudden death at sea. Proc. R. Soc. B 281:20133316. https://pmc.ncbi.nlm.nih.gov/articles/PMC3953850<small>Checked: bibliography only ｜ Cited in: <a href="#ED-05-05">ED-05-05</a></small>
核對：書目　｜　引用：<a href="#ED-06-23">ED-06-23</a>、<a href="#ED-08-04">ED-08-04</a>⇒Checked: bibliography only ｜ Cited in: <a href="#ED-06-23">ED-06-23</a>, <a href="#ED-08-04">ED-08-04</a>
核對：書目　｜　引用：<a href="#ED-09-03">ED-09-03</a>、<a href="#ED-09-07">ED-09-07</a>⇒Checked: bibliography only ｜ Cited in: <a href="#ED-09-03">ED-09-03</a>, <a href="#ED-09-07">ED-09-07</a>
Taboada C. 等 (2022). Glassfrogs conceal blood in their liver to maintain transparency. Science. https://doi.org/10.1126/science.abl6620<small>核對：書目　｜　引用：<a href="#ED-09-07">ED-09-07</a></small>⇒Taboada C. et al. (2022). Glassfrogs conceal blood in their liver to maintain transparency. Science. https://doi.org/10.1126/science.abl6620<small>Checked: bibliography only ｜ Cited in: <a href="#ED-09-07">ED-09-07</a></small>
核對：摘要　｜　引用：<a href="#ED-03-03">ED-03-03</a>⇒Checked: abstract ｜ Cited in: <a href="#ED-03-03">ED-03-03</a>
Skinner R. H., Nelson C. J. (1995). Crop Science 35:4–10（禾草）；Steinbiß 與 Schmitz (1974). Helgoländer wiss. Meeresunters. 26:134–152（海帶）<small>核對：摘要　｜　引用：<a href="#ED-06-01">ED-06-01</a>、<a href="#ED-06-14">ED-06-14</a>、<a href="#ED-06-19">ED-06-19</a>、<a href="#ED-06-30">ED-06-30</a>、<a href="#ED-06-31">ED-06-31</a></small>⇒Skinner R. H., Nelson C. J. (1995). Crop Science 35:4–10 (grasses); Steinbiß and Schmitz (1974). Helgoländer wiss. Meeresunters. 26:134–152 (kelp)<small>Checked: abstract ｜ Cited in: <a href="#ED-06-01">ED-06-01</a>, <a href="#ED-06-14">ED-06-14</a>, <a href="#ED-06-19">ED-06-19</a>, <a href="#ED-06-30">ED-06-30</a>, <a href="#ED-06-31">ED-06-31</a></small>
Egbert K. J., Martin C. E., Vogelmann T. C. (2008). J. Exp. Bot. 59:1863；Martin C. E. 等 (2013). Plant Biology 15:243<small>核對：摘要　｜　引用：<a href="#ED-06-11">ED-06-11</a></small>⇒Egbert K. J., Martin C. E., Vogelmann T. C. (2008). J. Exp. Bot. 59:1863; Martin C. E. et al. (2013). Plant Biology 15:243<small>Checked: abstract ｜ Cited in: <a href="#ED-06-11">ED-06-11</a></small>
Berger A. 等 (2021). 火體蟲發光共生菌，Frontiers in Marine Science, doi:10.3389/fmars.2021.606818；Koga R. 等 (2012). PNAS 109:E1230（蚜蟲 Buchnera 傳給胚胎）<small>核對：全文或摘要　｜　引用：<a href="#ED-07-06">ED-07-06</a>、<a href="#ED-08-01">ED-08-01</a></small>⇒Berger A. et al. (2021). Luminous symbionts of pyrosomes, Frontiers in Marine Science, doi:10.3389/fmars.2021.606818; Koga R. et al. (2012). PNAS 109:E1230 (aphid Buchnera passed to embryos)<small>Checked: full text or abstract ｜ Cited in: <a href="#ED-07-06">ED-07-06</a>, <a href="#ED-08-01">ED-08-01</a></small>
Yang Z. 等 (2019). Nature Ecology &amp; Evolution 3:24–30；反方：Unwin D. M., Martill D. M. (2020). 同刊 4:1590<small>核對：摘要　｜　引用：<a href="#ED-07-11">ED-07-11</a></small>⇒Yang Z. et al. (2019). Nature Ecology &amp; Evolution 3:24–30; opposing view: Unwin D. M., Martill D. M. (2020). same journal 4:1590<small>Checked: abstract ｜ Cited in: <a href="#ED-07-11">ED-07-11</a></small>
Sallembien Q. 等 (2022). Chem. Soc. Rev. 51:3436–3476<small>核對：摘要　｜　引用：<a href="#ED-04-02">ED-04-02</a></small>⇒Sallembien Q. et al. (2022). Chem. Soc. Rev. 51:3436–3476<small>Checked: abstract ｜ Cited in: <a href="#ED-04-02">ED-04-02</a></small>
Gaillard F., Scaillet B., Arndt N. T. (2011). Nature 478:229；Lyons T. W. 等 (2014). Nature 506:307–315<small>核對：摘要　｜　引用：<a href="#ED-04-05">ED-04-05</a></small>⇒Gaillard F., Scaillet B., Arndt N. T. (2011). Nature 478:229; Lyons T. W. et al. (2014). Nature 506:307–315<small>Checked: abstract ｜ Cited in: <a href="#ED-04-05">ED-04-05</a></small>
Nürnberg D. J. 等 (2018). Photochemistry beyond the red limit in chlorophyll f–containing photosystems. Science 360:1210–1213；Kühl M. 等 (2020). eLife 9:e50871<small>核對：摘要　｜　引用：<a href="#ED-05-08">ED-05-08</a></small>⇒Nürnberg D. J. et al. (2018). Photochemistry beyond the red limit in chlorophyll f–containing photosystems. Science 360:1210–1213; Kühl M. et al. (2020). eLife 9:e50871<small>Checked: abstract ｜ Cited in: <a href="#ED-05-08">ED-05-08</a></small>
Rodriguez-Caballero E. 等 (2018). Dryland photoautotrophic soil surface communities endangered by global change. Nature Geoscience 11:185–189<small>核對：書目；12% 為他文轉引　｜　引用：<a href="#ED-05-09">ED-05-09</a></small>⇒Rodriguez-Caballero E. et al. (2018). Dryland photoautotrophic soil surface communities endangered by global change. Nature Geoscience 11:185–189<small>Checked: bibliography only; the 12% figure is quoted from another paper ｜ Cited in: <a href="#ED-05-09">ED-05-09</a></small>
核對：摘要　｜　引用：<a href="#ED-05-09">ED-05-09</a>、<a href="#ED-06-26">ED-06-26</a>⇒Checked: abstract ｜ Cited in: <a href="#ED-05-09">ED-05-09</a>, <a href="#ED-06-26">ED-06-26</a>
Joshi M. M., Haberle R. M. (2012). Astrobiology 12:3–8；Shields A. L. 等 (2013). Astrobiology 13:715–739<small>核對：摘要；主題為 M 型星　｜　引用：<a href="#ED-05-10">ED-05-10</a></small>⇒Joshi M. M., Haberle R. M. (2012). Astrobiology 12:3–8; Shields A. L. et al. (2013). Astrobiology 13:715–739<small>Checked: abstract; topic is M-type stars ｜ Cited in: <a href="#ED-05-10">ED-05-10</a></small>
Williamson C. J. 等 (2020). Algal photophysiology drives darkening and melt of the Greenland Ice Sheet. PNAS 117:5694–5705；Peter E. K. 等 (2024). Metabolomics 20:98<small>核對：摘要　｜　引用：<a href="#ED-05-10">ED-05-10</a></small>⇒Williamson C. J. et al. (2020). Algal photophysiology drives darkening and melt of the Greenland Ice Sheet. PNAS 117:5694–5705; Peter E. K. et al. (2024). Metabolomics 20:98<small>Checked: abstract ｜ Cited in: <a href="#ED-05-10">ED-05-10</a></small>
Cook J. 等 (2016). Cryoconite: the dark biological secret of the cryosphere. Progress in Physical Geography 40:66–111<small>核對：摘要　｜　引用：<a href="#ED-05-10">ED-05-10</a></small>⇒Cook J. et al. (2016). Cryoconite: the dark biological secret of the cryosphere. Progress in Physical Geography 40:66–111<small>Checked: abstract ｜ Cited in: <a href="#ED-05-10">ED-05-10</a></small>
Salih A. 等 (2000). Fluorescent pigments in corals are photoprotective. Nature 408:850–853<small>核對：書目　｜　引用：<a href="#ED-05-11">ED-05-11</a>、<a href="#ED-07-13">ED-07-13</a></small>⇒Salih A. et al. (2000). Fluorescent pigments in corals are photoprotective. Nature 408:850–853<small>Checked: bibliography only ｜ Cited in: <a href="#ED-05-11">ED-05-11</a>, <a href="#ED-07-13">ED-07-13</a></small>
Smith E. G. 等 (2013). Coral Reefs 32:463–474<small>核對：摘要　｜　引用：<a href="#ED-05-11">ED-05-11</a>、<a href="#ED-07-13">ED-07-13</a></small>⇒Smith E. G. et al. (2013). Coral Reefs 32:463–474<small>Checked: abstract ｜ Cited in: <a href="#ED-05-11">ED-05-11</a>, <a href="#ED-07-13">ED-07-13</a></small>
核對：摘要　｜　引用：<a href="#ED-05-08">ED-05-08</a>⇒Checked: abstract ｜ Cited in: <a href="#ED-05-08">ED-05-08</a>
核對：摘要　｜　引用：<a href="#ED-05-11">ED-05-11</a>⇒Checked: abstract ｜ Cited in: <a href="#ED-05-11">ED-05-11</a>
核對：摘要　｜　引用：<a href="#ED-05-13">ED-05-13</a>⇒Checked: abstract ｜ Cited in: <a href="#ED-05-13">ED-05-13</a>
Kraus E. A. 等 (2021). Molecular evidence for an active microbial methane cycle in subsurface serpentinite-hosted groundwaters in the Samail Ophiolite, Oman. Applied and Environmental Microbiology 87:e02068-20<small>核對：摘要　｜　引用：<a href="#ED-05-14">ED-05-14</a></small>⇒Kraus E. A. et al. (2021). Molecular evidence for an active microbial methane cycle in subsurface serpentinite-hosted groundwaters in the Samail Ophiolite, Oman. Applied and Environmental Microbiology 87:e02068-20<small>Checked: abstract ｜ Cited in: <a href="#ED-05-14">ED-05-14</a></small>
核對：摘要　｜　引用：<a href="#ED-05-15">ED-05-15</a>⇒Checked: abstract ｜ Cited in: <a href="#ED-05-15">ED-05-15</a>
核對：摘要　｜　引用：<a href="#ED-05-18">ED-05-18</a>、<a href="#ED-07-14">ED-07-14</a>⇒Checked: abstract ｜ Cited in: <a href="#ED-05-18">ED-05-18</a>, <a href="#ED-07-14">ED-07-14</a>
核對：摘要　｜　引用：<a href="#ED-05-18">ED-05-18</a>⇒Checked: abstract ｜ Cited in: <a href="#ED-05-18">ED-05-18</a>
核對：摘要　｜　引用：<a href="#ED-05-19">ED-05-19</a>⇒Checked: abstract ｜ Cited in: <a href="#ED-05-19">ED-05-19</a>
核對：摘要　｜　引用：<a href="#ED-05-17">ED-05-17</a>、<a href="#ED-06-38">ED-06-38</a>⇒Checked: abstract ｜ Cited in: <a href="#ED-05-17">ED-05-17</a>, <a href="#ED-06-38">ED-06-38</a>
核對：摘要　｜　引用：<a href="#ED-05-19">ED-05-19</a>、<a href="#ED-06-39">ED-06-39</a>⇒Checked: abstract ｜ Cited in: <a href="#ED-05-19">ED-05-19</a>, <a href="#ED-06-39">ED-06-39</a>
`;}
function langEdb06(){return`
植物相⇒Flora
光軸植物⇒Axiphytes
繁殖器官⇒Reproductive organs
冷光體、化能菌⇒Cold-light symbionts, chemosynthetic bacteria
逐種條目⇒Species entries
圖鑑圖⇒Field guide plates
垂燈樹 生態照片⇒Lantern-veil tree, habitat photograph
野外攝影 ｜ ED-06-10 垂燈樹 ｜ ST.2 綠幕林冠⇒Field photograph ｜ ED-06-10 Lantern-veil tree ｜ ST.2 Green-Veil Canopy
圖版 06-10 垂燈樹⇒Plate 06-10 Lantern-veil tree
圖版 06-11 節潮筍⇒Plate 06-11 Tidejoint shoot
圖版 06-12 聚光盞⇒Plate 06-12 Lightbowl
圖版 06-13 踩潮樹⇒Plate 06-13 Tidewalker tree
當地光合植物的主幹類群。一切器官都由「軸」演變而來：軸壓扁、軸間長出薄膜成為葉，膨大成為儲體，往下長成為支柱。原始的類群仍只有軸，沒有葉。⇒The main group of photosynthetic plants here. Every organ developed from the axis: axes flattened and joined by thin membrane became leaves, swollen axes became storage bodies, and axes growing downwards became props. The most primitive groups still have only axes and no leaves.
分枝是二叉，每次一分為二。木軸綱的分叉一強一弱，強的一支連成主幹。帶葉綱的生長帶在基部，尖端被風、啃食或潮水磨掉後仍能繼續生長。本章所稱的葉、幹、根、藤都由軸變成，沿用這些字只為描述外形。⇒Branching is forked, splitting in two each time. In the wood-axis class, one arm of each fork is strong and the other weak, and the strong arms join into a trunk. In the ribbon class the growth zone is at the base, so growth continues after the tip is worn away by wind, grazing or tides. The leaves, trunks, roots and vines in this chapter are all modified axes; the words are used only to describe appearance.
地球的葉由分枝的軸演變而來，闊葉至少在四個類群裡各自出現。⇒Earth's leaves developed from branching axes, and broad leaves arose separately in at least four groups.
光軸植物走過同樣的路。⇒The axiphytes followed the same path.
地球最早的陸生植物只有二叉分枝的軸，沒有葉也沒有根。禾草的葉與海帶的葉片都由基部的居間生長帶延長。⇒The earliest land plants on Earth had only forked axes, with neither leaves nor roots. Grass leaves and kelp blades both lengthen from an intercalary growth zone at the base.
沒有花。繁殖器官是孢子囊，外包一層養著冷光體的組織，用光引來傳播者。各綱的光囊同源，來自共同的祖先。⇒There are no flowers. The reproductive organ is a spore case wrapped in a layer of tissue that houses cold-light symbionts, and its light attracts dispersers. The lumen sacs of all classes are homologous and come from a common ancestor.
光囊的位置因棲息地而異：林下的掛在枝下，海溝的懸在軸端，草原的舉出草面。靠風散布的伏風絲已失去光囊。骨衣不是光軸植物，沒有光囊。傳播者推定是節肢類比等小型動物，種類未定。⇒The position of the lumen sac depends on the habitat: under the branches in forest shade, at the end of an axis in the trench, held above the grass on the grassland. Windbow grass, which spreads by wind, has lost its lumen sacs. Bone coat is not an axiphyte and has none. The dispersers are thought to be small animals such as arthropod analogues; the kinds are undetermined.
夜晚 13 小時、林下昏暗，環境中藍綠光又少，冷光因此容易看見，見 <a href="#ED-02-03">ED-02-03</a> 與 <a href="#ED-08-01">ED-08-01</a>。⇒Nights last 13 hours, the forest floor is dim, and there is little blue-green light around, so cold light is easy to see; see <a href="#ED-02-03">ED-02-03</a> and <a href="#ED-08-01">ED-08-01</a>.
有些發光真菌只在夜間發光，引來昆蟲，推定有助於散布孢子。⇒Some luminous fungi glow only at night and attract insects, which is thought to help spread their spores.
光囊的構造與功能。幾乎整個類群都發光是牽強處，地球沒有這樣的例子。⇒The structure and function of the lumen sac. That almost the whole group glows is a strained point; Earth has no such case.
地球的陸生植物沒有天然會發光的種類。另一種發光菇的實驗沒有引來昆蟲，這個功能並非所有發光真菌都有。⇒No land plant on Earth glows naturally. Experiments with another luminous mushroom attracted no insects, so not all luminous fungi have this function.
五個綱⇒Five classes
特徵⇒Features
種類⇒Species
原軸綱<br><i>Protocladopsida</i>⇒Axis class<br><i>Protocladopsida</i>
只有二叉的軸，沒有葉⇒Only forked axes, no leaves
叉骨枝（<a href="#ED-06-15">ED-06-15</a>）、叉骨藻（<a href="#ED-06-29">ED-06-29</a>）、白枝（<a href="#ED-06-33">ED-06-33</a>）⇒Forkbone branch (<a href="#ED-06-15">ED-06-15</a>), forkbone weed (<a href="#ED-06-29">ED-06-29</a>), whitebranch (<a href="#ED-06-33">ED-06-33</a>)
帶葉綱<br><i>Taeniopsida</i>⇒Ribbon class<br><i>Taeniopsida</i>
由基部推出帶或絲，尖端最老⇒Ribbons or threads pushed out from the base, oldest at the tip
溺紗帶（<a href="#ED-06-14">ED-06-14</a>）、伏風絲（<a href="#ED-06-19">ED-06-19</a>）、骨星（<a href="#ED-06-20">ED-06-20</a>）、霧絲（<a href="#ED-06-26">ED-06-26</a>）、絲旌草（<a href="#ED-06-27">ED-06-27</a>）、珠簾（<a href="#ED-06-30">ED-06-30</a>）、瀑簾（<a href="#ED-06-31">ED-06-31</a>）、泉緣星（<a href="#ED-06-32">ED-06-32</a>）⇒Drowned-gauze ribbon (<a href="#ED-06-14">ED-06-14</a>), windbow grass (<a href="#ED-06-19">ED-06-19</a>), bonestar (<a href="#ED-06-20">ED-06-20</a>), fogcomb (<a href="#ED-06-26">ED-06-26</a>), silk-pennant grass (<a href="#ED-06-27">ED-06-27</a>), bead-curtain ribbon (<a href="#ED-06-30">ED-06-30</a>), cascade veil (<a href="#ED-06-31">ED-06-31</a>), springrim star (<a href="#ED-06-32">ED-06-32</a>)
節儲綱<br><i>Tamiarthropsida</i>⇒Node-store class<br><i>Tamiarthropsida</i>
軸分節或起稜，膨大成儲體⇒Axis jointed or ribbed, swollen into a storage body
節潮筍（<a href="#ED-06-11">ED-06-11</a>）、沉壺（<a href="#ED-06-18">ED-06-18</a>）、窗節（<a href="#ED-06-25">ED-06-25</a>）、冰燈壺（<a href="#ED-06-28">ED-06-28</a>）、夜珠（<a href="#ED-06-36">ED-06-36</a>）⇒Tidejoint shoot (<a href="#ED-06-11">ED-06-11</a>), sunken urn (<a href="#ED-06-18">ED-06-18</a>), windowed joint (<a href="#ED-06-25">ED-06-25</a>), ice-lantern urn (<a href="#ED-06-28">ED-06-28</a>), night bead (<a href="#ED-06-36">ED-06-36</a>)
盞葉綱<br><i>Cyathopsida</i>⇒Bowl-leaf class<br><i>Cyathopsida</i>
羽狀脈的葉，一圈苞圍成盞⇒Feather-veined leaves, with a ring of bracts forming a bowl
聚光盞（<a href="#ED-06-12">ED-06-12</a>）、影扇（<a href="#ED-06-16">ED-06-16</a>）、釣燈（<a href="#ED-06-17">ED-06-17</a>）、池盞（<a href="#ED-06-21">ED-06-21</a>）、泉盞（<a href="#ED-06-34">ED-06-34</a>）、午盞（<a href="#ED-06-35">ED-06-35</a>）、響燈（<a href="#ED-06-39">ED-06-39</a>）⇒Lightbowl (<a href="#ED-06-12">ED-06-12</a>), shadow fan (<a href="#ED-06-16">ED-06-16</a>), lure lamp (<a href="#ED-06-17">ED-06-17</a>), pool bowl (<a href="#ED-06-21">ED-06-21</a>), spring chalice (<a href="#ED-06-34">ED-06-34</a>), noon cup (<a href="#ED-06-35">ED-06-35</a>), sounding lamp (<a href="#ED-06-39">ED-06-39</a>)
木軸綱<br><i>Dendropsida</i>⇒Wood-axis class<br><i>Dendropsida</i>
軸木質化，小葉⇒Woody axes, small leaves
垂燈樹（<a href="#ED-06-10">ED-06-10</a>）、踩潮樹（<a href="#ED-06-13">ED-06-13</a>）、攀肋藤（<a href="#ED-06-22">ED-06-22</a>）、突冠樹（<a href="#ED-06-24">ED-06-24</a>）、刺葉樹（<a href="#ED-06-37">ED-06-37</a>）、換葉樹（<a href="#ED-06-38">ED-06-38</a>）⇒Lantern-veil tree (<a href="#ED-06-10">ED-06-10</a>), tidewalker tree (<a href="#ED-06-13">ED-06-13</a>), ribclimber vine (<a href="#ED-06-22">ED-06-22</a>), crownbreaker tree (<a href="#ED-06-24">ED-06-24</a>), spineleaf tree (<a href="#ED-06-37">ED-06-37</a>), turnleaf tree (<a href="#ED-06-38">ED-06-38</a>)
依形態安排，名稱均為暫名。骨衣（<a href="#ED-06-23">ED-06-23</a>）屬於殼衣，不在五個綱之內，見 <a href="#ED-08-04">ED-08-04</a>。溺影海溝的五種分屬四個綱，各自失去捕光色素，白色是趨同的結果。氫泉白林的白枝與泉盞、響燈洞窟的響燈也是白色，原因相同。⇒Arranged by form; all names are provisional. Bone coat (<a href="#ED-06-23">ED-06-23</a>) is a crust lichen analogue and lies outside the five classes; see <a href="#ED-08-04">ED-08-04</a>. The five species of the Drowned Trench belong to four classes and lost their light-harvesting pigments separately; their whiteness is convergence. The whitebranch and spring chalice of the Hydrogen-Spring White Grove and the sounding lamp of the Sounding-Lamp Cavern are white for the same reason.
分類的安排與名稱，依各種的形態推定，沒有遺傳資料。⇒The arrangement and names of the classes, inferred from the form of each species; there are no genetic data.
海溝植物的白色為趨同。⇒The white of the trench plants is convergence.
地球的植物放棄光合作用、改由真菌供養，發生過 40 次以上，各自變成白色或淡色。⇒Plants on Earth have given up photosynthesis to be fed by fungi more than 40 times, each time turning white or pale.
植被的顏色⇒The colour of vegetation
主星的光偏紅、藍光少。主要的捕光色素是吸收橙紅光的藻膽素類，不另外製造吸收藍光的色素，反射出來的藍光與綠光合成水青色。各區的深淺如下：⇒The host star's light is reddish and poor in blue. The main light-harvesting pigments are bilin pigments, which absorb orange-red light. No separate pigments are made to absorb blue, so the reflected blue and green combine into teal. The depth of colour varies by region as follows:
雨林光照 0.4，捕光色素加到最多，葉色偏深青到靛藍。高山光強而低溫，色素很少，厚蠟被把光散射，呈淡冰藍。溺影海溝的植物不行光合作用，不留色素，由白到淡藍，見 <a href="#ED-08-02">ED-08-02</a>。⇒In the rainforest, at a light level of 0.4, light-harvesting pigments are at their densest and leaves range from deep teal to indigo. On high mountains the light is strong and the temperature low; there is little pigment, and a thick wax coat scatters light, giving a pale ice blue. Plants of the Drowned Trench do not photosynthesise and keep no pigment, ranging from white to pale blue; see <a href="#ED-08-02">ED-08-02</a>.
鯨骨丘陵的植物偏黃綠。藻膽素類與蛋白質結合，製造時很耗氮。草原光照 0.75，光線充足，植物又要在啃食後快速重長，缺的是氮。植物因此把藻膽素類減到最少，露出其餘色素的黃綠色。⇒Plants of Whale Bone Hill lean yellow-green. Bilin pigments are bound to protein, and making them takes a lot of nitrogen. The grassland has plenty of light, at 0.75, but its plants must regrow quickly after grazing, and nitrogen is what they lack. They therefore keep bilin pigments to a minimum, exposing the yellow-green of the remaining pigments.
赤道低地林的樹冠頂層有蠟被，呈淡水青色。霧岸沙漠與極冠冰原的植物色素濃，呈深水青色，在有霧或日照的短時間內盡量捕光。彩骨礁的植物維持水青色；礁上的粉、紫、黃是動物的顏色，見 <a href="#ED-05-11">ED-05-11</a>。⇒The top of the canopy in the Equatorial Lowland Forest has a wax coat and looks pale teal. Plants of the Fogshore Desert and the Polar Crown Icefield are dense in pigment and deep teal, catching as much light as they can in the short periods of fog or sun. Plants of the Painted-Bone Reef stay teal; the pink, purple and yellow of the reef are the colours of animals, see <a href="#ED-05-11">ED-05-11</a>.
氫泉白林的植物在強光下仍是白色，因為它們不行光合作用，見 <a href="#ED-05-14">ED-05-14</a>。熱泉臺地與正時潮原的色帶是微生物墊的顏色，不是植物的顏色。⇒Plants of the Hydrogen-Spring White Grove are white even in strong light because they do not photosynthesise; see <a href="#ED-05-14">ED-05-14</a>. The colour bands of the Hot Spring Terraces and the Fixed-Hour Tideflat are the colours of microbial mats, not of plants.
霜刺林的植物終年深青色。褪青林的換葉樹是唯一隨季節變色的種類：秋季收回藻膽素類裡的氮，葉由水青褪成黃綠，再轉橙黃，見 <a href="#ED-05-17">ED-05-17</a>。⇒Plants of the Frostspine Forest are deep teal all year. The turnleaf tree of the Fading-Teal Forest is the only species that changes colour with the seasons: in autumn it withdraws the nitrogen from its bilin pigments, and the leaves fade from teal to yellow-green and then to orange-yellow; see <a href="#ED-05-17">ED-05-17</a>.
捕光色素的吸收範圍與環境光譜有關。地球的藍綠菌缺氮時會分解藻膽素類，顏色由藍綠轉為黃綠。⇒What light-harvesting pigments absorb is related to the spectrum of the surroundings. Earth's cyanobacteria break down their bilin pigments when short of nitrogen and turn from blue-green to yellow-green.
各區的顏色。牽強程度中：高山與草原同為強光環境，前者靠蠟被、後者減少色素，差別推定來自溫度與啃食。⇒The colours of each region. Strain: medium. High mountain and grassland are both bright, yet the first relies on a wax coat and the second on less pigment; the difference is attributed to temperature and grazing.
地球的藍綠菌以藻膽素類吸收橙紅光，因此呈藍綠色。有研究者認為植物不太可能呈藍色，因為藍光能量高、值得利用；本星的藍光太少，是不同之處。⇒Cyanobacteria on Earth absorb orange-red light with bilin pigments and so look blue-green. Some researchers think plants are unlikely to be blue, because blue light is high in energy and worth using; Glaumere differs in having too little blue light.
儲存器官⇒Storage organs
除了森林、溪瀑、熱泉、氫泉、洞窟、冰棚與彩骨礁，各區都有把軸的某一段膨大成儲體的種類：節潮筍存在節裡，沉壺幾乎整株都是儲體。用途依棲息地而不同：高山度過寒冷的季節，水域邊緣應付潮位與鹽分，草原供啃食後重長，海溝應付熱液滲出量的起伏。⇒Except in the forests, streams and falls, hot springs, hydrogen springs, cavern, ice shelf and Painted-Bone Reef, every region has species with some part of the axis swollen into a storage body: the tidejoint shoot stores in its joints, and the sunken urn is almost entirely storage. The use depends on the habitat: getting through the cold season on high mountains, coping with tide level and salt at the water margin, regrowing after grazing on the grassland, and riding out the rise and fall of vent seepage in the trench.
霧岸沙漠的窗節用儲體存水，極冠冰原的冰燈壺用來度過極夜。ST.1 至 ST.5 之中，推算的儲存壓力以溺影海溝最高（0.94），其次為高山（0.84）。⇒The windowed joint of the Fogshore Desert stores water, and the ice-lantern urn of the Polar Crown Icefield uses its store to survive polar night. Among ST.1 to ST.5, the calculated storage pressure is highest in the Drowned Trench (0.94), followed by the high mountain (0.84).
儲體的用途，由各區的環境因子推得。⇒The use of storage bodies, inferred from the environmental factors of each region.
地球的植物同樣以膨大的莖或根度過寒冷、乾旱與啃食。⇒Plants on Earth likewise survive cold, drought and grazing with swollen stems or roots.
體形與環境⇒Body form and environment
風大的高山與草原，植株貼地或順風倒伏。雨林與水域邊緣有喬木，前者分枝高，後者以支柱根把樹冠架在大潮線以上。海溝水流緩，長帶由浮力支撐，可達十幾公尺。沙漠的植物大半埋在沙下，冰原的植物聚在潮井邊，礁上的植物順著潮流的方向彎，溪瀑的長帶貼著岩壁垂下。⇒On windy mountains and grassland, plants hug the ground or lie over with the wind. The rainforest and water margin have trees; the former branch high up, and the latter raise their crowns above the spring tide line on prop roots. Water in the trench moves slowly, and long ribbons held up by buoyancy reach more than ten metres. Desert plants are mostly buried in sand, plants of the icefield gather beside tide wells, reef plants bend along the line of the tide, and the long ribbons of streams and falls hang down against the rock.
同一種零件也會在不同棲息地重複出現，光珠絲即見於垂燈樹與攀肋藤。⇒The same part can also turn up in different habitats: lumen strands occur in both the lantern-veil tree and the ribclimber vine.
體形由風、潮水與浮力推得。⇒Body form is inferred from wind, tide and buoyancy.
地球的高山植物多貼地，紅樹有支柱根，巨藻靠浮力直立。⇒Alpine plants on Earth mostly hug the ground, mangroves have prop roots, and giant kelp stands up by buoyancy.
野外攝影 ｜ ED-06-10 垂燈樹⇒Field photograph ｜ ED-06-10 Lantern-veil tree
垂燈樹 可轉動的模型⇒Lantern-veil tree, rotatable model
3D ｜ 拖曳轉動⇒3D ｜ Drag to rotate
圖版 06-10 →⇒Plate 06-10 →
雨林（ST.2 綠幕林冠）⇒Rainforest (ST.2 Green-Veil Canopy)
光器亮度⇒Light organ brightness
能長多高⇒Height potential
<b>體制</b>高處才分枝的喬木⇒<b>Body plan</b>A tree that branches only high up
體制⇒Body plan
<b>演化理由</b>林冠層擋光，光器掛在枝下才看得到：枝端垂下成串的光珠絲，每顆光珠是一個光囊。⇒<b>Evolutionary reason</b>The canopy blocks the light, so light organs are only visible hanging below the branches: strings of lumen strands hang from the branch tips, and each light bead is a lumen sac.
演化理由⇒Evolutionary reason
高處才分枝的單幹⇒Single trunk that branches only high up
枝端垂下成串光珠絲⇒Strings of lumen strands hang from the branch tips
每顆光珠是一個光囊⇒Each light bead is a lumen sac
光器掛在枝下、朝下發光⇒Light organs hang below the branches and shine downwards
小葉密布枝端，色深，收林下弱光⇒Small leaves crowd the branch tips, dark in colour to catch weak understorey light
營養方式⇒Nutrition
光合⇒Photosynthesis
冷光體（光囊）⇒Cold-light symbionts (lumen sac)
主要色素⇒Main pigments
藻膽素類，量最多⇒Bilin pigments, at their densest
光囊期（開花期）⇒Lumen sac season (flowering season)
全年，夜間最亮⇒All year, brightest at night
毒性⇒Toxicity
未查到⇒Not found
光囊引來傳播者帶走孢子⇒Lumen sacs attract dispersers that carry the spores
可否食用⇒Edible
不可⇒No
分布與棲地⇒Range and habitat
綠幕林冠（ST.2），成片生長，是構成林冠的喬木。林下光照 0.4，幼株長期生活在樹蔭裡。水域邊緣沒有記錄。⇒Green-Veil Canopy (ST.2), growing in stands; the tree that forms the canopy. Light in the understorey is 0.4, and young plants live in shade for a long time. No records from the water margin.
單幹直立，基部略粗，離地高處才開始分枝，每次一分為二，一強一弱，沒有一根到頂的中軸。小葉密布枝端，藍綠到靛黑。枝下垂著細絲，絲上成串的光珠各是一個光囊，光朝下。⇒A single upright trunk, slightly thicker at the base, starts to branch only high above the ground. Each fork splits in two, one strong and one weak, with no central axis running to the top. Small leaves crowd the branch tips, blue-green to indigo-black. Fine strands hang below the branches, and each of the beads strung on them is a lumen sac, shining downwards.
生活史⇒Life history
光囊全年都有，夜間最亮。孢子成熟後由傳播者帶走，落在林下萌發。幼株先長高、後分枝，枝條伸進林冠層以後才垂出光珠絲。舊絲整條脫落，枝端再長出新絲。⇒Lumen sacs are present all year, brightest at night. Ripe spores are carried off by dispersers and germinate where they fall on the forest floor. Young plants gain height first and branch later; lumen strands hang only after the branches reach the canopy. Old strands drop off whole, and new ones grow from the branch tips.
與其他物種的關係⇒Relations with other species
光珠的光來自冷光體（<a href="#ED-08-01">ED-08-01</a>）。光珠絲與攀肋藤（<a href="#ED-06-22">ED-06-22</a>）的是同一種零件。是否為 Verdant ssp. 採食樹液的樹種，尚未證實。⇒The light of the beads comes from cold-light symbionts (<a href="#ED-08-01">ED-08-01</a>). The lumen strands are the same part as those of the ribclimber vine (<a href="#ED-06-22">ED-06-22</a>). Whether this is the tree whose sap Verdant ssp. feeds on is not confirmed.
同源器官⇒Homologous organs
光珠絲與攀肋藤的同源。小葉由軸壓扁而成。⇒The lumen strands are homologous with those of the ribclimber vine. The small leaves are flattened axes.
主幹與葉由軸演變而來；光珠掛在林冠下，讓林下的傳播者看見。⇒The trunk and leaves developed from axes; the light beads hang below the canopy so that dispersers in the understorey can see them.
地球的樹木也由沒有主幹的二叉植物演變而來。有些發光真菌在夜間以光引來昆蟲。⇒Trees on Earth also developed from forked plants without trunks. Some luminous fungi attract insects with light at night.
節潮筍 生態照片⇒Tidejoint shoot, habitat photograph
野外攝影 ｜ ED-06-11 節潮筍⇒Field photograph ｜ ED-06-11 Tidejoint shoot
節潮筍 可轉動的模型⇒Tidejoint shoot, rotatable model
圖版 06-11 →⇒Plate 06-11 →
水域邊緣（ST.3 紗潮淺灘）⇒Water margin (ST.3 Veiltide Shallows)
儲存⇒Storage
<b>體制</b>節狀肉質軸，沒有葉⇒<b>Body plan</b>Jointed fleshy axis, leafless
<b>演化理由</b>每節是一個生長單位，鹽存滿了整節脫落。⇒<b>Evolutionary reason</b>Each joint is a unit of growth, and drops off whole once it is full of salt.
每節是一個生長單位⇒Each joint is a unit of growth
鹽存滿了整節脫落⇒Joints drop off whole once full of salt
軸身儲水⇒The axis stores water
成叢直立⇒Upright, in clumps
藻膽素類⇒Bilin pigments
大潮前後⇒Around spring tide
脫落的鹽節有刺激性⇒Shed salt joints are irritant
脫落的節隨潮漂走再生根⇒Shed joints drift off with the tide and root again
嫩節可，需去鹽⇒Young joints yes, once desalted
紗潮淺灘（ST.3）的潮間帶泥灘，多在踩潮樹林的外緣，退潮時整叢露出。⇒Intertidal mudflats of Veiltide Shallows (ST.3), mostly along the outer edge of tidewalker tree stands; whole clumps are exposed at low tide.
數根軸成叢直立，由深色細柄托起一段段相疊的肉質節，往頂端收細。表面青綠到藍綠，每節有成排的橢圓淺色斑。沒有葉，光合由節進行。淺斑推定是沒有色素的窗，讓光進入較厚的組織，功能未定。⇒Several axes stand in a clump, each with a dark slender stalk carrying a stack of fleshy joints that narrows towards the top. The surface is teal-green to blue-green, and each joint has rows of pale oval spots. There are no leaves; the joints photosynthesise. The pale spots are thought to be pigment-free windows that let light into thicker tissue; their function is undetermined.
基部不斷長出新節，舊節被往上推。鹽逐漸存進節裡，存滿後整節脫落。大潮前後光囊成熟，脫落的節隨潮漂走，擱淺後再生根。⇒New joints keep growing at the base and push the old ones up. Salt gradually builds up in the joints, which drop off whole once full. Lumen sacs ripen around spring tide, and shed joints drift with the tide and root again where they strand.
叢間水流變慢，泥沙沉積，推定有利於踩潮樹（<a href="#ED-06-13">ED-06-13</a>）的幼株擱淺。脫落的鹽節有刺激性；嫩節含鹽較少，去鹽後可食。⇒Water slows between the clumps and silt settles, which is thought to help young tidewalker trees (<a href="#ED-06-13">ED-06-13</a>) strand there. Shed salt joints are irritant; young joints hold less salt and can be eaten once desalted.
肉質節與沉壺的球狀儲體同源。⇒The fleshy joints are homologous with the globe-shaped storage body of the sunken urn.
以脫落的節排鹽。⇒Getting rid of salt by shedding joints.
淺斑是透光的窗。⇒The pale spots are windows that let light through.
地球的鹽角草同樣把鹽存在肉質節裡。生石花等「窗植物」有同樣的透光構造，但實測沒有提高光合作用，反而使葉溫升高。⇒Glassworts on Earth likewise store salt in fleshy joints. “Window plants” such as living stones have the same light-admitting structure, but measurements found that it did not raise photosynthesis and instead made the leaves hotter.
聚光盞 生態照片⇒Lightbowl, habitat photograph
野外攝影 ｜ ED-06-12 聚光盞⇒Field photograph ｜ ED-06-12 Lightbowl
聚光盞 可轉動的模型⇒Lightbowl, rotatable model
圖版 06-12 →⇒Plate 06-12 →
高山（ST.1 雪嚎稜線）⇒High mountain (ST.1 Snow-Howl Ridge)
蠟被⇒Wax coat
<b>體制</b>蓮座＋一根短軸，頂上一圈苞⇒<b>Body plan</b>Rosette + one short axis with a ring of bracts on top
<b>演化理由</b>拋物面的反光苞把主星的光聚到中央的光囊，囊溫高於氣溫，孢子才熟得了。⇒<b>Evolutionary reason</b>Parabolic reflecting bracts focus the host star's light on the central lumen sac. The sac must be warmer than the air for the spores to ripen.
貼地蓮座＋一根短軸⇒Ground-hugging rosette + one short axis
拋物面反光苞⇒Parabolic reflecting bracts
中央光囊的溫度高於氣溫⇒Central lumen sac warmer than the air
表面厚蠟被⇒Thick wax coat on the surface
矮，貼地避風⇒Low, hugging the ground out of the wind
冷光體（光囊），發光與否未定⇒Cold-light symbionts (lumen sac); whether they glow is undetermined
藻膽素類，量少，外覆厚蠟被⇒Bilin pigments, in small amounts under a thick wax coat
短夏，晴日正午⇒Short summer, noon on clear days
孢子靠風⇒Spores spread by wind
雪嚎稜線（ST.1）雪線附近的開闊坡面，日照充足、風大。成片散生，株與株之間多有空隙。⇒Open slopes near the snow line of Snow-Howl Ridge (ST.1), with ample sun and strong wind. Scattered in patches, mostly with gaps between plants.
貼地的蓮座托起一根短軸，軸頂一圈反光苞圍成淺碗，中央是卵形的光囊。葉有羽狀脈，與苞都覆有厚蠟被，淡青到銀白。苞是變形的葉，不是花瓣。⇒A ground-hugging rosette carries one short axis, topped by a ring of reflecting bracts that form a shallow bowl around an egg-shaped lumen sac. The leaves are feather-veined, and both leaves and bracts have a thick wax coat, pale teal to silver-white. The bracts are modified leaves, not petals.
短夏的晴日正午，苞把日光聚到光囊，囊溫高於氣溫，孢子才能成熟，再由風帶走。其餘時間靠儲存的養分度過寒冷。從萌發到第一次結孢子的年數未定。⇒At noon on clear days in the short summer, the bracts focus sunlight on the lumen sac. Only when the sac is warmer than the air can the spores ripen, after which the wind carries them away. The rest of the time, stored nutrients see the plant through the cold. The number of years from germination to the first spores is undetermined.
孢子靠風散布，不依賴傳播者。鯨骨丘陵的池盞（<a href="#ED-06-21">ED-06-21</a>）是姊妹種，同一形狀的杯改為承接雨水。Boreal ssp. 是否利用本種，沒有記錄。⇒Spores spread by wind and need no dispersers. The pool bowl (<a href="#ED-06-21">ED-06-21</a>) of Whale Bone Hill is its sister species, where a cup of the same shape catches rainwater instead. Whether Boreal ssp. uses this species is not recorded.
苞盞與池盞的杯、釣燈基部的一圈苞同源。⇒The bract bowl is homologous with the cup of the pool bowl and the ring of bracts at the base of the lure lamp.
拋物面形的花能把日光聚到中央，使花心比氣溫高。⇒Parabolic flowers can focus sunlight on their centre, making it warmer than the air.
苞盞以同樣的原理使孢子成熟。⇒The bract bowl ripens spores on the same principle.
北極的仙女木與極地罌粟，花心比氣溫高出數度；風大或多雲時效果消失。⇒In the Arctic, the flower centres of mountain avens and arctic poppies are several degrees warmer than the air; the effect disappears in strong wind or under cloud.
踩潮樹 生態照片⇒Tidewalker tree, habitat photograph
野外攝影 ｜ ED-06-13 踩潮樹⇒Field photograph ｜ ED-06-13 Tidewalker tree
踩潮樹 可轉動的模型⇒Tidewalker tree, rotatable model
圖版 06-13 →⇒Plate 06-13 →
<b>體制</b>支柱根把樹冠架在大潮線以上⇒<b>Body plan</b>Prop roots raise the crown above the spring tide line
<b>演化理由</b>支柱根的數量跟著潮差走。樹腳一片朝天的吸氣軸，樹冠掛浮囊；潮間帶缺氧。⇒<b>Evolutionary reason</b>The number of prop roots follows the tidal range. A field of upward-pointing breathing axes surrounds the foot of the tree, and float bladders hang in the crown; the intertidal zone is short of oxygen.
支柱根把樹冠架高⇒Prop roots raise the crown
樹腳朝天的吸氣軸⇒Upward-pointing breathing axes at the foot
樹冠掛浮囊⇒Float bladders in the crown
支柱根數量跟著潮差⇒Number of prop roots follows the tidal range
三種生態型<span style="white-space:nowrap">（13a～c）</span>⇒Three ecotypes <span style="white-space:nowrap">(13a–c)</span>
全年，小潮期較多⇒All year, more around neap tide
浮囊帶著幼株漂走⇒Float bladders carry young plants away
紗潮淺灘（ST.3）的高潮線到潮溝邊，成林。三種生態型各占不同潮位：高桿型在最深的潮溝邊，矮張型在高潮線附近，枯立型散見於長期淹水處。⇒Veiltide Shallows (ST.3), from the high tide line to the edge of the tidal channels, forming stands. The three ecotypes occupy different tide levels: the tall-stem form at the edge of the deepest channels, the low-spread form near the high tide line, and the standing-dead form scattered where flooding lasts long.
支柱根從幹的下段斜伸入泥，把樹冠架在大潮線以上；樹腳有一片朝天的吸氣軸。枝條一分為二，樹冠疏，掛有浮囊。⇒Prop roots slant down into the mud from the lower trunk and raise the crown above the spring tide line; a field of upward-pointing breathing axes surrounds the foot. Branches fork in two, and the open crown is hung with float bladders.
浮囊帶著幼株脫落，隨潮漂走，擱淺後才長出支柱根。支柱根的數量隨當地潮差而定。被淹過頭的老株落葉，只留下軸、少數浮囊與光器。⇒Float bladders drop off with a young plant and drift with the tide; prop roots grow only after stranding. The number of prop roots depends on the local tidal range. Old trees flooded too deeply lose their leaves, keeping only axes, a few float bladders and light organs.
支柱根之間水流減緩，泥沙容易留下。節潮筍（<a href="#ED-06-11">ED-06-11</a>）長在林的外緣。吸氣軸讓根部在缺氧的底泥裡仍能換氣。⇒Water slows between the prop roots, so silt tends to stay. The tidejoint shoot (<a href="#ED-06-11">ED-06-11</a>) grows along the outer edge of the stand. The breathing axes let the roots exchange gas even in oxygen-poor mud.
浮囊是不育的光囊：沒有共生體，內部充氣。⇒The float bladder is a sterile lumen sac: no symbionts, and filled with gas.
支柱根與吸氣根是適應缺氧底泥的構造。⇒Prop roots and breathing roots are structures adapted to oxygen-poor mud.
三種生態型是同一種在不同潮位長成的樹形，不是不同的種。⇒The three ecotypes are tree shapes of one species grown at different tide levels, not different species.
對應地球的紅樹林。⇒Corresponds to Earth's mangroves.
<i>樹形</i>單桿拔高、樹冠窄而稀，枝上垂下氣生根⇒<i>Shape</i>Single tall stem with a narrow, sparse crown; aerial roots hang from the branches
樹形⇒Shape
<i>理由</i>站在最深的潮溝邊，要高過大潮線⇒<i>Reason</i>Stands at the edge of the deepest channels and must rise above the spring tide line
理由⇒Reason
<i>樹形</i>矮、枝橫張成傘，浮囊又多又大⇒<i>Shape</i>Low, with branches spread like an umbrella and many large float bladders
<i>理由</i>站在高潮線附近，不必拔高⇒<i>Reason</i>Stands near the high tide line, with no need for height
<i>樹形</i>葉掉光，只剩軸、少數浮囊和光器⇒<i>Shape</i>All leaves gone; only axes, a few float bladders and light organs remain
<i>理由</i>被潮水淹過頭的老株⇒<i>Reason</i>An old tree flooded too deeply by the tide
場景 ｜ ST.5 溺影海溝⇒Scene ｜ ST.5 Drowned Trench
■ ST.5 溺影海溝⇒■ ST.5 Drowned Trench
溺影海溝的植物相⇒Flora of the Drowned Trench
光照 0.02，這裡的光軸植物不行光合作用，也不留色素：白、淡藍、半透明。能量來自熱液，由體內的化能菌轉成養分，見 <a href="#ED-05-07">ED-05-07</a> 與 <a href="#ED-08-02">ED-08-02</a>。五種：溺紗帶、叉骨枝、影扇、釣燈、沉壺。⇒Light is 0.02. Axiphytes here do not photosynthesise and keep no pigment: white, pale blue, translucent. Energy comes from the vents and is turned into nutrients by chemosynthetic bacteria inside the plant; see <a href="#ED-05-07">ED-05-07</a> and <a href="#ED-08-02">ED-08-02</a>. Five species: drowned-gauze ribbon, forkbone branch, shadow fan, lure lamp and sunken urn.
溺紗帶 生態照片⇒Drowned-gauze ribbon, habitat photograph
野外攝影 ｜ ED-06-14 溺紗帶⇒Field photograph ｜ ED-06-14 Drowned-gauze ribbon
溺紗帶 可轉動的模型⇒Drowned-gauze ribbon, rotatable model
圖版 06-14 →⇒Plate 06-14 →
深淵（ST.5 溺影海溝）⇒Abyss (ST.5 Drowned Trench)
<b>體制</b>從基部生長的長帶，成林，靠浮力直立⇒<b>Body plan</b>Long ribbons growing from the base, in stands, held upright by buoyancy
<b>演化理由</b>沒有風浪，不必自己撐住身體，所以能長到十幾公尺。光照 0.02，不行光合作用，養分來自體內的化能菌：整株白到半透明。⇒<b>Evolutionary reason</b>With no wind or waves, the plant need not support itself and can reach more than ten metres. At a light level of 0.02 it does not photosynthesise; nutrients come from chemosynthetic bacteria inside it, and the whole plant is white to translucent.
羽狀薄帶，左右互生⇒Feather-like thin ribbon, alternate left and right
白色半透明，不留色素⇒White and translucent, no pigment kept
靠浮力直立，成林⇒Held upright by buoyancy, in stands
帶梢一顆小光囊⇒One small lumen sac at the ribbon tip
斷片能再長成一株⇒Fragments can grow into new plants
化能共生⇒Chemosymbiosis
化能菌（培養腔）、冷光體（光囊）⇒Chemosynthetic bacteria (culture chamber), cold-light symbionts (lumen sac)
全年（沒有晝夜）⇒All year (no day or night)
帶梢光囊散孢子；斷片再生⇒Lumen sacs at the ribbon tips release spores; regrowth from fragments
溺影海溝（ST.5）溝底，成林，是溝中最高的植物，可達十幾公尺。水流 0.15，林中水體近乎靜止。⇒Floor of the Drowned Trench (ST.5), in stands; the tallest plant in the trench, reaching more than ten metres. Flow is 0.15, and the water inside the stands is almost still.
細長的軸兩側排滿小葉片，整株看似羽狀。白色、半透明，沒有捕光色素。植株沒有支撐組織，靠浮力直立，隨緩流擺動；帶梢有一顆小光囊。⇒A slender axis lined on both sides with small blades makes the plant look like a feather. White and translucent, without light-harvesting pigments. It has no supporting tissue; it stands by buoyancy and sways with the slow current. The ribbon tip carries one small lumen sac.
由基部持續生長，梢端最老，磨損後斷落。斷片沉到溝底能再長成一株，成片的林推定有一部分來自同一株。帶梢的光囊散放孢子，沒有季節之分。⇒Growth continues from the base; the tip is oldest and breaks off when worn. Fragments that sink to the floor can grow into new plants, and part of each large stand is thought to come from a single plant. Lumen sacs at the ribbon tips release spores in no particular season.
林緣常見影扇（<a href="#ED-06-16">ED-06-16</a>）與沉壺（<a href="#ED-06-18">ED-06-18</a>）。落下的斷片與碎屑推定是溝底養分的來源之一。⇒The shadow fan (<a href="#ED-06-16">ED-06-16</a>) and sunken urn (<a href="#ED-06-18">ED-06-18</a>) are common along the edge of the stands. Fallen fragments and debris are thought to be one source of nutrients on the trench floor.
長帶與伏風絲、骨星的帶與絲同源。⇒The long ribbons are homologous with the threads of windbow grass and the ribbons of the bonestar.
有的大型藻類由基部延長，靠浮力直立。⇒Some large algae lengthen from the base and stand by buoyancy.
由化能菌供應養分。牽強程度中。⇒Nutrients supplied by chemosynthetic bacteria. Strain: medium.
對應地球的巨藻與海帶，但兩者都行光合作用。地球上靠化能菌供養的宿主是動物。⇒Corresponds to giant kelp and other kelps on Earth, but those photosynthesise. On Earth, the hosts fed by chemosynthetic bacteria are animals.
叉骨枝 生態照片⇒Forkbone branch, habitat photograph
野外攝影 ｜ ED-06-15 叉骨枝⇒Field photograph ｜ ED-06-15 Forkbone branch
叉骨枝 可轉動的模型⇒Forkbone branch, rotatable model
圖版 06-15 →⇒Plate 06-15 →
<b>體制</b>二叉分枝的鈣化硬枝⇒<b>Body plan</b>Hard, calcified, forked branches
<b>演化理由</b>水冷、食物少，長得慢，把軸鈣化防啃；熱液區的水富含碳酸鹽，鈣化容易。每個枝端一分為二，保留光軸植物最原始的體制（<a href="#ED-06-01">ED-06-01</a>）。⇒<b>Evolutionary reason</b>In cold water with little food it grows slowly and calcifies its axes against grazing; water in the vent field is rich in carbonate, which makes this easy. Every branch tip splits in two, keeping the most primitive body plan of the axiphytes (<a href="#ED-06-01">ED-06-01</a>).
每個枝端一分為二⇒Every branch tip splits in two
軸鈣化，白色⇒Calcified axes, white
約半數枝端有小光囊⇒About half the branch tips have small lumen sacs
長得慢⇒Slow-growing
死後骨架留在溝底⇒Skeleton stays on the trench floor after death
枝端光囊散孢子⇒Lumen sacs at the branch tips release spores
不可（鈣化）⇒No (calcified)
溺影海溝（ST.5）溝底與溝壁，單株或數株相鄰，不成林。⇒Floor and walls of the Drowned Trench (ST.5), singly or a few together, never in stands.
自基部起反覆一分為二，枝端再分，形成開展的樹枝狀。軸鈣化，白色、堅硬；約半數枝端有一顆小光囊。⇒It splits in two again and again from the base, and the tips split further, forming an open, tree-like shape. The axes are calcified, white and hard; about half the branch tips carry a small lumen sac.
水溫 2 °C、食物豐度 0.12，生長緩慢，年齡沒有可靠的判讀方法。枝端的光囊散放孢子。死後骨架不倒，長期留在溝底。⇒At a water temperature of 2 °C and a food abundance of 0.12 it grows slowly, and there is no reliable way to tell its age. Lumen sacs at the tips release spores. The skeleton does not fall after death and remains on the trench floor for a long time.
現存種類中體制最原始，只有二叉的軸，沒有葉。鈣化推定能減少啃食，啃食者的種類未定。留在溝底的骨架是否為其他生物的附著處，沒有記錄。⇒It has the most primitive body plan of any living species: only forked axes, no leaves. Calcification is thought to reduce grazing; the grazers are undetermined. Whether other organisms attach to the skeletons left on the floor is not recorded.
全株都是未變形的軸，是其他各綱器官的原型。⇒The whole plant is unmodified axis, the prototype of the organs of all other classes.
地球最早的陸生植物只有二叉分枝的軸。⇒The earliest land plants on Earth had only forked axes.
在海溝保留原始的體制，軸由熱液區的碳酸鹽鈣化。⇒A primitive body plan kept in the trench, with axes calcified by carbonate from the vent field.
「失落之城」熱液區的煙囪由碳酸鹽堆成，附近的水容易沉澱碳酸鹽。⇒The chimneys of the “Lost City” vent field are built of carbonate, and carbonate readily settles out of the water nearby.
影扇 生態照片⇒Shadow fan, habitat photograph
野外攝影 ｜ ED-06-16 影扇⇒Field photograph ｜ ED-06-16 Shadow fan
影扇 可轉動的模型⇒Shadow fan, rotatable model
圖版 06-16 →⇒Plate 06-16 →
<b>體制</b>斜伸的柄上互生圓片⇒<b>Body plan</b>Alternate discs on a slanting stalk
<b>演化理由</b>圓片不是用來捕光，是接觸熱液流體、養化能菌的面；面積越大，接到的氫與甲烷越多。圓片沿柄錯開，不往高處長。⇒<b>Evolutionary reason</b>The discs are not for catching light. They are surfaces for contact with vent fluid and for housing chemosynthetic bacteria; the larger the area, the more hydrogen and methane they receive. The discs are offset along the stalk, and the plant does not grow tall.
淡藍白色圓片，互生，有葉脈⇒Pale blue-white discs, alternate, with veins
片內養化能菌⇒Discs house chemosynthetic bacteria
片緣零星光點⇒Scattered light spots on the disc edges
不往高處長⇒Does not grow tall
成片鋪在溝底⇒Spreads in sheets over the trench floor
化能菌（圓片）、冷光體（光囊）⇒Chemosynthetic bacteria (discs), cold-light symbionts (lumen sac)
片緣光點處散孢子⇒Spores released at the light spots on the disc edges
溺影海溝（ST.5）溝底，成片鋪展，多在溺紗帶林緣與裂殼穹周圍。⇒Floor of the Drowned Trench (ST.5), spreading in sheets, mostly along the edge of drowned-gauze ribbon stands and around the shattered dome.
斜伸的柄上互生淡藍到白色的圓片，前後錯開，片上有葉脈，片緣有零星光點。圓片薄而寬，植株低矮。⇒A slanting stalk bears alternate, offset discs, pale blue to white, with veins and scattered light spots along the edge. The discs are thin and wide, and the plant is low.
新圓片由柄的頂端長出，舊片在下方，較大。片緣光點處散放孢子，沒有季節之分。⇒New discs grow from the top of the stalk; older ones sit below and are larger. Spores are released at the light spots on the edge, in no particular season.
圓片是化能菌的居所，接觸熱液滲出的氫與甲烷，養分由化能菌轉給植株，見 <a href="#ED-05-07">ED-05-07</a> 與 <a href="#ED-08-02">ED-08-02</a>。圓片朝向滲出處的排列尚未量測。⇒The discs house chemosynthetic bacteria. They touch the hydrogen and methane seeping from the vents, and the bacteria pass nutrients to the plant; see <a href="#ED-05-07">ED-05-07</a> and <a href="#ED-08-02">ED-08-02</a>. Whether the discs are arranged to face the seeps has not been measured.
圓片與聚光盞、池盞的葉同源，保留羽狀脈。⇒The discs are homologous with the leaves of the lightbowl and pool bowl, and keep the feather veins.
深海熱液的動物以大面積的體表或鰓接觸流體，供體內的化能菌使用。⇒Animals of deep-sea vents touch the fluid with large areas of body surface or gill, for the use of the chemosynthetic bacteria inside them.
圓片有相同的功能。牽強程度中。⇒The discs have the same function. Strain: medium.
對應地球熱液口的管蟲。⇒Corresponds to the tube worms of Earth's vents.
釣燈 生態照片⇒Lure lamp, habitat photograph
野外攝影 ｜ ED-06-17 釣燈⇒Field photograph ｜ ED-06-17 Lure lamp
釣燈 可轉動的模型⇒Lure lamp, rotatable model
圖版 06-17 →⇒Plate 06-17 →
<b>體制</b>基部一圈苞，一根長柄吊一顆大光囊⇒<b>Body plan</b>A ring of bracts at the base and one long stalk hung with a large lumen sac
<b>演化理由</b>食物豐度 0.12：能量來自化能菌，缺的是氮與磷。用光把游過的小動物引來，留下的殘渣補充這兩樣。光器亮度是資料庫裡最高的。⇒<b>Evolutionary reason</b>Food abundance is 0.12: energy comes from chemosynthetic bacteria, and what is lacking is nitrogen and phosphorus. Light draws in small animals swimming past, and the remains they leave supply both. Its light organ is the brightest in the archive.
細軸頂端彎垂⇒Slender axis, drooping at the top
吊一顆大光囊⇒Hung with one large lumen sac
大光囊下掛幾顆小的⇒A few small ones below the large sac
基部一圈白色的苞⇒Ring of white bracts at the base
資料庫裡最亮的光器⇒Brightest light organ in the archive
化能共生，另由動物殘渣取得氮與磷⇒Chemosymbiosis, plus nitrogen and phosphorus from animal remains
被引來的動物帶走孢子⇒Attracted animals carry the spores away
溺影海溝（ST.5）溝底的開闊處，單株散生，彼此相隔較遠。⇒Open parts of the Drowned Trench floor (ST.5), scattered singly and far apart.
一圈白色的苞貼著溝底，中央立起一根長柄，頂端彎垂，吊著一顆大光囊，下方再掛幾顆小的。光器亮度 1.00，為本資料庫最高。⇒A ring of white bracts lies against the floor. One long stalk rises from the centre, droops at the top and is hung with a large lumen sac, with a few small ones below. Light organ brightness is 1.00, the highest in this archive.
光囊沒有晝夜或季節變化。被光引來的動物帶走孢子。細軸折斷後推定由基部重新長出。⇒The lumen sac does not change with day, night or season. Animals drawn by the light carry the spores away. If the slender axis snaps, a new one is thought to grow from the base.
光引來游動的小動物，留下的殘渣落在基部，補充氮與磷。沒有直接捕食的記錄。單株散生可能與避免互相分走來訪的動物有關。⇒Light attracts small swimming animals, and the remains they leave fall at the base and supply nitrogen and phosphorus. Direct predation has not been recorded. Growing singly may help plants avoid sharing out the visiting animals.
基部的苞與聚光盞的苞盞同源。⇒The bracts at the base are homologous with the bract bowl of the lightbowl.
有些深海動物以發光的構造引來獵物。⇒Some deep-sea animals attract prey with luminous structures.
以光引來動物補充氮與磷。牽強程度中。⇒Attracting animals with light to gain nitrogen and phosphorus. Strain: medium.
深海鮟鱇以養著發光細菌的釣餌誘捕。地球的食蟲植物同樣為了補充氮與磷，能量另有來源。⇒Deep-sea anglerfish hunt with a lure that houses luminous bacteria. Carnivorous plants on Earth also catch animals for nitrogen and phosphorus, and get their energy elsewhere.
沉壺 生態照片⇒Sunken urn, habitat photograph
野外攝影 ｜ ED-06-18 沉壺⇒Field photograph ｜ ED-06-18 Sunken urn
沉壺 可轉動的模型⇒Sunken urn, rotatable model
圖版 06-18 →⇒Plate 06-18 →
<b>體制</b>貼底的膨大儲體，壺口朝上⇒<b>Body plan</b>Swollen storage body on the floor, urn mouth facing up
<b>演化理由</b>貧瘠 0.88 加上冷 0.65，儲存壓力是資料庫裡最高的：熱液滲出量有起伏，滲出多時把養分存起來。⇒<b>Evolutionary reason</b>Scarcity of 0.88 plus cold of 0.65 gives the highest storage pressure in the archive: vent seepage rises and falls, and nutrients are stored when it is plentiful.
有稜的球狀儲體⇒Ribbed, globe-shaped storage body
上面疊一個小的⇒A smaller one stacked on top
壺口一圈短苞⇒Ring of short bracts at the urn mouth
壺口弱光⇒Faint light at the urn mouth
基部長子球⇒Offset globes grow at the base
子球脫落；壺口光囊散孢子⇒Offset globes drop off; lumen sacs at the urn mouth release spores
溺影海溝（ST.5）溝底，貼底生長，常數個大小不一的個體聚在一處。⇒Floor of the Drowned Trench (ST.5), low on the bottom, often several individuals of different sizes together.
有稜的球狀儲體，上方疊一個較小的球，頂端是一圈短苞圍成的壺口，壺口發出弱光。儲存壓力 0.94，為本資料庫最高。⇒A ribbed, globe-shaped storage body with a smaller globe stacked on top. At the very top, a ring of short bracts forms an urn mouth that gives off a faint light. Storage pressure is 0.94, the highest in this archive.
養分充足時儲體鼓起，稜溝變淺；缺乏時收縮。基部長出的子球脫落後在原地附近長大，壺口的光囊則散放孢子。⇒When nutrients are ample the storage body swells and the grooves between the ribs grow shallow; when they run short it shrinks. Offset globes from the base drop off and grow nearby, while lumen sacs at the urn mouth release spores.
儲體用來度過熱液滲出量少的時期，起伏的週期未定（<a href="#ED-05-07">ED-05-07</a>）。成群的個體推定多由子球形成。⇒The storage body carries the plant through periods of low vent seepage; the length of the cycle is undetermined (<a href="#ED-05-07">ED-05-07</a>). Groups are thought to form mostly from offset globes.
球狀儲體與節潮筍的肉質節同源。⇒The globe-shaped storage body is homologous with the fleshy joints of the tidejoint shoot.
儲體的用途。牽強程度中。⇒The use of the storage body. Strain: medium.
地球的仙人掌同樣以起稜的莖儲水，稜溝隨儲量張開或收縮。熱液的滲出量會變化。⇒Cacti on Earth likewise store water in ribbed stems whose grooves open or close with the amount stored. Seepage from vents does vary.
場景 ｜ ST.4 鯨骨丘陵⇒Scene ｜ ST.4 Whale Bone Hill
■ ST.4 鯨骨丘陵⇒■ ST.4 Whale Bone Hill
鯨骨丘陵的植物相⇒Flora of Whale Bone Hill
風 0.70，沒有樹：伏風絲鋪滿緩丘，骨星散在草間。高的東西只有成排的巨肋；攀肋藤借它上去，骨衣由下往上覆住它。水窪邊才有池盞。骸骨的來歷見 <a href="#ED-05-05">ED-05-05</a>。⇒Wind is 0.70 and there are no trees: windbow grass covers the gentle hills, with bonestars scattered through it. The only tall things are the rows of great ribs; the ribclimber vine uses them to climb, and bone coat covers them from below. The pool bowl grows only beside pools. For the origin of the bones see <a href="#ED-05-05">ED-05-05</a>.
伏風絲 生態照片⇒Windbow grass, habitat photograph
野外攝影 ｜ ED-06-19 伏風絲⇒Field photograph ｜ ED-06-19 Windbow grass
伏風絲 可轉動的模型⇒Windbow grass, rotatable model
圖版 06-19 →⇒Plate 06-19 →
草原（ST.4 鯨骨丘陵）⇒Grassland (ST.4 Whale Bone Hill)
<b>體制</b>成片的細絲叢⇒<b>Body plan</b>Sheets of fine-thread tufts
<b>演化理由</b>風 0.70，長不高，整片順著風向倒。極冠冰原絲旌草的近親。⇒<b>Evolutionary reason</b>With wind at 0.70 it cannot grow tall, and whole swards lie over with the wind. A close relative of the silk-pennant grass of the Polar Crown Icefield.
細絲狀的光合軸成叢⇒Thread-like photosynthetic axes in tufts
整片順風倒⇒Whole swards lie over with the wind
從基部生長，啃了會再長⇒Grows from the base and regrows after grazing
孢子穗高出草面⇒Spore spikes stand above the grass
尖端偏黃⇒Tips yellowish
藻膽素類減到最少，露出黃綠色⇒Bilin pigments kept to a minimum, exposing yellow-green
不發光；孢子穗全年⇒No glow; spore spikes all year
風散孢子⇒Spores spread by wind
鯨骨丘陵（ST.4）的緩丘，連續鋪滿坡面，是草原的主要植被。水窪邊緣較稀。⇒Gentle hills of Whale Bone Hill (ST.4), covering the slopes without a break; the main vegetation of the grassland. Thinner around the pools.
細絲狀的光合軸成叢，黃綠色，尖端偏黃，整片順著風向倒伏。孢子穗的細稈高出草面。⇒Thread-like photosynthetic axes in tufts, yellow-green with yellowish tips, all lying over with the wind. The thin stalks of the spore spikes stand above the grass.
生長帶在基部，折斷或被啃過後能再長。孢子穗全年都有，孢子由風帶走。祖先有光囊，本種改靠風散布後失去，不發光。⇒The growth zone is at the base, so it regrows after being broken or grazed. Spore spikes are present all year, and the wind carries the spores. Its ancestors had lumen sacs; this species lost them after turning to wind dispersal, and does not glow.
覆蓋地表，骨星（<a href="#ED-06-20">ED-06-20</a>）散生其間。與極冠冰原的絲旌草（<a href="#ED-06-27">ED-06-27</a>）為近親。⇒It covers the ground, with bonestars (<a href="#ED-06-20">ED-06-20</a>) scattered through it. It is a close relative of the silk-pennant grass (<a href="#ED-06-27">ED-06-27</a>) of the Polar Crown Icefield.
細絲與骨星的寬帶、溺紗帶的長帶同源。⇒The threads are homologous with the wide ribbons of the bonestar and the long ribbons of the drowned-gauze ribbon.
禾草的葉由基部的生長帶延長，被啃食後能再長。⇒Grass leaves lengthen from a growth zone at the base and regrow after grazing.
顏色偏黃綠是缺氮的結果，見 <a href="#ED-06-04">ED-06-04</a>。⇒The yellow-green colour results from a shortage of nitrogen; see <a href="#ED-06-04">ED-06-04</a>.
對應地球的禾草。地球的藍綠菌缺氮時同樣由藍綠轉為黃綠。⇒Corresponds to Earth's grasses. Cyanobacteria on Earth also turn from blue-green to yellow-green when short of nitrogen.
骨星 生態照片⇒Bonestar, habitat photograph
野外攝影 ｜ ED-06-20 骨星⇒Field photograph ｜ ED-06-20 Bonestar
骨星 可轉動的模型⇒Bonestar, rotatable model
圖版 06-20 →⇒Plate 06-20 →
<b>體制</b>草間的低矮叢⇒<b>Body plan</b>Low tufts among the grass
<b>演化理由</b>日照 13 小時，有明顯的夜：光囊白天只是草間的白點，入夜才亮。矮是因為風。⇒<b>Evolutionary reason</b>With 13 hours of daylight there is a distinct night: by day the lumen sacs are only white dots in the grass, and they glow after dark. It is low because of the wind.
寬帶成叢，黃綠色⇒Wide ribbons in tufts, yellow-green
細柄把光囊舉出草面⇒Slender stalks hold the lumen sacs above the grass
柄頂一簇白色小光囊⇒A cluster of small white lumen sacs on each stalk
入夜才亮⇒Glows only after dark
散在草間成片⇒Scattered through the grass in patches
全年；入夜後發光⇒All year; glows after dark
光囊引來傳播者⇒Lumen sacs attract dispersers
鯨骨丘陵（ST.4），散生在伏風絲之間，常成小片，坡面與水窪邊都有。⇒Whale Bone Hill (ST.4), scattered through the windbow grass, often in small patches, on slopes and beside pools.
低矮的寬帶成叢，黃綠色。深色細柄把一簇白色小光囊舉出草面。白天看來是草間的白點。⇒Low tufts of wide, yellow-green ribbons. Dark slender stalks hold a cluster of small white lumen sacs above the grass. By day they look like white dots among the grass.
全年都有光囊，入夜才發亮。日照 13 小時，夜晚長度足以讓傳播者活動。孢子由傳播者帶走，在草間的空隙萌發。⇒Lumen sacs are present all year and glow only after dark. With 13 hours of daylight, nights are long enough for dispersers to be active. Dispersers carry the spores, which germinate in gaps in the grass.
與伏風絲（<a href="#ED-06-19">ED-06-19</a>）混生，柄的長度略高於草面。傳播者推定為夜間活動的小型動物，種類未定。⇒Grows mixed with windbow grass (<a href="#ED-06-19">ED-06-19</a>), its stalks slightly taller than the grass. The dispersers are thought to be small nocturnal animals; the kinds are undetermined.
寬帶與伏風絲的細絲、溺紗帶的長帶同源。⇒The wide ribbons are homologous with the threads of windbow grass and the long ribbons of the drowned-gauze ribbon.
有些發光真菌的發光受生物時鐘控制，只在夜間亮。⇒In some luminous fungi the glow is controlled by a biological clock and appears only at night.
光囊入夜才亮，是同樣的節律。⇒The lumen sacs glow only after dark, following the same kind of rhythm.
一種巴西的發光菇只在夜間發光，引來甲蟲、蠅、蜂與蟻。⇒A luminous mushroom in Brazil glows only at night, attracting beetles, flies, wasps and ants.
池盞 生態照片⇒Pool bowl, habitat photograph
野外攝影 ｜ ED-06-21 池盞⇒Field photograph ｜ ED-06-21 Pool bowl
池盞 可轉動的模型⇒Pool bowl, rotatable model
圖版 06-21 →⇒Plate 06-21 →
<b>體制</b>水窪邊的蓮座，中央一只杯⇒<b>Body plan</b>Rosette beside pools with a cup at its centre
<b>演化理由</b>濕度 0.35 偏乾，只長在水窪邊。高山聚光盞（<a href="#ED-06-12">ED-06-12</a>）的姊妹種：把聚熱的杯改成接雨水。⇒<b>Evolutionary reason</b>Humidity of 0.35 is on the dry side, so it grows only beside pools. Sister species of the lightbowl (<a href="#ED-06-12">ED-06-12</a>) of high mountains: the heat-gathering cup now catches rainwater.
貼地的蓮座⇒Ground-hugging rosette
短柄舉起一只杯⇒A short stalk holds up one cup
杯有兩層，內層青綠⇒The cup has two layers, the inner one teal-green
杯心的光囊泡在水裡⇒The lumen sac at the centre sits in water
只長在水窪邊⇒Grows only beside pools
藻膽素類減到最少，露出綠色⇒Bilin pigments kept to a minimum, exposing green
全年⇒All year
杯心光囊散孢子⇒Lumen sac at the cup's centre releases spores
鯨骨丘陵（ST.4）的水窪邊，離開水窪就少見。丘陵濕度 0.35，偏乾。⇒Beside the pools of Whale Bone Hill (ST.4), rare away from them. Humidity on the hills is 0.35, on the dry side.
貼地的蓮座托起一根短柄，柄頂一只兩層的杯，內層青綠。葉與苞都有羽狀脈。杯心的光囊泡在積水裡。⇒A ground-hugging rosette carries a short stalk topped by a two-layered cup, teal-green inside. Leaves and bracts are both feather-veined. The lumen sac at the centre of the cup sits in standing water.
杯承接雨水，乾燥時靠杯中的積水維持。光囊全年都有，在杯心散放孢子，推定隨溢出的水落到窪邊。⇒The cup catches rainwater, and in dry spells the plant lives on the water held there. Lumen sacs are present all year and release spores in the centre of the cup; the spores are thought to reach the pool edge with the overflow.
高山聚光盞（<a href="#ED-06-12">ED-06-12</a>）的姊妹種：聚光盞的杯用來聚熱，本種的杯用來儲水。小型動物是否到杯中飲水，沒有記錄。⇒Sister species of the lightbowl (<a href="#ED-06-12">ED-06-12</a>) of high mountains: the lightbowl's cup gathers heat, while this one stores water. Whether small animals drink from the cup is not recorded.
杯與聚光盞的苞盞同源。⇒The cup is homologous with the bract bowl of the lightbowl.
苞盞由聚熱改為接水。⇒The bract bowl changing from gathering heat to catching water.
地球的積水鳳梨同樣以葉圍成杯，承接雨水。⇒Tank bromeliads on Earth likewise form a cup of leaves that catches rainwater.
攀肋藤 生態照片⇒Ribclimber vine, habitat photograph
野外攝影 ｜ ED-06-22 攀肋藤⇒Field photograph ｜ ED-06-22 Ribclimber vine
攀肋藤 可轉動的模型⇒Ribclimber vine, rotatable model
圖版 06-22 →⇒Plate 06-22 →
<b>體制</b>纏著巨肋往上爬的細藤⇒<b>Body plan</b>Slender vine that climbs by winding around the great ribs
<b>演化理由</b>風大，自己站不高：借骨頭上去，把光囊掛到高處。光珠絲和雨林的垂燈樹（ED-06-10）是同一種零件。⇒<b>Evolutionary reason</b>In strong wind it cannot stand tall by itself, so it climbs the bones and hangs its lumen sacs high up. Its lumen strands are the same part as those of the rainforest's lantern-veil tree (ED-06-10).
繞著肋骨螺旋上爬⇒Spirals up around the ribs
貼附骨面的細軸⇒Slender axis pressed against the bone
互生的綠色小葉⇒Small green alternate leaves
從高處垂下光珠絲⇒Lumen strands hang from high up
只長在巨肋上⇒Grows only on the great ribs
光珠引來傳播者⇒Light beads attract dispersers
鯨骨丘陵（ST.4），只見於巨肋上，不在地面獨立生長。並非每根肋骨都有。⇒Whale Bone Hill (ST.4), found only on the great ribs and never growing on its own on the ground. Not every rib has it.
細軸貼著骨面螺旋上爬，沿途互生綠色小葉。到高處後垂下光珠絲。⇒A slender axis spirals up against the bone, bearing small green alternate leaves along the way. Once high up, it lets down lumen strands.
幼株在肋骨腳邊附著，往上生長；光珠絲只出現在高處的段落。光珠全年都有，入夜後發光，孢子由傳播者帶走。如何散布到另一根肋骨，尚無觀察。⇒Young plants attach at the foot of a rib and grow upwards; lumen strands appear only on the high parts. Light beads are present all year and glow after dark, and dispersers carry the spores. How it spreads to another rib has not been observed.
借骨頭的高度避開地面的競爭與草的遮蔽。光珠絲與雨林的垂燈樹（<a href="#ED-06-10">ED-06-10</a>）是同一種零件。骨面下段常與骨衣（<a href="#ED-06-23">ED-06-23</a>）相鄰。⇒It uses the height of the bones to escape competition on the ground and the shade of the grass. Its lumen strands are the same part as those of the rainforest's lantern-veil tree (<a href="#ED-06-10">ED-06-10</a>). On the lower part of the bone it often grows next to bone coat (<a href="#ED-06-23">ED-06-23</a>).
光珠絲與垂燈樹的同源。⇒The lumen strands are homologous with those of the lantern-veil tree.
借骨頭的高度把光囊掛到風中較高處。⇒Using the height of the bones to hang lumen sacs higher in the wind.
地球的藤本植物同樣借別的物體攀高，不自己長出粗壯的幹。⇒Climbing plants on Earth likewise use other objects to gain height instead of growing a thick trunk.
骨衣 生態照片⇒Bone coat, habitat photograph
野外攝影 ｜ ED-06-23 骨衣 ｜ 沒有單獨的模型：長在巨肋表面⇒Field photograph ｜ ED-06-23 Bone coat ｜ No separate model: grows on the surface of the great ribs
<b>體制</b>覆在肋骨下段的殼狀複合體⇒<b>Body plan</b>Crust-like complex covering the lower ribs
<b>演化理由</b>草原缺養分，骨頭是養分的島：分解骨質取得磷與鈣。由下往上蔓延，讓巨肋的下半段帶青綠色。⇒<b>Evolutionary reason</b>The grassland is short of nutrients and the bones are islands of them: it breaks down bone for phosphorus and calcium. It spreads from the bottom up, tinting the lower half of the great ribs teal-green.
殼狀，緊貼骨面⇒Crust-like, tight against the bone
由下往上蔓延⇒Spreads from the bottom up
青綠色⇒Teal-green
不發光⇒No glow
碎片隨風散布⇒Fragments scatter on the wind
殼衣（不是光軸植物）⇒Crust lichen analogue (not an axiphyte)
光合，另分解骨質⇒Photosynthesis, and also breaks down bone
絲菌與單細胞光合生物合成一體⇒Fungal filaments and single-celled photosynthesisers joined as one
碎片隨風⇒Fragments carried by wind
鯨骨丘陵（ST.4）的巨肋下段，靠近地面與水窪的部分較多。⇒Lower part of the great ribs of Whale Bone Hill (ST.4), more abundant near the ground and pools.
薄殼狀，緊貼骨面，青綠色。沒有直立的軸，也沒有光囊。⇒A thin crust tight against the bone, teal-green. It has no upright axis and no lumen sacs.
由肋腳往上蔓延，速度沒有量測。殼片乾裂後碎片隨風散布，落在骨面上再生長。⇒Spreads upwards from the foot of the rib; the speed has not been measured. When the crust dries and cracks, fragments scatter on the wind and grow again where they land on bone.
絲菌與單細胞光合生物的共生複合體，見 <a href="#ED-08-04">ED-08-04</a>。分解骨質取得磷與鈣，骨面受蝕的程度沒有量測。常與攀肋藤（<a href="#ED-06-22">ED-06-22</a>）同在一根肋骨上，兩者的部位略有上下之分。⇒A symbiotic complex of fungal filaments and single-celled photosynthesisers; see <a href="#ED-08-04">ED-08-04</a>. It breaks down bone for phosphorus and calcium; how far the bone surface is eroded has not been measured. It often shares a rib with the ribclimber vine (<a href="#ED-06-22">ED-06-22</a>), one sitting slightly above the other.
與光軸植物的器官沒有同源關係。⇒Not homologous with any organ of the axiphytes.
深海鯨骨上有靠分解骨骼維生的群落，可維持數十年。⇒Whale bones on the deep-sea floor carry communities that live by breaking down the skeleton and can last for decades.
陸地上的殼衣有相同的能力。⇒A crust lichen analogue on land has the same ability.
對應地球的地衣與深海鯨落。⇒Corresponds to Earth's lichens and deep-sea whale falls.
Crownbreaker tree（暫定英文名） ｜ <a class="habl" href="#ch-05">熱帶森林（ST.6 赤道低地林）</a>⇒Crownbreaker tree (provisional English name) ｜ <a class="habl" href="#ch-05">Tropical forest (ST.6 Equatorial Lowland Forest)</a>
熱帶森林（ST.6 赤道低地林）⇒Tropical forest (ST.6 Equatorial Lowland Forest)
<b>體制</b>高出樹冠的巨木⇒<b>Body plan</b>Giant tree rising above the canopy
主幹一折一折往上，高出周圍樹冠⇒The trunk zigzags upwards, above the surrounding canopy
側枝向外上揚，末端捲曲⇒Side branches sweep up and out, curled at the ends
小葉排在枝的上緣⇒Small leaves line the upper edge of the branches
枝的下緣垂著成串光珠⇒Strings of light beads hang from the lower edge
樹皮有直向溝紋，附著淡色殼衣⇒Bark grooved lengthwise, with pale crust lichen analogues
藻膽素類；頂層的葉有蠟被⇒Bilin pigments; the top leaves have a wax coat
赤道低地林（ST.6），散生，幹從周圍的樹冠之間穿出。綠幕林冠沒有記錄。⇒Equatorial Lowland Forest (ST.6), scattered, the trunks rising between the surrounding crowns. No records from Green-Veil Canopy.
每次分叉一強一弱：強枝接成主幹，所以幹是一折一折的；弱枝成為側枝。側枝的末端捲曲，是未展開的生長點。小葉有蠟被，呈淡水青色。⇒Each fork has one strong and one weak arm: the strong arms join into the trunk, which is why it zigzags, and the weak ones become side branches. The ends of the side branches are curled; these are growing points not yet unrolled. The small leaves have a wax coat and look pale teal.
幼株在樹蔭下生長緩慢，葉色靛黑。高過樹冠後才長出側枝與光珠絲，葉色轉淡。壽命未定。⇒Young plants grow slowly in the shade, with indigo-black leaves. Side branches and lumen strands appear only after they rise above the canopy, and the leaves turn paler. Lifespan is undetermined.
光珠的光來自冷光體（<a href="#ED-08-01">ED-08-01</a>）。高出樹冠的枝是滑翔動物起降的地方，為推定，見 <a href="#ED-07-12">ED-07-12</a>。⇒The light of the beads comes from cold-light symbionts (<a href="#ED-08-01">ED-08-01</a>). Branches above the canopy are thought to be where gliding animals land and take off; see <a href="#ED-07-12">ED-07-12</a>.
光珠絲與垂燈樹、攀肋藤的同源。捲曲的枝端是原軸綱祖先留下的生長方式。⇒The lumen strands are homologous with those of the lantern-veil tree and the ribclimber vine. The curled branch ends are a way of growing left over from ancestors of the axis class.
地球的雨林也有高出樹冠的巨木。⇒Rainforests on Earth also have giant trees that rise above the canopy.
折線狀的主幹，由一強一弱的分枝推得；枝端的光囊朝開闊處，讓傳播者從遠處看見。⇒The zigzag trunk, inferred from forks with one strong and one weak arm; lumen sacs at the branch ends face the open so that dispersers can see them from afar.
地球的蕨類幼葉同樣以捲曲的形式展開。⇒Young fern fronds on Earth unroll from a coil in the same way.
Windowed joint（暫定英文名） ｜ <a class="habl" href="#ch-05">沙漠（ST.7 霧岸沙漠）</a>⇒Windowed joint (provisional English name) ｜ <a class="habl" href="#ch-05">Desert (ST.7 Fogshore Desert)</a>
沙漠（ST.7 霧岸沙漠）⇒Desert (ST.7 Fogshore Desert)
<b>體制</b>埋在沙中的節狀儲體，只露出頂端⇒<b>Body plan</b>Jointed storage body buried in sand, with only the top exposed
軸在沙下橫走，一列是同一株⇒The axis runs sideways under the sand; one row is one plant
節起稜，膨大儲水⇒Joints are ribbed and swell to store water
露出的節肩有一圈透光窗⇒A ring of light-admitting windows on the exposed shoulder
細柄頂著一顆光囊⇒One lumen sac on a slender stalk
越老的節越大⇒The older the joint, the larger
藻膽素類，濃⇒Bilin pigments, dense
有霧的夜晚⇒Foggy nights
光囊引來傳播者帶走孢子；橫走的軸也會長成新株⇒Lumen sacs attract dispersers that carry the spores; the sideways axis also grows new plants
霧岸沙漠（ST.7）的丘間低地與沙丘坡腳，成列生長。⇒Hollows between dunes and the feet of dunes in the Fogshore Desert (ST.7), growing in rows.
橫走的軸埋在沙下，每隔一段向上長出一疊節，形狀像芽。節肩的窗沒有色素，光穿過窗照到沙下的組織。稜在吸水時撐開，缺水時收攏。⇒The sideways axis is buried in sand and at intervals sends up a stack of joints shaped like a bud. The windows on the shoulder have no pigment, and light passes through them to the tissue under the sand. The ribs spread when it takes up water and close when water is short.
起霧時由節的表面與淺根吸水，乾季停止生長。沙丘移動時，被埋住的一端死去，另一端繼續前進。光囊在有霧的夜裡依序亮起。⇒In fog it absorbs water through the joint surface and shallow roots; in the dry season growth stops. When a dune moves, the buried end dies while the other end keeps advancing. On foggy nights the lumen sacs light up one after another.
生長在結皮的縫隙之間。結皮減少水分蒸發，窗節擋住流沙，兩者互利為推定。⇒Grows in cracks in the teal crust. The crust reduces evaporation and the windowed joint holds back drifting sand; that both benefit is an inference.
節與節潮筍的同源，窗與節潮筍的淺斑同源。⇒The joints are homologous with those of the tidejoint shoot, and the windows with its pale spots.
地球有植物埋在土裡，只露出透光的葉端，讓光照進地下的組織。⇒Some plants on Earth live buried in soil with only light-admitting leaf tips exposed, letting light in to the tissue below ground.
節潮筍的近親進入乾旱地後，儲鹽的節改為儲水。⇒After relatives of the tidejoint shoot entered dry land, joints that stored salt came to store water.
對應南非與納米比亞的窗葉植物，例如生石花。⇒Corresponds to the window-leaved plants of South Africa and Namibia, such as living stones.
Fogcomb（暫定英文名） ｜ <a class="habl" href="#ch-05">沙漠（ST.7 霧岸沙漠）</a>⇒Fogcomb (provisional English name) ｜ <a class="habl" href="#ch-05">Desert (ST.7 Fogshore Desert)</a>
<b>體制</b>成排的弓形長帶，背風緣裂成細絲⇒<b>Body plan</b>Rows of arching long ribbons, split into fine threads on the lee edge
成排橫在霧來的方向上⇒Rows stand across the direction the fog comes from
帶向背風側彎成弓形⇒Ribbons arch towards the lee side
背風緣裂成流蘇狀細絲⇒The lee edge is split into a fringe of fine threads
水珠順著帶流到基部⇒Water beads run down the ribbon to the base
從基部生長，磨損的尖端隨時脫落⇒Grows from the base; worn tips drop off at any time
藻膽素類，量中等⇒Bilin pigments, in medium amounts
未記錄光囊⇒No lumen sacs recorded
霧岸沙漠（ST.7）的迎風坡與丘頂，成排生長。⇒Windward slopes and dune crests of the Fogshore Desert (ST.7), growing in rows.
每株由基部推出數條窄帶，向背風側彎。迎風的一側厚而光滑，背風的一側裂成細絲。霧滴附在絲上，聚成水珠後往下流。⇒Each plant pushes out several narrow ribbons from its base, arching towards the lee. The windward side is thick and smooth, and the lee side is split into fine threads. Fog droplets cling to the threads, gather into beads and run down.
帶全年從基部延長，尖端被風沙磨掉，長度大致不變。繁殖的時期未定。⇒Ribbons lengthen from the base all year while blown sand and fog wear away the tips, so their length stays about the same. The breeding season is undetermined.
滴下的水濕潤基部的沙，附近的結皮較厚。排列的方向與彩骨礁的潮篩（<a href="#ED-07-13">ED-07-13</a>）是同一個道理：攔截的面橫對著流動的方向，兩者沒有親緣關係。⇒Dripping water moistens the sand at the base, and the teal crust nearby is thicker. Its alignment follows the same principle as that of the tide sieve (<a href="#ED-07-13">ED-07-13</a>) on the Painted-Bone Reef: the catching surface stands broadside to the flow. The two are not related.
帶與溺紗帶、伏風絲的同源。⇒The ribbons are homologous with those of the drowned-gauze ribbon and windbow grass.
納米比沙漠的一種甲蟲以身體攔霧取水。⇒A beetle of the Namib Desert catches fog with its body to get water.
帶葉綱以細絲攔霧。成排生長由風向固定推得。⇒A member of the ribbon class catching fog with fine threads. Growth in rows is inferred from the fixed wind direction.
地球的霧漠也有靠葉面攔霧取水的禾草。⇒Earth's fog deserts also have grasses that catch fog on their leaves for water.
Silk-pennant grass（暫定英文名） ｜ <a class="habl" href="#ch-05">冰原（ST.8 極冠冰原）</a>⇒Silk-pennant grass (provisional English name) ｜ <a class="habl" href="#ch-05">Icefield (ST.8 Polar Crown Icefield)</a>
冰原（ST.8 極冠冰原）⇒Icefield (ST.8 Polar Crown Icefield)
<b>體制</b>貼近冰面的細絲叢⇒<b>Body plan</b>Tufts of fine threads close to the ice
細絲叢生，順風倒向一側⇒Tufted fine threads, lying to one side with the wind
絲的尖端有光囊⇒Lumen sacs at the thread tips
叢心有一顆儲存球⇒One storage globe at the centre of the tuft
長在潮井邊與岩縫⇒Grows beside tide wells and in rock cracks
絲從基部生長⇒Threads grow from the base
光合，限夏季⇒Photosynthesis, summer only
極夜⇒Polar night
光囊引來傳播者；傳播者的種類未定⇒Lumen sacs attract dispersers; the kinds are undetermined
極冠冰原（ST.8）的潮井邊緣與露岩的縫隙，叢生。⇒Edges of tide wells and cracks in bare rock on the Polar Crown Icefield (ST.8), in tufts.
數十條細絲從同一個基部長出，順風倒伏，像一面旗。叢心的儲存球一半埋在碎冰或岩屑裡。⇒Dozens of fine threads grow from one base and lie over with the wind like a flag. The storage globe at the centre is half buried in broken ice or rock debris.
夏季行光合作用，把養分存進儲存球。極夜期間停止生長，只維持尖端的光囊。隔年夏季由球重新長出細絲。⇒In summer it photosynthesises and stores nutrients in the globe. During polar night growth stops and only the lumen sacs at the tips are kept going. The next summer, fine threads grow again from the globe.
養分來自潮井濺出的海水，常與冰燈壺（<a href="#ED-06-28">ED-06-28</a>）長在一起。⇒Nutrients come from seawater splashed out of the tide wells; it often grows together with the ice-lantern urn (<a href="#ED-06-28">ED-06-28</a>).
細絲與伏風絲的同源。儲存球由軸的基部膨大而成。⇒The fine threads are homologous with those of windbow grass. The storage globe is the swollen base of the axis.
地球的高緯植物同樣以地下的儲存器官度過冬季。⇒High-latitude plants on Earth likewise survive winter with underground storage organs.
極夜期間維持發光。環境最暗時，少量的光就能被看見。牽強程度中：冬季的傳播者種類未定。⇒Keeping up the glow during polar night. When the surroundings are darkest, a little light is enough to be seen. Strain: medium; the winter dispersers are undetermined.
地球的極地冰面上沒有維管束植物，它們只長在無冰的岩地。⇒There are no vascular plants on Earth's polar ice; they grow only on ice-free rocky ground.
Ice-lantern urn（暫定英文名） ｜ <a class="habl" href="#ch-05">冰原（ST.8 極冠冰原）</a>⇒Ice-lantern urn (provisional English name) ｜ <a class="habl" href="#ch-05">Icefield (ST.8 Polar Crown Icefield)</a>
<b>體制</b>圍著潮井生長的壺形儲體⇒<b>Body plan</b>Urn-shaped storage body growing around tide wells
壺形，由五節上下疊成⇒Urn-shaped, five joints stacked one on another
每節腰上有一圈橢圓的透光窗⇒A ring of oval light-admitting windows around the waist of each joint
窗裡透出藍綠光，亮度不一⇒Blue-green light shows through the windows, at varying brightness
圍著潮井成群生長⇒Grows in groups around tide wells
基部凍在濺冰裡⇒Base frozen into splash ice
冷光體（壺內的光囊）⇒Cold-light symbionts (lumen sacs inside the urn)
光囊引來傳播者；基部也會長出子株⇒Lumen sacs attract dispersers; offsets also grow from the base
極冠冰原（ST.8）的潮井背風側，大小不一的個體聚成一群。離開潮井便少見。⇒Lee side of tide wells on the Polar Crown Icefield (ST.8), individuals of different sizes gathered in a group. Rare away from the wells.
壺身深青近黑，吸收日光使內部比氣溫高。窗在夏季讓光照進內部，在極夜則讓內部光囊的光透出。⇒The body of the urn is deep teal, nearly black, and absorbs sunlight so that the inside is warmer than the air. In summer the windows let light in; in polar night they let out the light of the lumen sacs inside.
夏季由濺出的海水取得養分，存在壺裡。極夜期間靠儲備維持，窗的亮度隨儲備減少而變暗。潮井封閉後，整群逐年死去。⇒In summer it takes nutrients from splashed seawater and stores them in the urn. During polar night it lives on its reserves, and the windows dim as they run down. When a tide well closes, the whole group dies off year by year.
壺內養著冷光體（<a href="#ED-08-01">ED-08-01</a>）。與絲旌草（<a href="#ED-06-27">ED-06-27</a>）共用潮井的養分。⇒Cold-light symbionts (<a href="#ED-08-01">ED-08-01</a>) live inside the urn. It shares the nutrients of the tide well with silk-pennant grass (<a href="#ED-06-27">ED-06-27</a>).
壺與沉壺的儲體同源，窗與窗節的同源。與沉壺列在同一屬，依儲體的外形推定。⇒The urn is homologous with the storage body of the sunken urn, and the windows with those of the windowed joint. It is placed in the same genus as the sunken urn, inferred from the shape of the storage body.
深色的表面吸收較多日光。⇒Dark surfaces absorb more sunlight.
同一扇窗夏季進光、冬季出光。牽強程度中。⇒The same window letting light in during summer and out during winter. Strain: medium.
在 −18 °C 的環境裡保持組織不結冰，推定靠體內的抗凍物質與鹽分。⇒Keeping tissue from freezing at −18 °C, thought to rely on antifreeze substances and salts in the body.
地球的一些極地生物以抗凍蛋白防止體液結冰，沒有大型植物長在冰上。⇒Some polar organisms on Earth keep their body fluids from freezing with antifreeze proteins; no large plants grow on ice.
Forkbone weed（暫定英文名） ｜ <a class="habl" href="#ch-05">礁（ST.9 彩骨礁）</a>⇒Forkbone weed (provisional English name) ｜ <a class="habl" href="#ch-05">Reef (ST.9 Painted-Bone Reef)</a>
礁（ST.9 彩骨礁）⇒Reef (ST.9 Painted-Bone Reef)
<b>體制</b>叢生的鈣化硬枝⇒<b>Body plan</b>Clumps of hard, calcified branches
從基部分成三到五枝⇒Divides into three to five branches at the base
每次分叉轉九十度⇒Each fork turns ninety degrees
枝端與部分岔口有光囊或浮囊⇒Lumen sacs or float bladders at the branch tips and some forks
整叢順著潮流倒向一側⇒The whole clump leans to one side with the tide
光囊引來傳播者帶走孢子；斷枝也能重新附著⇒Lumen sacs attract dispersers that carry the spores; broken branches can also reattach
彩骨礁（ST.9）的潮溝底部與礁牆腳，成叢生長。⇒Floors of tidal channels and feet of reef walls on the Painted-Bone Reef (ST.9), in clumps.
枝有碳酸鹽沉積，硬而易斷。基部以短的附著器抓住礁面，分叉可達六級。⇒Carbonate is deposited in the branches, making them hard and brittle. A short holdfast at the base grips the reef, and branching can reach six levels.
斷枝被潮流帶走，落在硬底上便重新附著。溝底的彩色碎石裡常見半埋的斷枝。⇒Broken branches carried off by the tide reattach when they land on hard ground. Half-buried branches are common in the coloured rubble of the channel floor.
枝叢是幼魚藏身的地方，為推定。⇒The clumps are thought to shelter young fish-like animals.
與溺影海溝的叉骨枝（<a href="#ED-06-15">ED-06-15</a>）是近親。叉骨藻保留捕光色素，行光合作用。浮囊是不再產生孢子的光囊。⇒A close relative of the forkbone branch (<a href="#ED-06-15">ED-06-15</a>) of the Drowned Trench. Forkbone weed keeps its light-harvesting pigments and photosynthesises. Its float bladders are lumen sacs that no longer produce spores.
地球有枝體鈣化、二叉分枝的紅藻。⇒Earth has red algae with calcified, forked branches.
同一個綱在淺水行光合作用，在海溝改由化能菌供養。⇒One class photosynthesising in shallow water and fed by chemosynthetic bacteria in the trench.
名稱裡的「藻」描述外形；它屬於光軸植物，不是藻類。⇒The “weed” in the name describes its appearance; it is an axiphyte, not an alga.
Bead-curtain ribbon（暫定英文名） ｜ <a class="habl" href="#ch-05">礁（ST.9 彩骨礁）</a>⇒Bead-curtain ribbon (provisional English name) ｜ <a class="habl" href="#ch-05">Reef (ST.9 Painted-Bone Reef)</a>
<b>體制</b>靠浮囊直立的帶叢⇒<b>Body plan</b>Ribbon clumps held upright by float bladders
帶從基部往上長，中央有粗肋⇒Ribbons grow up from the base, with a thick midrib
中肋兩側有成串浮囊⇒Strings of float bladders on both sides of the midrib
邊緣薄而透光，有波褶⇒Edges thin and light-admitting, with ruffles
尖端最老，常有缺口⇒The tip is oldest and often notched
指狀的附著器抓住礁面⇒A finger-like holdfast grips the reef
孢子由潮流散布，為推定⇒Spores thought to be spread by the tide
彩骨礁（ST.9）的潮溝底部，數條成叢，附著在礁塊上。⇒Floors of tidal channels on the Painted-Bone Reef (ST.9), several ribbons to a clump, attached to blocks of reef.
帶呈水青色，高矮不一。浮囊大小不同，充滿氣體，使帶在水中直立。氣體的成分未定。⇒The ribbons are teal and of uneven height. Float bladders of different sizes are full of gas and hold the ribbons upright in the water. The composition of the gas is undetermined.
帶全年從基部延長，老的尖端被啃食或磨掉，也有小型生物附著。強流時整叢倒向下游，平潮時豎直。⇒Ribbons lengthen from the base all year; old tips are grazed or worn away, and small organisms also settle on them. In strong flow the whole clump lies downstream, and at slack tide it stands upright.
供小型動物啃食與附著，種類未定。⇒Small animals graze on it and attach to it; the kinds are undetermined.
帶與溺紗帶（<a href="#ED-06-14">ED-06-14</a>）的同源。浮囊是不再產生孢子的光囊，與踩潮樹幼株的同源。⇒The ribbons are homologous with those of the drowned-gauze ribbon (<a href="#ED-06-14">ED-06-14</a>). The float bladders are lumen sacs that no longer produce spores, homologous with those of young tidewalker trees.
地球的大型藻類靠充氣的囊在水中直立。⇒Large algae on Earth stand upright in water with gas-filled bladders.
與溺紗帶的關係。前者靠日光，後者靠化能菌。⇒The relation to the drowned-gauze ribbon. This species lives on sunlight, the other on chemosynthetic bacteria.
對應地球的巨藻，葉片同樣由基部的生長帶延長。⇒Corresponds to Earth's giant kelp, whose blades also lengthen from a growth zone at the base.
Cascade veil（暫定英文名） ｜ <a class="habl" href="#ch-05">溪瀑（ST.10 霧瀑谷）</a>⇒Cascade veil (provisional English name) ｜ <a class="habl" href="#ch-05">Streams and falls (ST.10 Mistfall Valley)</a>
溪瀑（ST.10 霧瀑谷）⇒Streams and falls (ST.10 Mistfall Valley)
<b>體制</b>貼著瀑布垂掛的長帶⇒<b>Body plan</b>Long ribbons hanging against a waterfall
帶從基部往下垂，成排如簾⇒Ribbons hang down from the base in curtain-like rows
基部以指狀附著器抓住岩壁⇒A finger-like holdfast at the base grips the rock
帶面光滑，水貼著流過⇒The ribbon surface is smooth, and water runs down against it
尖端磨損成鬚⇒Tips worn into a fringe
水青色，迎光的一側較深⇒Teal, darker on the side facing the light
孢子由水流與水霧散布，為推定⇒Spores thought to be spread by running water and mist
霧瀑谷（ST.10）的瀑布兩側與水霧能到的岩壁，成排垂掛。⇒Both sides of waterfalls and rock walls within reach of the mist in Mistfall Valley (ST.10), hanging in rows.
帶窄而長，柔軟，順著水流的方向。生長帶在基部，附著器伸進岩縫。⇒The ribbons are narrow, long and soft, and follow the flow of the water. The growth zone is at the base, and the holdfast reaches into cracks in the rock.
帶全年從基部延長，尖端被水流磨掉，長度大致不變。水量大的季節斷得較多，之後由基部補回。⇒Ribbons lengthen from the base all year while the water wears away the tips, so their length stays about the same. More break in seasons of high water, and are then replaced from the base.
帶與岩壁之間的空隙保持潮濕，推定有小型節肢類比棲息。⇒The gap between ribbon and rock stays damp, and small arthropod analogues are thought to live there.
帶與珠簾、溺紗帶的同源。附著器與珠簾的相同，本種沒有浮囊。⇒The ribbons are homologous with those of the bead-curtain ribbon and drowned-gauze ribbon. The holdfast is the same as that of the bead-curtain ribbon; this species has no float bladders.
由基部生長的葉片，尖端受損後仍能延長。⇒Blades that grow from the base can still lengthen after the tip is damaged.
帶葉綱在急流中的優勢。與珠簾的親緣由附著器推定。⇒The advantage of the ribbon class in fast water. Kinship with the bead-curtain ribbon is inferred from the holdfast.
地球的海帶同樣由基部生長，在強流中磨損尖端。⇒Kelp on Earth likewise grows from the base and wears away at the tip in strong currents.
Springrim star（暫定英文名） ｜ <a class="habl" href="#ch-05">熱泉（ST.11 熱泉臺地）</a>⇒Springrim star (provisional English name) ｜ <a class="habl" href="#ch-05">Hot springs (ST.11 Hot Spring Terraces)</a>
熱泉（ST.11 熱泉臺地）⇒Hot springs (ST.11 Hot Spring Terraces)
<b>體制</b>臺階縫隙裡的低矮叢⇒<b>Body plan</b>Low tufts in the cracks of the terraces
寬帶成叢，貼地展開⇒Wide ribbons in tufts, spread flat on the ground
長在水溫 40 °C 以下的外緣⇒Grows on the outer edge, where the water is below 40 °C
葉厚，表面有蠟被⇒Thick leaves with a wax coat
叢心有白色小光囊⇒Small white lumen sacs at the centre of the tuft
沿著臺階的邊緣排成線⇒Lined up along the edges of the terraces
藻膽素類，外覆蠟被⇒Bilin pigments under a wax coat
熱泉臺地（ST.11）最外圈與石灰華臺階的縫隙，沿著邊緣成線生長。⇒The outermost ring of the Hot Spring Terraces (ST.11) and cracks in the travertine steps, growing in lines along the edges.
寬帶由中心往外展開，比骨星（<a href="#ED-06-20">ED-06-20</a>）厚，貼著地面。蠟被擋住蒸氣中的礦物質，也使葉色偏淡。⇒Wide ribbons spread out from the centre, thicker than those of the bonestar (<a href="#ED-06-20">ED-06-20</a>), close to the ground. The wax coat keeps out minerals in the steam and also makes the leaves paler.
泉水改道時，被熱水淹到的一側枯死，另一側繼續往外長。因此植株的排列記錄了泉水過去的邊界。⇒When a spring changes course, the side flooded by hot water dies while the other side keeps growing outwards. The arrangement of the plants therefore records where the spring's edge used to be.
根部接觸色環墊的外緣，由分解的墊取得氮，為推定。⇒The roots touch the outer edge of the ring-coloured mats and are thought to take nitrogen from decaying mat.
寬帶與骨星的同源，光囊的位置相同。⇒The wide ribbons are homologous with those of the bonestar, and the lumen sacs sit in the same position.
地球的熱泉外緣有耐熱的植物，水溫更高處只有微生物。⇒Heat-tolerant plants grow on the outer edge of Earth's hot springs; where the water is hotter there are only microbes.
骨星的近親適應溫熱的地面；以植株的排列推知泉水的舊邊界。⇒Relatives of the bonestar adapting to warm ground; working out a spring's old edge from the arrangement of the plants.
黃石的地熱區有一種禾草，靠體內的真菌與病毒共生而耐熱。⇒A grass in Yellowstone's geothermal areas tolerates heat through a symbiosis with a fungus and a virus inside it.
Whitebranch（暫定英文名） ｜ <a class="habl" href="#ch-05">鹼性泉（ST.12 氫泉白林）</a>⇒Whitebranch (provisional English name) ｜ <a class="habl" href="#ch-05">Alkaline springs (ST.12 Hydrogen-Spring White Grove)</a>
鹼性泉（ST.12 氫泉白林）⇒Alkaline springs (ST.12 Hydrogen-Spring White Grove)
<b>體制</b>雪白的二叉枝，成林⇒<b>Body plan</b>Snow-white forked branches, forming a grove
全株白色，沒有捕光色素⇒White all over, no light-harvesting pigments
基部浸在鹼性泉水裡⇒Base stands in alkaline spring water
枝面有碳酸鹽薄殼⇒Thin carbonate shell on the branches
枝端有小光囊⇒Small lumen sacs at the branch tips
氫泉白林（ST.12）的池邊與臺階上，是林子的主要種類。離開泉水便沒有。⇒Beside pools and on terraces in the Hydrogen-Spring White Grove (ST.12); the main species of the grove. Absent away from the springs.
軸一再二叉，往上伸成樹形，高度未定。基部膨大，內有培養腔，枝裡的管道把養分往上送。⇒The axis forks in two again and again, rising into a tree shape; height is undetermined. The swollen base holds a culture chamber, and channels in the branches carry nutrients upwards.
終年生長，速度由泉水的氫量決定。泉水乾涸後整株死去，留下碳酸鹽的外殼，立在原地。⇒It grows all year, at a rate set by the amount of hydrogen in the spring water. When a spring dries up the whole plant dies, leaving its carbonate shell standing in place.
養分由化能菌（<a href="#ED-08-02">ED-08-02</a>）供應，植株提供棲所與泉水。林下有殼衣生長，為推定。⇒Chemosynthetic bacteria (<a href="#ED-08-02">ED-08-02</a>) supply nutrients, and the plant provides shelter and spring water. Crust lichen analogues are thought to grow beneath the grove.
與溺影海溝的叉骨枝（<a href="#ED-06-15">ED-06-15</a>）是近親，培養腔的構造相同。兩者由海溝上岸，或各自得到化能菌，尚未確定。⇒A close relative of the forkbone branch (<a href="#ED-06-15">ED-06-15</a>) of the Drowned Trench, with a culture chamber of the same structure. Whether it came ashore from the trench or the two gained chemosynthetic bacteria separately is not settled.
不行光合作用的植物多為白色或淡色。⇒Plants that do not photosynthesise are mostly white or pale.
靠化能菌在陸上成林。牽強程度中：地球沒有植物靠化能菌維生。⇒Forming a grove on land by means of chemosynthetic bacteria. Strain: medium; no plant on Earth lives on chemosynthetic bacteria.
地球的水晶蘭全株雪白，養分來自真菌。⇒Earth's ghost pipe is snow-white all over and gets its nutrients from fungi.
Spring chalice（暫定英文名） ｜ <a class="habl" href="#ch-05">鹼性泉（ST.12 氫泉白林）</a>⇒Spring chalice (provisional English name) ｜ <a class="habl" href="#ch-05">Alkaline springs (ST.12 Hydrogen-Spring White Grove)</a>
<b>體制</b>固定在池邊的白色盞⇒<b>Body plan</b>White bowl fixed to the edge of a pool
一圈白色的苞圍成淺盞⇒A ring of white bracts forms a shallow bowl
盞裡盛著流動的泉水⇒Flowing spring water fills the bowl
盞壁內側有細密的褶⇒Fine pleats line the inside of the bowl
短柄固定在臺階上⇒A short stalk fixes it to the terrace
沒有捕光色素⇒No light-harvesting pigments
化能菌（盞壁的褶）⇒Chemosynthetic bacteria (pleats of the bowl wall)
氫泉白林（ST.12）的淺池與臺階邊緣，水流緩慢的地方。⇒Shallow pools and terrace edges in the Hydrogen-Spring White Grove (ST.12), where the water moves slowly.
盞的邊緣有缺口，泉水由一側流進、另一側流出。褶增加接觸泉水的面積，化能菌住在褶裡。⇒The rim of the bowl has notches, and spring water flows in on one side and out on the other. The pleats increase the area in contact with the water, and chemosynthetic bacteria live in them.
碳酸鹽逐年在盞底沉積，老的盞被填平後，由柄側長出新盞。⇒Carbonate builds up on the bottom of the bowl year by year. Once an old bowl is filled in, a new one grows from the side of the stalk.
盞裡的水較靜，推定有小型動物棲息。與白枝（<a href="#ED-06-33">ED-06-33</a>）爭取同一股泉水。⇒The water in the bowl is calmer, and small animals are thought to live there. It competes with the whitebranch (<a href="#ED-06-33">ED-06-33</a>) for the same spring water.
盞與聚光盞、池盞的苞盞同源。聚光盞用來聚熱，池盞接水，本種用來讓泉水流過。⇒The bowl is homologous with the bract bowls of the lightbowl and pool bowl. The lightbowl gathers heat, the pool bowl catches water, and this species lets spring water flow through.
苞盞改為接觸泉水的表面，功能與影扇的圓片相同。牽強程度中。⇒The bract bowl becoming a surface for contact with spring water, with the same function as the discs of the shadow fan. Strain: medium.
地球熱液口的動物同樣以大面積的體表接觸流體，供體內的化能菌使用。⇒Animals of Earth's vents likewise touch the fluid with large areas of body surface, for the use of the chemosynthetic bacteria inside them.
Noon cup（暫定英文名） ｜ <a class="habl" href="#ch-05">潮灘（ST.13 正時潮原）</a>⇒Noon cup (provisional English name) ｜ <a class="habl" href="#ch-05">Tidal flat (ST.13 Fixed-Hour Tideflat)</a>
潮灘（ST.13 正時潮原）⇒Tidal flat (ST.13 Fixed-Hour Tideflat)
<b>體制</b>貼著泥面的盞，正午張開⇒<b>Body plan</b>Bowl lying on the mud, open at noon
一圈寬苞，退潮時張開⇒A ring of wide bracts, open at low tide
漲潮前合攏⇒Closes before the tide comes in
合攏時留住一點海水⇒Keeps a little seawater inside when closed
根莖橫走，成片生長⇒Rhizomes run sideways, forming sheets
苞面水青，邊緣較深⇒Bracts teal, darker at the edges
根莖蔓生；孢子的散布未定⇒Spreads by rhizome; spore dispersal undetermined
正時潮原（ST.13）的中段灘面，成片生長。⇒The middle zone of the Fixed-Hour Tideflat (ST.13), growing in sheets.
苞厚而有彈性，靠基部組織的膨壓開合。合攏時像一顆圓芽，把海水包在裡面，減少正午的失水。⇒The bracts are thick and springy, opening and closing by water pressure in the tissue at their base. Closed, it looks like a round bud with seawater wrapped inside, which reduces water loss at noon.
每天正午退潮時張開，照光約三小時，漲潮前合攏。開合由體內的時鐘控制，水來之前就開始動作。⇒It opens every day at the noon low tide, takes in light for about three hours, and closes before the tide returns. Opening and closing are controlled by an internal clock, and it starts to move before the water arrives.
與夜珠（<a href="#ED-06-36">ED-06-36</a>）長在同一片泥地，活動的時刻相反，為推定的分工。⇒Grows on the same mud as the night bead (<a href="#ED-06-36">ED-06-36</a>) but is active at the opposite hour; this is thought to be a division of time.
盞與池盞、聚光盞的苞盞同源。⇒The bowl is homologous with the bract bowls of the pool bowl and lightbowl.
地球有許多植物依晝夜時鐘開合葉與花。⇒Many plants on Earth open and close their leaves and flowers by a day–night clock.
潮時固定，同一個時鐘就能兼顧晝夜與潮汐。三小時為估計值。⇒With fixed tide times, one clock can serve for both day and night and the tides. Three hours is an estimate.
地球的潮時每天往後延，靠晝夜時鐘無法預知潮水。⇒On Earth the tides come later each day, so a day–night clock cannot predict them.
Night bead（暫定英文名） ｜ <a class="habl" href="#ch-05">潮灘（ST.13 正時潮原）</a>⇒Night bead (provisional English name) ｜ <a class="habl" href="#ch-05">Tidal flat (ST.13 Fixed-Hour Tideflat)</a>
<b>體制</b>半埋在泥裡的成串圓節⇒<b>Body plan</b>Strings of round joints half buried in mud
圓節相連，像一串珠⇒Round joints linked like a string of beads
大半埋在泥裡，露出節頂⇒Mostly buried in mud, with the joint tops exposed
節頂有透光窗⇒Light-admitting windows on the joint tops
午夜退潮時發出藍綠光⇒Gives off blue-green light at the midnight low tide
同一串由一端往另一端亮起⇒Each string lights up from one end to the other
冷光體（節內的光囊）⇒Cold-light symbionts (lumen sacs inside the joints)
全年，午夜退潮時⇒All year, at the midnight low tide
光囊引來傳播者帶走孢子；脫落的節也能長成新株⇒Lumen sacs attract dispersers that carry the spores; shed joints can also grow into new plants
正時潮原（ST.13）的中段到外側灘面，散布在午盞之間。⇒The middle to outer zones of the Fixed-Hour Tideflat (ST.13), scattered among noon cups.
圓節儲存養分與水。窗在白天讓光照進節內，在夜裡讓光囊的光透出。⇒The round joints store nutrients and water. By day the windows let light into the joints; by night they let out the light of the lumen sacs.
白天在淺水下行光合作用。午夜退潮時節頂露出水面，光囊亮起，漲潮後熄滅。孢子在露出的時候才放出。⇒By day it photosynthesises under shallow water. At the midnight low tide the joint tops rise above the water and the lumen sacs light up, going out again when the tide returns. Spores are released only while it is exposed.
傳播者推定是夜裡到灘面進食的節肢類比，種類未定。與午盞（<a href="#ED-06-35">ED-06-35</a>）共用灘面。⇒The dispersers are thought to be arthropod analogues that feed on the flat at night; the kinds are undetermined. It shares the flat with the noon cup (<a href="#ED-06-35">ED-06-35</a>).
節與節潮筍（<a href="#ED-06-11">ED-06-11</a>）的同源，窗與窗節、冰燈壺的同源。⇒The joints are homologous with those of the tidejoint shoot (<a href="#ED-06-11">ED-06-11</a>), and the windows with those of the windowed joint and ice-lantern urn.
有些發光真菌只在夜間發光，由晝夜時鐘控制。⇒Some luminous fungi glow only at night, controlled by a day–night clock.
發光的時刻同時配合晝夜與潮汐。⇒Timing the glow to both day and night and the tides.
地球的潮間帶動物有潮汐時鐘，沒有已知的植物在退潮時發光。⇒Intertidal animals on Earth have a tidal clock; no known plant glows at low tide.
Spineleaf tree（暫定英文名） ｜ <a class="habl" href="#ch-05">寒帶森林（ST.14 霜刺林）</a>⇒Spineleaf tree (provisional English name) ｜ <a class="habl" href="#ch-05">Boreal forest (ST.14 Frostspine Forest)</a>
寒帶森林（ST.14 霜刺林）⇒Boreal forest (ST.14 Frostspine Forest)
<b>體制</b>窄錐形的常綠樹⇒<b>Body plan</b>Narrow, cone-shaped evergreen tree
葉縮成短刺，密生⇒Leaves reduced to short, dense spines
樹形窄錐，枝略下垂⇒Narrow cone shape with slightly drooping branches
葉面有厚蠟被⇒Thick wax coat on the leaves
葉色深青，終年不落⇒Leaves deep teal, kept all year
光囊藏在枝的下側⇒Lumen sacs hidden on the underside of the branches
夏末到初冬⇒Late summer to early winter
霜刺林（ST.14）的主要樹種，成片生長。⇒The main tree of the Frostspine Forest (ST.14), growing in stands.
主幹直，側枝一層層往下斜，枝端捲曲，與突冠樹（<a href="#ED-06-24">ED-06-24</a>）相同。小葉捲成短刺，切面近圓，表面積小。積雪超過枝的承重時順著枝滑落。⇒The trunk is straight, with side branches sloping down in tiers and curling at the tips, as in the crownbreaker tree (<a href="#ED-06-24">ED-06-24</a>). The small leaves are rolled into short spines, almost round in cross-section, with little surface area. Snow slides off along the branches once it is heavier than they can bear.
夏季生長，冬季停止光合作用，但保留葉與色素，日照回升後立刻恢復。樹齡未定。⇒It grows in summer and stops photosynthesis in winter but keeps its leaves and pigments, starting again as soon as the sun returns. Its age is undetermined.
厚層的落枝由絲菌類比緩慢分解。樹冠下的無雪處是 Boreal ssp. 避風的地方，為推定。⇒Thick litter is slowly broken down by fungal analogues. The snow-free ground beneath the crown is thought to be where Boreal ssp. shelters from the wind.
刺葉與垂燈樹（<a href="#ED-06-10">ED-06-10</a>）的小葉同源。光珠絲在本種縮短，只剩貼著枝的光囊。⇒The spine leaves are homologous with the small leaves of the lantern-veil tree (<a href="#ED-06-10">ED-06-10</a>). In this species the lumen strands are shortened, leaving only lumen sacs against the branches.
葉小、有蠟被的樹在寒冷地區失水較少。⇒Trees with small, waxy leaves lose less water in cold regions.
木軸綱的小葉縮成刺，樹形變窄。⇒The small leaves of the wood-axis class shrinking to spines, and the tree shape narrowing.
外形與地球的針葉樹相似，兩者沒有親緣關係，是趨同。⇒It looks like Earth's conifers, but the two are not related; this is convergence.
Turnleaf tree（暫定英文名） ｜ <a class="habl" href="#ch-05">溫帶森林（ST.15 褪青林）</a>⇒Turnleaf tree (provisional English name) ｜ <a class="habl" href="#ch-05">Temperate forest (ST.15 Fading-Teal Forest)</a>
溫帶森林（ST.15 褪青林）⇒Temperate forest (ST.15 Fading-Teal Forest)
<b>體制</b>秋季變色落葉的闊冠喬木⇒<b>Body plan</b>Broad-crowned tree that changes colour and sheds its leaves in autumn
樹冠寬圓，分枝密⇒Wide, round crown with dense branching
小葉薄，沒有蠟被⇒Small thin leaves without a wax coat
春夏水青，秋季黃綠到橙黃⇒Teal in spring and summer, yellow-green to orange-yellow in autumn
冬季無葉，枝端留著光囊⇒Leafless in winter, with lumen sacs left on the branch tips
葉柄基部有脫落的斷面⇒A layer at the base of the leaf stalk breaks cleanly
光合，限春到秋⇒Photosynthesis, spring to autumn only
藻膽素類；秋季分解⇒Bilin pigments; broken down in autumn
落葉後到初春⇒From leaf fall to early spring
褪青林（ST.15）的主要樹種。同一片林子的個體變色有先後。⇒The main tree of the Fading-Teal Forest (ST.15). Trees in the same forest change colour at different times.
小葉薄而大量，春季一次長齊。葉柄基部有一層細胞，秋末斷開。⇒The small leaves are thin and numerous, and all come out at once in spring. A layer of cells at the base of the leaf stalk breaks in late autumn.
秋季日照變短時，葉裡的藻膽素類先分解，氮收回枝幹，露出類胡蘿蔔素的黃與橙，之後落葉。冬季無葉時光囊最容易被看見，散布多在這段時間。⇒As days shorten in autumn, the bilin pigments in the leaves break down first and their nitrogen is withdrawn into the branches and trunk, exposing the yellow and orange of carotenoids; then the leaves fall. Lumen sacs are easiest to see when there are no leaves in winter, and most dispersal happens then.
落葉養著地面的節肢類比與絲菌類比，間接供養 Verdant ssp.，見 <a href="#ED-07-07">ED-07-07</a>。⇒Fallen leaves feed the arthropod analogues and fungal analogues on the ground, and so indirectly support Verdant ssp.; see <a href="#ED-07-07">ED-07-07</a>.
小葉、光囊與垂燈樹、突冠樹的同源。⇒The small leaves and lumen sacs are homologous with those of the lantern-veil tree and crownbreaker tree.
地球的落葉樹在落葉前把葉中的氮收回枝幹。⇒Deciduous trees on Earth withdraw nitrogen from their leaves into the branches and trunk before shedding them.
藻膽素類分解後的顏色順序。冬季散布孢子由無葉時的能見度推得。⇒The order of colours after bilin pigments break down. Winter spore dispersal is inferred from visibility when leafless.
地球的藍綠菌缺氮時也會分解藻膽素類，由藍綠轉為黃綠。⇒Cyanobacteria on Earth also break down bilin pigments when short of nitrogen, turning from blue-green to yellow-green.
Sounding lamp（暫定英文名） ｜ <a class="habl" href="#ch-05">洞窟（ST.17 響燈洞窟）</a>⇒Sounding lamp (provisional English name) ｜ <a class="habl" href="#ch-05">Cavern (ST.17 Sounding-Lamp Cavern)</a>
洞窟（ST.17 響燈洞窟）⇒Cavern (ST.17 Sounding-Lamp Cavern)
<b>體制</b>附生在岩壁的垂燈⇒<b>Body plan</b>Hanging lamp growing on rock walls
一圈白色的苞貼著岩壁⇒A ring of white bracts lies against the rock
細柄垂著一顆光囊⇒One lumen sac hangs from a slender stalk
受震動才發光，隨即熄滅⇒Glows only when shaken, then goes out at once
成群附生，間隔均勻⇒Grows on the rock in groups, evenly spaced
全年（沒有晝夜），受震動時⇒All year (no day or night), when shaken
響燈洞窟（ST.17）的岩壁與洞頂，近地下河處最多。⇒Walls and ceiling of the Sounding-Lamp Cavern (ST.17), most abundant near the underground river.
苞貼著岩壁，接住滲出的水。柄細而有彈性，聲音或氣流使光囊晃動，光囊隨即發光數秒。⇒The bracts lie against the rock and catch seeping water. The stalk is thin and springy; sound or moving air sways the lumen sac, which then glows for a few seconds.
沒有季節。發光消耗大，連續受震動時亮度逐次降低，靜置後恢復。壽命未定。⇒There are no seasons. Glowing is costly: with repeated shaking the light grows weaker each time, and it recovers after rest. Lifespan is undetermined.
化能菌（<a href="#ED-08-02">ED-08-02</a>）由滲水取得硫化物，供應養分。被光引來的小動物留下殘渣，補充氮與磷。⇒Chemosynthetic bacteria (<a href="#ED-08-02">ED-08-02</a>) take sulphides from the seeping water and supply nutrients. Small animals drawn by the light leave remains that add nitrogen and phosphorus.
苞與聚光盞、池盞的苞盞同源。與溺影海溝的釣燈（<a href="#ED-06-17">ED-06-17</a>）是近親，兩者都以一根柄懸著光囊。⇒The bracts are homologous with the bract bowls of the lightbowl and pool bowl. It is a close relative of the lure lamp (<a href="#ED-06-17">ED-06-17</a>) of the Drowned Trench; both hang a lumen sac from a single stalk.
地球的渦鞭毛藻受到擾動便發光。⇒Dinoflagellates on Earth glow when disturbed.
光囊由震動觸發，以及由化能菌供應養分。牽強程度中。⇒Lumen sacs triggered by shaking, and nutrients supplied by chemosynthetic bacteria. Strain: medium.
紐西蘭洞穴裡的一種發光昆蟲幼蟲，也用光引來小蟲。⇒A luminous insect larva in New Zealand caves also draws in small insects with light.
`;}
function langEdb07(){return`
動物相與可馴化生物：瑟瓦蓬蓬 Serval Puff⇒Fauna and domesticable animals: Serval Puff
性別決定⇒Sex determination
XY（基因庫）⇒XY (gene library)
3＋指名亞種⇒3 + nominate subspecies
羽翼・近側⇒Feathered wing, near side
羽翼・近側（覆羽較厚）⇒Feathered wing, near side (thicker coverts)
羽翼・遠側⇒Feathered wing, far side
圖版 07-1 ｜ 翼（羽質，展開）　<em>已去個體色</em>⇒Plate 07-1 ｜ Wing (feathered, spread) <em>individual colours removed</em>
已去個體色⇒individual colours removed
薄膜翼：前後兩片⇒Membrane wing: front and rear panels
薄膜翼：翅脈成列的型態⇒Membrane wing: form with veins in rows
標準翼（收合）⇒Standard wing (folded)
姿勢模板⇒Pose template
圖版 07-2 ｜ 翼（結構）　<em>已去個體色</em>⇒Plate 07-2 ｜ Wing (structure) <em>individual colours removed</em>
蓬尾輪廓⇒Fluffy tail outline
捲蓬尾毛質⇒Curled fluffy tail, fur texture
葉芽尾＋薔薇刺尾⇒Leaf-bud tail + rose-thorn tail
圖版 07-3 ｜ 尾型　<em>已去個體色</em>⇒Plate 07-3 ｜ Tail types <em>individual colours removed</em>
發現與登錄⇒Discovery and registration
由<b>星盟探勘小隊</b>於 Algarance 星域邊境的生態圈發現，由 <b>Algarance 生物改良及育種中心</b>建立遺傳登錄與人工養殖系統。⇒Discovered by the <b>Star League survey team</b> in an ecosphere on the edge of the Algarance sector. The <b>Algarance Centre for Biological Improvement and Breeding</b> set up its genetic registry and captive husbandry system.
俗名與學名的由來⇒Origin of the common and scientific names
Serval 取自地球的藪貓：兩者都有大而靈敏的耳廓、修長的四肢與輕盈的躍動姿態。Puff 指受驚或愉悅時，被毛與胸鬃瞬間蓬起如絨球。兩者的體型也相近：成體肩高約 54–62 公分，體重約 7–18 公斤。相似只在外形，瑟瓦蓬蓬與藪貓沒有親緣關係。⇒Serval comes from the serval of Earth: both have large, sensitive ears, long slender limbs and a light, springing gait. Puff refers to the way the coat and chest ruff puff up like a pompom when the animal is startled or happy. The two are also similar in size: adults stand about 54–62 cm at the shoulder and weigh about 7–18 kg. The likeness is only in appearance; the Serval Puff and the serval are not related.
學名 <i>Aeluropteryx serval</i>：屬名取自希臘文的貓（ailouros）與翼（pteryx），種小名取自藪貓。同樣只指外形。⇒Scientific name <i>Aeluropteryx serval</i>: the genus comes from the Greek for cat (ailouros) and wing (pteryx), and the species epithet from the serval. This, too, refers only to appearance.
與藪貓相似是趨同，見 <a href="#ED-07-11">ED-07-11</a>。⇒The likeness to the serval is convergence; see <a href="#ED-07-11">ED-07-11</a>.
藪貓是非洲的貓科動物，以大耳定位獵物，長腿適合跳躍撲擊。⇒The serval is an African cat. It locates prey with its large ears, and its long legs suit leaping and pouncing.
生理構造與基因多樣性⇒Anatomy and genetic diversity
瑟瓦蓬蓬的體色（水青系、綠系與隱性變異）、斑紋、發光與特殊器官依孟德爾遺傳，變異豐富。各棲息地的選汰不同，各族群常見的等位也不同。發光的有無另依母系遺傳（<a href="#ED-07-06">ED-07-06</a>）。⇒In the Serval Puff, coat colour (teal series, green series and recessive variants), markings, luminescence and specialised organs follow Mendelian inheritance and vary widely. Selection differs between habitats, so the common alleles differ between populations. Whether an animal glows at all is inherited separately, through the mother (<a href="#ED-07-06">ED-07-06</a>).
<b>雙翼構造</b>：翼由鰭條支撐。薄膜翼的翼膜裸露、半透明，翅脈即鰭條，部分個體呈葉脈狀紋理或膜質光澤。羽翼覆有細密絨羽，用於低空滑翔與保溫。⇒<b>Paired wings</b>: The wings are supported by fin rays. The membrane wing has a bare, translucent membrane whose veins are the fin rays; some individuals show leaf-vein patterns or a filmy sheen. The feathered wing is covered in fine down, used for low gliding and for warmth.
雙翼構造⇒Paired wings
<b>特化尾型</b>：尾部在滑翔、跳躍與移動時維持平衡，水生個體也用於游泳。部分尾型擬態植物，或為適應極端環境的變異。⇒<b>Specialised tails</b>: The tail keeps balance while gliding, leaping and moving; aquatic individuals also swim with it. Some tail types mimic plants, or are variants adapted to extreme environments.
特化尾型⇒Specialised tails
<b>生物發光</b>：體內帶有冷光體的個體，在昏暗環境或情緒波動時，紋路與光帶發出柔和冷光。亮度由自身的基因調節。推定最初用於密林與極夜中的同類遠距通訊。⇒<b>Bioluminescence</b>: In individuals that carry cold-light symbionts, the markings and light bands give off a soft cold light in dim surroundings or when emotions run high. Brightness is regulated by the animal's own genes. It is thought to have first served long-distance signalling between members of the species in dense forest and polar night.
生物發光⇒Bioluminescence
性狀依孟德爾遺傳，與地球的有性生殖生物相同。⇒Traits follow Mendelian inheritance, as in sexually reproducing organisms on Earth.
翼的構造見 <a href="#ED-07-10">ED-07-10</a>，發光見 <a href="#ED-07-06">ED-07-06</a>。⇒For wing structure see <a href="#ED-07-10">ED-07-10</a>; for luminescence see <a href="#ED-07-06">ED-07-06</a>.
地球的二倍體有性生殖生物，多數單基因性狀依孟德爾遺傳。⇒In diploid, sexually reproducing organisms on Earth, most single-gene traits follow Mendelian inheritance.
LOCI ｜ 基因庫⇒LOCI ｜ Gene library
翼膜層型態⇒Wing membrane type
體染色體 ｜ 顯隱性（依等級）⇒Autosomal ｜ dominance (by rank)
尾輪廓⇒Tail outline
母系 ｜ 顯隱性（依等級）⇒Maternal ｜ dominance (by rank)
到基因庫看完整資料 →⇒See the full data in the gene library →
型態描述 ｜ 基因庫⇒Form descriptions ｜ Gene library
符號⇒Symbol
基因座⇒Locus
作用方式⇒Mode of action
等位⇒Alleles
翼膜層型態<small>體染色體</small>⇒Wing membrane type<small>Autosomal</small>
體染色體⇒Autosomal
顯隱性（依等級）⇒Dominance (by rank)
<b>Mb</b>薄膜<small>Gossamer</small>⇒<b>Mb</b>Membrane<small>Gossamer</small>
<b>Lf</b>葉片<small>Leafwing</small>⇒<b>Lf</b>Leaf<small>Leafwing</small>
<b>Fm</b>水生鰭膜<small>Aquafin</small>⇒<b>Fm</b>Aquatic fin membrane<small>Aquafin</small>
<b>+</b>羽質⇒<b>+</b>Feathered
尾輪廓<small>體染色體</small>⇒Tail outline<small>Autosomal</small>
<b>Cr</b>層疊波浪尾<small>Crowntail</small>⇒<b>Cr</b>Layered, wavy tail<small>Crowntail</small>
<b>Mp</b>糰糰短尾<small>Pompom</small>⇒<b>Mp</b>Short pompom tail<small>Pompom</small>
<b>Ru</b>荷葉薄紗尾<small>Ruffletail</small>⇒<b>Ru</b>Ruffled gauze tail<small>Ruffletail</small>
<b>Stm</b>莖蔓尾<small>Vinetail</small>⇒<b>Stm</b>Vine tail<small>Vinetail</small>
<b>Bt</b>短圓尾<small>Bobtail</small>⇒<b>Bt</b>Short round tail<small>Bobtail</small>
<b>+</b>蓬尾輪廓⇒<b>+</b>Fluffy tail outline
<b>vl</b>紗鰭尾<small>Veiltail</small>⇒<b>vl</b>Gauze-fin tail<small>Veiltail</small>
生物發光<small>母系</small>⇒Bioluminescence<small>Maternal</small>
母系⇒Maternal
<b>Lm4</b>閃爍夜光<small>Flicker</small>⇒<b>Lm4</b>Flickering night glow<small>Flicker</small>
<b>lum</b>夜光<small>Lumen</small>⇒<b>lum</b>Night glow<small>Lumen</small>
<b>+</b>不發光⇒<b>+</b>No glow
指名亞種（模式型）⇒Nominate subspecies (type form)
溫帶。各基因座皆為野生型；基因庫沒有另立亞種，見 <a href="#ED-07-08" style="color:inherit">ED-07-08</a>。⇒Temperate. Wild type at every locus; the gene library does not list it as a separate subspecies. See <a href="#ED-07-08" style="color:inherit">ED-07-08</a>.
棲息於霜刺林與垂園冰棚周邊的亞種，偏好寒冷的陸域環境。…⇒A subspecies living around the Frostspine Forest and the Hanging-Garden Ice Shelf, preferring cold land environments. …
分布於熱帶到溫帶的山區與森林，與植物季節性共生，可以進行光合作用。…⇒Found in mountains and forests from the tropics to the temperate zone; in seasonal symbiosis with plants, and able to photosynthesise. …
熱帶海域的亞種，水生，常帶生物螢光。…⇒A subspecies of tropical seas; aquatic, often biofluorescent. …
人工養殖與繁衍特性⇒Captive husbandry and reproduction
<b>伴侶生物</b>：登錄個體為育種中心歷代選育的後代，性情穩定、好奇心強、親近人。偏好有熟悉氣味的養殖艙，對服飾、頸飾與小配件沒有排斥反應。⇒<b>Companion animal</b>: Registered individuals descend from generations bred at the breeding centre. They are even-tempered, curious and friendly to people. They prefer a pod with familiar scents, and do not object to clothing, collars or small accessories.
伴侶生物⇒Companion animal
<b>配種次數</b>：每隻登錄個體設有固定的剩餘配種次數，初始 P 世代為 3 次，用於避免少數個體的後代占比過高、維持基因庫的多樣性。${TERMS.owner}可用實驗室的配種計算，依親代基因推演子代，培育兼具兩種變異的個體。⇒<b>Breeding limit</b>: Every registered individual has a fixed number of breedings left, starting at 3 for the P generation. The limit keeps the offspring of a few individuals from dominating and preserves the diversity of the gene pool. Keepers can use the lab's breeding calculator to work out offspring from the parents' genes and breed individuals that combine two variants.
馴化是族群經過多代選育的改變，會連帶改變性情、毛色與臉型。⇒Domestication is change in a population over many generations of selective breeding; it also alters temperament, coat colour and face shape.
地球馴化的哺乳類有一組共同的變化：性情溫馴、毛色改變、臉變短、耳與尾的形狀改變。⇒Domesticated mammals on Earth share a set of changes: tameness, altered coat colour, a shorter face, and changes in the shape of ears and tail.
體色與植被⇒Coat colour and vegetation
體色基因座以綠系、水青系與藍系為主，與植被的藍綠色調相近（<a href="#ED-06-04">ED-06-04</a>），推定是偽裝受到選汰的結果。⇒The coat colour loci are mostly of the green, teal and blue series, close to the blue-green of the vegetation (<a href="#ED-06-04">ED-06-04</a>). This is thought to be the result of selection for camouflage.
各亞種的主要體色也與分布區相符：Boreal ssp. 偏灰白，對應雪地；Tidal Veil ssp. 偏藍紫，對應水面與霧氣。⇒The main coat colour of each subspecies also matches its range: Boreal ssp. is greyish white, matching snow; Tidal Veil ssp. is bluish purple, matching water and mist.
體色由植被與環境的顏色推得。⇒Coat colour is inferred from the colours of the vegetation and surroundings.
地球寒帶的動物有不少在冬季換上白毛，與雪地同色。⇒Many animals of Earth's cold regions grow a white winter coat that matches the snow.
發光的母系遺傳⇒Maternal inheritance of luminescence
生物發光（Bl）只由母親傳給子代。除了突變，子代的發光型與母親相同，與父親無關。⇒Bioluminescence (Bl) passes only from mother to offspring. Mutation aside, the offspring have the same glow type as their mother, whatever the father's.
發光來自皮膚光帶細胞內的冷光體（<a href="#ED-08-01">ED-08-01</a>）。這一支冷光體不能獨立生活，只隨卵的細胞質進入子代。「夜光」與「閃爍夜光」是兩個品系，「不發光」是體內沒有冷光體。發光的強度由宿主自身的基因調節，依孟德爾遺傳。⇒The light comes from cold-light symbionts inside the cells of the skin's light bands (<a href="#ED-08-01">ED-08-01</a>). This lineage cannot live on its own and enters the offspring only with the cytoplasm of the egg. “Night glow” and “flickering night glow” are two strains; “no glow” means the body carries no cold-light symbionts. The strength of the glow is regulated by the host's own genes and follows Mendelian inheritance.
光點沿體側、尾與翼前緣成列，推定沿著祖先的側線分布。夜晚長達 13 小時，林下昏暗，極圈內另有極夜，能以光通訊的個體可能較容易留下後代。⇒The light spots run in rows along the flanks, the tail and the leading edge of the wings, and are thought to follow the lateral line of the ancestors. Nights last 13 hours, the forest floor is dim, and there is polar night inside the polar circles, so individuals that can signal with light may be more likely to leave offspring.
有些動物的共生菌隨卵傳給子代。⇒In some animals, symbiotic bacteria pass to the offspring with the egg.
發光的共生菌隨卵傳遞，以及光點沿側線分布。牽強程度中。⇒Luminous symbionts passed on with the egg, and light spots along the lateral line. Strain: medium.
蚜蟲的共生菌隨卵傳遞，但不發光。深海鮟鱇的發光細菌每一代從環境取得。發光細菌隨卵傳遞在地球沒有確證的例子，只有火體蟲被推論可能如此。⇒The symbionts of aphids are passed on with the egg, but do not glow. The luminous bacteria of deep-sea anglerfish are taken up from the environment each generation. There is no confirmed case on Earth of luminous bacteria passed on with the egg; only pyrosomes have been inferred to do so.
食性與光合共生⇒Diet and photosymbiosis
Verdant ssp. 伏擊小型的節肢類比，也舔食含糖樹液。樹液來自哪一種植物未證實。⇒Verdant ssp. ambushes small arthropod analogues and also licks sugary sap. Which plant the sap comes from is not confirmed.
Boreal ssp. 捕食在雪下活動的小型節肢類比，以大耳聽出位置再撲擊。Tidal Veil ssp. 捕食小型的水生六鰭類，也吃小型的濾食動物。兩者都是由棲息地與體型推定，沒有實測。⇒Boreal ssp. hunts small arthropod analogues active under the snow, locating them with its large ears before pouncing. Tidal Veil ssp. hunts small aquatic hexapterygians and also eats small filter feeders. Both diets are inferred from habitat and body size; neither has been measured.
Verdant ssp. 的毛被與皮膚細胞內住著光合共生體（<a href="#ED-08-03">ED-08-03</a>），體表因此出現苔蘚狀的披覆或葉脈狀的綠紋。共生體每年雨季從環境取得，旱季減少。能不能接納由宿主自身的基因決定（基因庫 Chl），依孟德爾遺傳。⇒Photosymbionts live in the coat and skin cells of Verdant ssp. (<a href="#ED-08-03">ED-08-03</a>), giving the surface a mossy cover or green lines like leaf veins. The symbionts are taken up from the environment each rainy season and dwindle in the dry season. Whether an animal can accept them depends on its own genes (gene library: Chl), which follow Mendelian inheritance.
光合作用最多補充基礎代謝的兩成，而且只在白天，個體仍須進食。⇒Photosynthesis supplies at most two tenths of basal metabolism, and only by day; the animal still has to eat.
兩種共生方式見於同一個亞種，以及補充能量的比例。牽強程度低到中。⇒Both kinds of symbiosis occurring in one subspecies, and the share of energy supplied. Strain: low to medium.
Boreal ssp. 與 Tidal Veil ssp. 的食性。以約 10 公斤的體型只吃小型節肢類比，需要獵物數量很多，牽強程度中。⇒The diets of Boreal ssp. and Tidal Veil ssp. An animal of about 10 kg that eats only small arthropod analogues needs a great many of them. Strain: medium.
藪貓靠聽覺找出草叢下的獵物再跳起撲擊。土狼體重約 10 公斤，幾乎只吃白蟻。樹懶的毛有溝槽，裡面長著綠藻。斑點鈍口螈的胚胎細胞內有綠藻，幼體長大後減少。⇒The serval finds prey under the grass by hearing, then leaps and pounces. The aardwolf weighs about 10 kg and eats almost nothing but termites. Sloth hairs have grooves in which green algae grow. Embryos of the spotted salamander have green algae inside their cells, which decrease as the larvae grow.
亞種的分布與來歷⇒Range and origin of the subspecies
三個亞種的分布不同：Boreal ssp. 對應雪嚎稜線（ST.1）與霜刺林（ST.14），為推定；Verdant ssp. 分布於熱帶到溫帶的山區與森林，目前對應的測站是綠幕林冠（ST.2）、赤道低地林（ST.6）與褪青林（ST.15）；Tidal Veil ssp. 推定對應紗潮淺灘（ST.3）。Tidal Veil ssp. 也出現在霧林與溪瀑，對應的測站是霧瀑谷（ST.10）；高山湖泊與正時潮原（ST.13）也可能有，彩骨礁（ST.9）推定是牠進食的地方。Verdant ssp. 也可能出現在霧瀑谷。Boreal ssp. 也可能到極冠冰原（ST.8）的冰緣與垂園冰棚（ST.16）的冰面。鯨骨丘陵、溺影海溝、霧岸沙漠、熱泉臺地、氫泉白林與響燈洞窟目前沒有對應的亞種。⇒The three subspecies have different ranges. Boreal ssp. is matched, by inference, to Snow-Howl Ridge (ST.1) and the Frostspine Forest (ST.14). Verdant ssp. lives in mountains and forests from the tropics to the temperate zone; the matching stations at present are Green-Veil Canopy (ST.2), the Equatorial Lowland Forest (ST.6) and the Fading-Teal Forest (ST.15). Tidal Veil ssp. is matched, by inference, to Veiltide Shallows (ST.3). Tidal Veil ssp. also occurs in cloud forest and at streams and falls, matching Mistfall Valley (ST.10); it may also live in mountain lakes and on the Fixed-Hour Tideflat (ST.13), and the Painted-Bone Reef (ST.9) is thought to be a feeding ground. Verdant ssp. may also occur in Mistfall Valley. Boreal ssp. may also reach the ice edge of the Polar Crown Icefield (ST.8) and the surface of the Hanging-Garden Ice Shelf (ST.16). Whale Bone Hill, the Drowned Trench, the Fogshore Desert, the Hot Spring Terraces, the Hydrogen-Spring White Grove and the Sounding-Lamp Cavern have no matching subspecies at present.
模式型為指名亞種：羽翼、蓬尾、沒有斑紋。推定是祖先族群留在溫帶原分布區的後代，原分布區可能是褪青林（ST.15）一類的森林。約 80–30 萬年前的冰期把廣布的祖先族群隔開，三個亞種由此分出。⇒The type form is the nominate subspecies: feathered wings, fluffy tail, no markings. It is thought to descend from the part of the ancestral population that stayed in the original temperate range, which may have been a forest like the Fading-Teal Forest (ST.15). Ice ages about 800,000–300,000 years ago split the widespread ancestral population, and the three subspecies arose from this.
三名法的學名：指名亞種為 <i>A. serval serval</i>，Boreal ssp. 為 <i>A. serval borealis</i>，Verdant ssp. 為 <i>A. serval viridis</i>，Tidal Veil ssp. 為 <i>A. serval nebulosa</i>。⇒Trinomial names: the nominate subspecies is <i>A. serval serval</i>, Boreal ssp. is <i>A. serval borealis</i>, Verdant ssp. is <i>A. serval viridis</i> and Tidal Veil ssp. is <i>A. serval nebulosa</i>.
亞種的差異集中在少數效果很大的基因座，其餘基因組幾乎相同，所以外形差別大，仍能互相配種、後代可育。Tidal Veil ssp. 的水生生活是回到祖先的方式，鰭膜與紗鰭尾是重新放大的鰭。⇒The subspecies differ mainly at a few loci of large effect, while the rest of the genome is almost identical. They look very different but can still interbreed and have fertile offspring. The aquatic life of Tidal Veil ssp. is a return to the ancestral way; its fin membranes and veiltail are fins enlarged again.
能互相交配、後代可育的族群屬於同一個生物種。少數基因就能造成很大的外形差別。⇒Populations that can interbreed and have fertile offspring belong to one biological species. A few genes can make a large difference in appearance.
隔離的年代，以及模式型為指名亞種。⇒The dates of the separation, and the nominate subspecies as the type form.
三個亞種的來歷。⇒The origin of the three subspecies.
三刺魚進入淡水後骨板大減，主要由一個基因決定。流蘇鷸的三種雄鳥外形差別很大，由一段倒位的染色體決定。⇒Three-spined sticklebacks lost most of their armour plates after entering fresh water, mainly through one gene. The three kinds of male ruff look very different because of one inverted stretch of chromosome.
本星的脊索類比動物，祖先有三對偶鰭：腹側兩對、背側一對。上岸的一支，腹側兩對變成腿，背側一對先用於展示與散熱，後來用於滑翔。瑟瓦蓬蓬因此有四條腿，另有一對翼。⇒Chordate analogues of Glaumere. Their ancestors had three pairs of fins: two on the underside and one on the back. In the branch that came ashore, the two lower pairs became legs, while the upper pair served first for display and shedding heat, and later for gliding. The Serval Puff therefore has four legs plus a pair of wings.
留在海裡的各支仍保有鰭，見 <a href="#ED-07-12">ED-07-12</a>。⇒The branches that stayed in the sea still have fins; see <a href="#ED-07-12">ED-07-12</a>.
偶鰭有幾對是演化的歷史造成的，不是物理上的限制。⇒The number of paired fins is an accident of evolutionary history, not a physical limit.
祖先有三對偶鰭。⇒Ancestors with three pairs of fins.
背側的一對由鰭變成翼。牽強程度中。⇒The upper pair turning from fins into wings. Strain: medium.
地球的脊椎動物最多兩對附肢，鳥與蝙蝠的翼都由前肢變成。泥盆紀的一種無頜魚有成對的臀鰭，卻沒有胸鰭與腹鰭。二疊紀的一種爬行動物體側有一對滑翔翼，與四肢無關。⇒Vertebrates on Earth have at most two pairs of limbs, and the wings of birds and bats are both modified forelimbs. A jawless fish of the Devonian had paired anal fins but no pectoral or pelvic fins. A Permian reptile had a pair of gliding wings along its sides, unconnected with its limbs.
薄膜翼與羽翼⇒Membrane wing and feathered wing
兩種翼是同一個器官，骨架都是鰭條。薄膜翼是原始的狀態，鰭條之間張著膜，分前後兩片，各有主鰭條。羽翼在鰭條上再長出羽狀的絲被。鰭條的基部有關節，翼可以收攏。⇒The two kinds of wing are the same organ, both framed by fin rays. The membrane wing is the original state: membrane stretched between the rays, in a front and a rear panel, each with a main ray. The feathered wing grows a feathery filament coat on top of the rays. The rays are jointed at the base, so the wing can fold.
羽質是野生型，薄膜是顯性（基因庫 Wbm）：該等位抑制翼上的羽被，露出底下的膜。葉片等型態是膜的增厚與邊緣的變形。⇒Feathered is the wild type and membrane is dominant (gene library: Wbm): the allele suppresses the feathery coat on the wing and exposes the membrane beneath. Leaf wings and similar forms are thickenings of the membrane and changes to its edge.
翼用於滑翔，沒有拍翅飛行的記錄。以體重 10 公斤估算，需要約 1 平方公尺的升力面：兩片翼各約 85×45 公分，其餘由軀幹與尾分擔。翼長與體長相當。這個體重在滑翔動物中偏重，所以只適合由高處往下的短距離低空滑翔。翼面積沒有實測。⇒The wings are used for gliding; flapping flight has not been recorded. For a body weight of 10 kg, about 1 square metre of lifting surface is needed: about 85×45 cm for each wing, with the body and tail making up the rest. Wing length is close to body length. This is heavy for a gliding animal, so it is suited only to short, low glides from a height. Wing area has not been measured.
少數基因的調控就能改變皮膚附屬物的種類，或讓一整區不長羽毛。⇒Changes in the regulation of a few genes can alter the type of skin appendage, or leave a whole area without feathers.
兩種翼的關係與滑翔所需的翼面。牽強程度中。⇒The relation between the two wing types, and the wing area needed for gliding. Strain: medium.
體重 10 公斤，取藪貓的中間值。⇒A body weight of 10 kg, a middle value for the serval.
雞胚短暫加強一種發育訊號，腳上的鱗片就永久變成羽毛。裸頸雞的頸部不長羽毛，由一個基因的調控突變造成。⇒Briefly boosting one developmental signal in chick embryos turns the scales on the feet into feathers permanently. The bare neck of the naked-neck chicken comes from a regulatory mutation in one gene.
與地球哺乳類的相似⇒Likeness to Earth's mammals
大耳、長腿與蓬鬆的被毛各有功能：定位聲音、跳躍撲擊、保溫。功能相同的構造可以在沒有親緣關係的生物身上各自出現。登錄個體又經過歷代選育，外形不代表野生型。⇒Large ears, long legs and a fluffy coat each have a function: locating sound, leaping and pouncing, keeping warm. Structures with the same function can appear separately in unrelated organisms. Registered individuals have also been selectively bred for generations, so their looks do not represent the wild type.
以上仍不足以解釋臉部相似的程度，原因未定。這一點不列為異常現象。⇒This is still not enough to explain how alike the faces are; the cause is undetermined. It is not listed as an anomalous phenomenon.
馴化會連帶改變哺乳類的毛色、臉型、耳與尾。⇒Domestication also changes the coat colour, face shape, ears and tail of mammals.
相似來自趨同與選育。這是全部設定裡最牽強的一條。⇒The likeness comes from convergence and selective breeding. This is the most strained point in the whole setting.
絲狀的保溫被覆在地球上至少出現兩次：哺乳類的毛，以及恐龍與鳥的羽。翼龍的絲狀體是否與羽同源，還沒有定論。⇒Insulating filaments have appeared at least twice on Earth: the hair of mammals, and the feathers of dinosaurs and birds. Whether the filaments of pterosaurs share an origin with feathers is still unsettled.
動物一覽⇒Animals at a glance
被覆⇒Covering
食性⇒Diet
遺傳特徵⇒Genetic features
分布與關係⇒Range and relations
六鰭類；四條腿、一對翼⇒Hexapterygian; four legs and a pair of wings
絲狀被毛；翼為膜或羽⇒Filament coat; wings membranous or feathered
依亞種：Verdant 食節肢類比與樹液；Boreal 食雪下的節肢類比；Tidal Veil 食小型水生六鰭類與濾食動物⇒By subspecies: Verdant eats arthropod analogues and sap; Boreal eats arthropod analogues under the snow; Tidal Veil eats small aquatic hexapterygians and filter feeders
冷光體、光合共生體⇒Cold-light symbionts, photosymbionts
二倍體、XY；發光為母系遺傳⇒Diploid, XY; luminescence inherited through the mother
體外有分節的硬殼⇒Jointed hard shell outside the body
硬殼⇒Hard shell
Verdant ssp. 與 Boreal ssp. 的獵物；推定是光囊的傳播者，見 <a href="#ED-06-02">ED-06-02</a>⇒Prey of Verdant ssp. and Boreal ssp.; thought to be dispersers for the lumen sacs, see <a href="#ED-06-02">ED-06-02</a>
巨肋獸（暫名）⇒Great-rib beast (provisional name)
六鰭類；海生，軀幹直徑推定 6–8 公尺⇒Hexapterygian; marine, body diameter inferred at 6–8 m
只有骸骨，見 <a href="#ED-05-05">ED-05-05</a>⇒Bones only, see <a href="#ED-05-05">ED-05-05</a>
六鰭類；海生，白色⇒Hexapterygian; marine, white
溺影海溝，見 <a href="#ED-05-06">ED-05-06</a>⇒Drowned Trench, see <a href="#ED-05-06">ED-05-06</a>
六鰭類；海生，小型⇒Hexapterygian; marine, small
彩骨礁，成群，見 <a href="#ED-05-11">ED-05-11</a>⇒Painted-Bone Reef, in shoals, see <a href="#ED-05-11">ED-05-11</a>
樹冠滑翔類（暫名）⇒Canopy glider (provisional name)
六鰭類；每側三片鰭，鰭間連著薄膜，尾細長⇒Hexapterygian; three fins on each side joined by thin membrane, long slender tail
薄膜半透明，其餘未定⇒Membrane translucent, the rest undetermined
赤道低地林的樹冠上空，見 <a href="#ED-05-08">ED-05-08</a>。上岸的經過未定⇒Above the canopy of the Equatorial Lowland Forest, see <a href="#ED-05-08">ED-05-08</a>. How it came ashore is undetermined
造礁類（潮篩、螺階）⇒Reef builders (tide sieve, helix stair)
固著的群體動物，有碳酸鹽骨骼⇒Sessile colonial animals with a carbonate skeleton
軟組織覆在骨骼上⇒Soft tissue covering the skeleton
濾食，兼行光合共生⇒Filter feeding plus photosymbiosis
光合共生體；部分有冷光體⇒Photosymbionts; some have cold-light symbionts
彩骨礁，見 <a href="#ED-07-13">ED-07-13</a>⇒Painted-Bone Reef, see <a href="#ED-07-13">ED-07-13</a>
冰垂類（暫名）⇒Ice pendants (provisional name)
固著的單體動物，由冰底往下垂⇒Sessile solitary animals hanging down from the underside of the ice
半透明的軟組織⇒Translucent soft tissue
濾食⇒Filter feeding
部分有冷光體⇒Some have cold-light symbionts
垂園冰棚，見 <a href="#ED-07-14">ED-07-14</a>⇒Hanging-Garden Ice Shelf, see <a href="#ED-07-14">ED-07-14</a>
地球動物的性別決定方式種類繁多，XY 是其中一種。⇒Animals on Earth determine sex in many ways; XY is one of them.
各類動物的存在與體制。⇒The existence and body plans of the animal groups.
巨肋獸的體型，由肋骨高約 5 公尺推得。⇒The size of the great-rib beast, inferred from ribs about 5 m high.
推定的軀幹直徑超過藍鯨，這樣的體型只有在水裡才撐得住。⇒The inferred body diameter exceeds that of a blue whale; a body this size can only be supported in water.
固著在硬底上的群體動物，分泌碳酸鹽骨骼，一代代疊成礁。體內有光合共生體（<a href="#ED-08-03">ED-08-03</a>），同時濾食水中的浮游生物。沒有鰭、足或分節的外殼，與脊索類比、節肢類比都沒有近緣關係。⇒Colonial animals fixed to hard ground. They secrete a carbonate skeleton that builds up into reefs over generations. They carry photosymbionts (<a href="#ED-08-03">ED-08-03</a>) and also filter plankton from the water. They have no fins, feet or jointed shell, and are not closely related to the chordate analogues or the arthropod analogues.
已知兩型，都是暫名。<b>潮篩</b>（<i>Rheethmus transversus</i>，暫定英文名 Tide sieve）是一排直立的齒，齒間張著細絲濾膜；潮流只沿一個方向來回，所以全部橫對著潮流、彼此平行。<b>螺階</b>（<i>Helicobathmus obliquus</i>，暫定英文名 Helix stair）是一根柱子，外側繞著斜盤往上轉；盤面錯開，上層不會完全遮住下層的光。⇒Two types are known, both with provisional names. The <b>tide sieve</b> (<i>Rheethmus transversus</i>, provisional English name) is a row of upright teeth with fine filter membranes stretched between them. The tide only runs back and forth along one line, so all of them stand broadside to it, parallel to one another. The <b>helix stair</b> (<i>Helicobathmus obliquus</i>, provisional English name) is a column with slanting discs winding up around the outside; the discs are offset, so the upper ones do not fully shade the lower.
體色有粉、紫、藍、黃幾型，來自自製的色素蛋白，推定用來減輕強光的傷害。兩型依外形暫列為不同的屬，是否其實是同一種的不同形態，尚未確定。⇒Body colours come in pink, purple, blue and yellow types, from colour proteins the animals make themselves, thought to reduce damage from strong light. The two types are provisionally placed in different genera by form; whether they are in fact different forms of one species is not settled.
地球的珊瑚有光合共生體與自製的色素蛋白；許多濾食的群體橫對著水流生長。⇒Corals on Earth have photosymbionts and make their own colour proteins; many filter-feeding colonies grow broadside to the current.
兩型的外形，由固定的潮流方向與水中的光推得。⇒The form of the two types, inferred from the fixed direction of the tide and the light under water.
造礁類的存在、分類與顏色型的數量。⇒The existence and classification of the reef builders, and the number of colour types.
對應地球的造礁珊瑚與柳珊瑚，兩邊沒有親緣關係。⇒They correspond to Earth's reef-building corals and gorgonians, but the two are not related.
固著在冰棚底面的動物（Ice pendants，暫定英文名）。身體的一端埋進冰裡，另一端往下垂，末端有一圈細長的觸手，濾食水中的顆粒。個體半透明，長度由數公分到數十公分，為推定。⇒Animals fixed to the underside of the ice shelf (Ice pendants, provisional English name). One end of the body is buried in the ice and the other hangs down, ending in a ring of long thin tentacles that filter particles from the water. Individuals are translucent, and their length is inferred to range from a few centimetres to several tens of centimetres.
冰的底面會融化也會結冰，固著的位置因此不斷改變。推定牠們能慢慢鑽進新結的冰，或在冰融時鬆開，隨水流換到別處。⇒The underside of the ice both melts and freezes, so the place they are attached to keeps changing. They are thought to burrow slowly into newly formed ice, or to let go as the ice melts and move elsewhere with the current.
沒有碳酸鹽骨骼，與造礁類（<a href="#ED-07-13">ED-07-13</a>）的親緣關係未定。部分個體有冷光體，冬季在冰下發出藍綠光。⇒They have no carbonate skeleton, and their relation to the reef builders (<a href="#ED-07-13">ED-07-13</a>) is undetermined. Some individuals have cold-light symbionts and glow blue-green under the ice in winter.
地球有海葵把身體埋進南極冰棚的底面，觸手垂在水裡。⇒On Earth, there is a sea anemone that buries its body in the underside of an Antarctic ice shelf, with its tentacles hanging in the water.
鑽進冰裡與更換位置的方式。⇒How they burrow into ice and change position.
冰垂類的存在與分類。⇒The existence and classification of the ice pendants.
地球那種海葵如何鑽進冰裡，目前也還不清楚。⇒How that sea anemone on Earth burrows into the ice is not yet understood either.
預告物種（未公開）⇒Species preview (not public)
後台可編輯：代稱、${TERMS.sil}或遮罩圖、一句預告、預計公開時間、公開後連到完整檔案。⇒Editable in the admin area: code name, silhouette or masked image, a one-line teaser, expected release date, and a link to the full file once public.
↗ 遺傳登錄 配種計算⇒↗ Genetic registry Breeding calculator
`;}
;GH_PK["enedb"].ok=1;