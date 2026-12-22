/* ENG Studio 第五程教材：第 25–30 站、估字第 25–30 招、閱讀 30 篇、字庫 24 組（單字同片語）、長文搵位 6 篇、兩份對住睇 6 套
   格式同 route.js 一樣（句型 29–34 喺 data.js）。全部原創；人名、公司、學校都係虛構。第 30 站有幾篇係用自己文字重新講公有領域嘅舊故事，文件上面有寫明出處。
   文件多咗十款：chat 群組（who 四個人名，A>–D> 係邊個講，me 係自己；heads 每段時間）、thread 來回電郵（heads [名, 時間]，一段一封）、
   cv 履歷同 form 表格（heads 每段標題；# 格名|內容=中文）、faq 問答（A> 問 B> 答）、forum 討論區（heads [名, 時間, 票數]）、
   info 資訊圖（# 大字|細字=中文）、speech 演講、tale 舊故事、poem 詩
   longs 長文搵位：tip [速讀法, 解釋]、s [[小標題, 中文, 一行一句 英文=中文]×5]、
     q ['sec', 問題, 第幾段]｜['head', 第幾段, [啱, 錯, 錯]]｜['line', 問題, 第幾段, 第幾句, 解釋]｜['sum', 問題, 啱, 錯, 錯]
   duos 兩份對住睇：d [文件, 文件]（同閱讀一樣，但冇 w、q）、
     q [[問題, 啱, 錯, 錯, 第一份證據行, 第二份證據行]×3]、gap [問題, 第一份邊行, 第二份邊行, 解釋]
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序 */
(R => {
  const stations = [
    { n: '群組', can: '幾個人一齊傾、email 來來回回，都跟得到最後點決定。', st: [29], art: 's25',
      more: ['邊個應承咗做乜', '短短一句答覆係咩意思', '夾錢、改期、取消點講'] },
    { n: '求職', can: '請人廣告、履歷、聘書睇得明，見工答得出。', st: [30], art: 's26',
      more: ['邊樣係必須、邊樣係加分', '客氣咁問問題', '聘書入面嘅人工、試用期、假期'] },
    { n: '申請', can: '表格、保險、會籍條款，邊度有伏一眼見到。', st: [31], art: 's27',
      more: ['每一格填乜', '乜嘢賠、乜嘢唔賠', '兩個「唔」撞埋係乜意思'] },
    { n: '地球', can: '天災警告、環保、動物長文，讀到尾都唔會迷路。', st: [32], art: 's28',
      more: ['水浸警告叫你做乜', '長句入面邊截可以跳過', '兩百幾字嘅文章搵到重點'] },
    { n: '科技', can: 'AI、私隱、討論區，睇得出邊個讚邊個彈、信唔信得過。', st: [33], art: 's29',
      more: ['用家評語係真心定賣廣告', '資料外洩通知要做乜', '分得出人聲同機器聲嘅騙案'] },
    { n: '名作', can: '故事、詩、演講都讀得落，讀得出感情。', st: [34], art: 's30',
      more: ['寓言、短篇故事', '演講點樣打動人', '同一件事，兩個人兩種講法'] }
  ];

  /* ───── 估字第 25–30 招 ───── */
  const tricks = [
    { n: '細字指路', idea: 'up、down、out、off 呢啲細字好似箭咀：up 向上／做到盡，down 向下／減少，out 向外／冇咗，off 離開／停。睇箭咀指邊，成嚿就估到。',
      ex: ['The noise *died down*, and the baby slept.', 'down 向下：嘈聲細返，BB 先瞓得著。', 'the baby slept'],
      l: [
        { n: 'up 同 down', s: [
          ['Prices *shot up* from $10 to $18 in a week.', '一個星期，價錢由 $10 急升到 $18。', ['急升', '急跌', '冇變'], 'from $10 to $18', 'up 向上，數字又大咗：急升。'],
          ['Please *drink up*. The cafe is closing now.', '請飲晒佢，cafe 要閂門喇。', ['飲晒', '再叫一杯', '慢慢飲'], 'The cafe is closing', 'up 有「做到盡」嘅意思：飲晒。'],
          ['We *cut down* on sweets, so I lost two kilos.', '我哋食少咗糖，所以我輕咗兩公斤。', ['減少咗', '食多咗', '切開咗'], 'I lost two kilos', 'down 向下：食少咗，人就輕咗。'],
          ['The old factory was *torn down* to make room for a park.', '舊工廠拆咗，騰空個位起公園。', ['拆咗', '起高咗', '租咗出去'], 'to make room for a park', 'down 向下：成座冚落嚟，即係拆。'],
          ['*Speak up*! Nobody at the back can hear you.', '大聲啲！後面冇人聽到你講乜。', ['大聲啲', '企起身', '收聲'], 'can hear you', 'up 向上：將把聲推高，即係大聲啲。'],
          ['The wind *calmed down*, and the boats went out again.', '風細返，啲船又出海喇。', ['靜返落嚟', '大咗', '轉咗方向'], 'the boats went out again', 'down 向下：風力落返嚟。']
        ] },
        { n: 'out、off、over、on', s: [
          ['The candle *went out*, and the room was dark.', '蠟燭熄咗，間房黑晒。', ['熄咗', '著咗', '出咗街'], 'the room was dark', 'out ＝冇咗：啲火冇咗，即係熄。'],
          ['We *called off* the picnic because of the storm.', '因為有風暴，我哋取消咗野餐。', ['取消咗', '打咗電話', '開始咗'], 'because of the storm', 'off ＝停、離開：成件事取消。'],
          ['The pain slowly *wore off*, and I could walk again.', '啲痛慢慢冇咗，我又行得返。', ['慢慢冇咗', '愈嚟愈痛', '著上身'], 'I could walk again', 'off ＝離開：痛慢慢走咗。'],
          ['Could you *hand out* these papers to the class?', '可唔可以將呢啲紙派俾全班？', ['派', '收返', '掉走'], 'to the class', 'out 向外：一張張俾出去，即係派。'],
          ['*Think it over* and tell me tomorrow.', '慢慢諗清楚，聽日先答我。', ['諗清楚', '唔好再諗', '諗完就走'], 'tell me tomorrow', 'over ＝由頭到尾一次：諗清楚。'],
          ['The meeting *dragged on* until nine at night.', '個會一路拖到夜晚九點。', ['拖咗好耐', '好快完', '取消咗'], 'until nine at night', 'on ＝繼續：一路拖落去。']
        ] }
      ] },
    { n: '字有朋友', idea: '英文字有固定嘅朋友，成日一齊出現。識得後面嗰個，就估到前面嗰個做緊乜。',
      ex: ['He *committed* three crimes last year.', '後面係 crimes（罪案）。同罪案做朋友嘅動詞，就係「犯」。', 'three crimes'],
      l: [
        { n: '對住樣嘢做乜', s: [
          ['The company will *conduct* interviews next Monday.', '公司下星期一會進行面試。', ['進行', '忘記', '唱'], 'interviews', '公司對「面試」做乜？舉行、進行。'],
          ['Are you ready to *place* an order, sir?', '先生，準備好落單未？', ['落（單）', '食', '搵地方'], 'an order', 'order（訂單）嘅朋友：place ＝落單。'],
          ['She *smashed* the world record by two seconds.', '佢快咗兩秒，打破咗世界紀錄。', ['打破', '抄低', '買咗'], 'the world record', '同 record（紀錄）做朋友：打破。'],
          ['He *cast* his vote at nine and went to work.', '佢九點投咗票就返工。', ['投咗（票）', '執到', '賣咗'], 'his vote', '同 vote（票）做朋友：投。'],
          ['They hope to *launch* the new phone in May.', '佢哋希望五月推出新電話。', ['推出', '整爛', '借'], 'the new phone in May', '公司對新產品做嘅事：推出。'],
          ['The city must *tackle* the problem of noise.', '個城市一定要處理噪音問題。', ['處理', '製造', '影相'], 'the problem', '同 problem 做朋友：處理、解決。']
        ] },
        { n: '點樣嘅嘢', s: [
          ['After *torrential* rain, the streets were under water.', '落完傾盆大雨，條條街都浸晒。', ['好大嘅（雨）', '好細嘅（雨）', '暖嘅'], 'rain|under water', '同雨做朋友，條街又浸晒：好大雨。'],
          ['He is a *heavy* smoker: forty cigarettes a day.', '佢食煙好犀利，一日四十支。', ['食得好多', '好肥', '好攰'], 'smoker|forty cigarettes a day', '同 smoker 一齊，heavy 唔係重，係食得多。'],
          ['I need a cup of *strong* coffee to wake up.', '我要杯濃咖啡先醒到。', ['濃', '大力', '凍'], 'coffee', '同咖啡做朋友，strong 係濃。'],
          ['She has a *firm* handshake and a big smile.', '佢握手好有力，笑得好開心。', ['有力', '好凍', '好遲'], 'handshake', '同「握手」做朋友：有力。'],
          ['After a *bitter* argument, they did not speak for years.', '嗌完一場好激烈嘅交，佢哋好多年冇講嘢。', ['好激烈', '好甜', '好短'], 'argument|did not speak for years', '嗌完好多年唔講嘢：嗌得好激烈。'],
          ['This is a *golden* opportunity. Do not miss it!', '呢個係黃金機會，唔好走雞！', ['非常好', '好舊', '好重'], 'opportunity|Do not miss it', '同「機會」做朋友：難得嘅好機會。']
        ] }
      ] },
    { n: '負負得正', idea: '一句有兩個「唔」，就變返「要」。not unusual ＝幾常見；not … unless ＝一定要有先得。條款最鍾意咁寫，慢慢拆開就唔會睇反。',
      ex: ['Power cuts are *not uncommon* here, so keep a torch.', 'not ＋ un（唔）＋ common（常見）＝幾常見，所以要備電筒。', 'keep a torch'],
      l: [
        { n: 'not 撞 un', s: [
          ['It is *not unusual* to wait two hours, so bring a book.', '等兩個鐘都幾常見，所以帶本書啦。', ['幾常見', '好少有', '好舒服'], 'bring a book', 'not ＋ un（唔）＋ usual（平常）＝平常事。'],
          ['The question was *not unfair*. We had learned it in class.', '條題目都算公平，我哋堂上學過。', ['公平', '唔公平', '太難'], 'We had learned it', '兩個「唔」抵銷：公平。'],
          ['He *never fails* to call his mother on Sunday.', '佢逢星期日一定會打俾阿媽。', ['次次都做到', '從來唔做', '間中先做'], 'on Sunday', 'never（從不）＋ fail（做唔到）＝次次都做到。'],
          ['It is *not impossible* to finish today, but we must start now.', '今日做得完，但要即刻開始。', ['做得到', '做唔到', '好容易'], 'we must start now', 'not ＋ im（唔）＋ possible ＝做得到，不過要快。'],
          ['There is *no doubt* that she is the best player.', '佢肯定係最叻嘅球員。', ['肯定', '有懷疑', '冇人知'], 'the best player', 'no ＋ doubt（懷疑）＝冇懷疑，即係肯定。'],
          ['You *cannot miss* the hotel. It is the only red building.', '你一定見到間酒店，得佢一座係紅色。', ['一定見到', '實搵唔到', '唔准去'], 'the only red building', 'cannot ＋ miss（睇漏）＝冇可能睇漏。']
        ] },
        { n: '有條件先得', s: [
          ['We do *not pay unless* you show a receipt.', '冇收據，我哋唔會賠。', ['有收據先賠', '冇收據都賠', '點都唔賠'], 'show a receipt', 'not … unless ＝一定要有嗰樣先得。'],
          ['Do *not sign until* you have read every page.', '讀晒每一頁先好簽。', ['讀晒先簽', '簽咗先讀', '唔准簽'], 'read every page', 'not … until ＝等做完嗰樣先做。'],
          ['You may *not enter without* a staff card.', '冇職員證唔可以入去。', ['有證先入得', '邊個都入得', '冇證都入得'], 'a staff card', 'not … without ＝冇嗰樣就唔得。'],
          ['Do *not hesitate* to call us if you have a question.', '有問題就即管打嚟。', ['即管去做', '千祈唔好做', '等一陣先'], 'if you have a question', 'hesitate（猶豫）＋ not ＝唔使猶豫，即管打。'],
          ['*Few people fail* to notice the tallest man in the room.', '全房最高嗰個，差不多人人都見到。', ['差不多人人都', '差不多冇人', '一半人'], 'the tallest man', 'few（好少）＋ fail（做唔到）＝差不多個個做到。'],
          ['The fee *cannot be avoided*, so please bring cash.', '呢筆費用一定要俾，請帶現金。', ['一定要俾', '可以唔俾', '已經俾咗'], 'please bring cash', 'cannot ＋ avoid（避開）＝避唔到，一定要俾。']
        ] }
      ] },
    { n: '睇比喻', idea: 'as … as 同 like 係「好似」。睇佢同乜嘢比，就估到係點樣。',
      ex: ['My bag was as *hefty* as a box of stones.', '同一箱石頭比，講嘅就係重。', 'a box of stones'],
      l: [
        { n: 'as … as', s: [
          ['The water was as *transparent* as glass.', '啲水同玻璃一樣透明。', ['透明', '好熱', '好貴'], 'as glass', '同玻璃比：睇得穿，透明。'],
          ['The old towel was as *coarse* as sand.', '條舊毛巾粗到好似沙咁。', ['粗糙', '柔軟', '好香'], 'as sand', '同沙比，摸落就係粗。'],
          ['He is as *stubborn* as a stone wall. Nobody can move him.', '佢固執到好似石牆，冇人郁得佢。', ['固執', '大方', '高大'], 'a stone wall|Nobody can move him', '同石牆比，推極都唔郁：固執。'],
          ['The road was as *slick* as ice, and two cars crashed.', '條路跣到好似冰咁，兩架車撞咗。', ['好跣', '好闊', '好靜'], 'as ice|two cars crashed', '同冰比，仲撞車：好跣。'],
          ['The baby bird was as *fragile* as an egg.', '隻雀仔 BB 脆弱到好似隻蛋。', ['好易整爛', '好圓', '好惡'], 'as an egg', '同蛋比：一唔小心就爛。'],
          ['The town was as *deserted* as a school in August.', '個鎮冷清到好似八月嘅學校。', ['冇乜人', '好多人', '好熱鬧'], 'a school in August', '八月放暑假，學校冇人。']
        ] },
        { n: 'like 同 as if', s: [
          ['He *gobbled* his lunch like a hungry dog.', '佢好似隻餓狗咁，幾啖食晒個午餐。', ['好急咁食晒', '慢慢食', '掉咗'], 'like a hungry dog', '同餓狗比：食得好急。'],
          ['The news *swept* through the office like fire.', '個消息好似火燒咁傳遍公司。', ['好快傳開', '冇人理', '停咗'], 'like fire', '同火比：一下就傳開。'],
          ['She *glided* across the ice like a bird in the sky.', '佢喺冰上面滑過，好似隻雀喺天空飛。', ['順滑咁滑過', '跌咗一交', '大力踩'], 'like a bird in the sky', '同天上面隻雀比：又順又輕。'],
          ['We were *crammed* into the bus like fish in a can.', '我哋塞喺架巴士，好似罐頭魚咁。', ['塞到好逼', '坐得好舒服', '趕咗落車'], 'like fish in a can', '同罐頭魚比：逼到郁唔到。'],
          ['He was *stunned* and looked at me as if I were a ghost.', '佢呆晒咁望住我，好似見到鬼。', ['嚇到呆咗', '好悶', '好肚餓'], 'as if I were a ghost', '好似見鬼咁望：嚇呆咗。'],
          ['The old engine *roared* like a lion.', '部舊引擎好似獅子咁吼。', ['大聲咁吼', '靜咗', '熄咗'], 'like a lion', '同獅子比：大聲吼。']
        ] }
      ] },
    { n: '讚定彈', idea: '唔知準確意思都唔緊要，先分好定壞。隔籬啲字讚緊，佢多數係讚；隔籬彈緊，佢多數係彈。',
      ex: ['The app is slow, ugly and *clunky*.', '慢、醜，跟住嗰個一定都唔係好嘢：難用。', 'slow, ugly'],
      l: [
        { n: '先分好壞', two: 1, s: [
          ['It has a *superb* screen and a battery that lasts two days.', '個芒好正，電又用得到兩日。', ['讚', '彈'], 'lasts two days', '電用得耐係好事，同佢排埋一齊都係讚。'],
          ['The *flimsy* handle broke on the first day.', '個手柄好化學，第一日就斷。', ['彈', '讚'], 'broke on the first day', '第一日就斷，一定係彈。'],
          ['Their *shoddy* work cost us a new kitchen floor.', '佢哋手工差，累我哋要換過廚房地板。', ['彈', '讚'], 'cost us a new kitchen floor', '累到要換地板：彈。'],
          ['She gave a *flawless* performance, and the crowd stood up.', '佢表演得完美，全場企起身拍手。', ['讚', '彈'], 'the crowd stood up', '全場企起身，梗係讚。'],
          ['Thanks to this *nifty* tool, I finished in ten minutes.', '好在有呢件好用嘅工具，我十分鐘就搞掂。', ['讚', '彈'], 'Thanks to|finished in ten minutes', '多得佢先快手搞掂：讚。'],
          ['What a *dreadful* update! Now nothing works.', '呢個更新差到極，而家乜都用唔到。', ['彈', '讚'], 'nothing works', '乜都用唔到：彈。']
        ] },
        { n: '好在邊、差在邊', s: [
          ['The new staff are *incompetent*. They lost my order twice.', '新職員冇能力，兩次整唔見我張單。', ['冇能力', '好勤力', '好後生'], 'lost my order twice', '兩次都整唔見：做嘢唔掂。'],
          ['Its *sleek* design won a prize.', '佢流線型嘅設計攞咗獎。', ['型格', '笨重', '嘈'], 'design won a prize', '設計攞獎，一定係讚：型格。'],
          ['The help page is *baffling*, and I gave up.', '個說明頁睇到我一頭霧水，我放棄咗。', ['令人一頭霧水', '好清楚', '好好笑'], 'I gave up', '睇到放棄：即係睇唔明。'],
          ['Support was *prompt*. They answered within one minute.', '客服好快手，一分鐘內就答。', ['好快手', '好慢', '好惡'], 'within one minute', '一分鐘就答：快手。'],
          ['The robot is *clumsy*. It knocks over every cup.', '個機械人笨手笨腳，每隻杯都撞低。', ['笨手笨腳', '好靈活', '好慳電'], 'knocks over every cup', '隻隻杯都撞低：笨手笨腳。'],
          ['It is a *dependable* car: ten years and not one problem.', '呢架車信得過，十年都冇出過事。', ['信得過', '成日壞', '好細架'], 'not one problem', '十年冇出事：信得過。']
        ] }
      ] },
    { n: '代返入去', idea: '估完未算完。將你估嘅意思放返入句，由頭讀多次：前後都通，先算估中。',
      ex: ['He had not eaten for two days. He was *famished*.', '代「肚餓」入去，通。代「眼瞓」入去，同前面唔夾。', 'had not eaten'],
      l: [
        { n: '一句驗', s: [
          ['The old man *strolled* home in the sun with a smile.', '老人家曬住太陽，笑住慢慢行返屋企。', ['慢慢行', '狂奔', '搭車'], 'The old man|with a smile', '代「狂奔」唔似。代「慢慢行」，曬太陽、微笑都夾。'],
          ['The king was cruel, and the people *loathed* him.', '個國王好殘忍，人民好憎佢。', ['憎', '鍾意', '唔識'], 'cruel', '國王殘忍，代「鍾意」唔通，代「憎」先通。'],
          ['She was too *frugal* to buy a new coat, though she was rich.', '佢雖然有錢，但慳到唔捨得買新褸。', ['慳', '窮', '高'], 'though she was rich', '代「窮」：但佢有錢，唔通。代「慳」就通。'],
          ['The door was locked, so the thief *crept* in through the window.', '道門鎖咗，個賊就由窗口靜靜哋摸入去。', ['靜靜摸入', '大聲衝入', '飛入'], 'the thief', '做賊驚人聽到。代「靜靜摸入」先通。'],
          ['He spoke so *faintly* that we all moved closer.', '佢講得好細聲，我哋個個要行埋啲。', ['好細聲', '好大聲', '好快'], 'we all moved closer', '要行埋啲先聽到：細聲。'],
          ['Winter was near, so the ants *hoarded* food.', '冬天就到，所以啲蟻儲起好多食物。', ['儲起好多', '食晒', '掉咗'], 'Winter was near', '冬天冇嘢食，代「儲起」先通。']
        ] },
        { n: '兩句驗', s: [
          ['The letter fell from her hand. Her *grief* was too deep for words.', '封信由佢手中跌落，佢傷心到講唔出聲。', ['悲痛', '開心', '肚餓'], 'fell from her hand|too deep for words', '兩句都係受咗打擊。代「悲痛」前後都通。'],
          ['The gift was cheap, but she *cherished* it all her life.', '份禮物好平，但佢珍惜咗一世。', ['好珍惜', '好快掉咗', '賣咗'], 'but|all her life', 'but 轉彎，又係一世：代「珍惜」就通。'],
          ['He *vowed* to come back. Ten years later, he kept his word.', '佢發誓會返嚟。十年後佢守咗承諾。', ['發誓', '唔記得', '拒絕'], 'kept his word', '後面話守承諾，前面就係許下承諾。'],
          ['The bird sang all day. At *dusk*, it went to sleep.', '隻雀唱足成日，黃昏先瞓。', ['黃昏', '朝早', '中午'], 'all day|went to sleep', '唱完成日先瞓：代「黃昏」就通。'],
          ['Everyone laughed at his idea. Only his sister did not *mock* him.', '個個都笑佢個諗法，得佢家姐冇取笑佢。', ['取笑', '幫', '認得'], 'laughed at his idea', '個個笑佢，「只有家姐冇」：代「取笑」先通。'],
          ['She had lost everything, yet she was *content*. "I have my garden," she said.', '佢乜都冇晒，但好滿足。「我有個花園，」佢話。', ['心滿意足', '好嬲', '內容'], 'yet|I have my garden', 'content 平時係「內容」。代「心滿意足」先通。']
        ] }
      ] }
  ];


  /* ───── 閱讀：每站 5 篇（第 5 篇過關） ───── */
  const texts = [
    /* 25 群組 */
    [
      { k: 'chat', t: '燒烤約會', from: 'Beach Barbecue', who: ['Mei', 'Ken', 'Joyce', 'You'], me: 'D', heads: ['Wednesday 20:14', 'Friday 18:40'], pic: 'fire people', b: `
A>S Who|V is|C free|M for a barbecue on Saturday?=星期六邊個得閒燒烤？
B>- *Count me in*!|S I|V can bring|O the meat.=預埋我！我可以帶肉。
C>S It|V depends.|S My son|V has|O a cold.=睇情況，我個仔傷風。
D>S I|V am|C free,|- but|S I|V may *show up*|M a bit late.=我得閒，但可能遲少少到。
A>- No problem.|V Shall|S we|V meet|A at the pier|M at four?=冇問題，四點喺碼頭等好唔好？
B>- Fine by me.|- What if|S it|V rains?=我冇問題。落雨點算？
A>- Then|S we|V will *call it off*|- and|V eat|A at my place.=咁就取消，嚟我屋企食。

C>- Good news!|S He|V is|C much better.|S We|V are both coming.=好消息！佢好返好多，我哋兩個都嚟。
D>- Great.|V Don't bring|O drinks.|S I|V have got|O plenty.=好嘢。唔使帶飲品，我有好多。
A>V Can|S somebody|V *sort out*|O the plates and cups?=邊個可以搞掂啲碟同杯？
B>- On it!=我搞！`,
        w: [['Count me in', 7, ['預埋我', '幫我數', '唔好預我'], 'I can bring the meat', '佢跟住話帶肉，即係會嚟。三個細字成嚿睇：預埋我。'], ['show up', 25, ['出現，嚟到', '舉高手', '打電話'], 'a bit late', 'up ＝出現喺眼前。遲少少「出現」，即係遲到。'], ['call it off', 25, ['取消', '打電話', '大聲叫'], 'it rains|eat at my place', '落雨就改喺屋企食，原本嗰個停咗。off ＝停。'], ['sort out', 25, ['搞掂', '掉走', '食晒'], 'the plates and cups', '燒烤要有碟同杯，要有人負責搞掂。']],
        q: [['佢哋傾緊乜？', '星期六燒烤', '星期六考試', '搬新屋', 0], ['落雨會點？', '去 Mei 屋企食', '照去沙灘', '改星期日', 6], ['邊個負責啲碟同杯？', 'Ken', 'Joyce', '冇人', 10]] },
      { k: 'thread', t: '團隊午餐', sub: 'Team lunch: we need a bigger place', heads: [['Grace Ho', 'Mon 09:10'], ['Tom Lee', 'Mon 09:42'], ['Grace Ho', 'Mon 10:05']], pic: 'bowl', b: `
- Hi both,=你哋好：
S Twelve people|V have *signed up* for|O the team lunch on Thursday,|- but|S Blue Door|V only has|O room for eight.=有十二個人報名星期四嘅團隊午餐，但 Blue Door 得八個位。
V Can|S either of you|V think of|O somewhere bigger?=你哋邊個諗到大啲嘅地方？

- Hi Grace,=Grace：
S The noodle place by the bank|V *seats*|O twenty.=銀行隔籬間麵舖坐得落二十人。
S Its set lunch|V is|C $65.|S It|V does not take|O cards,|- so|S everyone|V would need|O cash.=套餐 $65。佢唔收卡，所以個個都要帶現金。
S I|V am happy to *ring them up*|M if Sam agrees.=如果 Sam 同意，我可以打去問。

- Thanks, Tom.|S Sam|V is|C off sick today,|- so|V let's not wait for|O him.=多謝 Tom。Sam 今日病假，所以唔等佢喇。
V *Go ahead* and book|O it|M for 12:30.=你即管去訂，十二點半。
S I|V will let|O everyone|V know|- and|V ask|O them|V to pay|O you|M *in advance*.=我會通知大家，叫佢哋預先俾錢你。`,
        w: [['signed up', 7, ['報咗名', '簽錯名', '上咗樓'], 'room for eight', '十二個人，得八個位：講緊幾多人報名。'], ['seats', 8, ['坐得落', '一張張凳', '賣'], 'twenty', 'seat 平時係「凳」。後面跟人數，就係坐得落幾多人。'], ['ring them up', 25, ['打電話俾佢哋', '叫醒佢哋', '買戒指'], 'if Sam agrees|book it', '要訂位，梗係打電話。ring ＝電話響。'], ['Go ahead', 25, ['即管去做', '行前面', '等陣先'], "let's not wait", '唔等 Sam 喇，叫佢即管做。'], ['in advance', 22, ['預先', '之後', '分期'], 'everyone would need cash', '間舖要現金，所以之前收定錢。']],
        q: [['佢哋最後決定點？', '去麵舖食，十二點半', '去 Blue Door', '取消午餐', 8], ['點解唔去 Blue Door？', '唔夠位', '太貴', '佢哋休息', 1], ['大家要俾錢邊個？', 'Tom', 'Grace', 'Sam', 9]] },
      { k: 'talk', t: '包裹去咗邊', who: '職員', av: 'staff', pic: 'box question', b: `
A>- Hello, this is Amy.|V How can|S I|V help?=你好，我係 Amy。有乜可以幫到你？
B>S My parcel|V has not *turned up*.|S The website|V says|N it came on Monday.=我個包裹仲未到。網站話星期一已經到咗。
A>S I|V am|C sorry about that.|V Could|S you|V give|I me|O your order number?=唔好意思。可唔可以俾訂單編號我？
B>- Sure.|S It|V is|C 40718.=好，40718。
A>- Thanks.|V Please *hang on*|M while I check.=多謝，請等等，我查吓。
A>S The driver|V *dropped it off*|A at flat 8B,|- not|A 8D.=司機放咗喺 8B，唔係 8D。
B>- That explains it.|V Can|S he|V bring|O it|A to my door?=唔怪得。佢可唔可以送返嚟我門口？
A>- Of course.|S He|V will be|A there|M by six tonight.=可以，佢今晚六點前到。
A>M *As an apology*,|S we|V will take|O $30|A off your next order.=為咗表示歉意，你下次落單減 $30。
B>- That's kind.|- Thanks for *sorting it out*.=有心。多謝你幫我搞掂。`,
        w: [['turned up', 25, ['出現，到咗', '調大聲', '反轉咗'], 'has not|it came on Monday', '網站話到咗，佢話未：講緊到未到。'], ['hang on', 7, ['等一等', '掛起佢', '收線'], 'while I check', '佢去查嗰陣，你要做乜？等。'], ['dropped it off', 25, ['放低咗', '跌爛咗', '拎走咗'], 'at flat 8B', '司機將包裹放低喺 8B。off ＝離開佢隻手。'], ['As an apology', 14, ['為咗道歉', '作為證明', '如果得閒'], 'I am sorry about that|$30', 'apolog（道歉）換咗條尾。做錯嘢，減 $30 當賠罪。'], ['sorting it out', 25, ['搞掂件事', '分類', '掉走'], 'Thanks', '佢多謝人，因為件事搞掂咗。']],
        q: [['件包裹去咗邊？', '送錯去 8B', '仲喺貨倉', '俾人偷咗', 5], ['今晚六點前會點？', '司機送過嚟', '佢自己去拎', '退錢', 7], ['$30 係乜？', '下次落單減價', '運費', '罰款', 8]] },
      { k: 'news', t: '群組太嘈點算', head: 'Too Many Messages?', pic: 'phone people', b: `
M On an average day,|S many of us|V open|O our phones|M more than eighty times.=好多人平均一日開電話超過八十次。
M Often,|S it|V is|C a group chat|D about nothing.=好多時都係群組傾啲冇乜嘢嘅嘢。
S You|V want to leave,|- but|S you|V are|C afraid of looking *rude*.=你想退出，但怕人覺得你冇禮貌。
- Here|V is|S what polite people do.=有禮貌嘅人會咁做。

- First,|V *mute*|O the group|M for a week.|S Nobody|V will notice.=第一，將群組較靜音一星期，冇人會發現。
- Second,|M if you really have to go,|V say|O so.=第二，真係要走，就講聲。
S One short line|V is|C enough:|- "I'm cutting down on screen time. Call me any time!"=短短一句就夠：「我想少啲望螢幕，隨時打俾我！」
- Third,|V do not *sneak out*|M at midnight.|S Everyone|V will see|O it.=第三，唔好半夜偷偷走，個個都會見到。

- And|M if you are the one who *runs* the group?|V Keep|O it|C small.=如果你係群主呢？人數少啲好。
S A chat with five people|V is|C a *conversation*.|S A chat with fifty|V is|C a noise.=五個人嘅群組係傾偈，五十個人嘅係噪音。`,
        w: [['rude', 15, ['冇禮貌', '好靚', '好忙'], 'polite people', '下一句話有禮貌嘅人點做。怕嘅就係相反：冇禮貌。'], ['mute', 22, ['較靜音', '刪除', '加人'], 'Nobody will notice', '冇人會發現，又可以清靜一星期：較靜音。'], ['sneak out', 25, ['偷偷走', '大聲講', '出去食飯'], 'at midnight', '半夜走，想冇人知：偷偷出去。'], ['runs', 8, ['管理', '跑步', '退出'], 'the group', 'run 平時係「跑」。後面跟 group，就係管理。'], ['conversation', 20, ['傾偈', '比賽', '買賣'], 'A chat', 'chat 換咗個名：都係傾偈。']],
        q: [['篇文想教你乜？', '有禮貌咁應付太多訊息', '買新電話', '開多啲群組', 3], ['真係想退出，應該點？', '講一句先走', '半夜走', '叫人踢你', 5], ['作者覺得群組應該幾大？', '細啲好', '愈大愈好', '五十人啱啱好', 9]] },
      { k: 'chat', t: '旅行夾錢', from: 'Taiwan Trip', who: ['Sam', 'Mei', 'Ken', 'You'], me: 'D', heads: ['Sunday 21:05', 'Monday 08:30'], pic: 'plane money', b: `
A>- Home at last!|- What a trip.|V Let's *work out*|O the money.=終於返到屋企！好正嘅旅行。計吓啲錢啦。
A>S I|V paid|O $4,800|M for the hotel.|S There|V are|C four of us,|- so|S that|V is|C $1,200 each.=我俾咗酒店 $4,800。我哋四個人，即係每人 $1,200。
B>S I|V paid|O $800|M for the car.|S We|V can *split* that, too.=我俾咗租車 $800，都可以分埋。
C>S I|V didn't pay for|O anything.|- Sorry!|S I|V will *pay you both back*|M tonight.=我乜都冇俾過，唔好意思！今晚還返俾你哋兩個。
D>- Hold on.|S Ken|V bought|O dinner|M on the last night.|S It|V was|C $600.=等陣。最後一晚係 Ken 請食飯，$600。
A>- You're right!|S That|V *makes a difference*.=你講得啱！咁就唔同咗。

A>- Good morning.|S I|V *added it all up*:|C $6,200 in total,|C $1,550 each.=早晨。我全部加埋：總共 $6,200，每人 $1,550。
A>S Mei|V owes|I me|O $750.|S Ken|V owes|I me|O $950.=Mei 欠我 $750，Ken 欠我 $950。
A>- You|V didn't pay|O anything,|- so|S you|V owe|I me|O the full $1,550.|- Ha ha.=你乜都冇俾過，所以欠我成 $1,550。哈哈。
D>- Fair enough!|V Can|S I|V pay|M by phone?=公道！可唔可以用電話過數？`,
        w: [['work out', 25, ['計清楚', '做運動', '出街'], 'the money', 'work out 有幾個解。後面係錢，就係計清楚。'], ['split', 22, ['分開夾', '加倍', '收埋'], '$1,200 each', '酒店分四份，租車都一樣：分開夾。'], ['pay you both back', 25, ['還返錢俾你哋', '請你哋食飯', '行返去'], "didn't pay for anything", 'back ＝返。佢冇俾過錢，要還返。'], ['makes a difference', 17, ['有影響', '減數', '一模一樣'], 'It was $600', '原來 Ken 都俾過錢，條數就唔同咗。'], ['added it all up', 25, ['全部加埋', '全部減走', '升咗價'], 'in total', '後面話總共幾多：即係加埋晒。']],
        q: [['佢哋傾緊乜？', '分旅行嘅使費', '訂下次酒店', '邊個去租車', 0], ['點解 Ken 唔使俾全份？', '佢俾咗最後嗰晚晚餐', '佢早走', '佢俾咗酒店', 4], ['你要俾 Sam 幾多？', '$1,550', '$1,200', '$750', 8]] }
    ],
    /* 26 求職 */
    [
      { k: 'pin', t: '餐廳請經理', from: 'SEASIDE HOTEL', head: 'Restaurant Manager', pic: 'bowl star', b: `
S We|V are looking for|O a *hands-on* manager|D who enjoys working with the team.=我哋搵緊一個親力親為、鍾意同團隊一齊做嘢嘅經理。
S You|V will be|C in charge of|O twelve staff|- and|V *report to*|O the hotel manager.=你會管十二個員工，上司係酒店經理。

- What you need=你需要
S At least five years' experience|A in a busy restaurant|V is|C a must.=最少要有五年繁忙餐廳經驗。
S Japanese|V is|C a *plus*,|- but|C not required.=識日文係加分，但唔係必須。
S You|V must be happy|V to work|M at weekends.=你要肯週末返工。

- What we offer=我哋提供
S The salary|V is|C $28,000 to $32,000,|V *depending on*|O your experience.=人工 $28,000 至 $32,000，睇你經驗。
S You|V will get|O free meals, 14 days off a year and a *staff discount* of 40%.=有免費膳食、每年 14 日假，同六折員工優惠。
V Send|O your CV and a short letter|A to Ms Fong|M by 30 June.=六月三十號前將履歷同一封短信寄俾方小姐。
S Only people we want to meet|V will hear from|O us.=我哋只會聯絡想見嘅人。`,
        w: [['hands-on', 17, ['親力親為', '雙手好大', '好斯文'], 'enjoys working with the team', '同團隊一齊做嘢，唔係淨係坐喺度：親力親為。'], ['report to', 7, ['歸佢管', '寫報告', '投訴'], 'the hotel manager', '你管十二個人，咁邊個管你？酒店經理。'], ['plus', 8, ['加分位', '加號', '罰款'], 'not required', '唔係必須，但有就更好：加分位。'], ['depending on', 7, ['要睇', '靠住', '包括'], '$28,000 to $32,000', '人工有高低，睇你經驗。'], ['staff discount', 19, ['員工優惠', '員工證', '員工餐'], '40%', '請人廣告，又有百分比：員工買嘢平啲。']],
        q: [['呢個廣告想搵邊個？', '餐廳經理', '酒店房客', '兼職侍應', 0], ['唔識日文，可唔可以申請？', '可以，唔係必須', '唔可以', '要先考試', 4], ['寄咗履歷，一直冇人覆，即係？', '佢哋冇揀中你', '封信寄失咗', '要自己上去', 10]] },
      { k: 'cv', t: 'Ivy 嘅履歷', from: 'Ivy Lok', head: 'Restaurant supervisor', heads: ['About me', 'Work', 'Skills'], pic: 'woman bowl', b: `
- *Reliable* supervisor|D with eight years in busy restaurants.=可靠嘅主任，喺繁忙餐廳做咗八年。
S I|V stay|C calm|M under pressure|- and|V *get along with*|O all kinds of people.=我有壓力都保持冷靜，同乜人都夾得嚟。

# 2022 – now|Supervisor, Blue Door Cafe=2022 年至今：Blue Door Cafe 主任
S I|V *oversee*|O ten waiters|- and|V train|O new staff.=我管理十個侍應，又教新人。
M Last year,|S we|V cut|O food waste|M by 30%.=上年我哋減少咗三成廚餘。
# 2018 – 2022|Waitress, Harbour Hotel=2018 至 2022 年：Harbour Hotel 侍應
S I|V was *promoted*|A to head waitress|M after one year.=做咗一年，就升做侍應領班。

- Languages:|- Cantonese (first language), English (good), Japanese (basic).=語言：廣東話（母語）、英文（良好）、日文（基本）。
- Computer:|- booking systems, email.=電腦：訂位系統、電郵。
S *References*|V are|C available|M if you need them.=如有需要，可以提供推薦人。`,
        w: [['Reliable', 14, ['可靠', '好嘈', '好貴'], 'eight years', 'rely（依靠）換咗條尾：靠得住。'], ['get along with', 7, ['夾得嚟', '一齊行', '避開'], 'all kinds of people', '寫喺履歷，梗係講優點：同乜人都夾得嚟。'], ['oversee', 2, ['管理', '去外國', '睇漏'], 'ten waiters|new staff', 'over（喺上面）＋ see（睇）＝喺上面睇住，即係管理。'], ['promoted', 22, ['升職', '俾人炒', '搬屋'], 'to head waitress', '侍應變咗領班：升職。'], ['References', 19, ['推薦人', '參考書', '身份證'], 'if you need them', '履歷最尾通常寫呢樣：可以幫你講好話嘅舊老細。']],
        q: [['Ivy 而家做乜？', '餐廳主任', '酒店經理', '學生', 2], ['佢做出咗乜成績？', '減少三成廚餘', '多咗三成客', '開咗分店', 4], ['佢日文點？', '識少少', '好流利', '完全唔識', 7]] },
      { k: 'talk', t: '見工', who: '經理', av: 'boss', pic: 'chair speech', b: `
A>- Thank you for coming, Ivy.|V Could|S you|V tell|I me|N why you want to leave your job?=多謝你嚟，Ivy。可唔可以話我知點解想轉工？
B>S I|V have learned|O a lot|A there,|- but|S I|V am ready to *take on*|O something bigger.=我喺嗰度學到好多，但我準備好做更大嘅事。
A>- I see.|S What|V is|C your biggest *weakness*?=明白。你最大嘅弱點係乜？
B>S I|V used to do|O everything|M by myself.|M Now|S I|V *hand over*|O small jobs|- and|V trust|O my team.=我以前乜都自己做。而家我會將細嘢交俾人，信得過團隊。
A>- Good answer.|V How would|S you|V deal with|O an angry customer?=答得好。你會點處理發火嘅客？
B>S I|V would listen,|V say|O sorry|- and|V offer|O a way to *put it right*.=我會先聽，道歉，再提出補救方法。
A>- Last question.|V Do|S you|V mind working|M on public holidays?=最後一條。你介唔介意公眾假期返工？
B>- Not at all,|- *as long as*|S I|V get|O another day off.=唔介意，只要有補假就得。
A>- That's only fair.|S We|V will call|O you|M by Friday.=好公道。我哋星期五之前打俾你。`,
        w: [['take on', 25, ['承擔', '除低', '睇唔起'], 'something bigger', '想轉工，因為準備好做更大嘅事：承擔。'], ['weakness', 14, ['弱點', '一星期', '力氣'], 'I used to do everything by myself', 'weak（弱）＋ ness，樣變成嘢：弱點。'], ['hand over', 25, ['交俾人', '舉手', '收返'], 'trust my team', 'over ＝過去嗰邊。信得過團隊，就將嘢交過去。'], ['put it right', 17, ['補救', '放右邊', '寫低'], 'an angry customer', '個客發火，要將件事搞返好。'], ['as long as', 7, ['只要', '咁長', '直到'], 'another day off', '後面係條件：有補假就得。']],
        q: [['呢度做緊乜？', '見工', '睇醫生', '投訴', 0], ['Ivy 點樣改善弱點？', '將細嘢交俾團隊', '自己做晒', '請假', 3], ['假期返工，Ivy 有乜條件？', '要補假', '要加人工', '唔肯返', 7]] },
      { k: 'letter', t: '推薦信', from: 'BLUE DOOR CAFE', sub: 'Reference for Ivy Lok', pic: 'cup', b: `
- To whom it may concern,=敬啟者：

S Ivy Lok|V has worked|A for me|M for four years,|- and|S I|V *cannot praise* her enough.=Ivy Lok 幫我做咗四年，我點讚佢都唔夠。
M When she *took over* the evening team,|S two waiters|V were leaving|M every month.=佢接手夜更團隊嗰陣，個個月都有兩個侍應走。
M Within half a year,|S nobody|V wanted to go.=半年之內，冇人再想走。
S She|V is|C honest and *punctual*:|M in four years,|S she|V has been|C late|M only once.=佢老實又準時：四年只係遲到過一次。
M During the storm last August,|S she|V walked|M for an hour|M to open the cafe on time.=上年八月打風，佢行咗一個鐘，準時開舖。

M If I had to name one fault,|S it|V would be|N that she works too hard.=如果一定要講個缺點，就係佢太搏。
S We|V are|C sad to lose|O her,|- but|S any team|V would be|C lucky to have|O her.=佢走我哋好唔捨得，但邊個團隊請到佢都係幸運。
V *Feel free to* call|O me|M if you have questions.=有問題即管打俾我。
- Yours faithfully,|- Marco Tam, owner=店主 Marco Tam 謹啟`,
        w: [['took over', 25, ['接手', '跨過', '借走'], 'the evening team', 'over ＝過嚟自己度：團隊交咗俾佢管。'], ['cannot praise', 27, ['點讚都唔夠', '唔肯讚', '唔識讚'], 'lucky to have her', 'cannot … enough ＝點樣都唔夠，即係大讚。'], ['punctual', 5, ['準時', '好靜', '好高'], 'late only once', '冒號後面解釋咗：四年得一次遲到。'], ['Feel free to', 17, ['即管', '免費', '小心'], 'if you have questions', '唔係講錢：有問題就即管打。']],
        q: [['封信係寫嚟做乜？', '向新老細推薦 Ivy', '炒 Ivy', '請 Ivy 食飯', 1], ['Ivy 接手之後點？', '冇人再想走', '個個月走兩個', '間舖執咗', 3], ['老細講嘅「缺點」其實係？', '讚佢勤力', '嫌佢懶', '嫌佢遲到', 6]] },
      { k: 'letter', t: '聘書', from: 'SEASIDE HOTEL', sub: 'Your new job', pic: 'building star', b: `
- Dear Ms Lok,=樂小姐：

S We|V are|C pleased to offer|I you|O the position of restaurant manager.=我哋好高興請你做餐廳經理。
S You|V will start|M on 1 September.=你九月一號開始返工。
S Your salary|V will be|C $30,000 a month,|V *rising to*|O $32,000|M after a three-month *probation*.=月薪 $30,000，三個月試用期後加到 $32,000。
M During this time,|S either side|V may end|O the contract|M with seven days' notice.=呢段時間，任何一方都可以提早七日通知終止合約。
M After that,|S it|V is|C one month.=之後就要一個月。

S You|V are *entitled to*|O 14 days' paid holiday|- and|O one free meal a day.=你有權享有 14 日有薪假，每日有一餐免費膳食。
S Holidays you do not use|V cannot be *carried over*|A to the next year.=冇放嘅假唔可以帶去下年。
M To accept,|V please sign|O both copies|- and|V return|O one|A to us|M by 10 August.=如果接受，請簽好兩份，八月十號前交返一份俾我哋。
V Do not *hesitate* to call|O me|M if you have any questions.=如果有問題，請即管打俾我。

- Kind regards,|- Anna Fong=方安娜`,
        w: [['rising to', 21, ['加到', '跌到', '企起身'], '$30,000 a month|$32,000', '前後兩個數，由細變大：加到。'], ['probation', 19, ['試用期', '假期', '考試'], 'three-month', '聘書、三個月、之後加人工：試用期。'], ['entitled to', 22, ['有權攞', '冇份', '要俾'], "14 days' paid holiday", '有薪假、免費餐，都係你應得嘅。'], ['carried over', 25, ['帶去下一年', '抬過去', '賣走'], 'to the next year', 'over ＝過去嗰邊：今年帶過去下年。'], ['hesitate', 27, ['猶豫', '記得', '拒絕'], 'Do not|if you have any questions', 'not ＋ hesitate（猶豫）＝唔使猶豫，即管打。']],
        q: [['封信係乜？', '請你返工嘅聘書', '加租通知', '辭職信', 1], ['做咗兩個月想走，要幾耐前通知？', '七日', '一個月', '唔使通知', 4], ['邊樣係啱嘅？', '今年冇放嘅假會冇咗', '日日有兩餐免費', '九月一號前先簽名', 7]] }
    ],
    /* 27 申請 */
    [
      { k: 'form', t: '簽證表格', from: 'TRAVEL VISA OFFICE', head: 'Visitor Visa Form', heads: ['Before you start', 'About you', 'Your trip'], pic: 'plane', b: `
V *Fill in*|O every box|M in CAPITAL LETTERS.=每一格都要用大楷填寫。
V Use|O black ink.|V Do not write|A in the *shaded* boxes.=用黑色墨水，灰色格唔好寫。

# Family name|CHAN=姓：陳
# Given names|SIU MING=名：小明
# Date of birth|14 / 03 / 1985=出生日期：1985 年 3 月 14 日
# *Occupation*|TAXI DRIVER=職業：的士司機

# *Purpose* of visit|HOLIDAY=來訪目的：旅遊
# Length of stay|9 DAYS=逗留幾耐：九日
# Ever refused a visa?|NO=有冇試過俾人拒絕簽證？冇
S I|V *declare*|N that everything above is true.=本人聲明以上全部屬實。
S Applicants under 18|V need|O a parent's signature.=未滿 18 歲嘅申請人要有家長簽名。`,
        w: [['Fill in', 25, ['填寫', '塞滿', '剪走'], 'every box', 'in ＝入面：將資料寫入每一格。'], ['shaded', 22, ['塗咗灰色嘅', '空白嘅', '好大嘅'], 'Do not write', '叫你唔好寫嗰啲格，通常印咗灰色。'], ['Occupation', 5, ['職業', '地址', '國籍'], 'TAXI DRIVER', '隔籬填咗「的士司機」：問緊職業。'], ['Purpose', 5, ['目的', '車票', '日期'], 'HOLIDAY', '隔籬填咗「旅遊」：問你嚟做乜。'], ['declare', 10, ['聲明', '忘記', '拒絕'], 'everything above is true', '表格最尾、好官方：正式講明係真。']],
        q: [['呢張係乜表？', '旅遊簽證申請表', '的士牌申請表', '醫療表格', 6], ['佢會留幾耐？', '九日', '十四日', '三個月', 7], ['邊種人要家長簽名？', '未滿 18 歲', '冇嘢做嘅人', '結咗婚嘅人', 10]] },
      { k: 'faq', t: '旅遊保險問答', from: 'SafeTrip', head: 'Travel Insurance: Your Questions', pic: 'plane plus', b: `
A>V Am|S I|V covered|M if I miss my flight?=我趕唔切飛機，有冇得賠？
B>- Only|M if the reason is *beyond your control*,|- such as|O a train strike.|S Getting up late|V does not count.=只限你控制唔到嘅原因，例如火車罷工。瞓過龍唔計。

A>S What|V happens|M if I lose my bag?=唔見咗行李會點？
B>S We|V pay|O up to $5,000.|V Tell|O the police|M within 24 hours|- and|V keep|O the *paperwork*.=我哋最多賠 $5,000。24 小時內報警，留返啲文件。

A>V Does|S it|V cover|O dangerous sports?=包唔包危險運動？
B>S Swimming|V is|C fine.|S Skiing|V is *excluded*|M unless you pay $200 more.=游水冇問題。滑雪唔包，除非你加多 $200。

A>S I|V have|O a heart problem.|V Should|S I|V tell|O you?=我有心臟病，使唔使講？
B>- Yes.|M If you keep quiet about it,|S we|V may *turn down*|O your claim.=要。如果你唔講，我哋可能會拒絕賠償。

A>V Can|S I|V get|O my money|V back|M if I *change my mind*?=改變主意可唔可以退錢？
B>- Yes,|M within 14 days,|M as long as you have not started your trip.=可以，14 日內，只要你未出發。`,
        w: [['beyond your control', 5, ['你控制唔到', '好遠', '你自己嘅錯'], 'a train strike|Getting up late does not count', '例子係罷工，瞓過龍唔計：唔關你事嘅先計。'], ['paperwork', 2, ['文件', '紙巾', '功課'], 'Tell the police', 'paper（紙）＋ work（嘢做）＝文件手續。'], ['excluded', 15, ['唔包', '包埋', '免費'], 'Swimming is fine', '游水冇問題，滑雪就相反：唔包。'], ['turn down', 25, ['拒絕', '調細聲', '付款'], 'If you keep quiet', '你唔老實，佢就 turn down：拒絕。'], ['change my mind', 17, ['改變主意', '換個腦', '記起'], 'get my money back', '想退錢，因為唔想去喇：改變主意。']],
        q: [['呢版嘢講乜？', '旅遊保險包乜、唔包乜', '點樣買機票', '警察熱線', 1], ['想滑雪又想有得賠，要點？', '俾多 $200', '乜都唔使做', '帶醫生紙', 5], ['已經去緊旅行，可唔可以退錢？', '唔可以', '可以，14 日內', '可以，退一半', 9]] },
      { k: 'lease', t: '健身會籍條款', from: 'STAR GYM', head: 'Membership Terms', pic: 'shoe', b: `
S Membership|V runs|M for twelve months|- and|V *renews*|M by itself.=會籍為期十二個月，會自動續。
M To stop it,|S you|V must write|A to us|M at least 30 days before the end date.=想停，要喺到期最少 30 日前寫信俾我哋。
M If you *miss* this date,|S you|V pay|M for another year.=過咗呢個日期，就要俾多一年。
S You|V may *freeze*|O your membership|M for up to three months|M if you are ill.=如果生病，可以暫停會籍，最多三個月。
S A doctor's letter|V is|C required.=要有醫生信。
S Prices|V are|C *subject to* change.|S We|V will give|I you|O one month's notice.=價錢可能會改，我哋會提早一個月通知。
S We|V are|C not responsible|A for things left in the lockers.=儲物櫃入面嘅嘢，我哋唔負責。
S Guests|V may *not enter unless*|S they|V pay|O $80 a day.=客人要俾 $80 一日先可以入。`,
        w: [['renews', 16, ['自動續約', '裝修', '取消'], 'another year', 're（再）＋ new（新）：再開始過新一年。'], ['miss', 8, ['錯過', '掛住', '小姐'], 'this date', 'miss 平時係「掛住」。後面係日期：錯過。'], ['freeze', 8, ['暫停', '雪凍嘢食', '好凍'], 'if you are ill', '病咗去唔到，會籍「雪住」先：暫停。'], ['subject to', 7, ['可能會', '一定唔會', '題目係'], "one month's notice", '會提早通知你，即係可能會改。'], ['not enter unless', 27, ['俾咗先入得', '點都入唔到', '唔使俾都入得'], 'pay $80 a day', 'not … unless ＝要有嗰樣先得。']],
        q: [['呢份嘢最想你留意乜？', '會籍會自動續', '健身室幾點開', '點樣減肥', 0], ['唔想續會，要點做？', '到期前 30 日寫信', '唔去就得', '打俾醫生', 1], ['帶朋友去得唔得？', '得，要俾 $80', '唔得', '免費', 7]] },
      { k: 'letter', t: '索償信', from: 'CHAN SIU MING', sub: 'Claim 5520: my lost bag', pic: 'bag question', b: `
- Dear Sir or Madam,=敬啟者：

S I|V am writing to *claim for*|O a bag|D that was lost on my trip to Osaka.=我寫嚟係想為大阪之旅唔見咗嘅行李索償。
M On 9 May,|S my plane|V landed,|- but|S my bag|V never came out.=五月九號我落機，但行李一直冇出嚟。
S The airline|V looked|M for five days|- and|V then *gave up*.=航空公司搵咗五日，之後就放棄咗。
S I|V had to buy|O clothes, shoes and medicine|M for $2,350.=我要買衫、鞋同藥，用咗 $2,350。

S I|V *enclose*|O the police report and all my receipts.=隨信附上警察報告同所有收據。
S The bag itself|V was|C four years old,|- so|S I|V am not asking for|O a new one.=個袋本身用咗四年，所以我唔係要求賠個新袋。
- However,|S I|V would like|O the full cost of the *items* above.=不過我希望全數賠返以上嘅物品。
S Your website|V *promises*|O an answer|M within 30 days.|S It|V has now been|C six weeks.=你哋網站承諾 30 日內答覆，而家已經六個星期。
S I|V look forward to|N hearing from you.=等候你嘅回覆。
- Yours faithfully,|- Chan Siu Ming=陳小明謹啟`,
        w: [['claim for', 19, ['要求賠償', '自己話', '飛去'], 'was lost', 'claim 第 18 招係「自己話」。寫信俾保險公司，就係要求賠償。'], ['gave up', 25, ['放棄咗', '俾咗人', '搵到咗'], 'for five days', '搵咗五日都冇：停手喇，放棄。'], ['enclose', 2, ['隨信附上', '閂門', '掉走'], 'the police report and all my receipts', 'en（入）＋ close（閂）＝閂埋入信封，即係附上。'], ['items', 20, ['物品', '項目表', '收據'], 'clothes, shoes and medicine', 'the items 指返上面嗰啲衫、鞋同藥。'], ['promises', 22, ['承諾', '要求', '唔記得'], 'within 30 days|six weeks', '佢寫明 30 日，而家六星期都未覆：講咗唔算數。']],
        q: [['佢寫信想點？', '攞返買嘢嘅錢', '買新行李', '多謝航空公司', 7], ['佢冇要求賠乜？', '一個新袋', '啲衫', '啲藥', 6], ['點解佢提起個網站？', '公司遲咗答覆', '想買網上保險', '網站壞咗', 8]] },
      { k: 'mail', t: '簽證有問題', from: 'Travel Visa Office', sub: 'Your application: please act now', pic: 'card question', b: `
- Dear Mr Chan,=陳先生：

S We|V have received|O your application,|- but|S we|V cannot *deal with* it|M yet.=我哋收到你嘅申請，但暫時處理唔到。
S Three things|V need|O your attention.=有三樣嘢要你處理。
- 1.|S Your passport|V *expires*|M on 2 August.|S It|V must be|C valid|M for six months after your trip.=一、你本護照八月二號到期；旅程之後仲要有六個月有效期。
- 2.|S Your photo|V is|C too dark.|V Please send|O a new one.=二、張相太暗，請寄張新嘅。
- 3.|M On page two,|S you|V left|O the box for your hotel|C *blank*.=三、第二頁酒店嗰格，你留空咗。

S You|V do not need to *start over*.|V Just reply|A to this email|M with the new documents.=你唔使由頭做過，回覆呢封 email，附上新文件就得。
M Unless we hear from you|M by 20 June,|S your application|V will be closed.=除非六月二十號前收到你回覆，否則申請會取消。
S The fee of $300|V cannot be *refunded*.=$300 費用唔會退。
M Once we have everything,|S it|V takes|O ten working days.=收齊之後，要十個工作天。

- Regards,|- Travel Visa Office=旅遊簽證處`,
        w: [['deal with', 7, ['處理', '買賣', '打交'], 'cannot|Three things', '有三樣嘢未搞掂，所以未處理得到。'], ['expires', 22, ['到期', '開始', '寄出'], 'It must be valid', '後面話一定要仲有效，即係就嚟冇效。'], ['blank', 3, ['空白', '黑色', '寫滿'], 'left the box', '跟喺 left the box 後面，講個格點樣：空白。'], ['start over', 25, ['由頭嚟過', '跨過去', '開始放假'], 'Just reply', '淨係回覆就得，唔使由頭嚟過。'], ['refunded', 16, ['退返', '加價', '再收'], 'The fee', 're（返）＋ fund（錢）：退錢。']],
        q: [['封 email 講乜？', '申請有三樣嘢要補', '簽證批咗', '退錢俾你', 2], ['佢張相有乜問題？', '太暗', '太舊', '戴咗帽', 4], ['六月二十號都冇回覆會點？', '申請取消，唔退錢', '自動批', '要見官', 7]] }
    ],
    /* 28 地球 */
    [
      { k: 'info', t: '垃圾幾耐先消失', from: 'CLEAN SEA GROUP', head: 'How Long Does Rubbish Last?', pic: 'bag wave', b: `
S Everything|V goes|A somewhere|M after you throw it away.=每樣嘢你掉咗之後，都會去咗某個地方。
S This|V is|C about how long it takes|N to *break down* in the sea.=以下係佢哋喺海入面大約要幾耐先分解。

# 6 weeks|a newspaper=約六星期：一份報紙
# 2 months|an apple core=約兩個月：一個蘋果芯
# 20 years|a plastic bag=約二十年：一個膠袋
# 200 years|a drink can=約二百年：一個汽水罐
# 450 years|a plastic bottle=約四百五十年：一個膠樽

- Of course,|S nobody|V has watched|O a bottle|M for 450 years.|S These|V are|C *estimates*.=當然冇人望住個樽四百五十年，呢啲係估計。
S The bottle|V does not really *vanish*, either.|S It|V turns|A into smaller and smaller pieces,|D which fish eat.=個樽其實都唔會真係消失。佢會變成愈嚟愈細嘅碎片，俾魚食咗。
M If you buy three bottles a week,|S one *reusable* bottle|V can save|O more than 150 a year.=如果你一星期買三樽，用一個可以再用嘅水樽，一年就慳返超過一百五十個。`,
        w: [['break down', 25, ['分解', '壞車', '跌低'], 'how long it takes', 'down ＝向下、冇咗：慢慢散開，即係分解。'], ['estimates', 5, ['估計嘅數', '價錢牌', '新聞'], 'nobody has watched', '冇人睇足 450 年，所以啲數係估返嚟。'], ['vanish', 15, ['消失', '變大', '沉底'], 'into smaller and smaller pieces', '唔係真係 vanish，只係變細咗：vanish ＝消失。'], ['reusable', 2, ['可以再用', '好污糟', '好貴'], 'can save', 're（再）＋ us（用）＋ able（可以）＝可以再用。']],
        q: [['呢張圖講乜？', '垃圾要幾耐先分解', '邊種飲品好飲', '啲魚食乜', 1], ['邊樣最快分解？', '報紙', '膠袋', '汽水罐', 2], ['膠樽最後變成乜？', '好細嘅碎片', '紙', '泥', 8]] },
      { k: 'notice', t: '水浸警告', from: 'RIVERSIDE COUNCIL', head: 'FLOOD WARNING', pic: 'rain home', b: `
S Heavy rain|V will *go on*|M until Thursday.=大雨會一直落到星期四。
S The river|V may rise|M by two metres,|- and|S homes on Low Street|V are|C at risk.=河水可能升高兩米，低街啲屋有危險。
- Do this now:=而家要做：
V Move|O cars and anything valuable|A to higher ground.=將車同貴重嘢搬去高啲嘅地方。
V Turn off|O the gas and the electricity|M before you leave.=走之前熄咗煤氣同電。
V *Check on*|O neighbours who are old or live alone.=去睇吓老人家或者獨居鄰居點。
V Do not walk or drive|A through flood water.|S Thirty centimetres|V can *sweep away*|O a small car.=唔好喺洪水入面行路或者揸車。三十厘米深已經可以沖走細車。
S The sports centre on Hill Road|V is|C open|M all night|M for anyone who needs *shelter*.=山道體育館通宵開放，俾需要避難嘅人。
S This warning|V *stays in place*|M until we tell you it is over.=警告會繼續有效，直到我哋通知結束。`,
        w: [['go on', 25, ['繼續', '行上去', '著燈'], 'until Thursday', 'on ＝一路落去：繼續到星期四。'], ['Check on', 7, ['去睇吓佢點', '投訴', '收錢'], 'old or live alone', '關心緊老人家同獨居嘅人：去睇吓佢哋點。'], ['sweep away', 25, ['沖走', '掃地', '洗乾淨'], 'flood water|a small car', 'away ＝遠離：大水將架車沖走。'], ['shelter', 22, ['避難嘅地方', '食物', '運動'], 'open all night', '水浸、通宵開門：俾人避難。'], ['stays in place', 7, ['繼續有效', '坐喺度', '取消'], 'until we tell you', '等到通知結束為止，即係仲有效。']],
        q: [['呢張告示叫你做乜？', '準備應付水浸', '去游水', '搬去低街', 0], ['架車應該點？', '泊去高啲嘅地方', '揸過洪水', '留喺低街', 3], ['冇地方去，可以去邊？', '體育館', '警署', '河邊', 7]] },
      { k: 'news', t: '八爪魚大逃亡', head: 'The Great Escape', pic: 'wave star', b: `
M One night in 2016,|S an octopus called Inky|V saw|O his chance.=2016 年有一晚，一隻叫 Inky 嘅八爪魚見到機會嚟喇。
S Somebody at the aquarium in New Zealand|V had left|O the top of his tank|C a little open.=紐西蘭嗰間水族館，有人冇閂好佢水缸嘅頂。
S He|V climbed out,|V crossed|O the floor|- and|V *squeezed into*|O a narrow pipe.=佢爬出嚟，行過地板，逼入一條窄水管。
S The pipe|V led|A to the sea.|S Nobody|V has seen|O him|M *ever since*.=條水管通去大海。自此冇人再見過佢。

- How did he do it?=佢點做到？
S An octopus|V has|O no bones,|- so|S its body|V can *pass through*|O a very small hole.=八爪魚冇骨，所以身體可以穿過好細嘅窿。
S It|V also has|O three hearts and blue blood.=佢仲有三個心，血係藍色。
S Most of its brain cells|V are not|A in its head|- but|A in its arms.=佢大部分腦細胞唔喺個頭，喺啲手臂度。
- So|S each arm|V can almost think|M *for itself*.=所以每隻手差唔多識自己諗嘢。`,
        w: [['squeezed into', 22, ['逼入', '跳過', '整爛'], 'a narrow pipe', '條水管咁窄，要逼先入到。'], ['ever since', 7, ['自此之後', '好耐以前', '間中'], 'Nobody has seen him', '走咗之後一直到而家：自此。'], ['pass through', 8, ['穿過', '考試合格', '過期'], 'no bones|a very small hole', 'pass 可以係「合格」。講個窿，就係穿過。'], ['for itself', 7, ['靠自己', '為咗錢', '一齊'], 'each arm|brain cells', '每隻手都有腦細胞：唔使個頭教，靠自己。']],
        q: [['Inky 做咗乜？', '由水族館走返去大海', '咬咗人', '學識開燈', 3], ['點解佢過到條水管？', '佢冇骨', '佢好後生', '條水管好闊', 5], ['佢啲手有乜特別？', '好似識自己諗嘢', '有骨', '會發光', 8]] },
      { k: 'pin', t: '維修日', from: 'GREEN LANE HALL', head: "Don't Bin It. Fix It!", pic: 'light shirt', b: `
V Is|S your lamp|C broken?|V Has|S your bag|V lost|O a strap?=盞燈壞咗？個袋甩咗條帶？
V Bring|O it|A to our Repair Cafe|- and|V learn|N to *mend* it yourself.=帶嚟我哋嘅維修 Cafe，學識自己整返好。
S Our volunteers|V can help|M with clothes, toys, bikes and small machines.=義工可以幫手整衫、玩具、單車同細機器。
S The help|V is|C free,|- but|S new parts|V are|C *extra*.=幫手免費，不過新零件另外收錢。

M Last month,|S people|V brought in|O 83 things,|- and|S 61 of them|V went|A home|C working.=上個月大家帶咗 83 件嚟，61 件整好咗返屋企。
S Nothing|V is|C too old.|S Anything *beyond repair*|V is taken apart,|- and|S we|V use|O the good pieces|M again.=幾舊都得。整唔返嘅就拆開，好嘅零件再用。
M First Sunday of the month,|M 2 to 5 p.m.=每月第一個星期日，下午兩點到五點。
V Come|M early:|S we|V stop *taking in*|O things|M at four.=早啲嚟：四點之後就唔收嘢。`,
        w: [['mend', 22, ['整好', '買過', '借'], 'broken|Repair', '嘢壞咗，帶去維修：結果就係整好。'], ['extra', 15, ['另外收錢', '免費', '好多'], 'free, but', 'but 轉彎：幫手免費，零件就唔係。'], ['beyond repair', 27, ['冇得整', '好易整', '啱啱整好'], 'taken apart', 'beyond ＝過咗界：過咗整得返嗰條界。'], ['taking in', 25, ['收嘢', '攞走', '睇戲'], 'Come early', 'in ＝入嚟：將大家啲嘢收入嚟。']],
        q: [['呢個活動做乜？', '教你整返爛嘢', '賣二手衫', '食飯聚會', 1], ['乜嘢要俾錢？', '新零件', '義工幫手', '入場', 3], ['四點半先帶嘢嚟會點？', '佢哋唔收', '照整', '收貴啲', 7]] },
      { k: 'news', t: '四十五個垃圾桶', head: 'The Town With 45 Bins', pic: 'home tree', b: `
S Kamikatsu|V is|C a small mountain town|A in the west of Japan.=上勝町係日本西部山入面嘅細鎮。
S It|V has|O about 1,400 people|- and|O no rubbish trucks.=大約有 1,400 人，冇垃圾車。
S People|V *sort*|O their own waste|A into 45 kinds|- and|V take|O it|A to a centre.=居民自己將垃圾分做 45 類，再拎去中心。
S Bottles|V are washed,|S paper|V is *tied up*,|- and|S even bottle tops|V have|O their own box.=樽要洗，紙要綁好，連樽蓋都有自己個箱。

M Until the late 1990s,|S the town|V burned|O almost everything.=直到九十年代尾，個鎮差唔多乜都燒。
- Then|S new rules|V made|O that|C too expensive,|- and|S people|V had to *come up with*|O another plan.=跟住新規矩令燒垃圾太貴，大家要諗個新辦法。
M At first,|S many|V *complained*|A about the extra work.=一開始好多人投訴多咗嘢做。
M Today,|S the town|V recycles|O about 80% of its waste.|S Japan *as a whole*|V recycles|O 20%.=今日佢回收大約八成垃圾，成個日本就係兩成。
S There|V is|C also a shop with no prices.|V Leave|O what you do not need,|- and|V take|O what you like.=仲有間冇價錢牌嘅舖：放低你唔要嘅，拎走你鍾意嘅。
S Not every town|V can copy|O this,|- but|S it|V makes|O you|V think|M about your own bin.=唔係個個鎮都學得到，但會令你諗吓自己個垃圾桶。`,
        w: [['sort', 8, ['分類', '一種', '收買'], 'into 45 kinds', 'sort 平時係「種類」。後面 into 45 kinds，就係分類。'], ['tied up', 25, ['綁好', '好忙', '撕爛'], 'Bottles are washed', '樽洗好，紙就綁實。up ＝做好晒。'], ['come up with', 25, ['諗出', '行上去', '跟住'], 'too expensive|another plan', '舊方法太貴，要諗個新計劃出嚟。'], ['complained', 10, ['投訴', '讚好', '幫手'], 'the extra work', '多咗嘢做，一開始梗係唔開心。'], ['as a whole', 7, ['整體嚟講', '一個窿', '一半'], '20%', '一個鎮同成個國家比：整體。']],
        q: [['個鎮有乜特別？', '垃圾分做 45 類', '冇人住', '日日燒垃圾', 2], ['點解佢哋開始咁做？', '燒垃圾變得太貴', '想出名', '垃圾車壞咗', 5], ['冇價錢牌間舖點玩？', '放低唔要嘅，拎走鍾意嘅', '買一送一', '用膠樽換錢', 8]] }
    ],
    /* 29 科技 */
    [
      { k: 'forum', t: '用 AI 做功課', from: 'ParentTalk', head: 'My son uses AI for homework. Help!', heads: [['Kelly', '3 h', 52], ['Peter', '2 h', -4], ['Grace', '1 h', 87]], pic: 'pen question', b: `
S My son|V asked|O an AI|N to write his whole essay.=我個仔叫 AI 幫佢寫晒成篇作文。
S He|V got|O an A,|- but|S he|V cannot explain|O one line of it.=佢攞咗 A，但一句都解釋唔到。
S What|V would|S you|V do?=換轉係你會點做？

- *Calm down*.|S We|V all copied|A from books|M when we were young.=冷靜啲，我哋細個都係抄書㗎啦。
S AI|V is|C just a faster book.|S Schools|V should *get over* it.=AI 只不過係快啲嘅書，學校應該接受咗佢算啦。

S I|V teach|O English.|S Peter|V has|O a point,|- but|S he|V forgets|O something.=我係教英文嘅。Peter 有少少道理，但佢漏咗樣嘢。
S Copying from a book|V takes|O time,|- so|S you|V *pick up*|O a few words|M along the way.=抄書要時間，所以過程中你會學到幾個字。
M With AI,|S a child|V can *hand in*|O a page|M without reading it.=用 AI，細路可以睇都冇睇就交功課。
V Let|O him|V use|O it,|- then|V ask|O him|V to explain|O every line|A to you.=俾佢用，之後叫佢逐句解釋俾你聽。`,
        w: [['Calm down', 25, ['冷靜啲', '落樓', '大聲啲'], 'We all copied', 'down ＝向下：將啲火落返嚟。'], ['get over', 25, ['接受咗佢', '跨過道牆', '完成'], 'just a faster book', 'over ＝過去咗：唔好再介意。'], ['pick up', 7, ['學到', '執起', '接人'], 'a few words', '後面係「幾個字」：唔係執嘢，係學到。'], ['hand in', 25, ['交', '舉手', '收埋'], 'a page', 'in ＝入去老師度：交功課。']],
        q: [['佢哋討論緊乜？', '細路用 AI 做功課', '邊間學校好', '點樣買書', 0], ['邊個最唔擔心？', 'Peter', 'Kelly', 'Grace', 4], ['Grace 建議點？', '俾佢用，但要逐句解釋', '禁止佢用', '轉學校', 8]] },
      { k: 'shop', t: '掃地機械人', from: 'TechTalk', head: 'Dusty 3 Robot Cleaner', who: 'by Leo Fok', star: 3, pic: 'home smile', b: `
S The Dusty 3|V is|C small, quiet and *sleek*.=Dusty 3 細細部、好靜、好型。
S It|V learns|O your home|M in ten minutes|- and|V never *bumps into*|O the sofa.=十分鐘就認得你屋企，從來唔會撞到梳化。
- However,|S carpets|V are|C a *nightmare*.|S It|V gets|C stuck|M every single time.=不過地氈就係噩夢，次次都卡住。
S The app|V is|C *clunky*, too.|S It|V took|I me|O six tries|V to log in.=個 app 又難用，我試咗六次先登入到。

S The company|V says|N help is on the way.|S They|V said|O that|M in March, too.=公司話好快會改善。佢哋三月都係咁講。
- Is it worth $2,400?=值唔值 $2,400？
M If your floor is wood,|V *go for it*.|M If not,|V save|O your money.=如果你屋企係木地板，買啦。如果唔係，慳返啲錢。`,
        w: [['sleek', 29, ['型格', '笨重', '嘈'], 'small, quiet', '同「細部、靜」排埋一齊：都係讚。'], ['bumps into', 22, ['撞到', '洗乾淨', '跳上'], 'It learns your home', '認得屋企擺位，結果就唔會撞到嘢。'], ['nightmare', 29, ['好大麻煩', '好享受', '好平'], 'It gets stuck', '次次卡住：彈緊。'], ['clunky', 29, ['難用', '好快', '好靚'], 'six tries', '登入要試六次，一定係彈。'], ['go for it', 17, ['即管買啦', '行去嗰度', '唔好買'], 'If not, save your money', '唔啱就慳返，咁啱嘅話就買啦。']],
        q: [['佢最後點建議？', '木地板先好買', '個個都應該買', '完全唔好買', 6], ['部機最怕乜？', '地氈', '木地板', '梳化', 2], ['佢信唔信公司好快會改？', '唔係好信', '好信', '佢冇提', 4]] },
      { k: 'mail', t: '資料外洩', from: 'ShopNest', sub: 'Important: please read', pic: 'key question', b: `
- Dear customer,=親愛嘅客人：

M On 12 May,|S someone|V *broke into*|O one of our computers.=五月十二號，有人入侵咗我哋一部電腦。
S They|V saw|O names, emails and phone numbers,|- but|O no passwords or card details.=佢哋睇到姓名、電郵同電話，但冇密碼同卡資料。
S We|V closed|O the computer|M within an hour|- and|V called|O the police.=我哋一個鐘內閂咗部電腦，亦報咗警。

- What should you do?=你應該點做？
S You|V do not have to change|O your password,|- but|S it|V is|C a good idea.=唔一定要改密碼，但改咗好啲。
V *Watch out for*|O calls and emails|D that seem to come from us.=小心啲似係我哋打嚟、寄嚟嘅電話同電郵。
S We|V will never ask|I you|O for money or a code.=我哋永遠唔會問你攞錢或者驗證碼。
M *When in doubt*,|V *hang up*|- and|V call|O the number on your receipt.=有懷疑嘅話，收線，再打收據上面個電話。
S We|V are|C truly sorry|- and|V want to *win back*|O your trust.=我哋真心抱歉，想贏返你嘅信任。

- The ShopNest team=ShopNest 團隊`,
        w: [['broke into', 25, ['入侵咗', '整爛咗', '修理咗'], 'They saw names|called the police', 'into ＝入去入面：夾硬入去，所以要報警。'], ['Watch out for', 25, ['小心', '睇錶', '等人'], 'that seem to come from us', '有人扮佢哋，所以叫你小心。'], ['When in doubt', 7, ['有懷疑嗰陣', '一定要', '得閒嗰陣'], 'seem to come from us', 'doubt ＝懷疑。唔知真定假嗰陣。'], ['hang up', 25, ['收線', '掛起件衫', '等陣'], 'call the number', '收咗線，先至再打正確嗰個電話。'], ['win back', 25, ['贏返', '退貨', '輸咗'], 'truly sorry', 'back ＝返：失去咗你嘅信任，想攞返。']],
        q: [['封 email 話你知乜？', '有人偷睇咗客人資料', '你中咗獎', '你要俾錢', 1], ['邊樣冇俾人睇到？', '密碼', '電話號碼', '電郵', 2], ['有人自稱 ShopNest 問你攞驗證碼，點做？', '收線，打收據個電話', '即刻俾佢', '回覆電郵', 8]] },
      { k: 'line', t: '電動車多咗幾多', head: 'Quiet Cars, Fast Change', cap: 'Electric cars in every 100 new cars sold in the world', pre: '', pic: 'car graph', b: `
M In 2020,|S only four in every hundred new cars|V were|C electric.=2020 年，每一百架新車得四架係電動。
M Four years later,|S it|V was|C more than one in five.=四年後，五架入面多過一架。

# 2020|4=2020 年，每 100 架有 4 架
# 2021|9=2021 年，每 100 架有 9 架
# 2022|14=2022 年，每 100 架有 14 架
# 2023|18=2023 年，每 100 架有 18 架
# 2024|22=2024 年，每 100 架有 22 架

S Cheaper batteries|V are|C the *driving force*|A behind the change.=電池平咗，係背後嘅推動力。
S Drivers|V save|O money on oil,|- and|S cities|V *benefit from*|O cleaner air.=司機慳返油錢，城市就有乾淨啲嘅空氣。
- Still,|S not everyone|V is|C *convinced*.=不過唔係個個都信服。
S Charging|V takes|M longer than buying petrol,|- and|S old batteries|V are|C hard to *dispose of*.=充電耐過入油，舊電池又難處理。
M For people in tall buildings,|S finding a plug|V can be|C the hardest part of all.=對住高樓嘅人嚟講，搵個插頭可能先係最難。`,
        w: [['driving force', 17, ['推動力', '揸車技術', '警察'], 'behind the change', '唔關揸車事：喺後面推住個改變嘅力。'], ['benefit from', 7, ['得到好處', '埋怨', '付錢'], 'cleaner air', '空氣乾淨咗，城市有著數。'], ['convinced', 15, ['信服', '開車', '擔心'], 'Still', 'Still 轉彎：前面講好處，後面有人唔信。'], ['dispose of', 19, ['掉走，處理', '買返嚟', '充電'], 'old batteries', '講舊電池，煩惱就係點樣掉。']],
        q: [['篇文講緊乜趨勢？', '電動車愈嚟愈多', '油價跌咗', '單車多咗', 1], ['2022 年每一百架新車，幾多架係電動？', '14', '9', '22', 4], ['住高樓嘅人最煩惱乜？', '搵位充電', '冇車牌', '太嘈', 11]] },
      { k: 'news', t: '把聲係假嘅', head: 'It Sounded Like My Daughter', pic: 'phone question', b: `
- "Mum, I've had an accident.|S I|V need|O money|M *right away*."=「阿媽，我撞咗車，即刻要錢。」
S Mrs Lam|V knew|O that voice.|S It|V was|C her daughter's.=林太認得把聲，係佢個女。
S She|V was about to send|O $40,000|M when her real daughter walked in.=佢就嚟匯出四萬蚊，真個女就行入嚟。
S The voice on the phone|V was|C a machine.=電話入面把聲，原來係部機器。

M Today,|S a computer|V can copy|O a voice|M from a few seconds of video.=而家電腦用幾秒片就抄到一把聲。
S The *fake*|V sounds|C so real|N that even family members *fall for* it.=假聲真到連屋企人都會中招。
S You|V cannot always hear|O the difference,|- but|S you|V can protect|O yourself.=你未必聽得出分別，但可以保護自己。

- First,|V *agree on*|O a secret word|A with your family.=第一，同屋企人約定一個暗號。
- Second,|V slow down.|S Anyone who *rushes* you|V is|C probably lying.=第二，慢慢嚟。催你嘅人多數講大話。
- Third,|V hang up|- and|V call|O the number you know.=第三，收線，再打你識嗰個電話。
S The machines|V are getting|C better,|- so|S we|V must, too.=機器愈嚟愈叻，所以我哋都要。`,
        w: [['right away', 7, ['即刻', '右邊行開', '聽日'], 'an accident', '撞咗車咁急，要錢梗係即刻要。'], ['fake', 20, ['假嘢', '魚', '首歌'], 'can copy a voice', 'the fake 指返上一句抄返嚟嗰把聲。'], ['fall for', 25, ['中招，信咗', '跌親', '鍾意秋天'], 'sounds so real', '假聲太似真，結果連屋企人都信咗。'], ['agree on', 7, ['約定', '反對', '唱出'], 'with your family', '同屋企人一齊決定一個暗號。'], ['rushes', 15, ['催', '幫', '多謝'], 'slow down', '叫你慢啲，相反嗰邊就係有人催你。']],
        q: [['篇文想你小心乜？', 'AI 扮人聲嘅騙案', '唱歌太大聲', '亂過馬路', 5], ['林太點解冇俾到錢？', '真個女行咗入嚟', '銀行閂門', '佢冇錢', 2], ['邊樣唔係篇文教嘅方法？', '即刻匯錢', '約定暗號', '收線再打過去', 9]] }
    ],
    /* 30 名作 */
    [
      { k: 'tale', t: '北風同太陽', from: 'An old Greek story, told again', head: 'The Wind and the Sun', pic: 'sun leaf', b: `
S The Wind and the Sun|V *fell out*|A over which of them was stronger.=北風同太陽鬧翻咗，爭論邊個犀利啲。
M Just then,|S a traveller|V came|A down the road|A in a thick coat.=啱啱嗰陣，有個著住厚褸嘅旅人行過嚟。
S "The one who gets his coat off|V wins,"|V said|S the Sun.=「邊個令佢除褸，邊個就贏，」太陽話。

S The Wind|V went|M first.|S He|V blew|M as hard as he could.=北風行先，佢出盡力吹。
- But the harder he blew,|- the tighter|S the man|V *held on to*|O his coat.=但佢愈大力吹，個人就愈捉實件褸。
M At last,|S the Wind|V gave up.=最後北風放棄咗。

- Then|S the Sun|V came out|- and|V smiled.=跟住太陽出嚟，笑咗笑。
S The air|V *grew*|C warm.|S The man|V opened|O his coat,|- and soon|S he|V *took it off*.=空氣暖返。個人打開件褸，好快就除咗。
- Never once|V did|S the Sun|V raise|O his voice.=由頭到尾，太陽冇大聲過一句。
S A gentle word|V can do|O what a loud one cannot.=溫柔一句，可以做到大聲做唔到嘅事。`,
        w: [['fell out', 25, ['鬧翻咗', '跌咗出街', '傾掂咗'], 'which of them was stronger', '爭邊個犀利：fall out ＝鬧翻。'], ['held on to', 25, ['捉實', '放手', '舉高'], 'the tighter', 'on ＝繼續唔放：捉實件褸。'], ['grew', 8, ['變得', '種', '長大'], 'warm', 'grow 平時係「長大」。後面跟 warm，就係變得。'], ['took it off', 25, ['除低咗', '起飛咗', '著返'], 'opened his coat', 'off ＝離開個身：將件褸除低。']],
        q: [['個故事教我哋乜？', '溫柔好過用力', '唔好著褸', '風最犀利', 9], ['北風點解輸？', '愈吹，個人捉得愈實', '佢唔肯吹', '個人冇褸', 4], ['太陽點樣贏？', '令空氣變暖', '大聲鬧人', '落雨', 7]] },
      { k: 'speech', t: '夜更嘅多謝', from: 'HARBOUR HOSPITAL', head: 'Thank You, Night Shift', pic: 'mic cup', b: `
- Ladies and gentlemen,|- good evening.=各位來賓，晚安。
M Thirty years ago,|S I|V *turned up*|A at this hospital|M with a bucket|- and|M no idea what to do.=三十年前，我拎住個水桶嚟到呢間醫院，唔知做乜好。
S A nurse|V *took pity on*|O me|- and|V showed|I me|O the way to the kitchen.=有個護士可憐我，帶我去廚房。
S Her name|V is|C Rose,|- and|S she|V is sitting|A over there.=佢叫 Rose，就坐喺嗰邊。

- Never|V have|S I|V met|O such *tireless* people.=我從未見過咁唔知攰嘅人。
S You|V work|M while the city sleeps,|- and|S hardly anyone|V sees|O it.=城市瞓緊覺你哋做嘢，幾乎冇人見到。
- So|V let|O me|V say|O it|M tonight:|S I|V saw|O it.=所以今晚等我講：我見到。
S I|V am not|C good with words.|S My job|V was|N to keep the floors clean.=我唔識講嘢，我份工係抹乾淨地下。
- But|M if the floor is clean,|S nobody|V falls,|- and|S that|V *counts for something*.=但地下乾淨就冇人跌親，咁都有價值。
V Please *raise*|O your cups|A to the night shift.=請舉杯，敬夜更。`,
        w: [['turned up', 25, ['嚟到', '調高', '離開'], 'at this hospital', 'up ＝出現：三十年前嚟到呢度。'], ['took pity on', 26, ['可憐', '取笑', '嬲'], 'showed me the way', '佢唔識路，護士肯帶佢去：可憐佢。'], ['tireless', 2, ['唔知攰', '好攰', '冇車軚'], 'work while the city sleeps', 'tire（攰）＋ less（冇）＝唔知攰。'], ['counts for something', 17, ['有價值', '數到十', '好貴'], 'nobody falls', '唔係數數：令人唔會跌親，有意義。'], ['raise', 8, ['舉起', '加人工', '養大'], 'your cups', 'raise 有幾個解。後面係杯：舉起。']],
        q: [['講嘢嘅人以前做乜？', '清潔', '醫生', '護士', 7], ['佢想多謝邊個？', '夜更嘅同事', '廚房阿姐', '醫院老細', 9], ['Rose 係邊個？', '當年幫過佢嘅護士', '佢太太', '廚師', 2]] },
      { k: 'shop', t: '書評', from: 'BookTalk', head: 'Around the World in Eighty Days', who: 'by Anna', star: 4, pic: 'globe clock', b: `
S Jules Verne|V wrote|O this book|M in 1873,|- yet|S it|V still runs|M like a fast train.=凡爾納 1873 年寫呢本書，但而家讀落仲好似快車咁。
S Mr Fogg|V is|C a rich man who hates being late.|S He|V *bets*|O half his money|N that he can go round the world in eighty days.=霍格先生係個好憎遲到嘅有錢人。佢用一半身家打賭，八十日可以環遊世界。
S He|V *sets out*|M the same night,|M with his servant and a bag full of cash.=佢當晚就出發，帶住僕人同一袋現金。
- But|S a policeman|V is|C *on his tail*.|S He|V is|C sure that Mr Fogg robbed a bank.=但有個警察跟住佢，肯定霍格先生打劫咗銀行。

S Some of the ideas about other countries|V are|C old and unfair,|- and|S I|V did not enjoy|O those pages.=有啲講其他國家嘅觀念又舊又唔公平，嗰幾頁我唔鍾意。
- But|S the last ten pages|V are|C a *masterpiece*.=但最後十頁係傑作。
S I|V thought|N I knew the ending.|S I|V was|C wrong.=我以為估到結局，點知估錯。`,
        w: [['bets', 22, ['打賭', '借', '唔見咗'], 'that he can go round the world', '用半副身家講自己做得到：打賭。'], ['sets out', 25, ['出發', '擺出嚟', '瞓覺'], 'the same night', 'out ＝出去：即晚出發。'], ['on his tail', 17, ['跟住佢', '坐喺尾', '幫佢手'], 'robbed a bank', '人冇尾。警察懷疑佢，一路跟住。'], ['masterpiece', 2, ['傑作', '一件嘢', '敗筆'], 'the last ten pages', 'master（大師）＋ piece（作品）＝傑作。']],
        q: [['寫嘅人覺得本書點？', '好睇，結局估唔到', '好悶', '睇唔明', 5], ['點解警察跟住霍格？', '以為佢打劫銀行', '佢遲到', '佢冇買飛', 3], ['佢唔鍾意邊部分？', '有啲舊觀念唔公平', '結局', '本書太短', 4]] },
      { k: 'poem', t: '詩：夜晚嘅巴士', from: '', head: 'Night Bus', pic: 'bus moon', b: `
S The last bus|V *pulls out*|A of the town,=尾班車駛離個鎮，
S The shops|V have|O their shutters rolled down.=舖頭都落咗閘。
S A boy|V *leans*|O his head|A on the glass,=有個男仔挨個頭喺玻璃度，
- And|S the street lamps|V are|C stars|M as they pass.=街燈經過，好似一粒粒星。

S The driver|V *hums*|O a song from his youth,=司機哼住後生嗰陣嘅歌，
S Half of it|V is|C lost,|S half of it|V is|C truth.=一半唔記得，一半係真。
S An old woman|V *counts out*|O her change.=有個婆婆逐個數散紙。
S The night|V feels|C both friendly and strange.=呢晚又親切又陌生。

S Nobody|V speaks,|- and|S nobody|V knows=冇人出聲，亦冇人知，
- How far|S every other one|V goes.=其他人要去幾遠。
- But|S we|V lean|A the same way|A at each *bend*,=但每個彎，我哋都側向同一邊，
- Like strangers|D who might be a friend.=好似可能會做朋友嘅陌生人。`,
        w: [['pulls out', 25, ['駛離', '拉出嚟', '停低'], 'The last bus', '巴士 pull out ＝駛出去，離開個鎮。'], ['leans', 22, ['挨住', '撞爛', '洗'], 'on the glass', '個頭喺玻璃上面：挨住。'], ['hums', 26, ['哼住', '揸住', '鬧'], 'a song', '同「歌」做朋友，把口唔使開：哼。'], ['counts out', 25, ['逐個數', '數漏', '掉走'], 'her change', 'change 係散紙：逐個攞出嚟數。'], ['bend', 19, ['彎位', '車站', '橋'], 'we lean the same way', '架車轉彎，個個人先會側埋一邊。']],
        q: [['首詩講緊乜？', '尾班車上面嘅人', '朝早返工', '揸車比賽', 0], ['車上面啲人識唔識對方？', '唔識', '好熟', '係一家人', 8], ['最後兩句想講乜？', '陌生人都有啲連繫', '架車壞咗', '佢哋打交', 10]] },
      { k: 'speech', t: '夜校畢業演講', from: 'CITY COLLEGE EVENING SCHOOL', head: 'The Last Lesson', pic: 'cap star', b: `
- Good evening, friends.=各位朋友，晚安。
M Two years ago,|S I|V could not read|O a letter from my son's school.=兩年前，我連個仔學校封信都睇唔明。
S I|V *made up*|O an excuse|- and|V asked|O him|N to read it to me.=我作咗個藉口，叫佢讀俾我聽。
S He|V was|C nine.|S He|V knew.=佢九歲，佢知㗎。

M That night,|S I|V signed up for|O this class.=嗰晚我就報咗呢個班。
- Not once|V did|S our teacher|V laugh|A at our mistakes,|- and|S we|V made|O plenty.=老師一次都冇笑過我哋啲錯，而我哋錯過好多。
S She|V taught|I us|N to guess, to look around the word, and to *keep going*.=佢教我哋估，睇生字周圍，然後繼續讀落去。
S "You|V do not need|O every star,"|S she|V said,|- "to *find your way* home."=「唔使睇到每粒星，」佢話：「都搵到路返屋企。」

M Last week,|S a new letter|V came,|- and|S I|V read|O it|A to my son.=上星期有封新信嚟，我讀咗俾個仔聽。
S It|V said|N that he had won a prize for reading.=封信話佢攞咗閱讀獎。
S I|V had to stop|M *halfway*,|- and|M not because of the English.=我讀到一半要停低，唔係因為英文難。
S The door|V is|C open|M now.|V Let us not *hang about*.|- Thank you.=道門而家開咗，唔好企喺度喇。多謝。`,
        w: [['made up', 25, ['作出嚟', '化咗妝', '和好咗'], 'an excuse', '後面係藉口：作出嚟嘅。'], ['keep going', 7, ['繼續落去', '走咗去', '停低'], 'to guess, to look around the word', '估完、睇完周圍，唔好停。'], ['find your way', 17, ['搵到路', '迷路', '起條路'], 'every star|home', '用星做比喻：唔使識晒，都去到目的地。'], ['halfway', 2, ['一半嗰陣', '半價', '開始之前'], 'had to stop', 'half（一半）＋ way（路）＝中途。'], ['hang about', 25, ['企喺度唔郁', '掛起', '出發'], 'The door is open', '門開咗，唔好仲企喺度：行出去啦。']],
        q: [['講嘢嘅人係邊個？', '讀完夜校嘅家長', '佢個仔', '老師', 4], ['老師教佢點讀英文？', '唔識就估，繼續讀', '逐個字查字典', '背晒啲字', 6], ['佢點解讀到一半停低？', '太感動', '唔識啲字', '個仔叫佢停', 10]] }
    ]
  ];

  const words = [
    /* 25 群組 */
    [
      { n: '應承定推', w: ['count me in|-|預埋我|Count me in for Saturday.|星期六預埋我。', 'sort out|V|搞掂|I will sort out the tickets.|我會搞掂啲飛。', 'look forward to|V|好期待|We look forward to the trip.|我哋好期待個旅行。', 'it depends|-|睇情況|It depends on the weather.|要睇天氣。', 'never mind|-|唔緊要|Never mind, we can go next week.|唔緊要，下星期去都得。', 'change your mind|V|改變主意|You can change your mind later.|你之後可以改變主意。', 'let down|V|令人失望|I will not let down my team.|我唔會令隊友失望。', 'make sure|V|確保|Make sure you bring water.|記得一定要帶水。'] },
      { n: '約人', w: ['hang out|V|一齊玩|We hang out every Friday.|我哋逢星期五一齊玩。', 'catch up|V|敘舊；追返|Let us catch up over coffee.|飲杯咖啡敘吓舊啦。', 'show up|V|出現，嚟到|Did Ken show up last night?|阿 Ken 琴晚有冇嚟到？', 'end up|V|最後變成|We always end up at the same cafe.|我哋最後次次都係去同一間 cafe。', 'pick up|V|接；執起；學到|I will pick up the cake.|我會去攞個蛋糕。', 'drop off|V|放低；送到|Can you drop off the keys?|你可唔可以送啲鎖匙過嚟？', 'on my way|M|嚟緊|I am on my way.|我嚟緊。', 'set off|V|出發|We set off at eight.|我哋八點出發。'] },
      { n: '傾偈字', w: ['mention|V|提起|Do not mention the party.|唔好提起個派對。', 'option|O|選擇|We have another option.|我哋仲有第二個選擇。', 'decision|O|決定|That was a hard decision.|嗰個決定好難做。', 'probably|M|多數，可能|It will probably rain.|多數會落雨。', 'definitely|M|一定|I will definitely come.|我一定會嚟。', 'available|C|得閒；有得用|Are you available on Sunday?|你星期日得唔得閒？', 'reply|V|回覆|Please reply by noon.|請中午前回覆。', 'plenty of|D|好多|We have plenty of time.|我哋有好多時間。'] },
      { n: '夾錢', w: ['split|V|分開；夾|Let us split the bill.|我哋夾錢埋單啦。', 'owe|V|欠|I owe you fifty dollars.|我欠你五十蚊。', 'pay back|V|還錢|I will pay back the money.|我會還返啲錢。', 'work out|V|計清楚；諗通|We need to work out the cost.|我哋要計清楚幾多錢。', 'add up|V|加埋|Add up all the numbers.|將啲數全部加埋。', 'each other|O|互相|We help each other.|我哋互相幫手。', 'in total|M|總共|It is $600 in total.|總共六百蚊。', 'in advance|M|預先|Please pay in advance.|請預先俾錢。'] }
    ],
    /* 26 求職 */
    [
      { n: '請人廣告', w: ['look for|V|搵緊|We look for people who care.|我哋搵有心嘅人。', 'experience|O|經驗|She has ten years of experience.|佢有十年經驗。', 'previous|D|之前嘅|My previous boss was kind.|我之前個老細好好人。', 'position|O|職位|This position is full-time.|呢個職位係全職。', 'responsibility|O|責任|Safety is my responsibility.|安全係我嘅責任。', 'salary|O|人工|The salary is good.|人工唔錯。', 'benefit|O|福利；好處|Free lunch is a benefit.|免費午餐係一項福利。', 'good at|C|擅長|He is good at fixing things.|佢好識整嘢。'] },
      { n: '寫履歷', w: ['in charge of|C|負責管|I am in charge of the kitchen.|我負責管個廚房。', 'deal with|V|處理|I deal with customers every day.|我日日都要應付客人。', 'set up|V|設立；裝好|They set up a small shop.|佢哋開咗間細舖。', 'carry out|V|進行|We carry out safety checks.|我哋會進行安全檢查。', 'take over|V|接手|Who will take over the shop?|邊個會接手間舖？', 'achieve|V|做到（目標）|You can achieve your goal.|你做得到你個目標。', 'organise|V|安排，組織|She will organise the party.|佢會安排個派對。', 'successful|C|成功|The event was successful.|個活動好成功。'] },
      { n: '見工', w: ['interview|O|面試；訪問|My interview is at ten.|我十點面試。', 'used to|V|以前成日|I used to drive a taxi.|我以前揸的士。', 'would rather|V|寧願|I would rather work at home.|我寧願喺屋企做嘢。', 'pressure|O|壓力|She works well under pressure.|佢有壓力都做得好好。', 'strength|O|強項；力氣|Patience is my strength.|有耐性係我嘅強項。', 'weakness|O|弱點|Everyone has a weakness.|個個都有弱點。', 'situation|O|情況|This is a difficult situation.|呢個情況好棘手。', 'take part in|V|參加|Did you take part in the race?|你有冇參加個比賽？'] },
      { n: '入職', w: ['colleague|S|同事|My colleague helped me.|我同事幫咗我。', 'schedule|O|時間表|Check the schedule first.|睇咗時間表先。', 'as well as|-|同埋，仲有|She speaks French as well as English.|佢識英文，仲識法文。', 'get along with|V|夾得嚟|I get along with my boss.|我同老細夾得嚟。', 'take on|V|承擔，接受|Do not take on too much work.|唔好接咁多嘢做。', 'hand in|V|交|Hand in the form by Friday.|星期五之前交張表。', 'opportunity|O|機會|This is a great opportunity.|呢個係好好嘅機會。', 'overtime|O|加班|We get paid for overtime.|我哋加班有錢收。'] }
    ],
    /* 27 申請 */
    [
      { n: '填表', w: ['fill in|V|填寫|Please fill in this form.|請填寫呢張表。', 'capital letters|O|大楷|Write your name in capital letters.|用大楷寫你個名。', 'attach|V|附上|Please attach a photo.|請附上一張相。', 'identity|O|身份|We must check your identity.|我哋要核對你身份。', 'purpose|O|目的|What is the purpose of your visit?|你嚟嘅目的係乜？', 'section|A|部分|Skip this section.|跳過呢部分。', 'complete|V|填好；完成|Complete both pages.|兩頁都要填好。', 'provide|V|提供|Please provide your address.|請提供你嘅地址。'] },
      { n: '簽證', w: ['visa|O|簽證|Do I need a visa?|我使唔使簽證？', 'valid|C|有效|My passport is still valid.|我本護照仲有效。', 'according to|M|根據|According to the rules, you must sign.|根據規矩，你一定要簽名。', 'check in|V|登記入住；報到|We check in at three.|我哋三點登記入住。', 'abroad|A|喺外國|My son studies abroad.|我個仔喺外國讀書。', 'document|O|文件|Bring every document.|所有文件都要帶。', 'as long as|M|只要|Stay as long as you like.|你想留幾耐都得。', 'entry|O|入境；入場|Entry is free for children.|細路免費入場。'] },
      { n: '保險', w: ['insurance|O|保險|Do you have travel insurance?|你有冇旅遊保險？', 'claim|V|索償；自己話|You can claim for a lost bag.|唔見咗行李可以索償。', 'cover|V|包；遮住|Does it cover my phone?|包唔包埋我部電話？', 'risk|O|風險|There is a small risk.|有少少風險。', 'belongings|O|隨身物品|Look after your belongings.|睇住你啲隨身物品。', 'break down|V|壞咗；分解|Old cars often break down.|舊車成日壞。', 'make up for|V|補償|We will make up for the delay.|我哋會補償返延誤。', 'in case|M|以防|Take a coat in case it rains.|帶件褸，以防落雨。'] },
      { n: '條款細字', w: ['apart from|M|除咗|Apart from Monday, we open every day.|除咗星期一，我哋日日開。', 'no longer|M|唔再|He no longer works here.|佢冇再喺度做。', 'up to|M|最多，直到|You can bring up to two bags.|你最多可以帶兩個袋。', 'at least|M|最少|Sleep at least seven hours.|最少瞓七個鐘。', 'whether|-|係咪；無論|I wonder whether it is true.|唔知係咪真呢。', 'exception|O|例外|There is only one exception.|得一個例外。', 'subject to|C|可能會；要視乎|Prices are subject to change.|價錢可能會改。', 'in full|M|全數|Pay the bill in full.|將張單全數找清。'] }
    ],
    /* 28 地球 */
    [
      { n: '天災', w: ['flood|S|水浸|The flood closed the road.|水浸封咗條路。', 'drought|S|旱災|The drought lasted two years.|旱災維持咗兩年。', 'earthquake|S|地震|The earthquake woke everyone.|地震搖醒晒所有人。', 'warning|O|警告|Did you hear the warning?|你聽唔聽到個警告？', 'die out|V|絕種|Many birds may die out.|好多雀可能會絕種。', 'run out of|V|用晒|We may run out of water.|我哋可能會用晒啲水。', 'at risk|C|有危險|Millions of homes are at risk.|幾百萬個家有危險。', 'shut down|V|關閉|They had to shut down the airport.|佢哋要關閉機場。'] },
      { n: '垃圾', w: ['rubbish|O|垃圾|Put the rubbish outside.|將啲垃圾放出面。', 'recycle|V|循環再造|We recycle paper and glass.|我哋回收紙同玻璃。', 'reuse|V|再用|You can reuse this bag.|呢個袋可以再用。', 'get rid of|V|掉走，擺脫|How can I get rid of this sofa?|我點樣掉走呢張梳化？', 'cut down on|V|減少|We must cut down on plastic.|我哋要少用膠。', 'give away|V|送走|I give away old clothes.|我會送走啲舊衫。', 'container|A|容器|Bring your own container.|自備容器。', 'second-hand|C|二手|My desk is second-hand.|我張枱係二手嘅。'] },
      { n: '動物', w: ['creature|S|生物|What a strange creature!|好古怪嘅生物！', 'nest|A|巢|The bird sits on its nest.|隻雀坐喺個巢上面。', 'insect|S|昆蟲|An insect has six legs.|昆蟲有六隻腳。', 'wing|O|翼|One wing was hurt.|有一隻翼受咗傷。', 'hunt|V|打獵，捕食|Cats hunt at night.|貓夜晚出嚟捕食。', 'feed on|V|食…為生|Owls feed on mice.|貓頭鷹食老鼠為生。', 'look after|V|照顧|Who will look after the dog?|邊個會照顧隻狗？', 'survive|V|生存落嚟|Few plants survive here.|好少植物喺度生存到。'] },
      { n: '長文常客', w: ['gradually|M|慢慢，逐步|The sky gradually turned pink.|天色慢慢變粉紅。', 'particular|D|特定，某個|Is there a particular reason?|有冇特別原因？', 'various|D|各種|We grow various vegetables.|我哋種各種蔬菜。', 'solution|O|解決方法|There is a simple solution.|有個簡單嘅解決方法。', 'impact|O|影響|Plastic has a big impact on fish.|膠對魚影響好大。', 'due to|M|因為|The match stopped due to rain.|因為落雨，場波停咗。', 'in order to|M|為咗|I run in order to stay fit.|我跑步係為咗保持健康。', 'a number of|D|好幾個|A number of shops are closed.|有好幾間舖閂咗。'] }
    ],
    /* 29 科技 */
    [
      { n: '人工智能', w: ['artificial intelligence|S|人工智能|Artificial intelligence can write songs.|人工智能識寫歌。', 'technology|S|科技|Technology changes fast.|科技變得好快。', 'develop|V|開發；發展|They develop new games.|佢哋開發新遊戲。', 'process|O|過程|It is a slow process.|呢個過程好慢。', 'pattern|O|規律；花紋|Can you see the pattern?|你睇唔睇到個規律？', 'accurate|C|準確|The map is accurate.|張地圖好準確。', 'rely on|V|依靠|Do not rely on your phone.|唔好依靠部電話。', 'figure out|V|諗通，搞清楚|I cannot figure out this machine.|我搞唔清楚呢部機點用。'] },
      { n: '電動車', w: ['electric|D|電動|An electric bus is quiet.|電動巴士好靜。', 'vehicle|S|車輛|No vehicle may park here.|任何車輛都唔准泊喺度。', 'distance|O|距離|The distance is ten miles.|距離係十英里。', 'efficient|C|有效率|The new engine is efficient.|新引擎好有效率。', 'speed up|V|加快|This will speed up the work.|咁樣會加快進度。', 'slow down|V|減慢|Please slow down near schools.|近學校請慢駛。', 'take off|V|起飛；除低|The plane will take off soon.|架飛機就嚟起飛。', 'go wrong|V|出錯|What can go wrong?|可以出咩錯吖？'] },
      { n: '網上討論', w: ['in my opinion|M|我認為|In my opinion, it is too long.|我認為太長喇。', 'to be honest|M|老實講|To be honest, I did not read it.|老實講，我冇睇。', 'make sense|V|合理，講得通|These rules make sense.|呢啲規矩好合理。', 'have a point|V|講得有道理|I think you have a point.|我覺得你講得有道理。', 'no wonder|-|唔怪得|No wonder you are tired.|唔怪得你咁攰。', 'point out|V|指出|Let me point out one thing.|等我指出一點。', 'as if|-|好似|He talks as if he knows.|佢講到好似好識咁。', 'reaction|O|反應|What was her reaction?|佢有乜反應？'] },
      { n: '好處同擔心', w: ['concern|O|擔心嘅事|Safety is our main concern.|我哋最擔心安全。', 'potential|O|潛力|This idea has potential.|呢個諗法有潛力。', 'security|O|保安，安全|Airport security is slow today.|今日機場保安檢查好慢。', 'permission|O|批准|Ask for permission first.|問咗准先。', 'addicted|C|上癮|He is addicted to his phone.|佢玩電話上咗癮。', 'convenient|C|方便|The shop is convenient.|間舖好方便。', 'keep up with|V|跟得上|I cannot keep up with the news.|我跟唔上啲新聞。', 'up to date|C|最新|Keep your phone up to date.|部電話要保持最新。'] }
    ],
    /* 30 名作 */
    [
      { n: '講故事', w: ['once upon a time|M|好耐以前|Once upon a time, there was a king.|好耐以前，有個國王。', 'turn out|V|結果係|Things will turn out fine.|結果會冇事嘅。', 'come across|V|撞見，偶然搵到|You may come across a bear.|你可能會撞見隻熊。', 'find out|V|發現，查出|How did you find out?|你點樣發現㗎？', 'give up|V|放棄|Never give up.|永遠唔好放棄。', 'at last|M|終於|At last, the rain stopped.|雨終於停喇。', 'all of a sudden|M|突然之間|All of a sudden, the lights went out.|突然之間，啲燈熄晒。', 'beg|V|乞；求|I beg you to stay.|我求你留低。'] },
      { n: '性格', w: ['greedy|C|貪心|The greedy man wanted more.|個貪心嘅人想要更多。', 'generous|C|大方|She is generous with her time.|佢好肯俾時間人。', 'selfish|C|自私|That was a selfish thing to do.|咁做好自私。', 'wise|C|有智慧|My grandmother is wise.|我婆婆好有智慧。', 'foolish|C|愚蠢|It was a foolish mistake.|嗰個錯好蠢。', 'patient|C|有耐性|Please be patient with me.|請對我有耐性啲。', 'look up to|V|敬重|Children look up to her.|細路哋好敬重佢。', 'make fun of|V|取笑|Do not make fun of him.|唔好取笑佢。'] },
      { n: '演講', w: ['ladies and gentlemen|I|各位來賓|Ladies and gentlemen, welcome!|各位來賓，歡迎！', 'courage|O|勇氣|It takes courage to say no.|講「唔好」要有勇氣。', 'believe in|V|相信（人）|I believe in you.|我相信你。', 'look back|V|回望|When I look back, I smile.|我回望過去，會笑。', 'stand up for|V|企出嚟撐|Stand up for your friends.|企出嚟撐你啲朋友。', 'make a difference|V|帶嚟改變|One person can make a difference.|一個人都可以帶嚟改變。', 'grateful|C|感激|I am grateful for your help.|好感激你幫手。', 'struggle|V|捱；掙扎|Many families struggle in winter.|好多家庭冬天捱得好辛苦。'] },
      { n: '傾書', w: ['author|S|作者|The author is only twenty.|作者得二十歲。', 'chapter|O|一章|I read one chapter a night.|我一晚讀一章。', 'moral|O|寓意，道理|What is the moral of the story?|個故事嘅寓意係乜？', 'meaning|O|意思|I like the meaning of this word.|我鍾意呢個字嘅意思。', 'express|V|表達|Music can express love.|音樂可以表達愛。', 'imagine|V|想像|Imagine a world without cars.|想像一個冇車嘅世界。', 'bring back|V|勾起；帶返|Old songs bring back memories.|舊歌會勾起回憶。', 'in the end|M|最後|They became friends in the end.|佢哋最後做咗朋友。'] }
    ]
  ];

  /* ───── 長文搵位：唔使由頭讀到尾，掃一眼就搵到要嗰段 ───── */
  const longs = [
    /* 25 */
    { t: '一班人去旅行', from: 'WEEKEND MAGAZINE', head: 'How to Travel With Friends and Still Be Friends', pic: 'plane people',
      tip: ['睇小標題', '長文唔使由頭讀起。先掃一次小標題，搵到要嗰段，先至慢慢讀。'], dm: [0, 'h'],
      s: [
        ['Start with money, not maps', '先講錢，後睇地圖', `
Most groups begin by choosing a place.=大部分人一開始就揀地方。
That is a mistake.=咁係錯嘅。
First, ask everyone how much they can spend.=首先，問晒每個人可以使幾多錢。
One friend may want a hotel by the sea, while another is still paying back a loan.=有個朋友可能想住海邊酒店，而另一個仲還緊債。`],
        ['Give each person one job', '一人一份工', `
If everyone is in charge, nobody is.=個個都話事，即係冇人話事。
Let one person book the beds, another find the food and a third keep the receipts.=一個訂房，一個搵嘢食，一個儲收據。
Nobody should do it all, or they will end up angry.=唔好得一個人做晒，否則佢最後會好嬲。`],
        ['Leave some empty time', '留啲空白時間', `
You do not have to be together all day.=唔使成日都黐埋一齊。
Plan one thing for the morning and one for the evening.=朝早安排一樣，夜晚安排一樣就夠。
In between, let people walk around, sleep or just sit down.=中間等大家周圍行、瞓吓，或者淨係坐低。`],
        ['Talk about trouble before it comes', '麻煩未嚟就傾定', `
What if someone falls ill, or a flight is called off?=如果有人病咗，或者航班取消咗點算？
Agree on a plan now, while everyone is still calm.=趁大家仲冷靜，而家就傾定。
Write it in the group chat, so that no one can say they did not know.=寫喺群組，咁就冇人可以話唔知。`],
        ['Say thank you, then pay', '講多謝，跟住找數', `
Work out the money within a week of getting home.=返到屋企一個星期內計好條數。
The longer you wait, the harder it is to ask.=等得愈耐，愈難開口。
And do not forget to thank the person who kept the receipts!=仲有，唔好唔記得多謝儲收據嗰位！`]
      ],
      q: [['sec', '想知點樣分工，睇邊段？', 1], ['sec', '有人病咗點算？睇邊段？', 3], ['head', 2, ['Leave some empty time', 'Buy a bigger bag', 'Never go to sleep']],
        ['line', '作者話第一步應該做乜？', 0, 2, '見到 First 就知係第一步：問大家可以使幾多錢。'], ['line', '幾時應該計好條數？', 4, 0, 'within a week ＝一個星期之內。'], ['line', '點解要寫喺群組？', 3, 2, 'so that 後面就係原因：等冇人可以話唔知。'],
        ['sum', '成篇文想講乜？', '出發前傾好，先唔傷感情', '自己一個去最好', '平酒店點樣揀']] },
    /* 26 */
    { t: '你份履歷去咗邊', from: 'JOB WEEKLY', head: 'What Really Happens to Your CV', pic: 'letter clock',
      tip: ['睇頭尾兩句', '一段嘅大意，多數喺第一句或者最尾一句。趕時間就先讀呢兩句。'], dm: [1, 'e'],
      s: [
        ['Seven seconds', '七秒鐘', `
You may spend a whole weekend on your CV.=你可能用成個週末寫份履歷。
The person who opens it may give it less than ten seconds.=打開佢嘅人，可能睇唔夠十秒。
One study found that the first look took about seven seconds.=有個研究發現，第一眼大約睇七秒。`],
        ['What the eyes look for', '對眼搵乜', `
In those seconds, the eyes jump around the page.=嗰幾秒，對眼喺頁面跳嚟跳去。
They go to your last job, the dates and your school.=佢哋會望你上一份工、日期同學校。
Long paragraphs are skipped.=長篇大論會跳過。
So put the important facts on the left, where the eyes land first.=所以重要嘢要放左邊，因為對眼先望嗰度。`],
        ['A computer may read it first', '電腦可能睇先', `
Many big companies let a computer sort the CVs.=好多大公司俾電腦篩選履歷。
It looks for words from the job ad.=佢會搵請人廣告出現過嘅字。
If the ad says "customer service" and you write "helping people", you may be thrown out.=如果廣告寫「客戶服務」，而你寫「幫人」，就可能俾人篩走。
Use the same words, as long as they are true.=只要係真嘅，就用返一樣嘅字。`],
        ['Numbers speak louder', '數字最有力', `
"I was a good seller" tells the reader nothing.=「我好識賣嘢」等於乜都冇講。
"I sold 300 phones in a month" is hard to forget.=「我一個月賣咗三百部電話」就好難唔記得。
Even small numbers help, such as the size of your team.=細數目都有用，例如你團隊有幾多人。`],
        ['One page is plenty', '一頁就夠', `
You do not need to list every job since school.=唔使將畢業之後每份工都寫晒。
Keep the last ten years and cut out the rest.=留返最近十年，其他刪走。
Then ask a friend to read it for ten seconds and tell you what they remember.=跟住搵個朋友睇十秒，叫佢講返記得乜。`]
      ],
      q: [['sec', '邊段講電腦揀人？', 2], ['sec', '想寫得有說服力啲，睇邊段？', 3], ['head', 4, ['One page is plenty', 'Write ten pages', 'Go back to school']],
        ['line', '第一眼大約睇幾耐？', 0, 2, '搵數字：about seven seconds。'], ['line', '重要嘢應該放喺邊？', 1, 3, 'So 後面係建議：放左邊。'], ['line', '點樣試吓份履歷得唔得？', 4, 2, '俾朋友睇十秒，問佢記得乜。'],
        ['sum', '成篇文想講乜？', '履歷要短、清楚、有數字', '用 AI 寫晒成份就得', '履歷愈長愈好']] },
    /* 27 */
    { t: '細字點樣讀', from: 'MONEY MATTERS', head: 'The Small Print: A Reader\'s Guide', pic: 'lens list',
      tip: ['搵數字', '要搵日期、錢、限期，唔使讀字。對眼淨係搵數字同 $，成頁一秒就掃完。'], dm: [1, '\\$\\d+|\\d+'],
      s: [
        ['Why it is so long', '點解咁長', `
Companies must tell you the rules, but they do not have to make it easy.=公司一定要話你知規矩，但唔一定要寫到易明。
One study said that reading every privacy notice you meet would take about 200 hours a year.=有個研究話，如果你撞到嘅私隱聲明篇篇都讀，一年要用大約二百個鐘。
So nobody does, and that is where the trouble starts.=所以冇人會讀，麻煩就由嗰度開始。`],
        ['Look for the money', '搵錢銀', `
First, look for the dollar signs.=首先，搵啲 $ 符號。
A "free" month often turns into $98 a month on day 31.=「免費」一個月，去到第 31 日就成日變做每月 $98。
Find out when you pay, how much, and whether it goes up later.=睇清楚幾時俾錢、俾幾多、之後會唔會加。`],
        ['Look for the way out', '搵走佬門', `
Next, find the words "cancel", "end" and "notice".=跟住，搵 cancel、end 同 notice 呢啲字。
How many days before must you tell them?=要提早幾多日通知佢哋？
Can you do it online, or only by letter?=可以喺網上搞，定係淨係收信？
If the way out is hard to find, that tells you something about the company.=如果連點樣走都咁難搵，你就知間公司係點㗎喇。`],
        ['Watch the little words', '小心啲細字', `
"May" means that they can if they like.=May 即係佢哋鍾意就可以咁做。
"Must" is usually about you.=Must 通常係講你。
"Up to 50% off" might be only 5%.=「最多減五成」可能只係減百分之五。
And "unless" can change everything that came before it.=而 unless 可以推翻前面講過嘅嘢。`],
        ['Before you sign', '簽名之前', `
Take a photo of every page.=每一頁都影低。
Ask them to write down anything they promise you.=佢哋口講應承嘅嘢，叫佢哋寫低。
If someone says there is no time to read it, do not sign it.=如果有人話冇時間俾你讀，就唔好簽。`]
      ],
      q: [['sec', '想知點樣取消，睇邊段？', 2], ['sec', 'may 同 must 有乜分別？睇邊段？', 3], ['head', 1, ['Look for the money', 'Look for a friend', 'Look at the pictures']],
        ['line', '「免費」之後可能會點？', 1, 1, '搵 $ 就搵到：第 31 日開始收 $98。'], ['line', '「最多減五成」可能減幾多？', 3, 2, 'up to ＝最多。實際可能得 5%。'], ['line', '有人催你簽，點做？', 4, 2, '話冇時間俾你讀，就唔好簽。'],
        ['sum', '成篇文想講乜？', '簽之前，搵啱重點嚟睇', '細字唔使理', '公司實會幫你']] },
    /* 28 */
    { t: '世上最遠嘅旅程', from: 'WILD WORLD', head: 'The Longest Journey on Earth', pic: 'globe leaf',
      tip: ['跳過例子', '見到 for example、such as，就知後面係例子。趕時間可以跳過，大意唔會變。'], dm: [4, 'for example, .*?nest', 'mk4'],
      s: [
        ['A small bird with a big plan', '細細隻，大計劃', `
The Arctic tern weighs about 100 grams, less than a cup of tea.=北極燕鷗大約重一百克，輕過一杯茶。
Yet no animal on earth travels further.=但地球上冇動物飛得遠過佢。
Every year, it flies from the top of the world to the bottom, and back again.=佢每年由世界最北飛到最南，再飛返去。`],
        ['Seventy thousand kilometres', '七萬公里', `
How do we know?=我哋點知？
Scientists tied tiny machines to the legs of some birds in Greenland and Iceland.=科學家喺格陵蘭同冰島，將好細嘅機器綁喺啲雀隻腳度。
When the birds came home a year later, the numbers were hard to believe.=一年後啲雀返到嚟，啲數字難以置信。
On average, each one had flown about 70,000 kilometres.=平均每隻飛咗大約七萬公里。`],
        ['Why go so far?', '點解飛咁遠？', `
The answer is light.=答案係陽光。
By leaving when the days get short, the bird enjoys two summers a year.=日子一短就走，所以佢一年可以享受兩個夏天。
It probably sees more sun than any other animal.=佢見到嘅太陽，可能多過任何動物。
Long days mean more time to catch fish.=日頭長，捉魚嘅時間就多。`],
        ['The long way is the easy way', '遠路先係易路', `
The birds do not fly in a straight line.=啲雀唔係飛直線。
Instead, they follow the wind in the shape of a huge S.=佢哋跟住風，飛出一個好大嘅 S 字。
It is thousands of kilometres longer, but it saves energy.=咁樣遠咗幾千公里，但慳力。`],
        ['A journey at risk', '有危險嘅旅程', `
The trip depends on finding food along the way.=呢段路要靠沿途搵到嘢食。
As the sea gets warmer, the small fish move away, and the parents have less to bring home.=海水愈嚟愈暖，細魚游走咗，啲雀父母就冇咁多嘢帶返巢。
People can help: for example, by keeping dogs off the beaches where the birds nest.=人類幫到手：例如唔好俾狗走入啲雀起巢嘅沙灘。
A bird may live for thirty years, so in its life it could fly to the moon and back about three times.=一隻雀可以活三十年，所以一世飛嘅路，大約夠嚟回月球三次。`]
      ],
      q: [['sec', '想知佢點解要飛咁遠，睇邊段？', 2], ['sec', '邊段講呢啲雀有乜危險？', 4], ['head', 3, ['The long way is the easy way', 'The birds that cannot fly', 'A new kind of plane']],
        ['line', '佢哋一年平均飛幾多公里？', 1, 3, '搵大數字：70,000 kilometres。'], ['line', '飛 S 字有乜好處？', 3, 2, 'but 後面係重點：遠咗，但慳力。'], ['line', '佢一世飛嘅路有幾長？', 4, 3, '搵 life 同 moon：嚟回月球大約三次。'],
        ['sum', '成篇文想講乜？', '細細隻雀，飛世上最遠嘅路', '雀仔好怕太陽', '科學家整咗部新機器']] },
    /* 29 */
    { t: '電話有冇偷聽你', from: 'TECH FOR EVERYONE', head: 'Is Your Phone Listening to You?', pic: 'phone ear',
      tip: ['搵轉彎字', '長文入面，but、however、the truth is 後面先係重點。眼見到就停低讀清楚。'], dm: [1, 'However'],
      s: [
        ['A strange feeling', '古怪嘅感覺', `
You talk about new shoes with a friend.=你同朋友傾起新鞋。
An hour later, your phone shows you an ad for shoes.=一個鐘後，電話就出咗個鞋廣告。
It feels as if someone is listening.=感覺好似有人偷聽緊。`],
        ['What the tests say', '測試結果', `
In 2018, a team of scientists tested more than 17,000 apps.=2018 年，有隊科學家測試咗超過一萬七千個 app。
They did not find a single one that secretly used the microphone.=佢哋搵唔到有一個偷偷開咪。
However, they did find a few that sent out pictures of the screen.=不過佢哋發現有幾個會將螢幕畫面傳出去。`],
        ['They know enough already', '佢哋一早知夠喇', `
The truth is that they do not need your voice.=其實佢哋唔需要你把聲。
They know where you go, what you search for and how long you look at a picture.=佢哋知道你去邊、搵過乜、一張相望咗幾耐。
They may also know who your friends are.=佢哋仲可能知道你啲朋友係邊個。
If your friend looked up shoes last night, you may get the ad.=如果你朋友琴晚搵過鞋，廣告就可能去到你度。`],
        ['Why it feels like magic', '點解好似魔術', `
You see many ads a day and forget nearly all of them.=你一日見好多廣告，差唔多全部都唔記得。
The one about shoes stays in your mind because you had just talked about them.=鞋嗰個會記得，因為你啱啱先講完。
Our brains love a good story.=我哋個腦最鍾意好故事。`],
        ['Take back some control', '攞返啲控制權', `
Go to your settings and look at each app.=去設定，逐個 app 睇吓。
Does a light really need to know where you are?=一個電筒 app 真係要知道你喺邊咩？
Switch off anything that makes no sense.=唔合理嘅就熄咗佢。
You will still see ads, but they will know you a little less.=你仲會見到廣告，但佢哋會冇咁熟你。`]
      ],
      q: [['sec', '想知點樣保護自己，睇邊段？', 4], ['sec', '科學家試完點講？睇邊段？', 1], ['head', 3, ['Why it feels like magic', 'How to buy shoes', 'Learn to sing']],
        ['line', '有冇搵到偷偷開咪嘅 app？', 1, 1, 'not find a single one ＝一個都搵唔到。'], ['line', '朋友搵過嘅嘢，點樣影響到你？', 2, 3, '朋友搵鞋，廣告可能去到你度。'], ['line', '點解你淨係記得鞋嗰個廣告？', 3, 1, 'because 後面就係原因：啱啱先講完。'],
        ['sum', '成篇文想講乜？', '冇證據偷聽，但佢哋知你好多嘢', '電話日夜都偷聽你', '唔好同朋友傾偈']] },
    /* 30 */
    { t: '最後一塊葉', from: 'From a story by O. Henry (1907), told again in simple words', head: 'The Last Leaf', pic: 'leaf window',
      tip: ['搵人名', '讀故事，先搵人名、時間同地方。邊個、幾時、喺邊跟得到，就唔會蕩失路。'], dm: [2, 'Mr Behrman|Sue|forty years'],
      s: [
        ['Two friends, one cold room', '兩個朋友，一間凍房', `
Sue and Johnsy were young artists in New York.=Sue 同 Johnsy 係紐約嘅年輕畫家。
They shared a cold room at the top of an old house.=佢哋合租舊屋頂樓一間好凍嘅房。
That November, a serious illness went from door to door, and it found Johnsy.=嗰年十一月，有個重病逐家逐戶咁傳，搵到咗 Johnsy。`],
        ['Counting backwards', '倒轉數', `
"She has one chance in ten," said the doctor, "and only if she wants to live."=「佢得一成機會，」醫生話：「仲要佢自己想生存。」
Johnsy lay in bed and looked out of the window.=Johnsy 瞓喺床，望住窗外。
She was counting the leaves on an old plant on the wall: "Six. Now five."=佢數緊牆上舊藤嘅葉：「六塊。而家五塊。」
"When the last one falls, I must go, too," she said.=「最後一塊跌嗰陣，我都要走喇，」佢話。`],
        ['The old man downstairs', '樓下嘅老人', `
Mr Behrman lived below them.=貝爾曼先生住喺佢哋樓下。
For forty years, he had been about to paint a masterpiece, but he had never begun.=四十年嚟，佢成日話就嚟畫幅傑作，但從來冇開始過。
When Sue told him about the leaves, he shouted that it was foolish.=Sue 同佢講起啲葉，佢大叫話好蠢。
But his eyes were wet.=但佢對眼濕晒。`],
        ['The night of the storm', '風雨夜', `
That night, the wind beat on the glass, and the rain did not stop.=嗰晚啲風拍打玻璃，雨冇停過。
In the morning, one leaf was still there.=到咗朝早，仲有一塊葉喺度。
The next day, after another wild night, it was there again.=第二日，又過咗一晚狂風暴雨，佢仲喺度。
"I have been foolish," said Johnsy. "Bring me some soup."=「我真係蠢，」Johnsy 話：「拎啲湯俾我啦。」`],
        ['The masterpiece', '傑作', `
A few days later, the doctor said that Johnsy was safe.=幾日後，醫生話 Johnsy 冇事喇。
But Mr Behrman had died that morning.=但貝爾曼先生嗰朝過咗身。
They had found him with wet shoes, and outside there was a lamp, a ladder and some green paint.=佢哋發現佢嗰陣，佢對鞋濕晒，出面有盞燈、一把梯同啲綠色顏料。
"Look at the leaf," said Sue. "It never moves in the wind. He painted it there on the night the last one fell."=「望吓塊葉，」Sue 話：「幾大風都唔郁。最後一塊跌嗰晚，佢喺嗰度畫返一塊。」`]
      ],
      q: [['sec', '邊段介紹嗰個老畫家？', 2], ['sec', '邊段 Johnsy 開始想食嘢？', 3], ['head', 1, ['Counting backwards', 'A walk in the park', 'Dinner for two']],
        ['line', 'Johnsy 覺得自己幾時會死？', 1, 3, 'When the last one falls ＝最後一塊葉跌嗰陣。'], ['line', '邊句係老人家落雨出過去嘅證據？', 4, 2, '鞋濕、有燈、有梯、有顏料，全部係線索。'], ['line', '邊句揭開真相？', 4, 3, '塊葉唔郁，因為係畫上去嘅。'],
        ['sum', '呢個故事講乜？', '老畫家畫咗塊葉，救返個人', '大風吹走晒啲葉', 'Johnsy 學識煲湯']] }
  ];

  /* ───── 兩份對住睇：真實生活，答案多數要兩份夾埋先有 ───── */
  const duos = [
    /* 25 */
    { t: '搭船去綠島', d: [
      { k: 'chat', t: '群組', from: 'Island Day', who: ['Mei', 'Sam', 'Joyce', 'You'], me: 'D', heads: ['Friday 21:10'], b: `
A>V Let's take|O the 9:30 boat|A to Green Island|M on Sunday.=星期日搭九點半船去綠島啦。
B>S My sister|V is coming, too,|- so|S we|V are|C five.=我家姐都嚟，所以我哋五個人。
C>S I|V have to be|A back in town|M by 5:30.=我五點半之前要返到市區。
A>- Sure.|V Let's bring|O some food.=冇問題，我哋帶啲嘢食啦。
D>V Can|S I|V bring|O my dog?=我可唔可以帶埋隻狗？` },
      { k: 'form', t: '船期', from: 'GREEN ISLAND FERRY', head: 'Sunday Timetable', heads: ['Times', 'Good to know'], b: `
# To the island|8:45 · 10:15 · 12:00=去程：8:45、10:15、12:00
# Back to town|3:00 · 4:30 · 6:00=回程：3:00、4:30、6:00

S The trip|V takes|O 40 minutes.=船程四十分鐘。
S Groups of five or more|V pay|O 20% less.=五人或以上減兩成。
S Dogs|V must stay|A downstairs.=狗一定要留喺下層。` }],
      q: [['佢哋有冇得平啲？', '有，五個人減兩成', '冇，人數唔夠', '有，半價', 1, 3], ['Joyce 最遲要搭幾點船返嚟？', '四點半', '六點', '三點', 2, 1], ['帶狗要留意乜？', '要坐下層', '唔准上船', '要另外買飛', 4, 4]],
      gap: ['群組有一樣嘢同船期唔夾，撳返兩邊嗰句', 0, 0, '群組話搭九點半，但船得 8:45 同 10:15。'] },
    /* 26 */
    { t: '啱唔啱呢份工', d: [
      { k: 'pin', t: '廣告', from: 'GREEN LEAF STORE', head: 'Shop Supervisor', pic: 'leaf shop', b: `
S You|V need|O at least three years in shops.=你要有最少三年店舖經驗。
S You|V must be able to work|M on Sundays.=你一定要星期日返到工。
S Good spoken English|V is|C required.=一定要識講英文。
S You|V will be|C in charge of|O a team of six.=你會管六個人。
S A driving licence|V is|C a plus.=有車牌係加分。` },
      { k: 'cv', t: '履歷', from: 'Ken Ho', head: 'Shop assistant', heads: ['Work', 'About me'], pic: 'man shop', b: `
# 2022 – now|MegaMart, senior assistant=2022 年至今：MegaMart 高級店員
S I|V have worked|A in shops|M for four years.=我喺店舖做咗四年。
S I|V train|O two new staff.=我帶兩個新同事。

S I|V speak|O English|A with customers|M every day.=我日日同客人講英文。
S I|V drive|O the shop van.=我揸店舖架貨車。
S I|V am|C free|M every day except Sunday.=除咗星期日，我日日都得。` }],
      q: [['Ken 夠唔夠經驗？', '夠，佢有四年', '唔夠，得兩年', '冇寫', 0, 1], ['佢有乜係加分？', '識揸車', '識日文', '住得近', 4, 4], ['邊方面佢仲要學？', '管多啲人', '講英文', '喺店舖做嘢', 3, 2]],
      gap: ['有一個條件 Ken 做唔到，撳返兩邊嗰句', 1, 5, '廣告要星期日返工，但 Ken 星期日唔得閒。'] },
    /* 27 */
    { t: '賠唔賠得到', d: [
      { k: 'form', t: '條款', from: 'SafeTrip', head: 'What We Pay', heads: ['How much', 'The rules'], b: `
# Lost bag|up to $5,000=唔見行李：最多 $5,000
# Late flight (6 hours or more)|$500=航班遲到六小時或以上：$500
# Doctor abroad|up to $200,000=喺外國睇醫生：最多 $200,000

S You|V must claim|M within 30 days of coming home.=返嚟之後三十日內要索償。
S We|V do not pay|M for phones left behind.=漏低咗嘅電話，我哋唔賠。
S We|V need|O a receipt|M for everything.=每樣嘢都要有收據。` },
      { k: 'mail', t: '佢封信', from: 'Kelly Ng', sub: 'My claim', b: `
S I|V came|A home|M on 1 July,|- and|S today|V is|C 20 July.=我七月一號返嚟，今日係七月二十號。
S My flight|V left|M eight hours late.=我班機遲咗八個鐘先開。
M On the second day,|S I|V saw|O a doctor|- and|V paid|O $900.=第二日，我睇咗醫生，俾咗 $900。
S I|V left|O my phone|A in a cafe.|S It|V cost|O $4,000.=我漏咗部電話喺 cafe，值 $4,000。
S I|V have|O every receipt|- except the one from the doctor.=除咗醫生嗰張，所有收據我都有。` }],
      q: [['佢夠唔夠時間索償？', '夠，未過三十日', '過咗期', '冇寫日期', 3, 0], ['班機遲到賠幾多？', '$500', '$5,000', '唔賠', 1, 1], ['佢而家最應該做乜？', '搵返醫生張收據', '買部新電話', '再去一次旅行', 5, 4]],
      gap: ['有一樣嘢一定冇得賠，撳返兩邊嗰句', 4, 3, '電話係佢自己漏低，條款寫明唔賠。'] },
    /* 28 */
    { t: '垃圾邊日拎出去', d: [
      { k: 'form', t: '告示', from: 'HILL COURT', head: 'Recycling Days', heads: ['Which day?', 'Rules'], b: `
# Monday|paper and boxes=星期一：紙同紙箱
# Wednesday|glass and cans=星期三：玻璃同罐
# Friday|plastic=星期五：膠

S Everything|V must be|C clean and dry.=全部要乾淨同乾爽。
V Put|O it|A by the back gate|M before 8 a.m.=朝早八點前放喺後門。
S Old clothes|V go|A in the green box|M on any day.=舊衫放綠色箱，邊日都得。` },
      { k: 'note', t: '字條', from: '', b: `
- Hi Sam,|S I|V am|A away|M until Saturday.=Sam，我星期六先返。
V Could|S you|V take out|O the rubbish|M for me?=可唔可以幫我拎垃圾出去？
S The plastic bottles|V are|A under the sink.|S They|V are|C still full of soap.=膠樽喺洗手盆下面，入面仲有梘液。
V Please put|O the newspapers|A by the front door|M on Monday.=星期一請將報紙放喺正門。
S Three glass jars|V are|A on the table.=枱面有三個玻璃樽。
S The old shirts|V are|A in a bag.=啲舊恤衫喺個袋度。` }],
      q: [['啲膠樽要點處理？', '洗乾淨，星期五先放', '即刻放出去', '放綠色箱', 3, 2], ['舊恤衫放邊？', '綠色箱', '後門', '洗手盆下面', 5, 5], ['玻璃樽邊日拎出去？', '星期三', '星期一', '星期五', 1, 4]],
      gap: ['張字條寫錯咗一樣，撳返兩邊嗰句', 4, 3, '告示話放後門，字條寫咗正門。'] },
    /* 29 */
    { t: '廣告同用家', d: [
      { k: 'pin', t: '廣告', from: 'TIMEONE', head: 'The Watch That Does It All', pic: 'clock star', b: `
S The battery|V lasts|M seven days.=電池用得到七日。
V Swim|M with it|- if you like.=你鍾意可以戴住游水。
S It|V works|M with any phone.=乜電話都用得。
S It|V costs|O $999,|D strap included.=$999，連埋錶帶。
V Send|O it|V back|M within 14 days|M if you are not happy.=唔滿意，十四日內可以退貨。` },
      { k: 'shop', t: '評語', from: 'BuyerTalk', head: 'Read This First', who: 'by Joyce', star: 2, pic: 'clock sad', b: `
S I|V bought|O mine|M ten days ago.=我十日前買。
S It|V looks|C great,|- and|S I|V wear|O it|A in the pool.=好靚，我戴住去泳池都得。
S The battery|V is|C dead|M by the second evening.=第二日夜晚就冇晒電。
S The strap|V broke.|S A new one|V costs|O $180.=條帶斷咗，新嘅要 $180。
S It|V took|I me|O an hour|N to connect it to my old phone,|- but|S it|V works.=連去我部舊電話用咗成個鐘，但用得。` }],
      q: [['Joyce 而家仲退唔退到貨？', '退到，未過十四日', '退唔到', '要俾 $180', 4, 0], ['邊樣廣告冇講大話？', '游水都戴得', '電池用七日', '價錢最平', 1, 1], ['加埋條新帶，佢總共要使幾多？', '$1,179', '$999', '$819', 3, 3]],
      gap: ['廣告同用家講法最唔同嗰樣，撳返兩邊嗰句', 0, 2, '廣告話七日，用家話兩日都未夠就冇電。'] },
    /* 30 */
    { t: '嗰晚發生咩事', d: [
      { k: 'news', t: '報紙', head: 'Singer Walks Off Stage', pic: 'mic question', b: `
S The singer Nora Kwan|V walked off|O the stage|M after one song|M last night.=歌手 Nora Kwan 琴晚唱咗一首歌就行落台。
S Fans|V said|N that she looked angry.=歌迷話佢睇落好嬲。
S The hall|V gave|O no reason.=場館冇交代原因。
S Two thousand people|V want|O their money|A back.=兩千人要求退錢。
S She|V has not said|O sorry.=佢冇道歉。` },
      { k: 'letter', t: '佢封信', from: 'NORA KWAN', sub: 'To a friend', pic: 'pen', b: `
S You|V have probably read|O the papers.=你應該睇咗報紙。
S I|V was not|C angry.|S I|V was|C afraid.=我唔係嬲，我係驚。
M During the first song,|S I|V smelled|O smoke|A behind the stage.=唱第一首歌嗰陣，我聞到台後有煙味。
S The manager|V asked|I me|V to say|O nothing,|- so that people would not run.=經理叫我唔好出聲，費事啲人亂跑。
S Everyone|V got out|C safely.|S That|V is|C enough|A for me.=個個都平安走到，對我嚟講已經夠。
S I|V wrote|A to the fans|M to say sorry,|- but|S no paper|V printed|O it.=我寫咗信向歌迷道歉，但冇報紙登。` }],
      q: [['佢點解唱一首就走？', '聞到煙味', '發脾氣', '唔記得歌詞', 0, 2], ['場館點解唔講原因？', '怕啲人亂跑', '乜都唔知', '想慳錢', 2, 3], ['歌迷以為佢嬲，其實佢係？', '驚', '攰', '開心', 1, 1]],
      gap: ['報紙有一句唔啱事實，撳返兩邊嗰句', 4, 5, '報紙話佢冇道歉，其實佢寫咗信，只係冇人登。'] }
  ];

  R.stations.push(...stations);R.tricks.push(...tricks);R.texts.push(...texts);R.words.push(...words);
  R.longs = {};longs.forEach((m, i) => R.longs[25 + i] = m);
  R.duos = {};duos.forEach((m, i) => R.duos[25 + i] = m);
})(window.ENG_ROUTE);
