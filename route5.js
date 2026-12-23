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
    { n: '羣組', can: '幾個人一起聊天、email 來來回回，都跟得上最後怎樣決定。', st: [29], art: 's25',
      more: ['誰答應了做什麼', '短短一句答覆是什麼意思', '湊錢、改期、取消怎樣說'] },
    { n: '求職', can: '請人廣告、履歷、聘書看得懂，面試答得好。', st: [30], art: 's26',
      more: ['哪樣是必須、哪樣是加分', '怎樣客氣地問問題', '聘書裏的薪金、試用期、假期'] },
    { n: '申請', can: '表格、保險、會籍條款，哪裏有陷阱一眼看見。', st: [31], art: 's27',
      more: ['每一格填什麼', '什麼賠償、什麼不賠償', '兩個「不」放在一起是什麼意思'] },
    { n: '地球', can: '天災警告、環保、動物長文，讀到最後也不會迷路。', st: [32], art: 's28',
      more: ['水浸警告叫你做什麼', '長句裏哪部分可以跳過', '兩百多字的文章找到重點'] },
    { n: '科技', can: 'AI、私隱、討論區，看得出誰讚誰彈、可不可信。', st: [33], art: 's29',
      more: ['用家評語是真心還是廣告', '資料外洩通知要做什麼', '分得出人聲和機器聲的騙案'] },
    { n: '名作', can: '故事、詩、演講都讀得懂，讀得出感情。', st: [34], art: 's30',
      more: ['寓言、短篇故事', '演講怎樣打動人', '同一件事，兩個人兩種說法'] }
  ];

  /* ───── 估字第 25–30 招 ───── */
  const tricks = [
    { n: '小字指路', idea: 'up、down、out、off 這些小字好像箭嘴：up 向上／做到底，down 向下／減少，out 向外／沒有了，off 離開／停。看箭嘴指向哪邊，整組就猜到。',
      ex: ['The noise *died down*, and the baby slept.', 'down 向下：吵聲變小，嬰兒才睡得着。', 'the baby slept'],
      l: [
        { n: 'up 和 down', s: [
          ['Prices *shot up* from $10 to $18 in a week.', '一個星期，價錢由 $10 急升到 $18。', ['急升', '急跌', '沒有變'], 'from $10 to $18', 'up 向上，數字又大了：急升。'],
          ['Please *drink up*. The cafe is closing now.', '請喝光它，cafe 要關門了。', ['喝光', '再叫一杯', '慢慢喝'], 'The cafe is closing', 'up 有「做到底」的意思：喝光。'],
          ['We *cut down* on sweets, so I lost two kilos.', '我們少吃了糖，所以我輕了兩公斤。', ['減少了', '多吃了', '切開了'], 'I lost two kilos', 'down 向下：少吃了，人就輕了。'],
          ['The old factory was *torn down* to make room for a park.', '舊工廠拆了，騰出地方建公園。', ['拆了', '建高了', '租了出去'], 'to make room for a park', 'down 向下：整座倒下來，即是拆。'],
          ['*Speak up*! Nobody at the back can hear you.', '大聲一點！後面沒有人聽到你說什麼。', ['大聲一點', '站起來', '安靜'], 'can hear you', 'up 向上：把聲音推高，即是大聲一點。'],
          ['The wind *calmed down*, and the boats went out again.', '風變小了，那些船又出海了。', ['靜下來', '變大了', '轉了方向'], 'the boats went out again', 'down 向下：風力降下來。']
        ] },
        { n: 'out、off、over、on', s: [
          ['The candle *went out*, and the room was dark.', '蠟燭熄了，房間全黑了。', ['熄了', '亮了', '外出了'], 'the room was dark', 'out ＝沒有了：火沒有了，即是熄。'],
          ['We *called off* the picnic because of the storm.', '因為有風暴，我們取消了野餐。', ['取消了', '打了電話', '開始了'], 'because of the storm', 'off ＝停、離開：整件事取消。'],
          ['The pain slowly *wore off*, and I could walk again.', '痛楚慢慢沒有了，我又可以走路。', ['慢慢沒有了', '越來越痛', '穿上身'], 'I could walk again', 'off ＝離開：痛楚慢慢走了。'],
          ['Could you *hand out* these papers to the class?', '可以把這些紙派給全班嗎？', ['派', '收回', '扔掉'], 'to the class', 'out 向外：一張張給出去，即是派。'],
          ['*Think it over* and tell me tomorrow.', '慢慢想清楚，明天才答我。', ['想清楚', '不要再想', '想完就走'], 'tell me tomorrow', 'over ＝從頭到尾一次：想清楚。'],
          ['The meeting *dragged on* until nine at night.', '會議一直拖到晚上九點。', ['拖了很久', '很快完結', '取消了'], 'until nine at night', 'on ＝繼續：一直拖下去。']
        ] }
      ] },
    { n: '字有朋友', idea: '英文字有固定的朋友，經常一起出現。懂得後面那個，就猜到前面那個在做什麼。',
      ex: ['He *committed* three crimes last year.', '後面是 crimes（罪案）。和罪案做朋友的動詞，就是「犯」。', 'three crimes'],
      l: [
        { n: '對一樣東西做什麼', s: [
          ['The company will *conduct* interviews next Monday.', '公司下星期一會進行面試。', ['進行', '忘記', '唱'], 'interviews', '公司對「面試」做什麼？舉行、進行。'],
          ['Are you ready to *place* an order, sir?', '先生，準備好下單了嗎？', ['下（單）', '吃', '找地方'], 'an order', 'order（訂單）的朋友：place ＝下單。'],
          ['She *smashed* the world record by two seconds.', '她快了兩秒，打破了世界紀錄。', ['打破', '抄下', '買了'], 'the world record', '和 record（紀錄）做朋友：打破。'],
          ['He *cast* his vote at nine and went to work.', '他九點投了票就上班。', ['投了（票）', '撿到', '賣了'], 'his vote', '和 vote（票）做朋友：投。'],
          ['They hope to *launch* the new phone in May.', '他們希望五月推出新電話。', ['推出', '弄壞', '借'], 'the new phone in May', '公司對新產品做的事：推出。'],
          ['The city must *tackle* the problem of noise.', '那個城市一定要處理噪音問題。', ['處理', '製造', '拍照'], 'the problem', '和 problem 做朋友：處理、解決。']
        ] },
        { n: '怎樣的東西', s: [
          ['After *torrential* rain, the streets were under water.', '下了傾盆大雨，每條街都淹水了。', ['很大的（雨）', '很小的（雨）', '暖的'], 'rain|under water', '和雨做朋友，街道又淹水了：雨很大。'],
          ['He is a *heavy* smoker: forty cigarettes a day.', '他吸煙很厲害，一天四十支。', ['很會吃', '很胖', '很累'], 'smoker|forty cigarettes a day', '和 smoker 一起，heavy 不是重，是吸得很多。'],
          ['I need a cup of *strong* coffee to wake up.', '我要一杯濃咖啡才醒得來。', ['濃', '大力', '冷'], 'coffee', '和咖啡做朋友，strong 是濃。'],
          ['She has a *firm* handshake and a big smile.', '她握手很有力，笑得很開心。', ['有力', '很冷', '很晚'], 'handshake', '和「握手」做朋友：有力。'],
          ['After a *bitter* argument, they did not speak for years.', '大吵一場之後，他們很多年沒有說話。', ['好激烈', '很甜', '很短'], 'argument|did not speak for years', '吵完很多年不說話：吵得很激烈。'],
          ['This is a *golden* opportunity. Do not miss it!', '這是黃金機會，不要錯過！', ['非常好', '很舊', '很重'], 'opportunity|Do not miss it', '和「機會」做朋友：難得的好機會。']
        ] }
      ] },
    { n: '負負得正', idea: '一句有兩個「不」，就變回「要」。not unusual ＝挺常見；not … unless ＝一定要有才可以。條款最喜歡這樣寫，慢慢拆開就不會看反。',
      ex: ['Power cuts are *not uncommon* here, so keep a torch.', 'not ＋ un（不）＋ common（常見）＝挺常見，所以要準備電筒。', 'keep a torch'],
      l: [
        { n: 'not 撞 un', s: [
          ['It is *not unusual* to wait two hours, so bring a book.', '等兩個小時也挺常見，所以帶一本書吧。', ['幾常見', '很少有', '很舒服'], 'bring a book', 'not ＋ un（不）＋ usual（平常）＝平常事。'],
          ['The question was *not unfair*. We had learned it in class.', '那條題目也算公平，我們課堂上學過。', ['公平', '不公平', '太難'], 'We had learned it', '兩個「不」互相抵消：公平。'],
          ['He *never fails* to call his mother on Sunday.', '他逢星期日一定會打電話給媽媽。', ['每次都做到', '從來不做', '偶爾才做'], 'on Sunday', 'never（從不）＋ fail（做不到）＝每次都做到。'],
          ['It is *not impossible* to finish today, but we must start now.', '今天可以做完，但要立刻開始。', ['做得到', '做不到', '很容易'], 'we must start now', 'not ＋ im（不）＋ possible ＝做得到，不過要快。'],
          ['There is *no doubt* that she is the best player.', '她肯定是最厲害的球員。', ['肯定', '有懷疑', '沒有人知道'], 'the best player', 'no ＋ doubt（懷疑）＝沒有懷疑，即是肯定。'],
          ['You *cannot miss* the hotel. It is the only red building.', '你一定會看見酒店，只有它是紅色的。', ['一定看見', '一定找不到', '不准去'], 'the only red building', 'cannot ＋ miss（看漏）＝不可能看漏。']
        ] },
        { n: '有條件才可以', s: [
          ['We do *not pay unless* you show a receipt.', '沒有收據，我們不會賠。', ['有收據才賠', '沒有收據也賠', '怎樣也不賠'], 'show a receipt', 'not … unless ＝一定要有那樣東西才可以。'],
          ['Do *not sign until* you have read every page.', '讀完每一頁才好簽名。', ['讀完才簽', '簽了才讀', '不准簽'], 'read every page', 'not … until ＝等做完那件事才做。'],
          ['You may *not enter without* a staff card.', '沒有職員證不可以進去。', ['有證才可以進', '誰都可以進', '沒有證也可以進'], 'a staff card', 'not … without ＝沒有那樣東西就不可以。'],
          ['Do *not hesitate* to call us if you have a question.', '有問題就儘管打電話來。', ['儘管去做', '千萬不要做', '先等一會兒'], 'if you have a question', 'hesitate（猶豫）＋ not ＝不用猶豫，儘管打。'],
          ['*Few people fail* to notice the tallest man in the room.', '全房間最高的那個人，差不多人人都看見。', ['差不多人人都', '差不多沒有人', '一半人'], 'the tallest man', 'few（很少）＋ fail（做不到）＝差不多人人做到。'],
          ['The fee *cannot be avoided*, so please bring cash.', '這筆費用一定要付，請帶現金。', ['一定要付', '可以不付', '已經付了'], 'please bring cash', 'cannot ＋ avoid（避開）＝避不了，一定要付。']
        ] }
      ] },
    { n: '看比喻', idea: 'as … as 和 like 是「好像」。看它和什麼比較，就猜到是怎樣。',
      ex: ['My bag was as *hefty* as a box of stones.', '和一箱石頭比，說的就是重。', 'a box of stones'],
      l: [
        { n: 'as … as', s: [
          ['The water was as *transparent* as glass.', '水和玻璃一樣透明。', ['透明', '很熱', '很貴'], 'as glass', '和玻璃比：看得穿，透明。'],
          ['The old towel was as *coarse* as sand.', '那條舊毛巾粗糙得像沙一樣。', ['粗糙', '柔軟', '很香'], 'as sand', '和沙比，摸下去就是粗糙。'],
          ['He is as *stubborn* as a stone wall. Nobody can move him.', '他固執得像石牆，沒有人能動搖他。', ['固執', '大方', '高大'], 'a stone wall|Nobody can move him', '和石牆比，怎樣推也不動：固執。'],
          ['The road was as *slick* as ice, and two cars crashed.', '路面滑得像冰一樣，兩輛車撞了。', ['很滑', '很寬', '很安靜'], 'as ice|two cars crashed', '和冰比，還撞車：很滑。'],
          ['The baby bird was as *fragile* as an egg.', '那隻小鳥脆弱得像一隻雞蛋。', ['很容易弄壞', '很圓', '很兇'], 'as an egg', '和蛋比：一不小心就破。'],
          ['The town was as *deserted* as a school in August.', '小鎮冷清得像八月的學校。', ['沒什麼人', '很多人', '很熱鬧'], 'a school in August', '八月放暑假，學校沒有人。']
        ] },
        { n: 'like 和 as if', s: [
          ['He *gobbled* his lunch like a hungry dog.', '他好像一隻餓狗，幾口吃光了午餐。', ['很急地吃光', '慢慢吃', '扔掉'], 'like a hungry dog', '和餓狗比：吃得很急。'],
          ['The news *swept* through the office like fire.', '那個消息好像火燒那樣傳遍公司。', ['很快傳開', '沒有人理會', '停了'], 'like fire', '和火比：一下就傳開。'],
          ['She *glided* across the ice like a bird in the sky.', '她在冰上滑過，好像一隻小鳥在天空飛。', ['順滑地滑過', '跌了一交', '大力踩'], 'like a bird in the sky', '和天上的鳥比：又順又輕。'],
          ['We were *crammed* into the bus like fish in a can.', '我們塞在一輛巴士裏，好像罐頭魚一樣。', ['擠得滿滿', '坐得很舒服', '趕了下車'], 'like fish in a can', '和罐頭魚比：擠得動不了。'],
          ['He was *stunned* and looked at me as if I were a ghost.', '他呆呆地望着我，好像看見鬼一樣。', ['嚇得呆了', '很悶', '很餓'], 'as if I were a ghost', '好像看見非常可怕的東西：嚇呆了。'],
          ['The old engine *roared* like a lion.', '那部舊引擎好像獅子那樣吼叫。', ['大聲地吼', '靜了', '熄了'], 'like a lion', '和獅子比：大聲吼。']
        ] }
      ] },
    { n: '讚還是彈', idea: '不知道準確意思也沒關係，先分好還是壞。旁邊的字在讚，它多數是讚；旁邊在彈，它多數是彈。',
      ex: ['The app is slow, ugly and *clunky*.', '慢、醜，接着那個一定也不是好東西：難用。', 'slow, ugly'],
      l: [
        { n: '先分好壞', two: 1, s: [
          ['It has a *superb* screen and a battery that lasts two days.', '那個屏幕很棒，電池又可以用兩天。', ['讚', '彈'], 'lasts two days', '電池用得久是好事，和它放在一起的也是讚。'],
          ['The *flimsy* handle broke on the first day.', '那個手柄很不耐用，第一天就斷了。', ['彈', '讚'], 'broke on the first day', '第一天就斷了，一定是彈。'],
          ['Their *shoddy* work cost us a new kitchen floor.', '他們手工差，令我們要換過廚房地板。', ['彈', '讚'], 'cost us a new kitchen floor', '累得要換地板：彈。'],
          ['She gave a *flawless* performance, and the crowd stood up.', '她表演得完美，全場站起來拍手。', ['讚', '彈'], 'the crowd stood up', '全場站起來，當然讚。'],
          ['Thanks to this *nifty* tool, I finished in ten minutes.', '幸好有這件好用的工具，我十分鐘就完成。', ['讚', '彈'], 'Thanks to|finished in ten minutes', '多得它才很快完成：讚。'],
          ['What a *dreadful* update! Now nothing works.', '這個更新非常差，現在什麼也用不了。', ['彈', '讚'], 'nothing works', '什麼也用不了：彈。']
        ] },
        { n: '好在哪裏、差在哪裏', s: [
          ['The new staff are *incompetent*. They lost my order twice.', '新職員沒有能力，兩次弄丟我的單。', ['沒有能力', '很勤奮', '很年輕'], 'lost my order twice', '兩次都弄丟：工作做不好。'],
          ['Its *sleek* design won a prize.', '它流線型的設計拿了獎。', ['時尚', '笨重', '吵'], 'design won a prize', '設計拿獎，一定是讚：時尚。'],
          ['The help page is *baffling*, and I gave up.', '那個說明頁看得我一頭霧水，我放棄了。', ['令人一頭霧水', '很清楚', '很好笑'], 'I gave up', '看到放棄：即是看不懂。'],
          ['Support was *prompt*. They answered within one minute.', '客服很迅速，一分鐘內就回答。', ['很迅速', '很慢', '很兇'], 'within one minute', '一分鐘就答：快手。'],
          ['The robot is *clumsy*. It knocks over every cup.', '那個機械人笨手笨腳，把所有杯子都撞倒。', ['笨手笨腳', '好靈活', '很省電'], 'knocks over every cup', '所有杯子都撞倒：笨手笨腳。'],
          ['It is a *dependable* car: ten years and not one problem.', '這輛車可靠，十年也沒有出過事。', ['可信', '經常壞', '很小型'], 'not one problem', '十年沒有出事：可靠。']
        ] }
      ] },
    { n: '代回句子裏', idea: '猜完還沒完。把你猜的意思放回句子裏，從頭多讀一次：前後都通順，才算猜中。',
      ex: ['He had not eaten for two days. He was *famished*.', '代「肚子餓」進去，通順。代「睏」進去，和前面不合。', 'had not eaten'],
      l: [
        { n: '用一句驗證', s: [
          ['The old man *strolled* home in the sun with a smile.', '老人家曬着太陽，笑着慢慢走回家。', ['慢慢走', '狂奔', '坐車'], 'The old man|with a smile', '代「狂奔」不像。代「慢慢走」，和曬太陽、微笑都合。'],
          ['The king was cruel, and the people *loathed* him.', '那個國王很殘忍，人民很討厭他。', ['討厭', '喜歡', '不懂'], 'cruel', '國王殘忍，代「喜歡」不通，代「討厭」才通順。'],
          ['She was too *frugal* to buy a new coat, though she was rich.', '她雖然有錢，但節省得捨不得買新外套。', ['省', '窮', '高'], 'though she was rich', '代「窮」：但她有錢，不通。代「節省」就通順。'],
          ['The door was locked, so the thief *crept* in through the window.', '門鎖了，賊人就從窗戶靜靜地爬進去。', ['靜靜摸入', '大聲衝入', '飛進'], 'the thief', '做賊怕人聽到。代「悄悄潛入」才通順。'],
          ['He spoke so *faintly* that we all moved closer.', '他說得很小聲，我們每個人都要走近一點。', ['很小聲', '很大聲', '很快'], 'we all moved closer', '要走近一點才聽到：小聲。'],
          ['Winter was near, so the ants *hoarded* food.', '冬天快到，所以螞蟻儲起很多食物。', ['儲起很多', '吃光', '扔掉'], 'Winter was near', '冬天沒有東西吃，代「儲起」才通順。']
        ] },
        { n: '用兩句驗證', s: [
          ['The letter fell from her hand. Her *grief* was too deep for words.', '信從她手中跌下，她傷心得說不出話。', ['悲痛', '開心', '肚子餓'], 'fell from her hand|too deep for words', '兩句都是受了打擊。代「悲痛」前後都通順。'],
          ['The gift was cheap, but she *cherished* it all her life.', '那份禮物很便宜，但她珍惜了一世。', ['好珍惜', '很快扔掉', '賣了'], 'but|all her life', 'but 轉彎，又是一世：代「珍惜」就通順。'],
          ['He *vowed* to come back. Ten years later, he kept his word.', '他發誓會回來。十年後他守了承諾。', ['發誓', '忘記了', '拒絕'], 'kept his word', '後面說守承諾，前面就是許下承諾。'],
          ['The bird sang all day. At *dusk*, it went to sleep.', '那隻鳥唱了一整天，黃昏才睡。', ['黃昏', '早上', '中午'], 'all day|went to sleep', '唱完一整天才睡：代「黃昏」就通順。'],
          ['Everyone laughed at his idea. Only his sister did not *mock* him.', '人人都笑他的想法，只有他姐姐沒有取笑他。', ['取笑', '幫', '認得'], 'laughed at his idea', '人人笑他，「只有姐姐沒有」：代「取笑」才通順。'],
          ['She had lost everything, yet she was *content*. "I have my garden," she said.', '她失去了一切，但很滿足。「我有一個花園，」她說。', ['心滿意足', '很生氣', '內容'], 'yet|I have my garden', 'content 平時是「內容」。代「心滿意足」才通順。']
        ] }
      ] }
  ];


  /* ───── 閱讀：每站 5 篇（第 5 篇過關） ───── */
  const texts = [
    /* 25 群組 */
    [
      { k: 'chat', t: '燒烤約會', from: 'Beach Barbecue', who: ['Mei', 'Ken', 'Joyce', 'You'], me: 'D', heads: ['Wednesday 20:14', 'Friday 18:40'], pic: 'fire people', b: `
A>S Who|V is|C free|M for a barbecue on Saturday?=星期六誰有空燒烤？
B>- *Count me in*!|S I|V can bring|O the meat.=算我一份！我可以帶肉。
C>S It|V depends.|S My son|V has|O a cold.=看情況，我的兒子傷風。
D>S I|V am|C free,|- but|S I|V may *show up*|M a bit late.=我有空，但可能遲一點到。
A>- No problem.|V Shall|S we|V meet|A at the pier|M at four?=沒問題，四點在碼頭等好嗎？
B>- Fine by me.|- What if|S it|V rains?=我沒問題。下雨怎麼辦？
A>- Then|S we|V will *call it off*|- and|V eat|A at my place.=那就取消，來我家吃。

C>- Good news!|S He|V is|C much better.|S We|V are both coming.=好消息！他好了很多，我們兩個都來。
D>- Great.|V Don't bring|O drinks.|S I|V have got|O plenty.=太好了。不用帶飲品，我有很多。
A>V Can|S somebody|V *sort out*|O the plates and cups?=誰可以負責碟子和杯子？
B>- On it!=我來！`,
        w: [['Count me in', 7, ['算我一份', '幫我數', '不要算我'], 'I can bring the meat', '她接着說帶肉，即是會來。三個小字整組看：算我一份。'], ['show up', 25, ['出現，來到', '舉起手', '打電話'], 'a bit late', 'up ＝出現在眼前。遲一點「出現」，即是遲到。'], ['call it off', 25, ['取消', '打電話', '大聲叫'], 'it rains|eat at my place', '下雨就改在家裏吃，原本那個停了。off ＝停。'], ['sort out', 25, ['處理好', '扔掉', '吃光'], 'the plates and cups', '燒烤要有碟子和杯子，要有人負責處理。']],
        q: [['他們在談什麼？', '星期六燒烤', '星期六考試', '搬新居', 0], ['下雨會怎樣？', '去 Mei 家吃', '照去沙灘', '改星期日', 6], ['誰負責碟子和杯子？', 'Ken', 'Joyce', '沒有人', 10]] },
      { k: 'thread', t: '團隊午餐', sub: 'Team lunch: we need a bigger place', heads: [['Grace Ho', 'Mon 09:10'], ['Tom Lee', 'Mon 09:42'], ['Grace Ho', 'Mon 10:05']], pic: 'bowl', b: `
- Hi both,=你們好：
S Twelve people|V have *signed up* for|O the team lunch on Thursday,|- but|S Blue Door|V only has|O room for eight.=有十二個人報名星期四的團隊午餐，但 Blue Door 只有八個位。
V Can|S either of you|V think of|O somewhere bigger?=你們誰想到大一點的地方？

- Hi Grace,=Grace：
S The noodle place by the bank|V *seats*|O twenty.=銀行旁邊的麵店可以坐二十人。
S Its set lunch|V is|C $65.|S It|V does not take|O cards,|- so|S everyone|V would need|O cash.=套餐 $65。它不收卡，所以人人都要帶現金。
S I|V am happy to *ring them up*|M if Sam agrees.=如果 Sam 同意，我可以打去問。

- Thanks, Tom.|S Sam|V is|C off sick today,|- so|V let's not wait for|O him.=多謝 Tom。Sam 今天病假，所以不等他了。
V *Go ahead* and book|O it|M for 12:30.=你儘管去訂，十二點半。
S I|V will let|O everyone|V know|- and|V ask|O them|V to pay|O you|M *in advance*.=我會通知大家，叫他們預先付錢給你。`,
        w: [['signed up', 7, ['報了名', '簽錯名', '上了樓'], 'room for eight', '十二個人，只有八個位：說的是多少人報名。'], ['seats', 8, ['可以坐', '一張椅子', '賣'], 'twenty', 'seat 平時是「椅子」。後面跟人數，就是可以坐多少人。'], ['ring them up', 25, ['打電話給他們', '叫醒他們', '買戒指'], 'if Sam agrees|book it', '要訂位，當然打電話。ring ＝電話響。'], ['Go ahead', 25, ['儘管去做', '走到前面', '先等一會兒'], "let's not wait", '不等 Sam 了，叫他儘管做。'], ['in advance', 22, ['預先', '之後', '分期'], 'everyone would need cash', '店鋪要現金，所以之前收回錢。']],
        q: [['他們最後決定怎樣？', '去麵店吃，十二點半', '去 Blue Door', '取消午餐', 8], ['為什麼不去 Blue Door？', '座位不夠', '太貴', '他們休息', 1], ['大家要把錢付給誰？', 'Tom', 'Grace', 'Sam', 9]] },
      { k: 'talk', t: '包裹去了哪裏', who: '職員', av: 'staff', pic: 'box question', b: `
A>- Hello, this is Amy.|V How can|S I|V help?=你好，我是 Amy。有什麼可以幫到你？
B>S My parcel|V has not *turned up*.|S The website|V says|N it came on Monday.=我的包裹還沒到。網站說星期一已經到了。
A>S I|V am|C sorry about that.|V Could|S you|V give|I me|O your order number?=不好意思。可以給我訂單編號嗎？
B>- Sure.|S It|V is|C 40718.=好，40718。
A>- Thanks.|V Please *hang on*|M while I check.=多謝，請等等，我查一下。
A>S The driver|V *dropped it off*|A at flat 8B,|- not|A 8D.=司機把它放在 8B，不是 8D。
B>- That explains it.|V Can|S he|V bring|O it|A to my door?=難怪。他可以送回我門口嗎？
A>- Of course.|S He|V will be|A there|M by six tonight.=可以，他今晚六點前到。
A>M *As an apology*,|S we|V will take|O $30|A off your next order.=為了表示歉意，你下次下單減 $30。
B>- That's kind.|- Thanks for *sorting it out*.=謝謝你的好意。多謝你幫我處理好。`,
        w: [['turned up', 25, ['出現，到了', '調大聲', '翻轉了'], 'has not|it came on Monday', '網站說到了，她說沒有：說的是到了沒有。'], ['hang on', 7, ['等一等', '把它掛起', '掛線'], 'while I check', '她去查的時候，你要做什麼？等。'], ['dropped it off', 25, ['放下了', '摔破了', '拿走了'], 'at flat 8B', '司機把包裹放下在 8B。off ＝離開他的手。'], ['As an apology', 14, ['為了道歉', '作為證明', '如果有空'], 'I am sorry about that|$30', 'apolog（道歉）換了詞尾。做錯事，減 $30 當賠罪。'], ['sorting it out', 25, ['處理好這件事', '分類', '扔掉'], 'Thanks', '她多謝人，因為這件事處理好了。']],
        q: [['那個包裹去了哪裏？', '送錯去 8B', '還在貨倉', '被人偷了', 5], ['今晚六點前會怎樣？', '司機送過來', '她自己去拿', '退款', 7], ['$30 是什麼？', '下次下單減價', '運費', '罰款', 8]] },
      { k: 'news', t: '羣組太吵怎麼辦', head: 'Too Many Messages?', pic: 'phone people', b: `
M On an average day,|S many of us|V open|O our phones|M more than eighty times.=很多人平均一天看電話超過八十次。
M Often,|S it|V is|C a group chat|D about nothing.=很多時候都是羣組在聊些不重要的事。
S You|V want to leave,|- but|S you|V are|C afraid of looking *rude*.=你想退出，但怕人覺得你沒有禮貌。
- Here|V is|S what polite people do.=有禮貌的人會這樣做。

- First,|V *mute*|O the group|M for a week.|S Nobody|V will notice.=第一，把羣組靜音一星期，沒有人會發現。
- Second,|M if you really have to go,|V say|O so.=第二，真的要走，就說一聲。
S One short line|V is|C enough:|- "I'm cutting down on screen time. Call me any time!"=短短一句就夠：「我想少看一點屏幕，隨時打電話給我！」
- Third,|V do not *sneak out*|M at midnight.|S Everyone|V will see|O it.=第三，不要半夜偷偷走，人人都會看見。

- And|M if you are the one who *runs* the group?|V Keep|O it|C small.=如果你是羣主呢？人數少一點好。
S A chat with five people|V is|C a *conversation*.|S A chat with fifty|V is|C a noise.=五個人的羣組是聊天，五十個人的是噪音。`,
        w: [['rude', 15, ['沒有禮貌', '很漂亮', '很忙'], 'polite people', '下一句說有禮貌的人怎樣做。怕的就是相反：沒有禮貌。'], ['mute', 22, ['調到靜音', '刪除', '加人'], 'Nobody will notice', '沒有人會發現，又可以清靜一星期：靜音。'], ['sneak out', 25, ['偷偷走', '大聲說', '出去吃飯'], 'at midnight', '半夜走，想沒有人知道：偷偷出去。'], ['runs', 8, ['管理', '跑步', '退出'], 'the group', 'run 平時是「跑」。後面跟 group，就是管理。'], ['conversation', 20, ['聊天', '比賽', '買賣'], 'A chat', 'chat 換了一個名字：也是聊天。']],
        q: [['這篇文章想教你什麼？', '有禮貌地應付太多訊息', '買新電話', '多開一點羣組', 3], ['真的想退出，應該怎樣？', '說一句才走', '半夜走', '叫人踢你', 5], ['作者覺得羣組應該多大？', '小一點好', '越大越好', '五十人剛好', 9]] },
      { k: 'chat', t: '旅行湊錢', from: 'Taiwan Trip', who: ['Sam', 'Mei', 'Ken', 'You'], me: 'D', heads: ['Sunday 21:05', 'Monday 08:30'], pic: 'plane money', b: `
A>- Home at last!|- What a trip.|V Let's *work out*|O the money.=終於回到家！很棒的旅行。計算一下錢吧。
A>S I|V paid|O $4,800|M for the hotel.|S There|V are|C four of us,|- so|S that|V is|C $1,200 each.=我付了酒店 $4,800。我們四個人，即是每人 $1,200。
B>S I|V paid|O $800|M for the car.|S We|V can *split* that, too.=我付了租車 $800，也可以平分。
C>S I|V didn't pay for|O anything.|- Sorry!|S I|V will *pay you both back*|M tonight.=我什麼都沒有付過，不好意思！今晚還給你們兩個。
D>- Hold on.|S Ken|V bought|O dinner|M on the last night.|S It|V was|C $600.=等一等。最後一晚是 Ken 請吃飯，$600。
A>- You're right!|S That|V *makes a difference*.=你說得對！那就不同了。

A>- Good morning.|S I|V *added it all up*:|C $6,200 in total,|C $1,550 each.=早安。我全部加上：總共 $6,200，每人 $1,550。
A>S Mei|V owes|I me|O $750.|S Ken|V owes|I me|O $950.=Mei 欠我 $750，Ken 欠我 $950。
A>- You|V didn't pay|O anything,|- so|S you|V owe|I me|O the full $1,550.|- Ha ha.=你什麼都沒有付過，所以欠我整整 $1,550。哈哈。
D>- Fair enough!|V Can|S I|V pay|M by phone?=公道！可以用電話轉帳嗎？`,
        w: [['work out', 25, ['計清楚', '做運動', '外出'], 'the money', 'work out 有幾個意思。後面是錢，就是計算清楚。'], ['split', 22, ['平分', '加倍', '藏起來'], '$1,200 each', '酒店分四份，租車也一樣：平分。'], ['pay you both back', 25, ['還錢給你們', '請你們吃飯', '走回去'], "didn't pay for anything", 'back ＝回。他沒有付過錢，要還。'], ['makes a difference', 17, ['有影響', '減數', '一模一樣'], 'It was $600', '原來 Ken 也付過錢，帳目就不同了。'], ['added it all up', 25, ['全部加起來', '全部減走', '升了價'], 'in total', '後面說總共多少：即是全部加起來。']],
        q: [['他們在談什麼？', '分攤旅行的費用', '訂下次酒店', '誰去租車', 0], ['為什麼 Ken 不用付全份？', '他付了最後那頓晚飯', '他早走', '他付了酒店', 4], ['你要付 Sam 多少？', '$1,550', '$1,200', '$750', 8]] }
    ],
    /* 26 求職 */
    [
      { k: 'pin', t: '餐廳請經理', from: 'SEASIDE HOTEL', head: 'Restaurant Manager', pic: 'bowl star', b: `
S We|V are looking for|O a *hands-on* manager|D who enjoys working with the team.=我們在找一個親力親為、喜歡和團隊一起工作的經理。
S You|V will be|C in charge of|O twelve staff|- and|V *report to*|O the hotel manager.=你會管十二個員工，上司是酒店經理。

- What you need=你需要
S At least five years' experience|A in a busy restaurant|V is|C a must.=最少要有五年繁忙餐廳經驗。
S Japanese|V is|C a *plus*,|- but|C not required.=懂日文是加分，但不是必須。
S You|V must be happy|V to work|M at weekends.=你要肯週末上班。

- What we offer=我們提供
S The salary|V is|C $28,000 to $32,000,|V *depending on*|O your experience.=薪金 $28,000 至 $32,000，視乎你的經驗。
S You|V will get|O free meals, 14 days off a year and a *staff discount* of 40%.=有免費膳食、每年 14 天假期，和六折員工優惠。
V Send|O your CV and a short letter|A to Ms Fong|M by 30 June.=六月三十號前把履歷和一封短信寄給方小姐。
S Only people we want to meet|V will hear from|O us.=我們只會聯絡想見的人。`,
        w: [['hands-on', 17, ['親力親為', '雙手很大', '好斯文'], 'enjoys working with the team', '和團隊一起工作，不是只坐着：親力親為。'], ['report to', 7, ['歸他管', '寫報告', '投訴'], 'the hotel manager', '你管十二個人，那麼誰管你？酒店經理。'], ['plus', 8, ['加分位', '加號', '罰款'], 'not required', '不是必須，但有就更好：加分位。'], ['depending on', 7, ['視乎', '靠着', '包括'], '$28,000 to $32,000', '薪金有高低，視乎你的經驗。'], ['staff discount', 19, ['員工優惠', '員工證', '員工餐'], '40%', '請人廣告，又有百分比：員工買東西便宜一點。']],
        q: [['這個廣告想找誰？', '餐廳經理', '酒店房客', '兼職侍應', 0], ['不懂日文，可以申請嗎？', '可以，不是必須', '不可以', '要先考試', 4], ['寄了履歷，一直沒有人回覆，即是？', '他們沒有選中你', '信寄失了', '要自己上去', 10]] },
      { k: 'cv', t: 'Ivy 的履歷', from: 'Ivy Lok', head: 'Restaurant supervisor', heads: ['About me', 'Work', 'Skills'], pic: 'woman bowl', b: `
- *Reliable* supervisor|D with eight years in busy restaurants.=可靠的主任，在繁忙餐廳做了八年。
S I|V stay|C calm|M under pressure|- and|V *get along with*|O all kinds of people.=我有壓力也保持冷靜，和什麼人都合得來。

# 2022 – now|Supervisor, Blue Door Cafe=2022 年至今：Blue Door Cafe 主任
S I|V *oversee*|O ten waiters|- and|V train|O new staff.=我管理十個侍應，也教新人。
M Last year,|S we|V cut|O food waste|M by 30%.=去年我們減少了三成廚餘。
# 2018 – 2022|Waitress, Harbour Hotel=2018 至 2022 年：Harbour Hotel 侍應
S I|V was *promoted*|A to head waitress|M after one year.=做了一年，就升做侍應領班。

- Languages:|- Cantonese (first language), English (good), Japanese (basic).=語言：廣東話（母語）、英文（良好）、日文（基本）。
- Computer:|- booking systems, email.=電腦：訂位系統、電郵。
S *References*|V are|C available|M if you need them.=如有需要，可以提供推薦人。`,
        w: [['Reliable', 14, ['可靠', '很吵', '很貴'], 'eight years', 'rely（依靠）換了詞尾：可靠。'], ['get along with', 7, ['合得來', '一起走', '避開'], 'all kinds of people', '寫在履歷上，當然說優點：和什麼人都合得來。'], ['oversee', 2, ['管理', '去外國', '看漏'], 'ten waiters|new staff', 'over（在上面）＋ see（看）＝在上面看着，即是管理。'], ['promoted', 22, ['升職', '被人炒', '搬家'], 'to head waitress', '侍應變了領班：升職。'], ['References', 19, ['推薦人', '參考書', '身份證'], 'if you need them', '履歷最後通常寫這個：可以幫你說好話的舊老闆。']],
        q: [['Ivy 現在做什麼？', '餐廳主任', '酒店經理', '學生', 2], ['她做出了什麼成績？', '減少三成廚餘', '客人多了三成', '開了分店', 4], ['她的日文怎樣？', '懂一點', '好流利', '完全不懂', 7]] },
      { k: 'talk', t: '面試', who: '經理', av: 'boss', pic: 'chair speech', b: `
A>- Thank you for coming, Ivy.|V Could|S you|V tell|I me|N why you want to leave your job?=多謝你來，Ivy。可以告訴我為什麼想轉工嗎？
B>S I|V have learned|O a lot|A there,|- but|S I|V am ready to *take on*|O something bigger.=我在那裏學到很多，但我準備好做更大的事。
A>- I see.|S What|V is|C your biggest *weakness*?=明白。你最大的弱點是什麼？
B>S I|V used to do|O everything|M by myself.|M Now|S I|V *hand over*|O small jobs|- and|V trust|O my team.=我以前什麼都自己做。現在我會把小事交給別人，信任團隊。
A>- Good answer.|V How would|S you|V deal with|O an angry customer?=答得好。你會怎樣處理發火的客人？
B>S I|V would listen,|V say|O sorry|- and|V offer|O a way to *put it right*.=我會先聆聽，道歉，再提出補救方法。
A>- Last question.|V Do|S you|V mind working|M on public holidays?=最後一個問題。你介意公眾假期上班嗎？
B>- Not at all,|- *as long as*|S I|V get|O another day off.=不介意，只要有補假就可以。
A>- That's only fair.|S We|V will call|O you|M by Friday.=很公道。我們星期五之前打電話給你。`,
        w: [['take on', 25, ['承擔', '脫下', '看不起'], 'something bigger', '想轉工，因為準備好做更大的事：承擔。'], ['weakness', 14, ['弱點', '一星期', '力氣'], 'I used to do everything by myself', 'weak（弱）＋ ness，樣子變成東西：弱點。'], ['hand over', 25, ['交給別人', '舉手', '收回'], 'trust my team', 'over ＝過去那邊。信任團隊，就把事情交過去。'], ['put it right', 17, ['補救', '放右邊', '寫下'], 'an angry customer', '客人發火，要把事情弄好。'], ['as long as', 7, ['只要', '那麼長', '直到'], 'another day off', '後面是條件：有補假就可以。']],
        q: [['這裏在做什麼？', '面試', '看醫生', '投訴', 0], ['Ivy 怎樣改善弱點？', '把小事交給團隊', '自己全做', '請假', 3], ['假期上班，Ivy 有什麼條件？', '要補假', '要加薪', '不肯上班', 7]] },
      { k: 'letter', t: '推薦信', from: 'BLUE DOOR CAFE', sub: 'Reference for Ivy Lok', pic: 'cup', b: `
- To whom it may concern,=敬啟者：

S Ivy Lok|V has worked|A for me|M for four years,|- and|S I|V *cannot praise* her enough.=Ivy Lok 幫我做了四年，我怎樣讚她也不夠。
M When she *took over* the evening team,|S two waiters|V were leaving|M every month.=她接手夜班團隊的時候，每個月都有兩個侍應離開。
M Within half a year,|S nobody|V wanted to go.=半年之內，沒有人再想離開。
S She|V is|C honest and *punctual*:|M in four years,|S she|V has been|C late|M only once.=她老實又準時：四年只遲到過一次。
M During the storm last August,|S she|V walked|M for an hour|M to open the cafe on time.=去年八月颳颱風，她走了一個小時，準時開店。

M If I had to name one fault,|S it|V would be|N that she works too hard.=如果一定要說缺點，就是她太拚搏。
S We|V are|C sad to lose|O her,|- but|S any team|V would be|C lucky to have|O her.=她要離開，我們很捨不得，但哪個團隊請到她都是幸運。
V *Feel free to* call|O me|M if you have questions.=有問題儘管打電話給我。
- Yours faithfully,|- Marco Tam, owner=店主 Marco Tam 謹啟`,
        w: [['took over', 25, ['接手', '跨過', '借走'], 'the evening team', 'over ＝過來自己這邊：團隊交了給她管。'], ['cannot praise', 27, ['怎樣讚都不夠', '不肯讚', '不懂得讚'], 'lucky to have her', 'cannot … enough ＝怎樣都不夠，即是大讚。'], ['punctual', 5, ['準時', '很安靜', '很高'], 'late only once', '冒號後面解釋了：四年只有一次遲到。'], ['Feel free to', 17, ['儘管', '免費', '小心'], 'if you have questions', '不是說錢：有問題就儘管打。']],
        q: [['這封信是寫來做什麼？', '向新老闆推薦 Ivy', '炒 Ivy', '請 Ivy 吃飯', 1], ['Ivy 接手之後怎樣？', '沒有人再想離開', '每個月走兩個', '店鋪倒閉了', 3], ['老闆說的「缺點」其實是？', '讚他勤奮', '嫌他懶', '嫌他遲到', 6]] },
      { k: 'letter', t: '聘書', from: 'SEASIDE HOTEL', sub: 'Your new job', pic: 'building star', b: `
- Dear Ms Lok,=樂小姐：

S We|V are|C pleased to offer|I you|O the position of restaurant manager.=我們很高興聘請你做餐廳經理。
S You|V will start|M on 1 September.=你九月一號開始上班。
S Your salary|V will be|C $30,000 a month,|V *rising to*|O $32,000|M after a three-month *probation*.=月薪 $30,000，三個月試用期後加至 $32,000。
M During this time,|S either side|V may end|O the contract|M with seven days' notice.=這段時間，任何一方都可以提早七天通知終止合約。
M After that,|S it|V is|C one month.=之後就要一個月。

S You|V are *entitled to*|O 14 days' paid holiday|- and|O one free meal a day.=你有權享有 14 天有薪假，每天有一頓免費膳食。
S Holidays you do not use|V cannot be *carried over*|A to the next year.=沒有放的假不可以帶去下一年。
M To accept,|V please sign|O both copies|- and|V return|O one|A to us|M by 10 August.=如果接受，請簽好兩份，八月十號前交回一份給我們。
V Do not *hesitate* to call|O me|M if you have any questions.=如果有問題，請儘管打電話給我。

- Kind regards,|- Anna Fong=方安娜`,
        w: [['rising to', 21, ['加到', '跌到', '站起來'], '$30,000 a month|$32,000', '前後兩個數字，從小變大：增加到。'], ['probation', 19, ['試用期', '假期', '考試'], 'three-month', '聘書、三個月、之後加薪：試用期。'], ['entitled to', 22, ['有權拿', '沒份', '要付'], "14 days' paid holiday", '有薪假、免費膳食，都是你應得的。'], ['carried over', 25, ['帶去下一年', '抬過去', '賣走'], 'to the next year', 'over ＝過去那邊：今年帶過去下一年。'], ['hesitate', 27, ['猶豫', '記得', '拒絕'], 'Do not|if you have any questions', 'not ＋ hesitate（猶豫）＝不用猶豫，儘管打。']],
        q: [['這封信是什麼？', '請你上班的聘書', '加租通知', '辭職信', 1], ['做了兩個月想離開，要多久前通知？', '七天', '一個月', '不用通知', 4], ['哪樣是對的？', '今年沒有放的假會沒有了', '每天有兩頓免費膳食', '九月一號前先簽名', 7]] }
    ],
    /* 27 申請 */
    [
      { k: 'form', t: '簽證表格', from: 'TRAVEL VISA OFFICE', head: 'Visitor Visa Form', heads: ['Before you start', 'About you', 'Your trip'], pic: 'plane', b: `
V *Fill in*|O every box|M in CAPITAL LETTERS.=每一格都要用大楷填寫。
V Use|O black ink.|V Do not write|A in the *shaded* boxes.=用黑色墨水，灰色格子不要寫。

# Family name|CHAN=姓：陳
# Given names|SIU MING=名：小明
# Date of birth|14 / 03 / 1985=出生日期：1985 年 3 月 14 日
# *Occupation*|TAXI DRIVER=職業：的士司機

# *Purpose* of visit|HOLIDAY=來訪目的：旅遊
# Length of stay|9 DAYS=逗留多久：九天
# Ever refused a visa?|NO=試過被人拒絕簽證嗎？沒有
S I|V *declare*|N that everything above is true.=本人聲明以上全部屬實。
S Applicants under 18|V need|O a parent's signature.=未滿 18 歲的申請人要有家長簽名。`,
        w: [['Fill in', 25, ['填寫', '塞滿', '剪走'], 'every box', 'in ＝裏面：把資料寫入每一格。'], ['shaded', 22, ['塗了灰色的', '空白的', '很大的'], 'Do not write', '叫你不要寫那些格子，通常印了灰色。'], ['Occupation', 5, ['職業', '地址', '國籍'], 'TAXI DRIVER', '旁邊填了「的士司機」：問的是職業。'], ['Purpose', 5, ['目的', '車票', '日期'], 'HOLIDAY', '旁邊填了「旅遊」：問你來做什麼。'], ['declare', 10, ['聲明', '忘記', '拒絕'], 'everything above is true', '表格最後、很官方：正式聲明是真的。']],
        q: [['這張是什麼表？', '旅遊簽證申請表', '的士牌申請表', '醫療表格', 6], ['他會留多久？', '九天', '十四天', '三個月', 7], ['哪種人要家長簽名？', '未滿 18 歲', '沒什麼做的人', '結了婚的人', 10]] },
      { k: 'faq', t: '旅遊保險問答', from: 'SafeTrip', head: 'Travel Insurance: Your Questions', pic: 'plane plus', b: `
A>V Am|S I|V covered|M if I miss my flight?=我趕不上飛機，有賠償嗎？
B>- Only|M if the reason is *beyond your control*,|- such as|O a train strike.|S Getting up late|V does not count.=只限你控制不到的原因，例如火車罷工。睡過頭不算。

A>S What|V happens|M if I lose my bag?=行李不見了會怎樣？
B>S We|V pay|O up to $5,000.|V Tell|O the police|M within 24 hours|- and|V keep|O the *paperwork*.=我們最多賠 $5,000。24 小時內報警，保留所有文件。

A>V Does|S it|V cover|O dangerous sports?=包不包括危險運動？
B>S Swimming|V is|C fine.|S Skiing|V is *excluded*|M unless you pay $200 more.=游泳沒問題。滑雪不包括，除非你多加 $200。

A>S I|V have|O a heart problem.|V Should|S I|V tell|O you?=我有心臟病，需要說嗎？
B>- Yes.|M If you keep quiet about it,|S we|V may *turn down*|O your claim.=要。如果你不說，我們可能會拒絕賠償。

A>V Can|S I|V get|O my money|V back|M if I *change my mind*?=改變主意可以退款嗎？
B>- Yes,|M within 14 days,|M as long as you have not started your trip.=可以，14 天內，只要你還沒出發。`,
        w: [['beyond your control', 5, ['你控制不到', '很遠', '你自己的錯'], 'a train strike|Getting up late does not count', '例子是罷工，睡過頭不算：不關你的事才算。'], ['paperwork', 2, ['文件', '紙巾', '功課'], 'Tell the police', 'paper（紙）＋ work（工作）＝文件手續。'], ['excluded', 15, ['不包', '包括', '免費'], 'Swimming is fine', '游泳沒問題，滑雪就相反：不包括。'], ['turn down', 25, ['拒絕', '調小聲', '付款'], 'If you keep quiet', '你不老實，它就 turn down：拒絕。'], ['change my mind', 17, ['改變主意', '換腦袋', '記起'], 'get my money back', '想退款，因為不想去了：改變主意。']],
        q: [['這一頁說什麼？', '旅遊保險包括什麼、不包括什麼', '怎樣買機票', '警察熱線', 1], ['想滑雪又想有賠償，要怎樣？', '多付 $200', '什麼也不用做', '帶醫生證明', 5], ['已經去了旅行，可以退款嗎？', '不可以', '可以，14 天內', '可以，退一半', 9]] },
      { k: 'lease', t: '健身會籍條款', from: 'STAR GYM', head: 'Membership Terms', pic: 'shoe', b: `
S Membership|V runs|M for twelve months|- and|V *renews*|M by itself.=會籍為期十二個月，會自動續。
M To stop it,|S you|V must write|A to us|M at least 30 days before the end date.=想停，要在到期最少 30 天前寫信給我們。
M If you *miss* this date,|S you|V pay|M for another year.=過了這個日期，就要多付一年。
S You|V may *freeze*|O your membership|M for up to three months|M if you are ill.=如果生病，可以暫停會籍，最多三個月。
S A doctor's letter|V is|C required.=要有醫生信。
S Prices|V are|C *subject to* change.|S We|V will give|I you|O one month's notice.=價錢可能會改，我們會提早一個月通知。
S We|V are|C not responsible|A for things left in the lockers.=儲物櫃裏的東西，我們不負責。
S Guests|V may *not enter unless*|S they|V pay|O $80 a day.=客人要付 $80 一天才可以進。`,
        w: [['renews', 16, ['自動續約', '裝修', '取消'], 'another year', 're（再）＋ new（新）：再開始過新一年。'], ['miss', 8, ['錯過', '掛念', '小姐'], 'this date', 'miss 平時是「掛念」。後面是日期：錯過。'], ['freeze', 8, ['暫停', '冷藏東西吃', '很冷'], 'if you are ill', '病了去不了，會籍先「冷藏」：暫停。'], ['subject to', 7, ['可能會', '一定不會', '題目是'], "one month's notice", '會提早通知你，即是可能會改。'], ['not enter unless', 27, ['付了才可以進', '怎樣也進不了', '不用付都可以進'], 'pay $80 a day', 'not … unless ＝要有那樣東西才可以。']],
        q: [['這份東西最想你留意什麼？', '會籍會自動續', '健身室幾點開', '怎樣減肥', 0], ['不想續會，要怎樣做？', '到期前 30 日寫信', '不去就可以', '打電話給醫生', 1], ['可以帶朋友去嗎？', '可以，要付 $80', '不可以', '免費', 7]] },
      { k: 'letter', t: '索償信', from: 'CHAN SIU MING', sub: 'Claim 5520: my lost bag', pic: 'bag question', b: `
- Dear Sir or Madam,=敬啟者：

S I|V am writing to *claim for*|O a bag|D that was lost on my trip to Osaka.=我寫信是想為大阪之旅不見了的行李索償。
M On 9 May,|S my plane|V landed,|- but|S my bag|V never came out.=五月九號我下機，但行李一直沒有出來。
S The airline|V looked|M for five days|- and|V then *gave up*.=航空公司找了五天，之後就放棄了。
S I|V had to buy|O clothes, shoes and medicine|M for $2,350.=我要買衣服、鞋子和藥，用了 $2,350。

S I|V *enclose*|O the police report and all my receipts.=隨信附上警察報告和所有收據。
S The bag itself|V was|C four years old,|- so|S I|V am not asking for|O a new one.=袋子本身用了四年，所以我不要求賠新袋子。
- However,|S I|V would like|O the full cost of the *items* above.=不過我希望全數賠回以上物品。
S Your website|V *promises*|O an answer|M within 30 days.|S It|V has now been|C six weeks.=你們網站承諾 30 天內答覆，現在已經六個星期。
S I|V look forward to|N hearing from you.=等候你的回覆。
- Yours faithfully,|- Chan Siu Ming=陳小明謹啟`,
        w: [['claim for', 19, ['要求賠償', '自己說', '飛去'], 'was lost', 'claim 平時是「自己說」。寫信給保險公司，就是要求賠償。'], ['gave up', 25, ['放棄了', '給了人', '找到了'], 'for five days', '找了五天都沒有：停手了，放棄。'], ['enclose', 2, ['隨信附上', '關門', '扔掉'], 'the police report and all my receipts', 'en（入）＋ close（關）＝關進信封裏，即是附上。'], ['items', 20, ['物品', '項目表', '收據'], 'clothes, shoes and medicine', 'the items 指上面的衣服、鞋子和藥。'], ['promises', 22, ['承諾', '要求', '忘記了'], 'within 30 days|six weeks', '他寫明 30 天，現在六星期還沒回覆：說了不算數。']],
        q: [['他寫信想怎樣？', '取回買東西的錢', '買新行李', '多謝航空公司', 7], ['他沒有要求賠什麼？', '一個新袋', '衣服', '藥', 6], ['為什麼他提起網站？', '公司遲了答覆', '想買網上保險', '網站壞了', 8]] },
      { k: 'mail', t: '簽證有問題', from: 'Travel Visa Office', sub: 'Your application: please act now', pic: 'card question', b: `
- Dear Mr Chan,=陳先生：

S We|V have received|O your application,|- but|S we|V cannot *deal with* it|M yet.=我們收到你的申請，但暫時未能處理。
S Three things|V need|O your attention.=有三件事要你處理。
- 1.|S Your passport|V *expires*|M on 2 August.|S It|V must be|C valid|M for six months after your trip.=一、你的護照八月二號到期；旅程之後還要有六個月有效期。
- 2.|S Your photo|V is|C too dark.|V Please send|O a new one.=二、照片太暗，請寄一張新的。
- 3.|M On page two,|S you|V left|O the box for your hotel|C *blank*.=三、第二頁酒店那一格，你留空了。

S You|V do not need to *start over*.|V Just reply|A to this email|M with the new documents.=你不用從頭做起，回覆這封 email，附上新文件就可以。
M Unless we hear from you|M by 20 June,|S your application|V will be closed.=除非六月二十號前收到你回覆，否則申請會取消。
S The fee of $300|V cannot be *refunded*.=$300 費用不會退。
M Once we have everything,|S it|V takes|O ten working days.=收齊之後，要十個工作天。

- Regards,|- Travel Visa Office=旅遊簽證處`,
        w: [['deal with', 7, ['處理', '買賣', '打架'], 'cannot|Three things', '有三件事還沒完成，所以還不能處理。'], ['expires', 22, ['到期', '開始', '寄出'], 'It must be valid', '後面說一定要還有效，即是快要沒有效。'], ['blank', 3, ['空白', '黑色', '寫滿'], 'left the box', '跟在 left the box 後面，說那一格怎樣：空白。'], ['start over', 25, ['從頭再來', '跨過去', '開始放假'], 'Just reply', '只回覆就可以，不用從頭再來。'], ['refunded', 16, ['退回', '加價', '再收'], 'The fee', 're（回）＋ fund（錢）：退款。']],
        q: [['這封 email 說什麼？', '申請有三件事要補', '簽證批了', '退款給你', 2], ['他的照片有什麼問題？', '太暗', '太舊', '戴了帽子', 4], ['六月二十號還沒有回覆會怎樣？', '申請取消，不退款', '自動批', '要上法庭', 7]] }
    ],
    /* 28 地球 */
    [
      { k: 'info', t: '垃圾多久才消失', from: 'CLEAN SEA GROUP', head: 'How Long Does Rubbish Last?', pic: 'bag wave', b: `
S Everything|V goes|A somewhere|M after you throw it away.=每樣東西你扔掉之後，都會去了某個地方。
S This|V is|C about how long it takes|N to *break down* in the sea.=以下是它們在海裏大約要多久才分解。

# 6 weeks|a newspaper=約六星期：一份報紙
# 2 months|an apple core=約兩個月：一個蘋果芯
# 20 years|a plastic bag=約二十年：一個膠袋
# 200 years|a drink can=約二百年：一個汽水罐
# 450 years|a plastic bottle=約四百五十年：一個膠瓶

- Of course,|S nobody|V has watched|O a bottle|M for 450 years.|S These|V are|C *estimates*.=當然沒有人望着一個瓶子四百五十年，這些是估計。
S The bottle|V does not really *vanish*, either.|S It|V turns|A into smaller and smaller pieces,|D which fish eat.=瓶子其實從來不會真的消失。它會變成越來越小的碎片，給魚吃掉。
M If you buy three bottles a week,|S one *reusable* bottle|V can save|O more than 150 a year.=如果你一星期買三瓶，用一個可以重用的水瓶，一年就省下超過一百五十個。`,
        w: [['break down', 25, ['分解', '壞車', '跌倒'], 'how long it takes', 'down ＝向下、沒有了：慢慢散開，即是分解。'], ['estimates', 5, ['估計的數字', '價錢牌', '新聞'], 'nobody has watched', '沒有人看足 450 年，所以數字是猜出來的。'], ['vanish', 15, ['消失', '變大', '沉底'], 'into smaller and smaller pieces', '不是真的 vanish，只是變小了：vanish ＝消失。'], ['reusable', 2, ['可以再用', '很髒', '很貴'], 'can save', 're（再）＋ us（用）＋ able（可以）＝可以再用。']],
        q: [['這張圖說什麼？', '垃圾要多久才分解', '哪種飲品好喝', '魚吃什麼', 1], ['哪樣最快分解？', '報紙', '膠袋', '汽水罐', 2], ['膠瓶最後變成什麼？', '很小的碎片', '紙', '泥', 8]] },
      { k: 'notice', t: '水浸警告', from: 'RIVERSIDE COUNCIL', head: 'FLOOD WARNING', pic: 'rain home', b: `
S Heavy rain|V will *go on*|M until Thursday.=大雨會一直下到星期四。
S The river|V may rise|M by two metres,|- and|S homes on Low Street|V are|C at risk.=河水可能上升兩米，低街的房屋有危險。
- Do this now:=現在要做：
V Move|O cars and anything valuable|A to higher ground.=把車和貴重物品搬到高一點的地方。
V Turn off|O the gas and the electricity|M before you leave.=離開之前關掉煤氣和電。
V *Check on*|O neighbours who are old or live alone.=去看看老人家或者獨居的鄰居怎樣。
V Do not walk or drive|A through flood water.|S Thirty centimetres|V can *sweep away*|O a small car.=不要在洪水裏走路或者開車。三十厘米深已經可以沖走小車。
S The sports centre on Hill Road|V is|C open|M all night|M for anyone who needs *shelter*.=山道體育館通宵開放，給需要避難的人。
S This warning|V *stays in place*|M until we tell you it is over.=警告會繼續有效，直到我們通知結束。`,
        w: [['go on', 25, ['繼續', '走上去', '開燈'], 'until Thursday', 'on ＝一直下去：繼續到星期四。'], ['Check on', 7, ['去看看他怎樣', '投訴', '收錢'], 'old or live alone', '關心的是老人家和獨居的人：去看看他們怎樣。'], ['sweep away', 25, ['沖走', '掃地', '洗乾淨'], 'flood water|a small car', 'away ＝遠離：大水把車沖走。'], ['shelter', 22, ['避難的地方', '食物', '運動'], 'open all night', '水浸、通宵開門：給人避難。'], ['stays in place', 7, ['繼續有效', '坐在這裏', '取消'], 'until we tell you', '等到通知結束為止，即是還有效。']],
        q: [['這張告示叫你做什麼？', '準備應付水浸', '去游泳', '搬去低街', 0], ['車應該怎樣？', '停泊到高一點的地方', '開過洪水', '留在低街', 3], ['沒有地方去，可以去哪裏？', '體育館', '警署', '河邊', 7]] },
      { k: 'news', t: '八爪魚大逃亡', head: 'The Great Escape', pic: 'wave star', b: `
M One night in 2016,|S an octopus called Inky|V saw|O his chance.=2016 年有一晚，一隻叫 Inky 的八爪魚看見機會來了。
S Somebody at the aquarium in New Zealand|V had left|O the top of his tank|C a little open.=紐西蘭的水族館裏，有人沒有關好牠水缸的蓋子。
S He|V climbed out,|V crossed|O the floor|- and|V *squeezed into*|O a narrow pipe.=牠爬出來，走過地板，擠進一條窄水管。
S The pipe|V led|A to the sea.|S Nobody|V has seen|O him|M *ever since*.=那條水管通往大海。自此沒有人再見過牠。

- How did he do it?=牠怎樣做到？
S An octopus|V has|O no bones,|- so|S its body|V can *pass through*|O a very small hole.=八爪魚沒有骨頭，所以身體可以穿過很小的洞。
S It|V also has|O three hearts and blue blood.=牠還有三個心臟，血是藍色的。
S Most of its brain cells|V are not|A in its head|- but|A in its arms.=牠大部分腦細胞不在頭，而是在手臂裏。
- So|S each arm|V can almost think|M *for itself*.=所以每隻手差不多會自己思考。`,
        w: [['squeezed into', 22, ['擠進', '跳過', '弄壞'], 'a narrow pipe', '那條水管這麼窄，要擠才進得去。'], ['ever since', 7, ['自此之後', '很久以前', '偶爾'], 'Nobody has seen him', '離開之後一直到現在：自此。'], ['pass through', 8, ['穿過', '考試合格', '過期'], 'no bones|a very small hole', 'pass 可以是「合格」。說一個洞，就是穿過。'], ['for itself', 7, ['靠自己', '為了錢', '一起'], 'each arm|brain cells', '每隻手都有腦細胞：不用頭來指揮，靠自己。']],
        q: [['Inky 做了什麼？', '從水族館走回大海', '咬了人', '學會開燈', 3], ['為什麼牠可以穿過水管？', '牠沒有骨頭', '牠很年輕', '那條水管很寬', 5], ['牠的手有什麼特別？', '好像會自己思考', '有骨', '會發光', 8]] },
      { k: 'pin', t: '維修日', from: 'GREEN LANE HALL', head: "Don't Bin It. Fix It!", pic: 'light shirt', b: `
V Is|S your lamp|C broken?|V Has|S your bag|V lost|O a strap?=燈壞了？袋子的帶斷了？
V Bring|O it|A to our Repair Cafe|- and|V learn|N to *mend* it yourself.=帶來我們的維修 Cafe，學習自己修理。
S Our volunteers|V can help|M with clothes, toys, bikes and small machines.=義工可以幫忙修理衣服、玩具、單車和小機器。
S The help|V is|C free,|- but|S new parts|V are|C *extra*.=幫忙免費，不過新零件另外收錢。

M Last month,|S people|V brought in|O 83 things,|- and|S 61 of them|V went|A home|C working.=上個月大家帶來了 83 件，61 件修好了回家。
S Nothing|V is|C too old.|S Anything *beyond repair*|V is taken apart,|- and|S we|V use|O the good pieces|M again.=多舊都可以。修不好的就拆開，好的零件再用。
M First Sunday of the month,|M 2 to 5 p.m.=每月第一個星期日，下午兩點到五點。
V Come|M early:|S we|V stop *taking in*|O things|M at four.=早點來：四點之後就不收東西。`,
        w: [['mend', 22, ['修好', '買過', '借'], 'broken|Repair', '東西壞了，帶去維修：結果就是修好。'], ['extra', 15, ['另外收錢', '免費', '很多'], 'free, but', 'but 轉彎：幫忙免費，零件就不是。'], ['beyond repair', 27, ['修不了', '很容易修', '剛剛修好'], 'taken apart', 'beyond ＝過了界：過了還可以修的那條界。'], ['taking in', 25, ['收東西', '拿走', '看電影'], 'Come early', 'in ＝進來：把大家的東西收進來。']],
        q: [['這個活動做什麼？', '教你修好壞東西', '賣二手衣服', '吃飯聚會', 1], ['什麼要付錢？', '新零件', '義工幫忙', '入場', 3], ['四點半才帶東西來會怎樣？', '他們不收', '照樣修理', '收貴一點', 7]] },
      { k: 'news', t: '四十五個垃圾桶', head: 'The Town With 45 Bins', pic: 'home tree', b: `
S Kamikatsu|V is|C a small mountain town|A in the west of Japan.=上勝町是日本西部山裏的小鎮。
S It|V has|O about 1,400 people|- and|O no rubbish trucks.=大約有 1,400 人，沒有垃圾車。
S People|V *sort*|O their own waste|A into 45 kinds|- and|V take|O it|A to a centre.=居民自己把垃圾分成 45 類，再拿去中心。
S Bottles|V are washed,|S paper|V is *tied up*,|- and|S even bottle tops|V have|O their own box.=瓶子要洗，紙要綁好，連瓶蓋也有自己的箱子。

M Until the late 1990s,|S the town|V burned|O almost everything.=直到九十年代末，小鎮差不多什麼都燒。
- Then|S new rules|V made|O that|C too expensive,|- and|S people|V had to *come up with*|O another plan.=然後新規定令燒垃圾太貴，大家要想出新辦法。
M At first,|S many|V *complained*|A about the extra work.=一開始很多人投訴工作多了。
M Today,|S the town|V recycles|O about 80% of its waste.|S Japan *as a whole*|V recycles|O 20%.=今天它回收大約八成垃圾，整個日本只有兩成。
S There|V is|C also a shop with no prices.|V Leave|O what you do not need,|- and|V take|O what you like.=還有一家沒有價錢牌的店：放下你不要的，拿走你喜歡的。
S Not every town|V can copy|O this,|- but|S it|V makes|O you|V think|M about your own bin.=不是每個鎮都學得到，但會令你想想自己的垃圾桶。`,
        w: [['sort', 8, ['分類', '一種', '收買'], 'into 45 kinds', 'sort 平時是「種類」。後面 into 45 kinds，就是分類。'], ['tied up', 25, ['綁好', '很忙', '撕破'], 'Bottles are washed', '瓶子洗好，紙就綁緊。up ＝全部做好。'], ['come up with', 25, ['想出', '走上去', '跟着'], 'too expensive|another plan', '舊方法太貴，要想出新計劃。'], ['complained', 10, ['投訴', '讚好', '幫忙'], 'the extra work', '工作多了，一開始當然不開心。'], ['as a whole', 7, ['整體來說', '一個洞', '一半'], '20%', '一個鎮和整個國家比：整體。']],
        q: [['小鎮有什麼特別？', '垃圾分做 45 類', '沒有人住', '每天燒垃圾', 2], ['為什麼他們開始這樣做？', '燒垃圾變得太貴', '想出名', '垃圾車壞了', 5], ['沒有價錢牌的店怎樣運作？', '放下不要的，拿走喜歡的', '買一送一', '用膠瓶換錢', 8]] }
    ],
    /* 29 科技 */
    [
      { k: 'forum', t: '用 AI 做功課', from: 'ParentTalk', head: 'My son uses AI for homework. Help!', heads: [['Kelly', '3 h', 52], ['Peter', '2 h', -4], ['Grace', '1 h', 87]], pic: 'pen question', b: `
S My son|V asked|O an AI|N to write his whole essay.=我的兒子叫 AI 幫他寫完整篇作文。
S He|V got|O an A,|- but|S he|V cannot explain|O one line of it.=他拿了 A，但一句都解釋不了。
S What|V would|S you|V do?=換作是你會怎樣做？

- *Calm down*.|S We|V all copied|A from books|M when we were young.=冷靜一點，我們小時候也抄書。
S AI|V is|C just a faster book.|S Schools|V should *get over* it.=AI 只不過是快一點的書，學校應該接受它算了。

S I|V teach|O English.|S Peter|V has|O a point,|- but|S he|V forgets|O something.=我是教英文的。Peter 有一點道理，但他漏了一樣東西。
S Copying from a book|V takes|O time,|- so|S you|V *pick up*|O a few words|M along the way.=抄書要時間，所以過程中你會學到幾個字。
M With AI,|S a child|V can *hand in*|O a page|M without reading it.=用 AI，小孩可以看都不看就交功課。
V Let|O him|V use|O it,|- then|V ask|O him|V to explain|O every line|A to you.=讓他用，之後叫他逐句解釋給你聽。`,
        w: [['Calm down', 25, ['冷靜一點', '下樓', '大聲一點'], 'We all copied', 'down ＝向下：把怒火降下來。'], ['get over', 25, ['接受了他', '跨過一道牆', '完成'], 'just a faster book', 'over ＝過去了：不要再介意。'], ['pick up', 7, ['學到', '撿起', '接人'], 'a few words', '後面是「幾個字」：不是收拾東西，是學到。'], ['hand in', 25, ['交', '舉手', '藏起來'], 'a page', 'in ＝送到老師那裏：交功課。']],
        q: [['他們在討論什麼？', '小孩用 AI 做功課', '哪家學校好', '怎樣買書', 0], ['誰最不擔心？', 'Peter', 'Kelly', 'Grace', 4], ['Grace 建議怎樣？', '讓他用，但要逐句解釋', '禁止他用', '轉學校', 8]] },
      { k: 'shop', t: '掃地機械人', from: 'TechTalk', head: 'Dusty 3 Robot Cleaner', who: 'by Leo Fok', star: 3, pic: 'home smile', b: `
S The Dusty 3|V is|C small, quiet and *sleek*.=Dusty 3 小小的、很安靜、很時尚。
S It|V learns|O your home|M in ten minutes|- and|V never *bumps into*|O the sofa.=十分鐘就認得你的家，從來不會撞到沙發。
- However,|S carpets|V are|C a *nightmare*.|S It|V gets|C stuck|M every single time.=不過地毯就是噩夢，每次都卡住。
S The app|V is|C *clunky*, too.|S It|V took|I me|O six tries|V to log in.=那個 app 又難用，我試了六次才登入。

S The company|V says|N help is on the way.|S They|V said|O that|M in March, too.=公司說很快會改善。他們三月也這樣說。
- Is it worth $2,400?=值不值 $2,400？
M If your floor is wood,|V *go for it*.|M If not,|V save|O your money.=如果你家是木地板，買吧。否則，省下錢。`,
        w: [['sleek', 29, ['時尚', '笨重', '吵'], 'small, quiet', '和「小、安靜」排在一起：也是讚。'], ['bumps into', 22, ['撞到', '洗乾淨', '跳上'], 'It learns your home', '認得家裏的位置，結果就不會撞到東西。'], ['nightmare', 29, ['很大麻煩', '很享受', '很便宜'], 'It gets stuck', '每次卡住：是彈。'], ['clunky', 29, ['難用', '很快', '很漂亮'], 'six tries', '登入要試六次，一定是彈。'], ['go for it', 17, ['儘管買吧', '走去那裏', '不要買'], 'If not, save your money', '不適合就省下，剛好適合就買吧。']],
        q: [['他最後怎樣建議？', '木地板才值得買', '人人都應該買', '完全不要買', 6], ['機器最怕什麼？', '地毯', '木地板', '沙發', 2], ['他相信公司很快會改善嗎？', '不太相信', '很相信', '他沒有提', 4]] },
      { k: 'mail', t: '資料外洩', from: 'ShopNest', sub: 'Important: please read', pic: 'key question', b: `
- Dear customer,=親愛的客人：

M On 12 May,|S someone|V *broke into*|O one of our computers.=五月十二號，有人入侵了我們的一部電腦。
S They|V saw|O names, emails and phone numbers,|- but|O no passwords or card details.=他們看到姓名、電郵和電話，但沒有密碼和卡資料。
S We|V closed|O the computer|M within an hour|- and|V called|O the police.=我們一個小時內關掉電腦，也報了警。

- What should you do?=你應該怎樣做？
S You|V do not have to change|O your password,|- but|S it|V is|C a good idea.=不一定要改密碼，但改了好一點。
V *Watch out for*|O calls and emails|D that seem to come from us.=小心好像是我們打來、寄來的電話和電郵。
S We|V will never ask|I you|O for money or a code.=我們永遠不會問你要錢或者驗證碼。
M *When in doubt*,|V *hang up*|- and|V call|O the number on your receipt.=有懷疑的話，掛線，再打收據上的電話。
S We|V are|C truly sorry|- and|V want to *win back*|O your trust.=我們真心抱歉，想贏回你的信任。

- The ShopNest team=ShopNest 團隊`,
        w: [['broke into', 25, ['入侵了', '弄壞了', '修理了'], 'They saw names|called the police', 'into ＝進去裏面：硬進去，所以要報警。'], ['Watch out for', 25, ['小心', '看錶', '等人'], 'that seem to come from us', '有人假扮他們，所以叫你小心。'], ['When in doubt', 7, ['有懷疑的時候', '一定要', '有空的時候'], 'seem to come from us', 'doubt ＝懷疑。不知道是真還是假的時候。'], ['hang up', 25, ['掛線', '掛起衣服', '等一會兒'], 'call the number', '掛了線，才再打正確的電話。'], ['win back', 25, ['贏回', '退貨', '輸了'], 'truly sorry', 'back ＝回：失去了你的信任，想取回。']],
        q: [['這封 email 告訴你什麼？', '有人偷看了客人資料', '你中了獎', '你要付錢', 1], ['哪樣沒有被人看到？', '密碼', '電話號碼', '電郵', 2], ['有人自稱 ShopNest 問你要驗證碼，怎樣做？', '掛線，打收據上的電話', '立刻給他', '回覆電郵', 8]] },
      { k: 'line', t: '電動車多了多少', head: 'Quiet Cars, Fast Change', cap: 'Electric cars in every 100 new cars sold in the world', pre: '', pic: 'car graph', b: `
M In 2020,|S only four in every hundred new cars|V were|C electric.=2020 年，每一百輛新車只有四輛是電動。
M Four years later,|S it|V was|C more than one in five.=四年後，五輛裏超過一輛。

# 2020|4=2020 年，每 100 輛有 4 輛
# 2021|9=2021 年，每 100 輛有 9 輛
# 2022|14=2022 年，每 100 輛有 14 輛
# 2023|18=2023 年，每 100 輛有 18 輛
# 2024|22=2024 年，每 100 輛有 22 輛

S Cheaper batteries|V are|C the *driving force*|A behind the change.=電池便宜了，是背後的推動力。
S Drivers|V save|O money on oil,|- and|S cities|V *benefit from*|O cleaner air.=司機省下油錢，城市就有乾淨一點的空氣。
- Still,|S not everyone|V is|C *convinced*.=不過不是人人都信服。
S Charging|V takes|M longer than buying petrol,|- and|S old batteries|V are|C hard to *dispose of*.=充電比加油久，舊電池又難處理。
M For people in tall buildings,|S finding a plug|V can be|C the hardest part of all.=對住高樓的人來說，找插頭可能才是最難。`,
        w: [['driving force', 17, ['推動力', '開車技術', '警察'], 'behind the change', '不關開車的事：在後面推動改變的力。'], ['benefit from', 7, ['得到好處', '埋怨', '付錢'], 'cleaner air', '空氣乾淨了，城市有好處。'], ['convinced', 15, ['信服', '開車', '擔心'], 'Still', 'Still 轉彎：前面說好處，後面有人不信。'], ['dispose of', 19, ['扔掉，處理', '買回來', '充電'], 'old batteries', '說舊電池，煩惱就是怎樣扔掉。']],
        q: [['這篇文章在說什麼趨勢？', '電動車越來越多', '油價跌了', '單車多了', 1], ['2022 年每一百輛新車，多少輛是電動？', '14', '9', '22', 4], ['住高樓的人最煩惱什麼？', '找地方充電', '沒有車牌', '太吵', 11]] },
      { k: 'news', t: '聲音是假的', head: 'It Sounded Like My Daughter', pic: 'phone question', b: `
- "Mum, I've had an accident.|S I|V need|O money|M *right away*."=「媽媽，我撞了車，立刻要錢。」
S Mrs Lam|V knew|O that voice.|S It|V was|C her daughter's.=林太太認得那把聲音，是她的女兒。
S She|V was about to send|O $40,000|M when her real daughter walked in.=她快要匯出四萬元，真的女兒就走進來。
S The voice on the phone|V was|C a machine.=電話裏的聲音，原來是機器。

M Today,|S a computer|V can copy|O a voice|M from a few seconds of video.=現在電腦用幾秒錄音就能複製一把聲音。
S The *fake*|V sounds|C so real|N that even family members *fall for* it.=假聲音真得連家人也會中招。
S You|V cannot always hear|O the difference,|- but|S you|V can protect|O yourself.=你未必聽得出分別，但可以保護自己。

- First,|V *agree on*|O a secret word|A with your family.=第一，和家人約定一個暗號。
- Second,|V slow down.|S Anyone who *rushes* you|V is|C probably lying.=第二，慢慢來。催你的人多數說謊。
- Third,|V hang up|- and|V call|O the number you know.=第三，掛線，再打你認識的電話。
S The machines|V are getting|C better,|- so|S we|V must, too.=機器越來越厲害，所以我們也要。`,
        w: [['right away', 7, ['立刻', '走開', '明天'], 'an accident', '撞了車這麼急，要錢當然是立刻要。'], ['fake', 20, ['假東西', '魚', '那首歌'], 'can copy a voice', 'the fake 指上一句複製出來的那把聲音。'], ['fall for', 25, ['中招，相信了', '跌傷', '喜歡秋天'], 'sounds so real', '假聲音太像真，結果連家人也相信了。'], ['agree on', 7, ['約定', '反對', '唱出'], 'with your family', '和家人一起決定一個暗號。'], ['rushes', 15, ['催', '幫', '多謝'], 'slow down', '叫你慢一點，相反的那邊就是有人催你。']],
        q: [['這篇文章想你小心什麼？', 'AI 假扮別人聲音的騙案', '唱歌太大聲', '亂過馬路', 5], ['林太太為什麼沒有付錢？', '真的女兒走了進來', '銀行關門', '她沒有錢', 2], ['哪樣不是這篇文章教的方法？', '立刻匯錢', '約定暗號', '掛線再打過去', 9]] }
    ],
    /* 30 名作 */
    [
      { k: 'tale', t: '北風和太陽', from: 'An old Greek story, told again', head: 'The Wind and the Sun', pic: 'sun leaf', b: `
S The Wind and the Sun|V *fell out*|A over which of them was stronger.=北風和太陽吵翻了，爭論誰更厲害。
M Just then,|S a traveller|V came|A down the road|A in a thick coat.=就在那時，有一個穿着厚外套的旅人走過來。
S "The one who gets his coat off|V wins,"|V said|S the Sun.=「誰令他脫外套，誰就贏，」太陽說。

S The Wind|V went|M first.|S He|V blew|M as hard as he could.=北風先試，他用盡力氣吹。
- But the harder he blew,|- the tighter|S the man|V *held on to*|O his coat.=但他越大力吹，旅人就越抓緊外套。
M At last,|S the Wind|V gave up.=最後北風放棄了。

- Then|S the Sun|V came out|- and|V smiled.=接着太陽出來，笑了笑。
S The air|V *grew*|C warm.|S The man|V opened|O his coat,|- and soon|S he|V *took it off*.=空氣變暖了。旅人打開外套，很快就脫下了。
- Never once|V did|S the Sun|V raise|O his voice.=從頭到尾，太陽沒有大聲過一句。
S A gentle word|V can do|O what a loud one cannot.=溫柔的一句，可以做到大聲做不到的事。`,
        w: [['fell out', 25, ['吵翻了', '跌了出去', '談妥了'], 'which of them was stronger', '爭論誰厲害：fall out ＝吵翻。'], ['held on to', 25, ['捉緊', '放手', '舉起'], 'the tighter', 'on ＝繼續不放：抓緊外套。'], ['grew', 8, ['變得', '種', '長大'], 'warm', 'grow 平時是「長大」。後面跟 warm，就是變得。'], ['took it off', 25, ['脫下了', '起飛了', '穿回'], 'opened his coat', 'off ＝離開身體：把外套脫下。']],
        q: [['這個故事教我們什麼？', '溫柔比用力好', '不要穿外套', '風最厲害', 9], ['北風為什麼輸？', '越吹，那個人捉得越緊', '他不肯吹', '旅人沒有外套', 4], ['太陽怎樣贏？', '令空氣變暖', '大聲罵人', '下雨', 7]] },
      { k: 'speech', t: '夜班的多謝', from: 'HARBOUR HOSPITAL', head: 'Thank You, Night Shift', pic: 'mic cup', b: `
- Ladies and gentlemen,|- good evening.=各位來賓，晚安。
M Thirty years ago,|S I|V *turned up*|A at this hospital|M with a bucket|- and|M no idea what to do.=三十年前，我拿着水桶來到這家醫院，不知道做什麼好。
S A nurse|V *took pity on*|O me|- and|V showed|I me|O the way to the kitchen.=有一個護士可憐我，帶我去廚房。
S Her name|V is|C Rose,|- and|S she|V is sitting|A over there.=她叫 Rose，就坐在那邊。

- Never|V have|S I|V met|O such *tireless* people.=我從未見過這麼不知疲倦的人。
S You|V work|M while the city sleeps,|- and|S hardly anyone|V sees|O it.=城市睡覺的時候你們工作，幾乎沒有人看見。
- So|V let|O me|V say|O it|M tonight:|S I|V saw|O it.=所以今晚讓我說：我看見。
S I|V am not|C good with words.|S My job|V was|N to keep the floors clean.=我不會說話，我的工作是把地板抹乾淨。
- But|M if the floor is clean,|S nobody|V falls,|- and|S that|V *counts for something*.=但地板乾淨就沒有人跌傷，這也有價值。
V Please *raise*|O your cups|A to the night shift.=請舉杯，敬夜班。`,
        w: [['turned up', 25, ['來到', '調高', '離開'], 'at this hospital', 'up ＝出現：三十年前來到這裏。'], ['took pity on', 26, ['可憐', '取笑', '生氣'], 'showed me the way', '他不認識路，護士肯帶他去：可憐他。'], ['tireless', 2, ['不知疲倦', '很累', '沒有輪胎'], 'work while the city sleeps', 'tire（累）＋ less（沒有）＝不知疲倦。'], ['counts for something', 17, ['有價值', '數到十', '很貴'], 'nobody falls', '不是數數：令人不會跌傷，有意義。'], ['raise', 8, ['舉起', '加薪', '養大'], 'your cups', 'raise 有幾個意思。後面是杯：舉起。']],
        q: [['說話的人以前做什麼？', '清潔', '醫生', '護士', 7], ['他想多謝誰？', '夜班的同事', '廚房的職員', '醫院老闆', 9], ['Rose 是誰？', '當年幫過他的護士', '他太太', '廚師', 2]] },
      { k: 'shop', t: '書評', from: 'BookTalk', head: 'Around the World in Eighty Days', who: 'by Anna', star: 4, pic: 'globe clock', b: `
S Jules Verne|V wrote|O this book|M in 1873,|- yet|S it|V still runs|M like a fast train.=凡爾納 1873 年寫這本書，但現在讀起來像一列快車。
S Mr Fogg|V is|C a rich man who hates being late.|S He|V *bets*|O half his money|N that he can go round the world in eighty days.=霍格先生是很討厭遲到的有錢人。他用一半身家打賭，八十天可以環遊世界。
S He|V *sets out*|M the same night,|M with his servant and a bag full of cash.=他當晚就出發，帶着僕人和一袋現金。
- But|S a policeman|V is|C *on his tail*.|S He|V is|C sure that Mr Fogg robbed a bank.=但有一個警察跟着他，肯定霍格先生打劫了銀行。

S Some of the ideas about other countries|V are|C old and unfair,|- and|S I|V did not enjoy|O those pages.=有些說其他國家的觀念又舊又不公平，那幾頁我不喜歡。
- But|S the last ten pages|V are|C a *masterpiece*.=但最後十頁是傑作。
S I|V thought|N I knew the ending.|S I|V was|C wrong.=我以為猜到結局，卻猜錯了。`,
        w: [['bets', 22, ['打賭', '借', '弄丟了'], 'that he can go round the world', '用一半身家說自己做得到：打賭。'], ['sets out', 25, ['出發', '放出來', '睡覺'], 'the same night', 'out ＝出去：即晚出發。'], ['on his tail', 17, ['跟着他', '坐在後面', '幫他的忙'], 'robbed a bank', '人沒有尾巴。警察懷疑他，一直跟着。'], ['masterpiece', 2, ['傑作', '一件東西', '敗筆'], 'the last ten pages', 'master（大師）＋ piece（作品）＝傑作。']],
        q: [['寫的人覺得這本書怎樣？', '好看，結局想不到', '很悶', '看不懂', 5], ['為什麼警察跟着霍格？', '以為他打劫銀行', '他遲到', '他沒有買票', 3], ['他不喜歡哪部分？', '有些舊觀念不公平', '結局', '那本書太短', 4]] },
      { k: 'poem', t: '詩：晚上的巴士', from: '', head: 'Night Bus', pic: 'bus moon', b: `
S The last bus|V *pulls out*|A of the town,=尾班車駛離小鎮，
S The shops|V have|O their shutters rolled down.=店鋪都拉下了閘。
S A boy|V *leans*|O his head|A on the glass,=有一個男孩把頭靠在玻璃上，
- And|S the street lamps|V are|C stars|M as they pass.=街燈經過，好像一顆顆星星。

S The driver|V *hums*|O a song from his youth,=司機哼着年輕時的歌，
S Half of it|V is|C lost,|S half of it|V is|C truth.=一半忘記，一半是真。
S An old woman|V *counts out*|O her change.=有一個婆婆逐個數零錢。
S The night|V feels|C both friendly and strange.=這晚又親切又陌生。

S Nobody|V speaks,|- and|S nobody|V knows=沒有人作聲，也沒有人知道，
- How far|S every other one|V goes.=其他人要去多遠。
- But|S we|V lean|A the same way|A at each *bend*,=但每個彎，我們都側向同一邊，
- Like strangers|D who might be a friend.=好像可能會做朋友的陌生人。`,
        w: [['pulls out', 25, ['駛離', '拉出來', '停下'], 'The last bus', '巴士 pull out ＝駛出去，離開小鎮。'], ['leans', 22, ['靠着', '撞破', '洗'], 'on the glass', '頭在玻璃上：靠着。'], ['hums', 26, ['哼着', '握着', '罵'], 'a song', '和「歌」做朋友，嘴巴不用張開：哼。'], ['counts out', 25, ['逐個數', '數漏', '扔掉'], 'her change', 'change 是零錢：逐個拿出來數。'], ['bend', 19, ['彎位', '車站', '橋'], 'we lean the same way', '車子轉彎，每個人才會側向一邊。']],
        q: [['這首詩在說什麼？', '尾班車上的人', '早上上班', '開車比賽', 0], ['車上的人互相認識嗎？', '不認識', '很熟', '是一家人', 8], ['最後兩句想說什麼？', '陌生人之間也有些連繫', '車子壞了', '他們打架', 10]] },
      { k: 'speech', t: '夜校畢業演講', from: 'CITY COLLEGE EVENING SCHOOL', head: 'The Last Lesson', pic: 'cap star', b: `
- Good evening, friends.=各位朋友，晚安。
M Two years ago,|S I|V could not read|O a letter from my son's school.=兩年前，我連兒子學校的信也看不懂。
S I|V *made up*|O an excuse|- and|V asked|O him|N to read it to me.=我作了一個藉口，叫他讀給我聽。
S He|V was|C nine.|S He|V knew.=他九歲，他知道的。

M That night,|S I|V signed up for|O this class.=那晚我就報了這個班。
- Not once|V did|S our teacher|V laugh|A at our mistakes,|- and|S we|V made|O plenty.=老師一次都沒有笑過我們的錯，而我們錯過很多。
S She|V taught|I us|N to guess, to look around the word, and to *keep going*.=她教我們猜，看生字四周，然後繼續讀下去。
S "You|V do not need|O every star,"|S she|V said,|- "to *find your way* home."=「不用看到每顆星星，」她說：「也找得到路回家。」

M Last week,|S a new letter|V came,|- and|S I|V read|O it|A to my son.=上星期有一封新信來，我讀了給兒子聽。
S It|V said|N that he had won a prize for reading.=那封信說他拿了閱讀獎。
S I|V had to stop|M *halfway*,|- and|M not because of the English.=我讀到一半要停下，不是因為英文難。
S The door|V is|C open|M now.|V Let us not *hang about*.|- Thank you.=那道門現在開了，不要站在這裏。多謝。`,
        w: [['made up', 25, ['作出來', '化了妝', '和好了'], 'an excuse', '後面是藉口：作出來的。'], ['keep going', 7, ['繼續下去', '走了去', '停下'], 'to guess, to look around the word', '猜完、看完四周，不要停。'], ['find your way', 17, ['找到路', '迷路', '建一條路'], 'every star|home', '用星星做比喻：不用全懂，也去得到目的地。'], ['halfway', 2, ['一半的時候', '半價', '開始之前'], 'had to stop', 'half（一半）＋ way（路）＝中途。'], ['hang about', 25, ['站在這裏不動', '掛起', '出發'], 'The door is open', '門開了，不要還站在這裏：走出去吧。']],
        q: [['說話的人是誰？', '讀完夜校的家長', '她的兒子', '老師', 4], ['老師教他怎樣讀英文？', '不懂就猜，繼續讀', '逐個字查字典', '背熟所有字', 6], ['他為什麼讀到一半停下？', '太感動', '不懂那些字', '兒子叫他停', 10]] }
    ]
  ];

  const words = [
    /* 25 群組 */
    [
      { n: '答應還是推', w: ['count me in|-|算我一份|Count me in for Saturday.|星期六算我一份。', 'sort out|V|處理好|I will sort out the tickets.|我會處理好門票。', 'look forward to|V|很期待|We look forward to the trip.|我們很期待這個旅行。', 'it depends|-|看情況|It depends on the weather.|要看天氣。', 'never mind|-|沒關係|Never mind, we can go next week.|沒關係，下星期去都可以。', 'change your mind|V|改變主意|You can change your mind later.|你之後可以改變主意。', 'let down|V|令人失望|I will not let down my team.|我不會令隊友失望。', 'make sure|V|確保|Make sure you bring water.|記得一定要帶水。'] },
      { n: '約人', w: ['hang out|V|一起玩|We hang out every Friday.|我們逢星期五一起玩。', 'catch up|V|敘舊；追回|Let us catch up over coffee.|喝咖啡敘敘舊吧。', 'show up|V|出現，來到|Did Ken show up last night?|Ken 昨晚有沒有來到？', 'end up|V|最後變成|We always end up at the same cafe.|我們最後每次也去同一家 cafe。', 'pick up|V|接；撿起；學到|I will pick up the cake.|我會去拿蛋糕。', 'drop off|V|放下；送到|Can you drop off the keys?|你可以把鑰匙送過來嗎？', 'on my way|M|正在來|I am on my way.|我正在來。', 'set off|V|出發|We set off at eight.|我們八點出發。'] },
      { n: '聊天字', w: ['mention|V|提起|Do not mention the party.|不要提起那個派對。', 'option|O|選擇|We have another option.|我們還有另一個選擇。', 'decision|O|決定|That was a hard decision.|那個決定很難做。', 'probably|M|多數，可能|It will probably rain.|多數會下雨。', 'definitely|M|一定|I will definitely come.|我一定會來。', 'available|C|有空；可以用|Are you available on Sunday?|你星期日有空嗎？', 'reply|V|回覆|Please reply by noon.|請中午前回覆。', 'plenty of|D|很多|We have plenty of time.|我們有很多時間。'] },
      { n: '湊錢', w: ['split|V|分開；平分|Let us split the bill.|我們平分帳單吧。', 'owe|V|欠|I owe you fifty dollars.|我欠你五十元。', 'pay back|V|還錢|I will pay back the money.|我會還錢。', 'work out|V|計算清楚；想通|We need to work out the cost.|我們要計算清楚多少錢。', 'add up|V|加起來|Add up all the numbers.|把所有數字加起來。', 'each other|O|互相|We help each other.|我們互相幫忙。', 'in total|M|總共|It is $600 in total.|總共六百元。', 'in advance|M|預先|Please pay in advance.|請預先付錢。'] }
    ],
    /* 26 求職 */
    [
      { n: '請人廣告', w: ['look for|V|正在找|We look for people who care.|我們找有心的人。', 'experience|O|經驗|She has ten years of experience.|她有十年經驗。', 'previous|D|之前的|My previous boss was kind.|我之前的老闆人很好。', 'position|O|職位|This position is full-time.|這個職位是全職。', 'responsibility|O|責任|Safety is my responsibility.|安全是我的責任。', 'salary|O|薪金|The salary is good.|薪金不錯。', 'benefit|O|福利；好處|Free lunch is a benefit.|免費午餐是一項福利。', 'good at|C|擅長|He is good at fixing things.|他很會修理東西。'] },
      { n: '寫履歷', w: ['in charge of|C|負責管|I am in charge of the kitchen.|我負責管理廚房。', 'deal with|V|處理|I deal with customers every day.|我每天都要應付客人。', 'set up|V|設立；裝好|They set up a small shop.|他們開了一家小店。', 'carry out|V|進行|We carry out safety checks.|我們會進行安全檢查。', 'take over|V|接手|Who will take over the shop?|誰會接手店鋪？', 'achieve|V|做到（目標）|You can achieve your goal.|你能達到你的目標。', 'organise|V|安排，組織|She will organise the party.|她會安排派對。', 'successful|C|成功|The event was successful.|活動很成功。'] },
      { n: '面試', w: ['interview|O|面試；訪問|My interview is at ten.|我十點面試。', 'used to|V|以前經常|I used to drive a taxi.|我以前開的士。', 'would rather|V|寧願|I would rather work at home.|我寧願在家工作。', 'pressure|O|壓力|She works well under pressure.|她有壓力也做得很好。', 'strength|O|強項；力氣|Patience is my strength.|有耐性是我的強項。', 'weakness|O|弱點|Everyone has a weakness.|人人都有弱點。', 'situation|O|情況|This is a difficult situation.|這個情況很棘手。', 'take part in|V|參加|Did you take part in the race?|你有沒有參加比賽？'] },
      { n: '入職', w: ['colleague|S|同事|My colleague helped me.|我的同事幫了我。', 'schedule|O|時間表|Check the schedule first.|先看時間表。', 'as well as|-|和，還有|She speaks French as well as English.|她會英文，還會法文。', 'get along with|V|合得來|I get along with my boss.|我和老闆合得來。', 'take on|V|承擔，接受|Do not take on too much work.|不要接這麼多工作。', 'hand in|V|交|Hand in the form by Friday.|星期五之前交表格。', 'opportunity|O|機會|This is a great opportunity.|這是很好的機會。', 'overtime|O|加班|We get paid for overtime.|我們加班有錢收。'] }
    ],
    /* 27 申請 */
    [
      { n: '填表', w: ['fill in|V|填寫|Please fill in this form.|請填寫這張表。', 'capital letters|O|大楷|Write your name in capital letters.|用大楷寫你的名字。', 'attach|V|附上|Please attach a photo.|請附上一張照片。', 'identity|O|身份|We must check your identity.|我們要核對你的身份。', 'purpose|O|目的|What is the purpose of your visit?|你來的目的是什麼？', 'section|A|部分|Skip this section.|跳過這部分。', 'complete|V|填好；完成|Complete both pages.|兩頁都要填好。', 'provide|V|提供|Please provide your address.|請提供你的地址。'] },
      { n: '簽證', w: ['visa|O|簽證|Do I need a visa?|我需要簽證嗎？', 'valid|C|有效|My passport is still valid.|我的護照還有效。', 'according to|M|根據|According to the rules, you must sign.|根據規矩，你一定要簽名。', 'check in|V|登記入住；報到|We check in at three.|我們三點登記入住。', 'abroad|A|在外國|My son studies abroad.|我的兒子在外國讀書。', 'document|O|文件|Bring every document.|所有文件都要帶。', 'as long as|M|只要|Stay as long as you like.|你想留多久都可以。', 'entry|O|入境；入場|Entry is free for children.|小孩免費入場。'] },
      { n: '保險', w: ['insurance|O|保險|Do you have travel insurance?|你有旅遊保險嗎？', 'claim|V|索償；自己說|You can claim for a lost bag.|不見了行李可以索償。', 'cover|V|包；遮住|Does it cover my phone?|包括我的電話嗎？', 'risk|O|風險|There is a small risk.|有一點風險。', 'belongings|O|隨身物品|Look after your belongings.|看着你的隨身物品。', 'break down|V|壞了；分解|Old cars often break down.|舊車經常壞。', 'make up for|V|補償|We will make up for the delay.|我們會補償延誤。', 'in case|M|以防|Take a coat in case it rains.|帶外套，以防下雨。'] },
      { n: '條款小字', w: ['apart from|M|除了|Apart from Monday, we open every day.|除了星期一，我們每天開。', 'no longer|M|不再|He no longer works here.|他不再在這裏工作。', 'up to|M|最多，直到|You can bring up to two bags.|你最多可以帶兩個袋子。', 'at least|M|最少|Sleep at least seven hours.|最少睡七個小時。', 'whether|-|是不是；無論|I wonder whether it is true.|不知道是不是真的呢。', 'exception|O|例外|There is only one exception.|只有一個例外。', 'subject to|C|可能會；要視乎|Prices are subject to change.|價錢可能會改。', 'in full|M|全數|Pay the bill in full.|把帳單全數付清。'] }
    ],
    /* 28 地球 */
    [
      { n: '天災', w: ['flood|S|水浸|The flood closed the road.|水浸封了路。', 'drought|S|旱災|The drought lasted two years.|旱災維持了兩年。', 'earthquake|S|地震|The earthquake woke everyone.|地震令所有人都醒了。', 'warning|O|警告|Did you hear the warning?|你聽到警告嗎？', 'die out|V|絕種|Many birds may die out.|很多鳥可能會絕種。', 'run out of|V|用光了|We may run out of water.|我們可能會用完水。', 'at risk|C|有危險|Millions of homes are at risk.|幾百萬個家有危險。', 'shut down|V|關閉|They had to shut down the airport.|他們要關閉機場。'] },
      { n: '垃圾', w: ['rubbish|O|垃圾|Put the rubbish outside.|把垃圾放在外面。', 'recycle|V|循環再造|We recycle paper and glass.|我們回收紙和玻璃。', 'reuse|V|再用|You can reuse this bag.|這個袋子可以再用。', 'get rid of|V|扔掉，擺脫|How can I get rid of this sofa?|我怎樣扔掉這張沙發？', 'cut down on|V|減少|We must cut down on plastic.|我們要少用塑膠。', 'give away|V|送走|I give away old clothes.|我會把舊衣服送出去。', 'container|A|容器|Bring your own container.|自備容器。', 'second-hand|C|二手|My desk is second-hand.|我的桌子是二手的。'] },
      { n: '動物', w: ['creature|S|生物|What a strange creature!|很古怪的生物！', 'nest|A|巢|The bird sits on its nest.|那隻鳥坐在巢上面。', 'insect|S|昆蟲|An insect has six legs.|昆蟲有六隻腳。', 'wing|O|翅膀|One wing was hurt.|有一隻翅膀受了傷。', 'hunt|V|打獵，捕食|Cats hunt at night.|貓晚上出來捕食。', 'feed on|V|吃…為生|Owls feed on mice.|貓頭鷹吃老鼠為生。', 'look after|V|照顧|Who will look after the dog?|誰會照顧那隻狗？', 'survive|V|生存下來|Few plants survive here.|很少植物在這裏能生存。'] },
      { n: '長文常客', w: ['gradually|M|慢慢，逐步|The sky gradually turned pink.|天色慢慢變粉紅。', 'particular|D|特定，某個|Is there a particular reason?|有特別原因嗎？', 'various|D|各種|We grow various vegetables.|我們種各種蔬菜。', 'solution|O|解決方法|There is a simple solution.|有一個簡單的解決方法。', 'impact|O|影響|Plastic has a big impact on fish.|塑膠對魚影響很大。', 'due to|M|因為|The match stopped due to rain.|因為下雨，球賽停了。', 'in order to|M|為了|I run in order to stay fit.|我跑步是為了保持健康。', 'a number of|D|好幾個|A number of shops are closed.|有好幾家店鋪關了。'] }
    ],
    /* 29 科技 */
    [
      { n: '人工智能', w: ['artificial intelligence|S|人工智能|Artificial intelligence can write songs.|人工智能會寫歌。', 'technology|S|科技|Technology changes fast.|科技變得很快。', 'develop|V|開發；發展|They develop new games.|他們開發新遊戲。', 'process|O|過程|It is a slow process.|這個過程很慢。', 'pattern|O|規律；花紋|Can you see the pattern?|你看到規律嗎？', 'accurate|C|準確|The map is accurate.|那張地圖很準確。', 'rely on|V|依靠|Do not rely on your phone.|不要依靠電話。', 'figure out|V|想通，弄清楚|I cannot figure out this machine.|我弄不清楚這部機器怎樣用。'] },
      { n: '電動車', w: ['electric|D|電動|An electric bus is quiet.|電動巴士很安靜。', 'vehicle|S|車輛|No vehicle may park here.|任何車輛都不准停泊在這裏。', 'distance|O|距離|The distance is ten miles.|距離是十英里。', 'efficient|C|有效率|The new engine is efficient.|新引擎很有效率。', 'speed up|V|加快|This will speed up the work.|這樣會加快進度。', 'slow down|V|減慢|Please slow down near schools.|近學校請慢駛。', 'take off|V|起飛；脫下|The plane will take off soon.|飛機快要起飛。', 'go wrong|V|出錯|What can go wrong?|會出什麼錯呢？'] },
      { n: '網上討論', w: ['in my opinion|M|我認為|In my opinion, it is too long.|我認為太長了。', 'to be honest|M|老實說|To be honest, I did not read it.|老實說，我沒有看。', 'make sense|V|合理，說得通|These rules make sense.|這些規定很合理。', 'have a point|V|說得有道理|I think you have a point.|我覺得你說得有道理。', 'no wonder|-|難怪|No wonder you are tired.|難怪你這麼累。', 'point out|V|指出|Let me point out one thing.|等我指出一點。', 'as if|-|好像|He talks as if he knows.|他說得好像很懂。', 'reaction|O|反應|What was her reaction?|她有什麼反應？'] },
      { n: '好處和擔心', w: ['concern|O|擔心的事|Safety is our main concern.|我們最擔心安全。', 'potential|O|潛力|This idea has potential.|這個想法有潛力。', 'security|O|保安，安全|Airport security is slow today.|今天機場保安檢查很慢。', 'permission|O|批准|Ask for permission first.|先問准許。', 'addicted|C|上癮|He is addicted to his phone.|他玩電話上了癮。', 'convenient|C|方便|The shop is convenient.|店鋪很方便。', 'keep up with|V|跟得上|I cannot keep up with the news.|我跟不上新聞。', 'up to date|C|最新|Keep your phone up to date.|電話要保持最新。'] }
    ],
    /* 30 名作 */
    [
      { n: '說故事', w: ['once upon a time|M|很久以前|Once upon a time, there was a king.|很久以前，有一個國王。', 'turn out|V|結果是|Things will turn out fine.|結果會沒事的。', 'come across|V|撞見，偶然找到|You may come across a bear.|你可能會撞見熊。', 'find out|V|發現，查出|How did you find out?|你怎樣發現的？', 'give up|V|放棄|Never give up.|永遠不要放棄。', 'at last|M|終於|At last, the rain stopped.|雨終於停了。', 'all of a sudden|M|突然之間|All of a sudden, the lights went out.|突然之間，所有燈都關了。', 'beg|V|乞；求|I beg you to stay.|我求你留下。'] },
      { n: '性格', w: ['greedy|C|貪心|The greedy man wanted more.|那個貪心的人想要更多。', 'generous|C|大方|She is generous with her time.|她很肯花時間在別人身上。', 'selfish|C|自私|That was a selfish thing to do.|這樣做很自私。', 'wise|C|有智慧|My grandmother is wise.|我婆婆很有智慧。', 'foolish|C|愚蠢|It was a foolish mistake.|那個錯很笨。', 'patient|C|有耐性|Please be patient with me.|請對我有耐性一點。', 'look up to|V|敬重|Children look up to her.|孩子們很敬重她。', 'make fun of|V|取笑|Do not make fun of him.|不要取笑他。'] },
      { n: '演講', w: ['ladies and gentlemen|I|各位來賓|Ladies and gentlemen, welcome!|各位來賓，歡迎！', 'courage|O|勇氣|It takes courage to say no.|說「不要」要有勇氣。', 'believe in|V|相信（人）|I believe in you.|我相信你。', 'look back|V|回看|When I look back, I smile.|我回看過去，會笑。', 'stand up for|V|站出來支持|Stand up for your friends.|站出來支持你的朋友。', 'make a difference|V|帶來改變|One person can make a difference.|一個人也可以帶來改變。', 'grateful|C|感激|I am grateful for your help.|很感激你幫忙。', 'struggle|V|捱；掙扎|Many families struggle in winter.|很多家庭冬天捱得很辛苦。'] },
      { n: '談書', w: ['author|S|作者|The author is only twenty.|作者得二十歲。', 'chapter|O|一章|I read one chapter a night.|我一晚讀一章。', 'moral|O|寓意，道理|What is the moral of the story?|那個故事的寓意是什麼？', 'meaning|O|意思|I like the meaning of this word.|我喜歡這個字的意思。', 'express|V|表達|Music can express love.|音樂可以表達愛。', 'imagine|V|想像|Imagine a world without cars.|想像一個沒有車的世界。', 'bring back|V|勾起；帶回|Old songs bring back memories.|舊歌會勾起回憶。', 'in the end|M|最後|They became friends in the end.|他們最後做了朋友。'] }
    ]
  ];

  /* ───── 長文搵位：唔使由頭讀到尾，掃一眼就搵到要嗰段 ───── */
  const longs = [
    /* 25 */
    { t: '一羣人去旅行', from: 'WEEKEND MAGAZINE', head: 'How to Travel With Friends and Still Be Friends', pic: 'plane people',
      tip: ['看小標題', '長文不用從頭讀起。先掃一次小標題，找到想要的那段，才慢慢讀。'], dm: [0, 'h'],
      s: [
        ['Start with money, not maps', '先說錢，後看地圖', `
Most groups begin by choosing a place.=大部分人一開始就選地方。
That is a mistake.=這樣是錯的。
First, ask everyone how much they can spend.=首先，問清楚每個人可以用多少錢。
One friend may want a hotel by the sea, while another is still paying back a loan.=有一個朋友可能想住海邊酒店，而另一個還在還債。`],
        ['Give each person one job', '一人一份工作', `
If everyone is in charge, nobody is.=人人都作主，即是沒有人作主。
Let one person book the beds, another find the food and a third keep the receipts.=一個訂房間，一個找食物，一個保管收據。
Nobody should do it all, or they will end up angry.=不要只有一個人做完，否則他最後會很生氣。`],
        ['Leave some empty time', '留一些空白時間', `
You do not have to be together all day.=不用總是黏在一起。
Plan one thing for the morning and one for the evening.=早上安排一樣，晚上安排一樣就夠。
In between, let people walk around, sleep or just sit down.=中間讓大家四處走走、小睡一下，或者只是坐下。`],
        ['Talk about trouble before it comes', '麻煩還沒來就談好', `
What if someone falls ill, or a flight is called off?=如果有人病了，或者航班取消了怎麼辦？
Agree on a plan now, while everyone is still calm.=趁大家還冷靜，現在就談好。
Write it in the group chat, so that no one can say they did not know.=寫在羣組，那麼就沒有人可以說不知道。`],
        ['Say thank you, then pay', '多說多謝，然後結帳', `
Work out the money within a week of getting home.=回到家一個星期內計算好帳目。
The longer you wait, the harder it is to ask.=等得越久，越難開口。
And do not forget to thank the person who kept the receipts!=還有，不要忘記多謝保管收據的那位！`]
      ],
      q: [['sec', '想知道怎樣分工，看哪段？', 1], ['sec', '有人病了怎麼辦？看哪段？', 3], ['head', 2, ['Leave some empty time', 'Buy a bigger bag', 'Never go to sleep']],
        ['line', '作者說第一步應該做什麼？', 0, 2, '看見 First 就知道是第一步：問大家可以用多少錢。'], ['line', '什麼時候應該計算好帳目？', 4, 0, 'within a week ＝一個星期之內。'], ['line', '為什麼要寫在羣組？', 3, 2, 'so that 後面就是原因：讓沒有人可以說不知道。'],
        ['sum', '整篇文章想說什麼？', '出發前談好，才不會傷感情', '自己一個人去最好', '便宜的酒店怎樣選']] },
    /* 26 */
    { t: '你的履歷去了哪裏', from: 'JOB WEEKLY', head: 'What Really Happens to Your CV', pic: 'letter clock',
      tip: ['看頭尾兩句', '一段的大意，多數在第一句或者最後一句。趕時間就先讀這兩句。'], dm: [1, 'e'],
      s: [
        ['Seven seconds', '七秒鐘', `
You may spend a whole weekend on your CV.=你可能用整個週末寫履歷。
The person who opens it may give it less than ten seconds.=打開它的人，可能看不到十秒。
One study found that the first look took about seven seconds.=有一個研究發現，第一眼大約看七秒。`],
        ['What the eyes look for', '眼睛找什麼', `
In those seconds, the eyes jump around the page.=那幾秒，眼睛在頁面上跳來跳去。
They go to your last job, the dates and your school.=它們會看你上一份工作、日期和學校。
Long paragraphs are skipped.=長篇大論會跳過。
So put the important facts on the left, where the eyes land first.=所以重要的東西要放在左邊，因為眼睛先看那裏。`],
        ['A computer may read it first', '電腦可能先看', `
Many big companies let a computer sort the CVs.=很多大公司給電腦篩選履歷。
It looks for words from the job ad.=它會找招聘廣告出現過的字。
If the ad says "customer service" and you write "helping people", you may be thrown out.=如果廣告寫「客戶服務」，而你寫「幫人」，就可能被篩走。
Use the same words, as long as they are true.=只要是真的，就用同樣的字。`],
        ['Numbers speak louder', '數字最有力', `
"I was a good seller" tells the reader nothing.=「我很會賣東西」等於什麼都沒有說。
"I sold 300 phones in a month" is hard to forget.=「我一個月賣了三百部電話」就很難忘記。
Even small numbers help, such as the size of your team.=小數目也有用，例如你的團隊有多少人。`],
        ['One page is plenty', '一頁就夠', `
You do not need to list every job since school.=不用把畢業之後每份工作都寫出來。
Keep the last ten years and cut out the rest.=保留最近十年，其他刪掉。
Then ask a friend to read it for ten seconds and tell you what they remember.=然後找一個朋友看十秒，叫他說出記得什麼。`]
      ],
      q: [['sec', '哪段說電腦選人？', 2], ['sec', '想寫得更有說服力，看哪段？', 3], ['head', 4, ['One page is plenty', 'Write ten pages', 'Go back to school']],
        ['line', '第一眼大約看多久？', 0, 2, '找數字：about seven seconds。'], ['line', '重要東西應該放在哪裏？', 1, 3, 'So 後面是建議：放左邊。'], ['line', '怎樣測試履歷行不行？', 4, 2, '給朋友看十秒，問他記得什麼。'],
        ['sum', '整篇文章想說什麼？', '履歷要短、清楚、有數字', '用 AI 寫完整份就可以', '履歷越長越好']] },
    /* 27 */
    { t: '小字怎樣讀', from: 'MONEY MATTERS', head: 'The Small Print: A Reader\'s Guide', pic: 'lens list',
      tip: ['找數字', '要找日期、錢、限期，不用讀字。眼睛只找數字和 $，整頁一秒就掃完。'], dm: [1, '\\$\\d+|\\d+'],
      s: [
        ['Why it is so long', '為什麼這麼長', `
Companies must tell you the rules, but they do not have to make it easy.=公司一定要告訴你規定，但不一定要寫得容易明白。
One study said that reading every privacy notice you meet would take about 200 hours a year.=有一個研究說，如果你遇到的私隱聲明篇篇都讀，一年要用大約二百個小時。
So nobody does, and that is where the trouble starts.=所以沒有人會讀，麻煩就從那裏開始。`],
        ['Look for the money', '跟着錢走', `
First, look for the dollar signs.=首先，找 $ 符號。
A "free" month often turns into $98 a month on day 31.=「免費」一個月，到第 31 天就經常變成每月 $98。
Find out when you pay, how much, and whether it goes up later.=看清楚什麼時候付錢、付多少、之後會不會加。`],
        ['Look for the way out', '找逃生門', `
Next, find the words "cancel", "end" and "notice".=然後，找 cancel、end 和 notice 這些字。
How many days before must you tell them?=要提早多少天通知他們？
Can you do it online, or only by letter?=可以在網上辦理，還是只收信件？
If the way out is hard to find, that tells you something about the company.=如果連怎樣離開也這麼難找，你就知道這家公司怎樣了。`],
        ['Watch the little words', '小心小字', `
"May" means that they can if they like.=May 即是他們喜歡就可以這樣做。
"Must" is usually about you.=Must 通常是說你。
"Up to 50% off" might be only 5%.=「最多減五成」可能只是減百分之五。
And "unless" can change everything that came before it.=而 unless 可以推翻前面說過的一切。`],
        ['Before you sign', '簽名之前', `
Take a photo of every page.=每一頁都拍下。
Ask them to write down anything they promise you.=他們口頭答應的事，叫他們寫下來。
If someone says there is no time to read it, do not sign it.=如果有人說沒時間讓你讀，就不要簽。`]
      ],
      q: [['sec', '想知道怎樣取消，看哪段？', 2], ['sec', 'may 和 must 有什麼分別？看哪段？', 3], ['head', 1, ['Look for the money', 'Look for a friend', 'Look at the pictures']],
        ['line', '「免費」之後可能會怎樣？', 1, 1, '找 $ 就找到：第 31 天開始收 $98。'], ['line', '「最多減五成」可能減多少？', 3, 2, 'up to ＝最多。實際可能得 5%。'], ['line', '有人催你簽，怎樣做？', 4, 2, '說沒時間讓你讀，就不要簽。'],
        ['sum', '整篇文章想說什麼？', '簽之前，找對重點來看', '小字不用理會', '公司一定會幫你']] },
    /* 28 */
    { t: '世上最遠的旅程', from: 'WILD WORLD', head: 'The Longest Journey on Earth', pic: 'globe leaf',
      tip: ['跳過例子', '看見 for example、such as，就知道後面是例子。趕時間可以跳過，大意不會變。'], dm: [4, 'for example, .*?nest', 'mk4'],
      s: [
        ['A small bird with a big plan', '小小身體，大計劃', `
The Arctic tern weighs about 100 grams, less than a cup of tea.=北極燕鷗大約重一百克，比一杯茶輕。
Yet no animal on earth travels further.=但地球上沒有動物飛得比牠遠。
Every year, it flies from the top of the world to the bottom, and back again.=牠每年從世界最北飛到最南，再飛回去。`],
        ['Seventy thousand kilometres', '七萬公里', `
How do we know?=我們怎知道？
Scientists tied tiny machines to the legs of some birds in Greenland and Iceland.=科學家在格陵蘭和冰島，把很小的機器綁在小鳥的腳上。
When the birds came home a year later, the numbers were hard to believe.=一年後小鳥回來，那些數字令人難以置信。
On average, each one had flown about 70,000 kilometres.=平均每隻飛了大約七萬公里。`],
        ['Why go so far?', '為什麼飛這麼遠？', `
The answer is light.=答案是陽光。
By leaving when the days get short, the bird enjoys two summers a year.=日子一變短就離開，所以牠一年可以享受兩個夏天。
It probably sees more sun than any other animal.=牠看見的太陽，可能比任何動物都多。
Long days mean more time to catch fish.=白天長，捉魚的時間就多。`],
        ['The long way is the easy way', '遠路才是易路', `
The birds do not fly in a straight line.=那些鳥不是飛直線。
Instead, they follow the wind in the shape of a huge S.=牠們跟着風，飛出一個很大的 S 字。
It is thousands of kilometres longer, but it saves energy.=這樣遠了幾千公里，但省力。`],
        ['A journey at risk', '有危險的旅程', `
The trip depends on finding food along the way.=這段路要靠沿途找到食物。
As the sea gets warmer, the small fish move away, and the parents have less to bring home.=海水越來越暖，小魚游走了，鳥父母就沒有那麼多東西帶回巢。
People can help: for example, by keeping dogs off the beaches where the birds nest.=人類幫得上忙：例如不要讓狗走進小鳥築巢的沙灘。
A bird may live for thirty years, so in its life it could fly to the moon and back about three times.=一隻鳥可以活三十年，所以一生飛的路，大約夠來回月球三次。`]
      ],
      q: [['sec', '想知道牠為什麼要飛這麼遠，看哪段？', 2], ['sec', '哪段說這些鳥有什麼危險？', 4], ['head', 3, ['The long way is the easy way', 'The birds that cannot fly', 'A new kind of plane']],
        ['line', '牠們一年平均飛多少公里？', 1, 3, '找大數字：70,000 kilometres。'], ['line', '飛 S 字有什麼好處？', 3, 2, 'but 後面是重點：遠了，但省力。'], ['line', '牠一生飛的路有多長？', 4, 3, '找 life 和 moon：來回月球大約三次。'],
        ['sum', '整篇文章想說什麼？', '小小的鳥，飛世上最遠的路', '小鳥很怕太陽', '科學家做了新機器']] },
    /* 29 */
    { t: '電話有沒有偷聽你', from: 'TECH FOR EVERYONE', head: 'Is Your Phone Listening to You?', pic: 'phone ear',
      tip: ['找轉彎字', '長文裏，but、however、the truth is 後面才是重點。一看見就停下讀清楚。'], dm: [1, 'However'],
      s: [
        ['A strange feeling', '古怪的感覺', `
You talk about new shoes with a friend.=你跟朋友說想買新鞋子。
An hour later, your phone shows you an ad for shoes.=一個小時後，電話就出現一個鞋子廣告。
It feels as if someone is listening.=感覺好像有人在偷聽。`],
        ['What the tests say', '測試結果', `
In 2018, a team of scientists tested more than 17,000 apps.=2018 年，有一隊科學家測試了超過一萬七千個 app。
They did not find a single one that secretly used the microphone.=他們找不到一個偷偷開麥克風的。
However, they did find a few that sent out pictures of the screen.=不過他們發現有幾個會把屏幕畫面傳出去。`],
        ['They know enough already', '他們早就知道得夠多了', `
The truth is that they do not need your voice.=其實他們不需要你的聲音。
They know where you go, what you search for and how long you look at a picture.=他們知道你去哪裏、找過什麼、一張照片看了多久。
They may also know who your friends are.=他們還可能知道你的朋友是誰。
If your friend looked up shoes last night, you may get the ad.=如果你的朋友昨晚找過鞋子，廣告就可能去到你那裏。`],
        ['Why it feels like magic', '為什麼好像魔術', `
You see many ads a day and forget nearly all of them.=你一天看見很多廣告，差不多全都忘記。
The one about shoes stays in your mind because you had just talked about them.=鞋子那個會記得，因為你剛剛才說完。
Our brains love a good story.=我們的腦袋最喜歡好故事。`],
        ['Take back some control', '取回些控制權', `
Go to your settings and look at each app.=去設定，逐個 app 看看。
Does a light really need to know where you are?=一個電筒 app 真的要知道你在哪裏嗎？
Switch off anything that makes no sense.=不合理的就把它關掉。
You will still see ads, but they will know you a little less.=你還會看見廣告，但他們不會那麼了解你。`]
      ],
      q: [['sec', '想知道怎樣保護自己，看哪段？', 4], ['sec', '科學家試完怎樣說？看哪段？', 1], ['head', 3, ['Why it feels like magic', 'How to buy shoes', 'Learn to sing']],
        ['line', '找到偷偷開麥克風的 app 嗎？', 1, 1, 'not find a single one ＝一個也找不到。'], ['line', '朋友找過的東西，怎樣影響到你？', 2, 3, '朋友找鞋子，廣告可能去到你那裏。'], ['line', '為什麼你只記得鞋子那個廣告？', 3, 1, 'because 後面就是原因：剛剛才說完。'],
        ['sum', '整篇文章想說什麼？', '沒有證據偷聽，但他們知道你很多事', '電話日夜都偷聽你', '不要跟朋友聊天']] },
    /* 30 */
    { t: '最後一片葉子', from: 'From a story by O. Henry (1907), told again in simple words', head: 'The Last Leaf', pic: 'leaf window',
      tip: ['找人名', '讀故事，先找人名、時間和地方。誰、什麼時候、在哪裏都跟得上，就不會迷路。'], dm: [2, 'Mr Behrman|Sue|forty years'],
      s: [
        ['Two friends, one cold room', '兩個朋友，一間冷房間', `
Sue and Johnsy were young artists in New York.=Sue 和 Johnsy 是紐約的年輕畫家。
They shared a cold room at the top of an old house.=他們合租舊屋頂樓一間很冷的房間。
That November, a serious illness went from door to door, and it found Johnsy.=那年十一月，有一個重病逐家逐戶地傳，找到了 Johnsy。`],
        ['Counting backwards', '倒轉數', `
"She has one chance in ten," said the doctor, "and only if she wants to live."=「她只有一成機會，」醫生說：「還要她自己想生存。」
Johnsy lay in bed and looked out of the window.=Johnsy 睡在牀上，望着窗外。
She was counting the leaves on an old plant on the wall: "Six. Now five."=她數着牆上舊藤的葉子：「六片。現在五片。」
"When the last one falls, I must go, too," she said.=「最後一片跌下的時候，我也要走了，」她說。`],
        ['The old man downstairs', '樓下的老人', `
Mr Behrman lived below them.=貝爾曼先生住在他們樓下。
For forty years, he had been about to paint a masterpiece, but he had never begun.=四十年來，他經常說快要畫一幅傑作，但從來沒有開始過。
When Sue told him about the leaves, he shouted that it was foolish.=Sue 跟他說起那些葉子，他大叫說真愚蠢。
But his eyes were wet.=但他的眼睛全濕了。`],
        ['The night of the storm', '風雨夜', `
That night, the wind beat on the glass, and the rain did not stop.=那晚風拍打玻璃，雨沒有停過。
In the morning, one leaf was still there.=到了早上，還有一片葉子在那裏。
The next day, after another wild night, it was there again.=第二天，又過了一晚狂風暴雨，它還在。
"I have been foolish," said Johnsy. "Bring me some soup."=「我真的很蠢，」Johnsy 說：「給我一點湯吧。」`],
        ['The masterpiece', '傑作', `
A few days later, the doctor said that Johnsy was safe.=幾天後，醫生說 Johnsy 沒事了。
But Mr Behrman had died that morning.=但貝爾曼先生那天早上去世了。
They had found him with wet shoes, and outside there was a lamp, a ladder and some green paint.=他們發現他的時候，他的鞋子全濕了，外面有一盞燈、一把梯子和一些綠色顏料。
"Look at the leaf," said Sue. "It never moves in the wind. He painted it there on the night the last one fell."=「看看那片葉子，」Sue 說：「多大風都不動。最後一片跌下的那晚，他在那裏畫了一片。」`]
      ],
      q: [['sec', '哪段介紹那個老畫家？', 2], ['sec', '哪段 Johnsy 開始想吃東西？', 3], ['head', 1, ['Counting backwards', 'A walk in the park', 'Dinner for two']],
        ['line', 'Johnsy 覺得自己什麼時候會死？', 1, 3, 'When the last one falls ＝最後一片葉子跌下的時候。'], ['line', '哪句是老人家下雨時外出過的證據？', 4, 2, '鞋子濕了、有燈、有梯子、有顏料，全是線索。'], ['line', '哪句揭開真相？', 4, 3, '葉子不動，因為是畫上去的。'],
        ['sum', '這個故事說什麼？', '老畫家畫了一片葉子，救回一個人', '大風吹走了所有葉子', 'Johnsy 學會熬湯']] }
  ];

  /* ───── 兩份對住睇：真實生活，答案多數要兩份夾埋先有 ───── */
  const duos = [
    /* 25 */
    { t: '坐船去綠島', d: [
      { k: 'chat', t: '羣組', from: 'Island Day', who: ['Mei', 'Sam', 'Joyce', 'You'], me: 'D', heads: ['Friday 21:10'], b: `
A>V Let's take|O the 9:30 boat|A to Green Island|M on Sunday.=星期日坐九點半船去綠島吧。
B>S My sister|V is coming, too,|- so|S we|V are|C five.=我姐姐也來，所以我們五個人。
C>S I|V have to be|A back in town|M by 5:30.=我五點半之前要回到市區。
A>- Sure.|V Let's bring|O some food.=沒問題，我們帶一些東西吃吧。
D>V Can|S I|V bring|O my dog?=我可以帶狗嗎？` },
      { k: 'form', t: '船期', from: 'GREEN ISLAND FERRY', head: 'Sunday Timetable', heads: ['Times', 'Good to know'], b: `
# To the island|8:45 · 10:15 · 12:00=去程：8:45、10:15、12:00
# Back to town|3:00 · 4:30 · 6:00=回程：3:00、4:30、6:00

S The trip|V takes|O 40 minutes.=船程四十分鐘。
S Groups of five or more|V pay|O 20% less.=五人或以上減兩成。
S Dogs|V must stay|A downstairs.=狗一定要留在下層。` }],
      q: [['他們有沒有便宜一點？', '有，五個人減兩成', '沒有，人數不夠', '有，半價', 1, 3], ['Joyce 最遲要坐幾點的船回來？', '四點半', '六點', '三點', 2, 1], ['帶狗要留意什麼？', '要坐下層', '不准上船', '要另外買票', 4, 4]],
      gap: ['羣組有一件事和船期不符，按回兩邊那句', 0, 0, '羣組說坐九點半，但船只有 8:45 和 10:15。'] },
    /* 26 */
    { t: '這份工作適不適合', d: [
      { k: 'pin', t: '廣告', from: 'GREEN LEAF STORE', head: 'Shop Supervisor', pic: 'leaf shop', b: `
S You|V need|O at least three years in shops.=你要有最少三年店鋪經驗。
S You|V must be able to work|M on Sundays.=你一定要星期日能上班。
S Good spoken English|V is|C required.=一定要會說英文。
S You|V will be|C in charge of|O a team of six.=你會管六個人。
S A driving licence|V is|C a plus.=有車牌是加分。` },
      { k: 'cv', t: '履歷', from: 'Ken Ho', head: 'Shop assistant', heads: ['Work', 'About me'], pic: 'man shop', b: `
# 2022 – now|MegaMart, senior assistant=2022 年至今：MegaMart 高級店員
S I|V have worked|A in shops|M for four years.=我在店鋪做了四年。
S I|V train|O two new staff.=我帶兩個新同事。

S I|V speak|O English|A with customers|M every day.=我每天和客人說英文。
S I|V drive|O the shop van.=我開店鋪的貨車。
S I|V am|C free|M every day except Sunday.=除了星期日，我每天都可以。` }],
      q: [['Ken 的經驗夠不夠？', '夠，他有四年', '不夠，只有兩年', '沒有寫', 0, 1], ['他有什麼是加分？', '會開車', '懂日文', '住得近', 4, 4], ['哪方面他還要學習？', '管多一點人', '說英文', '在店鋪工作', 3, 2]],
      gap: ['有一個條件 Ken 做不到，按回兩邊那句', 1, 5, '廣告要求星期日上班，但 Ken 星期日沒空。'] },
    /* 27 */
    { t: '能不能獲得賠償', d: [
      { k: 'form', t: '條款', from: 'SafeTrip', head: 'What We Pay', heads: ['How much', 'The rules'], b: `
# Lost bag|up to $5,000=不見行李：最多 $5,000
# Late flight (6 hours or more)|$500=航班遲了六小時或以上：$500
# Doctor abroad|up to $200,000=在外國看醫生：最多 $200,000

S You|V must claim|M within 30 days of coming home.=回來之後三十天內要索償。
S We|V do not pay|M for phones left behind.=遺漏了的電話，我們不賠。
S We|V need|O a receipt|M for everything.=每樣東西都要有收據。` },
      { k: 'mail', t: '他的信', from: 'Kelly Ng', sub: 'My claim', b: `
S I|V came|A home|M on 1 July,|- and|S today|V is|C 20 July.=我七月一號回來，今天是七月二十號。
S My flight|V left|M eight hours late.=我的航班遲了八個小時才起飛。
M On the second day,|S I|V saw|O a doctor|- and|V paid|O $900.=第二天，我看了醫生，付了 $900。
S I|V left|O my phone|A in a cafe.|S It|V cost|O $4,000.=我把電話遺漏在 cafe，值 $4,000。
S I|V have|O every receipt|- except the one from the doctor.=除了醫生那張，所有收據我都有。` }],
      q: [['他夠不夠時間索償？', '夠，還沒過三十天', '過期了', '沒有寫日期', 3, 0], ['航班遲了賠多少？', '$500', '$5,000', '不賠', 1, 1], ['他現在最應該做什麼？', '找回醫生的收據', '買一部新電話', '再去一次旅行', 5, 4]],
      gap: ['有一樣東西一定不能賠，按回兩邊那句', 4, 3, '電話是他自己遺漏的，條款寫明不賠。'] },
    /* 28 */
    { t: '垃圾哪天拿出去', d: [
      { k: 'form', t: '告示', from: 'HILL COURT', head: 'Recycling Days', heads: ['Which day?', 'Rules'], b: `
# Monday|paper and boxes=星期一：紙和紙箱
# Wednesday|glass and cans=星期三：玻璃和罐
# Friday|plastic=星期五：塑膠

S Everything|V must be|C clean and dry.=全部要乾淨和乾爽。
V Put|O it|A by the back gate|M before 8 a.m.=早上八點前放在後門。
S Old clothes|V go|A in the green box|M on any day.=舊衣服放綠色箱子，哪天都可以。` },
      { k: 'note', t: '字條', from: '', b: `
- Hi Sam,|S I|V am|A away|M until Saturday.=Sam，我星期六才回來。
V Could|S you|V take out|O the rubbish|M for me?=可以幫我拿垃圾出去嗎？
S The plastic bottles|V are|A under the sink.|S They|V are|C still full of soap.=膠瓶在洗手盆下面，裏面還有肥皂液。
V Please put|O the newspapers|A by the front door|M on Monday.=星期一請把報紙放在正門。
S Three glass jars|V are|A on the table.=桌子上有三個玻璃瓶。
S The old shirts|V are|A in a bag.=那些舊襯衫在袋子裏。` }],
      q: [['那些膠瓶要怎樣處理？', '洗乾淨，星期五才放', '立刻放出去', '放綠色箱', 3, 2], ['舊襯衫放在哪裏？', '綠色箱', '後門', '洗手盆下面', 5, 5], ['玻璃瓶哪天拿出去？', '星期三', '星期一', '星期五', 1, 4]],
      gap: ['字條寫錯了一件事，按回兩邊那句', 4, 3, '告示說放後門，字條寫了正門。'] },
    /* 29 */
    { t: '廣告和用家', d: [
      { k: 'pin', t: '廣告', from: 'TIMEONE', head: 'The Watch That Does It All', pic: 'clock star', b: `
S The battery|V lasts|M seven days.=電池可以用到七天。
V Swim|M with it|- if you like.=你喜歡可以戴着游泳。
S It|V works|M with any phone.=什麼電話都可以用。
S It|V costs|O $999,|D strap included.=$999，連同錶帶。
V Send|O it|V back|M within 14 days|M if you are not happy.=不滿意，十四天內可以退貨。` },
      { k: 'shop', t: '評語', from: 'BuyerTalk', head: 'Read This First', who: 'by Joyce', star: 2, pic: 'clock sad', b: `
S I|V bought|O mine|M ten days ago.=我十天前買。
S It|V looks|C great,|- and|S I|V wear|O it|A in the pool.=很漂亮，我戴着去泳池都可以。
S The battery|V is|C dead|M by the second evening.=第二天晚上就完全沒電了。
S The strap|V broke.|S A new one|V costs|O $180.=錶帶斷了，新的要 $180。
S It|V took|I me|O an hour|N to connect it to my old phone,|- but|S it|V works.=連接我的舊電話用了整整一個小時，但可以用。` }],
      q: [['Joyce 現在還可以退貨嗎？', '可以，還沒過十四天', '不可以', '要付 $180', 4, 0], ['哪樣廣告沒有說謊？', '游泳也可以戴', '電池用七天', '價錢最便宜', 1, 1], ['加上新錶帶，他總共要用多少？', '$1,179', '$999', '$819', 3, 3]],
      gap: ['廣告和用家說法最不同的是哪樣，按回兩邊那句', 0, 2, '廣告說七天，用家說不夠兩天就沒電。'] },
    /* 30 */
    { t: '那晚發生了什麼事', d: [
      { k: 'news', t: '報紙', head: 'Singer Walks Off Stage', pic: 'mic question', b: `
S The singer Nora Kwan|V walked off|O the stage|M after one song|M last night.=歌手 Nora Kwan 昨晚唱了一首歌就走下台。
S Fans|V said|N that she looked angry.=歌迷說她看來很生氣。
S The hall|V gave|O no reason.=場館沒有交代原因。
S Two thousand people|V want|O their money|A back.=兩千人要求退款。
S She|V has not said|O sorry.=她沒有道歉。` },
      { k: 'letter', t: '她的信', from: 'NORA KWAN', sub: 'To a friend', pic: 'pen', b: `
S You|V have probably read|O the papers.=你應該看了報紙。
S I|V was not|C angry.|S I|V was|C afraid.=我不是生氣，我是害怕。
M During the first song,|S I|V smelled|O smoke|A behind the stage.=唱第一首歌的時候，我聞到台後有煙味。
S The manager|V asked|I me|V to say|O nothing,|- so that people would not run.=經理叫我不要作聲，免得人們亂跑。
S Everyone|V got out|C safely.|S That|V is|C enough|A for me.=人人都平安離開，對我來說已經足夠。
S I|V wrote|A to the fans|M to say sorry,|- but|S no paper|V printed|O it.=我寫了信向歌迷道歉，但沒有報紙登。` }],
      q: [['她為什麼唱一首就走？', '聞到煙味', '發脾氣', '忘記歌詞', 0, 2], ['場館為什麼不說原因？', '怕人們亂跑', '什麼都不知道', '想省錢', 2, 3], ['歌迷以為她生氣，其實她是？', '害怕', '累', '開心', 1, 1]],
      gap: ['報紙有一句不符事實，按回兩邊那句', 4, 5, '報紙說她沒有道歉，其實她寫了信，只是沒有人刊登。'] }
  ];

  R.stations.push(...stations);R.tricks.push(...tricks);R.texts.push(...texts);R.words.push(...words);
  R.longs = {};longs.forEach((m, i) => R.longs[25 + i] = m);
  R.duos = {};duos.forEach((m, i) => R.duos[25 + i] = m);
})(window.ENG_ROUTE);
