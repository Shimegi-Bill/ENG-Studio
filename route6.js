/* ENG Studio 第六程教材「真報紙」：第 31–36 站、估字第 31–36 招、閱讀 30 篇、字庫 24 組、長文搵位 6 篇、拆長句 6 課、限時讀 6 篇
   格式同 route.js 一樣（句型 35–40 喺 data.js）。全部原創；人名、公司、學校、國家同細研究都係虛構。
   真人真事嘅幾篇（瑞典改靠右、霍亂地圖、廁紙短缺、糖丸同棉花糖實驗、養成習慣、即食麵、一個人種嘅森林、口哨島、茄汁）照公開事實用自己文字寫。
   文件多咗三款：live 即時新聞（heads 每段時間）、abs 研究摘要（heads 四格標題）、op 專欄（who 作者）
   一站一個 S(站號, {…})：st 站、tr 估字招、tx 五篇文、wd 四組字、lo 長文搵位、
     pe 拆長句 { t, tip [標題, 解釋], s [[句, 成句中文, 補充問題, 答案係第幾截, [重點, 錯, 錯]]×5] }：第一句做示範；一截＝「顏色 英文~中文」，顏色後面有 ! ＝骨架
     ru 限時讀 { t, head, pic, b 一行一句 英文=中文（空行分段）, q [[問題, 啱, 錯, 錯]×4] }：淨係用學過嘅淺字
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序 */
(R => {
  R.peel = {}; R.runs = {};
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.longs[n] = m.lo; R.peel[n] = m.pe; R.runs[n] = m.ru; };

  /* ═════ 第 31 站 國際 ═════ */
  S(31, {
    st: { n: '國際', can: '世界新聞睇得明：邊度出事、死傷幾多、邊個話。', st: [35], art: 's31',
      more: ['大楷個名係人、地方定公司', '旅遊警告叫你做乜', '兩國傾成點'] },
    tr: { n: '大楷個名', idea: '句子中間有大楷字，就係名，唔使估意思。淨係要分：係人、係地方，定係公司？答案多數喺隔籬：Mr、to、shares in、a small town。',
      ex: ['Thousands left *Velmara* by road on Sunday night.', 'left 加個大楷名，仲要坐車離開：係個地方。', 'left|by road'],
      l: [
        { n: '人、地方、公司', s: [
          ['The night train to *Ostrey* takes four hours.', '去 Ostrey 嘅夜車要四個鐘。', ['地方', '人', '公司'], 'train to|four hours', '火車去嘅，梗係地方。'],
          ['*Haldane* told reporters that she was sorry.', 'Haldane 同記者講佢好抱歉。', ['人', '地方', '公司'], 'told reporters|she', '識講嘢，後面又用 she：係個人。'],
          ['*Brightwell* cut 300 jobs and closed two factories.', 'Brightwell 裁咗三百人，閂咗兩間廠。', ['公司', '人', '地方'], '300 jobs|two factories', '有廠、有三百個職位：係間公司。'],
          ['*Okoro*, 34, won the race by two seconds.', '34 歲嘅 Okoro 快兩秒贏咗比賽。', ['人', '地方', '公司'], '34|won the race', '名後面跟住 34，係歲數：係個人。'],
          ['Shares in *Nordane* fell by 9% on Friday.', 'Nordane 嘅股份星期五跌咗 9%。', ['公司', '地方', '人'], 'Shares in', '有股份買賣：係間公司。'],
          ['Heavy snow closed every school in *Tarn Valley*.', '大雪令 Tarn Valley 所有學校停課。', ['地方', '公司', '人'], 'every school in|snow', '有好多間學校，前面又有 in：係地方。']] },
        { n: '隔籬有介紹', s: [
          ['*Tarrowby*, a quiet fishing town, woke up to snow.', '寧靜嘅漁港小鎮 Tarrowby，朝早起身見到雪。', ['一個漁港小鎮', '一個漁夫', '一種魚'], 'a quiet fishing town', '兩個逗號中間就係介紹。'],
          ['The Danish toy maker *Lundo* will open a shop in Osaka.', '丹麥玩具公司 Lundo 會喺大阪開舖。', ['丹麥玩具公司', '丹麥一個城市', '一個細路'], 'toy maker', '名前面嗰嚿已經介紹咗：toy maker。'],
          ['Dr *Imani Reyes*, who runs the clinic, asked people to stay calm.', '診所負責人 Imani Reyes 醫生叫大家冷靜。', ['診所負責人', '一種藥', '一個病人'], 'Dr|who runs the clinic', 'who 後面就係佢嘅身份。'],
          ['Storm *Dora* brought down trees across the north.', '風暴 Dora 吹冧咗北部好多樹。', ['一場風暴', '一個女人', '一條村'], 'Storm|brought down trees', 'Dora 似人名，但前面有 Storm：風暴都有名。'],
          ['*Operation Blue Net* led to 40 arrests in three countries.', '「藍網行動」喺三個國家拉咗四十人。', ['警方行動', '一間魚舖', '一艘船'], 'led to|40 arrests', 'Operation ＝行動，結果拉咗四十人。'],
          ['The ferry, the *Silver Star*, had 90 people on board.', '渡輪「銀星號」上面有九十人。', ['一艘船', '一粒星', '一間酒店'], 'The ferry|on board', '前面講明 The ferry：船都有名。']] }] },
    tx: [
      { k: 'live', t: '風暴直擊', from: 'WORLD DESK', head: 'Storm Dora: Latest', heads: ['14:05', '13:20', '11:45'], pic: 'wave home', b: `
S The airport in Velmara|V has reopened,|N the authorities say,|- but|S most flights|V are still *grounded*|M until tomorrow morning.=當局話 Velmara 機場已經重開，但大部分航班要到聽朝先飛得。
S Passengers|V should call|O their airline|M before they leave home.=乘客出門之前應該打電話問航空公司。

S At least six people|V have died,|- and|S more than forty|V are still *unaccounted for*|A along the north coast.=北部沿岸至少六人死亡，仲有四十幾人未搵到。
S Rescue teams|V are using|O small boats|V to reach|O families trapped on their roofs.=救援隊用細艇去接困咗喺屋頂嘅家庭。

S Storm Dora|V *made landfall*|M just before dawn,|M with winds of 210 kilometres an hour.=風暴 Dora 喺天光前登陸，風速每小時 210 公里。
S The president|V has asked|O neighbouring countries|M for tents, clean water and medicine.=總統向鄰近國家要求帳篷、乾淨水同藥物。`,
        w: [['grounded', 4, ['停飛', '起飛', '加價'], 'has reopened|until tomorrow morning', '機場重開咗，but 轉彎：飛機要留喺地面。'], ['unaccounted for', 24, ['未搵到', '冇錢俾', '返咗屋企'], 'have died|Rescue teams', '死咗六個，仲有四十幾個要出動救援隊去搵。'], ['made landfall', 2, ['登陸', '停低', '落雪'], 'along the north coast', 'land 陸地 ＋ fall 落：風暴由海去到陸地。']],
        q: [['而家啲航班點？', '大部分聽朝先飛得', '全部照飛', '機場仲未開', 0], ['救援隊用乜去救人？', '細艇', '直升機', '巴士', 3], ['總統問鄰國要乜？', '帳篷、水、藥', '錢同車', '軍隊', 5]] },
      { k: 'news', t: '兩國會談', head: 'River Talks End Without a Deal', pic: 'flag wave flag', b: `
S Two days of talks|D between Arlen and Sorvia|V ended|M on Sunday|M without an agreement.=Arlen 同 Sorvia 兩日嘅會談，星期日結束，冇達成協議。
S The two countries|V have argued|M for almost sixty years|A over the river that forms their border.=兩國為咗條做邊界嘅河，爭咗差唔多六十年。

- "We|V are|C closer than we were,"|S Rosa Lind, Arlen's foreign minister,|V told|O reporters.=Arlen 外交部長 Rosa Lind 同記者講：「我哋比之前接近咗。」
S Her *counterpart* from Sorvia|V sounded|C less hopeful,|M saying that "words do not move water".=Sorvia 嗰邊嘅部長就冇咁樂觀，佢話「講說話搬唔到水」。

S Farmers on both sides|V say|N that they cannot wait much longer.=兩邊嘅農民都話等唔到幾耐。
S The river|V is|C at its lowest level since 1990,|- and|S this year's rice|V is already *at stake*.=條河跌到 1990 年以來最低，今年啲米已經有危險。
S The two governments|V have agreed|V to meet again|M in March,|M with someone from the United Nations in the room to *mediate*.=兩國政府同意三月再傾，到時會有聯合國嘅人喺度調停。`,
        w: [['counterpart', 20, ['對方嘅部長', '佢老公', '記者'], 'foreign minister|from Sorvia', '一邊係外交部長，另一邊同級嗰位就係 counterpart。'], ['at stake', 22, ['有危險', '大豐收', '好好食'], 'lowest level since 1990', '河水太低，啲米就會有危險。'], ['mediate', 24, ['調停', '開戰', '收錢'], 'without an agreement|meet again', '兩邊傾唔掂，中間要有人幫手傾：調停。']],
        q: [['兩國爭乜？', '一條做邊界嘅河', '一個島', '一座山', 1], ['今次會談結果點？', '冇達成協議', '簽咗約', '開始打仗', 0], ['點解啲農民等唔到？', '河水太低，啲米危險', '米價太平', '冇人買米', 5]] },
      { k: 'gov', t: '旅遊警告', from: 'FOREIGN OFFICE', head: 'Travel Advice: Sorvia', pic: 'plane sign', b: `
- What is the risk?=有乜風險？
S We|V *advise against*|O all travel|A within 20 kilometres of the border.=我哋勸你唔好去邊境二十公里之內。
S Protests|V can begin|M without warning|- and|V may turn violent.=示威可能突然開始，仲可能變得暴力。

- What if you are already there?=已經喺嗰度點算？
V *Steer clear of*|O crowds,|V keep|O your passport|A with you|- and|V do|O what the local authorities ask.=遠離人群，護照隨身帶，照當地當局講嘅做。
S The main airport|V is|C open,|- but|S the road to it|V is closed|M after dark.=主要機場有開，但去機場嘅路天黑後會封。

- Can we help?=我哋幫到你乜？
V Call|O our office in the capital|M on 555 0142,|M day or night.=日夜都可以打 555 0142，搵我哋喺首都嘅辦事處。
S We|V can *issue*|O a new passport|M within two days,|- but|S we|V cannot pay|O hotel or hospital bills.=我哋兩日內可以發新護照，但唔可以幫你俾酒店或者醫院嘅錢。`,
        w: [['advise against', 15, ['勸你唔好', '建議你去', '收錢帶你'], 'What is the risk?', 'against 係反對：叫你唔好去。'], ['Steer clear of', 17, ['遠離', '揸車去', '清潔'], 'crowds', 'steer 係揸軚，clear 係清：將架車扭開，即係遠離。'], ['issue', 8, ['發出', '問題', '一期雜誌'], 'a new passport|within two days', 'issue 可以係「問題」。後面跟住護照，就係發出。']],
        q: [['邊度最唔好去？', '近邊境嘅地方', '首都', '機場', 1], ['已經喺當地要點？', '避開人群、帶住護照', '即刻揸車走', '去參加示威', 4], ['辦事處唔會做乜？', '幫你俾酒店錢', '發新護照', '夜晚聽電話', 8]] },
      { k: 'letter', t: '前線嘅信', from: 'FIELD CLINIC 6', sub: 'By the light of my phone', pic: 'plus heart', b: `
- Dear Mum and Dad,=爸爸媽媽：
S I|V am writing|O this|A by the light of my phone,|M because the power went out again an hour ago.=我用電話嘅光寫緊呢封信，因為一個鐘前又停電。
S Our clinic|V is|C a school with no windows,|- and|S we|V see|O about two hundred patients|M a day.=我哋診所係一間冇晒窗嘅學校，每日睇大約二百個病人。

M This morning,|S a man|V walked in|M carrying his daughter,|D who had not eaten for four days.=今朝有個男人抱住個女行入嚟，佢四日冇食過嘢。
S She|V was|C so *frail*|M that I could lift her with one hand.=佢瘦弱到我一隻手就抱得起。
M By evening,|S she|V had drunk|O some milk|- and|V told|O me|N that my hat was silly.=到夜晚，佢飲咗啲奶，仲話我頂帽好傻。
S It|V was|C the best *insult* of my life.=呢句係我一世人聽過最好嘅鬧人說話。

V Please do not believe|O everything|A on the news.=新聞講嘅嘢，請唔好全部信晒。
S There|V is|C danger,|- but|S there|V are|C also people who share their last bowl of rice with a stranger.=呢度有危險，但亦有人將最後一碗飯分俾陌生人。
S I|V will be|C home|M by April.|V *Save*|O me some dumplings.=我四月前返到屋企，留啲餃子俾我。`,
        w: [['frail', 22, ['瘦弱', '肥胖', '好嘈'], 'lift her with one hand', '四日冇食嘢，一隻手抱得起：好瘦弱。'], ['insult', 12, ['鬧人說話', '禮物', '藥'], 'my hat was silly', '話人頂帽傻，即係鬧人。不過佢識鬧人，即係好返啲。'], ['Save', 8, ['留低', '拯救', '儲錢'], 'some dumplings', 'save 可以係「救」或者「儲」。講餃子，就係留俾我。']],
        q: [['佢哋間診所喺邊？', '一間冇窗嘅學校', '一艘船', '一間大醫院', 2], ['個女仔到夜晚點？', '有得飲奶，仲識講笑', '病得更重', '返咗屋企', 5], ['佢最想爸爸媽媽知乜？', '有危險，但好人都好多', '佢唔會返嚟', '新聞全部係假', 8]] },
      { k: 'news', t: '海上十九日', head: 'After 19 Days at Sea, 300 Reach Land', pic: 'wave people', b: `
S A ship|D carrying more than 300 people, many of them children,|V reached|O the port of Ostrey|M early on Friday|M after nineteen days at sea.=一艘載住三百幾人、好多係細路嘅船，喺海上十九日之後，星期五清早去到 Ostrey 港。
S Four countries|V had already *turned it away*.=之前已經有四個國家唔俾佢入港。

S The passengers,|D who are *fleeing* a war in the east,|V ran out of|O clean water|M last weekend,|N the captain said.=船長話，呢班為咗避開東面戰爭嘅乘客，上個週末已經冇晒乾淨水。
- "We|V gave|O the last bottles|A to the babies,"|S he|V told|O local radio.=佢同當地電台講：「最後幾樽水，我哋俾咗啲 BB。」

S Not everyone in Ostrey|V was|C pleased.=唔係個個 Ostrey 人都高興。
S A small crowd|V shouted|A at the harbour,|- but|S they|V were *outnumbered*|M by neighbours holding blankets, hot soup and children's shoes.=有一小群人喺碼頭嗌，但拎住被、熱湯同童鞋嚟嘅街坊多過佢哋好多。

S The government|V has offered|O the families|O a place to stay|M for six months.=政府俾呢啲家庭一個地方，可以住六個月。
S What will happen after that,|N the prime minister *conceded*,|V is|C "a question for all of us".=首相承認，之後點算，「係我哋所有人嘅問題」。`,
        w: [['turned it away', 25, ['唔俾佢入', '歡迎佢', '整沉咗佢'], 'Four countries|nineteen days', '海上漂咗十九日，因為四個國家都叫佢走。'], ['fleeing', 22, ['逃避', '參加', '欣賞'], 'a war in the east', '有戰爭，人就會逃走。'], ['outnumbered', 2, ['人數少過對方', '數錯咗', '嘈過對方'], 'A small crowd', 'out ＋ number：對方人數多過你。'], ['conceded', 24, ['承認', '否認', '唱歌'], 'a question for all of us', '佢自己都答唔到，即係認咗仲有問題。']],
        q: [['隻船點解喺海上咁耐？', '四個國家唔俾入', '壞咗', '船長走咗', 1], ['最後幾樽水俾咗邊個？', '啲 BB', '船長', '記者', 3], ['Ostrey 啲人反應點？', '幫手嘅人多過反對嘅', '個個反對', '冇人理', 5]] }
    ],
    wd: [
      { n: '國家同人', w: ['president|S|總統|The president will speak tonight.|總統今晚會講話。', 'prime minister|S|首相|The prime minister lives in this house.|首相住喺呢間屋。', 'minister|S|部長|The health minister said sorry.|衛生部長道歉咗。', 'parliament|S|國會|Parliament will vote on Monday.|國會星期一會投票。', 'foreign|C|外國嘅|She speaks two foreign languages.|佢識講兩種外語。', 'international|C|國際嘅|This is an international airport.|呢個係國際機場。', 'border|A|邊境|They crossed the border at night.|佢哋夜晚過咗邊境。', 'region|A|地區|It rarely rains in this region.|呢個地區好少落雨。'] },
      { n: '邊個話', w: ['authorities|S|當局|The authorities closed the beach.|當局封閉咗沙灘。', 'spokesperson|S|發言人|A spokesperson answered our questions.|有位發言人答咗我哋嘅問題。', 'confirm|V|證實；確認|The police confirmed the news.|警方證實咗呢個消息。', 'announce|V|公布|They will announce the winner today.|佢哋今日會公布贏家。', 'deny|V|否認|He denied everything.|佢乜都否認。', 'reveal|V|透露|She did not reveal her plan.|佢冇透露個計劃。', 'accuse|V|指控|They accused him of stealing.|佢哋指控佢偷嘢。', 'estimate|V|估計|We estimate that 500 people came.|我哋估計有五百人嚟咗。'] },
      { n: '出事', w: ['victim|O|受害人|The town gave food to the victims.|個鎮送食物俾受害人。', 'disaster|O|災難|The flood was a disaster.|場水浸係一場災難。', 'violence|O|暴力|We must stop the violence.|我哋一定要停止暴力。', 'attack|V|襲擊|The dog attacked a bird.|隻狗襲擊一隻雀。', 'threat|O|威脅|The storm is a threat to the coast.|場風暴對沿岸係個威脅。', 'rescue|V|拯救|Firefighters rescued a cat.|消防員救咗隻貓。', 'shelter|O|避難嘅地方|They found shelter in a school.|佢哋喺間學校避難。', 'missing|C|失蹤；唔見咗|Two boys are still missing.|仲有兩個男仔失蹤。'] },
      { n: '傾掂數', w: ['talks|S|會談|The talks lasted all night.|會談傾咗成晚。', 'summit|S|高峰會|The summit will be held in Rome.|高峰會會喺羅馬舉行。', 'treaty|O|條約|Both countries signed the treaty.|兩個國家都簽咗條約。', 'ban|V|禁止|The city will ban old cars.|個市會禁止舊車。', 'aid|O|援助|Food aid arrived this morning.|食物援助今朝到咗。', 'refugee|S|難民|The refugees need a safe home.|難民需要一個安全嘅家。', 'troops|S|軍隊|The troops left the city.|軍隊離開咗個城市。', 'resign|V|辭職|The minister had to resign.|個部長要辭職。'] }
    ],
    lo: { t: '一晚轉左轉右', from: 'WORLD FILES', head: 'The Night a Whole Country Changed Sides', pic: 'car arrow', tip: ['跟時間字行', '講以前嘅事，每段都有年份或者「幾多年後」。掃時間字，就知邊樣先、邊樣後。'], dm: [2, 'In 1955|Eight years later|four years'],
      s: [['A strange Sunday morning', '古怪嘅星期日朝早', `
At ten to five on the morning of 3 September 1967, every car on the roads of Sweden stopped.=1967 年九月三號朝早四點五十分，瑞典路上每一架車都停低。
Slowly, the drivers crossed to the other side, and there they stopped again and waited.=啲司機慢慢駛過去另一邊，再停低等。
At five o'clock, the radio gave the signal, and a whole country began to drive on the right.=五點正，電台俾信號，成個國家開始靠右揸車。`],
      ['Why change at all?', '點解要改？', `
Until that day, Sweden had driven on the left, although the countries next to it all drove on the right.=嗰日之前，瑞典係靠左揸車，但隔籬啲國家全部靠右。
To make things worse, most Swedish cars had the wheel on the left as well.=仲衰嘅係，大部分瑞典車嘅軚盤都喺左邊。
Drivers could not see what was coming when they tried to pass a slow truck, and too many of them died.=司機想爬過慢車嗰陣，睇唔到對面有乜嚟，好多人因此死亡。`],
      ['Eight out of ten said no', '十個有八個話唔好', `
In 1955, the government asked the public, and 83% voted against the change.=1955 年政府問市民，83% 投票反對。
Eight years later, parliament decided to go ahead anyway.=八年後，國會決定照做。
That left four years to get almost eight million people ready.=剩返四年，要令差唔多八百萬人準備好。`],
      ['Songs, milk and road signs', '歌、牛奶同路牌', `
A big letter H, from the Swedish word for "right", appeared on milk boxes and even on underwear.=牛奶盒上面，甚至內衣褲上面，都印咗個大大嘅 H 字，即係瑞典文「右」嘅第一個字母。
A song about keeping to the right became a hit on the radio.=有首叫人靠右嘅歌，喺電台大受歡迎。
On the last night, workers and soldiers changed about 360,000 road signs in a few hours.=最後一晚，工人同士兵幾個鐘內換咗大約三十六萬個路牌。`],
      ['What happened next', '之後點', `
On the first Monday, there were fewer accidents than on a normal Monday, because everyone was so careful.=第一個星期一，意外仲少過平時嘅星期一，因為個個都好小心。
Within about two years, however, people had relaxed, and the numbers were back to normal.=不過大約兩年之內，大家鬆懈咗，數字就返返去平時咁。
The night showed two things: a whole country can change a habit, and nobody stays careful forever.=嗰一晚證明咗兩樣嘢：成個國家都改到習慣，同埋冇人會永遠咁小心。`]],
      q: [['sec', '想知點解要改，睇邊段？', 1], ['sec', '邊段講市民點投票？', 2], ['head', 4, ['What happened next', 'How to buy a Swedish car', 'Driving in the snow']], ['line', '邊個字母印咗喺牛奶盒？', 3, 0, '搵 milk：印咗個大大嘅 H 字。'], ['line', '最後一晚換咗幾多個路牌？', 3, 2, '搵大數字：about 360,000 road signs。'], ['line', '過咗兩年之後點？', 4, 1, 'however 後面：大家鬆懈咗，數字返返去平時咁。'], ['sum', '成篇文想講乜？', '成個國家一晚之間改靠右揸車', '瑞典人唔鍾意揸車', '點解牛奶盒要有字']] },
    pe: { t: '一句塞晒成單新聞', tip: ['摺起啲補充', '新聞句子長，係因為一句塞晒邊個、喺邊、幾時、邊個話。先搵邊個、做乜，其餘摺起，之後先逐條打開。'], s: [
      ['S! A fishing boat~一艘漁船|D carrying eleven people, including two children,~載住十一人，包括兩個細路|V! sank~沉咗|A off the north coast~喺北部海岸對開|M late on Monday night,~星期一深夜|N officials said.~官員話', '官員話，一艘載住十一人、包括兩個細路嘅漁船，星期一深夜喺北部海岸對開沉咗。', '喺邊度沉？', 3, ['一艘漁船沉咗', '兩個細路做咗官員', '星期一開始捉魚']],
      ['S! The president,~總統|D who has led the country for eleven years,~佢領導咗個國家十一年|V! announced~公布|M on Tuesday~星期二|N! that he would not stand in the next election,~佢唔會參加下次選舉|D which is expected in May.~預計喺五月舉行', '領導咗國家十一年嘅總統，星期二公布唔會參加預計五月舉行嘅下次選舉。', '下次選舉幾時？', 5, ['總統唔再參選', '總統贏咗選舉', '選舉取消咗']],
      ['M Despite warnings from the authorities,~雖然當局有警告|S! thousands of people~成千上萬嘅人|D who had lost their homes in the earthquake~喺地震冇咗屋企嘅|V! were still sleeping~仲係瞓|A! in the open~喺露天地方|M on Thursday,~星期四|M with heavy snow expected by the weekend.~預計週末前會落大雪', '雖然當局有警告，幾千個喺地震冇咗屋企嘅人，星期四仲係瞓喺露天，而週末前預計會落大雪。', '佢哋係乜嘢人？', 2, ['好多人仲瞓喺露天', '好多人去咗睇雪', '當局起咗好多屋']],
      ['S! The two countries,~兩個國家|D which have not spoken to each other since 2009,~2009 年起冇講過嘢|V! agreed~同意|M after a night of talks~傾咗成晚之後|O! to open their border~開放邊境|M for three days~三日|M so that families divided by the war could meet.~等俾戰爭分開咗嘅家庭可以見面', '2009 年起冇講過嘢嘅兩個國家，傾咗成晚之後，同意開放邊境三日，等俾戰爭分開咗嘅家庭可以見面。', '點解要開放？', 6, ['兩國同意開放邊境三日', '兩國又再打仗', '兩國停咗會談']],
      ['M According to a report published on Friday by the United Nations,~根據聯合國星期五發表嘅報告|S! more than half of the children~超過一半嘅細路|D living in the camps along the river~住喺河邊嗰啲營嘅|V! have never been~從未去過|A! inside a classroom,~課室入面|M even though most of them are over seven.~雖然大部分已經過咗七歲', '根據聯合國星期五發表嘅報告，住喺河邊營嘅細路，有超過一半從未入過課室，雖然大部分已經過咗七歲。', '係邊度嘅細路？', 2, ['一半細路從未入過課室', '細路唔准去河邊', '聯合國起咗學校']]] },
    ru: { t: '行李返嚟喇', head: 'The Bag That Came Back', pic: 'plane bag', b: `
Last year, I flew to Japan to see my sister.=上年我飛去日本探家姐。
It was a long trip, and I was very tired when I got there.=路程好長，去到嗰陣我好攰。
I waited an hour for my bag. Everyone else took their bags and left.=我等行李等咗一個鐘，其他人攞咗行李走晒。
Then the lights went off. My bag was not there.=跟住啲燈熄咗，我件行李唔喺度。

A woman at the desk was very kind.=櫃台有個女人好好人。
"We will find it," she said. "What is in it?"=「我哋會搵到㗎，」佢話：「入面有乜？」
"My clothes," I said, "and a box of tea for my sister."=「我啲衫，」我話：「同一盒俾家姐嘅茶葉。」
She wrote it all down and gave me a card with a number on it.=佢全部寫低，俾咗張有號碼嘅卡我。

For three days, I wore my sister's clothes.=嗰三日，我著家姐啲衫。
They were too small, and she laughed every time she looked at me.=啲衫太細，佢每次望到我都笑。
We walked, ate noodles and talked until late. I forgot about the bag.=我哋行街、食麵、傾到好夜，我都唔記得咗件行李。

On the fourth day, a man came to the door with it.=第四日，有個男人拎住佢嚟到門口。
The bag had been to Paris, then London, and then back to Hong Kong.=件行李去過巴黎，再去倫敦，再返咗香港。
It had seen more of the world than I had!=佢見過嘅世界仲多過我！
Inside, the tea was still dry. We opened it and sat down in the kitchen.=入面啲茶葉仲係乾嘅。我哋開咗佢，喺廚房坐低。

"Next time," said my sister, "come without a bag."=「下次，」家姐話：「唔好帶行李嚟喇。」
So this year, I did. I had only a toothbrush and a box of tea.=所以今年我真係冇帶，淨係得一支牙刷同一盒茶葉。
It was the best trip of my life.=嗰次係我一世人最好嘅旅行。`,
      q: [['佢去日本做乜？', '探家姐', '返工', '讀書'], ['頭三日佢著邊個嘅衫？', '家姐嘅', '新買嘅', '酒店嘅'], ['件行李去過邊度？', '巴黎同倫敦', '紐約', '冇離開過日本'], ['今年佢帶咗乜去？', '牙刷同茶葉', '兩件大行李', '家姐啲衫']] }
  });

  /* ═════ 第 32 站 研究 ═════ */
  S(32, {
    st: { n: '研究', can: '健康、科學新聞睇得明，仲分得出信唔信得過。', st: [36], art: 's32',
      more: ['研究咗邊啲人、跟咗幾耐', '「有關」唔等於「引致」', '「風險加倍」其實有幾大'] },
    tr: { n: '用嚟做乜', idea: '唔識件嘢叫乜名？睇佢用嚟做乜、邊個用、擺喺邊。知道用途，就知係乜嘢。',
      ex: ['She looked at the tiny cells through a *microscope*.', '用嚟望好細嘅細胞：顯微鏡。', 'looked at the tiny cells through'],
      l: [
        { n: '乜嘢工具', s: [
          ['The nurse used a *syringe* to give me the flu jab.', '護士用針筒幫我打流感針。', ['針筒', '紗布', '藥水'], 'give me the flu jab', '用嚟打針嘅：針筒。'],
          ['He put the pot on the *stove* to boil some water.', '佢將個煲擺上爐頭煲水。', ['爐頭', '雪櫃', '書枱'], 'boil some water', '個煲擺上去就煲到水：爐頭。'],
          ['She dug a hole with a *shovel* and planted the tree.', '佢用鏟掘個窿，種咗棵樹。', ['鏟', '遮', '刷'], 'dug a hole', '掘窿用嘅：鏟。'],
          ['You need a sharp *saw* to cut this wood.', '你要一把利嘅鋸，先鋸到呢塊木。', ['鋸', '尺', '膠水'], 'cut this wood', 'saw 可以係「見到」。呢度前面有 a sharp，用嚟切木：鋸。'],
          ['Carry the baby in this *sling* so that your hands are free.', '用呢條揹帶揹住 BB，雙手就得閒。', ['揹帶', '嬰兒床', '奶樽'], 'Carry the baby|hands are free', '抱住 BB 但唔使用手：揹帶。'],
          ['He read the temperature on the *thermometer* and wrote it down.', '佢睇咗探熱針上面嘅溫度，寫低咗。', ['探熱針', '鐘', '磅'], 'read the temperature', '上面睇到溫度：探熱針。']] },
        { n: '乜人、乜地方', s: [
          ['A *plumber* came to fix the pipe under the sink.', '有個水喉匠嚟整洗手盆下面條喉。', ['水喉匠', '廚師', '郵差'], 'fix the pipe', '整水喉嘅人。'],
          ['The *surgeon* opened his chest and repaired his heart.', '外科醫生打開佢胸口，修補佢個心。', ['外科醫生', '護士', '歌手'], 'opened his chest|his heart', '開刀嘅人。'],
          ['A *translator* turned the letter from Chinese into English.', '翻譯員將封信由中文變做英文。', ['翻譯員', '郵差', '律師'], 'from Chinese into English', '將一種話變做另一種嘅人。'],
          ['The planes are kept in a *hangar* at night.', '啲飛機夜晚擺喺機庫。', ['機庫', '餐廳', '車廂'], 'planes are kept', '擺飛機嘅地方。'],
          ['Old papers from the city are kept in the *archive*.', '個市啲舊文件保存喺檔案館。', ['檔案館', '垃圾站', '街市'], 'Old papers|kept', '保存舊文件嘅地方。'],
          ['He spent a week in a *ward* with twenty other patients.', '佢同另外二十個病人喺病房住咗一個星期。', ['病房', '課室', '停車場'], 'twenty other patients', '好多病人一齊住嘅地方。']] }] },
    tx: [
      { k: 'news', t: '咖啡同長命', head: 'Does Coffee Help You Live Longer?', pic: 'cup heart', b: `
S There|V is|C good news|M for anyone who cannot start the day without a cup of coffee.=冇咖啡就開唔到工嘅人，有好消息。
S Researchers at Northfield University|V followed|O 40,000 adults|M for eleven years.=Northfield 大學嘅研究員，跟進咗四萬個成年人十一年。
S Those who drank two or three cups a day|V were|C 12% less likely|V to die|M *over that period*.=每日飲兩三杯嗰啲人，呢段時間死亡嘅機會低 12%。

- However,|S the study|V does not prove|N that coffee was the reason.=不過，個研究冇證明原因就係咖啡。
S People who drink coffee|V may also have|O better jobs, more friends or healthier *habits*.=飲咖啡嘅人，可能份工好啲、朋友多啲，或者習慣健康啲。

- "We|V found|O a *link*, not a cause,"|S Professor Helen Au|V said.=「我哋搵到嘅係關聯，唔係原因，」Helen Au 教授話。
- "If you hate coffee,|S this study|V is not|C a reason to start."=「如果你憎飲咖啡，呢個研究唔係叫你開始飲。」`,
        w: [['over that period', 20, ['嗰段時間內', '過咗期', '一日之內'], 'eleven years', '上一句講咗十一年，that period 就係嗰十一年。'], ['habits', 13, ['習慣', '衫褲', '屋企'], 'better jobs, more friends', '排住講佢哋生活有乜唔同：工、朋友、習慣。'], ['link', 8, ['關聯', '網址', '鐵鏈'], 'not a cause', 'link 可以係網址。呢度同「原因」相對：係關聯。']],
        q: [['研究跟咗啲人幾耐？', '十一年', '兩三年', '十二個月', 1], ['點解唔可以話係咖啡嘅功勞？', '飲咖啡嘅人可能有其他好處', '咖啡太貴', '參加嘅人太少', 4], ['教授建議乜？', '唔鍾意就唔使特登飲', '每日飲五杯', '唔好再飲', 6]] },
      { k: 'abs', t: '瞓一陣嘅研究', from: 'JOURNAL OF SLEEP AND WORK', head: 'Short Naps and Mistakes on Night Shifts', heads: ['Aim', 'Method', 'Results', 'Conclusion'], pic: 'bed clock', b: `
- To find out|N whether a twenty-minute nap helps nurses to make fewer mistakes at night.=想知道瞓二十分鐘，係咪可以令護士夜晚少犯錯。

S 120 nurses|V took part|M for eight weeks|- and|V were divided|A into two groups|M *at random*.=120 個護士參加咗八個星期，隨機分做兩組。
S One group|V slept|M for twenty minutes at 3 a.m.,|- while|S the other|V *carried on* working.=一組凌晨三點瞓二十分鐘，另一組就繼續做嘢。

S Nurses who slept|V made|O 28% fewer mistakes|M in the last three hours of their *shift*.=有瞓嘅護士，收工前三個鐘少犯 28% 錯。
S They|V also felt|C less tired|M on the way home.=佢哋返屋企路上亦冇咁攰。

S A short nap|V may be|C a cheap way to keep patients safe.=瞓一陣可能係一個平嘅方法，保障病人安全。
S Larger studies|V are needed,|M because only one hospital took part.=因為得一間醫院參加，仲需要大型啲嘅研究。`,
        w: [['at random', 24, ['隨機', '按年紀', '跟次序'], 'divided into two groups', '分組要公平，唔可以自己揀：隨機。'], ['carried on', 25, ['繼續', '拎走', '停低'], 'while|slept for twenty minutes', '一組瞓，while 另一組就繼續做。'], ['shift', 8, ['更（返工時間）', '搬動', '禮物'], 'the last three hours', '講緊夜晚返工嗰幾個鐘：更。']],
        q: [['邊個參加咗？', '120 個護士', '病人', '醫科學生', 1], ['有瞓嗰組有乜分別？', '最後三個鐘錯少咗', '人工高咗', '返工遲咗', 3], ['呢個研究弱在邊？', '得一間醫院參加', '冇分組', '得一日時間', 6]] },
      { k: 'qa', t: '點睇健康新聞', from: 'HEALTH TODAY', head: 'Read Past the Headline', who: 'Dr Imani Cole', pic: 'plus news', b: `
A>S Headlines|V often say|N that something "doubles your risk".|V Should|S we|V worry?=啲標題成日話某樣嘢「令風險加倍」，我哋使唔使擔心？
B>V Ask|N "Double what?"|M If one person in 10,000 used to get ill and now it is two,|S your risk|V is still|C *tiny*.=要問：「乜嘢嘅兩倍？」如果本來一萬人入面有一個病，而家兩個，你嘅風險仲係好細。
A>S What else|V do|S you|V check?=你仲會睇乜？
B>S Who|V was studied.|S A lot of early research|V is done|A on mice,|- and|S a mouse|V is not|C a small person with a tail.=睇佢研究咗邊啲人。好多初期研究用老鼠做，而老鼠唔係有尾嘅細人仔。
A>V Does|S it|V matter|N who paid for the study?=邊個出錢做研究，有冇關係？
B>S It|V can.|M If a chocolate company *funds* a study that says chocolate makes you clever,|S I|V take|O it|M *with a pinch of salt*.=可以有。如果朱古力公司出錢做研究，話食朱古力會聰明，我就半信半疑。
A>- So|V should|S we|V stop reading|O health news?=咁我哋係咪唔好再睇健康新聞？
B>- No.|S One study|V is|C one brick.|V Wait|M until there is a wall.=唔係。一個研究只係一嚿磚，等到砌成幅牆先信。`,
        w: [['tiny', 21, ['好細', '好大', '好貴'], 'one person in 10,000', '一萬人入面得兩個：好細。'], ['funds', 20, ['出錢做', '反對', '收藏'], 'who paid for the study', '上一句問邊個俾錢，funds 就係俾錢。'], ['with a pinch of salt', 17, ['半信半疑', '加啲鹽', '好開心'], 'a chocolate company', '照字面係加少少鹽。賣朱古力嘅話朱古力好，梗係半信半疑。']],
        q: [['見到「風險加倍」要問乜？', '本來嘅風險有幾大', '隻藥幾錢', '邊個寫標題', 1], ['點解用老鼠做嘅研究要小心？', '老鼠同人唔同', '老鼠污糟', '老鼠太貴', 3], ['最後嗰句「幅牆」係指乜？', '好多研究都講一樣嘅嘢', '醫院幅牆', '唔好再睇新聞', 7]] },
      { k: 'mail', t: '邀請你參加研究', from: 'Harbour Hospital', sub: 'Invitation to take part in a study', pic: 'mail plus', b: `
- Dear Mr Lau,=劉先生：
S We|V are looking for|O adults over fifty with high blood pressure|V to join|O a study of a new tablet.=我哋想搵五十歲以上、有高血壓嘅成年人，參加一種新藥嘅研究。
S Your doctor|V suggested|N that you might be *eligible*.=你醫生話你可能符合資格。

S You|V would visit|O us|M once a month for a year|- and|V take|O one tablet|M a day.=你要每個月嚟一次，為期一年，每日食一粒藥。
S Half of the group|V will receive|O the new drug,|- and|S the rest|V will get|O a *placebo*, which looks the same but has no medicine in it.=一半人會食新藥，其餘食安慰劑，樣一樣但入面冇藥。
S Neither you nor your doctor|V will know|N which one you are taking.=你同你醫生都唔會知你食緊邊隻。

S Some people|V may feel|C dizzy|M in the first week.=有啲人第一個星期可能會頭暈。
S Joining|V is|C your choice,|- and|S you|V may *withdraw*|M at any time|M without giving a reason.=參加與否由你決定，隨時都可以退出，唔使解釋。
M If you have any questions,|V please call|O Nurse Ho|M on 555 0177.=有問題請打 555 0177 搵何姑娘。`,
        w: [['eligible', 24, ['符合資格', '病得好重', '好有錢'], 'adults over fifty with high blood pressure', '佢哋搵緊某類人，你啱啱好係：符合資格。'], ['placebo', 5, ['假藥（安慰劑）', '維他命', '打針'], 'looks the same but has no medicine in it', '隔籬即刻解釋：樣一樣，但入面冇藥。'], ['withdraw', 8, ['退出', '提款', '畫畫'], 'your choice|at any time', '喺銀行係提款。講緊參加，就係退出。']],
        q: [['佢哋想搵乜人？', '五十歲以上有高血壓嘅', '後生健康嘅', '醫生同護士', 1], ['你會唔會知食緊邊隻藥？', '唔會，連醫生都唔知', '第一日就知', '問姑娘就知', 5], ['中途唔想參加可以點？', '隨時退出，唔使講原因', '要罰錢', '要做滿一年', 7]] },
      { k: 'news', t: '冇藥嘅藥', head: 'The Sugar Pill That Works', pic: 'flask smile', b: `
V Can|S a pill with nothing in it|V make|O you|C feel better?=一粒乜都冇嘅藥，可唔可以令你舒服啲？
S Doctors|V have known|M for centuries|N that it can.=醫生幾百年前已經知：可以。

M In 2010,|S researchers in Boston|V went|A one step further.=2010 年，波士頓嘅研究員再行多一步。
S They|V gave|O sugar pills|A to patients with a painful stomach *condition*|- and|V told|O them|O the truth:|- there was no medicine inside.=佢哋俾糖丸一班有肚痛毛病嘅病人，仲講明入面冇藥。
S The other patients in the study|V got|O no pills at all.=研究入面其他病人就乜都冇得食。
M Three weeks later,|S 59% of those who took the pills|V said|N they had enough *relief*,|M compared with 35% of the others.=三個星期後，食糖丸嗰班有 59% 話舒服咗，其他人得 35%。

S Nobody|V is|C sure|M why.=冇人肯定點解。
S A kind doctor and a daily routine|V may both *play a part*.=有個好醫生、每日有規律，可能都有份幫到手。
- But|V do not *throw out*|O your real medicine.=但唔好掉咗你啲真藥。
S The study|V was|C small,|- and|S a sugar pill|V cannot kill|O a virus|- or|V cure|O a cancer.=個研究好細，而糖丸殺唔到病毒，亦醫唔好癌症。`,
        w: [['condition', 8, ['毛病', '條件', '冷氣'], 'patients|painful stomach', '合約入面係條件。講病人個胃，就係毛病。'], ['relief', 22, ['舒緩', '痛楚', '錢'], 'took the pills', '食咗丸仔之後，冇咁痛：舒緩。'], ['play a part', 17, ['有份幫手', '做戲', '分開'], 'Nobody is sure why', '唔係真係做戲：係其中一個原因。'], ['throw out', 25, ['掉咗', '食晒', '買多啲'], 'your real medicine', 'out ＝出去：掉出去。']],
        q: [['呢個研究特別喺邊？', '講明粒藥入面冇藥', '用老鼠做', '冇醫生參加', 3], ['三個星期後點？', '食糖丸嗰班多啲人舒服咗', '兩班一樣', '個個都好返', 5], ['作者提醒你乜？', '唔好停咗真藥', '食多啲糖', '唔好信醫生', 8]] }
    ],
    wd: [
      { n: '做研究', w: ['researcher|S|研究員|The researcher asked us ten questions.|研究員問咗我哋十條問題。', 'professor|S|教授|My professor speaks very fast.|我個教授講嘢好快。', 'evidence|O|證據|There is no evidence for that.|呢樣嘢冇證據。', 'sample|O|樣本；試用品|They tested a sample of the water.|佢哋測試咗啲水嘅樣本。', 'survey|O|問卷調查|We did a survey of 200 people.|我哋做咗個二百人嘅調查。', 'findings|S|研究結果|The findings surprised everyone.|研究結果令個個都嚇親。', 'publish|V|發表；出版|She published her first book at sixty.|佢六十歲出版第一本書。', 'participant|S|參加者|Each participant got a free lunch.|每個參加者都有免費午餐。'] },
      { n: '病同藥', w: ['disease|O|疾病|This disease is very rare.|呢種病好罕見。', 'virus|S|病毒|The virus spreads through the air.|呢隻病毒經空氣傳播。', 'cancer|O|癌症|She is getting better after cancer.|佢患癌之後好返緊。', 'symptom|S|病徵|A fever is a common symptom.|發燒係常見病徵。', 'treatment|O|治療|The treatment takes six weeks.|個療程要六個星期。', 'drug|O|藥；毒品|The new drug is safe for children.|隻新藥對小朋友安全。', 'surgery|O|手術|He needs surgery on his knee.|佢膝頭要做手術。', 'cure|V|醫好|No pill can cure a cold.|冇藥醫得好感冒。'] },
      { n: '信唔信得過', w: ['prove|V|證明|Can you prove it?|你證明得到嗎？', 'suggest|V|顯示；建議|The numbers suggest a problem.|啲數字顯示有問題。', 'associated with|C|同…有關|Smoking is associated with many diseases.|食煙同好多病有關。', 'significant|C|明顯；重大|There was a significant change.|有明顯嘅改變。', 'factor|S|因素|Age is an important factor.|年紀係重要因素。', 'reliable|C|可靠|This website is not reliable.|呢個網站唔可靠。', 'exaggerate|V|誇大|He always exaggerates.|佢成日都誇大。', 'conclude|V|得出結論|They concluded that the water was safe.|佢哋嘅結論係啲水安全。'] },
      { n: '食同郁', w: ['diet|O|飲食|A good diet has a lot of vegetables.|好嘅飲食有好多菜。', 'vitamin|O|維他命|Oranges are full of vitamin C.|橙有好多維他命 C。', 'protein|O|蛋白質|Eggs are rich in protein.|蛋有好多蛋白質。', 'calorie|O|卡路里|This cake has 600 calories.|呢件蛋糕有六百卡路里。', 'weight|O|體重；重量|He lost weight after the operation.|佢做完手術後輕咗。', 'lifestyle|O|生活方式|She changed her lifestyle.|佢改變咗生活方式。', 'obese|C|過胖|One in five children is obese.|五個細路有一個過胖。', 'harmful|C|有害|Too much sun is harmful.|曬得太多太陽有害。'] }
    ],
    lo: { t: '一張地圖捉到兇手', from: 'MEDICINE STORIES', head: 'The Map That Caught a Killer', pic: 'map drop', tip: ['搵因果字', '講研究嘅文章，because、so、that was why 後面先係答案。掃呢幾個字，就知點解。'], dm: [3, 'because|so|That was why'],
      s: [['Ten terrible days', '恐怖嘅十日', `
In the summer of 1854, people in Soho, a poor part of London, began to fall ill.=1854 年夏天，倫敦一個窮區蘇豪，開始有人病倒。
The disease was cholera, and it could kill a healthy adult in a few hours.=嗰個病係霍亂，幾個鐘就可以奪去一個健康成年人嘅命。
Within ten days, more than 500 people in a few small streets were dead.=十日之內，幾條細街已經死咗超過五百人。`],
      ['Bad air, everyone said', '個個都話係啲空氣', `
In those days, most doctors believed that diseases spread through bad smells.=嗰陣大部分醫生相信，疾病係靠臭味傳播。
London certainly smelled terrible, so nobody asked many questions.=倫敦的確臭到不得了，所以冇乜人再問落去。
A quiet doctor called John Snow had another idea: he thought the killer was in the water.=有個文靜嘅醫生叫 John Snow，佢有另一個諗法：兇手喺啲水度。`],
      ['Knocking on doors', '逐家逐戶拍門', `
Snow walked from house to house and asked where each family got its water.=Snow 逐間屋行，問每家人喺邊度攞水。
Then he drew a small black line on a map for every person who had died.=跟住每死一個人，佢就喺地圖畫一條細黑線。
The lines were like an arrow: most of them stood around one water pump on Broad Street.=啲線好似支箭咀：大部分都圍住 Broad Street 一個水泵。`],
      ['The people who did not get ill', '冇病到嘅人', `
Near the pump there was a beer factory, yet none of its seventy workers had died.=水泵附近有間啤酒廠，但七十個工人冇一個死。
That was why Snow visited the owner, who explained that the men drank free beer, so they never touched the water.=所以 Snow 去搵老闆，老闆解釋啲工人有免費啤酒飲，所以從來唔掂啲水。
Far away, a woman had died too, because she liked the taste of the Broad Street water and had it sent to her home.=好遠嗰邊亦有個女人死咗，因為佢鍾意 Broad Street 啲水嘅味道，叫人送到屋企。`],
      ['A small thing with a big result', '細動作，大結果', `
Snow showed his evidence to the local council, and the next day the handle was taken off the pump.=Snow 將證據俾地方議會睇，第二日就拆走水泵個手柄。
The disease was already slowing down, and many experts still refused to believe him.=嗰陣個病已經開始減慢，好多專家仲係唔肯信佢。
Years after his death, science proved him right, and today his map is in almost every book about public health.=佢死咗好多年之後，科學證明佢啱，而家講公共衛生嘅書幾乎本本都有佢張地圖。`]],
      q: [['sec', '想知啲人以前以為個病點傳，睇邊段？', 1], ['sec', '邊段講佢點樣畫地圖？', 2], ['head', 4, ['A small thing with a big result', 'How to make your own beer', 'The best water in London']], ['line', '啤酒廠啲工人點解冇事？', 3, 1, 'so 前面：佢哋飲免費啤酒，唔掂啲水。'], ['line', '啲線圍住乜嘢？', 2, 2, '冒號後面：圍住 Broad Street 一個水泵。'], ['line', '議會第二日做咗乜？', 4, 0, '搵 the next day：拆走水泵個手柄。'], ['sum', '成篇文想講乜？', '一個醫生用地圖證明個病由水嚟', '倫敦啲空氣好臭', '飲啤酒會長命']] },
    pe: { t: '研究句子好多衫', tip: ['剝走邊啲人、點樣做', '研究新聞嘅主角着好多件衫：幾多人、幾多歲、跟咗幾耐。先搵佢哋「發現」咗乜，其餘摺起。'], s: [
      ['S! Children~細路|D who grew up in homes with more than eighty books~屋企有超過八十本書嘅|V! did~做得|C! better~好啲|A in reading tests~喺閱讀測驗|M at the age of fifteen,~十五歲嗰陣|M even when their parents had left school early.~就算父母好早離開學校', '屋企有超過八十本書嘅細路，十五歲嗰陣閱讀測驗成績好啲，就算父母好早離開學校都係。', '係邊啲細路？', 1, ['屋企多書，閱讀測驗好啲', '父母要讀返書', '十五歲先開始讀書']],
      ['S! The new drug,~隻新藥|D which has been tested on 3,000 patients in six countries,~喺六個國家三千個病人度試過|V! cut~減低|O! the risk of a second heart attack~再次心臟病發嘅風險|M by almost a third,~差唔多三分之一|N the researchers reported.~研究員報告', '研究員報告，隻喺六個國家三千個病人度試過嘅新藥，將再次心臟病發嘅風險減低差唔多三分之一。', '試過幾多人？', 1, ['新藥減低心臟病再發嘅風險', '新藥引致心臟病', '六個國家禁止隻藥']],
      ['M After watching more than 2,000 people for twenty years,~觀察咗二千幾人二十年之後|S! a team at Northfield University~Northfield 大學一個團隊|V! has concluded~得出結論|N! that good friends protect our health~好朋友保障我哋健康|M almost as much as giving up smoking.~差唔多同戒煙一樣咁有用', 'Northfield 大學一個團隊觀察咗二千幾人二十年，結論係好朋友對健康嘅保障，差唔多同戒煙一樣咁大。', '跟咗佢哋幾耐？', 0, ['好朋友對健康好有用', '食煙嘅人朋友多', '大學唔准食煙']],
      ['S! None of the vitamins~嗰啲維他命冇一隻|D that people buy to stop a cold~啲人買嚟防感冒嘅|V! made~令到|O! any difference~有分別|M in a study of 700 office workers,~喺七百個文員嘅研究入面|M half of whom took a sugar pill without knowing it.~當中一半人唔知自己食緊糖丸', '一個有七百個文員參加嘅研究發現，啲人買嚟防感冒嘅維他命，冇一隻有分別；當中一半人唔知自己食緊糖丸。', '邊啲人參加？', 4, ['維他命防唔到感冒', '文員唔准食糖', '感冒要食維他命']],
      ['M Although the results look exciting,~雖然結果睇落好令人興奮|S! Dr Cole,~Cole 醫生|D who did not take part in the study,~佢冇參加呢個研究|V! warned~提醒|N! that it was too early to change what we eat,~要改變飲食仲太早|M because only forty people had been tested.~因為得四十個人試過', '雖然結果好令人興奮，但冇參加研究嘅 Cole 醫生提醒，得四十個人試過，要改變飲食仲太早。', '點解仲太早？', 5, ['唔好咁快改變飲食', '四十歲要改變飲食', 'Cole 醫生做咗呢個研究']]] },
    ru: { t: '一個月唔食糖', head: 'My Month Without Sugar', pic: 'cup cross', b: `
My doctor looked at the numbers and then looked at me.=我個醫生望吓啲數字，再望吓我。
"Mr Wong," he said, "how much sugar do you eat?"=「王先生，」佢話：「你食幾多糖㗎？」
"Not much," I said. That was not true.=「唔多，」我話。呢句唔係真嘅。
So I made a plan. For one month, I would eat no sugar.=所以我定咗個計劃：一個月唔食糖。

The first week was terrible.=第一個星期好慘。
I had a bad head every day, and I was angry with everyone.=我日日頭痛，對個個都發脾氣。
My wife said, "Please, eat a cake!"=我太太話：「唔該你食件蛋糕啦！」
I started to read the back of every box in the kitchen.=我開始睇廚房每個盒背面。
There was sugar in the bread, the sauce and even the soup.=麵包有糖，醬汁有糖，連湯都有糖。

In the second week, I slept better.=第二個星期，我瞓得好啲。
In the third week, something strange happened. I ate an apple, and it was very, very sweet.=第三個星期發生咗件怪事：我食咗個蘋果，覺得好甜好甜。
Had apples always been like this?=蘋果係咪一直都係咁㗎？

On the last day, I went back to the doctor.=最後一日，我返去見醫生。
The numbers were better, and he was happy.=啲數字好咗，佢好開心。
Then I went to my old cafe and asked for my old coffee, with three sugars.=之後我去返舊時間 cafe，叫返舊時嗰杯咖啡，三包糖。
I could not finish it.=我飲唔晒。
"Is something wrong?" asked the girl.=「係咪有問題？」個女仔問。
"No," I said. "The coffee is the same. I am the one who has changed."=「唔係，」我話：「杯咖啡冇變，變咗嘅係我。」`,
      q: [['佢點解戒糖？', '醫生見到啲數字唔好', '太太叫佢', '糖太貴'], ['第一個星期點？', '頭痛，成日發脾氣', '瞓得好好', '好開心'], ['第三個星期有乜怪事？', '覺得蘋果好甜', '唔識食嘢', '見到鬼'], ['最後杯咖啡點？', '佢飲唔晒', '佢飲咗三杯', '冇晒糖']] }
  });

  /* ═════ 第 33 站 經濟 ═════ */
  S(33, {
    st: { n: '經濟', can: '加息、物價、裁員嘅新聞睇得明，知道對自己荷包有乜影響。', st: [37], art: 's33',
      more: ['加價信邊個位要留意', '圖表同文字一齊睇', '公司講嘅原因信唔信得過'] },
    tr: { n: '一條橫線', idea: '兩個字中間有條橫線，就係夾埋做一個意思。由尾睇返去頭：self-employed，employed 係請人，self 係自己：自己請自己。',
      ex: ['She is *self-employed*, so she has no boss.', '自己請自己：自己做老闆。', 'has no boss'],
      l: [
        { n: '由尾睇起', s: [
          ['These *energy-saving* bulbs cut our bill by half.', '呢啲慳電膽令電費少咗一半。', ['慳電嘅', '好貴嘅', '好光嘅'], 'cut our bill by half', '尾係 saving（慳），頭係 energy（能源）。'],
          ['The drinks are *duty-free*, so you pay no tax.', '啲飲品免稅，唔使俾稅。', ['免稅', '唔使返工', '免費任飲'], 'pay no tax', 'free ＝唔使，duty ＝稅。'],
          ['This is a *cash-only* shop, so put your card away.', '呢間舖只收現金，收返張卡啦。', ['只收現金', '冇現金', '只收卡'], 'put your card away', 'only ＝淨係，cash ＝現金。'],
          ['It was a *record-breaking* year: the shop had never sold so much.', '今年破咗紀錄：間舖從未賣過咁多。', ['破紀錄', '好普通', '好慘淡'], 'had never sold so much', 'breaking ＝打破，record ＝紀錄。'],
          ['We need a *long-term* plan, not one for this week.', '我哋要一個長遠計劃，唔係淨係諗呢個星期。', ['長遠', '臨時', '好長條'], 'not one for this week', 'term ＝時期，long ＝長。'],
          ['It is a *family-run* hotel: the mother cooks and the son drives the bus.', '呢間酒店由一家人打理：媽媽煮飯，個仔揸車。', ['一家人打理', '淨係招待家庭', '好大間'], 'the mother cooks', 'run 可以係「打理」，family ＝家庭。']] },
        { n: '一眼睇出個樣', s: [
          ['He left a *well-paid* job at the bank to grow vegetables.', '佢辭咗銀行份高薪工，去種菜。', ['人工高', '好辛苦', '冇錢收'], 'at the bank', 'well ＝好，paid ＝俾錢：人工好。'],
          ['They sell *ready-made* meals for people with no time to cook.', '佢哋賣現成飯餐，俾冇時間煮飯嘅人。', ['現成', '要自己煮', '好鹹'], 'no time to cook', 'made ＝整好，ready ＝準備好。'],
          ['The *once-busy* street now has only two shops.', '以前好旺嘅街，而家得返兩間舖。', ['以前好旺', '而家好旺', '一星期一次'], 'now has only two shops', 'once ＝曾經。now 同佢相反。'],
          ['He gave a *half-hearted* smile and looked away.', '佢勉強笑咗一下，望咗去第二度。', ['勉強', '好開心', '心臟病'], 'looked away', '得半個心：唔係真心笑。'],
          ['The *eye-catching* red sign made everyone stop.', '個搶眼嘅紅色牌令個個都停低。', ['搶眼', '眼痛', '細細個'], 'made everyone stop', 'catching ＝捉住，eye ＝眼。'],
          ['We took a *cost-cutting* step and turned off half the lights.', '我哋為咗慳錢，熄咗一半燈。', ['慳成本', '加人工', '搬舖'], 'turned off half the lights', 'cutting ＝減，cost ＝成本。']] }] },
    tx: [
      { k: 'news', t: '又加息', head: 'Home Loans to Cost More From Monday', pic: 'home money arrow', b: `
S The Central Bank|V raised|O interest rates|M by a quarter of a point|M on Thursday,|M for the third time this year.=中央銀行星期四加息 0.25 厘，今年第三次。
S Its chief, Daniel Moy,|V said|N that *the move* would help to *bring down* prices,|D which have gone up by 5% since last winter.=行長 Daniel Moy 話，呢一步有助壓低物價；物價由上個冬天到而家升咗 5%。

- What does this mean for you?=對你有乜影響？
M If you have a home loan of two million dollars,|S you|V will pay|O about $290 more|M each month.=如果你有二百萬樓宇貸款，每個月要俾多大約 $290。
M If you have *savings*,|S the news|V is|C better,|M because your bank should pay you a little more.=如果你有積蓄，就係好消息，因為銀行應該會俾多少少利息你。

- "Families|V are already *cutting back on*|O meat and milk,"|S Rita Ng, who runs a food bank,|V said.=「啲家庭已經慳到肉同奶都少買，」食物銀行負責人 Rita Ng 話。
- "They|V cannot wait|M until next year|M for prices to fall."=「佢哋等唔到出年先減價。」`,
        w: [['the move', 20, ['加息呢個決定', '搬屋', '郁一郁'], 'raised interest rates', '上一句講加息，the move 就係指返佢。'], ['bring down', 25, ['壓低', '推高', '拎落樓'], 'have gone up by 5%', 'down 向下：令物價跌返落嚟。'], ['savings', 14, ['積蓄', '慳電', '救命'], 'your bank should pay you', 'save 儲錢，變做 savings：儲落嘅錢。'], ['cutting back on', 25, ['減少', '剪返落嚟', '買多啲'], 'meat and milk', 'cut 係減，back 係縮返：買少咗。']],
        q: [['中央銀行做咗乜？', '加息', '減息', '派錢', 0], ['有樓宇貸款嘅人會點？', '每月俾多啲', '每月俾少啲', '唔使再俾', 3], ['Rita Ng 擔心乜？', '啲家庭慳到肉都少買', '銀行冇錢', '啲奶唔新鮮', 5]] },
      { k: 'line', t: '蛋點解貴', head: 'Why Did Eggs Get So Expensive?', cap: 'A box of ten eggs', pre: '$', pic: 'egg graph', b: `
M For years,|S the price of eggs|V hardly moved.=好多年嚟，蛋價幾乎冇郁過。
M Then, in 2023,|S a bird disease|V *wiped out*|O millions of chickens,|- and|S prices|V shot up.=到 2023 年，一種雀鳥病令幾百萬隻雞死晒，蛋價急升。
# 2021|18=2021 年，$18
# 2022|19=2022 年，$19
# 2023|27=2023 年，$27
# 2024|36=2024 年，$36
# 2025|24=2025 年，$24
M At the *peak*,|S a box of ten|V cost|O $36,|M twice as much as three years earlier.=最貴嗰陣，一盒十隻賣 $36，係三年前嘅兩倍。
S Some shops|V sold|O only one box|A to each customer.=有啲舖頭每個客限買一盒。
S Prices|V have *eased*|M since then,|M as farms have raised new birds.=農場養返新雞，價錢之後回落咗。
- Even so,|S a box|V still costs|O a third more|M than it did in 2021.=就算係咁，一盒蛋仲係貴過 2021 年三分之一。`,
        w: [['wiped out', 25, ['殺晒', '抹乾淨', '養大咗'], 'a bird disease', 'out ＝冇咗。雞病令啲雞死晒。'], ['peak', 21, ['最高嗰陣', '山頂纜車', '開頭'], '$36', '$36 係成個圖最高嗰點。'], ['eased', 21, ['回落', '升得更快', '冇變'], 'farms have raised new birds', '圖入面由 $36 跌到 $24：回落。']],
        q: [['2023 年點解會起價？', '雞有病，死咗好多', '農民罷工', '多咗人食蛋', 1], ['最貴嗰陣，舖頭點做？', '每人限買一盒', '唔再賣蛋', '送蛋', 8], ['而家同 2021 年比點？', '貴三分之一', '一樣', '平咗一半', 10]] },
      { k: 'mail', t: '加價通知', from: 'Harbour Broadband', sub: 'Changes to your Home 300 plan', pic: 'wifi money', b: `
- Dear customer,=親愛嘅客戶：
M From 1 March,|S the price of your plan|V will go up|M from $138 to $158 a month.=由三月一號起，你個計劃由每月 $138 加到 $158。
S This|V is|C our first increase in three years,|- and|S it|V will help|O us|V to *keep pace with*|O rising costs.=呢次係我哋三年嚟第一次加價，幫我哋追得上不斷上升嘅成本。

- What you get=你有乜著數
M To thank you for staying with us,|S we|V will double|O your internet speed|M at no extra charge.=多謝你一直支持，我哋會將你嘅上網速度加快一倍，唔另外收費。
S The change|V is|C *automatic*,|- so|S you|V do not need|V to do|O anything.=呢個改動會自動生效，你乜都唔使做。

- If you do not agree=如果你唔同意
S You|V may end|O your contract|M without a fee|M by writing to us before 20 February.=二月二十號之前寫信俾我哋，就可以免費終止合約。
M After that date,|S a charge of $400|V will *apply*.=過咗嗰日，就要收 $400。`,
        w: [['keep pace with', 7, ['追得上', '行得慢過', '停低等'], 'rising costs', '成本升緊，價錢都要跟住升：追得上。'], ['automatic', 5, ['自動', '要申請', '好貴'], 'do not need to do anything', 'so 後面解釋：你乜都唔使做。'], ['apply', 8, ['生效，要收', '申請', '搽藥膏'], 'a charge of $400', 'apply 平時係申請。講收費，就係「適用」。']],
        q: [['每個月要俾多幾多？', '$20', '$138', '$400', 1], ['想免費走，要點做？', '二月二十號前寫信', '打電話投訴', '乜都唔使做', 7], ['乜都唔做會點？', '自動加價同加快速度', '即刻斷網', '要俾 $400', 5]] },
      { k: 'news', t: '漢堡包量錢', head: 'The Burger That Measures Money', pic: 'globe plate money', b: `
M In 1986,|S a British magazine|V invented|O a *light-hearted* way to compare money around the world:|- the price of a hamburger.=1986 年，一本英國雜誌諗出一個輕鬆方法，嚟比較世界各地嘅錢：睇漢堡包幾錢。
S The same burger|V is sold|A in about a hundred countries,|M with the same meat, bread and sauce.=同一款漢堡包喺大約一百個國家有賣，肉、麵包、醬汁都一樣。

M *In theory*,|S it|V should cost|O the same|A everywhere.=理論上，到處都應該一樣價。
M In practice,|S it|V might cost|O six dollars|A in one country|- and|O three|A in another.=實際上，喺一個國家可能六蚊，第二個國家就三蚊。
S That|V suggests|N that your money buys more in the second country.=即係你啲錢喺第二個國家買到多啲嘢。

- Of course,|S the test|V is not|C perfect,|M because rent and wages are hidden inside every burger.=當然呢個方法唔完美，因為每個漢堡包入面，都收埋咗租金同人工。
- Still,|S it|V has taught|O students|O more about money|M than many *heavy* books.=不過佢教識學生嘅金錢知識，多過好多沉悶嘅書。`,
        w: [['light-hearted', 33, ['輕鬆得意', '心臟病', '好沉重'], 'the price of a hamburger', '個心輕鬆：用漢堡包嚟計錢，幾得意。'], ['In theory', 15, ['理論上', '喺戲院', '好耐以前'], 'In practice', '下一句 In practice（實際上）同佢相對。'], ['heavy', 29, ['沉悶難讀', '好新', '好平'], 'books', '個漢堡包好易明，同佢比，啲書就好難讀。']],
        q: [['呢個方法比較乜？', '同一個漢堡包喺各地幾錢', '邊個漢堡包好食', '邊本雜誌好睇', 0], ['漢堡包喺一個國家平啲，即係點？', '你啲錢喺嗰度買到多啲嘢', '嗰度啲包細啲', '嗰度冇人食', 4], ['呢個方法有乜唔完美？', '價錢入面有租金同人工', '得一個國家有賣', '冇人識整', 5]] },
      { k: 'news', t: '玩具廠結業', head: 'Toy Factory to Close After 62 Years', pic: 'building cross', b: `
S Lundo,|D which has made wooden toys in Harwick since 1964,|V will close|O its last factory there|M in June,|M with the loss of 240 jobs.=1964 年起喺 Harwick 整木玩具嘅 Lundo，六月會閂埋嗰度最後一間廠，240 人冇咗份工。
S Workers|V were told|M by video call|M on Monday morning,|M while some of them were still taking off their coats.=星期一朝早，員工喺視像通話入面收到消息，有啲人仲除緊褸。

S The company|V *blames*|O cheap imports and the rising price of wood.=公司怪平價入口貨，同木材不斷加價。
- "We|V *held on*|M as long as we could,"|S chief executive Karin Holt|V said.=「我哋已經撐到最盡，」行政總裁 Karin Holt 話。
- Yet|S Lundo|V made|O a profit of four million dollars|M last year,|- and|S Ms Holt's own pay|V rose|M by a fifth.=但 Lundo 上年賺咗四百萬，Holt 自己嘅人工仲加咗兩成。

S Staff|V have voted|V to *walk out*|M from next Tuesday.=員工投票決定，下星期二開始罷工。
- "My hands|V know|O this job,"|S Tom Reed, who has painted faces on toys for thirty-one years,|V said.|- "They|V do not know|O any other."=「我對手識做呢份工，」幫玩具畫面畫咗三十一年嘅 Tom Reed 話：「其他嘢佢哋唔識。」
S The town council|V is looking for|O a buyer,|- but|S time|V is *running short*.=鎮議會搵緊買家，但時間唔多。`,
        w: [['blames', 22, ['怪責', '多謝', '入口'], 'cheap imports and the rising price', '閂廠總要有原因，公司就怪呢兩樣嘢。'], ['held on', 25, ['撐住', '拎住電話', '即刻放棄'], 'as long as we could', '盡力撐到最耐：held on。'], ['walk out', 25, ['罷工', '出街行吓', '加班'], 'Staff have voted', '投票決定一齊行出去：罷工。'], ['running short', 7, ['唔多夠', '跑得慢', '好長'], 'but', 'but 轉彎：搵緊買家，不過時間唔夠。']],
        q: [['員工點樣知道？', '星期一朝早視像通話', '收到信', '睇報紙', 1], ['邊樣嘢令人覺得公司唔老實？', '上年有錢賺，老闆仲加人工', '木好貴', '員工太多', 4], ['個鎮做緊乜？', '搵人買間廠', '起新廠', '派錢俾員工', 7]] }
    ],
    wd: [
      { n: '升定跌', w: ['soar|V|急升|Rents soared last summer.|上個夏天租金急升。', 'plunge|V|急跌|Sales plunged after the news.|消息一出，銷量急跌。', 'decline|V|下跌；衰退|The number of birds is declining.|雀鳥數目不斷下跌。', 'recover|V|恢復；好返|The shop recovered after the storm.|風暴之後，間舖慢慢恢復。', 'peak|S|頂峰|Traffic reaches its peak at six.|六點係塞車最勁嗰陣。', 'steady|C|平穩|She has a steady job.|佢有份穩定嘅工。', 'sharply|M|大幅咁|Prices fell sharply in May.|五月價錢大跌。', 'remain|V|維持；仍然|The price remains the same.|價錢維持一樣。'] },
      { n: '你啲錢', w: ['income|O|收入|Their income is low.|佢哋收入好低。', 'wage|O|工資|The wage is $60 an hour.|工資係每個鐘 $60。', 'loan|O|貸款|He took out a loan to buy a car.|佢借咗筆貸款買車。', 'inflation|S|通脹|Inflation makes food more expensive.|通脹令食物貴咗。', 'interest rate|S|利率|The interest rate is 3%.|利率係三厘。', 'pension|O|退休金|My aunt lives on her pension.|我阿姨靠退休金生活。', 'afford|V|負擔得起|We cannot afford a new sofa.|我哋買唔起新梳化。', 'share|O|股份；一份|He sold his shares last week.|佢上星期賣咗啲股份。'] },
      { n: '公司新聞', w: ['chief executive|S|行政總裁|The chief executive left in May.|行政總裁五月走咗。', 'investor|S|投資者|Investors are worried.|投資者好擔心。', 'launch|V|推出|They will launch a new phone.|佢哋會推出新電話。', 'competition|O|競爭；比賽|There is a lot of competition.|競爭好大。', 'strike|V|罷工|The drivers may strike on Friday.|司機星期五可能罷工。', 'lay off|V|裁員|The company laid off fifty people.|公司裁咗五十人。', 'go bankrupt|V|破產|The airline went bankrupt.|間航空公司破咗產。', 'workforce|S|全體員工|Half of the workforce is over fifty.|員工有一半過咗五十歲。'] },
      { n: '政府點做', w: ['boost|V|推動；增加|The new bridge will boost trade.|條新橋會推動貿易。', 'reduce|V|減少|We must reduce waste.|我哋一定要減少浪費。', 'shortage|O|短缺|There is a shortage of nurses.|護士短缺。', 'scheme|O|計劃|The scheme helps young families.|呢個計劃幫年輕家庭。', 'unemployment|S|失業（率）|Unemployment is falling.|失業率跌緊。', 'ease|V|舒緩|This tea will ease the pain.|呢杯茶可以舒緩痛楚。', 'burden|O|負擔|The debt is a heavy burden.|筆債係個好重嘅負擔。', 'introduce|V|推出；介紹|The city will introduce a new tax.|個市會推出新稅。'] }
    ],
    lo: { t: '一句笑話搞到冇貨', from: 'MONEY MATTERS', head: 'The Shortage That Began With a Joke', pic: 'shop question', tip: ['一段一句', '每讀完一段，停一停，用自己說話講返一句大意。講唔到，就再睇一次嗰段。'], dm: [3, 'The shortage was real only because everyone believed in it\\.'],
      s: [['A nervous winter', '人心惶惶嘅冬天', `
At the end of 1973, people in the United States were worried about almost everything.=1973 年尾，美國人差唔多乜都擔心。
The price of oil had jumped, and there were long lines of cars at every petrol station.=油價急升，每個油站都有長長嘅車龍。
Newspapers warned about a new shortage nearly every week.=報紙差唔多個個星期都警告有嘢短缺。`],
      ['One joke on television', '電視上一句笑話', `
On 19 December, the host of a famous late-night show found a small news story about toilet paper.=十二月十九號，一個出名深夜節目嘅主持，搵到一則講廁紙嘅細新聞。
He told his audience that it was disappearing from the shops, and everybody laughed.=佢同觀眾講，廁紙喺舖頭就快絕跡，個個都笑。
But about twenty million people were watching at home, and not all of them knew it was a joke.=但係大約有二千萬人喺屋企睇緊，唔係個個都知係講笑。`],
      ['The morning after', '第二朝', `
By noon the next day, shops all over the country had nothing left.=第二日中午，全國啲舖頭已經賣晒。
People who had never bought more than one pack at a time were filling their cars.=以前一次最多買一包嘅人，而家成車咁買。
Those who came late saw the empty shelves, and that was all the proof they needed.=遲到嘅人見到空晒嘅貨架，已經覺得證據確鑿。`],
      ['A joke comes true', '笑話成真', `
In fact, the factories had never stopped, and there was plenty of paper for everyone.=其實啲廠從來冇停過，廁紙多到夠晒大家用。
The shortage was real only because everyone believed in it.=短缺會變成真，只係因為個個都信。
Some shops allowed only two rolls for each customer, but this rule made people even more nervous.=有啲舖每人限買兩卷，但呢條規矩令大家更加緊張。`],
      ['Why it keeps coming back', '點解次次都再嚟', `
The host explained on television that he had been joking, and after some weeks the shelves were full again.=主持喺電視解釋佢講笑咋，幾個星期之後，貨架又滿返。
The same thing had happened in Japan a few weeks earlier, and in 2020 it happened again almost everywhere.=幾個星期之前，日本都發生過同樣嘅事；到 2020 年，差唔多到處都再嚟一次。
The lesson is simple: when enough people are afraid of a shortage, they create one.=道理好簡單：夠多人驚短缺，就真係會短缺。`]],
      q: [['sec', '想知第二日舖頭點，睇邊段？', 2], ['sec', '邊段講啲廠其實冇停過？', 3], ['head', 0, ['A nervous winter', 'A quiet summer', 'How to find cheap oil']], ['line', '嗰晚大約幾多人睇緊？', 1, 2, '搵大數字：about twenty million people。'], ['line', '每人限買兩卷，結果點？', 3, 2, 'but 後面：令大家更加緊張。'], ['line', '最後學到乜道理？', 4, 2, '搵 The lesson is simple：後面就係。'], ['sum', '成篇文想講乜？', '夠多人信有短缺，就真係會短缺', '廁紙係邊個發明', '電視節目好好笑']] },
    pe: { t: '錢嘅長句', tip: ['啲數字先摺起', '經濟新聞一句可以有三、四個數字。先搵邊樣嘢升定跌，數字留返最後先打開。'], s: [
      ['S! The price of rice,~米價|D which feeds more than half of the people in the world,~養活世界一半以上人口|V! rose~升咗|M by 14%~升咗 14%|M between January and March,~一月到三月之間|M the biggest jump in fifteen years.~十五年嚟最大升幅', '養活世界一半以上人口嘅米，一月到三月之間價錢升咗 14%，係十五年嚟最大升幅。', '幾時升？', 4, ['米價升咗', '米唔夠食', '一月落大雨']],
      ['M With fewer tourists arriving since the spring,~春天開始遊客少咗|S! small hotels~細酒店|D that borrowed money to build new rooms~借錢起新房嗰啲|V! are finding~覺得|O! it~（件事）|C! hard to pay back their loans.~好難還到貸款', '春天開始遊客少咗，借錢起新房嘅細酒店，而家好難還到貸款。', '點解還唔到？', 0, ['細酒店好難還錢', '遊客唔鍾意新房', '酒店春天先開門']],
      ['S! The company,~間公司|D which was once the largest camera maker in the world,~曾經係世界最大嘅相機廠|V! went bankrupt~破產|M last month~上個月|M because it had not understood how quickly phones would replace its products.~因為佢睇唔到電話會咁快取代佢啲產品', '曾經係世界最大相機廠嘅公司，上個月破產，因為佢睇唔到電話會咁快取代佢啲產品。', '點解會破產？', 4, ['一間相機公司破產', '電話公司買咗間相機廠', '相機又再流行']],
      ['M Even though unemployment has fallen for six months in a row,~雖然失業率連跌六個月|S! more than a third of workers~超過三分之一嘅工人|D under the age of twenty-five~二十五歲以下嘅|V! say~話|N! that they cannot afford to leave their parents\' home.~佢哋冇錢搬離父母屋企', '雖然失業率連跌六個月，但二十五歲以下嘅工人，有超過三分之一話冇錢搬離父母屋企。', '係邊啲工人？', 2, ['好多後生冇錢搬出去住', '失業率升咗六個月', '父母想啲後生搬走']],
      ['S! Drivers at four of the city\'s five bus companies~市內五間巴士公司其中四間嘅司機|V! will strike~會罷工|M from Monday,~由星期一開始|M unless the owners agree by midnight on Sunday~除非老闆星期日半夜前同意|O to a pay rise of at least 6%.~加人工最少 6%', '市內五間巴士公司，其中四間嘅司機由星期一開始罷工，除非老闆星期日半夜前同意加人工最少 6%。', '點樣先唔使罷工？', 3, ['巴士司機準備罷工', '巴士加價 6%', '老闆已經加咗人工']]] },
    ru: { t: '阿爺嘅遮', head: "Grandpa's Umbrellas", pic: 'umbrella rain', b: `
My grandfather sold umbrellas outside the station for forty years.=我阿爺喺車站外面賣遮，賣咗四十年。
When the sun was out, he sat on a box and read the paper.=出太陽嗰陣，佢坐喺個箱上面睇報紙。
When it rained, everyone wanted an umbrella at the same time.=一落雨，個個同一時間都想要把遮。

One day, a man in a nice suit stopped to buy one.=有一日，一個著靚西裝嘅男人停低買遮。
It was raining hard, and there were only five left.=嗰陣落緊大雨，得返五把。
"Why is it only twenty dollars?" the man asked. "You could ask for fifty today. People would pay."=「點解只係賣二十蚊？」個男人問：「你今日可以收五十，啲人都會俾。」
My grandfather smiled. "On sunny days, it is thirty," he said.=阿爺笑咗：「好天嗰陣賣三十，」佢話。
The man did not understand. "That is bad business!"=個男人唔明：「咁做生意唔得㗎！」

"On a sunny day," said my grandfather, "you buy an umbrella because you like it.=「好天嗰陣，」阿爺話：「你買遮係因為你鍾意。
On a rainy day, you buy it because you need it.=落雨嗰陣，你買遮係因為你需要。
I do not want to make money from people who are wet and cold."=我唔想賺啲又濕又凍嘅人嘅錢。」

The man paid and walked away. But he came back the next week, and the week after that.=個男人俾咗錢就走。但下個星期佢返咗嚟，再下個星期又嚟。
He bought umbrellas for his wife, his boss and everyone in his office.=佢買遮俾太太、老闆，同埋寫字樓每一個人。
"It is not even raining," said my grandfather.=「都冇落雨，」阿爺話。
"I know," said the man. "I just like to buy things from you."=「我知，」個男人話：「我只係鍾意幫襯你。」

My grandfather never got rich. But when he died, it rained, and three hundred people came.=阿爺從來冇發達。但佢走嗰日落雨，嚟咗三百人。
Every one of them had one of his umbrellas.=個個都擔住佢賣嘅遮。`,
      q: [['阿爺幾時賣得平啲？', '落雨嗰陣', '好天嗰陣', '夜晚'], ['點解佢咁做？', '唔想賺濕晒嗰啲人嘅錢', '把遮唔好', '想快啲收工'], ['著西裝個男人之後點？', '成日返嚟買', '冇再嚟過', '開咗間遮舖'], ['阿爺走嗰日嚟咗幾多人？', '三百人', '五個人', '冇人嚟']] }
  });

  /* ═════ 第 34 站 心理 ═════ */
  S(34, {
    st: { n: '心理', can: '講習慣、壓力、情緒嘅文章睇得明，用得返喺自己身上。', st: [38], art: 's34',
      more: ['點樣先養成到習慣', '作者係勸你定係鬧你', '出名嘅實驗信唔信得過'] },
    tr: { n: '愈講愈勁', idea: '英文鍾意一級一級咁加碼。見到 even、in fact、not just … but，後面個字一定勁過前面嗰個。識前面，就估到後面。',
      ex: ['He was not just tired but *exhausted*.', '唔止攰，仲要勁過攰：攰到冇晒力。', 'not just tired but'],
      l: [
        { n: '勁過前面', s: [
          ['The soup was hot, in fact *scalding*.', '啲湯好熱，熱到燙親。', ['熱到燙親', '有少少暖', '凍咗'], 'hot, in fact', 'in fact 加碼：勁過 hot。'],
          ['It was not just big; it was *colossal*.', '佢唔止大，係巨大。', ['巨大', '細細個', '中碼'], 'not just big', 'not just big：勁過大。'],
          ['She was angry, even *furious*, when she saw the bill.', '佢見到張單好嬲，簡直嬲到爆。', ['嬲到爆', '有啲悶', '好開心'], 'angry, even', 'even 加碼：勁過 angry。'],
          ['The film was bad, perhaps even *dreadful*.', '套戲好差，可能仲差到極。', ['差到極', '都幾好', '好長'], 'bad, perhaps even', '勁過 bad：差到極。'],
          ['I was not only surprised but *astonished*.', '我唔止意外，直頭嚇到呆咗。', ['嚇到呆咗', '早就知', '好眼瞓'], 'not only surprised but', '勁過 surprised。'],
          ['The kitchen was clean, in fact *immaculate*: you could eat off the floor.', '廚房好乾淨，乾淨到一塵不染，喺地下食嘢都得。', ['一塵不染', '有啲亂', '好細'], 'clean, in fact|eat off the floor', '勁過 clean：地下都食得。']] },
        { n: '輕啲定重啲', s: [
          ['He was not afraid, only a little *uneasy*.', '佢唔係驚，只係有少少唔安樂。', ['有少少唔安樂', '嚇到死', '好興奮'], 'not afraid, only a little', 'only a little：弱過 afraid。'],
          ['The pay is not great, but it is *adequate*.', '人工唔算高，但都夠用。', ['都算夠', '高到離譜', '一蚊都冇'], 'not great, but', '唔係好好，但都過得去。'],
          ["I don't hate the song. I just find it a bit *dull*.", '我唔係憎首歌，只係覺得有少少悶。', ['有啲悶', '好好聽', '好嘈'], "don't hate|a bit", '弱過 hate：少少悶。'],
          ['First came a whisper, then a voice, then a *roar*.', '一開始係細細聲，跟住係人聲，之後係大吼。', ['大吼', '更細聲', '冇聲'], 'a whisper, then a voice', '一級一級大聲：最後係大吼。'],
          ['Warm, hot, *sweltering*: each day was worse than the last.', '暖、熱、焗到死：一日衰過一日。', ['熱到死', '好涼爽', '好凍'], 'Warm, hot|worse than the last', '一級勁過一級。'],
          ['From *hamlet* to village to town, the road got wider.', '由細村仔去到村，再去到鎮，條路愈嚟愈闊。', ['細村仔', '大城市', '個海'], 'to village to town', '下一級係 village，前面嗰個就仲細。']] }] },
    tx: [
      { k: 'forum', t: '瞓前停唔到手', from: 'BETTER DAYS', head: "I can't put my phone down at night", heads: [['Kelly', '5 h', 64], ['Peter', '4 h', -8], ['Dr Lam', '2 h', 131]], pic: 'phone moon', b: `
S I|V am|C exhausted|- and|S I|V want|V to sleep,|- yet|S I|V lie|A there|M looking at my phone until two.=我好攰、好想瞓，但係攤喺度望電話望到兩點。
S It|V is not|N that the videos are good.|S I|V just cannot *bring myself to*|V stop.=唔係啲片好睇，係我點都停唔到手。

S You|V simply have|O no willpower.|V Put|O the phone|A down.|S It|V is not|C *rocket science*.=你就係冇意志力。放低個電話啦，又唔係好難。

S It|V is|C not so much a weak will as a strong *cue*.=與其話意志力弱，不如話個提示太強。
S Your bed|V has become|O the signal|D that tells your brain to pick up the phone.=你張床變咗個信號，叫你個腦拎起電話。
V Leave|O it|A in the kitchen|- and|V buy|O a cheap alarm clock.=將電話擺喺廚房，買個平鬧鐘。
S You|V do not have to fight|O a habit|M if you never meet it.=撞唔到個習慣，就唔使同佢打交。`,
        w: [['bring myself to', 24, ['迫到自己', '帶埋自己', '買俾自己'], 'cannot|until two', '攰到死都停唔到：迫唔到自己停。'], ['rocket science', 17, ['好難嘅事', '太空火箭', '科學堂'], 'simply', '唔係真係講火箭。佢覺得好簡單。'], ['cue', 20, ['提示', '藥', '朋友'], 'the signal', '下一句換個名再講：the signal。']],
        q: [['Kelly 有乜問題？', '夜晚停唔到手望電話', '電話壞咗', '唔攰', 0], ['Peter 點睇？', '覺得佢冇意志力', '覺得好慘', '叫佢睇醫生', 2], ['Lam 醫生教佢點做？', '將電話擺喺廚房', '食藥', '睇悶啲嘅片', 5]] },
      { k: 'news', t: '一粒糖嘅實驗', head: 'The Sweet That Could Not See the Future', pic: 'kid plate clock', b: `
M Around 1970,|S scientists in California|V put|O a sweet|A in front of four-year-old children|- and|V made|O them|O an offer.=1970 年左右，加州嘅科學家喺四歲細路面前擺一粒糖，同佢哋傾個條件。
S They|V could eat|O it|M now,|- or|V wait|M for fifteen minutes|- and|V get|O two.=佢哋可以而家食，或者等十五分鐘，攞兩粒。

M Years later,|S those who had waited|V seemed to do|C better|A at school.=多年後，等到嗰啲細路，讀書好似叻啲。
S The test|V became|C famous,|- and|S worried parents|V began|V to teach|O their children|O *self-control*.=呢個測試出晒名，擔心嘅家長開始教仔女自制。

M In 2018,|- however,|S another team|V repeated|O it|M with 900 children from many kinds of homes.=不過 2018 年，另一隊人搵咗九百個唔同家庭嘅細路再試一次。
M Once family income was counted,|S most of the difference|V *vanished*.=一計埋家庭收入，大部分分別就冇咗。
S A child with a full fridge at home|V can afford to wait.=屋企雪櫃滿嘅細路，有本錢等。
M When you are never sure about dinner,|S eating the sweet now|V is not|C weak|- but|C *sensible*.=如果你從來唔肯定有冇晚飯食，即刻食咗粒糖唔係軟弱，係明智。`,
        w: [['self-control', 33, ['自制力', '遙控器', '自助餐'], 'had waited', 'self 自己 ＋ control 控制：忍得住。'], ['vanished', 4, ['冇咗', '變大咗', '出晒名'], 'however', 'however 轉彎：之前話有分別，而家就冇咗。'], ['sensible', 15, ['明智', '敏感', '曳'], 'not weak but', 'not … but：同「軟弱」相反，係讚佢。']],
        q: [['點樣先攞到兩粒？', '等十五分鐘', '唱首歌', '答啱問題', 1], ['2018 年發現乜？', '計埋家庭收入，分別大部分冇咗', '細路唔鍾意糖', '等到嘅細路一定成功', 5], ['作者點睇即刻食嗰啲細路？', '唔係軟弱，係明智', '太貪心', '冇得救', 7]] },
      { k: 'step', t: '冷靜四步', from: 'CALM CARD', head: 'For a Hard Moment', cells: [['TIME', '2 MIN'], ['WHERE', 'ANYWHERE']], pic: 'heart clock', b: `
S Stress|V makes|O you|V breathe fast,|- and|S breathing fast|V makes|O the stress|C worse.=壓力令你抖氣快，抖氣快又令壓力更大。
S This card|V helps|O you|V *break the circle*.=呢張卡幫你打破呢個惡性循環。

V Sit down,|- or|V stand|M with both feet flat on the floor.=坐低，或者雙腳平放地面企好。
V Breathe in|M through your nose|M while you count slowly to four.=用鼻吸氣，慢慢數到四。
V Breathe out|M for just as long,|M as if you were cooling a bowl of hot soup.=用一樣長嘅時間呼氣，好似吹凍碗熱湯咁。
V Name|O five things that you can see,|M *out loud* if nobody minds.=講出五樣你見到嘅嘢，如果冇人介意，就大聲講出嚟。
V Ask|O yourself|N whether the problem will still matter next year.=問吓自己，呢個問題出年仲重唔重要。
V *Go through* the steps|M again|M until your shoulders drop.=再做一次呢幾步，直到膊頭放鬆落嚟。`,
        w: [['break the circle', 17, ['打破惡性循環', '打爛個圈', '圍圈跳舞'], 'makes the stress worse', '壓力同抖氣快，一個搞衰一個，好似個圈。'], ['out loud', 24, ['講出聲', '喺出面', '靜靜哋'], 'Name five things|if nobody minds', '怕人介意，即係會出聲。'], ['Go through', 7, ['由頭做一次', '穿過道門', '唔使做'], 'the steps|again', '由第一步行到最尾一步：做一次。']],
        q: [['點解要慢慢抖氣？', '抖得快會更大壓力', '想快啲瞓著', '練唱歌', 0], ['呼氣要好似做乜？', '吹凍碗熱湯', '吹氣球', '吹蠟燭', 4], ['要講五樣乜？', '見到嘅嘢', '驚嘅嘢', '想食嘅嘢', 5]] },
      { k: 'mail', t: '尋日嘅事', from: 'Grace Ho', sub: 'About yesterday', pic: 'mail heart', b: `
- Hi Ken,=Ken：
S I|V have been thinking|A about yesterday's meeting,|- and|S I|V owe|O you|O an apology.=我一直諗住尋日個會，我應該同你道歉。
S I|V criticised|O your report|A in front of ten people,|M when I should have talked to you alone.=我喺十個人面前批評你份報告，其實應該同你單獨傾。
S The numbers|V did need|O more work,|- but|S that|V is|C no excuse.=啲數字的確要再執，但呢個唔係藉口。
- To be honest,|S I|V had slept badly|- and|V *took it out on*|O you.=老實講，我前晚瞓得好差，攞咗你嚟出氣。

S Your idea about the evening buses|V is|C the best one we have had this year.=你嗰個夜晚巴士嘅主意，係我哋今年最好嘅一個。
S I|V *kicked myself*|M all the way home|M for not saying so.=我返屋企一路都好後悔，冇即場講出嚟。
V Could|S we|V have|O a coffee|M before lunch?=午飯前可唔可以飲杯咖啡？
S I|V would like|V to hear|O the rest of it,|M this time without *interrupting*.=我想聽埋落去，今次唔會打斷你。`,
        w: [['took it out on', 17, ['攞你嚟出氣', '帶你出街', '拎咗出嚟'], 'slept badly', '自己瞓得差，但鬧咗第二個：出氣。'], ['kicked myself', 17, ['好後悔', '踢親自己', '踢波'], 'for not saying so', '唔係真係踢：怪自己冇講。'], ['interrupting', 24, ['打斷人講嘢', '飲咖啡', '影相'], 'hear the rest of it', '想聽晒其餘嗰啲，即係上次未講完就俾佢打斷。']],
        q: [['Grace 點解要道歉？', '喺十個人面前批評 Ken', '遲到', '唔記得開會', 2], ['佢承認真正原因係？', '自己瞓得差，攞人出氣', 'Ken 遲交報告', '老細叫佢鬧', 4], ['佢點睇 Ken 個巴士主意？', '今年最好嗰個', '太貴', '要再諗過', 5]] },
      { k: 'news', t: '點解我哋會拖', head: 'Why We Put Things Off', pic: 'calendar clock zzz', b: `
S You|V open|O the tax form,|V look at|O it|M for a second|- and|V decide|N that this is the perfect moment to clean the fridge.=你打開張稅表，望咗一秒，跟住決定而家最啱清潔雪櫃。
S Almost everyone|V *puts things off*,|- but|S about one adult in five|V does|O it|M so often that it hurts their work or health.=差唔多個個都會拖，但五個成年人有一個拖到影響工作或者健康。

S Most of us|V *put this down to*|O laziness or bad planning.=大部分人覺得係因為懶或者唔識計劃。
S Many psychologists|V now believe|N that it is less about time than about feelings.=好多心理學家而家相信，問題唔係時間，係情緒。
S The form|V makes|O us|C anxious,|- and|S walking away|V brings|O relief|M at once.=張表令我哋焦慮，一走開就即刻鬆一口氣。
S That small reward|V teaches|O the brain|V to run away again|M next time.=呢個小小嘅獎勵，教識個腦下次再走開。

- So|S what|V helps?=咁有乜幫到手？
V Make|O the first step|C so small that it feels *ridiculous*:|- just write your name.=將第一步縮到細到可笑：淨係寫個名。
M Once you have started,|S the fear|V usually *shrinks*.=一開始咗，個恐懼通常就會縮細。
- And|V forgive|O yourself|M for yesterday.=仲有，原諒尋日嘅自己。
M In one study,|S students who did so|V began|O their work|C earlier|M before the next exam.=有個研究發現，咁做嘅學生，下次考試早咗開始溫習。`,
        w: [['puts things off', 25, ['拖延', '擺低啲嘢', '熄燈'], 'clean the fridge', '唔填稅表，走去清潔雪櫃：將件事推開，即係拖。'], ['put this down to', 7, ['覺得係因為', '放低呢樣嘢', '寫低'], 'laziness or bad planning', '後面跟住原因：懶、唔識計劃。'], ['ridiculous', 34, ['可笑', '好重要', '好難'], 'so small that|just write your name', '細到淨係寫個名：細到好笑。'], ['shrinks', 24, ['縮細', '變大', '唱歌'], 'Once you have started', '一開始做，就冇咁驚：恐懼細咗。']],
        q: [['好多心理學家而家點睇拖延？', '關情緒多過關時間', '純粹係懶', '唔識計數', 3], ['第一步應該點？', '細到好笑', '一次過做晒', '搵人幫手', 7], ['研究入面邊啲學生早啲溫習？', '原諒咗自己嗰啲', '鬧自己嗰啲', '最叻嗰啲', 10]] }
    ],
    wd: [
      { n: '心情', w: ['stress|O|壓力|Exercise can reduce stress.|運動可以減壓。', 'anxious|C|焦慮|She feels anxious before exams.|佢考試之前好焦慮。', 'depressed|C|情緒低落|He was depressed after he lost his job.|佢冇咗份工之後情緒低落。', 'nervous|C|緊張|I get nervous on planes.|我搭飛機會緊張。', 'mood|O|心情|Dad is in a good mood today.|爸爸今日心情好。', 'emotion|O|情緒|He never shows his emotions.|佢從來唔表露情緒。', 'fear|O|恐懼|She has a fear of dogs.|佢好怕狗。', 'jealous|C|妒忌|He was jealous of his brother.|佢妒忌佢細佬。'] },
      { n: '習慣', w: ['routine|O|日常規律|Coffee is part of my morning routine.|咖啡係我朝早規律一部分。', 'behaviour|O|行為|The teacher praised his good behaviour.|老師讚佢行為好。', 'reward|O|獎勵|Give yourself a small reward.|俾自己一個細獎勵。', 'resist|V|忍住；抵抗|I cannot resist chocolate.|我見到朱古力就忍唔住。', 'trigger|V|觸發|Dust can trigger a cough.|塵會令人咳。', 'temptation|O|誘惑|My phone is a big temptation.|我部電話係個大誘惑。', 'willpower|O|意志力|You need more than willpower.|淨係得意志力唔夠。', 'stick to|V|堅持|Make a plan and stick to it.|定個計劃，堅持做落去。'] },
      { n: '人同人', w: ['blame|V|怪責|Do not blame the driver.|唔好怪個司機。', 'criticise|V|批評|My boss criticised my work.|老細批評我嘅工作。', 'encourage|V|鼓勵|My teacher encouraged me to write.|老師鼓勵我寫嘢。', 'forgive|V|原諒|Can you forgive me?|你可唔可以原諒我？', 'confident|C|有自信|She looks confident on stage.|佢喺台上好有自信。', 'personality|O|性格|He has a warm personality.|佢性格好熱情。', 'relationship|O|關係|They have a good relationship.|佢哋關係好好。', 'embarrassed|C|尷尬|I was so embarrassed that my face went red.|我尷尬到面都紅晒。'] },
      { n: '諗嘢', w: ['assume|V|以為；假設|I assumed that he was the boss.|我以為佢係老闆。', 'realise|V|發覺|She realised that she was late.|佢發覺自己遲到。', 'focus on|V|集中|Focus on one thing at a time.|一次集中做一樣嘢。', 'cope with|V|應付|How do you cope with stress?|你點樣應付壓力？', 'attitude|O|態度|I like your attitude.|我鍾意你嘅態度。', 'bias|O|偏見|Everyone has some bias.|個個都有少少偏見。', 'conscious|C|清醒；有意識|He was conscious after the fall.|佢跌親之後仲清醒。', 'on purpose|M|特登|Sorry, I did not do it on purpose.|對唔住，我唔係特登嘅。'] }
    ],
    lo: { t: '養成習慣要幾耐', from: 'MIND AND LIFE', head: 'How Long Does a New Habit Really Take?', pic: 'calendar check', tip: ['搵「發現」', '講研究嘅文章，found、showed、on average 後面先係結果。前面點樣做實驗，可以快快手睇過。'], dm: [2, 'On average'],
      s: [['The number everyone knows', '個個都識嗰個數字', `
Ask anyone how long it takes to form a habit, and the answer is often twenty-one days.=問人養成習慣要幾耐，答案多數係二十一日。
The number is on posters, in apps and in hundreds of books.=呢個數字喺海報、app 同幾百本書都見到。
There is only one problem: it is not true.=得一個問題：佢唔係真嘅。`],
      ['Where did twenty-one come from?', '二十一由邊度嚟？', `
In 1960, an American doctor who repaired faces wrote about something he had noticed.=1960 年，一個做整形嘅美國醫生，寫低佢留意到嘅一件事。
After an operation, his patients needed at least twenty-one days to get used to the new face in the mirror.=做完手術，佢啲病人最少要二十一日，先慣到鏡入面塊新面。
Over the years, readers repeated the number but forgot two small words: "at least".=多年嚟，讀者重複咁講呢個數字，但漏咗兩個細字：「最少」。`],
      ['A real test', '真正嘅測試', `
About fifty years later, researchers in London asked 96 people to choose one small habit, such as drinking a glass of water with lunch.=大約五十年後，倫敦嘅研究員叫 96 個人揀一個細習慣，例如午飯飲杯水。
Every day, they wrote down whether they had done it and whether it felt natural yet.=佢哋每日寫低有冇做到，同埋感覺自唔自然。
On average, it took 66 days, but one person needed only 18, and the slowest would have needed 254.=平均要 66 日，但有人只係用咗 18 日，最慢嗰個就要 254 日。`],
      ['What about the days you miss?', '漏咗嗰啲日點算？', `
Here is the good news: missing one day made almost no difference.=好消息係：漏咗一日幾乎冇影響。
People often give up after a bad day, because they assume that everything is lost.=好多人有一日做唔到就放棄，因為佢哋以為前功盡廢。
In the study, they could simply carry on the next morning.=喺研究入面，佢哋第二朝照做落去就得。`],
      ['Make it easy to begin', '令開始變得容易', `
First, choose something tiny and tie it to something you already do, such as brushing your teeth.=第一，揀樣好細嘅嘢，綁住一樣你本身已經會做嘅嘢，例如刷牙。
Next, make it easy: leave your running shoes by the door, not in a box.=第二，令佢變得容易：將跑鞋擺喺門口，唔好收喺盒入面。
Finally, stop counting, because a habit is not a race but a path that gets clearer each time you walk on it.=最後，唔好再數日子，因為習慣唔係比賽，係一條行得愈多就愈清楚嘅路。`]],
      q: [['sec', '想知二十一日呢個數由邊度嚟，睇邊段？', 1], ['sec', '邊段教你點樣開始？', 4], ['head', 3, ['What about the days you miss?', 'Why all habits are bad', 'The fastest man in London']], ['line', '平均要幾多日？', 2, 2, '搵 On average：66 日。'], ['line', '漏咗一日會點？', 3, 0, '冒號後面：幾乎冇影響。'], ['line', '跑鞋應該擺喺邊？', 4, 1, '搵 shoes：擺喺門口。'], ['sum', '成篇文想講乜？', '習慣要幾耐因人而異，漏一日唔緊要', '二十一日一定養成到習慣', '整形之後要點樣休息']] },
    pe: { t: '講心事嘅長句', tip: ['先搵主角，再睇佢點', '講心理嘅句子，主角後面成日跟住 who 一大截。先跳過佢，搵到動詞，再返轉頭睇係邊啲人。'], s: [
      ['S! People~啲人|D who cannot sleep before a big day~大日子之前瞓唔著嘅|V! often make~成日搞到|O! things~啲嘢|C! worse~更差|M by lying in bed and telling themselves that they must fall asleep now.~攤喺床，不停叫自己而家一定要瞓著', '大日子之前瞓唔著嘅人，成日攤喺床叫自己即刻要瞓著，結果搞到更差。', '點樣搞到更差？', 5, ['瞓唔著嘅人成日搞到自己更差', '大日子之前要早啲起身', '攤喺床最舒服']],
      ['S! The way we talk to ourselves~我哋點樣同自己講嘢|M after a mistake~犯咗錯之後|V! matters~重要|M far more than the mistake itself,~遠遠多過個錯本身|N says Dr Yip,~Yip 醫生話|D who has worked with nervous players for twenty years.~佢幫緊張嘅球員幫咗二十年', '幫咗緊張球員二十年嘅 Yip 醫生話，犯錯之後我哋點樣同自己講嘢，遠遠重要過個錯本身。', 'Yip 醫生係乜人？', 5, ['錯咗之後點同自己講好重要', '球員唔可以犯錯', '醫生成日講錯嘢']],
      ['M Instead of asking why a child is being difficult,~唔係問個細路點解咁難搞|S! a good teacher~好嘅老師|V! asks~問|N! what the child is afraid of,~個細路驚乜嘢|D which usually leads to a much better talk.~通常會傾得好好多', '好嘅老師唔會問個細路點解咁難搞，而係問佢驚乜嘢，咁通常會傾得好好多。', '唔好問乜？', 0, ['好老師會問細路驚乜', '細路唔應該問問題', '老師好難搞']],
      ['S! Couples~夫婦|D who can laugh together about small problems~可以一齊笑住講細問題嘅|V! are~係|C! more likely to stay together~更可能長長久久|M than those who never argue at all,~比起從來唔嗌交嗰啲|N a study of 130 families suggests.~一個研究咗 130 個家庭嘅研究顯示', '一個研究咗 130 個家庭嘅研究顯示，識得一齊笑住講細問題嘅夫婦，比從來唔嗌交嗰啲更可能長久。', '同邊啲人比？', 4, ['識得一齊笑嘅夫婦更長久', '從來唔嗌交嘅夫婦最好', '一百三十個家庭離咗婚']],
      ['M Although nearly everyone believes that they drive better than most people,~雖然差唔多個個都信自己揸車叻過大部分人|S! it~（件事）|V! is~係|C! impossible~冇可能|N! for more than half of us to be right,~我哋有超過一半人係啱|D a fact that we prefer to forget.~呢個事實我哋寧願唔記得', '雖然差唔多個個都信自己揸車叻過大部分人，但冇可能超過一半人都啱，呢個事實我哋寧願唔記得。', '大家以為自己點？', 0, ['唔可能個個都叻過大部分人', '大部分人唔識揸車', '一半人唔記得點揸車']]] },
    ru: { t: '巴士站嘅早晨', head: 'Good Morning at the Bus Stop', pic: 'bus people sun', b: `
Every morning, I wait for the bus with the same eight people.=每朝我都同嗰八個人一齊等巴士。
For three years, nobody said a word. We all looked at our phones.=三年嚟，冇人講過一句嘢，個個都望住電話。
One of them was a tall man with a red hat. He always looked angry.=其中有個戴紅帽嘅高佬，成日都好似好嬲咁。
I was a little afraid of him.=我有少少怕佢。

One Monday, my phone was dead, so I looked up.=有個星期一，我部電話冇電，所以我擰高頭。
The man in the red hat was looking at me.=戴紅帽個男人望住我。
I did not know what to do, so I said, "Good morning."=我唔知做乜好，就講咗句：「早晨。」
He looked surprised. Then he smiled. "Good morning," he said. "It is cold today."=佢有啲意外，跟住笑咗：「早晨，」佢話：「今日好凍。」
That was all.=就係咁多。

The next day, I said it again. He said it back.=第二日，我又講，佢又答返我。
On Wednesday, the old woman beside us said it too.=星期三，隔籬個婆婆都講埋。
By Friday, all of us were talking.=到星期五，我哋全部人都傾緊偈。
I learned that the man was called Joe. He was not angry at all. He just could not see well without his glasses!=我先知個男人叫 Joe。佢根本唔係嬲，只係冇戴眼鏡睇唔清！

Last week, I was ill and stayed at home for four days.=上星期我病咗，留咗喺屋企四日。
When I came back to the bus stop, Joe gave me a bag of oranges.=我返到巴士站嗰日，Joe 俾咗袋橙我。
"We were worried about you," he said.=「我哋好擔心你，」佢話。

I think about it often. Three years is a long time to stand next to a friend and not know it.=我成日都諗起呢件事。同個朋友企隔籬企咗三年都唔知，真係好耐。`,
      q: [['主角點解擰高頭？', '部電話冇電', '有人叫佢', '架巴士嚟咗'], ['Joe 點解好似好嬲咁？', '冇戴眼鏡，睇唔清', '真係好嬲', '覺得凍'], ['主角病完，Joe 俾咗乜佢？', '一袋橙', '一頂紅帽', '一部電話'], ['個故事想講乜？', '講聲早晨，可能就多個朋友', '唔好同陌生人講嘢', '等巴士好悶']] }
  });

  /* ═════ 第 35 站 文化 ═════ */
  S(35, {
    st: { n: '文化', can: '講食物、節日、語言嘅文章讀得落，見識多個世界。', st: [39], art: 's35',
      more: ['聽得明導賞員講乜', '外國字唔識都唔使驚', '一樣食物點樣走勻世界'] },
    tr: { n: '名詞郁起身', idea: '好多東西嘅名，擺喺動詞個位就會郁：water 係水，water the plants 就係淋花。先諗嗰樣嘢用嚟做乜，或者似乜，就估到個動作。',
      ex: ['Please *water* the plants while I am away.', 'water 後面跟住 the plants：用水淋佢哋。', 'the plants'],
      l: [
        { n: '用佢嚟做', s: [
          ['She *salted* the fish and left it in the sun.', '佢用鹽醃好啲魚，擺喺太陽下面。', ['落鹽醃', '捉到', '食晒'], 'the fish', 'salt 係鹽，郁起身就係落鹽。'],
          ['They *bottled* the sauce and sold it in the market.', '佢哋將醬汁入樽，攞去街市賣。', ['入樽', '倒咗', '飲晒'], 'the sauce|sold it', 'bottle 係樽，郁起身就係入樽。'],
          ['He *hammered* a sign to the front door.', '佢用鎚仔將塊牌釘咗喺大門。', ['用鎚仔釘', '用膠水黐', '拆走'], 'a sign to the front door', 'hammer 係鎚仔，用佢嚟釘嘢。'],
          ['The old man *buttoned* his coat and went out into the snow.', '老人家扣好件褸，行出雪地。', ['扣好鈕', '除咗', '賣咗'], 'his coat|into the snow', 'button 係鈕，落雪梗係扣好先出門。'],
          ['Someone had *oiled* the gate, so it opened without a sound.', '有人幫道閘落咗油，所以開嗰陣冇聲。', ['落咗油', '鎖咗', '拆咗'], 'without a sound', 'oil 係油，落咗油就唔會吱吱聲。'],
          ['The school *houses* a small museum on the top floor.', '間學校頂樓設有一個細博物館。', ['入面設有', '賣咗', '起緊'], 'on the top floor', 'house 係屋，好似間屋咁裝住佢。']] },
        { n: '好似佢咁', s: [
          ['Thousands of people *packed* the square to watch the dancers.', '幾千人迫滿個廣場睇跳舞。', ['迫滿', '離開咗', '打掃'], 'Thousands of people', 'pack 係執行李，好似塞滿個喼咁。'],
          ['Red lanterns *lined* the whole street.', '成條街兩邊掛滿紅燈籠。', ['排滿兩邊', '跌晒落嚟', '賣晒'], 'the whole street', 'line 係線，好似畫線咁排住。'],
          ['He *wolfed down* his dinner and ran back to work.', '佢狼吞虎嚥食完飯，跑返去做嘢。', ['狼吞虎嚥', '慢慢食', '倒咗'], 'ran back to work', 'wolf 係狼：好似狼咁食。'],
          ['The narrow road *snaked* up the hill to the temple.', '條窄路彎彎曲曲上山去到間廟。', ['彎彎曲曲咁上', '直直咁落', '封咗'], 'narrow road|up the hill', 'snake 係蛇：好似蛇咁彎。'],
          ['The child *mirrored* every move the dancer made.', '個細路跟足個舞者每一個動作。', ['跟足佢做', '打爛', '唔睇'], 'every move', 'mirror 係鏡：好似鏡咁照住做。'],
          ['The cook *eyed* the strange fruit for a minute before he cut it.', '廚師打量咗個怪生果一分鐘，先至切開。', ['打量', '食咗', '掉咗'], 'for a minute before he cut it', 'eye 係眼：用眼望住。']] }] },
    tx: [
      { k: 'news', t: '識吹口哨嘅島', head: 'The Island That Whistles', pic: 'sound mountain', b: `
S La Gomera,|D a small Spanish island off the coast of Africa,|V has|O deep valleys and steep hills.=La Gomera 係非洲對開一個細小嘅西班牙島，有好深嘅山谷同好斜嘅山。
M Long before the telephone,|S farmers there|V found|O a clever way to talk across them:|- they whistled.=電話出現之前好耐，嗰度嘅農民就諗到一個聰明方法隔住山谷傾偈：吹口哨。

S This|V is not|C a code made of a few signals.=呢個唔係得幾個信號嘅暗號。
S It|V is|C real Spanish,|M with whistles *in place of* words.=佢係真正嘅西班牙文，只係用口哨代替字。
S A farmer|V can ask|O a friend three kilometres away|N whether he wants dinner|- — and|V hear|O the answer.=農民可以問三公里外嘅朋友食唔食飯，仲聽到佢答。

M By the 1980s,|S roads and phones|V had almost *silenced*|O it.=到八十年代，馬路同電話差啲令佢靜晒。
S Old people|V were|C afraid|N that the whistles would *die with them*.=老人家好驚呢種口哨會同佢哋一齊消失。
- So|M since 1999,|S every schoolchild on the island|V has had to learn|O it.=所以由 1999 年起，島上每個學生都要學。
M Today,|S thousands of young people|V can do|O it,|- and|S no phone company|V has ever sent|O them|O a bill.=今日有幾千個後生識得吹，而且冇一間電話公司寄過單俾佢哋。`,
        w: [['in place of', 7, ['代替', '喺個地方', '一齊用'], 'with whistles', 'in the place of ＝企咗佢個位：代替。'], ['silenced', 35, ['令佢靜晒', '讚佢', '學識佢'], 'roads and phones', 'silence 係寂靜，郁起身就係令佢靜晒。'], ['die with them', 17, ['跟佢哋一齊消失', '同佢哋一齊病', '出晒名'], 'Old people were afraid', '老人家走咗，就冇人識：一齊消失。']],
        q: [['農民點解要吹口哨？', '山谷太深，咁先傾到偈', '用嚟趕雀', '鍾意唱歌', 1], ['啲口哨其實係乜？', '西班牙文', '幾個暗號', '雀仔嘅語言', 3], ['1999 年起點？', '島上學生個個要學', '冇人再識', '禁止吹', 7]] },
      { k: 'info', t: '去人哋度食飯', from: 'GOOD GUEST GUIDE', head: "At Someone Else's Table", pic: 'plate heart', b: `
S Every country|V has|O table rules that nobody writes down.=每個國家都有啲冇人寫低嘅飯枱規矩。
V Break|O one,|- and|S nobody|V will say|O anything|- — but|S they|V will remember|O it.=你犯咗，冇人會出聲，但佢哋會記得。
# Japan|It is fine to make noise with your noodles=日本：食麵可以出聲
# South Korea|Wait until the oldest person starts=南韓：等最老嗰位先開始
# Ethiopia|Eat with your right hand, all from one big plate=埃塞俄比亞：用右手，大家食同一隻大碟
# Italy|Do not ask for cheese on fish=意大利：唔好叫人喺魚上面加芝士
M In Ethiopia,|S a friend|V may even put|O food|A straight into your mouth.=喺埃塞俄比亞，朋友仲可能直接將食物放入你口。
S It|V is called|C gursha,|- and|S it|V is|C a sign of love,|- so|V never *turn it down*.=呢樣嘢叫 gursha，係愛嘅表示，所以千祈唔好拒絕。
- When in doubt,|V watch|O your *host*|- and|V do|O the same.=唔肯定嘅話，睇住主人家，跟住做。
V Take|O a little|M first.|S You|V can always ask for|O *seconds*.=一開始攞少少，之後可以再添。`,
        w: [['turn it down', 25, ['拒絕', '校細聲', '掉咗'], 'a sign of love', '人哋示好，梗係唔好拒絕。'], ['host', 24, ['主人家', '遊客', '侍應'], 'do the same', '唔識規矩就跟邊個？跟主人家。'], ['seconds', 8, ['添食', '秒', '第二名'], 'Take a little first', 'second 可以係秒。講食飯，就係第二份。']],
        q: [['喺南韓幾時先好開始食？', '等最老嗰位開始', '坐低就食', '等侍應講', 3], ['朋友放嘢食入你口，點做？', '食，唔好拒絕', '笑住推開', '俾返錢佢', 7], ['唔知規矩點算？', '跟住主人家做', '唔好食', '問隔籬枱', 8]] },
      { k: 'talk', t: '跟導賞入廟', who: '導賞員', av: 'f2', pic: 'column leaf', b: `
A>S This temple|V is|C four hundred years old,|- and|S it|V has burnt down|M twice.=呢座廟有四百年歷史，燒過兩次。
B>- Twice?|- But|S it|V looks|C so old!=兩次？但佢睇落好舊喎！
A>S The people here|V *rebuilt*|O it|M each time,|M from the same drawings.=呢度啲人每次都照返同一份圖則重建。
B>- So|V is|S it|C the same temple,|- or|C a new one?=咁佢係同一座廟，定係新嘅？
A>- Good question.|S The wood|V is|C new;|S the shape and the prayers|V are not.=問得好。啲木係新，但個形狀同啲禱告冇變。
B>V Can|S I|V take|O photos|A inside?=入面可唔可以影相？
A>- I would rather you didn't,|M as people come here to pray.|S The garden|V is|C *fair game*, though.=最好唔好，因為啲人嚟呢度祈禱。不過花園就任你影。
B>- Why|V do|S they|V tie|O paper|A to that tree?=點解佢哋將啲紙綁喺嗰棵樹？
A>S They|V buy|O a *fortune*.|M If it is bad,|S they|V tie|O it|A here|- and|V *leave*|O the bad luck|A behind.=佢哋求籤。如果唔好，就綁喺度，將衰運留低。`,
        w: [['rebuilt', 2, ['重建', '拆咗', '賣咗'], 'burnt down twice', 're ＝再，built ＝起：燒咗再起過。'], ['fair game', 17, ['任你影', '公平比賽', '唔准入'], 'though', '入面唔好影，though 轉彎：花園就冇所謂。'], ['fortune', 8, ['籤', '一大筆錢', '門票'], 'If it is bad', 'fortune 可以係好多錢，又可以係運程。佢有好有壞：係支籤。'], ['leave', 6, ['留低', '請假', '樹葉'], 'the bad luck', 'leave … behind ＝唔帶走。']],
        q: [['座廟燒過幾多次？', '兩次', '一次', '冇燒過', 0], ['邊度最好唔好影相？', '廟入面', '花園', '門口', 6], ['點解將紙綁喺樹？', '抽到唔好嘅籤，留低衰運', '裝飾棵樹', '等人執', 8]] },
      { k: 'news', t: '茄汁嘅旅程', head: 'The Long Journey of Ketchup', pic: 'bowl globe', b: `
V Look|A at the red bottle on the table.|S It|V seems|C as American as a hamburger.=望吓枱上面支紅色樽，好似同漢堡包一樣咁美國。
- Yet|S its name|V probably comes|A from the south of China,|A where "ke-tsiap" was a sauce made from fish.=但佢個名好可能嚟自中國南部，嗰度嘅「ke-tsiap」係一種用魚整嘅醬汁。

M Around 1700,|S British traders|V tasted|O it|A in Southeast Asia|- and|V *fell for*|O it.=1700 年左右，英國商人喺東南亞試咗，一試就鍾意。
A Back home,|S nobody|V knew|N how to make it,|- so|S cooks|V *made do with*|O mushrooms, nuts and even beer.=返到英國，冇人識整，廚師就用住蘑菇、果仁，甚至啤酒嚟頂住先。
S Not one of these sauces|V was|C red.=呢啲醬汁冇一款係紅色。

S The tomato|V arrived|M only in the early 1800s,|M when an American scientist wrote down a recipe.=番茄到 1800 年代初先出場，有個美國科學家寫低咗個食譜。
S Factories|V later added|O sugar,|- and|S the fish|V was|C long forgotten.=後來工廠加咗糖，啲魚就老早俾人唔記得咗。

- So|V is|S ketchup|C Chinese, British or American?|- Yes.=咁茄汁係中國、英國定美國？係。
S Food|V has|O no passport:|S it|V *picks up*|O something|A from every kitchen it passes through.=食物冇護照：每經過一個廚房，都會學到啲嘢帶走。`,
        w: [['fell for', 7, ['一試就鍾意', '跌親', '好憎'], 'tasted it', 'fall for ＝跌咗入去：迷上咗。'], ['made do with', 7, ['用住…頂住先', '整唔到', '買咗好多'], 'nobody knew how to make it', '唔識整正宗嗰款，唯有用住其他嘢。'], ['picks up', 25, ['學到、帶走', '執垃圾', '掉低'], 'from every kitchen', '每經過一處，就拎起少少嘢。']],
        q: [['ketchup 個名可能由邊度嚟？', '中國南部', '美國', '英國', 1], ['英國廚師最初用乜嚟整？', '蘑菇同果仁', '番茄', '糖', 3], ['作者覺得茄汁屬於邊國？', '三個地方都有份', '淨係美國', '淨係中國', 8]] },
      { k: 'news', t: '亡靈嘅派對', head: 'A Party for the Dead', pic: 'photo light heart', b: `
M Every year, on the first two days of November,|S families across Mexico|V expect|O special guests.=每年十一月頭兩日，墨西哥各地嘅家庭都等緊特別嘅客人。
S The guests|V are|C the dead.=啲客人係過咗身嘅人。

S The living|V build|O small tables at home|- and|V cover|O them|M with photos, candles and bright orange flowers.=在生嘅人喺屋企擺張細枱，擺滿相片、蠟燭同鮮橙色嘅花。
S The smell of the flowers|V is said to *guide*|O the spirits|A home.=據講啲花香會帶亡靈返屋企。
S They|V put out|O whatever the person loved:|- a bowl of soup, a bottle of beer, a pair of old shoes.=佢哋擺出嗰個人生前鍾意嘅嘢：一碗湯、一支啤酒、一對舊鞋。

S Visitors|V often expect|O something *gloomy*.=遊客成日以為氣氛會好陰沉。
S What they find|V is|C music, jokes and children eating sugar skulls with their own names on them.=點知見到嘅係音樂、笑話，同埋食緊糖骷髏頭嘅細路，上面仲寫住自己個名。

S People here|V say|N that everyone dies three times:|- when the heart stops, when the body is *laid to rest*, and when nobody says your name any more.=呢度嘅人話，每個人會死三次：心臟停嗰陣、落葬嗰陣，同埋再冇人講起你個名嗰陣。
S The party|V is|C their way of *putting off* the third.=呢個派對，就係佢哋推遲第三次嘅方法。`,
        w: [['guide', 35, ['帶路', '嚇走', '賣俾'], 'the spirits|home', 'guide 平時係導遊，郁起身就係帶路。'], ['gloomy', 15, ['陰沉', '好玩', '好貴'], 'music, jokes', '原來係音樂同笑話，即係同佢哋以為嘅相反。'], ['laid to rest', 17, ['落葬', '瞓晏覺', '起身'], 'the heart stops', '心臟停咗之後，放低佢休息：落葬。'], ['putting off', 25, ['推遲', '熄燈', '除衫'], 'the third', 'off ＝推開：遲啲先嚟。']],
        q: [['十一月頭兩日嘅客人係邊個？', '過咗身嘅人', '外國遊客', '鄰居', 1], ['遊客見到乜先覺得意外？', '音樂同笑話', '個個都喊', '冇人喺度', 6], ['「第三次死」係指乜？', '再冇人講起你個名', '心臟停咗', '落葬', 7]] }
    ],
    wd: [
      { n: '食', w: ['ingredient|O|材料|Fresh fish is the main ingredient.|鮮魚係主要材料。', 'recipe|O|食譜|This is my mother\'s recipe.|呢個係我媽媽嘅食譜。', 'flavour|O|味道|I like the flavour of ginger.|我鍾意薑嘅味道。', 'chef|S|廚師|The chef came out to say hello.|廚師行出嚟打招呼。', 'spice|O|香料|Add the spices at the end.|最後先加香料。', 'feast|O|盛宴|They cooked a feast for the guests.|佢哋煮咗餐盛宴俾客人。', 'raw|C|生嘅|Do not eat raw chicken.|唔好食生雞肉。', 'homemade|C|自家製|I love homemade bread.|我好鍾意自家製麵包。'] },
      { n: '節日', w: ['ceremony|S|典禮；儀式|The ceremony lasted an hour.|個儀式做咗一個鐘。', 'celebrate|V|慶祝|We celebrate New Year with family.|我哋同家人慶祝新年。', 'ancestor|S|祖先|Our ancestors came by boat.|我哋啲祖先坐船嚟。', 'religion|O|宗教|People of every religion are welcome.|歡迎任何宗教嘅人。', 'costume|O|戲服；節日服裝|The children wore bright costumes.|啲細路著住鮮色服裝。', 'parade|O|巡遊|We watched the parade from the window.|我哋喺窗口睇巡遊。', 'symbol|O|象徵|The dove is a symbol of peace.|白鴿係和平嘅象徵。', 'custom|O|習俗|It is an old custom in our village.|呢個係我哋村嘅舊習俗。'] },
      { n: '語言', w: ['accent|O|口音|She has a French accent.|佢有法國口音。', 'dialect|O|方言|They speak a different dialect.|佢哋講另一種方言。', 'fluent|C|流利|He is fluent in Japanese.|佢日文好流利。', 'native|C|母語嘅；本地嘅|English is not my native language.|英文唔係我母語。', 'phrase|O|短語|Learn a few useful phrases.|學幾句有用嘅短語。', 'translate|V|翻譯|Can you translate this for me?|可唔可以幫我翻譯呢個？', 'vocabulary|O|詞彙|Reading builds your vocabulary.|閱讀增加你嘅詞彙。', 'pronounce|V|發音|How do you pronounce this word?|呢個字點讀？'] },
      { n: '舊嘢靚嘢', w: ['heritage|O|文化遺產|The old market is part of our heritage.|舊街市係我哋文化遺產一部分。', 'exhibition|O|展覽|The exhibition opens on Friday.|個展覽星期五開幕。', 'collection|O|收藏|He has a collection of old maps.|佢收藏咗好多舊地圖。', 'sculpture|O|雕塑|The sculpture is made of ice.|個雕塑係用冰整。', 'unique|C|獨一無二|Every shell is unique.|每隻貝殼都獨一無二。', 'preserve|V|保存|We must preserve old buildings.|我哋一定要保存舊建築。', 'origin|O|起源|Nobody knows the origin of the song.|冇人知首歌嘅起源。', 'craft|O|手藝|He learned the craft from his father.|佢跟爸爸學呢門手藝。'] }
    ],
    lo: { t: '上過太空嘅麵', from: 'TABLE STORIES', head: 'The Noodle That Went to Space', pic: 'bowl star', tip: ['睇問號', '作者成日自己問、自己答。見到問號，答案就喺後面一兩句，唔好走漏。'], dm: [1, 'How could a noodle.*?\\?|The answer'],
      s: [['A long line in the cold', '寒風中嘅長龍', `
In the years after the war, food was hard to find in Japan.=戰後嗰幾年，喺日本好難搵到嘢食。
One winter night in Osaka, a businessman called Momofuku Ando saw people waiting in a long line for a bowl of hot noodles.=大阪一個冬夜，商人安藤百福見到啲人排住長龍，等一碗熱麵。
He never forgot their faces, and he began to dream of noodles that anyone could make at home.=佢一直記得佢哋嘅樣，開始夢想一種人人喺屋企都整到嘅麵。`],
      ['A problem in a hut', '小屋入面嘅難題', `
In 1957, after his business had failed, he built a small wooden hut behind his house and started to experiment.=1957 年，佢生意失敗之後，喺屋後面起咗間細木屋，開始做實驗。
How could a noodle stay good for months and still be ready in minutes?=點樣可以令啲麵擺幾個月都唔壞，又幾分鐘就食得？
The answer came from the kitchen: hot oil drives out the water and makes tiny holes, which drink up hot soup later.=答案嚟自廚房：滾油迫走水分，留低好細嘅窿，之後就會吸返熱湯。`],
      ['Too expensive for dinner?', '晚飯食太貴？', `
His chicken noodles went on sale in 1958, when he was forty-eight.=佢嘅雞味麵 1958 年開售，嗰年佢四十八歲。
At first, shops did not want them, because they cost about six times as much as fresh noodles.=一開始啲舖頭唔想要，因為佢貴過鮮麵大約六倍。
Busy families loved them, however, and soon the factory could not keep up.=但係忙碌嘅家庭好鍾意，好快間廠就做唔切。`],
      ['A fork and a paper cup', '一支叉同一隻紙杯', `
In 1966, Ando flew to America to show his noodles to some buyers.=1966 年，安藤飛去美國，俾啲買家睇佢嘅麵。
They had no bowls, so they broke the noodles, dropped them into paper cups and ate them with forks.=佢哋冇碗，就將啲麵整碎放入紙杯，用叉食。
Others might have laughed, but he saw a new product, and five years later he launched noodles in their own cup.=換轉人哋可能會笑，但佢見到嘅係新產品；五年後，佢推出咗杯裝麵。`],
      ['From a hut to the stars', '由小屋去到星空', `
In 2005, a Japanese astronaut ate a special version in space, with thick soup that would not float away.=2005 年，一位日本太空人喺太空食咗個特別版，啲湯好杰，唔會飄走。
Today, the world eats more than a hundred billion servings of instant noodles a year.=今日全世界一年食超過一千億份即食麵。
Ando himself ate them almost every day until he died at the age of ninety-six.=安藤自己幾乎日日都食，直到九十六歲離世。`]],
      q: [['sec', '想知佢點樣解決個難題，睇邊段？', 1], ['sec', '邊段講杯麵點樣嚟？', 3], ['head', 4, ['From a hut to the stars', 'How to cook rice', 'The coldest winter']], ['line', '佢點樣令啲麵幾分鐘就食得？', 1, 2, '搵 The answer：滾油迫走水分，留低細窿。'], ['line', '一開始舖頭點解唔想要？', 2, 1, 'because 後面：貴過鮮麵大約六倍。'], ['line', '太空版有乜特別？', 4, 0, '搵 special version：啲湯杰，唔會飄走。'], ['sum', '成篇文想講乜？', '一個人唔放棄，令全世界多咗即食麵', '太空人唔鍾意食麵', '戰後大阪好凍']] },
    pe: { t: '文化句子有好多介紹', tip: ['手指遮住中間', '文化文章鍾意用逗號同破折號夾住介紹。用手指遮住中間嗰截，前後駁埋就係主句。'], s: [
      ['S! The festival,~個節日|D which began as a way to thank the sea for its fish,~最初係為咗多謝個海俾咁多魚|V! now brings~而家帶嚟|O! more than a million visitors~超過一百萬遊客|A to a town of only nine thousand people.~去一個得九千人嘅鎮', '最初為咗多謝個海俾咁多魚而有嘅節日，而家為一個得九千人嘅鎮帶嚟超過一百萬遊客。', '最初點解有呢個節？', 1, ['個節日帶嚟好多遊客', '個鎮住咗一百萬人', '啲魚愈嚟愈少']],
      ['S! The soup~個湯|D — cooked for two days and stirred only by the oldest woman in the house —~要煲兩日，淨係由屋企最老嘅女人攪|V! is served~會端上枱|M once a year,~一年一次|M on the night before the new year.~喺新年前一晚', '呢個湯要煲兩日，淨係由屋企最老嘅女人攪，一年一次，喺新年前一晚端上枱。', '由邊個攪？', 1, ['呢個湯一年先上枱一次', '婆婆煮咗兩年', '新年前要買湯']],
      ['M When a language loses its last speaker,~一種語言冇咗最後一個識講嘅人嗰陣|S! the world~世界|V! loses~失去|O! not only thousands of words~唔止幾千個字|O but also the jokes, songs and names for the wind~仲有笑話、歌、風嘅名|D that lived inside them.~住喺嗰啲字入面嘅', '一種語言冇咗最後一個識講嘅人，世界失去嘅唔止幾千個字，仲有住喺入面嘅笑話、歌同風嘅名。', '幾時會咁？', 0, ['冇咗種語言，會失去好多嘢', '最後一個人識講笑話', '風有好多個名']],
      ['S! A wooden mask~一個木面具|D that had hung on a restaurant wall for thirty years~喺餐廳牆上掛咗三十年|V! turned out to be~原來係|C! a lost treasure~失蹤咗嘅寶物|D from the fifteenth century,~十五世紀嘅|N the museum announced on Friday.~博物館星期五公布', '博物館星期五公布，一個喺餐廳牆上掛咗三十年嘅木面具，原來係失蹤咗嘅十五世紀寶物。', '之前掛喺邊？', 1, ['餐廳個面具原來係寶物', '博物館開咗間餐廳', '面具上星期俾人偷咗']],
      ['M Although visitors often complain about the smell,~雖然遊客成日投訴陣味|S! the cheese,~隻芝士|D which is left in a cave for at least a year,~最少喺山洞擺一年|V! has won~贏咗|O! more prizes~更多獎|M than any other food in the country.~多過全國任何食物', '雖然遊客成日投訴陣味，但呢隻最少喺山洞擺一年嘅芝士，攞嘅獎多過全國任何食物。', '擺喺邊？', 2, ['隻芝士好臭，但攞好多獎', '遊客好鍾意個山洞', '芝士要一年內食晒']]] },
    ru: { t: '媽媽嘅炒飯', head: "My Mother's Rice", pic: 'bowl fire', b: `
My mother makes the best fried rice in the world.=我媽媽整嘅炒飯係世界第一。
For years, I asked her how. For years, she said the same thing: "It is easy. Just add a little of this and a little of that."=好多年嚟我都問佢點整，佢次次都係咁講：「好易㗎咋，加少少呢樣、加少少嗰樣就得。」

When I moved to London, I called her every Sunday.=我搬咗去倫敦之後，逢星期日都打俾佢。
"Mum, how much salt?" "Enough."=「媽，落幾多鹽？」「夠就得。」
"How long do I cook it?" "Until it is ready."=「要煮幾耐？」「煮到得為止。」
I tried ten times. It was never the same.=我試咗十次，從來都唔似。

Last winter, she came to stay with me for a week.=上個冬天，佢嚟同我住咗一個星期。
I stood next to her in my small kitchen with a pen and a piece of paper.=我拎住筆同紙，喺細細嘅廚房企喺佢隔籬。
I wrote down everything: two eggs, three spoons of oil, one onion, four minutes.=我全部寫低：兩隻蛋、三羹油、一個洋蔥、四分鐘。
She laughed at me, but she did not say anything.=佢笑我，但冇出聲。

After she left, I took out the paper and cooked.=佢走咗之後，我攞張紙出嚟煮。
I did everything right. It was good, but it was still not hers.=我樣樣都做啱。好食，但始終唔係佢嗰味。
I called her. "Something is missing," I said.=我打俾佢：「爭咗啲嘢，」我話。
"Who did you cook it for?" she asked. "Only me," I said.=「你煮俾邊個食？」佢問。「淨係我自己，」我話。
"That is the problem," said my mother.=「問題就喺度囉，」媽媽話。

The next evening, I knocked on my neighbour's door. She is old, and she eats alone.=第二晚，我敲鄰居嘅門。佢年紀大，成日自己一個食飯。
"Have you had dinner?" I asked.=「你食咗飯未？」我問。
That night, for the first time, the rice was right.=嗰一晚，啲飯第一次啱味。`,
      q: [['媽媽點樣教佢落鹽？', '「夠就得」', '「一茶匙」', '「唔好落」'], ['跟足張紙煮，結果點？', '好食，但唔似媽媽嗰味', '好難食', '同媽媽一樣'], ['媽媽覺得問題喺邊？', '淨係煮俾自己食', '落得太多油', '隻鑊唔好'], ['最後佢點做？', '請隔籬鄰居食飯', '搬返香港', '買咗本食譜']] }
  });

  /* ═════ 第 36 站 專題 ═════ */
  S(36, {
    st: { n: '專題', can: '社論、長專題都讀得落，睇得出作者想你信乜。', st: [40], art: 's36',
      more: ['分得出事實同意見', '反話唔會當真', '同一件事，兩邊點樣講'] },
    tr: { n: '講反話', idea: '個嘴讚，件事明明好衰，就係講反話。睇吓前後發生咩事，同句讚嘢夾唔夾；唔夾，就要倒轉嚟解。',
      ex: ['The bus was an hour late. *What a great start* to the day!', '遲咗成個鐘仲話開始得好？佢其實係鬧緊。', 'an hour late'],
      l: [
        { n: '真心定反話', two: 1, s: [
          ['The roof fell in on the first night. *Lovely hotel*!', '第一晚屋頂就冧咗。真係間好酒店！', ['反話', '真心'], 'The roof fell in', '屋頂都冧埋，仲話好？反話。'],
          ['The nurse stayed with me all night. *What a kind woman*!', '個護士成晚陪住我。真係好人！', ['真心', '反話'], 'stayed with me all night', '陪足成晚，同句讚嘢夾：真心。'],
          ['He forgot my birthday again. *How thoughtful*!', '佢又唔記得我生日。真係有心！', ['反話', '真心'], 'forgot my birthday again', '唔記得生日，同「有心」唔夾。'],
          ['I waited on the phone for four hours. *Such quick service*!', '我喺電話等咗四個鐘。服務真係快！', ['反話', '真心'], 'for four hours', '四個鐘點會快？反話。'],
          ['She fixed the lift in two minutes. *That was impressive*!', '佢兩分鐘就整好部𨋢。真係犀利！', ['真心', '反話'], 'in two minutes', '兩分鐘搞掂，的確犀利：真心。'],
          ['The city cut ten buses and raised the fare. *Just what we needed*!', '個市減咗十架巴士，仲加價。真係啱晒我哋！', ['反話', '真心'], 'cut ten buses and raised the fare', '少咗車又加價，冇人想要：反話。']] },
        { n: '其實想講乜', s: [
          ['Thank you, neighbour, for sharing your *beautiful* drum music at 3 a.m.', '鄰居，多謝你凌晨三點同我分享你「優美」嘅鼓聲。', ['好嘈', '好好聽', '好細聲'], 'at 3 a.m.', '凌晨三點打鼓，邊會覺得優美？'],
          ['My *clever* phone sent the photo to my boss.', '我部「醒目」電話將張相傳咗俾老細。', ['蠢', '醒目', '好新'], 'to my boss', '傳錯俾老細，一啲都唔醒。'],
          ["The soup was cold and the fish was raw. We *can't wait* to go back.", '啲湯凍、條魚生，我哋「好想」再去。', ['唔會再去', '好想再去', '要等位'], 'cold|raw', '咁難食，梗係唔會再去。'],
          ['He is *so busy* that he has time for three naps a day.', '佢「忙」到一日有時間瞓三次。', ['好得閒', '忙到死', '病咗'], 'three naps a day', '一日瞓三次，邊度忙？'],
          ["The minister's *great success* has left half the town without water.", '部長嘅「偉大成就」，就係令半個鎮冇水用。', ['大失敗', '大成功', '新計劃'], 'without water', '搞到冇水，即係失敗。'],
          ['Another meeting about having fewer meetings? *Brilliant*.', '又開會傾點樣開少啲會？「好嘢」。', ['好離譜', '好叻', '好光'], 'fewer meetings', '為咗開少啲會而開會，梗係離譜。']] }] },
    tx: [
      { k: 'op', t: '還我長椅', from: 'OPINION', who: 'Grace Fong', head: 'Give Us Back Our Benches', pic: 'chair tree', b: `
S The city|V has removed|O forty benches|A from the centre|M "to keep people moving".=市政府喺市中心拆走咗四十張長椅，話係「令人流順暢」。
S My mother, who is eighty-one and walks with a stick,|V is certainly moving|M now.|S She|V is moving|A back home.=我媽媽八十一歲，要拎枴杖，而家的確「郁動」緊：郁返屋企。

S Officials|V insist|N that the benches *attracted* people who slept on them at night.=官員堅持話，啲長椅吸引咗人夜晚嚟瞓。
V Let us suppose|N that this is true.|V Does|S taking away a bench|V give|O anyone|O a bed?=就當係真啦。拆走一張長椅，有冇俾到一張床邊個？

S A bench|V costs|O less|M than a road sign,|- and|S it|V *asks for nothing*:|- no ticket, no coffee, no password.=一張長椅平過一個路牌，仲乜都唔使你俾：唔使門票、唔使買咖啡、唔使密碼。
S It|V is|C the last place in this city where you can sit down without buying something.=佢係呢個市最後一個唔使買嘢都坐得低嘅地方。

S The way a city treats people who need to rest|V tells|O you|O what it really thinks of them.=一個城市點對待需要唞吓嘅人，就話你知佢真正點睇佢哋。
- So|V bring|O the benches|A back,|- and|M *while you are at it*,|V add|O a tree.=所以請擺返啲長椅，順便種埋棵樹。`,
        w: [['attracted', 22, ['吸引咗', '嚇走咗', '幫咗'], 'people who slept on them', '有長椅，結果有人嚟瞓：吸引。'], ['asks for nothing', 24, ['乜都唔使你俾', '成日問問題', '一啲用都冇'], 'no ticket, no coffee', '冒號後面解釋：唔使票、唔使咖啡。'], ['while you are at it', 7, ['順便', '喺嗰度嗰陣', '好忙'], 'add a tree', '擺返長椅，反正開工，就加埋棵樹。']],
        q: [['作者話媽媽「is certainly moving now」即係？', '冇得坐，唯有返屋企', '行快咗好多', '搬咗屋', 1], ['官員點解要拆？', '話有人夜晚瞓喺度', '長椅太貴', '想種樹', 2], ['作者想點？', '擺返長椅，加埋棵樹', '罰瞓街嘅人', '開多啲咖啡店', 7]] },
      { k: 'letter', t: '讀者來信', from: 'LETTERS TO THE EDITOR', sub: 'Benches are not the answer', pic: 'letter', b: `
- Sir,=編輯先生：
S Grace Fong|V writes|M beautifully|A about benches,|- but|S she|V does not live|A next to one.=Grace Fong 寫長椅寫得好靚，但佢唔係住喺長椅隔籬。
S I|V do.|M For two years,|S I|V have *put up with*|O shouting, broken bottles and music until four in the morning.=我就係。兩年嚟，我忍受住嗌交聲、碎樽，同埋到凌晨四點嘅音樂。
S I|V called|O the council|M nineteen times,|- and|M nineteen times|S they|V "*took note*".=我打咗十九次俾議會，佢哋都「記低咗」十九次。

S Nobody|V wants|O old ladies|V to stand,|- but|S we|V are not|C monsters|M because we want to sleep.=冇人想婆婆企住，但我哋想瞓覺，都唔代表我哋係怪物。
S What we need|V is|C not only benches|- but|C lights, toilets and someone to call at night.=我哋需要嘅唔淨係長椅，仲要有燈、有廁所，夜晚有人可以搵。
V Give|O us|O those first,|- and|S I|V will help|O her|V to carry|O the benches back|A myself.=先俾咗呢啲我哋，我親自幫佢搬返啲長椅。
- As for the tree,|V please *spare*|O us.=至於棵樹，就放過我哋啦。

- Yours,|- Alan Yip=Alan Yip 上`,
        w: [['put up with', 25, ['忍受', '擺高', '歡迎'], 'shouting, broken bottles', '兩年都要對住呢啲嘢：忍受。'], ['took note', 36, ['記低咗（其實冇做嘢）', '即刻處理', '寫字條'], 'nineteen times', '打咗十九次都仲係咁，加咗引號：講反話。'], ['spare', 8, ['放過', '後備', '一對'], 'As for the tree', 'spare 可以係後備。spare us ＝放過我哋，唔好搞。']],
        q: [['Alan 點解唔同意 Grace？', '佢住喺長椅隔籬，成晚好嘈', '佢憎老人家', '長椅太舊', 2], ['打咗十九次電話，結果點？', '冇人做過嘢', '即刻搞掂', '打錯電話', 3], ['佢想先要乜？', '燈、廁所、夜晚有人管', '種樹', '拆晒所有長椅', 5]] },
      { k: 'info', t: '分享之前五問', from: 'READ WELL', head: 'Five Questions Before You Share', pic: 'news question', b: `
S False news|V travels|M faster than true news,|N a large study of one social network found in 2018.=2018 年有個大型研究睇過一個社交網絡，發現假新聞傳得快過真新聞。
M Before you press "share",|V give|O yourself|O thirty seconds.=撳「分享」之前，俾三十秒自己。
# Who?|Is there a writer with a real name?=邊個？有冇寫明作者真名
# When?|Is it new, or an old photo with a new story?=幾時？係新聞，定係舊相配新故事
# Where?|Do other newspapers report it too?=邊度？其他報紙有冇講
# How?|Does it give numbers that you can check?=點知？有冇可以查證嘅數字
# Why?|Does it want you to think, or only to be angry?=點解？想你諗吓，定只想你嬲
S The last question|V is|C the best *filter*.=最後嗰條問題係最好嘅過濾網。
M If a headline *makes your blood boil*,|S someone|V probably meant it to.=如果個標題令你好嬲，好可能係有人特登嘅。
S You|V are not|C slow|M because you waited;|S you|V are|C the *brake*|D that the internet forgot to build.=你等一等唔代表你慢；你係互聯網唔記得整嗰個煞車掣。`,
        w: [['filter', 24, ['過濾網', '咖啡杯', '相機'], 'The last question|the best', '用嚟篩走假消息嘅嘢。'], ['makes your blood boil', 17, ['令你好嬲', '令你發燒', '煲滾水'], 'someone probably meant it', '血都滾埋：好嬲。上面第五問都講過 angry。'], ['brake', 28, ['煞車掣', '小休', '引擎'], 'You are not slow', '叫人停一停先分享，好似架車嘅煞車掣。']],
        q: [['2018 年嗰個研究發現乜？', '假新聞傳得快過真新聞', '真新聞傳得快啲', '冇人分享新聞', 0], ['「When?」要查乜？', '係咪舊相配新故事', '報紙幾點出', '作者幾歲', 3], ['見到標題好嬲，可能代表乜？', '有人特登想你嬲', '件事一定係真', '要即刻分享', 8]] },
      { k: 'news', t: '凌晨三點嘅聲', head: 'The Voice at Three in the Morning', pic: 'phone moon', b: `
S The phone|V rings|M at 3.07.|S Dora Mak|V puts down|O her tea,|V waits|M for two seconds|- and|V says|O her name.=電話喺 3 點 07 分響。Dora Mak 放低杯茶，等兩秒，講出自己個名。
M For the next forty minutes,|S she|V hardly speaks.=之後四十分鐘，佢幾乎冇出聲。

S Dora, 68, who drove a bus for thirty years,|V has answered|O the city's night line|M every Friday|M since her husband died.=68 歲嘅 Dora 揸咗三十年巴士，自從老公過身，逢星期五都接聽呢條深夜熱線。
S She|V is not|C a doctor,|- and|S she|V never gives|O advice.=佢唔係醫生，亦從來唔俾意見。
- "People|V think|N we have answers,"|S she|V says.|- "We|V have|O chairs."=「啲人以為我哋有答案，」佢話：「我哋有嘅係櫈。」

S Some callers|V are|C in danger,|- but|S most|V are simply|C *worn out*|- or|C alone.=有啲打嚟嘅人有危險，但大部分只係攰晒，或者好孤單。
S One man|V rings|M every month|V to read|O her|O his poems.|- "They|V are|C terrible,"|S she|V says *fondly*.=有個男人每個月都打嚟，讀佢寫嘅詩俾佢聽。「寫得好差，」佢好錫咁講。

M At six,|S she|V washes|O her cup|- and|V walks|A to the bus stop.=六點，佢洗好隻杯，行去巴士站。
S The driver|V does not know|N where she has been.|S He|V thinks|N she must be *an early riser*.=司機唔知佢去咗邊，仲以為佢好早起身。`,
        w: [['worn out', 25, ['攰晒', '著到爛', '出咗街'], 'or alone', 'out ＝冇晒：啲力用晒。'], ['fondly', 36, ['好錫咁', '好嬲咁', '好大聲'], 'every month', '嘴上話差，但佢每個月都聽：其實係錫佢。'], ['an early riser', 24, ['早起嘅人', '返夜更嘅人', '遲到嘅人'], 'At six', '朝早六點就等巴士，司機以為佢啱啱起身。']],
        q: [['Dora 以前做乜？', '揸巴士', '醫生', '寫詩', 2], ['「We have chairs」想講乜？', '佢哋唔俾答案，只係陪你坐', '佢哋賣傢俬', '佢哋坐到好攰', 4], ['司機知唔知佢成晚做乜？', '唔知，以為佢早起身', '知道', '佢都打過去', 8]] },
      { k: 'op', t: '唔識嗰個字', from: 'THE LAST PAGE', who: 'Ivy Cheung', head: 'The Word You Do Not Know', pic: 'news glasses', b: `
M Last year,|S I|V watched|O my father|V read|O an English newspaper|A on a train.=上年我喺火車上面，望住爸爸睇一份英文報紙。
S He|V left|O school|M at fourteen.|S He|V had|O no dictionary|- and|O no *intention* of asking me for help.=佢十四歲就冇讀書。佢冇字典，亦冇打算問我。

M When he reached a word he did not know,|S he|V did|O something that would *horrify* any teacher:|- he kept going.=撞到唔識嘅字，佢做咗件會嚇親任何老師嘅事：佢繼續讀。
- "You|V missed|O one,"|S I|V said.|- "I|V will catch|O it|M on the way back,"|S he|V said.=「你漏咗一個，」我話。「我返轉頭再捉佢，」佢話。
- And|S he|V did.|M Three lines later,|S the meaning|V *dawned on*|O him,|M as it often does when you give a story enough time.=佢真係捉到。三行之後，佢突然明白咗，好似平時一樣：你俾夠時間個故事，意思就會出現。

S We|V are taught|N that reading is a test with a mark at the end.|V Is|S it|C any wonder|N that so many people stop?=我哋學返嚟嘅係：讀書係一場測驗，最後有個分數。咁多人放棄，有乜出奇？
- But|S nobody, in any language,|V knows|O every word.|S Good readers|V are|C merely people who are not afraid of the *gaps*.=但冇人識晒任何一種語言嘅所有字。叻嘅讀者，只不過係唔怕有空位嘅人。

S My father|V folded|O the paper|- and|V gave|O it|A to me.|- "Your turn,"|S he|V said.=爸爸摺好份報紙，遞俾我：「到你喇，」佢話。`,
        w: [['intention', 24, ['打算', '注意', '機會'], 'asking me for help', '冇字典，又冇諗住問人：冇打算。'], ['horrify', 34, ['嚇壞', '令佢開心', '教識'], 'any teacher|he kept going', '老師最驚學生唔識都照跳過：嚇壞佢。'], ['dawned on', 17, ['突然明白', '天光', '落雨'], 'Three lines later', 'dawn 係天光：個腦突然光晒。'], ['gaps', 12, ['空位（唔識嘅字）', '鬼', '分數'], 'knows every word', '上一句講冇人識晒，空位就係唔識嗰啲字。']],
        q: [['爸爸撞到生字點做？', '跳過，繼續讀', '查字典', '問個女', 2], ['點解後來又明白咗？', '讀多幾行，意思自己出現', '個女話佢知', '佢估錯咗', 4], ['作者覺得叻嘅讀者係點？', '唔怕有唔識嘅地方', '個個字都識', '讀得最快', 6]] }
    ],
    wd: [
      { n: '講立場', w: ['argue|V|主張；爭論|She argues that schools should start later.|佢主張學校應該遲啲開始上課。', 'insist|V|堅持話|He insists that he is right.|佢堅持話自己啱。', 'admit|V|承認|I admit that I was wrong.|我承認我錯咗。', 'reject|V|拒絕|They rejected our offer.|佢哋拒絕咗我哋嘅提議。', 'urge|V|呼籲|Doctors urge people to rest.|醫生呼籲大家休息。', 'oppose|V|反對|Many people oppose the plan.|好多人反對個計劃。', 'defend|V|辯護；保衛|She defended her decision.|佢為自己個決定辯護。', 'deserve|V|值得；應得|You deserve a break.|你應該唞吓。'] },
      { n: '路牌字', w: ['therefore|M|所以|It is late; therefore, we should go.|好夜喇，所以我哋應該走。', 'nevertheless|M|即使咁樣|It rained. Nevertheless, we went.|落雨，但我哋照去。', 'whereas|M|而…就|He is loud, whereas she is quiet.|佢好嘈，而佢就好靜。', 'meanwhile|M|同時|Meanwhile, the soup was getting cold.|同時，啲湯凍緊。', 'furthermore|M|而且|Furthermore, it is free.|而且，佢係免費嘅。', 'in short|M|總之|In short, we need more time.|總之，我哋需要多啲時間。', 'in other words|M|即係話|In other words, you are too late.|即係話，你遲咗。', 'above all|M|最重要|Above all, be honest.|最重要係老實。'] },
      { n: '有幾大程度', w: ['entirely|M|完全|I entirely agree.|我完全同意。', 'largely|M|大部分|The town is largely empty.|個鎮大部分都空晒。', 'slightly|M|少少|Prices are slightly higher.|價錢貴咗少少。', 'merely|M|只不過|It was merely a joke.|只不過係講笑。', 'roughly|M|大約|It takes roughly an hour.|大約要一個鐘。', 'apparently|M|睇嚟；聽講|Apparently, he is rich.|聽講佢好有錢。', 'inevitable|C|避免唔到|Change is inevitable.|改變係避免唔到嘅。', 'obvious|C|明顯|The answer is obvious.|答案好明顯。'] },
      { n: '大問題', w: ['crisis|O|危機|The country is in crisis.|個國家有危機。', 'consequence|O|後果|Every choice has consequences.|每個選擇都有後果。', 'challenge|O|挑戰|Learning a language is a challenge.|學語言係個挑戰。', 'poverty|O|貧窮|Millions live in poverty.|幾百萬人生活貧窮。', 'inequality|O|不平等|Inequality is growing.|不平等愈嚟愈嚴重。', 'priority|O|首要嘅事|Safety is our priority.|安全係我哋首要。', 'alternative|O|另一個選擇|Is there an alternative?|有冇第二個選擇？', 'take for granted|V|當係應份|Do not take clean water for granted.|唔好當乾淨水係應份。'] }
    ],
    lo: { t: '一個人種嘅森林', from: 'THE LONG READ', head: 'The Forest That One Man Grew', pic: 'tree leaf', tip: ['先讀頭同尾', '專題文章好長。先讀第一段同最後一段，知道由邊度去到邊度，中間就易跟。'], dm: [0, 'e'],
      s: [['Dead snakes on the sand', '沙上面嘅死蛇', `
In the summer of 1979, a sixteen-year-old boy in the north-east of India found dozens of dead snakes on an island of sand.=1979 年夏天，印度東北部一個十六歲男仔，喺一個沙洲上面見到幾十條死蛇。
The river had carried them there in a flood, and because there was not a single tree, the sun had killed them.=河水泛濫將佢哋沖上嚟，但沙洲一棵樹都冇，太陽就曬死咗佢哋。
Jadav Payeng sat down beside them and cried.=Jadav Payeng 坐低喺佢哋隔籬，喊咗出嚟。`],
      ['"Nothing will grow there"', '「嗰度種唔到嘢㗎」', `
He asked the forest office to plant trees on the sand, but the officers told him that nothing would grow there.=佢叫林務處喺沙上面種樹，但官員話嗰度乜都種唔到。
Perhaps, they said, he could try bamboo.=佢哋話，或者你可以試吓種竹。
So he did, and day after day he returned with more plants, and later with ants to make the soil better.=佢真係去種，一日又一日帶多啲植物返去，後來仲帶埋螞蟻去改善泥土。`],
      ['Thirty years alone', '三十年得佢一個', `
For a few years, other workers helped, but when their project ended, they went home and he stayed.=頭幾年有其他工人幫手，但佢哋個項目一完就返屋企，得佢留低。
He kept some cows, sold their milk and looked after his trees every morning.=佢養咗幾隻牛，賣牛奶，每朝去睇住啲樹。
The sand became shade, and the shade became a forest that is larger than Central Park in New York.=沙地變成樹蔭，樹蔭變成森林，仲大過紐約中央公園。`],
      ['A hundred elephants', '一百隻大笨象', `
The government did not know that the forest existed until 2008, when about a hundred elephants disappeared into it.=政府一直唔知有呢個森林，直到 2008 年，大約一百隻大笨象走咗入去。
The officials who followed them could not believe their eyes.=跟住入去嘅官員，簡直唔信自己對眼。
Deer, tigers and thousands of birds were already living there.=入面已經住咗鹿、老虎同成千隻雀。`],
      ['Still planting', '仲喺度種', `
Since then, films have been made about him, and he has received one of the highest honours in India.=之後有人拍咗關於佢嘅電影，佢仲攞到印度其中一個最高榮譽。
Yet he still lived simply, sold milk and carried young trees across the river.=但佢生活照樣簡單，賣牛奶，帶住樹苗過河。
One person cannot save a planet, but it turns out that one person can plant a forest, as long as he does not stop.=一個人救唔到成個地球，但原來一個人種得出一個森林，只要佢唔停手。`]],
      q: [['sec', '想知點解佢會開始種樹，睇邊段？', 0], ['sec', '邊段講政府點樣發現？', 3], ['head', 4, ['Still planting', 'How elephants sleep', 'The end of the river']], ['line', '官員叫佢試種乜？', 1, 1, '搵 try：試吓種竹。'], ['line', '佢靠乜搵食？', 2, 1, '搵 sold：養牛，賣牛奶。'], ['line', '個森林有幾大？', 2, 2, '搵 larger than：大過紐約中央公園。'], ['sum', '成篇文想講乜？', '一個人堅持三十年，將沙地變成森林', '政府種咗個大森林', '點樣搵返大笨象']] },
    pe: { t: '作者真正想講乜', tip: ['重點收喺尾', '社論鍾意先讓一步、舉個例，最後先講真正想講嘅嘢。搵到主角同動詞，再睇最尾嗰截。'], s: [
      ['S! A city~一個城市|D that can find the money for three new shopping centres~有錢起三個新商場嘅|V! can surely find~一定搵到|O! a few dollars~幾蚊|M for a bench~買張長椅|D on which an old woman can rest.~俾婆婆坐低唞吓', '一個有錢起三個新商場嘅城市，一定搵到幾蚊買張長椅，俾婆婆坐低唞吓。', '張長椅俾邊個？', 5, ['個市應該俾得起張長椅', '個市要起多三個商場', '婆婆想買張長椅']],
      ['M While it is true that the scheme has made our streets cleaner,~雖然個計劃令街道乾淨咗係真嘅|S! it~佢|V! has done~做咗|O! little~好少|M for the people~為嗰啲人|D who clean them before the rest of us wake up.~喺我哋起身之前打掃嘅', '雖然個計劃真係令街道乾淨咗，但佢冇點幫到喺我哋起身之前打掃街道嘅人。', '作者承認咗乜？', 0, ['計劃冇點幫到清潔工', '街道愈嚟愈污糟', '清潔工起身太遲']],
      ['S! Those~嗰啲人|D who argue that young people no longer read~話後生仔唔再閱讀嘅|V! have clearly never watched~明顯從未睇過|O! a teenager~一個後生仔|D who has just received a message from someone they like.~啱啱收到鍾意嘅人嘅信息嘅', '話後生仔唔再閱讀嘅人，明顯從未睇過一個啱啱收到心上人信息嘅後生仔。', '收到邊個嘅信息？', 4, ['話後生仔唔閱讀嘅人諗錯咗', '後生仔真係唔再閱讀', '唔好睇人哋嘅信息']],
      ['M If we keep telling children that every mistake will follow them forever,~如果我哋成日同細路講，每個錯都會跟住佢一世|S! we~我哋|V! should not be~唔應該|C! surprised~覺得意外|M when they stop trying anything new.~當佢哋唔再試新嘢', '如果我哋成日同細路講，每個錯都會跟住佢一世，佢哋唔再試新嘢，我哋就唔應該覺得意外。', '我哋成日同細路講乜？', 0, ['嚇親細路，佢哋就唔敢試', '細路應該試新嘢食', '細路從來唔會錯']],
      ['S! The newspaper,~報紙|D which has survived two wars, a fire and the invention of the internet,~捱過兩場戰爭、一場火同互聯網嘅發明|V! may not survive~可能捱唔過|O! the belief of its own readers~自己讀者嘅諗法|N that news should be free.~新聞應該免費', '呢份報紙捱過兩場戰爭、一場火同互聯網嘅發明，但可能捱唔過自己讀者一個諗法：新聞應該免費。', '佢捱過乜？', 1, ['讀者想睇免費新聞，報紙可能捱唔住', '報紙上個月俾火燒咗', '讀者唔識上網']]] },
    ru: { t: '星期日份報紙', head: 'The Paper on Sunday', pic: 'news cup', b: `
When I was fifty, I could not read the news in English.=我五十歲嗰陣，睇唔明英文新聞。
I knew the small words: the, and, but, so. The big words looked like walls.=細字我識：the、and、but、so。啲大字就好似一幅幅牆。
My daughter gave me a newspaper for my birthday. "Read one story a week," she said. "Only one."=我生日，個女送咗份報紙俾我：「一個星期讀一篇，」佢話：「一篇就夠。」

The first Sunday, I read about a dog. It took me an hour.=第一個星期日，我讀咗一篇講狗嘅，用咗一個鐘。
I did not understand everything, but I knew that the dog was lost, and that a boy had found it.=我唔係全部都明，但知道隻狗走失咗，有個男仔搵返佢。
I was as happy as the boy.=我同個男仔一樣咁開心。

I read about rain, football and the price of eggs.=我讀過落雨、足球同蛋價。
Some weeks were hard. Some weeks I wanted to stop.=有啲星期好難，有啲星期我想放棄。
But every Sunday, I made a cup of tea, sat by the window and opened the paper.=但逢星期日，我都沖杯茶，坐喺窗邊，打開份報紙。

Then something strange began to happen. I stopped seeing words and started seeing people.=之後有件怪事發生：我見到嘅唔再係字，而係人。
A minister who was not telling the truth. A mother who was waiting for news.=一個冇講真話嘅部長，一個等緊消息嘅媽媽。
The walls had doors in them.=原來幅牆係有門嘅。

Last Sunday, I read the whole front page before my tea was cold.=上個星期日，杯茶都未凍，我已經讀完成個頭版。
I looked up. My daughter was watching me from the kitchen.=我擰高頭，個女喺廚房望住我。
"What does it say?" she asked.=「上面寫乜？」佢問。
"Sit down," I said. "I will tell you."=「坐低啦，」我話：「我講你聽。」`,
      q: [['個女送咗乜俾佢？', '一份英文報紙', '一本字典', '一隻狗'], ['第一篇讀咗乜？', '一隻走失嘅狗', '蛋價', '足球'], ['「The walls had doors in them」想講乜？', '原來大字都睇得明', '屋企裝修好咗', '報紙好厚'], ['最後讀成個頭版用咗幾耐？', '杯茶都未凍', '一個鐘', '成日']] }
  });
})(window.ENG_ROUTE);
