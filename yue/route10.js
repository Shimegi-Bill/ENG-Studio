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
    st: { n: '工地', can: '睇得明安全告示、施工通知同意外報告，知乜嘢要戴、乜嘢唔可以碰。', st: [59], art: 's55',
      more: ['讀一句，喺圖上搵到嗰個部分', '一句話，配一幅圖表', '睇得出作者有幾肯定'] },
    tr: { n: '借身體', idea: '機器、馬路同建築物嘅部分，英文成日向身體借名字：起重機有 arm（手臂），河有 mouth（口），樓梯有 foot（腳）。先諗吓嗰個部分喺身體邊度、做乜嘢。',
      ex: ['The crane swung its long *arm* over the street.', '伸出去、會轉動嘅長長一條，好似人嘅手臂。', 'swung its long'],
      l: [
        { n: '地方同馬路', s: [
          ['The boat sailed down to the *mouth* of the river, where it meets the sea.', '細船駛到河流出海嘅地方。', ['河口', '河底', '河邊嘅樹'], 'where it meets the sea', '河水「吐」入大海嘅地方，好似一張口。'],
          ['Wait for me at the *foot* of the stairs, on the ground floor.', '喺地下嘅樓梯腳等我。', ['最下面', '最上面', '扶手隔籬'], 'on the ground floor', '腳喺身體最底：樓梯最低嘅嗰一級。'],
          ['The engine died, so we pulled over onto the *shoulder* of the motorway.', '引擎壞咗，我哋將車停到高速公路嘅路肩。', ['路邊窄窄一條', '路中間', '收費站'], 'pulled over', '肩喺身體兩邊：大路隔籬俾壞車停嘅地方。'],
          ['She was at the *head* of the queue and bought the first ticket.', '佢排喺隊伍最前面，買到第一張票。', ['最前面', '最後面', '出面'], 'the first ticket', '頭帶住身體走：隊伍嘅頭就係最前。'],
          ['The market is in the *heart* of the city, so every bus goes there.', '市場喺市中心，每架巴士都到。', ['正中心', '郊外', '山上'], 'every bus goes there', '心喺身體中間：城市最中心嘅地方。'],
          ['A narrow *neck* of land joins the island to the coast.', '一條窄長嘅陸地將細島同海岸連起嚟。', ['窄長嘅一條', '高高嘅一座', '圓圓嘅一嚿'], 'narrow|joins the island to the coast', '頸又窄又長，連住兩邊。']] },
        { n: '機器同嘢', s: [
          ['The *teeth* of the saw are sharp, so keep your fingers away.', '鋸齒好利，手指唔好行近。', ['鋸齒', '手柄', '盒'], 'sharp', '鋸上一排尖尖嘅嘢，好似牙。'],
          ['The *jaws* of the digger closed on a huge rock and lifted it.', '掘土機嘅鐵爪夾住大石，將佢提起嚟。', ['會開合嘅鐵爪', '車輪', '座位'], 'closed on a huge rock', 'jaw 係下巴：一開一合，可以咬住嘢。'],
          ['The tower has a *skin* of glass, only two centimetres thick.', '大樓出面包住一層得兩厘米厚嘅玻璃。', ['出面薄薄一層', '地底嘅柱', '入面嘅房'], 'only two centimetres thick', '皮膚包住身體：大樓最出面嗰一層。'],
          ['You can read the title on the *spine* of the book while it stands on the shelf.', '書放喺架上時，睇書脊就知書名。', ['書脊', '最後一頁', '書籤'], 'while it stands on the shelf', 'spine 係脊骨：書企喺度時，向外嘅嗰條邊。'],
          ['The wooden *ribs* of the old ship curve up like a cage.', '舊船嘅木架彎彎向上，好似一個籠。', ['彎彎嘅木架', '船帆', '救生圈'], 'curve up like a cage', 'rib 係肋骨：一條條彎住，撐起成個身體。'],
          ['The thread is too thick to go through the *eye* of the needle.', '線太粗，穿唔過針孔。', ['針孔', '針尖', '針盒'], 'go through', '針上嗰個細洞，好似一隻眼。']] }] },
    tx: [
      { k: 'site', t: '安全告示板', from: 'HARBOUR ROAD SITE', head: 'Stop! Read This First', icons: ['hat', 'boot', 'vest', 'glove'], heads: ['Always', 'Never', 'If something goes wrong'], b: `
S Hard hats, boots and bright vests|V are to be worn|M at all times.=任何時候都要戴安全帽、着安全鞋同反光衣。
V Keep|O the *walkways*|C clear|M so that nobody trips.=通道要保持暢通，以免有人絆倒。
S All equipment|V must be checked|M before each shift.=每次開工之前，所有器材都要檢查。

- Never|V walk|A under a load|D that is being lifted.=正喺度吊起嘅嘢，千萬唔好喺下面行過。
V Do not climb|O the *scaffolding*|M without a safety belt.=冇安全帶，唔好爬上棚架。
- Never|V use|O a ladder|D that looks damaged.=睇嚟壞咗嘅梯子，千萬唔好用。

V Report|O every injury,|- however small,|A to the site office.=任何受傷，無論多輕微，都要向工地辦公室報告。
M If you hear three long *blasts*,|V leave|O your tools|- and|V walk|A to Gate B.=聽到三下長響，放低工具，行到 B 閘。`,
        w: [['walkways', 2, ['通道', '走廊嘅燈', '樓梯'], 'so that nobody trips', 'walk（走）＋ way（路）：俾人行路嘅地方。'], ['scaffolding', 32, ['棚架', '大樹', '圍牆'], 'without a safety belt', '要綁安全帶先可以爬：係大樓出面嘅架。'], ['blasts', 8, ['長長嘅響聲', '爆炸', '隊伍'], 'If you hear three long', 'blast 平時係爆炸。呢度用耳仔聽、有三下長嘅：係響號。']],
        q: [['呢塊板想大家點樣？', '安全地工作', '快啲完工', '多買工具', 0], ['吊嘢嗰陣，人要點樣？', '唔好喺下面行過', '喺下面接住', '幫手拉繩', 3], ['聽到三下長響，點樣做？', '放低工具，去 B 閘', '戴上安全帽', '打電話返屋企', 7]] },
      { k: 'talk', t: '第一日開工', av: 'boss', pic: 'helmet speech', vo: 'mg', b: `
A>- Morning!|S You|V must be|C Sam.|V Put|O this|A on.=早！你一定係 Sam。戴上呢個。
B>- A hat?|- But|S I|V 'm only painting|O a door.=帽？我只係嚟油一道門。
A>S A bird|V dropped|O a nail|A on my head|M last year,|A from the tenth floor.=舊年有隻雀掉咗口釘落我個頭度，由十樓跌落嚟。
A>S The hat|V *cracked*.|S I|V didn't.=帽裂咗，我冇。
B>- Right.|- Hat on.|- What else?=明白，戴帽。仲有乜嘢？
A>V See|O the yellow line?|S Everything past it|V is|C *off limits*.=見到黃線嗎？過咗線，全部唔准入去。
B>- Why?=點解？
A>S The crane|V is working|A there.|S The driver|V can't see|O you|A from up in the *cab*.=起重機喺嗰度工作。司機喺上面嘅駕駛室，睇唔到你。
B>- Got it.|- And|S who|V do|S I|V tell|M if something looks wrong?=明白。如果見到唔妥，要話俾邊個知？
A>- Me.|V Shout|M first,|V apologise|M later.=話俾我知。先大叫，之後先道歉。`,
        w: [['cracked', 22, ['裂開咗', '飛走咗', '變重咗'], 'dropped a nail|from the tenth floor', '嘢由十樓跌落嚟打中帽：帽裂咗。'], ['off limits', 7, ['唔准入去', '冇限速', '已經完工'], 'past it|The driver can\'t see you', 'limit 係界線。off limits，就係界線出面，唔可以去。'], ['cab', 8, ['駕駛室', '的士', '餐車'], 'The driver|from up in', 'cab 平時係的士。司機喺起重機上面坐嘅細房，都叫 cab。']],
        q: [['佢哋喺做乜嘢？', '講解工地規矩', '買安全帽', '睇雀仔', 0], ['點解唔可以過黃線？', '起重機司機睇唔到你', '油漆未乾', '嗰度係辦公室', 7], ['見到唔妥要點樣？', '即刻大叫話俾佢知', '自己整返好', '等收工先講', 9]] },
      { k: 'mail', t: '修路通知', from: 'Westline Builders', sub: 'Road works on Mill Street', b: `
- Dear resident,=各位居民：
M From Monday 8 May,|S our team|V will be replacing|O the old water pipes|A under Mill Street.=由五月八日星期一齊，我哋會更換磨坊街地底嘅舊水管。
S The work|V should take|O about three weeks.=工程應該要時約三星期。
M During this time,|S one lane|V will be closed|- and|S cars|V will take turns|N to pass.=期間會封閉一條行車線，車輛要輪流通過。

M On two days,|S your water|V will be *cut off*|M for a few hours.=其中兩日，你屋企會停水幾個鐘。
S We|V will put|O a card|A through your door|M at least 48 hours *beforehand*.=我哋會最少喺四十八個鐘之前，將通知卡放入你屋企門縫。
S Shops|V stay|C open|- and|S the pavement|V is|C safe to use.=商店照常營業，行人路可以安全使用。
S We|V are|C sorry|M for the *inconvenience*|- and|V thank|O you|M for your patience.=不便之處，敬請原諒。多謝你嘅耐性。
- Westline Builders=Westline 建築公司`,
        w: [['cut off', 7, ['停咗', '變熱咗', '加價咗'], 'replacing the old water pipes|for a few hours', '要換水管，水梗係要停一停。'], ['beforehand', 2, ['事前', '事後', '每日'], 'at least 48 hours', 'before（之前）＋ hand：早一步話俾你知。'], ['inconvenience', 45, ['唔方便', '便利店', '唔禮貌'], 'We are sorry', 'in 係「唔」，convenience 係方便。']],
        q: [['呢封信想講乜嘢？', '街上要換水管', '停車場閂門', '要交水費', 1], ['停水之前會點樣？', '最少兩日前通知', '冇通知', '派水俾你', 5], ['工程期間，商店點樣？', '照常營業', '全部閂門', '只開夜晚', 6]] },
      { k: 'form', t: '意外報告', from: 'WESTLINE BUILDERS', head: 'Accident Report', heads: ['What happened', 'Why it happened', 'What we have changed'], pic: 'helmet list', b: `
M At 10.40 a.m. on 3 March,|S a box of tiles|V fell|A from the third floor.=三月三日上晝十時四十分，一箱瓷磚由三樓跌落。
S It|V *narrowly* missed|O a painter|- and|V landed|A on an empty cart.=佢差啲打中一名油漆工，落咗喺一架吉嘅手推車上。
S Nobody|V was hurt.=冇人受傷。

S The box|V had been left|A near the edge|M *overnight*.=嗰個箱喺邊緣放咗一成晚。
S Strong wind|V is thought to have moved|O it.=相信係大風將佢吹動咗。
S The net|V should have caught|O it,|- but|S one corner|V had *come loose*.=安全網本應接住佢，但係有一角鬆咗。

S Nothing|V is to be stored|A within two metres of the edge.=離邊緣兩米之內，規定唔准放嘢。
S The nets|V are now being checked|M twice a day.=安全網而家每日檢查兩次。`,
        w: [['narrowly', 14, ['差啲就', '完全', '慢慢地'], 'Nobody was hurt', 'narrow 係窄：只差窄窄嘅少少，冇打中。'], ['overnight', 2, ['過咗一成晚', '好高', '喺網入面'], 'had been left', 'over（過）＋ night（夜）：放咗一成晚。'], ['come loose', 7, ['鬆脫', '收緊', '變乾淨'], 'The net should have caught it, but', 'but 轉彎：本來接得住，因為有一角鬆咗。']],
        q: [['箱跌落嚟，結果點樣？', '冇人受傷', '油漆工受傷', '車子爛咗', 2], ['安全網點解接唔住？', '有一角鬆咗', '箱太大', '冇掛網', 5], ['而家有乜嘢新規定？', '邊緣兩米內唔准放嘢', '唔准用瓷磚', '唔准上三樓', 6]] },
      { k: 'news', t: '老起重機退休', head: 'Old Tess Lifts Her Last Load', pic: 'crane sun', b: `
S Old Tess, the yellow crane above the harbour,|V will stop|O work|M on Sunday.=海港上空嗰架黃色起重機「老 Tess」，星期日就要停工。
S She|V was built|M in 1961|- and|V has *outlasted*|O three bridges and nine mayors.=佢 1961 年建成，比三條橋同九個市長都撐得更加久。

S "The steel|V is|C tired,"|V said|S engineer Maya Lind.=「鋼材已經老化。」工程師 Maya Lind 講。
S "Repairs|V would cost|O more than a new one."=「維修比買新嘅仲貴。」

S Her first driver, now ninety-one,|V *recalled*|O the view.=佢嘅第一位司機今年九十一歲，諗返起上面嘅景色。
S "I|V ate|O my lunch|A up there|M every day|M for twenty years.=「二十年嚟，我每日都喺上面食午飯。
S You|V could watch|O the whole town|V *going about its business*."=成個鎮忙住過日子，都睇喺眼入面。」

S The arm|V will be kept|A in the new park,|- where|S children|V will be allowed to climb|O it.=吊臂會留喺新公園，俾細路爬上去玩。`,
        w: [['outlasted', 45, ['比…撐得更加久', '比…長得更加高', '打敗'], 'was built in 1961', 'out（超過）＋ last（持續）：人哋唔喺度喇，佢仲喺度。'], ['recalled', 45, ['諗返起', '打電話俾', '收返'], 'for twenty years', 're（再）＋ call（叫）：將記憶叫返嚟。'], ['going about its business', 7, ['忙住日常嘅事', '開會傾生意', '搬去別處'], 'the whole town', '成塊睇：go about your business 係各自忙自己嘅事。']],
        q: [['老 Tess 係乜嘢？', '一架起重機', '一艘船', '一位司機', 0], ['點解唔整返佢？', '比買新嘅仲貴', '搵唔到司機', '市長唔鍾意', 3], ['吊臂會點樣？', '放喺公園俾細路爬', '賣到外國', '沉入海底', 7]] }
    ],
    lb: { t: '睇圖認工地', tip: ['先睇動作，再搵部分', '句子會講佢喺邊度、做乜嘢。圖上邊個部分做呢件事，就係佢。'], pic: 'site', s: [
      ['The *hook* hangs from a long cable and holds the load.', '吊鈎由長長嘅鋼纜垂落嚟，鈎住貨物。', '吊鈎', '垂落嚟、鈎住嘢嘅，就係鈎。'],
      ['The driver climbs up to the *cab* and can see the whole site.', '司機爬上駕駛室，睇到成個工地。', '駕駛室', '高處嘅細房，司機坐喺入面。'],
      ['The *scaffolding* stands around the building so that workers can reach the walls.', '棚架圍住大樓，俾工人碰得到外牆。', '棚架', '圍住大樓、可以踩上去嘅架。'],
      ['The *mixer* turns round and round to keep the concrete soft.', '混凝土車轉個不停，令混凝土唔會變硬。', '混凝土車', 'mix 係攪拌：一邊轉，一邊攪。'],
      ['The *foundation* is under the ground and carries the weight of everything.', '地基喺地底，撐住成座大樓。', '地基', 'under the ground：往地底搵。'],
      ['The *counterweight* sits at the back of the arm and stops the crane from falling over.', '平衡重物喺吊臂後面，令起重機唔會冧低。', '平衡重物', 'counter（對面）＋ weight（重量）：喺另一邊壓住。']] },
    ch: { t: '工地數字', tip: ['先搵動詞，再睇快慢', 'fall 係跌，rise 係升。sharply 係一下子，steadily 係慢慢地、一直。'], s: [
      ['Accidents *fell sharply* after the new rules.', '新規則實施後，意外大幅減少。', ['l:9,9,8.6,2.2,1.6', 'l:9,8,7,6,5', 'l:2,2.6,3,8.4,9', 'l:5,5,5,5,5'], 'sharply 係急：線一下子跌落嚟。'],
      ['The number of workers *doubled* in March.', '三月嘅工人數目增加咗一倍。', ['b:4,8/Feb,Mar', 'b:8,4/Feb,Mar', 'b:4,5/Feb,Mar', 'b:4,4/Feb,Mar'], 'double 係兩倍：四格變八格。'],
      ['Costs *rose steadily* all year.', '全年嘅成本一直穩步上升。', ['l:2,3.5,5,6.5,8', 'l:2,2,2,8,8', 'l:8,6.5,5,3.5,2', 'l:2,7,3,8,4'], 'steadily 係穩步：一條斜斜嘅直線。'],
      ['*Half of* the injuries were to the hands.', '一半嘅受傷係傷到手。', ['p:50', 'p:25', 'p:75', 'p:10'], 'half 係一半：圓形切成兩邊。'],
      ['Falls were the biggest cause, *followed by* cuts.', '跌低係最大嘅原因，其次係割傷。', ['b:9,6,3/Falls,Cuts,Burns', 'b:6,9,3/Falls,Cuts,Burns', 'b:9,3,6/Falls,Cuts,Burns', 'b:3,6,9/Falls,Cuts,Burns'], 'followed by 係「跟喺後面」：第二名。'],
      ['Work *came to a halt* for two weeks, then picked up again.', '工程停頓咗兩星期，之後再恢復。', ['l:7,7,0.4,0.4,6,7', 'l:1,1,8,8,1,1', 'l:7,7,7,7,7,7', 'l:8,7,5.5,4,2,0.5'], 'halt 係停：線貼着地，跟住再升起。']] },
    su: { t: '今日可以開工嗎？', head: 'Morning Briefing', from: 'SITE OFFICE', pic: 'helmet rain', tip: ['搵出嗰個「有幾肯定」嘅字', 'must、likely、may、unlikely 都喺講作者有幾大把握。字一換，指針就轉。'], b: `
It is likely to rain again after lunch.=午飯後好可能會再落雨。
We cannot possibly finish the roof this week.=呢個星期冇可能做完屋頂。
The wind will definitely drop by nine.=風到九點一定會減弱。

The new glass may arrive today.=新玻璃可能今日會到。
The inspector is bound to ask about the nets.=檢查員一定會問到安全網。
The crane is unlikely to be ready before Friday.=起重機唔太可能喺星期五之前整返好。`,
      s: [[3, 'likely', 'likely 係機會好大，不過唔係百分之百。'], [0, 'cannot possibly', 'cannot possibly 係完全冇可能。'], [4, 'definitely', 'definitely 係「一定」，冇懷疑。'], [2, 'may', 'may 係一半一半：會到，都可能唔到。'], [4, 'bound to', 'bound 係俾綁住：走唔甩，一定會發生。'], [1, 'unlikely', 'un 係相反：機會好細。']] },
    wd: [
      { n: '工地嘅嘢', w: ['crane|S|起重機|The crane lifted a car.|起重機吊起咗一架車。', 'scaffolding|O|棚架|They are putting up the scaffolding.|佢哋搭緊棚架。', 'concrete|S|混凝土|The concrete needs a day to dry.|混凝土要一日先乾。', 'brick|O|磚|He carried ten bricks at a time.|佢一次搬十塊磚。', 'steel|M|鋼|The bridge is made of steel.|嗰條橋係用鋼造嘅。', 'cement|O|水泥|Mix the cement with sand.|將水泥同沙混合。', 'beam|S|橫樑|A wooden beam holds the roof.|一條木樑撐住屋頂。', 'hard hat|O|安全帽|Put on your hard hat.|戴上你嘅安全帽。'] },
      { n: '工具', w: ['drill|O|電鑽|Can I borrow your drill?|可以借你嘅電鑽嗎？', 'hammer|O|錘子|She hit it with a hammer.|佢用錘子敲佢。', 'saw|O|鋸|Cut the wood with a saw.|用鋸將木切開。', 'nail|O|釘子|He hung the picture on a nail.|佢將畫掛喺釘子上。', 'screw|S|螺絲|One of the screws is missing.|少咗一顆螺絲。', 'shovel|O|鏟子|He cleared the snow with a shovel.|佢用鏟子鏟走雪。', 'rope|O|繩|Tie the boat with a rope.|用繩綁好細船。', 'equipment|S|器材|The equipment is checked daily.|器材每日都檢查。'] },
      { n: '安全同意外', w: ['injury|S|受傷|His injury is not serious.|佢傷得唔重。', 'hazard|S|危險嘅嘢|Wet floors are a hazard.|濕地板好危險。', 'regulation|S|規例|The regulations have changed.|規例已經改喇。', 'inspect|V|檢查|Someone inspects the lift each month.|每個月都有人檢查𨋢。', 'maintain|V|保養|It is cheap to maintain.|佢保養起嚟好平。', 'trip over|V|絆倒|Do not trip over the cable.|唔好俾電線絆倒。', 'precaution|O|預防措施|We took every precaution.|我哋做足咗預防措施。', 'fire exit|O|防火通道|Do not block the fire exit.|唔好堵塞防火通道。'] },
      { n: '施工', w: ['construct|V|建造|The hotel was constructed in 1990.|嗰間酒店喺 1990 年建成。', 'foundation|S|地基|The foundations are ten metres deep.|地基有十米深。', 'infrastructure|S|基礎設施|The city needs better infrastructure.|城市需要更好嘅基礎設施。', 'blueprint|O|設計圖|She spread the blueprint on the table.|佢將設計圖鋪喺枱上。', 'dust|S|灰塵|Dust covered everything.|所有嘢都冚住灰塵。', 'install|V|安裝|They installed new windows.|佢哋裝咗新窗。', 'demolish|V|拆咗|The old school was demolished.|舊學校俾拆咗。', 'on schedule|M|跟時間表|The work is on schedule.|工程跟時間表進行。'] }
    ]
  });

  /* ═════ 第 56 站 藝術館 ═════ */
  S(56, {
    st: { n: '藝術館', can: '睇得明展覽牌、導賞同評論，講得出一幅畫畫咗乜嘢、好喺邊度。', st: [60], art: 's56',
      more: ['讀一句，喺畫廊入面搵到嗰樣嘢', '參觀人數嘅圖表，一睇就明', '「係咪真跡」，專家有幾肯定'] },
    tr: { n: '有啲好似', idea: '字尾 -ish 係「有啲、大約」，-y 係「有嗰種質感」，-like 係「好似…一樣」。攞走尾，睇吓前面係乜嘢，就知佢好似乜嘢。',
      ex: ['The paper has a *reddish* mark, the colour of old wine.', 'red 加 ish：有啲紅，唔係鮮紅。', 'the colour of old wine'],
      l: [
        { n: '-ish 同 -y', s: [
          ['Come at *sevenish*; dinner starts at half past.', '七點左右嚟啦，七點半先開飯。', ['七點左右', '七點正', '七個人'], 'dinner starts at half past', 'ish 係大約：七點上下，唔使準時。'],
          ['The lake was *greenish*, and we could not see the bottom.', '湖水有啲綠，睇唔到湖底。', ['有啲綠嘅', '好清嘅', '結咗冰嘅'], 'could not see the bottom', 'green 加 ish：帶少少綠色。'],
          ['It is a *smallish* flat, fine for two but not for five.', '嗰個單位偏細，兩個人住可以，五個人就唔行。', ['偏細嘅', '好貴嘅', '全新嘅'], 'fine for two but not for five', 'small 加 ish：唔算好細，只係偏細。'],
          ['The cheap cheese was *rubbery* and hard to bite.', '嗰塊平芝士好似橡膠，好難咬。', ['好似橡膠嘅', '好似牛奶嘅', '脆脆嘅'], 'hard to bite', 'rubber（橡膠）加 y：有橡膠嘅質感。'],
          ['Her hair was so *silky* that the comb slid right through.', '佢嘅頭髮好似絲一樣，梳子一梳到底。', ['好似絲一樣滑嘅', '又硬又乾嘅', '好短嘅'], 'slid right through', 'silk（絲）加 y：摸起嚟好似絲。'],
          ['The *papery* skin of the onion came off in my fingers.', '洋葱嗰層薄到好似紙嘅皮，一掂就甩。', ['薄得好似紙嘅', '好厚嘅', '有毒嘅'], 'came off in my fingers', 'paper（紙）加 y：好似紙一樣薄同乾。']] },
        { n: '-like', s: [
          ['The wax figure is so *lifelike* that visitors say hello to it.', '嗰個蠟像好逼真，客人仲會向佢打招呼。', ['好似真人一樣', '好細細', '好殘舊'], 'visitors say hello to it', 'life（生命）＋ like（好似）：好似活嘅一樣。'],
          ['The garden had a *dreamlike* beauty, as if we were still asleep.', '花園美得好似夢，好似我哋仲未瞓醒。', ['好似做夢嘅', '好嘈嘅', '好整齊嘅'], 'as if we were still asleep', 'dream（夢）＋ like（好似）。'],
          ['Even at eighty, he laughs with *childlike* joy.', '就算八十歲，佢笑起嚟仲好似細路一樣。', ['好似細路般嘅', '有禮貌嘅', '假裝嘅'], 'Even at eighty', 'child（細路）＋ like（好似）：講好嘅一面，天真。'],
          ['She crossed the roof with *catlike* steps and made no sound.', '佢好似貓一樣行過屋頂，少少聲都冇。', ['好似貓一樣輕嘅', '好沉重嘅', '好驚嘅'], 'made no sound', 'cat（貓）＋ like（好似）：又輕又靜。'],
          ['A *warlike* people lived here and fought with every neighbour.', '呢度住過一個好戰嘅民族，同每個鄰居都打過仗。', ['好戰嘅', '愛唱歌嘅', '細細嘅'], 'fought with every neighbour', 'war（戰爭）＋ like：鍾意打仗嘅。'],
          ['He gave a *businesslike* answer: the price, the date and nothing else.', '佢嘅回覆好公事公辦：價錢、日期，其他一句唔講。', ['公事公辦嘅', '好好笑嘅', '好長嘅'], 'the price, the date and nothing else', 'business（生意）＋ like：好似傾生意嗰樣，直接、唔吹水。']] }] },
    tx: [
      { k: 'wall', t: '巨浪', from: 'ROOM 4', head: 'The Great Wave', by: 'Katsushika Hokusai', cells: ['about 1831', 'woodblock print', 'ink on paper'], pic: 'gwave', b: `
S Three boats|V fight|O the sea|M as a giant wave is about to break.=三艘船同大海搏鬥，巨浪就快打落嚟。
S The tiny mountain in the background|V is|C Mount Fuji.=背景嗰座細細嘅山，係富士山。
S It|V looks like|C just another wave.=佢睇落只好似另一個浪。

S Hokusai|V was|C about seventy|M when he designed this print.=北齋設計呢幅版畫時，大約七十歲。
S He|V used|O Prussian blue,|O a strong new *pigment* from Europe.=佢用咗普魯士藍，一種嚟自歐洲嘅新顏料，顏色濃烈。
S The picture|V was cut|A into *blocks* of wood|- and|V printed|M thousands of times.=圖畫刻喺木塊上，印咗幾千張。
S Each copy|V was|C cheap,|- so|S *ordinary* people|V could own|O one.=每一張都好平，普通人都買得起。`,
        w: [['pigment', 13, ['顏料', '細豬', '畫筆'], 'Prussian blue', '前面講咗 blue：係一種顏色嘅材料。'], ['blocks', 8, ['一嚿嚿', '街區', '大樓'], 'of wood', 'block 平時係街區、大樓。後面有 of wood，就係一嚿嚿木。'], ['ordinary', 22, ['普通嘅', '有錢嘅', '外國嘅'], 'Each copy was cheap', '因為平，所以普通人都買得起。']],
        q: [['畫入面有乜嘢？', '三艘船、巨浪同一座山', '一個漁港', '三座山', 0], ['嗰種藍色有乜嘢特別？', '係嚟自歐洲嘅新顏料', '會發光', '用海水造', 4], ['點解普通人都有一張？', '印咗好多，又平', '畫家送嘅', '得一張', 6]] },
      { k: 'talk', t: '跟導賞員睇畫', av: 'staff', pic: 'frame speech', vo: 'fm', b: `
A>- This way, please.|- Now,|O what|V do|S you|V *notice*|M first?=請呢邊走。你最先留意到乜嘢？
B>- The chair.|S It|V 's|C empty.=嗰張櫈，係吉嘅。
A>- Exactly.|S The artist|V painted|O it|M the week his wife left.=冇錯。畫家喺老婆離開嘅嗰個星期畫嘅。
B>- Oh.|- Now|S the yellow|V looks|C sad.=噢，咁樣睇，嗰隻黃色就好悲傷喇。
A>S People|V often say|O that.|V Look|A at the *foreground*.|S There|V 's|C a cup.=好多人都咁樣講。睇吓前景，有一隻杯。
B>- Two cups.|S One|V is half hidden|A behind the curtain.=兩隻杯，一隻有一半收埋喺窗簾後面。
A>- Eleven years|A in this room,|- and|S I|V have never *spotted*|O that.=我喺呢個房十一年，從來冇發現。
B>- Maybe|S she|V was coming|A back.=可能佢正要返嚟。
A>S I|V 'm going to need|O a new speech.=睇嚟我要重寫講稿喇。`,
        w: [['notice', 8, ['留意到', '告示', '買下'], 'what do you|first', 'notice 平時見到係告示。前面有 you，就係動作：留意到。'], ['foreground', 45, ['前面嘅部分', '遠處嘅山', '畫框'], 'There\'s a cup', 'fore 係前，ground 係地：畫入面最近嘅嗰一層。'], ['spotted', 8, ['發現', '整污糟', '畫上圓點'], 'Eleven years|never', 'spot 平時係少少、污點。做動作，就係一眼見到。']],
        q: [['佢哋喺做乜嘢？', '睇一幅畫', '買傢俬', '搬屋', 0], ['畫家幾時畫嘅？', '老婆離開嘅嗰個星期', '結婚嗰日', '十一年前', 2], ['導賞員點解要新講稿？', '客人發現咗第二隻杯', '嗰幅畫賣咗', '櫈壞咗', 5]] },
      { k: 'news', t: '展覽評論', head: 'Small Rooms, Big Feelings', pic: 'frame star', b: `
S The new show at the Harbour Gallery|V is|C easy to miss.=海港畫廊嘅新展覽，好容易錯過。
S There|V are|C only four rooms, no music and no gift shop.=得四間房，冇音樂，都冇禮品店。
V Go|M anyway.=都係要去。

S Ines Vale|V paints|O *everyday* things:|O a sink, a bus seat, a light left on.=Ines Vale 畫嘅係日常嘅嘢：洗手盆、巴士座位、唔記得咗熄嘅燈。
S Her style|V looks|C simple|M at first,|- even|C *childish*.=佢嘅風格初初睇嚟好簡單，甚至有啲幼稚。
V Stay|M for a minute,|- though,|- and|S the shadows|V begin to move.=不過多留一分鐘，嗰啲影就好似開始動咗。

S Not every picture|V works.|S The big one by the door|V *tries too hard*.=唔係每一幅都成功。門口嗰幅大嘅，用力過度。
- But|S the small one of a kettle|V stayed|A with me|A all the way home.=但係畫水壺嘅嗰幅細畫，一直跟住我返屋企。
- Four stars.|S Free|M on Mondays|M until 30 June.=四星。六月三十日之前，星期一免費。`,
        w: [['everyday', 2, ['日常嘅', '貴嘅', '奇怪嘅'], 'a sink, a bus seat, a light left on', '洗手盆、巴士座位：每日都睇到嘅嘢。'], ['childish', 14, ['幼稚嘅', '得人驚嘅', '兒童免費嘅'], 'looks simple at first', 'child 加 ish：好似細路畫嘅。childlike 係讚，childish 係彈。'], ['tries too hard', 7, ['用力過度', '硬得敲唔開', '工作好勤力'], 'Not every picture works', '太想做好，睇得出好用力，反而唔好。']],
        q: [['作者覺得呢個展覽點樣？', '值得去睇', '唔使去', '太貴', 2], ['Ines Vale 畫乜嘢？', '日常嘅嘢', '名人', '大海', 3], ['邊一幅佢唔鍾意？', '門口嗰幅大嘅', '畫水壺嗰幅', '全部', 6]] },
      { k: 'mail', t: '標誌第三稿', from: 'Theo Park', sub: 'Logo: version three', b: `
- Hi Bella,=Bella，你好：
- Thanks|M for the new *draft*.|S We|V are getting|C close.=多謝你嘅新稿，我哋快成功喇。
S The shape|V is|C right|- and|S the lines|V feel|C modern.=形狀啱喇，線條都好現代。

- Three small things.|- First,|S the green|V looks|C a little *washed out*|A on a phone.=有三件細事。第一，綠色喺手機上睇嚟有啲太淡。
V Could|S we|V try|O something *bolder*?=可以試吓鮮明少少嘅嗎？
- Second,|S the letters|V sit|C too close together.=第二，字母靠得太近。
- Third,|S my boss|V says|N the bird looks like a potato.=第三，我老細話嗰隻雀好似薯仔。
S I|V don't agree,|- but|S he|V is paying|O us both.=我唔同意，不過俾錢俾我哋兩個嘅係佢。

- No hurry:|S Thursday|V is|C fine.=唔使急，星期四就可以。
- Theo=Theo`,
        w: [['draft', 8, ['初稿', '凍風', '啤酒'], 'We are getting close|feel modern', '仲改緊、快成功喇：係未完成嘅稿。'], ['washed out', 7, ['太淡、褪咗色', '洗乾淨咗', '冇電'], 'the green looks', '洗咗好多次嘅衫，顏色會變淡。'], ['bolder', 15, ['更加鮮明嘅', '更加平嘅', '更加圓嘅'], 'a little washed out', '太淡，所以想要相反嘅：更加鮮明。']],
        q: [['Theo 想 Bella 做乜嘢？', '將標誌改好少少', '買薯仔', '畫一張綠色嘅海報', 3], ['綠色有乜嘢問題？', '喺手機上太淡', '太深', '印錯咗', 3], ['邊個話隻雀好似薯仔？', 'Theo 嘅老細', 'Theo', 'Bella', 6]] },
      { k: 'wall', t: '請勿清潔', from: 'ROOM 9', head: 'Do Not Clean', by: 'Rosa Quint', cells: ['2019', 'mixed media', 'buckets, mop, paint'], pic: 'mopart', b: `
S This work|V is made of|O things the artist found in the museum.=呢件作品，用畫家喺館入面搵到嘅嘢做成。
S The buckets|V belonged to|O the night cleaners.=水桶係夜班清潔工嘅。
S Each one|V was filled with|O a colour from a famous painting upstairs.=每個水桶都裝住樓上一幅名畫嘅一種顏色。
S Quint|V asks|O a simple question:|S who|V makes|O a museum|C beautiful?=Quint 問咗一個簡單嘅問題：係邊個令博物館靚？

M On its first night,|S a new cleaner|V *mistook*|O it|M for real work|- and|V *emptied*|O the buckets.=展出第一晚，一個新嚟嘅清潔工以為真係要收拾，將水桶倒空咗。
S The artist|V was|C *delighted*.=畫家開心到極。
S "She|V has finished|O it,"|S she|V said.=「係佢完成咗呢件作品。」佢話。
M Today,|S the work|V is shown|M exactly as the cleaner left it.=今日，作品照住清潔工離開時嘅樣展出。`,
        w: [['mistook', 45, ['誤以為', '偷走', '小心望住'], 'for real work', 'mis（錯）＋ took（攞）：當錯咗。'], ['emptied', 35, ['倒空', '裝滿', '畫上花紋'], 'mistook it for real work', 'empty 係吉嘅。做動作，就係將佢變空。'], ['delighted', 22, ['好開心', '好嬲', '好攰'], 'She has finished it', '佢話清潔工「完成咗」作品：係開心。']],
        q: [['呢件作品用乜嘢做？', '水桶同顏料', '石頭', '樓上嘅名畫', 1], ['清潔工做咗乜嘢？', '將水桶倒空咗', '打爛咗畫', '畫咗一幅畫', 4], ['畫家覺得點樣？', '好開心', '好嬲', '想重新做過', 5]] }
    ],
    lb: { t: '睇圖認畫廊', tip: ['遠、近、隔籬，都係線索', 'far behind、close enough、in the middle：位置字會帶你嘅眼去搵。'], pic: 'gallery', s: [
      ['The *frame* goes all the way around the picture, like a gold window.', '畫框圍住成幅畫，好似一隻金色嘅窗。', '畫框', '圍住畫嘅四條邊。'],
      ['In the *background*, far behind everything, you can see blue mountains.', '喺背景，最遠嘅地方，睇到藍色嘅山。', '背景', 'far behind：最遠嘅嗰一層。'],
      ['A red boat sits in the *foreground*, close enough to touch.', '前景有一艘紅色細船，近得好似摸得到。', '前景', 'close enough to touch：最近嘅嗰一層。'],
      ['The *sculpture* stands in the middle of the room, and you can walk all around it.', '雕塑放喺房中間，可以繞住佢走一圈。', '雕塑', '可以繞住走：佢係立體嘅。'],
      ['Read the *caption* on the wall to learn the title and the date.', '睇吓牆上嘅說明牌，就知畫名同年份。', '說明牌', '寫住畫名同年份嘅細牌。'],
      ['Please stay behind the *rope*, which stops visitors from getting too close.', '請企喺圍繩後面，佢令客人唔會行得太近。', '圍繩', '擋喺前面，唔令人走近。']] },
    ch: { t: '邊個嚟睇展覽', tip: ['peak 係最高，dip 係低一低', '好似山頂嘅係 peak；好似路上一個細坑嘅係 dip；平平一條嘅係 level off。'], s: [
      ['Visitor numbers *peaked* in August.', '參觀人數喺八月到達最高。', ['l:2,4,9,5,3/Jun,Oct', 'l:9,6,2,6,9/Jun,Oct', 'l:2,3.5,5,7,9/Jun,Oct', 'l:6,6,6,6,6/Jun,Oct'], 'peak 係山頂：升到最高，之後落下。'],
      ['*A third of* the visitors came from abroad.', '三分之一嘅客人嚟自外國。', ['p:33', 'p:66', 'p:50', 'p:3'], 'a third 係三分之一：三份攞一份。'],
      ['Sales *dipped* in May, then recovered.', '銷量喺五月跌咗少少，之後回升。', ['l:7,7,4.5,7,7.4', 'l:7,7,9.5,7,7', 'l:7,6,4,3,1.5', 'l:2,3.5,5,7,8'], 'dip 係輕輕沉一下，好快又返嚟。'],
      ['The poster *sold best*, and the mug worst.', '海報賣得最好，杯賣得最差。', ['b:9,5,2/Poster,Card,Mug', 'b:2,5,9/Poster,Card,Mug', 'b:5,9,2/Poster,Card,Mug', 'b:9,2,5/Poster,Card,Mug'], 'best 係最高嘅棒，worst 係最矮嘅。'],
      ['Young visitors *overtook* older ones for the first time.', '後生客人首次比年長嘅多。', ['l:3,4,5.5,8;7,6.6,6,5/Young,Older', 'l:7,6.6,6,5;3,4,5.5,8/Young,Older', 'l:3,3.4,4,4.4;7,7.2,7.6,8/Young,Older', 'l:7,7.4,7.8,8.4;3,3.2,3.4,3.6/Young,Older'], 'overtake 係超車：本來喺下面，後來行到上面。'],
      ['Ticket sales rose at first but have now *levelled off*.', '門票銷量初初上升，而家已經平穩。', ['l:2,5,7.6,8,8,8', 'l:2,3,4,5.4,7,9', 'l:8,8,7.6,5,3,2', 'l:2,8,3,8,3,8'], 'level 係平：升完之後，線變平。']] },
    su: { t: '係真跡嗎？', head: 'Is It Real?', from: 'ART EXPERT', pic: 'frame lens', tip: ['專家講嘢，字字有分寸', 'certainly 係百分之百，probably 係八成，perhaps 係一半，little chance 係兩成。'], b: `
In all likelihood, it came from the master's workshop.=佢好可能出自大師嘅工場。
Perhaps a student painted the hands.=嗰雙手可能係學生畫嘅。
The wood is certainly from the 1600s.=木板肯定係十七世紀嘅。

It is out of the question that the master painted the dog.=嗰隻狗絕冇可能係大師畫嘅。
The blue paint was probably added later.=藍色顏料好可能係後來加上去嘅。
There is little chance that the name is real.=簽名係真嘅，機會好細。`,
      s: [[3, 'In all likelihood', 'likelihood 係 likely 嘅名詞：機會好大。'], [2, 'Perhaps', 'perhaps 同 maybe 一樣：可能。'], [4, 'certainly', 'certainly 係肯定，百分之百。'], [0, 'out of the question', '連問都唔使問：冇可能。'], [3, 'probably', 'probably 係八成，差唔多可以相信。'], [1, 'little chance', 'little 係好少：機會好細。']] },
    wd: [
      { n: '畫同雕塑', w: ['portrait|S|人像|The portrait looks like my uncle.|嗰幅人像好好似我叔叔。', 'landscape|O|風景（畫）|He painted the same landscape each spring.|佢每年春天都畫同一片風景。', 'sketch|O|草圖|She made a quick sketch of the dog.|佢好快畫咗一張狗嘅草圖。', 'masterpiece|C|傑作|Everyone calls it a masterpiece.|人人都話佢係傑作。', 'canvas|A|畫布|There was a hole in the canvas.|畫布上有一個洞。', 'gallery|S|畫廊|The gallery opens at eleven.|畫廊十一點開門。', 'exhibit|V|展出|Her work is exhibited in Paris.|佢嘅作品喺巴黎展出。', 'collector|S|收藏家|A collector bought it for a million.|一位收藏家用一百萬買咗佢。'] },
      { n: '樣同風格', w: ['visual|N|視覺嘅|The film has strong visual effects.|嗰齣電影嘅視覺效果好強。', 'contemporary|N|當代嘅|I prefer contemporary art.|我比較鍾意當代藝術。', 'classic|N|經典嘅|It is a classic design from 1950.|佢係 1950 年嘅經典設計。', 'abstract|C|抽象嘅|The picture is completely abstract.|嗰幅畫完全係抽象嘅。', 'elegant|C|優雅|The chair is simple but elegant.|嗰張櫈簡單而優雅。', 'delicate|C|精緻易碎|Be careful: the glass is delicate.|小心，嗰隻玻璃好精緻，容易碎。', 'vivid|N|鮮明嘅|He uses vivid colours.|佢用嘅顏色好鮮明。', 'dull|C|暗淡；沉悶|The colours have become dull.|嗰啲顏色變得暗淡。'] },
      { n: '顏色同光', w: ['tone|S|色調；語氣|The tone of the picture is warm.|嗰幅畫嘅色調好暖。', 'shade|O|深淺；陰影|She chose a darker shade of blue.|佢揀咗深少少嘅藍。', 'contrast|S|對比|The contrast between light and dark is strong.|光同暗嘅對比好強。', 'pale|C|淡色嘅；蒼白|The walls are pale yellow.|牆係淡黃色嘅。', 'golden|N|金色嘅|Golden light came through the window.|金色嘅光由窗外照入嚟。', 'transparent|C|透明嘅|The curtain is almost transparent.|嗰塊窗簾差唔多係透明嘅。', 'glow|V|發光|The lamps glow at night.|嗰啲燈夜晚會發光。', 'reflect|V|反映；反射|The water reflects the sky.|水面映住天空。'] },
      { n: '設計同建築', w: ['architect|S|建築師|The architect drew it on a napkin.|建築師將佢畫喺餐巾上。', 'architecture|O|建築（風格）|I love the architecture of old stations.|我鍾意舊車站嘅建築。', 'logo|S|標誌|The logo is a red bird.|標誌係一隻紅色嘅雀。', 'layout|O|佈局|We changed the layout of the shop.|我哋改咗舖頭嘅佈局。', 'curve|S|曲線|The roof has a gentle curve.|屋頂有一條柔和嘅曲線。', 'texture|O|質感|The wall has a rough texture.|嗰面牆嘅質感好粗糙。', 'decorate|V|裝飾|They decorated the hall with flowers.|佢哋用花裝飾禮堂。', 'imaginative|C|有想像力嘅|Her drawings are imaginative.|佢嘅畫好有想像力。'] }
    ]
  });
})(window.ENG_ROUTE);
/* 第 57–58 站：課本、選舉 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.labels[n] = m.lb; R.charts[n] = m.ch; R.sures[n] = m.su; };

  /* ═════ 第 57 站 課本 ═════ */
  S(57, {
    st: { n: '課本', can: '睇得明教科書、課堂筆記同教授嘅評語；學術字唔認識，都可以靠定義同圖跟得上。', st: [61], art: 's57',
      more: ['讀一句，喺火山圖上搵到嗰個部分', '記憶曲線、成績圖，睇圖就明', '科學家講嘢，有幾肯定'] },
    tr: { n: '睇唔到嘅嘢', idea: '-hood、-ship、-dom、-th、-ity 呢啲字尾，會將一個字變成睇唔到、摸唔到嘅嘢：child 係細路，childhood 係童年。先睇前面嘅字，再想「嗰段日子、嗰種關係、嗰個程度」。',
      ex: ['We met at school, and our *friendship* has lasted for forty years.', 'friend（朋友）加 ship：睇唔到嘅，係友情。', 'has lasted for forty years'],
      l: [
        { n: '-hood、-ship、-dom', s: [
          ['I spent my *childhood* on a farm and moved to the city at twelve.', '我嘅童年喺農場度過，十二歲先搬去城市。', ['童年', '細路嘅房', '退休生活'], 'moved to the city at twelve', 'child（細路）＋ hood：做細路嘅嗰段日子。'],
          ['The two shops ended their *partnership* and now compete with each other.', '兩間舖頭結束咗合作關係，而家互相競爭。', ['合作關係', '一艘大船', '週年慶'], 'now compete with each other', 'partner（拍檔）＋ ship：做拍檔嘅關係。'],
          ['She took over the *leadership* of the team when the captain left.', '隊長離開後，佢接手帶領呢隊人。', ['帶領嘅位置', '球衣', '更衣室'], 'when the captain left', 'leader（領袖）＋ ship：做領袖嘅位置。'],
          ['He went home out of *boredom*, because nothing had happened all day.', '成日冇嘢發生，佢悶到返咗屋企。', ['沉悶', '開心', '頭痛'], 'nothing had happened all day', 'bored（悶）＋ dom：悶嘅感覺。'],
          ['My grandmother shared a piece of *wisdom*: "Never argue when you are hungry."', '祖母送我一句智慧：「餓嗰陣唔好嗌交。」', ['智慧', '蛋糕', '傢俬'], 'Never argue when you are hungry', 'wise（有智慧）＋ dom：睇唔到嘅智慧。'],
          ['The young king ruled a small *kingdom* of three valleys.', '後生嘅國王統治一個有三個山谷嘅細王國。', ['王國', '家庭', '船隊'], 'The young king ruled', 'king（國王）＋ dom：國王管嘅地方。']] },
        { n: '-th 同 -ity', s: [
          ['Check the *depth* of the pool before you jump in.', '跳入泳池之前，先睇吓有幾深。', ['深度', '顏色', '價錢'], 'before you jump in', 'deep（深）變 depth：有幾深。'],
          ['We sat by the fire and enjoyed the *warmth*.', '我哋坐喺火爐旁，享受嗰份暖。', ['暖', '音樂', '靜'], 'by the fire', 'warm（暖）加 th：暖嘅感覺。'],
          ['Measure the *width* of the door, or the sofa will not go through.', '先量一量門有多闊，如果唔係沙發過唔到。', ['闊度', '重量', '年齡'], 'will not go through', 'wide（闊）變 width：有多闊。'],
          ['Thanks to the *clarity* of her notes, every word was easy to read.', '佢嘅筆記好清楚，每個字都容易睇。', ['清楚', '長度', '香味'], 'easy to read', 'clear（清楚）變 clarity：清楚嘅程度。'],
          ['In July the *humidity* is so high that towels never dry.', '七月濕度好高，毛巾永遠唔乾。', ['濕度', '山丘', '工資'], 'towels never dry', 'humid（潮濕）加 ity：有多濕。'],
          ['The *popularity* of the song surprised him: millions had played it.', '嗰首歌受歡迎得令佢驚訝，有幾百萬人聽過。', ['受歡迎程度', '長度', '語言'], 'millions had played it', 'popular（受歡迎）加 ity：有多受歡迎。']] }] },
    tx: [
      { k: 'text', t: '課本：火山', from: 'EARTH SCIENCE', ch: 'Unit 6', head: 'Inside a Volcano', fig: 'volc', cap: 'Figure 6.1  A volcano, cut in half', key: ['magma', 'hot, liquid rock under the ground'], heads: ['How it works', 'Quiet ones and loud ones'], b: `
S A volcano|V is|C an opening in the Earth's *crust*.=火山係地殼上嘅一個開口。
A Deep below it|V is|S a *chamber* full of magma.=佢嘅深處有一個充滿岩漿嘅空間。
M When the pressure becomes too great,|S the magma|V is forced|A up a pipe|D called the vent.=壓力太大時，岩漿就被逼沿住一條叫「火山道」嘅管子向上走。
M Once it reaches the surface,|S it|V is known as|C lava.=一到地面，佢就叫做熔岩。
S Each eruption|V adds|O a new *layer* of ash and rock,|- so|S the mountain|V grows.=每次爆發都會加上一層新嘅灰同石，所以山會越嚟越高。

S Not every volcano|V erupts|M with a bang.=唔係每座火山爆發時都轟然巨響。
S Some|V leak|O lava|M quietly|M for years.=有啲多年嚟只靜靜滲出熔岩。
- Check yourself:|C what|V is|S the difference between magma and lava?=考考自己：岩漿同熔岩有乜嘢分別？`,
        w: [['crust', 8, ['最出面嘅硬殼', '最深處', '大海'], 'an opening in the', 'crust 平時係麪包皮。地球出面都有一層硬皮。'], ['chamber', 5, ['大空間', '一個人', '石頭'], 'full of magma', '可以「裝滿」岩漿：係一個空間。'], ['layer', 28, ['一層', '一個洞', '一種動物'], 'Each eruption adds a new', '每次加少少，一次疊一次：就係一層。']],
        q: [['呢頁想解釋乜嘢？', '火山入面係點樣嘅', '點樣爬火山', '石頭嘅價錢', 0], ['岩漿到咗地面，叫乜嘢？', 'lava', 'vent', 'ash', 3], ['火山點解越嚟越高？', '每次爆發加一層灰同石', '地面一直升高', '樹越種越多', 4]] },
      { k: 'talk', t: '摺斷咗嘅飲管', av: 'staff', pic: 'flask question', vo: 'fm', b: `
A>- Right, everyone.|- Why|V does|S a straw|V look|C broken|A in water?=好，各位。點解飲管放喺水入面，睇嚟好似斷咗？
B>M Because|S it|V 's|C cheap?=因為佢平？
A>- *Nice try*.|S Light|V *bends*|M when it goes from air into water.=估得好，不過唔啱。光由空氣入去水，就會彎。
B>- So|S the straw|V is|C fine,|- and|S my eyes|V are|C wrong?=咁飲管冇事，係我嘅眼錯咗？
A>S Your eyes|V *assume*|N light travels in straight lines.=你嘅眼以為光永遠走直線。
B>V Does|S that|V happen|M with glass too?=玻璃都會咁樣嗎？
A>- It does.|S That|V 's|C how your glasses work.=會，你嘅眼鏡就係咁樣運作。
B>- Wait.|V Is|S this|V going to be|A in the exam?=等等，呢個考試會考嗎？
A>S Everything I say twice|V is|A in the exam.=我講過兩次嘅，全部會考。
A>S Light|V bends.=光會彎。`,
        w: [['Nice try', 10, ['估錯咗，但肯試', '答啱咗', '好好食'], 'Because it\'s cheap', '聽語氣：答案唔啱，老師客氣地講「試得好」。'], ['bends', 22, ['彎', '變熱', '變黑'], 'a straw look broken in water', '飲管睇嚟斷咗，係因為光彎咗。'], ['assume', 30, ['以為', '懷疑', '唔記得'], 'light travels in straight lines', '代「以為」返去：眼以為光走直線，通。']],
        q: [['佢哋喺傾乜嘢？', '光喺水入面會彎', '飲管嘅價錢', '買眼鏡', 0], ['眼點解會睇錯？', '以為光走直線', '太攰', '水太污糟', 4], ['老師最後點解再講一次？', '暗示考試會考', '唔記得講過咗', '有人聽唔到', 8]] },
      { k: 'abs', t: '重睇，定係考自己？', from: 'STUDY NOTES: MEMORY', head: 'Read Again, or Test Yourself?', heads: ['Question', 'Method', 'Results', 'What it means'], pic: 'book question', b: `
S Which|V helps|O you|V remember|O more:|- reading again, or testing yourself?=邊樣令你記得更多：重睇一次，定係考考自己？

M In 2006,|S two *psychologists* in the United States|V gave|I students|O a short text.=2006 年，美國兩位心理學家俾學生一篇短文。
S One group|V read|O it|M again and again.=一組不斷重睇。
S The other|V read|O it|M once,|- then|V wrote down|O all they could remember,|M three times.=另一組淨係睇一次，跟住將記得嘅全部寫低嚟，寫三次。

M Five minutes later,|S the readers|V were|C slightly *ahead*.=五分鐘後，重睇嘅一組稍微領先。
M A week later,|S the picture|V had *reversed*.=一星期後，情況倒轉咗。
S The testers|V remembered|O about 60 per cent,|- and|S the readers|O only 40.=考自己嘅一組記得大約六成，重睇嘅一組得四成。

S Reading again|V feels|C easy,|- so|S we|V think|N we know it.=重睇感覺容易，所以我哋以為自己記住咗。
S Pulling an idea out of your own head|V is|C harder,|- and|S that|V is|C why it works.=由自己腦入面將嘢掘出嚟比較難，正因為難，先有效。`,
        w: [['psychologists', 53, ['心理學家', '心臟科醫生', '記者'], 'gave students a short text', 'psycho（心理）＋ ologist（專家）。'], ['ahead', 2, ['領先', '落後', '擔高頭'], 'Five minutes later', 'a ＋ head（頭）：行喺前頭。'], ['reversed', 45, ['倒轉咗', '一樣', '更加清楚咗'], 'The testers remembered about 60 per cent, and the readers only 40', 're（返去）＋ verse（轉）：本來領先嘅，而家落後。']],
        q: [['呢個研究想知乜嘢？', '邊種溫習方法記得久', '邊個寫字快', '幾多人鍾意睇書', 0], ['一星期後，邊一組記得多？', '考自己嘅一組', '重睇嘅一組', '一樣多', 6], ['點解考自己有效？', '要用力由腦入面掘出嚟', '比較舒服', '有獎品', 8]] },
      { k: 'mail', t: '教授嘅評語', from: 'Dr Lena Osei', sub: 'Your essay on cities', b: `
- Dear Marcus,=Marcus：
- Thank you|M for your essay.|S I|V enjoyed|O it,|- and|S the opening|V is|C excellent.=多謝你嘅文章。我睇得好享受，開頭寫得非常好。
S Your main *argument*,|D that cities should plant more trees,|V is|C clear.=你嘅主要論點好清楚：城市應該多種樹。

- However,|S it|V needs|O stronger *evidence*.=不過，需要更加有力嘅證據。
S One photo of your own street|V is not|C enough.=一張你屋企街道嘅相並唔夠。
S You|V also write|N "everyone knows"|M three times.=你仲寫咗三次「人人都知」。
M If everyone knows it,|V tell|I the reader|N how we know.=如果人人都知，就話俾讀者，我哋係點樣知嘅。

V Look at|O the two studies I have *attached*,|- and|V add|O a paragraph on cost.=睇吓我附上嘅兩份研究，再加一段傾成本。
S The final version|V is due|M on 20 May.=最後版本五月二十日要交。
S You|V are|C closer|M than you think.=你比自己想像中更加接近成功。
- Dr Osei=Osei 博士`,
        w: [['argument', 8, ['論點', '嗌交', '題目'], 'that cities should plant more trees', 'argument 平時係嗌交。文章入面係「你想說服人嘅睇法」。'], ['evidence', 5, ['證據', '決心', '標題'], 'One photo of your own street is not enough', '後面講一張相唔夠：要嘅係證據。'], ['attached', 7, ['附上嘅', '刪去嘅', '借走嘅'], 'Look at the two studies', '電郵入面叫人睇嘅嘢：附件。']],
        q: [['教授覺得文章點樣？', '唔錯，但係證據唔夠', '完全唔行', '完美', 3], ['「人人都知」有乜嘢問題？', '冇講出證據', '太短', '串錯咗字', 6], ['Marcus 下一步要做乜嘢？', '睇研究，加一段傾成本', '重新揀題', '多拍照片', 7]] },
      { k: 'text', t: '課本：睇唔到嘅成本', from: 'FIRST STEPS IN ECONOMICS', ch: 'Unit 2', head: 'The Cost You Cannot See', fig: 'roads', cap: 'Figure 2.3  One evening, two roads', key: ['value', 'how much something is worth to you'], heads: ['A free concert?', 'Every yes is a no'], b: `
S A free concert|V is not|C always free.=免費嘅音樂會，唔一定真係免費。
M If you could work that evening and earn $80,|S the concert|V costs|I you|O $80.=如果嗰晚你可以返工賺八十元，嗰場音樂會就用咗你八十元。
S *Economists*|V call|O this|C the *opportunity cost*.=經濟學家將佢叫做「機會成本」。
S It|V is|C the value of the best thing you give up.=佢係你放棄咗嘅嘢之中，最好嗰一樣嘅價值。

S The idea|V *applies to*|O time as well as money.=呢個概念唔止用喺金錢，都用喺時間。
S An hour on your phone|V is|C an hour you did not sleep, cook or call your mother.=睇一個鐘手機，就少咗一個鐘瞓覺、煮飯或者打電話俾媽媽。
S That|V does not mean|N you should never rest.=呢樣唔係話你永遠唔應該休息。
S It|V means|N every "yes" is also a quiet "no".=意思係：每講一次「好」，都靜靜地講咗一次「唔」。`,
        w: [['Economists', 48, ['經濟學家', '慳錢嘅人', '音樂家'], 'call this', 'economy（經濟）＋ ist（人）：研究經濟嘅人。'], ['opportunity cost', 5, ['揀咗一樣而放棄嘅', '入場費', '搵工作嘅費用'], 'the value of the best thing you give up', '下一句就係解釋：你放棄咗嘅嗰樣嘢。'], ['applies to', 8, ['適用喺', '申請', '反對'], 'time as well as money', 'apply 平時係申請。apply to 一件事，就係用得住。']],
        q: [['音樂會點解唔算免費？', '去咗就賺唔到八十元', '要買飲品', '之後先收錢', 1], ['機會成本係乜嘢？', '放棄咗嘅最好嗰樣', '借錢嘅利息', '車費', 3], ['作者想讀者記住乜嘢？', '揀咗一樣，就放棄另一樣', '唔好休息', '唔好睇手機', 7]] }
    ],
    lb: { t: '睇圖認火山', tip: ['課本嘅圖，先睇上下左右', 'deep under、at the top、down the side：課本最愛用位置字。跟住佢，手指就落咗喺啱嘅地方。'], pic: 'volc', s: [
      ['Hot rock waits in the *magma chamber*, a huge space deep under the ground.', '熱石喺岩漿庫入面等緊，嗰個係地底深處一個巨大空間。', '岩漿庫', 'deep under the ground：往最底搵。'],
      ['The *vent* is a narrow pipe that leads up to the top.', '火山道係一條窄管，一直通到頂。', '火山道', '由下通到上嘅一條窄管。'],
      ['The *crater* at the top is shaped like a bowl.', '山頂嘅火山口，形狀好似一隻碗。', '火山口', 'at the top，又好似一隻碗。'],
      ['*Lava* runs down the side like a slow red river.', '熔岩沿山坡流落嚟，好似一條慢慢行嘅紅色河流。', '熔岩', 'down the side：沿山坡往下流嘅。'],
      ['A cloud of *ash* rises high into the sky.', '一團火山灰升到高空。', '火山灰', '升上天空、好似雲一樣嘅灰。'],
      ['You can count the *layers* of old rock, one on top of another.', '你可以數一數嗰啲舊岩層，一層疊住一層。', '岩層', 'one on top of another：一層疊一層。']] },
    ch: { t: '成績同記憶', tip: ['點同線，都喺講關係', '一點一點嘅圖，睇佢哋排成乜嘢形狀：斜上係一齊升，斜下係一升一跌，散開就係冇關係。'], s: [
      ['We forget *quickly at first*, then more slowly.', '我哋初初好快就唔記得，之後慢落嚟。', ['l:9,5,3.4,2.8,2.5', 'l:9,8.8,8.2,6,2', 'l:9,7.4,5.8,4.2,2.6', 'l:2,5,7,8,8.6'], 'at first 係初初：開頭跌得最急，後來變平。'],
      ['The more they slept, *the better they scored*.', '瞓得越多，分數越高。', ['s:+', 's:-', 's:0', 's:^'], 'the more … the better：兩樣一齊升。'],
      ['There is *no link* between height and marks.', '身高同分數冇關係。', ['s:0', 's:+', 's:-', 's:^'], 'link 係連結：冇連結，點就散開。'],
      ['Most students scored *in the middle*.', '大部分學生嘅分數喺中間。', ['b:1,4,9,4,1', 'b:9,4,1,4,9', 'b:1,2,4,6,9', 'b:5,5,5,5,5'], '中間嘅棒最高，兩邊好矮。'],
      ['The two groups started level, but *the gap widened*.', '兩組起點一樣，差距卻越嚟越大。', ['l:4,5,6.4,8,9.4;4,3.7,3.4,3.2,3', 'l:9,7.6,6.4,5.4,5;1.6,3,4.2,4.8,5', 'l:4,5,6,7,8;2.4,3.4,4.4,5.4,6.4', 'l:8.4,6.8,5.2,3.6,2;2,3.6,5.2,6.8,8.4'], 'gap 係距離，widen 係變闊：兩條線分開。'],
      ['*Three quarters* of the class passed.', '全班四分之三合格。', ['p:75', 'p:25', 'p:50', 'p:33'], '一個圓分四份，攞三份。']] },
    su: { t: '恐龍點解消失？', head: 'Why Did the Dinosaurs Die Out?', from: 'SCIENCE CLASS', pic: 'globe question', tip: ['科學家唔驚講「可能」', '好嘅科學家會分清楚：證明咗嘅、好可能嘅、只係估嘅。睇字，就知係邊一種。'], b: `
It is doubtful that one cause explains everything.=單單一個原因就可以解釋一切，唔太可能。
There is no doubt that a giant rock hit the Earth.=毫無疑問，有一嚿巨石撞過地球。
It appears that dust then blocked out the sun.=睇嚟之後塵埃遮住咗太陽。

A few dinosaurs may have lived a little longer.=有少數恐龍可能多活咗一段日子。
Today's birds are almost certainly their family.=今日嘅雀仔，差唔多肯定係佢哋嘅後代。
Humans cannot have met them: we came much later.=人類冇可能見過佢哋，我哋遲好多先出現。`,
      s: [[1, 'doubtful', 'doubtful 係令人懷疑：機會唔大。'], [4, 'no doubt', 'doubt 係懷疑：冇懷疑，就係一定。'], [3, 'It appears that', 'appear 係睇嚟：證據唔少，仲唔係百分之百。'], [2, 'may have', 'may have 係推測以前嘅事：可能。'], [3, 'almost certainly', 'almost 係差啲：九成多，仲未到一定。'], [0, 'cannot have', 'cannot have 係推測以前嘅事：冇可能。']] },
    wd: [
      { n: '課本常見字', w: ['theory|S|理論|The theory explains why ships float.|呢個理論解釋船點解會浮。', 'concept|S|概念|The concept is simple.|呢個概念好簡單。', 'definition|O|定義|Write down the definition.|將定義寫低嚟。', 'principle|S|原則；原理|The same principle works for planes.|同一個原理都適用喺飛機。', 'structure|O|結構|They studied the structure of the bridge.|佢哋研究嗰條橋嘅結構。', 'function|O|功能|Each part has its own function.|每個部分都有自己嘅功能。', 'feature|S|特點|The best feature is the price.|最大嘅特點係價錢。', 'formula|O|公式|Learn this formula by heart.|將呢條公式背熟。'] },
      { n: '大學', w: ['academic|N|學術嘅|This is an academic book.|呢個係一本學術書。', 'lecture|S|講課|The lecture starts at nine.|嗰節課九點開始。', 'lecturer|S|講師|Our lecturer speaks very fast.|我哋嘅講師講嘢好快。', 'essay|O|文章；論文|I have to write an essay on cities.|我要寫一篇傾城市嘅文章。', 'tutor|O|導師|Ask your tutor for help.|請你嘅導師幫手。', 'assignment|O|功課|He handed in the assignment late.|佢遲咗交功課。', 'scholarship|O|獎學金|She won a scholarship.|佢得到獎學金。', 'summary|O|摘要|Write a short summary.|寫一段簡短嘅摘要。'] },
      { n: '科學', w: ['chemical|O|化學品|Do not mix these chemicals.|唔好將呢啲化學品混合。', 'acid|S|酸|The acid burned a hole in the cloth.|嗰啲酸將布燒咗一個洞。', 'liquid|C|液體|At this heat, the metal is a liquid.|喺呢個溫度，金屬係液體。', 'oxygen|O|氧氣|Fire needs oxygen.|火需要氧氣。', 'gene|S|基因|A single gene decides the colour.|一個基因就決定咗顏色。', 'tissue|S|組織；紙巾|The tissue under the skin was healthy.|皮膚下面嘅組織好健康。', 'density|S|密度|The density of ice is lower than that of water.|冰嘅密度比水低。', 'evolve|V|進化；演變|Birds evolved from dinosaurs.|雀由恐龍進化而嚟。'] },
      { n: '分析用嘅字', w: ['similar|C|相似|The two results are similar.|兩個結果好相似。', 'specific|N|具體嘅；特定嘅|Give me a specific example.|俾我一個具體嘅例子。', 'individual|N|個別嘅|Each individual case is different.|每個個別情況都唔同。', 'additional|N|額外嘅|We need additional time.|我哋需要額外嘅時間。', 'generally|D|一般嚟講|Prices are generally lower in winter.|冬天嘅價錢一般較低。', 'relatively|D|相對地|The test was relatively easy.|嗰個測驗相對容易。', 'indicate|V|顯示|The results indicate a problem.|結果顯示有問題。', 'vary|V|各有唔同|Prices vary from shop to shop.|每間舖頭嘅價錢都唔同。'] }
    ]
  });

  /* ═════ 第 58 站 選舉 ═════ */
  S(58, {
    st: { n: '選舉', can: '睇得明候選人單張、辯論同民調新聞，分得出承諾、事實同攻擊。', st: [62], art: 's58',
      more: ['讀一句，喺票站入面搵到嗰樣嘢', '民調圖表，邊個領先一睇就知', '記者嘅預測，有幾肯定'] },
    tr: { n: '撐同反', idea: 'pro- 係支持，anti- 係反對，counter- 係反過嚟對俾。字尾 -ism 係一種諗法或者做法，-ist 係相信佢嘅人，-cracy 係由邊個嚟管。睇頭睇尾，就知企喺邊一邊。',
      ex: ['Thousands joined the *anti-war* march and called for peace.', 'anti 係反對：反對打仗。', 'called for peace'],
      l: [
        { n: '支持、反對、對俾', s: [
          ['The mayor is *pro-business* and wants lower taxes for shops.', '市長支持商界，想減舖頭嘅稅。', ['支持商界嘅', '反對商界嘅', '專業嘅'], 'wants lower taxes for shops', 'pro（支持）＋ business（生意）。'],
          ['The city began an *anti-smoking* campaign and took away the ashtrays.', '市政府開始反吸煙運動，將煙灰盅都攞走咗。', ['反對吸煙嘅', '鼓勵吸煙嘅', '賣煙嘅'], 'took away the ashtrays', 'anti（反對）＋ smoking（吸煙）。'],
          ['His argument was good, but she had a stronger *counter-argument*.', '佢嘅論點唔錯，不過佢嘅反駁更加有力。', ['反駁嘅理由', '櫃枱', '同意書'], 'but she had a stronger', 'counter（反過嚟）＋ argument（論點）。'],
          ['Turn the lid *anticlockwise* to open it, not to the right.', '將蓋逆時針轉就可以打開，唔係轉向右。', ['逆時針', '順時針', '用力地'], 'not to the right', 'anti（相反）＋ clockwise（跟時鐘走）。'],
          ['The army lost the hill but won it back in a *counterattack*.', '軍隊失去山頭，後來反攻奪返。', ['反攻', '慶祝會', '停火'], 'won it back', 'counter（反過嚟）＋ attack（攻擊）。'],
          ['Eating alone is not *antisocial*; sometimes people just need quiet.', '獨自食飯唔等於孤僻，有時人只想靜一靜。', ['唔愛同人嚟往', '好受歡迎', '好識講嘢'], 'Eating alone|need quiet', 'anti（反）＋ social（社交）。']] },
        { n: '諗法同制度', s: [
          ['There is no place for *racism* here: people of every colour are welcome.', '呢度容唔下種族歧視，乜嘢膚色嘅人都歡迎。', ['種族歧視', '賽跑', '種花'], 'people of every colour are welcome', 'race（種族）＋ ism（諗法）：睇唔起其他種族。'],
          ['Her *optimism* never fades: she always thinks tomorrow will be better.', '佢永遠樂觀，成日覺得聽日會更好。', ['樂觀', '健康', '記性'], 'tomorrow will be better', 'ism 係諗法：凡事向好嘅方面想。'],
          ['He is a *pacifist* and refuses to carry a gun.', '佢反對戰爭，唔肯攞槍。', ['反對戰爭嘅人', '住喺海邊嘅人', '獵人'], 'refuses to carry a gun', 'paci 係和平，ist 係人：主張和平嘅人。'],
          ['In a *democracy*, the people choose their leaders.', '喺民主制度入面，由人民揀出領袖。', ['民主制度', '軍隊', '大家族'], 'the people choose their leaders', 'demo（人民）＋ cracy（管治）：由人民作主。'],
          ['The *bureaucracy* is slow: one form needs six stamps from four offices.', '官僚制度好慢，一張表格要四個部門蓋六個印。', ['官僚制度', '郵局', '火車'], 'one form needs six stamps', 'bureau（辦公室）＋ cracy（管治）：由辦公室作主。'],
          ['*Feminism* asks for equal pay and equal rights for women.', '女權主義爭取女性有同等嘅工資同權利。', ['女權主義', '女裝', '女子運動會'], 'equal rights for women', 'femin（女性）＋ ism（主張）。']] }] },
    tx: [
      { k: 'vote', t: '候選人單張', from: 'CITY COUNCIL ELECTION', head: 'Nora Vance', slogan: 'Small Streets First', fa: 'f1', heads: ['Who I am', 'If elected', 'Ask him'], b: `
S I|V have run|O the bakery on Elm Street|M for nineteen years.=我喺榆樹街經營麪包舖頭十九年。
S I|V know|O our streets|M because I walk them at four every morning.=我熟悉我哋嘅街道，因為每日清早四點我都喺度行。

S I|V will fix|O every broken street light|M within 100 days.=我會喺一百天內，整返好每盞壞咗嘅街燈。
S I|V promise to keep|O both libraries|C open.=我承諾兩間圖書館都唔會閂門。
S I|V will *oppose*|O the new car park on the playground.=我會反對喺遊樂場上建停車場。

S My *opponent*|V has promised|O a stadium.|V Ask|I him|N who will pay.=我嘅對手承諾建體育館。問問佢，邊個嚟俾錢。
V Vote|M on Thursday 4 May.|S Every vote|V *counts*.=五月四日星期四投票，每一票都重要。`,
        w: [['oppose', 22, ['反對', '提供', '打開'], 'the new car park on the playground', '喺遊樂場上建停車場，佢唔會支持。'], ['opponent', 48, ['對手', '拍檔', '選民'], 'Ask him who will pay', 'oppose（反對）＋ ent（人）：企喺對面嘅人。'], ['counts', 8, ['有分量', '數數目', '停低'], 'Every vote', 'count 平時係數。一票「算數」，就係有分量、重要。']],
        q: [['Nora 想讀者做乜嘢？', '星期四投票俾佢', '買麪包', '捐錢', 6], ['佢反對乜嘢？', '喺遊樂場建停車場', '圖書館', '街燈', 4], ['佢點樣批評對手？', '冇講清楚邊個俾錢', '唔會做麪包', '太後生', 5]] },
      { k: 'talk', t: '電視辯論', av: 'staff', pic: 'mic vote', vo: 'fm', b: `
A>- Mr Dray,|S you|V promised|O a stadium.|S Who|V pays?=Dray 先生，你承諾建體育館。邊個俾錢？
B>S That|V is|C a great question.=呢個係個好問題。
A>- And|S the answer?=咁答案呢？
B>S Sport|V brings|O families|A together.=運動令一家人行喺一齊。
A>- Lovely.|- But|S it|V costs|O forty million.=好動聽，不過佢要四千萬。
B>V Let|O me|V be|C clear:|S we|V will *look into*|O every option.=俾我話清楚：我哋會研究每個方案。
A>- So|S you|V don't know.=即係你唔知。
B>S I|V didn't say|O that.=我冇咁樣講。
A>V Will|S you|V *raise*|O taxes?|- Yes or no?=你會加稅嗎？會，定係唔會？
B>O What|S people|V want|V is|C hope.=大家想要嘅，係希望。
A>S I|V 'll *take that as a yes*.|- Thank you, Mr Dray.=我就當作「會」咗。多謝你，Dray 先生。`,
        w: [['look into', 7, ['研究', '望入去', '拒絕'], 'every option', '成塊睇：look into 係查一查、研究。'], ['raise', 8, ['加', '養大', '舉起'], 'costs forty million', 'raise 係令佢升高。後面係 taxes：加稅。'], ['take that as a yes', 10, ['當作你話「會」', '攞走一張票', '請你點頭'], 'Yes or no', '佢一直唔答，主持人就自己下結論。']],
        q: [['主持人想知乜嘢？', '建體育館邊個俾錢', '佢鍾意乜嘢運動', '佢屋企人好嗎', 0], ['候選人點樣答？', '一直避開問題', '講得好清楚', '即刻認錯', 5], ['主持人最後點樣想？', '佢會加稅', '佢唔會加稅', '佢會贏', 10]] },
      { k: 'news', t: '民調：難分高下', head: 'Too Close to Call', pic: 'graph vote', b: `
M With three days to go,|S the race for mayor|V is|C *too close to call*.=仲有三日，市長之爭難分高下。
S A new poll of 1,200 people|V puts|O Nora Vance|A on 44 per cent|- and|O Paul Dray|A on 43.=一個訪問咗一千二百人嘅新民調顯示，Nora Vance 有四成四，Paul Dray 有四成三。
S One voter in eight|V is still|C *undecided*.=每八個選民，就有一個仲未決定。
S Polls like this|V can be|C wrong|M by three points either way.=呢類民調嘅誤差，上下可達三個百分點。

S Dray|V was|C far ahead|M in March,|- but|S his *lead*|V shrank|M after last week's debate.=Dray 三月時遙遙領先，但係上星期嘅辯論之後，佢嘅優勢縮細咗。
S Older people|V are|C more likely to vote,|- so|S both sides|V spent|O Sunday|A in tea rooms.=年長嘅人較多會去投票，所以兩邊星期日都喺茶室入面拉票。

S "I|V never read|O polls,"|V said|S Vance,|V holding|O one.=「我從來唔睇民調。」Vance 講，手上正攞住一份。`,
        w: [['too close to call', 7, ['難分高下', '住得太近', '打唔通電話'], 'on 44 per cent and Paul Dray on 43', '44 對 43：接近得講唔出邊個會贏。'], ['undecided', 45, ['仲未決定嘅', '已經投票嘅', '唔准投票嘅'], 'One voter in eight is still', 'un（唔）＋ decided（決定咗）。'], ['lead', 8, ['領先嘅距離', '狗帶', '帶路嘅人'], 'was far ahead', 'lead 平時係帶領。his lead，就係佢領先咗幾多。']],
        q: [['選情點樣？', '兩人非常接近', 'Dray 一定贏', '冇人參選', 0], ['Dray 嘅優勢點解縮細？', '上星期嘅辯論', '佢病咗', '茶室閂咗門', 4], ['最後一句暗示乜嘢？', '佢其實好着緊民調', '佢唔識字', '佢想退選', 6]] },
      { k: 'step', t: '點樣投票', from: 'CITY ELECTION OFFICE', head: 'How to Vote', cells: [['OPEN', '7 AM – 10 PM'], ['BRING', 'PHOTO ID']], pic: 'vote list', b: `
S You|V need|O an ID card with a photo.|S A copy|V is not|C enough.=你需要有照片嘅身分證明，影印本唔得。

V Give|O your name|A at the desk.|S You|V will be *handed*|O one ballot paper.=喺櫃枱報上名字，職員會俾你一張選票。
V Take|O it|A to an empty booth.|S Nobody|V may go|A in|M with you.=攞去吉嘅投票間，任何人都唔可以跟你入去。
V Put|O one cross|A next to one name.|S A paper with two crosses|V is|C *invalid*.=喺一個名字隔籬畫一個交叉。畫咗兩個交叉嘅選票無效。
V Fold|O it|- and|V drop|O it|A in the box.=摺好，放入票箱。

M If you *spoil* your paper by mistake,|V ask for|O a new one.=如果唔小心整壞咗選票，可以要求一張新嘅。
S Photos|V are not allowed|A inside.|S Dogs|V may wait|A by the door.=入面唔准拍照。狗可以喺門口等。`,
        w: [['handed', 35, ['遞俾', '用手做嘅', '舉手'], 'Give your name at the desk', 'hand 係手。做動作，就係用手遞俾你。'], ['invalid', 45, ['無效嘅', '病嘅', '好值錢嘅'], 'two crosses', 'in（唔）＋ valid（有效）：唔算數。'], ['spoil', 8, ['整壞', '寵壞', '變酸'], 'ask for a new one', '要一張新嘅，因為舊嘅整壞咗。']],
        q: [['呢張通知教你乜嘢？', '點樣投票', '點樣參選', '點樣養狗', 4], ['選票上可以畫幾個交叉？', '一個', '兩個', '冇限制', 3], ['畫錯咗點樣做？', '要一張新嘅', '擦咗再寫', '帶返屋企', 5]] },
      { k: 'feat', t: '270 米長嘅信', from: 'THE SLOW MAGAZINE', head: 'The Letter That Was 270 Metres Long', sub: 'How the women of New Zealand asked, and asked again.', by: 'Tessa Quill', pic: 'scroll', pull: 'Both had failed. So they collected more names.', b: `
M In early 1893,|S there|V was|C no country where all women could vote.=1893 年初，世界上冇一個國家，所有女性都可以投票。
S Kate Sheppard, who lived in Christchurch, New Zealand,|V thought|N this was *absurd*.=住喺紐西蘭基督城嘅 Kate Sheppard，覺得呢樣好荒謬。
S She|V wrote|O letters,|V held|O meetings|- and|V rode|O a bicycle,|- which|V shocked|O some people|M even more.=佢寫信、開會，仲踩單車，有啲人覺得後者更加令人震驚。

S Her group|V had already sent|O two *petitions*|A to parliament.|S Both|V had failed.=佢嘅團體已經向國會交過兩份請願書，兩次都失敗咗。
- So|S they|V collected|O more names,|A from one end of the country to the other.=於是佢哋由國家一端到另一端，收集更多簽名。
S Nearly 32,000|V signed.|S The sheets|V were *glued*|A together|A into one roll|D more than 270 metres long.=差唔多三萬二千人簽咗名。一張張紙黏成一卷，長二百七十多米。

A In parliament,|S part of it|V was unrolled,|- and|S it|V reached|A from one end of the room to the other.=喺國會入面，職員將其中一段展開，由議事廳一端伸到另一端。
M On 19 September 1893,|S the law|V changed.|M Ten weeks later,|S the women of New Zealand|V voted.=1893 年 9 月 19 日，法律改咗。十個星期後，紐西蘭嘅女性投咗票。
M Today|S Sheppard's face|V is|A on the ten-dollar note.=今日，Sheppard 嘅樣印喺十元紙幣上。`,
        w: [['absurd', 10, ['荒謬', '靚', '公平'], 'no country where all women could vote', '佢後來一直爭取：佢覺得咁樣完全唔合理。'], ['petitions', 32, ['請願書', '寵物', '獎牌'], 'to parliament', '交俾國會、上面有好多簽名嘅：請願書。'], ['glued', 32, ['黏起嚟', '撕開', '收埋起嚟'], 'together into one roll', 'glue 係膠水：一張張黏成一卷。']],
        q: [['呢篇文章話乜嘢？', '女性點樣爭取到投票權', '點樣造膠水', '單車比賽', 0], ['嗰卷紙係乜嘢？', '差唔多三萬二千人嘅簽名', '一幅地圖', '國會嘅地毯', 5], ['交咗之後，結果點樣？', '法律改咗，女性可以投票', '第三次又失敗', '冇人理會', 7]] }
    ],
    lb: { t: '睇圖認票站', tip: ['句子講佢有乜嘢用', 'locked、has a curtain、behind a desk：諗吓每樣嘢點解要咁樣，就估到佢係乜嘢。'], pic: 'poll', s: [
      ['Drop your paper into the *ballot box*, which is locked.', '將選票放入上咗鎖嘅票箱。', '票箱', '上咗鎖、有一條縫可以放入去嘅箱。'],
      ['The *booth* has a curtain, so nobody can see your choice.', '投票間有布簾，冇人睇到你揀邊個。', '投票間', '有布簾遮住嘅細間。'],
      ['People stand in the *queue* and wait for their turn.', '大家排隊，等緊輪到自己。', '隊伍', '一個跟一個喺度等。'],
      ['The *official* sits behind a desk and checks your name.', '職員坐喺枱後面，核對你嘅名字。', '職員', '坐喺桌後，負責核對嘅人。'],
      ['The *banner* over the door tells you that you are in the right place.', '門上嘅橫額話俾你知，你冇行錯地方。', '橫額', 'over the door：往門上面搵。'],
      ['She has just marked her *ballot paper* and is about to fold it.', '佢啱啱喺選票上畫好，準備將佢摺起嚟。', '選票', '攞喺手入面、可以摺嘅嗰張紙。']] },
    ch: { t: '民調點樣睇', tip: ['選舉好似賽馬', 'neck and neck 係並排，landslide 係一面倒，slip 係輕輕滑下。畫面諗出嚟，圖就揀啱喇。'], s: [
      ['The two parties are *neck and neck*.', '兩個政黨非常接近。', ['b:9,8.8/A,B', 'b:9,3/A,B', 'b:2.6,9/A,B', 'b:4.5,9/A,B'], '賽馬時兩隻馬嘅頸並排：難分高下。'],
      ['She won *by a landslide*.', '佢大勝。', ['b:9,1.8/She,He', 'b:5.6,5.2/She,He', 'b:1.8,9/She,He', 'b:7.4,6.4/She,He'], 'landslide 係山泥傾瀉：一面倒。'],
      ['His support has *slipped a little* since June.', '六月以嚟，佢嘅支持度輕微下跌。', ['l:6.4,6.1,5.8,5.5/Jun,Sep', 'l:9,6,3,1/Jun,Sep', 'l:5.4,5.7,6,6.4/Jun,Sep', 'l:3,8.6,2.4,8/Jun,Sep'], 'slip 係滑一滑：只跌咗少少。'],
      ['*One voter in five* is undecided.', '五個選民，有一個未決定。', ['p:20', 'p:50', 'p:80', 'p:5'], '五份攞一份：兩成。'],
      ['Turnout *hit a record low* this year.', '今年嘅投票率創新低。', ['l:7,6.4,7.2,6,2', 'l:7,2,6.4,7.2,8', 'l:3,3.4,4,4.2,9', 'l:6,6,6,6,6'], 'record 係紀錄：最後少少，比以前每一年都低。'],
      ['The River Party came *a distant third*.', '河流黨排第三，而且落後好遠。', ['b:9,8,1.8/Hill,Lake,River', 'b:9,8,7.2/Hill,Lake,River', 'b:1.8,8,9/Hill,Lake,River', 'b:8,1.8,9/Hill,Lake,River'], 'distant 係遙遠：第三，仲差好遠。']] },
    su: { t: '選舉前一晚', head: 'What Will Happen Tomorrow?', from: 'THE EVENING POST', pic: 'vote moon', tip: ['預測，唔係結果', '記者寫預測時會小心揀字。睇清楚邊句係肯定，邊句只係估。'], b: `
The harbour could go either way.=海港區兩邊都有機會。
Vance will undoubtedly win the old town.=Vance 毫無疑問會贏得舊城區。
It is hard to see the River Party winning a seat.=好難想像河流黨會贏得一席。

Chances are that rain will keep some people at home.=大雨好可能會令一啲人留喺屋企。
Dray looks set to win the hills.=Dray 睇嚟會贏得山區。
There is no way the count will end before midnight.=點票絕冇可能喺午夜之前完成。`,
      s: [[2, 'either way', 'either way 係兩邊都可以：可能。'], [4, 'undoubtedly', 'un（冇）＋ doubt（懷疑）：一定。'], [1, 'hard to see', '好難睇到嗰個畫面：機會好細。'], [3, 'Chances are', 'chances are 係「機會喺呢邊」：好可能。'], [3, 'looks set to', 'set 係準備好：睇嚟會咁樣。'], [0, 'no way', '冇路可走：絕冇可能。']] },
    wd: [
      { n: '投票', w: ['campaign|S|競選；運動|The campaign lasted six weeks.|競選活動長達六星期。', 'poll|S|民調；投票|The latest poll is a surprise.|最新民調令人意外。', 'ballot|S|選票；投票|The ballots were counted by hand.|選票係用人手點算嘅。', 'voter|S|選民|Voters queued in the rain.|選民喺雨中排隊。', 'turnout|S|投票率；出席人數|Turnout was higher than expected.|投票率比預期高。', 'supporter|S|支持者|His supporters waved flags.|佢嘅支持者揮動旗幟。', 'spokesman|S|發言人|A spokesman refused to comment.|發言人拒絕評論。', 'landslide|M|大勝；山泥傾瀉|She won by a landslide.|佢大勝。'] },
      { n: '政府', w: ['senator|S|參議員|The senator answered every letter.|嗰位參議員每封信都回覆。', 'governor|S|州長；總督|The governor signed the new law.|州長簽署咗新法例。', 'mayor|S|市長|The mayor opened the bridge.|市長為大橋揭幕。', 'constitution|S|憲法|The constitution protects this right.|憲法保障呢項權利。', 'republic|C|共和國|The country became a republic in 1960.|嗰個國家喺 1960 年變成共和國。', 'ministry|S|（政府）部|The ministry of health sent a warning.|衞生部發出警告。', 'embassy|O|大使館|Call the embassy if you lose your passport.|如果遺失護照，打電話俾大使館。', 'authority|O|權力；當局|The police have the authority to stop cars.|警察有權截停車輛。'] },
      { n: '立場', w: ['reform|O|改革|They want a reform of the tax system.|佢哋想改革稅制。', 'conservative|C|保守嘅|My father is quite conservative.|我爸爸頗為保守。', 'liberal|C|開明嘅；自由派|The school is liberal about clothes.|嗰所學校對衣着好開明。', 'opposition|S|反對（黨）|The opposition voted against it.|反對黨投咗反對票。', 'radical|N|激進嘅；徹底嘅|We need a radical change.|我哋需要徹底嘅改變。', 'neutral|C|中立|I am trying to stay neutral.|我盡量保持中立。', 'compromise|O|妥協|They reached a compromise.|佢哋達成咗妥協。', 'propose|V|提出；求婚|She proposed a new plan.|佢提出新計劃。'] },
      { n: '講嘢嘅動作', w: ['condemn|V|譴責|Leaders condemned the attack.|各國領袖譴責嗰次襲擊。', 'pledge|V|承諾|He pledged to build 5,000 homes.|佢承諾興建五千間屋。', 'threaten|V|威脅|They threatened to strike.|佢哋威脅要罷工。', 'assure|V|保證|He assured us that it was safe.|佢向我哋保證係安全嘅。', 'declare|V|宣布|He declared the park open.|佢宣布公園開放。', 'dismiss|V|唔理；解僱|The mayor dismissed the idea.|市長對嗰個主意唔屑一顧。', 'respond|V|回應|He did not respond to my question.|佢冇回應我嘅問題。', 'outline|V|概述|She outlined her plan.|佢概述咗佢嘅計劃。'] }
    ]
  });
})(window.ENG_ROUTE);
/* 第 59–60 站：氣候、太空 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.labels[n] = m.lb; R.charts[n] = m.ch; R.sures[n] = m.su; };

  /* ═════ 第 59 站 氣候 ═════ */
  S(59, {
    st: { n: '氣候', can: '睇得明天氣警告、環境報告同自然文章，分得出已經發生嘅事同將來嘅預測。', st: [63], art: 's59',
      more: ['讀一句，喺山谷圖上搵到嗰個部分', '氣溫同冰嘅圖表，睇趨勢', '預測天氣嘅人，有幾肯定'] },
    tr: { n: '變成', idea: '字尾 -en、-ify 同字頭 en- 都有「令佢變成…」嘅意思。攞走佢，淨返嘅就係結果：widen 係變 wide（闊），enrich 係變 rich（豐富）。',
      ex: ['They had to *widen* the road, because two buses could not pass.', 'wide（闊）加 en：令佢變闊。', 'two buses could not pass'],
      l: [
        { n: '-en：變得…', s: [
          ['The storm will *worsen* tonight, so stay indoors.', '風暴今晚會變得更加壞，留喺室內。', ['變壞', '停低', '變細'], 'so stay indoors', 'worse（更加壞）加 en：變得更加壞。'],
          ['Add a wall to *strengthen* the dam before the heavy rain comes.', '大雨嚟之前，加一道牆令水壩更加堅固。', ['令佢更加堅固', '令佢更加靚', '拆咗佢'], 'before the heavy rain comes', 'strength（力量）加 en：俾佢力量。'],
          ['The new tunnel will *shorten* the trip from an hour to ten minutes.', '新隧道會將車程由一個鐘縮短到十分鐘。', ['縮短', '延長', '取消'], 'from an hour to ten minutes', 'short（短）加 en：變短。'],
          ['Put the bread in water to *soften* it; it is as hard as a rock.', '將麪包放入水入面整軟，佢硬得好似石頭。', ['令佢變軟', '令佢變黑', '令佢變熱'], 'as hard as a rock', 'soft（軟）加 en：變軟。'],
          ['The jokes helped to *lighten* the mood after a sad day.', '唔開心咗一日，嗰啲笑話令氣氛輕鬆咗少少。', ['令佢輕鬆', '令佢更加沉重', '令佢靜'], 'The jokes|after a sad day', 'light（輕）加 en：變輕，心情都一樣。'],
          ['His face began to *redden* when everyone laughed at him.', '人人都笑佢，佢塊面開始變紅。', ['變紅', '變白', '變乾'], 'everyone laughed at him', 'red（紅）加 en：變紅。']] },
        { n: 'en- 同 -ify：令佢…', s: [
          ['Plastic in the sea can *endanger* turtles, which eat it by mistake.', '海入面嘅塑膠會危害海龜，佢哋會誤食。', ['危害', '保護', '餵飽'], 'eat it by mistake', 'en（令佢）＋ danger（危險）：令佢有危險。'],
          ['Tall trees *encircle* the lake, so you see green on every side.', '高大嘅樹圍住湖，四面見到嘅都係綠色。', ['圍住', '遮住', '倒入'], 'on every side', 'en ＋ circle（圓圈）：圍成一個圈。'],
          ['Old leaves *enrich* the soil, and the plants grow faster.', '舊葉令泥土更加肥沃，植物長得更加快。', ['令佢更加肥沃', '令佢更加乾', '將佢整污糟'], 'the plants grow faster', 'en ＋ rich（豐富）：令佢更加豐富。'],
          ['This machine can *purify* river water, so that people can drink it.', '呢部機器可以淨化河水，令人可以飲。', ['淨化', '加熱', '賣出'], 'so that people can drink it', 'pure（純淨）＋ ify：變純淨。'],
          ['Please *simplify* the report; nobody understands it.', '請將報告寫得簡單少少，冇人睇得明。', ['變簡單', '印出嚟', '加長'], 'nobody understands it', 'simple（簡單）＋ ify：變簡單。'],
          ['The speaker *amplified* her small voice, and the back row heard every word.', '喇叭將佢細細嘅聲放大，最後一排都聽到每個字。', ['放大', '錄下', '熄咗'], 'the back row heard every word', 'ample（充足）＋ ify：變大。']] }] },
    tx: [
      { k: 'clim', t: '小鎮氣候報告', from: 'FENWICK BAY', head: 'Climate Report: Our Town in 30 Years', cells: [['HOT DAYS', '4 → 11', 'a year'], ['SEA LEVEL', '+9 cm', 'since 1995'], ['SOLAR POWER', '1 in 3', 'homes']], pts: [4, 5, 5, 7, 8, 9, 11], cap: 'Hot days each year', heads: ['What has changed', 'What comes next'], b: `
M Since 1995,|S our summers|V have grown|C longer and hotter.=自 1995 年以嚟，我哋嘅夏天越嚟越長、越嚟越熱。
S The number of very hot days|V has nearly *tripled*.=酷熱嘅日子差唔多增加到三倍。
S The sea at the harbour|V is|O nine centimetres|C higher|- and|S the old fish market|V floods|M every winter.=海港嘅水位高咗九厘米，舊魚市場每年冬天都水浸。

M By 2050,|S we|V will probably have lost|O the lower beach.=到 2050 年，我哋好可能已經失去較低嘅沙灘。
S Some of this|V can no longer be *prevented*,|- but|S we|V can prepare.=有啲事已經阻止唔到，不過我哋可以做好準備。
S The town|V will plant|O 5,000 trees,|V raise|O the harbour wall|- and|V move|O the market|A *uphill*.=鎮入面會種五千棵樹，加高海堤，將市場搬去山上。`,
        w: [['tripled', 45, ['變成三倍', '變成一半', '踩單車'], 'very hot days|longer and hotter', 'tri 係三。圖卡寫 4 變 11：差唔多三倍。'], ['prevented', 7, ['阻止', '準備', '發明'], 'can no longer be', '後面用 but 轉彎：阻止唔到，但係可以準備。'], ['uphill', 2, ['往山上', '往海入面', '往城外'], 'move the market', 'up（上）＋ hill（山）：海水上升，所以搬高少少。']],
        q: [['呢份報告話乜嘢？', '小鎮嘅氣候變咗，要準備', '買太陽能板', '魚嘅價錢', 0], ['到 2050 年，邊度好可能會消失？', '較低嘅沙灘', '成個鎮', '海堤', 3], ['市場點解要搬？', '舊嘅地方成日水浸', '租金太貴', '冇客人', 5]] },
      { k: 'radio', t: '電台訪問：睇天嘅農夫', from: 'VALLEY FM', head: '94.6', pic: 'mic rain', vo: 'fg', b: `
A>- Walter,|S you|V have written|O the weather|A in a notebook|M every day|M since 1971.|- Why?=Walter，你由 1971 年起，每日都將天氣寫喺本子上。點解？
B>S My father|V told|I me|N to do it for a week.|S He|V never said|O stop.=爸爸叫我寫一個星期，佢冇講過可以停。
A>- And|O what|V do|S the notebooks|V show?=嗰啲本子講咗啲乜嘢？
B>S Spring|V comes|A *sixteen days earlier*|M now.|S The birds|V are|C confused.|- So|V am|S I.=而家春天早嚟咗十六天。雀仔好混亂，我都係。
A>V Has|S that|V changed|O the way you farm?=呢樣有冇改變你種田嘅方法？
B>- It has.|S I|V used to grow|O potatoes.|M Now|S I|V grow|O grapes.=有。我以前種薯仔，而家種葡萄。
A>- Grapes!|S That|V sounds|C like good news.=葡萄！聽起嚟係好消息。
B>S The wine|V is|C *lovely*.|S The *drought*|V isn't.=酒好好，旱災就唔好喇。
B>S I|V would give back|O every bottle|M for one wet July.=如果可以換返一個多雨嘅七月，我願意將每樽酒都還返去。`,
        w: [['sixteen days earlier', 7, ['早咗十六天', '遲咗十六天', '長達十六天'], 'The birds are confused', '春天提早嚟，雀仔仲未準備好。'], ['drought', 31, ['旱災', '水災', '葡萄病'], 'one wet July', '佢想要一個多雨嘅七月：即係而家太乾。'], ['lovely', 14, ['好好', '好貴', '好酸'], 'The wine is|isn\'t', '酒好好，旱災唔好：前後對比。']],
        q: [['Walter 每日做乜嘢？', '寫低天氣', '飲一樽酒', '數雀仔', 0], ['佢點解改種葡萄？', '天氣變暖咗', '薯仔太平', '爸爸叫佢', 3], ['佢最想要乜嘢？', '一個多雨嘅七月', '更多酒', '一本新本子', 8]] },
      { k: 'wiki', t: '會癒合嘅洞', from: 'OPEN PAGES', head: 'The Ozone Hole', sub: 'How the world fixed a hole in the sky', pic: 'ozone', box: [['Found', '1985'], ['Agreement', 'Montreal, 1987'], ['Countries', '198'], ['Healed by', 'about 2066']], heads: ['Discovery', 'Agreement', 'Recovery'], b: `
S The ozone layer|V is|C a thin *shield* of gas high above us.=臭氧層係高空中一層薄薄嘅氣體保護罩。
S It|V blocks|O most of the sun's harmful rays.=佢擋住太陽大部分有害嘅光線。
M In 1985,|S British scientists in Antarctica|V reported|N that a huge hole was opening in it.=1985 年，喺南極嘅英國科學家報告，臭氧層正出現一個大洞。

S The cause|V was|C a group of gases used in fridges and spray cans.=原因係雪櫃同噴霧罐入面用嘅一類氣體。
M In 1987,|S countries|V met|A in Montreal|- and|V agreed to|O *phase out* these gases.=1987 年，各國喺蒙特利爾開會，同意逐步淘汰呢啲氣體。
S Every country in the world|V later signed.=後來全世界每個國家都簽咗。

M Today,|S almost 99 per cent of those gases|V have gone.=今日，呢啲氣體差唔多百分之九十九已經唔再使用。
S Scientists|V expect|N the hole over Antarctica to *heal* by about 2066.=科學家預計，南極上空嘅洞大約到 2066 年會癒合。
S It|V is|C proof that the world can fix a problem when it acts together.=呢樣證明咗：全世界一齊行動，就可以解決問題。`,
        w: [['shield', 5, ['保護罩', '太陽', '飛機'], 'blocks most of the sun\'s harmful rays', '下一句講佢擋住有害嘅光：係保護我哋嘅嘢。'], ['phase out', 7, ['逐步淘汰', '大量生產', '拍照'], 'almost 99 per cent of those gases have gone', 'phase out 要成塊睇：一步一步停用。'], ['heal', 15, ['癒合', '變大', '搬走'], 'the world can fix a problem', '洞會補好，好似傷口癒合。']],
        q: [['呢篇文章嘅重點係乜嘢？', '世界合作，補返咗臭氧層', '南極好凍', '雪櫃壞咗', 8], ['嗰啲氣體由邊度嚟？', '雪櫃同噴霧罐', '火山', '車', 3], ['嗰個洞而家點樣？', '慢慢癒合', '越嚟越大', '已經完全消失', 7]] },
      { k: 'mail', t: '保育義工', from: 'Fenwick Wetlands', sub: 'Saturday: bring boots you do not love', b: `
- Dear volunteers,=各位義工：
- Thank you|M for signing up.=多謝你哋報名。
S We|V will be planting|O 300 young trees|A along the north bank|M this Saturday.=呢個星期六，我哋會喺北岸種三百棵細樹。
S Their *roots*|V will hold|O the soil|A in place|- and|V give|I the ducks|O somewhere to hide.=樹根會抓住泥土，都俾鴨子一個匿埋嘅地方。

- Please|V wear|O long sleeves:|S the mosquitoes|V will be *expecting*|O you.=請着長袖衫：蚊已經等緊你哋。
V Do not pick up|O any eggs,|M even if they look lost.=唔好拾起任何蛋，就算睇嚟好似俾遺棄。
S The mother|V is|M usually|A *nearby*,|V watching|O you.=媽媽通常就喺附近望住你。

M If the river is above the red mark,|S we|V will call|O it|M off.=如果河水高過紅線，活動就會取消。
S I|V will text|O everyone|M by seven.=我會喺七點前發短訊俾大家。
- See you in the mud,=泥地入面見。
- Hana=Hana`,
        w: [['roots', 5, ['樹根', '樹葉', '果子'], 'hold the soil in place', '抓住泥土嘅，係地下嗰部分：樹根。'], ['expecting', 10, ['等緊', '驚', '唔記得'], 'wear long sleeves', '講笑嘅語氣：蚊「恭候」你哋。'], ['nearby', 2, ['喺附近', '好遠', '喺水底'], 'watching you', 'near（近）＋ by（隔籬）：喺附近。']],
        q: [['星期六做乜嘢？', '喺河邊種樹', '捉鴨子', '清理垃圾', 2], ['見到蛋要點樣？', '唔好碰', '交俾 Hana', '放返水入面', 5], ['乜嘢情況會取消？', '河水太高', '下細雨', '太多蚊', 7]] },
      { k: 'live', t: '水災直播', from: 'RIVERSIDE NEWS', head: 'LIVE: River Alder Floods', heads: ['18:40', '16:15', '13:30', '09:05'], pic: 'rain home', b: `
S The rain|V has stopped,|- but|S the river|V is|A still two metres above its *banks*.=雨停咗，但係河水仍然高出河岸兩米。
S Everyone on Mill Lane|V has been *accounted for*.=磨坊巷所有人都已經確認平安。

S Firefighters|V have rescued|O eleven people, two cats and a very angry goose.=消防員救出十一個人、兩隻貓同一隻非常嬲嘅鵝。
S The school hall|V is|C open|M for anyone who needs a bed.=學校禮堂開放，俾需要牀位嘅人。

S The police|V are telling|I people near the bridge|N to leave now.=警方呼籲橋附近嘅人即刻離開。
V Do not try to drive|A through the water.=唔好嘗試揸車涉水。
S It|V may be|C deeper|M than it looks.=水可能比睇落深。

S A flood *warning*|V has been issued|M for the lower town.=下城區已經發出水災警告。
V Move|O your car|A to higher ground|- and|V charge|O your phone.=將車移到高處，同埋幫手機充電。`,
        w: [['banks', 8, ['河岸', '銀行', '雲'], 'the river is still two metres above', 'bank 平時係銀行。講河，就係河嘅兩岸。'], ['accounted for', 7, ['已經搵到、確認平安', '已經俾錢', '唔見咗'], 'Everyone on Mill Lane', '成塊睇：點過人數，一個都冇少。'], ['warning', 14, ['警告', '獎項', '地圖'], 'Move your car to higher ground', '叫人搬車、充電：係提醒危險。']],
        q: [['最新消息係乜嘢？', '雨停咗，不過河水仲高', '橋斷咗', '雨越下越大', 0], ['冇地方瞓嘅人可以去邊度？', '學校禮堂', '警署', '橋下', 3], ['點解唔好揸車過水？', '水可能好深', '會罰錢', '汽油會貴', 6]] }
    ],
    lb: { t: '睇圖認山谷', tip: ['睇佢攞乜嘢嚟做乜嘢', '用風、用陽光、將水擋住：每樣嘢都有工作，句子會講出嚟。'], pic: 'valley', s: [
      ['The *dam* is a high wall that holds back the river.', '水壩係一道高牆，將河水擋住。', '水壩', '擋住河水嘅一道牆。'],
      ['The *reservoir* behind it stores water for the whole town.', '佢後面嘅水塘，為全鎮儲水。', '水塘', 'reserve 係預留：預留水嘅地方。'],
      ['Each *wind turbine* has three long arms that turn in the wind.', '每座風力發電機都有三隻長臂，隨風轉動。', '風力發電機', '三隻長臂，俾風吹得轉。'],
      ['The *solar panels* lie on the roof and drink in the sunlight.', '太陽能板攤喺屋頂上，吸收陽光。', '太陽能板', 'solar 係太陽嘅，panel 係一嚿板。'],
      ['Tomatoes grow all winter in the *greenhouse*, which has glass walls.', '番茄成個冬天都喺玻璃牆嘅溫室入面生長。', '溫室', '玻璃屋，冬天都種得到嘢。'],
      ['The *coastline* is where the land meets the sea.', '海岸線就係陸地同大海相遇嘅地方。', '海岸線', 'coast（海岸）＋ line（線）。']] },
    ch: { t: '氣候圖表', tip: ['睇長遠，唔好淨係睇一格', 'trend 係長遠嘅方向。中間上上落落唔緊要，睇頭同尾。'], s: [
      ['Temperatures *go up and down, but the trend is upward*.', '氣溫有升有跌，不過長遠係上升。', ['l:2,4,3,5.4,4.4,7,6,8.6', 'l:8.6,6,7,4.4,5.4,3,4,2', 'l:4,7,4,7,4,7,4,7', 'l:5,5,5,5,5,5,5,5'], 'upward 係向上：上上落落，尾比頭高。'],
      ['Rainfall in June was *far below average*.', '六月嘅雨量遠低過平均。', ['b:2,8/June,Average', 'b:8,2/June,Average', 'b:7.2,8/June,Average', 'b:8,8/June,Average'], 'far below 係低好多：矮矮一條。'],
      ['Wind power *overtook* coal last year.', '風力發電舊年超越咗煤。', ['l:1,2.4,4.2,6,8;8,7.4,6.4,5.2,4/Wind,Coal', 'l:8,7.4,6.4,5.2,4;1,2.4,4.2,6,8/Wind,Coal', 'l:1,1.6,2.2,2.8,3.4;8,8,7.8,7.6,7.4/Wind,Coal', 'l:7,7.4,7.8,8.2,8.6;3,2.8,2.6,2.4,2.2/Wind,Coal'], '兩條線交叉，風力由下面行到上面。'],
      ['The ice is melting *faster and faster*.', '冰融化得越嚟越快。', ['l:9,8.8,8.2,6.6,3,0.8', 'l:9,5,3,2,1.4,1.1', 'l:9,7.4,5.8,4.2,2.6,1', 'l:1,1.4,2.2,4,7,9'], '開頭跌得慢，後來越跌越急。'],
      ['*Two thirds* of our power now comes from the sun.', '我哋嘅電力，而家三分之二嚟自太陽。', ['p:67', 'p:33', 'p:25', 'p:95'], '三份攞兩份。'],
      ['The lake *shrinks every summer and grows back every winter*.', '湖每年夏天縮細，冬天又變返原樣。', ['l:8,3,8,3,8,3,8', 'l:8,7,6,5,4,3,2', 'l:8,8,8,3,8,8,8', 'l:2,3,4,5,6,7,8'], 'every 係每一次：一上一落，不斷重複。']] },
    su: { t: '今個夏天會點樣？', head: 'The Summer Ahead', from: 'WEATHER SERVICE', pic: 'sun rain', tip: ['預報員嘅把握', '佢哋每一句都量過機會。sure、expected、could、slim 就係佢哋嘅刻度。'], b: `
Heavy storms are expected in August.=八月預計會有大風暴。
The chance of a dry June is slim.=六月乾燥嘅機會好微。
This summer is sure to be warmer than the last.=呢個夏天肯定比上一個暖。

A white summer here is simply impossible.=呢度嘅夏天落雪，根本冇可能。
Snow in the hills could close the pass in May.=山上嘅雪，五月可能會令山路封閉。
The odds are that the river will flood again.=呢條河好可能會再次氾濫。`,
      s: [[3, 'expected', 'expected 係預計：好可能。'], [1, 'slim', 'slim 係瘦：機會瘦得好，即係好細。'], [4, 'sure to', 'be sure to 係一定會。'], [0, 'impossible', 'im（唔）＋ possible（可能）。'], [2, 'could', 'could 係可以會、都可以唔會：可能。'], [3, 'The odds are', 'odds 係勝算：勝算喺呢邊，好可能。']] },
    wd: [
      { n: '天氣同災害', w: ['rainfall|S|雨量|Rainfall was high last year.|舊年嘅雨量好高。', 'heatwave|S|熱浪|The heatwave lasted nine days.|熱浪持續咗九天。', 'hurricane|S|颶風|The hurricane hit the coast at night.|颶風喺夜晚吹襲海岸。', 'frost|S|霜|There was frost on the car.|車上有一層霜。', 'humid|C|潮濕嘅|It is hot and humid today.|今日又熱又潮濕。', 'glacier|S|冰川|The glacier is getting smaller.|冰川縮細緊。', 'melt|V|融化|The snow melted by noon.|雪喺中午前融化咗。', 'sea level|S|海平面|The sea level is rising.|海平面上升緊。'] },
      { n: '能源', w: ['solar|N|太陽能嘅|They bought a solar lamp.|佢哋買咗一盞太陽能燈。', 'carbon|O|碳|Trees store carbon.|樹木會儲存碳。', 'emission|S|排放|Car emissions have fallen.|車嘅排放減少咗。', 'renewable|C|可再生嘅|Wind is a renewable source of power.|風係可再生嘅能源。', 'fuel|O|燃料|The bus needs less fuel.|嗰架巴士用較少燃料。', 'coal|O|煤|The old trains burned coal.|舊火車燒煤。', 'electricity|O|電力|We use less electricity at night.|我哋夜晚用電較少。', 'pollute|V|污染|The factory polluted the river.|工廠污染咗河流。'] },
      { n: '土地', w: ['agriculture|S|農業|Agriculture needs a lot of water.|農業需要好多水。', 'crop|S|農作物|The crops died in the heat.|農作物熱死咗。', 'harvest|S|收成|The harvest was good this year.|今年收成好好。', 'soil|S|泥土|The soil here is dark and rich.|呢度嘅泥土又黑又肥沃。', 'coast|A|海岸|We walked along the coast.|我哋沿住海岸走。', 'northern|N|北部嘅|It snows in the northern hills.|北部山區會落雪。', 'eastern|N|東部嘅|The eastern road is closed.|東面嘅路封咗。', 'territory|O|領土；地盤|The bird guards its territory.|嗰隻雀守住自己嘅地盤。'] },
      { n: '保育', w: ['wildlife|S|野生動物|The wildlife here is protected.|呢度嘅野生動物受保護。', 'conservation|M|保育|She works in conservation.|佢從事保育工作。', 'endangered|N|瀕危嘅|It is an endangered bird.|嗰個係一種瀕危嘅雀。', 'sanctuary|C|保護區|The island is a bird sanctuary.|嗰個島係雀鳥保護區。', 'breed|V|繁殖|The birds breed on this island.|嗰啲雀喺呢個島上繁殖。', 'sustainable|C|可持續嘅|We need a more sustainable plan.|我哋需要更加可持續嘅計劃。', 'vanish|V|消失|The frogs vanished in ten years.|嗰啲青蛙十年間消失咗。', 'ecosystem|S|生態系統|A pond is a small ecosystem.|一個池塘就係一個細細嘅生態系統。'] }
    ]
  });

  /* ═════ 第 60 站 太空 ═════ */
  S(60, {
    st: { n: '太空', can: '睇得明任務紀錄、直播問答同科學長文，而且自己讀完一封寫俾你嘅長信。', st: [64], art: 's60',
      more: ['讀一句，喺發射台上搵到嗰個部分', '燃料、高度嘅圖表，一眼睇明', '有冇外星人？分得出五級把握'] },
    tr: { n: '動作變名字', idea: '兩個字嘅動作，黏喺一齊就變成一個名字：break down 係壞掉，a breakdown 係一次故障。先將佢拆返兩個細字，諗吓嗰個動作，就估得到係乜嘢。',
      ex: ['The rocket\'s *lift-off* shook the ground, and it rose into the sky.', 'lift off 係升離地面。黏起嚟，就係「升空」呢件事。', 'rose into the sky'],
      l: [
        { n: '動作喺前面', s: [
          ['The *countdown* began: ten, nine, eight.', '倒數開始咗：十、九、八。', ['倒數', '點名', '落雨'], 'ten, nine, eight', 'count（數）＋ down（向下）：越數越細。'],
          ['After months of nothing, the team had a *breakthrough* and solved the problem.', '幾個月毫無進展，團隊終於有突破，解決咗問題。', ['突破', '休息', '意外'], 'solved the problem', 'break（打破）＋ through（穿過）：衝破咗牆。'],
          ['The broken engine was a *setback*: we lost three weeks.', '引擎壞咗，係一次挫摺，我哋損失咗三個星期。', ['挫摺', '後背', '獎勵'], 'we lost three weeks', 'set（放）＋ back（向後）：俾推後咗。'],
          ['A *breakdown* on the bridge left hundreds of drivers stuck.', '橋上有車壞咗，幾百個司機動彈不得。', ['壞車', '早餐', '比賽'], 'left hundreds of drivers stuck', 'break down 係壞掉：一次故障。'],
          ['There was a *mix-up*, and I got your suitcase instead of mine.', '搞錯咗，我攞咗你嘅行李箱，唔係我嘅。', ['搞錯咗', '混合果汁', '派對'], 'your suitcase instead of mine', 'mix up 係混亂咗：一次搞錯。'],
          ['The *takeover* means that a bigger company now owns us.', '今次收購，令一間更大嘅公司擁有咗我哋。', ['收購', '外賣', '放假'], 'a bigger company now owns us', 'take over 係接管：由人哋攞過去。']] },
        { n: '方向喺前面', s: [
          ['The *outbreak* of flu closed four schools in a week.', '流感爆發，一星期內有四間學校停課。', ['爆發', '完咗', '藥物'], 'closed four schools', 'out（出嚟）＋ break（破）：突然湧出嚟。'],
          ['We ran to the bus stop in a *downpour* and got wet through.', '我哋喺傾盆大雨中跑到巴士站，全身濕透。', ['傾盆大雨', '微風', '下坡路'], 'got wet through', 'down（下）＋ pour（倒）：好似倒水一樣落雨。'],
          ['The *outcome* of the vote was clear by midnight: she had won.', '投票結果喺午夜前已經清楚：佢贏咗。', ['結果', '開始', '地點'], 'she had won', 'out（出）＋ come（嚟）：最後出嚟嘅嘢。'],
          ['The engine was fine at *takeoff*, but it stopped in the air.', '起飛時引擎正常，後來喺空中停咗。', ['起飛', '降落', '維修'], 'but it stopped in the air', 'take off 係起飛：離開地面嗰一刻。'],
          ['Doctors say your daily *intake* of salt should be below one teaspoon.', '醫生話，你每日食入嘅鹽應該少過一茶匙。', ['食入嘅分量', '銀包', '藥丸'], 'of salt should be below one teaspoon', 'in（入）＋ take（攞）：攞入身體嘅分量。'],
          ['His angry *outburst* shocked us; he is usually so calm.', '佢突然大發脾氣，嚇咗我哋一跳，佢平時好冷靜。', ['突然發脾氣', '戶外活動', '新衫'], 'he is usually so calm', 'out（出）＋ burst（爆）：忍唔住爆出嚟。']] }] },
    tx: [
      { k: 'log', t: '任務紀錄', from: 'MISSION CONTROL', head: 'Kestrel 7 — Flight Log', cells: [['CREW', '2'], ['ALTITUDE', '412 km'], ['STATUS', 'SAFE']], heads: ['T – 00:10', 'T + 00:00', 'T + 02:31', 'T + 08:50', 'T + 03:12:00', 'T + 03:14:00'], b: `
S All systems|V are|C go.=所有系統準備就緒。

- Lift-off.|S Kestrel 7|V has *cleared*|O the tower.=升空。Kestrel 7 已經離開發射塔。

S The boosters|V have *separated*.|S Speed|V is|C normal.=助推器已經分離，速度正常。

S The main engine|V has shut down.|S The crew|V are|A in orbit.=主引擎已經關閉，太空人入去軌道。

S A warning light|V came on.|S The left panel|V may not have opened.=一個警告燈亮咗。左邊嘅太陽能板可能冇打開。

S Commander Reyes|V reported|N that it was a biscuit in front of the sensor.=Reyes 指揮官報告：原來係一嚿餅乾擋住咗感應器。
S The biscuit|V has been *dealt with*.=餅乾已經處理好喇。`,
        w: [['cleared', 8, ['越過、離開', '清理乾淨', '睇得清楚'], 'Lift-off', 'clear 平時係清楚。升空時「clear the tower」，就係離開咗發射塔。'], ['separated', 7, ['分開咗', '壞咗', '加速咗'], 'The boosters', 'separate 係分開：用完嘅助推器會跌落去。'], ['dealt with', 10, ['處理好喇', '賣咗', '收藏起嚟'], 'The biscuit', 'deal with 係處理。講得一本正經，其實即係食咗。']],
        q: [['今次任務順利嗎？', '順利，太空人平安', '失敗咗', '仲未升空', 3], ['警告燈點解亮？', '餅乾擋住咗感應器', '引擎壞咗', '燃料用完', 5], ['餅乾最後點樣？', '應該係俾人食咗', '飛走咗', '送返地球', 6]] },
      { k: 'talk', t: '太空直播問答', av: 'f2', pic: 'sat speech', vo: 'mf', b: `
A>- Hello, Station!|S We|V have|O a question from Leo, who is seven.=太空站，你好！七歲嘅 Leo 有一個問題。
B>- Hi Leo!|- Go ahead.=Leo 你好！講啦。
A>O What|V happens|M if you cry in space?=如果喺太空喊，會點樣？
B>- Good one.|S The tears|V don't *fall*.=好問題。眼淚唔會跌落嚟。
B>S They|V stay|A on your eye|M like a ball of jelly.=佢會停喺眼上，好似一團果凍。
A>V Did|S you|V find out|M by accident?=你係無意中發現嘅嗎？
B>S My first night.|S I|V saw|O my house|A *go by*|A under the window.=第一晚。我見到自己嘅屋企喺窗下經過。
B>S It|V took|O four seconds.=得四秒。
A>- Oh.=噢。
B>- Then|S I|V needed|O a towel.|S We|V go round|M sixteen times a day,|- so|S I|V got|O another look.=之後我需要一條毛巾。我哋一日繞地球十六圈，所以我又睇多咗一眼。
A>S Leo|V says|N he'll *wave* tonight.=Leo 話佢今晚會向你揮手。`,
        w: [['fall', 8, ['跌落嚟', '秋天', '跌低'], 'They stay on your eye', '下一句講佢停喺眼上：即係唔會跌落嚟。'], ['go by', 7, ['經過', '買嘢', '再見'], 'under the window|four seconds', '太空站飛得好快：屋企喺窗下一閃而過。'], ['wave', 8, ['揮手', '海浪', '燙髮'], 'Leo says he\'ll|tonight', 'wave 平時係海浪。人做呢個動作，係揮手。']],
        q: [['Leo 想知乜嘢？', '喺太空喊會點樣', '點樣做太空人', '太空有多凍', 2], ['佢點解會喊？', '見到自己嘅屋企', '受傷咗', '冇毛巾', 6], ['點解佢可以再睇一次？', '一日繞地球十六圈', '太空站停低', 'Leo 影咗相', 9]] },
      { k: 'wiki', t: '金唱片', from: 'OPEN PAGES', head: 'The Golden Record', sub: 'A message from Earth, sent in 1977', pic: 'record', box: [['Launched', '1977'], ['Greetings', '55 languages'], ['Pictures', '116'], ['Next star', 'in 40,000 years']], heads: ['The idea', 'What is on it', 'Where it is now'], b: `
M In 1977,|S two spacecraft called Voyager|V left|O Earth|M for the outer planets.=1977 年，兩艘名叫「旅行者」嘅太空船離開地球，飛向外圍嘅行星。
S Each one|V carries|O a gold-covered record,|M in case someone out there finds it.=每艘都帶住一張鍍金唱片，以防出面有邊個發現佢。

S It|V holds|O *greetings* in 55 languages, 116 pictures and the sounds of rain, trains and a kiss.=入面有五十五種語言嘅問候、一百一十六張圖片，仲有雨聲、火車聲同親吻嘅聲。
S There|V is|C also music, from Bach to Chuck Berry.=都有音樂，由巴赫到 Chuck Berry。
M When someone complained that rock music was *childish*,|S Carl Sagan, who led the project,|V replied|N that there were many teenagers on the planet.=有人投訴搖滾樂幼稚，負責計劃嘅 Carl Sagan 答：地球上有好多青少年。

S Both|V have now left|O the space around our sun.=兩艘太空船而家都離開咗太陽周圍嘅空間。
S It|V will be|C about 40,000 years|M before either one passes near another star.=大約四萬年後，佢哋先會經過另一顆星附近。
S The record|V may never be played.|S That|V was|M never|C quite *the point*.=唱片可能永遠唔會有人播放，不過呢樣從來都唔係重點。`,
        w: [['greetings', 5, ['問候', '樹葉', '價錢'], 'in 55 languages', '用五十五種語言講嘅，係「你好」。'], ['childish', 56, ['幼稚嘅', '好聽嘅', '大聲嘅'], 'complained that rock music was|many teenagers', 'child 加 ish：有人嫌佢好似細路嘅嘢。'], ['the point', 7, ['重點', '尖端', '分數'], 'may never be played', '冇人播放都唔緊要：重要嘅唔係呢件事。']],
        q: [['金唱片係乜嘢？', '地球寄出嘅訊息', '一枚獎牌', '一首歌', 1], ['唱片入面冇乜嘢？', '食物', '音樂', '雨聲', 2], ['最後兩句想講乜嘢？', '重要嘅係我哋願意打招呼', '唱片壞咗', '要再造一張', 7]] },
      { k: 'mail', t: '指揮官寫俾女', from: 'Ana Reyes', sub: 'Day 40', b: `
- Dear Mila,=親愛嘅 Mila：
S We|V are|C very busy here.|M Today|S I|V fixed|O a toilet.=我哋呢度好忙，今日我整好咗一個廁所。
S Nobody|V tells|I you|O that|M when you *apply for* this job.=申請呢份工作嗰陣，冇人話俾你知呢啲。

S I|V miss|O odd things:|O rain, dogs, the noise of the fridge.=我想念一啲奇怪嘅嘢：雨、狗、雪櫃嘅聲。
S I|V miss|O you|M more than all of them.=我最想念嘅係你。
M At six every evening|S we|V fly|A over our street.=每晚六點，我哋會飛過屋企門前嘅街。
S I|V know|N you can't see me,|- but|S I|V wave|M anyway.=我知你睇唔到我，不過我照樣揮手。

M By the time you read this,|S I|V will have circled|O the Earth|O 640 times.=你讀到呢封信時，我已經繞咗地球六百四十圈。
S That|V is|C a long way|M to go for a *view*,|- but|S it|V is|C a very good one.=為咗睇風景走咗咁遠，不過風景真係好好。
V Feed|O the fish.|V Be|C kind to Grandpa.|S I|V 'll be|A home|M *before you know it*.=記得餵魚，對公公好少少。我好快就返屋企。
- Mum=媽媽`,
        w: [['apply for', 7, ['申請', '拒絕', '俾錢'], 'this job', '想要一份工作，就要申請。'], ['view', 5, ['風景', '電視', '工資'], 'it is a very good one', '繞着地球見到嘅，係風景。'], ['before you know it', 7, ['好快', '你知之前唔好講', '永遠'], 'I\'ll be home', '成塊睇：仲未察覺，就已經發生喇。']],
        q: [['呢封信係邊個寫嘅？', '喺太空嘅媽媽', '公公', '修廁所嘅師傅', 9], ['每晚六點會點樣？', '佢飛過屋企門前嘅街', '佢打電話返屋企', '佢瞓覺', 5], ['佢想 Mila 做乜嘢？', '餵魚、對公公好', '寄雨衣俾佢', '搬屋', 9]] },
      { k: 'letter', t: '寫俾讀到最後嘅你', from: 'The people who wrote these pages', sub: 'You made it.', pic: 'moon book', b: `
- Dear reader,=親愛嘅讀者：
M Sixty stops ago,|S you|V opened|O a door|D with one short sentence on it.=六十個站之前，你打開咗一道門，門上得一句短短嘅句子。
S It|V was probably|C hard.=嗰句大概好難。
S You|V may have thought|N that English was a wall.=你可能覺得，英文係一堵牆。

V Look at|O what you are doing now.=睇吓你而家喺做乜嘢。
S You|V are reading|O a whole page,|- and|S nobody|V is holding|O your hand.=你正喺度讀一成頁，冇人扶住你。
M When a strange word *appears*,|S you|V no longer stop.|S You|V look|M left,|V look|M right,|V make|O a guess|- and|V walk on.=遇到陌生嘅字，你唔再停低。你睇吓左邊，睇吓右邊，估一估，跟住繼續走。
S That|V is not|C a *trick*.|S That|V is|C reading.=呢樣唔係花招，呢個就係閱讀。

S There|V will always be|C words you do not know.|S There|V are|C still some|M for us.=永遠會有你唔認識嘅字，我哋都一樣。
- So|V go|- and|V find|O something you truly want to read:|O a recipe, a love story, the back of a shampoo bottle.=所以，去搵一樣你真正想讀嘅嘢：食譜、愛情故事、洗頭水樽嘅背面。
V *Get it wrong*.|V Laugh.|V Turn|O the page.=讀錯咗，笑一笑，再翻一頁。
S The wall|V was|C a door|M all along.=嗰堵牆，從來都係一道門。
- With love,=愛你嘅，
- The people who wrote these pages=寫呢啲文字嘅人`,
        w: [['appears', 5, ['出現', '消失', '道歉'], 'When a strange word|you no longer stop', '有字行到你面前：出現。'], ['trick', 8, ['花招', '玩具', '字典'], 'That is reading', '「唔係…，係閱讀」：對比嘅係細把戲。'], ['Get it wrong', 7, ['做錯', '買錯', '寫信'], 'Laugh. Turn the page', '錯咗就笑一笑，繼續翻頁。']],
        q: [['呢封信寫俾邊個？', '讀到呢度嘅你', '一位太空人', '一位老師', 0], ['遇到陌生嘅字，你而家會點樣？', '睇前睇後，估一估', '停低', '放棄', 6], ['最後一句係乜嘢意思？', '英文唔係阻礙，而係入口', '門壞咗', '牆要重建', 11]] }
    ],
    lb: { t: '睇圖認火箭', tip: ['由上到下，跟住句子走', 'very top、both sides、at the bottom：先搵位置，再睇佢做乜嘢。'], pic: 'pad', s: [
      ['The crew sit in the *capsule* at the very top.', '太空人坐喺最頂嘅太空艙入面。', '太空艙', 'the very top：最頂嗰一截。'],
      ['Two *boosters* stand on both sides and give an extra push.', '兩枚助推器企喺兩邊，多俾一把力。', '助推器', 'boost 係推一把：喺兩旁幫手推。'],
      ['The *fuel tank* is the big orange part in the middle.', '中間嗰個大大嘅橙色部分，係燃料箱。', '燃料箱', 'fuel（燃料）＋ tank（大桶）。'],
      ['The *engines* at the bottom breathe out fire.', '底部嘅引擎噴出火焰。', '引擎', 'at the bottom，又會噴火。'],
      ['The *launch tower* stands next to the rocket, with a bridge for the crew.', '發射塔企喺火箭隔籬，有一條俾太空人走嘅橋。', '發射塔', '企喺火箭隔籬嘅一座架。'],
      ['White *smoke* rolls out across the ground.', '白煙喺地面上滾滾散開。', '白煙', '貼着地面滾開嘅白色嘢。']] },
    ch: { t: '睇明火箭數據', tip: ['先睇邊度變，再睇變幾耐', 'for a moment 係一陣，in three steps 係分三級，at launch 係發射嗰一刻。'], s: [
      ['The oxygen *ran out* in the sixth hour.', '氧氣喺第六個鐘用完。', ['l:9,7.4,5.8,4,2,0', 'l:9,8,7,6.4,6,5.6', 'l:0,2,4,5.8,7.4,9', 'l:9,9,9,9,9,9'], 'run out 係用完：線一直跌到零。'],
      ['The signal *dropped to zero for a moment*, then came back.', '訊號曾經消失咗一陣，之後恢復。', ['l:7,7,7,0,7,7,7', 'l:7,7,7,0,0,0,0', 'l:7,7,7,10,7,7,7', 'l:0,0,0,7,0,0,0'], 'for a moment 係一陣：跌一下就返嚟。'],
      ['The Moon\'s gravity is about *a sixth* of the Earth\'s.', '月球嘅引力大約係地球嘅六分之一。', ['b:9,1.5/Earth,Moon', 'b:9,4.5/Earth,Moon', 'b:1.5,9/Earth,Moon', 'b:9,8/Earth,Moon'], 'a sixth 係六份攞一份：好矮嘅一條。'],
      ['*Nearly all* of the rocket\'s weight is fuel.', '火箭嘅重量，差唔多全係燃料。', ['p:90', 'p:50', 'p:10', 'p:25'], 'nearly all 係差啲就全部。'],
      ['They raised the orbit *in three steps*.', '佢哋分三級升高軌道。', ['l:2,2,4,4,6,6,8.4,8.4', 'l:2,2.9,3.8,4.7,5.6,6.5,7.4,8.4', 'l:8.4,8.4,6,6,4,4,2,2', 'l:2,2,2,2,8.4,8.4,8.4,8.4'], 'step 係一級：升一升，停一停，三次。'],
      ['Her heart rate *jumped at launch* and soon returned to normal.', '發射時佢嘅心跳急升，好快恢復正常。', ['l:3,3,9,6,4,3,3', 'l:3,3,9,9,9,9,9', 'l:9,9,3,3,3,3,3', 'l:3,3,3,3,3,3,9'], 'jump 係跳：一下子升高，之後慢慢落返嚟。']] },
    su: { t: '出面有冇人？', head: 'Is Anyone Out There?', from: 'ASK AN ASTRONOMER', pic: 'sat star', tip: ['最後一次量把握', '同一個人，六句話，把握由零到十足。你已經聽得出分別喇。'], b: `
It is improbable that aliens will visit us this year.=外星人今年嚟訪，唔太可能。
There is no chance that they will speak English.=佢哋識講英文，更加係絕無可能。

Without question, there are billions of other planets.=毫無疑問，出面有幾十億顆行星。
Some of them are very likely to have water.=其中一啲好可能有水。
Simple life might be hiding under the ice of a moon.=簡單嘅生命，可能收埋喺某顆衛星嘅冰層下面。

Sooner or later, though, we are certain to look up and wonder again.=不過遲早，我哋一定會再擔高頭，再想一次。`,
      s: [[1, 'improbable', 'im（唔）＋ probable（好可能）：唔太可能。'], [0, 'no chance', '少少機會都冇。'], [4, 'Without question', '唔使問：一定。'], [3, 'very likely', 'very likely 係好可能。'], [2, 'might', 'might 比 may 再小心少少：可能。'], [4, 'certain to', 'be certain to 係一定會。']] },
    wd: [
      { n: '太空', w: ['astronaut|S|太空人|The astronaut waved at us.|太空人向我哋揮手。', 'rocket|S|火箭|The rocket took off at dawn.|火箭喺黎明升空。', 'satellite|S|人造衛星|The satellite takes photos of storms.|嗰顆人造衛星拍攝風暴。', 'orbit|A|軌道|The station is in orbit.|太空站喺軌道上。', 'galaxy|A|星系|There are billions of stars in our galaxy.|我哋嘅星系有幾十億顆星。', 'universe|S|宇宙|The universe is still growing.|宇宙仲喺擴大。', 'gravity|S|引力|Gravity pulls everything down.|引力將所有嘢拉落嚟。', 'telescope|O|望遠鏡|He built his own telescope.|佢自己造咗一個望遠鏡。'] },
      { n: '任務', w: ['mission|S|任務|The mission lasted ten days.|任務為期十日。', 'crew|S|機組人員|The crew slept in turns.|機組人員輪流瞓覺。', 'commander|S|指揮官|The commander stayed calm.|指揮官保持冷靜。', 'spacesuit|S|太空衣|A spacesuit is very heavy.|太空衣好重。', 'shield|O|盾；保護罩|The heat shield protects the capsule.|隔熱罩保護太空艙。', 'navigate|V|導航|Sailors navigated by the stars.|水手靠星星導航。', 'alien|S|外星人|The alien in the film was friendly.|電影入面嘅外星人好友善。', 'radiation|S|輻射|Radiation can damage the body.|輻射會損害身體。'] },
      { n: '形容奇妙嘅嘢', w: ['vast|C|浩瀚嘅|The desert is vast.|沙漠非常遼闊。', 'distant|N|遙遠嘅|We saw a distant light.|我哋見到遠處嘅光。', 'breathtaking|C|令人屏息嘅|The view was breathtaking.|風景美得令人屏息。', 'infinite|C|無限嘅|Her patience is infinite.|佢嘅耐性係無限嘅。', 'fragile|C|脆弱易碎|Careful, it is fragile.|小心，佢容易碎。', 'extraordinary|C|非凡嘅|What she did was extraordinary.|佢做嘅事好犀利。', 'remarkable|N|非常出色嘅|He has a remarkable memory.|佢嘅記性非常好。', 'invisible|C|睇唔到嘅|The gas is invisible.|嗰種氣體係睇唔到嘅。'] },
      { n: '行到終點', w: ['destination|O|目的地|We reached our destination at last.|我哋終於到達目的地。', 'determination|S|決心|Her determination never faded.|佢嘅決心從來未減退。', 'farewell|O|告別|They said a quiet farewell.|佢哋靜靜地告別。', 'worthwhile|C|值得嘅|It was hard but worthwhile.|好辛苦，不過值得。', 'eager|C|好想嘅|I am eager to start.|我好想即刻開始。', 'confidence|O|信心|Practice gave her confidence.|練習俾佢信心。', 'overcome|V|克服|You can overcome this fear.|你可以克服呢種恐懼。', 'triumph|C|勝利|It was a triumph for the small team.|嗰個係細隊伍嘅一次勝利。'] }
    ]
  });
})(window.ENG_ROUTE);
