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
    { n: '學校', can: '看得懂學校通告、課程、成績，幫到自己和子女。', st: [23], art: 's19',
      more: ['通告要你簽什麼、什麼時候交', '報讀課程、獎學金條件', '一眼找到段落的大意'] },
    { n: '娛樂', can: '球賽、電影、歌手訪問都看得懂，能跟人聊天。', st: [24], art: 's20',
      more: ['哪隊贏、怎樣贏', '影評是讚還是彈', '同一樣東西換了名字也認得'] },
    { n: '生意', can: '公司消息、市場數字，看得出升還是跌、好還是壞。', st: [25], art: 's21',
      more: ['折線圖和文字一起看', '談價、簽合約怎樣說', '問題、方法、結果三格都找到'] },
    { n: '科學', can: '科學文章不用怕：找到原因、結果和證據。', st: [26], art: 's22',
      more: ['為什麼會這樣，一步步跟得上', '專門字靠因果猜得到', '能說給小孩聽'] },
    { n: '歷史', can: '博物館介紹、人物傳記，跟得上哪樣先、哪樣後。', st: [27], art: 's23',
      more: ['文章跳來跳去也排得好次序', '以前怎樣、之後怎樣，一比就明白', '舊信、老故事讀得出感情'] },
    { n: '公民', can: '政府、法律、投票的文件看得懂，知道自己有什麼權利。', st: [28], art: 's24',
      more: ['罰款、上訴、投訴信', '法庭新聞是誰說、有什麼證據', '看完兩邊的說法，自己判斷'] }
  ];

  /* ───── 估字第 19–24 招 ───── */
  const tricks = [
    { n: '看標題', idea: '先看標題、誰寫、在哪裏看見。場合一定了，生字的意思就收窄很多。',
      ex: ['Swimming lesson: please bring your *goggles*.', '標題說游泳課，要帶的就是泳鏡。', 'Swimming lesson'],
      l: [
        { n: '標題告訴你', s: [
          ['Fire safety: do not use the *extinguisher* on hot oil.', '防火須知：滾油着火不要用滅火筒。', ['滅火筒', '洗頭水', '冰箱'], 'Fire safety', '標題說防火，可以「用在」火上的工具：滅火筒。'],
          ['Lost property: come and claim your *belongings* by Friday.', '失物認領：星期五之前來取回你的東西。', ['你的物件', '你的成績', '你的朋友'], 'Lost property', '失物處，叫你來取回的就是自己的東西。'],
          ['Baby care: change the *nappy* every three hours.', '照顧嬰兒：每三個小時換一次尿片。', ['尿片', '電池', '牀單'], 'Baby care|every three hours', '照顧嬰兒，每三個小時換一次：尿片。'],
          ['Hair salon: a wash and a *trim* for $180.', '髮型屋：洗頭和修剪，$180。', ['修剪', '吃飯', '補牙'], 'Hair salon', '髮型屋除了洗頭，就是剪頭髮。'],
          ['Garden centre: *seeds* are half price this week.', '園藝店：這個星期種子半價。', ['種子', '戲票', '襯衫'], 'Garden centre', '種花的店鋪賣什麼？種子。'],
          ['Road works: please follow the *diversion* signs.', '道路工程：請跟隨改道標誌。', ['改道', '餐牌', '價錢'], 'Road works|signs', '正在掘路，標誌會叫你走另一條路。']
        ] },
        { n: '誰說、在哪裏', s: [
          ['"Open wide," said the dentist. "I can see a *cavity*."', '牙醫說：「張大口。我看見有一隻蛀牙。」', ['蛀牙', '小孩', '唱片'], 'the dentist', '牙醫在你口裏看見的問題：蛀牙。'],
          ['The pilot said we would *land* in ten minutes.', '機師說我們十分鐘後降落。', ['降落', '買土地', '吃飯'], 'The pilot', 'land 平時是「土地」。機師說，就是降落。'],
          ['The teacher asked us to hand in our *essays* on Monday.', '老師叫我們星期一交文章。', ['作文', '錢包', '鑰匙'], 'The teacher|hand in', '老師叫你交的東西：功課、作文。'],
          ['"Two adults and one child," I said, and paid the *admission*.', '我說：「兩個大人一個小孩，」然後付入場費。', ['入場費', '醫藥費', '租金'], 'Two adults and one child', '買票入場才會這樣說。'],
          ['The nurse put a clean *bandage* on his knee.', '護士在他的膝蓋上包了乾淨繃帶。', ['繃帶', '帽子', '蛋糕'], 'The nurse|on his knee', '護士會放在傷口上面的東西。'],
          ['At the bakery, the smell of fresh *loaves* made me hungry.', '在麵包店，新鮮麵包的氣味令我肚子餓。', ['大麵包', '樹葉', '報紙'], 'At the bakery', '麵包店裏聞到的氣味，一定是麵包。']
        ] }
      ] },
    { n: '換個名字再說', idea: '英文怕重複。同一樣東西，第二次會換叫法。看見 the ＋生字，回看上一句，看它在說哪樣。',
      ex: ['She bought a guitar. The *instrument* cost $2,000.', 'the instrument 指上一句的結他：樂器。', 'a guitar'],
      l: [
        { n: '同一樣東西', s: [
          ['A lion escaped last night. Police found the *beast* asleep in a garden.', '昨晚有一隻獅子逃脫，警察發現那隻猛獸在花園裏睡着了。', ['猛獸，即是那隻獅子', '小偷', '警車'], 'A lion', '獅子換了一個名字：the beast。'],
          ['He wrote three books. The first *novel* sold a million copies.', '他寫了三本書，第一本小說賣了一百萬本。', ['小說', '電話', '唱片'], 'three books', 'the first novel 就是三本書中的第一本。'],
          ['We took a small boat. After an hour, the *vessel* began to leak.', '我們坐了一隻小船，一個小時後，那艘船開始入水。', ['船', '車', '瓶子'], 'a small boat', '入水的就是剛才那艘船。'],
          ['Snow and ice covered the roads. The *conditions* were dangerous.', '雪和冰蓋着路面，路面情況很危險。', ['情況', '合約條件', '司機'], 'Snow and ice', 'the conditions 總結上一句的雪和冰。'],
          ['She won $5 million. The *fortune* did not make her happy.', '她贏了五百萬，但是那筆巨款沒有令她開心。', ['一大筆錢', '一間房子', '一隻狗'], '$5 million', '五百萬換了名字：the fortune。'],
          ['He tried to climb the wall. The *attempt* failed.', '他試過爬牆，但失敗了。', ['嘗試', '那面牆', '那條繩子'], 'He tried to climb', 'tried（試過）變成一件事：the attempt。']
        ] },
        { n: '同一個人', s: [
          ['Dr Chu found the cure. The young *researcher* is only 29.', '朱博士找到醫治方法，這位年輕研究員才 29 歲。', ['研究員，即是朱博士', '病人', '記者'], 'Dr Chu found the cure', '發現醫治方法的人就是 the researcher。'],
          ['Two men took the money. The *robbers* left in a white van.', '兩個男人拿走錢，那些賊人坐白色貨車走了。', ['賊', '客人', '司機'], 'Two men took the money', '拿走錢的兩個人換了名字：robbers。'],
          ['Kim Lau scored twice. The *teenager* joined the team in May.', '劉金進了兩球，這個十幾歲的球員五月才入隊。', ['十幾歲的人', '教練', '球迷'], 'Kim Lau scored twice', 'the teenager 就是入球的那個人。'],
          ['A man fell off his bike. The *victim* was taken to hospital.', '有一個男人從單車上跌下來，傷者被送到醫院。', ['受傷的人', '醫生', '警察'], 'A man fell off his bike', '送到醫院的就是跌傷的那個人。'],
          ['My neighbour grows vegetables. The old *widow* sells them on Sundays.', '我的鄰居種菜，這位寡婦逢星期日拿去賣。', ['死了丈夫的女人', '賣菜的店鋪', '一種菜'], 'My neighbour grows vegetables', 'the old widow 說的是種菜的那個鄰居。'],
          ['Mr and Mrs Ng have been married for 60 years. The *couple* still hold hands.', '吳先生吳太太結婚六十年，這對夫婦還會牽手。', ['夫婦', '兩兄弟', '兩個小時'], 'Mr and Mrs Ng', '兩個人換一個名：the couple。']
        ] }
      ] },
    { n: '看數字', idea: '生意文章的奇怪動詞，多數只說升和跌。看看從多少到多少，不用查字典。',
      ex: ['Sales *plunged* from 900 to 200.', '900 去到 200：急跌。', 'from 900 to 200'],
      l: [
        { n: '升還是跌', s: [
          ['The price *climbed* from $40 to $65.', '價錢由 $40 升到 $65。', ['升了', '跌了', '沒有變'], 'from $40 to $65', '40 去到 65：升。'],
          ['Visitors *dwindled* from 5,000 to 300.', '遊客從五千人越來越少，剩下三百人。', ['越來越少', '越來越多', '很開心'], 'from 5,000 to 300', '五千剩下三百：減少。'],
          ['The temperature *plummeted* to minus ten in one night.', '一晚之間，氣溫急跌到零下十度。', ['急跌', '急升', '慢慢升'], 'to minus ten in one night', '一晚就零下十度：急跌。'],
          ['Tickets *rocketed* from $200 to $2,000.', '門票由 $200 急升到 $2,000。', ['急升', '慢慢跌', '沒有變'], 'from $200 to $2,000', '貴了十倍，像火箭那樣上升。'],
          ['Sales were *steady*: 80 in May, 81 in June, 80 in July.', '銷量好穩定：五月 80，六月 81，七月 80。', ['穩定', '全亂了', '急跌'], '80 in May, 81 in June, 80 in July', '三個數差不多：穩定。'],
          ['After the news, the company *shed* 300 jobs, leaving only 50.', '消息出了之後，公司裁了三百人，剩下五十人。', ['裁走', '請多了', '搬走'], '300 jobs, leaving only 50', '三百個職位沒有了，剩下五十個。']
        ] },
        { n: '多少份', s: [
          ['The *majority*, 85 out of 100, said yes.', '大多數人，一百個有 85 個，同意。', ['大多數', '很少人', '一半人'], '85 out of 100', '一百個有 85 個：大多數。'],
          ['Only a *handful* of shops, maybe four or five, are still open.', '只有幾家店鋪，可能四五家，還在營業。', ['很少幾家', '幾百間', '全部'], 'maybe four or five', '四五家：一隻手數得完。'],
          ['He bought a *dozen* eggs and used all twelve.', '他買了一打雞蛋，十二隻全用光了。', ['十二隻', '二十隻', '兩隻'], 'all twelve', '用完十二隻，即是買了十二隻。'],
          ['The team *tripled* its fans, from one million to three.', '球隊的球迷增加了兩倍，從一百萬變成三百萬。', ['變三倍', '變一半', '沒有變'], 'from one million to three', '一變三：triple。'],
          ["The boss took the *lion's share*: 90% of the money.", '老闆拿了大份：九成的錢。', ['最大的那份', '獅子的食物', '最小的那份'], '90% of the money', '九成錢：最大份。'],
          ['We *slashed* our prices, so a $60 shirt is now $30.', '我們大減價，$60 的襯衫現在 $30。', ['大減', '加了', '寫下'], 'a $60 shirt is now $30', '60 變 30：大減價。']
        ] }
      ] },
    { n: '因果箭嘴', idea: 'because of、lead to、as a result 就像一支箭嘴。知道原因，就猜到結果；知道結果，就猜到原因。',
      ex: ['It has not rained for two years. As a result, the land is *barren*.', '兩年沒有下雨，那塊地會怎樣？什麼也長不出來。', 'has not rained|As a result'],
      l: [
        { n: '有原因，猜結果', s: [
          ['The road was covered in ice, so cars were *skidding* everywhere.', '路面結了冰，所以車子四處打滑。', ['滑來滑去', '飛起來', '省油'], 'covered in ice, so', '路面有冰，結果車子會打滑。'],
          ['He did not eat for three days. As a result, he was *feeble*.', '他三天沒有吃東西，結果很虛弱。', ['好虛弱', '很強壯', '很胖'], 'did not eat for three days', '三天沒有吃，結果沒有力氣。'],
          ['The noise was so loud that people were left *deaf* for an hour.', '聲音大得那些人聾了一個小時。', ['聽不到東西', '看不到東西', '很餓'], 'so loud that', '太大聲，結果耳朵聽不到。'],
          ['Because of the hot sun, the flowers *wilted*.', '因為太陽太猛，花全謝了。', ['乾得垂下', '開得很漂亮', '結冰'], 'Because of the hot sun', '太曬，花就會乾、會垂下。'],
          ['The bridge was weak, and heavy trucks caused it to *collapse*.', '那座橋不穩固，重型貨車令它倒塌了。', ['倒塌了', '變寬了', '漆了油'], 'weak|heavy trucks caused', '不穩固，還要承受重量：倒塌。'],
          ['She had slept for ten hours and felt completely *refreshed*.', '她睡了十個小時，覺得精神煥發。', ['精神煥發', '很累', '很生氣'], 'slept for ten hours', '睡夠十個小時，結果很精神。']
        ] },
        { n: '有結果，猜原因', s: [
          ['The *drought* killed all the rice. There was no rain for a year.', '旱災令稻米全死了，整年沒有下雨。', ['旱災', '水災', '大雪'], 'no rain for a year', '一年沒有雨，稻米才會死：旱災。'],
          ['Everyone was coughing because the kitchen was full of *fumes*.', '每個人不停咳嗽，因為廚房裏全是煙。', ['煙，有氣味的氣體', '花香', '朋友'], 'Everyone was coughing', '令人咳嗽的東西：煙、氣味。'],
          ['The *leak* in the gas pipe led to an explosion.', '煤氣管漏氣，引致爆炸。', ['漏氣', '顏色', '長度'], 'gas pipe led to an explosion', '為什麼會爆炸？因為管道漏氣。'],
          ['A sudden *jolt* threw everyone out of their seats.', '突然猛力一抖，人人都跌離座位。', ['猛力一震', '一首歌', '一陣香味'], 'threw everyone out of their seats', '令人彈起的原因：猛力一抖。'],
          ['Due to a *strike* by drivers, there are no buses today.', '因為司機罷工，今天沒有巴士。', ['罷工', '生日會', '加薪'], 'no buses today|Due to', '司機做了什麼，令到沒有巴士？罷工。'],
          ['His *generosity* is the reason why 200 children can go to school.', '因為他慷慨，二百個小孩才有書讀。', ['慷慨', '小氣', '記性'], 'the reason why 200 children can go to school', '他出錢幫人，所以是慷慨。']
        ] }
      ] },
    { n: '時間線', idea: '在心裏畫一條線：之前怎樣、之後怎樣。前後一比，中間發生了什麼就猜得到。',
      ex: ['The house was *abandoned* in 1990. Nobody has lived there since.', '1990 年之後沒有人住，即是被人荒廢了。', 'Nobody has lived there since'],
      l: [
        { n: '之前、之後', s: [
          ['Once a fishing village, the town is now a *bustling* city.', '以前是漁村，現在是一個很熱鬧的城市。', ['熱鬧', '沒有人', '很小'], 'Once a fishing village|now', '以前是小村，現在變成城市：熱鬧了。'],
          ['The painting was dark with dust. After it was *restored*, the colours were bright again.', '那幅畫很多塵、很暗。修復之後，顏色又鮮豔了。', ['修復', '賣了', '偷了'], 'dark with dust|bright again', '之前很暗，之後又鮮豔：修理好。'],
          ['He was a stranger when he came in 2001. Now he is a *beloved* teacher.', '他 2001 年來的時候沒有人認識，現在是人人都愛戴的老師。', ['人人都喜歡', '沒有人認識', '很兇'], 'a stranger|Now', '以前沒有人認識，現在相反。'],
          ['They *tore down* the old market in 2010 and built a tower in its place.', '他們 2010 年拆了舊街市，在原址蓋了大廈。', ['拆了', '漆了', '參觀過'], 'old market|built a tower in its place', '原址蓋了另一樣東西，之前那樣就是拆了。'],
          ['She was *engaged* in May and married in October.', '她五月訂婚，十月結婚。', ['訂了婚', '離了婚', '生了孩子'], 'married in October', '結婚之前那一步：訂婚。'],
          ['Until 1950, the island was *uninhabited*. Then forty families arrived.', '1950 年之前，那個島沒有人住，之後有四十個家庭來到。', ['沒有人住', '很多人', '很貴'], 'Until 1950|Then forty families arrived', '之後才有人來，即是之前沒有人。']
        ] },
        { n: '一步接一步', s: [
          ['He dug a hole, *buried* the box and planted a tree on top.', '他掘了一個洞，埋了一個盒子，再在上面種一棵樹。', ['埋了', '打開了', '賣了'], 'dug a hole|planted a tree on top', '掘完洞、種樹之前：把它埋了。'],
          ['First they *harvest* the tea leaves, then they dry them in the sun.', '他們先採茶葉，再放在太陽下面曬乾。', ['採收', '喝光', '寄出'], 'First|then they dry them', '曬乾之前，要從樹上採下來。'],
          ['She knocked, waited and finally *peeped* through the window.', '她敲門，等了一會兒，最後從窗戶偷看。', ['偷看', '睡着', '爬山'], 'knocked, waited and finally|the window', '沒有人應門，最後就從窗戶看一下。'],
          ['The guests ate, danced and *departed* at midnight.', '客人吃飯、跳舞，半夜才走。', ['離開', '來到', '下單'], 'ate, danced and|at midnight', '吃完、跳完，最後一步：走。'],
          ['The king was *crowned* at the age of nine and ruled for fifty years.', '國王九歲登基，統治了五十年。', ['登基', '死了', '結婚'], 'ruled for fifty years', '開始統治之前那一步：登基。'],
          ['He *drafted* the letter three times before he sent it.', '他寄出之前，把那封信起草了三次。', ['起稿', '收到', '撕破'], 'the letter|before he sent it', '寄之前做的事：寫草稿。']
        ] }
      ] },
    { n: '合起來用', idea: '一條線索還不夠，就找另一條。拆字、位置、因果、相反，兩招合起來就可靠很多。',
      ex: ['The *jobless* man looks for work every day.', 'job（工作）＋ less（沒有），後面又說他每天找工作：失業。', 'looks for work every day'],
      l: [
        { n: '兩條線索', s: [
          ['The *homeless* man slept in the station because he had nowhere to go.', '那個無家可歸的人睡在車站，因為沒有地方去。', ['無家可歸', '很有錢', '趕時間'], 'nowhere to go', 'home（家）＋ less（沒有）＝沒有家。後面還說他沒有地方去。'],
          ['Unlike his careful sister, he is *reckless* and drives too fast.', '他不像他小心的姐姐，他很魯莽，開車又快。', ['魯莽', '小心', '好人'], 'Unlike his careful sister|drives too fast', '兩條線索：和小心相反，又開得太快。'],
          ['The *outspoken* nurse told the minister that he was wrong.', '那位護士很敢言，當面說部長錯。', ['有話直說', '很安靜', '很累'], 'told the minister that he was wrong', 'out（出）＋ spoken（說）＝說出來。他連部長也敢說。'],
          ['Doctors, nurses and other *frontline* staff got the first masks.', '醫生、護士和其他前線員工最先拿到口罩。', ['前線', '辦公室', '退休的'], 'Doctors, nurses and other', 'front（前）＋ line（線）＝前線。跟醫生、護士排在一起。'],
          ['The rules are *outdated*. They were written in 1960, before computers.', '那些規則完全過時，是 1960 年還沒有電腦的時候寫的。', ['過時', '很新', '很短'], 'written in 1960, before computers', 'out（過了）＋ dated（日期）＝過時。還要是 1960 年寫的。'],
          ['The witness was *trustworthy*, so the judge believed every word.', '證人很可信，所以法官每句都相信。', ['可信', '說謊', '很年輕'], 'so the judge believed every word', 'trust（信任）＋ worthy（值得）＝可信。法官也相信他。']
        ] },
        { n: '長句都不怕', s: [
          ['Although the storm was *devastating*, with 300 homes lost, nobody was killed.', '雖然那場風暴破壞很大，三百間房子沒有了，但是沒有人死亡。', ['破壞很大', '很小', '很漂亮'], 'Although|300 homes lost', '沒有了三百間房子，although 又說和「沒有人死亡」相反。'],
          ['The *amendment*, a small change to the old law, passed by one vote.', '那條修訂，即是對舊法例的小改動，多一票通過。', ['修訂，改動', '舊法例', '一票'], 'a small change to the old law', '兩個逗號中間就是解釋，ment 又告訴你是一件事。'],
          ['The *impartial* judge, who knew neither man, listened to both sides.', '法官很公正，兩個人他都不認識，兩邊都聽。', ['公正，不偏幫', '很兇', '很懶'], 'knew neither man|listened to both sides', '不認識任何一個，又兩邊都聽：公正。'],
          ['Because the street was *pedestrianised*, shops now have more walkers and no cars.', '因為街道變成行人專用，經過店鋪的人多了，車子完全沒有了。', ['變行人專用', '蓋了高樓', '關了'], 'more walkers and no cars', '結果只有行人、沒有車：行人專用。'],
          ['The mayor *vetoed* the plan, so the park, which many people love, is safe.', '市長否決了計劃，所以那個很多人喜愛的公園保住了。', ['否決', '寫好', '贊成'], 'so the park|is safe', '計劃會傷害公園。公園沒事，即是計劃不獲通過。'],
          ['After years of *hardship*, with little food and no heating, the family found a home.', '捱了很多年苦，沒什麼食物又沒有暖氣，這家人終於找到家。', ['艱難日子', '旅行', '好運'], 'little food and no heating', 'hard（難）＋ ship ＝艱難。沒有食物沒有暖氣，更加肯定。']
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
S The coach|V *sets off*|M at 8.30 sharp,|- so|V please do not be|C late.=旅遊巴八點半正開出，請不要遲到。
M Because there is no restaurant there,|S every child|V needs|O a *packed lunch* and a bottle of water.=因為那裏沒有餐廳，每個小朋友都要帶飯盒和一瓶水。
S The cost|V is|C $60.|S This|V covers|O the bus and the ticket.=費用 $60，包車和門票。
S We|V cannot take|O your child|M without your *signature*.=沒有你的簽名，我們不可以帶你的小朋友去。
V Return|O the form below|M by 7 March.=三月七號之前交回下面的表。

S My child|V can join|O the trip.=我的小朋友可以參加旅行。
S My child|V cannot join|O the trip.=我的小朋友不參加旅行。
S My child|V has|O a food allergy.=我的小朋友有食物敏感。`,
        w: [['sets off', 7, ['出發', '停下', '壞了'], 'at 8.30 sharp|do not be late', '有正式時間，又叫你不要遲到：出發。'], ['packed lunch', 22, ['自己帶的午餐', '學校飯堂', '一個背包'], 'Because there is no restaurant there', '沒有餐廳，結果就要自己帶午餐。'], ['signature', 14, ['簽名', '照片', '地址'], 'cannot take your child', 'sign（簽）＋ ature ＝簽名這件事。']],
        q: [['這封信想你做什麼？', '簽名，交回表格', '多給一點零用錢', '去學校教書', 6], ['$60 包什麼？', '車和門票', '飯和水', '只包車', 4], ['八點四十分先到會怎樣？', '車已經走了', '還有早餐吃', '要多付 $60', 2]] },
      { k: 'mail', t: '老師的來信', from: 'Miss Wong', sub: 'How Ken is doing', pic: 'smile graph', b: `
- Dear Mr and Mrs Lee,=李先生、李太太：

S I|V am writing|M with good news about Ken.=我寫信是想說 Ken 的好消息。
M Last term,|S he|V *struggled*|M with reading|- and|V often gave up|M halfway.=上學期他閱讀很吃力，經常半途放棄。
M Now|S he|V reads|O a whole book|M every week.|S The *transformation*|V is|C wonderful!=現在他每星期看完一本書，這個轉變很厲害！
M In maths,|S he|V is|C above *average*.|S He|V got|O 82,|- and|S most of the class|V got|O about 65.=數學他高於平均：他拿 82 分，班裏大部分人大約 65 分。
- However,|S he|V is|C shy|- and|V *rarely* puts up|O his hand.=不過他害羞，很少舉手。

V Could|S you|V ask|O him|M about his day|M at dinner?=吃晚飯的時候，可以問問他今天怎樣嗎？
S Speaking at home|V gives|I children|O confidence|A at school.=在家裏多說話，上學就有自信。
S I|V would love|N to meet you|M on 20 March|M at 6 p.m.=我很想三月二十號六點和你們見面。
- Kind regards,|- Miss Wong=黃老師`,
        w: [['struggled', 23, ['很吃力', '很聰明', '很開心'], 'Last term|Now he reads', '現在讀得好，上學期就相反：經常放棄，很吃力。'], ['transformation', 20, ['很大的轉變', '一本書', '考試'], 'Now he reads a whole book', '總結前面：從放棄變到每星期一本。'], ['average', 21, ['平均', '最高分', '一百分'], 'He got 82|about 65', '82 比大部分人的 65 高：高於平均。'], ['rarely', 22, ['很少', '經常', '立刻'], 'he is shy', '害羞，結果就很少舉手。']],
        q: [['老師主要想說什麼？', 'Ken 進步了，但要多開口', 'Ken 經常遲到', 'Ken 要留班', 3], ['Ken 數學怎樣？', '比班裏大部分人好', '全班最低分', '和平均一樣', 4], ['老師想家裏做什麼？', '吃飯時和 Ken 聊天', '幫他補習數學', '多買一點書', 6]] },
      { k: 'pin', t: '夜校課程', from: 'CITY COLLEGE', head: 'Evening Classes for Adults', pic: 'moon book', b: `
S Our spring *courses*|V begin|M on 3 April.|S All classes|V are|A in the evening.=春季課程四月三號開始，全部晚上上課。
S English for Work|V is|M on Mondays.|V Learn|N to write emails and answer calls.=「職場英語」逢星期一：學寫 email 和接聽電話。
S Home Repairs|V is|M on Tuesdays.|V Fix|O a tap, a lamp or a *leaky* pipe|M by yourself.=「家居維修」逢星期二：自己修理水龍頭、燈和漏水的水管。
S Photography|V is|M on Thursdays.|V Bring|O your own camera.=「攝影」逢星期四，自備相機。
S No experience|V is needed.|S *Beginners*|V are|C very welcome.=不用有經驗，非常歡迎初學者。

S Each course|V lasts|M ten weeks|- and|V costs|O $1,200.=每個課程十個星期，$1,200。
S Students over 60|V pay|O half.=六十歲以上學生半價。
V *Enrol*|A online|M before 20 March.|S Places|V are|C limited.=三月二十號前上網報名，名額有限。`,
        w: [['courses', 8, ['課程', '一道道菜', '跑道'], 'All classes', 'course 可以是一道菜。說上課，就是課程。'], ['leaky', 14, ['漏水的', '很長的', '銀色的'], 'pipe by yourself', 'leak（漏）＋ y ＝漏水的。'], ['Beginners', 14, ['初學者', '老師', '老伯'], 'No experience is needed', 'begin（開始）＋ ners ＝剛剛開始學的人。'], ['Enrol', 19, ['報名', '退學', '考試'], 'courses|Places are limited', '課程廣告、名額有限、還有截止日：叫你報名。']],
        q: [['這張單張想你做什麼？', '報讀夜校', '去夜校教書', '買相機', 7], ['想修好漏水的水管，報哪一科？', '家居維修', '職場英語', '攝影', 2], ['65 歲報一科多少錢？', '$600', '$1,200', '免費', 6]] },
      { k: 'letter', t: '取錄信', from: 'NORTHFIELD COLLEGE', sub: 'Your application to study with us', pic: 'cap', b: `
- Dear Ms Chan,=陳小姐：

S We|V are|C happy|M to offer you a place|A on our nursing course.=很高興通知你，你獲取錄修讀護理課程。
M Out of 900 *applicants*,|S only 60|V were chosen.=九百個申請人之中，只選了六十個。
S You|V have also won|O a *scholarship* of $20,000,|- so|S your first year|V will be|C free.=你還拿到 $20,000 獎學金，所以第一年不用學費。
S This money|V does not have to be *repaid*.=這筆錢不用還。

S There|V are|O two *conditions*.=有兩個條件。
- First,|S you|V must pass|O your English exam|M in June.=第一，你六月要英文考試合格。
- Second,|S you|V must reply|M by 1 May.=第二，你要五月一號之前答覆。
M If we do not hear from you,|S we|V will give|I someone else|O your place.=如果收不到你的答覆，我們會把位置給另一個人。

- Yours sincerely,|- Dr Helen Park=朴海倫博士謹啟`,
        w: [['applicants', 14, ['申請人', '老師', '課室'], 'only 60 were chosen', 'applic（申請）＋ ants（人）＝申請的人。'], ['scholarship', 22, ['獎學金', '罰款', '貸款'], 'so your first year will be free', '結果是第一年免費：有人出錢給你讀書。'], ['repaid', 2, ['歸還', '儲起來', '分開'], 'This money', 're（回）＋ paid（付錢）＝還錢。'], ['conditions', 8, ['條件', '天氣狀況', '病情'], 'you must pass|you must reply', 'condition 可以是「狀況」。後面兩個 must，就是條件。']],
        q: [['這封信是什麼消息？', '獲取錄，還有獎學金', '沒有獲取錄', '要先付學費', 1], ['他一定要做哪樣？', '英文考試合格', '歸還 $20,000', '搬去學校住', 6], ['五月一號之後才覆會怎樣？', '位置給了另一個人', '沒事', '要罰錢', 8]] },
      { k: 'news', t: '功課有沒有用', head: 'Does Homework Help?', pic: 'pen kid', b: `
M Every evening,|S millions of children|V sit down|M with a pile of homework.=每晚都有幾百萬個小朋友坐下做一大堆功課。
S Many parents|V believe|N it makes them smarter.|V Does|S it?=很多家長相信功課令他們聰明一點。是真的嗎？

M According to several studies,|S the answer|V depends|A on age.=幾個研究都說，答案要看年紀。
M For *teenagers*,|S about an hour a night|V is linked|A to better grades.=對十幾歲的人來說，每晚大約一個小時和較好的成績有關。
- However,|M for *pupils* under ten,|S it|V makes|O almost no difference.=但對十歲以下的學生來說，差不多沒有分別。
S Too much|V can even be|C *harmful*.|S Tired children|V sleep less|- and|V learn less.=太多甚至有害：疲倦的小朋友睡少了，也學少了。

S Some schools|V have *swapped*|O homework|M for twenty minutes of reading.=有些學校把功課換成二十分鐘閱讀。
S Their results|V have not dropped,|- and|S the children|V enjoy|O school|M more.=他們成績沒有下跌，孩子們還喜歡上學。
- The *lesson* for adults?|S More|V is not always|C better.=大人要學到的教訓？多不一定好。`,
        w: [['teenagers', 24, ['十幾歲的人', '老師', '嬰兒'], 'depends on age|under ten', 'teen（十幾）＋ agers（歲的人）。後面還和十歲以下對比。'], ['pupils', 20, ['小學生', '家長', '老師'], 'millions of children', '前面說 children，這裏換了名字：pupils。'], ['harmful', 14, ['有害', '有用', '好玩'], 'learn less', 'harm（傷害）＋ ful ＝有害。'], ['swapped', 23, ['換了', '多加了', '寫下'], 'homework|for twenty minutes of reading', '以前是功課，現在是閱讀：換了。'], ['lesson', 8, ['道理，教訓', '一節課', '課本'], 'More is not always better', 'lesson 可以是「一節課」。後面是一句道理，就是教訓。']],
        q: [['整篇想說什麼？', '功課有沒有用要看年紀', '功課越多越好', '學校應該不收學費', 2], ['功課對十歲以下有什麼影響？', '差不多沒有', '成績好得多', '提高了', 4], ['有些學校用什麼代替功課？', '看書二十分鐘', '多一點考試', '早點放學', 6]] }
    ],
    /* 20 娛樂 */
    [
      { k: 'score', t: '最後一分鐘', from: 'CITY CUP FINAL', head: 'Late Goal Wins the Cup', cells: [['Harbour', '2'], ['Rovers', '1']], pic: 'ball', b: `
S Harbour|V won|O the City Cup|M last night|M with a goal in the last minute.=Harbour 昨晚最後一分鐘入球，贏了市盃。
S Rovers|V started|M well.|M After only ten minutes,|S their young *striker*|V scored.=Rovers 開局很好，十分鐘後他們的年輕前鋒入球。
M In the second half,|S Harbour|V fought back|- and|V *equalised*:|- 1–1.=下半場 Harbour 反擊，追平一比一。
S The crowd|V was|C *deafening*.|S I|V could not hear|O my own voice.=全場吵得震耳，我連自己的聲音也聽不到。
M With thirty seconds left,|S the *veteran* Sam Ho, 38,|V headed|O the ball|A into the net.=還剩三十秒，38 歲老將何森頂球入網。
S It|V was|C his last game|M after twenty years|A with the club.=這是他在球會二十年的最後一場比賽。
S The fans|V sang|O his name|M until midnight.=球迷唱着他的名字，直到半夜。`,
        w: [['striker', 19, ['負責入球的球員', '守門員', '球證'], 'scored', '場合是球賽，做的事是入球：前鋒。'], ['equalised', 21, ['追平', '落後', '輸了'], '1–1', '看比分：一比一，即是追平。'], ['deafening', 22, ['吵得震耳', '很安靜', '很冷'], 'could not hear my own voice', '連自己的聲音也聽不到，因為太吵。'], ['veteran', 24, ['老將', '新人', '教練'], '38|after twenty years', '兩條線索：38 歲，又踢了二十年。']],
        q: [['哪隊贏？怎樣贏？', 'Harbour，最後一分鐘入球', 'Rovers，一開始就入球', '打成平手', 0], ['Sam Ho 之後會怎樣？', '不再踢，這是最後一場', '轉去 Rovers', '做教練', 5], ['開場十分鐘哪隊領先？', 'Rovers', 'Harbour', '沒有人入球', 1]] },
      { k: 'shop', t: '影評', from: 'FilmTalk', head: 'The Last Lighthouse', who: 'by Nora Kwan', star: 4, pic: 'film wave', b: `
S This quiet film|V tells|O the story|D of a man who lives in a lighthouse.=這部安靜的電影，說一個住在燈塔的人。
S The *plot*|V is|C simple.|S A storm|V comes,|- and|S a stranger|V knocks|A on the door.=劇情很簡單：風暴來到，有一個陌生人拍門。
- But|S the *acting*|V is|C so good|N that I forgot I was in a cinema.=但是演技好得我忘記自己在戲院。
S Old Mr Grey|V hardly speaks,|- yet|S his face|V says|O everything.=老 Grey 先生幾乎不說話，但他的臉說了一切。

S The first half|V is|C a little slow,|- and|S some viewers|V may *nod off*.=上半部有一點慢，有些觀眾可能會打瞌睡。
V Stay|C awake!|S The final ten minutes|V are|C *breathtaking*.=撐着不要睡！最後十分鐘精彩得令你透不過氣。
S It|V is|C not for children,|- but|S I|V would see|O it|M again|M tomorrow.=不適合小孩看，但我明天也想再看。`,
        w: [['plot', 8, ['劇情', '一塊地', '陰謀'], 'the story', 'plot 可以是「一塊地」。說電影，就是劇情。'], ['acting', 14, ['演技', '座位', '票價'], 'film', 'act（演）＋ ing ＝演戲這件事：演技。'], ['nod off', 22, ['打瞌睡', '拍手', '離場'], 'a little slow', '太慢，結果就想睡。'], ['breathtaking', 24, ['精彩得屏住呼吸', '很吵', '很悶'], 'Stay awake', 'breath（呼吸）＋ taking（拿走）。叫你撐着不要睡，一定是精彩。']],
        q: [['寫影評的人喜不喜歡這部電影？', '喜歡，雖然上半部慢', '不喜歡，太悶', '沒有說', 6], ['電影哪樣最好？', '演技', '特技', '音樂', 2], ['適合帶小孩去嗎？', '不適合', '適合', '沒有說', 6]] },
      { k: 'qa', t: '歌手訪問', from: 'MUSIC WEEK', head: 'I Still Get Nervous', who: 'Ivy Lok', pic: 'mic', b: `
A>S Your new album|V is called|C Kitchen Songs.|- Why?=你的新唱片叫《廚房歌》，為什麼？
B>M Because|S I|V wrote|O every *track*|A at my kitchen table,|M after my son fell asleep!=因為每一首都是兒子睡了之後，我在廚房桌子上寫的！
A>S You|V stopped singing|M for six years.|S What|V happened?=你停了六年沒有唱歌，發生了什麼事？
B>S I|V lost|O my voice.|S The doctors|V said|N I might never *perform* again.=我失去了聲音。醫生說我可能以後都不可以再上台。
A>S That|V must have been|C *devastating*.=那時的打擊一定很大。
B>S It|V was.|- But|S it|V taught|I me|O how to listen.=是。但是它教會我怎樣聆聽。
A>V Do|S you|V still get|C nervous?=你現在還會不會緊張？
B>M Every time!|S My hands|V shake.|M Then|S the lights|V come on,|- and|S I|V am|C *fearless*.=每次都會！我雙手會抖。然後燈一亮，我就什麼也不怕。
A>S What|V should|S a new singer|V do|M first?=新歌手第一步應該做什麼？
B>V Sing|A in the kitchen.|S The plates|V never complain.=在廚房唱。碟子從來不會投訴。`,
        w: [['track', 8, ['一首歌', '路軌', '腳印'], 'album', 'track 可以是路軌。說唱片，就是裏面一首歌。'], ['perform', 19, ['上台表演', '吃飯', '睡覺'], 'stopped singing', '歌手失去了聲音，醫生說做不到的就是上台表演。'], ['devastating', 22, ['打擊很大', '很開心', '很好笑'], 'might never perform again', '知道以後可能唱不到，結果心情怎樣？'], ['fearless', 14, ['什麼也不怕', '很害怕', '很累'], 'nervous|My hands shake', 'fear（怕）＋ less ＝不怕。']],
        q: [['這篇訪問在說什麼？', '一個歌手失去聲音之後回來', '一個廚師出書', '一個醫生退休', 3], ['那些歌在哪裏寫？', '廚房', '錄音室', '醫院', 1], ['他上台之前會怎樣？', '手抖', '睡着', '吃東西', 7]] },
      { k: 'pass', t: '演唱會門票', from: 'HARBOUR ARENA', head: 'Kitchen Songs Live', cells: [['DATE', '6 June'], ['DOORS', '7 p.m.'], ['SEAT', 'B 24']], pic: 'mic', b: `
S The show|V starts|M at 8 p.m.|S *Latecomers*|V must wait|A outside|M until the first break.=表演八點開始，遲到的人要在外面等到第一次休息。
S Large bags|V must be left|A at the front desk.=大袋子要留在前台。
S Photos|V are|C fine,|- but|S *flash*|V is not allowed.=可以拍照，但不准用閃光燈。
S This ticket|V is|C for one person only|- and|V cannot be *resold*.=這張票只限一個人用，不可以轉賣。
M If the show is cancelled,|S you|V will get|O your money|M back|M within 14 days.=如果取消，十四天內退款。`,
        w: [['Latecomers', 24, ['遲到的人', '歌手', '小孩'], 'starts at 8 p.m.|must wait', 'late（遲）＋ comers（來的人）。要在外面等的就是他們。'], ['flash', 19, ['閃光燈', '吃東西', '電話聲'], 'Photos are fine', '說的是拍照，可以拍但不准用的：閃光燈。'], ['resold', 2, ['再賣出去', '帶回家', '影印'], 'This ticket', 're（再）＋ sold（賣）＝再賣。']],
        q: [['八點十分先到會怎樣？', '在外面等到休息', '立刻入場', '那張票沒用', 0], ['拍照行不行？', '可以，但不用閃光燈', '不可以', '要付錢', 2], ['去不了，可以賣給別人嗎？', '不可以', '可以', '只可以半價', 3]] },
      { k: 'news', t: '戲院會不會全關門', head: 'Will Cinemas Survive?', pic: 'film home', b: `
M Ten years ago,|S people|V *queued*|M in the rain|M for a new film.|M Today|S many|V simply press|O a button|A on the sofa.=十年前，人們下雨也排隊看新電影。今天很多人在沙發上按按鈕就可以。
S Home viewing|V has|O clear *advantages*.=在家看有明顯的好處。
S It|V is|C cheap,|S you|V can pause|O the film,|- and|S nobody|V eats|O popcorn|A in your ear.=又便宜，又可以暫停，還沒有人在你耳邊吃爆谷。
M As a result,|S one in five cinemas here|V has *shut down*|M since 2019.=結果由 2019 年到現在，這裏五家戲院就有一家倒閉。

- Yet|S the others|V are|C busy|M again.=但是其餘的又再興旺。
S They|V offer|O what a sofa cannot:|O huge screens, live music and dinner at your seat.=它們提供沙發提供不到的東西：巨型銀幕、現場音樂、坐在座位上吃晚飯。
S "People|V don't come|M only for the film,"|V says|S cinema owner Rita Moy.=「人們不只為了電影而來，」戲院老闆梅麗塔說。
S "They|V come|N to laugh and cry|M together."=「他們是來一起笑、一起哭。」
S Cinemas|V may become|C fewer,|- but|S the good ones|V are not going to *vanish*.=戲院可能會少了，但好的不會消失。`,
        w: [['queued', 23, ['排隊', '唱歌', '睡覺'], 'Ten years ago|Today', '十年前和今天比：以前要站在雨中等。'], ['advantages', 5, ['好處', '壞處', '廣告'], 'It is cheap', '接着全部是例子：便宜、可以暫停，即是好處。'], ['shut down', 22, ['倒閉', '開張', '加價'], 'As a result', '人人在家看，結果戲院會怎樣？'], ['vanish', 15, ['消失', '加價', '變大'], 'may become fewer, but', 'but 兩邊對着：少了，但不會完全沒有。']],
        q: [['整篇想說什麼？', '戲院少了，但好的會留下', '戲院一定會全關門', '看電影太貴', 8], ['2019 年之後發生了什麼事？', '五間倒閉了一間', '多了很多戲院', '戲票便宜了', 3], ['人們為什麼還去戲院？', '想一起笑、一起哭', '家裏沒有電視', '戲院便宜一點', 7]] }
    ],
    /* 21 生意 */
    [
      { k: 'line', t: '咖啡店五年', head: 'Five Years of Blue Door Cafe', cap: 'Cups sold a day', pre: '', pic: 'cup graph', b: `
S Blue Door Cafe|V opened|M in 2021|- and|V sold|O 120 cups a day.=藍門咖啡 2021 年開張，每天賣 120 杯。
# 2021|120=2021 年，每天 120 杯
# 2022|60=2022 年，每天 60 杯
# 2023|90=2023 年，每天 90 杯
# 2024|210=2024 年，每天 210 杯
# 2025|260=2025 年，每天 260 杯

M In 2022,|S sales|V *halved*|M to 60|M because the road outside was closed.=2022 年因為門口的路封了，銷量跌剩一半，只有 60 杯。
S The owner|V almost gave up.|M Instead,|S she|V began selling|O bread|A online.=老闆差點放棄，但是她轉為在網上賣麵包。
M By 2024,|S daily sales|V had *shot up*|M to 210 cups.=到了 2024 年，每天銷量急升到 210 杯。
S This year|V was|C her best yet,|- but|S the *growth*|V has slowed.=今年是最好的一年，但增長慢了。
- Her secret?|V Never stop|M in a bad year.=她的秘密？不要在差的一年停下來。`,
        w: [['halved', 21, ['跌剩一半', '升了一倍', '沒有變'], '120 cups a day|to 60', '120 變 60：只剩一半。'], ['shot up', 21, ['急升', '下跌', '停了'], 'to 210 cups', '60 去到 210：急升。'], ['growth', 14, ['增長', '員工', '租金'], 'her best yet', 'grow（增長）＋ th ＝增長這件事。']],
        q: [['這家咖啡店五年來怎樣？', '跌過，之後越做越好', '一直跌', '五年沒有變', 8], ['2022 年為什麼差？', '門口的路封了', '麵包不好吃', '請不到人', 6], ['哪一年賣得最多？', '2025', '2024', '2021', 5]] },
      { k: 'mail', t: '兩間公司合併', from: 'Grace Mok', sub: 'Big news for our team', pic: 'building plus', b: `
- Dear all,=各位：

M From 1 July,|S BrightTech|V will *merge*|M with SunnySoft|- and|V become|C one company.=七月一號起，BrightTech 會和 SunnySoft 合併成一家公司。
S I|V know|N some of you are worried,|- so|V let|O me|V be|C clear.=我知道你們有些人擔心，所以我說清楚。
S Nobody|V will lose|O their job|M because of this change.=沒有人會因為這個改變失去工作。

M Together,|S we|V will have|O 400 *employees*|- and|O offices|A in six cities.=合併之後，我們有四百個員工，六個城市有辦公室。
S The *headquarters*|V will stay|A in Hong Kong,|- while|S a smaller office|V will open|A in Osaka.=總部會留在香港，大阪會開一個較小的。
S Your pay and holidays|V will not change.=薪金和假期不變。

V Bring|O your questions|A to the meeting|M on Monday.|S I|V will answer|O every one of them.=有問題，星期一開會問，我逐條回答。
- Grace=Grace`,
        w: [['merge', 24, ['合併', '打官司', '分開'], 'become one company|Together', '兩條線索：變成一家，後面又說 together。'], ['employees', 14, ['員工', '客人', '電腦'], '400', 'employ（請人）＋ ees（人）＝被人請的人。'], ['headquarters', 15, ['總部', '分店', '工廠'], 'while a smaller office', 'while 兩邊對着：小的在大阪，大的是總部。']],
        q: [['這封 email 主要說什麼？', '兩間公司會變一間', '公司要裁員', '公司要搬去大阪', 1], ['員工的工作怎樣？', '沒有人會失去工作', '要重新面試', '薪金減少', 3], ['大阪會有什麼？', '一間小一點的辦公室', '總部', '工廠', 5]] },
      { k: 'talk', t: '和供應商談價', av: 'boss', b: `
A>- Thanks for coming.|S We|V make|O paper cups.|S Each box|V is|C $50.=多謝你來。我們做紙杯，每箱 $50。
B>S That|V is|C a bit *steep*.|S Another *supplier*|V asks for|O $42.=有一點貴啊。另一家供應商開價 $42。
A>S Theirs|V are|C thin.|S Ours|V do not leak.=他們的薄，我們的不會漏。
B>S I|V believe|O you.|- But|S we|V buy|O two hundred boxes|M a month.=我信你。但是我們每個月買二百箱。
A>M In that case,|S I|V can *come down*|M to $45.=那麼，我可以減到 $45。
B>V Make|O it|C $43,|- and|S I|V will sign|M for two years.=$43 吧，我就簽兩年。
A>S You|V *drive a hard bargain*!|- All right,|S it|V is|C a deal.=你真的很會講價！好，成交。
B>- Great.|V Could|S you|V deliver|O the first boxes|M on Monday?=好。第一批可以星期一送到嗎？`,
        w: [['steep', 8, ['太貴', '很斜', '很薄'], 'asks for $42', 'steep 可以是「斜」。說價錢，就是太貴。'], ['supplier', 14, ['供貨的公司', '客人', '銀行'], 'asks for $42', 'suppli（供應）＋ er ＝供應貨品的人或者公司。'], ['come down', 21, ['減價', '下樓', '坐下'], 'to $45', '開價 $50，現在 $45：減價。'], ['drive a hard bargain', 17, ['很會講價', '開車很快', '人很好'], 'Make it $43', '那個客人一直壓價，她才這樣說：很會講價。']],
        q: [['他們在談什麼？', '紙杯的價錢', '請人', '租店', 0], ['最後成交價多少？', '$43', '$50', '$45', 5], ['為什麼買家可以講價？', '他買得多', '他們是熟人', '杯子漏水', 3]] },
      { k: 'line', t: '為什麼飯盒貴了', head: 'Why Is Lunch So Expensive?', cap: 'Price of a lunch box', pre: '$', pic: 'bowl money', b: `
S Think|V about|O your lunch box. A few years ago|V it cost|O much less.=想想你的飯盒，幾年前便宜很多。
# 2010|32=2010 年，$32
# 2015|38=2015 年，$38
# 2020|45=2020 年，$45
# 2025|62=2025 年，$62

M When most prices go up together,|S we|V call|O it|C *inflation*.=當大部分價錢一起上升，我們叫它通脹。
S Rice, oil and rent|V have all become|C *dearer*,|- so|S restaurants|V pass|O the cost|A to you.=米、油、租金全貴了，所以餐廳把成本轉嫁給你。
- Is this always bad?|S A small rise|V is|C normal,|- and|S *wages*|V usually go up|M too.=一定是壞事嗎？升一點是正常的，薪金通常也會加。
S The trouble|V starts|M when prices rise faster than pay.=麻煩是物價升得比薪金快。
M Then|S the same money|V buys|O less,|- even though|S the number on your payslip|V looks|C bigger.=那麼同一筆錢買到的東西少了，雖然糧單上的數字大了。`,
        w: [['inflation', 5, ['通脹，物價上升', '大減價', '天氣熱'], 'prices go up together', '前面就是解釋：很多東西一起貴了。'], ['dearer', 8, ['貴了', '親愛一點', '便宜了'], 'the cost', 'dear 可以是「親愛」。說價錢，就是貴。'], ['wages', 24, ['薪金', '飯盒', '稅'], 'prices rise faster than pay|payslip', '兩條線索：後面把物價和 pay 比較，又說糧單。']],
        q: [['為什麼飯盒貴了？', '米、油、租金都貴了', '人們吃多了', '飯盒大了', 6], ['哪種情況最麻煩？', '物價升得比薪金快', '薪金加得快', '餐廳太多', 8], ['哪五年升得最多？', '2020 到 2025', '2010 到 2015', '2015 到 2020', 4]] },
      { k: 'news', t: '小店怎樣贏大公司', head: 'How a Tiny Shop Beat a Giant', pic: 'shop trophy', b: `
M When MegaMart opened next door,|S everyone|V thought|N Mrs Yip's shop would close within a year.=MegaMart 在旁邊開張，人人都以為葉太的店鋪一年內會倒閉。
S The *giant*|V had|O two hundred kinds of bread.|S She|V had|O six.=大公司有二百款麵包，她只有六款。
M In the first month,|S her sales|V fell|M by 40%.=頭一個月，她生意跌了四成。
S She|V could not *compete*|M on price,|- so|S she|V stopped trying.=她在價錢上鬥不過，所以不再鬥。

M Instead,|S she|V learned|O every customer's name.=反而她記住每個客人的名字。
S She|V carried|O bags|A home|M for old people|- and|V kept|O bread|M for nurses on the night shift.=她幫老人家拿東西回家，又留麵包給上夜班的護士。
M Two years later,|S the *tide turned*.=兩年後，形勢反轉了。
S MegaMart|V closed|O the branch,|- and|S Mrs Yip|V hired|O two *assistants*.=MegaMart 關了分店，葉太多請了兩個助手。
S "They|V sold|O bread,"|S she|V says.|S "I|V sold|O good mornings."=「他們賣麵包，」她說：「我賣的是『早安』。」`,
        w: [['giant', 20, ['這裏說的是 MegaMart', '一個高佬', '葉太'], 'MegaMart|two hundred kinds of bread', '上一句說 MegaMart，這裏換了名字：the giant。'], ['compete', 22, ['鬥，競爭', '吃飯', '計算'], 'so she stopped trying', '鬥不過，結果就不再試。'], ['tide turned', 17, ['形勢反轉', '潮水退了', '下雨'], 'MegaMart closed the branch', '不是真的說潮水：之前輸，之後贏回來。'], ['assistants', 14, ['助手', '老闆', '客人'], 'hired', 'assist（幫忙）＋ ants（人）＝幫忙的人。']],
        q: [['葉太怎樣贏？', '對客人好', '賣得便宜一點', '款式多一點', 4], ['頭一個月她的生意怎樣？', '跌了四成', '升了四成', '沒有變', 2], ['兩年後哪一家倒閉了？', 'MegaMart 分店', '葉太的店鋪', '兩家都倒閉了', 7]] }
    ],
    /* 22 科學 */
    [
      { k: 'sci', t: '冰為什麼會浮', head: 'Why Does Ice Float?', fig: 'ice', b: `
S Most things|V *shrink*|M when they get cold.|S Water|V does|O the opposite.=大部分東西冷了會縮小，水就相反。
M When water freezes,|S it|V *expands*|- and|V takes up|O more space.=水結冰的時候會膨脹，佔多一點空間。
M As a result,|S ice|V is|C lighter than the same amount of water,|- so|S it|V *floats*.=結果冰比同樣份量的水輕，所以會浮。
S This|V is|C good news for fish.=對魚來說是好消息。

M In winter,|S a lake|V freezes|M from the top.=冬天，湖從上面開始結冰。
S The ice|V acts|M like a blanket,|- and|S the water below|V stays|C just warm enough.=那層冰好像一張被子，令下面的水保持剛剛夠暖。
M If ice sank,|S the whole lake|V would freeze,|- and|S nothing|V could *survive*.=如果冰會沉，整個湖會結冰，什麼也生存不到。`,
        w: [['shrink', 15, ['縮小', '變大', '變色'], 'the opposite|takes up more space', '水相反，而水是變大，即是 shrink 是縮小。'], ['expands', 5, ['脹大', '縮小', '滾起'], 'takes up more space', '後面解釋：佔多一點空間。'], ['floats', 22, ['浮起', '沉底', '融化了'], 'lighter than the same amount of water, so', '比水輕，結果就會浮。'], ['survive', 22, ['生存', '游泳', '結冰'], 'the whole lake would freeze', '整個湖結冰，結果什麼也活不到。']],
        q: [['冰為什麼會浮？', '比同樣份量的水輕', '裏面有魚', '比水冷', 2], ['湖從哪裏開始結冰？', '上面', '下面', '旁邊', 4], ['如果冰會沉會怎樣？', '湖裏什麼也活不到', '魚會多了', '水會暖一點', 6]] },
      { k: 'sci', t: '蜜蜂跳舞', head: 'The Dance of the Bee', fig: 'bee', b: `
M When a bee finds good flowers,|S she|V does not keep|O the secret.=蜜蜂找到漂亮的花，不會把秘密藏起來。
S She|V flies|A home|- and|V dances|A in front of the others.=她飛回家，在其他蜜蜂面前跳舞。
S The dance|V looks|C like the number 8.=那支舞好像一個 8 字。
S The *direction* of the middle line|V shows|N where to fly.=中間那條線的方向，告訴大家要飛去哪裏。
M The longer she dances,|- the further away|S the food|V is.=她跳得越久，食物就越遠。

S Karl von Frisch,|- the scientist who *cracked* this code,|V won|O a Nobel Prize|M in 1973.=破解這個密碼的科學家馮弗里希，1973 年得到諾貝爾獎。
S Other *insects*|V use|O smell or sound,|- but|S very few|V can draw|O a map|M with their bodies.=其他昆蟲用氣味或者聲音，但很少可以用身體畫地圖。`,
        w: [['direction', 14, ['方向', '顏色', '長度'], 'where to fly', 'direct（指着）＋ ion ＝指着哪邊：方向。'], ['cracked', 8, ['解開了', '弄裂了', '偷走了'], 'this code', 'crack 可以是「裂開」。說密碼，就是解開。'], ['insects', 20, ['昆蟲', '花', '科學家'], 'a bee finds', 'other insects ＝其他和蜜蜂同類的：昆蟲。']],
        q: [['蜜蜂為什麼跳舞？', '告訴同伴花在哪裏', '因為開心', '想嚇走人', 3], ['跳得久代表什麼？', '食物很遠', '食物很近', '快要下雨', 4], ['馮弗里希做到什麼？', '看得懂那支舞說什麼', '教蜜蜂跳舞', '養了很多蜂', 5]] },
      { k: 'talk', t: '爸爸，為什麼？', av: 'f1', b: `
A>- Dad,|M why|V is|S the sea|C *salty*?=爸爸，為什麼大海是鹹的？
B>S Rain|V washes|O tiny bits of salt|A from rocks into rivers.=雨水把石頭裏的鹽沖進河裏。
A>- But|S rivers|V are not|C salty!=但是河水不鹹啊！
B>S There|V is|O only a *trace*.|- But|S rivers|V carry|O it|A to the sea|M for millions of years.=只有很少很少。但是河水把它帶進大海，帶了幾百萬年。
A>- And then?=然後呢？
B>S The sun|V heats|O the sea,|- and|S the water|V *evaporates*.|S It|V rises|M as a gas,|- but|S the salt|V stays.=太陽曬熱大海，水蒸發，變成氣升上天，但鹽留下。
A>- So|S the sea|V gets|C saltier and saltier?=那麼大海就越來越鹹？
B>M Very slowly.|S Some salt|V *sinks* to the bottom|- and|V becomes|C rock|M again.=很慢很慢。有些鹽沉到海底，又變回石頭。
A>- So|S rock|V becomes|C sea,|- and|S sea|V becomes|C rock!=即是石頭變海，海又變石頭！
B>- Exactly.|M Now|V finish|O your soup.=沒錯。現在喝你的湯吧。
A>M Why|V is|S the soup|C salty?=為什麼這碗湯是鹹的？`,
        w: [['salty', 14, ['鹹', '甜', '冷'], 'the sea', 'salt（鹽）＋ y ＝有鹽味，鹹。'], ['trace', 24, ['很少很少', '很多', '一種魚'], 'There is only|rivers are not salty', '兩條線索：only，和河水不鹹。'], ['evaporates', 22, ['蒸發', '結冰', '變鹹'], 'heats the sea|rises as a gas', '曬熱水，結果變成氣升上天。'], ['sinks', 15, ['沉到海底', '浮起', '飛走'], 'to the bottom', '到底部，和升上天相反：沉。']],
        q: [['小孩問什麼？', '大海為什麼鹹', '魚為什麼會游泳', '湯為什麼冷', 0], ['海水蒸發的時候，鹽會怎樣？', '留在大海裏', '一起升上天', '變成雨', 5], ['鹽最初從哪裏來？', '石頭', '魚', '雨雲', 1]] },
      { k: 'news', t: '城市為什麼晚上熱', head: 'Why Cities Stay Hot at Night', pic: 'building moon', b: `
M On a summer night,|S a city|V can be|C five degrees hotter|M than the villages around it.=夏天晚上，城市可以比附近的村莊熱五度。
S Scientists|V call|O this *phenomenon*|C a heat island.=科學家把這個現象叫做「熱島」。
S The main cause|V is|C the ground.|S Roads and walls|V *absorb*|O heat|M all day|- and|V let|O it|A out|M after dark.=主要原因是地面：馬路和牆壁整天吸熱，天黑後才放出來。
S Air conditioners|V make|O it|C worse.|S They|V cool|O rooms|- but|V blow|O hot air|A into the street.=冷氣令情況更差：房間冷了，但熱風全吹到外面。

- However,|S there|V are|O simple *solutions*.=不過，有簡單的解決方法。
S Trees|V give|O shade,|- and|S white roofs|V send|O sunlight|A back into the sky.=樹木提供樹蔭，白色屋頂把陽光反射回天空。
M In one city in Colombia,|S trees along busy roads|V *lowered*|O the temperature|M by about two degrees.=哥倫比亞有一個城市在繁忙馬路旁邊種樹，氣溫降了大約兩度。`,
        w: [['phenomenon', 20, ['現象', '溫度計', '城市'], 'five degrees hotter', 'this 指上一句：城市晚上特別熱這個現象。'], ['absorb', 15, ['吸收', '放走', '弄冷'], 'let it out after dark', '白天和晚上相反：晚上放出來，白天就吸進去。'], ['solutions', 15, ['解決方法', '問題', '熱風'], 'worse|However', 'however 之前全是問題，之後就是解決方法。'], ['lowered', 21, ['降低了', '升高了', '量度過'], 'by about two degrees|Trees give shade', '有樹蔭，溫度變了兩度：降低。']],
        q: [['整篇想說什麼？', '城市晚上為什麼熱，怎樣降溫', '夏天應該去哪裏玩', '冷氣機怎樣選', 2], ['冷氣機有什麼問題？', '把熱風吹到外面', '太吵', '太貴', 3], ['哪樣可以降溫？', '種樹', '多建馬路', '多開冷氣', 6]] },
      { k: 'news', t: '章魚有多厲害', head: 'The Cleverest Animal in the Sea', pic: 'fish lens', b: `
S An octopus|V has|O three hearts, blue blood and eight arms.=章魚有三個心臟、藍色的血和八隻手。
S It|V has|O no bones,|- so|S it|V can *squeeze*|A through a hole as small as a coin.=牠沒有骨頭，所以可以擠過硬幣那麼小的洞。
M Even more surprising,|S it|V can solve|O problems.=更驚人的是，牠懂得解決難題。
M In one test,|S a crab|V was put|A inside a closed jar.|S The octopus|V *twisted*|O the lid|- and|V took|O its dinner.=有一個測試把蟹放進蓋好的瓶子，章魚扭開蓋子，拿到晚餐。
S Most of its brain cells|V are|A in its arms,|- so|S each one|V can act|M *independently*.=牠大部分腦細胞在手臂裏，所以每隻手可以各自行動。
S It|V can change|O colour|M in less than a second|M to hide from sharks.=牠不用一秒就能變色，避開鯊魚。

M Sadly,|S this clever *creature*|V lives|M for only a year or two.=可惜，這隻聰明的生物只能活一兩年。
S A mother|V guards|O her eggs|M for months,|V eats|O nothing,|- and|V dies|M when they *hatch*.=章魚媽媽守着蛋幾個月，什麼也不吃，孵出來的時候就死了。
S She|V never teaches|O her babies.|S Each octopus|V has to learn|O everything|M again.=她沒有機會教孩子。每隻章魚都要從頭學起。`,
        w: [['squeeze', 22, ['擠過去', '跳過去', '看穿'], 'no bones, so', '沒有骨頭，結果身體軟得可以擠過小洞。'], ['twisted', 23, ['扭開', '吃了', '畫花'], 'a closed jar|took its dinner', '之前蓋好，之後拿到食物：中間就是扭開蓋子。'], ['independently', 24, ['各自，不依靠其他', '一起', '很慢'], 'each one', 'in（不）＋ depend（依靠）＋ ently。還說每一隻都可以：各自行動。'], ['creature', 20, ['生物，即是章魚', '科學家', '鯊魚'], 'An octopus', 'this clever creature 指整篇在說的章魚。'], ['hatch', 23, ['孵出來', '不見了', '變色'], 'eggs for months', '守着蛋幾個月，接着的一步：孵出來。']],
        q: [['作者覺得更驚人的是什麼？', '懂得解決問題', '有三個心臟', '懂得變色', 2], ['牠的手為什麼可以自己行動？', '大部分腦細胞在手臂裏', '有八隻那麼多', '沒有骨頭', 4], ['為什麼每隻章魚都要從頭學？', '媽媽死了，不能教', '記性差', '住得遠', 8]] }
    ],
    /* 23 歷史 */
    [
      { k: 'plaq', t: '舊碼頭鐘樓', from: 'CITY MUSEUM', head: 'The Old Pier Clock', pic: 'clock column', b: `
S This clock tower|V was built|M in 1908|M for passengers from the ferries.=這座鐘樓 1908 年為渡輪乘客而建。
# 1908|The tower opens=鐘樓啟用
# 1941|War stops the clock=戰爭令大鐘停了
# 1946|The clock runs again=時鐘再走
# 1978|The pier is pulled down=碼頭拆了

M Every hour|S its bell|V *chimed*,|- and|S workers|V knew|N it was time to go home.=大鐘每個小時都敲響，工人就知道到時間回家。
M During the war,|S the bell|V was *buried*|A in a garden|M so that nobody could steal it.=戰時有人把鐘埋在花園裏，那麼就沒有人偷得到。
M When the pier was pulled down,|S people|V *campaigned*|N to save the tower.=拆碼頭的時候，市民發起行動爭取保留鐘樓。
S It|V is|C all that *remains* of the old pier.=它是舊碼頭唯一留下的東西。`,
        w: [['chimed', 19, ['敲響', '停了', '跌下'], 'clock tower|its bell', '說鐘樓，bell 每個小時做的事：敲響。'], ['buried', 22, ['埋在地下', '賣了', '敲響'], 'so that nobody could steal it', '想沒有人偷得到，所以埋在花園裏。'], ['campaigned', 22, ['發起行動爭取', '踢足球', '睡覺'], 'to save the tower', '目的是保住鐘樓，所以一起行動。'], ['remains', 23, ['剩下', '付款', '不見了'], 'was pulled down', '碼頭拆了之後，還在的就是剩下的。']],
        q: [['今天還看見什麼？', '鐘樓', '碼頭', '渡輪', 8], ['戰時大鐘去了哪裏？', '埋在花園裏', '被人偷了', '扔進大海', 6], ['大鐘什麼時候再走？', '1946 年', '1941 年', '1978 年', 3]] },
      { k: 'note', t: '一封戰時家書', from: '1943', b: `
- My dear Rose,=親愛的 Rose：

S I|V am writing|O this|M by the light of one candle.=我靠着一支蠟燭寫這封信。
S We|V have had|O no bread|M since Tuesday,|- and|S the boys|V are|C *starving*.=從星期二到現在都沒有麵包，兄弟們餓得要死。
S I|V cannot tell|I you|N where we are.|S They|V *censor*|O every letter|- and|V cut out|O the names of places.=我不可以告訴你我們在哪裏。每封信他們都會審查，把地名剪掉。
M Last night|S it|V snowed,|- and|S both sides|V stopped|O fighting|M for an hour.=昨晚下雪，兩邊停火一個小時。
S Somebody on the other side|V began to sing,|- and|S we|V joined in.=對面有人開始唱歌，我們一起唱。
S The *enemy*|V has|O a good voice!=敵人的歌聲挺好啊！

V Do not wait|A by the window.|V Plant|O the beans|- and|V teach|I Billy|O to whistle.=不要在窗邊等。種些豆，教 Billy 吹口哨。
M When this is over,|S I|V will walk|A through that door|- and|V complain|A about your tea.=打完仗，我會走進那道門，嫌你泡的茶不好。
- Yours always,|- Arthur=永遠屬於你的 Arthur`,
        w: [['starving', 22, ['餓得要死', '很飽', '很開心'], 'no bread since Tuesday', '幾天沒有麵包，結果就是很餓。'], ['censor', 5, ['檢查，剪走內容', '寄出去', '燒掉它'], 'cut out the names of places', '後面就說他們怎樣做：剪掉地名。'], ['enemy', 20, ['敵人', '朋友', '醫生'], 'Somebody on the other side', '對面的人換了名字：the enemy。']],
        q: [['寫信的人在哪裏？', '戰場', '家', '餐廳', 4], ['為什麼信裏沒有地名？', '會被人剪走', '他忘記了', '他不想說', 3], ['昨晚發生了什麼事？', '兩邊停火唱歌', '打贏了', '有人送麵包來', 5]] },
      { k: 'news', t: '茶的歷史', head: 'A Short History of Tea', pic: 'cup leaf', b: `
S Tea|V began|M as a medicine.|M Long ago in China,|S people|V boiled|O the leaves|N to treat headaches.=茶最初是藥。很久以前在中國，人們煮茶葉醫頭痛。
M By the year 800,|S it|V had become|C an everyday drink.=到了公元八百年，已經變成每天喝的東西。
M When tea came to Europe|M in the 1600s,|S it|V was|C so *costly*|N that families kept it in a locked box.=1600 年代茶傳到歐洲，貴得有些家庭要鎖在盒子裏。
M Later,|S fast ships|V brought|O much more of it,|- and|S the price|V *tumbled*.=後來快船運來很多，價錢就急跌。

M Around 1908,|S an American shop owner|V sent out|O *samples*|A in small silk bags.=大約 1908 年，有一個美國店主用小絲袋寄樣本給人試。
S Customers|V *mistakenly* put|O the whole bag|A into hot water.|S The tea bag|V was born!=客人弄錯了，把整個袋子放進熱水。茶包就這樣誕生！
M In the 1980s,|S a shop in Taiwan|V added|O sweet black balls,|- and|S bubble tea|V *conquered*|O the world.=1980 年代，台灣有一家店鋪加了甜的黑色珍珠，珍珠奶茶就紅遍全世界。`,
        w: [['costly', 22, ['很貴', '很苦', '很便宜'], 'kept it in a locked box', '貴得要鎖起來。so … that 就是箭嘴。'], ['tumbled', 22, ['急跌', '急升', '沒有變'], 'brought much more of it', '貨多了很多，結果價錢會跌。'], ['samples', 24, ['試用的樣本', '賬單', '茶杯'], 'shop owner|small', '兩條線索：店主寄給人，又是小小包。'], ['mistakenly', 14, ['弄錯了', '特意', '慢慢'], 'the whole bag into hot water', 'mistaken（弄錯）＋ ly ＝弄錯了地。'], ['conquered', 8, ['紅遍', '攻打', '忘記了'], 'the world', 'conquer 本來是「征服」。說飲品，就是人人都喝。']],
        q: [['整篇跟什麼次序寫？', '從最早寫到近代', '從最貴寫到最便宜', '從最好喝開始寫', 0], ['歐洲人為什麼把茶鎖起來？', '太貴', '有毒', '怕濕', 2], ['茶包怎樣來？', '客人弄錯了', '科學家發明', '船員想出來', 5]] },
      { k: 'story', t: '第一個女司機', head: 'Behind the Wheel', pic: 'bus woman', b: `
M In 1962,|S Ada Fok|V walked|A into the bus company|- and|V asked for|O a driver's job.=1962 年，霍雅達走進巴士公司，說想做司機。
S The manager|V laughed|M so hard|N that he dropped his cup.=經理笑得把杯子也跌了。
S Women|V could sell|O tickets,|- but|S they|V had never been *permitted*|N to drive.=女人可以賣票，但從來不准開車。
S She|V came back|M every Monday|M for a year.|M In the end,|S her *persistence*|V won.=她一整年逢星期一都回來。最後她的堅持贏了。

M On her first day,|S some passengers|V *got off*|M when they saw her.=第一天，有些乘客一看見她就下車。
M Three stops later,|S one old man|V stayed|A on the bus|- and|V fell|C asleep.=三個站之後，有一位老伯留在車上，還睡着了。
S Ada|V always said|N it was the greatest *compliment* of her life.=Ada 經常說，這是她一生最大的讚賞。
M When she *retired*|M in 1995,|S half of the company's drivers|V were|C women.=1995 年她退休的時候，公司一半司機是女人。`,
        w: [['permitted', 15, ['准許', '想要', '忘記了'], 'could sell tickets, but', 'but 兩邊對着：賣票可以，開車就從來「不准」。'], ['persistence', 20, ['堅持', '不怕煩', '駕駛'], 'came back every Monday for a year', '總結上一句：一整年逢星期一都去，就是堅持。'], ['got off', 7, ['下了車', '上了車', '拍手'], 'passengers|when they saw her', '看見她就走：下車。下一句的老伯就 stayed on。'], ['compliment', 24, ['讚賞', '侮辱', '意外'], 'fell asleep|greatest', '有人安心得睡着了，又說是 greatest：讚她開得穩。'], ['retired', 23, ['退休', '入職', '受傷'], 'In 1962|in 1995', '1962 年開始做，三十幾年後：退休。']],
        q: [['Ada 是誰？', '第一個女巴士司機', '第一個女經理', '賣票的人', 0], ['有人睡着了，她為什麼開心？', '代表別人相信她開車', '她可以早點下班', '她不用說話', 6], ['她怎樣得到工作？', '逢星期一回來問', '寫信投訴', '認識經理', 3]] },
      { k: 'news', t: '升降機怎樣改變城市', head: 'How the Lift Changed the City', pic: 'building arrow', b: `
M Before lifts,|S the best rooms|V were|A near the ground.=還沒有升降機之前，最好的房間在低層。
S Only the poor|V climbed|O six flights of stairs|A to the *attic*,|- which was hot in summer and freezing in winter.=窮人才要走六層樓梯上閣樓，夏天熱、冬天冷。
S Lifts|V already existed,|- but|S people|V feared|N the rope would *snap*.=其實已經有升降機，但人們怕纜繩會斷。

M In 1854,|S Elisha Otis|V stood|A on a platform|A high above a crowd in New York.=1854 年，奧的斯站在紐約人羣上方的平台。
S He|V ordered|O a man|N to cut the rope.|S The crowd|V *gasped*.=他叫人斬斷纜繩，全場倒抽一口氣。
S The platform|V fell|M a few centimetres|- and|V stopped.|S His safety *brake*|V had worked.=平台跌了幾厘米就停了。他的安全裝置有用。

M Within sixty years,|S buildings|V grew|M from six floors to fifty.=六十年內，大廈由六層變成五十層。
S The rich|V moved|A up|M for the view,|- and|S the top floor|V became|C the most *desirable*|M of all.=有錢人搬上去看景，頂樓變成最多人想要的。
S One small invention|V had turned|O the city|C upside down.=一個小小的發明，把整個城市反轉了。`,
        w: [['attic', 24, ['頂樓小房間', '地牢', '花園'], 'six flights of stairs', '要走六層樓梯，又曬得很熱：屋頂下面的房間。'], ['snap', 22, ['斷開', '拍照', '綁緊'], 'people feared the rope', '為什麼怕坐升降機？怕纜繩斷。'], ['gasped', 22, ['嚇得抽一口氣', '拍手', '睡着了'], 'cut the rope', '看見人斬斷纜繩，結果人人都嚇了一跳。'], ['brake', 23, ['煞停裝置', '繩', '樓梯'], 'and stopped', '跌了幾厘米就停：因為有煞車。'], ['desirable', 14, ['很多人想要', '很危險', '很便宜'], 'The rich moved up', 'desir（想要）＋ able ＝值得想要。']],
        q: [['升降機把什麼反轉了？', '有錢人從低層搬上高層', '窮人搬了去紐約', '樓梯多了', 7], ['Otis 怎樣令人相信他？', '叫人斬斷纜繩給人看', '寫了一本書', '送免費升降機', 4], ['最後一句想說什麼？', '小發明有大影響', '城市很危險', '安全裝置很貴', 8]] }
    ],
    /* 24 公民 */
    [
      { k: 'gov', t: '垃圾新規矩', from: 'CITY GOVERNMENT', head: 'New Rubbish Rules', fig: 'bags', b: `
- What is changing?=有什麼改變？
M From 1 October,|S every home|V must *separate*|O food waste, paper and plastic.=十月一號起，每戶都要把廚餘、紙、塑膠分開。
S Green bags|V are|C for food,|- and|S blue bags|V are|C for paper and plastic.=綠色的袋子裝廚餘，藍色的袋子裝紙和塑膠。
S Everything else|V goes|A into a grey bag,|- which costs $2.=其他全部放灰色袋，$2 一個。

- Why?=為什麼？
S Our *landfill*|V will be|C full|M by 2030.|S It|V receives|O 900 trucks of rubbish|M a day.=我們的堆填區 2030 年就滿，每天收九百車垃圾。

- What if I break the rules?=不守規矩會怎樣？
M The first time,|S you|V will get|O a warning.|M After that,|S the *penalty*|V is|C $400.=第一次警告，之後罰 $400。

- Who can get help?=誰可以得到幫助？
S Families on a low *income*|V can collect|O twenty free bags|M a month.=低收入家庭每個月可以拿二十個免費袋。`,
        w: [['separate', 13, ['分開', '混合', '燒掉'], 'food waste, paper and plastic', '排列了三樣不同的東西，接着又說不同顏色的袋子：分開。'], ['landfill', 24, ['堆填區', '學校', '停車場'], '900 trucks of rubbish', 'land（地）＋ fill（填）。每天收九百車垃圾：堆填區。'], ['penalty', 23, ['罰則', '獎金', '薪金'], 'a warning|After that', '第一次警告，再犯的那一步就是罰款。'], ['income', 24, ['收入', '出口', '樓層'], 'Families on a low|free bags', 'in（入）＋ come（來）＝進來的錢。收入低就可以得到幫助。']],
        q: [['十月開始要做什麼？', '把垃圾分開', '不准扔垃圾', '每天付 $2', 1], ['膠瓶放進哪個袋子？', '藍色', '綠色', '灰色', 2], ['第二次不守規矩會怎樣？', '罰 $400', '警告', '坐牢', 7]] },
      { k: 'letter', t: '泊車告票', from: 'ROAD OFFICE', sub: 'Parking fine: car XK 2041', pic: 'car', b: `
- Dear driver,=司機：

S Your car|V was found|A in a bus lane|M at 9.15 a.m. on 4 May.=五月四號早上九點十五分，你的車停在巴士線。
S This|V is|C an *offence*,|- and|S the fine|V is|C $450.=這是違規，罰款 $450。
M If you pay within 14 days,|S you|V pay|O only $225.=十四天內付，只是 $225。

S You|V have|O the right|N to *appeal*.=你有權上訴。
M If you believe the fine is wrong,|V write|A to us|- and|V send|O *evidence*,|- such as photos or a doctor's letter.=如果你覺得罰錯，寫信來，附上證據，例如照片或者醫生信。
S An *independent* officer|V will decide|M within a month.|S He or she|V does not work|A for this office.=一位獨立官員一個月內會決定，他不是這個部門的人。

V Do not ignore|O this letter.|M After 28 days,|S the fine|V will double.=不要不理這封信。二十八天後，罰款加倍。`,
        w: [['offence', 22, ['犯規', '好事', '意外'], 'the fine is $450', '結果要罰款，原因就是犯了規。'], ['appeal', 24, ['上訴，要求改判', '立刻付錢', '投票'], 'You have the right|the fine is wrong', '是一種權利，用在覺得罰錯的時候：上訴。'], ['evidence', 5, ['證據', '罰款', '車牌'], 'such as photos', 'such as 後面是例子：照片、醫生信。'], ['independent', 24, ['獨立，兩邊都不靠', '很兇', '新來'], 'does not work for this office', 'in（不）＋ depend（依靠）＋ ent。下一句還解釋了。']],
        q: [['他為什麼要罰錢？', '車停在巴士線', '開得太快', '沒有帶車牌', 1], ['第十天付要多少？', '$225', '$450', '$900', 3], ['覺得罰錯可以怎樣？', '寫信兼附證據', '不理會它', '打電話給警察', 5]] },
      { k: 'mail', t: '投訴信怎樣寫', from: 'Peter Ng', sub: 'Broken washing machine, order 5530', pic: 'shop cross', b: `
- Dear Sir or Madam,=敬啟者：

M On 2 March,|S I|V bought|O a washing machine|A from your shop.|S It|V stopped|M after three weeks.=三月二號我在你們店鋪買了洗衣機，三個星期就壞了。
S I|V have called|O you|M four times.|S Nobody|V has *responded*.=我打過四次電話來，沒有人回覆。
S Your website|V *guarantees*|O every machine|M for two years.=你們的網站說每部機器保用兩年。

M Therefore,|S I|V *request*|O a full refund of $3,200|M within 14 days.=所以我要求十四天內全數退回 $3,200。
S I|V have attached|O the receipt and two photos.=我附上收據和兩張照片。
M If this is not *resolved*,|S I|V will contact|O the Consumer Council.=如果解決不了，我會找消費者委員會。
S I|V hope|N that will not be necessary.=希望不用走到那一步。

- Yours faithfully,|- Peter Ng=吳彼得謹啟`,
        w: [['responded', 22, ['回覆', '投訴', '付款'], 'called you four times', '打了四次還要寫信，因為沒有人回覆。'], ['guarantees', 19, ['保用，保證', '洗乾淨', '賣出'], 'every machine for two years', '網站說機器兩年：保用。'], ['request', 4, ['要求', '拒絕', '多謝'], 'Therefore', 'therefore（所以）之後，就是他想要的東西。'], ['resolved', 24, ['解決', '開始', '寫下'], 'If this is not|I will contact', '「如果不…，我就找消委會」：不解決才會這樣做。']],
        q: [['他想要什麼？', '全數退款', '換新機', '一封道歉信', 4], ['店鋪之前怎樣對他？', '沒有人回覆', '說要收錢', '立刻換機', 2], ['如果不解決會怎樣？', '他找消委會', '他會算了', '他再買一部', 6]] },
      { k: 'news', t: '麵包奇案', head: 'Baker Not Guilty in Bread Case', pic: 'scale', b: `
S A court|V *cleared*|O baker Victor Lau|M yesterday|M of stealing 300 loaves of bread.=法庭昨日判麵包師傅劉偉德沒有偷三百個麵包。
S The bread|V *disappeared*|A from a factory|M on the night of 5 June.=六月五號晚上，那些麵包在工廠不見了。
S A *witness*|V said|N she saw a tall man with a white van.=有一個證人說看見一個高個子和一輛白色貨車。
S Mr Lau|V has|O a white van,|- but|S he|V is|C only 1.6 metres tall.=劉先生有一輛白色貨車，但他只有一米六。
S A camera|V also showed|O him|A at his daughter's school concert|M at the time.=鏡頭還拍到他當時在女兒的學校音樂會。

S "The *case* against him|V is|C empty,"|V said|S Judge Ho.|S "I|V find|O him|C not guilty."=「控告他的理據是空的，」何法官說：「我判他無罪。」
A Outside the court,|S Mr Lau|V gave|O free bread|A to the reporters.=在法庭外面，劉先生派免費麵包給記者。
S The police|V are still looking|A for the real *thief*.=警方還在找真正的賊人。`,
        w: [['cleared', 24, ['判無罪', '清潔了', '捉到了'], 'A court|not guilty', '兩條線索：做的是法庭，後面又說 not guilty。'], ['disappeared', 2, ['消失了', '烤好了', '減了價'], 'stealing', 'dis（不）＋ appeared（出現）＝不見了。'], ['witness', 5, ['證人，親眼看見的人', '法官', '小偷'], 'she saw a tall man', '後面就是她看見的東西：親眼看見的人。'], ['case', 8, ['控告的理據', '行李箱', '電話套'], 'said Judge Ho', 'case 可以是「箱子」。法官說，就是案件。'], ['thief', 22, ['賊', '證人', '記者'], 'stealing 300 loaves', '麵包被人偷了，警察在找做的那個人：賊人。']],
        q: [['最後怎樣判？', '無罪', '罰錢', '坐牢', 5], ['怎樣證明不是他？', '當時在學校音樂會', '他沒有貨車', '他病了', 4], ['警察現在做什麼？', '找真正的賊人', '找回麵包', '吃麵包', 7]] },
      { k: 'news', t: '那座橋應不應該建', head: 'Bridge Vote Divides Town', pic: 'vote wave', b: `
M On Sunday,|S the people of Green Bay|V will vote|M on a new bridge.=星期日，綠灣居民會投票決定建不建新橋。
S Those *in favour*|V say|N it will cut the trip to the hospital from forty minutes to ten.=贊成的人說，去醫院會從四十分鐘變十分鐘。
S Shop owners|V also expect|O more visitors and new jobs.=店鋪老闆還預計有多一點遊客和新工作。

S *Opponents*|V argue|N that $80 million is far too much for a town of 6,000.=反對的人說，要六千人的小鎮付八千萬實在太多。
S They|V also fear|N that traffic will *pollute* the quiet bay, where rare birds live.=他們也怕車流會污染寧靜的海灣，那裏有罕見的雀鳥。

S Some people|V suggest|O a *compromise*:|O a faster ferry that costs half as much.=有些人提出折衷方案：快一點的渡輪，價錢只有一半。
- However,|S the last ferry|V would leave|M at eleven,|- and|S babies|V do not *consult*|O a timetable.=但尾班渡輪十一點開出，嬰兒出生不會看時間表。
S The mayor|V has refused|N to take sides.|S "I|V have|O one vote,|M like everyone else."=市長拒絕表態：「我和大家一樣，只有一票。」
S The result|V will be *announced*|M on Monday morning.=結果星期一早上公布。`,
        w: [['in favour', 15, ['贊成', '反對', '不知道'], 'cut the trip to the hospital', '他們只說好處，和下面的那羣人相反。'], ['Opponents', 15, ['反對的人', '店鋪老闆', '醫生'], 'far too much', '他們說壞處，和贊成的那羣相反。'], ['pollute', 24, ['污染', '美化', '走過'], 'fear that traffic|quiet bay', '兩條線索：他們「怕」，又是車子對海灣做的事。'], ['compromise', 5, ['折衷，兩邊各讓一步', '抗議', '選舉'], 'a faster ferry that costs half as much', '冒號後面就是解釋：快一點，又便宜一半。'], ['consult', 24, ['查看', '撕破', '買'], 'a timetable', '對着時間表會做什麼？查看。'], ['announced', 23, ['公布', '取消', '投票'], 'On Sunday|The result', '星期日投票，第二天對結果做什麼？公布。']],
        q: [['這篇文章支持哪邊？', '兩邊都說，沒有說支持誰', '支持建橋', '反對建橋', 7], ['反對的人最怕什麼？', '太貴和污染', '沒有工作', '醫院太遠', 3], ['渡輪方案有什麼問題？', '尾班十一點就開', '比建橋貴', '船太小', 6]] }
    ]
  ];

  /* ───── 字庫：每站 4 組 ───── */
  const words = [
    /* 19 學校 */
    [
      { n: '上課', w: ['course|O|課程|I took a cooking course.|我讀了一個烹飪課程。', 'lesson|S|一節課|The lesson starts at nine.|九點開始上課。', 'language|O|語言|She speaks a new language.|她會說一種新語言。', 'skill|C|技能|Driving is a useful skill.|開車是有用的技能。', 'knowledge|O|知識|Books give us knowledge.|書給我們知識。', 'education|S|教育|Education opens doors.|教育打開很多門。', 'university|A|大學|My son is at university.|我的兒子在讀大學。', 'degree|O|學位|He got his degree at 50.|他五十歲拿到學位。'] },
      { n: '成績', w: ['grade|O|成績，等級|She got a good grade.|她拿到好成績。', 'progress|O|進步|He is making progress.|他在進步。', 'effort|O|努力|Thank you for your effort.|多謝你這麼努力。', 'ability|O|能力|She has the ability to lead.|她有能力帶領團隊。', 'improve|V|改善，進步|I want to improve my English.|我想英文好一點。', 'fair|C|公平|The test was fair.|那個測驗很公平。', 'explain|V|解釋|Please explain this word.|請解釋這個字。', 'attention|O|專心，注意|Please pay attention.|請專心一點。'] },
      { n: '學校通告', w: ['class|S|班；一節課|My class has 30 children.|我的班有三十個小朋友。', 'join|V|參加|You can join the club.|你可以參加會議。', 'activity|C|活動|Swimming is my favourite activity.|游泳是我最喜歡的活動。', 'group|A|組|We work in a small group.|我們分小組做。', 'teacher|S|老師|The teacher knows my name.|老師記得我的名字。', 'library|A|圖書館|I read at the library.|我在圖書館看書。', 'art|O|美術，藝術|My daughter loves art.|我的女兒很喜歡美術。', 'absent|C|缺席|He was absent on Monday.|他星期一沒有上學。'] },
      { n: '升學', w: ['college|A|專上學院|She teaches at a college.|她在學院教書。', 'apply|V|申請|You can apply online.|你可以上網申請。', 'award|O|獎|He won an award.|他拿了獎。', 'chance|O|機會|Give me one more chance.|給我多一次機會。', 'future|O|將來|Think about your future.|想想你的將來。', 'field|A|範疇；田野|She works in the medical field.|她做醫療那一行。', 'graduate|V|畢業|I will graduate in June.|我六月畢業。', 'goal|C|目標；入球|My goal is to read this book.|我的目標是看完這本書。'] }
    ],
    /* 20 娛樂 */
    [
      { n: '球賽', w: ['game|S|比賽；遊戲|The game ended at ten.|那場比賽十點結束。', 'player|S|球員|The player hurt his knee.|那個球員弄傷了膝蓋。', 'fan|S|球迷；風扇|One fan cried all night.|有一個球迷哭了整晚。', 'ball|O|球|Kick the ball to me.|把球踢給我。', 'coach|S|教練；旅遊巴|The coach shouted all night.|教練叫了整晚。', 'champion|C|冠軍|She is the world champion.|她是世界冠軍。', 'crowd|S|人羣|The crowd went quiet.|人羣全靜了。', 'final|O|決賽；最後|We watched the final at home.|我們在家看決賽。'] },
      { n: '看電影', w: ['movie|O|電影|I saw a good movie.|我看了一部好戲。', 'scene|S|一幕|The last scene is sad.|最後一幕很傷感。', 'role|O|角色；作用|She plays the main role.|她做主角。', 'character|C|角色|The dog is my favourite character.|那隻狗是我最喜歡的角色。', 'stage|A|舞台|She stood on the stage.|她站在台上。', 'director|S|導演；總監|The director is only 25.|導演只有 25 歲。', 'audience|S|觀眾|The audience laughed.|觀眾全笑了。', 'funny|C|好笑|That film is really funny.|那部電影真的很好笑。'] },
      { n: '音樂', w: ['music|O|音樂|I play music when I cook.|我做飯會播音樂。', 'band|S|樂隊|The band plays every Friday.|樂隊逢星期五表演。', 'artist|C|藝術家；歌手|My uncle is an artist.|我叔叔是藝術家。', 'perform|V|表演|They perform on the street.|他們在街頭表演。', 'record|O|唱片；紀錄|He broke the world record.|他破了世界紀錄。', 'famous|C|出名|This singer is famous in Japan.|這個歌手在日本很有名。', 'talent|O|天分|She has real talent.|她真的有天分。', 'album|S|唱片專輯；相簿|Her new album is out.|她的新唱片出了。'] },
      { n: '潮流', w: ['culture|O|文化|I want to learn about the culture.|我想了解這裏的文化。', 'fashion|C|時裝，潮流|Old jackets are in fashion.|舊外套又流行起來。', 'popular|C|受歡迎|This cafe is popular.|這家咖啡店很受歡迎。', 'trend|C|趨勢|Slow food is a new trend.|慢吃是新趨勢。', 'original|C|原創；原本|The original sign is still here.|原本的招牌還在。', 'enjoy|V|享受，喜歡|I enjoy long walks.|我喜歡走很遠的路。', 'series|O|一套，系列|I finished the series in a day.|我一天看完整套劇。', 'release|V|推出；放走|They will release it in May.|他們五月推出。'] }
    ],
    /* 21 生意 */
    [
      { n: '數字', w: ['profit|O|利潤|We made a small profit.|我們賺了一點。', 'loss|O|虧損；損失|The shop made a loss.|店鋪虧了錢。', 'figure|S|數字；身形|This figure is wrong.|這個數字錯了。', 'double|V|多一倍|Sales will double this year.|今年銷量會多一倍。', 'drop|V|跌；跌倒|Prices drop in January.|一月會跌價。', 'level|S|水平；層|The water level is high.|水位很高。', 'quarter|A|四分一；一季|Sales rose in the first quarter.|第一季銷量升了。', 'trade|S|貿易|Trade between the two cities grew.|兩個城市的貿易多了。'] },
      { n: '公司', w: ['business|S|生意|Business is good this month.|這個月生意很好。', 'industry|A|行業|She works in the food industry.|她做飲食業。', 'deal|O|交易|We made a deal.|我們成交了。', 'leader|C|領袖|A good leader listens.|好的領袖懂得聆聽。', 'employ|V|請（人）|They employ sixty people.|他們請了六十個人。', 'department|A|部門|He is in the sales department.|他在銷售部。', 'success|C|成功|The new menu was a success.|新餐牌很成功。', 'project|S|計劃，項目|The project took three years.|那個項目用了三年。'] },
      { n: '談生意', w: ['supply|V|供應|They supply our coffee.|他們供應咖啡給我們。', 'demand|S|需求；要求|Demand is higher in winter.|冬天需求大一點。', 'contract|O|合約|Read the contract first.|先看清楚合約。', 'product|S|產品|Our best product is this bag.|我們最好的產品是這個袋子。', 'brand|C|牌子|It is a Japanese brand.|這是日本牌子。', 'invest|V|投資|Do not invest all your money.|不要把錢全部投資進去。', 'goods|S|貨物|The goods arrived late.|這批貨遲了到。', 'target|O|目標|We reached our target.|我們達到了目標。'] },
      { n: '經濟', w: ['economy|S|經濟|The economy is growing.|經濟在增長。', 'tax|O|稅|I pay tax every year.|我每年交稅。', 'debt|O|債|He paid off his debt.|他還清了債。', 'fund|O|基金；一筆錢|We started a school fund.|我們設立了學校基金。', 'expensive|C|貴|That hotel is expensive.|那間酒店很貴。', 'cheap|C|便宜|The noodles are cheap and good.|那裏的麵又便宜又好吃。', 'earn|V|賺|I earn more than before.|我賺的比以前多。', 'global|C|全球的|Coffee is a global business.|咖啡是全球生意。'] }
    ],
    /* 22 科學 */
    [
      { n: '研究', w: ['research|O|研究|She does research on sleep.|她研究睡覺。', 'test|O|測試；測驗|We did a test on the water.|我們測試了水。', 'discover|V|發現|What did they discover?|他們發現了什麼？', 'method|C|方法|This is a simple method.|這個方法很簡單。', 'observe|V|觀察|We observe the birds at dawn.|我們天亮時觀察小鳥。', 'measure|V|量度|Measure the table first.|先量度桌子。', 'lab|A|實驗室|She works in a lab.|她在實驗室工作。', 'experiment|S|實驗|The experiment failed twice.|那個實驗失敗了兩次。'] },
      { n: '天和地', w: ['planet|C|行星|We live on a small planet.|我們住在一個小行星。', 'earth|S|地球；泥土|The earth goes around the sun.|地球圍着太陽轉。', 'air|S|空氣|The air is clean here.|這裏空氣很乾淨。', 'star|O|星；明星|I can see one star.|我看見一顆星。', 'temperature|S|溫度|The temperature fell at night.|晚上溫度跌了。', 'surface|S|表面|The surface is smooth.|表面很滑。', 'energy|O|能量；精力|The sun gives us energy.|太陽給我們能量。', 'moon|S|月亮|The moon is bright tonight.|今晚月亮很亮。'] },
      { n: '生物', w: ['nature|O|大自然|He loves nature.|他熱愛大自然。', 'species|S|物種|This species lives in the sea.|這個物種住在海裏。', 'plant|O|植物；種|Water the plant once a week.|植物每星期澆一次水。', 'human|C|人類|To make mistakes is human.|是人都會犯錯。', 'wild|C|野生|These horses are wild.|這些馬是野生的。', 'grow|V|生長|Tomatoes grow fast in summer.|番茄夏天長得快。', 'bone|O|骨|The dog hid its bone.|狗把骨頭藏起來了。', 'cell|S|細胞|A cell is very small.|細胞很小。'] },
      { n: '環境', w: ['environment|O|環境|We must protect the environment.|我們要保護環境。', 'climate|S|氣候|The climate is changing.|氣候在改變。', 'plastic|O|塑膠|Use less plastic.|少用一點塑膠。', 'forest|A|森林|We walked in the forest.|我們在森林裏走。', 'damage|O|損壞|The storm did a lot of damage.|那場風暴造成很多損壞。', 'effect|O|影響，效果|The medicine had no effect.|這種藥沒有效。', 'cause|O|原因；引致|They found the cause of the fire.|他們找到起火原因。', 'ocean|A|海洋|Whales live in the ocean.|鯨魚住在海洋。'] }
    ],
    /* 23 歷史 */
    [
      { n: '從前', w: ['history|O|歷史|I like the history of food.|我喜歡食物的歷史。', 'past|A|過去|Things were cheaper in the past.|以前的東西便宜一點。', 'ancient|C|古代|This road is ancient.|這條路很古老。', 'king|S|國王|The king had six sons.|國王有六個兒子。', 'queen|S|女王；王后|The queen loved gardens.|女王很喜歡花園。', 'village|A|村|He was born in a village.|他在村子裏出生。', 'tradition|C|傳統|This dinner is a family tradition.|這頓飯是我們的家庭傳統。', 'period|C|時期|It was a difficult period.|那段時期很艱難。'] },
      { n: '戰爭與和平', w: ['war|S|戰爭|The war lasted six years.|那場仗打了六年。', 'peace|O|和平|Everyone wants peace.|人人都想和平。', 'army|O|軍隊|He joined the army.|他加入了軍隊。', 'soldier|S|士兵|The soldier wrote home.|那個士兵寫信回家。', 'fight|V|打鬥；爭取|They fight for clean water.|他們爭取乾淨食水。', 'defeat|V|打敗|Can they defeat the champion?|他們贏得到冠軍嗎？', 'freedom|O|自由|They wanted freedom.|他們想要自由。', 'power|O|權力；電力|The king lost his power.|國王沒有了權力。'] },
      { n: '人物', w: ['birth|O|出生|She gave birth to twins.|她生了雙胞胎。', 'childhood|O|童年|I had a happy childhood.|我童年很快樂。', 'marry|V|結婚|Will you marry me?|你願意嫁給我嗎？', 'hero|C|英雄|My dad is my hero.|爸爸是我的英雄。', 'generation|S|一代人|The next generation will decide.|下一代會決定。', 'death|M|死亡|After his death, she moved away.|他死了之後，她搬走了。', 'dream|O|夢；夢想|I had a strange dream.|我做了一個怪夢。', 'inspire|V|啟發，鼓舞|Good teachers inspire us.|好老師啟發我們。'] },
      { n: '古蹟', w: ['museum|A|博物館|Meet me at the museum.|在博物館等我。', 'castle|O|城堡|We climbed up to the castle.|我們走上城堡。', 'tower|S|塔|The tower is 90 metres high.|那座塔高九十米。', 'stone|C|石頭|The steps are made of stone.|樓梯是石造的。', 'wooden|C|木造的|I bought a wooden spoon.|我買了一隻木湯匙。', 'destroy|V|毀滅|Fire can destroy a house.|火可以燒掉整間房子。', 'valuable|C|好值錢|This old coin is valuable.|這枚舊硬幣很值錢。', 'statue|S|雕像|The statue has no arms.|那個雕像沒有手。'] }
    ],
    /* 24 公民 */
    [
      { n: '政府', w: ['government|S|政府|The government built new homes.|政府蓋了新屋。', 'council|S|議會|The council meets on Tuesdays.|議會逢星期二開會。', 'public|C|公共；公開|This is a public park.|這是一個公共公園。', 'official|C|官方；官員|Here is the official answer.|這是官方答案。', 'policy|S|政策|The new policy starts today.|新政策今天開始。', 'citizen|C|公民|She became a citizen last year.|她去年成為公民。', 'community|O|社區|He helps the community.|他幫助社區。', 'local|C|本地的|Buy local vegetables.|買本地菜。'] },
      { n: '法律', w: ['law|S|法律|The law is clear.|法律很清楚。', 'legal|C|合法；法律上|Is it legal to park here?|在這裏停車合法嗎？', 'court|A|法庭；球場|He must go to court.|他要上法庭。', 'crime|C|罪行|Stealing is a crime.|偷東西是犯法的。', 'judge|S|法官；判斷|The judge asked one question.|法官問了一條問題。', 'police|S|警察|The police arrived in minutes.|警察幾分鐘就到。', 'prison|A|監獄|He spent two years in prison.|他坐了兩年牢。', 'guilty|C|有罪；內疚|I feel guilty about it.|我覺得很內疚。'] },
      { n: '投票', w: ['vote|V|投票|I vote every time.|我每次都投票。', 'election|S|選舉|The election is in March.|選舉在三月。', 'candidate|S|候選人|Each candidate has two minutes.|每個候選人有兩分鐘。', 'majority|S|大多數|The majority said no.|大多數人說不要。', 'debate|O|辯論|We watched the debate on TV.|我們在電視看辯論。', 'elect|V|選出|They will elect a new leader.|他們會選新領袖。', 'issue|C|問題，議題|Housing is a big issue.|住屋是大問題。', 'equal|C|平等；相等|All votes are equal.|每一票都平等。'] },
      { n: '權利', w: ['society|S|社會|Society is changing fast.|社會變得很快。', 'duty|C|責任|It is my duty to help.|幫忙是我的責任。', 'charity|I|慈善機構|I gave the coat to charity.|我把外套捐了給慈善機構。', 'justice|O|公義|The family wants justice.|這家人想要公義。', 'respect|O|尊重|Show some respect.|尊重別人一點。', 'complaint|O|投訴|I wrote a complaint.|我寫了投訴信。', 'volunteer|S|義工|A volunteer showed us the way.|有一個義工帶我們走。', 'access|O|使用權；進得去|Everyone has access to the library.|人人都可以用圖書館。'] }
    ]
  ];

  /* ───── 文章骨架：第 19–24 站，每站兩課，每課 3 段 ───── */
  const maps = [
    /* 19 大意樹 */
    { k: 'tree', n: '大意樹', idea: '一段文字只有一個大意，其他句子全是支持它的細節。找到大意，就算有幾個字不懂，也知道整段說什麼。',
      sig: [['For example', '例如：細節來了'], ['also', '還有一個細節'], ['In short', '總之：大意來了']],
      l: [
        { n: '大意在開頭', s: [
          { t: '圖書館', b: `
Our library is much more than books.=我們的圖書館不只有書。
*For example*, children play games there on Saturdays.=例如星期六有小孩玩遊戲。
Old people *also* learn to use their phones.=老人家還學用電話。
In summer, it is the coolest place in town.=夏天它是全鎮最涼的地方。`,
            c: [['圖書館不只有書', 'm'], ['小孩來玩遊戲', 'd'], ['老人家學用電話', 'd'], ['夏天夠涼快', 'd']],
            q: ['哪個字告訴你，例子來了？', 'For example', 'In summer', 'much more'] },
          { t: '新美術老師', b: `
Everyone likes the new art teacher.=人人都喜歡新來的美術老師。
She knows every child's name.=她記得每個小孩的名字。
She laughs at her own mistakes.=她會笑自己做錯的事。
She *even* brings cake on Fridays.=星期五她還會帶蛋糕。`,
            c: [['人人喜歡新老師', 'm'], ['記得每個名', 'd'], ['懂得笑自己', 'd'], ['星期五帶蛋糕', 'd']],
            q: ['哪個字即是「還有」？', 'even', 'every', 'own'] },
          { t: '學語言', b: `
Learning a language is like climbing stairs.=學語言好像走樓梯。
*First*, you learn single words.=首先，你逐個字學。
*Then* you put them into sentences.=接着拼成整句。
*Finally*, you tell a joke and people laugh.=最後你說一個笑話，別人會笑。`,
            c: [['學語言像走樓梯', 'm'], ['先學一個個字', 'd'], ['拼成整句', 'd'], ['說笑話有人笑', 'd']],
            q: ['哪個字告訴你，到最後一步？', 'Finally', 'Then', 'First'] }
        ] },
        { n: '大意在結尾', s: [
          { t: 'Tom 在課室', b: `
Tom looks out of the window all morning.=Tom 整個早上望着窗外。
He draws cars on his books.=他在書上面畫車。
He forgets his homework every week.=他每個星期都忘記做功課。
*In short*, Tom is not paying attention.=總之，Tom 沒有專心。`,
            c: [['Tom 沒有專心', 'm'], ['整個早上看窗外', 'd'], ['在書上面畫車', 'd'], ['忘記做功課', 'd']],
            q: ['哪個字告訴你，要總結了？', 'In short', 'every week', 'all morning'] },
          { t: '夜校學生', b: `
People think evening classes are for the young.=人們以為夜校是給年輕人讀的。
*But* today, most of the students are over fifty.=但是今天大部分學生都過了五十歲。
*Some* want a better job.=有些想找一份好一點的工作。
*Others* want to make friends.=有些想認識朋友。
A few want to help their children.=有幾個想幫助子女。`,
            c: [['夜校多數是大人', 'm'], ['想找好一點的工作', 'd'], ['想認識朋友', 'd'], ['想幫助子女', 'd']],
            q: ['大意藏在哪個字後面？', 'But', 'Others', 'Some'] },
          { t: '校服', b: `
School uniforms save money.=校服省錢。
They save time in the morning.=早上又省時間。
*Also*, nobody can see who is rich.=還有，沒有人看得出誰有錢。
*That is why* our school will keep them.=所以我們學校會保留校服。`,
            c: [['學校會保留校服', 'm'], ['省錢', 'd'], ['早上省時間', 'd'], ['看不出誰有錢', 'd']],
            q: ['大意藏在哪個字後面？', 'That is why', 'Also', 'in the morning'] }
        ] }
      ] },
    /* 20 兩邊比 */
    { k: 'vs', n: '兩邊比', idea: '說兩樣東西的文章，在心裏畫一條線分開兩邊。看見轉彎字，就從左邊跳去右邊。',
      sig: [['On the other hand', '另一邊'], ['Unlike', '不像'], ['while', '一個這樣，另一個就這樣']],
      l: [
        { n: '說完一邊再說一邊', s: [
          { t: '去哪裏看電影', h: ['戲院', '家'], b: `
At the cinema, the screen is huge and the sound is wonderful.=戲院銀幕很大，聲音很棒。
*On the other hand*, a film at home is cheap.=另一方面，在家看很便宜。
You can even wear your pyjamas.=你還可以穿着睡衣。`,
            c: [['銀幕很大', 'a'], ['聲音很棒', 'a'], ['很便宜', 'b'], ['可以穿睡衣', 'b']],
            q: ['哪個字帶你跳去另一邊？', 'On the other hand', 'At the cinema', 'even'] },
          { t: '兩種球', h: ['足球', '網球'], b: `
Football needs twenty-two players, and a match lasts ninety minutes.=足球要二十二個人，一場九十分鐘。
*Unlike* football, tennis needs only two people.=網球不像足球，兩個人就可以。
*But* one match can go on for five hours.=但一場可以打五個小時。`,
            c: [['要二十二個人', 'a'], ['一場九十分鐘', 'a'], ['兩個人就可以', 'b'], ['可以打五個小時', 'b']],
            q: ['哪個字告訴你，兩樣東西不同？', 'Unlike', 'only', 'and'] },
          { t: '兩兄弟', h: ['大哥', '弟弟'], b: `
My big brother is quiet, and he reads all day.=我大哥很安靜，經常看書。
My little brother, *however*, never stops talking.=不過我弟弟說個不停。
He says books are for sleeping on.=他說書是用來睡覺的。`,
            c: [['很安靜', 'a'], ['經常看書', 'a'], ['說個不停', 'b'], ['拿書來睡覺', 'b']],
            q: ['哪個字告訴你，要轉彎了？', 'however', 'never', 'all day'] }
        ] },
        { n: '一句跳一邊', s: [
          { t: '同一首歌', h: ['舊版', '新版'], b: `
The old song is slow, *while* the new one is fast.=舊歌很慢，新的那首就很快。
The old one has only a piano.=舊的那首只有鋼琴。
The new one has a whole band.=新的那首有整隊樂隊。`,
            c: [['慢', 'a'], ['只有一部鋼琴', 'a'], ['快', 'b'], ['有整隊樂隊', 'b']],
            q: ['哪個字把兩邊放在同一句比較？', 'while', 'only', 'whole'] },
          { t: '書好看一點', h: ['書', '電影'], b: `
The book takes ten hours, *but* the film takes two.=書要看十個小時，電影兩個小時。
In the book, the dog lives.=在書裏，那隻狗沒有死。
In the film, *by contrast*, everyone cries for the dog.=電影就相反，人人都為那隻狗哭。`,
            c: [['要十個小時', 'a'], ['那隻狗沒有死', 'a'], ['兩個小時看完', 'b'], ['為那隻狗哭', 'b']],
            q: ['哪個字即是「相反」？', 'by contrast', 'In the book', 'everyone'] },
          { t: '聽歌', h: ['現場', '錄音'], b: `
*Instead of* a record, try a live show.=不要只聽唱片，試試去現場。
A record is perfect every time.=唱片每次都完美。
A live show has mistakes and surprises.=現場會有錯，也有驚喜。
You can play a record again, *but* a live show happens once.=唱片可以再播，現場只有一次。`,
            c: [['有錯又有驚喜', 'a'], ['只有一次', 'a'], ['每次都完美', 'b'], ['可以再播', 'b']],
            q: ['哪個字告訴你，他想你選另一樣？', 'Instead of', 'every time', 'again'] }
        ] }
      ] },
    /* 21 問題 → 方法 → 結果 */
    { k: 'fix', n: '三格漫畫', idea: '生意文章好像三格漫畫：有一個問題、試了方法、最後怎樣。找齊三格，整篇就明白。',
      sig: [['The problem', '第一格：問題'], ['To solve this', '第二格：方法'], ['As a result', '第三格：結果']],
      l: [
        { n: '順着次序來', s: [
          { t: '雪糕店過冬', b: `
An ice cream shop *was in trouble*: nobody came in winter.=有一家雪糕店有麻煩：冬天沒有人來。
The owner *decided to* sell hot soup.=老闆決定賣熱湯。
*As a result*, people now wait outside in the snow.=結果現在下雪也有人在外面等。`,
            c: [['冬天沒有客人', '1'], ['賣熱湯', '2'], ['下雪也有人排隊', '3'], ['減價賣雪糕', 'x']],
            q: ['哪個字告訴你，結果來了？', 'As a result', 'decided to', 'was in trouble'] },
          { t: '隊伍太長', b: `
Office workers hated the long line at Blue Door Cafe.=回辦公室的人很討厭藍門咖啡的隊伍這麼長。
*To solve this*, the cafe let them order by phone.=為了解決，咖啡店讓他們用電話下單。
*Within a month*, the line was gone.=一個月內，隊伍沒有了。`,
            c: [['隊伍太長', '1'], ['用電話下單', '2'], ['沒有人要排隊', '3'], ['請多三個人', 'x']],
            q: ['哪個字告訴你，方法來了？', 'To solve this', 'Within a month', 'the long line'] },
          { t: '鞋子全退回來', b: `
*The problem* was size: half the shoes we sold online came back.=問題是尺碼：網上賣的鞋子有一半退回來。
*So* we sent every customer a free paper ruler.=所以我們送一把紙尺給每個客人。
*Since then*, very few shoes have come back.=之後很少鞋子退回來。`,
            c: [['一半鞋子退回來', '1'], ['送紙尺給客人', '2'], ['很少人退鞋子', '3'], ['不再在網上賣', 'x']],
            q: ['哪個字告訴你，用了方法之後怎樣？', 'Since then', 'So', 'The problem'] }
        ] },
        { n: '先說結果', s: [
          { t: '火車迷酒店', b: `
The Station Hotel is full every night.=車站酒店每晚爆滿。
*Last year*, half its rooms were empty because of the noisy trains.=去年因為火車吵，一半房間空着。
*Then* the manager called it The Train Lovers' Hotel.=然後經理把它改名做「火車迷酒店」。`,
            c: [['火車吵，房間空', '1'], ['改名吸引火車迷', '2'], ['每晚爆滿', '3'], ['搬去別處', 'x']],
            q: ['哪個字帶你回頭看問題？', 'Last year', 'Then', 'every night'] },
          { t: '醜樣紅蘿蔔', b: `
*Today*, nothing is wasted on Mr Lam's farm.=今天林先生的農場什麼也不浪費。
*Before*, he threw away carrots that were too ugly for the shops.=以前紅蘿蔔太醜，店鋪不要，他要扔掉。
*His answer* was to cut them up and sell them to schools.=他的方法是切小塊，賣給學校。`,
            c: [['太醜，沒有人要', '1'], ['切小塊賣給學校', '2'], ['什麼也不浪費', '3'], ['改種另一樣東西', 'x']],
            q: ['哪個字帶你回頭看問題？', 'Before', 'Today', 'His answer'] },
          { t: '自己選上班時間', b: `
Only two people have left the factory this year.=今年只有兩個人離開工廠。
*A year ago*, fifty workers left because they never saw their children.=一年前有五十個工人離開，因為經常見不到子女。
The boss *tried something new*: workers choose their own hours.=老闆試了新方法：工人自己選上班時間。`,
            c: [['五十個工人離開了', '1'], ['自己選上班時間', '2'], ['只有兩個人離開', '3'], ['加了薪金', 'x']],
            q: ['哪個字告訴你，方法來了？', 'tried something new', 'A year ago', 'this year'] }
        ] }
      ] },
    /* 22 因果鏈 */
    { k: 'why', n: '骨牌', idea: '科學文章好像一排骨牌：第一隻跌，推倒下一隻。逐隻排好，就知道為什麼會這樣。',
      sig: [['so', '所以：推去下一張'], ['which makes', '令'], ['That is why', '就是這樣才會']],
      l: [
        { n: '一張推一張', s: [
          { t: '樹葉為什麼變黃', b: `
In autumn, the days get shorter.=秋天白天變短了。
*As a result*, trees stop making green.=結果樹木不再造綠色。
The green slowly goes away.=綠色慢慢褪去。
*That is why* we can see the yellow underneath.=就是這樣，我們才看見底下的黃色。`,
            c: [['白天變短了', '1'], ['樹木不再造綠色', '2'], ['綠色褪去', '3'], ['看見底下的黃色', '4']],
            q: ['哪個字即是「就是這樣才會」？', 'That is why', 'In autumn', 'slowly'] },
          { t: '雷聲怎樣來', b: `
Lightning is hotter than the surface of the sun.=閃電比太陽表面熱。
It heats the air around it in a second.=它一秒就令四周空氣變熱。
Hot air suddenly gets bigger, *which makes* a loud wave of sound.=熱空氣突然膨脹，造成很大的聲波。
*So* we hear thunder.=所以我們聽到雷聲。`,
            c: [['閃電很熱', '1'], ['四周空氣變熱', '2'], ['空氣突然脹大', '3'], ['聽到雷聲', '4']],
            q: ['哪個字即是「令」？', 'which makes', 'hotter than', 'in a second'] },
          { t: '越睡越差', b: `
You go to bed late, *so* you are tired the next day.=你晚睡，所以第二天很累。
Being tired *makes* you drink more coffee.=累令你多喝了咖啡。
The coffee keeps you awake.=咖啡令你睡不着。
And you go to bed late again!=於是你又晚睡！`,
            c: [['晚睡', '1'], ['第二天很累', '2'], ['多喝了咖啡', '3'], ['睡不着', '4']],
            q: ['哪個字即是「令」？', 'makes', 'late', 'more'] }
        ] },
        { n: '先說結果', s: [
          { t: '海水升高', b: `
The sea is getting higher. *The reason is* heat.=海水越來越高，原因是熱。
Burning oil fills the air with gas.=燒油令空氣多了很多廢氣。
The gas keeps the heat in.=那些氣體把熱力困住。
*Then* the ice on land melts and runs into the sea.=接着陸地的冰融化，流入大海。`,
            c: [['燒油排出很多氣體', '1'], ['氣體困住熱力', '2'], ['陸地的冰融化', '3'], ['海水升高', '4']],
            q: ['哪個字告訴你，原因來了？', 'The reason is', 'Then', 'getting higher'] },
          { t: '蟲子又回來', b: `
Why did the insects come back?=為什麼蟲子會回來？
A farmer killed them all with poison.=有一個農夫用毒藥殺光牠們。
The birds had nothing to eat, *so* they left.=小鳥沒有東西吃，所以走了。
*Without* birds, new insects soon filled the field.=沒有了小鳥，新的蟲子很快就佔滿了田。`,
            c: [['農夫下毒殺蟲', '1'], ['小鳥沒有東西吃', '2'], ['小鳥全走了', '3'], ['蟲子又回來', '4']],
            q: ['哪個字即是「因為沒有了」？', 'Without', 'soon', 'all'] },
          { t: '高山跑手', b: `
Why do runners from the mountains win?=為什麼高山來的跑手會贏？
High up, there is less oxygen in the air.=高處的空氣氧氣少一點。
*Because of this*, their bodies make more red blood.=因此，他們的身體造多了紅血球。
More red blood carries more oxygen.=紅血球多了，帶到的氧氣就多了。
*Therefore*, they do not get tired quickly.=所以他們沒有那麼快累。`,
            c: [['高山氧氣少', '1'], ['身體造多了紅血球', '2'], ['血帶到多一點氧氣', '3'], ['沒有那麼快累', '4']],
            q: ['哪個字即是「所以」？', 'Therefore', 'Why', 'less'] }
        ] }
      ] },
    /* 23 時間線 */
    { k: 'time', n: '時間線', idea: '歷史文章經常跳來跳去。不要跟句子的次序，要跟年份和時間字，自己排回一條線。',
      sig: [['Before that', '再早一點'], ['had been', '在那之前已經'], ['By the time', '到那時，已經']],
      l: [
        { n: '回頭說', s: [
          { t: '星星戲院', b: `
The Star Cinema closed in 1998.=星星戲院 1998 年關了門。
It opened in 1955 with one small screen.=它 1955 年開張，只有一個小銀幕。
*Before that*, the building was a rice store.=再早一點，那座樓是米倉。
*Today* it is a bookshop.=今天是一家書店。`,
            c: [['是一個米倉', '1'], ['開戲院', '2'], ['戲院關門', '3'], ['變了書店', '4']],
            q: ['哪個字帶你回去更早的時候？', 'Before that', 'Today', 'small'] },
          { t: '婆婆的婚禮', b: `
Grandma married Grandpa in 1970.=婆婆 1970 年和公公結婚。
That was *after* five years of letters.=之前他們通了五年信。
They *had met* only once, on a ferry.=他們只在渡輪上見過一次。
*Later*, they opened a noodle shop together.=後來他們一起開了一家麵店。`,
            c: [['在渡輪見過一次', '1'], ['通了五年信', '2'], ['結婚', '3'], ['開麵店', '4']],
            q: ['哪個字告訴你，這件事在結婚之後？', 'Later', 'after', 'only once'] },
          { t: '那座橋回來了', b: `
The new bridge opened last week.=新橋上星期通車。
The old one *had been* there for ninety years.=舊橋在這裏九十年。
*Then* a flood washed it away.=然後一場水災沖走了它。
*For three months*, people crossed by boat.=有三個月，大家要坐船過河。`,
            c: [['舊橋用了九十年', '1'], ['大水沖走橋', '2'], ['坐船過河', '3'], ['新橋通車', '4']],
            q: ['哪個字告訴你，在那之前早就已經這樣？', 'had been', 'Then', 'last week'] }
        ] },
        { n: '跳來跳去', s: [
          { t: '國王回家', b: `
*By the time* the king came home, his brother had taken the crown.=國王回到家的時候，弟弟已經拿了王冠。
The king had been at war for ten years.=國王出去打了十年仗。
He did not get angry.=他沒有生氣。
*Soon* he opened a small bakery.=很快他開了一家小麵包店。`,
            c: [['國王出去打仗', '1'], ['弟弟拿了王冠', '2'], ['國王回家', '3'], ['開麵包店', '4']],
            q: ['哪個字即是「到那時，已經…」？', 'By the time', 'Soon', 'for ten years'] },
          { t: '救命的發霉碟子', b: `
Penicillin saved thousands of soldiers in the 1940s.=1940 年代，盤尼西林救了成千上萬士兵。
A scientist had found it by accident in 1928.=1928 年有一個科學家無意中發現它。
It was *not until* the war that factories learned to make enough.=到了打仗，工廠才學會大量生產。
Doctors *still* use it today.=今天醫生還在用。`,
            c: [['無意中發現', '1'], ['工廠學會大量生產', '2'], ['救了很多士兵', '3'], ['今天還在用', '4']],
            q: ['哪個字即是「到那時才…」？', 'not until', 'still', 'by accident'] },
          { t: '三代麵店', b: `
My cousin runs the noodle shop *now*.=現在是我表哥打理麵店。
His mother bought it in 1980.=他媽媽 1980 年買的。
*Twenty years earlier*, a fire took everything they had.=再早二十年，一場火燒掉了所有東西。
*At first*, his grandfather sold noodles from a cart.=最初，他爺爺推車賣麵。`,
            c: [['爺爺推車賣麵', '1'], ['火燒掉了所有東西', '2'], ['媽媽買了店鋪', '3'], ['表哥打理', '4']],
            q: ['哪個字告訴你，是最開始？', 'At first', 'now', 'Twenty years earlier'] }
        ] }
      ] },
    /* 24 講法同證據 */
    { k: 'case', n: '說法和證據', idea: '有人想你相信一樣東西，就問三句：他說什麼？有什麼證據？所以怎樣？證據不夠，就不用相信。',
      sig: [['In my view', '他的說法'], ['Studies show', '證據來了'], ['Therefore', '結論來了']],
      l: [
        { n: '有證有據', s: [
          { t: '綠燈太短', b: `
*I believe* the green light on King Street is too short.=我認為國王街的綠燈太短。
An old man needs nine seconds, but the light lasts seven.=老伯過馬路要九秒，那盞燈只有七秒。
Last year, four people were hurt there.=去年有四個人在那裏受傷。
*Therefore*, the city should change it.=所以市政府應該改它。`,
            c: [['綠燈太短', 'c'], ['過路要九秒，燈只七秒', 'e'], ['去年四個人受傷', 'e'], ['市政府應該改', 'z']],
            q: ['哪個字告訴你，結論來了？', 'Therefore', 'I believe', 'Last year'] },
          { t: '學生免費坐車', b: `
*In my view*, free buses for students are a good idea.=我認為學生免費坐巴士是好主意。
In one town, free buses took a thousand cars off the road.=有一個鎮試過，路上少了一千輛車。
More students *also* joined clubs after school.=放學參加活動的學生也多了。
*So* let us try it for a year.=所以我們試一年吧。`,
            c: [['學生免費坐車是好事', 'c'], ['少了一千輛車', 'e'], ['多了人參加活動', 'e'], ['試行一年', 'z']],
            q: ['哪個字告訴你，這句是他的意見？', 'In my view', 'also', 'So'] },
          { t: '半夜關招牌', b: `
*Some say* bright shop signs are bad for us.=有人說太亮的招牌對我們不好。
*Studies show* that people near them sleep less.=研究顯示住在附近的人睡少了。
They *also* waste a lot of power.=又浪費很多電。
*In conclusion*, turn them off at midnight.=結論：半夜把它關掉。`,
            c: [['招牌太亮對人不好', 'c'], ['附近的人睡少了', 'e'], ['浪費很多電', 'e'], ['半夜要關', 'z']],
            q: ['哪個字告訴你，證據來了？', 'Studies show', 'Some say', 'In conclusion'] }
        ] },
        { n: '可不可信', s: [
          { t: '公園讓不讓狗進去', b: `
Hill Park *should* open its gate to dogs.=山頂公園應該開放給狗進去。
*My point is* that dogs make neighbours friendly.=我想說的是，狗令鄰居更友善。
Dog owners talk to more people on every walk.=狗主每次散步都和更多人聊天。
*In fact*, Lake Park let dogs in, and visitors doubled.=事實上湖公園讓狗進去，遊人多了一倍。`,
            c: [['狗令鄰居友善', 'c'], ['狗主和更多人聊天', 'e'], ['湖公園遊人多一倍', 'e'], ['山頂公園應該讓狗進去', 'z']],
            q: ['哪個字告訴你，這句是他的說法？', 'My point is', 'In fact', 'every walk'] },
          { t: '聰明茶', b: `
The seller *claims* that Smart Tea makes children clever.=賣茶的人聲稱「聰明茶」令小孩聰明。
His own son drinks it and got an A.=他的兒子喝了，拿到 A。
He *also* has a photo of a doctor.=他還有一張醫生的照片。
*However*, this proves nothing. Keep your money.=不過這些證明不了什麼。省下錢吧。`,
            c: [['喝茶會聰明', 'c'], ['他的兒子拿到 A', 'e'], ['有一張醫生的照片', 'e'], ['證據不夠，不要買', 'z']],
            q: ['哪個字告訴你，只是他自己說？', 'claims', 'proves', 'also'] },
          { t: '誰打破了窗', b: `
The shop owner *says* that Mr Au broke the window.=店主說區先生打破了窗。
*But* it broke at four, and Mr Au was at work until six.=但窗四點破了，區先生上班到六點。
A camera *shows* a ball flying over from the school.=鏡頭拍到有一個球從學校飛過來。
The judge *concluded* that he did not do it.=法官得出結論：不是他做。`,
            c: [['區先生打破了窗', 'c'], ['那時他在上班', 'e'], ['有一個球從學校飛來', 'e'], ['不是他做的', 'z']],
            q: ['哪個字告訴你，這句是結論？', 'concluded', 'says', 'shows'] }
        ] }
      ] }
  ];

  R.stations.push(...stations);R.tricks.push(...tricks);R.texts.push(...texts);R.words.push(...words);
  R.maps = {};maps.forEach((m, i) => R.maps[19 + i] = m);
})(window.ENG_ROUTE);
