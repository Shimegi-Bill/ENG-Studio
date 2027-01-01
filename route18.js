/* ENG Studio 第十八程教材「文法的祕密」：第 103–108 站、估字第 103–108 招、閱讀 30 篇、字庫 24 組、時間軸 6 課、一字多工 6 課、翻牌 6 課
   格式同 route.js 一樣（句型 107–112 喺 data.js）。人名、公司、地方都係虛構；真資料寫之前對過兩個來源（薩摩亞跳過一日、Ruth Belville 賣時間、福爾摩斯信件、Agatha Christie 失蹤、$35 明朝碗、Banksy 碎畫、Randy Gardner 264 小時、Otto Loewi 個夢、Ronald Wayne、三道門、Houdini 變走大象、程連蘇）
   文件多咗六款：capsl 時間囊（on 封埋日期、open 開箱日期）、clueb 證物板（每段一張紙，heads 紙嘅標題）、lotpg 拍賣目錄（no 編號、est 估價、sold 成交價、ic 圖）、
     sleepg 睡眠報告（hyp 每格瞓到幾深 0 醒 至 3 深、score、cells [項目, 數值]）、forks 利弊兩欄（sides [左欄名, 右欄名]，頭兩段擺兩欄）、playb 魔術節目海報（on 日期、acts 每段標題）
   一站一個 S(站號, {…})：st、tr、tx、wd 同之前一樣；
     tl 時間軸 { t, tip, s [[英文 *動詞*, 中文, [三幅圖], 邊幅啱（由 0 起）, 解釋]×6] }；圖：一行一個動作「名:形狀」，空格分開；d30 一點、b20-50 一條棒（去到 70 即係到而家）、r10-50 一次又一次、g50 冇發生嘅（虛線）、t50 分界線；0 至 100，70 係而家
     jb 一字多工 { t, tip, s [[英文 *字*, 中文, [啱, 錯, 錯], 換句話說（英）, 解釋]×6] }
     fl 翻牌 { t, tip, s [[英文（_ 係個窿）, 情況, [啱, 另外, 另外], [三個各自嘅意思], 解釋]×6] }：三個填落去都啱文法，意思唔同
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序；改咗英文要補錄音 */
(R => {
  R.spans = {}; R.jobs = {}; R.flips = {};
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.spans[n] = m.tl; R.jobs[n] = m.jb; R.flips[n] = m.fl; };

  /* ═════ 第 103 站 時間 ═════ */
  S(103, {
    st: { n: '時間', can: '看得懂故事裏的先後：哪件事一直在做、哪件以前常常做、哪件本來要做但沒有做成', st: [107], art: 's103',
      more: ['had been、would、was going to 畫成圖', 'would 一個字做六份工作', '換一個動詞，住了還是搬走了？'] },
    tr: { n: '動詞後面露底', idea: '不認識那個動詞，就看它後面跟着什麼。跟着 that 加一句，多數是「說」或者「想」；跟着一個人加 to，多數是「叫人做」；跟着 -ing，多數是對一件事的感覺。',
      ex: ['She *insisted* that the clock was right.', 'that 後面是一句話，所以 insisted 跟「說」有關：她堅持說鐘是準的。', 'that the clock was right'],
      l: [
        { n: '後面是 that、to 還是 -ing', s: [
          ['She *insisted* that the clock was right, and would not listen.', '她堅持說鐘是準的，不肯聽人說。', ['堅持', '忘記', '懷疑'], 'would not listen', '後面是 that 加一句：跟「說」有關。不肯聽，就是堅持。'],
          ['He *urged* me to leave before dark. "Go now!" he said.', '他催我在天黑之前離開：「快走！」', ['催促', '禁止', '感謝'], '"Go now!"', 'urged 後面是人加 to：叫人做一件事。'],
          ['I *dread* going to the dentist. I never sleep the night before.', '我很怕看牙醫，前一晚總是睡不着。', ['很怕', '很想', '習慣'], 'never sleep the night before', '後面是 -ing：對一件事的感覺。睡不着，是怕。'],
          ['They *vowed* to meet again in ten years, and they did.', '他們發誓十年後再見，後來真的見了。', ['發誓', '拒絕', '忘記'], 'and they did', '後面是 to：說將來的事。後來真的做到。'],
          ['Mum *reckons* that it will rain. Take a coat.', '媽媽估計會下雨，帶件外套吧。', ['估計', '命令', '害怕'], 'Take a coat', 'that 後面是一句話：她心裏想會下雨。'],
          ['She *begged* him to wait five more minutes. "Please, please!"', '她哀求他多等五分鐘：「求求你！」', ['哀求', '警告', '付錢給'], '"Please, please!"', '人加 to：叫人做事。說了兩次 please，是求他。']] },
        { n: '後面的小字也露底', s: [
          ['He *talked me into* buying a second watch. I only wanted one.', '他說服我買第二隻手錶，我本來只想買一隻。', ['說服我', '阻止我', '帶我走'], 'I only wanted one', 'into 是「進去」：用說話把你推進去。'],
          ['The long queue *discouraged* me from going in, so I went home.', '隊伍太長，令我不想進去，就回家了。', ['令我不想', '邀請我', '提醒我'], 'so I went home', 'from 是「離開」：令你離開那個念頭。'],
          ['He *swapped* his watch for a bicycle. Now he is late, but fast.', '他用手錶換了一輛單車。現在他遲到，但很快。', ['交換', '修理', '偷走'], 'for a bicycle', '一樣東西 for 另一樣：拿來換。'],
          ['She *confided* in me: "I have never been on time in my life."', '她悄悄告訴我心事：「我一生從未準時過。」', ['吐露心事', '大聲宣布', '生氣'], 'in me', 'in 是「裏面」：把祕密放進你這裏。'],
          ['The old man *boasted* about his watch. He showed it to everyone.', '老人炫耀他的手錶，逢人就拿出來。', ['炫耀', '投訴', '忘記'], 'showed it to everyone', 'about 後面是說的東西。逢人就給人看：是炫耀。'],
          ['He *grumbled* about the wait: too long, too cold, too slow.', '他發牢騷，說等得太久、太冷、太慢。', ['發牢騷', '道歉', '唱歌'], 'too long, too cold, too slow', 'about 後面是說的東西。句句都不滿。']] }] },
    tx: [
      { k: 'capsl', t: '二十五年後才可以開', from: 'BRACKEN PRIMARY SCHOOL', head: 'Time Capsule', on: '1 May 2025', open: '1 May 2050', b: `
- To whoever opens this box: hello!=給打開這個箱的人：你好！
S We|V *buried*|O it|A under the big tree|M on a Thursday.=我們在一個星期四，把它埋在大樹下面。
S We|V had been planning|O it|M since Christmas.=由聖誕節起，我們一直在計劃這件事。

A Inside|V are|S a phone, a bus ticket and a sandwich.=裏面有一部電話、一張巴士票和一份三明治。
S The sandwich|V was|C Tom's idea.=三明治是 Tom 的主意。
S We|V were going to put in|O a cat,|- but|S our teacher|V said|O no.=我們本來要放一隻貓，不過老師說不可以。

M When you read this,|S I|V will be|C thirty-four.=你讀到這封信的時候，我三十四歲了。
V Do|S people|V still go|A to work?|V Do|S dogs|V talk|M *yet*?=大家還要上班嗎？狗會說話了沒有？
S Our teacher|V said|N nobody would want to eat the sandwich.=老師說，沒有人會想吃那份三明治。
V Please write|- and|V tell|O me|N if she was right.=請寫信告訴我，她有沒有說對。
- Ella, age nine=Ella，九歲`,
        w: [['buried', 5, ['埋了', '買了', '忘了'], 'under the big tree', '放在樹的下面：埋在泥土裏。'], ['yet', 23, ['已經…了沒有', '但是', '從不'], 'Do dogs talk', '放在問句的最後：問事情發生了沒有。']],
        q: [['他們由什麼時候開始計劃？', '聖誕節', '五月一日', '星期四', 2], ['為什麼箱裏沒有貓？', '老師不准', '貓走了', '箱太小', 5], ['Ella 想收信的人告訴她什麼？', '三明治有沒有人想吃', '狗叫什麼名字', '樹有多高', 9]] },
      { k: 'talk', t: '每天慢十分鐘的手錶', av: 'f1', pic: 'clock gift', vo: 'fm', b: `
A>- Excuse me.|S This watch|V *loses*|O ten minutes|M a day.=請問，這隻手錶每天慢十分鐘。
B>- When|V did|S you|V buy|O it?=你什麼時候買的？
A>S I|V didn't.|S My aunt|V gave|O me|O it.=不是買的，是姨母給我的。
A>S She|V had been wearing|O it|M for fifty years.=她一直戴了五十年。
B>- And|V was|S she|M always|C late?=她是不是總是遲到？
A>M Always.|S She|V would *never* hurry.|- "Let them wait," she would say.=總是。她從來不趕時間，常常說：「讓他們等吧。」
B>S I|V can make|O it|C faster.=我可以把它調快。
A>S I|V was going to say|O yes,|- but...=我本來要說好，不過……
B>- But?=不過？
A>S Ten *extra* minutes|V sound|C lovely.=每天多十分鐘，聽來很不錯。
B>- Then|S you|V pay|O nothing.=那你不用付錢。
A>- Why?=為什麼？
B>S I|V was about to fix|O it.|S Now|S I|V won't.=我正要修理它。現在不用了。`,
        w: [['loses', 8, ['慢了', '輸了', '不見了'], 'ten minutes a day|faster', '手錶 lose 十分鐘，是走慢了，不是不見了。'], ['never', 10, ['從來不', '有時', '快要'], 'Let them wait', '她叫人等她：從來不趕。'], ['extra', 8, ['額外的', '臨時演員', '很貴的'], 'loses ten minutes', '手錶慢了，她就好像多了十分鐘。']],
        q: [['手錶本來是誰的？', '姨母', '店員', '她自己買的', 2], ['她最後決定怎樣？', '由它慢下去', '修好它', '賣掉它', 9], ['為什麼不用付錢？', '他沒有修理', '他很喜歡她', '手錶太舊', 12]] },
      { k: 'mail', t: '你那邊幾點？', from: 'Nadia Ferro', sub: 'Our call this morning', pic: 'globe moon', b: `
- Dear Marcus,=Marcus：
S I|V waited|M for you|M from nine to ten.=我由九點等你到十點。
S I|V had been practising|O my *talk*|M all night.=我整晚都在練習要說的話。
S You|V were supposed to call|M at nine.=你本來應該九點打來。
M At six in the evening,|S the phone|V rang.|S It|V was|C you.=傍晚六點，電話響了，是你。
S You|V said|O "Good morning!"=你說：「早安！」

S I|V was about to sit down|- to dinner.=我那時正要坐下吃晚飯。
S I|V think|N we both forgot something.=我想我們都忘了一件事。
M When it is nine in the morning for you,|S it|V is|C evening|- for me.=你那邊早上九點，我這邊已經是傍晚。
S The world|V is|C round.|S It|V has been|C round|M for some time.=地球是圓的，而且圓了好一段時間。

V Could|S we|V try|M again|M tomorrow?=明天再試一次好嗎？
V Please write|O the time|- and|O the city:|- "nine, *your* time".=請寫上時間和城市：「你那邊九點」。
- Good night, or good morning,=晚安，或者早安，
- Nadia=Nadia`,
        w: [['talk', 8, ['演說', '聊天', '電話'], 'practising|all night', '要練習整晚的，不是閒聊，是一段演說。'], ['your', 9, ['你那邊的', '我那邊的', '他們的'], 'the time and the city', '兩個城市，兩個時間：要寫清楚是誰的九點。']],
        q: [['Nadia 由幾點等到幾點？', '九點到十點', '六點到九點', '整晚', 1], ['電話響的時候，她正要做什麼？', '吃晚飯', '睡覺', '上班', 6], ['為什麼會弄錯？', '兩個城市時間不同', '手錶慢了', 'Marcus 睡過頭', 8]] },
      { k: 'news', t: '沒有來過的星期五', head: 'The Friday That Never Came', pic: 'samoad', b: `
M On 29 December 2011,|S the people of Samoa|V went|A to bed.=2011 年 12 月 29 日，薩摩亞的人上牀睡覺。
S It|V was|C Thursday.=那天是星期四。
M When they woke up,|S it|V was|C Saturday.=他們醒來，已經是星期六。

S Nobody|V had slept|M too long.=沒有人睡過頭。
S The country|V had moved|O a line|- on the map.=是這個國家搬動了地圖上的一條線。
S The *date line*|V runs|A through the Pacific.|A On one side|S it|V is|C today;|A on the other,|C yesterday.=國際換日線穿過太平洋。一邊是今天，另一邊是昨天。

M For 119 years|S Samoa|V had been sitting|A on the American side.=一百一十九年來，薩摩亞一直在美國那一邊。
- But|S it|V was doing|O more and more business|- with Australia and New Zealand.=但它跟澳洲、紐西蘭的生意越來越多。
M When it was Friday in Samoa,|S it|V was|M already|C Saturday|A there,|- and|S the offices|V were|C closed.=薩摩亞還是星期五，那邊已經是星期六，辦公室都關了門。

- So|S the whole country|V *skipped*|O a day.=於是全國跳過了一天。
S Anyone born on 30 December|V had|O no birthday|M that year.=凡是 12 月 30 日出生的人，那年沒有生日。`,
        w: [['date line', 5, ['換日線', '約會', '電話線'], 'On one side it is today', '後面就是解釋：線的一邊今天，另一邊昨天。'], ['skipped', 23, ['跳過', '慶祝', '延長'], 'Thursday|Saturday', '星期四之後就是星期六：跳過了星期五。']],
        q: [['他們醒來是星期幾？', '星期六', '星期五', '星期四', 2], ['薩摩亞為什麼要這樣做？', '方便跟澳洲、紐西蘭做生意', '大家想多睡一天', '地圖畫錯了', 7], ['誰那年沒有生日？', '12 月 30 日出生的人', '全國的人', '12 月 29 日出生的人', 10]] },
      { k: 'feat', t: '過關：賣時間的女人', from: 'ODD JOBS', head: 'The Woman Who Sold Time', sub: 'She had no shop. She carried the time in her bag.', by: 'Owen Hale', pic: 'belville', pull: 'Good morning, Arnold.', b: `
M A hundred years ago,|S a good clock|V was|C still a *bad* clock.=一百年前，好的鐘其實也不準。
S It|V would lose|O a minute here|- and|V gain|O a minute there.=它會這裏慢一分鐘，那裏快一分鐘。
- So|- in London|S some people|V bought|O the right time.|S They|V bought|O it|- from Ruth Belville.=所以倫敦有些人會買準確的時間。他們向 Ruth Belville 買。

S Her father|V had started|O the business|M in 1836.=1836 年，她父親開始這門生意。
S He|V worked|A at Greenwich, where the country's time was kept.=他在格林威治工作，全國的時間就在那裏。
S He|V would set|O his watch|M each morning|- and|V *carry*|O it|A across the city.=他每天早上校準手錶，然後帶着它走遍全城。
S About two hundred customers|V were waiting|- for him.=大約有二百個客人等着他。

M After he died,|S his wife|V did|O the same.|M After her|V came|S Ruth.=他死後，妻子接着做；妻子之後，就是 Ruth。
S She|V took|O the same old watch.|S It|V had|O a name: Arnold.=她用的是同一隻舊手錶，它有名字：Arnold。
S It|V had been made|- for a duke,|- but|S he|V *refused*|O it.|S He|V said|N it looked like a bedpan.=它本來是為一位公爵造的，但他不肯要，說它像個便盆。

M In 1908|S a man who sold time by telegraph|V laughed|- at her|A in a speech.=1908 年，一個用電報賣時間的男人在演說中嘲笑她。
S Her way|V was|C old, he said.|S The newspapers|V printed|O it.=他說她的方法過時了。報紙把它登了出來。
M Soon|S everybody|V had heard|- of Ruth Belville,|- and|S she|V had|O more customers|- than before.=很快人人都聽過 Ruth Belville，她的客人比以前更多。

S She|V was going to *retire*,|M and then there was another year, and another.=她打算退休，然後又一年，再一年。
S She|V stopped|M in 1940.|S She|V was|C eighty-six.=1940 年她才停下，那時八十六歲。
S Her family|V had been selling|O time|M for more than a hundred years,|- one look at a time.=她一家人賣時間，賣了一百多年，每次給你看一眼。`,
        w: [['bad', 8, ['不準的', '邪惡的', '便宜的'], 'lose a minute|gain a minute', '鐘忽快忽慢：這裏的 bad 是不準。'], ['carry', 5, ['帶着', '照顧', '寄出'], 'across the city', '由一處走到另一處，手錶在身上。'], ['refused', 22, ['不肯要', '很喜歡', '修理'], 'looked like a bedpan', '像便盆，所以他不要。'], ['retire', 23, ['退休', '再試', '疲倦'], 'another year|She stopped', '後面說她又做了一年，最後才停：本來想停。']],
        q: [['她賣的是什麼？', '看一眼準確的時間', '手錶', '鐘的零件', 2], ['公爵為什麼不要那隻手錶？', '說它像便盆', '太貴', '不準', 9], ['那個男人嘲笑她之後，結果怎樣？', '她客人更多了', '她立刻退休', '報紙道歉', 12]] }
    ],
    wd: [
      { n: '一段時間', w: ['era|O|時代|It was the era of steam.|那是蒸汽的時代。', 'duration|O|持續時間|The duration is two hours.|時間是兩小時。', 'timeline|O|時間線；時間表|Draw a timeline of your life.|畫一條你一生的時間線。', 'reign|O|在位時期|The bridge was built in her reign.|這座橋在她在位的時候建成。', 'succession|O|接連；繼承|He broke three cups in succession.|他接連打破三隻杯。', 'civilization|O|文明|Hot water is civilization.|有熱水，才算文明。', 'census|O|人口普查|The cat is not in the census.|那隻貓不算在人口普查裏。', 'semester|O|學期|One semester feels like a year.|一個學期好像一年那麼長。'] },
      { n: '什麼時候', w: ['nowadays|M|現今|Nowadays everyone has a clock.|現在人人都有時鐘。', 'afterwards|M|之後|We ate, and slept afterwards.|我們吃飽，之後就睡。', 'someday|M|將來有一天|Someday I will be on time.|總有一天我會準時。', 'meantime|M|在這期間|In the meantime, have some tea.|這段時間，先喝點茶。', 'occasionally|M|偶然|He is occasionally right.|他偶然也會說對。', 'simultaneously|M|同時|They both spoke simultaneously.|他們兩個同時說話。', 'precisely|M|準確地；正好|The bell rings at precisely noon.|鐘在正午準時響。', 'continuously|M|不停地|It rained continuously for a week.|雨不停下了一星期。'] },
      { n: '哪一種', w: ['ongoing|C|仍在進行的|The repair is ongoing.|維修仍在進行。', 'upcoming|C|快要來的|I read about the upcoming show.|我讀到快要上演的節目。', 'consecutive|C|連續的|He was late for nine consecutive days.|他連續九天遲到。', 'continuous|C|不斷的|There was a continuous noise.|有一陣不停的噪音。', 'precise|C|精確的|Please be more precise.|請說得精確一點。', 'vintage|C|舊款而有價值的|She wears a vintage watch.|她戴一隻古董手錶。', 'medieval|C|中世紀的|It is a medieval clock with one hand.|那是個只有一枝針的中世紀時鐘。', 'imperial|C|帝國的；皇家的|The imperial clock never stopped.|皇家時鐘從未停過。'] },
      { n: '人和時代', w: ['successor|S|繼任人|Her successor was a machine.|接替她的是一部機器。', 'colonial|C|殖民地的|It is an old colonial house.|那是一間殖民地時期的舊屋。', 'revolutionary|C|革命性的|It was a revolutionary idea.|那是個革命性的想法。', 'noble|C|高尚的；貴族的|He came from a noble family.|他出身貴族。', 'tribe|S|部落|The tribe counted time by the moon.|那個部落用月亮計時間。', 'merchant|S|商人|The merchant never looked at a clock.|那個商人從不看鐘。', 'inhabitant|S|居民|The oldest inhabitant is a tortoise.|最老的居民是一隻龜。', 'peasant|S|農民（以前）|The peasant woke up with the sun.|農民跟太陽一起起牀。'] }
    ],
    tl: { t: '住了十年，還住不住？', tip: ['把動詞畫成一條線', '一點是做了一次，一條棒是一直做，很多點是常常做，虛線是想過但沒有做。金色直線是現在。讀到動詞，就在腦裏畫一畫。'], s: [
      ['She *has lived* here for ten years.', '她在這裏住了十年，現在還住。', ['live:b10-45', 'live:b10-70', 'live:d45'], 1, 'has lived 是由以前一直到現在：那條棒碰到現在。'],
      ['She *lived* here for ten years.', '她以前在這裏住過十年。', ['live:b10-45', 'live:b10-70', 'live:b70-96'], 0, 'lived 已經完了：那條棒在現在之前就停了。'],
      ['I *had been waiting* for an hour when the bus came.', '巴士來的時候，我已經等了一小時。', ['wait:b50-70 bus:d50', 'wait:b72-96 bus:d96', 'wait:b18-50 bus:d50'], 2, 'had been waiting 是一直等到那時：先有棒，棒的盡頭巴士才來。'],
      ['Every summer we *would swim* to the island.', '以前每個夏天，我們都會游去那個島。', ['swim:d35', 'swim:r10-58', 'swim:r74-98'], 1, 'every summer 加 would：以前一次又一次，所以有很多點。'],
      ['I *was going to call* you.', '我本來要打電話給你。', ['call:g48', 'call:d48', 'call:d86'], 0, 'was going to 是打算過，但沒有做：虛線。'],
      ['When the bell rang, we *were eating*.', '鐘響的時候，我們正在吃。', ['eat:b46-64 bell:d46', 'eat:b14-38 bell:d46', 'eat:b28-60 bell:d46'], 2, 'were eating 是那刻正在做：棒蓋過那一點。']] },
    jb: { t: 'would 的六份工作', tip: ['同一個樣子，不同工作', 'would 看來只有一個，其實有幾份工作：以前常常、客氣、假如、不肯……先看旁邊的字（every night、please、if），再問它在做哪一份。'], s: [
      ['My grandmother *would* tell us stories every night.', '祖母以前每晚都會跟我們說故事。', ['以前常常', '假如', '客氣地請人'], 'She used to tell us stories.', 'every night：以前一次又一次。'],
      ['*Would* you open the window, please?', '可以請你開窗嗎？', ['客氣地請人', '以前常常', '假如'], 'Please open the window.', '放在句頭，後面有 please：請人幫忙。'],
      ['He said he *would* be back by six.', '他說他六點前會回來。', ['那時說將來', '不肯', '客氣地請人'], '"I will be back by six," he said.', 'said 後面：will 變成了 would。'],
      ['I *would* buy it if I had the money.', '如果我有錢，我會買。', ['假如（其實不會）', '以前常常', '那時說將來'], 'I have no money, so I will not buy it.', '後面有 if 和 had：其實沒有錢。'],
      ['I pushed and pushed, but the door *would* not open.', '我推了又推，那道門就是不肯開。', ['不肯', '假如', '客氣地請人'], 'The door refused to open.', 'would not：怎樣推也不開，好像不肯。'],
      ['I *would* say it is about ten o\'clock.', '我想大概是十點吧。', ['說得不太肯定', '以前常常', '不肯'], 'I think it is about ten.', '加了 would，語氣就輕了：我猜是這樣。']] },
    fl: { t: '動詞一換，事情就變', tip: ['三個都對，意思不同', '這裏三個字放進去都合文法，但說的是三件不同的事。先看清楚上面的情況，再選說得準的那一個。'], s: [
      ['I _ in Rome for two years.', '我現在還住在羅馬。', ['have lived', 'lived', 'will live'], ['到現在還住', '以前住過，搬走了', '將來才住'], 'have lived 一直到現在；lived 已經完了。'],
      ['When I arrived, she _.', '我到的時候，已經看不到她。', ['had left', 'left', 'was leaving'], ['我到之前已經走了', '我一到，她就走', '我到的時候，她正要走'], 'had left 比 arrived 更早發生。'],
      ['He _ the piano.', '他以前彈，現在不彈了。', ['used to play', 'plays', 'will play'], ['以前彈，現在不彈', '現在也彈', '將來會彈'], 'used to：以前這樣，現在不是。'],
      ['The shop _ for an hour.', '一小時前關了門，現在還關着。', ['has been closed', 'was closed', 'will be closed'], ['到現在還關着', '關過一小時，又開了', '將會關一小時'], 'has been closed 一直到現在。'],
      ['I _ you yesterday.', '我有想過，但沒有打。', ['was going to call', 'called', 'tried to call'], ['打算過，沒有打', '打了', '打了，但不通'], 'was going to 是打算，沒有做成。'],
      ['When she came in, he _.', '她進來之後，他才笑。', ['laughed', 'was laughing', 'had laughed'], ['她進來，他才笑', '她進來時，他正在笑', '她進來之前，他笑過'], '兩個都是簡單過去式：一件接一件。']] }
  });

  /* ═════ 第 104 站 偵探 ═════ */
  S(104, {
    st: { n: '偵探', can: '看得懂偵探故事和案件報告：有多少線索、說的是哪一個、代替字指回誰', st: [108], art: 's104',
      more: ['few 是幾乎沒有，a few 是有幾個', 'another、the other 分清楚', '找出 that、so、do so 代替了什麼'] },
    tr: { n: '有 a 還是沒有 a', idea: '不認識的名詞，先看它前面。有 a、有 -s，是數得出的東西：人、物件、地方。沒有 a，又沒有 -s，多數是數不出的：一種感覺、材料或者想法。這樣，選擇已經少了一半。',
      ex: ['She felt *relief* when the police left.', '前面沒有 a：不是一件東西，是一種感覺。警察走了，她鬆一口氣。', 'felt|when the police left'],
      l: [
        { n: '沒有 a：感覺還是材料', s: [
          ['She felt great *relief* when the police left.', '警察走了，她鬆了一大口氣。', ['放鬆的感覺', '一個警察', '一張椅子'], 'felt', '沒有 a，又跟着 felt：是一種感覺。'],
          ['He wrote the note with *charcoal*, black as night.', '他用炭筆寫那張字條，黑得像夜晚。', ['炭', '一個朋友', '一間學校'], 'wrote the note with|black as night', '沒有 a：是一種材料。黑色，寫得出字。'],
          ['There was *silence*. Nobody moved, nobody spoke.', '一片寂靜。沒有人動，沒有人說話。', ['寂靜', '一個小偷', '很多人'], 'nobody spoke', '沒有 a：說的是當時的氣氛。沒有人說話。'],
          ['The detective had *patience*. He waited for nine hours.', '偵探很有耐性，等了九小時。', ['耐性', '一個病人', '一輛車'], 'waited for nine hours', '沒有 a：是一種性格。a patient 才是一個病人。'],
          ['His coat was covered in *soot* from the chimney.', '他的外套沾滿煙囪的煤灰。', ['煤灰', '一隻貓', '一封信'], 'from the chimney', '沒有 a，又沾滿外套：是一種粉末。'],
          ['She answered with *contempt*: "You? A detective?"', '她很輕蔑地回答：「你？當偵探？」', ['看不起', '一條毛巾', '一位律師'], '"You? A detective?"', 'with 加沒有 a 的名詞：說她的態度。']] },
        { n: '有 a、有 -s：數得出', s: [
          ['He hid the letter under *a loose tile* in the kitchen.', '他把信藏在廚房一塊鬆了的瓷磚下面。', ['瓷磚', '怒氣', '牛奶'], 'under|in the kitchen', '有 a，又可以藏東西在下面：地上一塊一塊的。'],
          ['She wore *a locket* around her neck with a photo inside.', '她頸上戴着一個放了照片的小盒項鍊。', ['小盒項鍊', '寂寞', '香水'], 'around her neck|with a photo inside', '有 a：一件東西。戴在頸上，可以放照片。'],
          ['Two *burglars* came in through the window at night.', '兩個竊賊晚上從窗口進來。', ['竊賊', '風', '勇氣'], 'Two|through the window', '有 two、有 -s：數得出，而且會爬窗。'],
          ['He dropped *a button* as he ran. It matches his coat.', '他跑的時候掉了一顆鈕扣，跟他的外套吻合。', ['鈕扣', '憤怒', '雨水'], 'matches his coat', '有 a：一件小東西，是外套上的。'],
          ['There is paper on the floor, and there is *a paper* on the desk.', '地上有些紙，桌上有一份報紙。', ['一份報紙', '一些碎紙', '一張桌子'], 'on the desk', '有 a 的 paper 是一份報紙；沒有 a 是紙這種材料。'],
          ['The glass is broken. There is *glass* in my shoe!', '那隻杯破了，我的鞋裏有玻璃碎！', ['玻璃', '一隻杯', '一副眼鏡'], 'broken|in my shoe', '沒有 a：是材料，不是整隻杯。']] }] },
    tx: [
      { k: 'clueb', t: '誰拿走了大號？', from: 'CASE 17', head: 'The Missing Tuba', heads: ['THE CASE', 'THE FLOOR', 'THE WITNESS', 'THE NOTE'], b: `
S The school tuba|V *vanished*|M between eight and nine.=學校的大號在八點到九點之間不見了。
S Few people|V have|O a key.|S One|V is|C the music teacher.|S The other|V is|C the cleaner.=很少人有鑰匙。一個是音樂老師，另一個是清潔工。

V There are|S a few footprints:|C small, wet and round.=有幾個腳印：又小又濕，圓圓的。
S They|V do not match|O those of either man.=跟兩個人的腳印都不吻合。

S The neighbour|V heard|O little.|- "One long, *low* note," she said.=鄰居沒有聽到什麼。「一個很長、很低的音。」她說。
- "And then|O another."=「然後又一個。」

- It says:|- "Sorry.|S He|V will not sleep|M without it."=字條寫着：「對不起。沒有它，他不肯睡。」
S Nobody at the school|V has|O a baby.|S The zoo next door|V does.=學校裏沒有人有嬰兒。隔壁的動物園有。`,
        w: [['vanished', 5, ['不見了', '響起來', '打破了'], 'The school tuba|between eight and nine', '標題說 missing：不見了。'], ['low', 8, ['低沉的', '矮小的', '便宜的'], 'note', '說聲音，不是說身高：低沉的。']],
        q: [['有多少人有鑰匙？', '兩個', '很多', '一個也沒有', 1], ['腳印是誰的？', '不是老師，也不是清潔工', '音樂老師的', '清潔工的', 3], ['大號最可能在哪裏？', '隔壁動物園', '老師家', '河裏', 7]] },
      { k: 'talk', t: '你昨晚在哪裏？', av: 'granny', pic: 'lens cake', vo: 'mf', b: `
A>- Where|V were|S you|M at ten last night, madam?=太太，你昨晚十點在哪裏？
B>- In bed.|- So were the cats.=在牀上，貓也是。
A>V Did|S anyone|V see|O you?=有人看見你嗎？
B>- Hardly anyone|V looks|A through my window,|- I hope.=希望沒有什麼人會望進我的窗吧。
A>S A cake|V was stolen|A from next door.=隔壁有個蛋糕被偷了。
B>- Which cake?|- The chocolate one or the other one?=哪個蛋糕？巧克力那個，還是另一個？
A>S I|V never said|N there were two.=我沒有說過有兩個。
B>- ... I|V have|O a good nose.=……我鼻子很靈。
A>S You|V have|O a little chocolate|A on your *chin*.=你下巴有一點巧克力。
B>- That|V is|C old.=那是以前的。
A>- Madam, did you eat the cake?=太太，是你吃了蛋糕嗎？
B>- If I did so,|S I|V did it|M for his *health*.|S The doctor|V said|N he must eat less.=就算是，也是為了他的健康。醫生說他要少吃。
A>- And|C how|V was|S it?=那麼，好吃嗎？
B>- *Dry*.|S The other one|V was|C better.=太乾。另一個比較好吃。`,
        w: [['chin', 51, ['下巴', '椅子', '圍裙'], 'on your|chocolate', '吃蛋糕會沾到身體哪裏？嘴的下面。'], ['health', 22, ['健康', '財富', '運氣'], 'The doctor said', '醫生叫他少吃，所以為了什麼？'], ['Dry', 8, ['太乾', '沒有雨', '沒有酒'], 'how was it', '問蛋糕好不好吃：乾巴巴的。']],
        q: [['她怎樣露出馬腳？', '她知道有兩個蛋糕', '貓告訴警察', '她在哭', 5], ['她說為什麼要吃？', '為鄰居的健康', '她很餓', '貓想吃', 11], ['她吃了多少個蛋糕？', '兩個', '一個也沒有', '一小塊', 13]] },
      { k: 'tale', t: '最短的偵探故事', from: 'A ONE-MINUTE MYSTERY', head: 'The Man in Seat 14', pic: 'train lens', b: `
S The train|V stopped|A between two stations.=火車停在兩個站之間。
S The lights|V went out,|- and|M when they came back,|S the man in seat 14|V was gone.=燈熄了；燈再亮時，14 號座位的男人不見了。

S Few of us|V had noticed|O him.=我們很少人留意過他。
S A few|V remembered|O a hat.|S One woman|V remembered|O a smell like that of old books.=有幾個人記得一頂帽子。一個女人記得一種氣味，好像舊書。
S He|V had left|O a suitcase.|S Another passenger|V said|N we should open it.=他留下了一個行李箱。另一位乘客說應該打開它。
S Everyone|V thought|C so.|S Nobody|V *did* so.=人人都這樣想，沒有人這樣做。

- At last|S an old lady|V *undid*|O the lock with a hairpin.=最後，一位老太太用髮夾把鎖打開。
S Inside|V were|S fourteen hats.=裏面有十四頂帽子。
- "Then|S he|V is|M still|A here," she said,|- and|S we|V all looked|A at one another.=「那麼他還在這裏。」她說。我們互相望着對方。`,
        w: [['did', 94, ['照做', '完成功課', '殺死'], 'Everyone thought so', 'did so 代替前面的事：打開箱子。人人想，沒有人做。'], ['undid', 45, ['打開了', '鎖上了', '弄丟了'], 'the lock with a hairpin', 'un- 是倒轉：本來鎖着，現在開了。']],
        q: [['有多少人留意過那個男人？', '很少', '很多', '人人都有', 2], ['行李箱是誰打開的？', '一位老太太', '列車員', '另一位乘客', 6], ['為什麼她說「他還在這裏」？', '他可以換帽子扮別人', '她看見他', '火車沒有門', 7]] },
      { k: 'news', t: '寫給不存在的人', head: 'Letters to a Man Who Was Never There', pic: 'holmesx', b: `
S Sherlock Holmes|V is|C a famous detective.|S He|V lived|A at 221B Baker Street, London.=福爾摩斯是著名的偵探，住在倫敦貝克街 221B 號。
S He|V is|M also|C not *real*.=他也不是真人。

M When the stories were written,|S the street|V was|C shorter.|V There was|S no number 221.=小說寫的時候，那條街比較短，沒有 221 號。
M In 1932,|S a bank|V moved into|O a new building|- whose numbers ran from 219 to 229.=1932 年，一間銀行搬進一幢新大樓，門牌由 219 到 229。
- Soon|S the letters|V began to arrive.=很快，信就開始寄來了。

S A few|V were|C from children.|S Others|V were|C from people who needed help.=有些是小朋友寫的，有些是需要幫忙的人寫的。
S Few of the *writers*|V knew,|- or cared,|N that he was not real.=寫信的人，很少知道他不是真人；知道的也不在乎。

- So|S the bank|V gave|I one person|O a strange job:|- *secretary* to Sherlock Holmes.=於是銀行給了一個人一份奇怪的工作：福爾摩斯的秘書。
S She or he|V answered|O the letters, year after year.=這位秘書年復一年地回信。
S Mr Holmes,|S they|V wrote,|V had retired|- and|V was keeping|O bees in Sussex.=信上說：福爾摩斯先生已經退休，在薩塞克斯養蜂。`,
        w: [['real', 15, ['真實的', '有名的', '很老的'], 'the stories', '他是小說裏的人：不是真的。'], ['writers', 48, ['寫信的人', '作家', '郵差'], 'the letters', '這裏寫的是信，不是書：寫信的人。'], ['secretary', 5, ['秘書', '敵人', '醫生'], 'answered the letters', '下一句說他的工作：替福爾摩斯回信。']],
        q: [['為什麼信會寄到那間銀行？', '銀行的地址包括了 221 號', '福爾摩斯是老闆', '郵差送錯', 3], ['寫信的人知道他不是真人嗎？', '很少人知道或在乎', '全部都知道', '文章沒有說', 6], ['秘書怎樣解釋福爾摩斯不能幫忙？', '他退休養蜂了', '他病了', '他搬家了', 9]] },
      { k: 'feat', t: '過關：不見了十一日的作家', from: 'TRUE MYSTERIES', head: 'Eleven Days', sub: 'She wrote about people who disappear. Then she did so herself.', by: 'Tessa Quill', pic: 'agathax', pull: 'The one person who knew never said.', b: `
M On the night of 3 December 1926,|S Agatha Christie|V got into|O her car|- and|V drove|A away.=1926 年 12 月 3 日晚，克莉絲蒂上了車，開車走了。
M Within a few days,|S the whole country|V was talking|- about it.=幾天之內，全國都在談這件事。

S Her car|V was found|A on a hill, above a deep *pit*.=她的車在一個山坡上找到，下面是個深坑。
A Inside|V were|S some clothes and an old driving licence.|S The driver|V was not.=車裏有些衣服和一張舊駕駛執照，但沒有司機。
S Her husband|V had asked for|O a *divorce*.|S He|V loved|O another woman.|S Her name|V was|C Nancy Neele.=她的丈夫要求離婚。他愛上了另一個女人，名叫 Nancy Neele。

S More than a thousand policemen|V looked|- for her,|- and so did thousands of *volunteers*.=過千名警察去找她，還有成千上萬的義工。
S Aeroplanes|V searched|O the hills.=飛機也飛過山頭去找。
S The man who wrote Sherlock Holmes|V took|O one of her gloves|- to a woman who talked to spirits.=寫福爾摩斯的那位作家，拿了她一隻手套去找一個通靈的女人。

M All that time,|S a quiet guest|V was staying|A at a hotel in Harrogate, far to the north.=那段時間，遠在北部的哈羅蓋特，一間酒店住着一位安靜的客人。
S She|V had come|M from South Africa,|- she said.|S Her name|V was|C Mrs Neele.=她說自己由南非來，叫 Neele 太太。
S A few people|V thought|O her face|V looked like|O that of the woman in the newspapers.=有幾個人覺得，她的臉很像報紙上那個女人。

M On 14 December,|S the police|V came|A with her husband.|S It|V was|C her.=12 月 14 日，警察和她的丈夫來了。就是她。

- Was she ill?|V Had|S she|V planned|O it?=她是病了嗎？是計劃好的嗎？
S Everyone|V had|O a *theory*.=人人都有一套說法。
S She|V lived|M for almost fifty more years|- and|V wrote|O dozens of books,|- but|S she|V gave|O few answers.=她再活了差不多五十年，寫了幾十本書，卻沒有給過什麼答案。`,
        w: [['pit', 5, ['坑', '山頂', '停車場'], 'deep|on a hill', '車在上面，下面很深：一個大坑。'], ['divorce', 22, ['離婚', '生日會', '一封信'], 'He loved another woman', '丈夫愛上別人，想跟她分開。'], ['volunteers', 13, ['義工', '警察', '記者'], 'More than a thousand policemen', '跟警察排在一起，也是來找人的，但不是警察。'], ['theory', 5, ['猜想的解釋', '一首歌', '一張票'], 'Was she ill?', '前面那些問題，就是大家的猜想。']],
        q: [['車裏有什麼？', '衣服和舊駕駛執照', '她的信', '什麼也沒有', 3], ['她在酒店用什麼名字？', '丈夫情人的姓', '她自己的名字', '福爾摩斯', 9], ['她後來怎樣解釋？', '沒有說清楚', '寫了一本書說明', '說是為了宣傳', 14]] }
    ],
    wd: [
      { n: '線索', w: ['insight|O|深入的了解|The dog gave me an insight.|那隻狗令我看得更清楚。', 'scenario|O|設想的情況|In the best scenario, he says sorry.|最好的情況，是他道歉。', 'testimony|O|證詞|Her testimony changed twice.|她的證詞改了兩次。', 'suspicion|O|懷疑|I have a suspicion about the cake.|我對那個蛋糕起了疑心。', 'identification|O|身分證明；辨認|Please show some identification.|請出示身分證明。', 'revelation|O|揭露；驚人的發現|The last page was a revelation.|最後一頁真相大白。', 'explanation|O|解釋|I want an explanation, not a song.|我要的是解釋，不是一首歌。', 'footprint|O|腳印|There was one footprint in the cake.|蛋糕上有一個腳印。'] },
      { n: '誰在現場', w: ['gentleman|S|紳士；先生|A gentleman opened the door.|一位先生開了門。', 'journalist|S|記者|The journalist asked nine questions.|那個記者問了九條問題。', 'sergeant|S|警長；中士|The sergeant wrote it all down.|警長把全部寫下來。', 'sheriff|S|（美國）警長|The sheriff rides a bicycle.|那個警長騎單車。', 'butler|S|管家|The butler knows everything.|管家什麼都知道。', 'bishop|S|主教|The bishop lost his hat.|主教不見了帽子。', 'physician|S|醫生（正式）|The physician looked at his tongue.|醫生看看他的舌頭。', 'patrol|O|巡邏|The night patrol found a cat.|夜間巡邏隊找到一隻貓。'] },
      { n: '怎樣的案件', w: ['mysterious|C|神祕的|A mysterious box came today.|今天寄來一個神祕的箱。', 'evident|C|明顯的|His fear was evident.|他的恐懼很明顯。', 'anonymous|C|匿名的|The letter was anonymous.|那封信沒有署名。', 'abandoned|C|被遺棄的|They met in an abandoned mill.|他們在一間荒廢的磨坊見面。', 'alleged|C|據稱的|The alleged thief is five years old.|據說是小偷的那個人，只有五歲。', 'scattered|C|散落的|Her papers were scattered on the floor.|她的文件散落一地。', 'identical|C|一模一樣的|The two keys are identical.|兩條鑰匙一模一樣。', 'complicated|C|複雜的|The story is a little complicated.|故事有一點複雜。'] },
      { n: '追和找', w: ['pursue|V|追趕；追求|They pursued him through the market.|他們追着他跑過市場。', 'encounter|V|遇上|He encountered a problem: a dog.|他遇上一個問題：一隻狗。', 'conceal|V|隱藏|She concealed the key in her hair.|她把鑰匙藏在頭髮裏。', 'refer|V|提到；參考|He referred to his notes.|他看了看筆記。', 'elsewhere|A|在別處|The answer is elsewhere.|答案在別的地方。', 'presumably|M|大概；想必|Presumably, the cat is innocent.|那隻貓大概是清白的。', 'accidentally|M|意外地|I accidentally called the police.|我不小心打了給警察。', 'hence|M|因此|He is the cook, hence the knife.|他是廚師，所以有把刀。'] }
    ],
    tl: { t: '案發那一刻，誰在做什麼？', tip: ['先後決定誰有機會', '偵探問的，其實是先後：燈熄之前，還是之後？had left 是更早已經離開；left 跟在 when 後面，是接着發生。'], s: [
      ['When the police came, the thief *had left*.', '警察來到的時候，小偷已經走了。', ['thief:d28 police:d50', 'thief:d62 police:d40', 'thief:d45 police:d45'], 0, 'had left 比 came 更早：小偷那點在左邊。'],
      ['When the police came, the thief *left*.', '警察一來，小偷就走了。', ['thief:d22 police:d50', 'thief:b14-40 police:d50', 'police:d44 thief:d50'], 2, '兩個都是過去式：一件緊接一件。警察先來，小偷才走。'],
      ['The dog *was barking* when the lights went out.', '燈熄的時候，狗正在叫。', ['bark:d30 lights:d50', 'bark:b28-62 lights:d46', 'lights:d30 bark:b40-62'], 1, 'was barking 是那刻正在做：棒蓋過燈熄那一點。'],
      ['The dog *barked* when the lights went out.', '燈一熄，狗就叫了一聲。', ['bark:b20-46 lights:d46', 'bark:g50 lights:d30', 'lights:d42 bark:d49'], 2, 'barked 是一下子：燈熄了，才叫。'],
      ['He *had been drinking* before he drove home.', '他開車回家之前，一直在喝酒。', ['drink:b16-44 drive:d50', 'drink:b52-70 drive:d46', 'drink:d16 drive:b20-50'], 0, 'had been drinking：開車之前那段時間一直在喝。'],
      ['She *has known* him since school.', '她由讀書時就認識他。', ['know:b12-40', 'know:d12', 'know:b12-70'], 2, 'has known 加 since：由那時一直到現在。']] },
    jb: { t: 'that 的六份工作', tip: ['先看 that 後面', 'that 後面是名詞，就是「那個」；後面是一整句話，就是黏合字；前面是名詞、後面是動詞，就是介紹那個名詞；that of 是代替前面說過的東西。'], s: [
      ['I saw *that* man near the bank.', '我在銀行附近見過那個男人。', ['指着：那個', '黏着一句話', '那麼'], 'I saw him, the one over there.', '後面跟着 man：指着那一個。'],
      ['She said *that* she was at home.', '她說她在家。', ['黏着一句話', '指着：那個', '代替前面的東西'], 'She said, "I was at home."', '後面是一整句話：只是黏合字，不用翻譯。'],
      ['The car *that* hit him was red.', '撞倒他的那輛車是紅色的。', ['介紹前面的東西', '指着：那個', '那麼'], 'A car hit him. It was red.', '前面是 car，後面是 hit：介紹是哪輛車。'],
      ['His voice is like *that* of a bear.', '他的聲音像熊的聲音。', ['代替前面的東西', '黏着一句話', '指着：那個'], 'His voice is like the voice of a bear.', 'that of：代替 voice，不用再說一次。'],
      ['It wasn\'t *that* late. It was nine.', '沒有那麼晚，九點罷了。', ['那麼', '介紹前面的東西', '黏着一句話'], 'It wasn\'t very late.', '後面是 late：說到什麼程度。'],
      ['He took the key. *That* was his first mistake.', '他拿走了鑰匙。那是他第一個錯。', ['指剛才整件事', '黏着一句話', '那麼'], 'Taking the key was his first mistake.', '放在句頭，後面是 was：指上一句那件事。']] },
    fl: { t: '一個小字，案情就變', tip: ['一個小字，差很遠', 'few 和 a few 只差一個 a，一個是「幾乎沒有」，一個是「有幾個」。偵探讀證詞，就是看這些小字。'], s: [
      ['_ people saw him.', '找不到什麼證人。', ['Few', 'A few', 'Quite a few'], ['幾乎沒有人', '有幾個人', '頗多人'], 'few 沒有 a：幾乎沒有。'],
      ['We have _ time. Sit down.', '還有時間，不用急。', ['a little', 'little', 'no'], ['有一點時間', '幾乎沒有時間', '沒有時間'], 'a little 是有一點，所以可以坐下。'],
      ['She took one cake, and I took _.', '碟上只有兩個蛋糕。', ['the other', 'another', 'the others'], ['剩下那一個', '隨便再一個', '剩下那幾個'], '只有兩個：拿了一個，剩下的是 the other。'],
      ['He asked for _ glass.', '他喝完一杯，想再喝。', ['another', 'the other', 'a clean'], ['再來一杯', '另外那一隻', '一隻乾淨的'], 'another 是多一個。'],
      ['_ of the brothers was there.', '兄弟兩個都不在場。', ['Neither', 'One', 'The older'], ['兩個都沒有', '其中一個', '大的那個'], 'neither 是兩個都不是。'],
      ['I _ believe him.', '我差不多完全不相信他。', ['hardly', 'really', 'now'], ['幾乎不', '真的', '現在'], 'hardly 不是「很努力」，是「幾乎不」。']] }
  });
})(window.ENG_ROUTE);
/* 第 105、106 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.spans[n] = m.tl; R.jobs[n] = m.jb; R.flips[n] = m.fl; };

  /* ═════ 第 105 站 拍賣 ═════ */
  S(105, {
    st: { n: '拍賣', can: '看得懂拍賣目錄和長介紹：哪一段是在介紹東西，東西有幾件、誰做的、誰買了', st: [109], art: 's105',
      more: ['in which、most of which 一看就拆開', 'bought、sitting 是縮短了的介紹', '形容詞排隊，先看最後一個'] },
    tr: { n: '形容詞排隊', idea: '一件東西前面有幾個形容詞，它們有固定次序：先是看法，然後大小、年紀、形狀、顏色，再來是哪裏來的、用什麼做的。越近那件東西，越是事實。所以不認識的字，看它排在哪裏，就知道它說什麼。',
      ex: ['a lovely small old round *walnut* table', '排在最後，緊貼 table：說桌子用什麼做。walnut 是胡桃木。', 'round|table'],
      l: [
        { n: '最近那件東西：材料和來歷', s: [
          ['She sold a small old round *walnut* table.', '她賣了一張又小又舊的圓形胡桃木桌。', ['胡桃木做的', '很醜的', '巨大的'], 'round|table', '排在最後，緊貼 table：說用什麼做。'],
          ['He wore a long black *velvet* coat, soft as a cat.', '他穿一件黑色天鵝絨長大衣，軟得像貓。', ['天鵝絨的', '年老的', '昂貴的'], 'black|coat', '排在顏色後面：說是什麼布料。'],
          ['It is a beautiful tall *Persian* vase from the 1600s.', '那是一個 1600 年代、又高又美的波斯花瓶。', ['波斯的', '破爛的', '圓形的'], 'tall|vase', '大楷開頭，又貼着 vase：說它從哪裏來。'],
          ['Lot 9 is a large blue *ceramic* fish, sold as seen.', '第 9 號是一條藍色的大陶瓷魚，照現狀出售。', ['陶瓷的', '會游水的', '很傷心的'], 'blue|fish', '排在顏色後面：說是什麼做的。'],
          ['They found two tiny silver *wedding* spoons.', '他們找到兩隻小小的銀製結婚湯匙。', ['結婚用的', '生鏽的', '很重的'], 'silver|spoons', '比材料更近：說用來做什麼。'],
          ['He collects old green *wine* bottles, all empty.', '他收集綠色的舊酒瓶，全部是空的。', ['裝酒的', '玻璃的', '很小的'], 'green|bottles', '最貼近 bottles：說它是哪一種瓶。']] },
        { n: '排在最前：看法和大小', s: [
          ['What a *hideous* big yellow lamp! Who would buy it?', '好醜的一盞大黃燈！誰會買？', ['醜陋的', '金屬的', '法國的'], 'Who would buy it', '排在 big 前面：說看法。沒有人想買，就是醜。'],
          ['It was an *exquisite* little gold watch. Nobody breathed.', '那是一隻精美的小金錶，大家屏住呼吸。', ['非常精美的', '圓形的', '瑞士的'], 'Nobody breathed', '排在 little 前面：說看法。大家看呆了，是好看。'],
          ['She wore a *gaudy* long pink hat with lights on it.', '她戴一頂花巧俗氣的粉紅長帽，還有燈。', ['俗氣的', '羊毛的', '年輕的'], 'with lights on it', '排在最前：說看法。粉紅加燈，太花巧。'],
          ['He bought an *enormous* old wooden bed. It did not fit.', '他買了一張巨大的舊木牀，放不進去。', ['巨大的', '意大利的', '藍色的'], 'It did not fit', '排在 old 前面：說大小。放不進屋。'],
          ['A *dainty* little cup broke in his big hand.', '一隻精巧的小杯在他的大手裏碎了。', ['小巧精緻的', '鐵造的', '骯髒的'], 'little cup|broke', '排在 little 前面：說看法。又小又易碎。'],
          ['I paid $2 for this *shabby* old leather bag.', '我用兩元買了這個破舊的皮包。', ['破舊的', '皮製的', '方形的'], '$2', '排在 old 前面：說看法。兩元，不會很新。']] }] },
    tx: [
      { k: 'lotpg', t: '第 41 號：一張沒人坐得舒服的椅子', from: 'HARGREAVE & DUNN', no: '41', est: '$40 – $60', sold: '$4,100', ic: 'chair', b: `
S A tall old oak chair,|D made in 1790,|D in which nobody has ever sat comfortably.=一張高背舊橡木椅，1790 年製造，從來沒有人坐得舒服。
V Made|- for a judge|- by a carpenter he had once sent to *prison*.=為一位法官而造；造椅的木匠，曾經被他判過監。

S It|V has|O four legs,|- three of which are the same *length*.=它有四隻腳，其中三隻一樣長。
S The seat,|D covered in red leather,|V is|C *original*.|S So|V is|S the nail.=椅面包着紅色皮革，是原裝的。那口釘也是。

S It|V has belonged to|O nine families,|- all of whom gave it away.=它曾經屬於九個家庭，每一家都把它送走了。
S Buyers wishing to sit in it|V do so|M at their own risk.=想坐上去的買家，後果自負。`,
        w: [['prison', 22, ['監獄', '學校', '法國'], 'a judge|sent', '法官會把人送去哪裏？'], ['length', 48, ['長度', '價錢', '顏色'], 'four legs', '說椅子腳，long 變名詞就是 length。'], ['original', 47, ['原裝的', '有創意的', '便宜的'], 'made in 1790', '舊東西說 original：由一開始就有，沒有換過。']],
        q: [['木匠為什麼要造一張難坐的椅？', '那位法官曾經判他坐牢', '他手藝差', '木不夠', 1], ['椅子為什麼會搖？', '有一隻腳長度不同', '太舊', '沒有釘', 2], ['以前的主人怎樣處理它？', '全部送走了', '放進博物館', '燒掉了', 4]] },
      { k: 'talk', t: '只不過是揮揮手', av: 'f2', pic: 'hand price', vo: 'mf', b: `
A>V Put|O your hand|A *down*!=把手放下來！
B>- Why?|S I|V 'm waving|- at Peter.=為什麼？我在跟 Peter 揮手。
A>S You|V just bought|O a bear.=你剛買了一隻熊。
B>- A what?=一隻什麼？
A>- A *stuffed* bear,|D standing on one leg.=一隻熊的標本，單腳站着的。
B>- For how much?=多少錢？
A>- Six hundred pounds.=六百鎊。
B>S That|V 's|C the money|D with which we were going to fix the roof!=那是我們準備用來修屋頂的錢！
A>- I know.|S Peter|V is waving|M back.=我知道。Peter 也在揮手了。
B>- Good old Peter.|V Is|S he|V buying|O it|- from us?=好一個 Peter。他要向我們買嗎？
A>- No.|S He|V just bought|O the other one.=不是。他剛買了另外那一隻。`,
        w: [['down', 25, ['放低', '難過', '壞了'], 'Put your hand', '手舉着就是出價：快放低。'], ['stuffed', 5, ['做成標本的', '吃得很飽的', '會跳舞的'], 'standing on one leg', '賣得出去、站着不動的熊：不是活的。']],
        q: [['他為什麼舉起手？', '跟朋友打招呼', '想買熊', '問問題', 1], ['那六百鎊本來用來做什麼？', '修屋頂', '買車', '還給 Peter', 7], ['Peter 揮手之後怎樣？', '也買了一隻熊', '買走他們的熊', '離開了', 10]] },
      { k: 'mail', t: '你寄來的十二件東西', from: 'Marta Quist, Hargreave & Dunn', sub: 'The box you sent us', pic: 'box lens', b: `
- Dear Mr Abbott,=Abbott 先生：
- Thank you for your box of twelve objects, most of which arrived safely.=多謝你寄來一箱十二件東西，大部分都平安到達。
S The two paintings,|D both of which are signed "Rembrandt",|V were painted|M after 1950.|S One of them|V *shows*|O a bus.=那兩幅畫都簽了「林布蘭」，卻是 1950 年後畫的。其中一幅畫了一輛巴士。
S The Roman coin|V has|O a date on it: 44 BC.|S Nobody in 44 BC|V knew|N that.=那枚羅馬錢幣上面寫着日期：公元前 44 年。公元前 44 年的人，不會知道這件事。
S The silver spoons|V are|C spoons.=那些銀匙，的確是匙。

- However,|S the old cloth|D in which you *wrapped* them|V is|C another story.=不過，你用來包它們的那塊舊布，就是另一回事了。
S It|V is|C a Persian carpet,|D made around 1650.=那是一塊波斯地毯，大約 1650 年織成。
S We|V should be delighted|N to sell it.=我們很樂意替你拍賣。
V Would|S you|V like|O the rest|M *back*?=其餘的，要寄回給你嗎？
- Yours sincerely,=謹上，
- Marta Quist=Marta Quist`,
        w: [['shows', 8, ['畫着', '表演', '節目'], 'painted after 1950', '說一幅畫：上面看得到什麼。'], ['wrapped', 32, ['包着', '洗乾淨', '偷了'], 'the old cloth', '用一塊布，把東西怎樣？包起來。'], ['back', 25, ['還給你', '背部', '後面'], 'the rest', '東西是他寄來的：寄回去給他。']],
        q: [['怎樣知道那兩幅畫是假的？', '畫裏有巴士', '沒有簽名', '太小', 2], ['錢幣為什麼一定是假的？', '當時的人不會寫「公元前」', '太新', '是銀造的', 3], ['什麼東西才值錢？', '包東西的布', '銀匙', '錢幣', 6]] },
      { k: 'news', t: '車房拍賣裏的寶貝', head: 'The $35 Bowl', pic: 'mingbowl', b: `
S A man|D looking for nothing special|V stopped|A at a yard sale near New Haven, in America.=在美國紐黑文附近，一個沒打算買什麼的男人，在一個車房拍賣前停下來。
S He|V saw|O a small white bowl|D painted with blue flowers.=他看到一隻畫了藍花的白色小碗。
S The price|V was|C $35.|S He|V paid|O it.=價錢是 35 元。他照付了。

- Later|S he|V sent|O photos|- to an auction house,|- whose experts see pictures like these every week.=後來他把照片寄給拍賣行；那裏的專家，每星期都看這類照片。
S Most of them|V show|O nothing.|S This one|V made|O them|V *sit up*.=大部分都沒什麼。這一張令他們精神一振。

S The bowl|V was made|M in the early 1400s|- for the *court* of a Chinese emperor.=那隻碗是 1400 年代初，為中國皇帝的宮廷造的。
S Only seven like it|V are known,|- most of which are in museums.=已知的同類只有七隻，大部分在博物館。

M In March 2021|S it|V was sold|A in New York|- for $721,800.=2021 年 3 月，它在紐約以 721,800 元賣出。
S That|V is|C more than twenty thousand times|O what he had paid.=那是他付的錢的兩萬倍以上。

S Nobody|V knows|N how it came to be at a yard sale.=沒有人知道，它怎會去了車房拍賣。
S Somebody, somewhere,|V probably ate|O cereal|- from it.=大概某時某地，有人用它吃過麥片。`,
        w: [['sit up', 17, ['精神一振', '坐在上面', '睡着'], 'show nothing', '平時沒什麼好看，這張不同：看得坐直了身子。'], ['court', 8, ['宮廷', '法庭', '球場'], 'emperor', '皇帝的 court：宮廷。']],
        q: [['他買碗的時候，知道它值錢嗎？', '文章說他沒打算買什麼', '他是專家', '賣家告訴了他', 0], ['拍賣行的專家為什麼特別？', '每星期看很多照片', '只看碗', '住在紐黑文', 3], ['已知的同類碗有多少隻？', '七隻', '三十五隻', '一隻', 6]] },
      { k: 'feat', t: '過關：賣出之後才碎掉的畫', from: 'THE ART PAGES', head: 'Going, Going, Torn', sub: 'The price was a million pounds. Then the picture began to move.', by: 'Felix Arden', pic: 'shredx', pull: 'They had sold one picture. They now had another.', b: `
S Banksy|V is|C an artist|D whose real name few people know.=Banksy 是一位藝術家，很少人知道他的真名。
S He|V paints|A on walls,|M at night,|- and|S he|V *laughs*|- at rich people who buy art.=他在晚上，在牆上作畫，也取笑買藝術品的有錢人。

M One evening in October 2018,|S one of his pictures|V was sold|A in London.=2018 年 10 月一個晚上，他一幅畫在倫敦拍賣。
S It|V showed|O a little girl|D reaching for a red balloon.=畫裏有個小女孩，正伸手去抓一個紅氣球。
S The picture,|D set in a heavy gold *frame*,|V went for|O about a million pounds.=那幅畫鑲在厚重的金框裏，大約以一百萬鎊成交。
S The *hammer*|V came down.=拍賣官的鎚子落下。

- Then|S something|V began to beep.=然後，有東西開始嗶嗶作響。
S The picture|V slid|A down through the bottom of the frame,|D cut into long thin *strips*.=那幅畫從框底滑了出來，被切成一條條長長的幼條。
S Hidden inside|V was|S a machine|D which the artist had built years before.=裏面藏着一部機器，是藝術家多年前裝進去的。
S He|V had done|O it,|- he wrote,|- "in case it was ever put up for auction".=他寫道，他這樣做，是「以防有一天它被拿去拍賣」。

S Two men|V carried|O it|A out of the room.=兩個人把它搬離現場。
S Half of the picture,|D still in the frame,|V was|C *unhurt*.=畫的一半還在框裏，完好無缺。
S The other half|V hung|A below.=另一半垂在下面。

V Did|S the buyer|V want|O her money|M back?|- She did not.=買家想要回她的錢嗎？她不要。
S They|V gave|O the work|O a new name, "Love Is in the Bin".=作品有了新名字：《愛在垃圾桶》。

M Three years later,|S it|V was sold|M again,|- this time for eighteen and a half million.=三年後，它再次拍賣，這次是一千八百五十萬鎊。
S It|V is|C perhaps the only picture in the world|- which became worth more by being destroyed.=它也許是世上唯一一幅，因為被毀而更值錢的畫。`,
        w: [['laughs', 92, ['取笑', '大笑着睡', '送禮物給'], 'rich people who buy art', 'laugh at 一些人：不是開心地笑，是取笑。'], ['frame', 5, ['畫框', '火焰', '椅子'], 'set in|gold', '畫鑲在裏面，金色、很重：畫框。'], ['hammer', 41, ['鎚子', '燈', '機器'], 'was sold', '拍賣成交時敲下去的東西。'], ['strips', 5, ['長條', '脫衣', '條紋布'], 'cut into long thin', '前面說切成又長又幼的：一條一條。'], ['unhurt', 45, ['沒有受損', '很傷心', '不見了'], 'still in the frame', 'un- 加 hurt：沒有受傷，即是完好。']],
        q: [['畫怎樣碎的？', '框裏藏了機器', '買家剪的', '跌在地上', 8], ['藝術家為什麼這樣做？', '以防有人拿去拍賣', '想要錢', '畫得不好', 9], ['第二次賣的價錢怎樣？', '貴很多', '便宜很多', '一樣', 15]] }
    ],
    wd: [
      { n: '拍賣的東西', w: ['artwork|O|藝術品|The artwork fell off the wall.|那件藝術品從牆上掉下來。', 'jewelry|O|首飾|She wears no jewelry at work.|她上班不戴首飾。', 'pearl|O|珍珠|He found a pearl in his soup.|他在湯裏找到一顆珍珠。', 'diamond|O|鑽石|The diamond was made of glass.|那顆鑽石是玻璃造的。', 'horn|O|角；號角|The old horn still makes a sound.|那個舊號角還會響。', 'vessel|O|容器；船|It is a small clay vessel for oil.|那是一個裝油的小陶器。', 'gem|O|寶石|The little shop is a hidden gem.|那家小店是塊隱藏的寶石。', 'ornament|O|擺設；裝飾品|The ornament looks like a potato.|那件擺設像個馬鈴薯。'] },
      { n: '出價和算帳', w: ['bid|V|出價|He bid ten dollars for the lamp.|他出價十元買那盞燈。', 'transaction|O|交易|The transaction took one minute.|那宗交易只花了一分鐘。', 'earnings|O|收入|Her earnings went up this year.|她今年的收入增加了。', 'expense|O|開支|The dog is our biggest expense.|狗是我們最大的開支。', 'margin|O|差距；利潤|She won by a small margin.|她以很小的差距勝出。', 'acquisition|O|收購；得到的東西|The bear is his latest acquisition.|那隻熊是他最新買回來的。', 'recommendation|O|推薦|I bought it on your recommendation.|我聽你推薦才買的。', 'partnership|O|合夥關係|The partnership lasted twelve days.|那段合夥關係只有十二天。'] },
      { n: '怎樣的寶貝', w: ['precious|C|珍貴的|Time is precious; so is sleep.|時間很珍貴，睡眠也是。', 'prominent|C|顯眼的；著名的|He has a prominent nose.|他的鼻子很顯眼。', 'elaborate|C|精細複雜的|It was an elaborate plan for a cake.|為了一個蛋糕，計劃真夠複雜。', 'distinctive|C|獨特的|She has a distinctive laugh.|她的笑聲很獨特。', 'wealthy|C|富有的|The wealthy man wore old shoes.|那個有錢人穿着舊鞋。', 'iconic|C|有代表性的|It is the city\'s iconic red tram.|那是這城市最有代表性的紅色電車。', 'legendary|C|傳奇的|Her apple pie is legendary.|她的蘋果批是個傳奇。', 'classical|C|古典的|Cows like classical music.|牛喜歡古典音樂。'] },
      { n: '多和少，快和慢', w: ['demonstrate|V|示範；證明|He demonstrated how to fold it.|他示範怎樣摺。', 'distinguish|V|分辨|Can you distinguish real from fake?|你分得出真假嗎？', 'emerge|V|出現；冒出來|A cat emerged from the vase.|一隻貓從花瓶裏鑽出來。', 'incredibly|M|極其|The bowl is incredibly thin.|那隻碗薄得不得了。', 'primarily|M|主要地|It is primarily a hat.|它主要是一頂帽子。', 'increasingly|M|越來越|He became increasingly worried.|他越來越擔心。', 'heavily|M|大量地；沉重地|It snowed heavily all night.|整晚下大雪。', 'partially|M|部分地|The door was partially open.|門半開着。'] }
    ],
    tl: { t: '賣了沒有？', tip: ['賣了、正在賣、快要賣', '同一個 sell，時間可以很不同。had been sold 更早已賣掉，was being sold 正在賣，has just been sold 剛剛才賣，will have been sold 到那時就賣完。'], s: [
      ['The vase *had been sold* before we arrived.', '我們到之前，花瓶已經賣了。', ['sell:d26 arrive:d48', 'arrive:d26 sell:d48', 'sell:b34-62 arrive:d48'], 0, 'had been sold 比 arrived 更早。'],
      ['The vase *was being sold* as we arrived.', '我們到的時候，花瓶正在拍賣。', ['sell:d24 arrive:d46', 'sell:b32-60 arrive:d46', 'arrive:d30 sell:d84'], 1, 'was being sold 是那刻正在進行：棒蓋過那一點。'],
      ['The vase *has just been sold*.', '花瓶剛剛賣了。', ['sell:d20', 'sell:d82', 'sell:d66'], 2, 'just 是剛剛：那一點很近現在。'],
      ['It *will have been sold* by noon.', '到中午，它就已經賣掉了。', ['noon:d80 sell:d92', 'sell:d82 noon:d94', 'sell:d40 noon:d94'], 1, 'by noon 是最遲到中午：未來賣掉，但比中午早。'],
      ['The price *has been rising* since March.', '價錢由三月起一直上升。', ['rise:b24-70', 'rise:b24-46', 'rise:d24'], 0, 'has been rising：由三月一直到現在。'],
      ['She *had owned* it for years before she looked inside.', '她擁有它很多年，才打開來看。', ['own:b48-70 look:d24', 'own:d12 look:b20-50', 'own:b12-48 look:d48'], 2, 'had owned for years：看之前那些年，是一條棒。']] },
    jb: { t: 'painted 的六份工作', tip: ['先找真正的動作', '一句話只有一個真正的主要動作。看到 -ed 字，先問：主角真的做了嗎？還是只在介紹一件東西、說它被怎樣？'], s: [
      ['My son *painted* the door.', '我兒子油了那道門。', ['真正的動作', '介紹前面的東西', '放在前面做背景'], 'He did the work.', '前面是主角 my son，後面是東西：他真的動手做。'],
      ['The door *painted* red is mine.', '油了紅色的那道門是我的。', ['介紹前面的東西', '真正的動作', '已經完成'], 'The door which is painted red is mine.', '真正的動詞是 is；painted 只是介紹哪道門。'],
      ['The door was *painted* by a child.', '那道門是一個小孩油的。', ['被人做', '真正的動作', '找人做'], 'A child painted the door.', '前面有 was，後面有 by：門被人油。'],
      ['I have *painted* three doors today.', '我今天已經油了三道門。', ['已經完成', '被人做', '介紹前面的東西'], 'Three doors are finished now.', '前面有 have：到現在為止完成了。'],
      ['We had the door *painted*.', '我們找人油了那道門。', ['找人做', '真正的動作', '已經完成'], 'We paid someone to paint it.', 'had 加東西加 painted：不是自己動手。'],
      ['*Painted* red, the old door looked new.', '油上紅色之後，舊門像新的一樣。', ['放在前面做背景', '被人做', '找人做'], 'Because it was red, it looked new.', '放在句頭，加逗號：先說情況，再說主角。']] },
    fl: { t: '小小介詞，差一百萬', tip: ['介詞是關係', '畫是他畫的，還是畫了他？用銀造，還是只包了一層銀？目錄裏，一個介詞就差很多錢。'], s: [
      ['It is a painting _ my uncle.', '畫裏的人，就是我叔叔。', ['of', 'by', 'for'], ['畫的是他', '是他畫的', '送給他的'], 'a painting of 一個人：畫裏看得到他。'],
      ['The box is _ silver.', '裏面是木，外面才是銀。', ['covered in', 'made of', 'full of'], ['外面包了一層', '整件用它造', '裝滿了'], 'covered in 只說外面那一層。'],
      ['She _ the vase.', '她舉了手，但未必買得到。', ['bid for', 'paid for', 'looked after'], ['出價', '付了錢', '照顧'], 'bid for 是出價爭取，還未付錢。'],
      ['We got there _.', '差一點就錯過，幸好趕得上。', ['in time', 'on time', 'at last'], ['來得及', '準時', '終於'], 'in time 是來得及；on time 是準時。'],
      ['She has nine clocks, _ work.', '九個鐘，一個也不會走。', ['none of which', 'most of which', 'two of which'], ['一個也沒有', '大部分', '其中兩個'], 'none of which：當中一個也沒有。'],
      ['He bid _ his brother.', '兄弟兩個都想買，越叫越高。', ['against', 'for', 'instead of'], ['跟他競爭', '替他出價', '代替他出價'], 'against 是對着幹。']] }
  });

  /* ═════ 第 106 站 夢 ═════ */
  S(106, {
    st: { n: '睡和夢', can: '看得懂故事裏的背景：人在做什麼的時候，同時發生什麼；分得清「記得做」和「記得做過」', st: [110], art: 's106',
      more: ['句頭的 -ing 是背景', 'his hands shaking 像電影鏡頭', 'remember to 和 remember doing'] },
    tr: { n: '-ly 的畫面', idea: '-ly 的字說一件事「怎樣」發生。不認識，就閉上眼睛想像那個動作：在這情況下，他會怎樣做？通常前後會告訴你結果：弄醒了人，就是大聲；沒有人聽到，就是輕輕的。',
      ex: ['He *abruptly* stopped singing and ran out.', '唱到一半就跑出去：不是慢慢停，是突然停。', 'stopped singing and ran out'],
      l: [
        { n: '想像他怎樣做', s: [
          ['He *abruptly* stopped singing and ran out of the room.', '他突然不唱了，跑出房間。', ['突然', '溫柔地', '每天'], 'ran out of the room', '想像一下：唱到一半就跑，是很突然。'],
          ['The baby slept *soundly*. Even the drum did not wake her.', '嬰兒睡得很熟，連鼓聲也吵不醒她。', ['很熟地', '很吵地', '在街上'], 'did not wake her', '鼓聲也吵不醒：睡得很深。跟 sound 聲音無關。'],
          ['I *vaguely* remember her face. Was her hair red?', '我隱約記得她的樣子。她是紅頭髮嗎？', ['模糊地', '清楚地', '生氣地'], 'Was her hair red?', '連頭髮顏色也不肯定：記得不清楚。'],
          ['She *drowsily* reached for the clock and missed it.', '她睡眼惺忪地伸手去拿鬧鐘，摸不到。', ['迷迷糊糊地', '勇敢地', '準確地'], 'missed it', '伸手也拿不中：還未睡醒。'],
          ['He crept *stealthily* past the sleeping dog.', '他偷偷地走過那隻睡着的狗。', ['偷偷地', '大步地', '開心地'], 'crept|sleeping dog', '怕弄醒狗：靜靜地走。'],
          ['She sighed *wistfully* and looked at the old photo.', '她望着舊照片，帶點懷念地嘆了一口氣。', ['懷念地', '匆忙地', '大聲地'], 'looked at the old photo', '望着舊照片嘆氣：想念以前。']] },
        { n: '前後就是提示', s: [
          ['The door opened *noiselessly*. Nobody turned round.', '門無聲地打開，沒有人回頭。', ['沒有聲音地', '用力地', '慢了一天'], 'Nobody turned round', 'noise 加 less 加 ly：沒有聲音。'],
          ['He snored so *thunderously* that the neighbours came.', '他打鼻鼾響得像打雷，鄰居都來了。', ['像打雷那麼響', '很有禮貌', '輕輕地'], 'the neighbours came', '鄰居也來了：非常大聲。thunder 是雷。'],
          ['She answered *curtly*: "No." Then she shut the door.', '她冷淡地回了一句：「不。」就關上門。', ['短而冷淡地', '詳細地', '高興地'], '"No."', '只說一個字就關門：很冷淡。'],
          ['He *reluctantly* got out of bed, one foot at a time.', '他很不情願地下牀，一隻腳、再一隻腳。', ['不情願地', '飛快地', '自豪地'], 'one foot at a time', '慢吞吞：心裏不想。'],
          ['They argued *incessantly*, from breakfast to bedtime.', '他們由早餐吵到睡覺，吵個不停。', ['不停地', '偶然地', '小聲地'], 'from breakfast to bedtime', '由早到晚：沒有停過。'],
          ['She smiled *faintly*. You had to look twice to see it.', '她淡淡一笑，要看兩次才看得出。', ['微微地', '大大地', '假裝地'], 'look twice to see it', '要很留心才看到：很淡、很輕。']] }] },
    tx: [
      { k: 'sleepg', t: '昨晚睡得怎樣？', from: 'DREAMLY', head: 'Good morning, Ines.', score: 48, hyp: [0, 1, 2, 3, 2, 0, 1, 2, 0, 1, 0, 2, 3, 2, 1, 0], cells: [['Asleep', '2 h 12 m'], ['Woke up', '9 times'], ['Deep sleep', '31 min']], b: `
S You|V fell|C asleep|M at 1:40,|- holding your phone.=你在 1 時 40 分拿着手機睡着了。
M Having read about sleep for two hours,|S you|V *hardly* slept.=看了兩小時關於睡眠的文章，你卻幾乎沒有睡。

M At 3:15|S you|V sat up|- and|V said|O "The boat is *full*."=3 時 15 分，你坐起來說：「船滿了。」
S We|V recorded|O it.|V Tap|N to listen.=我們錄了音。按一下就聽得到。
S The snoring|V was not|C yours.|S It|V *matches*|O that of a dog.=鼻鼾聲不是你的。跟狗的吻合。

- Tip for tonight:|V stop|V looking|A at this screen.=今晚的提示：不要再看這個螢幕。
V Remember|N to charge your phone|- in another room.=記得把手機放在另一個房間充電。`,
        w: [['hardly', 14, ['幾乎沒有', '很努力', '硬硬地'], 'for two hours|slept', '跟 hard 無關：幾乎沒有睡過。'], ['full', 8, ['滿了', '吃飽了', '完整的'], 'The boat', '說一條船：坐滿了人。'], ['matches', 8, ['吻合', '火柴', '比賽'], 'that of a dog', '兩把聲音一樣：吻合。']],
        q: [['她睡前在做什麼？', '看關於睡眠的文章', '聽音樂', '跟狗玩', 1], ['鼻鼾聲是誰的？', '狗', '她自己', '船長', 4], ['程式叫她今晚做什麼？', '不要看手機', '早點吃飯', '買條船', 5]] },
      { k: 'talk', t: '又是那個夢', av: 'man', pic: 'bed speech', vo: 'mf', b: `
A>S I|V had|O that dream|M again.=我又做了那個夢。
B>- Which one?=哪一個？
A>- I'm standing on a stage,|D my hands shaking.=我站在台上，雙手在抖。
A>S Everyone|V is waiting.|- And|S I|V have|O no shoes on.=大家在等，而我沒有穿鞋。
B>- Everybody|V has|O that one.=人人都做過這個夢。
A>- Not knowing what to say,|S I|V *bow*.=我不知道說什麼，就鞠了個躬。
B>- And then?=然後呢？
A>S They|V *clap*.|S They|V won't stop|V clapping.=他們拍手，拍個不停。
B>- That's nice!=那不錯啊！
A>- No.|S Waking up,|S I|V realised|N it was the rain.=不。醒來才發現，是下雨聲。
B>- On the roof?=屋頂的雨聲？
A>- On my bed.|S I|V forgot|N to shut the window.=落在我牀上。我忘了關窗。
B>- Were you wearing shoes?=那你有穿鞋嗎？
A>- I am now.|S The carpet|V is|C *soaking*.=現在穿了。地毯全濕了。`,
        w: [['bow', 21, ['鞠躬', '弓', '蝴蝶結'], 'on a stage|clap', '在台上，之後大家拍手：彎身鞠躬。'], ['clap', 22, ['拍手', '離開', '大笑'], 'I bow', '鞠躬之後，觀眾會做什麼？'], ['soaking', 22, ['濕透', '很軟', '很貴'], 'the rain', '雨打進來，地毯怎樣？']],
        q: [['夢裏他缺了什麼？', '鞋', '講稿', '觀眾', 3], ['拍手聲其實是什麼？', '雨聲', '鄰居', '鬧鐘', 9], ['他忘了做什麼？', '關窗', '穿鞋', '關燈', 11]] },
      { k: 'forum', t: '有人也會這樣嗎？', from: 'NightOwls', head: 'Falling in your sleep', heads: [['tess_g', '3:02 am', 211], ['Omar', '3:04 am', 187], ['DrLiu', '7:30 am', 640], ['tess_g', '3:11 am', 95]], pic: 'bed stairs', b: `
M Just as I was falling asleep,|S I|V *felt*|N myself fall off a step.=我快要睡着的時候，感覺自己踏空了一級樓梯。
S I|V woke|M with my leg kicking|- and|O my heart|V beating|M like a drum.|V Am|S I|C ill?=我醒來時腿在踢，心跳得像打鼓。我是病了嗎？

- Same here.|S I|V once kicked|O my husband|A out of bed.=我也是。有一次把丈夫踢了下牀。
S Having apologised,|S I|V did|O it|M again.=道歉之後，我又踢了一次。

- Good morning, all.|S This|V is|C very *common*,|- and|S it|V does no harm.=大家早。這很常見，沒有害處。
S Falling asleep,|S your muscles|V *relax*;|S now and then|S one of them|V jumps.=快睡着時，肌肉會放鬆；偶然有一塊會跳一下。
S Being tired|V makes|O it|C worse.|S So|V does|S coffee,|- and reading about it at three in the morning.=太累會更厲害。咖啡也會，半夜三點看這種文章也會。

- It is the next night.|S It|V is|C 3:11.|V *Go on*,|- ask me why I'm awake.=到了第二晚，3 時 11 分。來吧，問我為什麼還未睡。`,
        w: [['felt', 41, ['感覺到', '毛氈', '跌倒了'], 'myself fall', 'feel 的過去式：感覺自己跌下去。'], ['common', 29, ['常見', '危險', '有禮貌'], 'Same here', '別人也說「我也是」：很多人都有。'], ['relax', 22, ['放鬆', '變硬', '發痛'], 'Falling asleep', '快睡着的時候，肌肉會怎樣？'], ['Go on', 7, ['來吧', '繼續走', '打開'], 'ask me', '叫人做下去：來吧，問吧。']],
        q: [['她為什麼會醒？', '感覺自己踏空', '丈夫踢她', '電話響', 0], ['醫生怎樣說？', '常見，沒有害處', '要看急症', '少吃糖', 4], ['什麼會令情況更差？', '太累和咖啡', '放鬆', '喝水', 6]] },
      { k: 'news', t: '十一日沒有睡', head: 'The Boy Who Would Not Sleep', pic: 'awake264', b: `
M In December 1963,|S a 17-year-old in San Diego|V needed|O an idea|- for a school science *fair*.=1963 年 12 月，聖地牙哥一個 17 歲的男生，要為學校科學展想個題目。
S Randy Gardner|V decided to find out|N what happens to a person who does not sleep.=Randy Gardner 決定看看，一個人不睡覺會怎樣。

S Two school friends|V stayed|A with him,|- writing everything down.=兩個同學陪着他，把一切寫下來。
S A sleep doctor|V came|N to watch.=一位研究睡眠的醫生也特地來觀察。
S They|V *kept*|O him|V moving.|S They|V played|O games.=他們令他不停活動，又跟他玩遊戲。

M On the eleventh day,|S somebody|V asked|O him|N to count down from 100 in sevens.=第十一天，有人叫他由 100 開始，每次減七。
M Having reached 65,|S he|V stopped.=數到 65，他停了。
- Why?|S He|V could not remember|N what he was doing.=為什麼？他記不起自己在做什麼。

S He|V had been|C *awake*|M for 264 hours.=他已經 264 小時沒有睡。
- Then|S he|V slept|M for more than fourteen.=然後他睡了十四個多小時。

- Today|S the record books|V no longer accept|O this kind of record.|S It|V is|C too dangerous.=今天，紀錄大全已經不再接受這種紀錄，太危險了。
S Many years later,|S Mr Gardner|V found|N that he could not sleep.=很多年後，Gardner 先生發現自己失眠了。`,
        w: [['fair', 8, ['展覽會', '公平', '金髮的'], 'school science', '學校的科學 fair：擺出作品給人看的展覽會。'], ['kept', 26, ['令他一直', '留給他', '保存'], 'moving', 'keep 人 + ing：令他一直做下去。'], ['awake', 15, ['醒着', '離開', '生病'], 'does not sleep', '沒有睡：一直醒着。']],
        q: [['他為什麼不睡？', '為了學校科學展', '想拿獎金', '失眠', 0], ['數到 65 為什麼停？', '忘了自己在做什麼', '不懂數學', '睡着了', 7], ['為什麼不再接受這種紀錄？', '太危險', '沒有人看', '太多人做到', 10]] },
      { k: 'feat', t: '過關：看不懂自己寫的字', from: 'GREAT IDEAS', head: 'The Dream He Could Not Read', sub: 'He woke, wrote down the answer, and went back to sleep.', by: 'Ada Lindqvist', pic: 'loewix', pull: 'This time he did not trust the paper.', b: `
M A little over a hundred years ago,|S a scientist named Otto Loewi|V had|O a question.=一百多年前，一位名叫 Otto Loewi 的科學家有個疑問。
M How|V do|S *nerves*|V talk|- to the heart?=神經怎樣跟心臟說話？
S Most people|V believed|N it was done by electricity.|S He|V was not|C so sure.=大部分人相信是用電。他不太肯定。

M One night|S he|V woke up,|D an idea shining in his head.=有一晚他醒來，腦裏閃着一個念頭。
M Still half asleep,|S he|V wrote|O it|A on a small piece of paper|- and|V lay down|M again.=他半睡半醒，寫在一小張紙上，又躺下了。
M In the morning|S he|V looked|A at the paper.=早上，他看看那張紙。
S He|V could not read|O it.=他看不懂。

S He|V spent|O that whole day|V trying to remember|N what he had dreamed.=他一整天都在努力記起，自己夢見了什麼。
S He|V remembered|V writing|O something.|S He|V did not remember|N what.=他記得寫過東西，卻不記得寫了什麼。

M The next night,|M at three o'clock,|S the idea|V *returned*.=第二晚，三點鐘，那個念頭回來了。
M Not wishing to lose it again,|S he|V got up|- and|V went|A straight to his *laboratory*.=他不想再失去它，就起牀，直接去了實驗室。

S He|V took|O the hearts of two frogs,|- both of which were still beating.=他拿了兩隻青蛙的心臟，兩個都還在跳。
S He|V *slowed*|O the first heart|- by touching its nerve with electricity.=他用電碰第一個心臟的神經，令它慢下來。
- Then|S he|V took|O the *liquid*|D in which it had been lying|- and|V gave|O it|- to the second.=然後，他拿起泡着它的液體，加到第二個那裏。
S The second heart|V slowed down|- too.=第二個心臟也慢了下來。

- So|S the message|V was|C not only electric.|S It|V was|C a *chemical*, something in the water.=原來訊息不只是電，還有化學物質，就在水裏。
M In 1936|S he|V won|O the Nobel Prize, sharing it with an old friend.=1936 年，他得了諾貝爾獎，跟一位老朋友分享。

V Remember|N to keep a pen by your bed.=記得在牀邊放一枝筆。
- And|V try|V writing|C neatly.=還有，試試寫得整齊一點。`,
        w: [['nerves', 5, ['神經', '護士', '緊張的人'], 'talk to the heart', '連着心臟、傳訊息的東西：神經。'], ['returned', 44, ['回來了', '退貨', '轉彎'], 'The next night', 're- 是再：念頭又來一次。'], ['laboratory', 64, ['實驗室', '洗手間', '圖書館'], 'scientist', '科學家半夜起來，會直接去哪裏？'], ['slowed', 35, ['令它慢下來', '打開', '量度'], 'The second heart slowed down too', 'slow 平時是「慢」，這裏變了動作。'], ['liquid', 5, ['液體', '盒子', '電線'], 'something in the water', '心臟泡在裏面：水一樣的東西。'], ['chemical', 5, ['化學物質', '機器', '夢'], 'something in the water', '逗號後面解釋：在水裏的東西。']],
        q: [['第一晚為什麼沒有用？', '看不懂自己寫的字', '沒有寫下來', '紙不見了', 6], ['第二晚他怎樣做？', '立刻去實驗室', '寫得更清楚', '繼續睡', 10], ['第二個心臟為什麼也會慢？', '液體裏有化學物質', '被電碰到', '太冷', 15]] }
    ],
    wd: [
      { n: '身體在休息', w: ['consciousness|O|意識|She lost consciousness for a moment.|她有一刻失去了意識。', 'sensation|O|感覺；轟動|It is a strange sensation, like flying.|那感覺很奇怪，像飛一樣。', 'perception|O|感知；看法|Dreams change our perception of time.|夢會改變我們對時間的感覺。', 'reflection|O|倒影；反思|He did not know his own reflection.|他認不出自己的倒影。', 'belly|O|肚子|The cat sleeps on my belly.|貓睡在我的肚子上。', 'lap|O|（坐着時的）大腿|The baby slept in her lap.|嬰兒睡在她大腿上。', 'vein|O|靜脈；血管|I can see a blue vein in my hand.|我看到手上有一條藍色的血管。', 'flesh|O|肉；肌膚|The nail went into the flesh.|那口釘刺進了肉裏。'] },
      { n: '看醫生', w: ['diagnosis|O|診斷|The diagnosis was simple: no sleep.|診斷很簡單：睡眠不足。', 'medication|O|藥物|This medication makes you sleepy.|這種藥會令人想睡。', 'alcohol|O|酒精；酒|Alcohol makes your sleep worse.|酒會令你睡得更差。', 'addiction|O|上癮|His phone is an addiction.|他玩手機已經上癮。', 'nutrition|O|營養|Good nutrition helps you sleep.|營養好，就睡得好。', 'chronic|C|長期的（病）|She has chronic back pain.|她長期背痛。', 'psychological|C|心理的|The problem is psychological.|問題出在心理上。', 'regularly|M|定期地；經常|Go to bed regularly at eleven.|每晚固定十一點上牀。'] },
      { n: '怎樣的夢', w: ['bizarre|C|古怪的|I had a bizarre dream about cheese.|我做了一個關於芝士的怪夢。', 'meaningful|C|有意義的|Not every dream is meaningful.|不是每個夢都有意思。', 'realistic|C|逼真的；實際的|The dream was so realistic.|那個夢逼真極了。', 'magical|C|神奇的；魔法的|Snow makes the street magical.|雪令整條街變得神奇。', 'subtle|C|細微的|There is a subtle smell of smoke.|有一陣很淡的煙味。', 'divine|C|神聖的；極好的|This soup is divine.|這碗湯好喝極了。', 'endless|C|無盡的|I walked down an endless corridor.|我走在一條無盡的走廊上。', 'drowsy|C|昏昏欲睡的|Warm milk makes me drowsy.|熱牛奶令我想睡。'] },
      { n: '怎樣發生', w: ['temporarily|M|暫時|The lift is temporarily closed.|升降機暫時停用。', 'thoroughly|M|徹底地|He cleaned the room thoroughly.|他把房間徹底打掃了一遍。', 'seemingly|M|看來；似乎|The seemingly dead fish moved.|那條看來已經死了的魚動了。', 'briefly|M|短暫地；簡短地|She briefly opened one eye.|她張開一隻眼看了一下。', 'deliberately|M|故意地|He deliberately sang badly.|他故意唱得很難聽。', 'abruptly|M|突然地|The music stopped abruptly.|音樂突然停了。', 'vaguely|M|模糊地|I vaguely know him.|我對他有一點印象。', 'nightmare|O|惡夢|My nightmare is a Monday.|我的惡夢是星期一。'] }
    ],
    tl: { t: '睡着了，還是快要睡着？', tip: ['fall asleep 是一刻，be asleep 是一段', 'fell asleep 是睡着那一刻：一點。was asleep 是睡着的狀態：一條棒。kept waking up 是一次又一次：很多點。'], s: [
      ['She *was already asleep* when he came home.', '他回家時，她已經睡了。', ['sleep:b24-64 home:d46', 'sleep:b50-70 home:d46', 'sleep:d20 home:d46'], 0, 'was asleep 是一段時間：他回來時，棒已經開始了。'],
      ['She *fell asleep* when he started singing.', '他一開始唱歌，她就睡着了。', ['sleep:b16-60 sing:d44', 'sing:d42 sleep:d48', 'sleep:d28 sing:d48'], 1, 'fell asleep 是一刻。先有歌聲，接着睡着。'],
      ['The baby *kept waking up* all night.', '嬰兒整晚不停地醒。', ['wake:d38', 'wake:b18-60', 'wake:r18-60'], 2, 'kept waking：一次又一次，所以有很多點。'],
      ['I *have been awake* since three.', '我由三點醒到現在。', ['awake:b28-70', 'awake:b28-46', 'awake:d28'], 0, 'have been 加 since：由三點一直到現在。'],
      ['I *was about to fall asleep* when the phone rang.', '我正要睡着，電話就響了。', ['sleep:b20-60 phone:d44', 'sleep:g52 phone:d44', 'phone:d28 sleep:d48'], 1, 'was about to 是差一點：沒有睡成，所以是虛線。'],
      ['By the morning, he *had slept* for ten hours.', '到早上，他已經睡了十小時。', ['sleep:b48-70 morning:d46', 'sleep:d22 morning:d48', 'sleep:b16-48 morning:d48'], 2, 'had slept for ten hours：到早上為止的一條棒。']] },
    jb: { t: 'sleeping 的六份工作', tip: ['先看它站在哪裏', '前面有 is，就是正在做；站在名詞前面，就是形容它；站在主角的位置，就是一件事的名字；有逗號隔開，就是背景。'], s: [
      ['The baby is *sleeping*.', '嬰兒正在睡。', ['正在做', '一件事的名字', '用來做什麼'], 'The baby is asleep now.', '前面有 is：此刻正在做。'],
      ['*Sleeping* is my hobby.', '睡覺是我的興趣。', ['一件事的名字', '正在做', '同時發生的背景'], 'My hobby is sleep.', '後面是 is：sleeping 站在主角的位置。'],
      ['Do not wake the *sleeping* dog.', '不要弄醒那隻睡着的狗。', ['形容後面的東西', '用來做什麼', '正在做'], 'The dog is asleep. Leave it.', '站在 dog 前面：說是怎樣的狗。'],
      ['He bought a *sleeping* bag.', '他買了一個睡袋。', ['用來做什麼', '形容後面的東西', '一件事的名字'], 'It is a bag to sleep in.', '袋不會睡覺：是用來睡的袋。'],
      ['I found her *sleeping* on the stairs.', '我發現她睡在樓梯上。', ['她當時的狀態', '用來做什麼', '一件事的名字'], 'I found her. She was asleep there.', 'found 加人加 -ing：發現他那時在做什麼。'],
      ['He missed his stop, *sleeping* like a stone.', '他睡得像石頭，坐過了站。', ['同時發生的背景', '一件事的名字', '形容後面的東西'], 'He missed it because he was asleep.', '逗號後面：同時在發生的事。']] },
    fl: { t: 'to 和 -ing，差很遠', tip: ['to 向前看，-ing 向後看', 'to 說還未做的事，-ing 說做過或者正在做的事。所以 remember to 是記得去做，remember doing 是記得做過。'], s: [
      ['I _ the letter.', '沒有忘記，已經寄出了。', ['remembered to post', 'remember posting', 'forgot to post'], ['記得去寄，寄了', '腦裏記得寄過的情景', '忘了寄'], 'remembered to：記得去做，而且做了。'],
      ['He stopped _.', '他戒了煙，很久沒有抽了。', ['smoking', 'to smoke', 'for a smoke'], ['不再抽煙', '停下來去抽煙', '停下來抽一口煙'], 'stop 加 -ing：不再做這件事。'],
      ['I _ early.', '每天都早起，已經不覺得辛苦。', ['am used to getting up', 'used to get up', 'tried to get up'], ['習慣了早起', '以前早起，現在不是', '努力試過早起'], 'am used to 加 -ing：習慣了。'],
      ['My uncle is _.', '他一說話，大家就想睡。', ['boring', 'bored', 'tired'], ['他令人覺得悶', '他自己覺得悶', '他很累'], '-ing 是令人有這感覺；-ed 是自己有這感覺。'],
      ['He is _ today.', '他平時很好，今天偏偏不合作。', ['being difficult', 'difficult to hear', 'having difficulty'], ['此刻故意為難人', '聲音很難聽清楚', '遇到困難'], 'is being：不是一向這樣，是此刻這樣做。'],
      ['I regret _ you.', '早知道就不說。', ['telling', 'not telling', 'having to tell'], ['後悔告訴了你', '後悔沒有告訴你', '很抱歉要告訴你'], 'regret 加 -ing：後悔做過的事。']] }
  });
})(window.ENG_ROUTE);
/* 第 107、108 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.spans[n] = m.tl; R.jobs[n] = m.jb; R.flips[n] = m.fl; };

  /* ═════ 第 107 站 抉擇 ═════ */
  S(107, {
    st: { n: '抉擇', can: '看得懂「早知道」和「如果那時」：什麼真的發生了，什麼只是想像，現在又變成怎樣', st: [111], art: 's107',
      more: ['如果那時…現在就…兩個時間一起看', '沒有 if，也可以是如果', 'need not have 是其實不必'] },
    tr: { n: '假如是一面鏡子', idea: '看到 would have、wish、if only、had I，就是說跟事實相反的事。把整句反過來，就是真相：「如果你提醒過我，我就不會忘」，真相是你沒有提醒，我忘了。真相知道了，不認識的字也猜得到。',
      ex: ['If the rope had not *snapped*, he would be safe.', '反過來：繩真的 snapped 了，所以他不安全。snapped 就是斷了。', 'had not|he would be safe'],
      l: [
        { n: '反過來，就是事實', s: [
          ['If the rope had not *snapped*, he would be safe now.', '如果繩沒有斷，他現在就安全了。', ['斷了', '變長了', '很便宜'], 'would be safe', '反過來：繩真的這樣了，所以他不安全。'],
          ['I wish I had not been so *stingy*. She paid for everything.', '真希望我當時沒有那麼小氣。全部是她付錢。', ['小氣', '大方', '勤力'], 'She paid for everything', '反過來：我當時真的這樣。全部是她付錢，我小氣。'],
          ['Had it not been for the *fog*, we would have seen the coast.', '要不是有霧，我們就看得到海岸。', ['霧', '燈塔', '地圖'], 'would have seen', '反過來：沒看到海岸。擋住視線的東西。'],
          ['If only he had *apologised*, she would still be his friend.', '他有道歉的話，她就仍然是他的朋友。', ['道歉', '生氣', '搬家'], 'still be his friend', '反過來：他沒有這樣做，所以失去朋友。'],
          ['But for her *warning*, we would have walked into the hole.', '要不是她提醒，我們就走進洞裏了。', ['警告', '午餐', '鞋'], 'would have walked into the hole', '反過來：沒有跌進去，因為她先說了。'],
          ['If I were less *clumsy*, we would still have six cups.', '如果我沒有那麼笨手笨腳，杯還有六隻。', ['笨手笨腳', '聰明', '口渴'], 'still have six cups', '反過來：現在沒有六隻了，被我打破了。']] },
        { n: '真相在哪一邊', s: [
          ['You need not have *hurried*. The train is two hours late.', '你其實不用趕。火車遲了兩小時。', ['趕快', '買票', '哭'], 'two hours late', 'need not have：做了才知不必。火車遲到，趕也沒有用。'],
          ['He could have *drowned*. Luckily, the dog could swim.', '他差點淹死。幸好那隻狗會游水。', ['淹死', '贏了', '睡着'], 'Luckily|could swim', 'could have：差點發生，但沒有。要會游水才救得到。'],
          ['She would rather *starve* than eat his soup again.', '她寧願餓着，也不再喝他的湯。', ['捱餓', '付錢', '唱歌'], 'than eat his soup', '跟 eat 相反的那一邊：不吃，就是餓。'],
          ['Were it not so *steep*, old people could walk up this street.', '要不是這麼斜，老人家就走得上這條街。', ['陡斜', '平坦', '漂亮'], 'could walk up', '反過來：老人走不上去，因為太斜。'],
          ['If I had *saved* some bread, we would have something to eat now.', '如果我留下一些麵包，現在就有東西吃。', ['留下', '救了', '扔掉'], 'something to eat now', '反過來：沒有留，所以現在沒得吃。這裏不是救人。'],
          ['I should have known he was *bluffing*. He had no cards at all.', '我早該知道他在虛張聲勢，他手上什麼好牌也沒有。', ['虛張聲勢', '說真話', '睡着了'], 'had no cards', '真相是他什麼也沒有，卻裝作有：嚇人的。']] }] },
    tx: [
      { k: 'forks', t: '要不要搬去那個島？', from: 'PAGE 1', head: 'Should I take the job on the island?', sides: ['YES', 'NO'], b: `
- No boss.|- No traffic.|- No neighbours.=沒有老闆，沒有塞車，沒有鄰居。
S I|V would finally write|O my book.=我終於可以寫我的書。
S Mum|V would be|C proud.=媽媽會很自豪。

- No neighbours.|- No shop.|- No doctor.=沒有鄰居，沒有商店，沒有醫生。
S The ferry|V comes|M *twice* a month.=渡輪一個月來兩次。
S I|V would miss|O Leo.|S He|V *gets* seasick.=我會想念 Leo。他會暈船。

S If I were braver,|S I|V would already be packing.=如果我勇敢一點，早就在收拾行李了。
M Had I asked Leo,|S I|V would know|N what he thinks.=如果問過 Leo，我就知道他怎樣想。
- (Asked him.|S He|V said:|S "Do|V they *need* a cook?")=（問了。他說：「那裏要不要廚師？」）`,
        w: [['twice', 49, ['兩次', '早上', '兩個人'], 'No shop', 'tw- 跟 two 是一家：兩次。'], ['gets', 8, ['變得', '拿到', '明白'], 'seasick', 'get 加一種狀態：變成那樣，即是暈船。'], ['need', 41, ['需要', '知道', '喜歡'], 'a cook', '問那裏缺不缺廚師：他想一起去。']],
        q: [['哪一樣同時是好處和壞處？', '沒有鄰居', '渡輪', 'Leo', 3], ['為什麼怕 Leo 不來？', '他會暈船', '他討厭她', '他沒有錢', 5], ['Leo 最後那句是什麼意思？', '他想一起去', '他肚子餓', '他不准她去', 8]] },
      { k: 'talk', t: '那時轉左就好了', av: 'f1', pic: 'map car', vo: 'fm', b: `
A>- If you had turned left,|S we|V would be|A there|M by now.=你那時轉左的話，我們現在已經到了。
B>- If you had said "left",|S I|V would have turned left.=你那時說「左」的話，我就會轉左。
A>S I|V *pointed*!=我有用手指！
B>S I|V was driving!=我在開車！
A>V Should|S we|V ask|O someone?=要不要問人？
B>S There|V is|C only a cow.=只有一隻牛。
A>- I wish I had brought the map.=早知道就帶地圖。
B>- I wish I had brought lunch.=早知道就帶午飯。
A>- ... Were you to open the back,|S you|V might find|O a *basket*.=……假如你打開車尾，也許會找到一個籃子。
B>- You packed lunch?=你準備了午飯？
A>- This morning, at six.|- While you were *looking for* your keys.=今早六點，你在找車匙的時候。
B>- If we weren't lost,|S I|V would kiss|O you.=要不是迷了路，我會吻你一下。
A>- We're lost.|S The cow|V isn't|C in a *hurry*.=迷路就迷路吧。那隻牛也不趕時間。`,
        w: [['pointed', 54, ['用手指', '尖的', '得分'], 'I was driving', '沒有說話，用手指着方向。'], ['basket', 32, ['籃子', '籃球', '狗'], 'lunch', '放午飯的東西，在車尾。'], ['looking for', 7, ['尋找', '望着', '照顧'], 'your keys', 'look for 是找：找車匙。'], ['hurry', 22, ['趕時間', '生氣', '農場'], 'We\'re lost', '迷了路也不用急，牛也不急。']],
        q: [['為什麼沒有轉左？', '她只用手指，沒有說', '路封了', '牛擋住', 2], ['車尾有什麼？', '午飯', '地圖', '車匙', 8], ['最後她想怎樣？', '不急，先留下來', '立刻回家', '問那隻牛', 12]] },
      { k: 'letter', t: '寫給我差點嫁了的人', from: 'Rosa Whitlock', sub: 'Platform 4, 1987', pic: 'train heart', b: `
- Dear Henry,=Henry：
S You|V will not remember|O me.|- Or perhaps you will.=你不會記得我。也許會。
M In 1987|S you|V asked|O me|O a question|A on Platform 4.|S A train|V was coming in.=1987 年，你在四號月台問了我一個問題。有火車正在進站。
S I|V *nodded*|- and|V smiled,|N as one does.|S I|V had not heard|O a word.=我點頭微笑，就像平常那樣。其實我一個字也聽不到。

S You|V looked|C so happy.|- Then|S you|V ran|N to *catch* your train.=你看來很高興，然後跑去趕火車。
S My sister|V was standing|A behind me.|M Years later|S she|V told|O me|N what you had asked.=我姐姐就站在我後面。多年後她才告訴我，你問了什麼。

M Had I heard you,|S I|V would have said|O no.=如果那時聽到，我會說不。
M Had I known you better,|S I|V would have said|O yes.=如果那時跟你熟一點，我會說好。
S I|V have been|C very happy.|S I|V hope|N you have too.=我一直過得很幸福，希望你也是。
- But|S I|V do wonder|N what you told your mother.=不過我真的很想知道，你怎樣跟你媽媽說。
- With love, and an *apology*,=送上祝福，還有一句對不起，
- Rosa=Rosa`,
        w: [['nodded', 54, ['點頭', '逃走', '哭了'], 'and smiled', '跟微笑一起做的動作，令他以為是「好」。'], ['catch', 8, ['趕上', '捉住', '感染'], 'your train', 'catch 火車：不是捉，是趕得上。'], ['apology', 48, ['道歉', '照片', '婚禮'], 'I had not heard a word', '她令他誤會了，所以送上這個。']],
        q: [['他當年問的是什麼？', '嫁給他好嗎', '幾點了', '火車去哪裏', 2], ['她為什麼點頭？', '聽不到，只是禮貌', '她答應了', '她認識他', 3], ['如果那時聽得到，她會怎樣答？', '不好', '好', '問姐姐', 6]] },
      { k: 'news', t: '賣掉十分之一個蘋果', head: 'The Third Man at Apple', pic: 'wayne10', b: `
M On 1 April 1976,|S three men|V started|O a small company|D called Apple.=1976 年 4 月 1 日，三個人開了一間叫 Apple 的小公司。
S You|V know|O two of them.|S The other|V was|C Ronald Wayne.=其中兩個你認識。另一個叫 Ronald Wayne。

S He|V wrote|O the contract.|S He|V drew|O the first *logo*.|S One tenth of the company|V was|C his.=他寫了合約，畫了第一個標誌。公司的十分之一是他的。
M Twelve days later,|S he|V left.=十二天後，他退出了。

- Why?|S The company|V had to *borrow*|O money.=為什麼？因為公司要借錢。
M If the business had failed,|S the other two|V would have lost|O very little.=如果生意失敗，另外兩個人沒什麼可以輸。
S He|V was|C older,|- and|S he|V owned|O things.=他年紀大一點，有些家產。
S He|V had seen|O a company of his own|V fail|M before.=他見過自己的公司倒閉。

S He|V was paid|O $800,|- and|M later|O $1,500 more.=他收了八百元，後來再收一千五百。
M Had he kept his share,|S it|V would now be worth|O many *billions*.=如果他留着那一份，現在會值很多個十億。

V Does|S he|V wish|N he had stayed?|- No, he says.=他後悔離開嗎？他說不。
S He|V made|O the best choice he could|- with what he knew then.=他說，以當時所知，那已是最好的決定。
S There|V is|C one thing|D he wishes he had not sold:|- his copy of the contract.|S He|V got|O $500|- for it.=有一樣東西，他但願沒有賣：他那份合約。他只賣了五百元。
M In 2011,|S a copy|V was sold|- for more than a million and a half.=2011 年，有一份以超過一百五十萬元賣出。`,
        w: [['logo', 5, ['標誌', '木頭', '電腦'], 'drew the first', '為公司畫出來的東西：標誌。'], ['borrow', 75, ['借入', '借出', '埋葬'], 'money|failed', '生意失敗就要還：他們向別人借錢。'], ['billions', 73, ['十億', '獎牌', '帳單'], 'many|$800', '跟 million 一家，更大：十億。']],
        q: [['他為什麼退出？', '怕生意失敗要還債', '跟另外兩個吵架', '想開另一間', 6], ['他後悔退出嗎？', '不後悔', '非常後悔', '文章沒有說', 10], ['他後悔的是什麼？', '賣掉合約', '畫了標誌', '借了錢', 12]] },
      { k: 'feat', t: '過關：要不要換一道門', from: 'THINK TWICE', head: 'Three Doors, One Car, Ten Thousand Letters', sub: 'The question looked easy. That was the trouble.', by: 'Priya Nand', pic: 'threedoors', pull: 'You are wrong, they wrote. She was not.', b: `
V Imagine|O a game on television.|S There|V are|C three doors.=想像一個電視遊戲，有三道門。
A Behind one|V is|S a car.|A Behind each of the others|V is|S a *goat*.=一道門後面是汽車，另外兩道後面各有一隻山羊。
S You|V choose|O door one.=你選了一號門。

S The *host*|V knows|N where the car is.=主持人知道汽車在哪裏。
S He|V opens|O another door, always one with a goat.=他打開另一道門，而且一定是有山羊的那道。
- Then|S he|V asks:|V would|S you|V like|V to *switch*?=然後他問：你要換嗎？

S Most people|V say|N it makes no difference.=大部分人說沒有分別。
S Two doors|V are left,|- so|S it|V must be|C half and half.=剩下兩道門，所以一定是一半一半。

M In 1990|S a reader|V sent|O this question|- to Marilyn vos Savant,|- who wrote for a Sunday magazine.=1990 年，一位讀者把這題寄給一本星期日雜誌的專欄作家 Marilyn vos Savant。
- Yes, she answered.|- Always switch.=她回答：要，永遠都要換。

S About ten thousand people|V wrote|N to tell her she was wrong.=大約一萬人寫信說她錯了。
S Nearly a thousand of them|V had|O a *doctorate*.=當中接近一千人有博士學位。
M Had she been wrong,|S it|V would have been|C a very bad week.=如果她真的錯了，那個星期就很難過。

- She was right.|V Think|- of it|- this way.=她是對的。這樣想吧。
S Your first choice|V is|C right|M one time in three.=你第一次選中的機會，是三分之一。
- So|S two times in three|S the car|V is|A behind one of the other doors.=所以有三分之二機會，汽車在另外兩道門後面。
S The host|V has just shown|O you|O which of them it is not.=主持人剛剛告訴了你，不是哪一道。

M If you switch,|S you|V win|M two times in three.=換的話，三次會贏兩次。
S You|V need not believe|O her.|V Take|O three cups and a *coin*,|- and|V play|O it|M fifty times.=你不必相信她。拿三隻杯和一枚硬幣，玩五十次。
S You|V will wish|N you had switched.=你會但願自己有換。`,
        w: [['goat', 92, ['山羊', '外套', '船'], 'Behind each of the others', '不是大獎的那些：一隻動物。跟 coat 差一個字母。'], ['host', 8, ['主持人', '主人家', '醫院'], 'a game on television', '電視遊戲裏開門、問問題的人。'], ['switch', 8, ['換', '開關', '鞭子'], 'Two doors are left', '剩下兩道門：要不要換另一道？'], ['doctorate', 48, ['博士學位', '醫生', '病'], 'wrong', '-ate 是學位，讀到最高：博士。'], ['coin', 5, ['硬幣', '角落', '咖啡'], 'three cups', '自己在家試：杯下面藏一枚小東西。']],
        q: [['主持人會打開哪一道門？', '一定是有山羊的', '隨便一道', '有汽車的', 4], ['那一萬人說得對嗎？', '不對', '對', '一半對', 13], ['換門的話，贏的機會是多少？', '三分之二', '一半', '三分之一', 17]] }
    ],
    wd: [
      { n: '作決定', w: ['consideration|O|考慮；體諒|After long consideration, he said no.|他考慮了很久，說不。', 'criteria|O|標準；準則|My only criteria are soft and cheap.|我的準則只有柔軟和便宜。', 'preference|O|偏好|Do you have a preference, tea or coffee?|茶或咖啡，你比較喜歡哪樣？', 'dilemma|O|兩難|It is a dilemma: two cakes, one plate.|真是兩難：兩個蛋糕，一隻碟。', 'uncertainty|O|不確定|She does not like uncertainty.|她不喜歡不確定的事。', 'probability|O|機會率|The probability of rain is high.|下雨的機會很高。', 'confusion|O|混亂；困惑|There was some confusion about the time.|大家對時間有點混亂。', 'outcome|O|結果|Nobody knows the outcome yet.|還未有人知道結果。'] },
      { n: '人生的路口', w: ['profession|O|職業；專業|Cooking is an old profession.|做菜是門古老的專業。', 'bankruptcy|O|破產|The shop is close to bankruptcy.|那家店快要破產。', 'prospect|O|前景|The prospect of a Monday is sad.|想到星期一快來，就覺得難過。', 'threshold|O|門檻；開端|He stopped at the threshold.|他停在門檻前。', 'boundary|O|界線|The wall is the boundary.|那道牆就是界線。', 'privilege|O|特權；榮幸|It is a privilege to meet you.|能認識你，是我的榮幸。', 'instinct|O|本能；直覺|Her instinct was to run.|她本能地想逃跑。', 'addition|O|加上；新增的人或物|The dog is a new addition to the family.|狗是家裏的新成員。'] },
      { n: '怎樣的選擇', w: ['crucial|C|關鍵的|The next minute is crucial.|下一分鐘很關鍵。', 'critical|C|批評的；關鍵的|My mother is critical of my hair.|媽媽對我的頭髮諸多批評。', 'vulnerable|C|脆弱的；易受傷的|The young birds are vulnerable.|幼鳥很容易受傷。', 'unnecessary|C|不必要的|That was an unnecessary joke.|那個笑話是多餘的。', 'rational|C|理性的|Love is not always rational.|愛不一定理性。', 'bold|C|大膽的；粗體的|It was a bold choice of hat.|選這頂帽子真大膽。', 'competitive|C|競爭激烈的；好勝的|He is competitive, even at breakfast.|他很好勝，連吃早餐也是。', 'unfortunate|C|不幸的|It was an unfortunate haircut.|那次剪髮真不幸。'] },
      { n: '做，還是不做', w: ['proceed|V|繼續進行|Please proceed to gate nine.|請前往九號閘口。', 'quit|V|辭職；放棄|He quit his job and bought a boat.|他辭了職，買了一條船。', 'hire|V|聘用；租用|They hired a cook for the island.|他們為小島請了一位廚師。', 'intend|V|打算|I intend to sleep until noon.|我打算睡到中午。', 'eliminate|V|消除；淘汰|First, eliminate the wrong answers.|先刪去錯的答案。', 'engage|V|吸引；參與|The story engages even small children.|那個故事連小孩也吸引。', 'necessarily|M|必然地|Cheap is not necessarily bad.|便宜不一定差。', 'moreover|M|而且|It is late; moreover, it is raining.|很晚了，而且在下雨。'] }
    ],
    tl: { t: '發生了，還是只是想像？', tip: ['虛線的圈，是沒有發生的事', 'would have、should have、wish I had 說的都是以前，但沒有真的發生。would later 就不同：站在那時向前看，後來真的發生了。'], s: [
      ['If I had turned left, I *would have met* him.', '如果那時轉左，我就會遇見他。', ['turn:d28 meet:d46', 'turn:g28 meet:g46', 'turn:g78 meet:g92'], 1, 'had turned、would have met：都在以前，都沒有發生。'],
      ['You *should have told* me.', '你早就應該告訴我。', ['tell:g44', 'tell:d44', 'tell:d86'], 0, 'should have told：應該說，但沒有說。'],
      ['He said yes. He *would later regret* it.', '他答應了。他後來會後悔。', ['regret:d20 yes:d44', 'yes:d26 regret:g52', 'yes:d24 regret:d52'], 2, 'would later 是站在那時看將來：先答應，後來真的後悔。'],
      ['We *were about to sign* when she called.', '我們正要簽名，她就打來了。', ['call:d44 sign:g52', 'sign:d38 call:d50', 'call:d26 sign:b34-60'], 0, 'were about to：快要做，還未做，就被打斷。'],
      ['I wish I *had bought* it.', '早知道就買了它。', ['buy:d38', 'buy:g88', 'buy:g38'], 2, 'wish 加 had bought：以前沒有買，現在後悔。'],
      ['By the time he asked, she *had chosen*.', '他問的時候，她已經選好了。', ['ask:d30 choose:d52', 'choose:d28 ask:d50', 'choose:g30 ask:d50'], 1, 'had chosen 更早，而且真的發生了：實心的點。']] },
    jb: { t: 'had 的六份工作', tip: ['had 後面是什麼', '後面是一件東西，就是擁有或者吃喝；後面是過去分詞，就是更早已經；後面是 to，就是必須；站在句頭，就是代替 if。'], s: [
      ['She *had* two choices.', '她有兩個選擇。', ['擁有', '更早已經', '一定要'], 'Two choices were open to her.', '後面是一件東西：擁有。'],
      ['She *had* already chosen when he asked.', '他問的時候，她已經選好了。', ['更早已經', '擁有', '代替「如果」'], 'First she chose. Then he asked.', '後面是 chosen：比 asked 更早。'],
      ['She *had* to choose before noon.', '她一定要在中午前選好。', ['一定要', '擁有', '叫別人做'], 'There was no other way.', '後面是 to choose：沒得避。'],
      ['*Had* she chosen the sea, she would be a captain now.', '如果她當時選了大海，現在就是船長。', ['代替「如果」', '更早已經', '一定要'], 'If she had chosen the sea, she would be a captain.', '站在句頭，後面不是問號：就是 if。'],
      ['She *had* her son choose for her.', '她叫兒子替她選。', ['叫別人做', '擁有', '更早已經'], 'She told her son to choose.', 'had 加人加動詞：叫他做。'],
      ['She *had* a cup of tea and thought about it.', '她喝了一杯茶，想了一想。', ['吃喝', '一定要', '代替「如果」'], 'She drank some tea.', 'have 加吃的喝的：吃、喝。']] },
    fl: { t: '不准，還是不必？', tip: ['must、need、should 加 have', 'must not 是不准，need not 是不必；must have 是我猜一定，should have 是應該但沒有，need not have 是做了才知不必。'], s: [
      ['You _ tell him.', '說不說都可以，隨你。', ['don\'t have to', 'must not', 'should'], ['不必', '不准', '應該'], 'don\'t have to：沒有這個需要，但可以做。'],
      ['She _ taken the job.', '她今天穿着那家公司的制服。', ['must have', 'should have', 'could have'], ['我猜她一定接了', '應該接，但沒有', '本來可以接'], 'must have：看到證據，猜一定是這樣。'],
      ['You _ brought food.', '桌上已經放滿了，你又帶來一袋。', ['need not have', 'should have', 'cannot have'], ['其實不必，但帶了', '應該帶，但沒有', '不可能帶了'], 'need not have：做了才知道不必。'],
      ['_ it rains, we will go.', '天氣怎樣也照去。', ['Even if', 'Only if', 'Unless'], ['就算下雨也去', '下雨才去', '不下雨才去'], 'even if 是「就算」：不影響。'],
      ['I would rather _.', '你不要走，好嗎？', ['you stayed', 'stay', 'not stay'], ['想你留下', '我自己想留下', '我自己不想留下'], 'would rather 後面有 you：說的是你。'],
      ['He _ swim when he was four.', '他四歲已經會游水。', ['could', 'had to', 'would not'], ['會，有這個能力', '被逼', '不肯'], 'could 是以前有這個能力。']] }
  });

  /* ═════ 第 108 站 魔術 ═════ */
  S(108, {
    st: { n: '魔術', can: '看得懂倒轉說、加強說、雖然但換了次序的句子：先找回主角和動作，再讀語氣', st: [112], art: 's108',
      more: ['句頭有 not once、only，動詞先走', 'do、did 是「真的」', 'Hard as he tried 是雖然很努力'] },
    tr: { n: '兩句一對', idea: '好的作者喜歡把兩句排成一對，字的位置一模一樣。一句你看得懂，另一句就有答案：同一個位置的字，不是相同，就是相反。分號、not…but、some…others，都是兩句一對的記號。',
      ex: ['Some men hide their fear; others *flaunt* it.', 'hide 和 flaunt 在同一個位置，some 對 others：一個藏起來，一個拿出來給人看。', 'hide|others'],
      l: [
        { n: '同一個位置，相反', s: [
          ['Some men hide their fear; others *flaunt* it.', '有些人藏起恐懼，有些人拿來炫耀。', ['拿出來炫耀', '收起來', '吃掉'], 'hide|others', '跟 hide 同一個位置，some 對 others：相反。'],
          ['The hand is slow; the eye is *slower*. That is magic.', '手很慢，眼更慢，這就是魔術。', ['更慢', '更快', '更漂亮'], 'The hand is slow|That is magic', '眼跟不上手，魔術才成功：比 slow 更 slow。'],
          ['He came in a fool and went out a *sage*.', '他進來時是個傻瓜，出去時成了智者。', ['智者', '小偷', '小丑'], 'came in a fool', 'came in 對 went out，fool 對 sage：傻變聰明。'],
          ['In public he was calm; in private he was *frantic*.', '他在人前很冷靜，私下卻急得發瘋。', ['急得發瘋', '很安靜', '很有錢'], 'calm|in private', 'public 對 private：相反，所以跟 calm 相反。'],
          ['The trick is old, but the smile is *fresh*.', '魔術是舊的，笑容卻是新鮮的。', ['新鮮的', '很累的', '假的'], 'old, but', 'old 後面有 but：相反。'],
          ['She did not whisper the word; she *bellowed* it.', '她不是低聲說那個字，是大吼出來。', ['大吼', '寫下', '忘記'], 'did not whisper', 'not 這樣，而是那樣：跟輕聲相反。']] },
        { n: '同一個位置，差不多', s: [
          ['The crowd gasped, the children *shrieked*, and the dog barked.', '觀眾倒抽一口氣，小孩尖叫，狗也吠了。', ['尖叫', '睡着', '付錢'], 'gasped|barked', '三件事排在一起，都是發出聲音。'],
          ['No strings, no mirrors, no *wires*: just two hands.', '沒有繩，沒有鏡，沒有鐵線，只有一雙手。', ['鐵線', '觀眾', '晚飯'], 'strings|mirrors', '三個 no 排在一起：都是變魔術會用的工具。'],
          ['He can make a coin vanish, a card *evaporate*, a rabbit disappear.', '他能令硬幣消失，紙牌蒸發，兔子不見。', ['不見了', '變大', '起火'], 'vanish|disappear', '三件事同一個位置：都是不見了。'],
          ['To watch is easy; to copy is hard; to *invent* is rare.', '看很容易，模仿很難，創造就更罕有。', ['創造', '離開', '忘記'], 'To watch|to copy', '看、抄、再上一級：自己想出來。'],
          ['She bent the spoon, twisted the fork and *warped* the knife.', '她弄彎匙，扭曲叉，又令刀變了形。', ['弄變形', '洗乾淨', '買下'], 'bent|twisted', '三件餐具，同一類動作。'],
          ['It was not luck, it was not chance, it was not a *fluke*.', '那不是運氣，不是碰巧，也不是僥倖。', ['僥倖', '魚', '錯誤'], 'luck|chance', '三個 it was not：三個差不多的字。']] }] },
    tx: [
      { k: 'playb', t: '只演一晚！', from: 'THE ALBION THEATRE', head: 'PROFESSOR MIDNIGHT', on: 'Saturday 9 March, at eight', acts: ['THE EMPTY BIRDCAGE', 'THE LADY WHO FLOATS', 'THE LAST BOX'], b: `
M Never before|V has|S a bird|V gone in|- as one|- and|V come out|- as twelve.=以前從未有一隻鳥進去，出來變成十二隻。
M Not once|V will|S you|V see|O his hands *move*.=你一次也不會看見他的手動。

M Hard as you look,|S you|V will find|O no strings.=無論你怎樣用力看，也找不到繩。
S The lady|V does float.|S She|V also *does* the tickets.=那位女士真的會浮起來。她還負責賣票。

M Only when the clock strikes ten|V will|S the box|V be opened.=直到鐘敲十下，箱子才會打開。
S Last year|S a man from the third row|V *stepped* inside.|S His wife|V is|M still|V waiting.=去年，第三行一位男士走了進去。他太太還在等。
- Children half price.|- Wives may not choose the box.=小童半價。太太們不可以替丈夫選箱子。`,
        w: [['move', 5, ['動', '搬家', '電影'], 'his hands', '手快得你看不見它動。'], ['does', 8, ['負責', '加強：真的', '跳舞'], 'the tickets', 'do 後面跟着工作：她負責賣票。'], ['stepped', 54, ['走進', '逃走', '跳舞'], 'inside', 'step 是一步：走了進去。']],
        q: [['那位女士做多少份工作？', '兩份', '一份', '三份', 3], ['箱子什麼時候打開？', '十點', '八點', '三月', 4], ['去年那位男士怎樣了？', '還未出來', '坐在第三行', '賣票', 5]] },
      { k: 'talk', t: '請選一張牌', av: 'man', pic: 'cards hand', vo: 'mg', b: `
A>V Choose|O a card.|V Don't show|O me.=選一張牌，不要給我看。
B>- Done.=選好了。
A>- Now|V put|O it|M back.|S I|V will not look.=現在放回去，我不會看。
B>S You|V did look.=你真的有看。
A>- I did not.=我沒有。
B>- You did.|S I|V saw|O you|V look.=你有。我看到你看。
A>- ... Is this your card?|- The seven of hearts?=……這張是你的牌嗎？紅心七？
B>- No.=不是。
A>- Strange as it sounds,|S that|V is|M never|C wrong.=說來奇怪，這一招從來不會錯。
B>V Look|A in your *pocket*.=看看你的口袋。
A>- My pocket?|- ... The queen of clubs!|- How did you...?=我的口袋？……梅花皇后！你怎樣……？
B>- So busy were you with my hands|N that you forgot your own.=你只顧着看我的手，忘了自己的手。
A>S You|V 're|C a *magician*!=你是魔術師！
B>- I'm a *dentist*.|S People|V never watch|O my hands.|V Open|C wide.=我是牙醫。人們從不看我的手。張開嘴。`,
        w: [['pocket', 5, ['口袋', '火箭', '包裹'], 'Look in your', '在他身上，可以藏一張牌的地方。'], ['magician', 48, ['魔術師', '音樂家', '磁石'], 'How did you', 'magic 加 -ian：變魔術的人。'], ['dentist', 48, ['牙醫', '警察', '學生'], 'Open wide', '最後一句叫人張開嘴：牙醫。']],
        q: [['第一個人真的沒有偷看嗎？', '有偷看', '沒有', '文章沒有說', 5], ['紅心七是她的牌嗎？', '不是', '是', '她忘了', 7], ['她為什麼做得到？', '他只顧看她的手', '她有兩副牌', '他幫忙', 11]] },
      { k: 'mail', t: '兔子的辭職信', from: 'Snow (the rabbit)', sub: 'I am leaving the hat', pic: 'hat heartx', b: `
- Dear Professor Midnight,=Midnight 教授：
M Much as I love the stage,|S I|V can no longer work|A in a hat.=我雖然很愛舞台，但不能再在帽子裏工作了。
M For nine years|S you|V have pulled|O me|A out by the *ears*.=九年來，你都抓着耳朵把我拉出來。
M Not once|V did|S you|V ask|N if it hurt.|S It|V does hurt.=你一次也沒有問過痛不痛。真的會痛。
M Only last night|V did|S I|V read|O the *poster*.|S It|V says|O "and a rabbit".=直到昨晚，我才看到海報。上面寫着「還有一隻兔子」。
S I|V do have|O a name.=我是有名字的。
- So|C tired|V am|S I of carrots|N that I dream of cheese.=紅蘿蔔我吃厭了，厭得連做夢都想着芝士。
S I|V have taken|O a job at the library.|S They|V have given|O me|O a *chair*.=我在圖書館找到一份工作。他們給了我一張椅子。
V Please tell|O the birds|N that there are twelve of them and only one of you.=請告訴那些鳥：牠們有十二隻，而你只有一個。
- Yours, for the last time,=最後一次，
- Snow=Snow`,
        w: [['ears', 51, ['耳朵', '年', '眼淚'], 'pulled me out', '兔子身上，最容易抓住的地方。'], ['poster', 41, ['海報', '郵差', '郵票'], 'It says', '寫着節目和名字的東西：海報。'], ['chair', 11, ['椅子：得到尊重', '胡蘿蔔', '帽子'], 'a job', '以前在帽子裏，現在有座位：被當作員工。']],
        q: [['牠為什麼生氣？', '沒有人問過牠痛不痛', '紅蘿蔔太少', '帽子太大', 3], ['海報上怎樣稱呼牠？', '一隻兔子', 'Snow', '教授', 4], ['最後那句叫鳥兒做什麼？', '一起走', '留下來', '學唱歌', 8]] },
      { k: 'news', t: '五千雙眼睛，一隻大象', head: 'How to Lose an Elephant', pic: 'elephantx', b: `
M On 7 January 1918,|S Harry Houdini|V walked onto|O the biggest stage in New York.=1918 年 1 月 7 日，胡迪尼走上紐約最大的舞台。
S He|V was|C the most famous escape artist in the world.|M That night,|- however,|S somebody else|V was going to disappear.=他是世上最有名的逃脫大師。不過那一晚，要消失的是另一位。
S Her name|V was|C Jennie.|S She|V was|C an *elephant*.=她叫 Jennie，是一隻大象。

S Jennie|V greeted|O Houdini|- and|V walked into|O a huge wooden box on wheels.=Jennie 跟胡迪尼打過招呼，就走進一個裝了輪子的大木箱。
S The box|V was closed|- and|V *turned*.=箱子關上，再轉了方向。
M When it was opened again,|S there|V was|C no elephant.=再打開時，大象不見了。

M Hard as they looked,|S five thousand people|V saw|O nothing.=五千人怎樣用力看，也看不到什麼。
- And|S that|V was|C the *trouble*.=問題就在這裏。
M So wide|V was|S the theatre|N that only a few people could see into the box.=劇院實在太闊，只有少數人看得進箱子裏。
S The others|V *had* to believe|O them.=其他人只好相信他們。

M More than a hundred years later,|S nobody|V can say|M for certain|N how it was done.=一百多年後，仍然沒有人能肯定他是怎樣做到的。
S Jennie|V never told|O anyone.=Jennie 從來沒有告訴過人。`,
        w: [['elephant', 32, ['大象', '電話', '演員'], 'a huge wooden box', '要一個巨大的箱子才裝得下。'], ['turned', 5, ['轉了方向', '變成', '關了燈'], 'The box', '箱子有輪子：推着轉。'], ['trouble', 22, ['問題', '掌聲', '雙倍'], 'only a few people could see', '大部分人看不到箱裏：這就是問題。'], ['had', 24, ['一定要', '擁有', '吃了'], 'to believe', 'had to：自己看不到，只好信。']],
        q: [['那晚消失的是誰？', 'Jennie', 'Houdini', '觀眾', 2], ['為什麼「看不到什麼」是個問題？', '大部分人看不到箱裏', '燈太暗', '大象還在', 8], ['現在有人知道方法嗎？', '沒有人能肯定', '有，是鏡子', '有，寫在書上', 10]] },
      { k: 'feat', t: '過關：最後一個魔術', from: 'LIVES ON STAGE', head: 'The Man Who Was Never There', sub: 'For eighteen years he kept one secret. It was not a trick.', by: 'Marcus Oyelaran', pic: 'soobullet', pull: 'The voice was that of a New Yorker.', b: `
M A hundred years ago,|S few magicians in Britain|V were|C as famous as Chung Ling Soo.=一百年前，英國沒幾個魔術師像「程連蘇」那麼有名。
S He|V wore|O silk.|S He|V *bowed*.|S He|V hardly|V said|O a word on stage.=他穿絲綢，鞠躬，在台上幾乎不說一句話。
M When *reporters* came,|S another man|V turned|O his words into English.=記者來訪時，由另一個人把他的話翻譯成英文。

S There|V was,|- in fact,|S a real Chinese magician|D called Ching Ling Foo.=其實真的有一位中國魔術師，叫金陵福。
M Not only|V had|S Soo|V copied|O his tricks;|S he|V had almost copied|O his name.=程連蘇不但抄了他的魔術，連名字也差不多抄了。
M In 1905|S Foo|V told|O the London papers|N that Soo was not Chinese at all.=1905 年，金陵福告訴倫敦的報紙，程連蘇根本不是中國人。
S The papers|V did not *care*.=報紙不在乎。

S Soo's most famous trick|V was|C the last one in the show.=程連蘇最有名的魔術，是最後一個。
S Two guns|V were fired|- at him,|- and|S he|V *caught*|O the bullets|A on a plate.=兩支槍向他開火，他用碟子接住子彈。
S The bullets|V were|C real.|S They|V were|C already|A in his hand.=子彈是真的，不過早就在他手裏。

M On 23 March 1918,|S he|V lifted|O the plate|M as he always did.=1918 年 3 月 23 日，他像平時一樣舉起碟子。
S The guns|V went off.|S He|V fell.=槍響了，他倒下。
M Only then|V did|S the *audience*|V hear|O him|V speak.=直到那時，觀眾才聽到他說話。
- "Oh my God," he said, in perfect English.|- "Something's happened."=「天啊，」他用標準的英語說，「出事了。」

S He|V died|M the next morning.|S His name|V was|C William Robinson,|- and|S he|V was|C from New York.=他第二天早上去世。他叫 William Robinson，是紐約人。
S The gun|V was|C old|- and|S he|V had not cleaned|O it|C properly.=那支槍很舊，他又沒有好好清潔。

M Hard as it is to believe,|S the face, the name and the silence|V had all been|C part of the act.=雖然難以相信，那張臉、那個名字、那份沉默，原來都是表演的一部分。
S Ching Ling Foo|V had been telling|O the truth.=金陵福說的一直是真話。`,
        w: [['bowed', 54, ['鞠躬', '大叫', '射箭'], 'He wore silk', '在台上、不說話時做的動作。'], ['reporters', 48, ['記者', '警察', '司機'], 'The papers', '來問問題，再寫進報紙的人。'], ['care', 8, ['在乎', '照顧', '小心'], 'did not', '知道了也不理：不在乎。'], ['caught', 15, ['接住', '買了', '教了'], 'on a plate', 'catch 的過去式：子彈飛來，用碟接住。'], ['audience', 5, ['觀眾', '演員', '錄音'], 'on stage', '坐在下面看、聽到他說話的人。']],
        q: [['金陵福告訴報紙什麼？', '程連蘇不是中國人', '魔術的祕密', '自己要退休', 5], ['平時子彈其實在哪裏？', '早就在他手裏', '在槍裏', '在碟子裏', 9], ['為什麼他一開口，觀眾就吃驚？', '他說標準英語', '他在罵人', '他聲音很大', 13]] }
    ],
    wd: [
      { n: '舞台上', w: ['illusion|O|幻覺；幻術|The floating lady is an illusion.|浮起來的女士是幻術。', 'cape|O|披風|He wears a cape to buy milk.|他披着披風去買牛奶。', 'cabinet|O|櫃；內閣|She stepped into the cabinet.|她走進櫃裏。', 'premiere|O|首演|The premiere is tonight.|今晚首演。', 'entertainment|O|娛樂|The dog is free entertainment.|那隻狗是免費娛樂。', 'performer|S|表演者|The performer forgot his hat.|那個表演者忘了帶帽子。', 'applause|O|掌聲|The applause lasted two minutes.|掌聲響了兩分鐘。', 'wand|O|魔術棒|He waved his wand, and it broke.|他一揮魔術棒，棒就斷了。'] },
      { n: '怎樣的表演', w: ['spectacular|C|壯觀的|The ending was spectacular.|結局非常壯觀。', 'magnetic|C|有磁力的|The magnetic card stuck to the spoon.|磁力紙牌黏在匙上。', 'unexpected|C|意料之外的|It was an unexpected visit.|那是一次意外的探訪。', 'fascinating|C|迷人的|Ants are fascinating.|螞蟻很有趣。', 'sophisticated|C|精密的；有品味的|It is a sophisticated machine.|那是一部精密的機器。', 'memorable|C|難忘的|It was a memorable meal: we lost the soup.|那頓飯很難忘：湯不見了。', 'compelling|C|很吸引人的；有說服力的|He told a compelling story.|他說了一個引人入勝的故事。', 'tragic|C|悲劇的|The song has a tragic end.|那首歌的結局很悲慘。'] },
      { n: '手上的動作', w: ['distract|V|分散注意力|The bird distracts you; the hand works.|鳥令你分心，手就在做事。', 'imitate|V|模仿|The child imitates his father\'s walk.|孩子模仿爸爸走路。', 'combine|V|結合|He combines magic with cooking.|他把魔術和烹飪結合。', 'drag|V|拖|They dragged the box off the stage.|他們把箱子拖下台。', 'strip|V|剝去；脫|He stripped the paint from the door.|他把門上的漆剝掉。', 'dominate|V|支配；佔主導|One loud voice dominated the room.|一把響亮的聲音蓋過整個房間。', 'gasp|V|倒抽一口氣|The crowd gasped.|觀眾倒抽一口氣。', 'assist|V|協助|Who will assist me tonight?|今晚誰來協助我？'] },
      { n: '看不見的部分', w: ['essence|O|本質；精華|Speed is the essence of the trick.|速度就是這個魔術的精髓。', 'curiosity|O|好奇心|Curiosity opened the box.|好奇心打開了箱子。', 'variation|O|變化；變奏|It is a variation on an old trick.|那是舊魔術的變化版。', 'expertise|O|專門技術|He has expertise in knots.|他是繩結專家。', 'excitement|O|興奮|The excitement kept her awake.|她興奮得睡不着。', 'imagination|O|想像力|All you need is imagination.|你只需要想像力。', 'notion|O|概念；想法|He had a strange notion about cats.|他對貓有個奇怪的想法。', 'tragedy|O|悲劇|The dropped cake was a tragedy.|蛋糕跌在地上，是場悲劇。'] }
    ],
    tl: { t: '哪件先，哪件後？', tip: ['倒轉說，先後不變', 'No sooner、only after 把字調了位置，事情的先後沒有變。先找出兩件事，再問哪件先。'], s: [
      ['*No sooner had he bowed* than the lights went out.', '他剛鞠完躬，燈就熄了。', ['bow:d44 lights:d50', 'lights:d28 bow:d50', 'bow:d16 lights:d58'], 0, 'no sooner … than：一件剛完，下一件就來，兩點貼着。'],
      ['*Only after the show* did we find out.', '表演完了，我們才知道。', ['find:d14 show:b24-50', 'show:b16-44 find:d52', 'show:b16-50 find:d34'], 1, 'only after：表演那條棒完了，才有那一點。'],
      ['He *had hidden* the card before we sat down.', '我們坐下之前，他已經藏好了牌。', ['sit:d24 hide:d48', 'hide:g26 sit:d48', 'hide:d26 sit:d48'], 2, 'had hidden 比 sat down 更早，而且真的做了。'],
      ['He *has been performing* since he was ten.', '他由十歲表演到現在。', ['perform:b14-70', 'perform:b14-44', 'perform:d14'], 0, 'has been performing：由十歲一直到現在。'],
      ['The rabbit *will have escaped* by the time he looks.', '到他去看的時候，兔子已經逃走了。', ['look:d80 escape:d93', 'escape:d81 look:d94', 'escape:d46 look:d94'], 1, 'will have escaped：都在將來，但逃走比較早。'],
      ['He *stopped performing* after he broke his hand.', '他弄斷了手，之後就不再表演。', ['perform:b40-70 break:d36', 'break:d20 perform:b28-60', 'perform:b12-46 break:d46'], 2, 'stopped performing：那條棒在受傷時停了。']] },
    jb: { t: 'do 的六份工作', tip: ['do 是個萬能幫手', '問句、否定句要它幫忙；平常的句子裏突然多了個 do，就是「真的」；放在最後的 do，代替前面說過的動作。'], s: [
      ['*Do* you believe in magic?', '你相信魔術嗎？', ['幫忙發問', '加強：真的', '做一件事'], 'Is magic real for you?', '句頭有 do，句尾有問號：只是幫忙發問。'],
      ['I *do* believe in magic.', '我真的相信魔術。', ['加強：真的', '幫忙發問', '代替前面的動作'], 'I really believe in it.', '不是問句，也沒有 not：多出來的 do 就是「真的」。'],
      ['I *do* magic at parties.', '我在派對上變魔術。', ['做一件事', '加強：真的', '幫忙說不'], 'I perform tricks at parties.', '後面直接是 magic：do 就是動作本身。'],
      ['His hands move faster than mine *do*.', '他的手動得比我的快。', ['代替前面的動作', '做一件事', '幫忙發問'], 'His hands move faster than mine move.', '放在句尾：代替 move，不用再說一次。'],
      ['*Do* not touch the box.', '不要碰那個箱子。', ['幫忙說不', '代替前面的動作', '加強：真的'], 'Keep your hands off it.', '後面跟着 not：叫人不要做。'],
      ['Never *do* I tell the secret.', '我從不說出祕密。', ['倒轉句的幫手', '做一件事', '幫忙發問'], 'I never tell the secret.', 'never 搬到句頭，do 就要走到主角前面。']] },
    fl: { t: '字換一換位置', tip: ['hard 和 hardly，只差兩個字母', '加了 -ly，意思可以完全不同：hard 是努力，hardly 是幾乎不。only、even 就看站在誰前面。'], s: [
      ['He _.', '老闆不在，他就坐着喝茶。', ['hardly works', 'works hard', 'works alone'], ['幾乎不做事', '很努力工作', '獨自工作'], 'hardly 是幾乎不；hard 放在後面才是努力。'],
      ['_ saw the card.', '其他人都看不到。', ['Only he', 'Even he', 'Not even he'], ['只有他一個', '連他也看到', '連他也看不到'], 'only 站在 he 前面：只有他。'],
      ['He is _ magician.', '他的魔術，沒有一個成功。', ['no', 'not just a', 'a young'], ['差得很，算不上', '不只是，還有別的', '年輕的'], 'He is no magician：語氣很重，說他差。'],
      ['He _ cut the rope.', '好險！幸好繩沒有斷。', ['nearly', 'finally', 'never'], ['差點就', '終於', '從來沒有'], 'nearly 是差一點：沒有真的發生。'],
      ['I _ understand.', '明白一半，還有一半不明白。', ['don\'t really', 'really don\'t', 'do'], ['不太明白', '真的完全不明白', '真的明白'], 'not 在 really 前面：不太。really 在前面：真的不。'],
      ['The box is _ for the elephant.', '大象剛好走得進去。', ['big enough', 'too big', 'not big enough'], ['夠大', '太大', '不夠大'], 'enough 放在 big 後面：夠了。']] }
  });
})(window.ENG_ROUTE);
