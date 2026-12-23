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
    st: { n: '覆訊息', can: '收到英文短訊，即刻覆得到：去、唔去、遲啲到、幫唔幫到手。', st: [47], art: 's43',
      more: ['打字慳位嗰啲字：thx、omw', '改返自己成日寫錯嘅英文', '唔使人幫，自己覆一個短訊'] },
    tr: { n: '打字慳位', idea: '打字快，字都縮短咗：有啲剩返幾個音（thx、pls、tmr），有啲淨係寫開頭字母（btw、omw）。讀出聲，再睇前後，就知係乜。',
      ex: ['*Thx* for the photos! They look great.', 'Thx 讀出聲好似 Thanks：多謝。', 'for the photos'],
      l: [
        { n: '剩返幾個音', s: [
          ['*Pls* call me after work.', '收工之後麻煩打俾我。', ['麻煩、請', '或者', '即刻'], 'call me', 'pls 讀出聲：please。'],
          ['See you *tmr* at ten.', '聽日十點見。', ['聽日', '電視', '火車站'], 'See you|at ten', 'tmr 即係 tomorrow，拎走咗啲 o。'],
          ['Did you get my *msg*? I sent it an hour ago.', '你收唔收到我個訊息？我一個鐘前寄咗。', ['訊息', '味精', '禮物'], 'I sent it', 'msg 即係 message。'],
          ['How many *ppl* are coming to the party?', '有幾多人嚟個派對？', ['人', '紙', '蘋果'], 'How many|coming', 'ppl 即係 people。'],
          ['The cake was *gr8*! Can I have the recipe?', '個蛋糕好好食！可唔可以俾個食譜我？', ['好正', '八個', '好細'], 'Can I have the recipe', '8 讀 eight：gr ＋ eight ＝ great。'],
          ['Wash your hands *b4* dinner.', '食飯之前洗手。', ['之前', '因為', '四次'], 'dinner', '4 讀 four：b ＋ four ＝ before。']] },
        { n: '淨係開頭字母', s: [
          ["I'm *omw*. Save me a seat!", '我嚟緊，留個位俾我！', ['嚟緊', '好攰', '瞓緊覺'], 'Save me a seat', 'on my way：嚟緊。'],
          ['*Btw*, your keys are on my desk.', '係呢，你啲鎖匙喺我張枱。', ['順便講聲', '跟住', '所以'], 'your keys are on my desk', 'by the way：順便講第二樣。'],
          ['*Idk* what time it starts. Check the ticket.', '我唔知幾點開場，睇吓張飛啦。', ['我唔知', '我記得', '我驚'], 'Check the ticket', "I don't know：我唔知。"],
          ['The boss is waiting. Please reply *asap*.', '老細等緊，請盡快覆。', ['盡快', '遲啲', '用英文'], 'The boss is waiting', 'as soon as possible：盡快。'],
          ['*Np*! It only took a minute.', '唔使客氣！一分鐘就搞掂。', ['小事啫', '唔得', '好難'], 'It only took a minute', 'no problem：小事啫。'],
          ['Someone is at the door. *Brb*!', '有人撳門鐘，我一陣返嚟！', ['一陣返嚟', '再見喇', '好凍'], 'Someone is at the door', 'be right back：一陣返嚟。']] }] },
    tx: [
      { k: 'im', t: '星期六行山？', from: 'Toby', on: 'online', vo: 'mf', b: `
A>- Hey!|S Some of us|V are going|O hiking|M on Saturday.=喂！我哋幾個星期六去行山。
A>- *Fancy* joining us?=想唔想一齊嚟？
B>S I|V 'd love to!|M What time?=好想呀！幾點？
A>V Meet|A at the bus stop|M at nine.|S Ana|V is bringing|O sandwiches.=九點喺巴士站等。Ana 會帶三文治。
B>S I|V can bring|O fruit|- and|O a big *flask* of tea.=我可以帶生果同一大壺茶。
A>- Perfect.|S The walk|V takes|M about four hours,|- so|V wear|O good shoes.=好極。行大約四個鐘，著對好鞋。
B>- What if|S it|V rains?=落雨點算？
A>- Then|S we|V 'll *call it off*|- and|V have|O brunch|M instead.=咁就取消，改去食早午餐。
B>- Either way,|S I|V 'm|C in!=點都好，我都預埋！`,
        w: [['Fancy', 8, ['想唔想', '好靚', '好貴'], 'joining us', 'fancy 可以係「花巧」。後面跟 joining us，就係問你想唔想。'], ['flask', 3, ['保溫壺', '茶葉', '蛋糕'], 'of tea', '裝得到茶，又帶得上山：保溫壺。'], ['call it off', 25, ['取消', '打電話', '出發'], 'rains|instead', 'off 係冇咗：call it off ＝取消佢。']],
        q: [['Toby 約你做乜？', '星期六行山', '食早午餐', '搭巴士', 0], ['你會帶乜去？', '生果同茶', '三文治', '四對鞋', 4], ['落雨點算？', '改去食早午餐', '照樣行', '改第二日', 7]] },
      { k: 'im', t: '塞車遲到', from: 'Ida', on: 'typing', vo: 'gm', b: `
B>- Hi Ida,|S I|V 'm running|M twenty minutes|C late.|- Sorry!=Ida，我會遲二十分鐘，對唔住！
A>- No problem.|S What|V happened?=冇問題。發生咩事？
B>S There|V 's been|O an accident|A on the bridge,|- and|S nothing|V is moving.=條橋有意外，啲車郁都唔郁。
B>V Shall|S I|V *hop off*|- and|V take|O the train?=我係咪落車搭火車好過？
A>S That|V sounds|C quicker.|S The station|V is|C right beside the restaurant.=咁快啲。車站就喺餐廳隔籬。
A>S I|V 'll order|O some *starters*|M while I wait.=我等你嗰陣叫啲前菜先。
B>V Get|O the prawns!|S I|V 'm|C starving.=叫啲蝦呀！我餓到死。
A>- Too late,|S they|V 've *sold out*.|S I|V got|O the last soup.=太遲喇，賣晒。我叫到最後一碗湯。
B>- On the train now.|V See|O you|M in ten!=上咗火車，十分鐘後見！`,
        w: [['hop off', 25, ['落車', '跳舞', '買飛'], 'take the train', 'off 係離開：跳落架巴士。'], ['starters', 2, ['前菜', '車匙', '甜品'], 'order|while I wait', 'start 係開始：一開始食嗰啲。'], ['sold out', 25, ['賣晒', '好貴', '好辣'], 'Too late', 'out 係冇晒：賣到冇晒。']],
        q: [['你點解遲到？', '條橋有意外', '火車壞咗', '瞓過龍', 2], ['你最後點樣去？', '搭火車', '行路', '等返架巴士', 8], ['點解冇蝦食？', '賣晒', '太貴', 'Ida 唔鍾意', 7]] },
      { k: 'mail', t: '歡送午餐', from: 'Priya Shah', sub: 'Farewell lunch for Grace: please reply', b: `
- Hi everyone,=各位好：
S Grace|V is leaving|O us|M on the 30th|M after eleven years.=Grace 做咗十一年，三十號就會離開我哋。
S We|V 're having|O a *farewell* lunch|D for her|A at Blue Door|M on Friday at 12:30.=我哋星期五十二點半喺 Blue Door 同佢食餐歡送飯。

- Please|V tell|O me|N whether you can come|M by Wednesday noon,|- because|S the restaurant|V needs|O a *head count*.=請最遲星期三中午話我知嚟唔嚟到，因為餐廳要知道人數。
V Let|O me|V know|M too|M if you don't eat meat.=唔食肉嘅都話我知。

- Also,|S I|V 'm collecting|O money for a gift.=另外，我幫手夾錢買禮物。
S Five dollars each|V is|C plenty,|- but|S there|V 's|C *no obligation*.=每人五蚊就夠，不過唔係一定要夾。
- Please|V don't tell|O Grace.|S The gift|V is|C a surprise!=唔好話俾 Grace 知，份禮物係驚喜！
- Thanks,|- Priya=唔該，Priya`,
        w: [['farewell', 5, ['歡送', '生日', '開張'], 'Grace is leaving us', '前面話佢要走，所以係歡送飯。'], ['head count', 7, ['人數', '頭髮', '主意'], 'whether you can come|the restaurant needs', '數人頭：即係幾多人嚟。'], ['no obligation', 4, ['唔係一定要', '唔准俾', '冇得退'], 'is plenty, but', 'but 轉彎：五蚊就夠，但係唔俾都得。']],
        q: [['Priya 寫嚟做乜？', '問你去唔去歡送午餐', '請你去生日會', '話佢要辭職', 2], ['最遲幾時要覆？', '星期三中午', '星期五', '三十號', 3], ['邊樣唔可以同 Grace 講？', '份禮物', '食飯時間', '餐廳個名', 7]] },
      { k: 'news', t: '三粒點點', head: 'Three Little Dots', pic: 'phone speech', b: `
S You|V send|O a message.=你傳咗個訊息。
S Three grey dots|V appear|A on the screen:|S your friend|V is typing.=芒上面出現三粒灰點：你朋友打緊字。
- Then|S the dots|V *vanish*,|- and|S nothing|V comes.=跟住啲點點唔見咗，乜都冇嚟。
V Is|S she|C angry?|V Did|S you|V say|O something wrong?=佢嬲咗？你講錯嘢？

M Most of the time,|S the answer|V is|C boring.=多數時候，答案好悶。
S The doorbell|V rang.|S The baby|V woke up.|S Her boss|V walked in.=門鐘響咗、BB 醒咗、老細行咗入嚟。
S We|V imagine|O a storm,|- and|S it|V was only|C a *kettle* boiling.=我哋幻想緊暴風，原來只係水煲滾緊水。

- So|V give|O people|O time.=所以，俾人啲時間。
M If you can't answer now,|S one short line|V is|C enough:|- "Saw this, will reply tonight."=如果你而家答唔到，一句短短嘅就夠：「睇到喇，今晚覆你。」
S It|V takes|M five seconds,|- and|S it|V *puts their mind at rest*.=只係五秒，就令對方安心。`,
        w: [['vanish', 30, ['唔見咗', '變大', '郁嚟郁去'], 'nothing comes', '代返入去：啲點唔見咗，之後乜都冇。'], ['kettle', 3, ['水煲', '朋友', '天氣'], 'boiling', '識得滾，又冇乜大不了：水煲。'], ['puts their mind at rest', 17, ['令佢安心', '叫佢瞓覺', '令佢好攰'], 'will reply tonight', '個心有得休息：即係安心。']],
        q: [['篇文想講乜？', '人哋未覆，唔好諗太多', '唔好用電話', '點樣打字快啲', 7], ['佢冇覆，多數因為乜？', '啱啱有事做', '嬲咗你', '唔想理你', 5], ['而家冇時間覆，點做好？', '先覆短短一句', '扮睇唔到', '打電話去', 8]] },
      { k: 'im', t: '幫手睇貓', from: 'Lena', on: 'online', vo: 'gm', b: `
A>- Hi!|V Are|S you|C around|M next weekend?=你好！你下個週末喺唔喺度？
A>S We|V 're going|A to my sister's wedding,|- and|S nobody|V can *look in on*|O the cats.=我哋去我細妹婚禮，冇人可以睇吓啲貓。
B>S I|V 'm|C away|M on Saturday,|- but|S Sunday|V is|C fine.=我星期六唔喺度，但星期日冇問題。
A>S Sunday|V is|C exactly what I need!|S My neighbour|V can do|O Saturday.=我就係要星期日！我鄰居星期六可以。
A>S They|V just need|O food and clean water.|S It|V takes|M ten minutes.=佢哋淨係要糧食同清水，十分鐘搞掂。
B>- Easy.|M Where|V do|S I|V get|O the key?=易啦。喺邊攞鎖匙？
A>S I|V 'll *drop it through*|O your letter box|M on Friday.=我星期五放入你個信箱。
A>V Don't let|O the black one|V *fool*|O you.|S She|V acts|C hungry|M all day.=唔好俾隻黑貓呃到，佢成日扮肚餓。
B>- Ha!|S I|V 'll be|C strong.|V Send|O me|O a list,|M just in case.=哈！我會企硬。傳張清單俾我，以防萬一。`,
        w: [['look in on', 25, ['去睇吓佢', '影相', '餵奶'], 'nobody can|the cats', 'look in 係望入去：上去睇吓佢哋點。'], ['drop it through', 7, ['由窿放入去', '跌爛咗', '寄返俾你'], 'your letter box', '信箱有個窿：由嗰度放條鎖匙入去。'], ['fool', 35, ['呃', '餵', '嚇親'], 'acts hungry all day', 'fool 係蠢人，郁起身就係當你蠢咁呃你。']],
        q: [['Lena 想你幫手做乜？', '餵貓', '去婚禮', '搵返隻貓', 1], ['你邊日去？', '星期日', '星期六', '星期五', 3], ['你點樣攞鎖匙？', '佢放入你個信箱', '去鄰居度攞', '喺婚禮攞', 6]] }
    ],
    wd: [
      { n: '去唔去好', w: ['for sure|M|一定；肯定|I will be there for sure.|我一定會到。', "can't wait|V|好期待|I can't wait to see you.|我好期待見到你。", 'tempting|C|好吸引|The cake looks tempting.|個蛋糕睇落好吸引。', 'unsure|C|未肯定|I am still unsure about Friday.|星期五我仲未肯定。', 'plans|O|節目；安排|Do you have any plans tonight?|你今晚有冇節目？', 'bring along|V|帶埋|You can bring along a friend.|你可以帶埋個朋友。', 'turn up|V|到場|Please turn up on time.|請準時到場。', 'gathering|O|聚會|We have a family gathering on Sunday.|我哋星期日有家庭聚會。'] },
      { n: '遲咗少少', w: ['stuck|C|困住；塞住|I am stuck in the lift.|我困咗喺升降機。', 'nearly there|A|就到|We are nearly there.|我哋就到。', 'hurry up|V|快啲|Hurry up, the film is starting.|快啲，套戲開場喇。', 'save a seat|V|留個位|Can you save a seat for me?|可唔可以幫我留個位？', 'set out|V|出發|We set out at six in the morning.|我哋朝早六點出發。', 'spot|O|位置；地方|This is my favourite spot.|呢度係我最鍾意嘅地方。', 'parking|O|泊車；車位|There is no parking near the hall.|禮堂附近冇車位。', 'half past|M|……點半|The bus leaves at half past six.|巴士六點半開。'] },
      { n: '打字', w: ['autocorrect|S|自動改字|Autocorrect changed my message.|自動改字改咗我個訊息。', 'typo|O|打錯字|Sorry, that was a typo.|唔好意思，打錯字。', 'emoji|O|表情圖|She ends every message with an emoji.|佢每個訊息尾都有個表情圖。', 'ignore|V|唔理|Please ignore my last message.|請唔好理我上一個訊息。', 'unread|C|未讀|I have thirty unread messages.|我有三十個未讀訊息。', 'reply all|V|覆晒所有人|Do not reply all to this email.|呢封電郵唔好覆晒所有人。', 'screenshot|O|截圖|Send me a screenshot of the map.|傳張地圖截圖俾我。', 'forward|V|轉寄|Can you forward the email to me?|可唔可以將封電郵轉寄俾我？'] },
      { n: '幫個忙', w: ['favour|O|幫忙；人情|Can you do me a favour?|可唔可以幫我個忙？', 'lend a hand|V|幫手|Thanks for coming to lend a hand.|多謝你嚟幫手。', 'ladder|O|梯|He fell off the ladder.|佢喺把梯跌落嚟。', 'feed|V|餵|I feed the birds every morning.|我朝朝餵雀。', 'pop round|V|過嚟坐陣|Pop round for tea this afternoon.|今個下晝過嚟飲杯茶。', 'swap|V|對調|Can we swap seats?|我哋可唔可以換個位？', 'instructions|O|指示；說明|Read the instructions first.|先睇指示。', 'treat|V|請食嘢|Let me treat you to lunch.|等我請你食晏。'] }
    ],
    fx: { t: '直譯就錯', to: 'Toby', tip: ['直譯就錯', '中文一個字一個字譯，就會寫出 I very like。先搵邊度唔順，撳佢，再揀啱嗰個。'], s: [
      ['I {very like|really like|very liked|am like} this idea!', '我好鍾意呢個主意！', '「好鍾意」：really like。very 唔可以貼住動詞。'],
      ["{I am agree|I agree|I am agreed|I agreeing} with you. Let's go!", '我同意你，去啦！', 'agree 自己就係動詞，唔使 am。'],
      ['I will {wait you|wait for you|wait to you|waiting you} at the bus stop.', '我喺巴士站等你。', '等人：wait for，唔好漏 for。'],
      ['What time {we should|should we|we are should|do we should} meet tomorrow?', '我哋聽日幾點見？', '問嘢：should 行先，主角跟尾。'],
      ['Sorry, I {forget|forgot|forgotten|am forget} to reply yesterday.', '唔好意思，我琴日唔記得覆。', '琴日嘅事，用過去式：forgot。'],
      ['Can you {borrow me|lend me|borrow to me|lending me} an umbrella?', '可唔可以借把遮俾我？', '借出去係 lend，借返嚟係 borrow。']] },
    ml: { t: '同事約打波', k: 'im', from: 'Martin', on: 'online', vo: 'm', tip: ['覆約會三件事', '先答去定唔去，再講自己嘅情況，最後問一句或者收尾。短，但要齊。'], b: `
A>Hi! A few of us are playing badminton on Thursday at seven.=你好！我哋幾個星期四七點打羽毛球。
A>We need one more person. Can you play?=我哋爭一個人，你嚟唔嚟？
A>Don't worry if you're not very good. Nor are we!=打得唔好唔使擔心，我哋都係！
A>Dinner after, if you're hungry.=肚餓就打完一齊食飯。`,
      p: [
        ['多謝佢叫埋你', ['Thanks for asking me!', '多謝你叫埋我！'], ['Why did you ask me?', '變咗質問佢：「做乜叫我？」'], ['Thank you for ask me!', 'for 後面要加 ing：asking。']],
        ['好想去', ["I'd love to play on Thursday.", '我星期四好想去打。'], ["I'd rather not play on Thursday.", 'rather not ＝唔想，意思相反。'], ['I very want to play on Thursday.', "「好想」：I'd love to。"]],
        ['但會遲少少', ['I finish work at seven, so I might be ten minutes late.', '我七點收工，可能遲十分鐘。'], ['I finish work at seven, so I might be ten minutes early.', 'early ＝早到，唔係遲到。'], ['I finish work at seven, so you must wait.', 'must 太硬，好似命令人等你。']],
        ['使唔使帶嘢', ['Do I need to bring anything?', '我使唔使帶啲乜？'], ['Bring me something, please.', '變咗叫佢帶嘢俾你。'], ['Am I need to bring anything?', 'need 係動詞，問嘢用 Do。']],
        ['食飯都預你', ['And count me in for dinner!', '食飯都預埋我！'], ["And dinner isn't for me.", '即係話唔食。'], ['And count in me for dinner!', '成嚿次序：count me in。']]],
      end: 'Great, see you Thursday! Just bring some water.=好，星期四見！帶水就得。' },
    pn: { t: '去唔到生日會', to: 'Kit', k: 'im', hd: 'Kit 約你星期六去生日會，但你要返工。', l: [
      ['b', '多謝你請我去你個派對！', 'Thank you|for inviting|me|to your party!'],
      ['s', '我好想嚟，但係嚟唔到。', "I'd love to come, but I can't {make} it."],
      ['b', '我要返工到八點。', 'I|have to|work|until eight.'],
      ['s', '真係好可惜！', 'What a {shame}!'],
      ['b', '不如第二日一齊食晏？', "Why don't we|have|lunch|another day?"],
      ['s', '生日快樂，玩得開心啲！', 'Happy birthday, and {enjoy} yourself!']] }
  });

  /* ═════ 第 44 站 多謝同道歉 ═════ */
  S(44, {
    st: { n: '多謝同道歉', can: '多謝、對唔住、恭喜、慰問，用英文都寫得出心意。', st: [48], art: 's44',
      more: ['bored 定 boring，分得清', '道歉點樣講先算真心', '自己寫一張多謝咭'] },
    tr: { n: '人定件事', idea: '同一個字兩條尾：ed 講人有咩感受，ing 講件事俾人咩感覺。I am bored（我好悶），The film is boring（套戲好悶）。唔識前半截，都知講緊人定件事。',
      ex: ['The climb was *exhausting*. We slept for ten hours.', '尾係 ing，講緊件事；之後瞓足十個鐘，即係好攰人。', 'slept for ten hours'],
      l: [
        { n: 'ed：人嘅感受', s: [
          ['She felt *humiliated* when everyone laughed at her.', '個個笑佢，佢覺得好冇面。', ['好冇面', '好得意', '好飽'], 'everyone laughed at her', 'ed 講人：俾人笑，梗係冇面。'],
          ['I was *amazed* at how fast she can run.', '佢跑得咁快，我好驚訝。', ['好驚訝', '好肚餓', '好凍'], 'how fast she can run', 'ed 講人：快到令我驚訝。'],
          ['He was *annoyed* because the neighbours played music all night.', '啲鄰居成晚播歌，佢好煩。', ['覺得好煩', '好感動', '好自豪'], 'played music all night', 'ed 講人：嘈足成晚，梗係煩。'],
          ['We were *relieved* to hear that nobody was hurt.', '聽到冇人受傷，我哋鬆一口氣。', ['鬆一口氣', '好嬲', '好妒忌'], 'nobody was hurt', 'ed 講人：冇人受傷，放心晒。'],
          ['I was *puzzled*. The key did not fit any door.', '我一頭霧水，條鎖匙邊道門都開唔到。', ['一頭霧水', '好開心', '好勇敢'], 'did not fit any door', 'ed 講人：諗唔明，一頭霧水。'],
          ['With two hundred emails to answer, I felt *overwhelmed*.', '要覆二百封電郵，我覺得喘唔過氣。', ['喘唔過氣', '好輕鬆', '好眼瞓'], 'two hundred emails', 'ed 講人：太多，頂唔順。']] },
        { n: 'ing：件事點', s: [
          ['His speech was so *moving* that half the room cried.', '佢篇演講感動到半間房嘅人喊。', ['好感人', '郁嚟郁去', '好長'], 'half the room cried', 'ing 講件事：令人個心郁，即係感人。'],
          ['It was *embarrassing*. I called my boss "Mum".', '好尷尬，我叫咗老細做「媽」。', ['好尷尬', '好好味', '好貴'], 'I called my boss', 'ing 講件事：叫錯人，好尷尬。'],
          ['The map was *confusing*, and we got lost twice.', '張地圖好難明，我哋蕩失咗兩次路。', ['令人混亂', '好準', '好舊'], 'got lost twice', 'ing 講件事：睇完仲亂。'],
          ['A hot bath after work is so *relaxing*.', '收工浸個熱水浴，好放鬆。', ['令人放鬆', '令人驚', '好危險'], 'A hot bath after work', 'ing 講件事：令人放鬆。'],
          ['What a *refreshing* drink! I feel cool again.', '呢杯嘢真係提神，我又涼返晒。', ['清涼提神', '好熱', '好苦'], 'I feel cool again', 'ing 講件事：fresh 係清新。'],
          ['The smell from the bin was *disgusting*. I held my nose.', '個垃圾桶好核突，我揞住個鼻。', ['好核突', '好香', '好淡'], 'I held my nose', 'ing 講件事：要揞鼻，即係好核突。']] }] },
    tx: [
      { k: 'card', t: '多謝你淋花', from: 'Flat 9B', head: 'Thank You', pic: 'leaf heart', b: `
- Dear Mr Ng,=吳先生：
S We|V came home|M last night|- and|V found|O every plant|C alive.=我哋琴晚返到屋企，啲植物一盆都冇死。
S You|V even *revived*|O the one I had given up on!=你仲救返生我放棄咗嗰盆！
S It|V was|C so kind|D of you|N to come up every single day in this heat.=咁熱你都日日上嚟，真係好人。

S The little box|V is|C from Penang.=個細盒係喺檳城買返嚟。
S The biscuits|V are|C *rather* sweet,|- so|V have|O them|M with tea, not coffee.=啲餅幾甜，配茶好過配咖啡。
M Next time you're away,|S your fish|V are|C *in good hands*.=下次你出門，你啲魚交俾我哋就得。
- With thanks,|- Lena and Carl=感激，Lena 同 Carl`,
        w: [['revived', 30, ['救返生', '掉咗', '影咗相'], 'given up on', '放棄咗嘅都救得返：救返生。'], ['rather', 8, ['幾、頗', '寧願', '唔係'], 'sweet, so', 'rather 後面跟一個樣，就係「幾、頗」。'], ['in good hands', 17, ['有人照顧好', '對手好靚', '好貴'], "Next time you're away", '交喺好嘅手入面：有人照顧得好好。']],
        q: [['佢哋多謝你乜？', '日日上去照顧啲花', '送餅俾佢哋', '餵魚', 3], ['盒餅點食最好？', '配茶', '配咖啡', '即日食晒', 5], ['下次你去旅行會點？', '佢哋幫你睇魚', '佢哋同你去', '佢哋送花', 6]] },
      { k: 'note', t: '打爛咗隻杯', from: 'Kit', b: `
- Dear Priya,=Priya：
S I|V broke|O your blue cup|M this morning.=我今朝打爛咗你隻藍色杯。
S I|V was washing|O it|M too fast,|- and|S it|V *slipped*.=我洗得太急，隻杯跣咗手。
S I|V know|N your grandmother gave it to you,|- and|S I|V feel|C *rotten*.=我知係你阿嫲送俾你，我好內疚。

S I|V have kept|O all the pieces|A in a box on your shelf.=啲碎片我全部執好，放喺你個架嘅盒入面。
S A shop in Mill Road|V *mends*|O old cups|M with gold,|- and|S I|V would like to pay|- for it.=Mill Road 有間舖用金補返啲舊杯，我想俾錢整返佢。
M If you'd rather not,|S I|V understand.=如果你唔想，我明白。
S I|V am|C so sorry.|V Can|S I|V make|O you|O dinner|M tonight?=真係好對唔住。今晚我煮飯俾你食好嗎？
- Kit=Kit`,
        w: [['slipped', 22, ['跣甩手', '賣咗', '變乾淨'], 'too fast|broke', '洗得急就跣手，之後先至打爛。'], ['rotten', 8, ['好內疚', '臭咗', '好開心'], 'your grandmother gave it to you', 'rotten 平時係「腐爛」。講心情，就係好內疚。'], ['mends', 5, ['補返好', '賣', '買入'], 'all the pieces|old cups', '碎片攞去嗰間舖：梗係補返好。']],
        q: [['Kit 做錯咗乜？', '打爛咗隻杯', '冇洗碗', '攞咗個盒', 1], ['隻杯點解咁重要？', 'Priya 阿嫲送嘅', '金造嘅', '好貴', 3], ['Kit 想點樣補救？', '俾錢搵人補返', '買隻新嘅', '送條頸鏈', 5]] },
      { k: 'card', t: '早日康復', from: 'Team 5', head: 'Get Well Soon', pic: 'bed sun', b: `
- Dear Ollie,=Ollie：
S The office|V is|C far too quiet|M without you.=冇咗你，公司靜到死。
S Nobody|V hums|A in the lift,|- and|S nobody|V knows|N how to *coax* the printer back to life.=冇人喺升降機哼歌，亦冇人識得氹返部印表機。
V Don't worry|- about work.|S Mei and Theo|V are sharing|O your jobs,|- so|S nothing|V is *piling up*.=工作唔使擔心。Mei 同 Theo 分擔咗你啲嘢，冇積壓。

V Do|O what the doctor says:|V rest,|V eat,|- and|V keep|O that leg|C up.=聽醫生話：休息、食嘢、隻腳擱高。
S There|V is|O no rush.|V Come back|M when you're *back on your feet*,|- and|M not a day sooner.=唔使急。完全好返先好返嚟，早一日都唔好。
S Friday cakes|V are|C on hold|M until then.=星期五蛋糕暫停，等你返嚟先。
- Love from all of us=我哋全部人上`,
        w: [['coax', 28, ['氹', '踢', '賣'], 'back to life', '當部機好似細路咁：氹佢返生。'], ['piling up', 25, ['積埋一嚿', '跌晒', '做完'], 'sharing your jobs', 'up 係愈嚟愈高：啲嘢愈積愈多。'], ['back on your feet', 17, ['完全好返', '企咗起身', '著返對鞋'], 'rest|no rush', '企得返起身：即係身體好返晒。']],
        q: [['Ollie 發生咩事？', '整親隻腳', '辭咗職', '去咗旅行', 4], ['佢啲工作點算？', '兩個同事分擔', '等佢返嚟做', '全部取消', 3], ['佢應該幾時返工？', '完全好返先', '星期五', '印表機整好之後', 5]] },
      { k: 'thread', t: '恭喜升職', sub: 'Well done!', heads: [['Marco Silva', 'Tue 09:12'], ['Hana Lee', 'Tue 09:40']], pic: 'star', b: `
- Dear Hana,=Hana：
S I|V have just heard|O the news.|- Congratulations|- on becoming head nurse!=啱啱聽到好消息，恭喜你升做護士長！
S Nobody|V deserves|O it|M more.=冇人比你更加值得。
S I|V still remember|O your first week,|M when you cried in the store room|- and|V came out|M with a smile.=我仲記得你第一個星期喺儲物房喊完，笑住行返出嚟。

- Dear Marco,=Marco：
- Thank you.|S Your note|V *made my day*.=多謝你，你封信令我成日都好開心。
S I|V would never have *lasted*|O a month|M without your coffee and your terrible jokes.=冇咗你啲咖啡同爛笑話，我一個月都捱唔到。
S I|V am|C a little nervous,|- to be honest.|V Can|S I|V *pick your brain*|M one day next week?=老實講，我有啲緊張。下星期可唔可以搵日請教你？`,
        w: [['made my day', 17, ['令我好開心', '整咗成日', '令我好攰'], 'Thank you', '令我呢一日變得好：好開心。'], ['lasted', 8, ['捱到', '最後', '食到'], 'a month without', 'last 做動詞：撐得住、捱到。'], ['pick your brain', 17, ['請教你', '笑你', '幫你做手術'], 'nervous', '喺你個腦攞啲知識：請教你。']],
        q: [['Hana 有咩喜事？', '升做護士長', '生咗 BB', '搬新屋', 1], ['佢第一個星期點？', '喊過，但笑住出返嚟', '開心到跳', '唔記得返工', 3], ['佢想 Marco 點樣幫佢？', '抽時間教吓佢', '買咖啡', '唔好再講笑', 7]] },
      { k: 'op', t: '點樣先算道歉', from: 'THE DAILY PAGE', who: 'Nell Hart', head: 'How to Say Sorry and Mean It', pic: 'speech heart', b: `
S "I'm sorry you feel that way"|V is not|C an apology.=「你有咁嘅感覺，我好抱歉」唔係道歉。
S It|V blames|O the other person|M for being hurt.=佢係怪對方自己受傷。
S The word "but"|V is|C worse:|S it|V *rubs out*|O everything in front of it.=「但係」仲衰：佢擦走晒前面所有嘢。

S A real apology|V has|O three parts.=真正嘅道歉有三部分。
M First,|V say|N what you did,|M in *plain* words:|- "I forgot your birthday."=第一，直接講你做過乜：「我唔記得咗你生日。」
M Second,|V say|N how it must have felt.=第二，講對方會有咩感受。
M Third,|V say|N what you will do now.=第三，講你而家會點做。

- Then|V stop.|V Don't ask|- to be forgiven.=跟住就收聲。唔好求人原諒。
S That|V is|C a gift,|- and|S gifts|V come|M in their own time.=原諒係一份禮物，幾時嚟，唔到你話事。
S Saying it|V takes|M a minute.|S *Living up to it*|V takes|M longer.=講只要一分鐘，做得到就要耐啲。`,
        w: [['rubs out', 25, ['擦走', '寫低', '讀出嚟'], 'everything in front of it', 'out 係冇晒：好似擦膠咁擦走。'], ['plain', 8, ['直接簡單', '平原', '好靚'], 'I forgot your birthday', 'plain words ＝直接、冇修飾嘅說話。'], ['Living up to it', 7, ['講得出做得到', '住喺上面', '忘記佢'], 'Saying it takes a minute', '講完之後要做到同佢一樣高：講得出做得到。']],
        q: [['篇文教你乜？', '點樣真心道歉', '點樣原諒人', '點樣唔使道歉', 3], ['道歉第一步講乜？', '自己做過乜', '點解唔關你事', '送咩禮物', 4], ['講完三樣之後點？', '收聲，唔好求原諒', '再講多三次', '等佢都道歉', 7]] }
    ],
    wd: [
      { n: '多謝', w: ['thoughtful|C|細心；有心|What a thoughtful gift!|呢份禮物真係有心！', 'gratitude|O|感激|She smiled with gratitude.|佢感激咁笑咗笑。', 'touched|C|好感動|I was touched by your letter.|你封信令我好感動。', 'mean a lot|V|好重要|Your words mean a lot to me.|你啲說話對我好重要。', 'repay|V|報答；還返|How can I repay you?|我點樣報答你好？', 'bouquet|O|花束|He gave her a bouquet of roses.|佢送咗束玫瑰俾佢。', 'hospitality|O|熱情招呼|Thank you for your hospitality.|多謝你熱情招呼。', 'generosity|O|慷慨|We are grateful for your generosity.|好感激你咁慷慨。'] },
      { n: '對唔住', w: ['my fault|C|我嘅錯|It was my fault, not yours.|係我嘅錯，唔關你事。', 'regret|V|後悔|I regret what I said.|我後悔講咗嗰啲嘢。', 'careless|C|大意|It was a careless mistake.|係大意嘅錯。', 'upset|C|唔開心|She was upset about the news.|佢聽到消息好唔開心。', 'misunderstanding|O|誤會|It was just a misunderstanding.|只係一場誤會。', 'make amends|V|補救|I want to make amends.|我想補救。', 'lose my temper|V|發脾氣|I try not to lose my temper.|我盡量唔發脾氣。', 'sincere|C|真誠|Her apology was sincere.|佢嘅道歉好真誠。'] },
      { n: '恭喜', w: ['engaged|C|訂咗婚|They got engaged last night.|佢哋琴晚訂咗婚。', 'promotion|O|升職|She got a promotion in May.|佢五月升咗職。', 'newborn|S|初生嬰兒|The newborn sleeps all day.|個初生嬰兒瞓成日。', 'achievement|O|成就|It is a great achievement.|呢個係好大嘅成就。', 'well deserved|C|實至名歸|Your prize is well deserved.|你攞獎係實至名歸。', 'best wishes|O|祝福|Send them my best wishes.|代我祝福佢哋。', 'anniversary|O|週年紀念|Today is our tenth anniversary.|今日係我哋十週年紀念。', 'milestone|O|里程碑|Turning fifty is a milestone.|五十歲係一個里程碑。'] },
      { n: '慰問', w: ['condolences|O|弔唁；慰問|Please accept my condolences.|請接受我嘅慰問。', 'grief|O|哀傷|Grief takes time.|哀傷需要時間。', 'comfort|V|安慰|I tried to comfort her.|我嘗試安慰佢。', 'funeral|O|喪禮|The funeral is on Monday.|喪禮喺星期一。', 'miss|V|掛住|We will miss you.|我哋會掛住你。', 'recovery|O|康復|We wish you a quick recovery.|祝你早日康復。', 'pass away|V|過身|People pass away, but stories stay.|人會過身，但故事會留低。', 'be there for|V|陪住；支持|I will always be there for you.|我會一直支持你。'] }
    ],
    fx: { t: '多謝唔好寫錯', to: 'Priya', tip: ['動作加 ing', '多謝、對唔住、恭喜，後面一定有個 for 或者 on。留意嗰個細字，同埋後面個動作嘅樣。'], s: [
      ['Thank you for {help|helping|helped|to help} me with the boxes.', '多謝你幫我搬啲箱。', 'for 後面個動作加 ing：helping。'],
      ["I'm sorry {for late|for being late|for lately|to being late} last night.", '琴晚遲到，對唔住。', 'late 唔係動作，要有 being。'],
      ['{Congratulation|Congratulations|Congratulate|Congratulating} on your new baby!', '恭喜你添咗個 BB！', '「恭喜」永遠有 s。'],
      ['Thank you for your {advices|advice|advise|advising}. It really helped.', '多謝你嘅意見，好有用。', 'advice 數唔到，唔加 s。advise 係動詞。'],
      ["I {didn't meant|didn't mean|don't meant|not mean} to wake you up.", '我唔係有心嘈醒你。', "didn't 後面用原形：mean。"],
      ["We're so happy {to you|for you|with you|on you}!", '我哋好替你開心！', '替人開心：happy for you。']] },
    ml: { t: '鄰居道歉字條', k: 'note', from: 'Abe', vo: 'm', tip: ['先多謝，再回應', '收到人哋道歉：先多謝，再話冇事，最後送返一句暖嘢。講真話都可以，但要溫柔。'], b: `
Dear neighbour,=鄰居你好：
I'm sorry about the noise last night. It was my daughter's birthday, and we forgot the time.=琴晚好嘈，對唔住。我個女生日，我哋唔記得咗時間。
I hope we didn't keep you awake.=希望冇嘈到你瞓唔著。
There's some cake in this bag for you.=袋入面有啲蛋糕俾你。
Abe, Flat 12A=Abe，12A 室`,
      p: [
        ['多謝字條同蛋糕', ['Thank you for your note and the cake.', '多謝你張字條同蛋糕。'], ['Thank you for your noise and the cake.', 'noise ＝嘈聲，note 先係字條。'], ['Thanks you for your note and the cake.', 'Thanks 同 Thank you，揀一個。']],
        ['叫佢唔使擔心', ["Please don't worry about it.", '唔使擔心。'], ["Please don't do it again.", '呢句係鬧人。'], ['You should worry about it.', '意思相反：你應該擔心。']],
        ['老實講聽到少少', ['I did hear some music, but it stopped by midnight.', '我係聽到少少音樂，不過十二點前停咗。'], ['I heard loud music until the morning.', '講大咗：變咗聽到天光。'], ['I did heard some music, but it stopped by midnight.', 'did 後面用原形：hear。']],
        ['祝佢個女生日', ['Happy birthday to your daughter!', '祝你個女生日快樂！'], ['Happy birthday to you!', '生日嗰個唔係佢，係佢個女。'], ['Your daughter happy birthday!', 'Happy birthday 行先，to 後面係人。']],
        ['請佢上嚟飲茶', ['Come up for tea one afternoon.', '搵個下晝上嚟飲杯茶。'], ['Go up for tea one afternoon.', '叫人嚟自己度，用 come。'], ['You must come up for tea today.', 'must 同 today 太急，好似命令。']]],
      end: "How kind! We'd love to. How about Sunday?=你真好！我哋好想嚟。星期日好唔好？" },
    pn: { t: '多謝老師', to: 'Mrs Lam', k: 'note', hd: '夜校最後一堂，你寫張咭多謝林老師。', l: [
      ['b', '多謝你教我英文。', 'Thank you|for teaching|me|English.'],
      ['s', '你好有耐性。', 'You are so {patient}.'],
      ['b', '我以前好驚講英文。', 'I|used to be|afraid|to speak.'],
      ['s', '而家我有信心多咗。', 'Now I feel more {confident}.'],
      ['b', '我永遠唔會忘記你啲課。', 'I|will never|forget|your lessons.'],
      ['s', '祝你一切順利。', 'I {wish} you all the best.']] }
  });

  /* ═════ 第 45 站 推同改期 ═════ */
  S(45, {
    st: { n: '推同改期', can: '唔去、唔要、改時間，用英文講得清楚，又唔得失人。', st: [49], art: 's45',
      more: ['over、under、mis 開頭嘅字點估', '日曆邀請、請柬睇得明', '自己寫一封改期電郵'] },
    tr: { n: '前面加個頭', idea: '好多字前面加咗個頭：over 係「太多」，under 係「唔夠」，mis 係「錯咗」，re 係「再一次」。遮住個頭，睇返後面識嗰個字。',
      ex: ['I *misread* the time and came an hour early.', 'mis ＝錯咗，read ＝讀：睇錯咗時間。', 'came an hour early'],
      l: [
        { n: '太多同唔夠', s: [
          ['I *overslept* and missed my train.', '我瞓過龍，趕唔到火車。', ['瞓過龍', '早起身', '瞓唔著'], 'missed my train', 'over ＝太多：瞓得太多。'],
          ["The steak is *overcooked*. It's as hard as a shoe.", '塊牛扒煮得太耐，硬到好似隻鞋。', ['煮得太耐', '未熟', '太細'], 'as hard as a shoe', 'over ＝太多：煮過籠。'],
          ['They *undercharged* us: the bill should be 80 dollars, not 50.', '佢哋收少咗錢：應該係八十蚊，唔係五十。', ['收少咗錢', '收多咗錢', '唔收錢'], 'should be 80 dollars, not 50', 'under ＝唔夠：收得唔夠。'],
          ['I *underestimated* the traffic, so I was late.', '我低估咗塞車，所以遲到。', ['低估咗', '避開咗', '鍾意'], 'so I was late', 'under ＝唔夠：估得唔夠。'],
          ['My bag was *overweight*, and I had to pay 30 dollars more.', '我個喼過重，要俾多三十蚊。', ['過重', '太輕', '打開咗'], 'had to pay 30 dollars more', 'over ＝太多，weight ＝重量。'],
          ['Nurses here are *underpaid*, so many leave for better jobs.', '呢度嘅護士人工太低，好多走去做好啲嘅工。', ['人工太低', '人工好高', '好得閒'], 'leave for better jobs', 'under ＝唔夠：俾得唔夠錢。']] },
        { n: '錯咗、再一次', s: [
          ['I *misheard* him. He said "fifteen", not "fifty".', '我聽錯佢講嘢。佢講十五，唔係五十。', ['聽錯咗', '鬧咗', '打俾咗'], 'He said "fifteen", not "fifty"', 'mis ＝錯咗：聽錯。'],
          ['I *misplaced* my glasses. They were on my head all the time.', '我唔記得副眼鏡放咗去邊，原來一直喺個頭度。', ['放失咗', '買咗', '整爛咗'], 'They were on my head', 'mis ＝錯咗，place ＝放：放錯地方搵唔返。'],
          ['I *mistook* the salt for sugar. The cake was awful.', '我將鹽當咗糖，個蛋糕好難食。', ['認錯咗', '賣咗', '加多咗'], 'The cake was awful', 'mis ＝錯咗，took ＝當係：當錯咗。'],
          ['Your form was blank. Please *resubmit* it.', '你份表格係空白，請再交一次。', ['再交一次', '掉咗佢', '影低'], 'was blank', 're ＝再一次：再交。'],
          ["The soup is cold. I'll *reheat* it.", '啲湯凍咗，我翻熱佢。', ['翻熱', '倒咗', '加鹽'], 'is cold', 're ＝再一次，heat ＝熱。'],
          ['We *rearranged* the chairs to make more room.', '我哋重新擺過啲櫈，騰多啲位。', ['重新擺過', '賣咗', '坐喺'], 'to make more room', 're ＝再一次，arrange ＝排好。']] }] },
    tx: [
      { k: 'cal', t: '影團隊相', from: 'Theo Park', head: 'Team photo', cells: ['MAR', '14', '10:30 – 11:00', 'Front steps'], who: ['Mei', 'Kit', 'Ollie', 'Dan'], b: `
S We|V 're having|O a new team photo|C taken|M for the website.=我哋要影張新嘅團隊相放上網。
- Please|V wear|O something plain,|- and|V *steer clear of*|O stripes.=請著淨色衫，避開間條。
S The photographer|V can only stay|M until noon,|- so|- please|V be|A there|M *on the dot*.=攝影師只可以留到中午，所以請準時到。
M If it's raining,|S we|V 'll use|O the *lobby*.=落雨就喺大堂影。
- Can't make it?|V Suggest|O another time|M before Friday.=嚟唔到？請星期五前提議第二個時間。`,
        w: [['steer clear of', 7, ['避開', '揸車去', '一定要著'], 'something plain', '好似揸車避開啲嘢：唔好著間條。'], ['on the dot', 17, ['準時', '喺粒點上面', '遲少少'], 'can only stay until noon', '時針啱啱指住粒點：準時。'], ['lobby', 5, ['大堂', '天台', '沙灘'], "If it's raining", '落雨要入屋影，又夠位企：大堂。']],
        q: [['點解要影相？', '放上網頁', '送俾客人', '開派對', 0], ['著咩衫最好？', '淨色衫', '間條衫', '制服', 1], ['落雨點算？', '喺大堂影', '改星期五', '取消', 3]] },
      { k: 'mail', t: '唔去得婚禮', from: 'Hana Lee', sub: 'Your big day', b: `
- Dear Joe and Ana,=Joe、Ana：
- Thank you so much|- for inviting us|- to your wedding.=好多謝你哋請我哋去婚禮。
S We|V were|C so happy|N to see your names on the card.=見到張咭上面你哋嘅名，我哋好開心。

M Sadly,|S we|V won't be able to|V be|A there.=好可惜，我哋嚟唔到。
S Tom's operation|V is|C on the same day,|- and|S it|V can't be *put back*.=Tom 同一日做手術，唔可以推遲。
S We|V are|C *gutted*.=我哋好失望。

S We|V 'd love to|V take|O you both|A out for dinner|M when you're back from your *honeymoon*.=等你哋度完蜜月返嚟，我哋好想請你兩個食飯。
V Save|O us|O some photos|- and|O a very small piece of cake!=留啲相同一細嚿蛋糕俾我哋！
- With love,|- Hana and Tom=愛你哋嘅 Hana 同 Tom`,
        w: [['put back', 25, ['推遲', '放返低', '做完咗'], 'on the same day', '個日期放後啲：推遲。'], ['gutted', 29, ['好失望', '好興奮', '好肚餓'], 'Sadly', '前面講咗好可惜：呢個係負面字，好失望。'], ['honeymoon', 2, ['蜜月旅行', '月餅', '婚紗'], 'your wedding|back from', 'honey 蜜，moon 月：蜜月。']],
        q: [['Hana 寫嚟做乜？', '話去唔到婚禮', '話會去婚禮', '請人去婚禮', 3], ['點解去唔到？', 'Tom 同日做手術', '唔喺香港', '冇請佢哋', 4], ['佢哋提議乜？', '遲啲請新人食飯', '改婚期', '睇直播', 6]] },
      { k: 'talk', t: '推銷電話', av: 'staff', pic: 'phone cross', vo: 'mf', b: `
A>- Good afternoon!|V Have|S you|V got|O two minutes|- to save money on your phone?=你好！你有冇兩分鐘，幫你慳電話費？
B>S I|V 'm|A at work,|- I'm afraid.=唔好意思，我返緊工。
A>S It|V 's|C very quick.|S This offer|V ends|M at midnight!=好快㗎。呢個優惠今晚十二點完！
B>S It|V sounds|C good,|- but|S I|V never decide|M *on the spot*.=聽落幾好，不過我從來唔會即場決定。
A>S Everyone|V says|O that,|- and then|S they|V miss|O it!=個個都咁講，跟住就錯過咗！
B>S You|V can email|O me|O the details.|S I|V 'll *sleep on it*.=你可以電郵啲資料俾我，我諗一晚先。
A>V Can|S I|V just take|O your card number|- to hold the price?=我可唔可以攞你張卡嘅號碼，留住個價？
B>- No, thank you.|S I|V never *give that out*|- over the phone.=唔使喇，唔該。我從來唔會喺電話講卡號。
B>S I|V 'm going to|V hang up|M now.|V Have|O a good day.=我而家收線喇，祝你有愉快嘅一日。`,
        w: [['on the spot', 7, ['即場', '喺個污點', '準時'], 'I never decide', '企喺嗰點就決定：即場。'], ['sleep on it', 17, ['諗一晚先', '瞓喺上面', '即刻要'], 'email me the details', '瞓醒先答你：諗一晚。'], ['give that out', 25, ['講俾人知', '派街坊', '寫錯'], 'over the phone', 'out 係出去：講出去。卡號唔可以亂講。']],
        q: [['佢打嚟做乜？', '推銷電話計劃', '還返部電話', '訂枱', 0], ['你點樣推？', '話要諗一晚', '應承咗佢', '即刻鬧佢', 5], ['點解你唔俾卡號？', '從來唔喺電話講', '張卡過咗期', '冇帶銀包', 7]] },
      { k: 'news', t: '溫柔嘅「唔」', head: 'The Gentle No', pic: 'speech heart', b: `
S Some people|V say|O yes|M to everything.=有啲人乜都話好。
S They|V bake|O the cake,|V cover|O the shift|- and|V drive|O the neighbour|A to the airport.=整蛋糕、頂更、車鄰居去機場，樣樣佢哋做。
- Then|M one day|S they|V *snap*.=跟住有一日就爆。

S A gentle no|V has|O two halves.=溫柔嘅「唔」有兩截。
M First,|V thank|O the person.|M Then|V say|O it|M in one short line:|- "I can't this week."=先多謝對方，跟住用一句短嘅講：「我今個星期唔得。」
S You|V don't owe|O anyone|O a long story.=你唔使向人交代一大段故事。
S Three excuses|V sound|C like a lie,|- even when they are true.=三個藉口聽落就似講大話，就算係真。

M If you want to help later,|V say|N when.|M If you don't,|V *leave it out*.=想遲啲幫，就講明幾時；唔想，就唔好提。
S "Maybe next time"|V is|C a promise *in disguise*.=「下次啦」其實係扮咗樣嘅承諾。`,
        w: [['snap', 8, ['忍唔住爆發', '影快相', '瞓著咗'], 'say yes to everything|Then one day', 'snap 係「啪」一聲斷。講人，就係忍唔住爆。'], ['leave it out', 25, ['唔好提', '擺出面', '寫多啲'], "If you don't", 'out 係唔入：唔好寫入去。'], ['in disguise', 30, ['扮咗樣', '好細聲', '好貴'], 'Maybe next time', '代返入去：聽落唔似，其實係一個扮咗樣嘅承諾。']],
        q: [['篇文想你學識乜？', '有禮貌咁推人', '乜都應承', '點樣焗蛋糕', 3], ['點樣推先啱？', '多謝，再用一句講清楚', '講三個藉口', '扮聽唔到', 4], ['「下次啦」有乜問題？', '等於應承咗下次', '太長', '好冇禮貌', 8]] },
      { k: 'thread', t: '改開會時間', sub: "Thursday's meeting", heads: [['Dan Cole', 'Mon 16:20'], ['Karen Fok', 'Mon 17:05'], ['Dan Cole', 'Tue 09:02']], pic: 'calendar', b: `
- Hi Karen,=Karen：
S I|V have to *pull out of*|O Thursday's meeting.|S My son's school|V has called|O me|A in.=星期四個會我要退出，我個仔間學校叫我上去。
V Would|S Wednesday at three|V work|- for you?=星期三三點你得唔得？

- Hi Dan,=Dan：
S Wednesday afternoon|V is|C *out of the question*.|S I|V 'm training|O new staff|M all day.=星期三下晝冇可能，我成日訓練新同事。
V Could|S you|V do|O Friday,|M any time after ten?=星期五十點之後，你邊個時間得？
M If not,|S a phone call|V *would do*.=如果唔得，打電話講都得。

S Friday at eleven|V is|C perfect.|S I|V 'll book|O the small room|- and|V send|O a new invite.=星期五十一點就最好。我會訂細房，再寄新邀請。
- Thanks|- for being so flexible.=多謝你咁就得人。`,
        w: [['pull out of', 25, ['退出', '拉出嚟', '主持'], 'has called me in', 'out 係離開：退出個會。'], ['out of the question', 17, ['冇可能', '冇問題', '好多問題'], 'all day', '連問都唔使問：冇可能。'], ['would do', 8, ['都得', '會做', '做晒'], 'If not', 'do 可以係「夠用、都得」。']],
        q: [['呢三封電郵做緊乜？', '搵第二個時間開會', '取消間房', '請人食飯', 2], ['點解星期三唔得？', 'Karen 訓練新同事', 'Dan 放假', '間房滿咗', 4], ['最後幾時開會？', '星期五十一點', '星期三三點', '星期四朝早', 7]] }
    ],
    wd: [
      { n: '有禮貌咁推', w: ['turn down|V|推卻|It is hard to turn down a free meal.|免費餐好難推。', 'unable|C|冇辦法|I am unable to attend.|我冇辦法出席。', 'prior|D|之前已有嘅|I had no prior warning.|我事前冇收過通知。', 'commitment|O|承擔；承諾|Keeping a dog is a big commitment.|養狗係好大嘅承擔。', 'hesitate|V|猶豫|Do not hesitate to call me.|唔使猶豫，隨時打俾我。', 'sadly|M|好可惜|Sadly, I cannot come.|好可惜，我嚟唔到。', 'flexible|C|有彈性|My hours are flexible.|我啲工作時間好有彈性。', 'understanding|C|體諒人|My boss was very understanding.|我老細好體諒人。'] },
      { n: '改時間', w: ['bring forward|V|提早|Can we bring forward the meeting?|可唔可以提早開會？', 'push back|V|推遲|We had to push back the opening.|我哋要推遲開幕。', 'clash|V|撞時間|The two classes clash.|兩堂撞時間。', 'free up|V|騰出|I will free up an hour for you.|我會騰出一個鐘俾你。', 'fortnight|M|兩個星期|I will be back in a fortnight.|我兩個星期後返嚟。', 'the day after tomorrow|M|後日|See you the day after tomorrow.|後日見。', 'tentative|C|暫定|The date is tentative.|個日期係暫定。', 'double-booked|C|撞咗兩個約|Sorry, I am double-booked on Friday.|唔好意思，我星期五撞咗兩個約。'] },
      { n: '請柬', w: ['RSVP|V|回覆去唔去|Please RSVP by Friday.|請最遲星期五回覆去唔去。', 'dress code|O|衣著要求|Is there a dress code?|有冇衣著要求？', 'plus one|O|同伴|You may bring a plus one.|你可以帶一位同伴。', 'venue|O|場地|The venue is near the station.|個場地近車站。', 'attend|V|出席|Two hundred people will attend.|會有二百人出席。', 'refreshments|O|茶點|There will be refreshments after the talk.|講座之後有茶點。', 'formal|C|正式|It is a formal dinner.|係一個正式晚宴。', 'guest of honour|S|主禮嘉賓|The guest of honour arrived late.|主禮嘉賓遲到。'] },
      { n: '推銷', w: ['salesperson|S|推銷員|The salesperson would not stop.|個推銷員講唔停。', 'pushy|C|硬銷；好煩|I do not like pushy shops.|我唔鍾意硬銷嘅舖頭。', 'free trial|O|免費試用|The free trial lasts a week.|免費試用一星期。', 'commit|V|落實；決定|I am not ready to commit.|我未準備好落實。', 'bargain|O|抵買嘢|This coat was a bargain.|件褸好抵買。', 'persuade|V|說服|He tried to persuade me.|佢想說服我。', 'no strings attached|C|冇附帶條件|It is free, with no strings attached.|免費，冇附帶條件。', 'limited|C|有限|Seats are limited.|座位有限。'] }
    ],
    fx: { t: '改期嘅細字', to: 'Dan', tip: ['約時間嘅細字', '星期幾用 on、幾點用 at、「最遲」用 by。仲有幾個動詞，後面唔使加細字。'], s: [
      ["Sorry, I'm not free {in Friday|on Friday|at Friday|for Friday}.", '唔好意思，我星期五唔得閒。', '星期幾、邊一日：on。'],
      ["I'm not {convenient|available|convenience|availability} tomorrow.", '我聽日唔方便。', '講人「唔方便」唔用 convenient，用 available。'],
      ["Let's {discuss about|discuss|discussing|discuss for} it next week.", '我哋下星期再傾。', 'discuss ＝傾……，後面唔使 about。'],
      ['I {will can|will be able to|can will|will able to} join you in June.', '我六月可以同你哋一齊。', 'will 後面唔可以跟 can，用 be able to。'],
      ['Please {reply me|reply to me|reply with me|replying me} before noon.', '請中午前覆我。', '覆人：reply to。'],
      ['We must decide {until|by|in|during} next Monday, or we lose the room.', '我哋最遲下星期一要決定，唔係就冇咗間房。', '「最遲」：by。until 係「一直到」。']] },
    ml: { t: '舊同學搵你投資', k: 'im', from: 'Gary', on: 'online', vo: 'm', tip: ['推得清楚', '讚一句，講清楚唔得，再開第二條路。千祈唔好用「下次啦」，佢會當你應承咗。'], b: `
A>Long time no see! How have you been?=好耐冇見！近況點呀？
A>I'm starting a small business, and I'd love to tell you about it over coffee.=我開緊盤細生意，好想約你飲咖啡講吓。
A>You only need to put in five thousand dollars, and you'll double it in a year!=你只需要放五千蚊，一年就翻一番！
A>Are you free on Sunday?=你星期日得唔得閒？`,
      p: [
        ['好開心收到佢訊息', ["It's good to hear from you!", '好開心收到你訊息！'], ["It's good to hear you!", 'hear you ＝聽到你把聲；收到消息係 hear from you。'], ['Who is this?', '好冇禮貌：「你邊個？」']],
        ['恭喜佢開生意', ['Congratulations on the new business.', '恭喜你開新生意。'], ['Congratulation for new business.', '恭喜要有 s，跟住用 on。'], ['Good luck finding a new job.', '佢開生意，唔係搵工。']],
        ['清楚話唔投資', ["Thanks for thinking of me, but investing isn't for me.", '多謝你諗起我，不過投資唔啱我。'], ['Maybe next time.', '聽落好似下次會投資，佢會再搵你。'], ["Thanks for thinking of me. I'd love to invest.", '即係應承咗！']],
        ['但仍然想見佢', ["I'd still love to catch up, just as friends.", '我仍然想敘吓舊，純粹做朋友。'], ["I'd still love to catch you, just as friends.", 'catch you ＝捉住你；敘舊係 catch up。'], ['Please never call me again.', '即係絕交。']],
        ['提議星期日行吓', ['How about a walk on Sunday morning?', '星期日朝早去行吓好唔好？'], ['How about walk on Sunday morning?', 'How about 後面放名詞：a walk。'], ['How about coffee to talk about money?', '又返去傾錢。']]],
      end: "Fair enough! A walk sounds great. Ten o'clock?=明白！行吓都好。十點？" },
    pn: { t: '改睇牙時間', to: 'Moss Dental', k: 'mail', hd: '你星期二三點約咗睇牙，但公司突然要開會。', l: [
      ['b', '我星期二三點有個預約。', 'I|have|an appointment|on Tuesday at three.'],
      ['s', '好可惜，我嚟唔到。', "{Sadly}, I can't make it."],
      ['b', '公司突然有啲事。', 'Something|has come up|at work.'],
      ['s', '星期四有冇位？', 'Do you have any {space} on Thursday?'],
      ['b', '四點之後幾時都得。', 'Any time|after four|is fine|for me.'],
      ['s', '唔好意思，麻煩到你。', 'Sorry for the {trouble}.']] }
  });

  /* ═════ 第 46 站 投訴 ═════ */
  S(46, {
    st: { n: '投訴', can: '貨唔啱、住得唔好、件嘢唔見咗，用英文講得清楚，攞得返應得嘅嘢。', st: [50], art: 's46',
      more: ['正式信愛用嘅大字點估', '投訴要講齊邊三樣', '自己寫一封退款電郵'] },
    tr: { n: '正式講法', idea: '正式信愛用大字：purchase 其實係 buy，assist 其實係 help。唔識大字，就估呢度平時會講邊個字，多數啱。',
      ex: ['We will *commence* work at 9 a.m. and finish by noon.', '後面有 finish（完成），前面就係「開始」：平時講 start。', 'finish by noon'],
      l: [
        { n: '大字動詞', s: [
          ['You may *purchase* tickets at the front desk.', '你可以喺前台買飛。', ['買', '掉', '撕'], 'tickets at the front desk', 'purchase ＝ buy：買。'],
          ['Our staff will *assist* you with your bags.', '我哋職員會幫你拎行李。', ['幫', '搜', '賣'], 'with your bags', 'assist ＝ help：幫。'],
          ['Please *retain* your receipt. You will need it for a refund.', '請保留收據，退款要用。', ['保留', '掉咗', '簽名'], 'You will need it', 'retain ＝ keep：保留。'],
          ['We will *terminate* your contract if you do not pay.', '如果你唔俾錢，我哋會終止合約。', ['終止', '寄出', '更新'], 'if you do not pay', 'terminate ＝ end：終止。'],
          ['Keep the taxi receipt, and we will *reimburse* you.', '留低的士收據，我哋會還返錢俾你。', ['還返錢俾', '載', '罰'], 'Keep the taxi receipt', 'reimburse ＝ pay back：還返錢。'],
          ['Please *notify* us by email if your address changes.', '如果地址有改，請電郵通知我哋。', ['通知', '探', '投訴'], 'by email', 'notify ＝ tell：通知。']] },
        { n: '其他大字', s: [
          ['Do you have *sufficient* time to finish, or do you need more?', '你夠唔夠時間做完？定係要多啲？', ['足夠', '好短', '寶貴'], 'or do you need more', 'sufficient ＝ enough：足夠。'],
          ['*Prior to* boarding, please show your passport.', '上機之前，請出示護照。', ['……之前', '……之後', '……期間'], 'show your passport', 'prior to ＝ before：之前。'],
          ['The shop is open daily, *with the exception of* Mondays.', '間舖日日開，除咗星期一。', ['除咗', '包括', '特別係'], 'open daily', 'with the exception of ＝ except：除咗。'],
          ['Please give the address of your *residence*, not your office.', '請寫你住址，唔係公司地址。', ['住嘅地方', '公司', '學校'], 'not your office', 'residence ＝ home：住嘅地方。'],
          ['We have had *numerous* calls: over two hundred today.', '我哋收到好多電話，今日超過二百個。', ['好多', '好少', '好長'], 'over two hundred', 'numerous ＝ many：好多。'],
          ['The manager is *currently* on another call. Please wait.', '經理而家聽緊另一個電話，請等等。', ['而家', '琴日', '從來'], 'Please wait', 'currently ＝ now：而家。']] }] },
    tx: [
      { k: 'help', t: '水煲漏水', from: 'HomeNest', who: ['Jo'], cells: ['Order 70418', 'Glass kettle'], pic: 'cup drop', vo: 'gm', b: `
A>- Hi, I'm Jo.|M How|V can|S I|V help|M today?=你好，我係 Jo，今日有咩幫到你？
B>S I|V bought|O a kettle|M last week,|- and|S it|V leaks|M all over the table.=我上星期買咗個水煲，漏到成張枱都係水。
A>- Oh no.|M Where|V is|S the water|V coming from?=哎呀。啲水由邊度出？
B>S There|V 's|O a *hairline* crack|A near the *handle*.=手柄旁邊有條好幼嘅裂痕。
A>V Could|S you|V send|O me|O a photo of it?=可唔可以影張相俾我睇？
B>- Here you are.|S I|V still have|O the receipt|M too.=喺度。我仲有張收據。
A>- Thank you.|S That|V 's clearly|C our *fault*.|V Would|S you|V like|O a new one or your money back?=多謝。明顯係我哋嘅錯。你想要個新嘅，定係退錢？
B>S I|V 'd rather|V have|O my money|A back,|- please.=我寧願退錢，唔該。
A>- Done.|S You|V 'll see|O it|A in your account|M within five days,|- and|S there|V 's|O no need to send the kettle back.=搞掂。五日內會過返你戶口，個水煲唔使寄返嚟。`,
        w: [['hairline', 28, ['好幼', '好長', '好深色'], 'crack', 'hair 頭髮，line 線：幼到好似條頭髮。'], ['handle', 8, ['手柄', '處理', '杯蓋'], 'near the', 'handle 做動詞係處理。水煲上面嘅，就係手柄。'], ['fault', 30, ['錯', '功勞', '主意'], 'your money back', '代返入去：肯退錢，即係認錯。']],
        q: [['你搵客服做乜？', '個水煲漏水', '個水煲太細', '買多個水煲', 1], ['Jo 叫你俾乜佢睇？', '一張相', '張信用卡', '個盒', 4], ['你揀咗乜？', '退錢', '換個新嘅', '攞去整', 7]] },
      { k: 'letter', t: '投訴酒店', from: 'FLAT 6, OAK STREET', sub: 'Complaint about Room 218', pic: 'bed', b: `
- Dear Manager,=經理：
S I|V am writing|- about my stay at the Grand Pier Hotel|M on 3 and 4 May.=我寫信係想講五月三號、四號喺 Grand Pier 酒店住宿嘅事。
S We|V had booked|O a quiet room|D with a sea view.=我哋訂咗一間靜嘅海景房。
- Instead,|S we|V were put|A in Room 218,|D which *faces* the car park.=點知俾我哋 218 號房，對住停車場。
S Lorries|V came and went|M from five in the morning,|- and|S we|V *hardly* slept.=朝早五點起就有貨車出出入入，我哋差唔多冇瞓過。
S The shower|V was|C cold|M both days.|M When I told the front desk,|S nobody|V came.=兩日沖涼都係凍水。我同前台講，冇人嚟。

S I|V would like|O half of the room price|C returned.=我想退返一半房租。
S I|V have stayed|- with you|M many times,|- and|S this|V was|C *out of character*.=我住過你哋酒店好多次，今次真係唔似你哋平時。
S I|V look forward to|O your reply|M within two weeks.=希望你兩星期內覆我。
- Yours sincerely,|- Karen Fok=Karen Fok 敬上`,
        w: [['faces', 35, ['對住', '塊面', '遮住'], 'the car park', 'face 係塊面，郁起身就係面向住。'], ['hardly', 27, ['差唔多冇', '好努力咁', '好早'], 'from five in the morning', 'hardly 帶住「唔」嘅意思：差唔多冇瞓。'], ['out of character', 17, ['唔似平時', '冇字母', '好有性格'], 'stayed with you many times', '走出咗平時嘅性格：唔似平時。']],
        q: [['封信想做乜？', '投訴間房，攞返錢', '訂房', '多謝間酒店', 6], ['佢間房對住乜？', '停車場', '海', '花園', 3], ['佢想攞返幾多？', '一半房租', '全部', '免費早餐', 6]] },
      { k: 'mail', t: '酒店覆你', from: 'Grand Pier Hotel', sub: 'Re: Complaint about Room 218', b: `
- Dear Ms Fok,=Fok 女士：
- Thank you|- for your letter.|S I|V am|C truly sorry|- about your stay.=多謝你封信。你今次住得唔好，我真心抱歉。
S I|V have *looked into*|O what happened.=我已經查過發生咩事。
S Our booking system|V failed|M that week,|- and|S the night team|V was|C *short of* two people.=嗰個星期訂房系統壞咗，夜更又少咗兩個人。
S That|V explains|O it,|- but|S it|V does not *excuse*|O it.=呢啲解釋到原因，但唔代表冇事。

S We|V have returned|O the full price of one night|A to your card.=我哋已經將一晚全數退返去你張卡。
S I|V would also like to|V offer|O you|O a free night|A in a room with a sea view.=我亦想送你一晚海景房。
- Please|V ask for|O me|- by name|M when you call.=打嚟嗰陣，請指名搵我。
- Yours sincerely,|- Rita Holt, Manager=經理 Rita Holt 敬上`,
        w: [['looked into', 25, ['調查過', '望入去', '忘記咗'], 'what happened', 'into 係入去：望到入去睇清楚。'], ['short of', 7, ['爭、唔夠', '矮過', '多咗'], 'failed that week|two people', 'short 係短：人手短缺。'], ['excuse', 4, ['當冇事', '講清楚', '多謝'], 'explains it, but', 'but 轉彎：解釋到，但唔可以就咁算。']],
        q: [['酒店點樣回應？', '道歉，退錢，再送一晚', '話唔關佢事', '叫佢再寫過', 5], ['點解會出錯？', '系統壞，人手又唔夠', '客人太多', '職員唔識英文', 3], ['酒店仲送乜？', '一晚海景房', '一餐飯', '一張禮券', 6]] },
      { k: 'step', t: '投訴五步', from: 'CONSUMER DESK', head: 'Complain and Get an Answer', cells: [['TIME', '20 MIN'], ['COST', 'FREE']], pic: 'pen speech', b: `
S Angry letters|V feel|C good,|- but|S calm ones|V get|O answers.=嬲爆嘅信寫得爽，但冷靜嘅信先有人覆。

V Write down|O the facts|M first:|- date, place, order number, names.=先寫低事實：日期、地點、單號、人名。
V Say|N what you want|M in one line.|S "I want my money back"|V *beats*|O "this is a disgrace".=用一句講你想要乜。「我要退錢」好過「真係離譜」。
V Attach|O copies,|- and|V keep|O the *originals*|C safe.=附上副本，正本自己收好。
V Give|O a date.|S "Please reply by 20 June"|V is|C hard to ignore.=俾個日期。「請最遲六月二十號覆」就好難扮睇唔到。
M If nothing happens,|V go|A one step higher,|- and|V send|O the same letter|M again.=冇反應，就搵高一級，寄多次同一封信。

V Stay|C polite.|S The person reading it|V is *rarely*|C the one who broke your toaster.=保持禮貌。睇信嗰個，好少係整壞你多士爐嗰個。`,
        w: [['beats', 8, ['好過', '打', '似'], 'in one line', 'beat 可以係打贏：呢句好過嗰句。'], ['originals', 15, ['正本', '影印本', '信封'], 'Attach copies', 'copies 係副本，自己收好嗰份就係正本。'], ['rarely', 27, ['好少', '成日', '一定'], 'Stay polite', 'rarely 帶住「唔」嘅意思：好少係佢，所以唔好鬧佢。']],
        q: [['篇文教你乜？', '點樣投訴先有人理', '點樣整多士爐', '點樣寫請柬', 0], ['邊樣要自己收好？', '正本', '副本', '封信', 3], ['冇人覆點算？', '搵高一級，再寄一次', '上網鬧佢', '算數', 5]] },
      { k: 'help', t: '件貨去咗邊', from: 'SwiftBox', who: ['Hank'], cells: ['Parcel 5581', 'Two lamps'], pic: 'box question', vo: 'mf', b: `
B>- Hello.|S My parcel|V says|N "delivered",|- but|S nothing|V has arrived.=你好，我個包裹寫住「已送達」，但我乜都冇收到。
A>- Sorry about that.|V Let|O me|V *pull up*|O your order.=對唔住，等我叫返你張單出嚟睇。
A>S It|V was left|- with a neighbour|A at number 15|M at 2:10.=兩點十分放咗喺十五號鄰居度。
B>S I|V 've just asked|O him.|S He|V hasn't seen|O it.=我啱啱問過佢，佢冇見過。
B>- And|S the photo on your site|V shows|O a red door.|S Ours|V is|C green.=你哋網站張相影住紅色門，我哋道門係綠色。
A>- Ah.|S The driver|V must have *mixed up*|O the two streets.=啊，個司機一定係撈亂咗兩條街。
A>S I|V 'll send|O him|A back|M this afternoon.|M If he can't find it,|S we|V 'll replace|O both lamps|M *free of charge*.=我今個下晝叫佢返去。搵唔到就免費補返兩盞燈俾你。
B>- Thank you.|V Could|S you|V confirm|O that|M by email?=多謝。可唔可以電郵確認？
A>- Of course.|S It|V 's|C on its way.=當然，寄緊俾你。`,
        w: [['pull up', 25, ['叫出嚟睇', '拉高條褲', '取消'], 'your order', 'up 係上嚟：將張單叫上個芒度。'], ['mixed up', 25, ['撈亂咗', '攪勻咗', '封咗'], 'the two streets', '兩條街調轉咗：撈亂。'], ['free of charge', 7, ['免費', '冇電', '冇人負責'], "If he can't find it", 'free of ＝冇，charge ＝收費：免費。']],
        q: [['出咗咩問題？', '寫住送到，但冇收到', '盞燈壞咗', '收多咗錢', 0], ['點知送錯咗？', '相入面道門唔同色', '司機自己講', '鄰居收咗', 4], ['搵唔到會點？', '免費補返', '退一半錢', '冇得賠', 6]] }
    ],
    wd: [
      { n: '壞咗', w: ['faulty|C|有毛病|The plug is faulty.|個插頭有毛病。', 'crack|O|裂痕|There is a crack in the glass.|塊玻璃有條裂痕。', 'scratched|C|刮花咗|The table is badly scratched.|張枱刮花得好犀利。', 'stain|O|污漬|There is a stain on my shirt.|我件恤衫有污漬。', 'mouldy|C|發咗霉|The bread is mouldy.|啲麵包發咗霉。', 'fall apart|V|散開晒|Cheap shoes fall apart fast.|平鞋好快散開晒。', 'loose|C|鬆|This button is loose.|粒鈕鬆咗。', 'leak|V|漏|Old pipes often leak.|舊水管成日漏。'] },
      { n: '我要求', w: ['refund|O|退款|I would like a full refund.|我想全數退款。', 'exchange|V|換貨|Can I exchange it for a bigger size?|可唔可以換大一個碼？', 'compensation|O|賠償|They offered compensation.|佢哋提出賠償。', 'in writing|M|用書面|Please confirm it in writing.|請用書面確認。', 'warranty|O|保養期|The warranty lasts two years.|保養期兩年。', 'proof of purchase|O|購買證明|Bring your proof of purchase.|帶埋購買證明。', 'resolve|V|解決|We want to resolve this quickly.|我哋想快啲解決。', 'apology|O|道歉|I am still waiting for an apology.|我仲等緊一個道歉。'] },
      { n: '投訴信', w: ['disappointed|C|失望|I was disappointed with the food.|啲食物令我失望。', 'unacceptable|C|接受唔到|This delay is unacceptable.|咁樣延誤接受唔到。', 'incident|O|事件|The incident happened on Monday.|件事喺星期一發生。', 'regarding|M|關於|I am writing regarding my bill.|我寫信係關於我張單。', 'enclosed|C|隨信附上|A copy is enclosed.|隨信附上副本。', 'furious|C|好嬲|She was furious with the airline.|佢對間航空公司好嬲。', 'rude|C|冇禮貌|The driver was rude to my mother.|個司機對我阿媽冇禮貌。', 'ruin|V|搞喎|Rain can ruin a picnic.|落雨會搞喎野餐。'] },
      { n: '客服', w: ['representative|S|公司代表|A representative will call you.|會有公司代表打俾你。', 'reference number|O|參考編號|Please keep your reference number.|請留低參考編號。', 'transfer|V|轉駁|I will transfer you to the manager.|我幫你轉駁去經理。', 'courier|S|速遞員|The courier left a card.|速遞員留低張咭。', 'voucher|O|禮券|They sent me a voucher.|佢哋寄咗張禮券俾我。', 'satisfied|C|滿意|I am satisfied with the result.|我對結果好滿意。', 'goodwill|O|好意|It is a sign of goodwill.|呢個係好意嘅表示。', 'on behalf of|M|代表人哋|I am sorry on behalf of the team.|我代表團隊道歉。'] }
    ],
    fx: { t: '投訴唔好講錯', to: 'HomeNest', tip: ['邊個做、幾時做', '件貨係自己到，定係俾人送？邊個退錢俾邊個？講錯咗，客服會睇唔明。'], s: [
      ['The lamp {was arrived|arrived|arrive|is arrive} broken.', '盞燈寄到嗰陣已經爛咗。', 'arrive 自己做，唔使 was。'],
      ['I want {to refund|a refund|refunding|refunded}.', '我想退款。', 'to refund 係舖頭退錢俾人。你係想要 a refund。'],
      ['I {have called|called|was called|calling} you three times yesterday.', '我琴日打咗三次俾你哋。', '有 yesterday，用過去式：called。'],
      ["Nobody {didn't reply|replied|not replied|hasn't replied} to my message.", '冇人覆過我個訊息。', 'nobody 已經係「冇人」，唔使再加 not。'],
      ['The shoes are too {smaller|small|smallest|more small} for me.', '對鞋我著太細。', 'too 後面用原樣：small。'],
      ['I was very {angry to|angry about|angry of|angry on} the service.', '個服務令我好嬲。', '嬲件事：angry about。']] },
    ml: { t: '副耳機壞咗', k: 'mail', from: 'SoundHub', sub: 'Your headphones', vo: 'f', tip: ['投訴講齊三樣', '幾時喺邊買、有乜問題、想要乜。講齊晒，佢一封就搞得掂。'], b: `
Dear customer,=親愛嘅顧客：
We are sorry that your headphones stopped working.=你副耳機壞咗，我哋好抱歉。
Please tell us when and where you bought them, and what is wrong.=請話我哋知幾時喺邊度買、有乜問題。
Would you like a repair or a refund?=你想維修定係退款？
Kind regards, Tina=Tina 敬上`,
      p: [
        ['開頭，多謝佢覆', ['Dear Tina, thank you for your reply.', 'Tina：多謝你回覆。'], ['Tina, finally you reply!', '聽落好嬲，第一句唔好咁。'], ['Dear Tina, thank you for reply.', 'for 後面要名詞：your reply。']],
        ['三月二號喺網站買', ['I bought them from your website on 2 March.', '我三月二號喺你哋網站買。'], ['I have bought them from your website on 2 March.', '有清楚日子，用過去式：bought。'], ['I will buy them from your website on 2 March.', 'will buy ＝將來先買。']],
        ['左邊完全冇聲', ['The left side has no sound at all.', '左邊完全冇聲。'], ['The left side is no sound at all.', '「冇聲」：has no sound。'], ['They are very bad.', '太籠統，佢唔知邊度壞。']],
        ['想退款', ["I'd like a refund, please.", '我想退款，唔該。'], ["I'd like a repair, please.", 'repair ＝維修，唔係退錢。'], ['Give me the money now.', '太兇，好似打劫。']],
        ['附上收據，等佢覆', ['I have attached the receipt and look forward to hearing from you.', '附上收據，等你回覆。'], ['I have attached the receipt and look forward to hear from you.', 'look forward to 後面加 ing：hearing。'], ['I have lost the receipt and look forward to hearing from you.', 'lost ＝唔見咗，唔係附上。']]],
      end: 'Thank you. Your refund will arrive within five days.=多謝，退款會喺五日內到。' },
    pn: { t: '件衫縮咗水', to: 'Pine and Co', k: 'mail', hd: '件新冷衫洗一次就縮水，你想退錢。', l: [
      ['b', '我上星期買咗件冷衫。', 'I|bought|a sweater|last week.'],
      ['s', '而家細到著唔到。', 'It is now too {small} to wear.'],
      ['b', '我好小心咁跟住標籤洗。', 'I|followed|the label|carefully.'],
      ['s', '我想全數退款，唔該。', "I'd like a full {refund}, please."],
      ['b', '附上相片同收據。', 'I|have attached|a photo|and the receipt.'],
      ['s', '請最遲星期五覆我。', 'Please {reply} by Friday.']] }
  });

  /* ═════ 第 47 站 跟進工作 ═════ */
  S(47, {
    st: { n: '跟進工作', can: '工作電郵、頻道訊息，識得跟進、交代、催人，又唔會得罪人。', st: [51], art: 's47',
      more: ['one、so、the same 代咗邊樣', '自動回覆同交更睇得明', '自己寫一封請假電郵'] },
    tr: { n: '短字代長嘢', idea: '英文唔鍾意重複，會用 one、so、the same、do 頂住前面講過嘅嘢。見到呢啲短字，就望返前一句，搵佢代咗乜。',
      ex: ['My umbrella broke. I need a new *one*.', 'one 代返前面嘅 umbrella：一把新遮。', 'My umbrella broke'],
      l: [
        { n: '代人同東西', s: [
          ['These shoes are too small. Do you have bigger *ones*?', '呢對鞋太細，有冇大啲嘅？', ['鞋', '腳', '舖頭'], 'These shoes', '望返前一句：ones 代 shoes。'],
          ['I ordered tea, and she had *the same*.', '我叫咗茶，佢都係。', ['都係茶', '都係佢', '兩杯咖啡'], 'I ordered tea', 'the same 代返前面嗰樣：茶。'],
          ['There are two rooms. *Both* face the sea.', '有兩間房，兩間都向海。', ['兩間房', '兩個海', '兩個人'], 'two rooms', 'both 代返前面兩樣嘢。'],
          ['I asked ten people, but *none* came.', '我問咗十個人，一個都冇嚟。', ['一個人都冇', '十個人', '得一個'], 'ten people, but', 'none 代 ten people：一個都冇。'],
          ['We have red and blue. *The latter* is cheaper.', '有紅色同藍色，後者平啲。', ['藍色嗰個', '紅色嗰個', '兩個都'], 'red and blue', 'the latter ＝後面講嗰個：blue。'],
          ['My car is old, but *hers* is new.', '我架車舊，但佢架新。', ['佢架車', '佢自己', '佢屋企'], 'My car', 'hers 代 her car。']] },
        { n: '代一件事', s: [
          ['Please sign the form. If you have already *done so*, ignore this email.', '請簽份表格。簽咗就唔使理呢封電郵。', ['簽咗名', '睇咗電郵', '寄咗錢'], 'sign the form', 'done so 代返前面個動作：簽名。'],
          ['Will it rain tonight? I think *so*.', '今晚會唔會落雨？我諗會。', ['會落雨', '唔會落雨', '好凍'], 'Will it rain tonight', 'so 代返前面成句：會落雨。'],
          ["I don't smoke, and my wife *doesn't either*.", '我唔食煙，我老婆都唔食。', ['都唔食煙', '會食煙', '唔喺度'], "I don't smoke", 'either 跟喺「唔」後面：佢都唔。'],
          ["He said he would call, but he *didn't*.", '佢話會打嚟，但冇打。', ['冇打電話', '冇講嘢', '冇返工'], 'he would call', "didn't 代返前面：冇 call。"],
          ['Can you send it today? *If not*, tomorrow is fine.', '今日寄唔寄到？唔得就聽日。', ['今日寄唔到', '唔想要', '今日收到'], 'send it today', 'if not 代返前面：如果今日寄唔到。'],
          ['She can swim, and *so can* her brother.', '佢識游水，佢細佬都識。', ['都識游水', '都唔識游', '會救人'], 'She can swim', 'so can 代返前面：都識。']] }] },
    tx: [
      { k: 'team', t: '工作頻道', from: 'spring-fair', who: ['Mei', 'Dan', 'Lena'], heads: ['09:02', '09:11'], vo: 'fmg', b: `
A>- Morning, all!|S The posters|V are|A back from the printer,|- and|S they|V look|C great.=早晨！海報印好返嚟，好靚。
A>V Can|S someone|V put|O them|A up|M by lunch?=有冇人可以食晏前貼晒？
B>S I|V can do|O it.|M Where|V do|S you|V want|O them?=我嚟貼。想貼邊度？

C>- The lobby and both lifts, please.|V *Skip*|O the car park:|S nobody|V reads|O anything|A there.=大堂同兩部升降機，唔該。停車場唔使，冇人會睇。
C>- Also,|S we|V are|C still one *volunteer* short|M for Saturday.=另外，星期六仲爭一個義工。
A>S My brother|V is|C free.|S I|V 'll *rope him in*.=我細佬得閒，我拉佢落水。
A>- Dan,|V shout|M if you run out of tape.=Dan，膠紙用晒就出聲。`,
        w: [['Skip', 30, ['唔使理', '跳繩', '掃乾淨'], 'nobody reads anything there', '代返入去：冇人睇，梗係唔使貼。'], ['volunteer', 13, ['義工', '電燈', '海報'], 'My brother is free', '爭緊一個人幫手：義工。'], ['rope him in', 35, ['拉佢嚟幫手', '綁住佢', '叫佢走'], 'is free', 'rope 係繩，郁起身就係用繩拉佢入嚟幫手。']],
        q: [['佢哋傾緊乜？', '準備星期六個活動', '搵新海報', '訂食晏', 4], ['邊度唔使貼海報？', '停車場', '大堂', '升降機', 3], ['星期六仲爭乜？', '一個義工', '海報', '膠紙', 4]] },
      { k: 'mail', t: '跟進報價', from: 'Karen Fok', sub: 'Your new kitchen', b: `
- Hi Martin,=Martin：
S I|V hope|N you had a good weekend.=希望你週末過得好。
S I|V 'm just following up|- on the *quote*|D I sent last Tuesday.=我想跟進上星期二寄俾你嘅報價。
S I|V know|N you're busy,|- so|- here's the short version:|- new doors, same floor, 4,200 dollars.=我知你忙，所以簡單講：換新門，地板照舊，四千二百蚊。

S The price|V is|C good|M until the 30th.|M After that,|S wood|V goes up|M by eight percent.=呢個價去到三十號。之後木材會加百分之八。
V Could|S you|V let|O me|V know,|M *either way*,|M by Thursday?=好定唔好，可唔可以最遲星期四話我知？
S A "no"|V is|C fine|M too.|S It|V just helps|O me|V plan work|- for my *crew*.=唔要都冇問題，我只係想排好啲師傅嘅工作。
- Many thanks,|- Karen=唔該晒，Karen`,
        w: [['quote', 8, ['報價', '引述', '相片'], '4,200 dollars', 'quote 可以係引述。講銀碼，就係報價。'], ['either way', 31, ['好唔好都', '兩條路', '一定'], 'A "no" is fine too', '兩邊都得：要定唔要，都話我知。'], ['crew', 5, ['班師傅', '隻貓', '個廚房'], 'plan work', '幫佢開工嗰班人：班師傅。']],
        q: [['Karen 寫嚟做乜？', '跟進報價', '約食飯', '追佢還錢', 2], ['點解要快啲決定？', '月尾之後會貴咗', '佢要放假', '木材賣晒', 4], ['如果 Martin 唔要，點做？', '都要話佢知', '唔使覆', '寄返啲門', 6]] },
      { k: 'mail', t: '自動回覆', from: 'Hana Lee', sub: 'Automatic reply: Out of office', b: `
- Hello,=你好：
- Thank you|- for your email.=多謝你嘅電郵。
S I|V am|C *on leave*|M until Monday 8 June.|S I|V will not be checking|O email|M every day.=我放假到六月八號星期一，唔會日日睇電郵。

M For anything urgent,|- please|V contact|O Ollie Tam,|D who is *standing in for* me.=急事請搵 Ollie Tam，佢暫代我。
M For bookings,|V use|O the form|A on our website.|S It|V goes|M straight|A to the team.=預訂請用網站份表格，會直接去到團隊度。
- Otherwise,|S I|V will answer|M when I am back.=其他嘅，我返嚟再覆。

S This *inbox*|V fills up|M fast,|- so|- please|V do not send|O large files.=呢個收件箱好快滿，所以請唔好寄大檔案。
- Best,|- Hana=祝好，Hana`,
        w: [['on leave', 8, ['放緊假', '離咗職', '喺樹葉上'], 'until Monday 8 June', 'leave 可以係離開。做名詞，就係假期。'], ['standing in for', 7, ['暫代', '企喺入面', '等緊'], 'please contact', '企喺佢個位：暫代佢。'], ['inbox', 2, ['收件箱', '飯盒', '郵局'], 'fills up|large files', 'in 入，box 箱：收電郵嘅箱。']],
        q: [['Hana 而家點？', '放緊假', '開緊會', '辭咗職', 2], ['有急事搵邊個？', 'Ollie', '網站', '等 Hana 返嚟', 3], ['唔好寄乜俾佢？', '大檔案', '表格', '短電郵', 6]] },
      { k: 'team', t: '酒店交更', from: 'front-desk', who: ['Theo', 'Kit'], heads: ['22:50', '22:56'], vo: 'mg', b: `
A>S I|V 'm finishing|M in ten minutes,|- so|- here's the handover.=我仲有十分鐘收工，交代一下。
A>S Room 407|V has complained|M twice|- about the noise next door.|V Keep an eye on|O it.=407 號房投訴咗兩次隔籬嘈，留意住。
A>S The *porter*|V has hurt|O his back,|- so|V don't let|O him|V carry|O any bags.=行李員整親條腰，唔好俾佢搬行李。
A>S Two guests|V are|C *yet to* arrive.|S Their flight|V landed|M late.=仲有兩位客未到，佢哋班機遲咗。

B>- Got it.|V Is|S there|O anything in the safe?=明白。夾萬有冇嘢？
A>- Yes, a watch for Mr Silva.|S He|V 'll pick it up|M at six.=有，Silva 先生隻錶，佢六點嚟攞。
A>V Get|O him|V to *sign for*|O it.=叫佢簽收。
B>- Will do.|V Go|A home|- and|V sleep!=好，你返去瞓啦！`,
        w: [['porter', 32, ['行李員', '廚師', '醫生'], 'carry any bags', '佢份工係搬行李：行李員。'], ['yet to', 27, ['仲未', '已經', '唔想'], 'landed late', 'yet to ＝到而家都未。'], ['sign for', 7, ['簽名收貨', '寫信', '示範'], 'pick it up', '攞嘢嗰陣簽個名：簽收。']],
        q: [['Theo 做緊乜？', '交更，交代啲嘢', '投訴酒店', '請假', 0], ['點解兩位客未到？', '班機遲到', '蕩失路', '取消咗', 3], ['六點要做乜？', '俾隻錶，叫佢簽收', '叫醒客人', '搬行李', 5]] },
      { k: 'mail', t: '會後跟進', from: 'Ana Reyes', sub: 'Thursday: who does what', b: `
- Hi all,=各位好：
- Thanks for a good meeting.|- Here is what we agreed.=多謝大家，個會開得好好。以下係我哋傾好嘅嘢。
S Toby|V will get|O three prices|- for the van|M by the 12th.=Toby 最遲十二號攞三個客貨車嘅價錢。
S Priya|V will *sound out*|O the school|- about using its hall.=Priya 會探吓間學校口風，睇吓借唔借到禮堂。
S I|V 'll write|O the letter to parents|- and|V *run it past*|O Martin|M before it goes out.=我會寫封家長信，寄出之前俾 Martin 過目。
S We|V are *holding off on*|O the music|M until we know the budget.=音樂暫時擱住，知道預算先決定。

- Please|V reply|M today|M if I have got anything wrong.=如果我有寫錯，請今日覆我。
S Our next meeting|V is|M on the 20th, same time, same room.=下次開會係二十號，同一時間、同一間房。
- Best,|- Ana=祝好，Ana`,
        w: [['sound out', 25, ['探口風', '大聲讀', '趕走'], 'about using its hall', '好似敲門聽吓聲：探口風。'], ['run it past', 7, ['俾佢過目', '跑過佢', '瞞住佢'], 'before it goes out', '寄出之前行過佢面前：俾佢睇吓。'], ['holding off on', 25, ['暫時唔做', '揸實', '播大聲'], 'until we know the budget', 'off 係離開：揸住先，唔郁手。']],
        q: [['呢封電郵寫乜？', '會議之後邊個做乜', '取消會議', '請人去聽音樂', 1], ['封家長信邊個寫？', 'Ana', 'Martin', 'Toby', 4], ['點解未搞音樂？', '未知預算', '冇禮堂', '冇人識', 5]] }
    ],
    wd: [
      { n: '開頭收尾', w: ['follow up|V|跟進|I will follow up next week.|我下星期會跟進。', 'heads-up|O|預先通知|Thanks for the heads-up.|多謝你預先通知。', 'as discussed|M|好似傾好咁|As discussed, the price is ten dollars.|好似傾好咁，價錢係十蚊。', 'as requested|M|按你要求|Here is the file, as requested.|按你要求，檔案喺度。', 'in the loop|C|收到最新消息|Please keep me in the loop.|有最新消息請話我知。', 'nudge|V|提吓；輕推|I will nudge him again.|我會再提吓佢。', "touch base|V|聯絡吓|Let's touch base on Monday.|我哋星期一再聯絡吓。", 'at your convenience|M|你方便嗰陣|Call me at your convenience.|你方便嗰陣打俾我。'] },
      { n: '進度', w: ['on track|C|跟得上進度|The project is on track.|個項目跟得上進度。', 'behind schedule|C|遲過進度|We are two days behind schedule.|我哋遲咗進度兩日。', 'pending|C|未搞掂|Your request is still pending.|你嘅申請仲未搞掂。', 'rough draft|O|草稿|This is only a rough draft.|呢份只係草稿。', 'revise|V|修改|Please revise page two.|請修改第二頁。', 'finalise|V|落實；定稿|We must finalise the list today.|我哋今日要落實張名單。', 'submit|V|遞交|Submit the form online.|喺網上遞交表格。', 'overdue|C|過咗期|This book is overdue.|呢本書過咗期。'] },
      { n: '交接', w: ['annual leave|O|年假|I have ten days of annual leave.|我有十日年假。', 'handover|O|交接|The handover takes an hour.|交接要一個鐘。', 'in my absence|M|我唔喺度嗰陣|Kelly is in charge in my absence.|我唔喺度嗰陣，Kelly 負責。', 'contact|V|聯絡|You can contact me by email.|你可以用電郵聯絡我。', 'delegate|V|分俾人做|Good managers delegate.|好經理識得分俾人做。', 'shift|O|更；當值|My shift ends at eleven.|我嗰更十一點完。', 'backup|O|備份；後備|Always keep a backup.|一定要留個備份。', 'step in|V|頂上；插手|Can you step in for Tom?|你可唔可以頂 Tom？'] },
      { n: '文件', w: ['attachment|O|附件|I cannot open the attachment.|我開唔到個附件。', 'spreadsheet|O|試算表|The prices are in the spreadsheet.|啲價錢喺試算表。', 'folder|O|文件夾|Put it in the blue folder.|放入藍色文件夾。', 'signature|O|簽名|We need your signature here.|呢度要你簽名。', 'proofread|V|校對|Can you proofread my letter?|可唔可以幫我校對封信？', 'highlight|V|標出|I will highlight the changes.|我會標出改咗嘅地方。', 'approval|O|批准|We are waiting for approval.|我哋等緊批准。', 'latest version|O|最新版本|Is this the latest version?|呢個係咪最新版本？'] }
    ],
    fx: { t: '電郵舊病', to: 'Karen', tip: ['唔好抄舊信', '有啲句式好多人照抄，其實文法唔啱。改啱佢，封信即刻專業咗。'], s: [
      ['Please {be noted|note|noted|noting} that the office closes at five.', '請注意，公司五點關門。', 'note 自己就係動詞：Please note。'],
      ['I {look forward to hear|look forward to hearing|am look forward to hear|look forward hearing} from you.', '等你回覆。', 'look forward to 後面加 ing：hearing。'],
      ['I will {revert you|get back to you|back to you|return you} tomorrow.', '我聽日覆你。', '「覆你」：get back to you。'],
      ['{According to me|In my opinion|According my opinion|By me}, the second plan is better.', '我認為第二個方案好啲。', 'according to 係引述人哋；講自己用 In my opinion。'],
      ['The report {is finish|is finished|finish|is finishing}. Please check it.', '份報告做好咗，請你睇吓。', '「做好咗」：is finished，要有 ed。'],
      ['We need {more informations|more information|more an information|much informations} about the price.', '我哋需要多啲價錢嘅資料。', 'information 數唔到，唔加 s。']] },
    ml: { t: '老細問進度', k: 'mail', from: 'Joyce Cheung', sub: 'Opening day', vo: 'f', tip: ['報進度三格', '做完咗乜、等緊乜、要佢幫乜。三格講晒，老細唔使再問。'], b: `
Hi,=你好：
How is the plan for the opening day going?=開幕日個計劃進度點？
I have to tell the director this afternoon.=我今個下晝要同董事交代。
Is there anything you need from me?=你有冇嘢需要我幫手？
Thanks, Joyce=唔該，Joyce`,
      p: [
        ['大致順利', ['Hi Joyce, everything is on track.', 'Joyce，一切順利。'], ['Hi Joyce, everything is on the truck.', 'truck ＝貨車；順利係 on track。'], ['Hi Joyce, everything is behind schedule.', '即係遲咗。']],
        ['做完咗兩樣', ['The invitations have been sent, and the food is booked.', '請柬寄咗，食物都訂咗。'], ['The invitations have sent, and the food is booked.', '請柬係「俾人寄」：have been sent。'], ['I will send the invitations and book the food.', 'will ＝未做。']],
        ['仲等緊啲花', ["We're still waiting for the flowers to be confirmed.", '我哋仲等緊確認啲花。'], ["We're still waiting the flowers to be confirmed.", '等嘢：wait for。'], ["We've got the flowers.", '即係搞掂咗，佢會報錯俾董事。']],
        ['請佢批預算', ['Could you approve the budget by Wednesday?', '可唔可以最遲星期三批咗個預算？'], ['You must approve the budget by Wednesday.', '同老細講 must 太硬。'], ['Could you approve the budget until Wednesday?', '「最遲」：by。']],
        ['幾時再報告', ["I'll send you an update on Thursday.", '我星期四再同你更新進度。'], ["I'll send you an update last Thursday.", 'last Thursday 已經過咗。'], ["I'll send you a date on Thursday.", 'date ＝日期；最新消息係 update。']]],
      end: "Great work. I'll approve the budget today.=做得好。我今日就批咗個預算。" },
    pn: { t: '請一日假', to: 'Joyce', k: 'mail', hd: '你想下星期五請一日假，寫電郵俾老細。', l: [
      ['b', '我寫信係想下星期五請一日假。', "I'm writing|to ask for|a day off|next Friday."],
      ['s', '我阿媽要做手術。', 'My mother needs an {operation}.'],
      ['b', 'Kelly 會頂我。', 'Kelly|will cover|for me.'],
      ['s', '我走之前會做完份報告。', "I'll {finish} the report before I go."],
      ['b', '有急事可以打俾我。', 'You|can call|me|if it is urgent.'],
      ['s', '得唔得，請話我知。', 'Please let me {know} if this is all right.']] }
  });

  /* ═════ 第 48 站 介紹自己 ═════ */
  S(48, {
    st: { n: '介紹自己', can: '見工、上堂、識新朋友，用英文講得出自己係邊個、做過乜、想點。', st: [52], art: 's48',
      more: ['字尾一睇就知講緊人', '個人檔案同求職信睇得明', '自己寫一段自我介紹'] },
    tr: { n: '條尾係人', idea: '字尾 er、or、ist、ian、ant，多數講緊一個人；ee 係「俾人…」嗰個。拆走條尾，睇返前面做乜，就知佢係乜人。',
      ex: ['The *trainee* is learning to drive the bus.', 'train 係訓練，ee 係俾人訓練嗰個：受訓緊嘅人。', 'learning to drive'],
      l: [
        { n: 'er、ist、ian', s: [
          ['The *florist* put ten roses in a box.', '花店店員放咗十枝玫瑰入盒。', ['賣花嘅人', '司機', '醫生'], 'ten roses', 'flor 係花，ist 係人：賣花嘅人。'],
          ['Our *electrician* fixed the lights in an hour.', '電工一個鐘就整好啲燈。', ['電工', '歌手', '律師'], 'fixed the lights', 'electric 係電，ian 係人：電工。'],
          ['The *novelist* is writing her fifth book.', '個小說家寫緊佢第五本書。', ['小說家', '畫家', '廚師'], 'writing her fifth book', 'novel 係小說，ist 係人。'],
          ['The *pharmacist* gave me some pills for my cough.', '藥劑師俾咗啲咳藥我。', ['藥劑師', '農夫', '警察'], 'pills for my cough', '俾藥嗰個人：藥劑師。'],
          ["A *vegetarian* friend is coming, so I won't cook meat.", '有個食素嘅朋友嚟，所以我唔煮肉。', ['食素嘅人', '好肥嘅人', '好窮嘅人'], "I won't cook meat", 'vegetable 係菜，ian 係人：食素。'],
          ['This class is for *beginners*. You do not need to know anything.', '呢班係俾初學者，你乜都唔識都得。', ['初學者', '老師', '小朋友'], 'You do not need to know anything', 'begin 係開始，er 係人：初學者。']] },
        { n: 'ee、ant、mate', s: [
          ['There were fifty *applicants* for one job.', '一份工有五十個人申請。', ['申請嘅人', '老細', '座位'], 'for one job', 'apply 係申請，ant 係人。'],
          ['My *flatmate* never washes the dishes.', '同我一齊住嗰個從來唔洗碗。', ['同屋住嘅人', '隻貓', '個業主'], 'washes the dishes', 'flat 係單位，mate 係夥伴：同屋住。'],
          ['The *interviewee* was so nervous that he dropped his cup.', '個見工嘅人緊張到跌咗隻杯。', ['見工嗰個', '請人嗰個', '侍應'], 'so nervous', 'ee 係俾人問嗰個：見工嗰個。'],
          ['My *accountant* does my taxes every April.', '我個會計師每年四月幫我報稅。', ['會計師', '司機', '房東'], 'does my taxes', 'account 係賬目，ant 係人。'],
          ['We have twelve *employees* and one boss.', '我哋有十二個僱員同一個老細。', ['僱員', '老細', '客人'], 'and one boss', 'employ 係請人，ee 係俾人請嗰個。'],
          ['He beat his *opponent* by three goals.', '佢贏咗對手三球。', ['對手', '隊友', '教練'], 'beat|by three goals', 'ent 都係人；俾佢贏咗：對手。']] }] },
    tx: [
      { k: 'prof', t: '護士個檔案', from: 'Hana Lee', head: 'Head nurse and night owl', stats: [['11', 'YEARS'], ['3', 'LANGUAGES'], ['2', 'CATS']], heads: ['About me', 'What I do', 'Talk to me about'], fa: 'f1', pic: 'plus heart', b: `
S I|V 've been|C a nurse|M for eleven years.|S I|V started|M at nineteen|- and|V never *looked back*.=我做咗護士十一年。十九歲入行，從來冇後悔過。
S I|V grew up|A in a fishing village,|C the youngest of six.=我喺漁村長大，六兄弟姊妹之中最細。

S I|V run|O a ward of thirty beds.=我管理一間有三十張床嘅病房。
S Most of my job|V is|C listening.|S The rest|V is|C *paperwork*.=我份工大部分係聽人講嘢，其餘就係填文件。

- Sleep, noodles and old films.=瞓覺、食麵、睇舊戲。
S I|V 'm also|C *hooked on* knitting.|S Every new baby on my ward|V gets|O a hat.=我仲織冷衫織上癮。我病房每個初生 BB 都有頂帽。`,
        w: [['looked back', 17, ['後悔', '望後面', '睇返本書'], 'for eleven years', '冇擰轉頭：冇後悔過。'], ['paperwork', 2, ['填文件', '摺紙', '報紙'], 'my job', 'paper 紙，work 工作：文書工作。'], ['hooked on', 17, ['上咗癮', '掛住', '好驚'], 'Every new baby on my ward gets a hat', '俾個鈎鈎住：上癮。']],
        q: [['呢份嘢介紹邊個？', '一個護士', '一個漁夫', '一個廚師', 0], ['佢份工多數做緊乜？', '聽人講嘢', '填文件', '瞓覺', 3], ['佢送乜俾啲初生 BB？', '一頂帽', '一碗麵', '一張床', 5]] },
      { k: 'letter', t: '求職信', from: 'TOBY MARSH', sub: 'For the post of head gardener', pic: 'leaf', b: `
- Dear Ms Holt,=Holt 女士：
S I|V am writing|- to apply for the job|D you *advertised* in Saturday's paper.=我想申請你喺星期六報紙登嘅職位。
S I|V have been growing|O things|M since I was six,|M when my grandfather gave me a *row* of beans.=我由六歲種嘢種到而家，嗰年阿爺俾咗一行豆我種。
M For the last nine years,|S I|V have looked after|O the park|A at Elm Hill.=過去九年，我打理 Elm Hill 公園。
M When I arrived,|S it|V was|C mostly *mud*.|M Last spring,|S it|V won|O a city prize.=我啱到嗰陣多數係泥，今年春天佢攞咗個全市大獎。

S I|V lead|O a team of four,|- and|S I|V am|C happy|M in any weather.=我帶住四個人，咩天氣都做得開心。
S I|V would love to|V show|O you|O some photos|M in person.=我好想親身俾啲相你睇。
- Yours sincerely,|- Toby Marsh=Toby Marsh 敬上`,
        w: [['advertised', 3, ['登咗廣告', '取消咗', '辭咗'], "in Saturday's paper|the job", '份工喺報紙度：登廣告請人。'], ['row', 8, ['一行', '划艇', '嘈交'], 'of beans', 'row 可以係划艇。講種豆，就係一行行。'], ['mud', 15, ['爛泥', '靚花', '草地'], 'won a city prize', '以前同而家相反：以前得爛泥。']],
        q: [['Toby 寫信做乜？', '申請園丁嘅工', '投訴個公園', '賣啲豆', 1], ['佢過去九年做乜？', '打理公園', '寫報紙', '影相', 3], ['個公園而家點？', '攞咗獎', '仲係得泥', '執咗', 4]] },
      { k: 'talk', t: '夜校第一堂', av: 'f2', pic: 'speech people', vo: 'gm', b: `
A>- Welcome!|V Let's go|A round the circle.|V Tell|O us|O your name and one surprising fact.=歡迎！我哋輪住嚟，講個名同一件令人意外嘅事。
B>- Um, hi.|S I|V 'm|C Martin.|S I|V drive|O a bus,|- and|S I|V 'm|C scared of buses.=呃，大家好，我係 Martin。我揸巴士，但我怕巴士。
A>- Ha!|M How|V did|S that|V *come about*?=哈！點會咁㗎？
B>S I|V fell off|O one|M when I was seven.|- So|S I|V decided|N to be the one driving.=我七歲嗰陣喺巴士跌落嚟，所以決定自己揸。
A>S I|V love|O that.|- And|S *what brings you here*?=我好鍾意呢個故事。咁你點解嚟上堂？
B>S My daughter|V married|O a man from Canada.|S I|V 'd like to|V understand|O his jokes.=我個女嫁咗個加拿大人，我想聽得明佢講笑。
A>S You|V 're|A in the right place.|S Nobody here|V will laugh|- at you.=你嚟啱地方，呢度冇人會笑你。
B>S That|V 's|C *a weight off my mind*.=咁我就放心晒。`,
        w: [['come about', 25, ['發生', '嚟到附近', '完咗'], 'How did that', '件事點樣嚟到：點樣發生。'], ['what brings you here', 17, ['你點解嚟', '邊架車載你', '買咗乜俾你'], "I'd like to understand", '佢答原因，所以係問你點解嚟。'], ['a weight off my mind', 17, ['放心晒', '減咗肥', '好重'], 'Nobody here will laugh at you', '個心冇咗嚿重嘢：放心晒。']],
        q: [['呢班人做緊乜？', '第一堂介紹自己', '等巴士', '見工', 0], ['Martin 點解揸巴士？', '細個喺巴士跌過', '人工高', '鍾意大車', 3], ['佢學英文為咗乜？', '聽得明女婿講笑', '搬去加拿大', '轉行', 5]] },
      { k: 'prof', t: '麵包店故事', from: 'Crumb', head: 'Small bakery, big oven', stats: [['1987', 'SINCE'], ['4', 'BAKERS'], ['5 AM', 'FIRST LOAF']], heads: ['Our story', 'Our bread', 'Visit us'], fa: 'f2', pic: 'home heart', b: `
S Crumb|V has been|A on Mill Road|M since 1987.=Crumb 由 1987 年起就喺 Mill Road。
S Rosa|V opened|O it|M with one oven and her mother's recipes.=Rosa 用一個焗爐同阿媽啲食譜開咗佢。
S Her son Leo|V runs|O it|M now,|- but|S she|V still tastes|O every *batch*.=而家佢個仔 Leo 打理，但每一爐佢都仲要試味。

S We|V use|O flour, water, salt and time.|S Nothing|V is *rushed*.=我哋用麵粉、水、鹽同時間，冇一樣趕住做。
S Each loaf|V rests|M for twenty hours.=每個包要靜置二十個鐘。

S We|V open|M at seven|- and|V close|M when the shelves are *bare*.=我哋七點開門，賣到個架空晒就收工。
M On Sundays,|S the last of the dough|V becomes|C pizza for the street.=逢星期日，剩低嘅麵團會整薄餅俾街坊食。`,
        w: [['batch', 5, ['一爐', '一個客', '一張枱'], 'one oven', '焗爐一次焗一批：一爐。'], ['rushed', 15, ['趕住做', '慢慢做', '落鹽'], 'rests for twenty hours', '靜置二十個鐘，同佢相反：趕。'], ['bare', 22, ['空晒', '好靚', '好高'], 'and close when', '賣晒，個架空晒，所以收工。']],
        q: [['呢份嘢介紹乜？', '一間麵包店', '一本食譜', '一條街', 0], ['而家邊個打理間舖？', 'Leo', 'Rosa', 'Rosa 阿媽', 2], ['間舖幾時收工？', '賣晒就收', '七點', '五點', 5]] },
      { k: 'mail', t: '俾寄宿家庭嘅信', from: 'Kelly Yip', sub: 'Hello from your new guest', b: `
- Dear Mr and Mrs Lind,=Lind 先生、太太：
S My name|V is|C Kelly,|- and|S I|V will be staying|- with you|M for three weeks in July.=我叫 Kelly，七月會喺你哋度住三個星期。
S I|V am|C forty-two,|S I|V work|A in a bank,|- and|S I|V have been learning|O English|M for a year.=我四十二歲，喺銀行返工，學咗英文一年。
S I|V understand|O more|M than I can say,|- so|- please|V be|C patient|- with me.=我聽得明嘅多過講得出，所以請你哋多多包涵。

S I|V get up|M early|- and|V go|A to bed|M early,|- so|S I|V will not *disturb*|O you.=我早瞓早起，唔會嘈到你哋。
S I|V eat|O everything|M except lamb.=除咗羊肉，我乜都食。
S I|V would love to|V cook|O you|O a *proper* Hong Kong dinner.=我好想煮一餐正宗香港菜俾你哋食。

V Is|S there|O anything you would like|A from Hong Kong?|S I|V have|O *room*|A in my suitcase.=你哋想唔想要啲香港嘢？我個喼仲有位。
- Warm wishes,|- Kelly=祝好，Kelly`,
        w: [['disturb', 22, ['嘈到', '睇到', '請到'], 'go to bed early', '早瞓早起，結果就唔會嘈到人。'], ['proper', 8, ['正宗', '有禮貌', '細細'], 'Hong Kong dinner', 'proper 可以係得體。講餸菜，就係正宗。'], ['room', 8, ['空位', '房間', '把鎖'], 'in my suitcase', 'room 可以係房。喼入面嘅，就係空位。']],
        q: [['Kelly 寫信做乜？', '介紹自己俾寄宿家庭', '申請銀行工', '投訴酒店', 1], ['佢唔食乜？', '羊肉', '魚', '乜都食', 5], ['佢問佢哋乜？', '想要咩香港手信', '有冇廚房', '幾點瞓', 7]] }
    ],
    wd: [
      { n: '我係邊個', w: ['originally|M|本來|I am originally from Macau.|我本身係澳門人。', 'grow up|V|長大|Children grow up so fast.|細路大得好快。', 'raise|V|養大|It is hard to raise three children.|養大三個細路好辛苦。', 'hometown|O|家鄉|My hometown is by the sea.|我家鄉喺海邊。', 'only child|C|獨生|I am an only child.|我係獨生。', 'be based in|V|長駐|I will be based in Tokyo.|我會長駐東京。', 'settle down|V|安頓落嚟|I want to settle down here.|我想喺度安頓落嚟。', 'occupation|O|職業|Write your occupation here.|喺度寫你嘅職業。'] },
      { n: '性格', w: ['outgoing|C|外向|My sister is very outgoing.|我家姐好外向。', 'hard-working|C|勤力|She is a hard-working student.|佢係個勤力學生。', 'easy-going|C|隨和|Our boss is easy-going.|我哋老細好隨和。', 'curious|C|好奇|Cats are curious.|貓好好奇。', 'organised|C|有條理|I am not very organised.|我唔係好有條理。', 'stubborn|C|硬頸|My father is old and stubborn.|我爸爸又老又硬頸。', 'sense of humour|O|幽默感|He has a great sense of humour.|佢好有幽默感。', 'reserved|C|內斂；寡言|He is reserved at first.|佢一開始好寡言。'] },
      { n: '興趣', w: ['be into|V|好鍾意|You must be into music.|你一定好鍾意音樂。', 'hiking|O|行山|We go hiking in winter.|我哋冬天去行山。', 'knitting|O|織冷衫|Knitting keeps my hands busy.|織冷衫令我對手有嘢做。', 'gardening|O|種花|Gardening is good for the mind.|種花對心靈好。', "board game|O|桌上遊戲|Let's play a board game.|我哋玩桌上遊戲啦。", 'photography|O|攝影|He teaches photography.|佢教攝影。', 'keen on|C|熱衷|I am not keen on sports.|我唔太熱衷運動。', 'spare time|O|空閒時間|What do you do in your spare time?|你得閒做乜？'] },
      { n: '經驗同目標', w: ['background|O|背景|Tell us about your background.|講吓你嘅背景。', 'qualification|O|資歷|This is a useful qualification.|呢個資歷好有用。', 'passionate|C|有熱誠|She is passionate about teaching.|佢對教書好有熱誠。', 'motivated|C|有動力|We want motivated people.|我哋想要有動力嘅人。', 'career change|O|轉行|I am thinking about a career change.|我諗緊轉行。', 'ambition|O|志向|My ambition is to open a cafe.|我嘅志向係開間咖啡店。', 'self-taught|C|自學|He is a self-taught cook.|佢煮嘢係自學。', 'part-time|C|兼職|I have a part-time job.|我有份兼職。'] }
    ],
    fx: { t: '自我介紹執錯', to: 'Class', tip: ['講自己最易錯', '做乜工、鍾意乜、住咗幾耐：呢幾句人人都要講，學啱一次就用一世。'], s: [
      ['I {am work|work|working|am worked} in a small shop.', '我喺間細舖做嘢。', 'work 自己就係動詞，唔使 am。'],
      ['My hobby {is watch|is watching|are watch|watching} old films.', '我嘅嗜好係睇舊戲。', 'is 後面個動作加 ing：watching。'],
      ['I have {two childs|two children|two child|two childrens}.', '我有兩個仔女。', 'child 多過一個：children。'],
      ['I {live|have lived|am live|living} here since 2015.', '我由 2015 年住到而家。', '有 since，用 have ＋第三個樣：have lived。'],
      ["I can't speak English very {good|well|goodly|better}.", '我英文講得唔係好好。', '形容點樣講，用 well，唔用 good。'],
      ['I am very {interesting|interested|interest|interests} in history.', '我對歷史好有興趣。', '人嘅感受用 ed：interested。interesting 係「我好有趣」。']] },
    ml: { t: '學校請廚房助手', k: 'mail', from: 'Elm Hill School', sub: 'Getting to know you', vo: 'f', tip: ['介紹自己三句', '做過乜、點解想做、有咩長處。唔使長，每樣一句就夠。'], b: `
Dear Ivy,=Ivy：
Thank you for applying to be our kitchen helper.=多謝你申請做我哋嘅廚房助手。
What have you done before, and why do you want to work with children?=你以前做過乜？點解想同細路一齊工作？
When could you start?=你幾時可以開始？
Kind regards, Rita Holt=Rita Holt 敬上`,
      p: [
        ['開頭，多謝佢', ['Dear Ms Holt, thank you for your email.', 'Holt 女士：多謝你嘅電郵。'], ["Hey Rita, what's up?", '太隨便，搵工唔好咁。'], ['Dear Ms Rita, thank you for your email.', 'Ms 後面跟姓，唔係名：Ms Holt。']],
        ['做過餐廳十二年', ['I have worked in restaurants for twelve years.', '我喺餐廳做咗十二年。'], ['I have worked in restaurants since twelve years.', '「幾耐」用 for。'], ['I have never worked in a restaurant.', 'never ＝未做過。']],
        ['點解想做', ['I have two children, and I love cooking for them.', '我有兩個仔女，好鍾意煮嘢俾佢哋食。'], ['I have two children, and I love cooking them.', '漏咗 for：變咗煮咗佢哋嚟食！'], ['I have two children, and they love pizza.', '冇講到你點解想做。']],
        ['講自己長處', ["I'm patient, and I'm always on time.", '我有耐性，亦從來唔遲到。'], ["I'm a patient, and I'm always on time.", 'a patient ＝一個病人。'], ["I'm patient, and I'm always late.", 'late ＝遲到！']],
        ['幾時可以開始', ['I could start on Monday the 3rd.', '我三號星期一可以開始。'], ['I must start on Monday the 3rd.', 'must 好似要求人；could 客氣啲。'], ['I could stop on Monday the 3rd.', 'stop ＝停，start 先係開始。']]],
      end: 'Thank you, Ivy. See you on Friday at ten!=多謝你 Ivy，星期五十點見！' },
    pn: { t: '寫幾句介紹自己', to: 'Class', k: 'note', hd: '夜校第一堂，老師叫每個人寫幾句介紹自己。', l: [
      ['b', '我本身係香港人。', 'I|am originally|from Hong Kong.'],
      ['s', '我喺條細村長大。', 'I {grew} up in a small village.'],
      ['b', '我做咗廚師十年。', 'I|have been|a cook|for ten years.'],
      ['s', '得閒嗰陣我鍾意行山。', 'In my free time, I like {hiking}.'],
      ['b', '我學英文係想同個孫傾偈。', "I'm learning|English|to talk to|my grandson."],
      ['s', '好高興認識大家！', 'Nice to {meet} you all!']] }
  });
})(window.ENG_ROUTE);
