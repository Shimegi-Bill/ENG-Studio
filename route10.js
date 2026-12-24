/* ENG Studio 第十程教材「各行各業」：第 55–60 站、估字第 55–60 招、閱讀 30 篇、字庫 24 組、看圖貼名 6 課、圖表說話 6 課、有多肯定 6 課
   格式同 route.js 一樣（句型 59–64 喺 data.js）。人名、公司、地方都係虛構；真資料（《神奈川沖浪裏》、測驗效應研究、紐西蘭 1893 年請願、臭氧層、旅行者金唱片）寫之前對過兩個來源
   文件多咗六款：site 安全告示板（icons 圖示、heads 三段標題）、wall 展覽牌（by 作者、cells 3 格、pic 畫）、text 課本頁（ch 章節、fig 圖、key [字, 定義]、heads）、
     vote 選舉單張（who 候選人、slogan、fa 頭像）、clim 氣候報告（cells 3 格 [字, 數, 單位]、pts 折線、cap）、log 任務紀錄（cells 3 格、heads 每行時間）
   一站一個 S(站號, {…})：st、tr、tx、wd 同之前一樣；
     lb 看圖貼名 { t, tip [標題, 解釋], pic 場景名（index.html 嘅 SCN）, s [['英文 *部分名*…', 中文, 中文名, 解釋]×6] }；第幾句＝場景第幾個部分，唔好掉轉
     ch 圖表說話 { t, tip, s [['英文 *重點字*…', 中文, [啱嗰幅, 錯, 錯, 錯], 解釋]×6] }
        圖表寫法：l:數,數 折線（加 ; 有第二條線）｜b:數,數/名,名 棒｜p:百分比 圓餅｜s:+ - 0 散點；折線同棒最尾可以加 /名,名
     su 有多肯定 { t, head, from, pic, tip, b 六句（每句「English=中文」，空一行＝另起一段）, s [[把握 0–4, '說把握嗰幾個字', 解釋]×6] }；第幾項＝第幾句
        把握：0 不可能、1 不太可能、2 說不定、3 很可能、4 一定
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序；改咗英文要補錄音 */
(R => {
  R.labels = {}; R.charts = {}; R.sures = {};
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.labels[n] = m.lb; R.charts[n] = m.ch; R.sures[n] = m.su; };

  /* ═════ 第 55 站 工地 ═════ */
  S(55, {
    st: { n: '工地', can: '看得懂安全告示、施工通知和意外報告，知道什麼要戴、什麼不可以碰。', st: [59], art: 's55',
      more: ['讀一句，在圖上找到那個部分', '一句話，配一幅圖表', '看得出作者有多肯定'] },
    tr: { n: '借身體', idea: '機器、馬路和建築物的部分，英文常常向身體借名字：起重機有 arm（手臂），河有 mouth（口），樓梯有 foot（腳）。先想想那個部分在身體哪裏、做什麼。',
      ex: ['The crane swung its long *arm* over the street.', '伸出去、會轉動的長長一條，像人的手臂。', 'swung its long'],
      l: [
        { n: '地方和馬路', s: [
          ['The boat sailed down to the *mouth* of the river, where it meets the sea.', '小船駛到河流出海的地方。', ['河口', '河底', '河邊的樹'], 'where it meets the sea', '河水「吐」進大海的地方，像一張口。'],
          ['Wait for me at the *foot* of the stairs, on the ground floor.', '在地下的樓梯腳等我。', ['最底下', '最上面', '扶手旁邊'], 'on the ground floor', '腳在身體最底：樓梯最低的那一級。'],
          ['The engine died, so we pulled over onto the *shoulder* of the motorway.', '引擎壞了，我們把車停到高速公路的路肩。', ['路邊窄窄一條', '路中間', '收費站'], 'pulled over', '肩在身體兩邊：大路旁邊給壞車停的地方。'],
          ['She was at the *head* of the queue and bought the first ticket.', '她排在隊伍最前面，買到第一張票。', ['最前面', '最後面', '外面'], 'the first ticket', '頭帶着身體走：隊伍的頭就是最前。'],
          ['The market is in the *heart* of the city, so every bus goes there.', '市場在市中心，每輛巴士都到。', ['正中心', '郊外', '山上'], 'every bus goes there', '心在身體中間：城市最中心的地方。'],
          ['A narrow *neck* of land joins the island to the coast.', '一條窄長的陸地把小島和海岸連起來。', ['窄長的一條', '高高的一座', '圓圓的一塊'], 'narrow|joins the island to the coast', '頸又窄又長，連着兩邊。']] },
        { n: '機器和東西', s: [
          ['The *teeth* of the saw are sharp, so keep your fingers away.', '鋸齒很利，手指不要靠近。', ['鋸齒', '把手', '盒子'], 'sharp', '鋸上一排尖尖的東西，像牙齒。'],
          ['The *jaws* of the digger closed on a huge rock and lifted it.', '挖土機的鐵爪夾住大石，把它提起來。', ['會開合的鐵爪', '車輪', '座位'], 'closed on a huge rock', 'jaw 是下巴：一開一合，可以咬住東西。'],
          ['The tower has a *skin* of glass, only two centimetres thick.', '大樓外面包着一層只有兩厘米厚的玻璃。', ['外面薄薄一層', '地底的柱', '裏面的房間'], 'only two centimetres thick', '皮膚包着身體：大樓最外面那一層。'],
          ['You can read the title on the *spine* of the book while it stands on the shelf.', '書放在架上時，看書脊就知道書名。', ['書脊', '最後一頁', '書籤'], 'while it stands on the shelf', 'spine 是脊骨：書站着時，向外的那條邊。'],
          ['The wooden *ribs* of the old ship curve up like a cage.', '舊船的木架彎彎向上，像一個籠。', ['彎彎的木架', '船帆', '救生圈'], 'curve up like a cage', 'rib 是肋骨：一條條彎着，撐起整個身體。'],
          ['The thread is too thick to go through the *eye* of the needle.', '線太粗，穿不過針孔。', ['針孔', '針尖', '針盒'], 'go through', '針上那個小洞，像一隻眼。']] }] },
    tx: [
      { k: 'site', t: '安全告示板', from: 'HARBOUR ROAD SITE', head: 'Stop! Read This First', icons: ['hat', 'boot', 'vest', 'glove'], heads: ['Always', 'Never', 'If something goes wrong'], b: `
S Hard hats, boots and bright vests|V are to be worn|M at all times.=任何時候都要戴安全帽、穿安全鞋和反光衣。
V Keep|O the *walkways*|C clear|M so that nobody trips.=通道要保持暢通，以免有人絆倒。
S All equipment|V must be checked|M before each shift.=每次開工之前，所有器材都要檢查。

- Never|V walk|A under a load|D that is being lifted.=正在吊起的東西，千萬不要在下面走過。
V Do not climb|O the *scaffolding*|M without a safety belt.=沒有安全帶，不要爬上棚架。
- Never|V use|O a ladder|D that looks damaged.=看來壞了的梯子，千萬不要用。

V Report|O every injury,|- however small,|A to the site office.=任何受傷，無論多輕微，都要向工地辦公室報告。
M If you hear three long *blasts*,|V leave|O your tools|- and|V walk|A to Gate B.=聽到三下長響，放下工具，走到 B 閘。`,
        w: [['walkways', 2, ['通道', '走廊的燈', '樓梯'], 'so that nobody trips', 'walk（走）＋ way（路）：給人走路的地方。'], ['scaffolding', 32, ['棚架', '大樹', '圍牆'], 'without a safety belt', '要綁安全帶才可以爬：是大樓外面的架。'], ['blasts', 8, ['長長的響聲', '爆炸', '隊伍'], 'If you hear three long', 'blast 平時是爆炸。這裏用耳朵聽、有三下長的：是響號。']],
        q: [['這塊板想大家怎樣？', '安全地工作', '快點完工', '多買工具', 0], ['吊東西的時候，人要怎樣？', '不要在下面走過', '在下面接住', '幫忙拉繩', 3], ['聽到三下長響，怎樣做？', '放下工具，去 B 閘', '戴上安全帽', '打電話回家', 7]] },
      { k: 'talk', t: '第一天上工', av: 'boss', pic: 'helmet speech', vo: 'mg', b: `
A>- Morning!|S You|V must be|C Sam.|V Put|O this|A on.=早！你一定是 Sam。戴上這個。
B>- A hat?|- But|S I|V 'm only painting|O a door.=帽？我只是來油一道門。
A>S A bird|V dropped|O a nail|A on my head|M last year,|A from the tenth floor.=去年有隻鳥把一口釘丟在我頭上，由十樓掉下來。
A>S The hat|V *cracked*.|S I|V didn't.=帽裂了，我沒有。
B>- Right.|- Hat on.|- What else?=明白，戴帽。還有什麼？
A>V See|O the yellow line?|S Everything past it|V is|C *off limits*.=看見黃線嗎？過了線，全部不准進去。
B>- Why?=為什麼？
A>S The crane|V is working|A there.|S The driver|V can't see|O you|A from up in the *cab*.=起重機在那裏工作。司機在上面的駕駛室，看不見你。
B>- Got it.|- And|S who|V do|S I|V tell|M if something looks wrong?=明白。如果看見不對勁，要告訴誰？
A>- Me.|V Shout|M first,|V apologise|M later.=告訴我。先大叫，之後才道歉。`,
        w: [['cracked', 22, ['裂開了', '飛走了', '變重了'], 'dropped a nail|from the tenth floor', '東西由十樓掉下來打中帽：帽裂了。'], ['off limits', 7, ['不准進去', '沒有限速', '已經完工'], 'past it|The driver can\'t see you', 'limit 是界線。off limits，就是界線外面，不可以去。'], ['cab', 8, ['駕駛室', '的士', '餐車'], 'The driver|from up in', 'cab 平時是的士。司機在起重機上面坐的小房間，也叫 cab。']],
        q: [['他們在做什麼？', '講解工地規矩', '買安全帽', '看雀鳥', 0], ['為什麼不可以過黃線？', '起重機司機看不見你', '油漆未乾', '那裏是辦公室', 7], ['看見不對勁要怎樣？', '馬上大叫告訴他', '自己修好', '等下班才說', 9]] },
      { k: 'mail', t: '修路通知', from: 'Westline Builders', sub: 'Road works on Mill Street', b: `
- Dear resident,=各位居民：
M From Monday 8 May,|S our team|V will be replacing|O the old water pipes|A under Mill Street.=由五月八日星期一起，我們會更換磨坊街地底的舊水管。
S The work|V should take|O about three weeks.=工程應該需時約三星期。
M During this time,|S one lane|V will be closed|- and|S cars|V will take turns|N to pass.=期間會封閉一條行車線，車輛要輪流通過。

M On two days,|S your water|V will be *cut off*|M for a few hours.=其中兩天，你家會停水幾小時。
S We|V will put|O a card|A through your door|M at least 48 hours *beforehand*.=我們會最少在四十八小時之前，把通知卡放進你家門縫。
S Shops|V stay|C open|- and|S the pavement|V is|C safe to use.=商店照常營業，行人路可以安全使用。
S We|V are|C sorry|M for the *inconvenience*|- and|V thank|O you|M for your patience.=不便之處，敬請原諒。多謝你的耐性。
- Westline Builders=Westline 建築公司`,
        w: [['cut off', 7, ['停了', '變熱了', '加價了'], 'replacing the old water pipes|for a few hours', '要換水管，水當然要停一停。'], ['beforehand', 2, ['事前', '事後', '每天'], 'at least 48 hours', 'before（之前）＋ hand：早一步告訴你。'], ['inconvenience', 45, ['不方便', '便利店', '不禮貌'], 'We are sorry', 'in 是「不」，convenience 是方便。']],
        q: [['這封信想說什麼？', '街上要換水管', '停車場關門', '要交水費', 1], ['停水之前會怎樣？', '最少兩天前通知', '沒有通知', '派水給你', 5], ['工程期間，商店怎樣？', '照常營業', '全部關門', '只開晚上', 6]] },
      { k: 'form', t: '意外報告', from: 'WESTLINE BUILDERS', head: 'Accident Report', heads: ['What happened', 'Why it happened', 'What we have changed'], pic: 'helmet list', b: `
M At 10.40 a.m. on 3 March,|S a box of tiles|V fell|A from the third floor.=三月三日上午十時四十分，一箱瓷磚由三樓掉下。
S It|V *narrowly* missed|O a painter|- and|V landed|A on an empty cart.=它差一點打中一名油漆工，落在一架空的手推車上。
S Nobody|V was hurt.=沒有人受傷。

S The box|V had been left|A near the edge|M *overnight*.=那個箱子在邊緣放了一整晚。
S Strong wind|V is thought to have moved|O it.=相信是大風把它吹動了。
S The net|V should have caught|O it,|- but|S one corner|V had *come loose*.=安全網本應接住它，但是有一角鬆了。

S Nothing|V is to be stored|A within two metres of the edge.=離邊緣兩米之內，規定不准放東西。
S The nets|V are now being checked|M twice a day.=安全網現在每天檢查兩次。`,
        w: [['narrowly', 14, ['差一點就', '完全', '慢慢地'], 'Nobody was hurt', 'narrow 是窄：只差窄窄的一點，沒有打中。'], ['overnight', 2, ['過了一整晚', '很高', '在網裏'], 'had been left', 'over（過）＋ night（夜）：放了一整夜。'], ['come loose', 7, ['鬆脫', '收緊', '變乾淨'], 'The net should have caught it, but', 'but 轉彎：本來接得住，因為有一角鬆了。']],
        q: [['箱子掉下來，結果怎樣？', '沒有人受傷', '油漆工受傷', '車子爛了', 2], ['安全網為什麼接不住？', '有一角鬆了', '箱子太大', '沒有掛網', 5], ['現在有什麼新規定？', '邊緣兩米內不准放東西', '不准用瓷磚', '不准上三樓', 6]] },
      { k: 'news', t: '老起重機退休', head: 'Old Tess Lifts Her Last Load', pic: 'crane sun', b: `
S Old Tess, the yellow crane above the harbour,|V will stop|O work|M on Sunday.=海港上空那架黃色起重機「老 Tess」，星期日就要停工。
S She|V was built|M in 1961|- and|V has *outlasted*|O three bridges and nine mayors.=她 1961 年建成，比三條橋和九個市長都撐得更久。

S "The steel|V is|C tired,"|V said|S engineer Maya Lind.=「鋼材已經老化。」工程師 Maya Lind 說。
S "Repairs|V would cost|O more than a new one."=「維修比買新的還貴。」

S Her first driver, now ninety-one,|V *recalled*|O the view.=她的第一位司機今年九十一歲，回想起上面的景色。
S "I|V ate|O my lunch|A up there|M every day|M for twenty years.=「二十年來，我每天都在上面吃午飯。
S You|V could watch|O the whole town|V *going about its business*."=整個鎮忙着過日子，都看在眼裏。」

S The arm|V will be kept|A in the new park,|- where|S children|V will be allowed to climb|O it.=吊臂會留在新公園，讓孩子爬上去玩。`,
        w: [['outlasted', 45, ['比…撐得更久', '比…長得更高', '打敗'], 'was built in 1961', 'out（超過）＋ last（持續）：別人不在了，她還在。'], ['recalled', 45, ['回想起', '打電話給', '收回'], 'for twenty years', 're（再）＋ call（叫）：把記憶叫回來。'], ['going about its business', 7, ['忙着日常的事', '開會談生意', '搬去別處'], 'the whole town', '整塊看：go about your business 是各自忙自己的事。']],
        q: [['老 Tess 是什麼？', '一架起重機', '一艘船', '一位司機', 0], ['為什麼不修理她？', '比買新的還貴', '找不到司機', '市長不喜歡', 3], ['吊臂會怎樣？', '放在公園給孩子爬', '賣到外國', '沉入海底', 7]] }
    ],
    lb: { t: '看圖認工地', tip: ['先看動作，再找部分', '句子會說它在哪裏、做什麼。圖上哪個部分做這件事，就是它。'], pic: 'site', s: [
      ['The *hook* hangs from a long cable and holds the load.', '吊鈎由長長的鋼纜垂下來，鈎住貨物。', '吊鈎', '垂下來、鈎住東西的，就是鈎。'],
      ['The driver climbs up to the *cab* and can see the whole site.', '司機爬上駕駛室，看得見整個工地。', '駕駛室', '高處的小房間，司機坐在裏面。'],
      ['The *scaffolding* stands around the building so that workers can reach the walls.', '棚架圍着大樓，讓工人碰得到外牆。', '棚架', '圍着大樓、可以踩上去的架。'],
      ['The *mixer* turns round and round to keep the concrete soft.', '混凝土車轉個不停，令混凝土不會變硬。', '混凝土車', 'mix 是攪拌：一邊轉，一邊攪。'],
      ['The *foundation* is under the ground and carries the weight of everything.', '地基在地底，撐着整座大樓。', '地基', 'under the ground：往地底找。'],
      ['The *counterweight* sits at the back of the arm and stops the crane from falling over.', '平衡重物在吊臂後面，令起重機不會倒下。', '平衡重物', 'counter（對面）＋ weight（重量）：在另一邊壓住。']] },
    ch: { t: '工地數字', tip: ['先找動詞，再看快慢', 'fall 是跌，rise 是升。sharply 是一下子，steadily 是慢慢地、一直。'], s: [
      ['Accidents *fell sharply* after the new rules.', '新規則實施後，意外大幅減少。', ['l:9,9,8.6,2.2,1.6', 'l:9,8,7,6,5', 'l:2,2.6,3,8.4,9', 'l:5,5,5,5,5'], 'sharply 是急：線一下子掉下來。'],
      ['The number of workers *doubled* in March.', '三月的工人數目增加了一倍。', ['b:4,8/Feb,Mar', 'b:8,4/Feb,Mar', 'b:4,5/Feb,Mar', 'b:4,4/Feb,Mar'], 'double 是兩倍：四格變八格。'],
      ['Costs *rose steadily* all year.', '全年的成本一直穩步上升。', ['l:2,3.5,5,6.5,8', 'l:2,2,2,8,8', 'l:8,6.5,5,3.5,2', 'l:2,7,3,8,4'], 'steadily 是穩步：一條斜斜的直線。'],
      ['*Half of* the injuries were to the hands.', '一半的受傷是傷到手。', ['p:50', 'p:25', 'p:75', 'p:10'], 'half 是一半：圓形切成兩邊。'],
      ['Falls were the biggest cause, *followed by* cuts.', '跌倒是最大的原因，其次是割傷。', ['b:9,6,3/Falls,Cuts,Burns', 'b:6,9,3/Falls,Cuts,Burns', 'b:9,3,6/Falls,Cuts,Burns', 'b:3,6,9/Falls,Cuts,Burns'], 'followed by 是「跟在後面」：第二名。'],
      ['Work *came to a halt* for two weeks, then picked up again.', '工程停頓了兩星期，之後再恢復。', ['l:7,7,0.4,0.4,6,7', 'l:1,1,8,8,1,1', 'l:7,7,7,7,7,7', 'l:8,7,5.5,4,2,0.5'], 'halt 是停：線貼着地，然後再升起。']] },
    su: { t: '今天可以開工嗎？', head: 'Morning Briefing', from: 'SITE OFFICE', pic: 'helmet rain', tip: ['找出那個「有多肯定」的字', 'must、likely、may、unlikely 都在說作者有多大把握。字一換，指針就轉。'], b: `
It is likely to rain again after lunch.=午飯後很可能會再下雨。
We cannot possibly finish the roof this week.=這個星期不可能做完屋頂。
The wind will definitely drop by nine.=風到九點一定會減弱。

The new glass may arrive today.=新玻璃說不定今天會到。
The inspector is bound to ask about the nets.=檢查員一定會問到安全網。
The crane is unlikely to be ready before Friday.=起重機不太可能在星期五之前修好。`,
      s: [[3, 'likely', 'likely 是機會很大，不過不是百分之百。'], [0, 'cannot possibly', 'cannot possibly 是完全沒有可能。'], [4, 'definitely', 'definitely 是「一定」，沒有懷疑。'], [2, 'may', 'may 是一半一半：會到，也可能不到。'], [4, 'bound to', 'bound 是被綁着：走不掉，一定會發生。'], [1, 'unlikely', 'un 是相反：機會很小。']] },
    wd: [
      { n: '工地的東西', w: ['crane|S|起重機|The crane lifted a car.|起重機吊起了一輛車。', 'scaffolding|O|棚架|They are putting up the scaffolding.|他們正在搭棚架。', 'concrete|S|混凝土|The concrete needs a day to dry.|混凝土要一天才乾。', 'brick|O|磚|He carried ten bricks at a time.|他一次搬十塊磚。', 'steel|M|鋼|The bridge is made of steel.|那條橋是用鋼造的。', 'cement|O|水泥|Mix the cement with sand.|把水泥和沙混合。', 'beam|S|橫樑|A wooden beam holds the roof.|一條木樑撐着屋頂。', 'hard hat|O|安全帽|Put on your hard hat.|戴上你的安全帽。'] },
      { n: '工具', w: ['drill|O|電鑽|Can I borrow your drill?|可以借你的電鑽嗎？', 'hammer|O|錘子|She hit it with a hammer.|她用錘子敲它。', 'saw|O|鋸|Cut the wood with a saw.|用鋸把木切開。', 'nail|O|釘子|He hung the picture on a nail.|他把畫掛在釘子上。', 'screw|S|螺絲|One of the screws is missing.|少了一顆螺絲。', 'shovel|O|鏟子|He cleared the snow with a shovel.|他用鏟子鏟走雪。', 'rope|O|繩|Tie the boat with a rope.|用繩綁好小船。', 'equipment|S|器材|The equipment is checked daily.|器材每天都檢查。'] },
      { n: '安全和意外', w: ['injury|S|受傷|His injury is not serious.|他傷得不重。', 'hazard|S|危險的東西|Wet floors are a hazard.|濕地板很危險。', 'regulation|S|規例|The regulations have changed.|規例已經改了。', 'inspect|V|檢查|Someone inspects the lift each month.|每個月都有人檢查升降機。', 'maintain|V|保養|It is cheap to maintain.|它保養起來很便宜。', 'trip over|V|絆倒|Do not trip over the cable.|不要被電線絆倒。', 'precaution|O|預防措施|We took every precaution.|我們做足了預防措施。', 'fire exit|O|防火通道|Do not block the fire exit.|不要堵塞防火通道。'] },
      { n: '施工', w: ['construct|V|建造|The hotel was constructed in 1990.|那家酒店在 1990 年建成。', 'foundation|S|地基|The foundations are ten metres deep.|地基有十米深。', 'infrastructure|S|基礎設施|The city needs better infrastructure.|城市需要更好的基礎設施。', 'blueprint|O|設計圖|She spread the blueprint on the table.|她把設計圖鋪在桌上。', 'dust|S|灰塵|Dust covered everything.|所有東西都蓋着灰塵。', 'install|V|安裝|They installed new windows.|他們裝了新窗。', 'demolish|V|拆掉|The old school was demolished.|舊學校被拆掉了。', 'on schedule|M|按時間表|The work is on schedule.|工程按時間表進行。'] }
    ]
  });

  /* ═════ 第 56 站 藝術館 ═════ */
  S(56, {
    st: { n: '藝術館', can: '看得懂展覽牌、導賞和評論，說得出一幅畫畫了什麼、好在哪裏。', st: [60], art: 's56',
      more: ['讀一句，在畫廊裏找到那樣東西', '參觀人數的圖表，一看就懂', '「是不是真跡」，專家有多肯定'] },
    tr: { n: '有點像', idea: '字尾 -ish 是「有點、大約」，-y 是「有那種質感」，-like 是「像…一樣」。拿走尾巴，看看前面是什麼，就知道它像什麼。',
      ex: ['The paper has a *reddish* mark, the colour of old wine.', 'red 加 ish：有點紅，不是鮮紅。', 'the colour of old wine'],
      l: [
        { n: '-ish 和 -y', s: [
          ['Come at *sevenish*; dinner starts at half past.', '七點左右來吧，七點半才開飯。', ['七點左右', '七點正', '七個人'], 'dinner starts at half past', 'ish 是大約：七點上下，不用準時。'],
          ['The lake was *greenish*, and we could not see the bottom.', '湖水有點綠，看不見湖底。', ['有點綠的', '很清的', '結了冰的'], 'could not see the bottom', 'green 加 ish：帶一點綠色。'],
          ['It is a *smallish* flat, fine for two but not for five.', '那個單位偏小，兩個人住可以，五個人就不行。', ['偏小的', '很貴的', '全新的'], 'fine for two but not for five', 'small 加 ish：不算很小，只是偏小。'],
          ['The cheap cheese was *rubbery* and hard to bite.', '那塊便宜芝士像橡膠，很難咬。', ['像橡膠的', '像牛奶的', '脆脆的'], 'hard to bite', 'rubber（橡膠）加 y：有橡膠的質感。'],
          ['Her hair was so *silky* that the comb slid right through.', '她的頭髮像絲一樣，梳子一梳到底。', ['像絲一樣滑的', '又硬又乾的', '很短的'], 'slid right through', 'silk（絲）加 y：摸起來像絲。'],
          ['The *papery* skin of the onion came off in my fingers.', '洋葱薄得像紙的皮，一碰就掉。', ['薄得像紙的', '很厚的', '有毒的'], 'came off in my fingers', 'paper（紙）加 y：像紙一樣薄和乾。']] },
        { n: '-like', s: [
          ['The wax figure is so *lifelike* that visitors say hello to it.', '那個蠟像很逼真，客人還會向它打招呼。', ['像真人一樣', '很細小', '很殘舊'], 'visitors say hello to it', 'life（生命）＋ like（像）：像活的一樣。'],
          ['The garden had a *dreamlike* beauty, as if we were still asleep.', '花園美得像夢，好像我們還沒睡醒。', ['像做夢的', '很吵的', '很整齊的'], 'as if we were still asleep', 'dream（夢）＋ like（像）。'],
          ['Even at eighty, he laughs with *childlike* joy.', '就算八十歲，他笑起來還像孩子一樣。', ['像孩子般的', '有禮貌的', '假裝的'], 'Even at eighty', 'child（孩子）＋ like（像）：說好的一面，天真。'],
          ['She crossed the roof with *catlike* steps and made no sound.', '她像貓一樣走過屋頂，一點聲音也沒有。', ['像貓一樣輕的', '很沉重的', '很害怕的'], 'made no sound', 'cat（貓）＋ like（像）：又輕又靜。'],
          ['A *warlike* people lived here and fought with every neighbour.', '這裏住過一個好戰的民族，和每個鄰居都打過仗。', ['好戰的', '愛唱歌的', '細小的'], 'fought with every neighbour', 'war（戰爭）＋ like：喜歡打仗的。'],
          ['He gave a *businesslike* answer: the price, the date and nothing else.', '他的回答很公事公辦：價錢、日期，其他一句不說。', ['公事公辦的', '很好笑的', '很長的'], 'the price, the date and nothing else', 'business（生意）＋ like：像談生意那樣，直接、不閒聊。']] }] },
    tx: [
      { k: 'wall', t: '巨浪', from: 'ROOM 4', head: 'The Great Wave', by: 'Katsushika Hokusai', cells: ['about 1831', 'woodblock print', 'ink on paper'], pic: 'gwave', b: `
S Three boats|V fight|O the sea|M as a giant wave is about to break.=三艘船和大海搏鬥，巨浪快要打下來。
S The tiny mountain in the background|V is|C Mount Fuji.=背景那座小小的山，是富士山。
S It|V looks like|C just another wave.=它看起來只像另一個浪。

S Hokusai|V was|C about seventy|M when he designed this print.=北齋設計這幅版畫時，大約七十歲。
S He|V used|O Prussian blue,|O a strong new *pigment* from Europe.=他用了普魯士藍，一種來自歐洲的新顏料，顏色濃烈。
S The picture|V was cut|A into *blocks* of wood|- and|V printed|M thousands of times.=圖畫刻在木塊上，印了幾千張。
S Each copy|V was|C cheap,|- so|S *ordinary* people|V could own|O one.=每一張都很便宜，普通人也買得起。`,
        w: [['pigment', 13, ['顏料', '小豬', '畫筆'], 'Prussian blue', '前面說了 blue：是一種顏色的材料。'], ['blocks', 8, ['一塊塊', '街區', '大樓'], 'of wood', 'block 平時是街區、大樓。後面有 of wood，就是一塊塊木。'], ['ordinary', 22, ['普通的', '有錢的', '外國的'], 'Each copy was cheap', '因為便宜，所以普通人也買得起。']],
        q: [['畫裏有什麼？', '三艘船、巨浪和一座山', '一個漁港', '三座山', 0], ['那種藍色有什麼特別？', '是來自歐洲的新顏料', '會發光', '用海水造', 4], ['為什麼普通人也有一張？', '印了很多，又便宜', '畫家送的', '只有一張', 6]] },
      { k: 'talk', t: '跟導賞員看畫', av: 'staff', pic: 'frame speech', vo: 'fm', b: `
A>- This way, please.|- Now,|O what|V do|S you|V *notice*|M first?=請這邊走。你最先留意到什麼？
B>- The chair.|S It|V 's|C empty.=那張椅子，是空的。
A>- Exactly.|S The artist|V painted|O it|M the week his wife left.=正是。畫家在妻子離開的那個星期畫的。
B>- Oh.|- Now|S the yellow|V looks|C sad.=噢，這樣看，那黃色就很悲傷了。
A>S People|V often say|O that.|V Look|A at the *foreground*.|S There|V 's|C a cup.=很多人都這樣說。看看前景，有一隻杯。
B>- Two cups.|S One|V is half hidden|A behind the curtain.=兩隻杯，一隻有一半藏在窗簾後面。
A>- Eleven years|A in this room,|- and|S I|V have never *spotted*|O that.=我在這個房間十一年，從來沒有發現。
B>- Maybe|S she|V was coming|A back.=也許她正要回來。
A>S I|V 'm going to need|O a new speech.=看來我要重寫講稿了。`,
        w: [['notice', 8, ['留意到', '告示', '買下'], 'what do you|first', 'notice 平時見到是告示。前面有 you，就是動作：留意到。'], ['foreground', 45, ['前面的部分', '遠處的山', '畫框'], 'There\'s a cup', 'fore 是前，ground 是地：畫裏最近的那一層。'], ['spotted', 8, ['發現', '弄髒', '畫上圓點'], 'Eleven years|never', 'spot 平時是一點、污點。做動作，就是一眼看到。']],
        q: [['他們在做什麼？', '看一幅畫', '買傢俬', '搬家', 0], ['畫家什麼時候畫的？', '妻子離開的那個星期', '結婚那天', '十一年前', 2], ['導賞員為什麼要新講稿？', '客人發現了第二隻杯', '那幅畫賣了', '椅子壞了', 5]] },
      { k: 'news', t: '展覽評論', head: 'Small Rooms, Big Feelings', pic: 'frame star', b: `
S The new show at the Harbour Gallery|V is|C easy to miss.=海港畫廊的新展覽，很容易錯過。
S There|V are|C only four rooms, no music and no gift shop.=只有四間房，沒有音樂，也沒有禮品店。
V Go|M anyway.=還是要去。

S Ines Vale|V paints|O *everyday* things:|O a sink, a bus seat, a light left on.=Ines Vale 畫的是日常的東西：洗手盆、巴士座位、忘了關的燈。
S Her style|V looks|C simple|M at first,|- even|C *childish*.=她的風格起初看來很簡單，甚至有點幼稚。
V Stay|M for a minute,|- though,|- and|S the shadows|V begin to move.=不過多留一分鐘，那些影子就好像開始動了。

S Not every picture|V works.|S The big one by the door|V *tries too hard*.=不是每一幅都成功。門口那幅大的，用力過度。
- But|S the small one of a kettle|V stayed|A with me|A all the way home.=但是畫水壺的那幅小畫，一直跟着我回家。
- Four stars.|S Free|M on Mondays|M until 30 June.=四星。六月三十日之前，星期一免費。`,
        w: [['everyday', 2, ['日常的', '昂貴的', '奇怪的'], 'a sink, a bus seat, a light left on', '洗手盆、巴士座位：每天都看得到的東西。'], ['childish', 14, ['幼稚的', '可怕的', '兒童免費的'], 'looks simple at first', 'child 加 ish：像小孩畫的。childlike 是讚，childish 是彈。'], ['tries too hard', 7, ['用力過度', '硬得敲不開', '工作很勤力'], 'Not every picture works', '太想做好，看得出很用力，反而不好。']],
        q: [['作者覺得這個展覽怎樣？', '值得去看', '不用去', '太貴', 2], ['Ines Vale 畫什麼？', '日常的東西', '名人', '大海', 3], ['哪一幅他不喜歡？', '門口那幅大的', '畫水壺那幅', '全部', 6]] },
      { k: 'mail', t: '標誌第三稿', from: 'Theo Park', sub: 'Logo: version three', b: `
- Hi Bella,=Bella，你好：
- Thanks|M for the new *draft*.|S We|V are getting|C close.=多謝你的新稿，我們快成功了。
S The shape|V is|C right|- and|S the lines|V feel|C modern.=形狀對了，線條也很現代。

- Three small things.|- First,|S the green|V looks|C a little *washed out*|A on a phone.=有三件小事。第一，綠色在手機上看來有點太淡。
V Could|S we|V try|O something *bolder*?=可以試試鮮明一點的嗎？
- Second,|S the letters|V sit|C too close together.=第二，字母靠得太近。
- Third,|S my boss|V says|N the bird looks like a potato.=第三，我老闆說那隻鳥像馬鈴薯。
S I|V don't agree,|- but|S he|V is paying|O us both.=我不同意，不過付錢給我們兩個的是他。

- No hurry:|S Thursday|V is|C fine.=不用急，星期四就可以。
- Theo=Theo`,
        w: [['draft', 8, ['初稿', '冷風', '啤酒'], 'We are getting close|feel modern', '還在改、快成功了：是未完成的稿。'], ['washed out', 7, ['太淡、褪了色', '洗乾淨了', '沒有電'], 'the green looks', '洗了很多次的衣服，顏色會變淡。'], ['bolder', 15, ['更鮮明的', '更便宜的', '更圓的'], 'a little washed out', '太淡，所以想要相反的：更鮮明。']],
        q: [['Theo 想 Bella 做什麼？', '把標誌改好一點', '買馬鈴薯', '畫一張綠色的海報', 3], ['綠色有什麼問題？', '在手機上太淡', '太深', '印錯了', 3], ['誰說鳥像馬鈴薯？', 'Theo 的老闆', 'Theo', 'Bella', 6]] },
      { k: 'wall', t: '請勿清潔', from: 'ROOM 9', head: 'Do Not Clean', by: 'Rosa Quint', cells: ['2019', 'mixed media', 'buckets, mop, paint'], pic: 'mopart', b: `
S This work|V is made of|O things the artist found in the museum.=這件作品，用畫家在館裏找到的東西做成。
S The buckets|V belonged to|O the night cleaners.=水桶是夜班清潔工的。
S Each one|V was filled with|O a colour from a famous painting upstairs.=每個水桶都裝着樓上一幅名畫的一種顏色。
S Quint|V asks|O a simple question:|S who|V makes|O a museum|C beautiful?=Quint 問了一個簡單的問題：是誰令博物館美麗？

M On its first night,|S a new cleaner|V *mistook*|O it|M for real work|- and|V *emptied*|O the buckets.=展出第一晚，一個新來的清潔工以為真的要收拾，把水桶倒空了。
S The artist|V was|C *delighted*.=畫家高興極了。
S "She|V has finished|O it,"|S she|V said.=「是她完成了這件作品。」她說。
M Today,|S the work|V is shown|M exactly as the cleaner left it.=今天，作品照着清潔工離開時的樣子展出。`,
        w: [['mistook', 45, ['誤以為', '偷走', '小心看着'], 'for real work', 'mis（錯）＋ took（拿）：當錯了。'], ['emptied', 35, ['倒空', '裝滿', '畫上花紋'], 'mistook it for real work', 'empty 是空的。做動作，就是把它變空。'], ['delighted', 22, ['很高興', '很生氣', '很疲倦'], 'She has finished it', '她說清潔工「完成了」作品：是高興。']],
        q: [['這件作品用什麼做？', '水桶和顏料', '石頭', '樓上的名畫', 1], ['清潔工做了什麼？', '把水桶倒空了', '打爛了畫', '畫了一幅畫', 4], ['畫家覺得怎樣？', '很高興', '很生氣', '想重新做過', 5]] }
    ],
    lb: { t: '看圖認畫廊', tip: ['遠、近、旁邊，都是線索', 'far behind、close enough、in the middle：位置字會帶你的眼睛去找。'], pic: 'gallery', s: [
      ['The *frame* goes all the way around the picture, like a gold window.', '畫框圍着整幅畫，像一扇金色的窗。', '畫框', '圍着畫的四條邊。'],
      ['In the *background*, far behind everything, you can see blue mountains.', '在背景，最遠的地方，看得見藍色的山。', '背景', 'far behind：最遠的那一層。'],
      ['A red boat sits in the *foreground*, close enough to touch.', '前景有一艘紅色小船，近得好像摸得到。', '前景', 'close enough to touch：最近的那一層。'],
      ['The *sculpture* stands in the middle of the room, and you can walk all around it.', '雕塑放在房間中間，可以繞着它走一圈。', '雕塑', '可以繞着走：它是立體的。'],
      ['Read the *caption* on the wall to learn the title and the date.', '看看牆上的說明牌，就知道畫名和年份。', '說明牌', '寫着畫名和年份的小牌。'],
      ['Please stay behind the *rope*, which stops visitors from getting too close.', '請站在圍繩後面，它令客人不會走得太近。', '圍繩', '擋在前面，不讓人走近。']] },
    ch: { t: '誰來看展覽', tip: ['peak 是最高，dip 是低一低', '像山頂的是 peak；像路上一個小坑的是 dip；平平一條的是 level off。'], s: [
      ['Visitor numbers *peaked* in August.', '參觀人數在八月到達最高。', ['l:2,4,9,5,3/Jun,Oct', 'l:9,6,2,6,9/Jun,Oct', 'l:2,3.5,5,7,9/Jun,Oct', 'l:6,6,6,6,6/Jun,Oct'], 'peak 是山頂：升到最高，之後落下。'],
      ['*A third of* the visitors came from abroad.', '三分之一的客人來自外國。', ['p:33', 'p:66', 'p:50', 'p:3'], 'a third 是三分之一：三塊拿一塊。'],
      ['Sales *dipped* in May, then recovered.', '銷量在五月跌了一點，之後回升。', ['l:7,7,4.5,7,7.4', 'l:7,7,9.5,7,7', 'l:7,6,4,3,1.5', 'l:2,3.5,5,7,8'], 'dip 是輕輕沉一下，很快又回來。'],
      ['The poster *sold best*, and the mug worst.', '海報賣得最好，杯子賣得最差。', ['b:9,5,2/Poster,Card,Mug', 'b:2,5,9/Poster,Card,Mug', 'b:5,9,2/Poster,Card,Mug', 'b:9,2,5/Poster,Card,Mug'], 'best 是最高的棒，worst 是最矮的。'],
      ['Young visitors *overtook* older ones for the first time.', '年輕客人首次比年長的多。', ['l:3,4,5.5,8;7,6.6,6,5/Young,Older', 'l:7,6.6,6,5;3,4,5.5,8/Young,Older', 'l:3,3.4,4,4.4;7,7.2,7.6,8/Young,Older', 'l:7,7.4,7.8,8.4;3,3.2,3.4,3.6/Young,Older'], 'overtake 是超車：本來在下面，後來走到上面。'],
      ['Ticket sales rose at first but have now *levelled off*.', '門票銷量起初上升，現在已經平穩。', ['l:2,5,7.6,8,8,8', 'l:2,3,4,5.4,7,9', 'l:8,8,7.6,5,3,2', 'l:2,8,3,8,3,8'], 'level 是平：升完之後，線變平。']] },
    su: { t: '是真跡嗎？', head: 'Is It Real?', from: 'ART EXPERT', pic: 'frame lens', tip: ['專家說話，字字有分寸', 'certainly 是百分之百，probably 是八成，perhaps 是一半，little chance 是兩成。'], b: `
In all likelihood, it came from the master's workshop.=它很可能出自大師的工場。
Perhaps a student painted the hands.=那雙手說不定是學生畫的。
The wood is certainly from the 1600s.=木板肯定是十七世紀的。

It is out of the question that the master painted the dog.=那隻狗絕不可能是大師畫的。
The blue paint was probably added later.=藍色顏料很可能是後來加上去的。
There is little chance that the name is real.=簽名是真的，機會很小。`,
      s: [[3, 'In all likelihood', 'likelihood 是 likely 的名詞：機會很大。'], [2, 'Perhaps', 'perhaps 和 maybe 一樣：說不定。'], [4, 'certainly', 'certainly 是肯定，百分之百。'], [0, 'out of the question', '連問都不用問：沒有可能。'], [3, 'probably', 'probably 是八成，差不多可以相信。'], [1, 'little chance', 'little 是很少：機會很小。']] },
    wd: [
      { n: '畫和雕塑', w: ['portrait|S|人像|The portrait looks like my uncle.|那幅人像很像我叔叔。', 'landscape|O|風景（畫）|He painted the same landscape each spring.|他每年春天都畫同一片風景。', 'sketch|O|草圖|She made a quick sketch of the dog.|她很快畫了一張狗的草圖。', 'masterpiece|C|傑作|Everyone calls it a masterpiece.|人人都說它是傑作。', 'canvas|A|畫布|There was a hole in the canvas.|畫布上有一個洞。', 'gallery|S|畫廊|The gallery opens at eleven.|畫廊十一點開門。', 'exhibit|V|展出|Her work is exhibited in Paris.|她的作品在巴黎展出。', 'collector|S|收藏家|A collector bought it for a million.|一位收藏家用一百萬買了它。'] },
      { n: '樣子和風格', w: ['visual|N|視覺的|The film has strong visual effects.|那齣電影的視覺效果很強。', 'contemporary|N|當代的|I prefer contemporary art.|我比較喜歡當代藝術。', 'classic|N|經典的|It is a classic design from 1950.|它是 1950 年的經典設計。', 'abstract|C|抽象的|The picture is completely abstract.|那幅畫完全是抽象的。', 'elegant|C|優雅|The chair is simple but elegant.|那張椅子簡單而優雅。', 'delicate|C|精緻易碎|Be careful: the glass is delicate.|小心，那玻璃很精緻，容易碎。', 'vivid|N|鮮明的|He uses vivid colours.|他用的顏色很鮮明。', 'dull|C|暗淡；沉悶|The colours have become dull.|那些顏色變得暗淡。'] },
      { n: '顏色和光', w: ['tone|S|色調；語氣|The tone of the picture is warm.|那幅畫的色調很暖。', 'shade|O|深淺；陰影|She chose a darker shade of blue.|她選了深一點的藍。', 'contrast|S|對比|The contrast between light and dark is strong.|光和暗的對比很強。', 'pale|C|淡色的；蒼白|The walls are pale yellow.|牆是淡黃色的。', 'golden|N|金色的|Golden light came through the window.|金色的光從窗外照進來。', 'transparent|C|透明的|The curtain is almost transparent.|那塊窗簾差不多是透明的。', 'glow|V|發光|The lamps glow at night.|那些燈晚上會發光。', 'reflect|V|反映；反射|The water reflects the sky.|水面映着天空。'] },
      { n: '設計和建築', w: ['architect|S|建築師|The architect drew it on a napkin.|建築師把它畫在餐巾上。', 'architecture|O|建築（風格）|I love the architecture of old stations.|我喜歡舊車站的建築。', 'logo|S|標誌|The logo is a red bird.|標誌是一隻紅色的鳥。', 'layout|O|佈局|We changed the layout of the shop.|我們改了店鋪的佈局。', 'curve|S|曲線|The roof has a gentle curve.|屋頂有一條柔和的曲線。', 'texture|O|質感|The wall has a rough texture.|那面牆的質感很粗糙。', 'decorate|V|裝飾|They decorated the hall with flowers.|他們用花裝飾禮堂。', 'imaginative|C|有想像力的|Her drawings are imaginative.|她的畫很有想像力。'] }
    ]
  });
})(window.ENG_ROUTE);
/* 第 57–58 站：課本、選舉 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.labels[n] = m.lb; R.charts[n] = m.ch; R.sures[n] = m.su; };

  /* ═════ 第 57 站 課本 ═════ */
  S(57, {
    st: { n: '課本', can: '看得懂教科書、課堂筆記和教授的評語；學術字不認識，也能靠定義和圖跟得上。', st: [61], art: 's57',
      more: ['讀一句，在火山圖上找到那個部分', '記憶曲線、成績圖，看圖就懂', '科學家說話，有多肯定'] },
    tr: { n: '看不見的東西', idea: '-hood、-ship、-dom、-th、-ity 這些字尾，會把一個字變成看不見、摸不到的東西：child 是孩子，childhood 是童年。先看前面的字，再想「那段日子、那種關係、那個程度」。',
      ex: ['We met at school, and our *friendship* has lasted for forty years.', 'friend（朋友）加 ship：看不見的，是友情。', 'has lasted for forty years'],
      l: [
        { n: '-hood、-ship、-dom', s: [
          ['I spent my *childhood* on a farm and moved to the city at twelve.', '我的童年在農場度過，十二歲才搬到城市。', ['童年', '孩子的房間', '退休生活'], 'moved to the city at twelve', 'child（孩子）＋ hood：做孩子的那段日子。'],
          ['The two shops ended their *partnership* and now compete with each other.', '兩家店結束了合作關係，現在互相競爭。', ['合作關係', '一艘大船', '週年慶'], 'now compete with each other', 'partner（拍檔）＋ ship：做拍檔的關係。'],
          ['She took over the *leadership* of the team when the captain left.', '隊長離開後，她接手帶領這隊人。', ['帶領的位置', '球衣', '更衣室'], 'when the captain left', 'leader（領袖）＋ ship：做領袖的位置。'],
          ['He went home out of *boredom*, because nothing had happened all day.', '整天沒有事發生，他悶得回家去。', ['沉悶', '高興', '頭痛'], 'nothing had happened all day', 'bored（悶）＋ dom：悶的感覺。'],
          ['My grandmother shared a piece of *wisdom*: "Never argue when you are hungry."', '祖母送我一句智慧：「餓的時候不要吵架。」', ['智慧', '蛋糕', '傢俬'], 'Never argue when you are hungry', 'wise（有智慧）＋ dom：看不見的智慧。'],
          ['The young king ruled a small *kingdom* of three valleys.', '年輕的國王統治一個有三個山谷的小王國。', ['王國', '家庭', '船隊'], 'The young king ruled', 'king（國王）＋ dom：國王管的地方。']] },
        { n: '-th 和 -ity', s: [
          ['Check the *depth* of the pool before you jump in.', '跳進泳池之前，先看看有多深。', ['深度', '顏色', '價錢'], 'before you jump in', 'deep（深）變 depth：有多深。'],
          ['We sat by the fire and enjoyed the *warmth*.', '我們坐在火爐旁，享受那份溫暖。', ['溫暖', '音樂', '安靜'], 'by the fire', 'warm（暖）加 th：暖的感覺。'],
          ['Measure the *width* of the door, or the sofa will not go through.', '先量一量門有多闊，不然沙發過不去。', ['闊度', '重量', '年齡'], 'will not go through', 'wide（闊）變 width：有多闊。'],
          ['Thanks to the *clarity* of her notes, every word was easy to read.', '她的筆記很清楚，每個字都容易看。', ['清楚', '長度', '香味'], 'easy to read', 'clear（清楚）變 clarity：清楚的程度。'],
          ['In July the *humidity* is so high that towels never dry.', '七月濕度很高，毛巾永遠不乾。', ['濕度', '山丘', '工資'], 'towels never dry', 'humid（潮濕）加 ity：有多濕。'],
          ['The *popularity* of the song surprised him: millions had played it.', '那首歌受歡迎得令他驚訝，有幾百萬人聽過。', ['受歡迎程度', '長度', '語言'], 'millions had played it', 'popular（受歡迎）加 ity：有多受歡迎。']] }] },
    tx: [
      { k: 'text', t: '課本：火山', from: 'EARTH SCIENCE', ch: 'Unit 6', head: 'Inside a Volcano', fig: 'volc', cap: 'Figure 6.1  A volcano, cut in half', key: ['magma', 'hot, liquid rock under the ground'], heads: ['How it works', 'Quiet ones and loud ones'], b: `
S A volcano|V is|C an opening in the Earth's *crust*.=火山是地殼上的一個開口。
A Deep below it|V is|S a *chamber* full of magma.=它的深處有一個充滿岩漿的空間。
M When the pressure becomes too great,|S the magma|V is forced|A up a pipe|D called the vent.=壓力太大時，岩漿就被迫沿着一條叫「火山道」的管子向上走。
M Once it reaches the surface,|S it|V is known as|C lava.=一到地面，它就叫做熔岩。
S Each eruption|V adds|O a new *layer* of ash and rock,|- so|S the mountain|V grows.=每次爆發都會加上一層新的灰和石，所以山會越來越高。

S Not every volcano|V erupts|M with a bang.=不是每座火山爆發時都轟然巨響。
S Some|V leak|O lava|M quietly|M for years.=有些多年來只靜靜滲出熔岩。
- Check yourself:|C what|V is|S the difference between magma and lava?=考考自己：岩漿和熔岩有什麼分別？`,
        w: [['crust', 8, ['最外面的硬殼', '最深處', '大海'], 'an opening in the', 'crust 平時是麵包皮。地球外面也有一層硬皮。'], ['chamber', 5, ['大空間', '一個人', '石頭'], 'full of magma', '可以「裝滿」岩漿：是一個空間。'], ['layer', 28, ['一層', '一個洞', '一種動物'], 'Each eruption adds a new', '每次加一點，一次疊一次：就是一層。']],
        q: [['這一頁想解釋什麼？', '火山裏面是怎樣的', '怎樣爬火山', '石頭的價錢', 0], ['岩漿到了地面，叫什麼？', 'lava', 'vent', 'ash', 3], ['火山為什麼越來越高？', '每次爆發加一層灰和石', '地面一直升高', '樹越種越多', 4]] },
      { k: 'talk', t: '折斷了的飲管', av: 'staff', pic: 'flask question', vo: 'fm', b: `
A>- Right, everyone.|- Why|V does|S a straw|V look|C broken|A in water?=好，各位。為什麼飲管放在水裏，看來好像斷了？
B>M Because|S it|V 's|C cheap?=因為它便宜？
A>- *Nice try*.|S Light|V *bends*|M when it goes from air into water.=猜得好，不過不對。光由空氣進入水，就會彎。
B>- So|S the straw|V is|C fine,|- and|S my eyes|V are|C wrong?=那麼飲管沒有事，是我的眼睛錯了？
A>S Your eyes|V *assume*|N light travels in straight lines.=你的眼睛以為光永遠走直線。
B>V Does|S that|V happen|M with glass too?=玻璃也會這樣嗎？
A>- It does.|S That|V 's|C how your glasses work.=會，你的眼鏡就是這樣運作。
B>- Wait.|V Is|S this|V going to be|A in the exam?=等等，這個考試會考嗎？
A>S Everything I say twice|V is|A in the exam.=我說過兩次的，全部會考。
A>S Light|V bends.=光會彎。`,
        w: [['Nice try', 10, ['猜錯了，但肯試', '答對了', '很好吃'], 'Because it\'s cheap', '聽語氣：答案不對，老師客氣地說「試得好」。'], ['bends', 22, ['彎', '變熱', '變黑'], 'a straw look broken in water', '飲管看來斷了，是因為光彎了。'], ['assume', 30, ['以為', '懷疑', '忘記'], 'light travels in straight lines', '代「以為」回去：眼睛以為光走直線，通。']],
        q: [['他們在談什麼？', '光在水裏會彎', '飲管的價錢', '買眼鏡', 0], ['眼睛為什麼會看錯？', '以為光走直線', '太累', '水太髒', 4], ['老師最後為什麼再說一次？', '暗示考試會考', '忘記說過了', '有人聽不到', 8]] },
      { k: 'abs', t: '重看，還是考自己？', from: 'STUDY NOTES: MEMORY', head: 'Read Again, or Test Yourself?', heads: ['Question', 'Method', 'Results', 'What it means'], pic: 'book question', b: `
S Which|V helps|O you|V remember|O more:|- reading again, or testing yourself?=哪樣令你記得更多：重看一次，還是考考自己？

M In 2006,|S two *psychologists* in the United States|V gave|I students|O a short text.=2006 年，美國兩位心理學家給學生一篇短文。
S One group|V read|O it|M again and again.=一組不斷重看。
S The other|V read|O it|M once,|- then|V wrote down|O all they could remember,|M three times.=另一組只看一次，然後把記得的全部寫下來，寫三次。

M Five minutes later,|S the readers|V were|C slightly *ahead*.=五分鐘後，重看的一組稍微領先。
M A week later,|S the picture|V had *reversed*.=一星期後，情況倒轉了。
S The testers|V remembered|O about 60 per cent,|- and|S the readers|O only 40.=考自己的一組記得大約六成，重看的一組只有四成。

S Reading again|V feels|C easy,|- so|S we|V think|N we know it.=重看感覺容易，所以我們以為自己記住了。
S Pulling an idea out of your own head|V is|C harder,|- and|S that|V is|C why it works.=由自己腦裏把東西挖出來比較難，正因為難，才有效。`,
        w: [['psychologists', 53, ['心理學家', '心臟科醫生', '記者'], 'gave students a short text', 'psycho（心理）＋ ologist（專家）。'], ['ahead', 2, ['領先', '落後', '抬頭'], 'Five minutes later', 'a ＋ head（頭）：走在前頭。'], ['reversed', 45, ['倒轉了', '一樣', '更清楚了'], 'The testers remembered about 60 per cent, and the readers only 40', 're（回去）＋ verse（轉）：本來領先的，現在落後。']],
        q: [['這個研究想知道什麼？', '哪種溫習方法記得久', '誰寫字快', '多少人喜歡看書', 0], ['一星期後，哪一組記得多？', '考自己的一組', '重看的一組', '一樣多', 6], ['為什麼考自己有效？', '要用力從腦裏挖出來', '比較舒服', '有獎品', 8]] },
      { k: 'mail', t: '教授的評語', from: 'Dr Lena Osei', sub: 'Your essay on cities', b: `
- Dear Marcus,=Marcus：
- Thank you|M for your essay.|S I|V enjoyed|O it,|- and|S the opening|V is|C excellent.=多謝你的文章。我看得很享受，開頭寫得非常好。
S Your main *argument*,|D that cities should plant more trees,|V is|C clear.=你的主要論點很清楚：城市應該多種樹。

- However,|S it|V needs|O stronger *evidence*.=不過，需要更有力的證據。
S One photo of your own street|V is not|C enough.=一張你家街道的照片並不足夠。
S You|V also write|N "everyone knows"|M three times.=你還寫了三次「人人都知道」。
M If everyone knows it,|V tell|I the reader|N how we know.=如果人人都知道，就告訴讀者，我們是怎樣知道的。

V Look at|O the two studies I have *attached*,|- and|V add|O a paragraph on cost.=看看我附上的兩份研究，再加一段談成本。
S The final version|V is due|M on 20 May.=最後版本五月二十日要交。
S You|V are|C closer|M than you think.=你比自己想像中更接近成功。
- Dr Osei=Osei 博士`,
        w: [['argument', 8, ['論點', '吵架', '題目'], 'that cities should plant more trees', 'argument 平時是吵架。文章裏是「你想說服人的看法」。'], ['evidence', 5, ['證據', '決心', '標題'], 'One photo of your own street is not enough', '後面說一張照片不夠：要的是證據。'], ['attached', 7, ['附上的', '刪去的', '借走的'], 'Look at the two studies', '電郵裏叫人看的東西：附件。']],
        q: [['教授覺得文章怎樣？', '不錯，但是證據不夠', '完全不行', '完美', 3], ['「人人都知道」有什麼問題？', '沒有說出證據', '太短', '串錯了字', 6], ['Marcus 下一步要做什麼？', '看研究，加一段談成本', '重新選題', '多拍照片', 7]] },
      { k: 'text', t: '課本：看不見的成本', from: 'FIRST STEPS IN ECONOMICS', ch: 'Unit 2', head: 'The Cost You Cannot See', fig: 'roads', cap: 'Figure 2.3  One evening, two roads', key: ['value', 'how much something is worth to you'], heads: ['A free concert?', 'Every yes is a no'], b: `
S A free concert|V is not|C always free.=免費的音樂會，不一定真的免費。
M If you could work that evening and earn $80,|S the concert|V costs|I you|O $80.=如果那晚你可以上班賺八十元，那場音樂會就花了你八十元。
S *Economists*|V call|O this|C the *opportunity cost*.=經濟學家把它叫做「機會成本」。
S It|V is|C the value of the best thing you give up.=它是你放棄了的東西之中，最好那一樣的價值。

S The idea|V *applies to*|O time as well as money.=這個概念不但用於金錢，也用於時間。
S An hour on your phone|V is|C an hour you did not sleep, cook or call your mother.=看一小時手機，就少了一小時睡覺、煮飯或打電話給媽媽。
S That|V does not mean|N you should never rest.=這不是說你永遠不應該休息。
S It|V means|N every "yes" is also a quiet "no".=意思是：每說一次「好」，也靜靜地說了一次「不」。`,
        w: [['Economists', 48, ['經濟學家', '省錢的人', '音樂家'], 'call this', 'economy（經濟）＋ ist（人）：研究經濟的人。'], ['opportunity cost', 5, ['選了一樣而放棄的', '入場費', '找工作的費用'], 'the value of the best thing you give up', '下一句就是解釋：你放棄了的那樣東西。'], ['applies to', 8, ['適用於', '申請', '反對'], 'time as well as money', 'apply 平時是申請。apply to 一件事，就是用得着。']],
        q: [['音樂會為什麼不算免費？', '去了就賺不到八十元', '要買飲品', '之後才收錢', 1], ['機會成本是什麼？', '放棄了的最好那樣', '借錢的利息', '車費', 3], ['作者想讀者記住什麼？', '選了一樣，就放棄另一樣', '不要休息', '不要看手機', 7]] }
    ],
    lb: { t: '看圖認火山', tip: ['課本的圖，先看上下左右', 'deep under、at the top、down the side：課本最愛用位置字。跟着它，手指就落在對的地方。'], pic: 'volc', s: [
      ['Hot rock waits in the *magma chamber*, a huge space deep under the ground.', '熱石在岩漿庫裏等着，那是地底深處一個巨大空間。', '岩漿庫', 'deep under the ground：往最底找。'],
      ['The *vent* is a narrow pipe that leads up to the top.', '火山道是一條窄管，一直通到頂。', '火山道', '由下通到上的一條窄管。'],
      ['The *crater* at the top is shaped like a bowl.', '山頂的火山口，形狀像一隻碗。', '火山口', 'at the top，又像一隻碗。'],
      ['*Lava* runs down the side like a slow red river.', '熔岩沿山坡流下來，像一條慢慢走的紅色河流。', '熔岩', 'down the side：沿山坡往下流的。'],
      ['A cloud of *ash* rises high into the sky.', '一團火山灰升到高空。', '火山灰', '升上天空、像雲一樣的灰。'],
      ['You can count the *layers* of old rock, one on top of another.', '你可以數一數那些舊岩層，一層疊着一層。', '岩層', 'one on top of another：一層疊一層。']] },
    ch: { t: '成績和記憶', tip: ['點和線，都在說關係', '一點一點的圖，看它們排成什麼形狀：斜上是一起升，斜下是一升一跌，散開就是沒有關係。'], s: [
      ['We forget *quickly at first*, then more slowly.', '我們起初忘得很快，之後慢下來。', ['l:9,5,3.4,2.8,2.5', 'l:9,8.8,8.2,6,2', 'l:9,7.4,5.8,4.2,2.6', 'l:2,5,7,8,8.6'], 'at first 是起初：開頭跌得最急，後來變平。'],
      ['The more they slept, *the better they scored*.', '睡得越多，分數越高。', ['s:+', 's:-', 's:0', 's:^'], 'the more … the better：兩樣一起升。'],
      ['There is *no link* between height and marks.', '身高和分數沒有關係。', ['s:0', 's:+', 's:-', 's:^'], 'link 是連結：沒有連結，點就散開。'],
      ['Most students scored *in the middle*.', '大部分學生的分數在中間。', ['b:1,4,9,4,1', 'b:9,4,1,4,9', 'b:1,2,4,6,9', 'b:5,5,5,5,5'], '中間的棒最高，兩邊很矮。'],
      ['The two groups started level, but *the gap widened*.', '兩組起點一樣，差距卻越來越大。', ['l:4,5,6.4,8,9.4;4,3.7,3.4,3.2,3', 'l:9,7.6,6.4,5.4,5;1.6,3,4.2,4.8,5', 'l:4,5,6,7,8;2.4,3.4,4.4,5.4,6.4', 'l:8.4,6.8,5.2,3.6,2;2,3.6,5.2,6.8,8.4'], 'gap 是距離，widen 是變闊：兩條線分開。'],
      ['*Three quarters* of the class passed.', '全班四分之三合格。', ['p:75', 'p:25', 'p:50', 'p:33'], '一個圓分四份，拿三份。']] },
    su: { t: '恐龍為什麼消失？', head: 'Why Did the Dinosaurs Die Out?', from: 'SCIENCE CLASS', pic: 'globe question', tip: ['科學家不怕說「可能」', '好的科學家會分清楚：證明了的、很可能的、只是猜的。看字，就知道是哪一種。'], b: `
It is doubtful that one cause explains everything.=單單一個原因就能解釋一切，不太可能。
There is no doubt that a giant rock hit the Earth.=毫無疑問，有一塊巨石撞過地球。
It appears that dust then blocked out the sun.=看來之後塵埃遮住了太陽。

A few dinosaurs may have lived a little longer.=有少數恐龍說不定多活了一段日子。
Today's birds are almost certainly their family.=今天的雀鳥，差不多肯定是牠們的後代。
Humans cannot have met them: we came much later.=人類不可能見過牠們，我們遲很多才出現。`,
      s: [[1, 'doubtful', 'doubtful 是令人懷疑：機會不大。'], [4, 'no doubt', 'doubt 是懷疑：沒有懷疑，就是一定。'], [3, 'It appears that', 'appear 是看來：證據不少，還不是百分之百。'], [2, 'may have', 'may have 是推測以前的事：說不定。'], [3, 'almost certainly', 'almost 是差一點：九成多，還未到一定。'], [0, 'cannot have', 'cannot have 是推測以前的事：不可能。']] },
    wd: [
      { n: '課本常見字', w: ['theory|S|理論|The theory explains why ships float.|這個理論解釋船為什麼會浮。', 'concept|S|概念|The concept is simple.|這個概念很簡單。', 'definition|O|定義|Write down the definition.|把定義寫下來。', 'principle|S|原則；原理|The same principle works for planes.|同一個原理也適用於飛機。', 'structure|O|結構|They studied the structure of the bridge.|他們研究那條橋的結構。', 'function|O|功能|Each part has its own function.|每個部分都有自己的功能。', 'feature|S|特點|The best feature is the price.|最大的特點是價錢。', 'formula|O|公式|Learn this formula by heart.|把這條公式背熟。'] },
      { n: '大學', w: ['academic|N|學術的|This is an academic book.|這是一本學術書。', 'lecture|S|講課|The lecture starts at nine.|那節課九點開始。', 'lecturer|S|講師|Our lecturer speaks very fast.|我們的講師說話很快。', 'essay|O|文章；論文|I have to write an essay on cities.|我要寫一篇談城市的文章。', 'tutor|O|導師|Ask your tutor for help.|請你的導師幫忙。', 'assignment|O|功課|He handed in the assignment late.|他遲了交功課。', 'scholarship|O|獎學金|She won a scholarship.|她得到獎學金。', 'summary|O|摘要|Write a short summary.|寫一段簡短的摘要。'] },
      { n: '科學', w: ['chemical|O|化學品|Do not mix these chemicals.|不要把這些化學品混合。', 'acid|S|酸|The acid burned a hole in the cloth.|那些酸把布燒了一個洞。', 'liquid|C|液體|At this heat, the metal is a liquid.|在這個溫度，金屬是液體。', 'oxygen|O|氧氣|Fire needs oxygen.|火需要氧氣。', 'gene|S|基因|A single gene decides the colour.|一個基因就決定了顏色。', 'tissue|S|組織；紙巾|The tissue under the skin was healthy.|皮膚下面的組織很健康。', 'density|S|密度|The density of ice is lower than that of water.|冰的密度比水低。', 'evolve|V|進化；演變|Birds evolved from dinosaurs.|鳥由恐龍進化而來。'] },
      { n: '分析用的字', w: ['similar|C|相似|The two results are similar.|兩個結果很相似。', 'specific|N|具體的；特定的|Give me a specific example.|給我一個具體的例子。', 'individual|N|個別的|Each individual case is different.|每個個別情況都不同。', 'additional|N|額外的|We need additional time.|我們需要額外的時間。', 'generally|D|一般來說|Prices are generally lower in winter.|冬天的價錢一般較低。', 'relatively|D|相對地|The test was relatively easy.|那個測驗相對容易。', 'indicate|V|顯示|The results indicate a problem.|結果顯示有問題。', 'vary|V|各有不同|Prices vary from shop to shop.|每家店的價錢都不同。'] }
    ]
  });

  /* ═════ 第 58 站 選舉 ═════ */
  S(58, {
    st: { n: '選舉', can: '看得懂候選人單張、辯論和民調新聞，分得出承諾、事實和攻擊。', st: [62], art: 's58',
      more: ['讀一句，在票站裏找到那樣東西', '民調圖表，誰領先一看就知', '記者的預測，有多肯定'] },
    tr: { n: '撐和反', idea: 'pro- 是支持，anti- 是反對，counter- 是反過來對付。字尾 -ism 是一種想法或做法，-ist 是相信它的人，-cracy 是由誰來管。看頭看尾，就知道站在哪一邊。',
      ex: ['Thousands joined the *anti-war* march and called for peace.', 'anti 是反對：反對打仗。', 'called for peace'],
      l: [
        { n: '支持、反對、對付', s: [
          ['The mayor is *pro-business* and wants lower taxes for shops.', '市長支持商界，想減店鋪的稅。', ['支持商界的', '反對商界的', '專業的'], 'wants lower taxes for shops', 'pro（支持）＋ business（生意）。'],
          ['The city began an *anti-smoking* campaign and took away the ashtrays.', '市政府開始反吸煙運動，把煙灰盅都拿走了。', ['反對吸煙的', '鼓勵吸煙的', '賣煙的'], 'took away the ashtrays', 'anti（反對）＋ smoking（吸煙）。'],
          ['His argument was good, but she had a stronger *counter-argument*.', '他的論點不錯，不過她的反駁更有力。', ['反駁的理由', '櫃枱', '同意書'], 'but she had a stronger', 'counter（反過來）＋ argument（論點）。'],
          ['Turn the lid *anticlockwise* to open it, not to the right.', '把蓋逆時針轉就能打開，不是轉向右。', ['逆時針', '順時針', '用力地'], 'not to the right', 'anti（相反）＋ clockwise（跟時鐘走）。'],
          ['The army lost the hill but won it back in a *counterattack*.', '軍隊失去山頭，後來反攻奪回。', ['反攻', '慶祝會', '停火'], 'won it back', 'counter（反過來）＋ attack（攻擊）。'],
          ['Eating alone is not *antisocial*; sometimes people just need quiet.', '獨自吃飯不等於孤僻，有時人只想靜一靜。', ['不愛與人來往', '很受歡迎', '很會說話'], 'Eating alone|need quiet', 'anti（反）＋ social（社交）。']] },
        { n: '想法和制度', s: [
          ['There is no place for *racism* here: people of every colour are welcome.', '這裏容不下種族歧視，什麼膚色的人都歡迎。', ['種族歧視', '賽跑', '種花'], 'people of every colour are welcome', 'race（種族）＋ ism（想法）：看不起別的種族。'],
          ['Her *optimism* never fades: she always thinks tomorrow will be better.', '她永遠樂觀，總是覺得明天會更好。', ['樂觀', '健康', '記性'], 'tomorrow will be better', 'ism 是想法：凡事向好的方面想。'],
          ['He is a *pacifist* and refuses to carry a gun.', '他反對戰爭，不肯拿槍。', ['反對戰爭的人', '住在海邊的人', '獵人'], 'refuses to carry a gun', 'paci 是和平，ist 是人：主張和平的人。'],
          ['In a *democracy*, the people choose their leaders.', '在民主制度裏，由人民選出領袖。', ['民主制度', '軍隊', '大家族'], 'the people choose their leaders', 'demo（人民）＋ cracy（管治）：由人民作主。'],
          ['The *bureaucracy* is slow: one form needs six stamps from four offices.', '官僚制度很慢，一張表格要四個部門蓋六個印。', ['官僚制度', '郵局', '火車'], 'one form needs six stamps', 'bureau（辦公室）＋ cracy（管治）：由辦公室作主。'],
          ['*Feminism* asks for equal pay and equal rights for women.', '女權主義爭取女性有同等的工資和權利。', ['女權主義', '女裝', '女子運動會'], 'equal rights for women', 'femin（女性）＋ ism（主張）。']] }] },
    tx: [
      { k: 'vote', t: '候選人單張', from: 'CITY COUNCIL ELECTION', head: 'Nora Vance', slogan: 'Small Streets First', fa: 'f1', heads: ['Who I am', 'If elected', 'Ask him'], b: `
S I|V have run|O the bakery on Elm Street|M for nineteen years.=我在榆樹街經營麵包店十九年。
S I|V know|O our streets|M because I walk them at four every morning.=我熟悉我們的街道，因為每天清晨四點我都在走。

S I|V will fix|O every broken street light|M within 100 days.=我會在一百天內，修好每盞壞了的街燈。
S I|V promise to keep|O both libraries|C open.=我承諾兩間圖書館都不會關門。
S I|V will *oppose*|O the new car park on the playground.=我會反對在遊樂場上建停車場。

S My *opponent*|V has promised|O a stadium.|V Ask|I him|N who will pay.=我的對手承諾建體育館。問問他，誰來付錢。
V Vote|M on Thursday 4 May.|S Every vote|V *counts*.=五月四日星期四投票，每一票都重要。`,
        w: [['oppose', 22, ['反對', '提供', '打開'], 'the new car park on the playground', '在遊樂場上建停車場，她不會支持。'], ['opponent', 48, ['對手', '拍檔', '選民'], 'Ask him who will pay', 'oppose（反對）＋ ent（人）：站在對面的人。'], ['counts', 8, ['有分量', '數數目', '停下來'], 'Every vote', 'count 平時是數。一票「算數」，就是有分量、重要。']],
        q: [['Nora 想讀者做什麼？', '星期四投票給她', '買麵包', '捐錢', 6], ['她反對什麼？', '在遊樂場建停車場', '圖書館', '街燈', 4], ['她怎樣批評對手？', '沒有說清楚誰付錢', '不會做麵包', '太年輕', 5]] },
      { k: 'talk', t: '電視辯論', av: 'staff', pic: 'mic vote', vo: 'fm', b: `
A>- Mr Dray,|S you|V promised|O a stadium.|S Who|V pays?=Dray 先生，你承諾建體育館。誰付錢？
B>S That|V is|C a great question.=這是個好問題。
A>- And|S the answer?=那麼答案呢？
B>S Sport|V brings|O families|A together.=運動令一家人走在一起。
A>- Lovely.|- But|S it|V costs|O forty million.=很動聽，不過它要四千萬。
B>V Let|O me|V be|C clear:|S we|V will *look into*|O every option.=讓我說清楚：我們會研究每個方案。
A>- So|S you|V don't know.=即是你不知道。
B>S I|V didn't say|O that.=我沒有這樣說。
A>V Will|S you|V *raise*|O taxes?|- Yes or no?=你會加稅嗎？會，還是不會？
B>O What|S people|V want|V is|C hope.=大家想要的，是希望。
A>S I|V 'll *take that as a yes*.|- Thank you, Mr Dray.=我就當作「會」了。多謝你，Dray 先生。`,
        w: [['look into', 7, ['研究', '望進去', '拒絕'], 'every option', '整塊看：look into 是查一查、研究。'], ['raise', 8, ['加', '養大', '舉起'], 'costs forty million', 'raise 是令它升高。後面是 taxes：加稅。'], ['take that as a yes', 10, ['當作你說「會」', '拿走一張票', '請你點頭'], 'Yes or no', '他一直不答，主持人就自己下結論。']],
        q: [['主持人想知道什麼？', '建體育館誰付錢', '他喜歡什麼運動', '他家人好嗎', 0], ['候選人怎樣回答？', '一直避開問題', '說得很清楚', '馬上認錯', 5], ['主持人最後怎樣想？', '他會加稅', '他不會加稅', '他會贏', 10]] },
      { k: 'news', t: '民調：難分高下', head: 'Too Close to Call', pic: 'graph vote', b: `
M With three days to go,|S the race for mayor|V is|C *too close to call*.=還有三天，市長之爭難分高下。
S A new poll of 1,200 people|V puts|O Nora Vance|A on 44 per cent|- and|O Paul Dray|A on 43.=一個訪問了一千二百人的新民調顯示，Nora Vance 有四成四，Paul Dray 有四成三。
S One voter in eight|V is still|C *undecided*.=每八個選民，就有一個還未決定。
S Polls like this|V can be|C wrong|M by three points either way.=這類民調的誤差，上下可達三個百分點。

S Dray|V was|C far ahead|M in March,|- but|S his *lead*|V shrank|M after last week's debate.=Dray 三月時遙遙領先，但是上星期的辯論之後，他的優勢縮小了。
S Older people|V are|C more likely to vote,|- so|S both sides|V spent|O Sunday|A in tea rooms.=年長的人較多會去投票，所以兩邊星期日都在茶室裏拉票。

S "I|V never read|O polls,"|V said|S Vance,|V holding|O one.=「我從來不看民調。」Vance 說，手上正拿着一份。`,
        w: [['too close to call', 7, ['難分高下', '住得太近', '打不通電話'], 'on 44 per cent and Paul Dray on 43', '44 對 43：接近得說不出誰會贏。'], ['undecided', 45, ['還未決定的', '已經投票的', '不准投票的'], 'One voter in eight is still', 'un（不）＋ decided（決定了）。'], ['lead', 8, ['領先的距離', '狗帶', '帶路的人'], 'was far ahead', 'lead 平時是帶領。his lead，就是他領先了多少。']],
        q: [['選情怎樣？', '兩人非常接近', 'Dray 一定贏', '沒有人參選', 0], ['Dray 的優勢為什麼縮小？', '上星期的辯論', '他生病了', '茶室關了門', 4], ['最後一句暗示什麼？', '她其實很在意民調', '她不識字', '她想退選', 6]] },
      { k: 'step', t: '怎樣投票', from: 'CITY ELECTION OFFICE', head: 'How to Vote', cells: [['OPEN', '7 AM – 10 PM'], ['BRING', 'PHOTO ID']], pic: 'vote list', b: `
S You|V need|O an ID card with a photo.|S A copy|V is not|C enough.=你需要有照片的身分證明，影印本不可以。

V Give|O your name|A at the desk.|S You|V will be *handed*|O one ballot paper.=在櫃枱報上名字，職員會給你一張選票。
V Take|O it|A to an empty booth.|S Nobody|V may go|A in|M with you.=拿到空的投票間，任何人都不可以跟你進去。
V Put|O one cross|A next to one name.|S A paper with two crosses|V is|C *invalid*.=在一個名字旁邊畫一個交叉。畫了兩個交叉的選票無效。
V Fold|O it|- and|V drop|O it|A in the box.=摺好，放進票箱。

M If you *spoil* your paper by mistake,|V ask for|O a new one.=如果不小心弄壞了選票，可以要求一張新的。
S Photos|V are not allowed|A inside.|S Dogs|V may wait|A by the door.=裏面不准拍照。狗可以在門口等。`,
        w: [['handed', 35, ['遞給', '用手做的', '舉手'], 'Give your name at the desk', 'hand 是手。做動作，就是用手遞給你。'], ['invalid', 45, ['無效的', '生病的', '很值錢的'], 'two crosses', 'in（不）＋ valid（有效）：不算數。'], ['spoil', 8, ['弄壞', '寵壞', '變酸'], 'ask for a new one', '要一張新的，因為舊的弄壞了。']],
        q: [['這張通知教你什麼？', '怎樣投票', '怎樣參選', '怎樣養狗', 4], ['選票上可以畫幾個交叉？', '一個', '兩個', '沒有限制', 3], ['畫錯了怎樣做？', '要一張新的', '塗掉再寫', '帶回家', 5]] },
      { k: 'feat', t: '270 米長的信', from: 'THE SLOW MAGAZINE', head: 'The Letter That Was 270 Metres Long', sub: 'How the women of New Zealand asked, and asked again.', by: 'Tessa Quill', pic: 'scroll', pull: 'Both had failed. So they collected more names.', b: `
M In early 1893,|S there|V was|C no country where all women could vote.=1893 年初，世界上沒有一個國家，所有女性都可以投票。
S Kate Sheppard, who lived in Christchurch, New Zealand,|V thought|N this was *absurd*.=住在紐西蘭基督城的 Kate Sheppard，覺得這很荒謬。
S She|V wrote|O letters,|V held|O meetings|- and|V rode|O a bicycle,|- which|V shocked|O some people|M even more.=她寫信、開會，還騎單車，有些人覺得後者更令人震驚。

S Her group|V had already sent|O two *petitions*|A to parliament.|S Both|V had failed.=她的團體已經向國會交過兩份請願書，兩次都失敗了。
- So|S they|V collected|O more names,|A from one end of the country to the other.=於是她們由國家一端到另一端，收集更多簽名。
S Nearly 32,000|V signed.|S The sheets|V were *glued*|A together|A into one roll|D more than 270 metres long.=差不多三萬二千人簽了名。一張張紙黏成一卷，長二百七十多米。

A In parliament,|S part of it|V was unrolled,|- and|S it|V reached|A from one end of the room to the other.=在國會裏，職員把其中一段展開，由議事廳一端伸到另一端。
M On 19 September 1893,|S the law|V changed.|M Ten weeks later,|S the women of New Zealand|V voted.=1893 年 9 月 19 日，法律改了。十個星期後，紐西蘭的女性投了票。
M Today|S Sheppard's face|V is|A on the ten-dollar note.=今天，Sheppard 的樣子印在十元紙幣上。`,
        w: [['absurd', 10, ['荒謬', '美麗', '公平'], 'no country where all women could vote', '她後來一直爭取：她覺得這樣完全不合理。'], ['petitions', 32, ['請願書', '寵物', '獎牌'], 'to parliament', '交給國會、上面有很多簽名的：請願書。'], ['glued', 32, ['黏起來', '撕開', '藏起來'], 'together into one roll', 'glue 是膠水：一張張黏成一卷。']],
        q: [['這篇文章說什麼？', '女性怎樣爭取到投票權', '怎樣造膠水', '單車比賽', 0], ['那卷紙是什麼？', '差不多三萬二千人的簽名', '一幅地圖', '國會的地毯', 5], ['交了之後，結果怎樣？', '法律改了，女性可以投票', '第三次又失敗', '沒有人理會', 7]] }
    ],
    lb: { t: '看圖認票站', tip: ['句子說它有什麼用', 'locked、has a curtain、behind a desk：想想每樣東西為什麼要這樣，就猜到它是什麼。'], pic: 'poll', s: [
      ['Drop your paper into the *ballot box*, which is locked.', '把選票放進上了鎖的票箱。', '票箱', '上了鎖、有一條縫可以放進去的箱。'],
      ['The *booth* has a curtain, so nobody can see your choice.', '投票間有布簾，沒有人看得見你選誰。', '投票間', '有布簾遮住的小間。'],
      ['People stand in the *queue* and wait for their turn.', '大家排隊，等着輪到自己。', '隊伍', '一個跟着一個在等。'],
      ['The *official* sits behind a desk and checks your name.', '職員坐在桌子後面，核對你的名字。', '職員', '坐在桌後，負責核對的人。'],
      ['The *banner* over the door tells you that you are in the right place.', '門上的橫額告訴你，你沒有來錯。', '橫額', 'over the door：往門上面找。'],
      ['She has just marked her *ballot paper* and is about to fold it.', '她剛在選票上畫好，準備把它摺起來。', '選票', '拿在手裏、可以摺的那張紙。']] },
    ch: { t: '民調怎樣看', tip: ['選舉像賽馬', 'neck and neck 是並排，landslide 是一面倒，slip 是輕輕滑下。畫面想出來，圖就選對了。'], s: [
      ['The two parties are *neck and neck*.', '兩個政黨非常接近。', ['b:9,8.8/A,B', 'b:9,3/A,B', 'b:2.6,9/A,B', 'b:4.5,9/A,B'], '賽馬時兩隻馬的頸並排：難分高下。'],
      ['She won *by a landslide*.', '她大勝。', ['b:9,1.8/She,He', 'b:5.6,5.2/She,He', 'b:1.8,9/She,He', 'b:7.4,6.4/She,He'], 'landslide 是山泥傾瀉：一面倒。'],
      ['His support has *slipped a little* since June.', '六月以來，他的支持度輕微下跌。', ['l:6.4,6.1,5.8,5.5/Jun,Sep', 'l:9,6,3,1/Jun,Sep', 'l:5.4,5.7,6,6.4/Jun,Sep', 'l:3,8.6,2.4,8/Jun,Sep'], 'slip 是滑一滑：只跌了一點。'],
      ['*One voter in five* is undecided.', '五個選民，有一個未決定。', ['p:20', 'p:50', 'p:80', 'p:5'], '五份拿一份：兩成。'],
      ['Turnout *hit a record low* this year.', '今年的投票率創新低。', ['l:7,6.4,7.2,6,2', 'l:7,2,6.4,7.2,8', 'l:3,3.4,4,4.2,9', 'l:6,6,6,6,6'], 'record 是紀錄：最後一點，比以前每一年都低。'],
      ['The River Party came *a distant third*.', '河流黨排第三，而且落後很遠。', ['b:9,8,1.8/Hill,Lake,River', 'b:9,8,7.2/Hill,Lake,River', 'b:1.8,8,9/Hill,Lake,River', 'b:8,1.8,9/Hill,Lake,River'], 'distant 是遙遠：第三，還差很遠。']] },
    su: { t: '選舉前一晚', head: 'What Will Happen Tomorrow?', from: 'THE EVENING POST', pic: 'vote moon', tip: ['預測，不是結果', '記者寫預測時會小心選字。看清楚哪句是肯定，哪句只是猜。'], b: `
The harbour could go either way.=海港區兩邊都有機會。
Vance will undoubtedly win the old town.=Vance 毫無疑問會贏得舊城區。
It is hard to see the River Party winning a seat.=很難想像河流黨會贏得一席。

Chances are that rain will keep some people at home.=大雨很可能會令一些人留在家裏。
Dray looks set to win the hills.=Dray 看來會贏得山區。
There is no way the count will end before midnight.=點票絕不可能在午夜之前完成。`,
      s: [[2, 'either way', 'either way 是兩邊都可以：說不定。'], [4, 'undoubtedly', 'un（沒有）＋ doubt（懷疑）：一定。'], [1, 'hard to see', '很難看得見那個畫面：機會很小。'], [3, 'Chances are', 'chances are 是「機會在這邊」：很可能。'], [3, 'looks set to', 'set 是準備好：看來會這樣。'], [0, 'no way', '沒有路可走：絕不可能。']] },
    wd: [
      { n: '投票', w: ['campaign|S|競選；運動|The campaign lasted six weeks.|競選活動長達六星期。', 'poll|S|民調；投票|The latest poll is a surprise.|最新民調令人意外。', 'ballot|S|選票；投票|The ballots were counted by hand.|選票是用人手點算的。', 'voter|S|選民|Voters queued in the rain.|選民在雨中排隊。', 'turnout|S|投票率；出席人數|Turnout was higher than expected.|投票率比預期高。', 'supporter|S|支持者|His supporters waved flags.|他的支持者揮動旗幟。', 'spokesman|S|發言人|A spokesman refused to comment.|發言人拒絕評論。', 'landslide|M|大勝；山泥傾瀉|She won by a landslide.|她大勝。'] },
      { n: '政府', w: ['senator|S|參議員|The senator answered every letter.|那位參議員每封信都回覆。', 'governor|S|州長；總督|The governor signed the new law.|州長簽署了新法例。', 'mayor|S|市長|The mayor opened the bridge.|市長為大橋揭幕。', 'constitution|S|憲法|The constitution protects this right.|憲法保障這項權利。', 'republic|C|共和國|The country became a republic in 1960.|那個國家在 1960 年成為共和國。', 'ministry|S|（政府）部|The ministry of health sent a warning.|衞生部發出警告。', 'embassy|O|大使館|Call the embassy if you lose your passport.|如果遺失護照，打電話給大使館。', 'authority|O|權力；當局|The police have the authority to stop cars.|警察有權截停車輛。'] },
      { n: '立場', w: ['reform|O|改革|They want a reform of the tax system.|他們想改革稅制。', 'conservative|C|保守的|My father is quite conservative.|我爸爸頗為保守。', 'liberal|C|開明的；自由派|The school is liberal about clothes.|那所學校對衣着很開明。', 'opposition|S|反對（黨）|The opposition voted against it.|反對黨投了反對票。', 'radical|N|激進的；徹底的|We need a radical change.|我們需要徹底的改變。', 'neutral|C|中立|I am trying to stay neutral.|我盡量保持中立。', 'compromise|O|妥協|They reached a compromise.|他們達成了妥協。', 'propose|V|提出；求婚|She proposed a new plan.|她提出新計劃。'] },
      { n: '說話的動作', w: ['condemn|V|譴責|Leaders condemned the attack.|各國領袖譴責那次襲擊。', 'pledge|V|承諾|He pledged to build 5,000 homes.|他承諾興建五千個家。', 'threaten|V|威脅|They threatened to strike.|他們威脅要罷工。', 'assure|V|保證|He assured us that it was safe.|他向我們保證是安全的。', 'declare|V|宣布|He declared the park open.|他宣布公園開放。', 'dismiss|V|不理；解僱|The mayor dismissed the idea.|市長對那個主意不屑一顧。', 'respond|V|回應|He did not respond to my question.|他沒有回應我的問題。', 'outline|V|概述|She outlined her plan.|她概述了她的計劃。'] }
    ]
  });
})(window.ENG_ROUTE);
/* 第 59–60 站：氣候、太空 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.labels[n] = m.lb; R.charts[n] = m.ch; R.sures[n] = m.su; };

  /* ═════ 第 59 站 氣候 ═════ */
  S(59, {
    st: { n: '氣候', can: '看得懂天氣警告、環境報告和自然文章，分得出已經發生的事和將來的預測。', st: [63], art: 's59',
      more: ['讀一句，在山谷圖上找到那個部分', '氣溫和冰的圖表，看趨勢', '預測天氣的人，有多肯定'] },
    tr: { n: '變成', idea: '字尾 -en、-ify 和字頭 en- 都有「令它變成…」的意思。拿走它，剩下的就是結果：widen 是變 wide（闊），enrich 是變 rich（豐富）。',
      ex: ['They had to *widen* the road, because two buses could not pass.', 'wide（闊）加 en：令它變闊。', 'two buses could not pass'],
      l: [
        { n: '-en：變得…', s: [
          ['The storm will *worsen* tonight, so stay indoors.', '風暴今晚會變得更壞，留在室內。', ['變壞', '停下', '變小'], 'so stay indoors', 'worse（更壞）加 en：變得更壞。'],
          ['Add a wall to *strengthen* the dam before the heavy rain comes.', '大雨來之前，加一道牆令水壩更堅固。', ['令它更堅固', '令它更漂亮', '拆掉它'], 'before the heavy rain comes', 'strength（力量）加 en：給它力量。'],
          ['The new tunnel will *shorten* the trip from an hour to ten minutes.', '新隧道會把車程由一小時縮短到十分鐘。', ['縮短', '延長', '取消'], 'from an hour to ten minutes', 'short（短）加 en：變短。'],
          ['Put the bread in water to *soften* it; it is as hard as a rock.', '把麵包放進水裏弄軟，它硬得像石頭。', ['令它變軟', '令它變黑', '令它變熱'], 'as hard as a rock', 'soft（軟）加 en：變軟。'],
          ['The jokes helped to *lighten* the mood after a sad day.', '難過了一天，那些笑話令氣氛輕鬆了一點。', ['令它輕鬆', '令它更沉重', '令它安靜'], 'The jokes|after a sad day', 'light（輕）加 en：變輕，心情也一樣。'],
          ['His face began to *redden* when everyone laughed at him.', '人人都笑他，他的臉開始變紅。', ['變紅', '變白', '變乾'], 'everyone laughed at him', 'red（紅）加 en：變紅。']] },
        { n: 'en- 和 -ify：令它…', s: [
          ['Plastic in the sea can *endanger* turtles, which eat it by mistake.', '海裏的塑膠會危害海龜，牠們會誤吃。', ['危害', '保護', '餵飽'], 'eat it by mistake', 'en（令它）＋ danger（危險）：令它有危險。'],
          ['Tall trees *encircle* the lake, so you see green on every side.', '高大的樹圍着湖，四面看到的都是綠色。', ['圍着', '遮住', '倒進'], 'on every side', 'en ＋ circle（圓圈）：圍成一個圈。'],
          ['Old leaves *enrich* the soil, and the plants grow faster.', '舊葉令泥土更肥沃，植物長得更快。', ['令它更肥沃', '令它更乾', '把它弄髒'], 'the plants grow faster', 'en ＋ rich（豐富）：令它更豐富。'],
          ['This machine can *purify* river water, so that people can drink it.', '這部機器可以淨化河水，讓人可以喝。', ['淨化', '加熱', '賣出'], 'so that people can drink it', 'pure（純淨）＋ ify：變純淨。'],
          ['Please *simplify* the report; nobody understands it.', '請把報告寫得簡單一點，沒有人看得懂。', ['變簡單', '印出來', '加長'], 'nobody understands it', 'simple（簡單）＋ ify：變簡單。'],
          ['The speaker *amplified* her small voice, and the back row heard every word.', '喇叭把她細小的聲音放大，最後一排也聽到每個字。', ['放大', '錄下', '關掉'], 'the back row heard every word', 'ample（充足）＋ ify：變大。']] }] },
    tx: [
      { k: 'clim', t: '小鎮氣候報告', from: 'FENWICK BAY', head: 'Climate Report: Our Town in 30 Years', cells: [['HOT DAYS', '4 → 11', 'a year'], ['SEA LEVEL', '+9 cm', 'since 1995'], ['SOLAR POWER', '1 in 3', 'homes']], pts: [4, 5, 5, 7, 8, 9, 11], cap: 'Hot days each year', heads: ['What has changed', 'What comes next'], b: `
M Since 1995,|S our summers|V have grown|C longer and hotter.=自 1995 年以來，我們的夏天越來越長、越來越熱。
S The number of very hot days|V has nearly *tripled*.=酷熱的日子差不多增加到三倍。
S The sea at the harbour|V is|O nine centimetres|C higher|- and|S the old fish market|V floods|M every winter.=海港的水位高了九厘米，舊魚市場每年冬天都水浸。

M By 2050,|S we|V will probably have lost|O the lower beach.=到 2050 年，我們很可能已經失去較低的沙灘。
S Some of this|V can no longer be *prevented*,|- but|S we|V can prepare.=有些事已經阻止不了，不過我們可以做好準備。
S The town|V will plant|O 5,000 trees,|V raise|O the harbour wall|- and|V move|O the market|A *uphill*.=鎮裏會種五千棵樹，加高海堤，把市場搬到山上。`,
        w: [['tripled', 45, ['變成三倍', '變成一半', '騎單車'], 'very hot days|longer and hotter', 'tri 是三。圖卡寫 4 變 11：差不多三倍。'], ['prevented', 7, ['阻止', '準備', '發明'], 'can no longer be', '後面用 but 轉彎：阻止不了，但是可以準備。'], ['uphill', 2, ['往山上', '往海裏', '往城外'], 'move the market', 'up（上）＋ hill（山）：海水上升，所以搬高一點。']],
        q: [['這份報告說什麼？', '小鎮的氣候變了，要準備', '買太陽能板', '魚的價錢', 0], ['到 2050 年，哪裏很可能會消失？', '較低的沙灘', '整個鎮', '海堤', 3], ['市場為什麼要搬？', '舊的地方常常水浸', '租金太貴', '沒有客人', 5]] },
      { k: 'radio', t: '電台訪問：看天的農夫', from: 'VALLEY FM', head: '94.6', pic: 'mic rain', vo: 'fg', b: `
A>- Walter,|S you|V have written|O the weather|A in a notebook|M every day|M since 1971.|- Why?=Walter，你由 1971 年起，每天都把天氣寫在本子上。為什麼？
B>S My father|V told|I me|N to do it for a week.|S He|V never said|O stop.=爸爸叫我寫一個星期，他沒有說過可以停。
A>- And|O what|V do|S the notebooks|V show?=那些本子說了些什麼？
B>S Spring|V comes|A *sixteen days earlier*|M now.|S The birds|V are|C confused.|- So|V am|S I.=現在春天早來了十六天。雀鳥很混亂，我也是。
A>V Has|S that|V changed|O the way you farm?=這有沒有改變你種田的方法？
B>- It has.|S I|V used to grow|O potatoes.|M Now|S I|V grow|O grapes.=有。我以前種馬鈴薯，現在種葡萄。
A>- Grapes!|S That|V sounds|C like good news.=葡萄！聽起來是好消息。
B>S The wine|V is|C *lovely*.|S The *drought*|V isn't.=酒很好，旱災就不好了。
B>S I|V would give back|O every bottle|M for one wet July.=如果可以換回一個多雨的七月，我願意把每瓶酒都還回去。`,
        w: [['sixteen days earlier', 7, ['早了十六天', '遲了十六天', '長達十六天'], 'The birds are confused', '春天提早來，雀鳥還未準備好。'], ['drought', 31, ['旱災', '水災', '葡萄病'], 'one wet July', '他想要一個多雨的七月：即是現在太乾。'], ['lovely', 14, ['很好', '很貴', '很酸'], 'The wine is|isn\'t', '酒很好，旱災不好：前後對比。']],
        q: [['Walter 每天做什麼？', '寫下天氣', '喝一瓶酒', '數雀鳥', 0], ['他為什麼改種葡萄？', '天氣變暖了', '馬鈴薯太便宜', '爸爸叫他', 3], ['他最想要什麼？', '一個多雨的七月', '更多酒', '一本新本子', 8]] },
      { k: 'wiki', t: '會癒合的洞', from: 'OPEN PAGES', head: 'The Ozone Hole', sub: 'How the world fixed a hole in the sky', pic: 'ozone', box: [['Found', '1985'], ['Agreement', 'Montreal, 1987'], ['Countries', '198'], ['Healed by', 'about 2066']], heads: ['Discovery', 'Agreement', 'Recovery'], b: `
S The ozone layer|V is|C a thin *shield* of gas high above us.=臭氧層是高空中一層薄薄的氣體保護罩。
S It|V blocks|O most of the sun's harmful rays.=它擋住太陽大部分有害的光線。
M In 1985,|S British scientists in Antarctica|V reported|N that a huge hole was opening in it.=1985 年，在南極的英國科學家報告，臭氧層正出現一個大洞。

S The cause|V was|C a group of gases used in fridges and spray cans.=原因是雪櫃和噴霧罐裏用的一類氣體。
M In 1987,|S countries|V met|A in Montreal|- and|V agreed to|O *phase out* these gases.=1987 年，各國在蒙特利爾開會，同意逐步淘汰這些氣體。
S Every country in the world|V later signed.=後來全世界每個國家都簽了。

M Today,|S almost 99 per cent of those gases|V have gone.=今天，這些氣體差不多百分之九十九已經不再使用。
S Scientists|V expect|N the hole over Antarctica to *heal* by about 2066.=科學家預計，南極上空的洞大約到 2066 年會癒合。
S It|V is|C proof that the world can fix a problem when it acts together.=這證明了：全世界一起行動，就能解決問題。`,
        w: [['shield', 5, ['保護罩', '太陽', '飛機'], 'blocks most of the sun\'s harmful rays', '下一句說它擋住有害的光：是保護我們的東西。'], ['phase out', 7, ['逐步淘汰', '大量生產', '拍照'], 'almost 99 per cent of those gases have gone', 'phase out 要整塊看：一步一步停用。'], ['heal', 15, ['癒合', '變大', '搬走'], 'the world can fix a problem', '洞會補好，像傷口癒合。']],
        q: [['這篇文章的重點是什麼？', '世界合作，修補了臭氧層', '南極很冷', '雪櫃壞了', 8], ['那些氣體從哪裏來？', '雪櫃和噴霧罐', '火山', '汽車', 3], ['那個洞現在怎樣？', '慢慢癒合', '越來越大', '已經完全消失', 7]] },
      { k: 'mail', t: '保育義工', from: 'Fenwick Wetlands', sub: 'Saturday: bring boots you do not love', b: `
- Dear volunteers,=各位義工：
- Thank you|M for signing up.=多謝你們報名。
S We|V will be planting|O 300 young trees|A along the north bank|M this Saturday.=這個星期六，我們會在北岸種三百棵小樹。
S Their *roots*|V will hold|O the soil|A in place|- and|V give|I the ducks|O somewhere to hide.=樹根會抓住泥土，也給鴨子一個躲藏的地方。

- Please|V wear|O long sleeves:|S the mosquitoes|V will be *expecting*|O you.=請穿長袖衫：蚊子已經在等你們。
V Do not pick up|O any eggs,|M even if they look lost.=不要拾起任何蛋，就算看來像被遺棄。
S The mother|V is|M usually|A *nearby*,|V watching|O you.=媽媽通常就在附近看着你。

M If the river is above the red mark,|S we|V will call|O it|M off.=如果河水高過紅線，活動就會取消。
S I|V will text|O everyone|M by seven.=我會在七點前發短訊給大家。
- See you in the mud,=泥地裏見。
- Hana=Hana`,
        w: [['roots', 5, ['樹根', '樹葉', '果子'], 'hold the soil in place', '抓住泥土的，是地下那部分：樹根。'], ['expecting', 10, ['等着', '害怕', '忘記'], 'wear long sleeves', '說笑的語氣：蚊子「恭候」你們。'], ['nearby', 2, ['在附近', '很遠', '在水底'], 'watching you', 'near（近）＋ by（旁邊）：在附近。']],
        q: [['星期六做什麼？', '在河邊種樹', '捉鴨子', '清理垃圾', 2], ['見到蛋要怎樣？', '不要碰', '拿給 Hana', '放回水裏', 5], ['什麼情況會取消？', '河水太高', '下小雨', '太多蚊子', 7]] },
      { k: 'live', t: '水災直播', from: 'RIVERSIDE NEWS', head: 'LIVE: River Alder Floods', heads: ['18:40', '16:15', '13:30', '09:05'], pic: 'rain home', b: `
S The rain|V has stopped,|- but|S the river|V is|A still two metres above its *banks*.=雨停了，但是河水仍高出河岸兩米。
S Everyone on Mill Lane|V has been *accounted for*.=磨坊巷所有人都已確認平安。

S Firefighters|V have rescued|O eleven people, two cats and a very angry goose.=消防員救出十一個人、兩隻貓和一隻非常憤怒的鵝。
S The school hall|V is|C open|M for anyone who needs a bed.=學校禮堂開放，給需要牀位的人。

S The police|V are telling|I people near the bridge|N to leave now.=警方呼籲橋附近的人立即離開。
V Do not try to drive|A through the water.=不要嘗試開車涉水。
S It|V may be|C deeper|M than it looks.=水可能比看起來深。

S A flood *warning*|V has been issued|M for the lower town.=下城區已發出水災警告。
V Move|O your car|A to higher ground|- and|V charge|O your phone.=把車移到高處，並為手機充電。`,
        w: [['banks', 8, ['河岸', '銀行', '雲'], 'the river is still two metres above', 'bank 平時是銀行。說河，就是河的兩岸。'], ['accounted for', 7, ['已經找到、確認平安', '已經付錢', '不見了'], 'Everyone on Mill Lane', '整塊看：點過人數，一個也沒有少。'], ['warning', 14, ['警告', '獎項', '地圖'], 'Move your car to higher ground', '叫人搬車、充電：是提醒危險。']],
        q: [['最新消息是什麼？', '雨停了，不過河水還高', '橋斷了', '雨越下越大', 0], ['沒有地方睡的人可以去哪裏？', '學校禮堂', '警署', '橋下', 3], ['為什麼不要開車過水？', '水可能很深', '會罰錢', '汽油會貴', 6]] }
    ],
    lb: { t: '看圖認山谷', tip: ['看它拿什麼來做什麼', '用風、用陽光、把水擋住：每樣東西都有工作，句子會說出來。'], pic: 'valley', s: [
      ['The *dam* is a high wall that holds back the river.', '水壩是一道高牆，把河水擋住。', '水壩', '擋住河水的一道牆。'],
      ['The *reservoir* behind it stores water for the whole town.', '它後面的水塘，為全鎮儲水。', '水塘', 'reserve 是預留：預留水的地方。'],
      ['Each *wind turbine* has three long arms that turn in the wind.', '每座風力發電機都有三隻長臂，隨風轉動。', '風力發電機', '三隻長臂，被風吹得轉。'],
      ['The *solar panels* lie on the roof and drink in the sunlight.', '太陽能板躺在屋頂上，吸收陽光。', '太陽能板', 'solar 是太陽的，panel 是一塊板。'],
      ['Tomatoes grow all winter in the *greenhouse*, which has glass walls.', '番茄整個冬天都在玻璃牆的溫室裏生長。', '溫室', '玻璃屋，冬天也種得到東西。'],
      ['The *coastline* is where the land meets the sea.', '海岸線就是陸地和大海相遇的地方。', '海岸線', 'coast（海岸）＋ line（線）。']] },
    ch: { t: '氣候圖表', tip: ['看長遠，不要只看一格', 'trend 是長遠的方向。中間上上落落不要緊，看頭和尾。'], s: [
      ['Temperatures *go up and down, but the trend is upward*.', '氣溫有升有跌，不過長遠是上升。', ['l:2,4,3,5.4,4.4,7,6,8.6', 'l:8.6,6,7,4.4,5.4,3,4,2', 'l:4,7,4,7,4,7,4,7', 'l:5,5,5,5,5,5,5,5'], 'upward 是向上：上上落落，尾比頭高。'],
      ['Rainfall in June was *far below average*.', '六月的雨量遠低於平均。', ['b:2,8/June,Average', 'b:8,2/June,Average', 'b:7.2,8/June,Average', 'b:8,8/June,Average'], 'far below 是低很多：矮矮一條。'],
      ['Wind power *overtook* coal last year.', '風力發電去年超越了煤。', ['l:1,2.4,4.2,6,8;8,7.4,6.4,5.2,4/Wind,Coal', 'l:8,7.4,6.4,5.2,4;1,2.4,4.2,6,8/Wind,Coal', 'l:1,1.6,2.2,2.8,3.4;8,8,7.8,7.6,7.4/Wind,Coal', 'l:7,7.4,7.8,8.2,8.6;3,2.8,2.6,2.4,2.2/Wind,Coal'], '兩條線交叉，風力由下面走到上面。'],
      ['The ice is melting *faster and faster*.', '冰融化得越來越快。', ['l:9,8.8,8.2,6.6,3,0.8', 'l:9,5,3,2,1.4,1.1', 'l:9,7.4,5.8,4.2,2.6,1', 'l:1,1.4,2.2,4,7,9'], '開頭跌得慢，後來越跌越急。'],
      ['*Two thirds* of our power now comes from the sun.', '我們的電力，現在三分之二來自太陽。', ['p:67', 'p:33', 'p:25', 'p:95'], '三塊拿兩塊。'],
      ['The lake *shrinks every summer and grows back every winter*.', '湖每年夏天縮小，冬天又變回原樣。', ['l:8,3,8,3,8,3,8', 'l:8,7,6,5,4,3,2', 'l:8,8,8,3,8,8,8', 'l:2,3,4,5,6,7,8'], 'every 是每一次：一上一落，不斷重複。']] },
    su: { t: '這個夏天會怎樣？', head: 'The Summer Ahead', from: 'WEATHER SERVICE', pic: 'sun rain', tip: ['預報員的把握', '他們每一句都量過機會。sure、expected、could、slim 就是他們的刻度。'], b: `
Heavy storms are expected in August.=八月預計會有大風暴。
The chance of a dry June is slim.=六月乾燥的機會很微。
This summer is sure to be warmer than the last.=這個夏天肯定比上一個暖。

A white summer here is simply impossible.=這裏的夏天下雪，根本不可能。
Snow in the hills could close the pass in May.=山上的雪，五月說不定會令山路封閉。
The odds are that the river will flood again.=這條河很可能會再次氾濫。`,
      s: [[3, 'expected', 'expected 是預計：很可能。'], [1, 'slim', 'slim 是瘦：機會瘦得很，即是很小。'], [4, 'sure to', 'be sure to 是一定會。'], [0, 'impossible', 'im（不）＋ possible（可能）。'], [2, 'could', 'could 是可以會、也可以不會：說不定。'], [3, 'The odds are', 'odds 是勝算：勝算在這邊，很可能。']] },
    wd: [
      { n: '天氣和災害', w: ['rainfall|S|雨量|Rainfall was high last year.|去年的雨量很高。', 'heatwave|S|熱浪|The heatwave lasted nine days.|熱浪持續了九天。', 'hurricane|S|颶風|The hurricane hit the coast at night.|颶風在晚上吹襲海岸。', 'frost|S|霜|There was frost on the car.|車上有一層霜。', 'humid|C|潮濕的|It is hot and humid today.|今天又熱又潮濕。', 'glacier|S|冰川|The glacier is getting smaller.|冰川正在縮小。', 'melt|V|融化|The snow melted by noon.|雪在中午前融化了。', 'sea level|S|海平面|The sea level is rising.|海平面正在上升。'] },
      { n: '能源', w: ['solar|N|太陽能的|They bought a solar lamp.|他們買了一盞太陽能燈。', 'carbon|O|碳|Trees store carbon.|樹木會儲存碳。', 'emission|S|排放|Car emissions have fallen.|汽車的排放減少了。', 'renewable|C|可再生的|Wind is a renewable source of power.|風是可再生的能源。', 'fuel|O|燃料|The bus needs less fuel.|那輛巴士用較少燃料。', 'coal|O|煤|The old trains burned coal.|舊火車燒煤。', 'electricity|O|電力|We use less electricity at night.|我們晚上用電較少。', 'pollute|V|污染|The factory polluted the river.|工廠污染了河流。'] },
      { n: '土地', w: ['agriculture|S|農業|Agriculture needs a lot of water.|農業需要很多水。', 'crop|S|農作物|The crops died in the heat.|農作物熱死了。', 'harvest|S|收成|The harvest was good this year.|今年收成很好。', 'soil|S|泥土|The soil here is dark and rich.|這裏的泥土又黑又肥沃。', 'coast|A|海岸|We walked along the coast.|我們沿着海岸走。', 'northern|N|北部的|It snows in the northern hills.|北部山區會下雪。', 'eastern|N|東部的|The eastern road is closed.|東面的路封了。', 'territory|O|領土；地盤|The bird guards its territory.|那隻鳥守着自己的地盤。'] },
      { n: '保育', w: ['wildlife|S|野生動物|The wildlife here is protected.|這裏的野生動物受保護。', 'conservation|M|保育|She works in conservation.|她從事保育工作。', 'endangered|N|瀕危的|It is an endangered bird.|那是一種瀕危的鳥。', 'sanctuary|C|保護區|The island is a bird sanctuary.|那個島是鳥類保護區。', 'breed|V|繁殖|The birds breed on this island.|那些鳥在這個島上繁殖。', 'sustainable|C|可持續的|We need a more sustainable plan.|我們需要更可持續的計劃。', 'vanish|V|消失|The frogs vanished in ten years.|那些青蛙十年間消失了。', 'ecosystem|S|生態系統|A pond is a small ecosystem.|一個池塘就是一個小小的生態系統。'] }
    ]
  });

  /* ═════ 第 60 站 太空 ═════ */
  S(60, {
    st: { n: '太空', can: '看得懂任務紀錄、直播問答和科學長文，並且自己讀完一封寫給你的長信。', st: [64], art: 's60',
      more: ['讀一句，在發射台上找到那個部分', '燃料、高度的圖表，一眼看懂', '有沒有外星人？分得出五級把握'] },
    tr: { n: '動作變名字', idea: '兩個字的動作，黏在一起就變成一個名字：break down 是壞掉，a breakdown 是一次故障。先把它拆回兩個小字，想想那個動作，就猜得到是什麼。',
      ex: ['The rocket\'s *lift-off* shook the ground, and it rose into the sky.', 'lift off 是升離地面。黏起來，就是「升空」這件事。', 'rose into the sky'],
      l: [
        { n: '動作在前面', s: [
          ['The *countdown* began: ten, nine, eight.', '倒數開始了：十、九、八。', ['倒數', '點名', '落雨'], 'ten, nine, eight', 'count（數）＋ down（向下）：越數越小。'],
          ['After months of nothing, the team had a *breakthrough* and solved the problem.', '幾個月毫無進展，團隊終於有突破，解決了問題。', ['突破', '休息', '意外'], 'solved the problem', 'break（打破）＋ through（穿過）：衝破了牆。'],
          ['The broken engine was a *setback*: we lost three weeks.', '引擎壞了，是一次挫折，我們損失了三個星期。', ['挫折', '後背', '獎勵'], 'we lost three weeks', 'set（放）＋ back（向後）：被推後了。'],
          ['A *breakdown* on the bridge left hundreds of drivers stuck.', '橋上有車壞了，幾百個司機動彈不得。', ['壞車', '早餐', '比賽'], 'left hundreds of drivers stuck', 'break down 是壞掉：一次故障。'],
          ['There was a *mix-up*, and I got your suitcase instead of mine.', '弄錯了，我拿了你的行李箱，不是我的。', ['弄錯了', '混合果汁', '派對'], 'your suitcase instead of mine', 'mix up 是混亂了：一次弄錯。'],
          ['The *takeover* means that a bigger company now owns us.', '這次收購，令一家更大的公司擁有了我們。', ['收購', '外賣', '放假'], 'a bigger company now owns us', 'take over 是接管：由別人拿過去。']] },
        { n: '方向在前面', s: [
          ['The *outbreak* of flu closed four schools in a week.', '流感爆發，一星期內有四間學校停課。', ['爆發', '結束', '藥物'], 'closed four schools', 'out（出來）＋ break（破）：突然湧出來。'],
          ['We ran to the bus stop in a *downpour* and got wet through.', '我們在傾盆大雨中跑到巴士站，全身濕透。', ['傾盆大雨', '微風', '下坡路'], 'got wet through', 'down（下）＋ pour（倒）：像倒水一樣下雨。'],
          ['The *outcome* of the vote was clear by midnight: she had won.', '投票結果在午夜前已經清楚：她贏了。', ['結果', '開始', '地點'], 'she had won', 'out（出）＋ come（來）：最後出來的東西。'],
          ['The engine was fine at *takeoff*, but it stopped in the air.', '起飛時引擎正常，後來在空中停了。', ['起飛', '降落', '維修'], 'but it stopped in the air', 'take off 是起飛：離開地面那一刻。'],
          ['Doctors say your daily *intake* of salt should be below one teaspoon.', '醫生說，你每天吃進的鹽應該少於一茶匙。', ['吃進的分量', '錢包', '藥丸'], 'of salt should be below one teaspoon', 'in（入）＋ take（拿）：拿進身體的分量。'],
          ['His angry *outburst* shocked us; he is usually so calm.', '他突然大發脾氣，嚇了我們一跳，他平時很冷靜。', ['突然發脾氣', '戶外活動', '新衣服'], 'he is usually so calm', 'out（出）＋ burst（爆）：忍不住爆出來。']] }] },
    tx: [
      { k: 'log', t: '任務紀錄', from: 'MISSION CONTROL', head: 'Kestrel 7 — Flight Log', cells: [['CREW', '2'], ['ALTITUDE', '412 km'], ['STATUS', 'SAFE']], heads: ['T – 00:10', 'T + 00:00', 'T + 02:31', 'T + 08:50', 'T + 03:12:00', 'T + 03:14:00'], b: `
S All systems|V are|C go.=所有系統準備就緒。

- Lift-off.|S Kestrel 7|V has *cleared*|O the tower.=升空。Kestrel 7 已離開發射塔。

S The boosters|V have *separated*.|S Speed|V is|C normal.=助推器已經分離，速度正常。

S The main engine|V has shut down.|S The crew|V are|A in orbit.=主引擎已關閉，太空人進入軌道。

S A warning light|V came on.|S The left panel|V may not have opened.=一個警告燈亮了。左邊的太陽能板可能沒有打開。

S Commander Reyes|V reported|N that it was a biscuit in front of the sensor.=Reyes 指揮官報告：原來是一塊餅乾擋住了感應器。
S The biscuit|V has been *dealt with*.=餅乾已經處理好了。`,
        w: [['cleared', 8, ['越過、離開', '清理乾淨', '看得清楚'], 'Lift-off', 'clear 平時是清楚。升空時「clear the tower」，就是離開了發射塔。'], ['separated', 7, ['分開了', '壞了', '加速了'], 'The boosters', 'separate 是分開：用完的助推器會掉下去。'], ['dealt with', 10, ['處理好了', '賣掉了', '收藏起來'], 'The biscuit', 'deal with 是處理。說得一本正經，其實即是吃掉了。']],
        q: [['這次任務順利嗎？', '順利，太空人平安', '失敗了', '還未升空', 3], ['警告燈為什麼亮？', '餅乾擋住了感應器', '引擎壞了', '燃料用完', 5], ['餅乾最後怎樣？', '應該是被吃掉了', '飛走了', '送回地球', 6]] },
      { k: 'talk', t: '太空直播問答', av: 'f2', pic: 'sat speech', vo: 'mf', b: `
A>- Hello, Station!|S We|V have|O a question from Leo, who is seven.=太空站，你好！七歲的 Leo 有一個問題。
B>- Hi Leo!|- Go ahead.=Leo 你好！說吧。
A>O What|V happens|M if you cry in space?=如果在太空哭，會怎樣？
B>- Good one.|S The tears|V don't *fall*.=好問題。眼淚不會掉下來。
B>S They|V stay|A on your eye|M like a ball of jelly.=它會停在眼睛上，像一團果凍。
A>V Did|S you|V find out|M by accident?=你是無意中發現的嗎？
B>S My first night.|S I|V saw|O my house|A *go by*|A under the window.=第一晚。我看見自己的家在窗下經過。
B>S It|V took|O four seconds.=只有四秒。
A>- Oh.=噢。
B>- Then|S I|V needed|O a towel.|S We|V go round|M sixteen times a day,|- so|S I|V got|O another look.=之後我需要一條毛巾。我們一天繞地球十六圈，所以我又看多了一眼。
A>S Leo|V says|N he'll *wave* tonight.=Leo 說他今晚會向你揮手。`,
        w: [['fall', 8, ['掉下來', '秋天', '跌倒'], 'They stay on your eye', '下一句說它停在眼睛上：即是不會掉下來。'], ['go by', 7, ['經過', '買東西', '再見'], 'under the window|four seconds', '太空站飛得很快：家在窗下一閃而過。'], ['wave', 8, ['揮手', '海浪', '燙髮'], 'Leo says he\'ll|tonight', 'wave 平時是海浪。人做這個動作，是揮手。']],
        q: [['Leo 想知道什麼？', '在太空哭會怎樣', '怎樣做太空人', '太空有多冷', 2], ['她為什麼會哭？', '看見自己的家', '受傷了', '沒有毛巾', 6], ['為什麼她可以再看一次？', '一天繞地球十六圈', '太空站停下來', 'Leo 拍了照片', 9]] },
      { k: 'wiki', t: '金唱片', from: 'OPEN PAGES', head: 'The Golden Record', sub: 'A message from Earth, sent in 1977', pic: 'record', box: [['Launched', '1977'], ['Greetings', '55 languages'], ['Pictures', '116'], ['Next star', 'in 40,000 years']], heads: ['The idea', 'What is on it', 'Where it is now'], b: `
M In 1977,|S two spacecraft called Voyager|V left|O Earth|M for the outer planets.=1977 年，兩艘名叫「旅行者」的太空船離開地球，飛向外圍的行星。
S Each one|V carries|O a gold-covered record,|M in case someone out there finds it.=每艘都帶着一張鍍金唱片，以防外面有誰發現它。

S It|V holds|O *greetings* in 55 languages, 116 pictures and the sounds of rain, trains and a kiss.=裏面有五十五種語言的問候、一百一十六張圖片，還有雨聲、火車聲和親吻的聲音。
S There|V is|C also music, from Bach to Chuck Berry.=也有音樂，由巴赫到 Chuck Berry。
M When someone complained that rock music was *childish*,|S Carl Sagan, who led the project,|V replied|N that there were many teenagers on the planet.=有人投訴搖滾樂幼稚，負責計劃的 Carl Sagan 回答：地球上有很多青少年。

S Both|V have now left|O the space around our sun.=兩艘太空船現在都離開了太陽周圍的空間。
S It|V will be|C about 40,000 years|M before either one passes near another star.=大約四萬年後，它們才會經過另一顆星附近。
S The record|V may never be played.|S That|V was|M never|C quite *the point*.=唱片也許永遠不會有人播放，不過這從來都不是重點。`,
        w: [['greetings', 5, ['問候', '樹葉', '價錢'], 'in 55 languages', '用五十五種語言說的，是「你好」。'], ['childish', 56, ['幼稚的', '好聽的', '大聲的'], 'complained that rock music was|many teenagers', 'child 加 ish：有人嫌它像小孩的東西。'], ['the point', 7, ['重點', '尖端', '分數'], 'may never be played', '沒有人播放也不要緊：重要的不是這件事。']],
        q: [['金唱片是什麼？', '地球寄出的訊息', '一枚獎牌', '一首歌', 1], ['唱片裏沒有什麼？', '食物', '音樂', '雨聲', 2], ['最後兩句想說什麼？', '重要的是我們願意打招呼', '唱片壞了', '要再造一張', 7]] },
      { k: 'mail', t: '指揮官寫給女兒', from: 'Ana Reyes', sub: 'Day 40', b: `
- Dear Mila,=親愛的 Mila：
S We|V are|C very busy here.|M Today|S I|V fixed|O a toilet.=我們這裏很忙，今天我修好了一個廁所。
S Nobody|V tells|I you|O that|M when you *apply for* this job.=申請這份工作的時候，沒有人告訴你這些。

S I|V miss|O odd things:|O rain, dogs, the noise of the fridge.=我想念一些奇怪的東西：雨、狗、雪櫃的聲音。
S I|V miss|O you|M more than all of them.=我最想念的是你。
M At six every evening|S we|V fly|A over our street.=每晚六點，我們會飛過家門前的街。
S I|V know|N you can't see me,|- but|S I|V wave|M anyway.=我知道你看不見我，不過我照樣揮手。

M By the time you read this,|S I|V will have circled|O the Earth|O 640 times.=你讀到這封信時，我已經繞了地球六百四十圈。
S That|V is|C a long way|M to go for a *view*,|- but|S it|V is|C a very good one.=為了看風景走了這麼遠，不過風景真的很好。
V Feed|O the fish.|V Be|C kind to Grandpa.|S I|V 'll be|A home|M *before you know it*.=記得餵魚，對公公好一點。我很快就回家。
- Mum=媽媽`,
        w: [['apply for', 7, ['申請', '拒絕', '付錢'], 'this job', '想要一份工作，就要申請。'], ['view', 5, ['風景', '電視', '工資'], 'it is a very good one', '繞着地球看到的，是風景。'], ['before you know it', 7, ['很快', '你知道之前不要說', '永遠'], 'I\'ll be home', '整塊看：還未察覺，就已經發生了。']],
        q: [['這封信是誰寫的？', '在太空的媽媽', '公公', '修廁所的師傅', 9], ['每晚六點會怎樣？', '她飛過家門前的街', '她打電話回家', '她睡覺', 5], ['她想 Mila 做什麼？', '餵魚、對公公好', '寄雨衣給她', '搬家', 9]] },
      { k: 'letter', t: '寫給讀到最後的你', from: 'The people who wrote these pages', sub: 'You made it.', pic: 'moon book', b: `
- Dear reader,=親愛的讀者：
M Sixty stops ago,|S you|V opened|O a door|D with one short sentence on it.=六十個站之前，你打開了一道門，門上只有一句短短的句子。
S It|V was probably|C hard.=那句大概很難。
S You|V may have thought|N that English was a wall.=你可能覺得，英文是一堵牆。

V Look at|O what you are doing now.=看看你現在在做什麼。
S You|V are reading|O a whole page,|- and|S nobody|V is holding|O your hand.=你正在讀一整頁，沒有人扶着你。
M When a strange word *appears*,|S you|V no longer stop.|S You|V look|M left,|V look|M right,|V make|O a guess|- and|V walk on.=遇到陌生的字，你不再停下來。你看看左邊，看看右邊，猜一猜，然後繼續走。
S That|V is not|C a *trick*.|S That|V is|C reading.=這不是花招，這就是閱讀。

S There|V will always be|C words you do not know.|S There|V are|C still some|M for us.=永遠會有你不認識的字，我們也一樣。
- So|V go|- and|V find|O something you truly want to read:|O a recipe, a love story, the back of a shampoo bottle.=所以，去找一樣你真正想讀的東西：食譜、愛情故事、洗頭水瓶的背面。
V *Get it wrong*.|V Laugh.|V Turn|O the page.=讀錯了，笑一笑，再翻一頁。
S The wall|V was|C a door|M all along.=那堵牆，從來都是一道門。
- With love,=愛你的，
- The people who wrote these pages=寫這些文字的人`,
        w: [['appears', 5, ['出現', '消失', '道歉'], 'When a strange word|you no longer stop', '有字走到你面前：出現。'], ['trick', 8, ['花招', '玩具', '字典'], 'That is reading', '「不是…，是閱讀」：對比的是小把戲。'], ['Get it wrong', 7, ['做錯', '買錯', '寫信'], 'Laugh. Turn the page', '錯了就笑一笑，繼續翻頁。']],
        q: [['這封信寫給誰？', '讀到這裏的你', '一位太空人', '一位老師', 0], ['遇到陌生的字，你現在會怎樣？', '看前看後，猜一猜', '停下來', '放棄', 6], ['最後一句是什麼意思？', '英文不是阻礙，而是入口', '門壞了', '牆要重建', 11]] }
    ],
    lb: { t: '看圖認火箭', tip: ['由上到下，跟着句子走', 'very top、both sides、at the bottom：先找位置，再看它做什麼。'], pic: 'pad', s: [
      ['The crew sit in the *capsule* at the very top.', '太空人坐在最頂的太空艙裏。', '太空艙', 'the very top：最頂那一截。'],
      ['Two *boosters* stand on both sides and give an extra push.', '兩枚助推器站在兩邊，多給一把力。', '助推器', 'boost 是推一把：在兩旁幫忙推。'],
      ['The *fuel tank* is the big orange part in the middle.', '中間那個大大的橙色部分，是燃料箱。', '燃料箱', 'fuel（燃料）＋ tank（大桶）。'],
      ['The *engines* at the bottom breathe out fire.', '底部的引擎噴出火焰。', '引擎', 'at the bottom，又會噴火。'],
      ['The *launch tower* stands next to the rocket, with a bridge for the crew.', '發射塔站在火箭旁邊，有一條給太空人走的橋。', '發射塔', '站在火箭旁邊的一座架。'],
      ['White *smoke* rolls out across the ground.', '白煙在地面上滾滾散開。', '白煙', '貼着地面滾開的白色東西。']] },
    ch: { t: '看懂火箭數據', tip: ['先看哪裏變，再看變多久', 'for a moment 是一會兒，in three steps 是分三級，at launch 是發射那一刻。'], s: [
      ['The oxygen *ran out* in the sixth hour.', '氧氣在第六小時用完。', ['l:9,7.4,5.8,4,2,0', 'l:9,8,7,6.4,6,5.6', 'l:0,2,4,5.8,7.4,9', 'l:9,9,9,9,9,9'], 'run out 是用完：線一直跌到零。'],
      ['The signal *dropped to zero for a moment*, then came back.', '訊號曾經消失了一會兒，之後恢復。', ['l:7,7,7,0,7,7,7', 'l:7,7,7,0,0,0,0', 'l:7,7,7,10,7,7,7', 'l:0,0,0,7,0,0,0'], 'for a moment 是一會兒：跌一下就回來。'],
      ['The Moon\'s gravity is about *a sixth* of the Earth\'s.', '月球的引力大約是地球的六分之一。', ['b:9,1.5/Earth,Moon', 'b:9,4.5/Earth,Moon', 'b:1.5,9/Earth,Moon', 'b:9,8/Earth,Moon'], 'a sixth 是六份拿一份：很矮的一條。'],
      ['*Nearly all* of the rocket\'s weight is fuel.', '火箭的重量，差不多全是燃料。', ['p:90', 'p:50', 'p:10', 'p:25'], 'nearly all 是差一點就全部。'],
      ['They raised the orbit *in three steps*.', '他們分三級升高軌道。', ['l:2,2,4,4,6,6,8.4,8.4', 'l:2,2.9,3.8,4.7,5.6,6.5,7.4,8.4', 'l:8.4,8.4,6,6,4,4,2,2', 'l:2,2,2,2,8.4,8.4,8.4,8.4'], 'step 是一級：升一升，停一停，三次。'],
      ['Her heart rate *jumped at launch* and soon returned to normal.', '發射時她的心跳急升，很快恢復正常。', ['l:3,3,9,6,4,3,3', 'l:3,3,9,9,9,9,9', 'l:9,9,3,3,3,3,3', 'l:3,3,3,3,3,3,9'], 'jump 是跳：一下子升高，之後慢慢落回來。']] },
    su: { t: '外面有沒有人？', head: 'Is Anyone Out There?', from: 'ASK AN ASTRONOMER', pic: 'sat star', tip: ['最後一次量把握', '同一個人，六句話，把握由零到十足。你已經聽得出分別了。'], b: `
It is improbable that aliens will visit us this year.=外星人今年來訪，不太可能。
There is no chance that they will speak English.=他們會說英文，更是絕無可能。

Without question, there are billions of other planets.=毫無疑問，外面有幾十億顆行星。
Some of them are very likely to have water.=其中一些很可能有水。
Simple life might be hiding under the ice of a moon.=簡單的生命，說不定藏在某顆衛星的冰層下面。

Sooner or later, though, we are certain to look up and wonder again.=不過遲早，我們一定會再抬頭，再想一次。`,
      s: [[1, 'improbable', 'im（不）＋ probable（很可能）：不太可能。'], [0, 'no chance', '一點機會也沒有。'], [4, 'Without question', '不用問：一定。'], [3, 'very likely', 'very likely 是很可能。'], [2, 'might', 'might 比 may 再小心一點：說不定。'], [4, 'certain to', 'be certain to 是一定會。']] },
    wd: [
      { n: '太空', w: ['astronaut|S|太空人|The astronaut waved at us.|太空人向我們揮手。', 'rocket|S|火箭|The rocket took off at dawn.|火箭在黎明升空。', 'satellite|S|人造衛星|The satellite takes photos of storms.|那顆人造衛星拍攝風暴。', 'orbit|A|軌道|The station is in orbit.|太空站在軌道上。', 'galaxy|A|星系|There are billions of stars in our galaxy.|我們的星系有幾十億顆星。', 'universe|S|宇宙|The universe is still growing.|宇宙還在擴大。', 'gravity|S|引力|Gravity pulls everything down.|引力把所有東西拉下來。', 'telescope|O|望遠鏡|He built his own telescope.|他自己造了一個望遠鏡。'] },
      { n: '任務', w: ['mission|S|任務|The mission lasted ten days.|任務為期十天。', 'crew|S|機組人員|The crew slept in turns.|機組人員輪流睡覺。', 'commander|S|指揮官|The commander stayed calm.|指揮官保持冷靜。', 'spacesuit|S|太空衣|A spacesuit is very heavy.|太空衣很重。', 'shield|O|盾；保護罩|The heat shield protects the capsule.|隔熱罩保護太空艙。', 'navigate|V|導航|Sailors navigated by the stars.|水手靠星星導航。', 'alien|S|外星人|The alien in the film was friendly.|電影裏的外星人很友善。', 'radiation|S|輻射|Radiation can damage the body.|輻射會損害身體。'] },
      { n: '形容奇妙的東西', w: ['vast|C|浩瀚的|The desert is vast.|沙漠非常遼闊。', 'distant|N|遙遠的|We saw a distant light.|我們看見遠處的光。', 'breathtaking|C|令人屏息的|The view was breathtaking.|風景美得令人屏息。', 'infinite|C|無限的|Her patience is infinite.|她的耐性是無限的。', 'fragile|C|脆弱易碎|Careful, it is fragile.|小心，它容易碎。', 'extraordinary|C|非凡的|What she did was extraordinary.|她做的事很了不起。', 'remarkable|N|非常出色的|He has a remarkable memory.|他的記性非常好。', 'invisible|C|看不見的|The gas is invisible.|那種氣體是看不見的。'] },
      { n: '走到終點', w: ['destination|O|目的地|We reached our destination at last.|我們終於到達目的地。', 'determination|S|決心|Her determination never faded.|她的決心從未減退。', 'farewell|O|告別|They said a quiet farewell.|他們靜靜地告別。', 'worthwhile|C|值得的|It was hard but worthwhile.|很辛苦，不過值得。', 'eager|C|很想的|I am eager to start.|我很想馬上開始。', 'confidence|O|信心|Practice gave her confidence.|練習給她信心。', 'overcome|V|克服|You can overcome this fear.|你可以克服這種恐懼。', 'triumph|C|勝利|It was a triumph for the small team.|那是小隊伍的一次勝利。'] }
    ]
  });
})(window.ENG_ROUTE);
