/* ENG Studio 第三程教材：第 13–18 站、估字第 13–18 招、閱讀 30 篇、字庫 24 組
   格式同 route.js、route2.js 一樣（句型 17–22 喺 data.js）。全部原創；人名、公司、電話都係虛構。
   文件多咗六款：step 跟住做（cells 兩格；空一行之後開始有步驟號碼）、bill 賬單、lease 租約條款、
   pop 手機彈出框（btns 掣）、note 手寫信、chart 有棒形圖嘅文章（unit 單位）。
   bill 同 chart 入面，「# 」開頭嗰行係表格一行：# 格|格|格=中文（chart：# 名|數字=中文）
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序 */
(R => {
  const stations = [
    { n: '說明書', can: '跟住英文說明書，自己煮到、砌到、開到機。', st: [17], art: 's13',
      more: ['食譜每一步做乜', '砌傢俬、用機器唔會做錯次序', '唔准做嘅嘢一眼睇到'] },
    { n: '銀行', can: '月結單、銀行信睇得明，唔會白白俾多錢。', st: [18], art: 's14',
      more: ['今期要俾幾多、幾時到期', '銀行信嗰啲長名詞拆得開', '邊個電話係真、邊個係假'] },
    { n: '租樓', can: '租約條款睇得明，漏水、退按金識得傾。', st: [19], art: 's15',
      more: ['邊啲使費你俾、邊啲業主俾', '「除非」「只要」後面嘅條件', '同業主、鄰居寫得客客氣氣'] },
    { n: '上網', can: '更新、私隱、密碼嗰啲框框，睇清楚先撳。', st: [20], art: 's16',
      more: ['彈出嚟嗰個框叫你同意乜', '唔記得密碼點搞返', '拆得開又長又專門嘅字'] },
    { n: '心事', can: '朋友寫嘅信，開心、難過、後悔都讀得出。', st: [21], art: 's17',
      more: ['慣用語唔會照字面解', '「如果當時」背後嘅後悔', '道歉、慰問嘅信點講'] },
    { n: '意見', can: '睇評論、圖表，分得出事實定係佢自己話。', st: [22], art: 's18',
      more: ['寫嘅人信唔信、贊唔贊成', '棒形圖同文字一齊睇', '兩邊講完，結論喺邊'] }
  ];

  /* ───── 估字第 13–18 招 ───── */
  const tricks = [
    { n: '一排同類', idea: '用逗號排住嘅嘢，通常係同一類。識得其中一兩樣，就知嗰個生字係乜類。',
      ex: ['Buy some apples, bananas and *pears*.', 'apples、bananas 都係生果，pears 一定又係一種生果。', 'apples, bananas'],
      l: [
        { n: '排隊嘅東西', s: [
          ['We need forks, knives and *spoons*.', '我哋要叉、刀同匙羹。', ['匙羹', '枕頭', '雨傘'], 'forks, knives', '叉、刀之後，都係食飯用嘅嘢。'],
          ['She plays the piano, the guitar and the *violin*.', '佢識彈鋼琴、結他同小提琴。', ['一種樂器', '一種運動', '一種語言'], 'piano|guitar', '鋼琴、結他都係樂器，第三樣都係。'],
          ['*Carpenters*, painters and plumbers are all busy this month.', '木匠、油漆師傅同水喉師傅今個月都好忙。', ['一種師傅', '一種機器', '一種病'], 'painters|plumbers', '油漆、水喉都係師傅，第一個都係做手作嘅人。'],
          ['No dogs, cats or *rabbits* in this building.', '呢座大廈唔准養狗、貓同兔仔。', ['兔仔', '單車', '細路'], 'dogs, cats', '狗、貓都係寵物，rabbits 都係一種動物。'],
          ['The shop sells shirts, trousers and *scarves*.', '間舖賣恤衫、褲同頸巾。', ['頸巾', '凳', '雪糕'], 'shirts, trousers', '全部都係著喺身嘅嘢。'],
          ['Do not eat beef, pork or *lamb* for two weeks.', '兩個星期唔好食牛、豬同羊。', ['羊肉', '生果', '青菜'], 'beef, pork', '牛肉、豬肉之後，又係一種肉。']
        ] },
        { n: '排隊嘅動作、樣', s: [
          ['Wash, *peel* and cut the potatoes.', '薯仔洗乾淨、去皮，再切。', ['去皮', '食晒', '買'], 'Wash|cut the potatoes', '次序係洗完之後、切之前：去皮。'],
          ['The tea can taste sweet, sour or *bitter*.', '啲茶可以係甜、酸或者苦。', ['苦', '好大杯', '好貴'], 'sweet, sour', '甜、酸都係味道，bitter 都係。'],
          ['He felt tired, weak and *dizzy*.', '佢覺得好攰、冇力、頭暈。', ['頭暈', '好開心', '好有錢'], 'tired, weak', '全部都係唔舒服嘅感覺。'],
          ['You can walk, cycle or *jog* in the park.', '喺公園可以行路、踩車或者慢跑。', ['慢跑', '泊車', '煮飯'], 'walk, cycle', '行路、踩車都係郁身嘅活動。'],
          ['The box is long, narrow and *shallow*.', '個盒又長、又窄、又淺。', ['淺', '好嬲', '好貴'], 'long, narrow', '長、窄都係講形狀，shallow 都係。'],
          ['She smiled, *nodded* and said yes.', '佢笑咗笑、點點頭，話好。', ['點頭', '瞓著咗', '跌倒'], 'smiled|said yes', '笑同講「好」中間嘅動作：點頭。']
        ] }
      ] },
    { n: '換咗條尾', idea: '個頭識，條尾換咗：ment、tion、al 變做一件事，ful、able、y 變做點樣。認返個頭就得。',
      ex: ['We are waiting for your *payment*.', 'pay（俾錢）＋ ment ＝俾錢呢件事。', 'waiting for your'],
      l: [
        { n: '動作變件事', s: [
          ['Your *arrival* time is 6:40.', '你到達嘅時間係六點四十分。', ['到達', '食飯', '起身'], 'time is 6:40', 'arrive（到）換條尾 al ＝到達呢件事。'],
          ['Thank you for the *invitation*. We will come!', '多謝你邀請，我哋會嚟！', ['邀請', '地址', '早餐'], 'We will come', 'invite（邀請）換條尾 ation ＝邀請呢件事。'],
          ['It was a hard *decision*, but I chose the new job.', '好難決定，但係我揀咗新工。', ['決定', '考試', '天氣'], 'I chose the new job', 'decide（決定）換條尾 sion ＝一個決定。'],
          ['There is no *movement* on the road. All the cars have stopped.', '條路完全冇郁，啲車全部停晒。', ['郁動', '樹木', '燈'], 'have stopped', 'move（郁）＋ ment ＝郁動。'],
          ['I have a *reservation* for two at eight.', '我訂咗八點兩個人嘅位。', ['訂位', '朋友', '食譜'], 'for two at eight', 'reserve（留位）換條尾 ation ＝訂位。'],
          ['Your order is ready for *collection* at the shop.', '你訂嘅嘢可以嚟舖頭攞。', ['去攞', '寄走', '改價'], 'ready|at the shop', 'collect（攞、收）＋ ion ＝去攞呢件事。']
        ] },
        { n: '變做點樣、邊個', s: [
          ['Is this water *drinkable*?', '啲水飲唔飲得？', ['飲得', '好凍', '好貴'], 'water', 'drink（飲）＋ able（可以）＝飲得。'],
          ['Your map was very *helpful*. We found the place at once.', '你張地圖好有用，我哋即刻搵到。', ['有幫助', '好重', '好舊'], 'found the place at once', 'help（幫）＋ ful（有好多）＝有幫助。'],
          ['I will never forget your *kindness*.', '我永遠唔會忘記你嘅好意。', ['好意', '種類', '電話'], 'never forget', 'kind（好心）＋ ness ＝好意。'],
          ['It was a *cloudy* day with no sun.', '嗰日多雲，冇太陽。', ['多雲', '好曬', '好短'], 'no sun', 'cloud（雲）＋ y ＝多雲。'],
          ['I turned on the light because the *darkness* scared my son.', '因為個仔怕黑，我開咗燈。', ['黑暗', '音樂', '老師'], 'turned on the light', 'dark（黑）＋ ness ＝黑暗。'],
          ['A *tourist* asked me for help with a map.', '有個遊客攞住地圖問我路。', ['遊客', '廚師', '醫生'], 'with a map', 'tour（遊覽）＋ ist（人）＝遊客。']
        ] }
      ] },
    { n: '相反嗰邊', idea: 'but、unlike、instead、rather than 好似一度門：門兩邊講相反嘅嘢。識一邊，就估到另一邊。',
      ex: ['Unlike her loud brother, she is very *shy*.', 'unlike ＝唔似。阿哥好大聲，佢就相反：怕醜。', 'Unlike her loud brother'],
      l: [
        { n: '搵度門', s: [
          ['The first question was easy, but the second was *tricky*.', '第一條好易，第二條就好難搞。', ['難搞', '更加易', '好短'], 'easy, but', 'but 兩邊相反：第一條易，第二條唔易。'],
          ['The outside of the cake was burnt, but the inside was still *raw*.', '蛋糕出面燶咗，入面仲係生。', ['未熟', '好靚', '好甜'], 'burnt, but', '出面燶，入面相反：未熟。'],
          ['I thought he would be angry. Instead, he was *delighted*.', '我以為佢會嬲，點知佢好開心。', ['好開心', '仲嬲啲', '走咗'], 'angry. Instead', 'instead ＝反而。同「嬲」相反。'],
          ['This road is usually busy, but today it is *deserted*.', '呢條路平時好多人，今日就冇人。', ['冇人', '好塞車', '好闊'], 'usually busy, but', '平時多人，今日相反。'],
          ['Speak softly. Do not *yell*.', '細聲講，唔好嗌。', ['大聲嗌', '細聲講', '坐低'], 'softly. Do not', '叫你細聲，唔准嘅就係相反：大聲。'],
          ['Prices went up last year, but this year they have *dropped*.', '舊年加價，今年就跌咗。', ['跌咗', '再升', '冇變'], 'went up|but this year', '舊年升，but 之後就係跌。']
        ] },
        { n: '一正一反', s: [
          ['He looks strong, but he is actually quite *weak*.', '佢睇落強壯，其實幾弱。', ['冇力', '好高', '好有錢'], 'strong, but', '睇落強壯，actually（其實）相反。'],
          ['We expected a short visit, but she stayed for *ages*.', '以為佢坐一陣，點知坐咗好耐。', ['好耐', '一陣', '一個人'], 'short visit, but', '以為短，but 之後就係長。'],
          ['The old one was heavy. The new one is *lightweight*.', '舊嗰部好重，新嗰部好輕。', ['好輕', '更加重', '好舊'], 'old one was heavy', '舊同新比較：重對輕。'],
          ['Buy what you need, rather than what looks *fancy*.', '買你需要嘅，唔好淨係買睇落靚嘅。', ['花巧', '好平', '好細'], 'what you need, rather than', 'rather than ＝而唔係。「需要」對面係「花巧」。'],
          ['Far from being *rude*, the waiter was kind and helpful.', '侍應絕對唔係冇禮貌，佢好好人又肯幫手。', ['冇禮貌', '好好人', '好忙'], 'Far from|kind and helpful', 'far from ＝完全唔係。好人嘅相反。'],
          ['She did not *refuse*. She said yes at once.', '佢冇拒絕，佢即刻話好。', ['拒絕', '答應', '記得'], 'did not|said yes', '佢話好，即係「冇」拒絕。']
        ] }
      ] },
    { n: '字根', idea: '好多長字都係幾件細件砌成。識得十幾件零件，未見過嘅字都拆得開。',
      ex: ['We *transport* the boxes by train.', 'trans（去另一邊）＋ port（拎）＝運送。', 'the boxes by train'],
      l: [
        { n: '頭嗰件', s: [
          ['Please *prepay* before you get on the bus.', '上車之前請先俾錢。', ['預先俾錢', '落車先俾', '唔使俾錢'], 'before you get on', 'pre（之前）＋ pay（俾錢）＝預先俾。'],
          ['We took the *intercity* train from Osaka to Kyoto.', '我哋搭城際火車，由大阪去京都。', ['城市之間', '市內', '私人'], 'from Osaka to Kyoto', 'inter（之間）＋ city（城市）＝城市之間。'],
          ["The door is *automatic*. You don't need to push it.", '道門係自動嘅，唔使推。', ['自動', '好重', '壞咗'], "don't need to push it", 'auto（自己）＋ matic ＝自己會郁。'],
          ['This is a *multilingual* office. We speak six languages.', '呢間公司用多種語言，我哋講六種話。', ['多種語言', '好細', '好嘈'], 'six languages', 'multi（多）＋ lingual（語言）＝多種語言。'],
          ['I go to work by *subway*, not by bus.', '我搭地鐵返工，唔係搭巴士。', ['地鐵', '天橋', '貨車'], 'go to work by', 'sub（下面）＋ way（路）＝地底嘅路。'],
          ['The moon looks huge through a *telescope*.', '用望遠鏡睇，個月亮好大。', ['望遠鏡', '眼鏡盒', '相簿'], 'The moon looks huge', 'tele（遠）＋ scope（睇）＝睇遠嘢。']
        ] },
        { n: '身嗰件', s: [
          ['The sign is *visible* from far away.', '塊牌好遠都見到。', ['睇得到', '好貴', '聽得到'], 'The sign|from far away', 'vis（睇）＋ ible（可以）＝睇得到。'],
          ['We *import* fruit from Thailand.', '我哋由泰國入口生果。', ['由外國運入嚟', '食晒', '自己種'], 'from Thailand', 'im（入）＋ port（拎）＝運入嚟。'],
          ['Doctors *predict* that he will walk again soon.', '醫生預計佢好快行得返。', ['預計', '唔記得', '好嬲'], 'will walk again soon', 'pre（之前）＋ dict（講）＝未發生就講。'],
          ['The *spectators* shouted when their team won.', '球隊贏咗，觀眾大叫。', ['觀眾', '球員', '司機'], 'when their team won', 'spect（睇）＋ ators（人）＝嚟睇嘅人。'],
          ['He wrote his *autobiography* at the age of 80.', '佢八十歲寫自傳。', ['自己嘅傳記', '一首歌', '一封投訴信'], 'He wrote his', 'auto（自己）＋ bio（人生）＋ graphy（寫）＝自傳。'],
          ['One *century* ago, there were no planes in this city.', '一百年前，呢個城市冇飛機。', ['一百年', '一星期', '一個人'], 'ago', 'cent（一百）＋ ury ＝一百年。']
        ] }
      ] },
    { n: '唔好照字面', idea: '個個字都識，但係照字面解好古怪？多數係慣用語。睇前後發生咩事，估佢講緊乜嘢心情。',
      ex: ['The test was *a piece of cake*. I finished in ten minutes.', '唔係真係有蛋糕：十分鐘做完，即係好易。', 'finished in ten minutes'],
      l: [
        { n: '講心情', s: [
          ['I was going to sing, but I *got cold feet* and went home.', '我本來想唱歌，但臨時驚咗，走咗返屋企。', ['臨時驚咗', '對腳好凍', '買咗對鞋'], 'was going to sing, but|went home', '想做，最後冇做：臨時驚。'],
          ['She was *on cloud nine* after she got the job.', '佢得到份工之後，開心到飛起。', ['開心到飛起', '搭緊飛機', '好擔心'], 'got the job', '得到份工，心情一定好好。'],
          ['I have *butterflies in my stomach* before every exam.', '每次考試之前我都好緊張。', ['好緊張', '好肚餓', '食錯嘢'], 'before every exam', '考試之前，個肚好似有蝴蝶飛：緊張。'],
          ['He is *down in the dumps* because his team lost.', '佢隊波輸咗，所以好唔開心。', ['好唔開心', '跌落坑', '好興奮'], 'his team lost', '輸咗，心情差。'],
          ["These shoes *cost an arm and a leg*, so I can't eat out this month.", '對鞋貴到我今個月冇錢出街食飯。', ['好貴', '整親手腳', '好舊'], "can't eat out this month", '買完冇晒錢：貴到好似要賣手賣腳。'],
          ['Relax! He is only *pulling your leg*.', '放鬆啲！佢同你講笑咋。', ['同你講笑', '拉你隻腳', '扶住你'], 'Relax|only', '叫你唔使緊張，因為佢講笑。']
        ] },
        { n: '講做事', s: [
          ["Let's *call it a day*. We can finish tomorrow.", '今日做到呢度啦，聽日再做。', ['今日收工', '打個電話', '叫人嚟'], 'We can finish tomorrow', '聽日先做埋，即係今日收工。'],
          ["I'm so tired. I'm going to *hit the sack*.", '我好攰，去瞓覺喇。', ['去瞓覺', '打個袋', '出街'], 'so tired', '咁攰，下一步就係瞓覺。'],
          ['Can you *keep an eye on* my bag while I get a coffee?', '我去買咖啡，可唔可以幫我睇住個袋？', ['睇住', '打開', '揀'], 'while I get a coffee', '我行開，想你幫我睇住。'],
          ['We meet only *once in a blue moon*, maybe every five years.', '我哋好耐先見一次，可能五年一次。', ['好耐先一次', '每個月', '夜晚'], 'every five years', '五年先一次，即係好少。'],
          ['He wants to *cut corners*, but I want to do it properly.', '佢想求其做，我想做好佢。', ['求其做', '剪個角', '請多啲人'], 'but I want to do it properly', 'but 對面係「好好哋做」，所以係求其。'],
          ['The new shop is *in full swing*. There is a line outside every day.', '新舖做得好旺，日日出面排隊。', ['好旺', '執緊笠', '裝修緊'], 'a line outside every day', '日日排隊，即係好旺。']
        ] }
      ] },
    { n: '佢信唔信', idea: '寫嘅人揀乜嘢字，就露咗底：claims 係「佢自己話」，shows、proves 係「有證據」，so-called 係「所謂」。',
      ex: ['The seller *claims* the watch is real gold.', 'claims ＝佢自己話。寫嘅人未信住。', 'The seller'],
      l: [
        { n: '有冇證據', s: [
          ['Tests *confirm* that the water is safe.', '測試證實啲水安全。', ['有證據，肯定', '佢自己話', '寫嘅人唔信'], 'Tests', '有測試做證，語氣好肯定。'],
          ['She *denied* taking the money, but the video shows her.', '佢話冇攞啲錢，但係條片影到佢。', ['話冇做過', '承認咗', '好後悔'], 'but the video shows her', 'but 之後有片做證，即係佢之前唔認。'],
          ['The film is *supposed to* be funny, but nobody laughed.', '套戲本來應該好笑，但冇人笑。', ['本來應該', '一定', '唔准'], 'but nobody laughed', '講明應該好笑，結果唔係。'],
          ['The drink *apparently* helps you sleep. I have not tried it.', '聽講呢隻飲品幫你瞓覺，我未試過。', ['聽講係咁', '試過係真', '一定唔係'], 'have not tried it', '自己未試過，淨係聽人講。'],
          ['New photos *reveal* a big hole in the wall.', '新相影到牆上有個大窿。', ['俾人見到', '遮住', '估計'], 'photos', '有相影到，以前唔知，而家見到。'],
          ['Some fans *doubt* that he wrote the song himself.', '有啲歌迷唔係好信首歌係佢自己寫。', ['唔係好信', '好肯定', '好開心'], 'Some fans|himself', '懷疑係咪真係「自己」寫。']
        ] },
        { n: '讚定彈', s: [
          ['The room is *cosy*, with just enough space for a bed.', '間房好「溫馨」，啱啱放得落張床。', ['好聽咁講：細', '好大', '好污糟'], 'just enough space for a bed', '淨係放得落張床。cosy 係好聽嘅講法。'],
          ['It is a *bold* plan. I hope they have enough money.', '呢個計劃好大膽，希望佢哋夠錢。', ['大膽，未必得', '好細', '已經完成'], 'I hope they have enough money', '後面擔心錢，即係覺得有風險。'],
          ['The service was *painfully* slow.', '服務慢到令人好辛苦。', ['慢到好辛苦', '受咗傷', '快咗少少'], 'slow', 'pain（痛）＋ fully ＝慢到痛苦，係彈。'],
          ['After all our help, he *barely* said thank you.', '我哋幫咗佢咁多，佢幾乎冇講多謝。', ['幾乎冇', '成日', '大聲咁'], 'After all our help', '有幫佢但係幾乎冇講：語氣唔滿。'],
          ['At last, a hotel that is *worth every dollar*!', '終於有間酒店，一蚊都冇嘥！', ['好抵，係讚', '太貴，係彈', '唔收錢'], 'At last', 'at last（終於）加感嘆號：讚緊。'],
          ['The book is *overrated*. I stopped after ten pages.', '本書冇人哋講咁好，我睇十頁就停咗。', ['冇咁好', '好好睇', '好薄'], 'stopped after ten pages', 'over（過咗）＋ rated（評分）＝俾人讚得太多。']
        ] }
      ] }
  ];

  /* ───── 閱讀：每站 5 篇（第 5 篇過關） ───── */
  const texts = [
    /* 13 說明書 */
    [
      { k: 'step', t: '番茄炒蛋', from: 'HOME KITCHEN', head: 'Tomatoes and Eggs', cells: [['TIME', '15 MIN'], ['FOR', '2 PEOPLE']], pic: 'plate fire', b: `
S You|V need|O four eggs, three tomatoes, some salt and *spring onions*.=你要四隻蛋、三個番茄、少少鹽同葱。

V Beat|O the eggs|A in a bowl|M with a little salt.=喺碗度將蛋同少少鹽打勻。
V Cut|O the tomatoes|M into small pieces.=將番茄切細件。
V Heat|O some oil|A in a pan.=喺鑊度燒熱啲油。
V Cook|O the eggs|M until they are almost hard,|- then|V take|O them|A out.=炒到啲蛋差唔多硬，跟住攞起。
V Fry|O the tomatoes|M for three minutes,|M *stirring* all the time.=番茄炒三分鐘，一路炒一路攪。
V Put|O the eggs|A back|- and|V add|O a little sugar.=將蛋放返入去，加少少糖。
S The dish|V is|C ready|M when the sauce is *thick*.=汁變杰就搞掂。`,
        w: [['spring onions', 13, ['葱', '春天', '碗碟'], 'eggs|tomatoes|salt', '蛋、番茄、鹽都係材料，呢樣都係落鑊嘅嘢。'], ['stirring', 5, ['攪', '洗', '瞓覺'], 'Fry|all the time', '炒嘅時候一路做：攪嚟攪去。'], ['thick', 5, ['杰身', '好凍', '好臭'], 'the sauce|ready', '炒到夠，啲汁會變杰。']],
        q: [['啲蛋幾時攞起？', '差唔多硬嗰陣', '未落鑊之前', '加咗糖之後', 4], ['番茄炒幾耐？', '三分鐘', '十五分鐘', '一分鐘', 5], ['點知煮好？', '啲汁變杰', '啲蛋燶咗', '啲水滾', 7]] },
      { k: 'step', t: '砌個細層架', from: 'EASY WOOD', head: 'Small Shelf', cells: [['TIME', '30 MIN'], ['YOU NEED', '2 PEOPLE']], pic: 'box arrow', b: `
S The box|V has|O two sides, three shelves, eight *screws* and a small key.=個盒有兩塊側板、三塊層板、八粒螺絲同一條細匙。
V Check|O every part|M before you begin.=開始之前，檢查齊每件。

V Lay|O the sides|A flat on the floor.=將側板平放喺地下。
V Push|O the shelves|A into the holes.=將層板插入啲窿。
V Put in|O the screws,|- but|V don't *tighten*|O them|M yet.=裝上螺絲，但係唔好住扭緊。
V Ask|O a friend|N to help you stand it up.=搵個朋友幫手企起佢。
V Turn|O each screw|M with the key|M until it stops.=用匙扭每粒螺絲，扭到盡。
V Keep|O the shelf|A close to the wall,|- otherwise|S it|V may *fall over*.=個架要貼牆放，唔係就可能冧。`,
        w: [['screws', 13, ['螺絲', '飲品', '顏色'], 'sides|shelves|a small key', '側板、層板、匙都係砌傢俬嘅零件。後面仲要用匙扭。'], ['tighten', 2, ['扭緊', '洗淨', '掟走'], 'Put in the screws', 'tight（緊）＋ en（整到）＝扭緊。'], ['fall over', 7, ['冧低', '賣晒', '著火'], 'close to the wall|otherwise', 'fall（跌）＋ over ＝成個冧低。所以要貼牆。']],
        q: [['開始之前要做乜？', '檢查齊唔齊件', '扭緊啲螺絲', '貼住幅牆', 1], ['第一次裝螺絲要點？', '唔好扭緊住', '即刻扭緊', '用錘仔', 4], ['點解要貼牆放？', '唔係可能會冧', '慳位', '靚啲', 7]] },
      { k: 'notice', t: '自助洗衣機', head: 'HOW TO USE THIS MACHINE', pic: 'shirt drop', b: `
S This machine|V takes|O coins and cards.=呢部機收硬幣同卡。
V Put|O your dirty clothes|A inside|- and|V close|O the door.=將污糟衫放入去，閂門。
V Do not fill|O it|M more than *three quarters* full.=唔好裝多過四分三滿。
V Choose|O hot, warm or *cool* water,|- then|V press|O START.=揀熱水、暖水或者涼水，再撳 START。
S The door|V will lock|M by itself.|V Never *force*|O it|C open.=道門會自己鎖，千祈唔好夾硬開。
S A wash|V takes|O 35 minutes.=洗一次要 35 分鐘。
M After washing,|V take|O your clothes|A out|M at once.|S Other people|V are waiting!=洗完即刻攞走啲衫，有人等緊㗎！
M If the red light *comes on*,|V call|O 2345 0110.=如果紅燈著咗，打 2345 0110。`,
        w: [['three quarters', 5, ['四分三', '三蚊', '三次'], 'Do not fill|full', '講裝幾滿：唔好裝到爆，得四分三。'], ['cool', 13, ['涼', '肥皂', '污糟'], 'hot, warm', '熱、暖之後，又係一種水溫。'], ['force', 5, ['夾硬', '輕輕', '瞓低'], 'will lock|Never|open', '鎖咗仲想開，就係夾硬開。'], ['comes on', 7, ['著咗', '走咗過嚟', '熄咗'], 'the red light', '燈 come on ＝著燈。']],
        q: [['唔好放幾多衫？', '多過四分三滿', '多過一件', '污糟嘅衫', 2], ['紅燈著咗點算？', '打電話', '夾硬開門', '等 35 分鐘', 7], ['洗完點解要即刻攞？', '有人等緊用', '啲衫會濕', '部機會熄', 6]] },
      { k: 'mail', t: '點樣入屋', from: 'Marco', sub: 'How to get into the flat', pic: 'key door', b: `
- Hi Amy,=Amy：

M Here|V is|S how to get in.=入屋方法喺下面。
V Go|A to the side door,|A at the corner|D next to the flower shop.=去側門，喺街角花店隔籬。
V Enter|O 4471|- and|V pull|O the door|M hard.=入 4471，再大力拉門。
V Take|O the lift|A to the ninth floor.|S The key|V is|A under the *doormat*.=搭𨋢上九樓。條鎖匙喺門口地氈下面。
M After opening the door,|V press|O the switch|A on your left,|- or|S nothing|V will work.=開門之後，撳左手邊個掣，唔係乜都用唔到。

- Please|V *help yourself*|A to the tea, coffee and *biscuits*.=啲茶、咖啡同餅乾，隨便食。
M Before leaving,|V wash|O the cups|- and|V put|O the key|A back.=走之前洗返啲杯，放返好條匙。

- Enjoy your stay!=住得開心啲！
- Marco=Marco`,
        w: [['doormat', 2, ['門口地氈', '門牌', '門鐘'], 'under the', 'door（門）＋ mat（墊）＝門口塊地氈。'], ['help yourself', 7, ['隨便食', '救命', '自己煮'], 'the tea, coffee', 'help yourself to ＋食物 ＝自己攞嚟食，唔使客氣。'], ['biscuits', 13, ['餅乾', '鎖匙', '毛巾'], 'tea, coffee', '同茶、咖啡一齊擺出嚟俾人食嘅嘢。']],
        q: [['條鎖匙喺邊？', '地氈下面', '花店入面', '𨋢入面', 4], ['唔撳個掣會點？', '乜都用唔到', '門會自己開', '個鐘會響', 5], ['走之前要做乜？', '洗杯、放返條匙', '買返啲餅乾', '打俾 Marco', 7]] },
      { k: 'step', t: '燙親點算', from: 'FIRST AID', head: 'Small Burns: What to Do', cells: [['ACT', 'FAST'], ['IN DANGER?', 'CALL 999']], pic: 'fire plus', b: `
S Every minute|V *counts*.|V Follow|O these steps|M in order.=每分鐘都好緊要。跟次序做。

V Hold|O the burn|A under cool running water|M for 20 minutes.=將燙親嘅位放喺涼嘅水喉水下面沖 20 分鐘。
V Take off|O rings and watches|M before the skin *swells*.=皮膚腫起之前，除低戒指同手錶。
V Never put|O ice, butter or *toothpaste*|A on it.=千祈唔好搽冰、牛油或者牙膏。
V Cover|O it|M with a clean, dry cloth.=用乾淨嘅乾布遮住。
V Leave|O any *blisters*|C alone.|M If you break them,|S dirt|V can get|A in.=唔好掂啲水泡。整穿咗，污糟嘢會入去。
M If the burn is bigger than your hand,|V go|A to hospital|M at once.=如果燙傷大過你隻手，即刻去醫院。`,
        w: [['counts', 8, ['好緊要', '數數', '好長'], 'Every minute|Follow these steps', 'count 可以係「數數」。喺度係「有關係、好重要」。'], ['swells', 5, ['腫起', '變白', '瞓著'], 'Take off rings|the skin', '除戒指要快手，因為皮膚會腫，除唔到。'], ['toothpaste', 13, ['牙膏', '清水', '熱茶'], 'ice, butter', '冰、牛油都係人亂搽喺傷口嘅嘢。tooth（牙）＋ paste（膏）。'], ['blisters', 5, ['水泡', '朋友', '戒指'], 'If you break them|the skin', '燙親皮膚會起、又會穿嘅嘢：水泡。']],
        q: [['第一步做乜？', '用涼水沖 20 分鐘', '搽牙膏', '敷冰', 1], ['水泡要點處理？', '唔好掂', '整穿佢', '搽牛油', 5], ['幾時要去醫院？', '傷口大過隻手', '傷口乾咗', '痛咗一分鐘', 6]] }
    ],
    /* 14 銀行 */
    [
      { k: 'bill', t: '信用卡月結單', from: 'LION HILL BANK', head: 'Card Statement', pic: 'card', b: `
# 3 MAY|Sea View Cafe|$86.00=五月三日，Sea View Cafe，$86。
# 9 MAY|Star Gym, monthly fee|$398.00=五月九日，Star Gym 月費，$398。
# 14 MAY|QuickBox Shop|$329.00=五月十四日，QuickBox Shop，$329。
# 20 MAY|QuickBox Shop, refund|-$120.00=五月二十日，QuickBox Shop 退返 $120。

S Your new *balance*|V is|C $693.00.=你而家總共要還 $693。
S The minimum payment|V is|C $70.=最低還款額係 $70。
S Your *payment*|V is due|M by 15 June.=六月十五號之前要俾錢。
M If you pay less than the total,|S we|V will charge|O *interest*|M at 2.5% a month.=如果你俾少過總數，我哋會每月收 2.5% 利息。
V Read|O your statement|M carefully|- and|V tell|O us|M about any errors|M within 60 days.=小心睇月結單，有錯就 60 日內話我哋知。`,
        w: [['balance', 8, ['戶口結數', '企得穩', '一把秤'], '$693.00', 'balance 可以係「平衡」。後面有銀碼，就係計完之後個數。'], ['payment', 14, ['俾錢', '人工', '禮物'], 'is due', 'pay（俾錢）＋ ment ＝俾錢呢件事。'], ['interest', 8, ['利息', '興趣', '有趣'], 'charge|2.5% a month', 'interest 可以係「興趣」。有 % 又收錢，就係利息。']],
        q: [['QuickBox 退咗幾多錢？', '$120', '$329', '$86', 3], ['最遲幾時俾錢？', '6 月 15 日', '5 月 20 日', '6 月 30 日', 6], ['淨係俾 $70 會點？', '要俾利息', '冇事', '張卡會停', 7]] },
      { k: 'letter', t: '遲咗俾錢', from: 'LION HILL BANK', sub: 'Late payment on your card', pic: 'clock card', b: `
- Dear Mr Ho,=何先生：

S We|V did not receive|O your payment|M on 15 June.=我哋六月十五號收唔到你俾錢。
M As a result,|S a late fee of $200|V has been added|A to your account.=結果你戶口加咗 $200 過期費。
S *Failure* to pay|M by 30 June|V may lead to|O a low credit score.=六月三十號之前唔俾，信貸評分可能會跌低。

M If money is *tight* at the moment,|V please talk to|O us.=如果而家手頭緊，請同我哋傾。
S We|V can offer|O support|- and|V arrange|O a plan|D that *suits* you.=我哋可以幫手，安排一個啱你嘅計劃。
M If you have already paid,|V please ignore|O this letter.=如果你已經俾咗，唔使理呢封信。

- Yours sincerely,=此致
- Joyce Lam,|- Card Services=林樂詩，信用卡服務部`,
        w: [['Failure', 14, ['冇做到', '成功', '方法'], 'did not receive', 'fail（失敗、冇做到）＋ ure ＝冇做到呢件事。'], ['tight', 8, ['手頭緊', '扭得好緊', '好多'], 'If money is|offer support', 'tight 係「緊」。講錢，就係手頭緊、唔夠錢。'], ['suits', 8, ['啱你', '西裝', '嬲你'], 'a plan', 'suit 可以係「西裝」。計劃 suits you ＝啱你用。']],
        q: [['點解要俾多 $200？', '遲咗俾錢', '張卡唔見咗', '買咗嘢', 2], ['手頭緊可以點？', '同銀行傾', '唔使俾', '剪咗張卡', 4], ['已經俾咗錢要做乜？', '唔使理封信', '打電話道歉', '再俾一次', 6]] },
      { k: 'talk', t: '銀行打電話嚟', av: 'staff', b: `
A>- Good afternoon.|S This|V is|C Lion Hill Bank.=午安，呢度係獅子山銀行。
A>V Did|S you|V use|O your card|A in Spain|M this morning?=你今朝有冇喺西班牙用過張卡？
B>- No!|S My wallet|V is|A in my hand!=冇呀！我個銀包喺我手上！
A>S Someone|V tried to pay|O $4,000|A at a jewellery shop.|S We|V *blocked*|O it.=有人想喺首飾舖俾 $4,000，我哋截停咗。
B>- That is strange.|V Do|S you|V need|O my password?=真奇怪。你要唔要我個密碼？
A>- Never.|S No *genuine* bank|V will ask for|O your password.=絕對唔要。真正嘅銀行唔會問你攞密碼。
A>S We|V will cancel|O this card|- and|V post|O you|O a *replacement*.=我哋會取消呢張卡，寄張新卡俾你。
B>M How long|V will|S it|V take?=要幾耐？
A>M About five working days.|M Until then,|V please use|O cash.=大約五個工作天。嗰陣之前請用現金。`,
        w: [['blocked', 5, ['截停', '買咗', '寄出'], 'Someone tried to pay', '有人想偷用，銀行會即刻截停。'], ['genuine', 5, ['真正', '細間', '好貴'], 'No|will ask for your password', '會問你攞密碼嘅係騙徒，真嘅銀行唔會。'], ['replacement', 14, ['補發嗰張', '賬單', '地址'], 'cancel this card', 'replace（換）＋ ment ＝換俾你嗰張。']],
        q: [['有人喺邊度想用佢張卡？', '首飾舖', '餐廳', '酒店', 3], ['真銀行會唔會問密碼？', '唔會', '會', '只喺電話問', 5], ['新卡未到之前點俾錢？', '用現金', '用舊卡', '用密碼', 8]] },
      { k: 'mail', t: '戶口有改動', from: 'Lion Hill Bank', sub: 'Changes to your savings account', pic: 'money arrow', b: `
- Dear customer,=親愛嘅客戶：

M From 1 August,|S we|V are making|O some changes|A to your *savings* account.=由八月一號起，你嘅儲蓄戶口會有啲改動。
S The interest rate|V will increase|M from 1% to 1.5%.=利率會由 1% 加到 1.5%。
S There|V will be|O a $30 monthly charge|M if your balance falls below $5,000.=如果結餘跌到低過 $5,000，每月會收 $30。
S Cash *withdrawals*|V are|C still free|A at our own machines,|- but|V cost|O $15|A at other banks.=喺我哋自己嘅機攞錢仍然免費，喺其他銀行就要 $15。
S Two small branches|V will close.=兩間細分行會閂。

S You|V do not have to do|O anything|M unless you want to close your account.=除非你想取消戶口，否則唔使做任何嘢。
M For *further* details,|V open|O the app|- or|V visit|O a branch.=想知多啲，可以開個 app 或者嚟分行。
- Lion Hill Bank=獅子山銀行`,
        w: [['savings', 14, ['儲蓄', '貸款', '買嘢'], 'account', 'save（儲）＋ ings ＝儲埋嘅錢。'], ['withdrawals', 14, ['攞錢出嚟', '入錢', '畫畫'], 'Cash|at our own machines', 'withdraw（攞出嚟）＋ als ＝攞錢呢件事。'], ['further', 5, ['更多', '好遠', '最平'], 'open the app|details', 'further details ＝再詳細啲嘅資料。']],
        q: [['幾時要俾 $30？', '結餘低過 $5,000', '每次攞錢', '去分行', 3], ['喺邊度攞錢唔使錢？', '獅子山銀行嘅機', '其他銀行嘅機', '超級市場', 4], ['收到封信要做乜？', '唔使做', '即刻去分行', '取消戶口', 6]] },
      { k: 'bill', t: '電話月費單', from: 'SKYTALK', head: 'Your Phone Bill', pic: 'phone', b: `
# JULY|Monthly plan, 20 GB|$188.00=七月，月費計劃 20 GB，$188。
# JULY|Extra data, 3 GB|$90.00=七月，額外數據 3 GB，$90。
# JULY|Calls to other countries|$45.50=七月，打去外國，$45.5。
# JULY|New customer discount|-$30.00=七月，新客折扣，減 $30。

S Your total|V is|C $293.50.|S It|V will be taken|A from your account|M on 8 August.=你總共要俾 $293.5。八月八號會由你戶口扣數。
S This|V is|C the third month|D you have *gone over* your data limit.=呢個係你第三個月用超過數據上限。
S A 30 GB plan|V would cost|O only $40 more|- and|V save|O you|O money.=30 GB 計劃只係貴 $40，仲幫你慳錢。
S Your discount|V *expires*|M at the end of August.=你嘅折扣八月尾完。
S *Cancellation*|V must be made|M in writing,|M 30 days before.=取消要 30 日前寫信通知。
M If your balance is too low,|S a $50 late fee|V will be added.=如果戶口唔夠錢，會加 $50 過期費。`,
        w: [['gone over', 7, ['超過', '行過去', '停咗'], 'Extra data|limit', '有 limit（上限），又有額外數據：用超咗。'], ['expires', 5, ['到期', '加倍', '開始'], 'at the end of August|discount', '折扣去到八月尾就冇。'], ['Cancellation', 14, ['取消', '日曆', '打電話'], '30 days before|in writing', 'cancel（取消）＋ lation ＝取消呢件事。']],
        q: [['佢額外用咗幾多數據？', '3 GB', '20 GB', '30 GB', 1], ['想唔再用要點？', '30 日前寫信', '打電話就得', '唔俾錢就得', 8], ['九月開始會點？', '冇咗折扣', '月費平咗', '多咗數據', 7]] }
    ],
    /* 15 租樓 */
    [
      { k: 'pin', t: '有樓出租', from: 'FLAT FOR RENT', head: 'Bright flat near the park', pic: 'home key', b: `
S This flat|V is|A on the eighth floor|D of a small building.=呢層樓喺一座細廈嘅八樓。
M Unlike most flats on this street,|- which are noisy,|S it|V is|C very *peaceful*.=呢條街大部分樓都好嘈，呢層就好寧靜。
S It|V has|O two bedrooms, a living room, a kitchen and a *balcony*.=有兩間睡房、一個客廳、一個廚房同一個露台。
S Rent|V is|C $14,000 a month.|S This|V includes|O water|- but|O not electricity.=租金每月 $14,000，包水唔包電。

S You|V can *move in*|M from 1 September.=九月一號起可以搬入。
S Pets|V are|C welcome,|- but|V please do not smoke|A inside.=可以養寵物，但係唔好喺屋入面食煙。
V Call|O Mrs Lee|M on 9123 0145|M after 7 p.m.=晚上七點後打 9123 0145 搵李太。`,
        w: [['peaceful', 15, ['寧靜', '好舊', '好污糟'], 'Unlike|noisy', 'unlike ＝唔似。其他嘈，呢層相反：靜。'], ['balcony', 13, ['露台', '洗衣機', '業主'], 'bedrooms|living room|a kitchen', '睡房、客廳、廚房之後，又係屋企一部分。'], ['move in', 7, ['搬入嚟住', '郁手', '入去睇'], 'from 1 September', 'move（搬）＋ in（入）＝搬入。']],
        q: [['$14,000 包埋乜？', '水費', '電費', '水同電', 3], ['邊樣唔准？', '喺屋入面食煙', '養寵物', '夜晚打電話', 5], ['幾時打俾李太？', '晚上七點後', '九月一號', '朝早七點', 6]] },
      { k: 'lease', t: '租約條款', from: 'TENANCY AGREEMENT', head: 'Rules for the Tenant', pic: 'pen', b: `
S The tenant|V shall pay|O the rent|M on the first day of each month.=租客每月第一日要俾租。
S The deposit|V is|C two months' rent.|S It|V will be returned|M unless the flat is damaged.=按金係兩個月租。除非層樓有損壞，否則會退返。
S The tenant|V shall pay|A for small repairs.|S The owner|V is|C responsible|A for *major* ones.=細維修由租客俾錢，大維修由業主負責。
S The owner|V may not enter|O the flat|M without *permission*,|M except in an emergency.=除咗緊急情況，業主未得同意唔可以入屋。
S Animals|V are not allowed|M unless the owner agrees|M in writing.=除非業主書面同意，否則唔准養動物。
S Either side|V may end|O this agreement|M with two months' *notice*.=任何一方提早兩個月通知，就可以終止租約。`,
        w: [['major', 15, ['大', '細', '平'], 'small repairs|The tenant|The owner', '兩句對住嚟講：租客俾細嘅，業主就負責大嘅。'], ['permission', 14, ['准許', '鎖匙', '租金'], 'without|may not enter', 'permit（准許）換條尾 ission ＝准許呢件事。'], ['notice', 8, ['提早通知', '一塊告示牌', '留意到'], "two months'|end this agreement", 'notice 可以係「告示」。講終止租約，就係提早通知。']],
        q: [['個大電掣壞咗，邊個俾錢？', '業主', '租客', '一人一半', 2], ['想養狗要點？', '業主寫明同意', '講聲就得', '俾多啲租', 4], ['想搬走要點？', '兩個月前通知', '即刻走得', '等第一日', 5]] },
      { k: 'sms', t: '冷氣漏水', who: 'Mrs Lee (owner)', pic: 'drop bed', b: `
B>- Hi Mrs Lee.|S The air conditioner|V is making|O a strange sound.=李太你好，部冷氣發出怪聲。
B>S Water|V is *dripping*|A onto my bed!=啲水滴落我張床度！
A>- Oh dear.|S I|V can send|O someone|M on Thursday.=哎呀。我星期四可以叫人嚟。
B>V Could|S he|V come|M sooner?|S I|V am sleeping|A on the sofa!=可唔可以早啲？我瞓緊梳化呀！
A>- OK,|M tomorrow at nine.|V Will|S you|V *be in*?=好，聽朝九點。你會唔會喺屋企？
B>S I|V have to work,|- but|S my *flatmate*|V will open|O the door.=我要返工，不過我室友會開門。
A>- Good.|V Don't pay|O the man.|S I|V will *settle*|O the bill|M myself.=好。唔使俾錢個師傅，張單我自己埋。
B>- Thank you!|S I|V will clean|O the mess|M tonight.=多謝！我今晚清理啲污糟嘢。`,
        w: [['dripping', 5, ['滴緊', '沖緊', '結緊冰'], 'Water|onto my bed', '冷氣漏水，水會一滴滴咁跌落床。'], ['be in', 7, ['喺屋企', '入會', '好潮'], 'tomorrow at nine|open the door', '有人嚟整嘢，問你喺唔喺屋企。'], ['flatmate', 2, ['室友', '業主', '樓下鄰居'], 'will open the door', 'flat（單位）＋ mate（同伴）＝同屋住嘅人。'], ['settle', 5, ['俾清', '唔理', '撕爛'], "Don't pay|the bill", '叫你唔使俾，因為佢自己會俾清張單。']],
        q: [['點解佢瞓梳化？', '張床俾水滴濕', '張床太細', '部冷氣太凍', 1], ['師傅幾時嚟？', '聽朝九點', '星期四', '今晚', 4], ['邊個俾維修費？', '李太', '租客', '室友', 6]] },
      { k: 'note', t: '樓下鄰居嘅字條', from: 'Flat 7A', b: `
- Dear neighbour,=親愛嘅鄰居：

S We|V have never met,|- but|S I|V know|O you|M by your shoes!=我哋未見過面，但係我認得你對鞋！
S I|V live|A in the flat below,|- and|S I|V hear|O them|M every night|M at about one.=我住喺樓下，每晚一點左右就聽到佢哋。
S I|V know|N everyone works different hours,|- so|S I|V am not writing|M to *complain*.=我知個個返工時間唔同，所以我寫呢封信唔係想投訴。
- However,|S my daughter|V has|O exams|M this month|- and|S she|V is|C a *light sleeper*.=不過我個女今個月考試，佢好易醒。
V Could|S you|V wear|O *slippers*|M instead of shoes|M after midnight?=半夜之後，可唔可以著拖鞋，唔好著鞋？

S I|V have left|O a new pair|A outside your door.=我擺咗對新嘅喺你門口。
S My husband|V *baked*|O the cake.|S We|V hope|N you like it!=個蛋糕係我老公焗嘅，希望你鍾意！`,
        w: [['complain', 5, ['投訴', '多謝', '借嘢'], 'every night|However', '夜夜俾人嘈醒，通常會想投訴，但佢話唔係。'], ['light sleeper', 8, ['好易醒嘅人', '開燈瞓嘅人', '好輕嘅人'], 'hear them every night', 'light 係「輕」。瞓得「輕」，即係好易嘈醒。'], ['slippers', 15, ['拖鞋', '高踭鞋', '襪褲'], 'instead of shoes', 'instead of ＝唔好著鞋，改著靜啲嘅嘢：拖鞋。'], ['baked', 5, ['焗', '食咗', '掟咗'], 'the cake', '蛋糕點整？焗。']],
        q: [['佢點解認得呢個人？', '夜晚聽到鞋聲', '見過好多次', '個女話佢知', 2], ['佢想對方點做？', '夜晚著拖鞋', '搬走', '唔好返夜更', 5], ['門口有乜？', '新拖鞋同蛋糕', '一封投訴信', '一對舊鞋', 6]] },
      { k: 'mail', t: '搬走之前', from: 'Mrs Lee', sub: 'Moving out on 30 August', pic: 'box key', b: `
- Hi Ben,=Ben：

S I|V am|C sorry to see you go.=見你走，我好唔捨得。
S The last tenant|V left|O a terrible mess,|- but|S you|V have always kept|O the flat|C *tidy*.=上一個租客搞到一團糟，但係你一直執得好企理。
M Before I return the deposit,|S we|V need to check|O the flat|M together.=退按金之前，我哋要一齊檢查層樓。
V Please *empty*|O the fridge|- and|V take down|O your pictures.=請清空個雪櫃，除低啲畫。
S You|V don't need to paint,|- but|V please fill|O the small holes.=唔使油牆，但係請補返啲細窿。
S The *scratch* on the kitchen door|V was|A there|M before you came,|- so|V don't worry|A about it.=廚房門嗰條花痕，你嚟之前已經有，唔使擔心。

M As long as nothing is broken,|S you|V will get|O the full amount|M within a week.=只要冇嘢爛，一個星期內你會攞返全數。
S A new family|V arrives|M that evening,|- so|V could|S you|V leave|M by noon|M rather than at night?=新住客嗰晚到，可唔可以中午前走，唔好夜晚先走？
- Mrs Lee=李太`,
        w: [['tidy', 15, ['企理', '好舊', '好亂'], 'mess, but', 'but 兩邊相反：上一個亂，你就企理。'], ['empty', 8, ['清空', '吉嘅', '買新'], 'the fridge', 'empty 可以係「吉嘅」。喺度係動作：清空佢。'], ['scratch', 5, ['花痕', '門鎖', '相'], "on the kitchen door|don't worry", '門上面、可能要賠錢但唔關你事嘅嘢：花痕。']],
        q: [['邊樣一定要做？', '補返細窿', '油牆', '整門', 5], ['廚房門嗰條花痕點？', '唔使佢負責', '要佢俾錢', '佢整嘅', 6], ['佢應該幾時走？', '8 月 30 日中午前', '8 月 30 日夜晚', '一個星期後', 8]] }
    ],
    /* 16 上網 */
    [
      { k: 'pop', t: '有新版本', from: 'QuickBox', head: 'Update ready', btns: ['Not now', 'Update'], pic: 'phone arrow', b: `
S A new version|V is|C ready to *install*.|S It|V takes|O about five minutes.=新版本可以安裝，大約要五分鐘。
S You|V cannot use|O the app|M during the update.=更新期間用唔到個 app。
V Keep|O your phone|C connected|A to wifi and a charger.=請連住 wifi 同叉電。
S We|V have fixed|O the problem|D that *drained* your battery.=我哋修正咗嗰個食晒你啲電嘅問題。
S Your photos and messages|V will be|C safe.=你啲相同短訊唔會有事。
V Tap|O *Preview*|M to see the new design first.=想先睇新設計，撳 Preview。`,
        w: [['install', 5, ['安裝', '刪除', '俾錢'], 'A new version|ready', '新版本準備好，下一步就係裝落電話。'], ['drained', 5, ['用乾', '叉滿', '整靚'], 'the problem|your battery', '講電池出問題：啲電俾人用乾晒。'], ['Preview', 16, ['預先睇', '再裝一次', '取消'], 'see the new design first', 'pre（之前）＋ view（睇）＝未裝之前先睇。']],
        q: [['更新嗰陣要點？', '連住 wifi 同叉電', '熄機', '刪走啲相', 2], ['今次修正咗乜？', '太食電', '開唔到機', '啲相唔見', 3], ['想睇咗先決定，撳邊個？', 'Preview', 'Update', 'Not now', 5]] },
      { k: 'pop', t: '個網站問你准唔准', from: 'thedailypage', head: 'Your privacy', btns: ['Choose', 'Accept all'], pic: 'list lens', b: `
S This site|V uses|O cookies,|D small files that remember you.=呢個網站用 cookies，即係記住你嘅細檔案。
S Some of them|V are|C *necessary*.|M Without them,|S the site|V will not work.=有啲係必要嘅，冇咗個網站就用唔到。
S Others|V follow|O what you read and buy.=有啲會跟蹤你睇乜、買乜。
S This data|V may be sent|A to our *international* partners.=呢啲資料可能會送去我哋喺外國嘅夥伴。
M If you tap "Accept all",|S you|V agree|A to everything.=如果你撳「Accept all」，即係全部同意。
V Tap|O "Choose"|M to turn off the ones you do not want.=撳「Choose」可以熄走你唔想要嘅。
S You|V can take back|O your *consent*|M at any time.=你隨時可以收返你嘅同意。`,
        w: [['necessary', 5, ['必要', '好靚', '好平'], 'Without them|will not work', '冇咗佢就用唔到，即係必要。'], ['international', 16, ['跨國', '本地', '免費'], 'sent to|partners', 'inter（之間）＋ nation（國家）＋ al ＝國同國之間。'], ['consent', 5, ['同意', '電話', '投訴'], 'you agree|take back', '前面講「你同意晒」，而家話可以收返，就係收返個同意。']],
        q: [['cookies 做乜嘢？', '記住你', '幫你慳電', '清理電話', 0], ['撳「Accept all」即係點？', '全部同意', '全部拒絕', '淨係要必要嗰啲', 4], ['唔想俾人跟蹤，點做？', '撳 Choose 熄走佢', '撳 Accept all', '閂咗部電話', 5]] },
      { k: 'step', t: '唔記得密碼', from: 'HELP', head: 'Get back into your account', cells: [['TIME', '3 MIN'], ['YOU NEED', 'YOUR PHONE']], pic: 'key phone', b: `
S It|V is|C easy|M to *reset* your password.=重設密碼好容易。

V Tap|O "Forgot password"|A on the first screen.=喺第一版撳「Forgot password」。
V Type|O the email address|D you use to log in.=打你登入用嘅電郵地址。
V Open|O our email|- and|V copy|O the six-*digit* code.=開我哋封 email，抄低嗰個六位數密碼。
V Enter|O the code|M within ten minutes,|- otherwise|S it|V will stop working.=十分鐘內輸入，唔係就會失效。
V Create|O a new password|M with at least ten letters.=整個新密碼，最少十個字母。
V Avoid|O *obvious* choices,|D such as your birthday.|S They|V are|C easy to guess.=避開一眼就估到嘅，例如你生日。太易估。
V Never write|O it|A on the computer.|V Keep|O it|A somewhere *secure*.=千祈唔好寫喺電腦上面，放喺安全嘅地方。`,
        w: [['reset', 2, ['重新設定', '刪走', '影低'], 'your password', 're（再）＋ set（設定）＝重新設定。'], ['digit', 5, ['位數字', '個字母', '分鐘'], 'six|code', '六「位」數字組成嘅密碼。'], ['obvious', 5, ['一眼睇穿', '好長', '好新'], 'your birthday|easy to guess', '生日好易估，即係太明顯。'], ['secure', 15, ['安全', '公開', '好遠'], 'Never|on the computer', '唔好放電腦，相反就係放喺安全嘅地方。']],
        q: [['個六位數密碼喺邊度搵？', '佢哋寄嚟嘅 email', '電話短訊', '第一版', 3], ['遲過十分鐘會點？', '個碼用唔到', '戶口會取消', '冇事', 4], ['邊個密碼好啲？', '十個字母，冇人估到', '你生日', '六個數字', 5]] },
      { k: 'talk', t: '阿媽部電腦', av: 'f1', b: `
A>S My computer|V has gone|C black!|V Did|S I|V break|O it?=我部電腦黑晒！係咪我整爛咗？
B>V Don't worry,|- Mum.|V Is|S it|C *plugged in*?=唔使擔心，媽。插咗電未？
A>- Oh.|S The cable|V is|A on the floor.=噢，條線喺地下。
B>V Put|O it|A back|- and|V press|O the big button.=插返佢，再撳個大掣。
A>S It|V works!|- But now|S a box|V says|N I have won a prize!=得喇！但係而家有個框話我中咗獎！
B>V Don't touch|O it!|S It|V is|C a *trick*.=唔好掂！係呃人㗎。
A>S It|V says|N I am the *millionth* visitor.=佢話我係第一百萬個訪客喎。
B>S It|V says|O that|A to everyone.|- Just|V close|O the *window*.=佢對個個都係咁講。閂咗個視窗就得。
A>M Why?|S It|V is not|C cold|A in here.=做乜呀？屋入面又唔凍。`,
        w: [['plugged in', 7, ['插咗電', '洗咗', '入咗屋'], 'gone black|The cable is on the floor', 'plug（插）＋ in（入）＝插咗電。條線跌咗喺地下。'], ['trick', 5, ['呃人嘅嘢', '禮物', '電話'], "won a prize|Don't touch", '無端端話你中獎，叫你唔好掂：呃人。'], ['millionth', 14, ['第一百萬個', '有錢嘅', '第一個'], 'visitor', 'million（一百萬）＋ th（第）＝第一百萬個。'], ['window', 8, ['畫面嗰個框', '屋企個窗', '電腦個掣'], 'a box says|computer', 'window 可以係「窗」。講電腦，就係畫面上面個框。阿媽就以為係真窗。']],
        q: [['電腦點解黑晒？', '冇插電', '中咗毒', '俾佢整爛咗', 2], ['個中獎框要點？', '閂咗佢', '撳入去攞獎', '打電話問', 7], ['阿媽最後點解問「做乜」？', '以為叫佢閂窗', '唔想要獎', '覺得好凍', 8]] },
      { k: 'news', t: '一個密碼，十個麻煩', head: 'One password, ten problems', pic: 'key cross', b: `
S Many people|V use|O the same password|A for everything.=好多人所有嘢都用同一個密碼。
S It|V is|C easy to remember,|- but|C just as easy to steal.=易記，但係一樣咁易俾人偷。
M Last year,|S thieves|V *broke into*|O a small shopping site|- and|V took|O two million passwords.=舊年有賊人入侵一個細嘅購物網站，偷咗二百萬個密碼。
S They|V then tried|O them|A on banks and email.=跟住佢哋攞去試銀行同 email。
S One woman|V lost|O $60,000.|S The thieves|V *transferred*|O it|A to another country|M in minutes.=有個女人唔見咗六萬蚊，賊人幾分鐘就轉咗去外國。
S Her bank|V had done|O nothing wrong.|S The two passwords|V were|C the same.=間銀行冇做錯，係兩個密碼一樣。

S It|V is|C impossible|M to remember fifty passwords.=記住五十個密碼係冇可能嘅。
- Instead,|S experts|V suggest|O a password manager,|D an app that *stores* them for you.=專家建議用密碼管理員，即係幫你儲住密碼嘅 app。
S It|V also helps|M to add a second check,|D such as a code sent to your phone.=加多一重檢查都有用，例如傳去電話嘅密碼。`,
        w: [['broke into', 7, ['闖入去', '整爛', '買咗'], 'thieves|took two million passwords', 'break into ＝撬開入去。賊人入去偷嘢。'], ['transferred', 16, ['轉走', '影印', '交還'], 'to another country', 'trans（去另一邊）＋ fer（帶）＋ red ＝轉去第二度。'], ['stores', 8, ['儲住', '舖頭', '賣'], 'for you|an app', 'store 可以係「舖頭」。喺度係動作：幫你儲住。']],
        q: [['個女人點解唔見錢？', '兩個戶口用同一密碼', '銀行做錯嘢', '唔見咗電話', 5], ['專家建議點記密碼？', '用 app 儲住', '寫喺紙仔', '全部用一樣', 7], ['「第二重檢查」係乜？', '電話收到嘅密碼', '第二間銀行', '換部新電腦', 8]] }
    ],
    /* 17 心事 */
    [
      { k: 'note', t: '有個大消息', from: 'Lily', b: `
- Dear Grace,=親愛嘅 Grace：

S I|V have|O big news.|S I|V am going to be|C a mother!=我有個大消息：我就快做媽媽！
S Tom|V is|C *over the moon*.|S He|V has already bought|O six pairs of tiny shoes.=Tom 開心到飛起，佢已經買咗六對細細對嘅鞋。
S I|V am|C excited,|- but|S I|V am|C also *terrified*!=我好興奮，但係又好驚！
M Some mornings|S I|V feel|C a bit *under the weather*,|- but|S dry biscuits|V help.=有啲朝早我唔係好舒服，食啲餅乾會好啲。
S I|V wish|N you were here,|M not on the other side of the world.=我好想你喺度，而唔係喺世界另一邊。
M If you lived closer,|S I|V would cry|A on your sofa|M every day!=如果你住近啲，我會日日喺你張梳化度喊！

V Write|M back|M soon.=快啲覆我。
- Love,|- Lily=愛你嘅 Lily`,
        w: [['over the moon', 17, ['開心到飛起', '好鬼忙', '去咗旅行'], 'big news|six pairs of tiny shoes', '唔係真係飛上月球：開心到買咗六對鞋。'], ['terrified', 15, ['好驚', '好興奮', '好餓'], 'excited, but', 'but 兩邊相反：興奮，但係又好驚。'], ['under the weather', 17, ['唔舒服', '落雨冇遮', '好開心'], 'dry biscuits help', '要食餅乾先好啲，即係個人唔舒服。']],
        q: [['Lily 有乜消息？', '有咗 BB', '搬咗屋', '結咗婚', 1], ['Grace 住喺邊？', '好遠嘅地方', 'Lily 隔籬', '醫院', 5], ['Lily 心情點？', '又興奮又驚', '淨係驚', '好嬲', 3]] },
      { k: 'note', t: '寫俾爸爸', from: 'Ken', b: `
- Dear Dad,=爸爸：

S I|V should have called|O you|M on Sunday.=我星期日應該打俾你。
S I|V said|N I was busy,|- but|S that|V was not|C true.=我話我忙，但係唔係真嘅。
S I|V had lost|O my job,|- and|S I|V was|C too *ashamed*|M to tell you.=我冇咗份工，覺得好羞恥，唔敢同你講。
S You|V always *put on a brave face*|M when things go wrong,|- so|S I|V thought|N I had to do the same.=每次出事你都扮冇事，所以我以為我都要咁。
M If I had been honest,|S you|V would have helped|O me.=如果我老實講，你一定會幫我。

S Mum|V says|N you waited by the phone until midnight.=阿媽話你喺電話旁邊等到半夜。
S That|V *broke my heart*.=我聽到心都碎。
S I|V have|O two interviews|M this week.|S I|V will be|A home|M for dinner|M on Sunday.=我今個星期有兩個面試，星期日會返嚟食飯。
S I|V promise.=我應承你。
- Ken=Ken`,
        w: [['ashamed', 5, ['覺得羞恥', '好肚餓', '好威'], 'had lost my job|to tell you', '冇咗份工，唔敢講：覺得羞恥。'], ['put on a brave face', 17, ['扮冇事', '化靚個妝', '好大聲'], 'when things go wrong', '出咗事都著住一塊勇敢嘅面：扮冇事。'], ['broke my heart', 17, ['令我好難過', '令我入醫院', '令我好嬲'], 'waited by the phone until midnight', '知道爸爸等到半夜，心好痛。']],
        q: [['Ken 點解冇打電話？', '冇咗份工，唔敢講', '太忙', '電話壞咗', 3], ['爸爸星期日做咗乜？', '等佢電話等到半夜', '去咗搵佢', '同佢嗌交', 6], ['Ken 應承咗乜？', '星期日返屋企食飯', '搵到新工', '以後日日打電話', 8]] },
      { k: 'mail', t: '慰問同事', from: 'Kelly', sub: 'Thinking of you', pic: 'heart mail', b: `
- Dear Mrs Tam,=譚太：

S We|V were|C very sad to hear|N that your mother *passed away*|M last week.=聽到你媽媽上星期離世，我哋好難過。
S I|V only met|O her|M twice,|- but|S I|V will never forget|O her *warm* smile.=我只係見過佢兩次，但係我唔會忘記佢親切嘅笑容。
S She|V gave|O me|O sweets|M every time,|M as if I were a child!=佢次次都俾糖我，當我細路咁！

V Please don't think|A about work.|S Ben and I|V will take care of|O your customers.=唔好諗住公事，你啲客我同 Ben 會跟。
V Take|O as much time|M as you need.=你要休息幾耐都得。
M If you want to talk, or just sit with someone,|V call|O me|M at any hour.=如果你想傾偈，或者淨係想有人陪，幾時打俾我都得。

- With deepest *sympathy*,=謹致慰問
- Kelly=Kelly`,
        w: [['passed away', 17, ['過咗身', '行過咗', '搬走咗'], 'very sad to hear|sympathy', '唔好照字面解。係「過身」嘅客氣講法。'], ['warm', 8, ['親切', '暖水', '好熱'], 'smile|never forget', 'warm 可以係「暖」。講笑容，就係親切。'], ['sympathy', 5, ['慰問', '生日快樂', '投訴'], 'very sad|passed away', '有人過身，信尾寫嘅係慰問。']],
        q: [['發生咗乜事？', '譚太媽媽過咗身', '譚太病咗', '譚太辭職', 1], ['工作方面點安排？', 'Kelly 同 Ben 幫手', '譚太返工做', '停晒生意', 4], ['Kelly 話可以點？', '幾時打俾佢都得', '下星期返工', '送糖俾佢', 6]] },
      { k: 'letter', t: '信箱：朋友借錢', from: 'ASK JOYCE', sub: 'My friend never pays me back', pic: 'heart', b: `
- Dear Joyce,=Joyce：
S My best friend|V often borrows|O money|- and|V never pays|O me|A back.=我最好嘅朋友成日借錢，又唔還。
S It|V is never|C a large amount,|- but|S it|V *gets on my nerves*.=每次都唔係好多，但係令我好煩。
V Should|S I|V say|O something?|- Tired Friend=我應唔應該出聲？——攰咗嘅朋友

- Dear Tired Friend,=攰咗嘅朋友：
S It|V is|C hard|M to talk about money|M without sounding *mean*.=講錢，好難唔似小氣。
M If I were you,|S I|V would find|O a quiet moment|- and|V be|C polite.=如果我係你，我會搵個靜啲嘅時候，客氣咁講。
V Don't *beat around the bush*.|V Say,|N "I need the $500 back by Friday."=唔好兜圈，直接講：「我星期五之前要返嗰五百蚊。」
S She|V may not even know|N how you feel.=佢可能根本唔知你點諗。
M Next time,|V say|O no|M with a smile.|S You|V are|C her friend,|- not|C her bank!=下次笑住講唔得。你係佢朋友，唔係佢銀行！`,
        w: [['gets on my nerves', 17, ['令我好煩', '令我開心', '令我好累'], 'never pays me back', '借咗又唔還，令人好煩。'], ['mean', 8, ['小氣', '意思係', '大方'], 'talk about money', 'mean 可以係「意思」。喺度講人：小氣。'], ['beat around the bush', 17, ['兜圈講', '打啲樹', '嗌交'], 'I need the $500 back', '叫你直接講，唔好繞住嚟講。']],
        q: [['「攰咗嘅朋友」煩乜？', '朋友借錢唔還', '朋友成日遲到', '自己冇錢', 1], ['Joyce 叫佢點講？', '直接講幾多、幾時要', '唔好出聲', '叫人幫手講', 7], ['下次朋友再借點算？', '笑住講唔得', '借多啲', '去銀行', 9]] },
      { k: 'story', t: '兩杯咖啡', head: 'Two Cups', pic: 'cup', b: `
M Every Saturday,|S two old friends|V met|A at the same cafe.=每個星期六，兩個老朋友都喺同一間 cafe 見面。
M Then|S they|V had|O an *argument*|M about a song.|S Neither of them|V would call|M first.=後來佢哋為咗一首歌嗌交，兩個都唔肯先打電話。
S Weeks|V *turned into*|O months.=幾個星期變咗幾個月。
S Mr Ho|V told|O everyone|N he did not care.=何生同個個講，佢冇所謂。
- But|M every Saturday,|S he|V walked|A past the cafe|- and|V looked|A in.=但係每個星期六，佢都會行過間 cafe，望吓入面。

M One day,|S his friend|V was sitting|A there,|M with *two cups* on the table.=有一日，佢個朋友坐喺度，枱面有兩杯咖啡。
S Mr Ho|V went in|- and|V sat down.=何生行入去，坐低。
N "I should have called,"|V said|S Mr Ho.=「我應該打俾你，」何生話。
N "The coffee is cold,"|V said|S his friend.|N "It has been cold every Saturday."=「杯咖啡凍咗，」朋友話：「個個星期六都凍晒。」
M Then|S they both|V *burst out laughing*.=跟住兩個人都忍唔住大笑。`,
        w: [['argument', 5, ['嗌交', '生日會', '音樂會'], 'Neither of them would call', '之後兩個都唔肯打電話，即係嗌咗交。'], ['turned into', 7, ['變咗', '轉右', '入咗去'], 'Weeks|months', '幾個星期「變成」幾個月，過咗好耐。'], ['two cups', 12, ['一直等緊佢', '佢好口渴', '約咗第二個'], 'every Saturday|It has been cold', '冇講出嚟：朋友每個星期六都幫佢叫定一杯。'], ['burst out laughing', 17, ['忍唔住大笑', '爆炸', '喊晒口'], 'they both', 'burst（爆）出笑聲：突然大笑，和好咗。']],
        q: [['何生話冇所謂，其實點？', '好掛住個朋友', '真係冇所謂', '仲好嬲', 4], ['杯咖啡點解次次都凍？', '朋友次次叫定等佢', '間舖整得差', '何生遲到五分鐘', 8], ['故事最後點？', '和好咗', '再嗌一次', '何生走咗', 9]] }
    ],
    /* 18 意見 */
    [
      { k: 'chart', t: '時間去咗邊？', head: 'Where does our time go?', unit: ' h', pic: 'clock', b: `
S This chart|V shows|N how 1,000 office workers spend a normal weekday.=呢個圖顯示一千個打工仔平日點樣用時間。

# Work|9=返工：9 小時
# Sleep|6.5=瞓覺：6.5 小時
# Phone|3.5=玩電話：3.5 小時
# Travel|1.8=搭車：1.8 小時
# Family|1.2=同屋企人一齊：1.2 小時

S Work|V *takes up*|O more than a third|D of the whole day.=返工佔咗成日超過三分一。
S People|V spend|O *nearly*|M three times longer|A on their phones|M than with their families.=玩電話嘅時間，差唔多係同屋企人一齊嘅三倍。
- However,|S these facts|V do not tell|O the whole story.=不過，呢啲事實未講晒成件事。
S Some people|V call|O their parents|M on the way home,|- so|S the two|V can *overlap*.=有啲人搭車返屋企嗰陣打俾父母，所以兩樣可以重疊。
S The company|D behind the study|V *claims*|N its app will save you an hour a day,|- but|S it|V gives|O no proof.=做呢個調查嘅公司話佢個 app 每日幫你慳一個鐘，但係冇俾證據。`,
        w: [['takes up', 7, ['佔咗', '拎起', '開始'], 'more than a third', '講時間：take up ＝佔用。'], ['nearly', 5, ['差唔多', '附近', '唔夠'], 'three times', '3.5 同 1.2：差唔多三倍。'], ['overlap', 5, ['重疊', '相反', '停止'], 'call their parents on the way home', '一邊搭車、玩電話，一邊同屋企人傾：兩樣撞埋一齊。'], ['claims', 18, ['佢自己話', '證實咗', '唔認'], 'gives no proof', '冇證據，寫嘅人用 claims，即係未信住。']],
        q: [['邊樣用時間最少？', '同屋企人一齊', '搭車', '玩電話', 5], ['打工仔瞓幾多？', '6.5 小時', '9 小時', '3.5 小時', 2], ['寫嘅人點睇個 app？', '未信住，冇證據', '好好用', '自己用緊', 10]] },
      { k: 'news', t: '舖頭仲使唔使收現金', head: 'Should shops stop taking cash?', pic: 'money card', b: `
S We|V asked|O two readers,|- and|S they|V *disagree*.=我哋問咗兩個讀者，佢哋意見唔同。

S Ms Cheung, a shop owner,|V says|N cash is slow and dirty.=舖頭老闆張小姐話，現金又慢又污糟。
S She|V saves|O an hour|M every night|M because she has no coins to count.=佢唔使數散銀，每晚慳返一個鐘。
S She|V also *points out*|N that thieves do not visit shops with no cash.=佢仲指出，冇現金嘅舖頭，賊人唔會去。

M While that may be true,|S Mr Fong, 71,|V has|O a different opinion.=雖然可能係真，但 71 歲嘅方伯有唔同睇法。
S His hands|V shake,|- and|S the buttons|V are|C too small.=佢對手會震，啲掣又太細。
N "I am not against modern life,"|V says|S Mr Fong.|N "I just want to buy bread."=「我唔係反對現代生活，」方伯話：「我只係想買麵包。」

M Although both sides make good points,|S our view|V is|C simple:|V take|O both.=雖然兩邊都有道理，我哋嘅睇法好簡單：兩樣都收。
M In a good city,|S nobody|V should be *left behind*.=喺一個好嘅城市，冇人應該俾人掉低。`,
        w: [['disagree', 2, ['意見唔同', '好開心', '一齊做'], 'a different opinion', 'dis（唔）＋ agree（同意）＝意見唔同。'], ['points out', 18, ['指出', '估計', '否認'], 'While that may be true', 'point out ＝指出一件事實，寫嘅人都覺得有道理。'], ['left behind', 7, ['俾人掉低', '坐喺左邊', '企後面'], 'In a good city|nobody', 'left（留低）＋ behind（後面）一齊睇：俾人掉低、唔理。']],
        q: [['張小姐點解唔想收現金？', '慢、要數、惹賊', '客人冇現金', '銀行唔收', 2], ['方伯有乜困難？', '手震、掣太細', '冇錢買麵包', '唔鍾意現代嘢', 5], ['文章最後贊成乜？', '現金同卡都收', '淨係收卡', '淨係收現金', 7]] },
      { k: 'news', t: '首歌喺個腦走唔到', head: 'Why is that song still in your head?', pic: 'ear sound', b: `
S It|V happens|A to almost everyone.|S A song|V starts|A in your head|- and|V will not leave.=差唔多個個都試過：有首歌喺個腦響起，點都唔走。
S Scientists|V call|O it|C an "*earworm*".=科學家叫佢做「耳蟲」。
S Songs|D that are simple, fast and often repeated|V are|C the most likely to stick.=簡單、快、成日重複嘅歌，最容易黐住。

S One small study|V *suggests*|N that chewing gum may help.=有個小型研究似乎顯示，食香口膠可能有用。
S Other people|V say|N you should listen to the whole song,|M from beginning to end.=亦有人話，應該由頭到尾聽晒首歌。
M Despite many *theories*,|S nobody|V knows|N exactly why it happens.=雖然有好多講法，但冇人知確實原因。

S The good news|V is|N that most earworms go away|M by themselves.=好消息係，大部分耳蟲會自己走。
- Just|V don't think|A about "Happy Birthday".|- Oh dear.|- Sorry!=記住千祈唔好諗起「Happy Birthday」。哎呀，對唔住！`,
        w: [['earworm', 2, ['黐喺個腦嘅歌', '耳仔痛', '一種藥'], 'A song starts in your head', 'ear（耳仔）＋ worm（蟲）＝好似條蟲喺耳仔唔走嘅歌。'], ['suggests', 18, ['似乎顯示，未肯定', '百分百證實', '完全唔信'], 'small study|may help', '研究好細，又用 may：語氣留有餘地。'], ['theories', 5, ['講法、理論', '歌手', '藥'], 'nobody knows exactly why', '未有答案，但有好多人諗過嘅講法。']],
        q: [['邊種歌最易黐住？', '簡單、快、成日重複', '長、慢嘅歌', '冇聽過嘅歌', 2], ['香口膠有冇用？', '可能有，研究好細', '證實有用', '一定冇用', 3], ['作者最後點解講「Sorry」？', '你而家諗起首歌', '佢寫錯嘢', '佢唔識唱歌', 7]] },
      { k: 'news', t: '「纖體茶」有冇用', head: 'Does "Slim Tea" really work?', pic: 'cup question', b: `
S The advert|V says|N you can lose five kilos in a week.=廣告話一個星期可以減五公斤。
S Its *so-called* expert|V is|C actually an actor.=佢所謂嘅專家，其實係演員。
S We|V asked|O three real doctors.|S None of them|V were *convinced*.=我哋問咗三個真醫生，冇一個信。

S The tea|V sends|O you|A to the toilet|M more often.=呢隻茶會令你去多啲廁所。
M As a result,|S you|V lose|O water,|- not|O fat.=結果你減咗水，唔係減咗脂肪。
S The company|V *admits*,|M in very small letters,|N that "results may be different".=間公司用好細嘅字承認「效果可能唔同」。
M Although the tea is not dangerous,|S it|V costs|O $399 a box.=雖然隻茶唔危險，但係要 $399 一盒。

S Walking,|M on the other hand,|V is|C free,|- and|S study after study|V has *proved*|N that it works.=行路就唔同，唔使錢，仲有一個又一個研究證實有用。`,
        w: [['so-called', 18, ['所謂嘅，唔係真', '好出名嘅', '新來嘅'], 'actually an actor', 'so-called ＝所謂。後面即刻踢爆：其實係演員。'], ['convinced', 5, ['信服', '生氣', '受傷'], 'None of them|three real doctors', '問醫生信唔信，冇一個信服。'], ['admits', 18, ['承認', '大聲宣傳', '否認'], 'in very small letters', '用好細嘅字寫，即係唔想講但要認。'], ['proved', 18, ['證實咗', '估計', '自己話'], 'study after study', '一個又一個研究，先用得 proved。']],
        q: [['個「專家」其實係乜人？', '演員', '醫生', '老闆', 1], ['飲咗之後減咗乜？', '水', '脂肪', '五公斤肉', 4], ['作者覺得邊樣好？', '行路', '纖體茶', '食藥', 7]] },
      { k: 'chart', t: '一星期返四日工', head: 'Is a four-day week a good idea?', unit: '%', pic: 'calendar', b: `
M Last year,|S 40 companies|V tried|O a four-day week|M with full pay.=舊年有 40 間公司試行一星期返四日工，人工照舊。
S We|V asked|O them|A about their sales|M after six months.=六個月之後，我哋問佢哋生意點。

# Sales went up|46=生意好咗：46%
# No change|43=冇變：43%
# Sales went down|11=生意差咗：11%

S *Supporters*|V say|N tired workers are slow workers.=支持嘅人話，攰嘅員工做嘢都慢。
S Staff|V took|O fewer sick days,|- and|S most of them|V slept|M better.=員工少咗請病假，大部分人都瞓得好咗。
M On the other hand,|S some managers|V are|C *doubtful*.=另一方面，有啲經理有懷疑。
S One of them|V asked|N who would look after sick people on Fridays.=其中一個問：星期五邊個照顧病人？

S The study|V was paid for|M by a group|D that wants shorter weeks,|- so|V read|O it|M *with a pinch of salt*.=研究係由想減工時嘅團體出錢，所以睇嗰陣要打個折扣。
M In our view,|S the idea|V is|C worth trying,|- but|S *one size does not fit all*.=我哋認為值得試，但係唔係間間公司都啱。`,
        w: [['Supporters', 15, ['贊成嘅人', '反對嘅人', '病人'], 'On the other hand', '後面「另一方面」先係懷疑嘅人，所以呢班係贊成。support（支持）＋ ers（人）。'], ['doubtful', 14, ['有懷疑', '好肯定', '好開心'], 'On the other hand', 'doubt（懷疑）＋ ful ＝有懷疑。'], ['with a pinch of salt', 17, ['唔好盡信', '加少少鹽', '大聲讀'], 'was paid for|a group that wants shorter weeks', '出錢嗰班人本身想要呢個結果，所以唔好盡信。'], ['one size does not fit all', 17, ['唔係個個都啱', '件衫太細', '個個都一樣'], 'worth trying, but', '好似衫咁，一個碼唔會個個啱著。']],
        q: [['幾多公司生意差咗？', '11%', '43%', '46%', 4], ['點解要小心睇呢個研究？', '出錢嘅人想減工時', '得六個月', '啲經理講大話', 9], ['作者最後點睇？', '值得試，但唔係間間啱', '完全反對', '間間都要做', 10]] }
    ]
  ];

  /* ───── 字庫：每站 4 組 ───── */
  const words = [
    [
      { n: '煮嘢食', w: ['egg|O|蛋|I ate an egg for breakfast.|我早餐食咗隻蛋。', 'tomato|O|番茄|Put a tomato in the soup.|放個番茄入湯。', 'salt|O|鹽|This soup needs more salt.|呢個湯要落多啲鹽。', 'burn|V|燒燶，燙親|Do not burn the fish.|唔好燒燶條魚。', 'beat|V|打（蛋），打贏|Beat two eggs in a cup.|喺杯度打兩隻蛋。', 'heat|V|整熱；熱力|Heat the milk first.|先將啲奶整熱。', 'fry|V|炒，煎|Fry the fish in oil.|用油煎條魚。', 'dish|S|一味餸，碟|This dish is very popular.|呢味餸好受歡迎。'] },
      { n: '砌嘢', w: ['side|O|邊，側|There is a door on this side.|呢邊有道門。', 'part|O|部分，零件|One part is missing.|少咗一件零件。', 'begin|V|開始|The class will begin at ten.|堂課十點開始。', 'lay|V|平放|Lay the book on the table.|將本書平放喺枱面。', 'hole|O|窿|There is a hole in my bag.|我個袋有個窿。', 'tight|C|緊|These shoes are too tight.|呢對鞋太緊。', 'shelf|O|層架|Put the books on the shelf.|將啲書放上層架。', 'piece|O|件，塊|I want a small piece of cake.|我想要一細件蛋糕。'] },
      { n: '洗衫', w: ['coin|O|硬幣|Put a coin in the machine.|放個硬幣入部機。', 'press|V|撳|Press the green button.|撳綠色個掣。', 'inside|A|入面|Your phone is inside the box.|你部電話喺盒入面。', 'warm|C|暖|The water is warm.|啲水係暖嘅。', 'dirty|C|污糟|My shoes are dirty.|我對鞋好污糟。', 'soap|O|肥皂|Wash your hands with soap.|用肥皂洗手。', 'shirt|O|恤衫|This shirt is too big.|呢件恤衫太大。', 'itself|M|佢自己|The door closed by itself.|道門自己閂咗。'] },
      { n: '去人屋企', w: ['enter|V|入去；輸入|Please enter by the side door.|請由側門入。', 'flower|O|花|I gave her a flower.|我送咗枝花俾佢。', 'corner|A|角落，街角|The bank is on the corner.|間銀行喺街角。', 'pull|V|拉|Pull the door, please.|請拉門。', 'ninth|D|第九|He lives on the ninth floor.|佢住九樓。', 'switch|O|電掣|Where is the light switch?|燈掣喺邊？', 'cup|O|杯|I would like a cup of tea.|我想要杯茶。', 'ice|O|冰|I want tea with no ice.|我想要杯走冰茶。'] }
    ],
    [
      { n: '月結單', w: ['statement|O|月結單|I read my bank statement.|我睇咗銀行月結單。', 'credit|O|信貸|Can I pay by credit card?|可唔可以用信用卡？', 'monthly|D|每月嘅|The monthly fee is $50.|月費係 $50。', 'total|S|總數|The total is $300.|總數係 $300。', 'due|C|到期|The bill is due today.|張單今日到期。', 'minimum|D|最低，最少|The minimum order is $100.|最少要買 $100。', 'carefully|M|小心咁|Please read it carefully.|請小心睇。', 'error|O|錯誤|There is an error in this bill.|張單有個錯。'] },
      { n: '銀行信', w: ['receive|V|收到|Did you receive my email?|你收唔收到我封 email？', 'result|O|結果|We will get the result soon.|我哋好快有結果。', 'fail|V|失敗，冇做到|He did not fail the test.|佢測驗冇肥佬。', 'score|O|分數|What was your score?|你幾多分？', 'low|C|低|The price is very low.|價錢好低。', 'offer|V|提供，提出|They offer free coffee.|佢哋提供免費咖啡。', 'support|V|支持，幫手|My family will support me.|我屋企人會支持我。', 'arrange|V|安排|I will arrange a meeting.|我會安排開會。'] },
      { n: '小心張卡', w: ['afternoon|M|下晝|I am free this afternoon.|我今日下晝得閒。', 'steal|V|偷|He tried to steal my bag.|佢想偷我個袋。', 'wallet|O|銀包|I left my wallet at home.|我漏咗銀包喺屋企。', 'post|V|寄；郵政|I will post the letter today.|我今日寄封信。', 'strange|C|奇怪|I heard a strange noise.|我聽到怪聲。', 'trust|V|信任|You can trust her.|你可以信佢。', 'account|O|戶口，帳戶|I want to open an account.|我想開個戶口。', 'urgent|C|緊急|This is an urgent message.|呢個短訊好緊急。'] },
      { n: '有改動', w: ['August|M|八月|We are going there in August.|我哋八月去。', 'rate|O|比率|The rate is only 2%.|息率得 2%。', 'increase|V|增加|They will increase the price.|佢哋會加價。', 'discount|O|折扣|Is there a discount today?|今日有冇折？', 'branch|O|分行，分店|Is there a branch near here?|附近有冇分行？', 'detail|O|細節|Tell me every detail.|每個細節都話我知。', 'limit|O|上限|There is a limit of two bags.|最多帶兩個袋。', 'withdraw|V|攞（錢）出嚟|I need to withdraw some cash.|我要攞啲現金。'] }
    ],
    [
      { n: '搵樓', w: ['rent|O|租金；租|The rent is too high.|租金太貴。', 'eighth|D|第八|My office is on the eighth floor.|我公司喺八樓。', 'street|A|街|This street is very busy.|呢條街好旺。', 'living room|A|客廳|The TV is in the living room.|電視喺客廳。', 'bright|C|光猛|The room is big and bright.|間房又大又光猛。', 'pet|O|寵物|Do you have a pet?|你有冇養寵物？', 'smoke|V|食煙；煙|You must not smoke here.|呢度唔准食煙。', 'September|M|九月|School starts in September.|學校九月開學。'] },
      { n: '租約', w: ['tenant|S|租客|The tenant pays every month.|租客每月俾租。', 'agreement|O|協議，合約|We signed the agreement.|我哋簽咗份合約。', 'repair|V|維修|He can repair the lift.|佢識整部𨋢。', 'responsible|C|要負責|Who is responsible for this?|呢件事邊個負責？', 'allow|V|准許|They do not allow dogs.|佢哋唔准養狗。', 'animal|O|動物|A cat is a small animal.|貓係細動物。', 'emergency|O|緊急情況|Call 999 in an emergency.|緊急情況打 999。', 'end|V|完，終止|The film will end at ten.|套戲十點完。'] },
      { n: '壞咗嘢', w: ['air conditioner|S|冷氣機|The air conditioner is broken.|冷氣機壞咗。', 'sofa|O|梳化|The cat is on the sofa.|隻貓喺梳化上面。', 'ceiling|A|天花板|There is water on the ceiling.|天花板有水。', 'fix|V|整返好|Can you fix my bike?|你可唔可以整返好我架單車？', 'sound|O|聲|What is that sound?|嗰啲係乜嘢聲？', 'mess|O|一團糟|My room is a mess.|我間房一團糟。', 'handle|O|手柄|The door handle is loose.|個門柄鬆咗。', 'myself|M|我自己|I made this cake myself.|呢個蛋糕我自己整嘅。'] },
      { n: '鄰居', w: ['neighbour|S|鄰居|My neighbour is very kind.|我鄰居好好人。', 'daughter|O|女（囡囡）|Her daughter is ten.|佢個女十歲。', 'exam|O|考試|I have an exam tomorrow.|我聽日考試。', 'pair|O|一對|I bought a pair of shoes.|我買咗對鞋。', 'different|C|唔同|We have different jobs.|我哋做唔同嘅工。', 'husband|O|老公|Her husband is a driver.|佢老公係司機。', 'cake|O|蛋糕|She made a cake for me.|佢整咗個蛋糕俾我。', 'knock|V|敲門|Please knock before you come in.|入嚟之前請敲門。'] }
    ],
    [
      { n: '更新', w: ['update|V|更新|You need to update the app.|你要更新個 app。', 'version|O|版本|This is the new version.|呢個係新版本。', 'battery|O|電池|My battery is almost empty.|我部機差唔多冇電。', 'charger|O|叉電器|Can I use your charger?|可唔可以借你個叉電器？', 'connect|V|連接|I cannot connect to the wifi.|我連唔到 wifi。', 'screen|O|螢幕|The screen is broken.|個芒爛咗。', 'during|M|喺…期間|Do not talk during the film.|睇戲期間唔好傾偈。', 'design|O|設計|I like the new design.|我鍾意個新設計。'] },
      { n: '私隱', w: ['site|O|網站；地點|This site is not safe.|呢個網站唔安全。', 'follow|V|跟住|Please follow me.|請跟我嚟。', 'agree|V|同意|I agree with you.|我同意你。', 'remember|V|記得|I cannot remember his name.|我唔記得佢個名。', 'privacy|O|私隱|I need some privacy.|我需要少少私隱。', 'data|O|數據，資料|This app uses a lot of data.|呢個 app 好食數據。', 'accept|V|接受|We do not accept cards.|我哋唔收卡。', 'partner|S|夥伴，伴侶|My partner lives in Osaka.|我另一半住喺大阪。'] },
      { n: '密碼', w: ['password|O|密碼|Never share your password.|千祈唔好話人知密碼。', 'type|V|打字；種類|Type your name here.|喺度打你個名。', 'create|V|建立，整|I want to create an account.|我想開個帳戶。', 'birthday|O|生日|My birthday is in May.|我五月生日。', 'guess|V|估|Can you guess my age?|你估唔估到我幾歲？', 'somewhere|A|某個地方|I put it somewhere safe.|我放咗喺安全嘅地方。', 'device|O|裝置，機|Turn off your device.|請熄機。', 'log in|V|登入|I cannot log in today.|我今日登入唔到。'] },
      { n: '教人用電腦', w: ['black|C|黑色|I have a black cat.|我有隻黑貓。', 'win|V|贏|I hope we win.|希望我哋贏。', 'prize|O|獎|He won first prize.|佢攞咗第一名。', 'visitor|S|訪客|The visitor sat on the sofa.|個訪客坐喺梳化。', 'cable|O|電線|This cable is too short.|呢條線太短。', 'million|D|一百萬|He has a million dollars.|佢有一百萬。', 'mum|S|媽媽|My mum is a teacher.|我媽媽係老師。', 'touch|V|掂|Do not touch the plate.|唔好掂隻碟。'] }
    ],
    [
      { n: '好消息', w: ['mother|S|媽媽|My mother likes tea.|我媽媽鍾意飲茶。', 'baby|S|BB|The baby is asleep.|BB 瞓著咗。', 'world|A|世界|She has been around the world.|佢環遊過世界。', 'tiny|C|好細|The room is tiny.|間房好細。', 'excited|C|興奮|I am excited about the trip.|去旅行令我好興奮。', 'cry|V|喊|Please do not cry.|唔好喊啦。', 'love|V|愛，好鍾意|I love this song.|我好鍾意呢首歌。', 'news|O|消息，新聞|I have some good news.|我有好消息。'] },
      { n: '老實講', w: ['father|S|爸爸|My father is a taxi driver.|我爸爸揸的士。', 'true|C|真|Is this story true?|呢個故事係咪真？', 'promise|V|應承|I promise to call you.|我應承會打俾你。', 'heart|O|心|He has a good heart.|佢個心地好好。', 'brave|C|勇敢|You are very brave.|你好勇敢。', 'lonely|C|寂寞|She felt lonely in the city.|佢喺城市覺得寂寞。', 'proud|C|自豪|I am proud of you.|我為你自豪。', 'honest|C|老實|Thank you for being honest.|多謝你咁老實。'] },
      { n: '安慰人', w: ['sad|C|傷心|The film was very sad.|套戲好慘。', 'sweet|O|糖；甜|He gave me a sweet.|佢俾咗粒糖我。', 'thought|O|諗法；心意|That is a kind thought.|好有心。', 'care|V|在乎，照顧|I care about my family.|我好緊張屋企人。', 'memory|O|回憶，記性|It is a happy memory.|係個開心嘅回憶。', 'hug|O|攬|Give your mum a hug.|攬吓你媽媽。', 'alone|M|自己一個|She lives alone.|佢自己一個住。', 'forever|M|永遠|Nothing lasts forever.|冇嘢係永遠嘅。'] },
      { n: '同朋友傾', w: ['borrow|V|借入|Can I borrow your pen?|可唔可以借你支筆？', 'lend|V|借出|Can you lend me $50?|可唔可以借我五十蚊？', 'friend|O|朋友|He is my best friend.|佢係我最好嘅朋友。', 'often|M|成日，經常|I often eat here.|我成日喺度食。', 'moment|O|一刻，一陣|Please wait a moment.|請等一等。', 'feeling|O|感覺|I have a bad feeling.|我有唔好嘅預感。', 'polite|C|有禮貌|The staff were polite.|職員好有禮貌。', 'excuse|O|藉口|That is not a good excuse.|呢個藉口唔好。'] }
    ],
    [
      { n: '睇圖表', w: ['chart|O|圖表|Look at this chart.|睇吓呢個圖表。', 'whole|D|成個，全部|I ate the whole cake.|我食晒成個蛋糕。', 'average|D|平均|The average age is 40.|平均年齡係 40。', 'compare|V|比較|Compare the two prices.|比較吓兩個價錢。', 'fact|O|事實|This is a fact.|呢個係事實。', 'proof|O|證據|Do you have any proof?|你有冇證據？', 'seem|V|好似，似乎|They seem very happy.|佢哋似乎好開心。', 'common|C|常見|It is a common problem.|呢個問題好常見。'] },
      { n: '兩邊講', w: ['reader|S|讀者|One reader wrote to us.|有個讀者寫信嚟。', 'opinion|O|意見|What is your opinion?|你有乜意見？', 'although|M|雖然|I went out although it was wet.|雖然落雨，我都出咗街。', 'count|V|數|Count the money again.|再數吓啲錢。', 'discuss|V|討論|We need to discuss this.|我哋要討論吓呢件事。', 'modern|C|現代|This is a modern city.|呢個係現代城市。', 'traditional|C|傳統|I like traditional food.|我鍾意傳統食物。', 'shake|V|震；搖|My hands shake when I am cold.|我一凍就手震。'] },
      { n: '科學', w: ['song|O|歌|I like this song.|我鍾意呢首歌。', 'scientist|S|科學家|She is a scientist.|佢係科學家。', 'stick|V|黐住|Stick the stamp here.|郵票黐喺度。', 'repeat|V|重複|Please repeat your name.|請再講一次你個名。', 'exactly|M|正正，確實|It cost exactly $100.|啱啱好一百蚊。', 'likely|C|好可能|It is likely to rain.|好可能會落雨。', 'head|A|頭|My head hurts.|我頭痛。', 'beginning|O|開頭|I missed the beginning.|我睇唔到開頭。'] },
      { n: '廣告', w: ['expert|S|專家|Ask an expert first.|先問吓專家。', 'actor|S|演員|He is a famous actor.|佢係出名嘅演員。', 'actually|M|其實|I actually like it.|其實我幾鍾意。', 'fat|O|脂肪；肥|This milk has no fat.|呢隻奶冇脂肪。', 'kilo|O|公斤|I need a kilo of rice.|我要一公斤米。', 'toilet|A|廁所|Where is the toilet?|廁所喺邊？', 'dangerous|C|危險|This road is dangerous.|呢條路好危險。', 'none|O|一個都冇|None of us can drive.|我哋冇人識揸車。'] }
    ]
  ];

  R.stations.push(...stations);R.tricks.push(...tricks);R.texts.push(...texts);R.words.push(...words);
})(window.ENG_ROUTE);
