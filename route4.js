/* ENG Studio 第四程教材：第 19–24 站、估字第 19–24 招、閱讀 30 篇、字庫 24 組、文章骨架 36 段
   格式同 route.js 一樣（句型 23–28 喺 data.js）。全部原創；人名、公司、學校、球隊都係虛構。
   文件多咗七款：slip 學校通告連回條（最後一段係回條）、score 球賽報道（cells 兩隊比分）、qa 訪問（who 受訪嘅人）、
   line 有折線圖嘅文章（pre／unit 單位；# 年份|數字=中文）、sci 科學筆記（fig 插圖個名，喺 index.html 嘅 FIG）、
   plaq 博物館牌（# 年份|事件=中文）、gov 政府單張（fig 插圖）
   maps 文章骨架：k 骨架樣（tree 大意細節、vs 兩邊比、fix 問題方法結果、why 因果鏈、time 時間線、case 講法證據）
     l 兩課，每課 3 段：{ t 題目, h 兩邊個名（vs 先有）, b 一行一句 英文=中文（*字* ＝路牌字）, c [[卡, 位]], q [問題, 啱, 錯, 錯] }
     位：tree m 大意 d 細節；vs a 左 b 右；fix 1–3；why、time 1–4；case c 講法 e 證據 z 結論；x ＝多餘嗰張
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序 */
(R => {
  const stations = [
    { n: '學校', can: '學校通告、課程、成績睇得明，幫到自己同仔女。', st: [23], art: 's19',
      more: ['通告要你簽乜、幾時交', '報讀課程、獎學金條件', '一眼搵到段落嘅大意'] },
    { n: '娛樂', can: '球賽、電影、歌手訪問都睇得明，同人傾得落。', st: [24], art: 's20',
      more: ['邊隊贏、點樣贏', '影評係讚定係彈', '同一樣嘢換咗名都認得'] },
    { n: '生意', can: '公司消息、市場數字，睇得出升定跌、好定壞。', st: [25], art: 's21',
      more: ['折線圖同文字一齊睇', '傾價、簽合約點講', '問題、方法、結果三格搵齊'] },
    { n: '科學', can: '科學文章唔使怕：搵到原因、結果同證據。', st: [26], art: 's22',
      more: ['點解會咁，一步步跟到', '專門字靠因果估得到', '講得返俾細路聽'] },
    { n: '歷史', can: '博物館牌、人物傳記，跟得到邊樣先、邊樣後。', st: [27], art: 's23',
      more: ['文章跳來跳去都排得返次序', '以前點、之後點，一比就明', '舊信、老故事讀得出感情'] },
    { n: '公民', can: '政府、法律、投票嘅文件睇得明，知道自己有乜權。', st: [28], art: 's24',
      more: ['罰款、上訴、投訴信', '法庭新聞邊個話、有乜證據', '兩邊講法，自己判斷'] }
  ];

  /* ───── 估字第 19–24 招 ───── */
  const tricks = [
    { n: '睇個題', idea: '先睇標題、邊個寫、喺邊度見到。場合一定咗，生字嘅意思就收窄晒。',
      ex: ['Swimming lesson: please bring your *goggles*.', '標題講游水堂，要帶嘅就係泳鏡。', 'Swimming lesson'],
      l: [
        { n: '標題話你知', s: [
          ['Fire safety: do not use the *extinguisher* on hot oil.', '防火須知：滾油著火唔好用滅火筒。', ['滅火筒', '洗頭水', '雪櫃'], 'Fire safety', '標題講防火，可以「用喺」火度嘅工具：滅火筒。'],
          ['Lost property: come and claim your *belongings* by Friday.', '失物認領：星期五之前嚟攞返你啲嘢。', ['你嘅物件', '你嘅成績', '你嘅朋友'], 'Lost property', '失物處，叫你嚟攞返嘅就係自己啲嘢。'],
          ['Baby care: change the *nappy* every three hours.', '照顧 BB：每三個鐘換一次尿片。', ['尿片', '電池', '床單'], 'Baby care|every three hours', '照顧 BB，每三個鐘換一次：尿片。'],
          ['Hair salon: a wash and a *trim* for $180.', '髮型屋：洗頭同修剪，$180。', ['修剪', '食飯', '補牙'], 'Hair salon', '髮型屋除咗洗頭，就係剪頭髮。'],
          ['Garden centre: *seeds* are half price this week.', '園藝店：今個星期種子半價。', ['種子', '戲飛', '恤衫'], 'Garden centre', '種花嘅舖頭賣乜？種子。'],
          ['Road works: please follow the *diversion* signs.', '道路工程：請跟改道牌。', ['改道', '餐牌', '價錢'], 'Road works|signs', '掘緊路，牌會叫你行第二條路。']
        ] },
        { n: '邊個講、喺邊度', s: [
          ['"Open wide," said the dentist. "I can see a *cavity*."', '牙醫話：「擘大口。我見到有隻蛀牙。」', ['蛀牙', '細路', '唱片'], 'the dentist', '牙醫喺你個口見到嘅問題：蛀牙。'],
          ['The pilot said we would *land* in ten minutes.', '機師話我哋十分鐘後降落。', ['降落', '買地', '食飯'], 'The pilot', 'land 平時係「地」。機師講，就係降落。'],
          ['The teacher asked us to hand in our *essays* on Monday.', '老師叫我哋星期一交文章。', ['作文', '錢包', '鎖匙'], 'The teacher|hand in', '老師叫你交嘅嘢：功課、作文。'],
          ['"Two adults and one child," I said, and paid the *admission*.', '我話：「兩大一細，」跟住俾入場費。', ['入場費', '醫藥費', '租金'], 'Two adults and one child', '買飛入場先會咁講。'],
          ['The nurse put a clean *bandage* on his knee.', '護士喺佢膝頭包咗塊乾淨繃帶。', ['繃帶', '帽', '蛋糕'], 'The nurse|on his knee', '護士會放喺傷口上面嘅嘢。'],
          ['At the bakery, the smell of fresh *loaves* made me hungry.', '喺麵包舖，新鮮麵包嘅味令我肚餓。', ['大麵包', '樹葉', '報紙'], 'At the bakery', '麵包舖聞到嘅味，一定係麵包。']
        ] }
      ] },
    { n: '換名再講', idea: '英文怕重複。同一樣嘢，第二次會換個叫法。見到 the ＋生字，望返上一句，睇佢講緊邊樣。',
      ex: ['She bought a guitar. The *instrument* cost $2,000.', 'the instrument 指返上一句支結他：樂器。', 'a guitar'],
      l: [
        { n: '同一樣嘢', s: [
          ['A lion escaped last night. Police found the *beast* asleep in a garden.', '琴晚有隻獅子走甩，警察發現隻猛獸喺花園瞓著。', ['猛獸，即係隻獅子', '小偷', '警車'], 'A lion', '隻獅子換咗個名：the beast。'],
          ['He wrote three books. The first *novel* sold a million copies.', '佢寫咗三本書，第一本小說賣咗一百萬本。', ['小說', '電話', '唱片'], 'three books', 'the first novel 就係三本書嘅第一本。'],
          ['We took a small boat. After an hour, the *vessel* began to leak.', '我哋坐咗隻細船，一個鐘後隻船開始入水。', ['船', '架車', '個樽'], 'a small boat', '入緊水嘅就係頭先隻船。'],
          ['Snow and ice covered the roads. The *conditions* were dangerous.', '雪同冰蓋住條路，路面情況好危險。', ['情況', '合約條件', '司機'], 'Snow and ice', 'the conditions 總結返上一句嘅雪同冰。'],
          ['She won $5 million. The *fortune* did not make her happy.', '佢贏咗五百萬，但係筆巨款冇令佢開心。', ['一大筆錢', '一間屋', '一隻狗'], '$5 million', '五百萬換個名：the fortune。'],
          ['He tried to climb the wall. The *attempt* failed.', '佢試過爬牆，但失敗咗。', ['嘗試', '幅牆', '條繩'], 'He tried to climb', 'tried（試過）變做一件事：the attempt。']
        ] },
        { n: '同一個人', s: [
          ['Dr Chu found the cure. The young *researcher* is only 29.', '朱博士搵到醫法，呢位年輕研究員先得 29 歲。', ['研究員，即係朱博士', '病人', '記者'], 'Dr Chu found the cure', '發現醫法嘅人就係 the researcher。'],
          ['Two men took the money. The *robbers* left in a white van.', '兩個男人攞走啲錢，班賊坐白色貨車走咗。', ['賊', '客人', '司機'], 'Two men took the money', '攞走錢嗰兩個人換個名：robbers。'],
          ['Kim Lau scored twice. The *teenager* joined the team in May.', '劉金入咗兩球，呢個十幾歲嘅球員五月先入隊。', ['十幾歲嘅人', '教練', '球迷'], 'Kim Lau scored twice', 'the teenager 就係入球嗰個。'],
          ['A man fell off his bike. The *victim* was taken to hospital.', '有個男人喺單車跌落嚟，傷者送咗去醫院。', ['受傷嗰個', '醫生', '警察'], 'A man fell off his bike', '送去醫院嘅就係跌親嗰個。'],
          ['My neighbour grows vegetables. The old *widow* sells them on Sundays.', '我鄰居種菜，呢位寡婦逢星期日攞去賣。', ['死咗老公嘅女人', '賣菜舖頭', '一種菜'], 'My neighbour grows vegetables', 'the old widow 講返種菜嗰個鄰居。'],
          ['Mr and Mrs Ng have been married for 60 years. The *couple* still hold hands.', '吳生吳太結婚六十年，兩公婆仲會拖手。', ['兩公婆', '兩兄弟', '兩個鐘'], 'Mr and Mrs Ng', '兩個人換一個名：the couple。']
        ] }
      ] },
    { n: '睇數字', idea: '生意文章啲怪動詞，多數淨係講升同跌。望吓由幾多去到幾多，唔使查字典。',
      ex: ['Sales *plunged* from 900 to 200.', '900 去到 200：急跌。', 'from 900 to 200'],
      l: [
        { n: '升定跌', s: [
          ['The price *climbed* from $40 to $65.', '價錢由 $40 升到 $65。', ['升咗', '跌咗', '冇變'], 'from $40 to $65', '40 去到 65：升。'],
          ['Visitors *dwindled* from 5,000 to 300.', '遊客由五千人越嚟越少，剩返三百。', ['越嚟越少', '越嚟越多', '好開心'], 'from 5,000 to 300', '五千剩返三百：減少。'],
          ['The temperature *plummeted* to minus ten in one night.', '一晚之間，氣溫急跌到零下十度。', ['急跌', '急升', '慢慢升'], 'to minus ten in one night', '一晚就零下十度：急跌。'],
          ['Tickets *rocketed* from $200 to $2,000.', '門票由 $200 急升到 $2,000。', ['急升', '慢慢跌', '冇變'], 'from $200 to $2,000', '貴咗十倍，好似火箭咁升。'],
          ['Sales were *steady*: 80 in May, 81 in June, 80 in July.', '銷量好穩定：五月 80，六月 81，七月 80。', ['穩定', '亂晒', '急跌'], '80 in May, 81 in June, 80 in July', '三個數差唔多：穩定。'],
          ['After the news, the company *shed* 300 jobs, leaving only 50.', '消息出咗之後，公司裁咗三百人，剩返五十人。', ['裁走', '請多咗', '搬走'], '300 jobs, leaving only 50', '三百個職位冇咗，剩返五十。']
        ] },
        { n: '幾多份', s: [
          ['The *majority*, 85 out of 100, said yes.', '大多數人，一百個有 85 個，話好。', ['大多數', '好少人', '一半人'], '85 out of 100', '一百個有 85 個：大多數。'],
          ['Only a *handful* of shops, maybe four or five, are still open.', '得幾間舖，可能四五間，仲開緊。', ['好少幾間', '幾百間', '全部'], 'maybe four or five', '四五間：一隻手數得晒。'],
          ['He bought a *dozen* eggs and used all twelve.', '佢買咗一打雞蛋，十二隻全部用晒。', ['十二隻', '二十隻', '兩隻'], 'all twelve', '用晒十二隻，即係買咗十二隻。'],
          ['The team *tripled* its fans, from one million to three.', '球隊嘅球迷多咗兩倍，由一百萬變三百萬。', ['變三倍', '變一半', '冇變'], 'from one million to three', '一變三：triple。'],
          ["The boss took the *lion's share*: 90% of the money.", '老闆攞咗大份：九成錢。', ['最大嗰份', '獅子嘅食物', '最細嗰份'], '90% of the money', '九成錢：最大份。'],
          ['We *slashed* our prices, so a $60 shirt is now $30.', '我哋大減價，$60 嘅恤衫而家 $30。', ['大減', '加咗', '寫低'], 'a $60 shirt is now $30', '60 變 30：大減價。']
        ] }
      ] },
    { n: '因果箭咀', idea: 'because of、lead to、as a result 係一支箭咀。知道原因，就估到結果；知道結果，就估返原因。',
      ex: ['It has not rained for two years. As a result, the land is *barren*.', '兩年冇落雨，塊地會點？乜都生唔到。', 'has not rained|As a result'],
      l: [
        { n: '有原因，估結果', s: [
          ['The road was covered in ice, so cars were *skidding* everywhere.', '條路結咗冰，所以啲車四圍跣。', ['跣嚟跣去', '飛起', '慳油'], 'covered in ice, so', '路面有冰，結果架車會跣。'],
          ['He did not eat for three days. As a result, he was *feeble*.', '佢三日冇食嘢，結果好虛弱。', ['好虛弱', '好強壯', '好肥'], 'did not eat for three days', '三日冇食，結果冇力。'],
          ['The noise was so loud that people were left *deaf* for an hour.', '啲聲大到啲人聾咗一個鐘。', ['聽唔到嘢', '睇唔到嘢', '好肚餓'], 'so loud that', '太大聲，結果對耳聽唔到。'],
          ['Because of the hot sun, the flowers *wilted*.', '因為太陽太猛，啲花謝晒。', ['乾到垂低', '開得好靚', '結冰'], 'Because of the hot sun', '太曬，啲花就會乾、會垂。'],
          ['The bridge was weak, and heavy trucks caused it to *collapse*.', '條橋唔穩陣，重型貨車令佢冧咗。', ['冧咗', '變闊咗', '油咗色'], 'weak|heavy trucks caused', '唔穩陣，仲要受重：冧。'],
          ['She had slept for ten hours and felt completely *refreshed*.', '佢瞓咗十個鐘，覺得精神晒。', ['精神晒', '好攰', '好嬲'], 'slept for ten hours', '瞓夠十個鐘，結果好精神。']
        ] },
        { n: '有結果，估原因', s: [
          ['The *drought* killed all the rice. There was no rain for a year.', '旱災令啲禾全部死晒，成年冇落雨。', ['旱災', '水災', '大雪'], 'no rain for a year', '一年冇雨，啲禾先會死：旱災。'],
          ['Everyone was coughing because the kitchen was full of *fumes*.', '個個咳到死，因為廚房全部都係煙。', ['煙，有味嘅氣', '花香', '朋友'], 'Everyone was coughing', '令人咳嘅嘢：煙、氣味。'],
          ['The *leak* in the gas pipe led to an explosion.', '煤氣喉漏氣，引致爆炸。', ['漏氣', '顏色', '長度'], 'gas pipe led to an explosion', '點解會爆？因為條喉漏氣。'],
          ['A sudden *jolt* threw everyone out of their seats.', '突然震一震，個個跌離個位。', ['猛力一震', '一首歌', '一陣香味'], 'threw everyone out of their seats', '令人彈起嘅原因：猛力一震。'],
          ['Due to a *strike* by drivers, there are no buses today.', '因為司機罷工，今日冇巴士。', ['罷工', '生日會', '加人工'], 'no buses today|Due to', '司機做咗乜，搞到冇巴士？罷工。'],
          ['His *generosity* is the reason why 200 children can go to school.', '因為佢慷慨，二百個細路先有書讀。', ['慷慨', '小氣', '記性'], 'the reason why 200 children can go to school', '佢出錢幫人，所以係慷慨。']
        ] }
      ] },
    { n: '時間線', idea: '喺心入面畫條線：之前點、之後點。前後一比，中間發生咗乜就估得到。',
      ex: ['The house was *abandoned* in 1990. Nobody has lived there since.', '1990 年之後冇人住，即係俾人丟空咗。', 'Nobody has lived there since'],
      l: [
        { n: '之前、之後', s: [
          ['Once a fishing village, the town is now a *bustling* city.', '以前係漁村，而家係個好熱鬧嘅城市。', ['熱鬧', '冇人', '好細'], 'Once a fishing village|now', '以前係細村，而家變城市：熱鬧咗。'],
          ['The painting was dark with dust. After it was *restored*, the colours were bright again.', '幅畫好多塵、好暗。修復之後，啲顏色又鮮返。', ['修復', '賣咗', '偷咗'], 'dark with dust|bright again', '之前暗，之後又鮮返：整返好。'],
          ['He was a stranger when he came in 2001. Now he is a *beloved* teacher.', '佢 2001 年嚟嗰陣冇人識，而家係個個都愛戴嘅老師。', ['個個都鍾意', '冇人識', '好惡'], 'a stranger|Now', '以前冇人識，而家相反。'],
          ['They *tore down* the old market in 2010 and built a tower in its place.', '佢哋 2010 年拆咗舊街市，喺原址起咗座大廈。', ['拆咗', '油咗', '參觀過'], 'old market|built a tower in its place', '原址起咗第二樣，之前嗰樣就係拆咗。'],
          ['She was *engaged* in May and married in October.', '佢五月訂婚，十月結婚。', ['訂咗婚', '離咗婚', '生咗仔'], 'married in October', '結婚之前嗰一步：訂婚。'],
          ['Until 1950, the island was *uninhabited*. Then forty families arrived.', '1950 年之前，個島冇人住，之後有四十個家庭嚟到。', ['冇人住', '好多人', '好貴'], 'Until 1950|Then forty families arrived', '之後先有人嚟，即係之前冇人。']
        ] },
        { n: '一步接一步', s: [
          ['He dug a hole, *buried* the box and planted a tree on top.', '佢掘個窿，埋咗個盒，再喺上面種棵樹。', ['埋咗', '打開咗', '賣咗'], 'dug a hole|planted a tree on top', '掘完窿、未種樹之前：埋咗佢。'],
          ['First they *harvest* the tea leaves, then they dry them in the sun.', '佢哋先採茶葉，再擺喺太陽下面曬乾。', ['採收', '飲晒', '寄出'], 'First|then they dry them', '曬乾之前，要喺樹度採落嚟。'],
          ['She knocked, waited and finally *peeped* through the window.', '佢敲門，等咗陣，最後喺窗度偷望。', ['偷望', '瞓著', '爬山'], 'knocked, waited and finally|the window', '冇人應門，最後就望吓個窗。'],
          ['The guests ate, danced and *departed* at midnight.', '啲客食飯、跳舞，半夜先走。', ['離開', '嚟到', '落單'], 'ate, danced and|at midnight', '食完、跳完，最後一步：走。'],
          ['The king was *crowned* at the age of nine and ruled for fifty years.', '個國王九歲登基，統治咗五十年。', ['登基', '死咗', '結婚'], 'ruled for fifty years', '開始統治之前嗰一步：登基。'],
          ['He *drafted* the letter three times before he sent it.', '佢寄之前，封信起稿起咗三次。', ['起稿', '收到', '撕爛'], 'the letter|before he sent it', '寄之前做嘅事：寫草稿。']
        ] }
      ] },
    { n: '夾埋用', idea: '一條線索未夠，就搵第二條。拆字、位置、因果、相反，兩招夾埋就穩陣好多。',
      ex: ['The *jobless* man looks for work every day.', 'job（工）＋ less（冇），後面又話佢日日搵工：失業。', 'looks for work every day'],
      l: [
        { n: '兩條線索', s: [
          ['The *homeless* man slept in the station because he had nowhere to go.', '個無家可歸嘅人瞓喺車站，因為冇地方去。', ['無家可歸', '好有錢', '趕時間'], 'nowhere to go', 'home（屋企）＋ less（冇）＝冇屋企。後面仲話佢冇地方去。'],
          ['Unlike his careful sister, he is *reckless* and drives too fast.', '佢唔似佢小心嘅家姐，佢好魯莽，揸車又快。', ['魯莽', '小心', '好人'], 'Unlike his careful sister|drives too fast', '兩條線：同小心相反，又揸得太快。'],
          ['The *outspoken* nurse told the minister that he was wrong.', '個護士好敢言，當面話部長錯。', ['有話直說', '好靜', '好攰'], 'told the minister that he was wrong', 'out（出）＋ spoken（講）＝講出嚟。佢連部長都敢話。'],
          ['Doctors, nurses and other *frontline* staff got the first masks.', '醫生、護士同其他前線員工最先攞到口罩。', ['前線', '辦公室', '退咗休'], 'Doctors, nurses and other', 'front（前）＋ line（線）＝前線。同醫生護士排埋一齊。'],
          ['The rules are *outdated*. They were written in 1960, before computers.', '啲規則過晒時，係 1960 年未有電腦嗰陣寫嘅。', ['過時', '好新', '好短'], 'written in 1960, before computers', 'out（出咗去）＋ dated（日期）＝過咗期。仲要 1960 年寫。'],
          ['The witness was *trustworthy*, so the judge believed every word.', '個證人好可信，所以法官句句都信。', ['信得過', '講大話', '好後生'], 'so the judge believed every word', 'trust（信）＋ worthy（值得）＝信得過。法官都信佢。']
        ] },
        { n: '長句都唔怕', s: [
          ['Although the storm was *devastating*, with 300 homes lost, nobody was killed.', '雖然場風暴破壞好大，三百間屋冇咗，但係冇人死。', ['破壞好大', '好細', '好靚'], 'Although|300 homes lost', '冇咗三百間屋，although 仲話同「冇人死」相反。'],
          ['The *amendment*, a small change to the old law, passed by one vote.', '條修訂，即係對舊法例嘅細改動，多一票通過。', ['修訂，改動', '舊法例', '一票'], 'a small change to the old law', '兩個逗號中間就係解釋，ment 又話你知係一件事。'],
          ['The *impartial* judge, who knew neither man, listened to both sides.', '個法官好公正，兩個人佢都唔識，兩邊都聽。', ['公正，唔偏幫', '好惡', '好懶'], 'knew neither man|listened to both sides', '唔識任何一個，又兩邊都聽：公正。'],
          ['Because the street was *pedestrianised*, shops now have more walkers and no cars.', '因為條街變咗行人專用，舖頭多咗人行過，冇晒車。', ['變行人專用', '起咗高樓', '閂咗'], 'more walkers and no cars', '結果係得行人、冇車：行人專用。'],
          ['The mayor *vetoed* the plan, so the park, which many people love, is safe.', '市長否決咗個計劃，所以個好多人愛嘅公園保得住。', ['否決', '寫好', '贊成'], 'so the park|is safe', '個計劃會傷害公園。公園冇事，即係計劃唔得。'],
          ['After years of *hardship*, with little food and no heating, the family found a home.', '捱咗好多年苦，冇乜嘢食又冇暖氣，呢家人終於搵到屋企。', ['艱難日子', '旅行', '好運'], 'little food and no heating', 'hard（難）＋ ship ＝艱難。冇嘢食冇暖氣，更加肯定。']
        ] }
      ] }
  ];

  /* ───── 閱讀：每站 5 篇（第 5 篇過關） ───── */
  const texts = [
    /* 19 學校 */
    [
      { k: 'slip', t: '學校旅行', from: 'HILLSIDE PRIMARY SCHOOL', head: 'Class Trip to the Zoo', pic: 'bus leaf', b: `
- Dear parents,=各位家長：
S Class 3B|V will visit|O the city zoo|M on Friday, 14 March.=3B 班三月十四號星期五會去市動物園。
S The coach|V *sets off*|M at 8.30 sharp,|- so|V please do not be|C late.=旅遊巴八點半正開車，請唔好遲到。
M Because there is no restaurant there,|S every child|V needs|O a *packed lunch* and a bottle of water.=因為嗰度冇餐廳，每個小朋友都要帶飯盒同一樽水。
S The cost|V is|C $60.|S This|V covers|O the bus and the ticket.=費用 $60，包車同門票。
S We|V cannot take|O your child|M without your *signature*.=冇你簽名，我哋唔可以帶你個小朋友去。
V Return|O the form below|M by 7 March.=三月七號之前交返下面張表。

S My child|V can join|O the trip.=我個小朋友可以參加旅行。
S My child|V cannot join|O the trip.=我個小朋友唔參加旅行。
S My child|V has|O a food allergy.=我個小朋友有食物敏感。`,
        w: [['sets off', 7, ['出發', '停低', '壞咗'], 'at 8.30 sharp|do not be late', '有正式時間，又叫你唔好遲到：出發。'], ['packed lunch', 22, ['自己帶嘅飯', '學校飯堂', '一個背囊'], 'Because there is no restaurant there', '冇餐廳，結果就要自己帶飯。'], ['signature', 14, ['簽名', '相片', '地址'], 'cannot take your child', 'sign（簽）＋ ature ＝簽名呢件事。']],
        q: [['封信想你做乜？', '簽名，交返張表', '俾多啲零用錢', '去學校教書', 6], ['$60 包乜？', '車同門票', '飯同水', '淨係車', 4], ['八點四十分先到會點？', '架車走咗', '仲有早餐食', '要俾多 $60', 2]] },
      { k: 'mail', t: '老師寫嚟', from: 'Miss Wong', sub: 'How Ken is doing', pic: 'smile graph', b: `
- Dear Mr and Mrs Lee,=李生李太：

S I|V am writing|M with good news about Ken.=我寫嚟係想講 Ken 嘅好消息。
M Last term,|S he|V *struggled*|M with reading|- and|V often gave up|M halfway.=上學期佢閱讀好吃力，成日半路放棄。
M Now|S he|V reads|O a whole book|M every week.|S The *transformation*|V is|C wonderful!=而家佢每星期睇完一本書，個轉變好犀利！
M In maths,|S he|V is|C above *average*.|S He|V got|O 82,|- and|S most of the class|V got|O about 65.=數學佢高過平均：佢攞 82 分，班裏大部分人大約 65 分。
- However,|S he|V is|C shy|- and|V *rarely* puts up|O his hand.=不過佢怕醜，好少舉手。

V Could|S you|V ask|O him|M about his day|M at dinner?=食晚飯嗰陣，可唔可以問吓佢今日點？
S Speaking at home|V gives|I children|O confidence|A at school.=喺屋企多講嘢，返學就有自信。
S I|V would love|N to meet you|M on 20 March|M at 6 p.m.=好想三月二十號六點見吓你哋。
- Kind regards,|- Miss Wong=黃老師`,
        w: [['struggled', 23, ['好吃力', '好叻', '好開心'], 'Last term|Now he reads', '而家讀得好，上學期就相反：成日放棄，好吃力。'], ['transformation', 20, ['好大嘅轉變', '一本書', '考試'], 'Now he reads a whole book', '總結返前面：由放棄變到每星期一本。'], ['average', 21, ['平均', '最高分', '一百分'], 'He got 82|about 65', '82 高過大部分人嘅 65：高過平均。'], ['rarely', 22, ['好少', '成日', '即刻'], 'he is shy', '怕醜，結果就好少舉手。']],
        q: [['老師主要想講乜？', 'Ken 進步咗，但要多開口', 'Ken 成日遲到', 'Ken 要留班', 3], ['Ken 數學點？', '好過班裏大部分人', '全班最低分', '同平均一樣', 4], ['老師想屋企做乜？', '食飯時同 Ken 傾偈', '幫佢補數學', '買多啲書', 6]] },
      { k: 'pin', t: '夜校課程', from: 'CITY COLLEGE', head: 'Evening Classes for Adults', pic: 'moon book', b: `
S Our spring *courses*|V begin|M on 3 April.|S All classes|V are|A in the evening.=春季課程四月三號開始，全部夜晚上堂。
S English for Work|V is|M on Mondays.|V Learn|N to write emails and answer calls.=「職場英語」逢星期一：學寫 email 同聽電話。
S Home Repairs|V is|M on Tuesdays.|V Fix|O a tap, a lamp or a *leaky* pipe|M by yourself.=「家居維修」逢星期二：自己整水喉、燈同漏水喉管。
S Photography|V is|M on Thursdays.|V Bring|O your own camera.=「攝影」逢星期四，自備相機。
S No experience|V is needed.|S *Beginners*|V are|C very welcome.=唔使有經驗，好歡迎初學者。

S Each course|V lasts|M ten weeks|- and|V costs|O $1,200.=每個課程十個星期，$1,200。
S Students over 60|V pay|O half.=六十歲以上學生半價。
V *Enrol*|A online|M before 20 March.|S Places|V are|C limited.=三月二十號前上網報名，名額有限。`,
        w: [['courses', 8, ['課程', '一道道菜', '跑道'], 'All classes', 'course 可以係一道菜。講上堂，就係課程。'], ['leaky', 14, ['漏水嘅', '好長嘅', '銀色嘅'], 'pipe by yourself', 'leak（漏）＋ y ＝漏水嘅。'], ['Beginners', 14, ['初學者', '老師', '阿伯'], 'No experience is needed', 'begin（開始）＋ ners ＝啱啱開始學嘅人。'], ['Enrol', 19, ['報名', '退學', '考試'], 'courses|Places are limited', '課程廣告、名額有限、仲有截止日：叫你報名。']],
        q: [['呢張嘢想你做乜？', '報讀夜校', '去夜校教書', '買相機', 7], ['想整好條漏水喉，報邊科？', '家居維修', '職場英語', '攝影', 2], ['65 歲報一科幾錢？', '$600', '$1,200', '唔使錢', 6]] },
      { k: 'letter', t: '取錄信', from: 'NORTHFIELD COLLEGE', sub: 'Your application to study with us', pic: 'cap', b: `
- Dear Ms Chan,=陳小姐：

S We|V are|C happy|M to offer you a place|A on our nursing course.=好高興通知你，你獲取錄讀護理課程。
M Out of 900 *applicants*,|S only 60|V were chosen.=九百個申請人入面，只係揀咗六十個。
S You|V have also won|O a *scholarship* of $20,000,|- so|S your first year|V will be|C free.=你仲攞到 $20,000 獎學金，所以第一年唔使學費。
S This money|V does not have to be *repaid*.=呢筆錢唔使還。

S There|V are|O two *conditions*.=有兩個條件。
- First,|S you|V must pass|O your English exam|M in June.=第一，你六月要英文考試合格。
- Second,|S you|V must reply|M by 1 May.=第二，你要五月一號之前答覆。
M If we do not hear from you,|S we|V will give|I someone else|O your place.=如果收唔到你答覆，我哋會將個位俾第二個。

- Yours sincerely,|- Dr Helen Park=朴海倫博士謹啟`,
        w: [['applicants', 14, ['申請人', '老師', '課室'], 'only 60 were chosen', 'applic（申請）＋ ants（人）＝申請嘅人。'], ['scholarship', 22, ['獎學金', '罰款', '貸款'], 'so your first year will be free', '結果係第一年免費：有人出錢俾你讀書。'], ['repaid', 2, ['還返', '儲起', '分開'], 'This money', 're（返）＋ paid（俾錢）＝還錢。'], ['conditions', 8, ['條件', '天氣狀況', '病情'], 'you must pass|you must reply', 'condition 可以係「狀況」。後面兩個 must，就係條件。']],
        q: [['封信係乜嘢消息？', '獲取錄，仲有獎學金', '冇獲取錄', '要俾學費先', 1], ['佢一定要做邊樣？', '英文考試合格', '還返 $20,000', '搬去學校住', 6], ['五月一號之後先覆會點？', '個位俾咗第二個', '冇事', '要罰錢', 8]] },
      { k: 'news', t: '功課有冇用', head: 'Does Homework Help?', pic: 'pen kid', b: `
M Every evening,|S millions of children|V sit down|M with a pile of homework.=晚晚都有幾百萬個小朋友坐低做一大堆功課。
S Many parents|V believe|N it makes them smarter.|V Does|S it?=好多家長相信功課令佢哋聰明啲。係咪真？

M According to several studies,|S the answer|V depends|A on age.=幾個研究都話，答案要睇年紀。
M For *teenagers*,|S about an hour a night|V is linked|A to better grades.=對十幾歲嘅人，每晚大約一個鐘同較好成績有關。
- However,|M for *pupils* under ten,|S it|V makes|O almost no difference.=但對十歲以下嘅學生，差不多冇分別。
S Too much|V can even be|C *harmful*.|S Tired children|V sleep less|- and|V learn less.=太多甚至有害：攰嘅小朋友瞓少咗，學少咗。

S Some schools|V have *swapped*|O homework|M for twenty minutes of reading.=有啲學校將功課換做二十分鐘閱讀。
S Their results|V have not dropped,|- and|S the children|V enjoy|O school|M more.=佢哋成績冇跌，啲細路仲鍾意咗返學。
- The *lesson* for adults?|S More|V is not always|C better.=大人要學到嘅道理？多唔一定好。`,
        w: [['teenagers', 24, ['十幾歲嘅人', '老師', 'BB'], 'depends on age|under ten', 'teen（十幾）＋ agers（歲嘅人）。後面仲同十歲以下對比。'], ['pupils', 20, ['小學生', '家長', '老師'], 'millions of children', '前面講 children，呢度換個名：pupils。'], ['harmful', 14, ['有害', '有用', '好玩'], 'learn less', 'harm（傷害）＋ ful ＝有害。'], ['swapped', 23, ['換咗', '加多咗', '寫低'], 'homework|for twenty minutes of reading', '以前係功課，而家係閱讀：換咗。'], ['lesson', 8, ['道理，教訓', '一堂課', '課本'], 'More is not always better', 'lesson 可以係「一堂課」。後面係一句道理，就係教訓。']],
        q: [['成篇想講乜？', '功課有冇用要睇年紀', '功課越多越好', '學校應該唔收學費', 2], ['功課對十歲以下有乜影響？', '差不多冇', '成績好好多', '高咗', 4], ['有啲學校用乜代替功課？', '睇書二十分鐘', '多啲考試', '早啲放學', 6]] }
    ],
    /* 20 娛樂 */
    [
      { k: 'score', t: '最後一分鐘', from: 'CITY CUP FINAL', head: 'Late Goal Wins the Cup', cells: [['Harbour', '2'], ['Rovers', '1']], pic: 'ball', b: `
S Harbour|V won|O the City Cup|M last night|M with a goal in the last minute.=Harbour 昨晚最後一分鐘入球，贏咗市盃。
S Rovers|V started|M well.|M After only ten minutes,|S their young *striker*|V scored.=Rovers 開局好好，十分鐘後佢哋年輕嘅前鋒入球。
M In the second half,|S Harbour|V fought back|- and|V *equalised*:|- 1–1.=下半場 Harbour 反擊，追平一比一。
S The crowd|V was|C *deafening*.|S I|V could not hear|O my own voice.=全場嘈到震耳，我連自己把聲都聽唔到。
M With thirty seconds left,|S the *veteran* Sam Ho, 38,|V headed|O the ball|A into the net.=仲剩三十秒，38 歲老將何森頂波入網。
S It|V was|C his last game|M after twenty years|A with the club.=呢場係佢喺球會二十年嘅最後一場。
S The fans|V sang|O his name|M until midnight.=球迷唱住佢個名，直到半夜。`,
        w: [['striker', 19, ['負責入球嘅球員', '守門員', '球證'], 'scored', '場合係球賽，做嘅事係入球：前鋒。'], ['equalised', 21, ['追平', '落後', '輸咗'], '1–1', '睇比分：一比一，即係追平。'], ['deafening', 22, ['嘈到震耳', '好靜', '好凍'], 'could not hear my own voice', '連自己把聲都聽唔到，因為太嘈。'], ['veteran', 24, ['老將', '新人', '教練'], '38|after twenty years', '兩條線索：38 歲，又踢咗二十年。']],
        q: [['邊隊贏？點贏？', 'Harbour，最後一分鐘入球', 'Rovers，開場就入球', '打和', 0], ['Sam Ho 之後會點？', '唔再踢，呢場係最後一場', '轉去 Rovers', '做教練', 5], ['開場十分鐘邊隊領先？', 'Rovers', 'Harbour', '冇人入球', 1]] },
      { k: 'shop', t: '影評', from: 'FilmTalk', head: 'The Last Lighthouse', who: 'by Nora Kwan', star: 4, pic: 'film wave', b: `
S This quiet film|V tells|O the story|D of a man who lives in a lighthouse.=呢套安靜嘅戲，講一個住喺燈塔嘅人。
S The *plot*|V is|C simple.|S A storm|V comes,|- and|S a stranger|V knocks|A on the door.=劇情好簡單：風暴嚟到，有個陌生人拍門。
- But|S the *acting*|V is|C so good|N that I forgot I was in a cinema.=但係啲演技好到我唔記得自己喺戲院。
S Old Mr Grey|V hardly speaks,|- yet|S his face|V says|O everything.=老 Grey 先生幾乎唔講嘢，但佢塊面講晒。

S The first half|V is|C a little slow,|- and|S some viewers|V may *nod off*.=上半場有少少慢，有啲觀眾可能會瞌眼瞓。
V Stay|C awake!|S The final ten minutes|V are|C *breathtaking*.=頂住唔好瞓！最後十分鐘精彩到你透唔到氣。
S It|V is|C not for children,|- but|S I|V would see|O it|M again|M tomorrow.=唔啱細路睇，但我聽日都想再睇。`,
        w: [['plot', 8, ['劇情', '一塊地', '陰謀'], 'the story', 'plot 可以係「一塊地」。講電影，就係劇情。'], ['acting', 14, ['演技', '座位', '票價'], 'film', 'act（演）＋ ing ＝做戲呢件事：演技。'], ['nod off', 22, ['瞌眼瞓', '拍手', '離場'], 'a little slow', '太慢，結果就想瞓。'], ['breathtaking', 24, ['精彩到屏住氣', '好嘈', '好悶'], 'Stay awake', 'breath（呼吸）＋ taking（攞走）。叫你頂住唔好瞓，一定係精彩。']],
        q: [['寫影評嘅人鍾唔鍾意套戲？', '鍾意，雖然上半場慢', '唔鍾意，太悶', '冇講', 6], ['套戲邊樣最好？', '演技', '特技', '音樂', 2], ['啱唔啱帶細路去？', '唔啱', '啱', '冇講', 6]] },
      { k: 'qa', t: '歌手訪問', from: 'MUSIC WEEK', head: 'I Still Get Nervous', who: 'Ivy Lok', pic: 'mic', b: `
A>S Your new album|V is called|C Kitchen Songs.|- Why?=你隻新碟叫《廚房歌》，點解？
B>M Because|S I|V wrote|O every *track*|A at my kitchen table,|M after my son fell asleep!=因為每一首都係個仔瞓咗之後，我喺廚房枱寫嘅！
A>S You|V stopped singing|M for six years.|S What|V happened?=你停咗六年冇唱歌，發生咩事？
B>S I|V lost|O my voice.|S The doctors|V said|N I might never *perform* again.=我失咗聲。醫生話我可能以後都唔可以再上台。
A>S That|V must have been|C *devastating*.=嗰陣一定好大打擊。
B>S It|V was.|- But|S it|V taught|I me|O how to listen.=係。但係佢教識我點樣聽。
A>V Do|S you|V still get|C nervous?=你而家仲會唔會緊張？
B>M Every time!|S My hands|V shake.|M Then|S the lights|V come on,|- and|S I|V am|C *fearless*.=次次都會！我對手會震。跟住燈一著，我就乜都唔驚。
A>S What|V should|S a new singer|V do|M first?=新歌手第一步應該做乜？
B>V Sing|A in the kitchen.|S The plates|V never complain.=喺廚房唱。啲碟從來唔會投訴。`,
        w: [['track', 8, ['一首歌', '路軌', '腳印'], 'album', 'track 可以係路軌。講唱片，就係入面一首歌。'], ['perform', 19, ['上台表演', '食飯', '瞓覺'], 'stopped singing', '歌手失咗聲，醫生話做唔到嘅就係上台表演。'], ['devastating', 22, ['打擊好大', '好開心', '好好笑'], 'might never perform again', '知道以後可能唱唔到，結果心情點？'], ['fearless', 14, ['乜都唔驚', '好驚', '好攰'], 'nervous|My hands shake', 'fear（驚）＋ less ＝唔驚。']],
        q: [['呢篇訪問講緊乜？', '一個歌手失聲之後返嚟', '一個廚師出書', '一個醫生退休', 3], ['啲歌喺邊度寫？', '廚房', '錄音室', '醫院', 1], ['佢上台之前會點？', '手震', '瞓著', '食嘢', 7]] },
      { k: 'pass', t: '演唱會門票', from: 'HARBOUR ARENA', head: 'Kitchen Songs Live', cells: [['DATE', '6 June'], ['DOORS', '7 p.m.'], ['SEAT', 'B 24']], pic: 'mic', b: `
S The show|V starts|M at 8 p.m.|S *Latecomers*|V must wait|A outside|M until the first break.=表演八點開始，遲到嘅人要喺出面等到第一次休息。
S Large bags|V must be left|A at the front desk.=大袋要留喺前台。
S Photos|V are|C fine,|- but|S *flash*|V is not allowed.=可以影相，但唔准用閃光燈。
S This ticket|V is|C for one person only|- and|V cannot be *resold*.=呢張飛只限一個人用，唔可以轉賣。
M If the show is cancelled,|S you|V will get|O your money|M back|M within 14 days.=如果取消，十四日內退錢。`,
        w: [['Latecomers', 24, ['遲到嘅人', '歌手', '細路'], 'starts at 8 p.m.|must wait', 'late（遲）＋ comers（嚟嘅人）。要喺出面等嘅就係佢哋。'], ['flash', 19, ['閃光燈', '食嘢', '電話聲'], 'Photos are fine', '講緊影相，影得但唔准用嘅：閃光燈。'], ['resold', 2, ['再賣出去', '帶返屋企', '影印'], 'This ticket', 're（再）＋ sold（賣）＝再賣。']],
        q: [['八點十分先到會點？', '出面等到休息', '即刻入場', '張飛冇用', 0], ['影相得唔得？', '得，但唔用閃光燈', '唔得', '要俾錢', 2], ['唔去得，可唔可以賣俾人？', '唔可以', '可以', '半價先得', 3]] },
      { k: 'news', t: '戲院會唔會執晒', head: 'Will Cinemas Survive?', pic: 'film home', b: `
M Ten years ago,|S people|V *queued*|M in the rain|M for a new film.|M Today|S many|V simply press|O a button|A on the sofa.=十年前，啲人落雨都排隊睇新戲。今日好多人喺梳化撳個掣就得。
S Home viewing|V has|O clear *advantages*.=喺屋企睇有明顯嘅好處。
S It|V is|C cheap,|S you|V can pause|O the film,|- and|S nobody|V eats|O popcorn|A in your ear.=又平，又可以暫停，仲冇人喺你耳邊食爆谷。
M As a result,|S one in five cinemas here|V has *shut down*|M since 2019.=結果 2019 年到而家，呢度五間戲院有一間執咗。

- Yet|S the others|V are|C busy|M again.=但係其餘嗰啲又旺返。
S They|V offer|O what a sofa cannot:|O huge screens, live music and dinner at your seat.=佢哋俾到梳化俾唔到嘅嘢：巨型銀幕、現場音樂、坐喺位食晚飯。
S "People|V don't come|M only for the film,"|V says|S cinema owner Rita Moy.=「啲人唔止為套戲嚟，」戲院老闆梅麗塔話。
S "They|V come|N to laugh and cry|M together."=「佢哋係嚟一齊笑、一齊喊。」
S Cinemas|V may become|C fewer,|- but|S the good ones|V are not going to *vanish*.=戲院可能會少咗，但好嘅唔會消失。`,
        w: [['queued', 23, ['排隊', '唱歌', '瞓覺'], 'Ten years ago|Today', '十年前同今日比：以前要企喺雨入面等。'], ['advantages', 5, ['好處', '壞處', '廣告'], 'It is cheap', '跟住全部係例子：平、可以暫停，即係好處。'], ['shut down', 22, ['執笠', '開張', '加價'], 'As a result', '個個喺屋企睇，結果戲院會點？'], ['vanish', 15, ['消失', '加價', '變大'], 'may become fewer, but', 'but 兩邊對住：少咗，但唔會冇晒。']],
        q: [['成篇想講乜？', '戲院少咗，但好嘅會留低', '戲院一定會執晒', '睇戲太貴', 8], ['2019 年之後發生咩事？', '五間執咗一間', '多咗好多戲院', '戲票平咗', 3], ['啲人點解仲去戲院？', '想一齊笑、一齊喊', '屋企冇電視', '戲院平啲', 7]] }
    ],
    /* 21 生意 */
    [
      { k: 'line', t: '咖啡店五年', head: 'Five Years of Blue Door Cafe', cap: 'Cups sold a day', pre: '', pic: 'cup graph', b: `
S Blue Door Cafe|V opened|M in 2021|- and|V sold|O 120 cups a day.=藍門咖啡 2021 年開張，每日賣 120 杯。
# 2021|120=2021 年，每日 120 杯
# 2022|60=2022 年，每日 60 杯
# 2023|90=2023 年，每日 90 杯
# 2024|210=2024 年，每日 210 杯
# 2025|260=2025 年，每日 260 杯

M In 2022,|S sales|V *halved*|M to 60|M because the road outside was closed.=2022 年因為門口條路封咗，銷量跌剩一半，得 60 杯。
S The owner|V almost gave up.|M Instead,|S she|V began selling|O bread|A online.=老闆差啲放棄，但係佢轉為網上賣麵包。
M By 2024,|S daily sales|V had *shot up*|M to 210 cups.=去到 2024 年，每日銷量急升到 210 杯。
S This year|V was|C her best yet,|- but|S the *growth*|V has slowed.=今年係最好嘅一年，但增長慢咗。
- Her secret?|V Never stop|M in a bad year.=佢嘅秘密？唔好喺差嘅一年停低。`,
        w: [['halved', 21, ['跌剩一半', '升咗一倍', '冇變'], '120 cups a day|to 60', '120 變 60：得返一半。'], ['shot up', 21, ['急升', '跌落', '停咗'], 'to 210 cups', '60 去到 210：急升。'], ['growth', 14, ['增長', '員工', '租金'], 'her best yet', 'grow（增長）＋ th ＝增長呢件事。']],
        q: [['呢間咖啡店五年點過？', '跌過，之後越做越好', '一路跌', '五年冇變', 8], ['2022 年點解差？', '門口條路封咗', '麵包唔好食', '請唔到人', 6], ['邊年賣得最多？', '2025', '2024', '2021', 5]] },
      { k: 'mail', t: '兩間公司合併', from: 'Grace Mok', sub: 'Big news for our team', pic: 'building plus', b: `
- Dear all,=各位：

M From 1 July,|S BrightTech|V will *merge*|M with SunnySoft|- and|V become|C one company.=七月一號起，BrightTech 會同 SunnySoft 合併做一間公司。
S I|V know|N some of you are worried,|- so|V let|O me|V be|C clear.=我知你哋有啲人擔心，所以我講清楚。
S Nobody|V will lose|O their job|M because of this change.=冇人會因為呢個改變冇咗份工。

M Together,|S we|V will have|O 400 *employees*|- and|O offices|A in six cities.=合埋之後，我哋有四百個員工，六個城市有辦公室。
S The *headquarters*|V will stay|A in Hong Kong,|- while|S a smaller office|V will open|A in Osaka.=總部會留喺香港，大阪會開間細啲嘅。
S Your pay and holidays|V will not change.=人工同假期唔變。

V Bring|O your questions|A to the meeting|M on Monday.|S I|V will answer|O every one of them.=有問題，星期一開會問，我逐條答。
- Grace=Grace`,
        w: [['merge', 24, ['合併', '打官司', '分開'], 'become one company|Together', '兩條線索：變做一間，後面又話 together。'], ['employees', 14, ['員工', '客人', '電腦'], '400', 'employ（請人）＋ ees（人）＝俾人請嘅人。'], ['headquarters', 15, ['總部', '分店', '工廠'], 'while a smaller office', 'while 兩邊對住：細嗰間喺大阪，大嗰間係總部。']],
        q: [['封 email 主要講乜？', '兩間公司會變一間', '公司要裁員', '公司要搬去大阪', 1], ['員工份工點？', '冇人會冇咗份工', '要重新見工', '人工減少', 3], ['大阪會有乜？', '一間細啲嘅辦公室', '總部', '工廠', 5]] },
      { k: 'talk', t: '同供應商傾價', av: 'boss', b: `
A>- Thanks for coming.|S We|V make|O paper cups.|S Each box|V is|C $50.=多謝你嚟。我哋做紙杯，每箱 $50。
B>S That|V is|C a bit *steep*.|S Another *supplier*|V asks for|O $42.=有少少貴喎。另一間供應商開價 $42。
A>S Theirs|V are|C thin.|S Ours|V do not leak.=佢哋啲薄，我哋嘅唔會漏。
B>S I|V believe|O you.|- But|S we|V buy|O two hundred boxes|M a month.=我信你。但係我哋每個月買二百箱。
A>M In that case,|S I|V can *come down*|M to $45.=咁樣，我可以減到 $45。
B>V Make|O it|C $43,|- and|S I|V will sign|M for two years.=$43 啦，我就簽兩年。
A>S You|V *drive a hard bargain*!|- All right,|S it|V is|C a deal.=你真係好識講價！好，成交。
B>- Great.|V Could|S you|V deliver|O the first boxes|M on Monday?=好。第一批可唔可以星期一送到？`,
        w: [['steep', 8, ['太貴', '好斜', '好薄'], 'asks for $42', 'steep 可以係「斜」。講價錢，就係太貴。'], ['supplier', 14, ['供貨嘅公司', '客人', '銀行'], 'asks for $42', 'suppli（供應）＋ er ＝供應貨品嘅人或者公司。'], ['come down', 21, ['減價', '落樓', '坐低'], 'to $45', '開價 $50，而家 $45：減價。'], ['drive a hard bargain', 17, ['好識講價', '揸車好快', '好好人'], 'Make it $43', '個客一路壓價，佢先咁講：好識講價。']],
        q: [['佢哋傾緊乜？', '紙杯嘅價錢', '請人', '租舖', 0], ['最後成交價幾多？', '$43', '$50', '$45', 5], ['點解買家有得講價？', '佢買得多', '佢哋係熟人', '啲杯漏水', 3]] },
      { k: 'line', t: '點解飯盒貴咗', head: 'Why Is Lunch So Expensive?', cap: 'Price of a lunch box', pre: '$', pic: 'bowl money', b: `
S Think|V about|O your lunch box. A few years ago|V it cost|O much less.=諗吓你個飯盒，幾年前平好多。
# 2010|32=2010 年，$32
# 2015|38=2015 年，$38
# 2020|45=2020 年，$45
# 2025|62=2025 年，$62

M When most prices go up together,|S we|V call|O it|C *inflation*.=當大部分價錢一齊升，我哋叫做通脹。
S Rice, oil and rent|V have all become|C *dearer*,|- so|S restaurants|V pass|O the cost|A to you.=米、油、租金全部貴咗，所以餐廳將成本轉嫁俾你。
- Is this always bad?|S A small rise|V is|C normal,|- and|S *wages*|V usually go up|M too.=一定係壞事？升少少係正常，人工通常都會加。
S The trouble|V starts|M when prices rise faster than pay.=麻煩係物價升得快過人工。
M Then|S the same money|V buys|O less,|- even though|S the number on your payslip|V looks|C bigger.=咁樣同一筆錢買到嘅嘢少咗，雖然糧單個數字大咗。`,
        w: [['inflation', 5, ['通脹，物價上升', '大減價', '天氣熱'], 'prices go up together', '前面就係解釋：啲嘢一齊貴。'], ['dearer', 8, ['貴咗', '親愛啲', '平咗'], 'the cost', 'dear 可以係「親愛」。講價錢，就係貴。'], ['wages', 24, ['人工', '飯盒', '稅'], 'prices rise faster than pay|payslip', '兩條線索：後面將物價同 pay 比，又講糧單。']],
        q: [['點解飯盒貴咗？', '米、油、租金都貴咗', '啲人食多咗', '飯盒大咗', 6], ['邊個情況最麻煩？', '物價升得快過人工', '人工加得快', '餐廳太多', 8], ['邊五年升得最多？', '2020 到 2025', '2010 到 2015', '2015 到 2020', 4]] },
      { k: 'news', t: '細舖點贏大公司', head: 'How a Tiny Shop Beat a Giant', pic: 'shop trophy', b: `
M When MegaMart opened next door,|S everyone|V thought|N Mrs Yip's shop would close within a year.=MegaMart 喺隔籬開張，個個以為葉太間舖一年內執笠。
S The *giant*|V had|O two hundred kinds of bread.|S She|V had|O six.=大公司有二百款麵包，佢得六款。
M In the first month,|S her sales|V fell|M by 40%.=頭一個月，佢生意跌咗四成。
S She|V could not *compete*|M on price,|- so|S she|V stopped trying.=佢喺價錢上鬥唔過，所以唔再鬥。

M Instead,|S she|V learned|O every customer's name.=反而佢記住每個客嘅名。
S She|V carried|O bags|A home|M for old people|- and|V kept|O bread|M for nurses on the night shift.=佢幫老人家拎袋返屋企，又留麵包俾夜更護士。
M Two years later,|S the *tide turned*.=兩年後，形勢反轉咗。
S MegaMart|V closed|O the branch,|- and|S Mrs Yip|V hired|O two *assistants*.=MegaMart 閂咗間分店，葉太請多兩個助手。
S "They|V sold|O bread,"|S she|V says.|S "I|V sold|O good mornings."=「佢哋賣麵包，」佢話：「我賣嘅係『早晨』。」`,
        w: [['giant', 20, ['講緊 MegaMart', '一個高佬', '葉太'], 'MegaMart|two hundred kinds of bread', '上一句講 MegaMart，呢度換個名：the giant。'], ['compete', 22, ['鬥，競爭', '食飯', '計數'], 'so she stopped trying', '鬥唔過，結果就唔再試。'], ['tide turned', 17, ['形勢反轉', '潮水退咗', '落雨'], 'MegaMart closed the branch', '唔係真係講潮水：之前輸，之後贏返。'], ['assistants', 14, ['助手', '老闆', '客人'], 'hired', 'assist（幫手）＋ ants（人）＝幫手嘅人。']],
        q: [['葉太點樣贏？', '對客人好', '賣得平啲', '款式多啲', 4], ['頭一個月佢生意點？', '跌咗四成', '升咗四成', '冇變', 2], ['兩年後邊個執咗？', 'MegaMart 分店', '葉太間舖', '兩間都執', 7]] }
    ],
    /* 22 科學 */
    [
      { k: 'sci', t: '冰點解會浮', head: 'Why Does Ice Float?', fig: 'ice', b: `
S Most things|V *shrink*|M when they get cold.|S Water|V does|O the opposite.=大部分嘢凍咗會縮細，水就相反。
M When water freezes,|S it|V *expands*|- and|V takes up|O more space.=水結冰嗰陣會脹大，佔多啲位。
M As a result,|S ice|V is|C lighter than the same amount of water,|- so|S it|V *floats*.=結果冰輕過同樣份量嘅水，所以會浮。
S This|V is|C good news for fish.=對魚嚟講係好消息。

M In winter,|S a lake|V freezes|M from the top.=冬天，湖由上面開始結冰。
S The ice|V acts|M like a blanket,|- and|S the water below|V stays|C just warm enough.=層冰好似張被，下面啲水啱啱夠暖。
M If ice sank,|S the whole lake|V would freeze,|- and|S nothing|V could *survive*.=如果冰會沉，成個湖會結晒冰，乜都生存唔到。`,
        w: [['shrink', 15, ['縮細', '變大', '變色'], 'the opposite|takes up more space', '水同佢相反，而水係變大，即係 shrink 係縮細。'], ['expands', 5, ['脹大', '縮細', '滾起'], 'takes up more space', '後面解釋：佔多啲位。'], ['floats', 22, ['浮起', '沉底', '溶咗'], 'lighter than the same amount of water, so', '輕過水，結果就會浮。'], ['survive', 22, ['生存', '游水', '結冰'], 'the whole lake would freeze', '成個湖結冰，結果乜都活唔到。']],
        q: [['冰點解會浮？', '輕過同樣份量嘅水', '入面有魚', '凍過水', 2], ['湖由邊度開始結冰？', '上面', '下面', '旁邊', 4], ['如果冰會沉會點？', '湖入面乜都活唔到', '魚會多咗', '水會暖啲', 6]] },
      { k: 'sci', t: '蜜蜂跳舞', head: 'The Dance of the Bee', fig: 'bee', b: `
M When a bee finds good flowers,|S she|V does not keep|O the secret.=蜜蜂搵到靚花，唔會自己收埋個秘密。
S She|V flies|A home|- and|V dances|A in front of the others.=佢飛返屋企，喺其他蜂面前跳舞。
S The dance|V looks|C like the number 8.=支舞好似個 8 字。
S The *direction* of the middle line|V shows|N where to fly.=中間條線嘅方向，話俾大家聽要飛去邊。
M The longer she dances,|- the further away|S the food|V is.=佢跳得越耐，食物就越遠。

S Karl von Frisch,|- the scientist who *cracked* this code,|V won|O a Nobel Prize|M in 1973.=破解呢個密碼嘅科學家馮弗里希，1973 年攞咗諾貝爾獎。
S Other *insects*|V use|O smell or sound,|- but|S very few|V can draw|O a map|M with their bodies.=其他昆蟲用氣味或者聲音，但好少可以用身體畫地圖。`,
        w: [['direction', 14, ['方向', '顏色', '長度'], 'where to fly', 'direct（指住）＋ ion ＝指住邊：方向。'], ['cracked', 8, ['解開咗', '整裂咗', '偷走咗'], 'this code', 'crack 可以係「裂開」。講密碼，就係解開。'], ['insects', 20, ['昆蟲', '花', '科學家'], 'a bee finds', 'other insects ＝其他同蜜蜂一類嘅：昆蟲。']],
        q: [['蜜蜂點解跳舞？', '話俾同伴知花喺邊', '因為開心', '想嚇走人', 3], ['跳得耐代表乜？', '食物好遠', '食物好近', '就嚟落雨', 4], ['馮弗里希做到乜？', '睇得明支舞講乜', '教蜜蜂跳舞', '養咗好多蜂', 5]] },
      { k: 'talk', t: '爸爸，點解？', av: 'f1', b: `
A>- Dad,|M why|V is|S the sea|C *salty*?=爸爸，點解個海係鹹嘅？
B>S Rain|V washes|O tiny bits of salt|A from rocks into rivers.=雨水將石頭啲鹽沖入河。
A>- But|S rivers|V are not|C salty!=但係條河唔鹹喎！
B>S There|V is|O only a *trace*.|- But|S rivers|V carry|O it|A to the sea|M for millions of years.=得好少好少。但係啲河將佢帶入海，帶咗幾百萬年。
A>- And then?=跟住呢？
B>S The sun|V heats|O the sea,|- and|S the water|V *evaporates*.|S It|V rises|M as a gas,|- but|S the salt|V stays.=太陽曬熱個海，啲水蒸發，變成氣升上天，但啲鹽留低。
A>- So|S the sea|V gets|C saltier and saltier?=咁個海咪越嚟越鹹？
B>M Very slowly.|S Some salt|V *sinks* to the bottom|- and|V becomes|C rock|M again.=好慢好慢。有啲鹽沉落底，又變返石頭。
A>- So|S rock|V becomes|C sea,|- and|S sea|V becomes|C rock!=即係石頭變海，海又變石頭！
B>- Exactly.|M Now|V finish|O your soup.=冇錯。而家飲埋碗湯啦。
A>M Why|V is|S the soup|C salty?=點解碗湯係鹹嘅？`,
        w: [['salty', 14, ['鹹', '甜', '凍'], 'the sea', 'salt（鹽）＋ y ＝有鹽味，鹹。'], ['trace', 24, ['好少少', '好多', '一種魚'], 'There is only|rivers are not salty', '兩條線索：only，同埋條河唔鹹。'], ['evaporates', 22, ['蒸發', '結冰', '變鹹'], 'heats the sea|rises as a gas', '曬熱啲水，結果變成氣升上天。'], ['sinks', 15, ['沉落底', '浮起', '飛走'], 'to the bottom', '去到底，同升上天相反：沉。']],
        q: [['個細路問乜？', '個海點解鹹', '魚點解識游水', '湯點解凍', 0], ['海水蒸發嗰陣，鹽會點？', '留喺個海', '一齊升上天', '變做雨', 5], ['啲鹽最初喺邊度嚟？', '石頭', '魚', '雨雲', 1]] },
      { k: 'news', t: '城市點解夜晚熱', head: 'Why Cities Stay Hot at Night', pic: 'building moon', b: `
M On a summer night,|S a city|V can be|C five degrees hotter|M than the villages around it.=夏天夜晚，城市可以熱過附近嘅村五度。
S Scientists|V call|O this *phenomenon*|C a heat island.=科學家叫呢個現象做「熱島」。
S The main cause|V is|C the ground.|S Roads and walls|V *absorb*|O heat|M all day|- and|V let|O it|A out|M after dark.=主要原因係地面：馬路同牆成日吸熱，天黑後先放出嚟。
S Air conditioners|V make|O it|C worse.|S They|V cool|O rooms|- but|V blow|O hot air|A into the street.=冷氣令情況更差：房凍咗，但熱風吹晒出街。

- However,|S there|V are|O simple *solutions*.=不過，有簡單嘅解決方法。
S Trees|V give|O shade,|- and|S white roofs|V send|O sunlight|A back into the sky.=樹有遮蔭，白色屋頂將陽光反返上天。
M In one city in Colombia,|S trees along busy roads|V *lowered*|O the temperature|M by about two degrees.=哥倫比亞有個城市喺繁忙馬路旁邊種樹，氣溫降咗大約兩度。`,
        w: [['phenomenon', 20, ['現象', '溫度計', '城市'], 'five degrees hotter', 'this 指返上一句：城市夜晚特別熱呢個現象。'], ['absorb', 15, ['吸收', '放走', '整凍'], 'let it out after dark', '日頭同夜晚相反：夜晚放出嚟，日頭就吸入去。'], ['solutions', 15, ['解決方法', '問題', '熱風'], 'worse|However', 'however 之前全部係問題，之後就係解決方法。'], ['lowered', 21, ['降低咗', '升高咗', '量度過'], 'by about two degrees|Trees give shade', '有樹遮蔭，溫度變咗兩度：降低。']],
        q: [['成篇想講乜？', '城市夜晚點解熱，點樣降溫', '夏天應該去邊玩', '冷氣點樣揀', 2], ['冷氣有乜問題？', '將熱風吹出街', '太嘈', '太貴', 3], ['邊樣可以降溫？', '種樹', '起多啲路', '開多啲冷氣', 6]] },
      { k: 'news', t: '章魚有幾叻', head: 'The Cleverest Animal in the Sea', pic: 'fish lens', b: `
S An octopus|V has|O three hearts, blue blood and eight arms.=章魚有三個心、藍色血同八隻手。
S It|V has|O no bones,|- so|S it|V can *squeeze*|A through a hole as small as a coin.=佢冇骨，所以可以迫過硬幣咁細嘅窿。
M Even more surprising,|S it|V can solve|O problems.=更驚人嘅係，佢識解難。
M In one test,|S a crab|V was put|A inside a closed jar.|S The octopus|V *twisted*|O the lid|- and|V took|O its dinner.=有個測試將隻蟹放入閂咗嘅樽，章魚扭開個蓋，攞到晚餐。
S Most of its brain cells|V are|A in its arms,|- so|S each one|V can act|M *independently*.=佢大部分腦細胞喺手度，所以每隻手可以各自行動。
S It|V can change|O colour|M in less than a second|M to hide from sharks.=佢唔使一秒就變到色，避開鯊魚。

M Sadly,|S this clever *creature*|V lives|M for only a year or two.=可惜，呢隻聰明嘅生物只係活一兩年。
S A mother|V guards|O her eggs|M for months,|V eats|O nothing,|- and|V dies|M when they *hatch*.=章魚媽媽守住啲蛋幾個月，乜都唔食，孵出嚟嗰陣就死。
S She|V never teaches|O her babies.|S Each octopus|V has to learn|O everything|M again.=佢冇機會教啲 BB。每隻章魚都要由頭學過晒。`,
        w: [['squeeze', 22, ['迫過去', '跳過去', '睇穿'], 'no bones, so', '冇骨，結果身體軟到可以迫過細窿。'], ['twisted', 23, ['扭開', '食咗', '畫花'], 'a closed jar|took its dinner', '之前閂住，之後攞到嘢食：中間就係扭開個蓋。'], ['independently', 24, ['各自，唔靠其他', '一齊', '好慢'], 'each one', 'in（唔）＋ depend（依靠）＋ ently。仲話每一隻都得：各自行動。'], ['creature', 20, ['生物，即係章魚', '科學家', '鯊魚'], 'An octopus', 'this clever creature 指返成篇講緊嘅章魚。'], ['hatch', 23, ['孵出嚟', '唔見咗', '變色'], 'eggs for months', '守住啲蛋幾個月，跟住嗰一步：孵出嚟。']],
        q: [['作者覺得更驚人嘅係乜？', '識解決問題', '有三個心', '識變色', 2], ['隻手點解可以自己行動？', '大部分腦細胞喺手度', '有八隻咁多', '冇骨', 4], ['點解每隻章魚都要由頭學？', '媽媽死咗，冇得教', '記性差', '住得遠', 8]] }
    ],
    /* 23 歷史 */
    [
      { k: 'plaq', t: '舊碼頭鐘樓', from: 'CITY MUSEUM', head: 'The Old Pier Clock', pic: 'clock column', b: `
S This clock tower|V was built|M in 1908|M for passengers from the ferries.=呢座鐘樓 1908 年為渡輪乘客而起。
# 1908|The tower opens=鐘樓啟用
# 1941|War stops the clock=戰爭令個鐘停咗
# 1946|The clock runs again=個鐘再行
# 1978|The pier is pulled down=碼頭拆咗

M Every hour|S its bell|V *chimed*,|- and|S workers|V knew|N it was time to go home.=個鐘每個鐘頭都敲響，工人就知夠鐘返屋企。
M During the war,|S the bell|V was *buried*|A in a garden|M so that nobody could steal it.=戰時有人將個鐘埋喺花園，咁就冇人偷到。
M When the pier was pulled down,|S people|V *campaigned*|N to save the tower.=拆碼頭嗰陣，市民發起行動爭取保留鐘樓。
S It|V is|C all that *remains* of the old pier.=佢係舊碼頭唯一留低嘅嘢。`,
        w: [['chimed', 19, ['敲響', '停咗', '跌落'], 'clock tower|its bell', '講鐘樓，個 bell 每個鐘頭做嘅事：敲響。'], ['buried', 22, ['埋咗喺地下', '賣咗', '敲響'], 'so that nobody could steal it', '想冇人偷到，所以埋喺花園。'], ['campaigned', 22, ['發起行動爭取', '踢波', '瞓覺'], 'to save the tower', '目的係保住鐘樓，所以一齊行動。'], ['remains', 23, ['剩低', '俾錢', '唔見咗'], 'was pulled down', '碼頭拆咗之後，仲喺度嘅就係剩低嘅。']],
        q: [['今日仲見到乜？', '鐘樓', '碼頭', '渡輪', 8], ['戰時個鐘去咗邊？', '埋咗喺花園', '俾人偷咗', '掉咗落海', 6], ['個鐘幾時再行？', '1946 年', '1941 年', '1978 年', 3]] },
      { k: 'note', t: '一封戰時家書', from: '1943', b: `
- My dear Rose,=親愛嘅 Rose：

S I|V am writing|O this|M by the light of one candle.=我靠住一支蠟燭寫呢封信。
S We|V have had|O no bread|M since Tuesday,|- and|S the boys|V are|C *starving*.=星期二到而家都冇麵包，班兄弟餓到死。
S I|V cannot tell|I you|N where we are.|S They|V *censor*|O every letter|- and|V cut out|O the names of places.=我唔可以話你知我哋喺邊。每封信佢哋都會審查，將地名剪走。
M Last night|S it|V snowed,|- and|S both sides|V stopped|O fighting|M for an hour.=琴晚落雪，兩邊停咗火一個鐘。
S Somebody on the other side|V began to sing,|- and|S we|V joined in.=對面有人開始唱歌，我哋一齊唱。
S The *enemy*|V has|O a good voice!=敵人把聲幾好喎！

V Do not wait|A by the window.|V Plant|O the beans|- and|V teach|I Billy|O to whistle.=唔好喺窗邊等。種啲豆，教 Billy 吹口哨。
M When this is over,|S I|V will walk|A through that door|- and|V complain|A about your tea.=打完仗，我會行入嗰道門，嫌你沖嘅茶。
- Yours always,|- Arthur=永遠屬於你嘅 Arthur`,
        w: [['starving', 22, ['餓到死', '好飽', '好開心'], 'no bread since Tuesday', '幾日冇麵包，結果就係好餓。'], ['censor', 5, ['檢查，剪走內容', '寄出去', '燒咗佢'], 'cut out the names of places', '後面就講佢哋點做：剪走啲地名。'], ['enemy', 20, ['敵人', '朋友', '醫生'], 'Somebody on the other side', '對面嗰個人換個名：the enemy。']],
        q: [['寫信嗰個喺邊？', '戰場', '屋企', '餐廳', 4], ['點解封信冇地名？', '會俾人剪走', '佢唔記得咗', '佢唔想講', 3], ['琴晚發生咩事？', '兩邊停火唱歌', '打贏咗', '有人送麵包嚟', 5]] },
      { k: 'news', t: '茶嘅歷史', head: 'A Short History of Tea', pic: 'cup leaf', b: `
S Tea|V began|M as a medicine.|M Long ago in China,|S people|V boiled|O the leaves|N to treat headaches.=茶最初係藥。好耐之前喺中國，人哋煲茶葉醫頭痛。
M By the year 800,|S it|V had become|C an everyday drink.=去到公元八百年，已經變成日日飲嘅嘢。
M When tea came to Europe|M in the 1600s,|S it|V was|C so *costly*|N that families kept it in a locked box.=1600 年代茶傳到歐洲，貴到啲家庭要鎖喺個盒入面。
M Later,|S fast ships|V brought|O much more of it,|- and|S the price|V *tumbled*.=後來快船運嚟好多，價錢就急跌。

M Around 1908,|S an American shop owner|V sent out|O *samples*|A in small silk bags.=大約 1908 年，有個美國店主用細絲袋寄樣本俾人試。
S Customers|V *mistakenly* put|O the whole bag|A into hot water.|S The tea bag|V was born!=啲客搞錯咗，成個袋放入熱水。茶包就咁誕生！
M In the 1980s,|S a shop in Taiwan|V added|O sweet black balls,|- and|S bubble tea|V *conquered*|O the world.=1980 年代，台灣有間舖加咗甜嘅黑色粒粒，珍珠奶茶就紅遍全世界。`,
        w: [['costly', 22, ['好貴', '好苦', '好平'], 'kept it in a locked box', '貴到要鎖住。so … that 就係箭咀。'], ['tumbled', 22, ['急跌', '急升', '冇變'], 'brought much more of it', '貨多咗好多，結果價錢會跌。'], ['samples', 24, ['試用嘅樣本', '賬單', '茶杯'], 'shop owner|small', '兩條線索：店主寄俾人，又係細細包。'], ['mistakenly', 14, ['搞錯咗', '特登', '慢慢'], 'the whole bag into hot water', 'mistaken（搞錯）＋ ly ＝搞錯咗咁做。'], ['conquered', 8, ['紅遍', '攻打', '唔記得'], 'the world', 'conquer 本來係「征服」。講飲品，就係個個都飲。']],
        q: [['成篇跟乜嘢次序寫？', '由最早寫到近代', '由最貴寫到最平', '由最好飲寫起', 0], ['歐洲人點解鎖住啲茶？', '太貴', '有毒', '怕濕', 2], ['茶包點嚟？', '客人搞錯咗', '科學家發明', '船員諗出嚟', 5]] },
      { k: 'story', t: '第一個女司機', head: 'Behind the Wheel', pic: 'bus woman', b: `
M In 1962,|S Ada Fok|V walked|A into the bus company|- and|V asked for|O a driver's job.=1962 年，霍雅達行入巴士公司，話想做司機。
S The manager|V laughed|M so hard|N that he dropped his cup.=經理笑到跌咗隻杯。
S Women|V could sell|O tickets,|- but|S they|V had never been *permitted*|N to drive.=女人可以賣飛，但從來唔准揸車。
S She|V came back|M every Monday|M for a year.|M In the end,|S her *persistence*|V won.=佢一年嚟逢星期一都返嚟。最後佢嘅堅持贏咗。

M On her first day,|S some passengers|V *got off*|M when they saw her.=第一日，有啲乘客一見到佢就落車。
M Three stops later,|S one old man|V stayed|A on the bus|- and|V fell|C asleep.=三個站之後，有個老伯留喺車上，仲瞓著咗。
S Ada|V always said|N it was the greatest *compliment* of her life.=Ada 成日話，呢個係佢一生最大嘅讚賞。
M When she *retired*|M in 1995,|S half of the company's drivers|V were|C women.=1995 年佢退休嗰陣，公司一半司機係女人。`,
        w: [['permitted', 15, ['准許', '想要', '唔記得'], 'could sell tickets, but', 'but 兩邊對住：賣飛就得，揸車就未試過「准」。'], ['persistence', 20, ['堅持', '唔耐煩', '駕駛'], 'came back every Monday for a year', '總結返上一句：一年嚟逢星期一都去，就係堅持。'], ['got off', 7, ['落咗車', '上咗車', '拍手'], 'passengers|when they saw her', '見到佢就走：落車。下一句嗰個就 stayed on。'], ['compliment', 24, ['讚賞', '侮辱', '意外'], 'fell asleep|greatest', '有人安心到瞓著，又話係 greatest：讚佢揸得穩。'], ['retired', 23, ['退休', '入職', '受傷'], 'In 1962|in 1995', '1962 年開始做，三十幾年後：退休。']],
        q: [['Ada 係邊個？', '第一個女巴士司機', '第一個女經理', '賣飛嘅人', 0], ['有人瞓著咗，佢點解開心？', '代表人哋信佢揸車', '佢可以早啲收工', '佢唔使講嘢', 6], ['佢點樣得到份工？', '逢星期一返嚟問', '寫信投訴', '識得個經理', 3]] },
      { k: 'news', t: '電梯點改變城市', head: 'How the Lift Changed the City', pic: 'building arrow', b: `
M Before lifts,|S the best rooms|V were|A near the ground.=未有電梯之前，最好嘅房喺低層。
S Only the poor|V climbed|O six flights of stairs|A to the *attic*,|- which was hot in summer and freezing in winter.=得窮人先要行六層樓梯上閣樓，夏天熱、冬天凍。
S Lifts|V already existed,|- but|S people|V feared|N the rope would *snap*.=其實已經有電梯，但啲人驚條繩會斷。

M In 1854,|S Elisha Otis|V stood|A on a platform|A high above a crowd in New York.=1854 年，奧的斯企喺紐約一班人頭頂嘅平台上面。
S He|V ordered|O a man|N to cut the rope.|S The crowd|V *gasped*.=佢叫人斬斷條繩，全場倒抽一口氣。
S The platform|V fell|M a few centimetres|- and|V stopped.|S His safety *brake*|V had worked.=平台跌咗幾厘米就停咗。佢個安全掣有用。

M Within sixty years,|S buildings|V grew|M from six floors to fifty.=六十年內，大廈由六層變做五十層。
S The rich|V moved|A up|M for the view,|- and|S the top floor|V became|C the most *desirable*|M of all.=有錢人搬上去睇景，頂樓變咗最多人想要。
S One small invention|V had turned|O the city|C upside down.=一個細細嘅發明，將成個城市反轉咗。`,
        w: [['attic', 24, ['頂樓小房', '地牢', '花園'], 'six flights of stairs', '行六層樓梯先到，又曬到好熱：屋頂下面嘅房。'], ['snap', 22, ['斷開', '影相', '綁實'], 'people feared the rope', '點解驚搭電梯？驚條繩斷。'], ['gasped', 22, ['嚇到抽一口氣', '拍手', '瞓著咗'], 'cut the rope', '見到人斬斷繩，結果個個嚇親。'], ['brake', 23, ['煞停個掣', '繩', '樓梯'], 'and stopped', '跌咗幾厘米就停：因為有煞車。'], ['desirable', 14, ['好多人想要', '好危險', '好平'], 'The rich moved up', 'desir（想要）＋ able ＝值得想要。']],
        q: [['電梯令邊樣嘢反轉咗？', '有錢人由低層搬上高層', '窮人搬咗去紐約', '樓梯多咗', 7], ['Otis 點樣令人信佢？', '叫人斬斷繩俾人睇', '寫咗本書', '送免費電梯', 4], ['最後一句想講乜？', '細發明有大影響', '城市好危險', '安全掣好貴', 8]] }
    ],
    /* 24 公民 */
    [
      { k: 'gov', t: '垃圾新規矩', from: 'CITY GOVERNMENT', head: 'New Rubbish Rules', fig: 'bags', b: `
- What is changing?=有乜改變？
M From 1 October,|S every home|V must *separate*|O food waste, paper and plastic.=十月一號起，每戶都要將廚餘、紙、膠分開。
S Green bags|V are|C for food,|- and|S blue bags|V are|C for paper and plastic.=綠色袋裝廚餘，藍色袋裝紙同膠。
S Everything else|V goes|A into a grey bag,|- which costs $2.=其他全部放灰色袋，$2 一個。

- Why?=點解？
S Our *landfill*|V will be|C full|M by 2030.|S It|V receives|O 900 trucks of rubbish|M a day.=我哋個堆填區 2030 年就滿，每日收九百車垃圾。

- What if I break the rules?=唔守規矩會點？
M The first time,|S you|V will get|O a warning.|M After that,|S the *penalty*|V is|C $400.=第一次警告，之後罰 $400。

- Who can get help?=邊個有得幫？
S Families on a low *income*|V can collect|O twenty free bags|M a month.=低收入家庭每個月可以攞二十個免費袋。`,
        w: [['separate', 13, ['分開', '混埋', '燒咗'], 'food waste, paper and plastic', '排住三樣唔同嘅嘢，跟住又話唔同色嘅袋：分開。'], ['landfill', 24, ['堆填區', '學校', '停車場'], '900 trucks of rubbish', 'land（地）＋ fill（填）。每日收九百車垃圾：堆填區。'], ['penalty', 23, ['罰則', '獎金', '人工'], 'a warning|After that', '第一次警告，再犯嗰一步就係罰。'], ['income', 24, ['收入', '出口', '樓層'], 'Families on a low|free bags', 'in（入）＋ come（嚟）＝入嚟嘅錢。低就有得幫。']],
        q: [['十月開始要做乜？', '將垃圾分開', '唔准掉垃圾', '每日俾 $2', 1], ['膠樽放入邊隻袋？', '藍色', '綠色', '灰色', 2], ['第二次唔守規矩會點？', '罰 $400', '警告', '坐監', 7]] },
      { k: 'letter', t: '泊車告票', from: 'ROAD OFFICE', sub: 'Parking fine: car XK 2041', pic: 'car', b: `
- Dear driver,=司機：

S Your car|V was found|A in a bus lane|M at 9.15 a.m. on 4 May.=五月四號朝早九點十五分，你架車停咗喺巴士線。
S This|V is|C an *offence*,|- and|S the fine|V is|C $450.=呢個係違規，罰款 $450。
M If you pay within 14 days,|S you|V pay|O only $225.=十四日內俾，只係 $225。

S You|V have|O the right|N to *appeal*.=你有權上訴。
M If you believe the fine is wrong,|V write|A to us|- and|V send|O *evidence*,|- such as photos or a doctor's letter.=如果你覺得罰錯，寫信嚟，附上證據，例如相片或者醫生信。
S An *independent* officer|V will decide|M within a month.|S He or she|V does not work|A for this office.=一位獨立官員一個月內會決定，佢唔係呢個部門嘅人。

V Do not ignore|O this letter.|M After 28 days,|S the fine|V will double.=唔好唔理呢封信。二十八日後，罰款加倍。`,
        w: [['offence', 22, ['犯規', '好事', '意外'], 'the fine is $450', '結果要罰錢，原因就係犯咗規。'], ['appeal', 24, ['上訴，要求改判', '即刻俾錢', '投票'], 'You have the right|the fine is wrong', '係一種權利，用喺覺得罰錯嗰陣：上訴。'], ['evidence', 5, ['證據', '罰款', '車牌'], 'such as photos', 'such as 後面係例子：相、醫生信。'], ['independent', 24, ['獨立，兩邊都唔靠', '好惡', '新嚟'], 'does not work for this office', 'in（唔）＋ depend（依靠）＋ ent。下一句仲解釋埋。']],
        q: [['佢點解要罰錢？', '車停喺巴士線', '揸得太快', '冇帶車牌', 1], ['第十日俾要幾多？', '$225', '$450', '$900', 3], ['覺得罰錯可以點？', '寫信兼附證據', '唔理佢', '打俾警察', 5]] },
      { k: 'mail', t: '投訴信點寫', from: 'Peter Ng', sub: 'Broken washing machine, order 5530', pic: 'shop cross', b: `
- Dear Sir or Madam,=敬啟者：

M On 2 March,|S I|V bought|O a washing machine|A from your shop.|S It|V stopped|M after three weeks.=三月二號我喺你哋舖頭買咗部洗衣機，三個星期就停咗。
S I|V have called|O you|M four times.|S Nobody|V has *responded*.=我打過四次嚟，冇人回覆。
S Your website|V *guarantees*|O every machine|M for two years.=你哋網站話每部機保用兩年。

M Therefore,|S I|V *request*|O a full refund of $3,200|M within 14 days.=所以我要求十四日內全數退返 $3,200。
S I|V have attached|O the receipt and two photos.=我附上收據同兩張相。
M If this is not *resolved*,|S I|V will contact|O the Consumer Council.=如果解決唔到，我會搵消費者委員會。
S I|V hope|N that will not be necessary.=希望唔使去到嗰步。

- Yours faithfully,|- Peter Ng=吳彼得謹啟`,
        w: [['responded', 22, ['回覆', '投訴', '俾錢'], 'called you four times', '打咗四次仲要寫信，因為冇人覆。'], ['guarantees', 19, ['保用，保證', '洗乾淨', '賣出'], 'every machine for two years', '網站講部機兩年：保用。'], ['request', 4, ['要求', '拒絕', '多謝'], 'Therefore', 'therefore（所以）之後，就係佢想要嘅嘢。'], ['resolved', 24, ['解決', '開始', '寫低'], 'If this is not|I will contact', '「如果唔…，我就搵消委會」：唔解決先會咁做。']],
        q: [['佢想要乜？', '全數退錢', '換部新機', '一封道歉信', 4], ['舖頭之前點對佢？', '冇人回覆', '話要收錢', '即刻換機', 2], ['如果唔解決會點？', '佢搵消委會', '佢會算數', '佢買過部', 6]] },
      { k: 'news', t: '麵包奇案', head: 'Baker Not Guilty in Bread Case', pic: 'scale', b: `
S A court|V *cleared*|O baker Victor Lau|M yesterday|M of stealing 300 loaves of bread.=法庭昨日判麵包師傅劉偉德冇偷三百個麵包。
S The bread|V *disappeared*|A from a factory|M on the night of 5 June.=六月五號夜晚，啲麵包喺工廠唔見咗。
S A *witness*|V said|N she saw a tall man with a white van.=有個證人話見到個高佬同架白色貨車。
S Mr Lau|V has|O a white van,|- but|S he|V is|C only 1.6 metres tall.=劉生有架白色貨車，但佢得一米六。
S A camera|V also showed|O him|A at his daughter's school concert|M at the time.=鏡頭仲影到佢當時喺個女嘅學校音樂會。

S "The *case* against him|V is|C empty,"|V said|S Judge Ho.|S "I|V find|O him|C not guilty."=「告佢嘅理據係空嘅，」何法官話：「我判佢無罪。」
A Outside the court,|S Mr Lau|V gave|O free bread|A to the reporters.=喺法庭外面，劉生派免費麵包俾記者。
S The police|V are still looking|A for the real *thief*.=警方仲搵緊真正嘅賊。`,
        w: [['cleared', 24, ['判無罪', '清潔咗', '捉咗'], 'A court|not guilty', '兩條線索：做嘅係法庭，後面又話 not guilty。'], ['disappeared', 2, ['唔見咗', '焗好咗', '減咗價'], 'stealing', 'dis（唔）＋ appeared（出現）＝唔見咗。'], ['witness', 5, ['證人，親眼見到嘅人', '法官', '小偷'], 'she saw a tall man', '後面就係佢見到嘅嘢：親眼見到嘅人。'], ['case', 8, ['控告嘅理據', '行李箱', '電話套'], 'said Judge Ho', 'case 可以係「箱」。法官講，就係宗案件。'], ['thief', 22, ['賊', '證人', '記者'], 'stealing 300 loaves', '麵包俾人偷咗，警察搵緊做嗰個：賊。']],
        q: [['最後點判？', '無罪', '罰錢', '坐監', 5], ['點樣證明唔係佢？', '當時喺學校音樂會', '佢冇貨車', '佢病咗', 4], ['警察而家做緊乜？', '搵真正嘅賊', '搵返啲麵包', '食緊麵包', 7]] },
      { k: 'news', t: '條橋應唔應該起', head: 'Bridge Vote Divides Town', pic: 'vote wave', b: `
M On Sunday,|S the people of Green Bay|V will vote|M on a new bridge.=星期日，綠灣居民會投票決定起唔起新橋。
S Those *in favour*|V say|N it will cut the trip to the hospital from forty minutes to ten.=贊成嘅人話，去醫院會由四十分鐘變十分鐘。
S Shop owners|V also expect|O more visitors and new jobs.=舖頭老闆仲預計有多啲遊客同新工作。

S *Opponents*|V argue|N that $80 million is far too much for a town of 6,000.=反對嘅人話，六千人嘅鎮俾八千萬實在太多。
S They|V also fear|N that traffic will *pollute* the quiet bay, where rare birds live.=佢哋亦怕車流會污染寧靜嘅海灣，嗰度有罕見嘅雀鳥。

S Some people|V suggest|O a *compromise*:|O a faster ferry that costs half as much.=有啲人提出折衷方案：快啲嘅渡輪，價錢得一半。
- However,|S the last ferry|V would leave|M at eleven,|- and|S babies|V do not *consult*|O a timetable.=但尾班渡輪十一點開，BB 出世唔會睇時間表。
S The mayor|V has refused|N to take sides.|S "I|V have|O one vote,|M like everyone else."=市長拒絕表態：「我同大家一樣，得一票。」
S The result|V will be *announced*|M on Monday morning.=結果星期一朝早公布。`,
        w: [['in favour', 15, ['贊成', '反對', '唔知'], 'cut the trip to the hospital', '佢哋淨係講好處，同下面嗰班人相反。'], ['Opponents', 15, ['反對嘅人', '舖頭老闆', '醫生'], 'far too much', '佢哋講壞處，同贊成嗰班相反。'], ['pollute', 24, ['污染', '美化', '行過'], 'fear that traffic|quiet bay', '兩條線索：佢哋「驚」，又係車對海灣做嘅事。'], ['compromise', 5, ['折衷，兩邊讓少少', '抗議', '選舉'], 'a faster ferry that costs half as much', '冒號後面就係解釋：快啲，又平一半。'], ['consult', 24, ['查睇', '撕爛', '買'], 'a timetable', '對住時間表會做乜？查睇。'], ['announced', 23, ['公布', '取消', '投票'], 'On Sunday|The result', '星期日投票，第二日對個結果做乜？公布。']],
        q: [['篇文撐邊邊？', '兩邊都講，冇話撐邊個', '撐起橋', '反對起橋', 7], ['反對嘅人最怕乜？', '太貴同污染', '冇工開', '醫院太遠', 3], ['渡輪方案有乜問題？', '尾班十一點就開', '貴過條橋', '船太細', 6]] }
    ]
  ];

  /* ───── 字庫：每站 4 組 ───── */
  const words = [
    /* 19 學校 */
    [
      { n: '上堂', w: ['course|O|課程|I took a cooking course.|我讀咗個煮食課程。', 'lesson|S|一堂課|The lesson starts at nine.|九點開始上堂。', 'language|O|語言|She speaks a new language.|佢識講一種新語言。', 'skill|C|技能|Driving is a useful skill.|揸車係有用嘅技能。', 'knowledge|O|知識|Books give us knowledge.|書俾我哋知識。', 'education|S|教育|Education opens doors.|教育打開好多門。', 'university|A|大學|My son is at university.|我個仔讀緊大學。', 'degree|O|學位|He got his degree at 50.|佢五十歲攞到學位。'] },
      { n: '成績', w: ['grade|O|成績，等級|She got a good grade.|佢攞到好成績。', 'progress|O|進步|He is making progress.|佢進步緊。', 'effort|O|努力|Thank you for your effort.|多謝你咁努力。', 'ability|O|能力|She has the ability to lead.|佢有能力帶隊。', 'improve|V|改善，進步|I want to improve my English.|我想英文好啲。', 'fair|C|公平|The test was fair.|個測驗好公平。', 'explain|V|解釋|Please explain this word.|請解釋呢個字。', 'attention|O|專心，注意|Please pay attention.|請專心啲。'] },
      { n: '學校通告', w: ['class|S|班；一堂課|My class has 30 children.|我班有三十個小朋友。', 'join|V|參加|You can join the club.|你可以參加個會。', 'activity|C|活動|Swimming is my favourite activity.|游水係我最鍾意嘅活動。', 'group|A|組|We work in a small group.|我哋分細組做。', 'teacher|S|老師|The teacher knows my name.|老師記得我個名。', 'library|A|圖書館|I read at the library.|我喺圖書館睇書。', 'art|O|美術，藝術|My daughter loves art.|我個女好鍾意美術。', 'absent|C|缺席|He was absent on Monday.|佢星期一冇返學。'] },
      { n: '升學', w: ['college|A|專上學院|She teaches at a college.|佢喺學院教書。', 'apply|V|申請|You can apply online.|你可以上網申請。', 'award|O|獎|He won an award.|佢攞咗個獎。', 'chance|O|機會|Give me one more chance.|俾多次機會我。', 'future|O|將來|Think about your future.|諗吓你嘅將來。', 'field|A|範疇；田野|She works in the medical field.|佢做醫療嗰行。', 'graduate|V|畢業|I will graduate in June.|我六月畢業。', 'goal|C|目標；入球|My goal is to read this book.|我嘅目標係睇晒呢本書。'] }
    ],
    /* 20 娛樂 */
    [
      { n: '球賽', w: ['game|S|比賽；遊戲|The game ended at ten.|場比賽十點完。', 'player|S|球員|The player hurt his knee.|個球員整親膝頭。', 'fan|S|球迷；風扇|One fan cried all night.|有個球迷喊咗成晚。', 'ball|O|波|Kick the ball to me.|將個波踢俾我。', 'coach|S|教練；旅遊巴|The coach shouted all night.|教練嗌咗成晚。', 'champion|C|冠軍|She is the world champion.|佢係世界冠軍。', 'crowd|S|人群|The crowd went quiet.|人群靜晒。', 'final|O|決賽；最後|We watched the final at home.|我哋喺屋企睇決賽。'] },
      { n: '睇戲', w: ['movie|O|電影|I saw a good movie.|我睇咗套好戲。', 'scene|S|一幕|The last scene is sad.|最後一幕好傷感。', 'role|O|角色；作用|She plays the main role.|佢做主角。', 'character|C|角色|The dog is my favourite character.|隻狗係我最鍾意嘅角色。', 'stage|A|舞台|She stood on the stage.|佢企喺台上。', 'director|S|導演；總監|The director is only 25.|個導演先得 25 歲。', 'audience|S|觀眾|The audience laughed.|觀眾笑晒。', 'funny|C|好笑|That film is really funny.|嗰套戲真係好好笑。'] },
      { n: '音樂', w: ['music|O|音樂|I play music when I cook.|我煮飯會播音樂。', 'band|S|樂隊|The band plays every Friday.|樂隊逢星期五表演。', 'artist|C|藝術家；歌手|My uncle is an artist.|我叔叔係藝術家。', 'perform|V|表演|They perform on the street.|佢哋喺街頭表演。', 'record|O|唱片；紀錄|He broke the world record.|佢破咗世界紀錄。', 'famous|C|出名|This singer is famous in Japan.|呢個歌手喺日本好出名。', 'talent|O|天分|She has real talent.|佢真係有天分。', 'album|S|唱片專輯；相簿|Her new album is out.|佢隻新碟出咗。'] },
      { n: '潮流', w: ['culture|O|文化|I want to learn about the culture.|我想了解呢度嘅文化。', 'fashion|C|時裝，潮流|Old jackets are in fashion.|舊外套又興返。', 'popular|C|受歡迎|This cafe is popular.|呢間咖啡店好受歡迎。', 'trend|C|趨勢|Slow food is a new trend.|慢食係新趨勢。', 'original|C|原創；原本|The original sign is still here.|原本嘅招牌仲喺度。', 'enjoy|V|享受，鍾意|I enjoy long walks.|我鍾意行好遠。', 'series|O|一套，系列|I finished the series in a day.|我一日煲晒成套劇。', 'release|V|推出；放走|They will release it in May.|佢哋五月推出。'] }
    ],
    /* 21 生意 */
    [
      { n: '數字', w: ['profit|O|利潤|We made a small profit.|我哋賺咗少少。', 'loss|O|虧損；損失|The shop made a loss.|間舖蝕咗錢。', 'figure|S|數字；身形|This figure is wrong.|呢個數錯咗。', 'double|V|多一倍|Sales will double this year.|今年銷量會多一倍。', 'drop|V|跌；跌低|Prices drop in January.|一月會跌價。', 'level|S|水平；層|The water level is high.|水位好高。', 'quarter|A|四分一；一季|Sales rose in the first quarter.|第一季銷量升咗。', 'trade|S|貿易|Trade between the two cities grew.|兩個城市嘅貿易多咗。'] },
      { n: '公司', w: ['business|S|生意|Business is good this month.|今個月生意好。', 'industry|A|行業|She works in the food industry.|佢做飲食業。', 'deal|O|交易|We made a deal.|我哋成交咗。', 'leader|C|領袖|A good leader listens.|好嘅領袖識得聽。', 'employ|V|請（人）|They employ sixty people.|佢哋請咗六十個人。', 'department|A|部門|He is in the sales department.|佢喺銷售部。', 'success|C|成功|The new menu was a success.|新餐牌好成功。', 'project|S|計劃，項目|The project took three years.|個項目用咗三年。'] },
      { n: '傾生意', w: ['supply|V|供應|They supply our coffee.|佢哋供應咖啡俾我哋。', 'demand|S|需求；要求|Demand is higher in winter.|冬天需求大啲。', 'contract|O|合約|Read the contract first.|睇清楚合約先。', 'product|S|產品|Our best product is this bag.|我哋最好嘅產品係呢個袋。', 'brand|C|牌子|It is a Japanese brand.|呢個係日本牌子。', 'invest|V|投資|Do not invest all your money.|唔好將錢全部投資晒。', 'goods|S|貨物|The goods arrived late.|批貨遲咗到。', 'target|O|目標|We reached our target.|我哋達到目標。'] },
      { n: '經濟', w: ['economy|S|經濟|The economy is growing.|經濟增長緊。', 'tax|O|稅|I pay tax every year.|我年年交稅。', 'debt|O|債|He paid off his debt.|佢還清咗債。', 'fund|O|基金；一筆錢|We started a school fund.|我哋開咗個學校基金。', 'expensive|C|貴|That hotel is expensive.|嗰間酒店好貴。', 'cheap|C|平|The noodles are cheap and good.|啲麵又平又正。', 'earn|V|賺|I earn more than before.|我賺得多過以前。', 'global|C|全球嘅|Coffee is a global business.|咖啡係全球生意。'] }
    ],
    /* 22 科學 */
    [
      { n: '研究', w: ['research|O|研究|She does research on sleep.|佢研究瞓覺。', 'test|O|測試；測驗|We did a test on the water.|我哋測試咗啲水。', 'discover|V|發現|What did they discover?|佢哋發現咗乜？', 'method|C|方法|This is a simple method.|呢個方法好簡單。', 'observe|V|觀察|We observe the birds at dawn.|我哋天光時觀察雀仔。', 'measure|V|量度|Measure the table first.|量度張枱先。', 'lab|A|實驗室|She works in a lab.|佢喺實驗室做嘢。', 'experiment|S|實驗|The experiment failed twice.|個實驗失敗咗兩次。'] },
      { n: '天同地', w: ['planet|C|行星|We live on a small planet.|我哋住喺個細行星。', 'earth|S|地球；泥土|The earth goes around the sun.|地球圍住太陽轉。', 'air|S|空氣|The air is clean here.|呢度空氣好乾淨。', 'star|O|星；明星|I can see one star.|我見到一粒星。', 'temperature|S|溫度|The temperature fell at night.|夜晚溫度跌咗。', 'surface|S|表面|The surface is smooth.|表面好滑。', 'energy|O|能量；精力|The sun gives us energy.|太陽俾我哋能量。', 'moon|S|月亮|The moon is bright tonight.|今晚月亮好光。'] },
      { n: '生物', w: ['nature|O|大自然|He loves nature.|佢熱愛大自然。', 'species|S|物種|This species lives in the sea.|呢個物種住喺海。', 'plant|O|植物；種|Water the plant once a week.|棵植物每星期淋一次。', 'human|C|人類|To make mistakes is human.|係人都會犯錯。', 'wild|C|野生|These horses are wild.|呢啲馬係野生嘅。', 'grow|V|生長|Tomatoes grow fast in summer.|番茄夏天生得快。', 'bone|O|骨|The dog hid its bone.|隻狗收埋咗條骨。', 'cell|S|細胞|A cell is very small.|細胞好細。'] },
      { n: '環境', w: ['environment|O|環境|We must protect the environment.|我哋要保護環境。', 'climate|S|氣候|The climate is changing.|氣候變緊。', 'plastic|O|塑膠|Use less plastic.|用少啲膠。', 'forest|A|森林|We walked in the forest.|我哋喺森林行。', 'damage|O|損壞|The storm did a lot of damage.|場風暴造成好多損壞。', 'effect|O|影響，效果|The medicine had no effect.|隻藥冇效。', 'cause|O|原因；引致|They found the cause of the fire.|佢哋搵到起火原因。', 'ocean|A|海洋|Whales live in the ocean.|鯨魚住喺海洋。'] }
    ],
    /* 23 歷史 */
    [
      { n: '舊時', w: ['history|O|歷史|I like the history of food.|我鍾意食物嘅歷史。', 'past|A|過去|Things were cheaper in the past.|以前啲嘢平啲。', 'ancient|C|古代|This road is ancient.|呢條路好古老。', 'king|S|國王|The king had six sons.|國王有六個仔。', 'queen|S|女王；王后|The queen loved gardens.|女王好鍾意花園。', 'village|A|村|He was born in a village.|佢喺條村出世。', 'tradition|C|傳統|This dinner is a family tradition.|呢餐飯係我哋家庭傳統。', 'period|C|時期|It was a difficult period.|嗰段時期好艱難。'] },
      { n: '打仗同和平', w: ['war|S|戰爭|The war lasted six years.|場仗打咗六年。', 'peace|O|和平|Everyone wants peace.|個個都想和平。', 'army|O|軍隊|He joined the army.|佢加入咗軍隊。', 'soldier|S|士兵|The soldier wrote home.|個士兵寫信返屋企。', 'fight|V|打鬥；爭取|They fight for clean water.|佢哋爭取乾淨食水。', 'defeat|V|打敗|Can they defeat the champion?|佢哋打唔打得贏冠軍？', 'freedom|O|自由|They wanted freedom.|佢哋想要自由。', 'power|O|權力；電力|The king lost his power.|國王冇咗權力。'] },
      { n: '人物', w: ['birth|O|出生|She gave birth to twins.|佢生咗對孖。', 'childhood|O|童年|I had a happy childhood.|我童年好開心。', 'marry|V|結婚|Will you marry me?|你嫁唔嫁俾我？', 'hero|C|英雄|My dad is my hero.|爸爸係我嘅英雄。', 'generation|S|一代人|The next generation will decide.|下一代會決定。', 'death|M|死亡|After his death, she moved away.|佢死咗之後，佢搬走咗。', 'dream|O|夢；夢想|I had a strange dream.|我發咗個怪夢。', 'inspire|V|啟發，鼓舞|Good teachers inspire us.|好老師啟發我哋。'] },
      { n: '古蹟', w: ['museum|A|博物館|Meet me at the museum.|喺博物館等。', 'castle|O|城堡|We climbed up to the castle.|我哋行上城堡。', 'tower|S|塔|The tower is 90 metres high.|座塔高九十米。', 'stone|C|石頭|The steps are made of stone.|啲樓梯係石造嘅。', 'wooden|C|木造嘅|I bought a wooden spoon.|我買咗隻木匙羹。', 'destroy|V|毀滅|Fire can destroy a house.|火可以燒晒間屋。', 'valuable|C|好值錢|This old coin is valuable.|呢個舊硬幣好值錢。', 'statue|S|雕像|The statue has no arms.|個雕像冇手。'] }
    ],
    /* 24 公民 */
    [
      { n: '政府', w: ['government|S|政府|The government built new homes.|政府起咗新屋。', 'council|S|議會|The council meets on Tuesdays.|議會逢星期二開會。', 'public|C|公共；公開|This is a public park.|呢個係公共公園。', 'official|C|官方；官員|Here is the official answer.|呢個係官方答案。', 'policy|S|政策|The new policy starts today.|新政策今日開始。', 'citizen|C|公民|She became a citizen last year.|佢舊年成為公民。', 'community|O|社區|He helps the community.|佢幫個社區手。', 'local|C|本地嘅|Buy local vegetables.|買本地菜。'] },
      { n: '法律', w: ['law|S|法律|The law is clear.|法律好清楚。', 'legal|C|合法；法律上|Is it legal to park here?|喺呢度泊車合唔合法？', 'court|A|法庭；球場|He must go to court.|佢要上法庭。', 'crime|C|罪行|Stealing is a crime.|偷嘢係犯法。', 'judge|S|法官；判斷|The judge asked one question.|法官問咗一條問題。', 'police|S|警察|The police arrived in minutes.|警察幾分鐘就到。', 'prison|A|監獄|He spent two years in prison.|佢坐咗兩年監。', 'guilty|C|有罪；內疚|I feel guilty about it.|我覺得好內疚。'] },
      { n: '投票', w: ['vote|V|投票|I vote every time.|我次次都投票。', 'election|S|選舉|The election is in March.|選舉喺三月。', 'candidate|S|候選人|Each candidate has two minutes.|每個候選人有兩分鐘。', 'majority|S|大多數|The majority said no.|大多數人話唔好。', 'debate|O|辯論|We watched the debate on TV.|我哋喺電視睇辯論。', 'elect|V|選出|They will elect a new leader.|佢哋會選新領袖。', 'issue|C|問題，議題|Housing is a big issue.|住屋係大問題。', 'equal|C|平等；相等|All votes are equal.|每一票都平等。'] },
      { n: '權利', w: ['society|S|社會|Society is changing fast.|社會變得好快。', 'duty|C|責任|It is my duty to help.|幫手係我嘅責任。', 'charity|I|慈善機構|I gave the coat to charity.|我將件褸捐咗俾慈善機構。', 'justice|O|公義|The family wants justice.|呢家人想要公義。', 'respect|O|尊重|Show some respect.|尊重啲啦。', 'complaint|O|投訴|I wrote a complaint.|我寫咗封投訴信。', 'volunteer|S|義工|A volunteer showed us the way.|有個義工帶我哋行。', 'access|O|使用權；入到去|Everyone has access to the library.|個個都用得圖書館。'] }
    ]
  ];

  /* ───── 文章骨架：第 19–24 站，每站兩課，每課 3 段 ───── */
  const maps = [
    /* 19 大意樹 */
    { k: 'tree', n: '大意樹', idea: '一段文得一個大意，其他句子全部係撐住佢嘅細節。搵到大意，就算有幾個字唔識，都知成段講乜。',
      sig: [['For example', '例如：細節嚟喇'], ['also', '仲有多個細節'], ['In short', '總之：大意嚟喇']],
      l: [
        { n: '大意喺頭', s: [
          { t: '圖書館', b: `
Our library is much more than books.=我哋間圖書館唔止得書。
*For example*, children play games there on Saturdays.=例如星期六有細路喺度玩遊戲。
Old people *also* learn to use their phones.=老人家仲喺度學用電話。
In summer, it is the coolest place in town.=夏天佢係全鎮最涼嘅地方。`,
            c: [['圖書館唔止得書', 'm'], ['細路嚟玩遊戲', 'd'], ['老人家學用電話', 'd'], ['夏天夠晒涼', 'd']],
            q: ['邊個字話你知，例子嚟喇？', 'For example', 'In summer', 'much more'] },
          { t: '新美術老師', b: `
Everyone likes the new art teacher.=個個都鍾意新嚟嘅美術老師。
She knows every child's name.=佢記得每個細路嘅名。
She laughs at her own mistakes.=佢會笑自己做錯嘢。
She *even* brings cake on Fridays.=星期五佢仲會帶蛋糕。`,
            c: [['個個鍾意新老師', 'm'], ['記得每個名', 'd'], ['識得笑自己', 'd'], ['星期五帶蛋糕', 'd']],
            q: ['邊個字即係「仲有添」？', 'even', 'every', 'own'] },
          { t: '學語言', b: `
Learning a language is like climbing stairs.=學語言好似行樓梯。
*First*, you learn single words.=首先，你學一個個字。
*Then* you put them into sentences.=跟住砌成句子。
*Finally*, you tell a joke and people laugh.=最後你講個笑話，人哋會笑。`,
            c: [['學語言似行樓梯', 'm'], ['先學一個個字', 'd'], ['砌成句子', 'd'], ['講笑話有人笑', 'd']],
            q: ['邊個字話你知，去到最後一步？', 'Finally', 'Then', 'First'] }
        ] },
        { n: '大意喺尾', s: [
          { t: 'Tom 喺課室', b: `
Tom looks out of the window all morning.=Tom 成朝望住窗外。
He draws cars on his books.=佢喺啲書上面畫車。
He forgets his homework every week.=佢星期星期都唔記得做功課。
*In short*, Tom is not paying attention.=總之，Tom 冇專心。`,
            c: [['Tom 冇專心', 'm'], ['成朝望窗外', 'd'], ['喺書上面畫車', 'd'], ['唔記得做功課', 'd']],
            q: ['邊個字話你知，要總結喇？', 'In short', 'every week', 'all morning'] },
          { t: '夜校學生', b: `
People think evening classes are for the young.=啲人以為夜校係俾後生仔讀。
*But* today, most of the students are over fifty.=但係今日大部分學生都過咗五十歲。
*Some* want a better job.=有啲想搵份好啲嘅工。
*Others* want to make friends.=有啲想識朋友。
A few want to help their children.=有幾個想幫到仔女。`,
            c: [['夜校多數係大人', 'm'], ['想搵好啲嘅工', 'd'], ['想識朋友', 'd'], ['想幫到仔女', 'd']],
            q: ['大意收埋喺邊個字後面？', 'But', 'Others', 'Some'] },
          { t: '校服', b: `
School uniforms save money.=校服慳錢。
They save time in the morning.=朝早又慳時間。
*Also*, nobody can see who is rich.=仲有，冇人睇得出邊個有錢。
*That is why* our school will keep them.=所以我哋學校會保留校服。`,
            c: [['學校會保留校服', 'm'], ['慳錢', 'd'], ['朝早慳時間', 'd'], ['睇唔出邊個有錢', 'd']],
            q: ['大意收埋喺邊個字後面？', 'That is why', 'Also', 'in the morning'] }
        ] }
      ] },
    /* 20 兩邊比 */
    { k: 'vs', n: '兩邊比', idea: '講兩樣嘢嘅文章，喺心入面畫條線分開兩邊。見到轉彎字，就由左邊跳去右邊。',
      sig: [['On the other hand', '另一邊'], ['Unlike', '唔似'], ['while', '一個咁，另一個就咁']],
      l: [
        { n: '講完一邊再講一邊', s: [
          { t: '去邊度睇戲', h: ['戲院', '屋企'], b: `
At the cinema, the screen is huge and the sound is wonderful.=戲院銀幕好大，聲音好正。
*On the other hand*, a film at home is cheap.=另一邊廂，喺屋企睇好平。
You can even wear your pyjamas.=你仲可以著住睡衣。`,
            c: [['銀幕好大', 'a'], ['聲音好正', 'a'], ['好平', 'b'], ['可以著睡衣', 'b']],
            q: ['邊個字帶你跳去另一邊？', 'On the other hand', 'At the cinema', 'even'] },
          { t: '兩種波', h: ['足球', '網球'], b: `
Football needs twenty-two players, and a match lasts ninety minutes.=足球要廿二個人，一場九十分鐘。
*Unlike* football, tennis needs only two people.=網球唔似足球，兩個人就得。
*But* one match can go on for five hours.=但一場可以打五個鐘。`,
            c: [['要廿二個人', 'a'], ['一場九十分鐘', 'a'], ['兩個人就得', 'b'], ['可以打五個鐘', 'b']],
            q: ['邊個字話你知，兩樣嘢唔同？', 'Unlike', 'only', 'and'] },
          { t: '兩兄弟', h: ['大佬', '細佬'], b: `
My big brother is quiet, and he reads all day.=我大佬好靜，成日睇書。
My little brother, *however*, never stops talking.=不過我細佬講極都唔停。
He says books are for sleeping on.=佢話書係用嚟瞓。`,
            c: [['好靜', 'a'], ['成日睇書', 'a'], ['講極唔停', 'b'], ['攞本書嚟瞓', 'b']],
            q: ['邊個字話你知，要轉彎喇？', 'however', 'never', 'all day'] }
        ] },
        { n: '一句跳一邊', s: [
          { t: '同一首歌', h: ['舊版', '新版'], b: `
The old song is slow, *while* the new one is fast.=舊歌好慢，新嗰首就好快。
The old one has only a piano.=舊嗰首得鋼琴。
The new one has a whole band.=新嗰首有成隊樂隊。`,
            c: [['慢', 'a'], ['得一部鋼琴', 'a'], ['快', 'b'], ['有成隊樂隊', 'b']],
            q: ['邊個字將兩邊放埋一句比？', 'while', 'only', 'whole'] },
          { t: '本書好睇啲', h: ['書', '電影'], b: `
The book takes ten hours, *but* the film takes two.=本書要睇十個鐘，套戲兩個鐘。
In the book, the dog lives.=喺書入面，隻狗冇死。
In the film, *by contrast*, everyone cries for the dog.=電影就相反，個個都為隻狗喊。`,
            c: [['要十個鐘', 'a'], ['隻狗冇死', 'a'], ['兩個鐘睇完', 'b'], ['為隻狗喊', 'b']],
            q: ['邊個字即係「相反」？', 'by contrast', 'In the book', 'everyone'] },
          { t: '聽歌', h: ['現場', '錄音'], b: `
*Instead of* a record, try a live show.=唔好淨係聽碟，試吓去現場。
A record is perfect every time.=隻碟次次都完美。
A live show has mistakes and surprises.=現場會有錯，亦有驚喜。
You can play a record again, *but* a live show happens once.=隻碟可以再播，現場就得一次。`,
            c: [['有錯又有驚喜', 'a'], ['得一次', 'a'], ['次次都完美', 'b'], ['可以再播', 'b']],
            q: ['邊個字話你知，佢想你揀另一樣？', 'Instead of', 'every time', 'again'] }
        ] }
      ] },
    /* 21 問題 → 方法 → 結果 */
    { k: 'fix', n: '三格漫畫', idea: '生意文章好似三格漫畫：有個問題、試咗個方法、最後點。搵齊三格，成篇就明。',
      sig: [['The problem', '第一格：問題'], ['To solve this', '第二格：方法'], ['As a result', '第三格：結果']],
      l: [
        { n: '順住嚟', s: [
          { t: '雪糕舖過冬', b: `
An ice cream shop *was in trouble*: nobody came in winter.=有間雪糕舖有麻煩：冬天冇人嚟。
The owner *decided to* sell hot soup.=老闆決定賣熱湯。
*As a result*, people now wait outside in the snow.=結果而家落雪都有人喺出面等。`,
            c: [['冬天冇客', '1'], ['賣熱湯', '2'], ['落雪都有人排隊', '3'], ['減價賣雪糕', 'x']],
            q: ['邊個字話你知，結果嚟喇？', 'As a result', 'decided to', 'was in trouble'] },
          { t: '條隊太長', b: `
Office workers hated the long line at Blue Door Cafe.=返寫字樓嘅人好憎藍門咖啡條隊咁長。
*To solve this*, the cafe let them order by phone.=為咗解決，咖啡店俾佢哋用電話落單。
*Within a month*, the line was gone.=一個月內，條隊冇咗。`,
            c: [['條隊太長', '1'], ['用電話落單', '2'], ['冇人要排隊', '3'], ['請多三個人', 'x']],
            q: ['邊個字話你知，方法嚟喇？', 'To solve this', 'Within a month', 'the long line'] },
          { t: '啲鞋返晒嚟', b: `
*The problem* was size: half the shoes we sold online came back.=問題係尺寸：網上賣嘅鞋有一半退返嚟。
*So* we sent every customer a free paper ruler.=所以我哋送把紙尺俾每個客。
*Since then*, very few shoes have come back.=之後好少鞋退返嚟。`,
            c: [['一半鞋退返嚟', '1'], ['送紙尺俾客', '2'], ['好少人退鞋', '3'], ['唔再網上賣', 'x']],
            q: ['邊個字話你知，用咗方法之後點？', 'Since then', 'So', 'The problem'] }
        ] },
        { n: '結果先講', s: [
          { t: '火車迷酒店', b: `
The Station Hotel is full every night.=車站酒店晚晚爆滿。
*Last year*, half its rooms were empty because of the noisy trains.=舊年因為火車嘈，一半房空住。
*Then* the manager called it The Train Lovers' Hotel.=跟住經理將佢改名做「火車迷酒店」。`,
            c: [['火車嘈，房間空', '1'], ['改名吸引火車迷', '2'], ['晚晚爆滿', '3'], ['搬去第二度', 'x']],
            q: ['邊個字帶你返轉頭睇問題？', 'Last year', 'Then', 'every night'] },
          { t: '醜樣紅蘿蔔', b: `
*Today*, nothing is wasted on Mr Lam's farm.=今日林生個農場乜都唔嘥。
*Before*, he threw away carrots that were too ugly for the shops.=以前啲紅蘿蔔太醜，舖頭唔要，佢要掉咗佢。
*His answer* was to cut them up and sell them to schools.=佢嘅方法係切細佢，賣俾學校。`,
            c: [['太醜，冇人要', '1'], ['切細賣俾學校', '2'], ['乜都唔嘥', '3'], ['改種第二樣', 'x']],
            q: ['邊個字帶你返轉頭睇問題？', 'Before', 'Today', 'His answer'] },
          { t: '自己揀返工時間', b: `
Only two people have left the factory this year.=今年得兩個人離開間廠。
*A year ago*, fifty workers left because they never saw their children.=一年前有五十個工人走，因為成日見唔到仔女。
The boss *tried something new*: workers choose their own hours.=老闆試咗樣新嘢：工人自己揀返工時間。`,
            c: [['五十個工人走咗', '1'], ['自己揀返工時間', '2'], ['得兩個人走', '3'], ['加咗人工', 'x']],
            q: ['邊個字話你知，方法嚟喇？', 'tried something new', 'A year ago', 'this year'] }
        ] }
      ] },
    /* 22 因果鏈 */
    { k: 'why', n: '骨牌', idea: '科學文章好似一排骨牌：第一隻跌，推冧第二隻。逐隻排好，就知點解會咁。',
      sig: [['so', '所以：推去下一隻'], ['which makes', '令到'], ['That is why', '就係咁先會']],
      l: [
        { n: '一隻推一隻', s: [
          { t: '樹葉點解變黃', b: `
In autumn, the days get shorter.=秋天日頭短咗。
*As a result*, trees stop making green.=結果棵樹唔再造綠色。
The green slowly goes away.=啲綠色慢慢褪走。
*That is why* we can see the yellow underneath.=就係咁，我哋先見到底下嘅黃色。`,
            c: [['日頭短咗', '1'], ['樹唔再造綠色', '2'], ['綠色褪走', '3'], ['見到底下嘅黃', '4']],
            q: ['邊個字即係「就係咁先會」？', 'That is why', 'In autumn', 'slowly'] },
          { t: '雷聲點嚟', b: `
Lightning is hotter than the surface of the sun.=閃電熱過太陽表面。
It heats the air around it in a second.=佢一秒就令周圍空氣變熱。
Hot air suddenly gets bigger, *which makes* a loud wave of sound.=熱空氣突然脹大，令到有一陣好大嘅聲波。
*So* we hear thunder.=所以我哋聽到雷聲。`,
            c: [['閃電好熱', '1'], ['周圍空氣變熱', '2'], ['空氣突然脹大', '3'], ['聽到雷聲', '4']],
            q: ['邊個字即係「令到」？', 'which makes', 'hotter than', 'in a second'] },
          { t: '越瞓越差', b: `
You go to bed late, *so* you are tired the next day.=你夜瞓，所以第二日好攰。
Being tired *makes* you drink more coffee.=攰令到你飲多咗咖啡。
The coffee keeps you awake.=咖啡令你瞓唔著。
And you go to bed late again!=於是你又夜瞓！`,
            c: [['夜瞓', '1'], ['第二日好攰', '2'], ['飲多咗咖啡', '3'], ['瞓唔著', '4']],
            q: ['邊個字即係「令到」？', 'makes', 'late', 'more'] }
        ] },
        { n: '結果先講', s: [
          { t: '海水升高', b: `
The sea is getting higher. *The reason is* heat.=海水越嚟越高，原因係熱。
Burning oil fills the air with gas.=燒油令空氣多咗好多廢氣。
The gas keeps the heat in.=啲氣將熱力焗住。
*Then* the ice on land melts and runs into the sea.=跟住陸地嘅冰溶咗，流入海。`,
            c: [['燒油出好多氣', '1'], ['啲氣焗住熱力', '2'], ['陸地嘅冰溶咗', '3'], ['海水升高', '4']],
            q: ['邊個字話你知，原因嚟喇？', 'The reason is', 'Then', 'getting higher'] },
          { t: '啲蟲又返嚟', b: `
Why did the insects come back?=點解啲蟲會返嚟？
A farmer killed them all with poison.=有個農夫用毒殺晒佢哋。
The birds had nothing to eat, *so* they left.=雀仔冇嘢食，所以走咗。
*Without* birds, new insects soon filled the field.=冇咗雀仔，新嘅蟲好快就滿晒塊田。`,
            c: [['農夫落毒殺蟲', '1'], ['雀仔冇嘢食', '2'], ['雀仔走晒', '3'], ['啲蟲又返嚟', '4']],
            q: ['邊個字即係「因為冇咗」？', 'Without', 'soon', 'all'] },
          { t: '高山跑手', b: `
Why do runners from the mountains win?=點解高山嚟嘅跑手會贏？
High up, there is less oxygen in the air.=高處空氣入面氧氣少啲。
*Because of this*, their bodies make more red blood.=因為咁，佢哋身體造多咗紅血球。
More red blood carries more oxygen.=紅血球多咗，帶到嘅氧氣就多咗。
*Therefore*, they do not get tired quickly.=所以佢哋冇咁快攰。`,
            c: [['高山氧氣少', '1'], ['身體造多咗紅血球', '2'], ['血帶到多啲氧氣', '3'], ['冇咁快攰', '4']],
            q: ['邊個字即係「所以」？', 'Therefore', 'Why', 'less'] }
        ] }
      ] },
    /* 23 時間線 */
    { k: 'time', n: '時間線', idea: '歷史文章成日跳來跳去。唔好跟住句子次序，要跟年份同時間字，自己排返條線。',
      sig: [['Before that', '再早啲'], ['had been', '嗰陣之前已經'], ['By the time', '去到嗰陣，已經']],
      l: [
        { n: '返轉頭講', s: [
          { t: '星星戲院', b: `
The Star Cinema closed in 1998.=星星戲院 1998 年閂咗門。
It opened in 1955 with one small screen.=佢 1955 年開張，得一個細銀幕。
*Before that*, the building was a rice store.=再早啲，座樓係個米倉。
*Today* it is a bookshop.=今日係間書店。`,
            c: [['係個米倉', '1'], ['開戲院', '2'], ['戲院閂門', '3'], ['變咗書店', '4']],
            q: ['邊個字帶你返去更加早？', 'Before that', 'Today', 'small'] },
          { t: '婆婆嘅婚禮', b: `
Grandma married Grandpa in 1970.=婆婆 1970 年同公公結婚。
That was *after* five years of letters.=之前佢哋通咗五年信。
They *had met* only once, on a ferry.=佢哋淨係喺渡輪見過一次。
*Later*, they opened a noodle shop together.=後來佢哋一齊開咗間麵店。`,
            c: [['喺渡輪見過一次', '1'], ['通咗五年信', '2'], ['結婚', '3'], ['開麵店', '4']],
            q: ['邊個字話你知，呢件事喺結婚之後？', 'Later', 'after', 'only once'] },
          { t: '條橋返嚟喇', b: `
The new bridge opened last week.=新橋上星期通車。
The old one *had been* there for ninety years.=舊橋喺度九十年。
*Then* a flood washed it away.=跟住一場水災沖走咗佢。
*For three months*, people crossed by boat.=有三個月，大家要坐船過河。`,
            c: [['舊橋用咗九十年', '1'], ['大水沖走條橋', '2'], ['坐船過河', '3'], ['新橋通車', '4']],
            q: ['邊個字話你知，嗰陣之前一早已經係咁？', 'had been', 'Then', 'last week'] }
        ] },
        { n: '跳來跳去', s: [
          { t: '國王返屋企', b: `
*By the time* the king came home, his brother had taken the crown.=國王返到屋企嗰陣，細佬已經攞咗個王冠。
The king had been at war for ten years.=國王出去打咗十年仗。
He did not get angry.=佢冇嬲。
*Soon* he opened a small bakery.=好快佢開咗間細麵包舖。`,
            c: [['國王出去打仗', '1'], ['細佬攞咗王冠', '2'], ['國王返屋企', '3'], ['開麵包舖', '4']],
            q: ['邊個字即係「去到嗰陣，已經…」？', 'By the time', 'Soon', 'for ten years'] },
          { t: '救命嘅發霉碟', b: `
Penicillin saved thousands of soldiers in the 1940s.=1940 年代，盤尼西林救咗成千上萬士兵。
A scientist had found it by accident in 1928.=1928 年有個科學家無意中發現佢。
It was *not until* the war that factories learned to make enough.=去到打仗，工廠先學識大量生產。
Doctors *still* use it today.=今日醫生仲用緊。`,
            c: [['無意中發現', '1'], ['工廠學識大量造', '2'], ['救咗好多士兵', '3'], ['今日仲用緊', '4']],
            q: ['邊個字即係「去到嗰陣先…」？', 'not until', 'still', 'by accident'] },
          { t: '三代麵店', b: `
My cousin runs the noodle shop *now*.=而家係我表哥打理間麵店。
His mother bought it in 1980.=佢媽媽 1980 年買嘅。
*Twenty years earlier*, a fire took everything they had.=再早二十年，一場火燒晒所有嘢。
*At first*, his grandfather sold noodles from a cart.=最初，佢阿爺推架車賣麵。`,
            c: [['阿爺推車賣麵', '1'], ['火燒晒所有嘢', '2'], ['媽媽買咗間舖', '3'], ['表哥打理', '4']],
            q: ['邊個字話你知，係最開頭？', 'At first', 'now', 'Twenty years earlier'] }
        ] }
      ] },
    /* 24 講法同證據 */
    { k: 'case', n: '講法同證據', idea: '有人想你信一樣嘢，就問三句：佢講乜？有乜證據？咁所以點？證據唔夠，就唔使信。',
      sig: [['In my view', '佢嘅講法'], ['Studies show', '證據嚟喇'], ['Therefore', '結論嚟喇']],
      l: [
        { n: '有證有據', s: [
          { t: '綠燈太短', b: `
*I believe* the green light on King Street is too short.=我認為國王街盞綠燈太短。
An old man needs nine seconds, but the light lasts seven.=阿伯過路要九秒，盞燈得七秒。
Last year, four people were hurt there.=舊年有四個人喺嗰度受傷。
*Therefore*, the city should change it.=所以市政府應該改佢。`,
            c: [['綠燈太短', 'c'], ['過路要九秒，燈得七秒', 'e'], ['舊年四個人受傷', 'e'], ['市政府應該改', 'z']],
            q: ['邊個字話你知，結論嚟喇？', 'Therefore', 'I believe', 'Last year'] },
          { t: '學生免費搭車', b: `
*In my view*, free buses for students are a good idea.=我認為學生免費搭巴士係好主意。
In one town, free buses took a thousand cars off the road.=有個鎮試過，路上少咗一千架車。
More students *also* joined clubs after school.=放學參加活動嘅學生亦多咗。
*So* let us try it for a year.=所以我哋試一年啦。`,
            c: [['學生免費搭車係好事', 'c'], ['少咗一千架車', 'e'], ['多咗人參加活動', 'e'], ['試行一年', 'z']],
            q: ['邊個字話你知，呢句係佢嘅意見？', 'In my view', 'also', 'So'] },
          { t: '半夜熄招牌', b: `
*Some say* bright shop signs are bad for us.=有人話太光嘅招牌對我哋唔好。
*Studies show* that people near them sleep less.=研究顯示住喺附近嘅人瞓少咗。
They *also* waste a lot of power.=又嘥好多電。
*In conclusion*, turn them off at midnight.=結論：半夜熄咗佢。`,
            c: [['招牌太光對人唔好', 'c'], ['附近嘅人瞓少咗', 'e'], ['嘥好多電', 'e'], ['半夜要熄', 'z']],
            q: ['邊個字話你知，證據嚟喇？', 'Studies show', 'Some say', 'In conclusion'] }
        ] },
        { n: '信唔信得過', s: [
          { t: '公園俾唔俾狗入', b: `
Hill Park *should* open its gate to dogs.=山頂公園應該開門俾狗入。
*My point is* that dogs make neighbours friendly.=我想講嘅係，狗令鄰居友善啲。
Dog owners talk to more people on every walk.=狗主每次散步都同多啲人傾偈。
*In fact*, Lake Park let dogs in, and visitors doubled.=事實上湖公園俾狗入，遊人多咗一倍。`,
            c: [['狗令鄰居友善', 'c'], ['狗主同多啲人傾偈', 'e'], ['湖公園遊人多一倍', 'e'], ['山頂公園應該俾狗入', 'z']],
            q: ['邊個字話你知，呢句係佢嘅講法？', 'My point is', 'In fact', 'every walk'] },
          { t: '聰明茶', b: `
The seller *claims* that Smart Tea makes children clever.=賣茶嗰個聲稱「聰明茶」令細路聰明。
His own son drinks it and got an A.=佢個仔飲咗，攞到 A。
He *also* has a photo of a doctor.=佢仲有張醫生相。
*However*, this proves nothing. Keep your money.=不過呢啲證明唔到乜。慳返啲錢啦。`,
            c: [['飲茶會聰明', 'c'], ['佢個仔攞到 A', 'e'], ['有張醫生相', 'e'], ['證據唔夠，唔好買', 'z']],
            q: ['邊個字話你知，只係佢自己講？', 'claims', 'proves', 'also'] },
          { t: '邊個打爛窗', b: `
The shop owner *says* that Mr Au broke the window.=店主話區生打爛個窗。
*But* it broke at four, and Mr Au was at work until six.=但個窗四點爛，區生返工返到六點。
A camera *shows* a ball flying over from the school.=鏡頭影到有個波由學校飛過嚟。
The judge *concluded* that he did not do it.=法官得出結論：唔係佢做。`,
            c: [['區生打爛個窗', 'c'], ['嗰陣佢返緊工', 'e'], ['有個波由學校飛嚟', 'e'], ['唔係佢做', 'z']],
            q: ['邊個字話你知，呢句係結論？', 'concluded', 'says', 'shows'] }
        ] }
      ] }
  ];

  R.stations.push(...stations);R.tricks.push(...tricks);R.texts.push(...texts);R.words.push(...words);
  R.maps = {};maps.forEach((m, i) => R.maps[19 + i] = m);
})(window.ENG_ROUTE);
