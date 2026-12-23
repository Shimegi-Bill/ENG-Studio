/* ENG Studio 第三程教材：第 13–18 站、估字第 13–18 招、閱讀 30 篇、字庫 24 組
   格式同 route.js、route2.js 一樣（句型 17–22 喺 data.js）。全部原創；人名、公司、電話都係虛構。
   文件多咗六款：step 跟住做（cells 兩格；空一行之後開始有步驟號碼）、bill 賬單、lease 租約條款、
   pop 手機彈出框（btns 掣）、note 手寫信、chart 有棒形圖嘅文章（unit 單位）。
   bill 同 chart 入面，「# 」開頭嗰行係表格一行：# 格|格|格=中文（chart：# 名|數字=中文）
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序 */
(R => {
  const stations = [
    { n: '說明書', can: '跟着英文說明書，自己也會煮、會組裝、會開機。', st: [17], art: 's13',
      more: ['食譜每一步做什麼', '組裝家具、用機器不會弄錯次序', '不准做的事一眼看到'] },
    { n: '銀行', can: '看得懂月結單、銀行信，不會白白多付錢。', st: [18], art: 's14',
      more: ['今期要付多少、什麼時候到期', '銀行信裏的長名詞拆得開', '哪個電話是真、哪個是假'] },
    { n: '租房子', can: '看得懂租約條款，漏水、退按金也懂得談。', st: [19], art: 's15',
      more: ['哪些費用你付、哪些業主付', '「除非」「只要」後面的條件', '和業主、鄰居寫信寫得客客氣氣'] },
    { n: '上網', can: '更新、私隱、密碼那些框框，看清楚才按。', st: [20], art: 's16',
      more: ['彈出來那個框叫你同意什麼', '忘記密碼怎樣取回', '拆得開又長又專門的字'] },
    { n: '心事', can: '朋友寫的信，開心、難過、後悔都讀得出。', st: [21], art: 's17',
      more: ['慣用語不會照字面解', '「如果當時」背後的後悔', '道歉、慰問的信怎樣說'] },
    { n: '意見', can: '看評論、圖表，分得出是事實還是作者自己說。', st: [22], art: 's18',
      more: ['作者信不信、贊不贊成', '棒形圖和文字一起看', '兩邊說完，結論在哪裏'] }
  ];

  /* ───── 估字第 13–18 招 ───── */
  const tricks = [
    { n: '一排同類', idea: '用逗號排列的東西，通常是同一類。懂得其中一兩樣，就知道那個生字是哪一類。',
      ex: ['Buy some apples, bananas and *pears*.', 'apples、bananas 都是水果，pears 一定又是一種水果。', 'apples, bananas'],
      l: [
        { n: '排列的東西', s: [
          ['We need forks, knives and *spoons*.', '我們要叉、刀和湯匙。', ['湯匙', '枕頭', '雨傘'], 'forks, knives', '叉、刀之後，也是吃飯用的東西。'],
          ['She plays the piano, the guitar and the *violin*.', '她會彈鋼琴、結他和拉小提琴。', ['一種樂器', '一種運動', '一種語言'], 'piano|guitar', '鋼琴、結他都是樂器，第三樣也是。'],
          ['*Carpenters*, painters and plumbers are all busy this month.', '木匠、油漆師傅和水管工人這個月都很忙。', ['一種師傅', '一種機器', '一種病'], 'painters|plumbers', '油漆師傅、水管工人都是師傅，第一個也是用雙手工作的人。'],
          ['No dogs, cats or *rabbits* in this building.', '這座大廈不准養狗、貓和兔子。', ['兔子', '單車', '小孩'], 'dogs, cats', '狗、貓都是寵物，rabbits 也是一種動物。'],
          ['The shop sells shirts, trousers and *scarves*.', '店鋪賣襯衫、褲子和圍巾。', ['圍巾', '椅子', '雪糕'], 'shirts, trousers', '全部都是穿在身上的東西。'],
          ['Do not eat beef, pork or *lamb* for two weeks.', '兩個星期不要吃牛肉、豬肉和羊肉。', ['羊肉', '水果', '青菜'], 'beef, pork', '牛肉、豬肉之後，又是一種肉。']
        ] },
        { n: '排列的動作、樣子', s: [
          ['Wash, *peel* and cut the potatoes.', '馬鈴薯洗乾淨、去皮，再切。', ['去皮', '吃光', '買'], 'Wash|cut the potatoes', '次序是洗完之後、切之前：去皮。'],
          ['The tea can taste sweet, sour or *bitter*.', '茶可以是甜、酸或者苦的。', ['苦', '很大杯', '很貴'], 'sweet, sour', '甜、酸都是味道，bitter 也是。'],
          ['He felt tired, weak and *dizzy*.', '他覺得很累、沒有力、頭暈。', ['頭暈', '很開心', '很有錢'], 'tired, weak', '全部都是不舒服的感覺。'],
          ['You can walk, cycle or *jog* in the park.', '在公園可以走路、騎單車或者慢跑。', ['慢跑', '泊車', '做飯'], 'walk, cycle', '走路、騎單車都是活動身體的事。'],
          ['The box is long, narrow and *shallow*.', '盒子又長、又窄、又淺。', ['淺', '很生氣', '很貴'], 'long, narrow', '長、窄都是說形狀，shallow 也是。'],
          ['She smiled, *nodded* and said yes.', '她笑了笑、點點頭，說好。', ['點頭', '睡着了', '跌倒'], 'smiled|said yes', '笑和說「好」中間的動作：點頭。']
        ] }
      ] },
    { n: '換了詞尾', idea: '詞頭你認識，詞尾換了：ment、tion、al 變成一件事，ful、able、y 變成怎樣。認回詞頭就可以。',
      ex: ['We are waiting for your *payment*.', 'pay（付錢）＋ ment ＝付錢這件事。', 'waiting for your'],
      l: [
        { n: '動作變一件事', s: [
          ['Your *arrival* time is 6:40.', '你到達的時間是六點四十分。', ['到達', '吃飯', '起牀'], 'time is 6:40', 'arrive（到）換上詞尾 al ＝到達這件事。'],
          ['Thank you for the *invitation*. We will come!', '多謝你邀請，我們會來！', ['邀請', '地址', '早餐'], 'We will come', 'invite（邀請）換上詞尾 ation ＝邀請這件事。'],
          ['It was a hard *decision*, but I chose the new job.', '很難決定，但是我選了新工作。', ['決定', '考試', '天氣'], 'I chose the new job', 'decide（決定）換詞尾 sion ＝一個決定。'],
          ['There is no *movement* on the road. All the cars have stopped.', '道路完全沒有動，所有車都停了。', ['動', '樹木', '燈'], 'have stopped', 'move（動）＋ ment ＝移動。'],
          ['I have a *reservation* for two at eight.', '我訂了八點兩個人的座位。', ['訂位', '朋友', '食譜'], 'for two at eight', 'reserve（留位）換詞尾 ation ＝訂位。'],
          ['Your order is ready for *collection* at the shop.', '你訂的東西可以來店鋪領取。', ['領取', '寄走', '改價'], 'ready|at the shop', 'collect（拿、收）＋ ion ＝去領取這件事。']
        ] },
        { n: '變成怎樣、變成誰', s: [
          ['Is this water *drinkable*?', '這裏的水可以喝嗎？', ['可以喝', '很冷', '很貴'], 'water', 'drink（喝）＋ able（可以）＝可以喝。'],
          ['Your map was very *helpful*. We found the place at once.', '你的地圖很有用，我們立刻找到。', ['有幫助', '很重', '很舊'], 'found the place at once', 'help（幫）＋ ful（有很多）＝有幫助。'],
          ['I will never forget your *kindness*.', '我永遠不會忘記你的好意。', ['好意', '種類', '電話'], 'never forget', 'kind（好心）＋ ness ＝好意。'],
          ['It was a *cloudy* day with no sun.', '那天多雲，沒有太陽。', ['多雲', '陽光很猛', '很短'], 'no sun', 'cloud（雲）＋ y ＝多雲。'],
          ['I turned on the light because the *darkness* scared my son.', '因為我的兒子怕黑，我開着燈。', ['黑暗', '音樂', '老師'], 'turned on the light', 'dark（黑）＋ ness ＝黑暗。'],
          ['A *tourist* asked me for help with a map.', '有一個遊客拿着地圖向我問路。', ['遊客', '廚師', '醫生'], 'with a map', 'tour（遊覽）＋ ist（人）＝遊客。']
        ] }
      ] },
    { n: '相反的那邊', idea: 'but、unlike、instead、rather than 就像一道門：門兩邊說相反的東西。懂一邊，就猜到另一邊。',
      ex: ['Unlike her loud brother, she is very *shy*.', 'unlike ＝不像。哥哥很吵，她就相反：害羞。', 'Unlike her loud brother'],
      l: [
        { n: '找那道門', s: [
          ['The first question was easy, but the second was *tricky*.', '第一條很容易，另一條就很難。', ['困難', '更加容易', '很短'], 'easy, but', 'but 兩邊相反：第一條容易，另一條不容易。'],
          ['The outside of the cake was burnt, but the inside was still *raw*.', '蛋糕外面焦了，裏面還是生的。', ['未熟', '很漂亮', '很甜'], 'burnt, but', '外面焦了，裏面相反：還沒熟。'],
          ['I thought he would be angry. Instead, he was *delighted*.', '我以為他會生氣，他反而很高興。', ['很開心', '更生氣', '走了'], 'angry. Instead', 'instead ＝反而。和「生氣」相反。'],
          ['This road is usually busy, but today it is *deserted*.', '這條路平時很多人，今天卻沒有人。', ['沒有人', '很塞車', '很寬'], 'usually busy, but', '平時多人，今天相反。'],
          ['Speak softly. Do not *yell*.', '小聲說，不要大叫。', ['大聲叫', '小聲說', '坐下'], 'softly. Do not', '叫你小聲，不准的就是相反：大聲。'],
          ['Prices went up last year, but this year they have *dropped*.', '去年加價，今年就跌了。', ['跌了', '再升', '沒有變'], 'went up|but this year', '去年升，but 之後就是跌。']
        ] },
        { n: '一正一反', s: [
          ['He looks strong, but he is actually quite *weak*.', '他看來強壯，其實挺弱。', ['沒有力氣', '很高', '很有錢'], 'strong, but', '看來強壯，actually（其實）相反。'],
          ['We expected a short visit, but she stayed for *ages*.', '我以為她坐一會兒，她卻坐了很久。', ['很久', '一會兒', '一個人'], 'short visit, but', '以為短，but 之後就是長。'],
          ['The old one was heavy. The new one is *lightweight*.', '舊那部很重，新那部很輕。', ['很輕', '更加重', '很舊'], 'old one was heavy', '舊和新比較：重對輕。'],
          ['Buy what you need, rather than what looks *fancy*.', '買你需要的，不要只買看來漂亮的。', ['花巧', '很便宜', '很小'], 'what you need, rather than', 'rather than ＝而不是。「需要」對面是「花巧」。'],
          ['Far from being *rude*, the waiter was kind and helpful.', '侍應絕對不是沒有禮貌，他人很好又肯幫忙。', ['沒有禮貌', '人很好', '很忙'], 'Far from|kind and helpful', 'far from ＝完全不是。人很好的相反。'],
          ['She did not *refuse*. She said yes at once.', '她沒有拒絕，她立刻說好。', ['拒絕', '答應', '記得'], 'did not|said yes', '她說好，即是「沒有」拒絕。']
        ] }
      ] },
    { n: '字根', idea: '很多長字也是由幾塊小零件拼成。懂得十幾塊零件，從沒見過的字也拆得開。',
      ex: ['We *transport* the boxes by train.', 'trans（去另一邊）＋ port（拿）＝運送。', 'the boxes by train'],
      l: [
        { n: '前面那塊', s: [
          ['Please *prepay* before you get on the bus.', '上車之前請先付錢。', ['預先付錢', '下車才付', '不用付錢'], 'before you get on', 'pre（之前）＋ pay（付錢）＝預先付。'],
          ['We took the *intercity* train from Osaka to Kyoto.', '我們坐城際火車，從大阪去京都。', ['城市之間', '市內', '私人'], 'from Osaka to Kyoto', 'inter（之間）＋ city（城市）＝城市之間。'],
          ["The door is *automatic*. You don't need to push it.", '那道門是自動的，不用推。', ['自動', '很重', '壞了'], "don't need to push it", 'auto（自己）＋ matic ＝自己會動。'],
          ['This is a *multilingual* office. We speak six languages.', '這家公司使用多種語言，我們說六種語言。', ['多種語言', '很小', '很吵'], 'six languages', 'multi（多）＋ lingual（語言）＝多種語言。'],
          ['I go to work by *subway*, not by bus.', '我坐地鐵上班，不是坐巴士。', ['地鐵', '天橋', '貨車'], 'go to work by', 'sub（下面）＋ way（路）＝地底的路。'],
          ['The moon looks huge through a *telescope*.', '用望遠鏡看，月亮很大。', ['望遠鏡', '眼鏡盒', '相簿'], 'The moon looks huge', 'tele（遠）＋ scope（看）＝看遠的東西。']
        ] },
        { n: '中間那塊', s: [
          ['The sign is *visible* from far away.', '那個牌子很遠也看得見。', ['看得到', '很貴', '聽得到'], 'The sign|from far away', 'vis（看）＋ ible（可以）＝看得到。'],
          ['We *import* fruit from Thailand.', '我們從泰國入口水果。', ['從外國運進來', '吃光', '自己種'], 'from Thailand', 'im（入）＋ port（拿）＝運進來。'],
          ['Doctors *predict* that he will walk again soon.', '醫生預計他很快可以再走路。', ['預計', '忘記了', '很生氣'], 'will walk again soon', 'pre（之前）＋ dict（說）＝還沒發生就說。'],
          ['The *spectators* shouted when their team won.', '球隊贏了，觀眾大叫。', ['觀眾', '球員', '司機'], 'when their team won', 'spect（看）＋ ators（人）＝來看的人。'],
          ['He wrote his *autobiography* at the age of 80.', '他八十歲寫自傳。', ['自己的傳記', '一首歌', '一封投訴信'], 'He wrote his', 'auto（自己）＋ bio（人生）＋ graphy（寫）＝自傳。'],
          ['One *century* ago, there were no planes in this city.', '一百年前，這個城市沒有飛機。', ['一百年', '一星期', '一個人'], 'ago', 'cent（一百）＋ ury ＝一百年。']
        ] }
      ] },
    { n: '不要照字面', idea: '每個字都懂，但是照字面解釋很奇怪？多數是慣用語。看前後發生什麼事，猜它在說什麼心情。',
      ex: ['The test was *a piece of cake*. I finished in ten minutes.', '不是真的有蛋糕：十分鐘做完，即是很容易。', 'finished in ten minutes'],
      l: [
        { n: '說心情', s: [
          ['I was going to sing, but I *got cold feet* and went home.', '我本來想唱歌，但臨時害怕了，跑回家去。', ['臨時害怕了', '雙腳很冷', '買了鞋子'], 'was going to sing, but|went home', '想做，最後沒有做：臨時害怕。'],
          ['She was *on cloud nine* after she got the job.', '她得到工作之後，開心得飛起。', ['開心得飛起', '正在坐飛機', '很擔心'], 'got the job', '得到工作，心情一定很好。'],
          ['I have *butterflies in my stomach* before every exam.', '每次考試之前我都很緊張。', ['很緊張', '很餓', '吃錯東西'], 'before every exam', '考試之前，肚子裏好像有蝴蝶在飛：緊張。'],
          ['He is *down in the dumps* because his team lost.', '他的球隊輸了，所以很不開心。', ['很不開心', '掉進坑裏', '很興奮'], 'his team lost', '輸了，心情差。'],
          ["These shoes *cost an arm and a leg*, so I can't eat out this month.", '鞋子貴得我這個月沒錢外出吃飯。', ['很貴', '弄傷手腳', '很舊'], "can't eat out this month", '買完沒有錢：貴得好像要賣手賣腳。'],
          ['Relax! He is only *pulling your leg*.', '放鬆一點！他跟你開玩笑而已。', ['跟你開玩笑', '拉你的腿', '扶住你'], 'Relax|only', '叫你不用緊張，因為他在開玩笑。']
        ] },
        { n: '說做事', s: [
          ["Let's *call it a day*. We can finish tomorrow.", '今天做到這裏吧，明天再做。', ['今天下班', '打一個電話', '叫人來'], 'We can finish tomorrow', '明天才做完，即是今天下班。'],
          ["I'm so tired. I'm going to *hit the sack*.", '我很累，去睡覺了。', ['去睡覺', '打袋子', '外出'], 'so tired', '這麼累，下一步就是睡覺。'],
          ['Can you *keep an eye on* my bag while I get a coffee?', '我去買咖啡，可以幫我看着袋子嗎？', ['看着', '打開', '選'], 'while I get a coffee', '我走開，想你幫我看着。'],
          ['We meet only *once in a blue moon*, maybe every five years.', '我們很久才見一次，可能五年一次。', ['很久才一次', '每個月', '晚上'], 'every five years', '五年才一次，即是很少。'],
          ['He wants to *cut corners*, but I want to do it properly.', '他想隨便做，我想把它做好。', ['隨便做', '剪角', '多請一點人'], 'but I want to do it properly', 'but 對面是「好好地做」，所以是隨便。'],
          ['The new shop is *in full swing*. There is a line outside every day.', '新店生意很旺，每天外面都有隊伍。', ['很旺', '正在倒閉', '正在裝修'], 'a line outside every day', '每天都有隊伍，即是很旺。']
        ] }
      ] },
    { n: '他信不信', idea: '寫的人選什麼字，就露了底：claims 是「他自己說」，shows、proves 是「有證據」，so-called 是「所謂」。',
      ex: ['The seller *claims* the watch is real gold.', 'claims ＝他自己說。寫的人還不相信。', 'The seller'],
      l: [
        { n: '有沒有證據', s: [
          ['Tests *confirm* that the water is safe.', '測試證實水是安全的。', ['有證據，肯定', '他自己說', '寫的人不信'], 'Tests', '有測試作證，語氣很肯定。'],
          ['She *denied* taking the money, but the video shows her.', '她說沒有拿那些錢，但是影片拍到她。', ['說沒有做過', '承認了', '很後悔'], 'but the video shows her', 'but 之後有影片作證，即是她之前不承認。'],
          ['The film is *supposed to* be funny, but nobody laughed.', '電影本來應該好笑，但沒有人笑。', ['本來應該', '一定', '不准'], 'but nobody laughed', '說明應該好笑，結果不是。'],
          ['The drink *apparently* helps you sleep. I have not tried it.', '聽說這種飲品幫助睡覺，我從沒試過。', ['聽說是這樣', '試過是真的', '一定不是'], 'have not tried it', '自己從沒試過，只聽人說。'],
          ['New photos *reveal* a big hole in the wall.', '新照片顯示牆上有一個大洞。', ['被人看見', '遮住', '估計'], 'photos', '有照片拍到，以前不知道，現在看見。'],
          ['Some fans *doubt* that he wrote the song himself.', '有些歌迷不太相信那首歌是他自己寫的。', ['不太相信', '很肯定', '很開心'], 'Some fans|himself', '懷疑是不是真的「自己」寫。']
        ] },
        { n: '讚還是彈', s: [
          ['The room is *cosy*, with just enough space for a bed.', '房間很「溫馨」，剛剛放得下一張牀。', ['好聽的說法：小', '很大', '很髒'], 'just enough space for a bed', '只放得下一張牀。cosy 是好聽的說法。'],
          ['It is a *bold* plan. I hope they have enough money.', '這個計劃很大膽，希望他們夠錢。', ['大膽，未必得', '很小', '已經完成'], 'I hope they have enough money', '後面擔心錢，即是覺得有風險。'],
          ['The service was *painfully* slow.', '服務慢得令人很辛苦。', ['慢得很辛苦', '受了傷', '快了一點'], 'slow', 'pain（痛）＋ fully ＝慢得痛苦，是彈。'],
          ['After all our help, he *barely* said thank you.', '我們幫了他這麼多，他幾乎沒有說多謝。', ['幾乎沒有', '經常', '很大聲地'], 'After all our help', '幫了他但是幾乎沒有說：語氣不滿。'],
          ['At last, a hotel that is *worth every dollar*!', '終於有一家酒店，值得每一元！', ['很划算，是讚', '太貴，是彈', '不收錢'], 'At last', 'at last（終於）加感嘆號：是在讚。'],
          ['The book is *overrated*. I stopped after ten pages.', '那本書沒有別人說的那麼好，我看十頁就停了。', ['沒有那麼好', '很好看', '很薄'], 'stopped after ten pages', 'over（過分）＋ rated（評分）＝被人讚得太多。']
        ] }
      ] }
  ];

  /* ───── 閱讀：每站 5 篇（第 5 篇過關） ───── */
  const texts = [
    /* 13 說明書 */
    [
      { k: 'step', t: '番茄炒蛋', from: 'HOME KITCHEN', head: 'Tomatoes and Eggs', cells: [['TIME', '15 MIN'], ['FOR', '2 PEOPLE']], pic: 'plate fire', b: `
S You|V need|O four eggs, three tomatoes, some salt and *spring onions*.=你要四隻雞蛋、三個番茄、一點鹽和葱。

V Beat|O the eggs|A in a bowl|M with a little salt.=在碗裏把蛋和一點鹽打勻。
V Cut|O the tomatoes|M into small pieces.=把番茄切成小塊。
V Heat|O some oil|A in a pan.=在鍋裏燒熱一點油。
V Cook|O the eggs|M until they are almost hard,|- then|V take|O them|A out.=把蛋炒到差不多凝固，然後盛起。
V Fry|O the tomatoes|M for three minutes,|M *stirring* all the time.=番茄炒三分鐘，一邊炒一邊攪拌。
V Put|O the eggs|A back|- and|V add|O a little sugar.=把蛋放回鍋裏，加一點糖。
S The dish|V is|C ready|M when the sauce is *thick*.=醬汁變稠就完成。`,
        w: [['spring onions', 13, ['葱', '春天', '碗碟'], 'eggs|tomatoes|salt', '蛋、番茄、鹽都是材料，這樣也是下鍋的東西。'], ['stirring', 5, ['攪', '洗', '睡覺'], 'Fry|all the time', '炒的時候一直做：攪來攪去。'], ['thick', 5, ['濃稠', '很冷', '很臭'], 'the sauce|ready', '炒得夠久，醬汁會變稠。']],
        q: [['蛋什麼時候盛起？', '差不多凝固的時候', '還沒下鍋之前', '加了糖之後', 4], ['番茄炒多久？', '三分鐘', '十五分鐘', '一分鐘', 5], ['怎知道煮好？', '醬汁變稠', '蛋焦了', '水滾了', 7]] },
      { k: 'step', t: '組裝一個小層架', from: 'EASY WOOD', head: 'Small Shelf', cells: [['TIME', '30 MIN'], ['YOU NEED', '2 PEOPLE']], pic: 'box arrow', b: `
S The box|V has|O two sides, three shelves, eight *screws* and a small key.=盒子裏有兩塊側板、三塊層板、八顆螺絲和一把小匙。
V Check|O every part|M before you begin.=開始之前，檢查每件是否齊全。

V Lay|O the sides|A flat on the floor.=把側板平放在地上。
V Push|O the shelves|A into the holes.=把板插進孔裏。
V Put in|O the screws,|- but|V don't *tighten*|O them|M yet.=裝上螺絲，但是先不要扭緊。
V Ask|O a friend|N to help you stand it up.=找一個朋友幫忙把它豎起來。
V Turn|O each screw|M with the key|M until it stops.=用扳手扭每顆螺絲，扭到最緊。
V Keep|O the shelf|A close to the wall,|- otherwise|S it|V may *fall over*.=架子要貼牆放，否則可能會倒下。`,
        w: [['screws', 13, ['螺絲', '飲品', '顏色'], 'sides|shelves|a small key', '側板、層板、匙都是組裝家具的零件。後面還要用匙扭。'], ['tighten', 2, ['扭緊', '洗淨', '扔掉'], 'Put in the screws', 'tight（緊）＋ en（弄成）＝扭緊。'], ['fall over', 7, ['倒下', '賣光', '着火'], 'close to the wall|otherwise', 'fall（跌）＋ over ＝整個倒下。所以要貼牆。']],
        q: [['開始之前要做什麼？', '檢查零件齊不齊', '扭緊螺絲', '貼着牆', 1], ['第一次裝螺絲要怎樣？', '先不要扭緊', '立刻扭緊', '用錘子', 4], ['為什麼要貼牆放？', '否則可能會倒下', '節省位置', '漂亮一點', 7]] },
      { k: 'notice', t: '自助洗衣機', head: 'HOW TO USE THIS MACHINE', pic: 'shirt drop', b: `
S This machine|V takes|O coins and cards.=這部機器收硬幣和卡。
V Put|O your dirty clothes|A inside|- and|V close|O the door.=把髒衣服放進去，關上門。
V Do not fill|O it|M more than *three quarters* full.=不要裝超過四分之三滿。
V Choose|O hot, warm or *cool* water,|- then|V press|O START.=選熱水、暖水或者冷水，再按 START。
S The door|V will lock|M by itself.|V Never *force*|O it|C open.=門會自己鎖上，千萬不要硬開。
S A wash|V takes|O 35 minutes.=洗一次要 35 分鐘。
M After washing,|V take|O your clothes|A out|M at once.|S Other people|V are waiting!=洗完立刻拿走衣服，有人在等的！
M If the red light *comes on*,|V call|O 2345 0110.=如果紅燈亮了，打 2345 0110。`,
        w: [['three quarters', 5, ['四分三', '三元', '三次'], 'Do not fill|full', '說裝得多滿：不要塞爆，只有四分之三。'], ['cool', 13, ['涼', '肥皂', '骯髒'], 'hot, warm', '熱、暖之後，又是一種水溫。'], ['force', 5, ['硬', '輕輕', '躺下'], 'will lock|Never|open', '鎖了還想開，就是硬開。'], ['comes on', 7, ['亮了', '走了過來', '熄了'], 'the red light', '燈 come on ＝燈亮了。']],
        q: [['不要放多少衣服？', '超過四分之三滿', '超過一件', '骯髒的衣服', 2], ['紅燈亮了怎麼辦？', '打電話', '硬開門', '等 35 分鐘', 7], ['洗完為什麼要立刻拿？', '有人在等着用', '衣服會濕', '機器會關', 6]] },
      { k: 'mail', t: '怎樣進屋', from: 'Marco', sub: 'How to get into the flat', pic: 'key door', b: `
- Hi Amy,=Amy：

M Here|V is|S how to get in.=進屋方法在下面。
V Go|A to the side door,|A at the corner|D next to the flower shop.=去側門，在街角花店旁邊。
V Enter|O 4471|- and|V pull|O the door|M hard.=入 4471，再大力拉門。
V Take|O the lift|A to the ninth floor.|S The key|V is|A under the *doormat*.=坐升降機上九樓。鑰匙在門口地毯下面。
M After opening the door,|V press|O the switch|A on your left,|- or|S nothing|V will work.=開門之後，按左手邊的按鈕，否則什麼也用不了。

- Please|V *help yourself*|A to the tea, coffee and *biscuits*.=茶、咖啡和餅乾，隨便吃。
M Before leaving,|V wash|O the cups|- and|V put|O the key|A back.=離開之前洗好杯子，把鑰匙放回去。

- Enjoy your stay!=祝你住得開心！
- Marco=Marco`,
        w: [['doormat', 2, ['門口地毯', '門牌', '門鈴'], 'under the', 'door（門）＋ mat（墊）＝門口的地毯。'], ['help yourself', 7, ['隨便吃', '救命', '自己煮'], 'the tea, coffee', 'help yourself to ＋食物 ＝自己拿來吃，不用客氣。'], ['biscuits', 13, ['餅乾', '鑰匙', '毛巾'], 'tea, coffee', '和茶、咖啡一起放出來給人吃的東西。']],
        q: [['鑰匙在哪裏？', '地毯下面', '花店裏面', '升降機裏', 4], ['不按按鈕會怎樣？', '什麼也用不了', '門會自己開', '時鐘會響', 5], ['離開之前要做什麼？', '洗杯子、放回鑰匙', '買回餅乾', '打電話給 Marco', 7]] },
      { k: 'step', t: '燙傷怎麼辦', from: 'FIRST AID', head: 'Small Burns: What to Do', cells: [['ACT', 'FAST'], ['IN DANGER?', 'CALL 999']], pic: 'fire plus', b: `
S Every minute|V *counts*.|V Follow|O these steps|M in order.=每分鐘都很重要。跟次序做。

V Hold|O the burn|A under cool running water|M for 20 minutes.=把燙傷的地方放在涼的自來水下面沖 20 分鐘。
V Take off|O rings and watches|M before the skin *swells*.=皮膚腫起之前，脫下戒指和手錶。
V Never put|O ice, butter or *toothpaste*|A on it.=千萬不要塗冰、牛油或者牙膏。
V Cover|O it|M with a clean, dry cloth.=用乾淨的乾布遮住。
V Leave|O any *blisters*|C alone.|M If you break them,|S dirt|V can get|A in.=不要碰水泡。弄破了，髒東西會進去。
M If the burn is bigger than your hand,|V go|A to hospital|M at once.=如果燙傷比你的手大，立刻去醫院。`,
        w: [['counts', 8, ['很重要', '數數', '很長'], 'Every minute|Follow these steps', 'count 可以是「數數」。在這裏是「有關係、很重要」。'], ['swells', 5, ['腫起', '變白', '睡着'], 'Take off rings|the skin', '脫戒指要快，因為皮膚會腫，脫不下來。'], ['toothpaste', 13, ['牙膏', '清水', '熱茶'], 'ice, butter', '冰、牛油都是人們亂塗在傷口的東西。tooth（牙）＋ paste（膏）。'], ['blisters', 5, ['水泡', '朋友', '戒指'], 'If you break them|the skin', '燙傷皮膚會起、又會破的東西：水泡。']],
        q: [['第一步做什麼？', '用涼水沖 20 分鐘', '塗牙膏', '敷冰', 1], ['水泡要怎樣處理？', '不要觸摸', '把它弄破', '塗牛油', 5], ['什麼時候要去醫院？', '傷口比手大', '傷口乾了', '痛了一分鐘', 6]] }
    ],
    /* 14 銀行 */
    [
      { k: 'bill', t: '信用卡月結單', from: 'LION HILL BANK', head: 'Card Statement', pic: 'card', b: `
# 3 MAY|Sea View Cafe|$86.00=五月三日，Sea View Cafe，$86。
# 9 MAY|Star Gym, monthly fee|$398.00=五月九日，Star Gym 月費，$398。
# 14 MAY|QuickBox Shop|$329.00=五月十四日，QuickBox Shop，$329。
# 20 MAY|QuickBox Shop, refund|-$120.00=五月二十日，QuickBox Shop 退回 $120。

S Your new *balance*|V is|C $693.00.=你現在總共要還 $693。
S The minimum payment|V is|C $70.=最低還款額是 $70。
S Your *payment*|V is due|M by 15 June.=六月十五號之前要付款。
M If you pay less than the total,|S we|V will charge|O *interest*|M at 2.5% a month.=如果你付的錢少於總數，我們會每月收 2.5% 利息。
V Read|O your statement|M carefully|- and|V tell|O us|M about any errors|M within 60 days.=小心看月結單，有錯就在 60 天內告訴我們。`,
        w: [['balance', 8, ['戶口結數', '站得穩', '一把秤'], '$693.00', 'balance 可以是「平衡」。後面有金額，就是計算之後的數字。'], ['payment', 14, ['付款', '薪金', '禮物'], 'is due', 'pay（付錢）＋ ment ＝付錢這件事。'], ['interest', 8, ['利息', '興趣', '有趣'], 'charge|2.5% a month', 'interest 可以是「興趣」。有 % 又收錢，就是利息。']],
        q: [['QuickBox 退了多少錢？', '$120', '$329', '$86', 3], ['最遲什麼時候付錢？', '6 月 15 日', '5 月 20 日', '6 月 30 日', 6], ['只付 $70 會怎樣？', '要付利息', '沒事', '那張卡會停用', 7]] },
      { k: 'letter', t: '遲了付款', from: 'LION HILL BANK', sub: 'Late payment on your card', pic: 'clock card', b: `
- Dear Mr Ho,=何先生：

S We|V did not receive|O your payment|M on 15 June.=我們在六月十五號收不到你的款項。
M As a result,|S a late fee of $200|V has been added|A to your account.=結果你的戶口加了 $200 逾期費。
S *Failure* to pay|M by 30 June|V may lead to|O a low credit score.=六月三十號之前不付，信貸評分可能會下跌。

M If money is *tight* at the moment,|V please talk to|O us.=如果現在手頭緊，請跟我們談。
S We|V can offer|O support|- and|V arrange|O a plan|D that *suits* you.=我們可以幫忙，安排一個適合你的計劃。
M If you have already paid,|V please ignore|O this letter.=如果你已經付了，不用理會這封信。

- Yours sincerely,=此致
- Joyce Lam,|- Card Services=林樂詩，信用卡服務部`,
        w: [['Failure', 14, ['沒有做到', '成功', '方法'], 'did not receive', 'fail（失敗、沒有做到）＋ ure ＝沒有做到這件事。'], ['tight', 8, ['手頭緊', '扭得很緊', '很多'], 'If money is|offer support', 'tight 是「緊」。說錢，就是手頭緊、不夠錢。'], ['suits', 8, ['適合你', '西裝', '生氣你'], 'a plan', 'suit 可以是「西裝」。計劃 suits you ＝適合你用。']],
        q: [['為什麼要多付 $200？', '遲了付款', '卡不見了', '買了東西', 2], ['手頭緊可以怎樣？', '和銀行談', '不用付', '剪掉卡', 4], ['已經付了款要做什麼？', '不用理會這封信', '打電話道歉', '再付一次', 6]] },
      { k: 'talk', t: '銀行打電話來', av: 'staff', b: `
A>- Good afternoon.|S This|V is|C Lion Hill Bank.=午安，這裏是獅子山銀行。
A>V Did|S you|V use|O your card|A in Spain|M this morning?=你今早有沒有在西班牙用過卡？
B>- No!|S My wallet|V is|A in my hand!=沒有啊！我的錢包在我手上！
A>S Someone|V tried to pay|O $4,000|A at a jewellery shop.|S We|V *blocked*|O it.=有人想在一家首飾店付 $4,000，我們截停了。
B>- That is strange.|V Do|S you|V need|O my password?=真奇怪。你需要我的密碼嗎？
A>- Never.|S No *genuine* bank|V will ask for|O your password.=絕對不要。真正的銀行不會問你拿密碼。
A>S We|V will cancel|O this card|- and|V post|O you|O a *replacement*.=我們會取消這張卡，寄一張新卡給你。
B>M How long|V will|S it|V take?=要多久？
A>M About five working days.|M Until then,|V please use|O cash.=大約五個工作天。在那之前請用現金。`,
        w: [['blocked', 5, ['截停', '買了', '寄出'], 'Someone tried to pay', '有人想偷用，銀行會立刻截停。'], ['genuine', 5, ['真正', '小間的', '很貴'], 'No|will ask for your password', '會問你拿密碼的是騙徒，真的銀行不會。'], ['replacement', 14, ['補發的', '賬單', '地址'], 'cancel this card', 'replace（換）＋ ment ＝換給你的那張。']],
        q: [['有人在哪裏想用他的卡？', '首飾店', '餐廳', '酒店', 3], ['真的銀行會不會問密碼？', '不會', '會', '只在電話裏問', 5], ['新卡還沒到之前怎樣付錢？', '用現金', '用舊卡', '用密碼', 8]] },
      { k: 'mail', t: '戶口有改動', from: 'Lion Hill Bank', sub: 'Changes to your savings account', pic: 'money arrow', b: `
- Dear customer,=親愛的客戶：

M From 1 August,|S we|V are making|O some changes|A to your *savings* account.=從八月一號起，你的儲蓄戶口會有一些改動。
S The interest rate|V will increase|M from 1% to 1.5%.=利率會由 1% 加到 1.5%。
S There|V will be|O a $30 monthly charge|M if your balance falls below $5,000.=如果結餘跌到 $5,000 以下，每月會收 $30。
S Cash *withdrawals*|V are|C still free|A at our own machines,|- but|V cost|O $15|A at other banks.=在我們自己的提款機提款仍然免費，在其他銀行就要 $15。
S Two small branches|V will close.=兩間小分行會關閉。

S You|V do not have to do|O anything|M unless you want to close your account.=除非你想取消戶口，否則什麼也不用做。
M For *further* details,|V open|O the app|- or|V visit|O a branch.=想知道多一點，可以打開 app 或者來分行。
- Lion Hill Bank=獅子山銀行`,
        w: [['savings', 14, ['儲蓄', '貸款', '買東西'], 'account', 'save（儲）＋ ings ＝儲起來的錢。'], ['withdrawals', 14, ['提款', '入錢', '畫畫'], 'Cash|at our own machines', 'withdraw（拿出來）＋ als ＝提款這件事。'], ['further', 5, ['更多', '很遠', '最便宜'], 'open the app|details', 'further details ＝更詳細的資料。']],
        q: [['什麼時候要付 $30？', '結餘低於 $5,000', '每次提款', '去分行', 3], ['在哪裏提款免費？', '獅子山銀行的提款機', '其他銀行的提款機', '超級市場', 4], ['收到這封信要做什麼？', '不用做', '立刻去分行', '取消戶口', 6]] },
      { k: 'bill', t: '電話月費單', from: 'SKYTALK', head: 'Your Phone Bill', pic: 'phone', b: `
# JULY|Monthly plan, 20 GB|$188.00=七月，月費計劃 20 GB，$188。
# JULY|Extra data, 3 GB|$90.00=七月，額外數據 3 GB，$90。
# JULY|Calls to other countries|$45.50=七月，打去外國，$45.5。
# JULY|New customer discount|-$30.00=七月，新客折扣，減 $30。

S Your total|V is|C $293.50.|S It|V will be taken|A from your account|M on 8 August.=你總共要付 $293.5。八月八號會從你的戶口扣款。
S This|V is|C the third month|D you have *gone over* your data limit.=這是你第三個月超出數據上限。
S A 30 GB plan|V would cost|O only $40 more|- and|V save|O you|O money.=30 GB 計劃只貴 $40，還幫你省錢。
S Your discount|V *expires*|M at the end of August.=你的折扣八月底結束。
S *Cancellation*|V must be made|M in writing,|M 30 days before.=取消要 30 天前寫信通知。
M If your balance is too low,|S a $50 late fee|V will be added.=如果戶口不夠錢，會加 $50 逾期費。`,
        w: [['gone over', 7, ['超過', '走過去', '停了'], 'Extra data|limit', '有 limit（上限），又有額外數據：超出了。'], ['expires', 5, ['到期', '加倍', '開始'], 'at the end of August|discount', '折扣到八月底就沒有了。'], ['Cancellation', 14, ['取消', '日曆', '打電話'], '30 days before|in writing', 'cancel（取消）＋ lation ＝取消這件事。']],
        q: [['他額外用了多少數據？', '3 GB', '20 GB', '30 GB', 1], ['不想再用要怎樣？', '30 天前寫信', '打電話就可以', '不付錢就可以', 8], ['九月開始會怎樣？', '沒有了折扣', '月費便宜了', '多了數據', 7]] }
    ],
    /* 15 租樓 */
    [
      { k: 'pin', t: '房子出租', from: 'FLAT FOR RENT', head: 'Bright flat near the park', pic: 'home key', b: `
S This flat|V is|A on the eighth floor|D of a small building.=這個單位在一座小大廈的八樓。
M Unlike most flats on this street,|- which are noisy,|S it|V is|C very *peaceful*.=這條街大部分單位都很吵，這個卻很寧靜。
S It|V has|O two bedrooms, a living room, a kitchen and a *balcony*.=有兩間睡房、一個客廳、一個廚房同一個露台。
S Rent|V is|C $14,000 a month.|S This|V includes|O water|- but|O not electricity.=租金每月 $14,000，包水不包電。

S You|V can *move in*|M from 1 September.=九月一號起可以遷入。
S Pets|V are|C welcome,|- but|V please do not smoke|A inside.=可以養寵物，但是不要在屋內吸煙。
V Call|O Mrs Lee|M on 9123 0145|M after 7 p.m.=晚上七點後打 9123 0145 找李太。`,
        w: [['peaceful', 15, ['寧靜', '很舊', '很髒'], 'Unlike|noisy', 'unlike ＝不像。其他很吵，這個相反：安靜。'], ['balcony', 13, ['露台', '洗衣機', '業主'], 'bedrooms|living room|a kitchen', '睡房、客廳、廚房之後，又是家裏的一部分。'], ['move in', 7, ['搬進來住', '動手', '進去看'], 'from 1 September', 'move（搬）＋ in（入）＝搬入。']],
        q: [['$14,000 包括什麼？', '水費', '電費', '水和電', 3], ['哪樣不准？', '在屋內吸煙', '養寵物', '晚上打電話', 5], ['什麼時候打電話給李太？', '晚上七點後', '九月一號', '早上七點', 6]] },
      { k: 'lease', t: '租約條款', from: 'TENANCY AGREEMENT', head: 'Rules for the Tenant', pic: 'pen', b: `
S The tenant|V shall pay|O the rent|M on the first day of each month.=租客要在每月第一天付租金。
S The deposit|V is|C two months' rent.|S It|V will be returned|M unless the flat is damaged.=按金是兩個月租金。除非單位有損壞，否則會退回。
S The tenant|V shall pay|A for small repairs.|S The owner|V is|C responsible|A for *major* ones.=小維修由租客付錢，大維修由業主負責。
S The owner|V may not enter|O the flat|M without *permission*,|M except in an emergency.=除了緊急情況，業主未得同意不可以進屋。
S Animals|V are not allowed|M unless the owner agrees|M in writing.=除非業主書面同意，否則不准養動物。
S Either side|V may end|O this agreement|M with two months' *notice*.=任何一方提早兩個月通知，就可以終止租約。`,
        w: [['major', 15, ['大', '小', '便宜'], 'small repairs|The tenant|The owner', '兩句對着說：租客付小的，業主就負責大的。'], ['permission', 14, ['准許', '鑰匙', '租金'], 'without|may not enter', 'permit（准許）換上詞尾 ission ＝准許這件事。'], ['notice', 8, ['提早通知', '一塊告示牌', '留意到'], "two months'|end this agreement", 'notice 可以是「告示」。說終止租約，就是提早通知。']],
        q: [['熱水爐壞了，誰付錢？', '業主', '租客', '一人一半', 2], ['想養狗要怎樣？', '業主寫明同意', '說聲就可以', '多付一點租金', 4], ['想搬走要怎樣？', '兩個月前通知', '立刻可以走', '等第一天', 5]] },
      { k: 'sms', t: '冷氣機漏水', who: 'Mrs Lee (owner)', pic: 'drop bed', b: `
B>- Hi Mrs Lee.|S The air conditioner|V is making|O a strange sound.=李太你好，冷氣機發出怪聲。
B>S Water|V is *dripping*|A onto my bed!=水滴到我的牀上！
A>- Oh dear.|S I|V can send|O someone|M on Thursday.=哎呀。我星期四可以叫人來。
B>V Could|S he|V come|M sooner?|S I|V am sleeping|A on the sofa!=可以早點嗎？我睡在沙發上啊！
A>- OK,|M tomorrow at nine.|V Will|S you|V *be in*?=好，明早九點。你會在家嗎？
B>S I|V have to work,|- but|S my *flatmate*|V will open|O the door.=我要上班，不過我室友會開門。
A>- Good.|V Don't pay|O the man.|S I|V will *settle*|O the bill|M myself.=好。師傅的費用由我付。
B>- Thank you!|S I|V will clean|O the mess|M tonight.=多謝！我今晚把東西清理好。`,
        w: [['dripping', 5, ['滴着', '正在沖', '結着冰'], 'Water|onto my bed', '冷氣機漏水，水會一滴滴掉到牀上。'], ['be in', 7, ['在家', '入會', '很時尚'], 'tomorrow at nine|open the door', '有人來修理東西，問你在不在家。'], ['flatmate', 2, ['室友', '業主', '樓下鄰居'], 'will open the door', 'flat（單位）＋ mate（同伴）＝同住的人。'], ['settle', 5, ['付清', '不理會', '撕破'], "Don't pay|the bill", '叫你不用付，因為她自己會付清帳單。']],
        q: [['為什麼他睡沙發？', '牀被水滴濕了', '牀太小', '冷氣機太冷', 1], ['師傅什麼時候來？', '明早九點', '星期四', '今晚', 4], ['誰付維修費？', '李太', '租客', '室友', 6]] },
      { k: 'note', t: '樓下鄰居的字條', from: 'Flat 7A', b: `
- Dear neighbour,=親愛的鄰居：

S We|V have never met,|- but|S I|V know|O you|M by your shoes!=我們從沒見過面，但是我認得你的鞋子！
S I|V live|A in the flat below,|- and|S I|V hear|O them|M every night|M at about one.=我住在樓下，每晚一點左右就聽到它們。
S I|V know|N everyone works different hours,|- so|S I|V am not writing|M to *complain*.=我知道人人上班時間不同，所以我寫這封信不是想投訴。
- However,|S my daughter|V has|O exams|M this month|- and|S she|V is|C a *light sleeper*.=不過我的女兒這個月考試，她很容易醒。
V Could|S you|V wear|O *slippers*|M instead of shoes|M after midnight?=半夜之後，可以穿拖鞋，不穿鞋嗎？

S I|V have left|O a new pair|A outside your door.=我放了一雙新的在你門口。
S My husband|V *baked*|O the cake.|S We|V hope|N you like it!=蛋糕是我丈夫烤的，希望你喜歡！`,
        w: [['complain', 5, ['投訴', '多謝', '借東西'], 'every night|However', '每晚被人吵醒，通常會想投訴，但她說不是。'], ['light sleeper', 8, ['很容易醒的人', '開燈睡的人', '很輕的人'], 'hear them every night', 'light 是「輕」。睡得「輕」，即是很容易吵醒。'], ['slippers', 15, ['拖鞋', '高跟鞋', '襪褲'], 'instead of shoes', 'instead of ＝不要穿鞋，改穿安靜一點的東西：拖鞋。'], ['baked', 5, ['烤', '吃了', '扔了'], 'the cake', '蛋糕怎樣做？烤。']],
        q: [['她為什麼認得這個人？', '晚上聽到鞋子聲', '見過很多次', '女兒告訴他', 2], ['她想對方怎樣做？', '晚上穿拖鞋', '搬走', '不要上夜班', 5], ['門口有什麼？', '新拖鞋和蛋糕', '一封投訴信', '一雙舊鞋子', 6]] },
      { k: 'mail', t: '搬走之前', from: 'Mrs Lee', sub: 'Moving out on 30 August', pic: 'box key', b: `
- Hi Ben,=Ben：

S I|V am|C sorry to see you go.=你要走了，我很捨不得。
S The last tenant|V left|O a terrible mess,|- but|S you|V have always kept|O the flat|C *tidy*.=上一個租客弄得一團糟，但是你一直收拾得很整齊。
M Before I return the deposit,|S we|V need to check|O the flat|M together.=退還按金之前，我們要一起檢查單位。
V Please *empty*|O the fridge|- and|V take down|O your pictures.=請清空冰箱，拿下牆上的畫。
S You|V don't need to paint,|- but|V please fill|O the small holes.=不用油漆牆壁，但是請把小洞補好。
S The *scratch* on the kitchen door|V was|A there|M before you came,|- so|V don't worry|A about it.=廚房門上的那條刮痕，你來之前已經有，不用擔心。

M As long as nothing is broken,|S you|V will get|O the full amount|M within a week.=只要沒有東西壞了，一個星期內你會取回全數。
S A new family|V arrives|M that evening,|- so|V could|S you|V leave|M by noon|M rather than at night?=新住客當晚就到，可以中午前離開，不要等到晚上嗎？
- Mrs Lee=李太`,
        w: [['tidy', 15, ['整齊', '很舊', '很亂'], 'mess, but', 'but 兩邊相反：上一個很亂，你就很整齊。'], ['empty', 8, ['清空', '空的', '買新'], 'the fridge', 'empty 可以是「空的」。在這裏是動作：清空它。'], ['scratch', 5, ['刮痕', '門鎖', '照片'], "on the kitchen door|don't worry", '門上面、可能要賠錢但不關你的事的東西：刮痕。']],
        q: [['哪樣一定要做？', '把小洞補好', '髹牆', '修門', 5], ['廚房門上的刮痕怎樣？', '不用他負責', '要他付錢', '是他弄的', 6], ['他應該什麼時候走？', '8 月 30 日中午前', '8 月 30 日晚上', '一個星期後', 8]] }
    ],
    /* 16 上網 */
    [
      { k: 'pop', t: '有新版本', from: 'QuickBox', head: 'Update ready', btns: ['Not now', 'Update'], pic: 'phone arrow', b: `
S A new version|V is|C ready to *install*.|S It|V takes|O about five minutes.=新版本可以安裝，大約要五分鐘。
S You|V cannot use|O the app|M during the update.=更新期間不能使用這個 app。
V Keep|O your phone|C connected|A to wifi and a charger.=請連着 wifi 和充電。
S We|V have fixed|O the problem|D that *drained* your battery.=我們修正了那個令電池很快用完的問題。
S Your photos and messages|V will be|C safe.=你的照片和短訊不會受影響。
V Tap|O *Preview*|M to see the new design first.=想先看新設計，按 Preview。`,
        w: [['install', 5, ['安裝', '刪除', '付款'], 'A new version|ready', '新版本準備好，下一步就是裝進電話。'], ['drained', 5, ['用乾', '充滿電', '弄得漂亮'], 'the problem|your battery', '說電池出問題：電被用光了。'], ['Preview', 16, ['預先看', '再裝一次', '取消'], 'see the new design first', 'pre（之前）＋ view（看）＝安裝之前先看。']],
        q: [['更新的時候要怎樣？', '連着 wifi 和充電', '關機', '刪掉照片', 2], ['這次修正了什麼？', '太耗電', '開不了機', '照片不見了', 3], ['想先看再決定，按哪個？', 'Preview', 'Update', 'Not now', 5]] },
      { k: 'pop', t: '網站問你准不准', from: 'thedailypage', head: 'Your privacy', btns: ['Choose', 'Accept all'], pic: 'list lens', b: `
S This site|V uses|O cookies,|D small files that remember you.=這個網站用 cookies，即是記住你的小檔案。
S Some of them|V are|C *necessary*.|M Without them,|S the site|V will not work.=有些是必要的，沒有它們網站就用不了。
S Others|V follow|O what you read and buy.=有些會跟蹤你看什麼、買什麼。
S This data|V may be sent|A to our *international* partners.=這些資料可能會送給我們在外國的夥伴。
M If you tap "Accept all",|S you|V agree|A to everything.=如果你按「Accept all」，即是全部同意。
V Tap|O "Choose"|M to turn off the ones you do not want.=按「Choose」可以關掉你不想要的。
S You|V can take back|O your *consent*|M at any time.=你隨時可以收回你的同意。`,
        w: [['necessary', 5, ['必要', '很漂亮', '很便宜'], 'Without them|will not work', '沒有它就用不了，即是必要。'], ['international', 16, ['跨國', '本地', '免費'], 'sent to|partners', 'inter（之間）＋ nation（國家）＋ al ＝國與國之間。'], ['consent', 5, ['同意', '電話', '投訴'], 'you agree|take back', '前面說「你同意全部」，現在說可以收回，就是收回同意。']],
        q: [['cookies 做什麼？', '記住你', '幫你省電', '清理電話', 0], ['按「Accept all」即是怎樣？', '全部同意', '全部拒絕', '只要必要的那些', 4], ['不想被人跟蹤，怎樣做？', '按 Choose 關掉它', '按 Accept all', '關了電話', 5]] },
      { k: 'step', t: '忘記密碼', from: 'HELP', head: 'Get back into your account', cells: [['TIME', '3 MIN'], ['YOU NEED', 'YOUR PHONE']], pic: 'key phone', b: `
S It|V is|C easy|M to *reset* your password.=重設密碼很容易。

V Tap|O "Forgot password"|A on the first screen.=在第一頁按「Forgot password」。
V Type|O the email address|D you use to log in.=輸入你登入用的電郵地址。
V Open|O our email|- and|V copy|O the six-*digit* code.=打開我們的 email，抄下那個六位數密碼。
V Enter|O the code|M within ten minutes,|- otherwise|S it|V will stop working.=十分鐘內輸入，否則就會失效。
V Create|O a new password|M with at least ten letters.=設定一個新密碼，最少十個字母。
V Avoid|O *obvious* choices,|D such as your birthday.|S They|V are|C easy to guess.=避開一眼就猜到的，例如你的生日。太容易猜。
V Never write|O it|A on the computer.|V Keep|O it|A somewhere *secure*.=千萬不要寫在電腦上，要放在安全的地方。`,
        w: [['reset', 2, ['重新設定', '刪掉', '拍下'], 'your password', 're（再）＋ set（設定）＝重新設定。'], ['digit', 5, ['位數字', '字母', '分鐘'], 'six|code', '六「位」數字組成的密碼。'], ['obvious', 5, ['一眼看穿', '很長', '很新'], 'your birthday|easy to guess', '生日很容易猜，即是太明顯。'], ['secure', 15, ['安全', '公開', '很遠'], 'Never|on the computer', '不要放電腦，相反就是放在安全的地方。']],
        q: [['那個六位數密碼在哪裏找？', '他們寄來的 email', '電話短訊', '第一版', 3], ['過了十分鐘會怎樣？', '密碼用不了', '戶口會取消', '沒事', 4], ['哪個密碼好一點？', '十個字母，沒有人猜到', '你生日', '六個數字', 5]] },
      { k: 'talk', t: '媽媽的電腦', av: 'f1', b: `
A>S My computer|V has gone|C black!|V Did|S I|V break|O it?=我的電腦全黑了！是不是我弄壞了？
B>V Don't worry,|- Mum.|V Is|S it|C *plugged in*?=不用擔心，媽。插了電嗎？
A>- Oh.|S The cable|V is|A on the floor.=噢，電線在地上。
B>V Put|O it|A back|- and|V press|O the big button.=把它插回去，再按大按鈕。
A>S It|V works!|- But now|S a box|V says|N I have won a prize!=可以了！但是現在有一個框說我中了獎！
B>V Don't touch|O it!|S It|V is|C a *trick*.=不要碰！是騙人的。
A>S It|V says|N I am the *millionth* visitor.=它說我是第一百萬個訪客啊。
B>S It|V says|O that|A to everyone.|- Just|V close|O the *window*.=它對每個人都這樣說。關了視窗就可以。
A>M Why?|S It|V is not|C cold|A in here.=為什麼？屋裏又不熱。`,
        w: [['plugged in', 7, ['插了電', '洗了', '進了屋'], 'gone black|The cable is on the floor', 'plug（插）＋ in（入）＝插了電。電線掉在地上。'], ['trick', 5, ['騙人的東西', '禮物', '電話'], "won a prize|Don't touch", '無緣無故說你中獎，叫你不要碰：騙人。'], ['millionth', 14, ['第一百萬個', '有錢的', '第一個'], 'visitor', 'million（一百萬）＋ th（第）＝第一百萬個。'], ['window', 8, ['畫面上的框', '家裏的一扇窗', '電腦的按鈕'], 'a box says|computer', 'window 可以是「窗」。說電腦，就是畫面上的框。媽媽就以為是真的窗。']],
        q: [['電腦為什麼全黑了？', '沒有插電', '中了毒', '被她弄壞了', 2], ['中獎的框要怎樣處理？', '關掉它', '按進去拿獎', '打電話問', 7], ['媽媽最後為什麼問「為什麼」？', '以為叫她關窗', '不想要獎', '覺得很冷', 8]] },
      { k: 'news', t: '一個密碼，十個麻煩', head: 'One password, ten problems', pic: 'key cross', b: `
S Many people|V use|O the same password|A for everything.=很多人所有東西都用同一個密碼。
S It|V is|C easy to remember,|- but|C just as easy to steal.=容易記，但是同樣容易被人偷。
M Last year,|S thieves|V *broke into*|O a small shopping site|- and|V took|O two million passwords.=去年有賊人入侵一個小購物網站，偷了二百萬個密碼。
S They|V then tried|O them|A on banks and email.=然後他們拿去試銀行和 email。
S One woman|V lost|O $60,000.|S The thieves|V *transferred*|O it|A to another country|M in minutes.=有一個女人失去了六萬元，賊人幾分鐘就轉到外國去了。
S Her bank|V had done|O nothing wrong.|S The two passwords|V were|C the same.=銀行沒有做錯，是兩個密碼一樣。

S It|V is|C impossible|M to remember fifty passwords.=記住五十個密碼是不可能的。
- Instead,|S experts|V suggest|O a password manager,|D an app that *stores* them for you.=專家建議用密碼管理員，即是幫你儲存密碼的 app。
S It|V also helps|M to add a second check,|D such as a code sent to your phone.=多加一重檢查也有用，例如傳到電話的密碼。`,
        w: [['broke into', 7, ['闖進去', '弄壞', '買了'], 'thieves|took two million passwords', 'break into ＝撬開進去。賊人進去偷東西。'], ['transferred', 16, ['轉走', '影印', '交還'], 'to another country', 'trans（去另一邊）＋ fer（帶）＋ red ＝轉去別處。'], ['stores', 8, ['儲存', '店鋪', '賣'], 'for you|an app', 'store 可以是「店鋪」。在這裏是動作：幫你儲存。']],
        q: [['那個女人為什麼不見了錢？', '兩個戶口用同一密碼', '銀行做錯事', '弄丟了電話', 5], ['專家建議怎樣記密碼？', '用 app 儲存', '寫在紙條上', '全部用一樣', 7], ['「第二重檢查」是什麼？', '電話收到的密碼', '另一間銀行', '換新電腦', 8]] }
    ],
    /* 17 心事 */
    [
      { k: 'note', t: '有一個大消息', from: 'Lily', b: `
- Dear Grace,=親愛的 Grace：

S I|V have|O big news.|S I|V am going to be|C a mother!=我有一個大消息：我快要做媽媽了！
S Tom|V is|C *over the moon*.|S He|V has already bought|O six pairs of tiny shoes.=Tom 開心得飛起，他已經買了六雙小小的鞋子。
S I|V am|C excited,|- but|S I|V am|C also *terrified*!=我很興奮，但是又很害怕！
M Some mornings|S I|V feel|C a bit *under the weather*,|- but|S dry biscuits|V help.=有些早上我不太舒服，吃點餅乾會好一點。
S I|V wish|N you were here,|M not on the other side of the world.=我很想你在這裏，而不是在世界另一邊。
M If you lived closer,|S I|V would cry|A on your sofa|M every day!=如果你住近一點，我會每天在你的沙發上哭！

V Write|M back|M soon.=快點回覆我。
- Love,|- Lily=愛你的 Lily`,
        w: [['over the moon', 17, ['開心得飛起', '非常忙', '去了旅行'], 'big news|six pairs of tiny shoes', '不是真的飛上月球：開心得買了六雙鞋子。'], ['terrified', 15, ['很害怕', '很興奮', '很餓'], 'excited, but', 'but 兩邊相反：興奮，但是又很害怕。'], ['under the weather', 17, ['不舒服', '下雨沒有傘', '很開心'], 'dry biscuits help', '要吃餅乾才好一點，即是身體不舒服。']],
        q: [['Lily 有什麼消息？', '懷孕了', '搬了家', '結了婚', 1], ['Grace 住在哪裏？', '很遠的地方', 'Lily 旁邊', '醫院', 5], ['Lily 心情怎樣？', '又興奮又怕', '只是害怕', '很生氣', 3]] },
      { k: 'note', t: '寫給爸爸', from: 'Ken', b: `
- Dear Dad,=爸爸：

S I|V should have called|O you|M on Sunday.=我星期日應該打電話給你。
S I|V said|N I was busy,|- but|S that|V was not|C true.=我說我忙，但是不是真的。
S I|V had lost|O my job,|- and|S I|V was|C too *ashamed*|M to tell you.=我失去了工作，覺得很羞恥，不敢跟你說。
S You|V always *put on a brave face*|M when things go wrong,|- so|S I|V thought|N I had to do the same.=每次出事你都假裝沒事，所以我以為我也要這樣。
M If I had been honest,|S you|V would have helped|O me.=如果我老實說，你一定會幫我。

S Mum|V says|N you waited by the phone until midnight.=媽媽說你在電話旁邊等到半夜。
S That|V *broke my heart*.=我聽到心都碎了。
S I|V have|O two interviews|M this week.|S I|V will be|A home|M for dinner|M on Sunday.=我這個星期有兩個面試，星期日會回來吃飯。
S I|V promise.=我答應你。
- Ken=Ken`,
        w: [['ashamed', 5, ['覺得羞恥', '很餓', '很威風'], 'had lost my job|to tell you', '失去了工作，不敢說：覺得羞恥。'], ['put on a brave face', 17, ['假裝沒事', '化一個漂亮的妝', '很大聲'], 'when things go wrong', '出了事也戴着一張勇敢的臉：假裝沒事。'], ['broke my heart', 17, ['令我很難過', '令我入醫院', '令我很生氣'], 'waited by the phone until midnight', '知道爸爸等到半夜，心裏很難過。']],
        q: [['Ken 為什麼沒有打電話？', '失去了工作，不敢說', '太忙', '電話壞了', 3], ['爸爸星期日做了什麼？', '等他的電話等到半夜', '去了找他', '和他吵架', 6], ['Ken 答應了什麼？', '星期日回家吃飯', '找到新工作', '以後每天打電話', 8]] },
      { k: 'mail', t: '慰問同事', from: 'Kelly', sub: 'Thinking of you', pic: 'heart mail', b: `
- Dear Mrs Tam,=譚太：

S We|V were|C very sad to hear|N that your mother *passed away*|M last week.=聽到你媽媽上星期離世，我們很難過。
S I|V only met|O her|M twice,|- but|S I|V will never forget|O her *warm* smile.=我只是見過她兩次，但是我不會忘記她親切的笑容。
S She|V gave|O me|O sweets|M every time,|M as if I were a child!=她每次都給我糖，把我當小孩一樣！

V Please don't think|A about work.|S Ben and I|V will take care of|O your customers.=不要擔心公事，你的客人我和 Ben 會跟進。
V Take|O as much time|M as you need.=你要休息多久都可以。
M If you want to talk, or just sit with someone,|V call|O me|M at any hour.=如果你想聊天，或者只想有人陪伴，隨時都可以打電話給我。

- With deepest *sympathy*,=謹致慰問
- Kelly=Kelly`,
        w: [['passed away', 17, ['去世了', '走過了', '搬走了'], 'very sad to hear|sympathy', '不要照字面解。是「去世」的客氣說法。'], ['warm', 8, ['親切', '暖水', '很熱'], 'smile|never forget', 'warm 可以是「暖」。說笑容，就是親切。'], ['sympathy', 5, ['慰問', '生日快樂', '投訴'], 'very sad|passed away', '有人去世，信尾寫的是慰問。']],
        q: [['發生了什麼事？', '譚太的媽媽去世了', '譚太病了', '譚太辭職', 1], ['工作方面點安排？', 'Kelly 和 Ben 幫忙', '譚太上班做', '停了生意', 4], ['Kelly 說可以怎樣？', '隨時可以打電話給她', '下星期上班', '送糖給她', 6]] },
      { k: 'letter', t: '信箱：朋友借錢', from: 'ASK JOYCE', sub: 'My friend never pays me back', pic: 'heart', b: `
- Dear Joyce,=Joyce：
S My best friend|V often borrows|O money|- and|V never pays|O me|A back.=我最好的朋友經常借錢，又不還。
S It|V is never|C a large amount,|- but|S it|V *gets on my nerves*.=每次都不是很多，但是令我很煩。
V Should|S I|V say|O something?|- Tired Friend=我應不應該作聲？——疲倦的朋友

- Dear Tired Friend,=疲倦的朋友：
S It|V is|C hard|M to talk about money|M without sounding *mean*.=說錢，很難不顯得小氣。
M If I were you,|S I|V would find|O a quiet moment|- and|V be|C polite.=如果我是你，我會找一個安靜一點的時候，客氣地說。
V Don't *beat around the bush*.|V Say,|N "I need the $500 back by Friday."=不要兜圈，直接說：「我星期五之前要取回那五百元。」
S She|V may not even know|N how you feel.=她可能根本不知道你怎樣想。
M Next time,|V say|O no|M with a smile.|S You|V are|C her friend,|- not|C her bank!=下次笑着說不行。你是她朋友，不是她銀行！`,
        w: [['gets on my nerves', 17, ['令我很煩', '令我開心', '令我很累'], 'never pays me back', '借了又不還，令人很煩。'], ['mean', 8, ['小氣', '意思是', '大方'], 'talk about money', 'mean 可以是「意思」。在這裏說人：小氣。'], ['beat around the bush', 17, ['兜圈說', '打樹叢', '吵架'], 'I need the $500 back', '叫你直接說，不要繞着說。']],
        q: [['「疲倦的朋友」煩什麼？', '朋友借錢不還', '朋友經常遲到', '自己沒錢', 1], ['Joyce 叫他怎樣說？', '直接說多少、什麼時候要', '不要作聲', '叫別人幫忙說', 7], ['下次朋友再借怎麼辦？', '笑着說不行', '再借多一點', '去銀行', 9]] },
      { k: 'story', t: '兩杯咖啡', head: 'Two Cups', pic: 'cup', b: `
M Every Saturday,|S two old friends|V met|A at the same cafe.=每個星期六，兩個老朋友都在同一間 cafe 見面。
M Then|S they|V had|O an *argument*|M about a song.|S Neither of them|V would call|M first.=後來他們為了一首歌吵架，兩個都不肯先打電話。
S Weeks|V *turned into*|O months.=幾個星期變了幾個月。
S Mr Ho|V told|O everyone|N he did not care.=何先生和每個人說，他無所謂。
- But|M every Saturday,|S he|V walked|A past the cafe|- and|V looked|A in.=但是每個星期六，他也會走過那家 cafe，看一看裏面。

M One day,|S his friend|V was sitting|A there,|M with *two cups* on the table.=有一天，他的朋友坐在那裏，桌子上有兩杯咖啡。
S Mr Ho|V went in|- and|V sat down.=何先生走進去，坐下。
N "I should have called,"|V said|S Mr Ho.=「我應該打電話給你，」何先生說。
N "The coffee is cold,"|V said|S his friend.|N "It has been cold every Saturday."=「那杯咖啡冷了，」朋友說：「每個星期六都全冷了。」
M Then|S they both|V *burst out laughing*.=然後兩個人都忍不住大笑。`,
        w: [['argument', 5, ['吵架', '生日會', '音樂會'], 'Neither of them would call', '之後兩個都不肯打電話，即是吵架了。'], ['turned into', 7, ['變了', '轉右', '進了去'], 'Weeks|months', '幾個星期「變成」幾個月，過了很久。'], ['two cups', 12, ['一直在等他', '他很口渴', '約了別人'], 'every Saturday|It has been cold', '沒有說出來：朋友每個星期六都先幫他點一杯。'], ['burst out laughing', 17, ['忍不住大笑', '爆炸', '放聲大哭'], 'they both', 'burst（爆）出笑聲：突然大笑，和好了。']],
        q: [['何先生說無所謂，其實怎樣？', '很掛念朋友', '真的無所謂', '更生氣', 4], ['那杯咖啡為什麼每次都冷？', '朋友每次都點好等他', '店鋪做得差', '何先生只遲到五分鐘', 8], ['故事最後怎樣？', '和好了', '再點一杯', '何先生走了', 9]] }
    ],
    /* 18 意見 */
    [
      { k: 'chart', t: '時間去了哪裏？', head: 'Where does our time go?', unit: ' h', pic: 'clock', b: `
S This chart|V shows|N how 1,000 office workers spend a normal weekday.=這個圖表顯示一千個上班族平日怎樣用時間。

# Work|9=上班：9 小時
# Sleep|6.5=睡覺：6.5 小時
# Phone|3.5=玩電話：3.5 小時
# Travel|1.8=坐車：1.8 小時
# Family|1.2=和家人一起：1.2 小時

S Work|V *takes up*|O more than a third|D of the whole day.=上班佔了一天超過三分之一。
S People|V spend|O *nearly*|M three times longer|A on their phones|M than with their families.=玩電話的時間，差不多是和家人一起的三倍。
- However,|S these facts|V do not tell|O the whole story.=不過，這些事實沒有說出整件事。
S Some people|V call|O their parents|M on the way home,|- so|S the two|V can *overlap*.=有些人坐車回家的時候打電話給父母，所以兩樣可以重疊。
S The company|D behind the study|V *claims*|N its app will save you an hour a day,|- but|S it|V gives|O no proof.=做這個調查的公司說它的 app 每天幫你省一個小時，但是沒有給證據。`,
        w: [['takes up', 7, ['佔了', '拿起', '開始'], 'more than a third', '說時間：take up ＝佔用。'], ['nearly', 5, ['差不多', '附近', '不夠'], 'three times', '3.5 和 1.2：差不多三倍。'], ['overlap', 5, ['重疊', '相反', '停止'], 'call their parents on the way home', '一邊坐車、玩電話，一邊和家人談：兩樣重疊在一起。'], ['claims', 18, ['他自己說', '證實了', '不承認'], 'gives no proof', '沒有證據，寫的人用 claims，即是還不相信。']],
        q: [['哪樣用時間最少？', '和家人一起', '坐車', '玩電話', 5], ['上班族睡多少？', '6.5 小時', '9 小時', '3.5 小時', 2], ['寫的人怎樣看那個 app？', '還不相信，沒有證據', '很好用', '自己正在用', 10]] },
      { k: 'news', t: '店鋪還要不要收現金', head: 'Should shops stop taking cash?', pic: 'money card', b: `
S We|V asked|O two readers,|- and|S they|V *disagree*.=我們問了兩位讀者，他們意見不同。

S Ms Cheung, a shop owner,|V says|N cash is slow and dirty.=店鋪老闆張小姐說，現金又慢又髒。
S She|V saves|O an hour|M every night|M because she has no coins to count.=她不用數零錢，每晚省下一個小時。
S She|V also *points out*|N that thieves do not visit shops with no cash.=她還指出，沒有現金的店鋪，賊人不會去。

M While that may be true,|S Mr Fong, 71,|V has|O a different opinion.=雖然可能是真的，但 71 歲的方伯有不同看法。
S His hands|V shake,|- and|S the buttons|V are|C too small.=他雙手會抖，那些按鈕又太小。
N "I am not against modern life,"|V says|S Mr Fong.|N "I just want to buy bread."=「我不是反對現代生活，」方伯說：「我只是想買麵包。」

M Although both sides make good points,|S our view|V is|C simple:|V take|O both.=雖然兩邊都有道理，我們的看法很簡單：兩樣都收。
M In a good city,|S nobody|V should be *left behind*.=在一個好的城市，沒有人應該被人丟下。`,
        w: [['disagree', 2, ['意見不一', '很開心', '一起做'], 'a different opinion', 'dis（不）＋ agree（同意）＝意見不同。'], ['points out', 18, ['指出', '估計', '否認'], 'While that may be true', 'point out ＝指出一件事實，寫的人也覺得有道理。'], ['left behind', 7, ['被人丟下', '坐在左邊', '站後面'], 'In a good city|nobody', 'left（留下）＋ behind（後面）一起看：被人丟下、不理。']],
        q: [['張小姐為什麼不想收現金？', '慢、要數、惹賊', '客人沒有現金', '銀行不收', 2], ['方伯有什麼困難？', '手抖、按鈕太小', '沒錢買麵包', '不喜歡現代東西', 5], ['文章最後贊成什麼？', '現金和卡都收', '只收卡', '只收現金', 7]] },
      { k: 'news', t: '在腦裏不肯走的歌', head: 'Why is that song still in your head?', pic: 'ear sound', b: `
S It|V happens|A to almost everyone.|S A song|V starts|A in your head|- and|V will not leave.=差不多人人都試過：有一首歌在腦裏響起，怎樣也不走。
S Scientists|V call|O it|C an "*earworm*".=科學家把它叫做「耳蟲」。
S Songs|D that are simple, fast and often repeated|V are|C the most likely to stick.=簡單、快、經常重複的歌，最容易黏着你。

S One small study|V *suggests*|N that chewing gum may help.=有一個小型研究似乎顯示，吃香口膠可能有用。
S Other people|V say|N you should listen to the whole song,|M from beginning to end.=也有人說，應該從頭到尾聽完整首歌。
M Despite many *theories*,|S nobody|V knows|N exactly why it happens.=雖然有很多說法，但沒有人知道確實原因。

S The good news|V is|N that most earworms go away|M by themselves.=好消息是，大部分耳蟲會自己離開。
- Just|V don't think|A about "Happy Birthday".|- Oh dear.|- Sorry!=記住千萬不要想起「Happy Birthday」。哎呀，對不起！`,
        w: [['earworm', 2, ['黏在腦裏的歌', '耳朵痛', '一種藥'], 'A song starts in your head', 'ear（耳朵）＋ worm（蟲）＝好像有一條蟲在耳朵裏不肯走的歌。'], ['suggests', 18, ['似乎顯示，還不肯定', '百分百證實', '完全不相信'], 'small study|may help', '研究很小，又用 may：語氣留有餘地。'], ['theories', 5, ['說法、理論', '歌手', '藥'], 'nobody knows exactly why', '還沒有答案，但有很多人想過的說法。']],
        q: [['哪種歌最容易黏着你？', '簡單、快、經常重複', '長、慢的歌', '沒有聽過的歌', 2], ['香口膠有沒有用？', '可能有，研究很小', '證實有用', '一定沒用', 3], ['作者最後為什麼說「Sorry」？', '你現在想起歌', '他寫錯了', '他不會唱歌', 7]] },
      { k: 'news', t: '「纖體茶」有沒有用', head: 'Does "Slim Tea" really work?', pic: 'cup question', b: `
S The advert|V says|N you can lose five kilos in a week.=廣告說一個星期可以減五公斤。
S Its *so-called* expert|V is|C actually an actor.=它所謂的專家，其實是演員。
S We|V asked|O three real doctors.|S None of them|V were *convinced*.=我們問了三個真醫生，沒有一個相信。

S The tea|V sends|O you|A to the toilet|M more often.=這種茶會令你多去一點洗手間。
M As a result,|S you|V lose|O water,|- not|O fat.=結果你減的是水，不是脂肪。
S The company|V *admits*,|M in very small letters,|N that "results may be different".=公司用很小的字承認「效果可能不同」。
M Although the tea is not dangerous,|S it|V costs|O $399 a box.=雖然這種茶不危險，但是要 $399 一盒。

S Walking,|M on the other hand,|V is|C free,|- and|S study after study|V has *proved*|N that it works.=走路就不同，免費，還有一個又一個研究證實有用。`,
        w: [['so-called', 18, ['所謂的，不是真的', '很有名的', '新來的'], 'actually an actor', 'so-called ＝所謂。後面立刻踢爆：其實是演員。'], ['convinced', 5, ['信服', '生氣', '受傷'], 'None of them|three real doctors', '問醫生信不信，沒有一個信服。'], ['admits', 18, ['承認', '大聲宣傳', '否認'], 'in very small letters', '用很小的字寫，即是不想說但要承認。'], ['proved', 18, ['證實了', '估計', '自己說'], 'study after study', '一個又一個研究，才可以用 proved。']],
        q: [['那個「專家」其實是什麼人？', '演員', '醫生', '老闆', 1], ['喝了之後減了什麼？', '水', '脂肪', '五公斤肉', 4], ['作者覺得哪樣好？', '走路', '纖體茶', '吃藥', 7]] },
      { k: 'chart', t: '一星期工作四天', head: 'Is a four-day week a good idea?', unit: '%', pic: 'calendar', b: `
M Last year,|S 40 companies|V tried|O a four-day week|M with full pay.=去年有 40 家公司試行一星期工作四天，薪金照舊。
S We|V asked|O them|A about their sales|M after six months.=六個月之後，我們問他們生意怎樣。

# Sales went up|46=生意好了：46%
# No change|43=沒有改變：43%
# Sales went down|11=生意差了：11%

S *Supporters*|V say|N tired workers are slow workers.=支持的人說，疲倦的員工做事也慢。
S Staff|V took|O fewer sick days,|- and|S most of them|V slept|M better.=員工少請了病假，大部分人都睡得好了。
M On the other hand,|S some managers|V are|C *doubtful*.=另一方面，有些經理有懷疑。
S One of them|V asked|N who would look after sick people on Fridays.=其中一個問：星期五誰照顧病人？

S The study|V was paid for|M by a group|D that wants shorter weeks,|- so|V read|O it|M *with a pinch of salt*.=研究是由想減少工時的團體出錢，所以看的時候要打折扣。
M In our view,|S the idea|V is|C worth trying,|- but|S *one size does not fit all*.=我們認為值得試，但是不適合每家公司。`,
        w: [['Supporters', 15, ['贊成的人', '反對的人', '病人'], 'On the other hand', '後面「另一方面」才是懷疑的人，所以這羣是贊成。support（支持）＋ ers（人）。'], ['doubtful', 14, ['有懷疑', '很肯定', '很開心'], 'On the other hand', 'doubt（懷疑）＋ ful ＝有懷疑。'], ['with a pinch of salt', 17, ['不要盡信', '加一點鹽', '大聲讀'], 'was paid for|a group that wants shorter weeks', '出錢的人本身想要這個結果，所以不要盡信。'], ['one size does not fit all', 17, ['不適合每個人', '衣服太小', '人人都一樣'], 'worth trying, but', '好像衣服那樣，一個尺碼不會適合所有人。']],
        q: [['多少家公司生意差了？', '11%', '43%', '46%', 4], ['為什麼要小心看這個研究？', '出錢的人想減工時', '得六個月', '經理說謊', 9], ['作者最後怎樣看？', '值得試，但不適合每家公司', '完全反對', '每家都要做', 10]] }
    ]
  ];

  /* ───── 字庫：每站 4 組 ───── */
  const words = [
    [
      { n: '做飯', w: ['egg|O|蛋|I ate an egg for breakfast.|我早餐吃了雞蛋。', 'tomato|O|番茄|Put a tomato in the soup.|把番茄放進湯裏。', 'salt|O|鹽|This soup needs more salt.|這個湯要多放一點鹽。', 'burn|V|燒焦，燙親|Do not burn the fish.|不要燒焦那條魚。', 'beat|V|打（蛋），打贏|Beat two eggs in a cup.|在碗裏打兩隻雞蛋。', 'heat|V|加熱；熱力|Heat the milk first.|先把牛奶加熱。', 'fry|V|炒，煎|Fry the fish in oil.|用油煎魚。', 'dish|S|一道菜，碟子|This dish is very popular.|這道菜很受歡迎。'] },
      { n: '組裝', w: ['side|O|邊，側|There is a door on this side.|這邊有一道門。', 'part|O|部分，零件|One part is missing.|少了一件零件。', 'begin|V|開始|The class will begin at ten.|課堂十點開始。', 'lay|V|平放|Lay the book on the table.|把書平放在桌子上。', 'hole|O|洞|There is a hole in my bag.|我的袋子有一個洞。', 'tight|C|緊|These shoes are too tight.|這雙鞋太緊。', 'shelf|O|層架|Put the books on the shelf.|把書放上層架。', 'piece|O|件，塊|I want a small piece of cake.|我想要一小件蛋糕。'] },
      { n: '洗衣服', w: ['coin|O|硬幣|Put a coin in the machine.|把硬幣放進機器。', 'press|V|按|Press the green button.|按綠色的按鈕。', 'inside|A|裏面|Your phone is inside the box.|你的電話在裏面。', 'warm|C|暖|The water is warm.|水是暖的。', 'dirty|C|骯髒|My shoes are dirty.|我的鞋子很髒。', 'soap|O|肥皂|Wash your hands with soap.|用肥皂洗手。', 'shirt|O|襯衫|This shirt is too big.|這件襯衫太大。', 'itself|M|它自己|The door closed by itself.|門自己關了。'] },
      { n: '去人家', w: ['enter|V|進去；輸入|Please enter by the side door.|請從側門進入。', 'flower|O|花|I gave her a flower.|我送了花給她。', 'corner|A|角落，街角|The bank is on the corner.|那間銀行在街角。', 'pull|V|拉|Pull the door, please.|請拉門。', 'ninth|D|第九|He lives on the ninth floor.|他住在九樓。', 'switch|O|電源開關|Where is the light switch?|電燈開關在哪裏？', 'cup|O|杯|I would like a cup of tea.|我想要一杯茶。', 'ice|O|冰|I want tea with no ice.|我想要一杯不加冰的茶。'] }
    ],
    [
      { n: '月結單', w: ['statement|O|月結單|I read my bank statement.|我看了銀行月結單。', 'credit|O|信貸|Can I pay by credit card?|可以用信用卡嗎？', 'monthly|D|每月的|The monthly fee is $50.|月費是 $50。', 'total|S|總數|The total is $300.|總數是 $300。', 'due|C|到期|The bill is due today.|帳單今天到期。', 'minimum|D|最低，最少|The minimum order is $100.|最少要買 $100。', 'carefully|M|仔細|Please read it carefully.|請小心看。', 'error|O|錯誤|There is an error in this bill.|帳單上有一個錯誤。'] },
      { n: '銀行信', w: ['receive|V|收到|Did you receive my email?|你收到我的 email 嗎？', 'result|O|結果|We will get the result soon.|我們很快有結果。', 'fail|V|失敗，沒有做到|He did not fail the test.|他測驗合格。', 'score|O|分數|What was your score?|你多少分？', 'low|C|低|The price is very low.|價錢很低。', 'offer|V|提供，提出|They offer free coffee.|他們提供免費咖啡。', 'support|V|支持，幫忙|My family will support me.|我的家人會支持我。', 'arrange|V|安排|I will arrange a meeting.|我會安排開會。'] },
      { n: '小心那張卡', w: ['afternoon|M|下午|I am free this afternoon.|我今天下午有空。', 'steal|V|偷|He tried to steal my bag.|他想偷我的袋子。', 'wallet|O|錢包|I left my wallet at home.|我把錢包遺漏在家裏了。', 'post|V|寄；郵政|I will post the letter today.|我今天寄了一封信。', 'strange|C|奇怪|I heard a strange noise.|我聽到怪聲。', 'trust|V|信任|You can trust her.|你可以相信她。', 'account|O|戶口，帳戶|I want to open an account.|我想開戶口。', 'urgent|C|緊急|This is an urgent message.|這個短訊很緊急。'] },
      { n: '有改動', w: ['August|M|八月|We are going there in August.|我們八月去。', 'rate|O|比率|The rate is only 2%.|息率得 2%。', 'increase|V|增加|They will increase the price.|他們會加價。', 'discount|O|折扣|Is there a discount today?|今天有折扣嗎？', 'branch|O|分行，分店|Is there a branch near here?|附近有沒有分行？', 'detail|O|細節|Tell me every detail.|每個細節都告訴我。', 'limit|O|上限|There is a limit of two bags.|最多帶兩個袋子。', 'withdraw|V|拿（錢）出來|I need to withdraw some cash.|我要提一些現金。'] }
    ],
    [
      { n: '樓層', w: ['rent|O|租金；租|The rent is too high.|租金太貴。', 'eighth|D|第八|My office is on the eighth floor.|我的公司在八樓。', 'street|A|街|This street is very busy.|這條街很熱鬧。', 'living room|A|客廳|The TV is in the living room.|電視在客廳。', 'bright|C|明亮|The room is big and bright.|房間又大又明亮。', 'pet|O|寵物|Do you have a pet?|你有沒有養寵物？', 'smoke|V|吸煙；煙|You must not smoke here.|這裏不准吸煙。', 'September|M|九月|School starts in September.|學校九月開學。'] },
      { n: '租約', w: ['tenant|S|租客|The tenant pays every month.|租客每月付租金。', 'agreement|O|協議，合約|We signed the agreement.|我們簽了合約。', 'repair|V|維修|He can repair the lift.|他會修理升降機。', 'responsible|C|要負責|Who is responsible for this?|這件事由誰負責？', 'allow|V|准許|They do not allow dogs.|他們不准養狗。', 'animal|O|動物|A cat is a small animal.|貓是小動物。', 'emergency|O|緊急情況|Call 999 in an emergency.|緊急情況打 999。', 'end|V|完，終止|The film will end at ten.|電影十點結束。'] },
      { n: '損壞', w: ['air conditioner|S|冷氣機|The air conditioner is broken.|冷氣機壞了。', 'sofa|O|沙發|The cat is on the sofa.|貓在沙發上。', 'ceiling|A|天花板|There is water on the ceiling.|天花板有水。', 'fix|V|修好了|Can you fix my bike?|你可以修理好我的單車嗎？', 'sound|O|聲|What is that sound?|那是什麼聲音？', 'mess|O|一團糟|My room is a mess.|我的房間一團糟。', 'handle|O|手柄|The door handle is loose.|門柄鬆了。', 'myself|M|我自己|I made this cake myself.|這個蛋糕是我自己做的。'] },
      { n: '鄰居', w: ['neighbour|S|鄰居|My neighbour is very kind.|我的鄰居人很好。', 'daughter|O|女兒|Her daughter is ten.|她的女兒十歲。', 'exam|O|考試|I have an exam tomorrow.|我明天考試。', 'pair|O|一對|I bought a pair of shoes.|我買了一雙鞋。', 'different|C|不同|We have different jobs.|我們做不同的工作。', 'husband|O|丈夫|Her husband is a driver.|她丈夫是司機。', 'cake|O|蛋糕|She made a cake for me.|她烤了一個蛋糕給我。', 'knock|V|敲門|Please knock before you come in.|進來之前請敲門。'] }
    ],
    [
      { n: '更新', w: ['update|V|更新|You need to update the app.|你要更新個 app。', 'version|O|版本|This is the new version.|這是新版本。', 'battery|O|電池|My battery is almost empty.|我的電話差不多沒電。', 'charger|O|充電器|Can I use your charger?|可以借你的充電器嗎？', 'connect|V|連接|I cannot connect to the wifi.|我連不到 wifi。', 'screen|O|螢幕|The screen is broken.|屏幕壞了。', 'during|M|在…期間|Do not talk during the film.|看電影期間不要聊天。', 'design|O|設計|I like the new design.|我喜歡這個新設計。'] },
      { n: '私隱', w: ['site|O|網站；地點|This site is not safe.|這個網站不安全。', 'follow|V|跟着|Please follow me.|請跟我來。', 'agree|V|同意|I agree with you.|我同意你。', 'remember|V|記得|I cannot remember his name.|我忘記了他的名字。', 'privacy|O|私隱|I need some privacy.|我需要一點私隱。', 'data|O|數據，資料|This app uses a lot of data.|這個 app 很耗數據。', 'accept|V|接受|We do not accept cards.|我們不收卡。', 'partner|S|夥伴，伴侶|My partner lives in Osaka.|我的另一半住在大阪。'] },
      { n: '密碼', w: ['password|O|密碼|Never share your password.|千萬不要告訴別人密碼。', 'type|V|打字；種類|Type your name here.|在這裏輸入你的名字。', 'create|V|建立，做|I want to create an account.|我想開帳戶。', 'birthday|O|生日|My birthday is in May.|我五月生日。', 'guess|V|猜|Can you guess my age?|你猜到我幾歲嗎？', 'somewhere|A|某個地方|I put it somewhere safe.|我把它放在安全的地方。', 'device|O|裝置，機|Turn off your device.|請關機。', 'log in|V|登入|I cannot log in today.|我今天登入不了。'] },
      { n: '教人用電腦', w: ['black|C|黑色|I have a black cat.|我有一隻黑貓。', 'win|V|贏|I hope we win.|希望我們贏。', 'prize|O|獎|He won first prize.|他拿了第一名。', 'visitor|S|訪客|The visitor sat on the sofa.|訪客坐在沙發上。', 'cable|O|電線|This cable is too short.|這條線太短。', 'million|D|一百萬|He has a million dollars.|他有一百萬。', 'mum|S|媽媽|My mum is a teacher.|我媽媽是老師。', 'touch|V|碰|Do not touch the plate.|不要碰那隻碟子。'] }
    ],
    [
      { n: '好消息', w: ['mother|S|媽媽|My mother likes tea.|我媽媽喜歡喝茶。', 'baby|S|嬰兒|The baby is asleep.|嬰兒睡着了。', 'world|A|世界|She has been around the world.|她環遊過世界。', 'tiny|C|很小|The room is tiny.|房間很小。', 'excited|C|興奮|I am excited about the trip.|去旅行令我很興奮。', 'cry|V|哭|Please do not cry.|不要哭。', 'love|V|愛，很喜歡|I love this song.|我很喜歡這首歌。', 'news|O|消息，新聞|I have some good news.|我有好消息。'] },
      { n: '老實說', w: ['father|S|爸爸|My father is a taxi driver.|我爸爸開的士。', 'true|C|真|Is this story true?|這個故事是真的嗎？', 'promise|V|答應|I promise to call you.|我答應會打電話給你。', 'heart|O|心|He has a good heart.|他心地很好。', 'brave|C|勇敢|You are very brave.|你很勇敢。', 'lonely|C|寂寞|She felt lonely in the city.|她在城市裏覺得寂寞。', 'proud|C|自豪|I am proud of you.|我為你自豪。', 'honest|C|老實|Thank you for being honest.|多謝你這麼老實。'] },
      { n: '安慰人', w: ['sad|C|傷心|The film was very sad.|那部電影很傷感。', 'sweet|O|糖；甜|He gave me a sweet.|他給了我糖果。', 'thought|O|想法；心意|That is a kind thought.|你真有心。', 'care|V|在乎，照顧|I care about my family.|我很重視家人。', 'memory|O|回憶，記性|It is a happy memory.|那是一個開心的回憶。', 'hug|O|擁抱|Give your mum a hug.|擁抱一下你媽媽。', 'alone|M|自己一個人|She lives alone.|她自己一個人住。', 'forever|M|永遠|Nothing lasts forever.|沒有東西是永遠的。'] },
      { n: '跟朋友談', w: ['borrow|V|借入|Can I borrow your pen?|可以借你的筆嗎？', 'lend|V|借出|Can you lend me $50?|可以借我五十元嗎？', 'friend|O|朋友|He is my best friend.|他是我最好的朋友。', 'often|M|經常|I often eat here.|我經常在這裏吃飯。', 'moment|O|一刻，一會兒|Please wait a moment.|請等一等。', 'feeling|O|感覺|I have a bad feeling.|我有不好的預感。', 'polite|C|有禮貌|The staff were polite.|職員很有禮貌。', 'excuse|O|藉口|That is not a good excuse.|這個藉口不好。'] }
    ],
    [
      { n: '看圖表', w: ['chart|O|圖表|Look at this chart.|看看這個圖表。', 'whole|D|整個，全部|I ate the whole cake.|我吃光整個蛋糕。', 'average|D|平均|The average age is 40.|平均年齡是 40。', 'compare|V|比較|Compare the two prices.|比較一下兩個價錢。', 'fact|O|事實|This is a fact.|這是事實。', 'proof|O|證據|Do you have any proof?|你有沒有證據？', 'seem|V|好像，似乎|They seem very happy.|他們似乎很開心。', 'common|C|常見|It is a common problem.|這個問題很常見。'] },
      { n: '兩邊都說', w: ['reader|S|讀者|One reader wrote to us.|有一個讀者寫信來。', 'opinion|O|意見|What is your opinion?|你有什麼意見？', 'although|M|雖然|I went out although it was wet.|雖然下雨，我也外出了。', 'count|V|數|Count the money again.|再數一次那些錢。', 'discuss|V|討論|We need to discuss this.|我們要討論一下這件事。', 'modern|C|現代|This is a modern city.|這是一個現代城市。', 'traditional|C|傳統|I like traditional food.|我喜歡傳統食物。', 'shake|V|震動；搖|My hands shake when I am cold.|我一冷就手抖。'] },
      { n: '科學', w: ['song|O|歌|I like this song.|我喜歡這首歌。', 'scientist|S|科學家|She is a scientist.|她是科學家。', 'stick|V|黏着|Stick the stamp here.|郵票黏在這裏。', 'repeat|V|重複|Please repeat your name.|請再說一次你的名字。', 'exactly|M|正是，確實|It cost exactly $100.|剛好一百元。', 'likely|C|很可能|It is likely to rain.|很可能會下雨。', 'head|A|頭|My head hurts.|我頭痛。', 'beginning|O|開頭|I missed the beginning.|我看不到開頭。'] },
      { n: '廣告', w: ['expert|S|專家|Ask an expert first.|先問問專家。', 'actor|S|演員|He is a famous actor.|他是出名的演員。', 'actually|M|其實|I actually like it.|其實我挺喜歡。', 'fat|O|脂肪；肥胖|This milk has no fat.|這種牛奶沒有脂肪。', 'kilo|O|公斤|I need a kilo of rice.|我要一公斤米。', 'toilet|A|洗手間|Where is the toilet?|洗手間在哪裏？', 'dangerous|C|危險|This road is dangerous.|這條路很危險。', 'none|O|一個都沒有|None of us can drive.|我們沒有人會開車。'] }
    ]
  ];

  R.stations.push(...stations);R.tricks.push(...tricks);R.texts.push(...texts);R.words.push(...words);
})(window.ENG_ROUTE);
