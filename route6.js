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
    st: { n: '國際', can: '世界新聞看得懂：哪裏出事、死傷多少、是誰說的。', st: [35], art: 's31',
      more: ['大楷的名字是人、地方還是公司', '旅遊警告叫你做什麼', '兩國談成怎樣'] },
    tr: { n: '大楷的名稱', idea: '句子中間有大楷字，就是名字，不用猜意思。只要分：是人、是地方，還是公司？答案多數在旁邊：Mr、to、shares in、a small town。',
      ex: ['Thousands left *Velmara* by road on Sunday night.', 'left 加大楷名字，還要坐車離開：是一個地方。', 'left|by road'],
      l: [
        { n: '人、地方、公司', s: [
          ['The night train to *Ostrey* takes four hours.', '去 Ostrey 的夜車要四個小時。', ['地方', '人', '公司'], 'train to|four hours', '火車去的，當然是地方。'],
          ['*Haldane* told reporters that she was sorry.', 'Haldane 和記者說她很抱歉。', ['人', '地方', '公司'], 'told reporters|she', '會說話，後面又用 she：是一個人。'],
          ['*Brightwell* cut 300 jobs and closed two factories.', 'Brightwell 裁了三百人，關了兩家工廠。', ['公司', '人', '地方'], '300 jobs|two factories', '有工廠、有三百個職位：是一家公司。'],
          ['*Okoro*, 34, won the race by two seconds.', '34 歲的 Okoro 快兩秒贏了比賽。', ['人', '地方', '公司'], '34|won the race', '名字後面跟着 34，是歲數：是一個人。'],
          ['Shares in *Nordane* fell by 9% on Friday.', 'Nordane 的股份星期五跌了 9%。', ['公司', '地方', '人'], 'Shares in', '有股份買賣：是一家公司。'],
          ['Heavy snow closed every school in *Tarn Valley*.', '大雪令 Tarn Valley 所有學校停課。', ['地方', '公司', '人'], 'every school in|snow', '有很多間學校，前面又有 in：是地方。']] },
        { n: '旁邊有介紹', s: [
          ['*Tarrowby*, a quiet fishing town, woke up to snow.', '寧靜的漁港小鎮 Tarrowby，早上起牀看見雪。', ['一個漁港小鎮', '一個漁夫', '一種魚'], 'a quiet fishing town', '兩個逗號中間就是介紹。'],
          ['The Danish toy maker *Lundo* will open a shop in Osaka.', '丹麥玩具公司 Lundo 會在大阪開店。', ['丹麥玩具公司', '丹麥一個城市', '一個小孩'], 'toy maker', '名字前面那組字已經介紹了：toy maker。'],
          ['Dr *Imani Reyes*, who runs the clinic, asked people to stay calm.', '診所負責人 Imani Reyes 醫生叫大家冷靜。', ['診所負責人', '一種藥', '一個病人'], 'Dr|who runs the clinic', 'who 後面就是他的身份。'],
          ['Storm *Dora* brought down trees across the north.', '風暴 Dora 吹倒了北部很多樹。', ['一場風暴', '一個女人', '一條村莊'], 'Storm|brought down trees', 'Dora 像人名，但前面有 Storm：風暴也有名字。'],
          ['*Operation Blue Net* led to 40 arrests in three countries.', '「藍網行動」在三個國家拘捕了四十人。', ['警方行動', '一家魚店', '一艘船'], 'led to|40 arrests', 'Operation ＝行動，結果拘捕了四十人。'],
          ['The ferry, the *Silver Star*, had 90 people on board.', '渡輪「銀星號」上有九十人。', ['一艘船', '一顆星', '一間酒店'], 'The ferry|on board', '前面說明 The ferry：船也有名字。']] }] },
    tx: [
      { k: 'live', t: '風暴直擊', from: 'WORLD DESK', head: 'Storm Dora: Latest', heads: ['14:05', '13:20', '11:45'], pic: 'wave home', b: `
S The airport in Velmara|V has reopened,|N the authorities say,|- but|S most flights|V are still *grounded*|M until tomorrow morning.=當局說 Velmara 機場已經重開，但大部分航班要到明早才能起飛。
S Passengers|V should call|O their airline|M before they leave home.=乘客出門之前應該打電話問航空公司。

S At least six people|V have died,|- and|S more than forty|V are still *unaccounted for*|A along the north coast.=北部沿岸至少六人死亡，還有四十幾人還沒找到。
S Rescue teams|V are using|O small boats|V to reach|O families trapped on their roofs.=救援隊用小艇去接被困在屋頂的家庭。

S Storm Dora|V *made landfall*|M just before dawn,|M with winds of 210 kilometres an hour.=風暴 Dora 在天亮前登陸，風速每小時 210 公里。
S The president|V has asked|O neighbouring countries|M for tents, clean water and medicine.=總統向鄰近國家要求帳篷、乾淨水和藥物。`,
        w: [['grounded', 4, ['停飛', '起飛', '加價'], 'has reopened|until tomorrow morning', '機場重開了，but 轉彎：飛機要留在地面。'], ['unaccounted for', 24, ['還沒找到', '沒錢付', '回了家'], 'have died|Rescue teams', '死了六個，還有四十幾個要出動救援隊去找。'], ['made landfall', 2, ['登陸', '停下', '下雪'], 'along the north coast', 'land 陸地 ＋ fall 下：風暴從海上來到陸地。']],
        q: [['現在航班怎樣？', '大部分明早才起飛', '全部照常起飛', '機場還沒開', 0], ['救援隊用什麼去救人？', '小艇', '直升機', '巴士', 3], ['總統問鄰國要什麼？', '帳篷、水、藥', '錢和車', '軍隊', 5]] },
      { k: 'news', t: '兩國會談', head: 'River Talks End Without a Deal', pic: 'flag wave flag', b: `
S Two days of talks|D between Arlen and Sorvia|V ended|M on Sunday|M without an agreement.=Arlen 和 Sorvia 兩天的會談，星期日結束，沒有達成協議。
S The two countries|V have argued|M for almost sixty years|A over the river that forms their border.=兩國為了做邊界的河，爭執了差不多六十年。

- "We|V are|C closer than we were,"|S Rosa Lind, Arlen's foreign minister,|V told|O reporters.=Arlen 外交部長 Rosa Lind 和記者說：「我們比之前接近了。」
S Her *counterpart* from Sorvia|V sounded|C less hopeful,|M saying that "words do not move water".=Sorvia 那邊的部長就沒那麼樂觀，她說「說話搬不動水」。

S Farmers on both sides|V say|N that they cannot wait much longer.=兩邊的農民都說不能再等。
S The river|V is|C at its lowest level since 1990,|- and|S this year's rice|V is already *at stake*.=那條河跌到 1990 年以來最低，今年的稻米已經有危險。
S The two governments|V have agreed|V to meet again|M in March,|M with someone from the United Nations in the room to *mediate*.=兩國政府同意三月再談，到時會有聯合國的人在這裏調停。`,
        w: [['counterpart', 20, ['對方的部長', '他丈夫', '記者'], 'foreign minister|from Sorvia', '一邊是外交部長，另一邊同級的那位就是 counterpart。'], ['at stake', 22, ['有危險', '大豐收', '很好吃'], 'lowest level since 1990', '河水太低，稻米就會有危險。'], ['mediate', 24, ['調停', '開戰', '收錢'], 'without an agreement|meet again', '兩邊談不攏，中間要有人幫忙談：調停。']],
        q: [['兩國爭什麼？', '一條做邊界的河', '一個島', '一座山', 1], ['這次會談結果怎樣？', '沒有達成協議', '簽了協議', '開始打仗', 0], ['為什麼農民不能再等？', '河水太低，稻米有危險', '米價太便宜', '沒有人買米', 5]] },
      { k: 'gov', t: '旅遊警告', from: 'FOREIGN OFFICE', head: 'Travel Advice: Sorvia', pic: 'plane sign', b: `
- What is the risk?=有什麼風險？
S We|V *advise against*|O all travel|A within 20 kilometres of the border.=我們勸你不要去邊境二十公里之內。
S Protests|V can begin|M without warning|- and|V may turn violent.=示威可能突然開始，還可能變得暴力。

- What if you are already there?=已經在那裏怎麼辦？
V *Steer clear of*|O crowds,|V keep|O your passport|A with you|- and|V do|O what the local authorities ask.=遠離人羣，護照隨身帶，照當地當局的說話做。
S The main airport|V is|C open,|- but|S the road to it|V is closed|M after dark.=主要機場有開，但去機場的路天黑後會封。

- Can we help?=我們可以幫你什麼？
V Call|O our office in the capital|M on 555 0142,|M day or night.=日夜都可以打 555 0142，找我們在首都的辦事處。
S We|V can *issue*|O a new passport|M within two days,|- but|S we|V cannot pay|O hotel or hospital bills.=我們兩天內可以發新護照，但不可以幫你付酒店或者醫院的錢。`,
        w: [['advise against', 15, ['勸你不要', '建議你去', '收錢帶你'], 'What is the risk?', 'against 是反對：叫你不要去。'], ['Steer clear of', 17, ['遠離', '開車去', '清潔'], 'crowds', 'steer 是控制方向，clear 是清：把車轉開，即是遠離。'], ['issue', 8, ['發出', '問題', '一期雜誌'], 'a new passport|within two days', 'issue 可以是「問題」。後面跟着護照，就是發出。']],
        q: [['哪裏最不要去？', '靠近邊境的地方', '首都', '機場', 1], ['已經在當地要怎樣？', '避開人羣、帶着護照', '立刻開車走', '去參加示威', 4], ['辦事處不會做什麼？', '幫你付酒店錢', '發新護照', '晚上接聽電話', 8]] },
      { k: 'letter', t: '前線的信', from: 'FIELD CLINIC 6', sub: 'By the light of my phone', pic: 'plus heart', b: `
- Dear Mum and Dad,=爸爸媽媽：
S I|V am writing|O this|A by the light of my phone,|M because the power went out again an hour ago.=我用電話的光寫這封信，因為一個小時前又停電。
S Our clinic|V is|C a school with no windows,|- and|S we|V see|O about two hundred patients|M a day.=我們的診所是一家沒有窗的學校，每天看大約二百個病人。

M This morning,|S a man|V walked in|M carrying his daughter,|D who had not eaten for four days.=今早有一個男人抱着女兒走進來，他四天沒有吃過東西。
S She|V was|C so *frail*|M that I could lift her with one hand.=她瘦弱得我一隻手就抱得起。
M By evening,|S she|V had drunk|O some milk|- and|V told|O me|N that my hat was silly.=到了晚上，她喝了一點奶，還說我的帽子很傻。
S It|V was|C the best *insult* of my life.=這句是我一生聽過最好的罵人說話。

V Please do not believe|O everything|A on the news.=新聞說的事，請不要全部相信。
S There|V is|C danger,|- but|S there|V are|C also people who share their last bowl of rice with a stranger.=這裏有危險，但也有人把最後一碗飯分給陌生人。
S I|V will be|C home|M by April.|V *Save*|O me some dumplings.=我四月前回到家，留一些餃子給我。`,
        w: [['frail', 22, ['瘦弱', '胖胖', '很吵'], 'lift her with one hand', '四天沒有吃東西，一隻手抱得起：很瘦弱。'], ['insult', 12, ['罵人說話', '禮物', '藥'], 'my hat was silly', '說人的帽子傻，即是罵人。不過她懂得罵人，即是好一點了。'], ['Save', 8, ['留下', '拯救', '儲錢'], 'some dumplings', 'save 可以是「救」或者「儲」。說餃子，就是留給我。']],
        q: [['他們的診所在哪裏？', '一家沒有窗的學校', '一艘船', '一間大醫院', 2], ['女孩到了晚上怎樣？', '可以喝奶，還會開玩笑', '病得更重', '回了家', 5], ['他最想爸爸媽媽知道什麼？', '有危險，但好人也很多', '他不會回來', '新聞全是假的', 8]] },
      { k: 'news', t: '海上十九天', head: 'After 19 Days at Sea, 300 Reach Land', pic: 'wave people', b: `
S A ship|D carrying more than 300 people, many of them children,|V reached|O the port of Ostrey|M early on Friday|M after nineteen days at sea.=一艘載着三百幾人、很多是小孩的船，在海上十九天之後，星期五清早到達 Ostrey 港。
S Four countries|V had already *turned it away*.=之前已經有四個國家不讓它入港。

S The passengers,|D who are *fleeing* a war in the east,|V ran out of|O clean water|M last weekend,|N the captain said.=船長說，這羣為了避開東面戰爭的乘客，上週末已經沒有乾淨水了。
- "We|V gave|O the last bottles|A to the babies,"|S he|V told|O local radio.=他和當地電台說：「最後幾瓶水，我們給了嬰兒。」

S Not everyone in Ostrey|V was|C pleased.=不是每個 Ostrey 人都高興。
S A small crowd|V shouted|A at the harbour,|- but|S they|V were *outnumbered*|M by neighbours holding blankets, hot soup and children's shoes.=有一小羣人在碼頭叫喊，但拿着被子、熱湯和童鞋來的街坊比他們多很多。

S The government|V has offered|O the families|O a place to stay|M for six months.=政府給這些家庭一個地方，可以住六個月。
S What will happen after that,|N the prime minister *conceded*,|V is|C "a question for all of us".=首相承認，之後怎樣算，「是我們所有人的問題」。`,
        w: [['turned it away', 25, ['不讓它進入', '歡迎它', '把它弄沉'], 'Four countries|nineteen days', '海上漂了十九天，因為四個國家都叫它離開。'], ['fleeing', 22, ['逃避', '參加', '欣賞'], 'a war in the east', '有戰爭，人就會逃走。'], ['outnumbered', 2, ['人數少於對方', '數錯了', '比對方更吵'], 'A small crowd', 'out ＋ number：對方人數比你多。'], ['conceded', 24, ['承認', '否認', '唱歌'], 'a question for all of us', '他自己也答不了，即是承認了還有問題。']],
        q: [['船為什麼在海上這麼久？', '四個國家不讓它進入', '壞了', '船長走了', 1], ['最後幾瓶水給了誰？', '嬰兒', '船長', '記者', 3], ['Ostrey 的人反應怎樣？', '幫忙的人比反對的多', '人人反對', '沒有人理會', 5]] }
    ],
    wd: [
      { n: '國家與人', w: ['president|S|總統|The president will speak tonight.|總統今晚會講話。', 'prime minister|S|首相|The prime minister lives in this house.|首相住在這間房子。', 'minister|S|部長|The health minister said sorry.|衛生部長道歉了。', 'parliament|S|國會|Parliament will vote on Monday.|國會星期一會投票。', 'foreign|C|外國的|She speaks two foreign languages.|她會說兩種外語。', 'international|C|國際的|This is an international airport.|這是國際機場。', 'border|A|邊境|They crossed the border at night.|他們晚上過了邊境。', 'region|A|地區|It rarely rains in this region.|這個地區很少下雨。'] },
      { n: '誰說的', w: ['authorities|S|當局|The authorities closed the beach.|當局封閉了沙灘。', 'spokesperson|S|發言人|A spokesperson answered our questions.|有一位發言人回答了我們的問題。', 'confirm|V|證實；確認|The police confirmed the news.|警方證實了這個消息。', 'announce|V|公布|They will announce the winner today.|他們今天會公布贏家。', 'deny|V|否認|He denied everything.|他什麼都否認。', 'reveal|V|透露|She did not reveal her plan.|她沒有透露計劃。', 'accuse|V|指控|They accused him of stealing.|他們指控他偷東西。', 'estimate|V|估計|We estimate that 500 people came.|我們估計有五百人來了。'] },
      { n: '出事', w: ['victim|O|受害人|The town gave food to the victims.|小鎮送食物給受害人。', 'disaster|O|災難|The flood was a disaster.|那場水浸是一場災難。', 'violence|O|暴力|We must stop the violence.|我們一定要停止暴力。', 'attack|V|襲擊|The dog attacked a bird.|狗襲擊了一隻鳥。', 'threat|O|威脅|The storm is a threat to the coast.|那場風暴對沿岸是一個威脅。', 'rescue|V|拯救|Firefighters rescued a cat.|消防員救了貓。', 'shelter|O|避難的地方|They found shelter in a school.|他們在學校避難。', 'missing|C|失蹤；不見了|Two boys are still missing.|還有兩個男孩失蹤。'] },
      { n: '談妥了', w: ['talks|S|會談|The talks lasted all night.|會談談了整晚。', 'summit|S|高峰會|The summit will be held in Rome.|高峰會會在羅馬舉行。', 'treaty|O|條約|Both countries signed the treaty.|兩個國家都簽了條約。', 'ban|V|禁止|The city will ban old cars.|那個城市會禁止舊車。', 'aid|O|援助|Food aid arrived this morning.|食物援助今早到了。', 'refugee|S|難民|The refugees need a safe home.|難民需要一個安全的家。', 'troops|S|軍隊|The troops left the city.|軍隊離開了城市。', 'resign|V|辭職|The minister had to resign.|部長要辭職。'] }
    ],
    lo: { t: '整晚轉來轉去', from: 'WORLD FILES', head: 'The Night a Whole Country Changed Sides', pic: 'car arrow', tip: ['跟時間字走', '說以前的事，每段都有年份或者「多少年後」。掃時間字，就知道哪樣先、哪樣後。'], dm: [2, 'In 1955|Eight years later|four years'],
      s: [['A strange Sunday morning', '古怪的星期日早上', `
At ten to five on the morning of 3 September 1967, every car on the roads of Sweden stopped.=1967 年九月三號早上四點五十分，瑞典路上每一輛車都停下。
Slowly, the drivers crossed to the other side, and there they stopped again and waited.=司機慢慢駛到另一邊，再停下等。
At five o'clock, the radio gave the signal, and a whole country began to drive on the right.=五點正，電台發出信號，整個國家開始靠右開車。`],
      ['Why change at all?', '為什麼要改？', `
Until that day, Sweden had driven on the left, although the countries next to it all drove on the right.=那天之前，瑞典是靠左開車，但旁邊的國家全部靠右。
To make things worse, most Swedish cars had the wheel on the left as well.=更糟的是，大部分瑞典車的方向盤都在左邊。
Drivers could not see what was coming when they tried to pass a slow truck, and too many of them died.=司機想越過慢車的時候，看不到對面有什麼來，很多人因此死亡。`],
      ['Eight out of ten said no', '十個有八個說不好', `
In 1955, the government asked the public, and 83% voted against the change.=1955 年政府問市民，83% 投票反對。
Eight years later, parliament decided to go ahead anyway.=八年後，國會決定照做。
That left four years to get almost eight million people ready.=剩下四年，要令差不多八百萬人準備好。`],
      ['Songs, milk and road signs', '歌、牛奶和路牌', `
A big letter H, from the Swedish word for "right", appeared on milk boxes and even on underwear.=牛奶盒上，甚至內衣褲上，都印了大大的 H 字，即是瑞典文「右」的第一個字母。
A song about keeping to the right became a hit on the radio.=有一首叫人靠右的歌，在電台大受歡迎。
On the last night, workers and soldiers changed about 360,000 road signs in a few hours.=最後一晚，工人和士兵幾個小時內換了大約三十六萬個路牌。`],
      ['What happened next', '之後怎樣', `
On the first Monday, there were fewer accidents than on a normal Monday, because everyone was so careful.=第一個星期一，意外比平時的星期一還要少，因為人人都很小心。
Within about two years, however, people had relaxed, and the numbers were back to normal.=不過大約兩年之內，大家鬆懈了，數字就回到平時那樣。
The night showed two things: a whole country can change a habit, and nobody stays careful forever.=那一晚證明了兩件事：整個國家都可以改變習慣，但沒有人會永遠那麼小心。`]],
      q: [['sec', '想知道為什麼要改，看哪段？', 1], ['sec', '哪段說市民怎樣投票？', 2], ['head', 4, ['What happened next', 'How to buy a Swedish car', 'Driving in the snow']], ['line', '哪個字母印在牛奶盒上？', 3, 0, '找 milk：印了大大的 H 字。'], ['line', '最後一晚換了多少個路牌？', 3, 2, '找大數字：about 360,000 road signs。'], ['line', '過了兩年之後怎樣？', 4, 1, 'however 後面：大家鬆懈了，數字回到平時那樣。'], ['sum', '整篇文章想說什麼？', '整個國家一晚之間改靠右開車', '瑞典人不喜歡開車', '為什麼牛奶盒要有字']] },
    pe: { t: '一句塞進整宗新聞', tip: ['摺起補充', '新聞句子長，是因為一句塞進了誰、在哪裏、什麼時候、誰說。先找誰、做什麼，其餘摺起，之後才逐條打開。'], s: [
      ['S! A fishing boat~一艘漁船|D carrying eleven people, including two children,~載着十一人，包括兩個小孩|V! sank~沉了|A off the north coast~在北部海岸對出|M late on Monday night,~星期一深夜|N officials said.~官員說', '官員說，一艘載着十一人、包括兩個小孩的漁船，星期一深夜在北部海岸對出沉了。', '在哪裏沉沒？', 3, ['一艘漁船沉了', '兩個小孩做了官員', '星期一開始捉魚']],
      ['S! The president,~總統|D who has led the country for eleven years,~他領導了國家十一年|V! announced~公布|M on Tuesday~星期二|N! that he would not stand in the next election,~他不會參加下次選舉|D which is expected in May.~預計在五月舉行', '領導了國家十一年的總統，星期二公布不會參加預計五月舉行的下次選舉。', '下次選舉什麼時候？', 5, ['總統不再參選', '總統贏了選舉', '選舉取消了']],
      ['M Despite warnings from the authorities,~雖然當局有警告|S! thousands of people~成千上萬的人|D who had lost their homes in the earthquake~在地震中失去家園的|V! were still sleeping~還是睡|A! in the open~在露天地方|M on Thursday,~星期四|M with heavy snow expected by the weekend.~預計週末前會下大雪', '雖然當局有警告，幾千個在地震中失去家園的人，星期四還是睡在露天，而週末前預計會下大雪。', '他們是什麼人？', 2, ['很多人還睡在露天', '很多人去了看雪', '當局蓋了很多房子']],
      ['S! The two countries,~兩個國家|D which have not spoken to each other since 2009,~2009 年起沒有說過話|V! agreed~同意|M after a night of talks~談了整晚之後|O! to open their border~開放邊境|M for three days~三天|M so that families divided by the war could meet.~讓被戰爭分開的家庭可以見面', '2009 年起沒有說過話的兩個國家，談了整晚之後，同意開放邊境三天，讓被戰爭分開的家庭可以見面。', '為什麼要開放？', 6, ['兩國同意開放邊境三天', '兩國又再打仗', '兩國停止了會談']],
      ['M According to a report published on Friday by the United Nations,~根據聯合國星期五發表的報告|S! more than half of the children~超過一半的小孩|D living in the camps along the river~住在河邊那些營地的|V! have never been~從未去過|A! inside a classroom,~課室裏|M even though most of them are over seven.~雖然大部分已經超過七歲', '根據聯合國星期五發表的報告，住在河邊營地的小孩，有超過一半從未進過課室，雖然大部分已經超過七歲。', '是哪裏的小孩？', 2, ['一半小孩從未進過課室', '小孩不准去河邊', '聯合國蓋了學校']]] },
    ru: { t: '行李回來了', head: 'The Bag That Came Back', pic: 'plane bag', b: `
Last year, I flew to Japan to see my sister.=去年我飛去日本探姐姐。
It was a long trip, and I was very tired when I got there.=路程很長，到達時我很累。
I waited an hour for my bag. Everyone else took their bags and left.=我等行李等了一個小時，其他人拿了行李全走了。
Then the lights went off. My bag was not there.=然後燈關了，我的行李不在。

A woman at the desk was very kind.=櫃枱有一個女人很友善。
"We will find it," she said. "What is in it?"=「我們會找到的，」她說：「裏面有什麼？」
"My clothes," I said, "and a box of tea for my sister."=「我的衣服，」我說：「和一盒給姐姐的茶葉。」
She wrote it all down and gave me a card with a number on it.=她全寫下來，給了我一張有號碼的卡。

For three days, I wore my sister's clothes.=那三天，我穿姐姐的衣服。
They were too small, and she laughed every time she looked at me.=那些衣服太小，她每次看到我都笑。
We walked, ate noodles and talked until late. I forgot about the bag.=我們逛街、吃麵、談到很晚，我也忘記了行李。

On the fourth day, a man came to the door with it.=第四天，有一個男人拿着它來到門口。
The bag had been to Paris, then London, and then back to Hong Kong.=行李去過巴黎，再去倫敦，再回到香港。
It had seen more of the world than I had!=它見過的世界比我還多！
Inside, the tea was still dry. We opened it and sat down in the kitchen.=裏面的茶葉還是乾的。我們打開它，在廚房坐下。

"Next time," said my sister, "come without a bag."=「下次，」姐姐說：「不要帶行李來了。」
So this year, I did. I had only a toothbrush and a box of tea.=所以今年我真的沒有帶，只有一支牙刷和一盒茶葉。
It was the best trip of my life.=那次是我一生最好的旅行。`,
      q: [['他去日本做什麼？', '探姐姐', '上班', '讀書'], ['頭三天他穿誰的衣服？', '姐姐的', '新買的', '酒店的'], ['行李去過哪裏？', '巴黎和倫敦', '紐約', '沒有離開過日本'], ['今年他帶了什麼去？', '牙刷和茶葉', '兩件大行李', '姐姐的衣服']] }
  });

  /* ═════ 第 32 站 研究 ═════ */
  S(32, {
    st: { n: '研究', can: '健康、科學新聞看得懂，還分得出可不可信。', st: [36], art: 's32',
      more: ['研究了哪些人、跟了多久', '「有關」不等於「引致」', '「風險加倍」其實有多大'] },
    tr: { n: '用來做什麼', idea: '不知道一件東西叫什麼名字？看它用來做什麼、誰用、放在哪裏。知道用途，就知道是什麼。',
      ex: ['She looked at the tiny cells through a *microscope*.', '用來看很小的細胞：顯微鏡。', 'looked at the tiny cells through'],
      l: [
        { n: '什麼工具', s: [
          ['The nurse used a *syringe* to give me the flu jab.', '護士用針筒幫我打流感針。', ['針筒', '紗布', '藥水'], 'give me the flu jab', '用來打針的：針筒。'],
          ['He put the pot on the *stove* to boil some water.', '他把水壺放上爐頭燒水。', ['爐頭', '冰箱', '書桌'], 'boil some water', '水壺放上去就能燒水：爐頭。'],
          ['She dug a hole with a *shovel* and planted the tree.', '她用鏟子掘了一個洞，種了一棵樹。', ['鏟', '傘', '刷'], 'dug a hole', '掘洞用的：鏟子。'],
          ['You need a sharp *saw* to cut this wood.', '你要一把鋒利的鋸子，才能鋸開這塊木。', ['鋸', '尺', '膠水'], 'cut this wood', 'saw 可以是「看見」。這裏前面有 a sharp，用來切木：鋸子。'],
          ['Carry the baby in this *sling* so that your hands are free.', '用這條揹帶背着嬰兒，雙手就空出來。', ['揹帶', '嬰兒牀', '奶瓶'], 'Carry the baby|hands are free', '抱着嬰兒但不用手：揹帶。'],
          ['He read the temperature on the *thermometer* and wrote it down.', '他看了溫度計上的溫度，寫下來。', ['溫度計', '時鐘', '磅'], 'read the temperature', '上面看到溫度：溫度計。']] },
        { n: '什麼人、什麼地方', s: [
          ['A *plumber* came to fix the pipe under the sink.', '有一個水管工人來修理洗手盆下面的水管。', ['水管工人', '廚師', '郵差'], 'fix the pipe', '修理水龍頭的人。'],
          ['The *surgeon* opened his chest and repaired his heart.', '外科醫生打開他的胸口，修補他的心臟。', ['外科醫生', '護士', '歌手'], 'opened his chest|his heart', '開刀的人。'],
          ['A *translator* turned the letter from Chinese into English.', '翻譯員把信從中文變成英文。', ['翻譯員', '郵差', '律師'], 'from Chinese into English', '把一種語言變成另一種的人。'],
          ['The planes are kept in a *hangar* at night.', '飛機晚上放在機庫。', ['機庫', '餐廳', '車廂'], 'planes are kept', '放飛機的地方。'],
          ['Old papers from the city are kept in the *archive*.', '城市的舊文件保存在檔案館。', ['檔案館', '垃圾站', '街市'], 'Old papers|kept', '保存舊文件的地方。'],
          ['He spent a week in a *ward* with twenty other patients.', '他和另外二十個病人在病房住了一個星期。', ['病房', '課室', '停車場'], 'twenty other patients', '很多病人一起住的地方。']] }] },
    tx: [
      { k: 'news', t: '咖啡和長命', head: 'Does Coffee Help You Live Longer?', pic: 'cup heart', b: `
S There|V is|C good news|M for anyone who cannot start the day without a cup of coffee.=沒有咖啡就工作不了的人，有好消息。
S Researchers at Northfield University|V followed|O 40,000 adults|M for eleven years.=Northfield 大學的研究員，跟進了四萬個成年人十一年。
S Those who drank two or three cups a day|V were|C 12% less likely|V to die|M *over that period*.=每天喝兩三杯的人，這段時間死亡的機會低 12%。

- However,|S the study|V does not prove|N that coffee was the reason.=不過，那個研究沒有證明原因就是咖啡。
S People who drink coffee|V may also have|O better jobs, more friends or healthier *habits*.=喝咖啡的人，可能工作好一點、朋友多一點，或者習慣健康一點。

- "We|V found|O a *link*, not a cause,"|S Professor Helen Au|V said.=「我們找到的是關聯，不是原因，」Helen Au 教授說。
- "If you hate coffee,|S this study|V is not|C a reason to start."=「如果你討厭喝咖啡，這個研究不是叫你開始喝。」`,
        w: [['over that period', 20, ['那段時間內', '過期了', '一天之內'], 'eleven years', '上一句說了十一年，that period 就是那十一年。'], ['habits', 13, ['習慣', '衣服', '家'], 'better jobs, more friends', '排列着說他們生活有什麼不同：工作、朋友、習慣。'], ['link', 8, ['關聯', '網址', '鐵鏈'], 'not a cause', 'link 可以是網址。這裏和「原因」相對：是關聯。']],
        q: [['研究跟了那些人多久？', '十一年', '兩三年', '十二個月', 1], ['為什麼不可以說是咖啡的功勞？', '喝咖啡的人可能有其他好處', '咖啡太貴', '參加的人太少', 4], ['教授建議什麼？', '不喜歡就不用特意喝', '每天喝五杯', '不要再喝', 6]] },
      { k: 'abs', t: '小睡的研究', from: 'JOURNAL OF SLEEP AND WORK', head: 'Short Naps and Mistakes on Night Shifts', heads: ['Aim', 'Method', 'Results', 'Conclusion'], pic: 'bed clock', b: `
- To find out|N whether a twenty-minute nap helps nurses to make fewer mistakes at night.=想知道睡二十分鐘，是不是可以令護士晚上少犯錯。

S 120 nurses|V took part|M for eight weeks|- and|V were divided|A into two groups|M *at random*.=120 個護士參加了八個星期，隨機分成兩組。
S One group|V slept|M for twenty minutes at 3 a.m.,|- while|S the other|V *carried on* working.=一組凌晨三點睡二十分鐘，另一組就繼續工作。

S Nurses who slept|V made|O 28% fewer mistakes|M in the last three hours of their *shift*.=有睡的護士，下班前三個小時少犯 28% 錯誤。
S They|V also felt|C less tired|M on the way home.=他們回家路上也沒有那麼累。

S A short nap|V may be|C a cheap way to keep patients safe.=小睡可能是一個便宜的方法，保障病人安全。
S Larger studies|V are needed,|M because only one hospital took part.=因為只有一家醫院參加，還需要較大型的研究。`,
        w: [['at random', 24, ['隨機', '按年紀', '跟次序'], 'divided into two groups', '分組要公平，不可以自己選：隨機。'], ['carried on', 25, ['繼續', '拿走', '停下'], 'while|slept for twenty minutes', '一組睡，while 另一組就繼續做。'], ['shift', 8, ['更次（上班時間）', '搬動', '禮物'], 'the last three hours', '說的是晚上上班的那幾個小時：更次。']],
        q: [['誰參加了？', '120 個護士', '病人', '醫科學生', 1], ['有睡的那組有什麼分別？', '最後三個小時錯誤少了', '薪金高了', '上班遲了', 3], ['這個研究的弱點在哪裏？', '只有一家醫院參加', '沒有分組', '只有一天時間', 6]] },
      { k: 'qa', t: '怎樣看健康新聞', from: 'HEALTH TODAY', head: 'Read Past the Headline', who: 'Dr Imani Cole', pic: 'plus news', b: `
A>S Headlines|V often say|N that something "doubles your risk".|V Should|S we|V worry?=那些標題經常說某樣東西「令風險加倍」，我們需要擔心嗎？
B>V Ask|N "Double what?"|M If one person in 10,000 used to get ill and now it is two,|S your risk|V is still|C *tiny*.=要問：「什麼的兩倍？」如果本來一萬人裏有一個病，現在兩個，你的風險還是很小。
A>S What else|V do|S you|V check?=你還會看什麼？
B>S Who|V was studied.|S A lot of early research|V is done|A on mice,|- and|S a mouse|V is not|C a small person with a tail.=看他們研究了哪些人。很多初期研究用老鼠做，而老鼠不是有尾巴的小人兒。
A>V Does|S it|V matter|N who paid for the study?=誰出錢做研究，有沒有關係？
B>S It|V can.|M If a chocolate company *funds* a study that says chocolate makes you clever,|S I|V take|O it|M *with a pinch of salt*.=可以有。如果朱古力公司出錢做研究，說吃朱古力會聰明，我就半信半疑。
A>- So|V should|S we|V stop reading|O health news?=那麼我們是不是不要再看健康新聞？
B>- No.|S One study|V is|C one brick.|V Wait|M until there is a wall.=不是。一個研究只是一塊磚，等到砌成一面牆才相信。`,
        w: [['tiny', 21, ['很小', '很大', '很貴'], 'one person in 10,000', '一萬人裏只有兩個：很小。'], ['funds', 20, ['出錢做', '反對', '收藏'], 'who paid for the study', '上一句問誰付錢，funds 就是付錢。'], ['with a pinch of salt', 17, ['半信半疑', '加一點鹽', '很開心'], 'a chocolate company', '照字面是加一點點鹽。賣朱古力的說朱古力好，當然半信半疑。']],
        q: [['看見「風險加倍」要問什麼？', '本來的風險有多大', '藥多少錢', '誰寫標題', 1], ['為什麼用老鼠做的研究要小心？', '老鼠跟人不同', '老鼠骯髒', '老鼠太貴', 3], ['最後說「牆」是指什麼？', '很多研究都說一樣的東西', '醫院的牆', '不要再看新聞', 7]] },
      { k: 'mail', t: '邀請你參加研究', from: 'Harbour Hospital', sub: 'Invitation to take part in a study', pic: 'mail plus', b: `
- Dear Mr Lau,=劉先生：
S We|V are looking for|O adults over fifty with high blood pressure|V to join|O a study of a new tablet.=我們想找五十歲以上、有高血壓的成年人，參加一種新藥的研究。
S Your doctor|V suggested|N that you might be *eligible*.=你的醫生說你可能符合資格。

S You|V would visit|O us|M once a month for a year|- and|V take|O one tablet|M a day.=你要每個月來一次，為期一年，每天吃一粒藥。
S Half of the group|V will receive|O the new drug,|- and|S the rest|V will get|O a *placebo*, which looks the same but has no medicine in it.=一半人會吃新藥，其餘吃安慰劑，外表一樣但裏面沒有藥。
S Neither you nor your doctor|V will know|N which one you are taking.=你和你的醫生都不會知道你吃的是哪種。

S Some people|V may feel|C dizzy|M in the first week.=有些人第一個星期可能會頭暈。
S Joining|V is|C your choice,|- and|S you|V may *withdraw*|M at any time|M without giving a reason.=參加與否由你決定，隨時都可以退出，不用解釋。
M If you have any questions,|V please call|O Nurse Ho|M on 555 0177.=有問題請打 555 0177 找何姑娘。`,
        w: [['eligible', 24, ['符合資格', '病得很重', '很有錢'], 'adults over fifty with high blood pressure', '他們在找某類人，你剛好是：符合資格。'], ['placebo', 5, ['假藥（安慰劑）', '維他命', '打針'], 'looks the same but has no medicine in it', '旁邊立刻解釋：外表一樣，但裏面沒有藥。'], ['withdraw', 8, ['退出', '提款', '畫畫'], 'your choice|at any time', '在銀行是提款。說參加，就是退出。']],
        q: [['他們想找什麼人？', '五十歲以上有高血壓的', '年輕健康的', '醫生和護士', 1], ['你會知道吃的是哪種藥嗎？', '不會，連醫生也不知道', '第一天就知道', '問護士就知道', 5], ['中途不想參加可以怎樣？', '隨時退出，不用說原因', '要罰錢', '要做滿一年', 7]] },
      { k: 'news', t: '沒有藥的藥', head: 'The Sugar Pill That Works', pic: 'flask smile', b: `
V Can|S a pill with nothing in it|V make|O you|C feel better?=一粒什麼都沒有的藥，可以令你舒服一點嗎？
S Doctors|V have known|M for centuries|N that it can.=醫生幾百年前已經知道：可以。

M In 2010,|S researchers in Boston|V went|A one step further.=2010 年，波士頓的研究員再多走一步。
S They|V gave|O sugar pills|A to patients with a painful stomach *condition*|- and|V told|O them|O the truth:|- there was no medicine inside.=他們把糖丸給一羣有肚痛毛病的病人，還說明裏面沒有藥。
S The other patients in the study|V got|O no pills at all.=研究裏的其他病人就什麼也不吃。
M Three weeks later,|S 59% of those who took the pills|V said|N they had enough *relief*,|M compared with 35% of the others.=三個星期後，吃糖丸的那組有 59% 說舒服了，其他人只有 35%。

S Nobody|V is|C sure|M why.=沒有人肯定為什麼。
S A kind doctor and a daily routine|V may both *play a part*.=有一個好醫生、每天有規律，可能都有幫助。
- But|V do not *throw out*|O your real medicine.=但不要扔掉你的真藥。
S The study|V was|C small,|- and|S a sugar pill|V cannot kill|O a virus|- or|V cure|O a cancer.=那個研究很小，而糖丸殺不了病毒，也醫不好癌症。`,
        w: [['condition', 8, ['毛病', '條件', '冷氣'], 'patients|painful stomach', '合約裏是條件。說病人的胃，就是毛病。'], ['relief', 22, ['舒緩', '痛楚', '錢'], 'took the pills', '吃了藥丸之後，沒那麼痛：舒緩。'], ['play a part', 17, ['有一份作用', '做戲', '分開'], 'Nobody is sure why', '不是真的演戲：是其中一個原因。'], ['throw out', 25, ['扔掉', '吃光', '多買一點'], 'your real medicine', 'out ＝出去：扔出去。']],
        q: [['這個研究特別在哪裏？', '說明藥丸裏沒有藥', '用老鼠做', '沒有醫生參加', 3], ['三個星期後怎樣？', '吃糖丸的那組多一點人舒服了', '兩班一樣', '人人都好了', 5], ['作者提醒你什麼？', '不要停吃真藥', '多吃一點糖', '不要相信醫生', 8]] }
    ],
    wd: [
      { n: '做研究', w: ['researcher|S|研究員|The researcher asked us ten questions.|研究員問了我們十條問題。', 'professor|S|教授|My professor speaks very fast.|我的教授說話很快。', 'evidence|O|證據|There is no evidence for that.|這件事沒有證據。', 'sample|O|樣本；試用品|They tested a sample of the water.|他們測試了水的樣本。', 'survey|O|問卷調查|We did a survey of 200 people.|我們做了二百人的調查。', 'findings|S|研究結果|The findings surprised everyone.|研究結果令人人都很驚訝。', 'publish|V|發表；出版|She published her first book at sixty.|她六十歲出版第一本書。', 'participant|S|參加者|Each participant got a free lunch.|每個參加者都有免費午餐。'] },
      { n: '病和藥', w: ['disease|O|疾病|This disease is very rare.|這種病很罕見。', 'virus|S|病毒|The virus spreads through the air.|這種病毒經空氣傳播。', 'cancer|O|癌症|She is getting better after cancer.|她患癌之後正在好轉。', 'symptom|S|病徵|A fever is a common symptom.|發燒是常見病徵。', 'treatment|O|治療|The treatment takes six weeks.|那個療程要六個星期。', 'drug|O|藥；毒品|The new drug is safe for children.|這種新藥對小朋友安全。', 'surgery|O|手術|He needs surgery on his knee.|他的膝蓋要做手術。', 'cure|V|醫好|No pill can cure a cold.|沒有藥能醫好感冒。'] },
      { n: '可不可信', w: ['prove|V|證明|Can you prove it?|你證明得到嗎？', 'suggest|V|顯示；建議|The numbers suggest a problem.|那些數字顯示有問題。', 'associated with|C|和…有關|Smoking is associated with many diseases.|吸煙和很多病有關。', 'significant|C|明顯；重大|There was a significant change.|有明顯的改變。', 'factor|S|因素|Age is an important factor.|年紀是重要因素。', 'reliable|C|可靠|This website is not reliable.|這個網站不可靠。', 'exaggerate|V|誇大|He always exaggerates.|他總是誇大。', 'conclude|V|得出結論|They concluded that the water was safe.|他們的結論是水是安全的。'] },
      { n: '吃和動', w: ['diet|O|飲食|A good diet has a lot of vegetables.|好的飲食有很多蔬菜。', 'vitamin|O|維他命|Oranges are full of vitamin C.|橙有很多維他命 C。', 'protein|O|蛋白質|Eggs are rich in protein.|蛋有很多蛋白質。', 'calorie|O|卡路里|This cake has 600 calories.|這塊蛋糕有六百卡路里。', 'weight|O|體重；重量|He lost weight after the operation.|他做完手術後輕了。', 'lifestyle|O|生活方式|She changed her lifestyle.|她改變了生活方式。', 'obese|C|過胖|One in five children is obese.|五個小孩有一個過胖。', 'harmful|C|有害|Too much sun is harmful.|曬得太多太陽有害。'] }
    ],
    lo: { t: '一張地圖捉到兇手', from: 'MEDICINE STORIES', head: 'The Map That Caught a Killer', pic: 'map drop', tip: ['找因果字', '說研究的文章，because、so、that was why 後面才是答案。掃這幾個字，就知道為什麼。'], dm: [3, 'because|so|That was why'],
      s: [['Ten terrible days', '恐怖的十天', `
In the summer of 1854, people in Soho, a poor part of London, began to fall ill.=1854 年夏天，倫敦一個窮區蘇豪，開始有人病倒。
The disease was cholera, and it could kill a healthy adult in a few hours.=這種病是霍亂，幾個小時就可以奪去一個健康成年人的性命。
Within ten days, more than 500 people in a few small streets were dead.=十天之內，幾條小街已經死了超過五百人。`],
      ['Bad air, everyone said', '人人都說是空氣', `
In those days, most doctors believed that diseases spread through bad smells.=那時大部分醫生相信，疾病是靠臭味傳播。
London certainly smelled terrible, so nobody asked many questions.=倫敦的確臭得很，所以沒什麼人再問下去。
A quiet doctor called John Snow had another idea: he thought the killer was in the water.=有一個文靜的醫生叫 John Snow，他有另一個想法：兇手在水裏。`],
      ['Knocking on doors', '逐家逐戶拍門', `
Snow walked from house to house and asked where each family got its water.=Snow 逐間房子走，問每家人在哪裏取水。
Then he drew a small black line on a map for every person who had died.=然後每死一個人，他就在地圖上畫一條小黑線。
The lines were like an arrow: most of them stood around one water pump on Broad Street.=那些線好像箭嘴：大部分都圍着 Broad Street 一個水泵。`],
      ['The people who did not get ill', '沒有生病的人', `
Near the pump there was a beer factory, yet none of its seventy workers had died.=水泵附近有一家啤酒廠，但七十個工人沒有一個死亡。
That was why Snow visited the owner, who explained that the men drank free beer, so they never touched the water.=所以 Snow 去找老闆，老闆解釋工人有免費啤酒喝，所以從來不碰那些水。
Far away, a woman had died too, because she liked the taste of the Broad Street water and had it sent to her home.=很遠的地方也有一個女人死了，因為她喜歡 Broad Street 的水的味道，叫人送到家。`],
      ['A small thing with a big result', '小動作，大結果', `
Snow showed his evidence to the local council, and the next day the handle was taken off the pump.=Snow 把證據給地方議會看，第二天就拆走水泵的手柄。
The disease was already slowing down, and many experts still refused to believe him.=那時疫症已經開始減慢，很多專家還是不肯相信他。
Years after his death, science proved him right, and today his map is in almost every book about public health.=他死了很多年之後，科學證明他對，現在說公共衛生的書幾乎每本都有他的地圖。`]],
      q: [['sec', '想知道人們以前以為這個病怎樣傳播，看哪段？', 1], ['sec', '哪段說他怎樣畫地圖？', 2], ['head', 4, ['A small thing with a big result', 'How to make your own beer', 'The best water in London']], ['line', '啤酒廠的工人為什麼沒事？', 3, 1, 'so 前面：他們喝免費啤酒，不碰那些水。'], ['line', '那些線圍着什麼？', 2, 2, '冒號後面：圍着 Broad Street 一個水泵。'], ['line', '議會第二天做了什麼？', 4, 0, '找 the next day：拆走水泵的手柄。'], ['sum', '整篇文章想說什麼？', '一個醫生用地圖證明這個病從水而來', '倫敦的空氣很臭', '喝啤酒會長命']] },
    pe: { t: '研究句子穿很多衣服', tip: ['剝走哪些人、怎樣做', '研究新聞的主角穿着很多件衣服：多少人、多大、跟了多久。先找他們「發現」了什麼，其餘摺起。'], s: [
      ['S! Children~小孩|D who grew up in homes with more than eighty books~家裏有超過八十本書的|V! did~成績較好|C! better~好一點|A in reading tests~在閱讀測驗|M at the age of fifteen,~十五歲的時候|M even when their parents had left school early.~就算父母很早離開學校', '家裏有超過八十本書的小孩，十五歲時閱讀測驗成績較好，就算父母很早離開學校也是。', '是哪些小孩？', 1, ['家裏多書，閱讀測驗好一點', '父母要再讀書', '十五歲才開始讀書']],
      ['S! The new drug,~那種新藥|D which has been tested on 3,000 patients in six countries,~在六個國家三千個病人身上試過|V! cut~減低|O! the risk of a second heart attack~再次心臟病發的風險|M by almost a third,~差不多三分之一|N the researchers reported.~研究員報告', '研究員報告，那種在六個國家三千個病人身上試過的新藥，把再次心臟病發的風險減低差不多三分之一。', '試過多少人？', 1, ['新藥減低心臟病再發的風險', '新藥引致心臟病', '六個國家禁止那種藥']],
      ['M After watching more than 2,000 people for twenty years,~觀察了二千幾人二十年之後|S! a team at Northfield University~Northfield 大學一個團隊|V! has concluded~得出結論|N! that good friends protect our health~好朋友保障我們健康|M almost as much as giving up smoking.~差不多和戒煙同樣有用', 'Northfield 大學一個團隊觀察了二千幾人二十年，結論是好朋友對健康的保障，差不多和戒煙一樣大。', '跟了他們多久？', 0, ['好朋友對健康很有用', '吸煙的人朋友多', '大學不准吸煙']],
      ['S! None of the vitamins~那些維他命沒有一種|D that people buy to stop a cold~人們買來防感冒的|V! made~令|O! any difference~有分別|M in a study of 700 office workers,~在七百個文員的研究裏|M half of whom took a sugar pill without knowing it.~當中一半人不知道自己吃的是糖丸', '一個有七百個文員參加的研究發現，人們買來防感冒的維他命，沒有一種有分別；當中一半人不知道自己吃的是糖丸。', '哪些人參加？', 4, ['維他命防不了感冒', '文員不准吃糖', '感冒要吃維他命']],
      ['M Although the results look exciting,~雖然結果看來很令人興奮|S! Dr Cole,~Cole 醫生|D who did not take part in the study,~他沒有參加這個研究|V! warned~提醒|N! that it was too early to change what we eat,~要改變飲食還太早|M because only forty people had been tested.~因為只有四十個人試過', '雖然結果令人興奮，但沒有參加研究的 Cole 醫生提醒，只有四十個人試過，要改變飲食還太早。', '為什麼還太早？', 5, ['不要這麼快改變飲食', '四十歲要改變飲食', 'Cole 醫生做了這個研究']]] },
    ru: { t: '一個月不吃糖', head: 'My Month Without Sugar', pic: 'cup cross', b: `
My doctor looked at the numbers and then looked at me.=我的醫生看一看數字，再看一看我。
"Mr Wong," he said, "how much sugar do you eat?"=「王先生，」他說：「你吃多少糖？」
"Not much," I said. That was not true.=「不多，」我說。這句不是真的。
So I made a plan. For one month, I would eat no sugar.=所以我訂了一個計劃：一個月不吃糖。

The first week was terrible.=第一個星期很慘。
I had a bad head every day, and I was angry with everyone.=我每天頭痛，對人人都發脾氣。
My wife said, "Please, eat a cake!"=我太太說：「拜託你吃蛋糕吧！」
I started to read the back of every box in the kitchen.=我開始看廚房裏每個盒子的背面。
There was sugar in the bread, the sauce and even the soup.=麵包有糖，醬汁有糖，連湯也有糖。

In the second week, I slept better.=第二個星期，我睡得好一點。
In the third week, something strange happened. I ate an apple, and it was very, very sweet.=第三個星期發生了怪事：我吃了蘋果，覺得很甜很甜。
Had apples always been like this?=蘋果是不是一直也這樣的？

On the last day, I went back to the doctor.=最後一天，我回去見醫生。
The numbers were better, and he was happy.=那些數字好了，他很開心。
Then I went to my old cafe and asked for my old coffee, with three sugars.=之後我去回從前那家 cafe，點回從前那杯咖啡，三包糖。
I could not finish it.=我喝不完。
"Is something wrong?" asked the girl.=「是不是有問題？」女孩問。
"No," I said. "The coffee is the same. I am the one who has changed."=「不是，」我說：「那杯咖啡沒有變，變了的是我。」`,
      q: [['他為什麼戒糖？', '醫生看見數字不好', '太太叫他', '糖太貴'], ['第一個星期怎樣？', '頭痛，經常發脾氣', '睡得很好', '很開心'], ['第三個星期有什麼怪事？', '覺得蘋果很甜', '不會吃東西', '看見鬼'], ['最後那杯咖啡怎樣？', '他喝不完', '他喝了三杯', '沒有糖了']] }
  });

  /* ═════ 第 33 站 經濟 ═════ */
  S(33, {
    st: { n: '經濟', can: '加息、物價、裁員的新聞看得懂，知道對自己荷包有什麼影響。', st: [37], art: 's33',
      more: ['加價信哪裏要留意', '圖表和文字一起看', '公司說的原因可不可信'] },
    tr: { n: '一條橫線', idea: '兩個字中間有一條橫線，就是合起來做一個意思。從尾看到頭：self-employed，employed 是請人，self 是自己：自己請自己。',
      ex: ['She is *self-employed*, so she has no boss.', '自己請自己：自己做老闆。', 'has no boss'],
      l: [
        { n: '從尾看起', s: [
          ['These *energy-saving* bulbs cut our bill by half.', '這些省電燈泡令電費少了一半。', ['省電的', '很貴的', '很亮的'], 'cut our bill by half', '尾是 saving（節省），頭是 energy（能源）。'],
          ['The drinks are *duty-free*, so you pay no tax.', '那些飲品免稅，不用付稅。', ['免稅', '不用上班', '免費任喝'], 'pay no tax', 'free ＝不用，duty ＝稅。'],
          ['This is a *cash-only* shop, so put your card away.', '這家店鋪只收現金，把卡收回吧。', ['只收現金', '沒有現金', '只收卡'], 'put your card away', 'only ＝只，cash ＝現金。'],
          ['It was a *record-breaking* year: the shop had never sold so much.', '今年破了紀錄：店鋪從未賣過這麼多。', ['破紀錄', '很普通', '很慘淡'], 'had never sold so much', 'breaking ＝打破，record ＝紀錄。'],
          ['We need a *long-term* plan, not one for this week.', '我們要一個長遠計劃，不是只想這個星期。', ['長遠', '臨時', '很長的'], 'not one for this week', 'term ＝時期，long ＝長。'],
          ['It is a *family-run* hotel: the mother cooks and the son drives the bus.', '這間酒店由一家人打理：媽媽做飯，兒子開車。', ['一家人打理', '只招待家庭', '很大的'], 'the mother cooks', 'run 可以是「打理」，family ＝家庭。']] },
        { n: '一眼看出樣子', s: [
          ['He left a *well-paid* job at the bank to grow vegetables.', '他辭了銀行的高薪工作，去種菜。', ['薪金高', '很辛苦', '沒有薪金'], 'at the bank', 'well ＝好，paid ＝付錢：薪金好。'],
          ['They sell *ready-made* meals for people with no time to cook.', '他們賣即食飯餐，給沒時間做飯的人。', ['現成', '要自己煮', '很鹹'], 'no time to cook', 'made ＝做好，ready ＝準備好。'],
          ['The *once-busy* street now has only two shops.', '以前很旺的街，現在只剩兩間店鋪。', ['以前很旺', '現在很旺', '一星期一次'], 'now has only two shops', 'once ＝曾經。now 和它相反。'],
          ['He gave a *half-hearted* smile and looked away.', '他勉強笑了一下，望向別的地方。', ['勉強', '很開心', '心臟病'], 'looked away', '只有半個心：不是真心笑。'],
          ['The *eye-catching* red sign made everyone stop.', '那個搶眼的紅色招牌令人人都停下。', ['搶眼', '眼痛', '很小'], 'made everyone stop', 'catching ＝捉住，eye ＝眼。'],
          ['We took a *cost-cutting* step and turned off half the lights.', '我們為了省錢，關了一半燈。', ['省成本', '加薪', '搬店'], 'turned off half the lights', 'cutting ＝減，cost ＝成本。']] }] },
    tx: [
      { k: 'news', t: '又加息', head: 'Home Loans to Cost More From Monday', pic: 'home money arrow', b: `
S The Central Bank|V raised|O interest rates|M by a quarter of a point|M on Thursday,|M for the third time this year.=中央銀行星期四加息 0.25 厘，今年第三次。
S Its chief, Daniel Moy,|V said|N that *the move* would help to *bring down* prices,|D which have gone up by 5% since last winter.=行長 Daniel Moy 說，這一步有助壓低物價；物價從去年冬天到現在升了 5%。

- What does this mean for you?=對你有什麼影響？
M If you have a home loan of two million dollars,|S you|V will pay|O about $290 more|M each month.=如果你有二百萬樓宇貸款，每個月要多付大約 $290。
M If you have *savings*,|S the news|V is|C better,|M because your bank should pay you a little more.=如果你有積蓄，就是好消息，因為銀行應該會給你多一點利息。

- "Families|V are already *cutting back on*|O meat and milk,"|S Rita Ng, who runs a food bank,|V said.=「那些家庭已經節省得肉和奶都少買，」食物銀行負責人 Rita Ng 說。
- "They|V cannot wait|M until next year|M for prices to fall."=「他們等不到明年才減價。」`,
        w: [['the move', 20, ['加息這個決定', '搬家', '動一動'], 'raised interest rates', '上一句說加息，the move 就是指它。'], ['bring down', 25, ['壓低', '推高', '拿下樓'], 'have gone up by 5%', 'down 向下：令物價跌下來。'], ['savings', 14, ['積蓄', '省電', '救命'], 'your bank should pay you', 'save 儲錢，變成 savings：儲下的錢。'], ['cutting back on', 25, ['減少', '剪下來', '多買一點'], 'meat and milk', 'cut 是減，back 是縮回：少買了。']],
        q: [['中央銀行做了什麼？', '加息', '減息', '派錢', 0], ['有樓宇貸款的人會怎樣？', '每月多付一點', '每月少付一點', '不用再付', 3], ['Rita Ng 擔心什麼？', '那些家庭節省得肉都少買', '銀行沒錢', '牛奶不新鮮', 5]] },
      { k: 'line', t: '雞蛋為什麼貴', head: 'Why Did Eggs Get So Expensive?', cap: 'A box of ten eggs', pre: '$', pic: 'egg graph', b: `
M For years,|S the price of eggs|V hardly moved.=很多年來，蛋價幾乎沒有動過。
M Then, in 2023,|S a bird disease|V *wiped out*|O millions of chickens,|- and|S prices|V shot up.=到 2023 年，一種禽鳥病令幾百萬隻雞死了，蛋價急升。
# 2021|18=2021 年，$18
# 2022|19=2022 年，$19
# 2023|27=2023 年，$27
# 2024|36=2024 年，$36
# 2025|24=2025 年，$24
M At the *peak*,|S a box of ten|V cost|O $36,|M twice as much as three years earlier.=最貴的時候，一盒十隻賣 $36，是三年前的兩倍。
S Some shops|V sold|O only one box|A to each customer.=有些店鋪每個客人限買一盒。
S Prices|V have *eased*|M since then,|M as farms have raised new birds.=農場重新養雞，價錢之後回落。
- Even so,|S a box|V still costs|O a third more|M than it did in 2021.=即使如此，一盒雞蛋還是比 2021 年貴三分之一。`,
        w: [['wiped out', 25, ['殺光', '抹乾淨', '養大了'], 'a bird disease', 'out ＝沒有了。雞病令所有雞死了。'], ['peak', 21, ['最高的時候', '山頂纜車', '開頭'], '$36', '$36 是整張圖最高的那一點。'], ['eased', 21, ['回落', '升得更快', '沒有變'], 'farms have raised new birds', '圖裏從 $36 跌到 $24：回落。']],
        q: [['2023 年為什麼會漲價？', '雞有病，死了很多', '農民罷工', '多了人吃雞蛋', 1], ['最貴的時候，店鋪怎樣做？', '每人限買一盒', '不再賣雞蛋', '送蛋', 8], ['現在和 2021 年比怎樣？', '貴三分之一', '一樣', '便宜了一半', 10]] },
      { k: 'mail', t: '加價通知', from: 'Harbour Broadband', sub: 'Changes to your Home 300 plan', pic: 'wifi money', b: `
- Dear customer,=親愛的客戶：
M From 1 March,|S the price of your plan|V will go up|M from $138 to $158 a month.=從三月一號起，你的計劃從每月 $138 加到 $158。
S This|V is|C our first increase in three years,|- and|S it|V will help|O us|V to *keep pace with*|O rising costs.=這次是我們三年來第一次加價，幫我們追得上不斷上升的成本。

- What you get=你有什麼好處
M To thank you for staying with us,|S we|V will double|O your internet speed|M at no extra charge.=多謝你一直支持，我們會把你的上網速度加快一倍，不另外收費。
S The change|V is|C *automatic*,|- so|S you|V do not need|V to do|O anything.=這個改動會自動生效，你什麼也不用做。

- If you do not agree=如果你不同意
S You|V may end|O your contract|M without a fee|M by writing to us before 20 February.=二月二十號之前寫信給我們，就可以免費終止合約。
M After that date,|S a charge of $400|V will *apply*.=過了那天，就要收 $400。`,
        w: [['keep pace with', 7, ['追得上', '走得比較慢', '停下等'], 'rising costs', '成本在升，價錢都要跟着升：追得上。'], ['automatic', 5, ['自動', '要申請', '很貴'], 'do not need to do anything', 'so 後面解釋：你什麼也不用做。'], ['apply', 8, ['生效，要收', '申請', '塗藥膏'], 'a charge of $400', 'apply 平時是申請。說收費，就是「適用」。']],
        q: [['每個月要多付多少？', '$20', '$138', '$400', 1], ['想免費離開，要怎樣做？', '二月二十號前寫信', '打電話投訴', '什麼也不用做', 7], ['什麼也不做會怎樣？', '自動加價和加快速度', '立刻斷網', '要付 $400', 5]] },
      { k: 'news', t: '用漢堡包量度金錢', head: 'The Burger That Measures Money', pic: 'globe plate money', b: `
M In 1986,|S a British magazine|V invented|O a *light-hearted* way to compare money around the world:|- the price of a hamburger.=1986 年，一本英國雜誌想出一個輕鬆方法，來比較世界各地的錢：看漢堡包多少錢。
S The same burger|V is sold|A in about a hundred countries,|M with the same meat, bread and sauce.=同一款漢堡包在大約一百個國家有賣，肉、麵包、醬汁都一樣。

M *In theory*,|S it|V should cost|O the same|A everywhere.=理論上，到處都應該一樣價。
M In practice,|S it|V might cost|O six dollars|A in one country|- and|O three|A in another.=實際上，在一個國家可能六元，另一個國家就三元。
S That|V suggests|N that your money buys more in the second country.=即是你的錢在另一個國家可以買多一點東西。

- Of course,|S the test|V is not|C perfect,|M because rent and wages are hidden inside every burger.=當然這個方法不完美，因為每個漢堡包裏，都藏着租金和人工。
- Still,|S it|V has taught|O students|O more about money|M than many *heavy* books.=不過它教會學生的金錢知識，比很多沉悶的書還多。`,
        w: [['light-hearted', 33, ['輕鬆可愛', '心臟病', '很沉重'], 'the price of a hamburger', '心情輕鬆：用漢堡包來計算錢，挺可愛。'], ['In theory', 15, ['理論上', '在戲院', '很久以前'], 'In practice', '下一句 In practice（實際上）和它相對。'], ['heavy', 29, ['沉悶難讀', '很新', '很便宜'], 'books', '漢堡包很容易明白，和它比，那些書就很難讀。']],
        q: [['這個方法比較什麼？', '同一個漢堡包在各地多少錢', '哪個漢堡包好吃', '哪本雜誌好看', 0], ['漢堡包在一個國家便宜一點，即是怎樣？', '你的錢在那裏可以買多一點東西', '那裏的包小一點', '那裏沒有人吃', 4], ['這個方法有什麼不完美？', '價錢裏有租金和人工', '只有一個國家有賣', '沒有人會做', 5]] },
      { k: 'news', t: '玩具廠結業', head: 'Toy Factory to Close After 62 Years', pic: 'building cross', b: `
S Lundo,|D which has made wooden toys in Harwick since 1964,|V will close|O its last factory there|M in June,|M with the loss of 240 jobs.=1964 年起在 Harwick 做木玩具的 Lundo，六月會關閉那裏最後一家工廠，240 人失去工作。
S Workers|V were told|M by video call|M on Monday morning,|M while some of them were still taking off their coats.=星期一早上，員工在視像通話裏收到消息，有些人還在脫外套。

S The company|V *blames*|O cheap imports and the rising price of wood.=公司怪責便宜的入口貨，和木材不斷加價。
- "We|V *held on*|M as long as we could,"|S chief executive Karin Holt|V said.=「我們已經支撐到最後，」行政總裁 Karin Holt 說。
- Yet|S Lundo|V made|O a profit of four million dollars|M last year,|- and|S Ms Holt's own pay|V rose|M by a fifth.=但 Lundo 去年賺了四百萬，Holt 自己的薪金還加了兩成。

S Staff|V have voted|V to *walk out*|M from next Tuesday.=員工投票決定，下星期二開始罷工。
- "My hands|V know|O this job,"|S Tom Reed, who has painted faces on toys for thirty-one years,|V said.|- "They|V do not know|O any other."=「我的雙手會做這份工作，」替玩具畫臉畫了三十一年的 Tom Reed 說：「其他東西它們不會。」
S The town council|V is looking for|O a buyer,|- but|S time|V is *running short*.=鎮議會在找買家，但時間不多。`,
        w: [['blames', 22, ['怪責', '多謝', '入口'], 'cheap imports and the rising price', '關廠總要有原因，公司就怪責這兩樣東西。'], ['held on', 25, ['撐着', '拿着電話', '立刻放棄'], 'as long as we could', '盡力撐到最久：held on。'], ['walk out', 25, ['罷工', '外出走走', '加班'], 'Staff have voted', '投票決定一起走出去：罷工。'], ['running short', 7, ['不多，不夠', '跑得慢', '很長'], 'but', 'but 轉彎：在找買家，不過時間不夠。']],
        q: [['員工怎樣知道？', '星期一早上視像通話', '收到信', '看報紙', 1], ['哪件事令人覺得公司不老實？', '去年賺了錢，老闆還加薪', '木很貴', '員工太多', 4], ['小鎮在做什麼？', '找人買下工廠', '建新廠', '派錢給員工', 7]] }
    ],
    wd: [
      { n: '升還是跌', w: ['soar|V|急升|Rents soared last summer.|去年夏天租金急升。', 'plunge|V|急跌|Sales plunged after the news.|消息一出，銷量急跌。', 'decline|V|下跌；衰退|The number of birds is declining.|鳥的數目不斷下跌。', 'recover|V|恢復；好轉|The shop recovered after the storm.|風暴之後，店鋪慢慢恢復。', 'peak|S|頂峰|Traffic reaches its peak at six.|六點是塞車最厲害的時候。', 'steady|C|平穩|She has a steady job.|她有一份穩定的工作。', 'sharply|M|大幅地|Prices fell sharply in May.|五月價錢大跌。', 'remain|V|維持；仍然|The price remains the same.|價錢維持一樣。'] },
      { n: '你的錢', w: ['income|O|收入|Their income is low.|他們收入很低。', 'wage|O|工資|The wage is $60 an hour.|工資是每小時 $60。', 'loan|O|貸款|He took out a loan to buy a car.|他借了一筆貸款買車。', 'inflation|S|通脹|Inflation makes food more expensive.|通脹令食物貴了。', 'interest rate|S|利率|The interest rate is 3%.|利率是三厘。', 'pension|O|退休金|My aunt lives on her pension.|我阿姨靠退休金生活。', 'afford|V|負擔得起|We cannot afford a new sofa.|我們買不起新沙發。', 'share|O|股份；一份|He sold his shares last week.|他上星期賣了一些股份。'] },
      { n: '公司新聞', w: ['chief executive|S|行政總裁|The chief executive left in May.|行政總裁五月走了。', 'investor|S|投資者|Investors are worried.|投資者很擔心。', 'launch|V|推出|They will launch a new phone.|他們會推出新電話。', 'competition|O|競爭；比賽|There is a lot of competition.|競爭很大。', 'strike|V|罷工|The drivers may strike on Friday.|司機星期五可能罷工。', 'lay off|V|裁員|The company laid off fifty people.|公司裁了五十人。', 'go bankrupt|V|破產|The airline went bankrupt.|那家航空公司破了產。', 'workforce|S|全體員工|Half of the workforce is over fifty.|員工有一半超過五十歲。'] },
      { n: '政府怎樣做', w: ['boost|V|推動；增加|The new bridge will boost trade.|新橋會推動貿易。', 'reduce|V|減少|We must reduce waste.|我們一定要減少浪費。', 'shortage|O|短缺|There is a shortage of nurses.|護士短缺。', 'scheme|O|計劃|The scheme helps young families.|這個計劃幫年輕家庭。', 'unemployment|S|失業（率）|Unemployment is falling.|失業率在下跌。', 'ease|V|舒緩|This tea will ease the pain.|這杯茶可以舒緩痛楚。', 'burden|O|負擔|The debt is a heavy burden.|債務是一個很重的負擔。', 'introduce|V|推出；介紹|The city will introduce a new tax.|那個城市會推出新稅。'] }
    ],
    lo: { t: '一句笑話令貨品賣光', from: 'MONEY MATTERS', head: 'The Shortage That Began With a Joke', pic: 'shop question', tip: ['一段一句', '每讀完一段，停一停，用自己的話說出一句大意。說不出，就再看一次那段。'], dm: [3, 'The shortage was real only because everyone believed in it\\.'],
      s: [['A nervous winter', '人心惶惶的冬天', `
At the end of 1973, people in the United States were worried about almost everything.=1973 年底，美國人差不多什麼都擔心。
The price of oil had jumped, and there were long lines of cars at every petrol station.=油價急升，每個油站都有長長的車龍。
Newspapers warned about a new shortage nearly every week.=報紙差不多每個星期都警告有東西短缺。`],
      ['One joke on television', '電視上一句笑話', `
On 19 December, the host of a famous late-night show found a small news story about toilet paper.=十二月十九號，一個出名深夜節目的主持，找到一則說廁紙的小新聞。
He told his audience that it was disappearing from the shops, and everybody laughed.=他和觀眾說，廁紙在店鋪快要絕跡，人人都笑。
But about twenty million people were watching at home, and not all of them knew it was a joke.=但是大約有二千萬人在家裏看，不是人人都知道是開玩笑。`],
      ['The morning after', '第二天早上', `
By noon the next day, shops all over the country had nothing left.=第二天中午，全國的店鋪已經賣光。
People who had never bought more than one pack at a time were filling their cars.=以前一次最多買一包的人，現在一車一車地買。
Those who came late saw the empty shelves, and that was all the proof they needed.=遲到的人看見空空的貨架，已經覺得證據確鑿。`],
      ['A joke comes true', '笑話成真', `
In fact, the factories had never stopped, and there was plenty of paper for everyone.=其實工廠從來沒有停過，廁紙多得夠所有人用。
The shortage was real only because everyone believed in it.=短缺會變成真的，只是因為人人都相信。
Some shops allowed only two rolls for each customer, but this rule made people even more nervous.=有些店每人限買兩卷，但這條規定令大家更加緊張。`],
      ['Why it keeps coming back', '為什麼每次都再來', `
The host explained on television that he had been joking, and after some weeks the shelves were full again.=主持在電視解釋他只是開玩笑，幾個星期之後，貨架又滿了。
The same thing had happened in Japan a few weeks earlier, and in 2020 it happened again almost everywhere.=幾個星期之前，日本也發生過同樣的事；到 2020 年，差不多到處都再來一次。
The lesson is simple: when enough people are afraid of a shortage, they create one.=道理很簡單：夠多人怕短缺，就真的會短缺。`]],
      q: [['sec', '想知道第二天店鋪怎樣，看哪段？', 2], ['sec', '哪段說工廠其實沒有停過？', 3], ['head', 0, ['A nervous winter', 'A quiet summer', 'How to find cheap oil']], ['line', '那晚大約多少人在看？', 1, 2, '找大數字：about twenty million people。'], ['line', '每人限買兩卷，結果怎樣？', 3, 2, 'but 後面：令大家更加緊張。'], ['line', '最後學到什麼道理？', 4, 2, '找 The lesson is simple：後面就是。'], ['sum', '整篇文章想說什麼？', '夠多人相信有短缺，就真的會短缺', '廁紙是誰發明的', '電視節目很好笑']] },
    pe: { t: '錢的長句', tip: ['數字先摺起', '經濟新聞一句可以有三、四個數字。先找哪樣東西升還是跌，數字留到最後才打開。'], s: [
      ['S! The price of rice,~米價|D which feeds more than half of the people in the world,~養活世界一半以上人口|V! rose~升了|M by 14%~升了 14%|M between January and March,~一月到三月之間|M the biggest jump in fifteen years.~十五年來最大升幅', '養活世界一半以上人口的稻米，一月到三月之間價錢升了 14%，是十五年來最大升幅。', '什麼時候升？', 4, ['米價升了', '米不夠吃', '一月下大雨']],
      ['M With fewer tourists arriving since the spring,~春天開始遊客少了|S! small hotels~小酒店|D that borrowed money to build new rooms~借錢建新房間的那些|V! are finding~覺得|O! it~（這件事）|C! hard to pay back their loans.~很難還清貸款', '春天開始遊客少了，借錢建新房間的小酒店，現在很難還清貸款。', '為什麼還不了？', 0, ['小酒店很難還錢', '遊客不喜歡新房間', '酒店春天才開門']],
      ['S! The company,~那家公司|D which was once the largest camera maker in the world,~曾經是世界最大的相機廠|V! went bankrupt~破產|M last month~上個月|M because it had not understood how quickly phones would replace its products.~因為它看不到電話會這麼快取代它的產品', '曾經是世界最大相機廠的公司，上個月破產，因為它看不到電話會這麼快取代它的產品。', '為什麼會破產？', 4, ['一間相機公司破產', '電話公司買了相機廠', '相機又再流行']],
      ['M Even though unemployment has fallen for six months in a row,~雖然失業率連跌六個月|S! more than a third of workers~超過三分之一的工人|D under the age of twenty-five~二十五歲以下的|V! say~說|N! that they cannot afford to leave their parents\' home.~他們沒錢搬離父母家', '雖然失業率連跌六個月，但二十五歲以下的工人，有超過三分之一說沒錢搬離父母家。', '是哪些工人？', 2, ['很多年輕人沒錢搬出去住', '失業率升了六個月', '父母想年輕人搬走']],
      ['S! Drivers at four of the city\'s five bus companies~市內五家巴士公司其中四家的司機|V! will strike~會罷工|M from Monday,~從星期一開始|M unless the owners agree by midnight on Sunday~除非老闆星期日半夜前同意|O to a pay rise of at least 6%.~加薪最少 6%', '市內五家巴士公司，其中四家的司機從星期一開始罷工，除非老闆星期日半夜前同意加薪最少 6%。', '怎樣才不用罷工？', 3, ['巴士司機準備罷工', '巴士加價 6%', '老闆已經加了薪金']]] },
    ru: { t: '爺爺的傘', head: "Grandpa's Umbrellas", pic: 'umbrella rain', b: `
My grandfather sold umbrellas outside the station for forty years.=我爺爺在車站外面賣傘，賣了四十年。
When the sun was out, he sat on a box and read the paper.=出太陽的時候，他坐在箱子上面看報紙。
When it rained, everyone wanted an umbrella at the same time.=一下雨，人人同一時間都想要雨傘。

One day, a man in a nice suit stopped to buy one.=有一天，一個穿漂亮西裝的男人停下來買傘。
It was raining hard, and there were only five left.=那時下着大雨，只剩五把。
"Why is it only twenty dollars?" the man asked. "You could ask for fifty today. People would pay."=「為什麼只賣二十元？」男人問：「你今天可以收五十，人們都會付。」
My grandfather smiled. "On sunny days, it is thirty," he said.=爺爺笑了：「晴天的時候賣三十，」他說。
The man did not understand. "That is bad business!"=男人不明白：「這樣做生意不行的！」

"On a sunny day," said my grandfather, "you buy an umbrella because you like it.=「晴天的時候，」爺爺說：「你買傘是因為你喜歡。
On a rainy day, you buy it because you need it.=下雨的時候，你買傘是因為你需要。
I do not want to make money from people who are wet and cold."=我不想賺又濕又冷的人的錢。」

The man paid and walked away. But he came back the next week, and the week after that.=男人付了錢就走。但下個星期他回來了，再下個星期又來。
He bought umbrellas for his wife, his boss and everyone in his office.=他買傘給太太、老闆，和辦公室每一個人。
"It is not even raining," said my grandfather.=「今天沒有下雨，」爺爺說。
"I know," said the man. "I just like to buy things from you."=「我知道，」男人說：「我只是喜歡幫襯你。」

My grandfather never got rich. But when he died, it rained, and three hundred people came.=爺爺從來沒有發達。但他離世那天下着雨，來了三百人。
Every one of them had one of his umbrellas.=人人都撐着他賣的傘。`,
      q: [['爺爺什麼時候賣得便宜一點？', '下雨的時候', '晴天的時候', '晚上'], ['為什麼他這樣做？', '不想賺全身濕透的人的錢', '雨傘不好', '想快點下班'], ['穿西裝的男人之後怎樣？', '經常回來買', '沒有再來一次', '開了傘店'], ['爺爺離世那天來了多少人？', '三百人', '五個人', '沒有人來']] }
  });

  /* ═════ 第 34 站 心理 ═════ */
  S(34, {
    st: { n: '心理', can: '說習慣、壓力、情緒的文章看得懂，可以用在自己身上。', st: [38], art: 's34',
      more: ['怎樣才能養成習慣', '作者是勸你還是罵你', '出名的實驗可不可信'] },
    tr: { n: '越說越厲害', idea: '英文喜歡一級一級地加強。看見 even、in fact、not just … but，後面的字一定比前面的強。懂得前面，就猜到後面。',
      ex: ['He was not just tired but *exhausted*.', '不只累，還要比累強：累得完全沒有力氣。', 'not just tired but'],
      l: [
        { n: '比前面強', s: [
          ['The soup was hot, in fact *scalding*.', '湯很熱，熱得燙嘴。', ['熱得燙嘴', '有一點暖', '冷了'], 'hot, in fact', 'in fact 加強：比 hot 強。'],
          ['It was not just big; it was *colossal*.', '它不只大，是巨大。', ['巨大', '很小', '中碼'], 'not just big', 'not just big：比大強。'],
          ['She was angry, even *furious*, when she saw the bill.', '她看見帳單很生氣，簡直怒不可遏。', ['怒不可遏', '有些悶', '很開心'], 'angry, even', 'even 加強：比 angry 強。'],
          ['The film was bad, perhaps even *dreadful*.', '電影很差，甚至差得不得了。', ['差到極點', '都挺好', '很長'], 'bad, perhaps even', '比 bad 強：差得不得了。'],
          ['I was not only surprised but *astonished*.', '我不只意外，簡直嚇得呆了。', ['嚇得呆了', '早就知道', '很睏'], 'not only surprised but', '比 surprised 強。'],
          ['The kitchen was clean, in fact *immaculate*: you could eat off the floor.', '廚房很乾淨，乾淨得一塵不染，在地上吃東西都可以。', ['一塵不染', '有些亂', '很小'], 'clean, in fact|eat off the floor', '比 clean 強：地上都可以吃東西。']] },
        { n: '輕一點還是重一點', s: [
          ['He was not afraid, only a little *uneasy*.', '他不是害怕，只是有一點不安。', ['有一點不安', '嚇得要死', '很興奮'], 'not afraid, only a little', 'only a little：比 afraid 弱。'],
          ['The pay is not great, but it is *adequate*.', '薪金不算高，但也夠用。', ['也算足夠', '高到離譜', '一元都沒有'], 'not great, but', '不是很好，但也過得去。'],
          ["I don't hate the song. I just find it a bit *dull*.", '我不是討厭那首歌，只是覺得有一點悶。', ['有些悶', '很好聽', '很吵'], "don't hate|a bit", '比 hate 弱：一點點悶。'],
          ['First came a whisper, then a voice, then a *roar*.', '一開始是小小聲，接着是說話聲，之後是大吼。', ['大吼', '更小聲', '沒有聲音'], 'a whisper, then a voice', '一級一級大聲：最後是大吼。'],
          ['Warm, hot, *sweltering*: each day was worse than the last.', '暖、熱、熱得要命：一天比一天差。', ['熱極了', '很涼爽', '很冷'], 'Warm, hot|worse than the last', '一級比一級強。'],
          ['From *hamlet* to village to town, the road got wider.', '從小村落到村莊，再到城鎮，路越來越寬。', ['小村落', '大城市', '大海'], 'to village to town', '下一級是 village，前面那個就更小。']] }] },
    tx: [
      { k: 'forum', t: '睡前停不了手', from: 'BETTER DAYS', head: "I can't put my phone down at night", heads: [['Kelly', '5 h', 64], ['Peter', '4 h', -8], ['Dr Lam', '2 h', 131]], pic: 'phone moon', b: `
S I|V am|C exhausted|- and|S I|V want|V to sleep,|- yet|S I|V lie|A there|M looking at my phone until two.=我很累、很想睡，但是躺着看電話看到兩點。
S It|V is not|N that the videos are good.|S I|V just cannot *bring myself to*|V stop.=不是影片好看，是我怎樣都停不了手。

S You|V simply have|O no willpower.|V Put|O the phone|A down.|S It|V is not|C *rocket science*.=你就是沒有意志力。放下電話吧，又不是很難。

S It|V is|C not so much a weak will as a strong *cue*.=與其說意志力弱，不如說那個提示太強。
S Your bed|V has become|O the signal|D that tells your brain to pick up the phone.=你的牀變成了信號，叫你的腦袋拿起電話。
V Leave|O it|A in the kitchen|- and|V buy|O a cheap alarm clock.=把電話放在廚房，買一個便宜的鬧鐘。
S You|V do not have to fight|O a habit|M if you never meet it.=避開一個習慣，就不用和它打架。`,
        w: [['bring myself to', 24, ['強迫自己', '帶上自己', '買給自己'], 'cannot|until two', '累得要死也停不了：強迫不了自己停下。'], ['rocket science', 17, ['很難的事', '太空火箭', '科學堂'], 'simply', '不是真的說火箭。他覺得很簡單。'], ['cue', 20, ['提示', '藥', '朋友'], 'the signal', '下一句換了名字再說：the signal。']],
        q: [['Kelly 有什麼問題？', '晚上停不了手看電話', '電話壞了', '不累', 0], ['Peter 怎樣看？', '覺得她沒有意志力', '覺得很慘', '叫她看醫生', 2], ['Lam 醫生教她怎樣做？', '把電話放在廚房', '吃藥', '看悶一點的影片', 5]] },
      { k: 'news', t: '一粒糖的實驗', head: 'The Sweet That Could Not See the Future', pic: 'kid plate clock', b: `
M Around 1970,|S scientists in California|V put|O a sweet|A in front of four-year-old children|- and|V made|O them|O an offer.=1970 年左右，加州的科學家在四歲小孩面前放一粒糖，跟他們談一個條件。
S They|V could eat|O it|M now,|- or|V wait|M for fifteen minutes|- and|V get|O two.=他們可以現在吃，或者等十五分鐘，拿兩粒。

M Years later,|S those who had waited|V seemed to do|C better|A at school.=多年後，等得到的小孩，讀書好像比較好。
S The test|V became|C famous,|- and|S worried parents|V began|V to teach|O their children|O *self-control*.=這個測試出了名，擔心的家長開始教子女自制。

M In 2018,|- however,|S another team|V repeated|O it|M with 900 children from many kinds of homes.=不過 2018 年，另一隊人找了九百個不同家庭的小孩再試一次。
M Once family income was counted,|S most of the difference|V *vanished*.=一計算家庭收入，大部分分別就沒有了。
S A child with a full fridge at home|V can afford to wait.=家裏冰箱滿滿的小孩，有本錢等。
M When you are never sure about dinner,|S eating the sweet now|V is not|C weak|- but|C *sensible*.=如果你從來不肯定有沒有晚飯吃，立刻吃掉糖不是軟弱，是明智。`,
        w: [['self-control', 33, ['自制力', '遙控器', '自助餐'], 'had waited', 'self 自己 ＋ control 控制：忍得住。'], ['vanished', 4, ['不見了', '變大了', '出了名'], 'however', 'however 轉彎：之前說有分別，現在就沒有了。'], ['sensible', 15, ['明智', '敏感', '頑皮'], 'not weak but', 'not … but：和「軟弱」相反，是讚他們。']],
        q: [['怎樣才拿到兩粒？', '等十五分鐘', '唱歌', '答對問題', 1], ['2018 年發現什麼？', '計算了家庭收入，分別大部分沒有了', '小孩不喜歡糖', '等得到的小孩一定成功', 5], ['作者怎樣看立刻吃的小孩？', '不是軟弱，是明智', '太貪心', '不能救', 7]] },
      { k: 'step', t: '冷靜四步', from: 'CALM CARD', head: 'For a Hard Moment', cells: [['TIME', '2 MIN'], ['WHERE', 'ANYWHERE']], pic: 'heart clock', b: `
S Stress|V makes|O you|V breathe fast,|- and|S breathing fast|V makes|O the stress|C worse.=壓力令你呼吸快，呼吸快又令壓力更大。
S This card|V helps|O you|V *break the circle*.=這張卡幫你打破這個惡性循環。

V Sit down,|- or|V stand|M with both feet flat on the floor.=坐下，或者雙腳平放地面站好。
V Breathe in|M through your nose|M while you count slowly to four.=用鼻吸氣，慢慢數到四。
V Breathe out|M for just as long,|M as if you were cooling a bowl of hot soup.=用一樣長的時間呼氣，好像吹涼一碗熱湯那樣。
V Name|O five things that you can see,|M *out loud* if nobody minds.=說出五樣你看見的東西，如果沒有人介意，就大聲說出來。
V Ask|O yourself|N whether the problem will still matter next year.=問問自己，這個問題明年還重不重要。
V *Go through* the steps|M again|M until your shoulders drop.=再做一次這幾步，直到肩膀放鬆下來。`,
        w: [['break the circle', 17, ['惡性循環', '打破圈', '圍圈跳舞'], 'makes the stress worse', '壓力和呼吸急促，一個弄差一個，好像一個圈。'], ['out loud', 24, ['說出聲', '在外面', '靜靜地'], 'Name five things|if nobody minds', '怕人介意，即是會作聲。'], ['Go through', 7, ['從頭做一次', '穿過門', '不用做'], 'the steps|again', '從第一步走到最後一步：做一次。']],
        q: [['為什麼要慢慢呼吸？', '呼吸得快會更大壓力', '想快點睡着', '練唱歌', 0], ['呼氣要好像做什麼？', '吹涼熱湯', '吹氣球', '吹蠟燭', 4], ['要說五樣什麼？', '看見的東西', '怕的東西', '想吃的東西', 5]] },
      { k: 'mail', t: '昨天的事', from: 'Grace Ho', sub: 'About yesterday', pic: 'mail heart', b: `
- Hi Ken,=Ken：
S I|V have been thinking|A about yesterday's meeting,|- and|S I|V owe|O you|O an apology.=我一直在想昨天的會議，我應該跟你道歉。
S I|V criticised|O your report|A in front of ten people,|M when I should have talked to you alone.=我在十個人面前批評你的報告，其實應該跟你單獨談。
S The numbers|V did need|O more work,|- but|S that|V is|C no excuse.=那些數字的確要再修改，但這不是藉口。
- To be honest,|S I|V had slept badly|- and|V *took it out on*|O you.=老實說，我前晚睡得很差，拿了你來出氣。

S Your idea about the evening buses|V is|C the best one we have had this year.=你那個晚上巴士的主意，是我們今年最好的一個。
S I|V *kicked myself*|M all the way home|M for not saying so.=我回家後一直都很後悔，沒有即場說出來。
V Could|S we|V have|O a coffee|M before lunch?=午飯前可以喝一杯咖啡嗎？
S I|V would like|V to hear|O the rest of it,|M this time without *interrupting*.=我想聽下去，這次不會打斷你。`,
        w: [['took it out on', 17, ['拿你來出氣', '帶你外出', '拿了出來'], 'slept badly', '自己睡得差，但罵了別人：出氣。'], ['kicked myself', 17, ['很後悔', '踢傷自己', '踢足球'], 'for not saying so', '不是真的踢：怪自己沒有說。'], ['interrupting', 24, ['打斷人說話', '喝咖啡', '拍照'], 'hear the rest of it', '想聽完其餘的，即是上次還沒說完就被她打斷。']],
        q: [['Grace 為什麼要道歉？', '在十個人面前批評 Ken', '遲到', '忘記開會', 2], ['她承認真正原因是？', '自己睡得差，拿人出氣', 'Ken 遲交報告', '老闆叫她罵', 4], ['她怎樣看 Ken 的巴士主意？', '今年最好的一個', '太貴', '要再想過', 5]] },
      { k: 'news', t: '為什麼我們會拖延', head: 'Why We Put Things Off', pic: 'calendar clock zzz', b: `
S You|V open|O the tax form,|V look at|O it|M for a second|- and|V decide|N that this is the perfect moment to clean the fridge.=你打開稅表，看了一秒，然後決定現在最適合清潔冰箱。
S Almost everyone|V *puts things off*,|- but|S about one adult in five|V does|O it|M so often that it hurts their work or health.=差不多人人都會拖延，但五個成年人有一個拖得影響工作或者健康。

S Most of us|V *put this down to*|O laziness or bad planning.=大部分人覺得是因為懶或者不懂得計劃。
S Many psychologists|V now believe|N that it is less about time than about feelings.=很多心理學家現在相信，問題不是時間，是情緒。
S The form|V makes|O us|C anxious,|- and|S walking away|V brings|O relief|M at once.=表格令我們焦慮，一走開就立刻鬆一口氣。
S That small reward|V teaches|O the brain|V to run away again|M next time.=這個小小的獎勵，教會腦袋下次再走開。

- So|S what|V helps?=那麼有什麼幫得上忙？
V Make|O the first step|C so small that it feels *ridiculous*:|- just write your name.=把第一步縮到小得可笑：只寫名字。
M Once you have started,|S the fear|V usually *shrinks*.=一開始了，那個恐懼通常就會縮小。
- And|V forgive|O yourself|M for yesterday.=還有，原諒昨天的自己。
M In one study,|S students who did so|V began|O their work|C earlier|M before the next exam.=有一個研究發現，這樣做的學生，下次考試早了開始溫習。`,
        w: [['puts things off', 25, ['拖延', '放下東西', '關燈'], 'clean the fridge', '不填稅表，走去清潔冰箱：把這件事推開，即是拖延。'], ['put this down to', 7, ['覺得是因為', '放下這樣東西', '寫下'], 'laziness or bad planning', '後面跟着原因：懶、不懂得計劃。'], ['ridiculous', 34, ['可笑', '很重要', '很難'], 'so small that|just write your name', '小得只寫名字：小得可笑。'], ['shrinks', 24, ['縮小', '變大', '唱歌'], 'Once you have started', '一開始做，就沒那麼怕：恐懼小了。']],
        q: [['很多心理學家現在怎樣看拖延？', '關乎情緒多於時間', '純粹是懶', '不會算數', 3], ['第一步應該怎樣？', '小得可笑', '一次過做完', '找人幫忙', 7], ['研究裏哪些學生早點溫習？', '原諒了自己的那些', '罵自己的那些', '最聰明的那些', 10]] }
    ],
    wd: [
      { n: '心情', w: ['stress|O|壓力|Exercise can reduce stress.|運動可以減壓。', 'anxious|C|焦慮|She feels anxious before exams.|她考試之前很焦慮。', 'depressed|C|情緒低落|He was depressed after he lost his job.|他失去工作之後情緒低落。', 'nervous|C|緊張|I get nervous on planes.|我坐飛機會緊張。', 'mood|O|心情|Dad is in a good mood today.|爸爸今天心情好。', 'emotion|O|情緒|He never shows his emotions.|他從來不表露情緒。', 'fear|O|恐懼|She has a fear of dogs.|她很怕狗。', 'jealous|C|妒忌|He was jealous of his brother.|他妒忌他弟弟。'] },
      { n: '習慣', w: ['routine|O|日常規律|Coffee is part of my morning routine.|咖啡是我早上規律的一部分。', 'behaviour|O|行為|The teacher praised his good behaviour.|老師讚他行為好。', 'reward|O|獎勵|Give yourself a small reward.|給自己一個小獎勵。', 'resist|V|忍住；抵抗|I cannot resist chocolate.|我看見朱古力就忍不住。', 'trigger|V|觸發|Dust can trigger a cough.|塵會令人咳。', 'temptation|O|誘惑|My phone is a big temptation.|我的電話是一個大誘惑。', 'willpower|O|意志力|You need more than willpower.|只有意志力不夠。', 'stick to|V|堅持|Make a plan and stick to it.|訂一個計劃，堅持做下去。'] },
      { n: '人與人', w: ['blame|V|怪責|Do not blame the driver.|不要怪責司機。', 'criticise|V|批評|My boss criticised my work.|老闆批評我的工作。', 'encourage|V|鼓勵|My teacher encouraged me to write.|老師鼓勵我寫東西。', 'forgive|V|原諒|Can you forgive me?|你可以原諒我嗎？', 'confident|C|有自信|She looks confident on stage.|她在台上很有自信。', 'personality|O|性格|He has a warm personality.|他性格很熱情。', 'relationship|O|關係|They have a good relationship.|他們關係很好。', 'embarrassed|C|尷尬|I was so embarrassed that my face went red.|我尷尬得臉都全紅了。'] },
      { n: '思考', w: ['assume|V|以為；假設|I assumed that he was the boss.|我以為他是老闆。', 'realise|V|發覺|She realised that she was late.|她發覺自己遲到。', 'focus on|V|集中|Focus on one thing at a time.|一次集中做一件事。', 'cope with|V|應付|How do you cope with stress?|你怎樣應付壓力？', 'attitude|O|態度|I like your attitude.|我喜歡你的態度。', 'bias|O|偏見|Everyone has some bias.|人人都有一點偏見。', 'conscious|C|清醒；有意識|He was conscious after the fall.|他跌倒之後還清醒。', 'on purpose|M|特意|Sorry, I did not do it on purpose.|對不起，我不是故意的。'] }
    ],
    lo: { t: '養成習慣要多久', from: 'MIND AND LIFE', head: 'How Long Does a New Habit Really Take?', pic: 'calendar check', tip: ['找「發現」', '說研究的文章，found、showed、on average 後面才是結果。前面怎樣做實驗，可以快速看過。'], dm: [2, 'On average'],
      s: [['The number everyone knows', '人人都知道的那個數字', `
Ask anyone how long it takes to form a habit, and the answer is often twenty-one days.=問人養成習慣要多久，答案多數是二十一天。
The number is on posters, in apps and in hundreds of books.=這個數字在海報、app 和幾百本書都看見。
There is only one problem: it is not true.=只有一個問題：它不是真的。`],
      ['Where did twenty-one come from?', '二十一從哪裏來？', `
In 1960, an American doctor who repaired faces wrote about something he had noticed.=1960 年，一個做整形手術的美國醫生，寫下他留意到的一件事。
After an operation, his patients needed at least twenty-one days to get used to the new face in the mirror.=做完手術，他的病人最少要二十一天，才習慣鏡子裏的新臉。
Over the years, readers repeated the number but forgot two small words: "at least".=多年來，讀者重複這個數字，但漏了兩個小字：「最少」。`],
      ['A real test', '真正的測試', `
About fifty years later, researchers in London asked 96 people to choose one small habit, such as drinking a glass of water with lunch.=大約五十年後，倫敦的研究員叫 96 個人選一個小習慣，例如午飯喝一杯水。
Every day, they wrote down whether they had done it and whether it felt natural yet.=他們每天寫下有沒有做到，和感覺自不自然。
On average, it took 66 days, but one person needed only 18, and the slowest would have needed 254.=平均要 66 天，但有人只用了 18 天，最慢的那個就要 254 天。`],
      ['What about the days you miss?', '漏了的日子怎麼辦？', `
Here is the good news: missing one day made almost no difference.=好消息是：漏了一天幾乎沒有影響。
People often give up after a bad day, because they assume that everything is lost.=很多人有一天做不到就放棄，因為他們以為前功盡廢。
In the study, they could simply carry on the next morning.=在研究裏，他們第二天早上照做下去就可以。`],
      ['Make it easy to begin', '令開始變得容易', `
First, choose something tiny and tie it to something you already do, such as brushing your teeth.=第一，選一件很小的事，綁着一件你本來就會做的事，例如刷牙。
Next, make it easy: leave your running shoes by the door, not in a box.=第二，令它變得容易：把跑鞋放在門口，不要藏起來。
Finally, stop counting, because a habit is not a race but a path that gets clearer each time you walk on it.=最後，不要再數日子，因為習慣不是比賽，是一條走得越多就越清楚的路。`]],
      q: [['sec', '想知道二十一天這個數字從哪裏來，看哪段？', 1], ['sec', '哪段教你怎樣開始？', 4], ['head', 3, ['What about the days you miss?', 'Why all habits are bad', 'The fastest man in London']], ['line', '平均要多少天？', 2, 2, '找 On average：66 天。'], ['line', '漏了一天會怎樣？', 3, 0, '冒號後面：幾乎沒有影響。'], ['line', '跑鞋應該放在哪裏？', 4, 1, '找 shoes：放在門口。'], ['sum', '整篇文章想說什麼？', '習慣要多久因人而異，漏一天沒關係', '二十一天一定養成習慣', '整形之後要怎樣休息']] },
    pe: { t: '說心事的長句', tip: ['先找主角，再看他怎樣', '說心理的句子，主角後面經常跟着 who 一大截。先跳過它，找到動詞，再回頭看是哪些人。'], s: [
      ['S! People~人們|D who cannot sleep before a big day~大日子之前睡不着的|V! often make~經常弄得|O! things~那些東西|C! worse~更差|M by lying in bed and telling themselves that they must fall asleep now.~躺在牀上，不停叫自己現在一定要睡着', '大日子之前睡不着的人，經常躺在牀上叫自己立刻要睡着，結果弄得更差。', '怎樣弄得更差？', 5, ['睡不着的人經常弄得自己更差', '大日子之前要早點起牀', '躺在牀上最舒服']],
      ['S! The way we talk to ourselves~我們怎樣和自己說話|M after a mistake~犯了錯之後|V! matters~重要|M far more than the mistake itself,~遠遠多於錯本身|N says Dr Yip,~Yip 醫生說|D who has worked with nervous players for twenty years.~他幫助球員已經二十年', '幫助球員二十年的 Yip 醫生說，犯錯之後我們怎樣和自己說話，遠遠比錯本身重要。', 'Yip 醫生是什麼人？', 5, ['錯了之後怎樣和自己說話很重要', '球員不可以犯錯', '醫生經常說錯話']],
      ['M Instead of asking why a child is being difficult,~不是問一個小孩為什麼這麼難教|S! a good teacher~好的老師|V! asks~問|N! what the child is afraid of,~小孩怕什麼|D which usually leads to a much better talk.~通常會談得好得多', '好的老師不會問一個小孩為什麼這麼難教，而是問他怕什麼，這樣通常會談得好得多。', '不要問什麼？', 0, ['好老師會問小孩怕什麼', '小孩不應該問問題', '老師很難相處']],
      ['S! Couples~夫婦|D who can laugh together about small problems~可以一起笑着說小問題的|V! are~是|C! more likely to stay together~更可能長長久久|M than those who never argue at all,~比起從來不吵架的那些|N a study of 130 families suggests.~一個追蹤了 130 個家庭的研究顯示', '一個追蹤了 130 個家庭的研究顯示，懂得一起笑着說小問題的夫婦，比從來不吵架的更可能長久。', '和哪些人比？', 4, ['懂得一起笑的夫婦更長久', '從來不吵架的夫婦最好', '一百三十個家庭離了婚']],
      ['M Although nearly everyone believes that they drive better than most people,~雖然差不多人人都相信自己開車比大部分人好|S! it~（這件事）|V! is~是|C! impossible~不可能|N! for more than half of us to be right,~我們有超過一半人是對的|D a fact that we prefer to forget.~這個事實我們寧願忘記', '雖然差不多人人都相信自己開車比大部分人好，但不可能超過一半人都對，這個事實我們寧願忘記。', '大家以為自己怎樣？', 0, ['不可能人人都比大部分人好', '大部分人不會開車', '一半人忘記怎樣開車']]] },
    ru: { t: '巴士站的早安', head: 'Good Morning at the Bus Stop', pic: 'bus people sun', b: `
Every morning, I wait for the bus with the same eight people.=每天早上我都和同樣八個人一起等巴士。
For three years, nobody said a word. We all looked at our phones.=三年來，沒有人說過一句話，人人都望着電話。
One of them was a tall man with a red hat. He always looked angry.=其中有一個戴紅帽的高個子，總是好像很生氣的樣子。
I was a little afraid of him.=我有一點怕他。

One Monday, my phone was dead, so I looked up.=有一個星期一，我的電話沒電，所以我抬起頭。
The man in the red hat was looking at me.=戴紅帽的男人望着我。
I did not know what to do, so I said, "Good morning."=我不知道做什麼好，就說了句：「早安。」
He looked surprised. Then he smiled. "Good morning," he said. "It is cold today."=他有點意外，然後笑了：「早安，」他說：「今天很冷。」
That was all.=就是這麼多。

The next day, I said it again. He said it back.=第二天，我又說，他又回答我。
On Wednesday, the old woman beside us said it too.=星期三，旁邊的婆婆也說了。
By Friday, all of us were talking.=到星期五，我們所有人都在聊天。
I learned that the man was called Joe. He was not angry at all. He just could not see well without his glasses!=我才知道那個男人叫 Joe。他根本不是生氣，只是沒有戴眼鏡看不清！

Last week, I was ill and stayed at home for four days.=上星期我病了，留在家四天。
When I came back to the bus stop, Joe gave me a bag of oranges.=我回到巴士站那天，Joe 給了我一個橙。
"We were worried about you," he said.=「我們很擔心你，」他說。

I think about it often. Three years is a long time to stand next to a friend and not know it.=我總是想起這件事。和一個朋友並排站了三年都不知道，真的很久。`,
      q: [['主角為什麼抬起頭？', '那部電話沒電', '有人叫他', '那輛巴士來了'], ['Joe 為什麼好像很生氣的樣子？', '沒有戴眼鏡，看不清', '真的很生氣', '覺得冷'], ['主角病完，Joe 給了他什麼？', '一袋橙', '一頂紅帽', '一部電話'], ['那個故事想說什麼？', '說一聲早安，可能就多一個朋友', '不要和陌生人說話', '等巴士很悶']] }
  });

  /* ═════ 第 35 站 文化 ═════ */
  S(35, {
    st: { n: '文化', can: '說食物、節日、語言的文章讀得懂，多認識一點世界。', st: [39], art: 's35',
      more: ['聽得懂導賞員說什麼', '外國字不懂也不用怕', '一樣食物怎樣走遍世界'] },
    tr: { n: '名詞變成動作', idea: '很多東西的名字，放在動詞的位置就會動：water 是水，water the plants 就是澆水。先想那樣東西用來做什麼，或者像什麼，就猜到動作。',
      ex: ['Please *water* the plants while I am away.', 'water 後面跟着 the plants：用水澆它們。', 'the plants'],
      l: [
        { n: '用它來做', s: [
          ['She *salted* the fish and left it in the sun.', '她用鹽醃魚，放在太陽下面。', ['放鹽醃', '捉到', '吃光'], 'the fish', 'salt 是鹽，變成動作就是放鹽。'],
          ['They *bottled* the sauce and sold it in the market.', '他們把醬汁入瓶，拿去街市賣。', ['入瓶', '倒了', '喝光'], 'the sauce|sold it', 'bottle 是瓶，變成動作就是入瓶。'],
          ['He *hammered* a sign to the front door.', '他用錘子把牌子釘在大門上。', ['用錘子釘', '用膠水黏', '拆走'], 'a sign to the front door', 'hammer 是錘子，用它來釘東西。'],
          ['The old man *buttoned* his coat and went out into the snow.', '老人家扣好外套，走出雪地。', ['扣好鈕扣', '除了', '賣了'], 'his coat|into the snow', 'button 是鈕扣，下雪當然扣好才出門。'],
          ['Someone had *oiled* the gate, so it opened without a sound.', '有人給閘門加了油，所以打開的時候沒有聲音。', ['加了油', '鎖了', '拆了'], 'without a sound', 'oil 是油，加了油就不會吱吱作響。'],
          ['The school *houses* a small museum on the top floor.', '學校頂樓設有一個小博物館。', ['裏面設有', '賣了', '正在蓋'], 'on the top floor', 'house 是房屋，好像房子那樣裝着它。']] },
        { n: '好像它那樣', s: [
          ['Thousands of people *packed* the square to watch the dancers.', '幾千人擠滿廣場看跳舞。', ['擠滿', '離開了', '打掃'], 'Thousands of people', 'pack 是收拾行李，好像塞滿一個行李箱那樣。'],
          ['Red lanterns *lined* the whole street.', '整條街兩邊掛滿紅燈籠。', ['排滿兩邊', '全部跌下來', '賣光'], 'the whole street', 'line 是線，好像畫線那樣排列。'],
          ['He *wolfed down* his dinner and ran back to work.', '他狼吞虎嚥吃完飯，跑回去工作。', ['狼吞虎嚥', '慢慢吃', '倒了'], 'ran back to work', 'wolf 是狼：好像狼那樣吃。'],
          ['The narrow road *snaked* up the hill to the temple.', '那條窄路彎彎曲曲上山，去到廟宇。', ['彎彎曲曲地上', '直直地下', '封閉了'], 'narrow road|up the hill', 'snake 是蛇：好像蛇那樣彎。'],
          ['The child *mirrored* every move the dancer made.', '小孩緊緊跟着舞者每一個動作。', ['緊緊跟着做', '打破', '不看'], 'every move', 'mirror 是鏡子：好像鏡子那樣照着做。'],
          ['The cook *eyed* the strange fruit for a minute before he cut it.', '廚師打量了那個怪水果一分鐘，才切開。', ['打量', '吃了', '扔掉'], 'for a minute before he cut it', 'eye 是眼睛：用眼睛望着。']] }] },
    tx: [
      { k: 'news', t: '會吹口哨的島', head: 'The Island That Whistles', pic: 'sound mountain', b: `
S La Gomera,|D a small Spanish island off the coast of Africa,|V has|O deep valleys and steep hills.=La Gomera 是非洲對開海面一個西班牙小島，有很深的山谷和很斜的山。
M Long before the telephone,|S farmers there|V found|O a clever way to talk across them:|- they whistled.=電話出現之前很久，那裏的農民就想到一個聰明方法隔着山谷聊天：吹口哨。

S This|V is not|C a code made of a few signals.=這不是只有幾個信號的暗號。
S It|V is|C real Spanish,|M with whistles *in place of* words.=它是真正的西班牙文，只是用口哨代替字。
S A farmer|V can ask|O a friend three kilometres away|N whether he wants dinner|- — and|V hear|O the answer.=農民可以問三公里外的朋友吃飯了沒有，還聽到他回答。

M By the 1980s,|S roads and phones|V had almost *silenced*|O it.=到八十年代，馬路和電話差點令它沉寂。
S Old people|V were|C afraid|N that the whistles would *die with them*.=老人家很害怕這種口哨會和他們一起消失。
- So|M since 1999,|S every schoolchild on the island|V has had to learn|O it.=所以由 1999 年起，島上每個學生都要學。
M Today,|S thousands of young people|V can do|O it,|- and|S no phone company|V has ever sent|O them|O a bill.=今天有幾千個年輕人懂得吹，而且沒有一家電話公司寄過帳單給他們。`,
        w: [['in place of', 7, ['代替', '在一個地方', '一起用'], 'with whistles', 'in the place of ＝站在它的位置：代替。'], ['silenced', 35, ['令它沉寂', '讚它', '學會它'], 'roads and phones', 'silence 是寂靜，變成動作就是令它沉寂。'], ['die with them', 17, ['跟他們一起消失', '和他們一起生病', '出了名'], 'Old people were afraid', '老人家走了，就沒有人會：一起消失。']],
        q: [['農民為什麼要吹口哨？', '山谷太深，這樣才可以聊天', '用來趕鳥', '喜歡唱歌', 1], ['那些口哨其實是什麼？', '西班牙文', '幾個暗號', '小鳥的語言', 3], ['1999 年起點？', '島上學生人人都要學', '沒有人再會', '禁止吹', 7]] },
      { k: 'info', t: '去別人家吃飯', from: 'GOOD GUEST GUIDE', head: "At Someone Else's Table", pic: 'plate heart', b: `
S Every country|V has|O table rules that nobody writes down.=每個國家都有一些沒有人寫下的飯桌規矩。
V Break|O one,|- and|S nobody|V will say|O anything|- — but|S they|V will remember|O it.=你犯了，沒有人會作聲，但他們會記得。
# Japan|It is fine to make noise with your noodles=日本：吃麵可以發出聲音
# South Korea|Wait until the oldest person starts=南韓：等最年長的那位才開始
# Ethiopia|Eat with your right hand, all from one big plate=埃塞俄比亞：用右手，大家吃同一個大碟
# Italy|Do not ask for cheese on fish=意大利：不要叫人在魚上面加芝士
M In Ethiopia,|S a friend|V may even put|O food|A straight into your mouth.=在埃塞俄比亞，朋友還可能直接把食物放進你口裏。
S It|V is called|C gursha,|- and|S it|V is|C a sign of love,|- so|V never *turn it down*.=這叫做 gursha，是愛的表示，所以千萬不要拒絕。
- When in doubt,|V watch|O your *host*|- and|V do|O the same.=不肯定的話，看着主人家，跟着做。
V Take|O a little|M first.|S You|V can always ask for|O *seconds*.=一開始拿一點，之後可以再添。`,
        w: [['turn it down', 25, ['拒絕', '調小聲', '扔掉'], 'a sign of love', '別人示好，當然不要拒絕。'], ['host', 24, ['主人家', '遊客', '侍應'], 'do the same', '不懂規矩就跟着誰？跟着主人家。'], ['seconds', 8, ['再添', '秒', '第二名'], 'Take a little first', 'second 可以是秒。說吃飯，就是第二份。']],
        q: [['在南韓什麼時候才好開始吃？', '等最年長的那位開始', '坐下就吃', '等侍應說', 3], ['朋友把食物放進你口裏，怎樣做？', '吃，不要拒絕', '笑着推開', '還錢給他', 7], ['不知道規矩怎麼辦？', '跟着主人家做', '不要吃', '問旁邊桌子', 8]] },
      { k: 'talk', t: '跟導賞進廟宇', who: '導賞員', av: 'f2', pic: 'column leaf', b: `
A>S This temple|V is|C four hundred years old,|- and|S it|V has burnt down|M twice.=這座廟宇有四百年歷史，燒過兩次。
B>- Twice?|- But|S it|V looks|C so old!=兩次？但它看來很舊啊！
A>S The people here|V *rebuilt*|O it|M each time,|M from the same drawings.=這裏的人每次都按照同一份圖則重建。
B>- So|V is|S it|C the same temple,|- or|C a new one?=那麼它是同一座廟宇，還是新的？
A>- Good question.|S The wood|V is|C new;|S the shape and the prayers|V are not.=問得好。那些木材是新的，但形狀和禱告沒有變。
B>V Can|S I|V take|O photos|A inside?=裏面可以拍照嗎？
A>- I would rather you didn't,|M as people come here to pray.|S The garden|V is|C *fair game*, though.=最好不要，因為人們來這裏祈禱。不過花園就任你拍。
B>- Why|V do|S they|V tie|O paper|A to that tree?=為什麼他們把紙綁在那棵樹上？
A>S They|V buy|O a *fortune*.|M If it is bad,|S they|V tie|O it|A here|- and|V *leave*|O the bad luck|A behind.=他們求籤。如果不好，就綁在這裏，把壞運留下。`,
        w: [['rebuilt', 2, ['重建', '拆了', '賣了'], 'burnt down twice', 're ＝再，built ＝建：燒了再建過。'], ['fair game', 17, ['任你拍', '公平比賽', '不准進入'], 'though', '裏面不要拍，though 轉彎：花園就無所謂。'], ['fortune', 8, ['籤', '一大筆錢', '門票'], 'If it is bad', 'fortune 可以是很多錢，又可以是運氣。它有好有壞：是一支籤。'], ['leave', 6, ['留下', '請假', '樹葉'], 'the bad luck', 'leave … behind ＝不帶走。']],
        q: [['那座廟燒過多少次？', '兩次', '一次', '沒有燒過', 0], ['哪裏最好不要拍照？', '廟宇裏面', '花園', '門口', 6], ['為什麼把紙綁在樹上？', '抽到不好的籤，留下壞運', '裝飾一棵樹', '等人撿起', 8]] },
      { k: 'news', t: '茄汁的旅程', head: 'The Long Journey of Ketchup', pic: 'bowl globe', b: `
V Look|A at the red bottle on the table.|S It|V seems|C as American as a hamburger.=看一看桌子上的紅色瓶子，好像和漢堡包一樣美國。
- Yet|S its name|V probably comes|A from the south of China,|A where "ke-tsiap" was a sauce made from fish.=但它的名字很可能來自中國南部，那裏的「ke-tsiap」是一種用魚做的醬汁。

M Around 1700,|S British traders|V tasted|O it|A in Southeast Asia|- and|V *fell for*|O it.=1700 年左右，英國商人在東南亞試了，一試就喜歡。
A Back home,|S nobody|V knew|N how to make it,|- so|S cooks|V *made do with*|O mushrooms, nuts and even beer.=回到英國，沒有人會做，廚師就用蘑菇、果仁，甚至啤酒來頂替。
S Not one of these sauces|V was|C red.=這些醬汁沒有一款是紅色。

S The tomato|V arrived|M only in the early 1800s,|M when an American scientist wrote down a recipe.=番茄到 1800 年代初才出場，有一個美國科學家寫下了食譜。
S Factories|V later added|O sugar,|- and|S the fish|V was|C long forgotten.=後來工廠加了糖，魚就老早被人忘記了。

- So|V is|S ketchup|C Chinese, British or American?|- Yes.=那麼茄汁是中國、英國還是美國？是。
S Food|V has|O no passport:|S it|V *picks up*|O something|A from every kitchen it passes through.=食物沒有護照：每經過一個廚房，都會學到東西帶走。`,
        w: [['fell for', 7, ['一試就喜歡', '跌傷', '很討厭'], 'tasted it', 'fall for ＝跌進去：迷上了。'], ['made do with', 7, ['用…頂替', '做不到', '買了很多'], 'nobody knew how to make it', '不會做正宗的那種，唯有用其他東西。'], ['picks up', 25, ['學到、帶走', '撿垃圾', '丟下'], 'from every kitchen', '每經過一處，就拿起一點東西。']],
        q: [['ketchup 這個名字可能從哪裏來？', '中國南部', '美國', '英國', 1], ['英國廚師最初用什麼來做？', '蘑菇和果仁', '番茄', '糖', 3], ['作者覺得茄汁屬於哪國？', '三個地方都有份', '只屬於美國', '只屬於中國', 8]] },
      { k: 'news', t: '亡靈的派對', head: 'A Party for the Dead', pic: 'photo light heart', b: `
M Every year, on the first two days of November,|S families across Mexico|V expect|O special guests.=每年十一月頭兩天，墨西哥各地的家庭都在等特別的客人。
S The guests|V are|C the dead.=那些客人是已經去世的人。

S The living|V build|O small tables at home|- and|V cover|O them|M with photos, candles and bright orange flowers.=在世的人在家裏放小桌子，放滿照片、蠟燭和鮮橙色的花。
S The smell of the flowers|V is said to *guide*|O the spirits|A home.=據說花香會帶亡靈回家。
S They|V put out|O whatever the person loved:|- a bowl of soup, a bottle of beer, a pair of old shoes.=他們放出那個人生前喜歡的東西：一碗湯、一支啤酒、一雙舊鞋子。

S Visitors|V often expect|O something *gloomy*.=遊客經常以為氣氛會很陰沉。
S What they find|V is|C music, jokes and children eating sugar skulls with their own names on them.=怎料看見的是音樂、笑話，和吃糖骷髏頭的小孩，上面還寫着自己的名字。

S People here|V say|N that everyone dies three times:|- when the heart stops, when the body is *laid to rest*, and when nobody says your name any more.=這裏的人說，每個人會死三次：心臟停的時候、下葬的時候，和再沒有人說起你的名字的時候。
S The party|V is|C their way of *putting off* the third.=這個派對，就是他們推遲第三次的方法。`,
        w: [['guide', 35, ['帶路', '嚇走', '賣給'], 'the spirits|home', 'guide 平時是導遊，變成動作就是帶路。'], ['gloomy', 15, ['陰沉', '好玩', '很貴'], 'music, jokes', '原來是音樂和笑話，即是和他們以為的相反。'], ['laid to rest', 17, ['下葬', '睡午覺', '起牀'], 'the heart stops', '心臟停了之後，讓他安息：下葬。'], ['putting off', 25, ['推遲', '關燈', '脫衣服'], 'the third', 'off ＝推開：遲一點才來。']],
        q: [['十一月頭兩天的客人是誰？', '已經去世的人', '外國遊客', '鄰居', 1], ['遊客看見什麼才覺得意外？', '音樂和笑話', '人人都哭', '沒有人在這裏', 6], ['「第三次死」是指什麼？', '再沒有人說起你的名字', '心臟停了', '下葬', 7]] }
    ],
    wd: [
      { n: '吃', w: ['ingredient|O|材料|Fresh fish is the main ingredient.|鮮魚是主要材料。', 'recipe|O|食譜|This is my mother\'s recipe.|這是我媽媽的食譜。', 'flavour|O|味道|I like the flavour of ginger.|我喜歡薑的味道。', 'chef|S|廚師|The chef came out to say hello.|廚師走出來打招呼。', 'spice|O|香料|Add the spices at the end.|最後才加香料。', 'feast|O|盛宴|They cooked a feast for the guests.|他們煮了一頓盛宴給客人。', 'raw|C|生的|Do not eat raw chicken.|不要吃生雞肉。', 'homemade|C|自家製|I love homemade bread.|我很喜歡自家製麵包。'] },
      { n: '節日', w: ['ceremony|S|典禮；儀式|The ceremony lasted an hour.|儀式做了一個小時。', 'celebrate|V|慶祝|We celebrate New Year with family.|我們和家人慶祝新年。', 'ancestor|S|祖先|Our ancestors came by boat.|我們的祖先坐船來。', 'religion|O|宗教|People of every religion are welcome.|歡迎任何宗教的人。', 'costume|O|戲服；節日服裝|The children wore bright costumes.|那些小孩穿着鮮色服裝。', 'parade|O|巡遊|We watched the parade from the window.|我們在窗口看巡遊。', 'symbol|O|象徵|The dove is a symbol of peace.|白鴿是和平的象徵。', 'custom|O|習俗|It is an old custom in our village.|這是我們村的舊習俗。'] },
      { n: '語言', w: ['accent|O|口音|She has a French accent.|她有法國口音。', 'dialect|O|方言|They speak a different dialect.|他們說另一種方言。', 'fluent|C|流利|He is fluent in Japanese.|他日文很流利。', 'native|C|母語的；本地的|English is not my native language.|英文不是我的母語。', 'phrase|O|短語|Learn a few useful phrases.|學幾句有用的短語。', 'translate|V|翻譯|Can you translate this for me?|可以幫我翻譯這個嗎？', 'vocabulary|O|詞彙|Reading builds your vocabulary.|閱讀增加你的詞彙。', 'pronounce|V|發音|How do you pronounce this word?|這個字怎樣讀？'] },
      { n: '漂亮的舊東西', w: ['heritage|O|文化遺產|The old market is part of our heritage.|舊街市是我們文化遺產的一部分。', 'exhibition|O|展覽|The exhibition opens on Friday.|展覽星期五開幕。', 'collection|O|收藏|He has a collection of old maps.|他收藏了很多舊地圖。', 'sculpture|O|雕塑|The sculpture is made of ice.|那個雕塑是用冰做的。', 'unique|C|獨一無二|Every shell is unique.|每隻貝殼都獨一無二。', 'preserve|V|保存|We must preserve old buildings.|我們一定要保存舊建築。', 'origin|O|起源|Nobody knows the origin of the song.|沒有人知道那首歌的起源。', 'craft|O|手藝|He learned the craft from his father.|他跟爸爸學這門手藝。'] }
    ],
    lo: { t: '上過太空的麵', from: 'TABLE STORIES', head: 'The Noodle That Went to Space', pic: 'bowl star', tip: ['看問號', '作者經常自己問、自己答。看見問號，答案就在後面一兩句，不要錯過。'], dm: [1, 'How could a noodle.*?\\?|The answer'],
      s: [['A long line in the cold', '寒風中的長龍', `
In the years after the war, food was hard to find in Japan.=戰後那幾年，在日本很難找到食物。
One winter night in Osaka, a businessman called Momofuku Ando saw people waiting in a long line for a bowl of hot noodles.=大阪一個冬夜，商人安藤百福看見人們排着長龍，等一碗熱麵。
He never forgot their faces, and he began to dream of noodles that anyone could make at home.=他一直記得他們的樣子，開始夢想一種人人在家都做得到的麵。`],
      ['A problem in a hut', '小屋裏的難題', `
In 1957, after his business had failed, he built a small wooden hut behind his house and started to experiment.=1957 年，他生意失敗之後，在屋後蓋了小木屋，開始做實驗。
How could a noodle stay good for months and still be ready in minutes?=怎樣可以令麵條放幾個月都不壞，又幾分鐘就可以吃？
The answer came from the kitchen: hot oil drives out the water and makes tiny holes, which drink up hot soup later.=答案來自廚房：滾油擠走水分，留下很小的洞，之後就會吸回熱湯。`],
      ['Too expensive for dinner?', '晚飯吃太貴？', `
His chicken noodles went on sale in 1958, when he was forty-eight.=他的雞味麵 1958 年開售，那年他四十八歲。
At first, shops did not want them, because they cost about six times as much as fresh noodles.=一開始店鋪不想要，因為它比鮮麵大約貴六倍。
Busy families loved them, however, and soon the factory could not keep up.=但是忙碌的家庭很喜歡，很快工廠就趕不及生產。`],
      ['A fork and a paper cup', '一支叉和一隻紙杯', `
In 1966, Ando flew to America to show his noodles to some buyers.=1966 年，安藤飛去美國，給買家看他的麵。
They had no bowls, so they broke the noodles, dropped them into paper cups and ate them with forks.=他們沒有碗，就把麵弄碎放進紙杯，用叉吃。
Others might have laughed, but he saw a new product, and five years later he launched noodles in their own cup.=換作別人可能會笑，但他看見的是新產品；五年後，他推出了杯裝麵。`],
      ['From a hut to the stars', '從小屋到星空', `
In 2005, a Japanese astronaut ate a special version in space, with thick soup that would not float away.=2005 年，一位日本太空人在太空吃了一個特別版，那些湯很稠，不會飄走。
Today, the world eats more than a hundred billion servings of instant noodles a year.=今天全世界一年吃超過一千億份即吃麵。
Ando himself ate them almost every day until he died at the age of ninety-six.=安藤自己幾乎每天都吃，直到九十六歲離世。`]],
      q: [['sec', '想知道他怎樣解決難題，看哪段？', 1], ['sec', '哪段說麵怎樣來？', 3], ['head', 4, ['From a hut to the stars', 'How to cook rice', 'The coldest winter']], ['line', '他怎樣令麵條幾分鐘就可以吃？', 1, 2, '找 The answer：滾油擠走水分，留下小洞。'], ['line', '一開始店鋪為什麼不想要？', 2, 1, 'because 後面：比鮮麵大約貴六倍。'], ['line', '太空版有什麼特別？', 4, 0, '找 special version：湯很稠，不會飄走。'], ['sum', '整篇文章想說什麼？', '一個人不放棄，令全世界多了即吃麵', '太空人不喜歡吃麵', '戰後大阪很冷']] },
    pe: { t: '文化句子有很多介紹', tip: ['手指遮住中間', '文化文章喜歡用逗號和破折號夾着介紹。用手指遮住中間那截，前後連起來就是主句。'], s: [
      ['S! The festival,~那個節日|D which began as a way to thank the sea for its fish,~最初是為了多謝大海給這麼多魚|V! now brings~現在帶來|O! more than a million visitors~超過一百萬遊客|A to a town of only nine thousand people.~去一個只有九千人的鎮', '最初為了多謝大海給這麼多魚而有的節日，現在為一個只有九千人的鎮帶來超過一百萬遊客。', '最初為什麼有這個節日？', 1, ['那個節日帶來很多遊客', '小鎮住了一百萬人', '魚越來越少']],
      ['S! The soup~那個湯|D — cooked for two days and stirred only by the oldest woman in the house —~要煮兩天，只由家裏最年長的女人攪拌|V! is served~會端上桌子|M once a year,~一年一次|M on the night before the new year.~在新年前一晚', '這個湯要煮兩天，只由家裏最年長的女人攪拌，一年一次，在新年前一晚端上桌子。', '由誰攪拌？', 1, ['這個湯一年才上桌一次', '婆婆煮了兩年', '新年前要買湯']],
      ['M When a language loses its last speaker,~一種語言失去最後一個會說的人的時候|S! the world~世界|V! loses~失去|O! not only thousands of words~不只幾千個字|O but also the jokes, songs and names for the wind~還有笑話、歌、風的名字|D that lived inside them.~住在那些字裏面的', '一種語言失去最後一個會說的人，世界失去的不只幾千個字，還有住在裏面的笑話、歌和風的名字。', '什麼時候會這樣？', 0, ['失去一種語言，會失去很多東西', '最後一個人會開玩笑話', '風有很多個名字']],
      ['S! A wooden mask~一個木面具|D that had hung on a restaurant wall for thirty years~在餐廳牆上掛了三十年|V! turned out to be~原來是|C! a lost treasure~失蹤了的寶物|D from the fifteenth century,~十五世紀的|N the museum announced on Friday.~博物館星期五公布', '博物館星期五公布，一個在餐廳牆上掛了三十年的木面具，原來是失蹤了的十五世紀寶物。', '之前掛在哪裏？', 1, ['餐廳的面具原來是寶物', '博物館開了餐廳', '面具上星期被人偷了']],
      ['M Although visitors often complain about the smell,~雖然遊客經常投訴味道|S! the cheese,~那種芝士|D which is left in a cave for at least a year,~最少在山洞放一年|V! has won~贏了|O! more prizes~更多獎|M than any other food in the country.~比全國任何食物都多', '雖然遊客經常投訴味道，但這種最少在山洞放一年的芝士，拿的獎比全國任何食物都多。', '放在哪裏？', 2, ['那種芝士很臭，但拿了很多獎', '遊客很喜歡山洞', '芝士要一年內吃光']]] },
    ru: { t: '媽媽的炒飯', head: "My Mother's Rice", pic: 'bowl fire', b: `
My mother makes the best fried rice in the world.=我媽媽做的炒飯是世界第一。
For years, I asked her how. For years, she said the same thing: "It is easy. Just add a little of this and a little of that."=很多年來我都問她怎樣做，她每次也這樣說：「很容易而已，加一點點這個、加一點點那個就可以。」

When I moved to London, I called her every Sunday.=我搬了去倫敦之後，逢星期日都打電話給她。
"Mum, how much salt?" "Enough."=「媽，放多少鹽？」「夠就可以。」
"How long do I cook it?" "Until it is ready."=「要煮多久？」「煮到熟為止。」
I tried ten times. It was never the same.=我試了十次，從來都不像。

Last winter, she came to stay with me for a week.=去年冬天，她來跟我住了一個星期。
I stood next to her in my small kitchen with a pen and a piece of paper.=我拿着筆和紙，在小小的廚房站在她旁邊。
I wrote down everything: two eggs, three spoons of oil, one onion, four minutes.=我全寫下來：兩隻雞蛋、三湯匙油、一個洋蔥、四分鐘。
She laughed at me, but she did not say anything.=她笑我，但沒有作聲。

After she left, I took out the paper and cooked.=她走了之後，我拿那張紙出來跟着煮。
I did everything right. It was good, but it was still not hers.=我樣樣都做對。好吃，但始終不是她的味道。
I called her. "Something is missing," I said.=我打電話給她：「欠了些什麼，」我說。
"Who did you cook it for?" she asked. "Only me," I said.=「你煮給誰吃？」她問。「只我自己，」我說。
"That is the problem," said my mother.=「問題就在這裏啊，」媽媽說。

The next evening, I knocked on my neighbour's door. She is old, and she eats alone.=第二晚，我敲鄰居的門。她年紀大，經常自己一個人吃飯。
"Have you had dinner?" I asked.=「你吃了飯沒有？」我問。
That night, for the first time, the rice was right.=那一晚，那碟炒飯第一次對味。`,
      q: [['媽媽怎樣教他放鹽？', '「夠就可以」', '「一茶匙」', '「不要放」'], ['跟足那張紙煮，結果怎樣？', '好吃，但不像媽媽的味道', '很難吃', '跟媽媽一樣'], ['媽媽覺得問題在哪裏？', '只煮給自己吃', '放太多油', '那隻鍋不好'], ['最後他怎樣做？', '請旁邊的鄰居吃飯', '搬回香港', '買了食譜']] }
  });

  /* ═════ 第 36 站 專題 ═════ */
  S(36, {
    st: { n: '專題', can: '社論、長專題都讀得懂，看得出作者想你相信什麼。', st: [40], art: 's36',
      more: ['分得出事實和意見', '反話不會當真', '同一件事，兩邊怎樣說'] },
    tr: { n: '說反話', idea: '嘴巴在讚，事情明明很壞，就是說反話。看看前後發生什麼事，和讚的說話合不合；不合，就要倒轉來理解。',
      ex: ['The bus was an hour late. *What a great start* to the day!', '遲了一個小時還說開始得好？他其實是在罵。', 'an hour late'],
      l: [
        { n: '真心還是反話', two: 1, s: [
          ['The roof fell in on the first night. *Lovely hotel*!', '第一晚屋頂就倒塌了。真是好酒店！', ['反話', '真心'], 'The roof fell in', '屋頂都倒塌了，還說好？反話。'],
          ['The nurse stayed with me all night. *What a kind woman*!', '那個護士整晚陪着我。人真的很好！', ['真心', '反話'], 'stayed with me all night', '陪足整晚，和讚的說話相合：真心。'],
          ['He forgot my birthday again. *How thoughtful*!', '他又忘記我的生日。真的有心！', ['反話', '真心'], 'forgot my birthday again', '忘記生日，和「有心」不合。'],
          ['I waited on the phone for four hours. *Such quick service*!', '我在電話等了四個小時。服務真的快！', ['反話', '真心'], 'for four hours', '四個小時怎會快？反話。'],
          ['She fixed the lift in two minutes. *That was impressive*!', '她兩分鐘就修好升降機。真的厲害！', ['真心', '反話'], 'in two minutes', '兩分鐘完成，的確厲害：真心。'],
          ['The city cut ten buses and raised the fare. *Just what we needed*!', '那個城市減了十輛巴士，還加價。真的正合我們心意！', ['反話', '真心'], 'cut ten buses and raised the fare', '少了車又加價，沒有人想要：反話。']] },
        { n: '其實想說什麼', s: [
          ['Thank you, neighbour, for sharing your *beautiful* drum music at 3 a.m.', '鄰居，多謝你凌晨三點跟我分享你「優美」的鼓聲。', ['很吵', '很好聽', '很小聲'], 'at 3 a.m.', '凌晨三點打鼓，怎會覺得優美？'],
          ['My *clever* phone sent the photo to my boss.', '我的「聰明」電話把照片傳了給老闆。', ['蠢', '聰明', '很新'], 'to my boss', '傳錯給老闆，一點也不聰明。'],
          ["The soup was cold and the fish was raw. We *can't wait* to go back.", '湯是冷的、魚是生的，我們「很想」再去。', ['不會再去', '很想再去', '要等位'], 'cold|raw', '這麼難吃，當然不會再去。'],
          ['He is *so busy* that he has time for three naps a day.', '他「忙」得一天有時間睡三次。', ['很空閒', '忙得要死', '病了'], 'three naps a day', '一天睡三次，哪裏忙？'],
          ["The minister's *great success* has left half the town without water.", '部長的「偉大成就」，就是令半個鎮沒有水用。', ['大失敗', '大成功', '新計劃'], 'without water', '弄得沒有水，即是失敗。'],
          ['Another meeting about having fewer meetings? *Brilliant*.', '又開會談怎樣少開一點會？「太好了」。', ['好離譜', '很聰明', '很亮'], 'fewer meetings', '為了少開會而開會，當然離譜。']] }] },
    tx: [
      { k: 'op', t: '還我長椅', from: 'OPINION', who: 'Grace Fong', head: 'Give Us Back Our Benches', pic: 'chair tree', b: `
S The city|V has removed|O forty benches|A from the centre|M "to keep people moving".=市政府在市中心拆走了四十張長椅，說是「令人流順暢」。
S My mother, who is eighty-one and walks with a stick,|V is certainly moving|M now.|S She|V is moving|A back home.=我媽媽八十一歲，要拿拐杖，現在的確「流動」着：流動回家。

S Officials|V insist|N that the benches *attracted* people who slept on them at night.=官員堅持說，那些長椅吸引了人晚上來睡。
V Let us suppose|N that this is true.|V Does|S taking away a bench|V give|O anyone|O a bed?=就當是真的吧。拆走一張長椅，有沒有給任何人一張牀？

S A bench|V costs|O less|M than a road sign,|- and|S it|V *asks for nothing*:|- no ticket, no coffee, no password.=一張長椅比一個路牌便宜，還什麼都不用你付：不用門票、不用買咖啡、不用密碼。
S It|V is|C the last place in this city where you can sit down without buying something.=它是這個城市最後一個不用買東西也可以坐下的地方。

S The way a city treats people who need to rest|V tells|O you|O what it really thinks of them.=一個城市怎樣對待需要休息的人，就告訴你它真正怎樣看他們。
- So|V bring|O the benches|A back,|- and|M *while you are at it*,|V add|O a tree.=所以請放回長椅，順便種樹。`,
        w: [['attracted', 22, ['吸引了', '嚇走了', '幫了'], 'people who slept on them', '有長椅，結果有人來睡：吸引。'], ['asks for nothing', 24, ['什麼都不用你付', '經常問問題', '一點用都沒有'], 'no ticket, no coffee', '冒號後面解釋：不用票、不用咖啡。'], ['while you are at it', 7, ['順便', '在那裏的時候', '很忙'], 'add a tree', '放回長椅，反正開工，就加上一棵樹。']],
        q: [['作者說媽媽「is certainly moving now」即是？', '不能坐，唯有回家', '走得快了很多', '搬了家', 1], ['官員為什麼要拆？', '說有人晚上在這裏睡', '長椅太貴', '想種樹', 2], ['作者想怎樣？', '放回長椅，加上樹', '罰露宿的人', '多開一點咖啡店', 7]] },
      { k: 'letter', t: '讀者來信', from: 'LETTERS TO THE EDITOR', sub: 'Benches are not the answer', pic: 'letter', b: `
- Sir,=編輯先生：
S Grace Fong|V writes|M beautifully|A about benches,|- but|S she|V does not live|A next to one.=Grace Fong 寫長椅寫得很漂亮，但她不是住在長椅旁邊。
S I|V do.|M For two years,|S I|V have *put up with*|O shouting, broken bottles and music until four in the morning.=我就是。兩年來，我忍受着吵架聲、碎瓶子，和到凌晨四點的音樂。
S I|V called|O the council|M nineteen times,|- and|M nineteen times|S they|V "*took note*".=我打了十九次電話給議會，他們都「記下了」十九次。

S Nobody|V wants|O old ladies|V to stand,|- but|S we|V are not|C monsters|M because we want to sleep.=沒有人想婆婆站着，但我們想睡覺，也不代表我們是怪物。
S What we need|V is|C not only benches|- but|C lights, toilets and someone to call at night.=我們需要的不只長椅，還要有燈、有洗手間，晚上有人可以找。
V Give|O us|O those first,|- and|S I|V will help|O her|V to carry|O the benches back|A myself.=先給我們這些，我親自幫她搬回長椅。
- As for the tree,|V please *spare*|O us.=至於樹，就放過我們吧。

- Yours,|- Alan Yip=Alan Yip 上`,
        w: [['put up with', 25, ['忍受', '放高', '歡迎'], 'shouting, broken bottles', '兩年都要對着這些東西：忍受。'], ['took note', 36, ['記下了（其實沒有行動）', '立刻處理', '寫字條'], 'nineteen times', '打了十九次還是這樣，加了引號：說反話。'], ['spare', 8, ['放過', '後備', '一對'], 'As for the tree', 'spare 可以是後備。spare us ＝放過我們，不要做。']],
        q: [['Alan 為什麼不同意 Grace？', '他住在長椅旁邊，整晚很吵', '他討厭老人家', '長椅太舊', 2], ['打了十九次電話，結果怎樣？', '沒有人做過任何事', '立刻完成', '打錯電話', 3], ['他想先要什麼？', '燈、洗手間、晚上有人管', '種樹', '拆掉所有長椅', 5]] },
      { k: 'info', t: '分享之前五問', from: 'READ WELL', head: 'Five Questions Before You Share', pic: 'news question', b: `
S False news|V travels|M faster than true news,|N a large study of one social network found in 2018.=2018 年有一個大型研究看過一個社交網絡，發現假新聞傳得比真新聞快。
M Before you press "share",|V give|O yourself|O thirty seconds.=按「分享」之前，給三十秒自己。
# Who?|Is there a writer with a real name?=誰？有沒有寫明作者真名
# When?|Is it new, or an old photo with a new story?=什麼時候？是新聞，還是舊照片配新故事
# Where?|Do other newspapers report it too?=哪裏？其他報紙有沒有說
# How?|Does it give numbers that you can check?=怎知道？有沒有可以查證的數字
# Why?|Does it want you to think, or only to be angry?=為什麼？想你想想，還是只想你生氣
S The last question|V is|C the best *filter*.=最後那條問題是最好的過濾網。
M If a headline *makes your blood boil*,|S someone|V probably meant it to.=如果標題令你很生氣，很可能是有人故意的。
S You|V are not|C slow|M because you waited;|S you|V are|C the *brake*|D that the internet forgot to build.=你等一等不代表你慢；你是互聯網忘記做的那個剎車掣。`,
        w: [['filter', 24, ['過濾網', '咖啡杯', '相機'], 'The last question|the best', '用來篩走假消息的東西。'], ['makes your blood boil', 17, ['令你很生氣', '令你發燒', '燒水'], 'someone probably meant it', '血也滾了：很生氣。上面第五問也說過 angry。'], ['brake', 28, ['剎車掣', '小休', '引擎'], 'You are not slow', '叫人停一停才分享，好像汽車的剎車掣。']],
        q: [['2018 年的研究發現什麼？', '假新聞傳得比真新聞快', '真新聞傳得快一點', '沒有人分享新聞', 0], ['「When?」要查什麼？', '是不是舊照片配新故事', '報紙幾點出', '作者幾歲', 3], ['看見標題很生氣，可能代表什麼？', '有人故意想你生氣', '這件事一定是真的', '要立刻分享', 8]] },
      { k: 'news', t: '凌晨三點的聲音', head: 'The Voice at Three in the Morning', pic: 'phone moon', b: `
S The phone|V rings|M at 3.07.|S Dora Mak|V puts down|O her tea,|V waits|M for two seconds|- and|V says|O her name.=電話在 3 點 07 分響。Dora Mak 放下茶，等兩秒，說出自己的名字。
M For the next forty minutes,|S she|V hardly speaks.=之後四十分鐘，她幾乎沒有作聲。

S Dora, 68, who drove a bus for thirty years,|V has answered|O the city's night line|M every Friday|M since her husband died.=68 歲的 Dora 開了三十年巴士，自從丈夫去世，逢星期五都接聽這條深夜熱線。
S She|V is not|C a doctor,|- and|S she|V never gives|O advice.=她不是醫生，也從來不給意見。
- "People|V think|N we have answers,"|S she|V says.|- "We|V have|O chairs."=「人們以為我們有答案，」她說：「我們有的是椅子。」

S Some callers|V are|C in danger,|- but|S most|V are simply|C *worn out*|- or|C alone.=有些打電話來的人有危險，但大部分只是累透，或者很孤單。
S One man|V rings|M every month|V to read|O her|O his poems.|- "They|V are|C terrible,"|S she|V says *fondly*.=有一個男人每個月都打電話來，讀他寫的詩給她聽。「寫得很差，」她很疼愛地說。

M At six,|S she|V washes|O her cup|- and|V walks|A to the bus stop.=六點，她洗好杯子，走去巴士站。
S The driver|V does not know|N where she has been.|S He|V thinks|N she must be *an early riser*.=司機不知道她去了哪裏，還以為她很早起牀。`,
        w: [['worn out', 25, ['累透', '穿到破', '外出了'], 'or alone', 'out ＝沒有了：力氣用完。'], ['fondly', 36, ['很疼愛地', '很生氣地', '很大聲'], 'every month', '嘴上說差，但她每個月都聽：其實是疼愛他。'], ['an early riser', 24, ['早起的人', '上夜班的人', '遲到的人'], 'At six', '早上六點就等巴士，司機以為她剛剛起牀。']],
        q: [['Dora 以前做什麼？', '開巴士', '醫生', '寫詩', 2], ['「We have chairs」想說什麼？', '他們不給答案，只是陪你坐', '他們賣傢俬', '他們坐到很累', 4], ['司機知道她整晚做什麼嗎？', '不知道，以為她早起牀', '知道', '他也打過去', 8]] },
      { k: 'op', t: '不懂那個字', from: 'THE LAST PAGE', who: 'Ivy Cheung', head: 'The Word You Do Not Know', pic: 'news glasses', b: `
M Last year,|S I|V watched|O my father|V read|O an English newspaper|A on a train.=去年我在火車上，望着爸爸看一份英文報紙。
S He|V left|O school|M at fourteen.|S He|V had|O no dictionary|- and|O no *intention* of asking me for help.=他十四歲就沒有讀書。他沒有字典，也沒有打算問我。

M When he reached a word he did not know,|S he|V did|O something that would *horrify* any teacher:|- he kept going.=遇到不懂的字，他做了會嚇壞任何老師的事：他繼續讀。
- "You|V missed|O one,"|S I|V said.|- "I|V will catch|O it|M on the way back,"|S he|V said.=「你漏了一個，」我說。「我回頭再捉它，」他說。
- And|S he|V did.|M Three lines later,|S the meaning|V *dawned on*|O him,|M as it often does when you give a story enough time.=他真的捉到。三行之後，他突然明白了，好像平時一樣：你給故事足夠時間，意思就會出現。

S We|V are taught|N that reading is a test with a mark at the end.|V Is|S it|C any wonder|N that so many people stop?=我們學回來的是：讀書是一場測驗，最後有一個分數。這麼多人放棄，有什麼奇怪？
- But|S nobody, in any language,|V knows|O every word.|S Good readers|V are|C merely people who are not afraid of the *gaps*.=但沒有人懂得任何一種語言的所有字。厲害的讀者，只不過是不怕有空位的人。

S My father|V folded|O the paper|- and|V gave|O it|A to me.|- "Your turn,"|S he|V said.=爸爸摺好報紙，遞給我：「到你了，」他說。`,
        w: [['intention', 24, ['打算', '注意', '機會'], 'asking me for help', '沒有字典，又不想問人：沒有打算。'], ['horrify', 34, ['嚇壞', '令他開心', '教會'], 'any teacher|he kept going', '老師最怕學生不懂也照樣跳過：嚇壞他。'], ['dawned on', 17, ['突然明白', '天亮', '下雨'], 'Three lines later', 'dawn 是天亮：腦袋突然亮了。'], ['gaps', 12, ['空位（不懂的字）', '鬼', '分數'], 'knows every word', '上一句說沒有人全部都懂，空位就是不懂的那些字。']],
        q: [['爸爸遇到生字怎樣做？', '跳過，繼續讀', '查字典', '問女兒', 2], ['為什麼後來又明白了？', '多讀幾行，意思自己出現', '女兒告訴他', '他猜錯了', 4], ['作者覺得厲害的讀者是怎樣？', '不怕有不懂的地方', '每個字都懂', '讀得最快', 6]] }
    ],
    wd: [
      { n: '說立場', w: ['argue|V|主張；爭論|She argues that schools should start later.|她主張學校應該晚一點開始上課。', 'insist|V|堅持說|He insists that he is right.|他堅持說自己是對的。', 'admit|V|承認|I admit that I was wrong.|我承認我錯了。', 'reject|V|拒絕|They rejected our offer.|他們拒絕了我們的提議。', 'urge|V|呼籲|Doctors urge people to rest.|醫生呼籲大家休息。', 'oppose|V|反對|Many people oppose the plan.|很多人反對計劃。', 'defend|V|辯護；保衛|She defended her decision.|她為自己的決定辯護。', 'deserve|V|值得；應得|You deserve a break.|你應該休息一下。'] },
      { n: '路牌字', w: ['therefore|M|所以|It is late; therefore, we should go.|很晚了，所以我們應該走。', 'nevertheless|M|即使這樣|It rained. Nevertheless, we went.|下雨，但我們照去。', 'whereas|M|而…就|He is loud, whereas she is quiet.|他很吵，而她就很安靜。', 'meanwhile|M|同時|Meanwhile, the soup was getting cold.|同時，湯正在變冷。', 'furthermore|M|而且|Furthermore, it is free.|而且，它是免費的。', 'in short|M|總之|In short, we need more time.|總之，我們需要多一點時間。', 'in other words|M|也就是說|In other words, you are too late.|也就是說，你遲了。', 'above all|M|最重要|Above all, be honest.|最重要是老實。'] },
      { n: '有多大程度', w: ['entirely|M|完全|I entirely agree.|我完全同意。', 'largely|M|大部分|The town is largely empty.|小鎮大部分都空了。', 'slightly|M|稍微|Prices are slightly higher.|價錢貴了一點。', 'merely|M|只不過|It was merely a joke.|只不過是開玩笑。', 'roughly|M|大約|It takes roughly an hour.|大約要一個小時。', 'apparently|M|看來；聽說|Apparently, he is rich.|聽說他很有錢。', 'inevitable|C|避免不到|Change is inevitable.|改變是避免不到的。', 'obvious|C|明顯|The answer is obvious.|答案很明顯。'] },
      { n: '大問題', w: ['crisis|O|危機|The country is in crisis.|那個國家有危機。', 'consequence|O|後果|Every choice has consequences.|每個選擇都有後果。', 'challenge|O|挑戰|Learning a language is a challenge.|學語言是一個挑戰。', 'poverty|O|貧窮|Millions live in poverty.|幾百萬人生活貧窮。', 'inequality|O|不平等|Inequality is growing.|不平等越來越嚴重。', 'priority|O|首要的事|Safety is our priority.|安全是我們的首要。', 'alternative|O|另一個選擇|Is there an alternative?|有另一個選擇嗎？', 'take for granted|V|當作理所當然|Do not take clean water for granted.|不要把乾淨食水當作理所當然。'] }
    ],
    lo: { t: '一個人種的森林', from: 'THE LONG READ', head: 'The Forest That One Man Grew', pic: 'tree leaf', tip: ['先讀頭和尾', '專題文章很長。先讀第一段和最後一段，知道從哪裏去到哪裏，中間就容易跟。'], dm: [0, 'e'],
      s: [['Dead snakes on the sand', '沙上的死蛇', `
In the summer of 1979, a sixteen-year-old boy in the north-east of India found dozens of dead snakes on an island of sand.=1979 年夏天，印度東北部一個十六歲男孩，在一個沙洲上看見幾十條死蛇。
The river had carried them there in a flood, and because there was not a single tree, the sun had killed them.=河水泛濫把牠們沖上來，但沙洲一棵樹都沒有，太陽就曬死了牠們。
Jadav Payeng sat down beside them and cried.=Jadav Payeng 在牠們旁邊坐下，哭了出來。`],
      ['"Nothing will grow there"', '「那裏種不出東西的」', `
He asked the forest office to plant trees on the sand, but the officers told him that nothing would grow there.=他叫林務處在沙上種樹，但官員說那裏什麼都種不出。
Perhaps, they said, he could try bamboo.=他們說，或者你可以試試種竹。
So he did, and day after day he returned with more plants, and later with ants to make the soil better.=他真的去種，一天又一天帶多一點植物回去，後來還帶上螞蟻去改善泥土。`],
      ['Thirty years alone', '三十年只有他一個', `
For a few years, other workers helped, but when their project ended, they went home and he stayed.=頭幾年有其他工人幫忙，但他們的項目一完就回家，只有他留下。
He kept some cows, sold their milk and looked after his trees every morning.=他養了幾隻牛，賣牛奶，每天早上去看着樹木。
The sand became shade, and the shade became a forest that is larger than Central Park in New York.=沙地變成樹蔭，樹蔭變成森林，還比紐約中央公園大。`],
      ['A hundred elephants', '一百隻大笨象', `
The government did not know that the forest existed until 2008, when about a hundred elephants disappeared into it.=政府一直不知道有這個森林，直到 2008 年，大約一百隻大笨象走了進去。
The officials who followed them could not believe their eyes.=跟着進去的官員，簡直不相信自己的眼睛。
Deer, tigers and thousands of birds were already living there.=裏面已經住了鹿、老虎和上千隻鳥。`],
      ['Still planting', '還在種', `
Since then, films have been made about him, and he has received one of the highest honours in India.=之後有人拍了關於他的電影，他還拿到印度其中一個最高榮譽。
Yet he still lived simply, sold milk and carried young trees across the river.=但他生活照樣簡單，賣牛奶，帶着樹苗過河。
One person cannot save a planet, but it turns out that one person can plant a forest, as long as he does not stop.=一個人救不了整個地球，但原來一個人種得出一個森林，只要他不停手。`]],
      q: [['sec', '想知道為什麼他會開始種樹，看哪段？', 0], ['sec', '哪段說政府怎樣發現？', 3], ['head', 4, ['Still planting', 'How elephants sleep', 'The end of the river']], ['line', '官員叫他試種什麼？', 1, 1, '找 try：試試種竹。'], ['line', '他靠什麼謀生？', 2, 1, '找 sold：養牛，賣牛奶。'], ['line', '那個森林有多大？', 2, 2, '找 larger than：比紐約中央公園大。'], ['sum', '整篇文章想說什麼？', '一個人堅持三十年，把沙地變成森林', '政府種了大森林', '怎樣找回大笨象']] },
    pe: { t: '作者真正想說什麼', tip: ['重點收在最後', '社論喜歡先讓一步、舉個例，最後才說真的想說的話。找到主角和動詞，再看最後那截。'], s: [
      ['S! A city~一個城市|D that can find the money for three new shopping centres~有錢蓋三個新商場的|V! can surely find~一定找到|O! a few dollars~幾元|M for a bench~買一張長椅|D on which an old woman can rest.~讓婆婆坐下休息一下', '一個有錢蓋三個新商場的城市，一定找到幾元買一張長椅，讓婆婆坐下休息一下。', '那張長椅給誰？', 5, ['那個城市應該付得起一張長椅', '那個城市要多建三個商場', '婆婆想買一張長椅']],
      ['M While it is true that the scheme has made our streets cleaner,~雖然計劃令街道乾淨了是真的|S! it~它|V! has done~做了|O! little~很少|M for the people~為那些人|D who clean them before the rest of us wake up.~在我們起牀之前打掃的', '雖然計劃真的令街道乾淨了，但它沒有怎樣幫到在我們起牀之前打掃街道的人。', '作者承認了什麼？', 0, ['計劃沒有怎樣幫到清潔工', '街道越來越髒', '清潔工太晚起牀']],
      ['S! Those~那些人|D who argue that young people no longer read~說年輕人不再閱讀的|V! have clearly never watched~明顯從未看過|O! a teenager~一個年輕人|D who has just received a message from someone they like.~剛剛收到喜歡的人的信息的', '說年輕人不再閱讀的人，明顯從未看過一個剛剛收到心上人信息的年輕人。', '收到誰的信息？', 4, ['說年輕人不閱讀的人想錯了', '年輕人真的不再閱讀', '不要看別人的信息']],
      ['M If we keep telling children that every mistake will follow them forever,~如果我們經常和小孩說，每個錯都會跟着他一世|S! we~我們|V! should not be~不應該|C! surprised~覺得意外|M when they stop trying anything new.~當他們不再試新東西', '如果我們經常和小孩說，每個錯都會跟着他一世，他們不再試新東西，我們就不應該覺得意外。', '我們經常和小孩說什麼？', 0, ['嚇怕小孩，他們就不敢試', '小孩應該試新食物', '小孩從來不會錯']],
      ['S! The newspaper,~報紙|D which has survived two wars, a fire and the invention of the internet,~捱過兩場戰爭、一場火和互聯網的發明|V! may not survive~可能捱不過|O! the belief of its own readers~自己讀者的想法|N that news should be free.~新聞應該免費', '這份報紙捱過兩場戰爭、一場火和互聯網的發明，但可能捱不過自己讀者的一個想法：新聞應該免費。', '它捱過什麼？', 1, ['讀者想看免費新聞，報紙可能捱不住', '報紙上個月被火燒了', '讀者不會上網']]] },
    ru: { t: '星期日的報紙', head: 'The Paper on Sunday', pic: 'news cup', b: `
When I was fifty, I could not read the news in English.=我五十歲的時候，看不懂英文新聞。
I knew the small words: the, and, but, so. The big words looked like walls.=小字我認識：the、and、but、so。那些大字就好像一面面牆。
My daughter gave me a newspaper for my birthday. "Read one story a week," she said. "Only one."=我生日，女兒送了一份報紙給我：「一個星期讀一篇，」她說：「一篇就夠。」

The first Sunday, I read about a dog. It took me an hour.=第一個星期日，我讀了一篇說狗的，用了一個小時。
I did not understand everything, but I knew that the dog was lost, and that a boy had found it.=我不是全都明白，但知道狗走失了，有一個男孩找回牠。
I was as happy as the boy.=我和男孩同樣開心。

I read about rain, football and the price of eggs.=我讀過下雨、足球和蛋價。
Some weeks were hard. Some weeks I wanted to stop.=有些星期很難，有些星期我想放棄。
But every Sunday, I made a cup of tea, sat by the window and opened the paper.=但逢星期日，我都泡茶，坐在窗邊，打開報紙。

Then something strange began to happen. I stopped seeing words and started seeing people.=之後有一件怪事發生：我看見的不再是字，而是人。
A minister who was not telling the truth. A mother who was waiting for news.=一個沒有說真話的部長，一個在等消息的媽媽。
The walls had doors in them.=原來那些牆是有門的。

Last Sunday, I read the whole front page before my tea was cold.=上星期日，那杯茶還沒冷，我已經讀完整個頭版。
I looked up. My daughter was watching me from the kitchen.=我抬起頭，女兒在廚房望着我。
"What does it say?" she asked.=「上面寫什麼？」她問。
"Sit down," I said. "I will tell you."=「坐下吧，」我說：「我說給你聽。」`,
      q: [['女兒送了什麼給他？', '一份英文報紙', '一本字典', '一隻狗'], ['第一篇讀了什麼？', '一隻走失的狗', '蛋價', '足球'], ['「The walls had doors in them」想說什麼？', '原來大字都看得懂', '家裏裝修好了', '報紙很厚'], ['最後讀整個頭版用了多久？', '那杯茶還沒冷', '一個小時', '經常']] }
  });
})(window.ENG_ROUTE);
