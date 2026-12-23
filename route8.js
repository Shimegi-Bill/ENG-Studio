/* ENG Studio 第八程教材「識覆返」：第 43–48 站、估字第 43–48 招、閱讀 30 篇、字庫 24 組、執錯 6 課、回信 6 課、自己寫 6 課
   格式同 route.js 一樣（句型 47–52 喺 data.js）。全部原創；人名、公司、酒店同舖頭都係虛構。
   文件多咗六款：im 手機一對一傾偈（on 狀態）、card 心意咭（head 咭面、from）、cal 日曆邀請（cells [月, 日, 時間, 地點]、who 出席嘅人）、
     help 網上客服（who 客服個名、cells [單號, 貨品]）、team 工作頻道（who 每個人個名、heads 每段時間）、prof 個人檔案（stats 三格數字、heads 每段標題）
   一站一個 S(站號, {…})：st、tr、tx、wd 同之前一樣；
     fx 執錯 { t, to 寫俾邊個, tip [標題, 解釋], s [[句子入面 {錯|啱|另一個錯|另一個錯}, 中文, 點解]×6] }
     ml 回信 { t, k 對方嗰份係咩文件（im、note、mail）, from, sub, vo, tip, b 對方寫嘅「English=中文」（im 前面有 A>）, p [[你想講, [啱, 中文], [錯, 點解唔得], [錯, 點解唔得]]×5], end 對方最後覆你 }
     pn 自己寫 { t, to, k（im、note、mail）, hd 情況, l [['b', 中文, '一塊|一塊|一塊'] 砌次序 或者 ['s', 中文, '句子入面 {要串嘅字}'] 串字]×6 }
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序；改咗英文要補錄音 */
(R => {
  R.fixes = {}; R.mails = {}; R.pens = {};
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.fixes[n] = m.fx; R.mails[n] = m.ml; R.pens[n] = m.pn; };

  /* ═════ 第 43 站 覆訊息 ═════ */
  S(43, {
    st: { n: '回覆訊息', can: '收到英文短訊，立刻能回覆：去、不去、遲一點到、能不能幫忙。', st: [47], art: 's43',
      more: ['打字省時的字：thx、omw', '改正自己經常寫錯的英文', '不用人幫，自己回覆一個短訊'] },
    tr: { n: '打字省時', idea: '打字快，字都縮短了：有些剩下幾個音（thx、pls、tmr），有些只寫開頭字母（btw、omw）。讀出來，再看前後，就知道是什麼。',
      ex: ['*Thx* for the photos! They look great.', 'Thx 讀出聲音好像 Thanks：多謝。', 'for the photos'],
      l: [
        { n: '剩下幾個音', s: [
          ['*Pls* call me after work.', '下班之後請打電話給我。', ['麻煩、請', '或者', '立刻'], 'call me', 'pls 讀出來：please。'],
          ['See you *tmr* at ten.', '明天十點見。', ['明天', '電視', '火車站'], 'See you|at ten', 'tmr 即是 tomorrow，拿走了那些 o。'],
          ['Did you get my *msg*? I sent it an hour ago.', '你收到我的訊息嗎？我一個小時前寄了。', ['訊息', '味精', '禮物'], 'I sent it', 'msg 即是 message。'],
          ['How many *ppl* are coming to the party?', '有多少人來派對？', ['人', '紙', '蘋果'], 'How many|coming', 'ppl 即是 people。'],
          ['The cake was *gr8*! Can I have the recipe?', '那個蛋糕很好吃！可以給我食譜嗎？', ['很棒', '八個', '很小'], 'Can I have the recipe', '8 讀 eight：gr ＋ eight ＝ great。'],
          ['Wash your hands *b4* dinner.', '吃飯之前洗手。', ['之前', '因為', '四次'], 'dinner', '4 讀 four：b ＋ four ＝ before。']] },
        { n: '只有開頭字母', s: [
          ["I'm *omw*. Save me a seat!", '我正在來，留個位給我！', ['正在來', '很累', '正在睡覺'], 'Save me a seat', 'on my way：正在來。'],
          ['*Btw*, your keys are on my desk.', '順便說，你的鑰匙在我的桌子上。', ['順便說一聲', '然後', '所以'], 'your keys are on my desk', 'by the way：順便說另一件事。'],
          ['*Idk* what time it starts. Check the ticket.', '我不知道什麼時候開場，看看門票吧。', ['我不知道', '我記得', '我害怕'], 'Check the ticket', "I don't know：我不知道。"],
          ['The boss is waiting. Please reply *asap*.', '老闆在等，請盡快回覆。', ['盡快', '晚一點', '用英文'], 'The boss is waiting', 'as soon as possible：盡快。'],
          ['*Np*! It only took a minute.', '不用客氣！一分鐘就完成。', ['小事而已', '不行', '很難'], 'It only took a minute', 'no problem：小事而已。'],
          ['Someone is at the door. *Brb*!', '有人按門鈴，我一會兒回來！', ['一會兒回來', '再見了', '很冷'], 'Someone is at the door', 'be right back：一會兒回來。']] }] },
    tx: [
      { k: 'im', t: '星期六遠足？', from: 'Toby', on: 'online', vo: 'mf', b: `
A>- Hey!|S Some of us|V are going|O hiking|M on Saturday.=喂！我們幾個星期六去遠足。
A>- *Fancy* joining us?=想一起來嗎？
B>S I|V 'd love to!|M What time?=很想啊！幾點？
A>V Meet|A at the bus stop|M at nine.|S Ana|V is bringing|O sandwiches.=九點在巴士站等。Ana 會帶三文治。
B>S I|V can bring|O fruit|- and|O a big *flask* of tea.=我可以帶水果和一大壺茶。
A>- Perfect.|S The walk|V takes|M about four hours,|- so|V wear|O good shoes.=好極了。走大約四個小時，穿一雙好鞋子。
B>- What if|S it|V rains?=下雨怎麼辦？
A>- Then|S we|V 'll *call it off*|- and|V have|O brunch|M instead.=那就取消，改去吃早午餐。
B>- Either way,|S I|V 'm|C in!=無論如何，算我一份！`,
        w: [['Fancy', 8, ['想不想', '很漂亮', '很貴'], 'joining us', 'fancy 可以是「花巧」。後面跟 joining us，就是問你想不想。'], ['flask', 3, ['保溫壺', '茶葉', '蛋糕'], 'of tea', '裝得到茶，又帶得上山：保溫壺。'], ['call it off', 25, ['取消', '打電話', '出發'], 'rains|instead', 'off 是沒有了：call it off ＝取消它。']],
        q: [['Toby 約你做什麼？', '星期六遠足', '吃早午餐', '坐巴士', 0], ['你會帶什麼去？', '水果和茶', '三文治', '四雙鞋子', 4], ['下雨怎麼辦？', '改去吃早午餐', '照樣走', '改天', 7]] },
      { k: 'im', t: '塞車遲到', from: 'Ida', on: 'typing', vo: 'gm', b: `
B>- Hi Ida,|S I|V 'm running|M twenty minutes|C late.|- Sorry!=Ida，我會遲二十分鐘，對不起！
A>- No problem.|S What|V happened?=沒問題。發生了什麼事？
B>S There|V 's been|O an accident|A on the bridge,|- and|S nothing|V is moving.=橋上有意外，車子動也不動。
B>V Shall|S I|V *hop off*|- and|V take|O the train?=我是不是下車坐火車比較好？
A>S That|V sounds|C quicker.|S The station|V is|C right beside the restaurant.=這樣快一點。車站就在餐廳旁邊。
A>S I|V 'll order|O some *starters*|M while I wait.=我等你的時候先點一些前菜。
B>V Get|O the prawns!|S I|V 'm|C starving.=點一些蝦啊！我餓得要死。
A>- Too late,|S they|V 've *sold out*.|S I|V got|O the last soup.=太遲了，賣光了。我點到最後一碗湯。
B>- On the train now.|V See|O you|M in ten!=上了火車，十分鐘後見！`,
        w: [['hop off', 25, ['下車', '跳舞', '買票'], 'take the train', 'off 是離開：跳下巴士。'], ['starters', 2, ['前菜', '車鑰匙', '甜品'], 'order|while I wait', 'start 是開始：一開始吃那些。'], ['sold out', 25, ['賣光', '很貴', '很辣'], 'Too late', 'out 是沒有了：賣到沒有了。']],
        q: [['你為什麼遲到？', '橋上有意外', '火車壞了', '睡過頭', 2], ['你最後怎樣去？', '坐火車', '走路', '等下一班巴士', 8], ['為什麼沒有蝦吃？', '賣光', '太貴', 'Ida 不喜歡', 7]] },
      { k: 'mail', t: '歡送午餐', from: 'Priya Shah', sub: 'Farewell lunch for Grace: please reply', b: `
- Hi everyone,=各位好：
S Grace|V is leaving|O us|M on the 30th|M after eleven years.=Grace 做了十一年，三十號就會離開我們。
S We|V 're having|O a *farewell* lunch|D for her|A at Blue Door|M on Friday at 12:30.=我們星期五十二點半在 Blue Door 和她吃一頓歡送飯。

- Please|V tell|O me|N whether you can come|M by Wednesday noon,|- because|S the restaurant|V needs|O a *head count*.=請最遲星期三中午告訴我來不來，因為餐廳要知道人數。
V Let|O me|V know|M too|M if you don't eat meat.=不吃肉的也告訴我。

- Also,|S I|V 'm collecting|O money for a gift.=另外，我幫忙湊錢買禮物。
S Five dollars each|V is|C plenty,|- but|S there|V 's|C *no obligation*.=每人五元就夠，不過不是一定要付。
- Please|V don't tell|O Grace.|S The gift|V is|C a surprise!=不要告訴 Grace ，那份禮物是驚喜！
- Thanks,|- Priya=謝謝，Priya`,
        w: [['farewell', 5, ['歡送', '生日', '開張'], 'Grace is leaving us', '前面說她要離開，所以是歡送飯。'], ['head count', 7, ['人數', '頭髮', '主意'], 'whether you can come|the restaurant needs', '數人頭：即是多少人來。'], ['no obligation', 4, ['不是一定要', '不准付', '不能退'], 'is plenty, but', 'but 轉彎：五元就夠，但是不付都可以。']],
        q: [['Priya 寫信來做什麼？', '問你去不去歡送午餐', '請你去生日會', '說她要辭職', 2], ['最遲什麼時候要回覆？', '星期三中午', '星期五', '三十號', 3], ['哪件事不可以和 Grace 說？', '那份禮物', '吃飯時間', '餐廳的名稱', 7]] },
      { k: 'news', t: '三個點', head: 'Three Little Dots', pic: 'phone speech', b: `
S You|V send|O a message.=你傳了一個訊息。
S Three grey dots|V appear|A on the screen:|S your friend|V is typing.=屏幕上出現三個灰點：你的朋友正在輸入。
- Then|S the dots|V *vanish*,|- and|S nothing|V comes.=然後那些點不見了，什麼都沒有來。
V Is|S she|C angry?|V Did|S you|V say|O something wrong?=她生氣了？你說錯話？

M Most of the time,|S the answer|V is|C boring.=多數時候，答案很悶。
S The doorbell|V rang.|S The baby|V woke up.|S Her boss|V walked in.=門鈴響了、嬰兒醒了、老闆走了進來。
S We|V imagine|O a storm,|- and|S it|V was only|C a *kettle* boiling.=我們幻想着暴風，原來只是水壺在燒水。

- So|V give|O people|O time.=所以，給別人時間。
M If you can't answer now,|S one short line|V is|C enough:|- "Saw this, will reply tonight."=如果你現在答不了，一句短短的就夠：「看到了，今晚回覆你。」
S It|V takes|M five seconds,|- and|S it|V *puts their mind at rest*.=只是五秒，就令對方安心。`,
        w: [['vanish', 30, ['弄丟了', '變大', '動來動去'], 'nothing comes', '代回進去：那些點不見了，之後什麼都沒有。'], ['kettle', 3, ['水壺', '朋友', '天氣'], 'boiling', '會滾，又沒什麼大不了：水壺。'], ['puts their mind at rest', 17, ['令他安心', '叫他睡覺', '令他很累'], 'will reply tonight', '心情可以休息：即是安心。']],
        q: [['文章想說什麼？', '別人還沒回覆，不要想太多', '不要用電話', '怎樣打字快一點', 7], ['別人沒有回覆，多數因為什麼？', '剛剛有事做', '生了你的氣', '不想理你', 5], ['現在沒時間回覆，怎樣做好？', '先回覆短短一句', '假裝看不到', '打電話去', 8]] },
      { k: 'im', t: '幫忙看貓', from: 'Lena', on: 'online', vo: 'gm', b: `
A>- Hi!|V Are|S you|C around|M next weekend?=你好！你下個週末在家嗎？
A>S We|V 're going|A to my sister's wedding,|- and|S nobody|V can *look in on*|O the cats.=我們去我妹妹的婚禮，沒有人可以看貓。
B>S I|V 'm|C away|M on Saturday,|- but|S Sunday|V is|C fine.=我星期六不在，但星期日沒問題。
A>S Sunday|V is|C exactly what I need!|S My neighbour|V can do|O Saturday.=我只需要星期日！我的鄰居星期六可以。
A>S They|V just need|O food and clean water.|S It|V takes|M ten minutes.=牠們只要糧食和清水，十分鐘就處理好。
B>- Easy.|M Where|V do|S I|V get|O the key?=容易。在哪裏拿鑰匙？
A>S I|V 'll *drop it through*|O your letter box|M on Friday.=我星期五放進你的信箱。
A>V Don't let|O the black one|V *fool*|O you.|S She|V acts|C hungry|M all day.=不要被一隻黑貓騙到，牠經常假裝肚子餓。
B>- Ha!|S I|V 'll be|C strong.|V Send|O me|O a list,|M just in case.=哈！我會堅定的。傳一張清單給我，以防萬一。`,
        w: [['look in on', 25, ['去看看牠們', '拍照', '餵奶'], 'nobody can|the cats', 'look in 是看進去：上去看看牠們怎樣。'], ['drop it through', 7, ['從洞放進去', '摔破了', '寄回給你'], 'your letter box', '信箱有一個洞：從那裏放鑰匙進去。'], ['fool', 35, ['騙', '餵', '嚇到'], 'acts hungry all day', 'fool 是蠢人，變成動作就是當你蠢那樣騙你。']],
        q: [['Lena 想你幫忙做什麼？', '餵貓', '去婚禮', '找貓', 1], ['你哪天去？', '星期日', '星期六', '星期五', 3], ['你怎樣拿鑰匙？', '她放進你的信箱', '去鄰居那裏拿', '在婚禮上拿', 6]] }
    ],
    wd: [
      { n: '去不去好', w: ['for sure|M|一定；肯定|I will be there for sure.|我一定會到。', "can't wait|V|很期待|I can't wait to see you.|我很期待看見你。", 'tempting|C|好吸引|The cake looks tempting.|那個蛋糕看來很吸引。', 'unsure|C|還不肯定|I am still unsure about Friday.|星期五我還不肯定。', 'plans|O|節目；安排|Do you have any plans tonight?|你今晚有節目嗎？', 'bring along|V|帶上|You can bring along a friend.|你可以帶朋友來。', 'turn up|V|到場|Please turn up on time.|請準時到場。', 'gathering|O|聚會|We have a family gathering on Sunday.|我們星期日有家庭聚會。'] },
      { n: '遲了一點點', w: ['stuck|C|困住；堵住|I am stuck in the lift.|我困了在升降機。', 'nearly there|A|就到|We are nearly there.|我們快到了。', 'hurry up|V|快點|Hurry up, the film is starting.|快點，電影開始了。', 'save a seat|V|留個位|Can you save a seat for me?|可以幫我留個位嗎？', 'set out|V|出發|We set out at six in the morning.|我們早上六點出發。', 'spot|O|位置；地方|This is my favourite spot.|這裏是我最喜歡的地方。', 'parking|O|泊車；車位|There is no parking near the hall.|禮堂附近沒有車位。', 'half past|M|……點半|The bus leaves at half past six.|巴士六點半開。'] },
      { n: '打字', w: ['autocorrect|S|自動改字|Autocorrect changed my message.|自動改字改了我的訊息。', 'typo|O|打錯字|Sorry, that was a typo.|不好意思，打錯字。', 'emoji|O|表情圖|She ends every message with an emoji.|她每個訊息後面都有一個表情圖。', 'ignore|V|不理會|Please ignore my last message.|請不要理會我上一個訊息。', 'unread|C|未讀|I have thirty unread messages.|我有三十個未讀訊息。', 'reply all|V|回覆所有人|Do not reply all to this email.|這封電郵不要回覆所有人。', 'screenshot|O|截圖|Send me a screenshot of the map.|傳一張地圖截圖給我。', 'forward|V|轉寄|Can you forward the email to me?|可以把電郵轉寄給我嗎？'] },
      { n: '幫忙', w: ['favour|O|幫忙；人情|Can you do me a favour?|可以幫我一個忙嗎？', 'lend a hand|V|幫忙|Thanks for coming to lend a hand.|多謝你來幫忙。', 'ladder|O|梯|He fell off the ladder.|他從梯子上跌下來。', 'feed|V|餵|I feed the birds every morning.|我每天早上餵鳥。', 'pop round|V|過來坐坐|Pop round for tea this afternoon.|這個下午過來喝茶。', 'swap|V|對調|Can we swap seats?|我們可以換個位嗎？', 'instructions|O|指示；說明|Read the instructions first.|先看指示。', 'treat|V|請吃東西|Let me treat you to lunch.|讓我請你吃午飯。'] }
    ],
    fx: { t: '直譯就錯', to: 'Toby', tip: ['直譯就錯', '中文一個字一個字翻譯，就會寫出 I very like。先找哪裏不順，按它，再選對的那個。'], s: [
      ['I {very like|really like|very liked|am like} this idea!', '我很喜歡這個主意！', '「很喜歡」：really like。very 不可以貼着動詞。'],
      ["{I am agree|I agree|I am agreed|I agreeing} with you. Let's go!", '我同意你，去吧！', 'agree 自己就是動詞，不用 am。'],
      ['I will {wait you|wait for you|wait to you|waiting you} at the bus stop.', '我在巴士站等你。', '等人：wait for，不要漏 for。'],
      ['What time {we should|should we|we are should|do we should} meet tomorrow?', '我們明天幾點見？', '問問題：should 先行，主角隨後。'],
      ['Sorry, I {forget|forgot|forgotten|am forget} to reply yesterday.', '不好意思，我昨天忘記回覆。', '昨天的事，用過去式：forgot。'],
      ['Can you {borrow me|lend me|borrow to me|lending me} an umbrella?', '可以借一把雨傘給我嗎？', '借出去是 lend，借回來是 borrow。']] },
    ml: { t: '同事約打球', k: 'im', from: 'Martin', on: 'online', vo: 'm', tip: ['回覆約會三件事', '先答去還是不去，再說自己的情況，最後問一句或者結尾。短，但要齊全。'], b: `
A>Hi! A few of us are playing badminton on Thursday at seven.=你好！我們幾個星期四七點打羽毛球。
A>We need one more person. Can you play?=我們差一個人，你來嗎？
A>Don't worry if you're not very good. Nor are we!=打得不好不用擔心，我們也是！
A>Dinner after, if you're hungry.=肚子餓就打完一起吃飯。`,
      p: [
        ['多謝他也邀請你', ['Thanks for asking me!', '多謝你也邀請我！'], ['Why did you ask me?', '變了質問他：「為什麼叫我？」'], ['Thank you for ask me!', 'for 後面要加 ing：asking。']],
        ['很想去', ["I'd love to play on Thursday.", '我星期四很想去打。'], ["I'd rather not play on Thursday.", 'rather not ＝不想，意思相反。'], ['I very want to play on Thursday.', "「很想」：I'd love to。"]],
        ['但會遲一點', ['I finish work at seven, so I might be ten minutes late.', '我七點下班，可能遲十分鐘。'], ['I finish work at seven, so I might be ten minutes early.', 'early ＝早到，不是遲到。'], ['I finish work at seven, so you must wait.', 'must 太硬，好像命令人等你。']],
        ['需不需要帶東西', ['Do I need to bring anything?', '我需要帶什麼嗎？'], ['Bring me something, please.', '變了叫他帶東西給你。'], ['Am I need to bring anything?', 'need 是動詞，問問題用 Do。']],
        ['吃飯也算你一份', ['And count me in for dinner!', '吃飯也算我一份！'], ["And dinner isn't for me.", '也就是說不吃。'], ['And count in me for dinner!', '整組次序：count me in。']]],
      end: 'Great, see you Thursday! Just bring some water.=好，星期四見！帶水就可以。' },
    pn: { t: '去不了生日會', to: 'Kit', k: 'im', hd: 'Kit 約你星期六去生日會，但你要上班。', l: [
      ['b', '多謝你請我去你的派對！', 'Thank you|for inviting|me|to your party!'],
      ['s', '我很想來，但是來不了。', "I'd love to come, but I can't {make} it."],
      ['b', '我要上班到八點。', 'I|have to|work|until eight.'],
      ['s', '真的很可惜！', 'What a {shame}!'],
      ['b', '不如第二天一起吃午飯？', "Why don't we|have|lunch|another day?"],
      ['s', '生日快樂，玩得開心一點！', 'Happy birthday, and {enjoy} yourself!']] }
  });

  /* ═════ 第 44 站 多謝同道歉 ═════ */
  S(44, {
    st: { n: '多謝和道歉', can: '多謝、對不起、恭喜、慰問，用英文也寫得出心意。', st: [48], art: 's44',
      more: ['bored 還是 boring，分得清', '道歉怎樣說才算真心', '自己寫一張多謝卡'] },
    tr: { n: '人還是事', idea: '同一個字兩個詞尾：ed 說人有什麼感受，ing 說事情給人什麼感覺。I am bored（我很悶），The film is boring（電影很悶）。不懂前半截，也知道在說人還是事。',
      ex: ['The climb was *exhausting*. We slept for ten hours.', '詞尾是 ing，在說事情；之後睡足十個小時，即是很累人。', 'slept for ten hours'],
      l: [
        { n: 'ed：人的感受', s: [
          ['She felt *humiliated* when everyone laughed at her.', '人人笑她，她覺得很丟臉。', ['很丟臉', '很可愛', '很飽'], 'everyone laughed at her', 'ed 說人：被人笑，當然丟臉。'],
          ['I was *amazed* at how fast she can run.', '她跑得這麼快，我很驚訝。', ['很驚訝', '很餓', '很冷'], 'how fast she can run', 'ed 說人：快得令我驚訝。'],
          ['He was *annoyed* because the neighbours played music all night.', '鄰居整晚播歌，他很煩。', ['覺得很煩', '很感動', '很自豪'], 'played music all night', 'ed 說人：吵足整晚，當然煩。'],
          ['We were *relieved* to hear that nobody was hurt.', '聽到沒有人受傷，我們鬆一口氣。', ['鬆一口氣', '很生氣', '好妒忌'], 'nobody was hurt', 'ed 說人：沒有人受傷，完全放心。'],
          ['I was *puzzled*. The key did not fit any door.', '我一頭霧水，鑰匙打不開任何一道門。', ['一頭霧水', '很開心', '很勇敢'], 'did not fit any door', 'ed 說人：想不明白，一頭霧水。'],
          ['With two hundred emails to answer, I felt *overwhelmed*.', '要回覆二百封電郵，我覺得喘不過氣。', ['喘不過氣', '很輕鬆', '很睏'], 'two hundred emails', 'ed 說人：太多，受不了。']] },
        { n: 'ing：事情怎樣', s: [
          ['His speech was so *moving* that half the room cried.', '他的演講感動得半間房間的人哭。', ['好感人', '動來動去', '很長'], 'half the room cried', 'ing 說事情：令人心動，即是感人。'],
          ['It was *embarrassing*. I called my boss "Mum".', '很尷尬，我把老闆叫做「媽」。', ['很尷尬', '很美味', '很貴'], 'I called my boss', 'ing 說事情：叫錯人，很尷尬。'],
          ['The map was *confusing*, and we got lost twice.', '那張地圖很難明，我們迷路了兩次。', ['令人混亂', '很準', '很舊'], 'got lost twice', 'ing 說事情：看完還混亂。'],
          ['A hot bath after work is so *relaxing*.', '下班浸個熱水浴，很放鬆。', ['令人放鬆', '令人怕', '很危險'], 'A hot bath after work', 'ing 說事情：令人放鬆。'],
          ['What a *refreshing* drink! I feel cool again.', '這杯東西真的提神，我又涼快了。', ['清涼提神', '很熱', '很苦'], 'I feel cool again', 'ing 說事情：fresh 是清新。'],
          ['The smell from the bin was *disgusting*. I held my nose.', '那個垃圾桶很噁心，我掩着鼻子。', ['很噁心', '很香', '很淡'], 'I held my nose', 'ing 說事情：要掩鼻，即是很噁心。']] }] },
    tx: [
      { k: 'card', t: '多謝你澆花', from: 'Flat 9B', head: 'Thank You', pic: 'leaf heart', b: `
- Dear Mr Ng,=吳先生：
S We|V came home|M last night|- and|V found|O every plant|C alive.=我們昨晚回到家，那些植物一盆都沒有死。
S You|V even *revived*|O the one I had given up on!=你還救活了我放棄了的那盆！
S It|V was|C so kind|D of you|N to come up every single day in this heat.=這麼熱你也每天上來，人真的很好。

S The little box|V is|C from Penang.=那個小盒是在檳城買回來。
S The biscuits|V are|C *rather* sweet,|- so|V have|O them|M with tea, not coffee.=那些餅挺甜，配茶比配咖啡好。
M Next time you're away,|S your fish|V are|C *in good hands*.=下次你出門，你的魚交給我們就可以。
- With thanks,|- Lena and Carl=感激，Lena 和 Carl`,
        w: [['revived', 30, ['救活', '扔掉', '拍了照片'], 'given up on', '放棄了的也能救回：救活。'], ['rather', 8, ['幾、頗', '寧願', '不是'], 'sweet, so', 'rather 後面跟一個形容詞，就是「挺、頗」。'], ['in good hands', 17, ['有人照顧好', '雙手很漂亮', '很貴'], "Next time you're away", '交在好的手裏：有人照顧得很好。']],
        q: [['他們多謝你什麼？', '每天上去照顧花', '送餅給他們', '餵魚', 3], ['那盒餅怎樣吃最好？', '配茶', '配咖啡', '即日吃光', 5], ['下次你去旅行會怎樣？', '他們幫你看魚', '他們跟你去', '他們送花', 6]] },
      { k: 'note', t: '打破了杯子', from: 'Kit', b: `
- Dear Priya,=Priya：
S I|V broke|O your blue cup|M this morning.=我今早打破了你的藍色杯子。
S I|V was washing|O it|M too fast,|- and|S it|V *slipped*.=我洗得太急，杯子滑手了。
S I|V know|N your grandmother gave it to you,|- and|S I|V feel|C *rotten*.=我知道是你奶奶送給你的，我很內疚。

S I|V have kept|O all the pieces|A in a box on your shelf.=那些碎片我全收拾好，放在你層架上的盒子裏。
S A shop in Mill Road|V *mends*|O old cups|M with gold,|- and|S I|V would like to pay|- for it.=Mill Road 有一家店鋪用金來修補舊杯子，我想付錢修好它。
M If you'd rather not,|S I|V understand.=如果你不想，我明白。
S I|V am|C so sorry.|V Can|S I|V make|O you|O dinner|M tonight?=真的很對不起。今晚我做飯給你吃好嗎？
- Kit=Kit`,
        w: [['slipped', 22, ['滑脫了手', '賣了', '變乾淨'], 'too fast|broke', '洗得急就滑手，之後才打破。'], ['rotten', 8, ['很內疚', '臭了', '很開心'], 'your grandmother gave it to you', 'rotten 平時是「腐爛」。說心情，就是很內疚。'], ['mends', 5, ['修補好', '賣', '買入'], 'all the pieces|old cups', '碎片拿去那家店鋪：當然修補好。']],
        q: [['Kit 做錯了什麼？', '打破了杯子', '沒有洗碗', '拿了盒子', 1], ['杯子為什麼這麼重要？', 'Priya 奶奶送的', '金造的', '很貴', 3], ['Kit 想怎樣補救？', '付錢找人修補', '買一隻新的', '送一條頸鏈', 5]] },
      { k: 'card', t: '早日康復', from: 'Team 5', head: 'Get Well Soon', pic: 'bed sun', b: `
- Dear Ollie,=Ollie：
S The office|V is|C far too quiet|M without you.=沒有了你，公司靜得要命。
S Nobody|V hums|A in the lift,|- and|S nobody|V knows|N how to *coax* the printer back to life.=沒有人在升降機哼歌，也沒有人能哄印表機工作。
V Don't worry|- about work.|S Mei and Theo|V are sharing|O your jobs,|- so|S nothing|V is *piling up*.=工作不用擔心。Mei 和 Theo 分擔了你的工作，沒有積壓。

V Do|O what the doctor says:|V rest,|V eat,|- and|V keep|O that leg|C up.=聽醫生說：休息、吃東西、把腳擱高。
S There|V is|O no rush.|V Come back|M when you're *back on your feet*,|- and|M not a day sooner.=不用急。完全好了才回來，早一天都不好。
S Friday cakes|V are|C on hold|M until then.=星期五蛋糕暫停，等你回來。
- Love from all of us=我們全部人上`,
        w: [['coax', 28, ['哄', '踢', '賣'], 'back to life', '把機器當小孩：哄它工作。'], ['piling up', 25, ['堆積', '全部跌下', '做完'], 'sharing your jobs', 'up 是越來越高：那些東西越積越多。'], ['back on your feet', 17, ['完全好起來', '站了起來', '穿回鞋子'], 'rest|no rush', '站得起來：即是身體全好了。']],
        q: [['Ollie 發生了什麼事？', '弄傷了腳', '辭了職', '去了旅行', 4], ['他的工作怎麼辦？', '兩個同事分擔', '等他回來做', '全部取消', 3], ['他應該什麼時候上班？', '先完全好起來', '星期五', '印表機修好之後', 5]] },
      { k: 'thread', t: '恭喜升職', sub: 'Well done!', heads: [['Marco Silva', 'Tue 09:12'], ['Hana Lee', 'Tue 09:40']], pic: 'star', b: `
- Dear Hana,=Hana：
S I|V have just heard|O the news.|- Congratulations|- on becoming head nurse!=剛剛聽到好消息，恭喜你升做護士長！
S Nobody|V deserves|O it|M more.=沒有人比你更加值得。
S I|V still remember|O your first week,|M when you cried in the store room|- and|V came out|M with a smile.=我還記得你第一個星期在儲物房哭完，笑着走出來。

- Dear Marco,=Marco：
- Thank you.|S Your note|V *made my day*.=多謝你，你的信令我整天都很高興。
S I|V would never have *lasted*|O a month|M without your coffee and your terrible jokes.=沒有了你的咖啡和爛笑話，我一個月都捱不到。
S I|V am|C a little nervous,|- to be honest.|V Can|S I|V *pick your brain*|M one day next week?=老實說，我有點緊張。下星期可以找天請教你嗎？`,
        w: [['made my day', 17, ['令我很開心', '做了一整天', '令我很累'], 'Thank you', '令我這一天變得好：很高興。'], ['lasted', 8, ['捱得到', '最後', '吃到'], 'a month without', 'last 做動詞：撐得住、捱得到。'], ['pick your brain', 17, ['請教你', '笑你', '幫你做手術'], 'nervous', '在你的腦袋裏拿知識：請教你。']],
        q: [['Hana 有什麼喜事？', '升為護士長', '生了孩子', '搬新居', 1], ['她第一個星期怎樣？', '哭過，但笑着出來', '開心得跳起', '忘記上班', 3], ['她想 Marco 怎樣幫她？', '抽時間教教她', '買咖啡', '不要再開玩笑', 7]] },
      { k: 'op', t: '怎樣才算道歉', from: 'THE DAILY PAGE', who: 'Nell Hart', head: 'How to Say Sorry and Mean It', pic: 'speech heart', b: `
S "I'm sorry you feel that way"|V is not|C an apology.=「你有這樣的感覺，我很抱歉」不是道歉。
S It|V blames|O the other person|M for being hurt.=它是怪責對方自己受傷。
S The word "but"|V is|C worse:|S it|V *rubs out*|O everything in front of it.=「但是」更糟：它擦掉前面所有東西。

S A real apology|V has|O three parts.=真正的道歉有三部分。
M First,|V say|N what you did,|M in *plain* words:|- "I forgot your birthday."=第一，直接說你做過什麼：「我忘記了你的生日。」
M Second,|V say|N how it must have felt.=第二，說對方會有什麼感受。
M Third,|V say|N what you will do now.=第三，說你現在會怎樣做。

- Then|V stop.|V Don't ask|- to be forgiven.=然後就不要再說。不要求人原諒。
S That|V is|C a gift,|- and|S gifts|V come|M in their own time.=原諒是一份禮物，什麼時候來，不由你決定。
S Saying it|V takes|M a minute.|S *Living up to it*|V takes|M longer.=說只要一分鐘，做到就要久一點。`,
        w: [['rubs out', 25, ['擦掉', '寫下', '讀出來'], 'everything in front of it', 'out 是沒有了：好像擦膠那樣擦掉。'], ['plain', 8, ['直接簡單', '平原', '很漂亮'], 'I forgot your birthday', 'plain words ＝直接、沒有修飾的說話。'], ['Living up to it', 7, ['說得出做得到', '住在上面', '忘記它'], 'Saying it takes a minute', '說完之後要做到和它一樣高：說得出做得到。']],
        q: [['文章教你什麼？', '怎樣真心道歉', '怎樣原諒人', '怎樣不用道歉', 3], ['道歉第一步說什麼？', '自己做過什麼', '為什麼不關你的事', '送什麼禮物', 4], ['說完三樣之後怎樣？', '不再說，不要求原諒', '再多說三次', '等他也道歉', 7]] }
    ],
    wd: [
      { n: '多謝', w: ['thoughtful|C|細心；有心|What a thoughtful gift!|這份禮物真有心！', 'gratitude|O|感激|She smiled with gratitude.|她感激地笑了笑。', 'touched|C|很感動|I was touched by your letter.|你的信令我很感動。', 'mean a lot|V|很重要|Your words mean a lot to me.|你的話對我很重要。', 'repay|V|報答；歸還|How can I repay you?|我怎樣報答你才好？', 'bouquet|O|花束|He gave her a bouquet of roses.|他送了一束玫瑰給她。', 'hospitality|O|熱情招呼|Thank you for your hospitality.|多謝你熱情招呼。', 'generosity|O|慷慨|We are grateful for your generosity.|很感激你這麼慷慨。'] },
      { n: '對不起', w: ['my fault|C|我的錯|It was my fault, not yours.|是我的錯，不關你的事。', 'regret|V|後悔|I regret what I said.|我後悔說了那些話。', 'careless|C|大意|It was a careless mistake.|是大意的錯。', 'upset|C|不開心|She was upset about the news.|她聽到消息很不開心。', 'misunderstanding|O|誤會|It was just a misunderstanding.|只是一場誤會。', 'make amends|V|補救|I want to make amends.|我想補救。', 'lose my temper|V|發脾氣|I try not to lose my temper.|我盡量不發脾氣。', 'sincere|C|真誠|Her apology was sincere.|她的道歉很真誠。'] },
      { n: '恭喜', w: ['engaged|C|訂了婚|They got engaged last night.|他們昨晚訂了婚。', 'promotion|O|升職|She got a promotion in May.|她五月升了職。', 'newborn|S|初生嬰兒|The newborn sleeps all day.|初生嬰兒睡了一整天。', 'achievement|O|成就|It is a great achievement.|這是很大的成就。', 'well deserved|C|實至名歸|Your prize is well deserved.|你拿獎是實至名歸。', 'best wishes|O|祝福|Send them my best wishes.|代我祝福他們。', 'anniversary|O|週年紀念|Today is our tenth anniversary.|今天是我們的十週年紀念。', 'milestone|O|里程碑|Turning fifty is a milestone.|五十歲是一個里程碑。'] },
      { n: '慰問', w: ['condolences|O|弔唁；慰問|Please accept my condolences.|請接受我的慰問。', 'grief|O|哀傷|Grief takes time.|哀傷需要時間。', 'comfort|V|安慰|I tried to comfort her.|我嘗試安慰她。', 'funeral|O|喪禮|The funeral is on Monday.|喪禮在星期一。', 'miss|V|掛念|We will miss you.|我們會掛念你。', 'recovery|O|康復|We wish you a quick recovery.|祝你早日康復。', 'pass away|V|去世|People pass away, but stories stay.|人會去世，但故事會留下。', 'be there for|V|陪伴；支持|I will always be there for you.|我會一直支持你。'] }
    ],
    fx: { t: '多謝不要寫錯', to: 'Priya', tip: ['動作加 ing', '多謝、對不起、恭喜，後面一定有 for 或者 on。留意那個小字，和後面動作的樣子。'], s: [
      ['Thank you for {help|helping|helped|to help} me with the boxes.', '多謝你幫我搬那些箱子。', 'for 後面的動作加 ing：helping。'],
      ["I'm sorry {for late|for being late|for lately|to being late} last night.", '昨晚遲到，對不起。', 'late 不是動作，要有 being。'],
      ['{Congratulation|Congratulations|Congratulate|Congratulating} on your new baby!', '恭喜你有了嬰兒！', '「恭喜」永遠有 s。'],
      ['Thank you for your {advices|advice|advise|advising}. It really helped.', '多謝你的意見，很有用。', 'advice 不可數，不加 s。advise 是動詞。'],
      ["I {didn't meant|didn't mean|don't meant|not mean} to wake you up.", '我不是有心吵醒你。', "didn't 後面用原形：mean。"],
      ["We're so happy {to you|for you|with you|on you}!", '我們很替你開心！', '替人開心：happy for you。']] },
    ml: { t: '鄰居的道歉字條', k: 'note', from: 'Abe', vo: 'm', tip: ['先多謝，再回應', '收到別人道歉：先多謝，再說沒有事，最後送回一句溫暖的話。說真話也可以，但要溫柔。'], b: `
Dear neighbour,=鄰居你好：
I'm sorry about the noise last night. It was my daughter's birthday, and we forgot the time.=昨晚很吵，對不起。我的女兒生日，我們忘記了時間。
I hope we didn't keep you awake.=希望沒有吵得你睡不着。
There's some cake in this bag for you.=那個袋子裏有些蛋糕給你。
Abe, Flat 12A=Abe，12A 室`,
      p: [
        ['多謝字條和蛋糕', ['Thank you for your note and the cake.', '多謝你的字條和蛋糕。'], ['Thank you for your noise and the cake.', 'noise ＝吵聲，note 才是字條。'], ['Thanks you for your note and the cake.', 'Thanks 和 Thank you，選一個。']],
        ['叫他不用擔心', ["Please don't worry about it.", '不用擔心。'], ["Please don't do it again.", '這句是罵人。'], ['You should worry about it.', '意思相反：你應該擔心。']],
        ['老實說聽到一點', ['I did hear some music, but it stopped by midnight.', '我是聽到一點點音樂，不過十二點前停了。'], ['I heard loud music until the morning.', '誇張了：變了聽到天亮。'], ['I did heard some music, but it stopped by midnight.', 'did 後面用原形：hear。']],
        ['祝他的女兒生日快樂', ['Happy birthday to your daughter!', '祝你的女兒生日快樂！'], ['Happy birthday to you!', '生日的不是他，是他的女兒。'], ['Your daughter happy birthday!', 'Happy birthday 先行，to 後面是人。']],
        ['請他上來喝茶', ['Come up for tea one afternoon.', '找一個下午上來喝一杯茶。'], ['Go up for tea one afternoon.', '叫人來自己家，用 come。'], ['You must come up for tea today.', 'must 和 today 太急，好像命令。']]],
      end: "How kind! We'd love to. How about Sunday?=你真好！我們很想來。星期日好嗎？" },
    pn: { t: '多謝老師', to: 'Mrs Lam', k: 'note', hd: '夜校最後一節課，你寫一張卡多謝林老師。', l: [
      ['b', '多謝你教我英文。', 'Thank you|for teaching|me|English.'],
      ['s', '你很有耐性。', 'You are so {patient}.'],
      ['b', '我以前很害怕說英文。', 'I|used to be|afraid|to speak.'],
      ['s', '現在我有信心多了。', 'Now I feel more {confident}.'],
      ['b', '我永遠不會忘記你的課。', 'I|will never|forget|your lessons.'],
      ['s', '祝你一切順利。', 'I {wish} you all the best.']] }
  });

  /* ═════ 第 45 站 推同改期 ═════ */
  S(45, {
    st: { n: '推辭和改期', can: '不去、不要、改時間，用英文說得清楚，又不會失禮。', st: [49], art: 's45',
      more: ['over、under、mis 開頭的字怎樣猜', '日曆邀請、請柬看得懂', '自己寫一封改期電郵'] },
    tr: { n: '前面加字頭', idea: '很多字前面加了字頭：over 是「太多」，under 是「不夠」，mis 是「錯了」，re 是「再一次」。遮住字頭，回看後面你認識的那個字。',
      ex: ['I *misread* the time and came an hour early.', 'mis ＝錯了，read ＝讀：看錯了時間。', 'came an hour early'],
      l: [
        { n: '太多和不夠', s: [
          ['I *overslept* and missed my train.', '我睡過頭，趕不上火車。', ['睡過頭', '早起牀', '睡不着'], 'missed my train', 'over ＝太多：睡得太多。'],
          ["The steak is *overcooked*. It's as hard as a shoe.", '那塊牛排煮得太久，硬得好像鞋子。', ['煮得太久', '未熟', '太小'], 'as hard as a shoe', 'over ＝太多：煮得過久。'],
          ['They *undercharged* us: the bill should be 80 dollars, not 50.', '他們少收了錢：應該是八十元，不是五十元。', ['少收了錢', '多收了錢', '不收錢'], 'should be 80 dollars, not 50', 'under ＝不夠：收得不夠。'],
          ['I *underestimated* the traffic, so I was late.', '我低估了塞車，所以遲到。', ['低估了', '避開了', '喜歡'], 'so I was late', 'under ＝不夠：猜得不夠。'],
          ['My bag was *overweight*, and I had to pay 30 dollars more.', '我的行李箱過重，要多付三十元。', ['過重', '太輕', '打開了'], 'had to pay 30 dollars more', 'over ＝太多，weight ＝重量。'],
          ['Nurses here are *underpaid*, so many leave for better jobs.', '這裏的護士薪金太低，很多人轉去做更好的工作。', ['薪金太低', '薪金很高', '很空閒'], 'leave for better jobs', 'under ＝不夠：付得不夠錢。']] },
        { n: '錯了、再一次', s: [
          ['I *misheard* him. He said "fifteen", not "fifty".', '我聽錯他的話。他說十五，不是五十。', ['聽錯了', '罵了', '打了電話給'], 'He said "fifteen", not "fifty"', 'mis ＝錯了：聽錯。'],
          ['I *misplaced* my glasses. They were on my head all the time.', '我忘記把眼鏡放了在哪裏，原來一直在頭上。', ['放錯了地方', '買了', '弄壞了'], 'They were on my head', 'mis ＝錯了，place ＝放：放錯地方找不到。'],
          ['I *mistook* the salt for sugar. The cake was awful.', '我把鹽當作糖，那個蛋糕很難吃。', ['認錯了', '賣了', '多加了'], 'The cake was awful', 'mis ＝錯了，took ＝當作：當錯了。'],
          ['Your form was blank. Please *resubmit* it.', '你的表格是空白的，請再交一次。', ['再交一次', '扔掉它', '拍下'], 'was blank', 're ＝再一次：再交。'],
          ["The soup is cold. I'll *reheat* it.", '那些湯冷了，我把它翻熱。', ['翻熱', '倒了', '加鹽'], 'is cold', 're ＝再一次，heat ＝熱。'],
          ['We *rearranged* the chairs to make more room.', '我們重新排過椅子，騰多一點位置。', ['重新排過', '賣了', '坐在'], 'to make more room', 're ＝再一次，arrange ＝排好。']] }] },
    tx: [
      { k: 'cal', t: '拍團隊照片', from: 'Theo Park', head: 'Team photo', cells: ['MAR', '14', '10:30 – 11:00', 'Front steps'], who: ['Mei', 'Kit', 'Ollie', 'Dan'], b: `
S We|V 're having|O a new team photo|C taken|M for the website.=我們要拍新的團隊照片放上網。
- Please|V wear|O something plain,|- and|V *steer clear of*|O stripes.=請穿淨色衣服，避免條紋。
S The photographer|V can only stay|M until noon,|- so|- please|V be|A there|M *on the dot*.=攝影師只可以留到中午，所以請準時到。
M If it's raining,|S we|V 'll use|O the *lobby*.=下雨就在大堂拍。
- Can't make it?|V Suggest|O another time|M before Friday.=來不了？請星期五前提議另一個時間。`,
        w: [['steer clear of', 7, ['避開', '開車去', '一定要穿'], 'something plain', '好像開車避開東西：不要穿條紋。'], ['on the dot', 17, ['準時', '在點上面', '遲一點'], 'can only stay until noon', '時針剛剛指着點：準時。'], ['lobby', 5, ['大堂', '天台', '沙灘'], "If it's raining", '下雨要進屋拍，又夠位置站：大堂。']],
        q: [['為什麼要拍照？', '放上網頁', '送給客人', '開派對', 0], ['穿什麼衣服最好？', '淨色衣服', '條紋衣服', '制服', 1], ['下雨怎麼辦？', '在大堂拍', '改星期五', '取消', 3]] },
      { k: 'mail', t: '去不了婚禮', from: 'Hana Lee', sub: 'Your big day', b: `
- Dear Joe and Ana,=Joe、Ana：
- Thank you so much|- for inviting us|- to your wedding.=非常感謝你們請我們去婚禮。
S We|V were|C so happy|N to see your names on the card.=看見卡片上你們的名字，我們很開心。

M Sadly,|S we|V won't be able to|V be|A there.=好可惜，我們來不了。
S Tom's operation|V is|C on the same day,|- and|S it|V can't be *put back*.=Tom 同一天做手術，不可以推遲。
S We|V are|C *gutted*.=我們很失望。

S We|V 'd love to|V take|O you both|A out for dinner|M when you're back from your *honeymoon*.=等你們度完蜜月回來，我們很想請你們兩個吃飯。
V Save|O us|O some photos|- and|O a very small piece of cake!=留照片和一小塊蛋糕給我們！
- With love,|- Hana and Tom=愛你們的 Hana 和 Tom`,
        w: [['put back', 25, ['推遲', '放下', '做完了'], 'on the same day', '把日期放後一些：推遲。'], ['gutted', 29, ['很失望', '很興奮', '很餓'], 'Sadly', '前面說了很可惜：這是負面字，很失望。'], ['honeymoon', 2, ['蜜月旅行', '月餅', '婚紗'], 'your wedding|back from', 'honey 蜜，moon 月：蜜月。']],
        q: [['Hana 寫信來做什麼？', '說去不了婚禮', '說會去婚禮', '請人去婚禮', 3], ['為什麼去不了？', 'Tom 那天做手術', '不在香港', '沒有請他們', 4], ['他們提議什麼？', '遲一點請新人吃飯', '改婚期', '看直播', 6]] },
      { k: 'talk', t: '推銷電話', av: 'staff', pic: 'phone cross', vo: 'mf', b: `
A>- Good afternoon!|V Have|S you|V got|O two minutes|- to save money on your phone?=你好！你有兩分鐘嗎？幫你節省電話費。
B>S I|V 'm|A at work,|- I'm afraid.=不好意思，我正在上班。
A>S It|V 's|C very quick.|S This offer|V ends|M at midnight!=很快的。這個優惠今晚十二點結束！
B>S It|V sounds|C good,|- but|S I|V never decide|M *on the spot*.=聽起來挺好，不過我從來不會即場決定。
A>S Everyone|V says|O that,|- and then|S they|V miss|O it!=人人都這樣說，然後就錯過了！
B>S You|V can email|O me|O the details.|S I|V 'll *sleep on it*.=你可以把資料電郵給我，我想先想一晚。
A>V Can|S I|V just take|O your card number|- to hold the price?=我可以拿你的卡號，留住價錢嗎？
B>- No, thank you.|S I|V never *give that out*|- over the phone.=不用了，謝謝。我從來不會在電話裏說卡號。
B>S I|V 'm going to|V hang up|M now.|V Have|O a good day.=我現在掛線了，祝你有愉快的一天。`,
        w: [['on the spot', 7, ['即場', '在骯髒的地方', '準時'], 'I never decide', '站在那一點就決定：即場。'], ['sleep on it', 17, ['想一晚才決定', '睡在上面', '立刻要'], 'email me the details', '睡醒先答你：想一晚。'], ['give that out', 25, ['說給別人知道', '派給街坊', '寫錯'], 'over the phone', 'out 是出去：說出去。卡號不可以亂說。']],
        q: [['他打電話來做什麼？', '推銷電話計劃', '歸還電話', '訂座', 0], ['你怎樣推辭？', '說要想一晚', '答應了他', '立刻罵他', 5], ['為什麼你不給卡號？', '從來不在電話裏說', '那張卡過了期', '沒有帶錢包', 7]] },
      { k: 'news', t: '溫柔的「不」', head: 'The Gentle No', pic: 'speech heart', b: `
S Some people|V say|O yes|M to everything.=有些人什麼都說好。
S They|V bake|O the cake,|V cover|O the shift|- and|V drive|O the neighbour|A to the airport.=做蛋糕、頂更、載鄰居去機場，全部都是他們做。
- Then|M one day|S they|V *snap*.=然後有一天就爆發。

S A gentle no|V has|O two halves.=溫柔的「不」有兩截。
M First,|V thank|O the person.|M Then|V say|O it|M in one short line:|- "I can't this week."=先多謝對方，然後用一句短的說：「我這個星期不行。」
S You|V don't owe|O anyone|O a long story.=你不用向人交代一大段故事。
S Three excuses|V sound|C like a lie,|- even when they are true.=三個藉口聽起來就像說謊，就算是真的。

M If you want to help later,|V say|N when.|M If you don't,|V *leave it out*.=想遲一點幫，就說明什麼時候；不想，就不要提。
S "Maybe next time"|V is|C a promise *in disguise*.=「下次吧」其實是喬裝了的承諾。`,
        w: [['snap', 8, ['忍不住爆發', '拍快照', '睡着了'], 'say yes to everything|Then one day', 'snap 是「啪」一聲折斷。說人，就是忍不住爆發。'], ['leave it out', 25, ['不要提', '放外面', '多寫一點'], "If you don't", 'out 是不進：不要寫進去。'], ['in disguise', 30, ['喬裝了', '很小聲', '很貴'], 'Maybe next time', '代回進去：聽起來不像，其實是一個喬裝了的承諾。']],
        q: [['文章想你學會什麼？', '有禮貌地推辭', '什麼都答應', '怎樣烤蛋糕', 3], ['怎樣推辭才對？', '多謝，再用一句說清楚', '說三個藉口', '假裝聽不到', 4], ['「下次吧」有什麼問題？', '等於答應了下次', '太長', '很沒禮貌', 8]] },
      { k: 'thread', t: '改開會時間', sub: "Thursday's meeting", heads: [['Dan Cole', 'Mon 16:20'], ['Karen Fok', 'Mon 17:05'], ['Dan Cole', 'Tue 09:02']], pic: 'calendar', b: `
- Hi Karen,=Karen：
S I|V have to *pull out of*|O Thursday's meeting.|S My son's school|V has called|O me|A in.=星期四的會議我要退出，我兒子的學校叫我上去。
V Would|S Wednesday at three|V work|- for you?=星期三三點你可以嗎？

- Hi Dan,=Dan：
S Wednesday afternoon|V is|C *out of the question*.|S I|V 'm training|O new staff|M all day.=星期三下午不可能，我一整天在訓練新同事。
V Could|S you|V do|O Friday,|M any time after ten?=星期五十點之後，你們有誰可以嗎？
M If not,|S a phone call|V *would do*.=如果不行，打電話說也可以。

S Friday at eleven|V is|C perfect.|S I|V 'll book|O the small room|- and|V send|O a new invite.=星期五十一點就最好。我會訂小房間，再寄新邀請。
- Thanks|- for being so flexible.=多謝你這麼遷就人。`,
        w: [['pull out of', 25, ['退出', '拉出來', '主持'], 'has called me in', 'out 是離開：退出會議。'], ['out of the question', 17, ['不可能', '沒問題', '很多問題'], 'all day', '連問也不用問：不可能。'], ['would do', 8, ['都可以', '會做', '做完'], 'If not', 'do 可以是「夠用、也可以」。']],
        q: [['這三封電郵在做什麼？', '找另一個時間開會', '取消房間', '請人吃飯', 2], ['為什麼星期三不行？', 'Karen 訓練新同事', 'Dan 放假', '房間滿了', 4], ['最後什麼時候開會？', '星期五十一點', '星期三三點', '星期四早上', 7]] }
    ],
    wd: [
      { n: '有禮貌地推辭', w: ['turn down|V|推卻|It is hard to turn down a free meal.|免費餐很難推辭。', 'unable|C|沒辦法|I am unable to attend.|我沒辦法出席。', 'prior|D|之前已有的|I had no prior warning.|我事前沒有收過通知。', 'commitment|O|承擔；承諾|Keeping a dog is a big commitment.|養狗是很大的承擔。', 'hesitate|V|猶豫|Do not hesitate to call me.|不用猶豫，隨時打電話給我。', 'sadly|M|好可惜|Sadly, I cannot come.|很可惜，我來不了。', 'flexible|C|有彈性|My hours are flexible.|我的工作時間很有彈性。', 'understanding|C|體諒人|My boss was very understanding.|我的老闆很體諒人。'] },
      { n: '改時間', w: ['bring forward|V|提早|Can we bring forward the meeting?|可以提早開會嗎？', 'push back|V|推遲|We had to push back the opening.|我們要推遲開幕。', 'clash|V|撞時間|The two classes clash.|兩節課撞時間。', 'free up|V|騰出|I will free up an hour for you.|我會騰出一個小時給你。', 'fortnight|M|兩個星期|I will be back in a fortnight.|我兩個星期後回來。', 'the day after tomorrow|M|後天|See you the day after tomorrow.|後天見。', 'tentative|C|暫定|The date is tentative.|那個日期是暫定的。', 'double-booked|C|撞了兩個約|Sorry, I am double-booked on Friday.|不好意思，我星期五撞了兩個約會。'] },
      { n: '請柬', w: ['RSVP|V|回覆去不去|Please RSVP by Friday.|請最遲星期五回覆去不去。', 'dress code|O|衣着要求|Is there a dress code?|有衣着要求嗎？', 'plus one|O|同伴|You may bring a plus one.|你可以帶一位同伴。', 'venue|O|場地|The venue is near the station.|那個場地靠近車站。', 'attend|V|出席|Two hundred people will attend.|會有二百人出席。', 'refreshments|O|茶點|There will be refreshments after the talk.|說完之後有茶點。', 'formal|C|正式|It is a formal dinner.|是一個正式晚宴。', 'guest of honour|S|主禮嘉賓|The guest of honour arrived late.|主禮嘉賓遲到。'] },
      { n: '推銷', w: ['salesperson|S|推銷員|The salesperson would not stop.|那個推銷員說個不停。', 'pushy|C|硬銷；很煩|I do not like pushy shops.|我不喜歡硬銷的店鋪。', 'free trial|O|免費試用|The free trial lasts a week.|免費試用一星期。', 'commit|V|落實；決定|I am not ready to commit.|我還沒準備好決定。', 'bargain|O|划算的東西|This coat was a bargain.|那件外套買得很划算。', 'persuade|V|說服|He tried to persuade me.|他想說服我。', 'no strings attached|C|沒有附帶條件|It is free, with no strings attached.|免費，沒有附帶條件。', 'limited|C|有限|Seats are limited.|座位有限。'] }
    ],
    fx: { t: '改期的小字', to: 'Dan', tip: ['約時間的小字', '星期幾用 on、幾點用 at、「最遲」用 by。還有幾個動詞，後面不用加小字。'], s: [
      ["Sorry, I'm not free {in Friday|on Friday|at Friday|for Friday}.", '不好意思，我星期五沒空。', '星期幾、哪一天：on。'],
      ["I'm not {convenient|available|convenience|availability} tomorrow.", '我明天不方便。', '說人「不方便」不用 convenient，用 available。'],
      ["Let's {discuss about|discuss|discussing|discuss for} it next week.", '我們下星期再談。', 'discuss ＝談論……，後面不用 about。'],
      ['I {will can|will be able to|can will|will able to} join you in June.', '我六月可以加入你們。', 'will 後面不可以跟 can，用 be able to。'],
      ['Please {reply me|reply to me|reply with me|replying me} before noon.', '請中午前回覆我。', '回覆人：reply to。'],
      ['We must decide {until|by|in|during} next Monday, or we lose the room.', '我們最遲下星期一要決定，否則就沒有房間了。', '「最遲」：by。until 是「一直到」。']] },
    ml: { t: '舊同學找你投資', k: 'im', from: 'Gary', on: 'online', vo: 'm', tip: ['推辭得清楚', '讚一句，說清楚不行，再開另一條路。千萬不要用「下次吧」，他會當你答應了。'], b: `
A>Long time no see! How have you been?=很久沒見！近況怎樣？
A>I'm starting a small business, and I'd love to tell you about it over coffee.=我正在開一盤小生意，很想約你喝咖啡談談。
A>You only need to put in five thousand dollars, and you'll double it in a year!=你只需要放五千元，一年就翻一倍！
A>Are you free on Sunday?=你星期日有空嗎？`,
      p: [
        ['很開心收到他的訊息', ["It's good to hear from you!", '很開心收到你的訊息！'], ["It's good to hear you!", 'hear you ＝聽到你的聲音；收到消息是 hear from you。'], ['Who is this?', '很沒禮貌：「你是誰？」']],
        ['恭喜他開生意', ['Congratulations on the new business.', '恭喜你開新生意。'], ['Congratulation for new business.', '恭喜要有 s，然後用 on。'], ['Good luck finding a new job.', '他開生意，不是找工作。']],
        ['清楚說不投資', ["Thanks for thinking of me, but investing isn't for me.", '多謝你想起我，不過投資不適合我。'], ['Maybe next time.', '聽起來好像下次會投資，他會再找你。'], ["Thanks for thinking of me. I'd love to invest.", '即是答應了！']],
        ['但仍然想見他', ["I'd still love to catch up, just as friends.", '我仍然想敘舊，純粹做朋友。'], ["I'd still love to catch you, just as friends.", 'catch you ＝捉住你；敘舊是 catch up。'], ['Please never call me again.', '即是絕交。']],
        ['提議星期日走走', ['How about a walk on Sunday morning?', '星期日早上去走走好嗎？'], ['How about walk on Sunday morning?', 'How about 後面放名詞：a walk。'], ['How about coffee to talk about money?', '又回去談錢。']]],
      end: "Fair enough! A walk sounds great. Ten o'clock?=明白！走走也好。十點？" },
    pn: { t: '改看牙醫的時間', to: 'Moss Dental', k: 'mail', hd: '你星期二三點約了看牙醫，但公司突然要開會。', l: [
      ['b', '我星期二三點有一個預約。', 'I|have|an appointment|on Tuesday at three.'],
      ['s', '很可惜，我來不了。', "{Sadly}, I can't make it."],
      ['b', '公司突然有點事。', 'Something|has come up|at work.'],
      ['s', '星期四還有位嗎？', 'Do you have any {space} on Thursday?'],
      ['b', '四點之後什麼時候都可以。', 'Any time|after four|is fine|for me.'],
      ['s', '不好意思，麻煩到你。', 'Sorry for the {trouble}.']] }
  });

  /* ═════ 第 46 站 投訴 ═════ */
  S(46, {
    st: { n: '投訴', can: '貨不對、住得不好、東西不見了，用英文說得清楚，得到合理的回應。', st: [50], art: 's46',
      more: ['正式信愛用的大字怎樣猜', '投訴要說齊哪三樣', '自己寫一封退款電郵'] },
    tr: { n: '正式說法', idea: '正式信愛用大字：purchase 其實是 buy，assist 其實是 help。不懂大字，就猜這裏平時會說哪個字，多數對。',
      ex: ['We will *commence* work at 9 a.m. and finish by noon.', '後面有 finish（完成），前面就是「開始」：平時說 start。', 'finish by noon'],
      l: [
        { n: '大字動詞', s: [
          ['You may *purchase* tickets at the front desk.', '你可以在前台買票。', ['買', '扔掉', '撕'], 'tickets at the front desk', 'purchase ＝ buy：買。'],
          ['Our staff will *assist* you with your bags.', '我們的職員會幫你拿行李。', ['幫', '搜', '賣'], 'with your bags', 'assist ＝ help：幫。'],
          ['Please *retain* your receipt. You will need it for a refund.', '請保留收據，退款要用。', ['保留', '扔掉', '簽名'], 'You will need it', 'retain ＝ keep：保留。'],
          ['We will *terminate* your contract if you do not pay.', '如果你不付錢，我們會終止合約。', ['終止', '寄出', '更新'], 'if you do not pay', 'terminate ＝ end：終止。'],
          ['Keep the taxi receipt, and we will *reimburse* you.', '留下的士收據，我們會把錢還給你。', ['把錢還給', '載', '罰'], 'Keep the taxi receipt', 'reimburse ＝ pay back：還錢。'],
          ['Please *notify* us by email if your address changes.', '如果地址有改，請電郵通知我們。', ['通知', '探', '投訴'], 'by email', 'notify ＝ tell：通知。']] },
        { n: '其他大字', s: [
          ['Do you have *sufficient* time to finish, or do you need more?', '你夠時間做完嗎？還是需要多一點？', ['足夠', '很短', '寶貴'], 'or do you need more', 'sufficient ＝ enough：足夠。'],
          ['*Prior to* boarding, please show your passport.', '上機之前，請出示護照。', ['……之前', '……之後', '……期間'], 'show your passport', 'prior to ＝ before：之前。'],
          ['The shop is open daily, *with the exception of* Mondays.', '店鋪每天開，星期一除外。', ['除了', '包括', '特別是'], 'open daily', 'with the exception of ＝ except：除外。'],
          ['Please give the address of your *residence*, not your office.', '請寫你的住址，不是公司地址。', ['住的地方', '公司', '學校'], 'not your office', 'residence ＝ home：住的地方。'],
          ['We have had *numerous* calls: over two hundred today.', '我們收到很多電話，今天超過二百個。', ['很多', '很少', '很長'], 'over two hundred', 'numerous ＝ many：很多。'],
          ['The manager is *currently* on another call. Please wait.', '經理現在在聽另一個電話，請等等。', ['現在', '昨天', '從來'], 'Please wait', 'currently ＝ now：現在。']] }] },
    tx: [
      { k: 'help', t: '水壺漏水', from: 'HomeNest', who: ['Jo'], cells: ['Order 70418', 'Glass kettle'], pic: 'cup drop', vo: 'gm', b: `
A>- Hi, I'm Jo.|M How|V can|S I|V help|M today?=你好，我是 Jo，今天有什麼可以幫你？
B>S I|V bought|O a kettle|M last week,|- and|S it|V leaks|M all over the table.=我上星期買了水壺，漏得整張桌子都是水。
A>- Oh no.|M Where|V is|S the water|V coming from?=哎呀。水從哪裏漏出來？
B>S There|V 's|O a *hairline* crack|A near the *handle*.=手柄旁邊有一條很幼的裂痕。
A>V Could|S you|V send|O me|O a photo of it?=可以拍一張照片給我看嗎？
B>- Here you are.|S I|V still have|O the receipt|M too.=在這裏。我還有收據。
A>- Thank you.|S That|V 's clearly|C our *fault*.|V Would|S you|V like|O a new one or your money back?=多謝。明顯是我們的錯。你想要新的，還是退款？
B>S I|V 'd rather|V have|O my money|A back,|- please.=我寧願退款，謝謝。
A>- Done.|S You|V 'll see|O it|A in your account|M within five days,|- and|S there|V 's|O no need to send the kettle back.=處理好。五天內會退回你的戶口，水壺不用寄回來。`,
        w: [['hairline', 28, ['很幼', '很長', '很深色'], 'crack', 'hair 頭髮，line 線：幼得好像一條頭髮。'], ['handle', 8, ['手柄', '處理', '蓋子'], 'near the', 'handle 做動詞是處理。在水壺上的，就是手柄。'], ['fault', 30, ['錯', '功勞', '主意'], 'your money back', '代回進去：肯退款，即是認錯。']],
        q: [['你找客服做什麼？', '水壺漏水', '水壺太小', '多買一個水壺', 1], ['Jo 叫你給他看什麼？', '一張照片', '那張信用卡', '盒子', 4], ['你選了什麼？', '退款', '換新的', '拿去修理', 7]] },
      { k: 'letter', t: '投訴酒店', from: 'FLAT 6, OAK STREET', sub: 'Complaint about Room 218', pic: 'bed', b: `
- Dear Manager,=經理：
S I|V am writing|- about my stay at the Grand Pier Hotel|M on 3 and 4 May.=我寫信是想說五月三號、四號在 Grand Pier 酒店住宿的事。
S We|V had booked|O a quiet room|D with a sea view.=我們訂了一間安靜的海景房間。
- Instead,|S we|V were put|A in Room 218,|D which *faces* the car park.=怎料給我們 218 號房，對着停車場。
S Lorries|V came and went|M from five in the morning,|- and|S we|V *hardly* slept.=早上五點起就有貨車進進出出，我們幾乎沒有睡過。
S The shower|V was|C cold|M both days.|M When I told the front desk,|S nobody|V came.=兩天洗澡都是冷水。我和前台說了，沒有人來。

S I|V would like|O half of the room price|C returned.=我想退回一半房租。
S I|V have stayed|- with you|M many times,|- and|S this|V was|C *out of character*.=我住過你們酒店很多次，這次真的不像你們平時。
S I|V look forward to|O your reply|M within two weeks.=希望你兩星期內回覆我。
- Yours sincerely,|- Karen Fok=Karen Fok 敬上`,
        w: [['faces', 35, ['對着', '臉', '遮住'], 'the car park', 'face 是臉，變成動作就是面向着。'], ['hardly', 27, ['幾乎沒有', '很努力地', '很早'], 'from five in the morning', 'hardly 帶着「不」的意思：幾乎沒有睡。'], ['out of character', 17, ['不像平時', '沒有字母', '很有性格'], 'stayed with you many times', '走出了平時的性格：不像平時。']],
        q: [['這封信想做什麼？', '投訴房間，取回錢', '訂房', '多謝酒店', 6], ['她的房間對着什麼？', '停車場', '海', '花園', 3], ['她想取回多少？', '一半房租', '全部', '免費早餐', 6]] },
      { k: 'mail', t: '酒店回覆你', from: 'Grand Pier Hotel', sub: 'Re: Complaint about Room 218', b: `
- Dear Ms Fok,=Fok 女士：
- Thank you|- for your letter.|S I|V am|C truly sorry|- about your stay.=多謝你的來信。你這次住得不好，我真心抱歉。
S I|V have *looked into*|O what happened.=我已經查過發生什麼事。
S Our booking system|V failed|M that week,|- and|S the night team|V was|C *short of* two people.=那個星期訂房系統壞了，夜班又少了兩個人。
S That|V explains|O it,|- but|S it|V does not *excuse*|O it.=這些解釋到原因，但不代表沒事。

S We|V have returned|O the full price of one night|A to your card.=我們已經把一晚的錢全數退回你的卡。
S I|V would also like to|V offer|O you|O a free night|A in a room with a sea view.=我也想送你一晚海景房。
- Please|V ask for|O me|- by name|M when you call.=打電話來的時候，請指名找我。
- Yours sincerely,|- Rita Holt, Manager=經理 Rita Holt 敬上`,
        w: [['looked into', 25, ['調查過', '看進去', '忘記了'], 'what happened', 'into 是進去：看到裏面看清楚。'], ['short of', 7, ['差、不夠', '比…矮', '多了'], 'failed that week|two people', 'short 是短：人手短缺。'], ['excuse', 4, ['當沒事', '說清楚', '多謝'], 'explains it, but', 'but 轉彎：解釋到，但不可以就這樣算了。']],
        q: [['酒店怎樣回應？', '道歉，退款，再送一晚', '說不關她的事', '叫她再寫一次', 5], ['為什麼會出錯？', '系統壞，人手又不夠', '客人太多', '職員不懂英文', 3], ['酒店還送什麼？', '一晚海景房', '一餐飯', '一張禮券', 6]] },
      { k: 'step', t: '投訴五步', from: 'CONSUMER DESK', head: 'Complain and Get an Answer', cells: [['TIME', '20 MIN'], ['COST', 'FREE']], pic: 'pen speech', b: `
S Angry letters|V feel|C good,|- but|S calm ones|V get|O answers.=怒氣沖沖的信寫得痛快，但冷靜的信才有人回覆。

V Write down|O the facts|M first:|- date, place, order number, names.=先寫下事實：日期、地點、單號、人名。
V Say|N what you want|M in one line.|S "I want my money back"|V *beats*|O "this is a disgrace".=用一句說你想要什麼。「我要退款」比「真的離譜」好。
V Attach|O copies,|- and|V keep|O the *originals*|C safe.=附上副本，正本自己收好。
V Give|O a date.|S "Please reply by 20 June"|V is|C hard to ignore.=給一個日期。「請最遲六月二十號回覆」就很難假裝看不到。
M If nothing happens,|V go|A one step higher,|- and|V send|O the same letter|M again.=沒有反應，就找高一級，再寄一次同一封信。

V Stay|C polite.|S The person reading it|V is *rarely*|C the one who broke your toaster.=保持禮貌。看信的那個，很少是弄壞你多士爐的那個。`,
        w: [['beats', 8, ['比…好', '打', '像'], 'in one line', 'beat 可以是打贏：這句比那句好。'], ['originals', 15, ['正本', '影印本', '信封'], 'Attach copies', 'copies 是副本，自己收好那份就是正本。'], ['rarely', 27, ['很少', '經常', '一定'], 'Stay polite', 'rarely 帶着「不」的意思：很少是他，所以不要罵他。']],
        q: [['文章教你什麼？', '怎樣投訴才有人理會', '怎樣修理多士爐', '怎樣寫請柬', 0], ['哪樣東西要自己收好？', '正本', '副本', '那封信', 3], ['沒有人回覆怎麼辦？', '找高一級，再寄一次', '上網罵他', '算數', 5]] },
      { k: 'help', t: '那件貨去了哪裏', from: 'SwiftBox', who: ['Hank'], cells: ['Parcel 5581', 'Two lamps'], pic: 'box question', vo: 'mf', b: `
B>- Hello.|S My parcel|V says|N "delivered",|- but|S nothing|V has arrived.=你好，我的包裹寫着「已送達」，但我什麼都沒有收到。
A>- Sorry about that.|V Let|O me|V *pull up*|O your order.=對不起，讓我把你的訂單找出來看。
A>S It|V was left|- with a neighbour|A at number 15|M at 2:10.=兩點十分放在十五號鄰居那裏。
B>S I|V 've just asked|O him.|S He|V hasn't seen|O it.=我剛剛問過他，他沒有見過。
B>- And|S the photo on your site|V shows|O a red door.|S Ours|V is|C green.=你們網站的照片拍到紅色門，我們的門是綠色。
A>- Ah.|S The driver|V must have *mixed up*|O the two streets.=啊，那個司機一定是搞錯了兩條街。
A>S I|V 'll send|O him|A back|M this afternoon.|M If he can't find it,|S we|V 'll replace|O both lamps|M *free of charge*.=我今天下午叫他回去。找不到就免費補寄兩盞燈給你。
B>- Thank you.|V Could|S you|V confirm|O that|M by email?=多謝。可以電郵確認嗎？
A>- Of course.|S It|V 's|C on its way.=當然，正在寄給你。`,
        w: [['pull up', 25, ['找出來看', '拉高褲子', '取消'], 'your order', 'up 是上來：把帳單叫上屏幕。'], ['mixed up', 25, ['搞錯了', '攪勻了', '封閉了'], 'the two streets', '兩條街調轉了：搞錯。'], ['free of charge', 7, ['免費', '沒電', '沒有人負責'], "If he can't find it", 'free of ＝沒有，charge ＝收費：免費。']],
        q: [['出了什麼問題？', '寫着送到，但沒有收到', '燈壞了', '多收了錢', 0], ['怎知道送錯了？', '照片裏的門不同顏色', '司機自己說', '鄰居收了', 4], ['找不到會怎樣？', '免費補回', '退一半錢', '不會賠', 6]] }
    ],
    wd: [
      { n: '壞了', w: ['faulty|C|有毛病|The plug is faulty.|插頭有毛病。', 'crack|O|裂痕|There is a crack in the glass.|那塊玻璃有一條裂痕。', 'scratched|C|刮花了|The table is badly scratched.|桌子刮花得很厲害。', 'stain|O|污漬|There is a stain on my shirt.|我的襯衫有污漬。', 'mouldy|C|發了霉|The bread is mouldy.|麵包發霉了。', 'fall apart|V|散開了|Cheap shoes fall apart fast.|便宜的鞋子很快就散開。', 'loose|C|鬆|This button is loose.|那顆鈕扣鬆了。', 'leak|V|漏|Old pipes often leak.|舊水管經常漏水。'] },
      { n: '我要求', w: ['refund|O|退款|I would like a full refund.|我想全數退款。', 'exchange|V|換貨|Can I exchange it for a bigger size?|可以換大一個尺碼嗎？', 'compensation|O|賠償|They offered compensation.|他們提出賠償。', 'in writing|M|用書面|Please confirm it in writing.|請用書面確認。', 'warranty|O|保養期|The warranty lasts two years.|保養期兩年。', 'proof of purchase|O|購買證明|Bring your proof of purchase.|帶上購買證明。', 'resolve|V|解決|We want to resolve this quickly.|我們想快點解決。', 'apology|O|道歉|I am still waiting for an apology.|我還在等一個道歉。'] },
      { n: '投訴信', w: ['disappointed|C|失望|I was disappointed with the food.|那些食物令我失望。', 'unacceptable|C|不能接受|This delay is unacceptable.|這樣的延誤不能接受。', 'incident|O|事件|The incident happened on Monday.|這件事在星期一發生。', 'regarding|M|關於|I am writing regarding my bill.|我寫信是關於我的訂單。', 'enclosed|C|隨信附上|A copy is enclosed.|隨信附上副本。', 'furious|C|很生氣|She was furious with the airline.|她對航空公司很生氣。', 'rude|C|沒有禮貌|The driver was rude to my mother.|那個司機對我媽媽沒有禮貌。', 'ruin|V|毀掉|Rain can ruin a picnic.|下雨會毀掉野餐。'] },
      { n: '客服', w: ['representative|S|公司代表|A representative will call you.|會有公司代表打電話給你。', 'reference number|O|參考編號|Please keep your reference number.|請留下參考編號。', 'transfer|V|轉接|I will transfer you to the manager.|我幫你轉接給經理。', 'courier|S|速遞員|The courier left a card.|速遞員留下了卡片。', 'voucher|O|禮券|They sent me a voucher.|他們寄了禮券給我。', 'satisfied|C|滿意|I am satisfied with the result.|我對結果很滿意。', 'goodwill|O|好意|It is a sign of goodwill.|這是好意的表示。', 'on behalf of|M|代表別人|I am sorry on behalf of the team.|我代表團隊道歉。'] }
    ],
    fx: { t: '投訴不要寫錯', to: 'HomeNest', tip: ['誰做、什麼時候做', '那件貨是自己到，還是被人送？誰退款給誰？寫錯了，客服會看不懂。'], s: [
      ['The lamp {was arrived|arrived|arrive|is arrive} broken.', '那盞燈寄到的時候已經壞了。', 'arrive 自己做，不用 was。'],
      ['I want {to refund|a refund|refunding|refunded}.', '我想退款。', 'to refund 是店鋪退款給人。你是想要 a refund。'],
      ['I {have called|called|was called|calling} you three times yesterday.', '我昨天打了三次給你們。', '有 yesterday，用過去式：called。'],
      ["Nobody {didn't reply|replied|not replied|hasn't replied} to my message.", '沒有人回覆過我的訊息。', 'nobody 已經是「沒有人」，不用再加 not。'],
      ['The shoes are too {smaller|small|smallest|more small} for me.', '這雙鞋子我穿太小。', 'too 後面用原樣：small。'],
      ['I was very {angry to|angry about|angry of|angry on} the service.', '那個服務令我很生氣。', '對事情生氣：angry about。']] },
    ml: { t: '耳機壞了', k: 'mail', from: 'SoundHub', sub: 'Your headphones', vo: 'f', tip: ['投訴說齊三樣', '什麼時候在哪裏買、有什麼問題、想要什麼。說齊了，她一封就處理得好。'], b: `
Dear customer,=親愛的顧客：
We are sorry that your headphones stopped working.=你的耳機壞了，我們很抱歉。
Please tell us when and where you bought them, and what is wrong.=請告訴我們什麼時候在哪裏買、有什麼問題。
Would you like a repair or a refund?=你想維修還是退款？
Kind regards, Tina=Tina 敬上`,
      p: [
        ['開頭，多謝她回覆', ['Dear Tina, thank you for your reply.', 'Tina：多謝你回覆。'], ['Tina, finally you reply!', '聽起來很生氣，第一句不要這樣。'], ['Dear Tina, thank you for reply.', 'for 後面要名詞：your reply。']],
        ['三月二號在網站買', ['I bought them from your website on 2 March.', '我三月二號在你們網站買。'], ['I have bought them from your website on 2 March.', '有清楚日子，用過去式：bought。'], ['I will buy them from your website on 2 March.', 'will buy ＝將來先買。']],
        ['左邊完全沒聲音', ['The left side has no sound at all.', '左邊完全沒聲音。'], ['The left side is no sound at all.', '「沒聲音」：has no sound。'], ['They are very bad.', '太籠統，她不知道哪裏壞。']],
        ['想退款', ["I'd like a refund, please.", '我想退款，謝謝。'], ["I'd like a repair, please.", 'repair ＝維修，不是退款。'], ['Give me the money now.', '太兇，好像打劫。']],
        ['附上收據，等她回覆', ['I have attached the receipt and look forward to hearing from you.', '附上收據，等你回覆。'], ['I have attached the receipt and look forward to hear from you.', 'look forward to 後面加 ing：hearing。'], ['I have lost the receipt and look forward to hearing from you.', 'lost ＝不見了，不是附上。']]],
      end: 'Thank you. Your refund will arrive within five days.=多謝，退款會在五天內到。' },
    pn: { t: '衣服縮了水', to: 'Pine and Co', k: 'mail', hd: '新毛衣洗一次就縮水，你想退款。', l: [
      ['b', '我上星期買了一件毛衣。', 'I|bought|a sweater|last week.'],
      ['s', '現在小得穿不到。', 'It is now too {small} to wear.'],
      ['b', '我很小心地跟着標籤洗。', 'I|followed|the label|carefully.'],
      ['s', '我想全數退款，謝謝。', "I'd like a full {refund}, please."],
      ['b', '附上照片和收據。', 'I|have attached|a photo|and the receipt.'],
      ['s', '請最遲星期五回覆我。', 'Please {reply} by Friday.']] }
  });

  /* ═════ 第 47 站 跟進工作 ═════ */
  S(47, {
    st: { n: '跟進工作', can: '工作電郵、羣組訊息，懂得跟進、交代、催人，又不會得罪人。', st: [51], art: 's47',
      more: ['one、so、the same 代了什麼', '自動回覆和交更看得懂', '自己寫一封請假電郵'] },
    tr: { n: '短字代替長話', idea: '英文不喜歡重複，會用 one、so、the same、do 代替前面說過的東西。看見這些短字，就回看前一句，找它代了什麼。',
      ex: ['My umbrella broke. I need a new *one*.', 'one 代回前面的 umbrella：一把新傘。', 'My umbrella broke'],
      l: [
        { n: '代人和東西', s: [
          ['These shoes are too small. Do you have bigger *ones*?', '這雙鞋子太小，有沒有大一點的？', ['鞋子', '腳', '店鋪'], 'These shoes', '回看前一句：ones 代 shoes。'],
          ['I ordered tea, and she had *the same*.', '我點了茶，她也是。', ['也是茶', '也是她', '兩杯咖啡'], 'I ordered tea', 'the same 代回前面那樣東西：茶。'],
          ['There are two rooms. *Both* face the sea.', '有兩間房間，兩間都向海。', ['兩間房間', '兩個海', '兩個人'], 'two rooms', 'both 代回前面兩樣東西。'],
          ['I asked ten people, but *none* came.', '我問了十個人，一個都沒有來。', ['一個人都沒有', '十個人', '只有一個'], 'ten people, but', 'none 代 ten people：一個都沒有。'],
          ['We have red and blue. *The latter* is cheaper.', '有紅色和藍色，後者便宜一點。', ['藍色的那個', '紅色的那個', '兩個都'], 'red and blue', 'the latter ＝後面說的那個：blue。'],
          ['My car is old, but *hers* is new.', '我的車舊，但她的新。', ['她的車', '她自己', '她家'], 'My car', 'hers 代 her car。']] },
        { n: '代一件事', s: [
          ['Please sign the form. If you have already *done so*, ignore this email.', '請簽表格。簽了就不用理會這封電郵。', ['簽了名', '看了電郵', '寄了錢'], 'sign the form', 'done so 代回前面的動作：簽名。'],
          ['Will it rain tonight? I think *so*.', '今晚會下雨嗎？我想會。', ['會下雨', '不會下雨', '很冷'], 'Will it rain tonight', 'so 代回前面整句：會下雨。'],
          ["I don't smoke, and my wife *doesn't either*.", '我不吸煙，我太太也不吸。', ['也不吸煙', '會吸煙', '不在'], "I don't smoke", 'either 跟在「不」後面：她也不。'],
          ["He said he would call, but he *didn't*.", '他說會打電話來，但沒有打。', ['沒有打電話', '沒有說話', '沒有上班'], 'he would call', "didn't 代回前面：沒有 call。"],
          ['Can you send it today? *If not*, tomorrow is fine.', '今天會寄到嗎？不行就明天。', ['今天寄不到', '不想要', '今天收到'], 'send it today', 'if not 代回前面：如果今天寄不到。'],
          ['She can swim, and *so can* her brother.', '她會游泳，她弟弟也會。', ['也會游泳', '也不會游泳', '會救人'], 'She can swim', 'so can 代回前面：也會。']] }] },
    tx: [
      { k: 'team', t: '工作頻道', from: 'spring-fair', who: ['Mei', 'Dan', 'Lena'], heads: ['09:02', '09:11'], vo: 'fmg', b: `
A>- Morning, all!|S The posters|V are|A back from the printer,|- and|S they|V look|C great.=早安！海報印好了，很漂亮。
A>V Can|S someone|V put|O them|A up|M by lunch?=有人可以在吃午飯前全貼好嗎？
B>S I|V can do|O it.|M Where|V do|S you|V want|O them?=我來貼。想貼哪裏？

C>- The lobby and both lifts, please.|V *Skip*|O the car park:|S nobody|V reads|O anything|A there.=大堂和兩部升降機，謝謝。停車場不用，沒有人會看。
C>- Also,|S we|V are|C still one *volunteer* short|M for Saturday.=另外，星期六還差一個義工。
A>S My brother|V is|C free.|S I|V 'll *rope him in*.=我弟弟有空，我拉他幫忙。
A>- Dan,|V shout|M if you run out of tape.=Dan，膠紙用完就作聲。`,
        w: [['Skip', 30, ['不用理會', '跳繩', '掃乾淨'], 'nobody reads anything there', '代回進去：沒有人看，當然不用貼。'], ['volunteer', 13, ['義工', '電燈', '海報'], 'My brother is free', '差着一個人幫忙：義工。'], ['rope him in', 35, ['拉他來幫忙', '綁着他', '叫他走'], 'is free', 'rope 是繩，變成動作就是用繩拉他進來幫忙。']],
        q: [['他們在談什麼？', '準備星期六個活動', '找新海報', '訂午飯', 4], ['哪裏不用貼海報？', '停車場', '大堂', '升降機', 3], ['星期六還差什麼？', '一個義工', '海報', '膠紙', 4]] },
      { k: 'mail', t: '跟進報價', from: 'Karen Fok', sub: 'Your new kitchen', b: `
- Hi Martin,=Martin：
S I|V hope|N you had a good weekend.=希望你週末過得好。
S I|V 'm just following up|- on the *quote*|D I sent last Tuesday.=我想跟進上星期二寄給你的報價。
S I|V know|N you're busy,|- so|- here's the short version:|- new doors, same floor, 4,200 dollars.=我知道你忙，所以簡單說：換新門，地板照舊，四千二百元。

S The price|V is|C good|M until the 30th.|M After that,|S wood|V goes up|M by eight percent.=這個價錢有效到三十號。之後木材會加百分之八。
V Could|S you|V let|O me|V know,|M *either way*,|M by Thursday?=要還是不要，可以最遲星期四告訴我嗎？
S A "no"|V is|C fine|M too.|S It|V just helps|O me|V plan work|- for my *crew*.=不要也沒問題，我只是想排好一點師傅的工作。
- Many thanks,|- Karen=非常感謝，Karen`,
        w: [['quote', 8, ['報價', '引述', '照片'], '4,200 dollars', 'quote 可以是引述。說金額，就是報價。'], ['either way', 31, ['好不好都', '兩條路', '一定'], 'A "no" is fine too', '兩邊都可以：要還是不要，都告訴我。'], ['crew', 5, ['那班師傅', '那隻貓', '那個廚房'], 'plan work', '幫她開工的那羣人：那班師傅。']],
        q: [['Karen 寫信來做什麼？', '跟進報價', '約吃飯', '追他還錢', 2], ['為什麼要快點決定？', '月底之後會貴', '他要放假', '木材賣光', 4], ['如果 Martin 不要，應該怎樣做？', '也要告訴她', '不用回覆', '寄回那些門', 6]] },
      { k: 'mail', t: '自動回覆', from: 'Hana Lee', sub: 'Automatic reply: Out of office', b: `
- Hello,=你好：
- Thank you|- for your email.=多謝你的電郵。
S I|V am|C *on leave*|M until Monday 8 June.|S I|V will not be checking|O email|M every day.=我放假到六月八號星期一，不會每天看電郵。

M For anything urgent,|- please|V contact|O Ollie Tam,|D who is *standing in for* me.=急事請找 Ollie Tam，他暫代我。
M For bookings,|V use|O the form|A on our website.|S It|V goes|M straight|A to the team.=預訂請用網站的表格，會直接送到團隊。
- Otherwise,|S I|V will answer|M when I am back.=其他的，我回來再回覆。

S This *inbox*|V fills up|M fast,|- so|- please|V do not send|O large files.=這個收件箱很快滿，所以請不要寄大檔案。
- Best,|- Hana=祝好，Hana`,
        w: [['on leave', 8, ['正在放假', '離了職', '在樹葉上'], 'until Monday 8 June', 'leave 可以是離開。做名詞，就是假期。'], ['standing in for', 7, ['暫代', '站在裏面', '正在等'], 'please contact', '站在她的位置：暫代她。'], ['inbox', 2, ['收一個箱子', '飯盒', '郵局'], 'fills up|large files', 'in 入，box 箱：收電郵的箱。']],
        q: [['Hana 現在怎樣？', '正在放假', '正在開會', '辭了職', 2], ['有急事找誰？', 'Ollie', '網站', '等 Hana 回來', 3], ['不要寄什麼給她？', '大檔案', '表格', '短電郵', 6]] },
      { k: 'team', t: '酒店交更', from: 'front-desk', who: ['Theo', 'Kit'], heads: ['22:50', '22:56'], vo: 'mg', b: `
A>S I|V 'm finishing|M in ten minutes,|- so|- here's the handover.=我還有十分鐘下班，交代一下。
A>S Room 407|V has complained|M twice|- about the noise next door.|V Keep an eye on|O it.=407 號房投訴了兩次隔壁吵，留意着。
A>S The *porter*|V has hurt|O his back,|- so|V don't let|O him|V carry|O any bags.=行李員弄傷了腰，不要給他搬行李。
A>S Two guests|V are|C *yet to* arrive.|S Their flight|V landed|M late.=還有兩位客人還沒到，他們的飛機遲了。

B>- Got it.|V Is|S there|O anything in the safe?=明白。保險箱有東西嗎？
A>- Yes, a watch for Mr Silva.|S He|V 'll pick it up|M at six.=有，Silva 先生的手錶，他六點來拿。
A>V Get|O him|V to *sign for*|O it.=叫他簽收。
B>- Will do.|V Go|A home|- and|V sleep!=好，你回去睡吧！`,
        w: [['porter', 32, ['行李員', '廚師', '醫生'], 'carry any bags', '他的工作是搬行李：行李員。'], ['yet to', 27, ['還沒', '已經', '不想'], 'landed late', 'yet to ＝到現在也未。'], ['sign for', 7, ['簽名收貨', '寫信', '示範'], 'pick it up', '拿東西的時候簽名字：簽收。']],
        q: [['Theo 在做什麼？', '交更，交代事情', '投訴酒店', '請假', 0], ['為什麼兩位客人還沒到？', '航班遲到', '迷路', '取消了', 3], ['六點要做什麼？', '給手錶，叫他簽收', '叫醒客人', '搬行李', 5]] },
      { k: 'mail', t: '會後跟進', from: 'Ana Reyes', sub: 'Thursday: who does what', b: `
- Hi all,=各位好：
- Thanks for a good meeting.|- Here is what we agreed.=多謝大家，會議開得很好。以下是我們談好的事。
S Toby|V will get|O three prices|- for the van|M by the 12th.=Toby 最遲十二號拿三個客貨車的報價。
S Priya|V will *sound out*|O the school|- about using its hall.=Priya 會探一下學校的口風，看看能不能借禮堂。
S I|V 'll write|O the letter to parents|- and|V *run it past*|O Martin|M before it goes out.=我會寫家長信，寄出之前給 Martin 過目。
S We|V are *holding off on*|O the music|M until we know the budget.=音樂暫時擱置，知道預算才決定。

- Please|V reply|M today|M if I have got anything wrong.=如果我寫錯了，請今天回覆我。
S Our next meeting|V is|M on the 20th, same time, same room.=下次會議是二十號，同一時間、同一間房間。
- Best,|- Ana=祝好，Ana`,
        w: [['sound out', 25, ['探口風', '大聲讀', '趕走'], 'about using its hall', '好像敲門聽聽聲音：探口風。'], ['run it past', 7, ['給他過目', '跑過他', '瞞着他'], 'before it goes out', '寄出之前走過他面前：給他看看。'], ['holding off on', 25, ['暫時不做', '開得很牢', '播大聲'], 'until we know the budget', 'off 是離開：先拿着，不動手。']],
        q: [['這封電郵寫什麼？', '會議之後誰做什麼', '取消會議', '請人去聽音樂', 1], ['家長信由誰寫？', 'Ana', 'Martin', 'Toby', 4], ['為什麼還沒弄音樂？', '未知預算', '沒有禮堂', '沒有人認識', 5]] }
    ],
    wd: [
      { n: '開頭和結尾', w: ['follow up|V|跟進|I will follow up next week.|我下星期會跟進。', 'heads-up|O|預先通知|Thanks for the heads-up.|多謝你預先通知。', 'as discussed|M|好像談好的那樣|As discussed, the price is ten dollars.|好像談好的那樣，價錢是十元。', 'as requested|M|按你要求|Here is the file, as requested.|按你要求，檔案在這裏。', 'in the loop|C|收到最新消息|Please keep me in the loop.|有最新消息請告訴我。', 'nudge|V|提一下；輕推|I will nudge him again.|我會再提一下他。', "touch base|V|聯絡一下|Let's touch base on Monday.|我們星期一再聯絡一下。", 'at your convenience|M|你方便的時候|Call me at your convenience.|你方便的時候打電話給我。'] },
      { n: '進度', w: ['on track|C|跟得上進度|The project is on track.|那個項目跟得上進度。', 'behind schedule|C|落後進度|We are two days behind schedule.|我們落後進度兩天。', 'pending|C|還沒完成|Your request is still pending.|你的申請還沒完成。', 'rough draft|O|草稿|This is only a rough draft.|這份只是草稿。', 'revise|V|修改|Please revise page two.|請修改第二頁。', 'finalise|V|落實；定稿|We must finalise the list today.|我們今天要落實名單。', 'submit|V|遞交|Submit the form online.|在網上遞交表格。', 'overdue|C|過期了|This book is overdue.|這本書過了期。'] },
      { n: '交接', w: ['annual leave|O|年假|I have ten days of annual leave.|我有十天年假。', 'handover|O|交接|The handover takes an hour.|交接要一個小時。', 'in my absence|M|我不在的時候|Kelly is in charge in my absence.|我不在的時候，Kelly 負責。', 'contact|V|聯絡|You can contact me by email.|你可以用電郵聯絡我。', 'delegate|V|分配工作|Good managers delegate.|好經理懂得分配工作。', 'shift|O|更；當值|My shift ends at eleven.|我那更十一點結束。', 'backup|O|備份；後備|Always keep a backup.|一定要留備份。', 'step in|V|頂替；插手|Can you step in for Tom?|你可以頂替 Tom 嗎？'] },
      { n: '文件', w: ['attachment|O|附件|I cannot open the attachment.|我打不開附件。', 'spreadsheet|O|試算表|The prices are in the spreadsheet.|那些價錢在試算表。', 'folder|O|文件夾|Put it in the blue folder.|放進藍色文件夾。', 'signature|O|簽名|We need your signature here.|這裏要你簽名。', 'proofread|V|校對|Can you proofread my letter?|可以幫我校對這封信嗎？', 'highlight|V|標出|I will highlight the changes.|我會標出改了的地方。', 'approval|O|批准|We are waiting for approval.|我們在等批准。', 'latest version|O|最新版本|Is this the latest version?|這個是不是最新版本？'] }
    ],
    fx: { t: '電郵舊病', to: 'Karen', tip: ['不要抄舊信', '有些句式很多人照抄，其實文法不對。改正它，信件立刻專業了。'], s: [
      ['Please {be noted|note|noted|noting} that the office closes at five.', '請注意，公司五點關門。', 'note 自己就是動詞：Please note。'],
      ['I {look forward to hear|look forward to hearing|am look forward to hear|look forward hearing} from you.', '等你回覆。', 'look forward to 後面加 ing：hearing。'],
      ['I will {revert you|get back to you|back to you|return you} tomorrow.', '我明天回覆你。', '「回覆你」：get back to you。'],
      ['{According to me|In my opinion|According my opinion|By me}, the second plan is better.', '我認為第二個方案好一點。', 'according to 是引述別人；說自己用 In my opinion。'],
      ['The report {is finish|is finished|finish|is finishing}. Please check it.', '報告做好了，請你看看。', '「做好了」：is finished，要有 ed。'],
      ['We need {more informations|more information|more an information|much informations} about the price.', '我們需要多一點價錢的資料。', 'information 不可數，不加 s。']] },
    ml: { t: '老闆問進度', k: 'mail', from: 'Joyce Cheung', sub: 'Opening day', vo: 'f', tip: ['報進度三格', '做完了什麼、在等什麼、要她幫什麼。三格說完，老闆不用再問。'], b: `
Hi,=你好：
How is the plan for the opening day going?=開幕日的計劃進度怎樣？
I have to tell the director this afternoon.=我今天下午要和董事交代。
Is there anything you need from me?=有沒有事情需要我幫忙？
Thanks, Joyce=謝謝，Joyce`,
      p: [
        ['大致順利', ['Hi Joyce, everything is on track.', 'Joyce，一切順利。'], ['Hi Joyce, everything is on the truck.', 'truck ＝貨車；順利是 on track。'], ['Hi Joyce, everything is behind schedule.', '即是遲了。']],
        ['做完了兩樣', ['The invitations have been sent, and the food is booked.', '請柬寄了，食物也訂了。'], ['The invitations have sent, and the food is booked.', '請柬是「被人寄出」：have been sent。'], ['I will send the invitations and book the food.', 'will ＝還沒做。']],
        ['還在等花', ["We're still waiting for the flowers to be confirmed.", '我們還在等花店確認。'], ["We're still waiting the flowers to be confirmed.", '等東西：wait for。'], ["We've got the flowers.", '即是處理好了，她會報錯給董事。']],
        ['請她批預算', ['Could you approve the budget by Wednesday?', '可以最遲星期三批了預算嗎？'], ['You must approve the budget by Wednesday.', '和老闆說 must 太硬。'], ['Could you approve the budget until Wednesday?', '「最遲」：by。']],
        ['什麼時候再報告', ["I'll send you an update on Thursday.", '我星期四再跟你更新進度。'], ["I'll send you an update last Thursday.", 'last Thursday 已經過了。'], ["I'll send you a date on Thursday.", 'date ＝日期；最新消息是 update。']]],
      end: "Great work. I'll approve the budget today.=做得好。我今天就批預算。" },
    pn: { t: '請一天假', to: 'Joyce', k: 'mail', hd: '你想下星期五請一天假，寫電郵給老闆。', l: [
      ['b', '我寫信是想下星期五請一天假。', "I'm writing|to ask for|a day off|next Friday."],
      ['s', '我媽媽要做手術。', 'My mother needs an {operation}.'],
      ['b', 'Kelly 會頂替我。', 'Kelly|will cover|for me.'],
      ['s', '我離開之前會做完報告。', "I'll {finish} the report before I go."],
      ['b', '有急事可以打電話給我。', 'You|can call|me|if it is urgent.'],
      ['s', '可不可以，請告訴我。', 'Please let me {know} if this is all right.']] }
  });

  /* ═════ 第 48 站 介紹自己 ═════ */
  S(48, {
    st: { n: '介紹自己', can: '面試、上課、認識新朋友，用英文說得出自己是誰、做過什麼、想怎樣。', st: [52], art: 's48',
      more: ['字尾一看就知道在說人', '個人檔案和求職信看得懂', '自己寫一段自我介紹'] },
    tr: { n: '字尾是人', idea: '字尾 er、or、ist、ian、ant，多數在說一個人；ee 是「被人…」的那個。拆走字尾，回看前面做什麼，就知道他是什麼人。',
      ex: ['The *trainee* is learning to drive the bus.', 'train 是訓練，ee 是被人訓練的那個：正在受訓的人。', 'learning to drive'],
      l: [
        { n: 'er、ist、ian', s: [
          ['The *florist* put ten roses in a box.', '花店店員放了十枝玫瑰進盒子。', ['賣花的人', '司機', '醫生'], 'ten roses', 'flor 是花，ist 是人：賣花的人。'],
          ['Our *electrician* fixed the lights in an hour.', '電工一個小時就修好燈。', ['電工', '歌手', '律師'], 'fixed the lights', 'electric 是電，ian 是人：電工。'],
          ['The *novelist* is writing her fifth book.', '那個小說家在寫她第五本書。', ['小說家', '畫家', '廚師'], 'writing her fifth book', 'novel 是小說，ist 是人。'],
          ['The *pharmacist* gave me some pills for my cough.', '藥劑師給了我咳藥。', ['藥劑師', '農夫', '警察'], 'pills for my cough', '給藥的那個人：藥劑師。'],
          ["A *vegetarian* friend is coming, so I won't cook meat.", '有一個吃素的朋友來，所以我不煮肉。', ['吃素的人', '很胖的人', '很窮的人'], "I won't cook meat", 'vegetable 是菜，ian 是人：吃素。'],
          ['This class is for *beginners*. You do not need to know anything.', '這班是給初學者的，你什麼都不會也可以。', ['初學者', '老師', '小朋友'], 'You do not need to know anything', 'begin 是開始，er 是人：初學者。']] },
        { n: 'ee、ant、mate', s: [
          ['There were fifty *applicants* for one job.', '一份工作有五十個人申請。', ['申請的人', '老闆', '座位'], 'for one job', 'apply 是申請，ant 是人。'],
          ['My *flatmate* never washes the dishes.', '跟我一起住的那個從來不洗碗。', ['同住的人', '那隻貓', '業主'], 'washes the dishes', 'flat 是單位，mate 是夥伴：同住。'],
          ['The *interviewee* was so nervous that he dropped his cup.', '面試的那個緊張得跌了杯子。', ['面試的那個', '請人的那個', '侍應'], 'so nervous', 'ee 是被人問的那個：面試的那個。'],
          ['My *accountant* does my taxes every April.', '我的會計師每年四月幫我報稅。', ['會計師', '司機', '房東'], 'does my taxes', 'account 是賬目，ant 是人。'],
          ['We have twelve *employees* and one boss.', '我們有十二個僱員和一個老闆。', ['僱員', '老闆', '客人'], 'and one boss', 'employ 是請人，ee 是被人請的那個。'],
          ['He beat his *opponent* by three goals.', '他贏了對手三球。', ['對手', '隊友', '教練'], 'beat|by three goals', 'ent 也是人；被他贏了：對手。']] }] },
    tx: [
      { k: 'prof', t: '護士的檔案', from: 'Hana Lee', head: 'Head nurse and night owl', stats: [['11', 'YEARS'], ['3', 'LANGUAGES'], ['2', 'CATS']], heads: ['About me', 'What I do', 'Talk to me about'], fa: 'f1', pic: 'plus heart', b: `
S I|V 've been|C a nurse|M for eleven years.|S I|V started|M at nineteen|- and|V never *looked back*.=我做了護士十一年。十九歲入行，從來沒有後悔過。
S I|V grew up|A in a fishing village,|C the youngest of six.=我在漁村長大，六兄弟姊妹之中最小。

S I|V run|O a ward of thirty beds.=我管理一間有三十張牀的病房。
S Most of my job|V is|C listening.|S The rest|V is|C *paperwork*.=我的工作大部分是聽人說話，其餘就是填文件。

- Sleep, noodles and old films.=睡覺、吃麵、看老電影。
S I|V 'm also|C *hooked on* knitting.|S Every new baby on my ward|V gets|O a hat.=我還織毛衣上了癮。我病房每個初生嬰兒都有一頂帽子。`,
        w: [['looked back', 17, ['後悔', '看後面', '回看書'], 'for eleven years', '沒有回過頭：沒有後悔過。'], ['paperwork', 2, ['填文件', '摺紙', '報紙'], 'my job', 'paper 紙，work 工作：文書工作。'], ['hooked on', 17, ['上了癮', '掛念', '很害怕'], 'Every new baby on my ward gets a hat', '被鈎子鈎住：上癮。']],
        q: [['這篇文章介紹誰？', '一個護士', '一個漁夫', '一個廚師', 0], ['她的工作多數在做什麼？', '聽人說話', '填文件', '睡覺', 3], ['她送什麼給初生嬰兒？', '一頂帽子', '一碗麵', '一張牀', 5]] },
      { k: 'letter', t: '求職信', from: 'TOBY MARSH', sub: 'For the post of head gardener', pic: 'leaf', b: `
- Dear Ms Holt,=Holt 女士：
S I|V am writing|- to apply for the job|D you *advertised* in Saturday's paper.=我想申請你在星期六報紙登的職位。
S I|V have been growing|O things|M since I was six,|M when my grandfather gave me a *row* of beans.=我從六歲種植到現在，那年爺爺給了我一行豆子來種。
M For the last nine years,|S I|V have looked after|O the park|A at Elm Hill.=過去九年，我打理 Elm Hill 公園。
M When I arrived,|S it|V was|C mostly *mud*.|M Last spring,|S it|V won|O a city prize.=我剛到的時候大部分是泥，今年春天它拿了一個全市大獎。

S I|V lead|O a team of four,|- and|S I|V am|C happy|M in any weather.=我帶着四個人，什麼天氣也可以做得開心。
S I|V would love to|V show|O you|O some photos|M in person.=我很想親身給你看看照片。
- Yours sincerely,|- Toby Marsh=Toby Marsh 敬上`,
        w: [['advertised', 3, ['登了廣告', '取消了', '辭了'], "in Saturday's paper|the job", '工作在報紙那裏：登廣告請人。'], ['row', 8, ['一行', '划艇', '爭吵'], 'of beans', 'row 可以是划艇。說種豆，就是一行行。'], ['mud', 15, ['只有泥', '漂亮的花', '草地'], 'won a city prize', '以前和現在相反：以前只有泥。']],
        q: [['Toby 寫信做什麼？', '申請園丁的工作', '投訴個公園', '賣豆子', 1], ['他過去九年做什麼？', '打理公園', '寫報紙', '拍照', 3], ['公園現在怎樣？', '拿了獎', '還是只有泥', '倒閉了', 4]] },
      { k: 'talk', t: '夜校第一節課', av: 'f2', pic: 'speech people', vo: 'gm', b: `
A>- Welcome!|V Let's go|A round the circle.|V Tell|O us|O your name and one surprising fact.=歡迎！我們輪流來，說名字和一件令人意外的事。
B>- Um, hi.|S I|V 'm|C Martin.|S I|V drive|O a bus,|- and|S I|V 'm|C scared of buses.=嗨，大家好，我是 Martin。我開巴士，但我怕巴士。
A>- Ha!|M How|V did|S that|V *come about*?=哈！怎會這樣的？
B>S I|V fell off|O one|M when I was seven.|- So|S I|V decided|N to be the one driving.=我七歲的時候在巴士上跌倒，所以決定自己開。
A>S I|V love|O that.|- And|S *what brings you here*?=我很喜歡這個故事。那麼你為什麼來上課？
B>S My daughter|V married|O a man from Canada.|S I|V 'd like to|V understand|O his jokes.=我的女兒嫁了加拿大人，我想聽得懂他開玩笑。
A>S You|V 're|A in the right place.|S Nobody here|V will laugh|- at you.=你來對地方了，這裏沒有人會笑你。
B>S That|V 's|C *a weight off my mind*.=那麼我就完全放心了。`,
        w: [['come about', 25, ['發生', '來到附近', '完了'], 'How did that', '這件事怎樣來到：怎樣發生。'], ['what brings you here', 17, ['你為什麼來', '哪輛車載你', '買了什麼給你'], "I'd like to understand", '他答原因，所以是問你為什麼來。'], ['a weight off my mind', 17, ['完全放心', '減了肥', '很重'], 'Nobody here will laugh at you', '心裏沒有了重東西：完全放心。']],
        q: [['這羣人在做什麼？', '第一節課介紹自己', '等巴士', '面試', 0], ['Martin 為什麼開巴士？', '小時候在巴士跌倒過', '薪金高', '喜歡大車', 3], ['他學英文為了什麼？', '聽得懂女婿開玩笑', '搬去加拿大', '轉行', 5]] },
      { k: 'prof', t: '麵包店故事', from: 'Crumb', head: 'Small bakery, big oven', stats: [['1987', 'SINCE'], ['4', 'BAKERS'], ['5 AM', 'FIRST LOAF']], heads: ['Our story', 'Our bread', 'Visit us'], fa: 'f2', pic: 'home heart', b: `
S Crumb|V has been|A on Mill Road|M since 1987.=Crumb 從 1987 年起就在 Mill Road。
S Rosa|V opened|O it|M with one oven and her mother's recipes.=Rosa 用一個焗爐和媽媽的食譜開了它。
S Her son Leo|V runs|O it|M now,|- but|S she|V still tastes|O every *batch*.=現在她的兒子 Leo 打理，但每一爐她都還要試味。

S We|V use|O flour, water, salt and time.|S Nothing|V is *rushed*.=我們用麵粉、水、鹽和時間，沒有一樣趕着做。
S Each loaf|V rests|M for twenty hours.=每個麵包要靜置二十個小時。

S We|V open|M at seven|- and|V close|M when the shelves are *bare*.=我們七點開門，賣到架子空了就下班。
M On Sundays,|S the last of the dough|V becomes|C pizza for the street.=逢星期日，剩下的麵團會做薄餅給街坊吃。`,
        w: [['batch', 5, ['一爐', '一個客人', '一張桌子'], 'one oven', '焗爐一次烤一批：一爐。'], ['rushed', 15, ['趕着做', '慢慢做', '放鹽'], 'rests for twenty hours', '靜置二十個小時，和它相反：趕。'], ['bare', 22, ['空了', '很漂亮', '很高'], 'and close when', '賣光，架子空了，所以下班。']],
        q: [['這篇文章介紹什麼？', '一間麵包店', '一本食譜', '一條街', 0], ['現在誰打理店鋪？', 'Leo', 'Rosa', 'Rosa 媽媽', 2], ['店鋪什麼時候下班？', '賣光就收', '七點', '五點', 5]] },
      { k: 'mail', t: '給寄宿家庭的信', from: 'Kelly Yip', sub: 'Hello from your new guest', b: `
- Dear Mr and Mrs Lind,=Lind 先生、太太：
S My name|V is|C Kelly,|- and|S I|V will be staying|- with you|M for three weeks in July.=我叫 Kelly，七月會在你們家住三個星期。
S I|V am|C forty-two,|S I|V work|A in a bank,|- and|S I|V have been learning|O English|M for a year.=我四十二歲，在銀行上班，學了英文一年。
S I|V understand|O more|M than I can say,|- so|- please|V be|C patient|- with me.=我聽得懂的比說得出的多，所以請你們多多包涵。

S I|V get up|M early|- and|V go|A to bed|M early,|- so|S I|V will not *disturb*|O you.=我早睡早起，不會吵到你們。
S I|V eat|O everything|M except lamb.=除了羊肉，我什麼都吃。
S I|V would love to|V cook|O you|O a *proper* Hong Kong dinner.=我很想煮一頓正宗香港菜給你們吃。

V Is|S there|O anything you would like|A from Hong Kong?|S I|V have|O *room*|A in my suitcase.=你們想要些香港東西嗎？我的行李箱還有位置。
- Warm wishes,|- Kelly=祝好，Kelly`,
        w: [['disturb', 22, ['吵到', '看到', '請到'], 'go to bed early', '早睡早起，結果就不會吵到人。'], ['proper', 8, ['正宗', '有禮貌', '小小的'], 'Hong Kong dinner', 'proper 可以是「得體」。說菜式，就是正宗。'], ['room', 8, ['空位', '房間', '鎖'], 'in my suitcase', 'room 可以是房間。行李箱裏面的，就是空位。']],
        q: [['Kelly 寫信做什麼？', '介紹自己給寄宿家庭', '申請銀行工作', '投訴酒店', 1], ['她不吃什麼？', '羊肉', '魚', '什麼都吃', 5], ['她問他們什麼？', '想要什麼香港手信', '有沒有廚房', '幾點睡', 7]] }
    ],
    wd: [
      { n: '我是誰', w: ['originally|M|本來|I am originally from Macau.|我本身是澳門人。', 'grow up|V|長大|Children grow up so fast.|小孩大得很快。', 'raise|V|養大|It is hard to raise three children.|養大三個小孩很辛苦。', 'hometown|O|家鄉|My hometown is by the sea.|我的家鄉在海邊。', 'only child|C|獨生|I am an only child.|我是獨生子女。', 'be based in|V|長駐|I will be based in Tokyo.|我會長駐東京。', 'settle down|V|安頓下來|I want to settle down here.|我想在這裏安頓下來。', 'occupation|O|職業|Write your occupation here.|請寫你的職業。'] },
      { n: '性格', w: ['outgoing|C|外向|My sister is very outgoing.|我姐姐很外向。', 'hard-working|C|勤奮|She is a hard-working student.|她是一個勤奮的學生。', 'easy-going|C|隨和|Our boss is easy-going.|我們的老闆很隨和。', 'curious|C|好奇|Cats are curious.|貓很好奇。', 'organised|C|有條理|I am not very organised.|我不是很有條理。', 'stubborn|C|固執|My father is old and stubborn.|我爸爸又老又固執。', 'sense of humour|O|幽默感|He has a great sense of humour.|他很有幽默感。', 'reserved|C|內斂；寡言|He is reserved at first.|他一開始很寡言。'] },
      { n: '興趣', w: ['be into|V|很喜歡|You must be into music.|你一定很喜歡音樂。', 'hiking|O|遠足|We go hiking in winter.|我們冬天去遠足。', 'knitting|O|織毛衣|Knitting keeps my hands busy.|織毛衣令我雙手有事做。', 'gardening|O|種花|Gardening is good for the mind.|種花對心靈好。', "board game|O|桌上遊戲|Let's play a board game.|我們玩桌上遊戲吧。", 'photography|O|攝影|He teaches photography.|他教攝影。', 'keen on|C|熱衷|I am not keen on sports.|我不太熱衷運動。', 'spare time|O|空閒時間|What do you do in your spare time?|你有空做什麼？'] },
      { n: '經驗和目標', w: ['background|O|背景|Tell us about your background.|說一下你的背景。', 'qualification|O|資歷|This is a useful qualification.|這個資歷很有用。', 'passionate|C|有熱誠|She is passionate about teaching.|她對教書很有熱誠。', 'motivated|C|有動力|We want motivated people.|我們想要有動力的人。', 'career change|O|轉行|I am thinking about a career change.|我在考慮轉行。', 'ambition|O|志向|My ambition is to open a cafe.|我的志向是開咖啡店。', 'self-taught|C|自學|He is a self-taught cook.|他做飯是自學的。', 'part-time|C|兼職|I have a part-time job.|我有一份兼職。'] }
    ],
    fx: { t: '自我介紹改錯', to: 'Class', tip: ['說自己最容易錯', '做什麼工作、喜歡什麼、住了多久：這幾句人人都要說，學對一次就用一世。'], s: [
      ['I {am work|work|working|am worked} in a small shop.', '我在一間小店工作。', 'work 自己就是動詞，不用 am。'],
      ['My hobby {is watch|is watching|are watch|watching} old films.', '我的嗜好是看老電影。', 'is 後面的動作加 ing：watching。'],
      ['I have {two childs|two children|two child|two childrens}.', '我有兩個子女。', 'child 多於一個：children。'],
      ['I {live|have lived|am live|living} here since 2015.', '我從 2015 年住到現在。', '有 since，用 have ＋第三個樣子：have lived。'],
      ["I can't speak English very {good|well|goodly|better}.", '我英文說得不是很好。', '形容怎樣說，用 well，不用 good。'],
      ['I am very {interesting|interested|interest|interests} in history.', '我對歷史很有興趣。', '人的感受用 ed：interested。interesting 是「我很有趣」。']] },
    ml: { t: '學校請廚房助手', k: 'mail', from: 'Elm Hill School', sub: 'Getting to know you', vo: 'f', tip: ['介紹自己三句', '做過什麼、為什麼想做、有什麼長處。不用長，每樣一句就夠。'], b: `
Dear Ivy,=Ivy：
Thank you for applying to be our kitchen helper.=多謝你申請做我們的廚房助手。
What have you done before, and why do you want to work with children?=你以前做過什麼？為什麼想和小孩一起工作？
When could you start?=你什麼時候可以開始？
Kind regards, Rita Holt=Rita Holt 敬上`,
      p: [
        ['開頭，多謝她', ['Dear Ms Holt, thank you for your email.', 'Holt 女士：多謝你的電郵。'], ["Hey Rita, what's up?", '太隨便，找工作不要這樣。'], ['Dear Ms Rita, thank you for your email.', 'Ms 後面跟姓，不是名：Ms Holt。']],
        ['做過餐廳十二年', ['I have worked in restaurants for twelve years.', '我在餐廳做了十二年。'], ['I have worked in restaurants since twelve years.', '「多久」用 for。'], ['I have never worked in a restaurant.', 'never ＝從來沒做過。']],
        ['為什麼想做', ['I have two children, and I love cooking for them.', '我有兩個子女，很喜歡做飯給他們吃。'], ['I have two children, and I love cooking them.', '漏了 for：變了煮他們來吃！'], ['I have two children, and they love pizza.', '沒有說到你為什麼想做。']],
        ['說自己長處', ["I'm patient, and I'm always on time.", '我有耐性，也從來不遲到。'], ["I'm a patient, and I'm always on time.", 'a patient ＝一個病人。'], ["I'm patient, and I'm always late.", 'late ＝遲到！']],
        ['什麼時候可以開始', ['I could start on Monday the 3rd.', '我三號星期一可以開始。'], ['I must start on Monday the 3rd.', 'must 好像要求人；could 客氣一點。'], ['I could stop on Monday the 3rd.', 'stop ＝停，start 才是開始。']]],
      end: 'Thank you, Ivy. See you on Friday at ten!=多謝你 Ivy，星期五十點見！' },
    pn: { t: '寫幾句介紹自己', to: 'Class', k: 'note', hd: '夜校第一節課，老師叫每個人寫幾句介紹自己。', l: [
      ['b', '我本來是香港人。', 'I|am originally|from Hong Kong.'],
      ['s', '我在一條小村長大。', 'I {grew} up in a small village.'],
      ['b', '我做了廚師十年。', 'I|have been|a cook|for ten years.'],
      ['s', '有空的時候我喜歡遠足。', 'In my free time, I like {hiking}.'],
      ['b', '我學英文是想和孫子聊天。', "I'm learning|English|to talk to|my grandson."],
      ['s', '很高興認識大家！', 'Nice to {meet} you all!']] }
  });
})(window.ENG_ROUTE);
