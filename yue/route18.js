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
    st: { n: '時間', can: '睇得明故事入面嘅先後：邊件事一直做緊、邊件以前成日做、邊件本來要做但冇做成', st: [107], art: 's103',
      more: ['had been、would、was going to 畫成圖', 'would 一個字做六份工作', '換一個動詞，住咗定係搬走咗？'] },
    tr: { n: '動詞後面露底', idea: '唔認識嗰個動詞，就睇佢後面跟住乜嘢。跟住 that 加一句，多數係「講」或者「想」；跟住一個人加 to，多數係「叫人做」；跟住 -ing，多數係對一件事嘅感覺。',
      ex: ['She *insisted* that the clock was right.', 'that 後面係一句話，所以 insisted 同「講」有關：佢堅持話個鐘係準嘅。', 'that the clock was right'],
      l: [
        { n: '後面係 that、to 定係 -ing', s: [
          ['She *insisted* that the clock was right, and would not listen.', '佢堅持話個鐘係準嘅，唔肯聽人話。', ['堅持', '唔記得', '懷疑'], 'would not listen', '後面係 that 加一句：同「講」有關。唔肯聽，就係堅持。'],
          ['He *urged* me to leave before dark. "Go now!" he said.', '佢催我喺天黑之前離開：「快走！」', ['催促', '禁止', '感謝'], '"Go now!"', 'urged 後面係人加 to：叫人做一件事。'],
          ['I *dread* going to the dentist. I never sleep the night before.', '我好驚睇牙醫，前一晚成晚瞓唔着。', ['好驚', '好想', '習慣'], 'never sleep the night before', '後面係 -ing：對一件事嘅感覺。瞓唔着，係驚。'],
          ['They *vowed* to meet again in ten years, and they did.', '佢哋發誓十年後再見，後來真係見咗。', ['發誓', '拒絕', '唔記得'], 'and they did', '後面係 to：講將來嘅事。後來真係做到。'],
          ['Mum *reckons* that it will rain. Take a coat.', '媽媽估計會落雨，帶件褸啦。', ['估計', '命令', '驚'], 'Take a coat', 'that 後面係一句話：佢心諗會落雨。'],
          ['She *begged* him to wait five more minutes. "Please, please!"', '佢求佢等多五分鐘：「求求你！」', ['哀求', '警告', '俾錢俾'], '"Please, please!"', '人加 to：叫人做事。講咗兩次 please，係求佢。']] },
        { n: '後面嘅細字都露底', s: [
          ['He *talked me into* buying a second watch. I only wanted one.', '佢話服我買第二隻手錶，我本來只想買一隻。', ['說服我', '阻止我', '帶我走'], 'I only wanted one', 'into 係「入去」：用把口推你入去。'],
          ['The long queue *discouraged* me from going in, so I went home.', '隊伍太長，令我唔想入去，就返咗屋企。', ['令我唔想', '邀請我', '提醒我'], 'so I went home', 'from 係「離開」：令你離開嗰個念頭。'],
          ['He *swapped* his watch for a bicycle. Now he is late, but fast.', '佢用手錶換咗一架單車。而家佢遲到，但好快。', ['交換', '整返', '偷走'], 'for a bicycle', '一樣嘢 for 另一樣：攞嚟換。'],
          ['She *confided* in me: "I have never been on time in my life."', '佢靜靜雞話俾我知心事：「我一生從來未準時過。」', ['吐露心事', '大聲宣布', '嬲'], 'in me', 'in 係「入面」：將祕密放入你呢度。'],
          ['The old man *boasted* about his watch. He showed it to everyone.', '老人家炫耀佢隻手錶，逢人就攞出嚟。', ['炫耀', '投訴', '唔記得'], 'showed it to everyone', 'about 後面係講嘅嘢。見人就俾人睇：係炫耀。'],
          ['He *grumbled* about the wait: too long, too cold, too slow.', '佢發牢騷，話等得太耐、太凍、太慢。', ['發牢騷', '道歉', '唱歌'], 'too long, too cold, too slow', 'about 後面係講嘅嘢。句句都係唔滿意。']] }] },
    tx: [
      { k: 'capsl', t: '二十五年後先可以開', from: 'BRACKEN PRIMARY SCHOOL', head: 'Time Capsule', on: '1 May 2025', open: '1 May 2050', b: `
- To whoever opens this box: hello!=俾打開呢個箱嘅人：你好！
S We|V *buried*|O it|A under the big tree|M on a Thursday.=我哋喺一個星期四，將佢埋喺大樹下面。
S We|V had been planning|O it|M since Christmas.=由聖誕節起，我哋一直計劃緊呢件事。

A Inside|V are|S a phone, a bus ticket and a sandwich.=入面有一部電話、一張巴士票同一份三明治。
S The sandwich|V was|C Tom's idea.=三明治係 Tom 嘅主意。
S We|V were going to put in|O a cat,|- but|S our teacher|V said|O no.=我哋本來要放一隻貓，不過老師話唔得。

M When you read this,|S I|V will be|C thirty-four.=你讀到呢封信嗰陣，我三十四歲喇。
V Do|S people|V still go|A to work?|V Do|S dogs|V talk|M *yet*?=大家仲使唔使返工？狗識講嘢未？
S Our teacher|V said|N nobody would want to eat the sandwich.=老師話，冇人會想食嗰份三明治。
V Please write|- and|V tell|O me|N if she was right.=請寫信話俾我知，佢有冇講啱。
- Ella, age nine=Ella，九歲`,
        w: [['buried', 5, ['埋咗', '買咗', '唔記得咗'], 'under the big tree', '放喺樹嘅下面：埋喺泥土入面。'], ['yet', 23, ['已經…未', '但係', '從來唔'], 'Do dogs talk', '放喺問句嘅最後：問件事發生咗未。']],
        q: [['佢哋由幾時開始計劃？', '聖誕節', '五月一日', '星期四', 2], ['點解箱入面冇貓？', '老師唔准', '貓走咗', '箱太細', 5], ['Ella 想收信嘅人話俾佢知乜嘢？', '份三明治有冇人想食', '狗叫乜嘢名字', '樹有幾高', 9]] },
      { k: 'talk', t: '每日慢十分鐘嘅手錶', av: 'f1', pic: 'clock gift', vo: 'fm', b: `
A>- Excuse me.|S This watch|V *loses*|O ten minutes|M a day.=請問，呢隻手錶每日慢十分鐘。
B>- When|V did|S you|V buy|O it?=你幾時買嘅？
A>S I|V didn't.|S My aunt|V gave|O me|O it.=唔係買嘅，係姨母俾我嘅。
A>S She|V had been wearing|O it|M for fifty years.=佢一直戴咗五十年。
B>- And|V was|S she|M always|C late?=佢係咪成日遲到？
A>M Always.|S She|V would *never* hurry.|- "Let them wait," she would say.=成日。佢從來唔趕時間，成日講：「俾佢哋等啦。」
B>S I|V can make|O it|C faster.=我可以校快佢。
A>S I|V was going to say|O yes,|- but...=我本來想話好，不過……
B>- But?=不過？
A>S Ten *extra* minutes|V sound|C lovely.=每日多十分鐘，聽落幾好喎。
B>- Then|S you|V pay|O nothing.=咁你唔使俾錢。
A>- Why?=點解？
B>S I|V was about to fix|O it.|S Now|S I|V won't.=我啱啱想整返佢。而家唔使喇。`,
        w: [['loses', 8, ['慢咗', '輸咗', '唔見咗'], 'ten minutes a day|faster', '手錶 lose 十分鐘，係走慢咗，唔係唔見咗。'], ['never', 10, ['從來唔', '有時', '就快'], 'Let them wait', '佢要人等佢：從來唔趕。'], ['extra', 8, ['額外嘅', '臨時演員', '好貴嘅'], 'loses ten minutes', '手錶慢咗，佢就好似多咗十分鐘。']],
        q: [['手錶本來係邊個嘅？', '姨母', '店員', '佢自己買嘅', 2], ['佢最後決定點樣？', '由得佢慢落去', '整返好佢', '賣咗佢', 9], ['點解唔使俾錢？', '佢冇整返', '佢好鍾意佢', '手錶太舊', 12]] },
      { k: 'mail', t: '你嗰邊幾點？', from: 'Nadia Ferro', sub: 'Our call this morning', pic: 'globe moon', b: `
- Dear Marcus,=Marcus：
S I|V waited|M for you|M from nine to ten.=我由九點等你到十點。
S I|V had been practising|O my *talk*|M all night.=我成晚都練緊要講嘅說話。
S You|V were supposed to call|M at nine.=你本來應該九點打嚟㗎。
M At six in the evening,|S the phone|V rang.|S It|V was|C you.=傍晚六點，電話響，係你。
S You|V said|O "Good morning!"=你話：「早晨！」

S I|V was about to sit down|- to dinner.=我嗰陣啱啱要坐低食晚飯。
S I|V think|N we both forgot something.=我諗我哋都唔記得咗一件事。
M When it is nine in the morning for you,|S it|V is|C evening|- for me.=你嗰邊朝早九點，我呢邊已經係傍晚。
S The world|V is|C round.|S It|V has been|C round|M for some time.=地球係圓嘅，而且圓咗好耐。

V Could|S we|V try|M again|M tomorrow?=聽日再試一次好冇？
V Please write|O the time|- and|O the city:|- "nine, *your* time".=請寫上時間同城市：「你嗰邊九點」。
- Good night, or good morning,=晚安，或者早晨，
- Nadia=Nadia`,
        w: [['talk', 8, ['演講', '傾偈', '電話'], 'practising|all night', '要練成晚嘅，唔係吹水，係一段演講。'], ['your', 9, ['你嗰邊嘅', '我嗰邊嘅', '佢哋嘅'], 'the time and the city', '兩個城市，兩個時間：要寫清楚係邊個嘅九點。']],
        q: [['Nadia 由幾點等到幾點？', '九點到十點', '六點到九點', '成晚', 1], ['電話響嗰陣，佢啱啱想做乜嘢？', '食晚飯', '瞓覺', '返工', 6], ['點解會搞錯？', '兩個城市時間唔同', '手錶慢咗', 'Marcus 瞓過頭', 8]] },
      { k: 'news', t: '冇嚟過嘅星期五', head: 'The Friday That Never Came', pic: 'samoad', b: `
M On 29 December 2011,|S the people of Samoa|V went|A to bed.=2011 年 12 月 29 日，薩摩亞嘅人上牀瞓覺。
S It|V was|C Thursday.=嗰日係星期四。
M When they woke up,|S it|V was|C Saturday.=佢哋醒返，已經係星期六。

S Nobody|V had slept|M too long.=冇人瞓過龍。
S The country|V had moved|O a line|- on the map.=係呢個國家搬動咗地圖上面嘅一條線。
S The *date line*|V runs|A through the Pacific.|A On one side|S it|V is|C today;|A on the other,|C yesterday.=國際換日線穿過太平洋。一邊係今日，另一邊係尋日。

M For 119 years|S Samoa|V had been sitting|A on the American side.=一百一十九年嚟，薩摩亞一直喺美國嗰一邊。
- But|S it|V was doing|O more and more business|- with Australia and New Zealand.=但佢同澳洲、紐西蘭嘅生意越嚟越多。
M When it was Friday in Samoa,|S it|V was|M already|C Saturday|A there,|- and|S the offices|V were|C closed.=薩摩亞仲係星期五，嗰邊已經係星期六，寫字樓都閂咗門。

- So|S the whole country|V *skipped*|O a day.=於是全國跳過咗一日。
S Anyone born on 30 December|V had|O no birthday|M that year.=所有 12 月 30 日出世嘅人，嗰年冇生日。`,
        w: [['date line', 5, ['換日線', '約會', '電話線'], 'On one side it is today', '後面就係解釋：線嘅一邊今日，另一邊尋日。'], ['skipped', 23, ['跳過', '慶祝', '延長'], 'Thursday|Saturday', '星期四之後就係星期六：跳過咗星期五。']],
        q: [['佢哋醒返係星期幾？', '星期六', '星期五', '星期四', 2], ['薩摩亞點解要咁樣做？', '方便同澳洲、紐西蘭做生意', '大家想多瞓一日', '地圖畫錯咗', 7], ['邊個嗰年冇生日？', '12 月 30 日出世嘅人', '全國嘅人', '12 月 29 日出世嘅人', 10]] },
      { k: 'feat', t: '過關：賣時間嘅女人', from: 'ODD JOBS', head: 'The Woman Who Sold Time', sub: 'She had no shop. She carried the time in her bag.', by: 'Owen Hale', pic: 'belville', pull: 'Good morning, Arnold.', b: `
M A hundred years ago,|S a good clock|V was|C still a *bad* clock.=一百年前，好嘅鐘其實都唔準。
S It|V would lose|O a minute here|- and|V gain|O a minute there.=佢會呢度慢一分鐘，嗰度快一分鐘。
- So|- in London|S some people|V bought|O the right time.|S They|V bought|O it|- from Ruth Belville.=所以倫敦有啲人會買準嘅時間。佢哋向 Ruth Belville 買。

S Her father|V had started|O the business|M in 1836.=1836 年，佢爸爸開始呢門生意。
S He|V worked|A at Greenwich, where the country's time was kept.=佢喺格林威治工作，全國嘅時間就喺嗰度。
S He|V would set|O his watch|M each morning|- and|V *carry*|O it|A across the city.=佢每日朝早校準手錶，跟住帶住佢行勻全城。
S About two hundred customers|V were waiting|- for him.=大約有二百個客人等緊佢。

M After he died,|S his wife|V did|O the same.|M After her|V came|S Ruth.=佢死後，老婆跟住做；老婆之後，就係 Ruth。
S She|V took|O the same old watch.|S It|V had|O a name: Arnold.=佢用嘅係同一隻舊手錶，佢有名字：Arnold。
S It|V had been made|- for a duke,|- but|S he|V *refused*|O it.|S He|V said|N it looked like a bedpan.=佢本來係為一位公爵造嘅，但佢唔肯要，話佢好似個便盆。

M In 1908|S a man who sold time by telegraph|V laughed|- at her|A in a speech.=1908 年，一個用電報賣時間嘅男人喺演講中嘲笑佢。
S Her way|V was|C old, he said.|S The newspapers|V printed|O it.=佢話佢嘅方法過咗時。報紙登咗出嚟。
M Soon|S everybody|V had heard|- of Ruth Belville,|- and|S she|V had|O more customers|- than before.=好快人人都聽過 Ruth Belville，佢嘅客人比以前更多。

S She|V was going to *retire*,|M and then there was another year, and another.=佢打算退休，跟住又一年，再一年。
S She|V stopped|M in 1940.|S She|V was|C eighty-six.=1940 年佢先停低，嗰陣八十六歲。
S Her family|V had been selling|O time|M for more than a hundred years,|- one look at a time.=佢一家人賣時間，賣咗一百多年，每次俾你睇一眼。`,
        w: [['bad', 8, ['唔準嘅', '邪惡嘅', '平嘅'], 'lose a minute|gain a minute', '鐘忽快忽慢：呢度嘅 bad 係唔準。'], ['carry', 5, ['帶住', '照顧', '寄出'], 'across the city', '由一度行到另一度，手錶喺身上。'], ['refused', 22, ['唔肯要', '好鍾意', '整返'], 'looked like a bedpan', '好似便盆，所以佢唔要。'], ['retire', 23, ['退休', '再試', '攰'], 'another year|She stopped', '後面話佢又做咗一年，最後先停：本來想停。']],
        q: [['佢賣嘅係乜嘢？', '睇一眼準確嘅時間', '手錶', '鐘嘅零件', 2], ['公爵點解唔要嗰隻手錶？', '講佢好似便盆', '太貴', '唔準', 9], ['嗰個男人嘲笑佢之後，結果點樣？', '佢多咗客', '佢即刻退休', '報紙道歉', 12]] }
    ],
    wd: [
      { n: '一段時間', w: ['era|O|時代|It was the era of steam.|嗰個係蒸汽嘅時代。', 'duration|O|持續時間|The duration is two hours.|時間係兩個鐘。', 'timeline|O|時間線；時間表|Draw a timeline of your life.|畫一條你一生嘅時間線。', 'reign|O|在任嗰陣|The bridge was built in her reign.|呢座橋喺佢在任嗰陣起好。', 'succession|O|接連；繼承|He broke three cups in succession.|佢接連打破三隻杯。', 'civilization|O|文明|Hot water is civilization.|有熱水，先算文明。', 'census|O|人口普查|The cat is not in the census.|嗰隻貓唔算喺人口普查入面。', 'semester|O|學期|One semester feels like a year.|一個學期好似一年咁長。'] },
      { n: '幾時', w: ['nowadays|M|現今|Nowadays everyone has a clock.|而家人人都有時鐘。', 'afterwards|M|之後|We ate, and slept afterwards.|我哋食飽，之後就瞓。', 'someday|M|將來有一日|Someday I will be on time.|總有一日我會準時。', 'meantime|M|喺呢期間|In the meantime, have some tea.|呢段時間，先飲點茶。', 'occasionally|M|偶然|He is occasionally right.|佢偶然都會講對。', 'simultaneously|M|同時|They both spoke simultaneously.|佢哋兩個同時講嘢。', 'precisely|M|準確地；正好|The bell rings at precisely noon.|鐘喺正午準時響。', 'continuously|M|不停咁|It rained continuously for a week.|啲雨不停落咗一星期。'] },
      { n: '邊一種', w: ['ongoing|C|仲進行緊嘅|The repair is ongoing.|維修仲進行緊。', 'upcoming|C|就快嚟嘅|I read about the upcoming show.|我讀到就快上演嘅節目。', 'consecutive|C|連續嘅|He was late for nine consecutive days.|佢連續九日遲到。', 'continuous|C|不斷嘅|There was a continuous noise.|有一陣不停嘅噪音。', 'precise|C|精確嘅|Please be more precise.|請講得精確少少。', 'vintage|C|舊款而有價值嘅|She wears a vintage watch.|佢戴一隻古董手錶。', 'medieval|C|中世紀嘅|It is a medieval clock with one hand.|嗰個係得一枝針嘅中世紀時鐘。', 'imperial|C|帝國嘅；皇家嘅|The imperial clock never stopped.|皇家時鐘從來未停過。'] },
      { n: '人同時代', w: ['successor|S|繼任人|Her successor was a machine.|接替佢嘅係一部機器。', 'colonial|C|殖民地嘅|It is an old colonial house.|嗰個係一間殖民地時期嘅舊屋。', 'revolutionary|C|革命性嘅|It was a revolutionary idea.|嗰個係革命性嘅諗法。', 'noble|C|高尚嘅；貴族嘅|He came from a noble family.|佢出身貴族。', 'tribe|S|部落|The tribe counted time by the moon.|嗰個部落用月亮計時間。', 'merchant|S|商人|The merchant never looked at a clock.|嗰個商人從來唔睇鐘。', 'inhabitant|S|居民|The oldest inhabitant is a tortoise.|最老嘅居民係一隻龜。', 'peasant|S|農民（以前）|The peasant woke up with the sun.|農民同太陽一齊起身。'] }
    ],
    tl: { t: '住咗十年，仲住唔住？', tip: ['將動詞畫做一條線', '一點係做咗一次，一條棒係一直做，好多點係成日做，虛線係想過但冇做。金色直線係而家。讀到動詞，就喺個腦度畫一畫。'], s: [
      ['She *has lived* here for ten years.', '佢喺呢度住咗十年，而家仲住。', ['live:b10-45', 'live:b10-70', 'live:d45'], 1, 'has lived 係由以前一直到而家：條棒掂到而家。'],
      ['She *lived* here for ten years.', '佢以前喺呢度住過十年。', ['live:b10-45', 'live:b10-70', 'live:b70-96'], 0, 'lived 已經完咗：條棒喺而家之前就停咗。'],
      ['I *had been waiting* for an hour when the bus came.', '巴士嚟嗰陣，我已經等咗一個鐘。', ['wait:b50-70 bus:d50', 'wait:b72-96 bus:d96', 'wait:b18-50 bus:d50'], 2, 'had been waiting 係一直等到嗰陣：先有棒，棒嘅盡頭巴士先嚟。'],
      ['Every summer we *would swim* to the island.', '以前每個夏天，我哋都會游去嗰個島。', ['swim:d35', 'swim:r10-58', 'swim:r74-98'], 1, 'every summer 加 would：以前一次又一次，所以有好多點。'],
      ['I *was going to call* you.', '我本來要打電話俾你。', ['call:g48', 'call:d48', 'call:d86'], 0, 'was going to 係打算過，但冇做：虛線。'],
      ['When the bell rang, we *were eating*.', '鐘響嗰陣，我哋正喺度食。', ['eat:b46-64 bell:d46', 'eat:b14-38 bell:d46', 'eat:b28-60 bell:d46'], 2, 'were eating 係嗰刻正喺度做：棒蓋過嗰一點。']] },
    jb: { t: 'would 嘅六份工作', tip: ['同一個樣，唔同工作', 'would 睇嚟得一個，其實有幾份工作：以前成日、客氣、假如、唔肯……先睇隔籬嘅字（every night、please、if），再問佢做緊邊一份。'], s: [
      ['My grandmother *would* tell us stories every night.', '嫲嫲以前每晚都會同我哋講故事。', ['以前成日', '假如', '客氣咁請人'], 'She used to tell us stories.', 'every night：以前一次又一次。'],
      ['*Would* you open the window, please?', '可唔可以請你開窗？', ['客氣咁請人', '以前成日', '假如'], 'Please open the window.', '放喺句頭，後面有 please：請人幫手。'],
      ['He said he *would* be back by six.', '佢話佢六點前會返嚟。', ['嗰陣講將來', '唔肯', '客氣咁請人'], '"I will be back by six," he said.', 'said 後面：will 變成咗 would。'],
      ['I *would* buy it if I had the money.', '如果我有錢，我會買。', ['假如（其實唔會）', '以前成日', '嗰陣講將來'], 'I have no money, so I will not buy it.', '後面有 if 同 had：其實冇錢。'],
      ['I pushed and pushed, but the door *would* not open.', '我推完又推，道門就係唔肯開。', ['唔肯', '假如', '客氣咁請人'], 'The door refused to open.', 'would not：點樣推都唔開，好似唔肯。'],
      ['I *would* say it is about ten o\'clock.', '我諗大概係十點啦。', ['講得唔係好肯定', '以前成日', '唔肯'], 'I think it is about ten.', '加咗 would，語氣就輕咗：我估係咁樣。']] },
    fl: { t: '動詞一換，件事就變', tip: ['三個都對，意思唔同', '呢度三個字放入去都合文法，但講嘅係三件唔同嘅事。先睇清楚上面嘅情況，再揀講得準嘅嗰一個。'], s: [
      ['I _ in Rome for two years.', '我而家仲住喺羅馬。', ['have lived', 'lived', 'will live'], ['到而家仲住', '以前住過，搬走咗', '將來先住'], 'have lived 一直到而家；lived 已經完喇。'],
      ['When I arrived, she _.', '我到嗰陣，已經見唔到佢。', ['had left', 'left', 'was leaving'], ['我到之前已經走喇', '我一到，佢就走', '我到嗰陣，佢啱啱要走'], 'had left 比 arrived 更加早發生。'],
      ['He _ the piano.', '佢以前彈，而家唔彈咗。', ['used to play', 'plays', 'will play'], ['以前彈，而家唔彈', '而家都彈', '將來會彈'], 'used to：以前咁樣，而家唔係。'],
      ['The shop _ for an hour.', '一個鐘頭前閂咗門，而家仲閂住。', ['has been closed', 'was closed', 'will be closed'], ['到而家仲閂住', '閂過一個鐘頭，又開返', '將會閂一個鐘頭'], 'has been closed 一直到而家。'],
      ['I _ you yesterday.', '我有想過，但冇打。', ['was going to call', 'called', 'tried to call'], ['打算過，冇打', '打咗', '打咗，但唔通'], 'was going to 係打算，冇做成。'],
      ['When she came in, he _.', '佢入嚟之後，佢先笑。', ['laughed', 'was laughing', 'had laughed'], ['佢入嚟，佢先笑', '佢入嚟嗰陣，佢笑緊', '佢入嚟之前，佢笑過'], '兩個都係簡單過去式：一件接一件。']] }
  });

  /* ═════ 第 104 站 偵探 ═════ */
  S(104, {
    st: { n: '偵探', can: '睇得明偵探故事同案件報告：有幾多線索、講嘅係邊一個、代替字係講緊邊個', st: [108], art: 's104',
      more: ['few 係差唔多冇，a few 係有幾個', 'another、the other 分清楚', '搵出 that、so、do so 代替咗乜嘢'] },
    tr: { n: '有 a 定係冇 a', idea: '唔認識嘅名詞，先睇佢前面。有 a、有 -s，係數得出嘅嘢：人、物件、地方。冇 a，又冇 -s，多數係數唔出嘅：一種感覺、材料或者諗法。咁樣，可能性已經少咗一半。',
      ex: ['She felt *relief* when the police left.', '前面冇 a：唔係一件嘢，係一種感覺。警察走咗，佢鬆咗啖氣。', 'felt|when the police left'],
      l: [
        { n: '冇 a：感覺定係材料', s: [
          ['She felt great *relief* when the police left.', '警察走咗，佢大大鬆咗啖氣。', ['放鬆嘅感覺', '一個警察', '一張櫈'], 'felt', '冇 a，又跟住 felt：係一種感覺。'],
          ['He wrote the note with *charcoal*, black as night.', '佢用炭筆寫嗰張字條，黑到好似夜晚咁。', ['炭', '一個朋友', '一間學校'], 'wrote the note with|black as night', '冇 a：係一種材料。黑色，寫得出字。'],
          ['There was *silence*. Nobody moved, nobody spoke.', '靜到乜都冇。冇人動，冇人講嘢。', ['寂靜', '一個賊仔', '好多人'], 'nobody spoke', '冇 a：講嘅係當時嘅氣氛。冇人講嘢。'],
          ['The detective had *patience*. He waited for nine hours.', '偵探好有耐性，等咗九個鐘頭。', ['耐性', '一個病人', '一架車'], 'waited for nine hours', '冇 a：係一種性格。a patient 先係一個病人。'],
          ['His coat was covered in *soot* from the chimney.', '佢件褸沾滿煙囪嘅煤灰。', ['煤灰', '一隻貓', '一封信'], 'from the chimney', '冇 a，又沾滿件褸：係一種粉末。'],
          ['She answered with *contempt*: "You? A detective?"', '佢好睇唔起人咁答：「你？做偵探？」', ['睇唔起', '一條毛巾', '一位律師'], '"You? A detective?"', 'with 加冇 a 嘅名詞：話俾你知佢嘅態度。']] },
        { n: '有 a、有 -s：數得出', s: [
          ['He hid the letter under *a loose tile* in the kitchen.', '佢將信收埋喺廚房一塊鬆咗嘅階磚下面。', ['瓷磚', '怒氣', '牛奶'], 'under|in the kitchen', '有 a，又可以收埋嘢喺下面：地下一塊一塊嘅。'],
          ['She wore *a locket* around her neck with a photo inside.', '佢頸上戴住一條入面有相嘅吊墜頸鍊。', ['吊墜頸鍊', '寂寞', '香水'], 'around her neck|with a photo inside', '有 a：一件嘢。戴喺頸上，可以放相。'],
          ['Two *burglars* came in through the window at night.', '兩個爆竊賊夜晚由窗口入嚟。', ['竊賊', '風', '勇氣'], 'Two|through the window', '有 two、有 -s：數得出，而且會爬窗。'],
          ['He dropped *a button* as he ran. It matches his coat.', '佢跑嗰陣跌咗粒鈕，同佢件褸吻合。', ['鈕', '嬲', '雨水'], 'matches his coat', '有 a：一件細嘢，係褸上面嘅。'],
          ['There is paper on the floor, and there is *a paper* on the desk.', '地下有啲紙，枱上有一份報紙。', ['一份報紙', '一啲碎紙', '一張枱'], 'on the desk', '有 a 嘅 paper 係一份報紙；冇 a 係紙呢種材料。'],
          ['The glass is broken. There is *glass* in my shoe!', '嗰隻杯破咗，我隻鞋入面有玻璃碎！', ['玻璃', '一隻杯', '一副眼鏡'], 'broken|in my shoe', '冇 a：係材料，唔係成隻杯。']] }] },
    tx: [
      { k: 'clueb', t: '邊個攞走咗大號？', from: 'CASE 17', head: 'The Missing Tuba', heads: ['THE CASE', 'THE FLOOR', 'THE WITNESS', 'THE NOTE'], b: `
S The school tuba|V *vanished*|M between eight and nine.=學校嘅大號喺八點到九點之間唔見咗。
S Few people|V have|O a key.|S One|V is|C the music teacher.|S The other|V is|C the cleaner.=好少人有鎖匙。一個係音樂老師，另一個係清潔工。

V There are|S a few footprints:|C small, wet and round.=有幾個腳印：又細又濕，圓圓嘅。
S They|V do not match|O those of either man.=同兩個人嘅腳印都唔吻合。

S The neighbour|V heard|O little.|- "One long, *low* note," she said.=鄰居冇聽到乜嘢。「一下好長、好低嘅聲。」佢話。
- "And then|O another."=「跟住又一下。」

- It says:|- "Sorry.|S He|V will not sleep|M without it."=字條寫住：「對唔住。冇咗佢，佢唔肯瞓。」
S Nobody at the school|V has|O a baby.|S The zoo next door|V does.=學校入面冇人有BB。隔籬嘅動物園有。`,
        w: [['vanished', 5, ['唔見咗', '響起嚟', '打破咗'], 'The school tuba|between eight and nine', '標題話 missing：唔見咗。'], ['low', 8, ['低沉嘅', '矮細嘅', '平嘅'], 'note', '講聲，唔係講身高：低沉嘅。']],
        q: [['有幾多人有鎖匙？', '兩個', '好多', '一個都冇', 1], ['腳印係邊個嘅？', '唔係老師，都唔係清潔工', '音樂老師嘅', '清潔工嘅', 3], ['大號最可能喺邊度？', '隔籬動物園', '老師屋企', '河入面', 7]] },
      { k: 'talk', t: '你尋晚喺邊度？', av: 'granny', pic: 'lens cake', vo: 'mf', b: `
A>- Where|V were|S you|M at ten last night, madam?=太太，你尋晚十點喺邊度？
B>- In bed.|- So were the cats.=喺牀上面，隻貓都係。
A>V Did|S anyone|V see|O you?=有冇人見到你？
B>- Hardly anyone|V looks|A through my window,|- I hope.=希望冇咩人會望入我隻窗啦。
A>S A cake|V was stolen|A from next door.=隔籬有個蛋糕俾偷咗。
B>- Which cake?|- The chocolate one or the other one?=邊個蛋糕？朱古力嗰個，定係另外嗰個？
A>S I|V never said|N there were two.=我冇講過有兩個。
B>- ... I|V have|O a good nose.=……我個鼻好靈。
A>S You|V have|O a little chocolate|A on your *chin*.=你下爬有少少朱古力。
B>- That|V is|C old.=嗰啲係舊嘅。
A>- Madam, did you eat the cake?=太太，係咪你食咗個蛋糕？
B>- If I did so,|S I|V did it|M for his *health*.|S The doctor|V said|N he must eat less.=就算係，都係為佢嘅健康好。醫生話佢要少食。
A>- And|C how|V was|S it?=咁，好唔好食？
B>- *Dry*.|S The other one|V was|C better.=太乾。另外嗰個好食啲。`,
        w: [['chin', 51, ['下巴', '櫈', '圍裙'], 'on your|chocolate', '食蛋糕會沾到身體邊度？個口下面。'], ['health', 22, ['健康', '財富', '運氣'], 'The doctor said', '醫生叫佢少食，所以為咗乜嘢？'], ['Dry', 8, ['太乾', '冇雨', '冇酒'], 'how was it', '問蛋糕好唔好食：乾爭爭嘅。']],
        q: [['佢點樣露出馬腳？', '佢知道有兩個蛋糕', '貓話俾警察', '佢喺喊', 5], ['佢話點解要食？', '為鄰居嘅健康', '佢好餓', '貓想食', 11], ['佢食咗幾多個蛋糕？', '兩個', '一個都冇', '一細嚿', 13]] },
      { k: 'tale', t: '最短嘅偵探故事', from: 'A ONE-MINUTE MYSTERY', head: 'The Man in Seat 14', pic: 'train lens', b: `
S The train|V stopped|A between two stations.=火車停喺兩個站之間。
S The lights|V went out,|- and|M when they came back,|S the man in seat 14|V was gone.=燈熄咗；燈再著返嗰陣，14 號座位嘅男人唔見咗。

S Few of us|V had noticed|O him.=我哋好少人留意過佢。
S A few|V remembered|O a hat.|S One woman|V remembered|O a smell like that of old books.=有幾個人記得一頂帽子。一個女人記得一種氣味，好似舊書。
S He|V had left|O a suitcase.|S Another passenger|V said|N we should open it.=佢留低咗一個行李箱。另一位搭客話應該打開佢。
S Everyone|V thought|C so.|S Nobody|V *did* so.=人人都咁諗，冇人咁做。

- At last|S an old lady|V *undid*|O the lock with a hairpin.=最後，一位老太太用髮夾開咗把鎖。
S Inside|V were|S fourteen hats.=入面有十四頂帽子。
- "Then|S he|V is|M still|A here," she said,|- and|S we|V all looked|A at one another.=「咁佢仲喺呢度。」佢話。我哋你望我、我望你。`,
        w: [['did', 94, ['照做', '完成功課', '殺死'], 'Everyone thought so', 'did so 代替前面嘅事：打開箱。人人想，冇人做。'], ['undid', 45, ['打開咗', '鎖上咗', '整唔見咗'], 'the lock with a hairpin', 'un- 係倒轉：本來鎖住，而家開返。']],
        q: [['有幾多人留意過嗰個男人？', '好少', '好多', '人人都有', 2], ['行李箱係邊個打開嘅？', '一位老太太', '列車員', '另一位搭客', 6], ['點解佢話「佢仲喺呢度」？', '佢可以換帽扮人哋', '佢見到佢', '架火車冇門', 7]] },
      { k: 'news', t: '寫俾一個唔存在嘅人', head: 'Letters to a Man Who Was Never There', pic: 'holmesx', b: `
S Sherlock Holmes|V is|C a famous detective.|S He|V lived|A at 221B Baker Street, London.=福爾摩斯係著名嘅偵探，住喺倫敦貝克街 221B 號。
S He|V is|M also|C not *real*.=佢都唔係真人。

M When the stories were written,|S the street|V was|C shorter.|V There was|S no number 221.=寫小說嗰陣，條街短啲，冇 221 號。
M In 1932,|S a bank|V moved into|O a new building|- whose numbers ran from 219 to 229.=1932 年，一間銀行搬入一幢新大樓，門牌由 219 到 229。
- Soon|S the letters|V began to arrive.=好快，信就開始寄嚟。

S A few|V were|C from children.|S Others|V were|C from people who needed help.=有啲係細朋友寫嘅，有啲係需要幫手嘅人寫嘅。
S Few of the *writers*|V knew,|- or cared,|N that he was not real.=寫信嘅人，好少知道佢唔係真人；知道嘅都唔在乎。

- So|S the bank|V gave|I one person|O a strange job:|- *secretary* to Sherlock Holmes.=於是銀行請咗一個人做一份好奇怪嘅工作：福爾摩斯嘅秘書。
S She or he|V answered|O the letters, year after year.=呢位秘書年復一年地回信。
S Mr Holmes,|S they|V wrote,|V had retired|- and|V was keeping|O bees in Sussex.=封信話：福爾摩斯先生已經退休，喺薩塞克斯養蜂。`,
        w: [['real', 15, ['真實嘅', '有名嘅', '好老嘅'], 'the stories', '佢係小說入面嘅人：唔係真嘅。'], ['writers', 48, ['寫信嘅人', '作家', '郵差'], 'the letters', '呢度寫嘅係信，唔係書：寫信嘅人。'], ['secretary', 5, ['秘書', '敵人', '醫生'], 'answered the letters', '下一句話佢嘅工作：替福爾摩斯回信。']],
        q: [['點解信會寄到嗰間銀行？', '銀行嘅地址包括咗 221 號', '福爾摩斯係老細', '郵差送錯', 3], ['寫信嘅人知唔知佢唔係真人？', '好少人知道或者在乎', '個個都知', '文章冇講', 6], ['秘書點樣解釋福爾摩斯唔可以幫手？', '佢退休養蜂咗', '佢病咗', '佢搬屋咗', 9]] },
      { k: 'feat', t: '過關：唔見咗十一日嘅作家', from: 'TRUE MYSTERIES', head: 'Eleven Days', sub: 'She wrote about people who disappear. Then she did so herself.', by: 'Tessa Quill', pic: 'agathax', pull: 'The one person who knew never said.', b: `
M On the night of 3 December 1926,|S Agatha Christie|V got into|O her car|- and|V drove|A away.=1926 年 12 月 3 日晚，克莉絲蒂上咗車，揸車走咗。
M Within a few days,|S the whole country|V was talking|- about it.=幾日之內，全國都講緊呢件事。

S Her car|V was found|A on a hill, above a deep *pit*.=佢架車喺一個山坡上面搵到，下面係個深坑。
A Inside|V were|S some clothes and an old driving licence.|S The driver|V was not.=車入面有啲衫同一張舊駕駛執照，但冇司機。
S Her husband|V had asked for|O a *divorce*.|S He|V loved|O another woman.|S Her name|V was|C Nancy Neele.=佢嘅老公要求離婚。佢鍾意咗另一個女人，名叫 Nancy Neele。

S More than a thousand policemen|V looked|- for her,|- and so did thousands of *volunteers*.=過千個警察去搵佢，仲有成千上萬嘅義工。
S Aeroplanes|V searched|O the hills.=連飛機都飛過山頭去搵。
S The man who wrote Sherlock Holmes|V took|O one of her gloves|- to a woman who talked to spirits.=寫福爾摩斯嘅嗰位作家，攞咗佢一隻手套去搵一個通靈嘅女人。

M All that time,|S a quiet guest|V was staying|A at a hotel in Harrogate, far to the north.=嗰段時間，喺好遠嘅北部，哈羅蓋特，一間酒店住咗一位好靜嘅客人。
S She|V had come|M from South Africa,|- she said.|S Her name|V was|C Mrs Neele.=佢話自己由南非嚟，叫 Neele 太太。
S A few people|V thought|O her face|V looked like|O that of the woman in the newspapers.=有幾個人覺得，佢塊面好似報紙上嗰個女人。

M On 14 December,|S the police|V came|A with her husband.|S It|V was|C her.=12 月 14 日，警察同佢嘅老公嚟咗。就係佢。

- Was she ill?|V Had|S she|V planned|O it?=佢係咪病咗？係咪計劃好㗎？
S Everyone|V had|O a *theory*.=人人都有一套講法。
S She|V lived|M for almost fifty more years|- and|V wrote|O dozens of books,|- but|S she|V gave|O few answers.=佢再活咗差唔多五十年，寫咗幾十本書，但從來冇俾過答案。`,
        w: [['pit', 5, ['坑', '山頂', '停車場'], 'deep|on a hill', '車喺上面，下面好深：一個大坑。'], ['divorce', 22, ['離婚', '生日會', '一封信'], 'He loved another woman', '老公鍾意咗人哋，想同佢分開。'], ['volunteers', 13, ['義工', '警察', '記者'], 'More than a thousand policemen', '同警察排埋一齊，都係嚟搵人嘅，但唔係警察。'], ['theory', 5, ['估嘅解釋', '一首歌', '一張票'], 'Was she ill?', '前面嗰啲問題，就係大家嘅估。']],
        q: [['車入面有乜嘢？', '衫同舊駕駛執照', '佢嘅信', '乜嘢都冇', 3], ['佢喺酒店用乜嘢名字？', '老公情人嘅姓', '佢自己嘅名字', '福爾摩斯', 9], ['佢後來點樣解釋？', '冇講清楚', '寫咗本書解釋', '話係為咗宣傳', 14]] }
    ],
    wd: [
      { n: '線索', w: ['insight|O|深入嘅了解|The dog gave me an insight.|隻狗令我睇得更加清楚。', 'scenario|O|設想嘅情況|In the best scenario, he says sorry.|最好嘅情況，係佢道歉。', 'testimony|O|證供|Her testimony changed twice.|佢嘅證供改咗兩次。', 'suspicion|O|懷疑|I have a suspicion about the cake.|我對嗰個蛋糕起咗疑心。', 'identification|O|身分證明；辨認|Please show some identification.|請出示身分證明。', 'revelation|O|揭露；驚人嘅發現|The last page was a revelation.|最後一頁真相大白。', 'explanation|O|解釋|I want an explanation, not a song.|我要嘅係解釋，唔係一首歌。', 'footprint|O|腳印|There was one footprint in the cake.|蛋糕上有一個腳印。'] },
      { n: '邊個喺現場', w: ['gentleman|S|紳士；先生|A gentleman opened the door.|一位男士開咗門。', 'journalist|S|記者|The journalist asked nine questions.|嗰個記者問咗九條問題。', 'sergeant|S|警長；中士|The sergeant wrote it all down.|警長將全部嘢寫低。', 'sheriff|S|（美國）警長|The sheriff rides a bicycle.|嗰個警長踩單車。', 'butler|S|管屋企|The butler knows everything.|管家乜嘢都知。', 'bishop|S|主教|The bishop lost his hat.|主教唔見咗帽。', 'physician|S|醫生（正式）|The physician looked at his tongue.|醫生睇吓佢條脷。', 'patrol|O|巡邏|The night patrol found a cat.|夜間巡邏隊搵到一隻貓。'] },
      { n: '點樣嘅案件', w: ['mysterious|C|神祕嘅|A mysterious box came today.|今日寄咗個好神祕嘅箱嚟。', 'evident|C|明顯嘅|His fear was evident.|一睇就知佢好驚。', 'anonymous|C|匿名嘅|The letter was anonymous.|嗰封信冇署名。', 'abandoned|C|俾人遺棄嘅|They met in an abandoned mill.|佢哋喺一間荒廢嘅磨坊見面。', 'alleged|C|據稱嘅|The alleged thief is five years old.|聽講係賊仔嘅嗰個人，得五歲。', 'scattered|C|散落嘅|Her papers were scattered on the floor.|佢嘅文件散落一地。', 'identical|C|一模一樣嘅|The two keys are identical.|兩條鎖匙一模一樣。', 'complicated|C|複雜嘅|The story is a little complicated.|故事有少少複雜。'] },
      { n: '追同搵', w: ['pursue|V|追趕；追求|They pursued him through the market.|佢哋追住佢跑過個街市。', 'encounter|V|遇上|He encountered a problem: a dog.|佢遇上一個問題：一隻狗。', 'conceal|V|隱藏|She concealed the key in her hair.|佢將條鎖匙收埋喺啲頭髮入面。', 'refer|V|提到；參考|He referred to his notes.|佢睇咗睇啲筆記。', 'elsewhere|A|喺別處|The answer is elsewhere.|答案喺其他地方。', 'presumably|M|大概；想必|Presumably, the cat is innocent.|隻貓應該係清白嘅。', 'accidentally|M|意外地|I accidentally called the police.|我唔小心打咗俾警察。', 'hence|M|所以|He is the cook, hence the knife.|佢係廚師，所以有把刀。'] }
    ],
    tl: { t: '案發嗰一刻，邊個做緊乜嘢？', tip: ['先後決定邊個有機會', '偵探問嘅，其實係先後：燈熄之前，定係之後？had left 係更加早就走咗；left 跟喺 when 後面，係跟住發生。'], s: [
      ['When the police came, the thief *had left*.', '警察嚟到嗰陣，賊仔已經走喇。', ['thief:d28 police:d50', 'thief:d62 police:d40', 'thief:d45 police:d45'], 0, 'had left 比 came 更加早：賊仔嗰點喺左邊。'],
      ['When the police came, the thief *left*.', '警察一嚟，賊仔就走咗。', ['thief:d22 police:d50', 'thief:b14-40 police:d50', 'police:d44 thief:d50'], 2, '兩個都係過去式：一件緊接一件。警察先嚟，賊仔先走。'],
      ['The dog *was barking* when the lights went out.', '燈熄嗰陣，隻狗吠緊。', ['bark:d30 lights:d50', 'bark:b28-62 lights:d46', 'lights:d30 bark:b40-62'], 1, 'was barking 係嗰刻正喺度做：棒蓋過燈熄嗰一點。'],
      ['The dog *barked* when the lights went out.', '燈一熄，隻狗就吠咗一聲。', ['bark:b20-46 lights:d46', 'bark:g50 lights:d30', 'lights:d42 bark:d49'], 2, 'barked 係一下子：燈熄咗，先叫。'],
      ['He *had been drinking* before he drove home.', '佢揸車返屋企之前，一直飲緊酒。', ['drink:b16-44 drive:d50', 'drink:b52-70 drive:d46', 'drink:d16 drive:b20-50'], 0, 'had been drinking：揸車之前嗰段時間一直飲緊。'],
      ['She *has known* him since school.', '佢由讀書時就認識佢。', ['know:b12-40', 'know:d12', 'know:b12-70'], 2, 'has known 加 since：由嗰陣一直到而家。']] },
    jb: { t: 'that 嘅六份工作', tip: ['先睇 that 後面', 'that 後面係名詞，就係「嗰個」；後面係成句說話，就係黏合字；前面係名詞、後面係動詞，就係介紹嗰個名詞；that of 係代替前面講過嘅嘢。'], s: [
      ['I saw *that* man near the bank.', '我喺銀行附近見過嗰個男人。', ['指住：嗰個', '黏住一句話', '咁'], 'I saw him, the one over there.', '後面跟住 man：指住嗰一個。'],
      ['She said *that* she was at home.', '佢話佢喺屋企。', ['黏住一句話', '指住：嗰個', '代替前面嘅嘢'], 'She said, "I was at home."', '後面係成句說話：只係黏合字，唔使翻譯。'],
      ['The car *that* hit him was red.', '撞低佢嗰架車係紅色嘅。', ['介紹前面嘅嘢', '指住：嗰個', '咁'], 'A car hit him. It was red.', '前面係 car，後面係 hit：介紹係邊架車。'],
      ['His voice is like *that* of a bear.', '佢嘅聲好似熊嘅聲。', ['代替前面嘅嘢', '黏住一句話', '指住：嗰個'], 'His voice is like the voice of a bear.', 'that of：代替 voice，唔使再講一次。'],
      ['It wasn\'t *that* late. It was nine.', '冇咁夜，九點啫。', ['咁', '介紹前面嘅嘢', '黏住一句話'], 'It wasn\'t very late.', '後面係 late：講到咩程度。'],
      ['He took the key. *That* was his first mistake.', '佢攞走咗鎖匙。呢個係佢第一個錯。', ['指頭先成件事', '黏住一句話', '咁'], 'Taking the key was his first mistake.', '放喺句頭，後面係 was：指上一句嗰件事。']] },
    fl: { t: '一個細字，案情就變', tip: ['一個細字，差好遠', 'few 同 a few 只差一個 a，一個係「差唔多冇」，一個係「有幾個」。偵探讀證供，就係睇呢啲細字。'], s: [
      ['_ people saw him.', '搵唔到乜嘢證人。', ['Few', 'A few', 'Quite a few'], ['差唔多冇人', '有幾個人', '頗多人'], 'few 冇 a：差唔多冇。'],
      ['We have _ time. Sit down.', '仲有時間，唔使急。', ['a little', 'little', 'no'], ['有少少時間', '差唔多冇時間', '冇時間'], 'a little 係有少少，所以可以坐低。'],
      ['She took one cake, and I took _.', '隻碟得兩個蛋糕。', ['the other', 'another', 'the others'], ['淨返嗰一個', '是但再一個', '淨返嗰幾個'], '得兩個：攞咗一個，淨返嘅係 the other。'],
      ['He asked for _ glass.', '佢飲完一杯，仲想飲。', ['another', 'the other', 'a clean'], ['再嚟一杯', '另外嗰一隻', '一隻乾淨嘅'], 'another 係多一個。'],
      ['_ of the brothers was there.', '兩兄弟都唔喺場。', ['Neither', 'One', 'The older'], ['兩個都冇', '其中一個', '大嘅嗰個'], 'neither 係兩個都唔係。'],
      ['I _ believe him.', '我差唔多完全唔相信佢。', ['hardly', 'really', 'now'], ['差唔多唔', '真嘅', '而家'], 'hardly 唔係「好努力」，係「差唔多唔」。']] }
  });
})(window.ENG_ROUTE);
/* 第 105、106 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.spans[n] = m.tl; R.jobs[n] = m.jb; R.flips[n] = m.fl; };

  /* ═════ 第 105 站 拍賣 ═════ */
  S(105, {
    st: { n: '拍賣', can: '睇得明拍賣目錄同長介紹：邊一段係介紹緊嘢，嘢有幾件、邊個做嘅、邊個買咗', st: [109], art: 's105',
      more: ['in which、most of which 一睇就拆開', 'bought、sitting 係縮短咗嘅介紹', '形容詞排隊，先睇最後一個'] },
    tr: { n: '形容詞排隊', idea: '一件嘢前面有幾個形容詞，佢哋有固定次序：先係感覺，跟住大細、年紀、形狀、顏色，再嚟係邊度嚟嘅、用乜嘢做嘅。越近嗰件嘢，越係事實。所以唔認識嘅字，睇佢排喺邊度，就知佢講乜嘢。',
      ex: ['a lovely small old round *walnut* table', '排喺最後，緊貼 table：講枱用乜嘢做。walnut 係胡桃木。', 'round|table'],
      l: [
        { n: '最近嗰件嘢：材料同嚟歷', s: [
          ['She sold a small old round *walnut* table.', '佢賣咗一張又細又舊嘅圓形胡桃木桌。', ['胡桃木做嘅', '好樣衰嘅', '巨大嘅'], 'round|table', '排喺最後，緊貼 table：講用乜嘢做。'],
          ['He wore a long black *velvet* coat, soft as a cat.', '佢着住件黑色天鵝絨長褸，軟到好似隻貓咁。', ['天鵝絨嘅', '年老嘅', '貴嘅'], 'black|coat', '排喺顏色後面：話係乜嘢布料。'],
          ['It is a beautiful tall *Persian* vase from the 1600s.', '呢個係一個 1600 年代、又高又美嘅波斯花樽。', ['波斯嘅', '破爛嘅', '圓形嘅'], 'tall|vase', '大楷開頭，又貼住 vase：講佢由邊度嚟。'],
          ['Lot 9 is a large blue *ceramic* fish, sold as seen.', '第 9 號係一條藍色嘅大陶瓷魚，照現狀出售。', ['陶瓷嘅', '會游水嘅', '好傷心嘅'], 'blue|fish', '排喺顏色後面：話係乜嘢做嘅。'],
          ['They found two tiny silver *wedding* spoons.', '佢哋搵到兩隻細細嘅銀製結婚湯匙。', ['結婚用嘅', '生鏽嘅', '好重嘅'], 'silver|spoons', '比材料更加近：講用嚟做乜嘢。'],
          ['He collects old green *wine* bottles, all empty.', '佢儲綠色嘅舊酒樽，全部都係吉嘅。', ['裝酒嘅', '玻璃嘅', '好細嘅'], 'green|bottles', '最貼近 bottles：講佢係邊一種樽。']] },
        { n: '排喺最前：感覺同大細', s: [
          ['What a *hideous* big yellow lamp! Who would buy it?', '好樣衰嘅一盞大黃燈！邊個會買？', ['樣衰嘅', '金屬嘅', '法國嘅'], 'Who would buy it', '排喺 big 前面：講感覺。冇人想買，就係樣衰。'],
          ['It was an *exquisite* little gold watch. Nobody breathed.', '嗰隻係好精美嘅細金錶，大家忍住唔敢抖氣。', ['非常精美嘅', '圓形嘅', '瑞士嘅'], 'Nobody breathed', '排喺 little 前面：講感覺。大家睇呆咗，係好睇。'],
          ['She wore a *gaudy* long pink hat with lights on it.', '佢戴住頂花巧俗氣嘅粉紅色長帽，仲有燈添。', ['俗氣嘅', '羊毛嘅', '後生嘅'], 'with lights on it', '排喺最前：講感覺。粉紅加燈，太花巧。'],
          ['He bought an *enormous* old wooden bed. It did not fit.', '佢買咗張好大嘅舊木牀，放唔入去。', ['巨大嘅', '意大利嘅', '藍色嘅'], 'It did not fit', '排喺 old 前面：講大細。放唔入屋。'],
          ['A *dainty* little cup broke in his big hand.', '一隻精巧嘅細杯喺佢隻大手入面碎咗。', ['細巧精緻嘅', '鐵造嘅', '污糟嘅'], 'little cup|broke', '排喺 little 前面：講感覺。又細又易碎。'],
          ['I paid $2 for this *shabby* old leather bag.', '我用兩蚊買咗呢個殘舊嘅手袋。', ['破舊嘅', '皮製嘅', '方形嘅'], '$2', '排喺 old 前面：講感覺。兩蚊，唔會好新。']] }] },
    tx: [
      { k: 'lotpg', t: '第 41 號：一張冇人坐得舒服嘅櫈', from: 'HARGREAVE & DUNN', no: '41', est: '$40 – $60', sold: '$4,100', ic: 'chair', b: `
S A tall old oak chair,|D made in 1790,|D in which nobody has ever sat comfortably.=一張高背舊橡木櫈，1790 年製造，從來冇人坐得舒服。
V Made|- for a judge|- by a carpenter he had once sent to *prison*.=為一位法官而造；造櫈嘅木匠，曾經俾佢判過監。

S It|V has|O four legs,|- three of which are the same *length*.=張櫈有四隻腳，其中三隻一樣長。
S The seat,|D covered in red leather,|V is|C *original*.|S So|V is|S the nail.=櫈面包住紅色皮革，係原裝嘅。嗰口釘都係。

S It|V has belonged to|O nine families,|- all of whom gave it away.=佢曾經屬於九個家庭，每一家都將佢送走。
S Buyers wishing to sit in it|V do so|M at their own risk.=想坐上去嘅買家，後果自負。`,
        w: [['prison', 22, ['監獄', '學校', '法國'], 'a judge|sent', '法官會將人送去邊度？'], ['length', 48, ['長度', '價錢', '顏色'], 'four legs', '講櫈腳，long 變名詞就係 length。'], ['original', 47, ['原裝嘅', '有創意嘅', '平嘅'], 'made in 1790', '舊嘢講 original：由一開始就有，冇換過。']],
        q: [['木匠點解要造一張難坐嘅櫈？', '嗰位法官曾經判佢坐監', '佢手藝差', '木唔夠', 1], ['櫈點解會搖？', '有一隻腳長度唔同', '太舊', '冇釘', 2], ['以前嘅主人點樣處理佢？', '全部送走咗', '放入博物館', '燒咗', 4]] },
      { k: 'talk', t: '只不過係揮揮手', av: 'f2', pic: 'hand price', vo: 'mf', b: `
A>V Put|O your hand|A *down*!=放低隻手！
B>- Why?|S I|V 'm waving|- at Peter.=點解？我同緊 Peter 揮手。
A>S You|V just bought|O a bear.=你啱啱買咗一隻熊。
B>- A what?=一隻咩話？
A>- A *stuffed* bear,|D standing on one leg.=一隻熊嘅標本，單腳企喺度嗰隻。
B>- For how much?=幾多錢？
A>- Six hundred pounds.=六百鎊。
B>S That|V 's|C the money|D with which we were going to fix the roof!=嗰啲錢係用嚟整屋頂㗎！
A>- I know.|S Peter|V is waving|M back.=我知。Peter 而家都揮緊手。
B>- Good old Peter.|V Is|S he|V buying|O it|- from us?=好嘢，Peter。佢想同我哋買呀？
A>- No.|S He|V just bought|O the other one.=唔係。佢啱啱買咗另外嗰隻。`,
        w: [['down', 25, ['放低', '唔開心', '壞咗'], 'Put your hand', '手舉住就係出價：快放低。'], ['stuffed', 5, ['做成標本嘅', '食得好飽嘅', '會跳舞嘅'], 'standing on one leg', '賣得出去、企喺度唔動嘅熊：唔係生嘅。']],
        q: [['佢點解舉起手？', '同朋友打招呼', '想買熊', '問問題', 1], ['嗰六百鎊本來用嚟做乜嘢？', '修屋頂', '買車', '還俾 Peter', 7], ['Peter 揮手之後點樣？', '都買咗一隻熊', '買走佢哋嘅熊', '離開咗', 10]] },
      { k: 'mail', t: '你寄嚟嘅十二件嘢', from: 'Marta Quist, Hargreave & Dunn', sub: 'The box you sent us', pic: 'box lens', b: `
- Dear Mr Abbott,=Abbott 先生：
- Thank you for your box of twelve objects, most of which arrived safely.=多謝你寄咗一箱十二件嘢嚟，大部分都平安到達。
S The two paintings,|D both of which are signed "Rembrandt",|V were painted|M after 1950.|S One of them|V *shows*|O a bus.=嗰兩幅畫都簽咗「林布蘭」，但係 1950 年後畫嘅。其中一幅仲畫咗架巴士。
S The Roman coin|V has|O a date on it: 44 BC.|S Nobody in 44 BC|V knew|N that.=嗰枚羅馬錢幣上面寫住日期：公元前 44 年。公元前 44 年嘅人，唔會知道呢件事。
S The silver spoons|V are|C spoons.=嗰啲銀匙，的確係匙。

- However,|S the old cloth|D in which you *wrapped* them|V is|C another story.=不過，你用嚟包佢哋嘅嗰塊舊布，就係另一回事喇。
S It|V is|C a Persian carpet,|D made around 1650.=嗰個係一塊波斯地毯，大約 1650 年織成。
S We|V should be delighted|N to sell it.=我哋好樂意替你拍賣。
V Would|S you|V like|O the rest|M *back*?=其餘嘅，使唔使寄返俾你？
- Yours sincerely,=謹上，
- Marta Quist=Marta Quist`,
        w: [['shows', 8, ['畫住', '表演', '節目'], 'painted after 1950', '講一幅畫：上面見到乜嘢。'], ['wrapped', 32, ['包住', '洗乾淨', '偷咗'], 'the old cloth', '用一塊布，將啲嘢點呀？包起。'], ['back', 25, ['還俾你', '背部', '後面'], 'the rest', '嘢係佢寄嚟嘅：寄返去俾佢。']],
        q: [['點樣知嗰兩幅畫係假嘅？', '畫入面有巴士', '冇簽名', '太細', 2], ['錢幣點解一定係假嘅？', '當時嘅人唔會寫「公元前」', '太新', '係銀造嘅', 3], ['乜嘢先至值錢？', '包嘢嘅布', '銀匙', '錢幣', 6]] },
      { k: 'news', t: '車房拍賣入面嘅寶貝', head: 'The $35 Bowl', pic: 'mingbowl', b: `
S A man|D looking for nothing special|V stopped|A at a yard sale near New Haven, in America.=喺美國紐黑文附近，一個冇打算買乜嘢嘅男人，喺一個車房拍賣前停低。
S He|V saw|O a small white bowl|D painted with blue flowers.=佢見到一隻畫咗藍花嘅白色細碗。
S The price|V was|C $35.|S He|V paid|O it.=個價係 35 蚊。佢照俾。

- Later|S he|V sent|O photos|- to an auction house,|- whose experts see pictures like these every week.=後來佢將相寄俾拍賣行；嗰度嘅專家，每星期都睇呢類相。
S Most of them|V show|O nothing.|S This one|V made|O them|V *sit up*.=大部分都冇乜嘢。呢張令佢哋精神一振。

S The bowl|V was made|M in the early 1400s|- for the *court* of a Chinese emperor.=嗰隻碗係 1400 年代初，為中國皇帝嘅宮廷造嘅。
S Only seven like it|V are known,|- most of which are in museums.=已經知嘅同類得七隻，大部分喺博物館。

M In March 2021|S it|V was sold|A in New York|- for $721,800.=2021 年 3 月，佢喺紐約以 721,800 元賣出。
S That|V is|C more than twenty thousand times|O what he had paid.=嗰個係佢俾嘅錢嘅兩萬倍以上。

S Nobody|V knows|N how it came to be at a yard sale.=冇人知，佢點會去咗車房拍賣。
S Somebody, somewhere,|V probably ate|O cereal|- from it.=大概某時某地，有人用佢食過麥片。`,
        w: [['sit up', 17, ['精神一振', '坐喺上面', '瞓着'], 'show nothing', '平時冇乜嘢好睇，呢張唔同：睇得坐直咗身。'], ['court', 8, ['宮廷', '法庭', '球場'], 'emperor', '皇帝嘅 court：宮廷。']],
        q: [['佢買碗嗰陣，知唔知佢值錢？', '文章話佢冇打算買乜嘢', '佢係專家', '賣家話俾咗佢', 0], ['拍賣行嘅專家點解特別？', '每星期睇好多相', '淨係睇碗', '住喺紐黑文', 3], ['已經知嘅同類碗有幾多隻？', '七隻', '三十五隻', '一隻', 6]] },
      { k: 'feat', t: '過關：賣出之後先碎咗嘅畫', from: 'THE ART PAGES', head: 'Going, Going, Torn', sub: 'The price was a million pounds. Then the picture began to move.', by: 'Felix Arden', pic: 'shredx', pull: 'They had sold one picture. They now had another.', b: `
S Banksy|V is|C an artist|D whose real name few people know.=Banksy 係一位藝術家，好少人知佢嘅真名。
S He|V paints|A on walls,|M at night,|- and|S he|V *laughs*|- at rich people who buy art.=佢喺夜晚，喺牆上面畫畫，都取笑買藝術品嘅有錢人。

M One evening in October 2018,|S one of his pictures|V was sold|A in London.=2018 年 10 月一個夜晚，佢一幅畫喺倫敦拍賣。
S It|V showed|O a little girl|D reaching for a red balloon.=畫入面有個細女仔，伸緊手去捉一個紅色氣球。
S The picture,|D set in a heavy gold *frame*,|V went for|O about a million pounds.=嗰幅畫鑲喺厚重嘅金框入面，大約以一百萬鎊成交。
S The *hammer*|V came down.=拍賣官個鎚仔敲落嚟。

- Then|S something|V began to beep.=跟住，有啲嘢開始嗶嗶聲響。
S The picture|V slid|A down through the bottom of the frame,|D cut into long thin *strips*.=嗰幅畫由框底滑咗出嚟，俾人切成一條條長長嘅幼條。
S Hidden inside|V was|S a machine|D which the artist had built years before.=入面收埋咗一部機器，係藝術家多年前裝入去嘅。
S He|V had done|O it,|- he wrote,|- "in case it was ever put up for auction".=佢寫道，佢咁樣做，係「以防有一日佢俾人攞去拍賣」。

S Two men|V carried|O it|A out of the room.=兩個人將佢搬走。
S Half of the picture,|D still in the frame,|V was|C *unhurt*.=畫嘅一半仲喺框入面，完好無缺。
S The other half|V hung|A below.=另一半垂喺下面。

V Did|S the buyer|V want|O her money|M back?|- She did not.=個買家想唔想攞返啲錢？佢唔想。
S They|V gave|O the work|O a new name, "Love Is in the Bin".=作品有咗新名字：《愛喺垃圾桶》。

M Three years later,|S it|V was sold|M again,|- this time for eighteen and a half million.=三年後，佢再次拍賣，今次係一千八百五十萬鎊。
S It|V is|C perhaps the only picture in the world|- which became worth more by being destroyed.=佢可能係世上唯一一幅，因為俾人整爛而更加值錢嘅畫。`,
        w: [['laughs', 92, ['取笑', '笑住瞓', '送禮物俾'], 'rich people who buy art', 'laugh at 一啲人：唔係開心地笑，係取笑。'], ['frame', 5, ['畫框', '火焰', '櫈'], 'set in|gold', '畫鑲喺入面，金色、好重：畫框。'], ['hammer', 41, ['鎚仔', '燈', '機器'], 'was sold', '拍賣成交時敲下去嘅嘢。'], ['strips', 5, ['長條', '脫衣', '條紋布'], 'cut into long thin', '前面講切成又長又幼嘅：一條一條。'], ['unhurt', 45, ['冇受損', '好傷心', '唔見咗'], 'still in the frame', 'un- 加 hurt：冇受傷，即係完好。']],
        q: [['幅畫點樣碎㗎？', '框入面收埋咗機器', '買家剪嘅', '跌喺地下', 8], ['藝術家點解咁做？', '以防有人攞去拍賣', '想要錢', '畫得唔好', 9], ['第二次賣嘅價錢點樣？', '貴好多', '平好多', '一樣', 15]] }
    ],
    wd: [
      { n: '拍賣嘅嘢', w: ['artwork|O|藝術品|The artwork fell off the wall.|嗰件藝術品由牆上跌落嚟。', 'jewelry|O|首飾|She wears no jewelry at work.|佢返工唔戴首飾。', 'pearl|O|珍珠|He found a pearl in his soup.|佢喺湯入面搵到一顆珍珠。', 'diamond|O|鑽石|The diamond was made of glass.|嗰顆鑽石係玻璃造嘅。', 'horn|O|角；號角|The old horn still makes a sound.|嗰個舊號角仲會響。', 'vessel|O|容器；船|It is a small clay vessel for oil.|呢個係裝油用嘅細陶器。', 'gem|O|寶石|The little shop is a hidden gem.|嗰間細舖係粒收埋咗嘅寶石。', 'ornament|O|擺設；裝飾品|The ornament looks like a potato.|嗰件擺設好似個薯仔。'] },
      { n: '出價同算帳', w: ['bid|V|出價|He bid ten dollars for the lamp.|佢出價十蚊買嗰盞燈。', 'transaction|O|交易|The transaction took one minute.|嗰宗交易只用咗一分鐘。', 'earnings|O|收入|Her earnings went up this year.|佢今年嘅收入增加咗。', 'expense|O|開支|The dog is our biggest expense.|隻狗係我哋最大嘅開支。', 'margin|O|差距；利潤|She won by a small margin.|佢贏少少啫。', 'acquisition|O|收購；得到嘅嘢|The bear is his latest acquisition.|嗰隻熊係佢最新買返嚟嘅。', 'recommendation|O|推薦|I bought it on your recommendation.|我聽你推薦先買嘅。', 'partnership|O|合夥關係|The partnership lasted twelve days.|嗰段合夥關係得十二日。'] },
      { n: '點樣嘅寶貝', w: ['precious|C|珍貴嘅|Time is precious; so is sleep.|時間好珍貴，瞓覺都係。', 'prominent|C|顯眼嘅；著名嘅|He has a prominent nose.|佢個鼻好顯眼。', 'elaborate|C|精細複雜嘅|It was an elaborate plan for a cake.|為咗一個蛋糕，計劃真夠複雜。', 'distinctive|C|獨特嘅|She has a distinctive laugh.|佢嘅笑聲好獨特。', 'wealthy|C|富有嘅|The wealthy man wore old shoes.|嗰個有錢人着住舊鞋。', 'iconic|C|有代表性嘅|It is the city\'s iconic red tram.|嗰個係呢城市最有代表性嘅紅色電車。', 'legendary|C|傳奇嘅|Her apple pie is legendary.|佢個蘋果批係個傳奇。', 'classical|C|古典嘅|Cows like classical music.|牛鍾意古典音樂。'] },
      { n: '多同少，快同慢', w: ['demonstrate|V|示範；證明|He demonstrated how to fold it.|佢示範點樣摺。', 'distinguish|V|分辨|Can you distinguish real from fake?|你分唔分得出真假？', 'emerge|V|出現；冒出嚟|A cat emerged from the vase.|一隻貓由花樽入面鑽出嚟。', 'incredibly|M|極其|The bowl is incredibly thin.|嗰隻碗薄到不得了。', 'primarily|M|主要地|It is primarily a hat.|佢主要係一頂帽。', 'increasingly|M|越嚟越|He became increasingly worried.|佢越嚟越擔心。', 'heavily|M|大量地；沉重地|It snowed heavily all night.|成晚下大雪。', 'partially|M|部分地|The door was partially open.|道門半開住。'] }
    ],
    tl: { t: '賣咗冇？', tip: ['賣咗、正喺度賣、就快賣', '同一個 sell，時間可以好唔同。had been sold 更加早就賣咗，was being sold 正喺度賣，has just been sold 啱啱先賣，will have been sold 到嗰陣就賣完。'], s: [
      ['The vase *had been sold* before we arrived.', '我哋到之前，花樽已經賣咗。', ['sell:d26 arrive:d48', 'arrive:d26 sell:d48', 'sell:b34-62 arrive:d48'], 0, 'had been sold 比 arrived 更加早。'],
      ['The vase *was being sold* as we arrived.', '我哋到嗰陣，花樽拍賣緊。', ['sell:d24 arrive:d46', 'sell:b32-60 arrive:d46', 'arrive:d30 sell:d84'], 1, 'was being sold 係嗰刻正喺度進行：棒蓋過嗰一點。'],
      ['The vase *has just been sold*.', '花樽啱啱賣咗。', ['sell:d20', 'sell:d82', 'sell:d66'], 2, 'just 係啱啱：嗰一點好貼近而家。'],
      ['It *will have been sold* by noon.', '到中午，佢就已經賣咗。', ['noon:d80 sell:d92', 'sell:d82 noon:d94', 'sell:d40 noon:d94'], 1, 'by noon 係最遲到中午：未來賣咗，但比中午早。'],
      ['The price *has been rising* since March.', '價錢由三月起一直上升。', ['rise:b24-70', 'rise:b24-46', 'rise:d24'], 0, 'has been rising：由三月一直到而家。'],
      ['She *had owned* it for years before she looked inside.', '佢擁有咗好多年，先至打開嚟睇。', ['own:b48-70 look:d24', 'own:d12 look:b20-50', 'own:b12-48 look:d48'], 2, 'had owned for years：睇之前嗰啲年，係一條棒。']] },
    jb: { t: 'painted 嘅六份工作', tip: ['先搵真正嘅動作', '一句話得一個真正嘅主要動作。見到 -ed 字，先問：主角真係做咗未？定係只係介紹緊一件嘢、講佢俾人點樣？'], s: [
      ['My son *painted* the door.', '我個仔油咗道門。', ['真正嘅動作', '介紹前面嘅嘢', '放喺前面做背景'], 'He did the work.', '前面係主角 my son，後面係嘢：佢真係動手做。'],
      ['The door *painted* red is mine.', '油咗紅色嘅嗰道門係我嘅。', ['介紹前面嘅嘢', '真正嘅動作', '已經完成'], 'The door which is painted red is mine.', '真正嘅動詞係 is；painted 只係介紹邊道門。'],
      ['The door was *painted* by a child.', '道門係一個細路油㗎。', ['俾人做', '真正嘅動作', '搵人做'], 'A child painted the door.', '前面有 was，後面有 by：門俾人油。'],
      ['I have *painted* three doors today.', '我今日已經油咗三道門。', ['已經完成', '俾人做', '介紹前面嘅嘢'], 'Three doors are finished now.', '前面有 have：到而家為止完成咗。'],
      ['We had the door *painted*.', '我哋搵人油咗道門。', ['搵人做', '真正嘅動作', '已經完成'], 'We paid someone to paint it.', 'had 加嘢加 painted：唔係自己動手。'],
      ['*Painted* red, the old door looked new.', '油上紅色之後，舊門好似新嘅咁。', ['放喺前面做背景', '俾人做', '搵人做'], 'Because it was red, it looked new.', '放喺句頭，加逗號：先講情況，再講主角。']] },
    fl: { t: '細細個介詞，差一百萬', tip: ['介詞係關係', '畫係佢畫嘅，定係畫咗佢？用銀造，定係只包咗一層銀？目錄入面，一個介詞就差好多錢。'], s: [
      ['It is a painting _ my uncle.', '畫入面嘅人，就係我叔叔。', ['of', 'by', 'for'], ['畫嘅係佢', '係佢畫嘅', '送俾佢嘅'], 'a painting of 一個人：畫入面睇到佢。'],
      ['The box is _ silver.', '入面係木，出面先係銀。', ['covered in', 'made of', 'full of'], ['出面包咗一層', '成件用佢造', '裝滿咗'], 'covered in 淨係講出面嗰一層。'],
      ['She _ the vase.', '佢舉咗手，但未必買得到。', ['bid for', 'paid for', 'looked after'], ['出價', '俾咗錢', '照顧'], 'bid for 係出價爭取，仲未俾錢。'],
      ['We got there _.', '差啲就錯過，好彩趕得上。', ['in time', 'on time', 'at last'], ['嚟得切', '準時', '終於'], 'in time 係嚟得切；on time 係準時。'],
      ['She has nine clocks, _ work.', '九個鐘，一個都唔郁。', ['none of which', 'most of which', 'two of which'], ['一個都冇', '大部分', '其中兩個'], 'none of which：當中一個都冇。'],
      ['He bid _ his brother.', '兄弟兩個都想買，越叫越高。', ['against', 'for', 'instead of'], ['同佢競爭', '替佢出價', '代替佢出價'], 'against 係對住幹。']] }
  });

  /* ═════ 第 106 站 夢 ═════ */
  S(106, {
    st: { n: '瞓同夢', can: '睇得明故事入面嘅背景：人做緊乜嘢嗰陣，同時發生乜嘢；分得清「記得做」同「記得做過」', st: [110], art: 's106',
      more: ['句頭嘅 -ing 係背景', 'his hands shaking 好似電影鏡頭', 'remember to 同 remember doing'] },
    tr: { n: '-ly 嘅畫面', idea: '-ly 嘅字講一件事「點樣」發生。唔認識，就閂埋眼諗吓嗰個動作：喺呢情況下，佢會點樣做？通常前後會話俾你知個結果：整醒咗人，就係大聲；冇人聽到，就係輕輕哋。',
      ex: ['He *abruptly* stopped singing and ran out.', '唱到一半就跑出去：唔係慢慢停，係突然停。', 'stopped singing and ran out'],
      l: [
        { n: '諗吓佢點樣做', s: [
          ['He *abruptly* stopped singing and ran out of the room.', '佢突然唔唱咗，跑出房。', ['突然', '溫柔地', '每日'], 'ran out of the room', '諗吓：唱到一半就跑，係好突然。'],
          ['The baby slept *soundly*. Even the drum did not wake her.', 'BB瞓得好熟，連鼓聲都嘈唔醒佢。', ['好熟地', '好嘈地', '喺街上'], 'did not wake her', '鼓聲都嘈唔醒：瞓得好深。同 sound 聲冇關係。'],
          ['I *vaguely* remember her face. Was her hair red?', '我隱約記得佢個樣。佢係咪紅頭髮？', ['模糊地', '清楚地', '嬲地'], 'Was her hair red?', '連頭髮顏色都唔肯定：記得唔清楚。'],
          ['She *drowsily* reached for the clock and missed it.', '佢矇查查噉伸手去攞鬧鐘，摸唔到。', ['矇查查噉', '勇敢地', '準確地'], 'missed it', '伸手都攞唔中：仲未瞓醒。'],
          ['He crept *stealthily* past the sleeping dog.', '佢靜靜雞行過嗰隻瞓着咗嘅狗。', ['偷偷地', '大步地', '開心地'], 'crept|sleeping dog', '驚嘈醒隻狗：靜靜雞咁行。'],
          ['She sighed *wistfully* and looked at the old photo.', '佢望住張舊相，有啲掛住以前咁嘆咗啖氣。', ['懷念地', '匆忙地', '大聲咁'], 'looked at the old photo', '望住舊相嘆氣：掛住以前。']] },
        { n: '前後就係提示', s: [
          ['The door opened *noiselessly*. Nobody turned round.', '道門冇聲咁打開，冇人擰轉頭。', ['冇聲地', '用力地', '慢咗一日'], 'Nobody turned round', 'noise 加 less 加 ly：冇聲。'],
          ['He snored so *thunderously* that the neighbours came.', '佢打鼻鼾響到好似行雷，鄰居都嚟咗。', ['好似行雷咁響', '好有禮貌', '輕輕地'], 'the neighbours came', '鄰居都嚟咗：非常大聲。thunder 係雷。'],
          ['She answered *curtly*: "No." Then she shut the door.', '佢冷淡咁答咗句：「唔。」就閂門。', ['短而冷淡咁', '詳細地', '開心地'], '"No."', '淨係講一個字就閂門：好冷淡。'],
          ['He *reluctantly* got out of bed, one foot at a time.', '佢好唔情願咁落牀，一隻腳、再一隻腳。', ['唔情願咁', '飛快地', '自豪地'], 'one foot at a time', '慢吞吞：個心唔想。'],
          ['They argued *incessantly*, from breakfast to bedtime.', '佢哋由早餐嘈到瞓覺，嘈到冇停過。', ['不停咁', '偶然地', '細細聲咁'], 'from breakfast to bedtime', '由早到晚：冇停過。'],
          ['She smiled *faintly*. You had to look twice to see it.', '佢淡淡一笑，要睇兩次先睇得出。', ['微微地', '大大地', '假裝地'], 'look twice to see it', '要好留心先見到：好淡、好輕。']] }] },
    tx: [
      { k: 'sleepg', t: '尋晚瞓成點？', from: 'DREAMLY', head: 'Good morning, Ines.', score: 48, hyp: [0, 1, 2, 3, 2, 0, 1, 2, 0, 1, 0, 2, 3, 2, 1, 0], cells: [['Asleep', '2 h 12 m'], ['Woke up', '9 times'], ['Deep sleep', '31 min']], b: `
S You|V fell|C asleep|M at 1:40,|- holding your phone.=你喺 1 時 40 分攞住手機瞓着咗。
M Having read about sleep for two hours,|S you|V *hardly* slept.=睇咗兩個鐘關於瞓覺嘅文章，你就差唔多冇瞓過。

M At 3:15|S you|V sat up|- and|V said|O "The boat is *full*."=3 時 15 分，你坐起身話：「船滿咗。」
S We|V recorded|O it.|V Tap|N to listen.=我哋錄咗音。撳一下就聽到。
S The snoring|V was not|C yours.|S It|V *matches*|O that of a dog.=鼻鼾聲唔係你嘅。同隻狗嘅吻合。

- Tip for tonight:|V stop|V looking|A at this screen.=今晚嘅提示：唔好再睇呢個螢幕。
V Remember|N to charge your phone|- in another room.=記得將手機放喺另一間房充電。`,
        w: [['hardly', 14, ['差唔多冇', '好努力', '硬硬地'], 'for two hours|slept', '同 hard 冇關係：差唔多冇瞓過。'], ['full', 8, ['滿咗', '食飽咗', '完整嘅'], 'The boat', '講一條船：坐滿咗人。'], ['matches', 8, ['吻合', '火柴', '比賽'], 'that of a dog', '兩把聲一樣：吻合。']],
        q: [['佢瞓之前做緊乜嘢？', '睇關於瞓覺嘅文章', '聽音樂', '跟狗玩', 1], ['鼻鼾聲係邊個嘅？', '狗', '佢自己', '船長', 4], ['程式叫佢今晚做乜嘢？', '唔好睇手機', '早啲食飯', '買條船', 5]] },
      { k: 'talk', t: '又係嗰個夢', av: 'man', pic: 'bed speech', vo: 'mf', b: `
A>S I|V had|O that dream|M again.=我又發嗰個夢。
B>- Which one?=邊一個？
A>- I'm standing on a stage,|D my hands shaking.=我企喺台上，雙手震緊。
A>S Everyone|V is waiting.|- And|S I|V have|O no shoes on.=大家等緊，而我冇着鞋。
B>- Everybody|V has|O that one.=人人都發過呢個夢。
A>- Not knowing what to say,|S I|V *bow*.=我唔知講乜嘢好，就鞠咗個躬。
B>- And then?=跟住呢？
A>S They|V *clap*.|S They|V won't stop|V clapping.=佢哋拍手，拍極都唔停。
B>- That's nice!=咁幾好呀！
A>- No.|S Waking up,|S I|V realised|N it was the rain.=唔好喇。醒返先發現，係落雨聲。
B>- On the roof?=落喺屋頂嘅雨聲？
A>- On my bed.|S I|V forgot|N to shut the window.=落咗喺我張牀度。我唔記得咗閂窗。
B>- Were you wearing shoes?=咁你有冇着鞋？
A>- I am now.|S The carpet|V is|C *soaking*.=而家着咗。張地毯濕晒。`,
        w: [['bow', 21, ['鞠躬', '弓', '蝴蝶結'], 'on a stage|clap', '喺台上，之後大家拍手：彎身鞠躬。'], ['clap', 22, ['拍手', '離開', '大笑'], 'I bow', '鞠躬之後，觀眾會做乜嘢？'], ['soaking', 22, ['濕透', '好軟', '好貴'], 'the rain', '雨打入嚟，地毯點樣？']],
        q: [['發夢嗰陣佢冇咗乜嘢？', '鞋', '講稿', '觀眾', 3], ['拍手聲其實係乜嘢？', '雨聲', '鄰居', '鬧鐘', 9], ['佢唔記得咗做乜嘢？', '閂窗', '着鞋', '熄燈', 11]] },
      { k: 'forum', t: '有冇人都係咁？', from: 'NightOwls', head: 'Falling in your sleep', heads: [['tess_g', '3:02 am', 211], ['Omar', '3:04 am', 187], ['DrLiu', '7:30 am', 640], ['tess_g', '3:11 am', 95]], pic: 'bed stairs', b: `
M Just as I was falling asleep,|S I|V *felt*|N myself fall off a step.=我就快瞓着嗰陣，覺得自己踏空咗一級樓梯。
S I|V woke|M with my leg kicking|- and|O my heart|V beating|M like a drum.|V Am|S I|C ill?=我醒返嗰陣隻腳踢緊，個心跳到好似打鼓。我係咪病咗？

- Same here.|S I|V once kicked|O my husband|A out of bed.=我都係。有一次踢咗老公落牀。
S Having apologised,|S I|V did|O it|M again.=道歉之後，我又踢咗一次。

- Good morning, all.|S This|V is|C very *common*,|- and|S it|V does no harm.=大家早晨。呢樣好常見，冇害處。
S Falling asleep,|S your muscles|V *relax*;|S now and then|S one of them|V jumps.=就快瞓着嗰陣，肌肉會放鬆；間中有一塊會跳一跳。
S Being tired|V makes|O it|C worse.|S So|V does|S coffee,|- and reading about it at three in the morning.=太攰會更加犀利。咖啡都會，半夜三點睇呢啲文都會。

- It is the next night.|S It|V is|C 3:11.|V *Go on*,|- ask me why I'm awake.=到咗第二晚，3 時 11 分。嚟啦，問我點解仲未瞓。`,
        w: [['felt', 41, ['感覺到', '毛氈', '跌低咗'], 'myself fall', 'feel 嘅過去式：覺得自己跌落去。'], ['common', 29, ['常見', '危險', '有禮貌'], 'Same here', '人哋都話「我都係」：好多人都有。'], ['relax', 22, ['放鬆', '變硬', '發痛'], 'Falling asleep', '快瞓着嗰陣，肌肉會點樣？'], ['Go on', 7, ['嚟啦', '繼續行', '打開'], 'ask me', '叫人做落去：嚟啦，問啦。']],
        q: [['佢點解會醒？', '覺得自己踏空咗', '老公踢佢', '電話響', 0], ['醫生點樣講？', '常見，冇害處', '要去急症室', '少食糖', 4], ['乜嘢會令情況更加差？', '太攰同咖啡', '放鬆', '飲水', 6]] },
      { k: 'news', t: '十一日冇瞓', head: 'The Boy Who Would Not Sleep', pic: 'awake264', b: `
M In December 1963,|S a 17-year-old in San Diego|V needed|O an idea|- for a school science *fair*.=1963 年 12 月，聖地牙哥一個 17 歲嘅男生，要為學校科學展想個題目。
S Randy Gardner|V decided to find out|N what happens to a person who does not sleep.=Randy Gardner 決定睇吓，一個人唔瞓覺會點。

S Two school friends|V stayed|A with him,|- writing everything down.=兩個同學陪住佢，將所有嘢寫低。
S A sleep doctor|V came|N to watch.=一位研究睡眠嘅醫生都特地嚟觀察。
S They|V *kept*|O him|V moving.|S They|V played|O games.=佢哋令佢不停郁，又同佢玩遊戲。

M On the eleventh day,|S somebody|V asked|O him|N to count down from 100 in sevens.=第十一日，有人叫佢由 100 開始，每次減七。
M Having reached 65,|S he|V stopped.=數到 65，佢停咗。
- Why?|S He|V could not remember|N what he was doing.=點解？佢諗唔起自己做緊乜嘢。

S He|V had been|C *awake*|M for 264 hours.=佢已經 264 個鐘頭冇瞓。
- Then|S he|V slept|M for more than fourteen.=跟住佢瞓咗十四個幾鐘頭。

- Today|S the record books|V no longer accept|O this kind of record.|S It|V is|C too dangerous.=今日，紀錄大全已經唔再接受呢種紀錄，太危險喇。
S Many years later,|S Mr Gardner|V found|N that he could not sleep.=好多年後，Gardner 先生發現自己瞓唔着。`,
        w: [['fair', 8, ['展覽會', '公平', '金髮嘅'], 'school science', '學校嘅科學 fair：擺出作品俾人睇嘅展覽會。'], ['kept', 26, ['令佢一直', '留俾佢', '保存'], 'moving', 'keep 人 + ing：令佢一直做落去。'], ['awake', 15, ['醒住', '離開', '病'], 'does not sleep', '冇瞓：一直醒住。']],
        q: [['佢點解唔瞓？', '為咗學校科學展', '想攞獎金', '失眠', 0], ['數到 65 點解停？', '唔記得咗自己做緊乜嘢', '唔明數學', '瞓着咗', 7], ['點解唔再接受呢種紀錄？', '太危險', '冇人睇', '太多人做到', 10]] },
      { k: 'feat', t: '過關：睇唔明自己寫嘅字', from: 'GREAT IDEAS', head: 'The Dream He Could Not Read', sub: 'He woke, wrote down the answer, and went back to sleep.', by: 'Ada Lindqvist', pic: 'loewix', pull: 'This time he did not trust the paper.', b: `
M A little over a hundred years ago,|S a scientist named Otto Loewi|V had|O a question.=一百多年前，一位名叫 Otto Loewi 嘅科學家有個疑問。
M How|V do|S *nerves*|V talk|- to the heart?=神經點樣同心臟講嘢？
S Most people|V believed|N it was done by electricity.|S He|V was not|C so sure.=大部分人相信係用電。佢唔係好肯定。

M One night|S he|V woke up,|D an idea shining in his head.=有一晚佢醒返，腦入面閃住一個念頭。
M Still half asleep,|S he|V wrote|O it|A on a small piece of paper|- and|V lay down|M again.=佢半瞓半醒，寫喺一細張紙上，又瞓返。
M In the morning|S he|V looked|A at the paper.=朝早，佢睇吓嗰張紙。
S He|V could not read|O it.=佢睇唔明。

S He|V spent|O that whole day|V trying to remember|N what he had dreamed.=佢成日都努力諗返，自己夢見過乜嘢。
S He|V remembered|V writing|O something.|S He|V did not remember|N what.=佢記得寫過嘢，但唔記得寫咗乜嘢。

M The next night,|M at three o'clock,|S the idea|V *returned*.=第二晚，三點鐘，嗰個念頭返嚟喇。
M Not wishing to lose it again,|S he|V got up|- and|V went|A straight to his *laboratory*.=佢唔想再唔記得，就起身，直接去咗實驗室。

S He|V took|O the hearts of two frogs,|- both of which were still beating.=佢攞咗兩隻青蛙嘅心臟，兩個都仲跳緊。
S He|V *slowed*|O the first heart|- by touching its nerve with electricity.=佢用電碰第一個心臟嘅神經，令佢慢返。
- Then|S he|V took|O the *liquid*|D in which it had been lying|- and|V gave|O it|- to the second.=跟住，佢攞泡住佢嗰啲液體，加落第二個度。
S The second heart|V slowed down|- too.=第二個心臟都慢咗。

- So|S the message|V was|C not only electric.|S It|V was|C a *chemical*, something in the water.=原來訊息唔止係電，仲有化學物質，就喺水入面。
M In 1936|S he|V won|O the Nobel Prize, sharing it with an old friend.=1936 年，佢得咗諾貝爾獎，同一位老朋友分享。

V Remember|N to keep a pen by your bed.=記得喺牀邊放一枝筆。
- And|V try|V writing|C neatly.=仲有，試吓寫得整齊啲。`,
        w: [['nerves', 5, ['神經', '護士', '緊張嘅人'], 'talk to the heart', '連住心臟、傳訊息嘅嘢：神經。'], ['returned', 44, ['返嚟咗', '退貨', '轉彎'], 'The next night', 're- 係再：念頭又嚟一次。'], ['laboratory', 64, ['實驗室', '洗手間', '圖書館'], 'scientist', '科學家半夜起身，會直接去邊度？'], ['slowed', 35, ['令佢慢返', '打開', '量度'], 'The second heart slowed down too', 'slow 平時係「慢」，呢度變咗動作。'], ['liquid', 5, ['液體', '盒', '電線'], 'something in the water', '心臟泡喺入面：好似水咁嘅嘢。'], ['chemical', 5, ['化學物質', '機器', '夢'], 'something in the water', '逗號後面解釋：喺水入面嘅嘢。']],
        q: [['第一晚點解冇用？', '睇唔明自己寫嘅字', '冇寫低嚟', '紙唔見咗', 6], ['第二晚佢點樣做？', '即刻去實驗室', '寫得清楚啲', '繼續瞓', 10], ['第二個心臟點解都會慢？', '液體入面有化學物質', '俾電掂到', '太凍', 15]] }
    ],
    wd: [
      { n: '身體喺休息', w: ['consciousness|O|意識|She lost consciousness for a moment.|佢有一刻失去咗意識。', 'sensation|O|感覺；轟動|It is a strange sensation, like flying.|嗰感覺好奇怪，好似飛緊咁。', 'perception|O|感知；睇法|Dreams change our perception of time.|夢會改變我哋對時間嘅感覺。', 'reflection|O|倒影；反思|He did not know his own reflection.|佢認唔出自己嘅倒影。', 'belly|O|肚|The cat sleeps on my belly.|隻貓瞓喺我個肚度。', 'lap|O|（坐低嗰陣嘅）大髀|The baby slept in her lap.|BB瞓喺佢大髀上面。', 'vein|O|靜脈；血管|I can see a blue vein in my hand.|我見到手上有一條藍色嘅血管。', 'flesh|O|肉；肌膚|The nail went into the flesh.|口釘𠝹咗入肉。'] },
      { n: '睇醫生', w: ['diagnosis|O|診斷|The diagnosis was simple: no sleep.|診斷好簡單：瞓得唔夠。', 'medication|O|藥物|This medication makes you sleepy.|呢種藥會令人想瞓。', 'alcohol|O|酒精；酒|Alcohol makes your sleep worse.|酒會令你瞓得更加差。', 'addiction|O|上癮|His phone is an addiction.|佢玩手機上咗癮。', 'nutrition|O|營養|Good nutrition helps you sleep.|營養好，就瞓得好。', 'chronic|C|長期嘅（病）|She has chronic back pain.|佢長期背痛。', 'psychological|C|心理嘅|The problem is psychological.|問題出喺心理上。', 'regularly|M|定期噉；成日|Go to bed regularly at eleven.|每晚固定十一點上牀。'] },
      { n: '點樣嘅夢', w: ['bizarre|C|古怪嘅|I had a bizarre dream about cheese.|我發咗個關於芝士嘅怪夢。', 'meaningful|C|有意義嘅|Not every dream is meaningful.|唔係每個夢都有意思。', 'realistic|C|逼真嘅；實際嘅|The dream was so realistic.|嗰個夢逼真極喇。', 'magical|C|神奇嘅；魔法嘅|Snow makes the street magical.|啲雪令成條街變到好神奇。', 'subtle|C|細微嘅|There is a subtle smell of smoke.|有陣好淡嘅煙味。', 'divine|C|神聖嘅；極好嘅|This soup is divine.|呢碗湯好飲到極。', 'endless|C|無盡嘅|I walked down an endless corridor.|我行緊一條冇盡頭嘅走廊。', 'drowsy|C|好眼瞓嘅|Warm milk makes me drowsy.|熱牛奶令我想瞓。'] },
      { n: '點樣發生', w: ['temporarily|M|暫時|The lift is temporarily closed.|𨋢暫時停用。', 'thoroughly|M|徹底地|He cleaned the room thoroughly.|佢將間房徹底執咗一次。', 'seemingly|M|似乎；好似|The seemingly dead fish moved.|嗰條睇嚟已經死咗嘅魚郁咗。', 'briefly|M|一陣間；簡短咁|She briefly opened one eye.|佢張開一隻眼睇咗一下。', 'deliberately|M|故意地|He deliberately sang badly.|佢故意唱得好難聽。', 'abruptly|M|突然地|The music stopped abruptly.|音樂突然停咗。', 'vaguely|M|模糊地|I vaguely know him.|我對佢有少少印象。', 'nightmare|O|惡夢|My nightmare is a Monday.|我嘅惡夢係星期一。'] }
    ],
    tl: { t: '瞓着咗，定係就快瞓着？', tip: ['fall asleep 係一刻，be asleep 係一段', 'fell asleep 係瞓着嗰一刻：一點。was asleep 係瞓着嘅狀態：一條棒。kept waking up 係一次又一次：好多點。'], s: [
      ['She *was already asleep* when he came home.', '佢返屋企嗰陣，佢已經瞓咗。', ['sleep:b24-64 home:d46', 'sleep:b50-70 home:d46', 'sleep:d20 home:d46'], 0, 'was asleep 係一段時間：佢返嚟嗰陣，條棒已經開始咗。'],
      ['She *fell asleep* when he started singing.', '佢一開始唱歌，佢就瞓着咗。', ['sleep:b16-60 sing:d44', 'sing:d42 sleep:d48', 'sleep:d28 sing:d48'], 1, 'fell asleep 係一刻。先有歌聲，跟住瞓着。'],
      ['The baby *kept waking up* all night.', 'BB成晚不停咁醒。', ['wake:d38', 'wake:b18-60', 'wake:r18-60'], 2, 'kept waking：一次又一次，所以有好多點。'],
      ['I *have been awake* since three.', '我由三點醒到而家。', ['awake:b28-70', 'awake:b28-46', 'awake:d28'], 0, 'have been 加 since：由三點一直到而家。'],
      ['I *was about to fall asleep* when the phone rang.', '我啱啱就快瞓着，電話就響咗。', ['sleep:b20-60 phone:d44', 'sleep:g52 phone:d44', 'phone:d28 sleep:d48'], 1, 'was about to 係差啲：冇瞓成，所以係虛線。'],
      ['By the morning, he *had slept* for ten hours.', '到朝早，佢已經瞓咗十個鐘。', ['sleep:b48-70 morning:d46', 'sleep:d22 morning:d48', 'sleep:b16-48 morning:d48'], 2, 'had slept for ten hours：到朝早為止嘅一條棒。']] },
    jb: { t: 'sleeping 嘅六份工作', tip: ['先睇佢企喺邊度', '前面有 is，就係正喺度做；企喺名詞前面，就係形容佢；企喺主角嘅位置，就係一件事嘅名字；有逗號隔開，就係背景。'], s: [
      ['The baby is *sleeping*.', 'BB瞓緊覺。', ['正喺度做', '一件事嘅名字', '用嚟做乜嘢'], 'The baby is asleep now.', '前面有 is：呢一刻做緊。'],
      ['*Sleeping* is my hobby.', '瞓覺係我嘅興趣。', ['一件事嘅名字', '正喺度做', '同時發生嘅背景'], 'My hobby is sleep.', '後面係 is：sleeping 企喺主角嘅位置。'],
      ['Do not wake the *sleeping* dog.', '唔好嘈醒嗰隻瞓着咗嘅狗。', ['形容後面嘅嘢', '用嚟做乜嘢', '正喺度做'], 'The dog is asleep. Leave it.', '企喺 dog 前面：話係點樣嘅狗。'],
      ['He bought a *sleeping* bag.', '佢買咗一個瞓袋。', ['用嚟做乜嘢', '形容後面嘅嘢', '一件事嘅名字'], 'It is a bag to sleep in.', '袋唔會瞓覺：係用嚟瞓嘅袋。'],
      ['I found her *sleeping* on the stairs.', '我發現佢瞓喺樓梯上。', ['佢嗰陣嘅狀態', '用嚟做乜嘢', '一件事嘅名字'], 'I found her. She was asleep there.', 'found 加人加 -ing：發現佢嗰陣做緊乜嘢。'],
      ['He missed his stop, *sleeping* like a stone.', '佢瞓到好似嚿石頭，坐過咗站。', ['同時發生嘅背景', '一件事嘅名字', '形容後面嘅嘢'], 'He missed it because he was asleep.', '逗號後面：同時發生緊嘅事。']] },
    fl: { t: 'to 同 -ing，差好遠', tip: ['to 向前睇，-ing 向後睇', 'to 講仲未做嘅事，-ing 講做過或者做緊嘅事。所以 remember to 係記得去做，remember doing 係記得做過。'], s: [
      ['I _ the letter.', '冇唔記得，已經寄出喇。', ['remembered to post', 'remember posting', 'forgot to post'], ['記得去寄，寄咗', '腦入面記得寄過嘅情景', '唔記得咗寄'], 'remembered to：記得去做，而且做咗。'],
      ['He stopped _.', '佢戒咗煙，好耐冇食喇。', ['smoking', 'to smoke', 'for a smoke'], ['唔再食煙', '停低去食煙', '停低食啖煙'], 'stop 加 -ing：唔再做呢件事。'],
      ['I _ early.', '每日都早起身，已經唔覺得辛苦。', ['am used to getting up', 'used to get up', 'tried to get up'], ['習慣咗早起身', '以前早起身，而家唔係', '努力試過早起身'], 'am used to 加 -ing：習慣咗。'],
      ['My uncle is _.', '佢一講嘢，大家就想瞓。', ['boring', 'bored', 'tired'], ['佢令人覺得悶', '佢自己覺得悶', '佢好攰'], '-ing 係令人有呢感覺；-ed 係自己有呢感覺。'],
      ['He is _ today.', '佢平時好好，今日偏偏唔肯合作。', ['being difficult', 'difficult to hear', 'having difficulty'], ['呢刻特登為難人', '把聲好難聽清楚', '遇到困難'], 'is being：唔係一向都係咁，係呢刻先咁。'],
      ['I regret _ you.', '早知就唔講。', ['telling', 'not telling', 'having to tell'], ['後悔話俾咗你', '後悔冇話俾你知', '好對唔住，要話俾你知'], 'regret 加 -ing：後悔做過嘅事。']] }
  });
})(window.ENG_ROUTE);
/* 第 107、108 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.spans[n] = m.tl; R.jobs[n] = m.jb; R.flips[n] = m.fl; };

  /* ═════ 第 107 站 抉擇 ═════ */
  S(107, {
    st: { n: '抉擇', can: '睇得明「早知」同「如果嗰陣」：乜嘢真係發生咗，乜嘢只係想像，而家又變成點樣', st: [111], art: 's107',
      more: ['如果嗰陣…而家就…兩個時間一齊睇', '冇 if，都可以係如果', 'need not have 係其實唔使'] },
    tr: { n: '假如係一面鏡子', idea: '見到 would have、wish、if only、had I，就係講同事實相反嘅事。將成句反轉，就係真相：「如果你提醒過我，我就唔會唔記得」，真相係你冇提醒，我唔記得咗。真相知咗，唔認識嘅字都估得到。',
      ex: ['If the rope had not *snapped*, he would be safe.', '反轉睇：條繩真係 snapped 咗，所以佢唔安全。snapped 就係斷咗。', 'had not|he would be safe'],
      l: [
        { n: '反轉睇，就係事實', s: [
          ['If the rope had not *snapped*, he would be safe now.', '如果條繩冇斷，佢而家就安全咗。', ['斷咗', '變長咗', '好平'], 'would be safe', '反轉睇：條繩真係咁樣咗，所以佢唔安全。'],
          ['I wish I had not been so *stingy*. She paid for everything.', '早知我嗰陣唔好咁孤寒。全部係佢俾錢。', ['孤寒', '大方', '勤力'], 'She paid for everything', '反轉睇：我嗰陣真係咁。全部係佢俾錢，我孤寒。'],
          ['Had it not been for the *fog*, we would have seen the coast.', '如果唔係有霧，我哋就睇到海岸。', ['霧', '燈塔', '地圖'], 'would have seen', '反轉睇：冇見到海岸。擋住視線嘅嘢。'],
          ['If only he had *apologised*, she would still be his friend.', '佢有道歉嘅話，佢就仲係佢嘅朋友。', ['道歉', '嬲', '搬屋'], 'still be his friend', '反轉睇：佢冇咁樣做，所以失去朋友。'],
          ['But for her *warning*, we would have walked into the hole.', '如果唔係佢提醒，我哋就行咗落個窿度。', ['警告', '午餐', '鞋'], 'would have walked into the hole', '反轉睇：冇跌入去，因為佢先講咗。'],
          ['If I were less *clumsy*, we would still have six cups.', '如果我冇咁論盡，杯仲有六隻。', ['論盡', '聰明', '口渴'], 'still have six cups', '反轉睇：而家冇六隻喇，俾我打爛咗。']] },
        { n: '真相喺邊一邊', s: [
          ['You need not have *hurried*. The train is two hours late.', '你其實唔使趕。火車遲咗兩個鐘。', ['趕快', '買票', '喊'], 'two hours late', 'need not have：做咗先知唔使。火車遲到，趕都冇用。'],
          ['He could have *drowned*. Luckily, the dog could swim.', '佢差啲浸死。好彩隻狗識游水。', ['淹死', '贏咗', '瞓着'], 'Luckily|could swim', 'could have：差啲發生，但冇。要識游水先救得到。'],
          ['She would rather *starve* than eat his soup again.', '佢寧願捱餓，都唔再飲佢煲嘅湯。', ['捱餓', '俾錢', '唱歌'], 'than eat his soup', '同 eat 相反嘅嗰一邊：唔食，就係餓。'],
          ['Were it not so *steep*, old people could walk up this street.', '如果唔係咁斜，老人家就行得上呢條街。', ['陡斜', '平坦', '靚'], 'could walk up', '反轉睇：老人家行唔上去，因為太斜。'],
          ['If I had *saved* some bread, we would have something to eat now.', '如果我留低一啲麵包，而家就有嘢食。', ['留低', '救咗', '掉咗'], 'something to eat now', '反轉睇：冇留，所以而家冇得食。呢度唔係救人。'],
          ['I should have known he was *bluffing*. He had no cards at all.', '我應該一早知佢得個嚇字，佢手上一張好牌都冇。', ['得個嚇字', '講真話', '瞓着咗'], 'had no cards', '真相係佢乜嘢都冇，但扮有：嚇人嘅。']] }] },
    tx: [
      { k: 'forks', t: '要唔要搬去嗰個島？', from: 'PAGE 1', head: 'Should I take the job on the island?', sides: ['YES', 'NO'], b: `
- No boss.|- No traffic.|- No neighbours.=冇老細，冇塞車，冇鄰居。
S I|V would finally write|O my book.=我終於可以寫我嘅書。
S Mum|V would be|C proud.=媽媽會好自豪。

- No neighbours.|- No shop.|- No doctor.=冇鄰居，冇商店，冇醫生。
S The ferry|V comes|M *twice* a month.=渡輪一個月嚟兩次。
S I|V would miss|O Leo.|S He|V *gets* seasick.=我會掛住 Leo。佢會暈船浪。

S If I were braver,|S I|V would already be packing.=如果我勇敢少少，一早就執緊行李喇。
M Had I asked Leo,|S I|V would know|N what he thinks.=如果問過 Leo，我就知佢點諗。
- (Asked him.|S He|V said:|S "Do|V they *need* a cook?")=（問咗。佢話：「嗰度請唔請廚師？」）`,
        w: [['twice', 49, ['兩次', '朝早', '兩個人'], 'No shop', 'tw- 同 two 係一家：兩次。'], ['gets', 8, ['變得', '攞到', '明白'], 'seasick', 'get 加一種狀態：變成嗰樣，即係暈船浪。'], ['need', 41, ['需要', '知', '鍾意'], 'a cook', '問嗰度缺唔缺廚師：佢想一齊去。']],
        q: [['邊一樣同時係好處同壞處？', '冇鄰居', '渡輪', 'Leo', 3], ['點解驚 Leo 唔嚟？', '佢會暈船浪', '佢憎佢', '佢冇錢', 5], ['Leo 最後嗰句係乜嘢意思？', '佢想一齊去', '佢肚餓', '佢唔准佢去', 8]] },
      { k: 'talk', t: '嗰陣轉左就好喇', av: 'f1', pic: 'map car', vo: 'fm', b: `
A>- If you had turned left,|S we|V would be|A there|M by now.=你嗰陣轉左嘅話，我哋而家已經到喇。
B>- If you had said "left",|S I|V would have turned left.=你嗰陣講「左」嘅話，我就會轉左。
A>S I|V *pointed*!=我有用手指指㗎！
B>S I|V was driving!=我喺揸車！
A>V Should|S we|V ask|O someone?=要唔要問人？
B>S There|V is|C only a cow.=得隻牛咋。
A>- I wish I had brought the map.=早知就帶地圖。
B>- I wish I had brought lunch.=早知就帶午飯。
A>- ... Were you to open the back,|S you|V might find|O a *basket*.=……假如你打開車尾，可能會搵到一個籃子。
B>- You packed lunch?=你整咗午飯呀？
A>- This morning, at six.|- While you were *looking for* your keys.=今朝六點，你搵緊車匙嗰陣囉。
B>- If we weren't lost,|S I|V would kiss|O you.=如果唔係蕩失咗路，我會錫你一啖㗎。
A>- We're lost.|S The cow|V isn't|C in a *hurry*.=蕩失路咪蕩失路囉。隻牛都唔趕時間。`,
        w: [['pointed', 54, ['用手指', '尖嘅', '得分'], 'I was driving', '冇講嘢，用手指住個方向。'], ['basket', 32, ['籃子', '籃球', '狗'], 'lunch', '放午飯嘅嘢，喺車尾。'], ['looking for', 7, ['搵', '望住', '照顧'], 'your keys', 'look for 係搵：搵車匙。'], ['hurry', 22, ['趕時間', '嬲', '農場'], 'We\'re lost', '蕩失路都唔使急，牛都唔急。']],
        q: [['點解冇轉左？', '佢只用手指，冇講', '路封咗', '牛擋住', 2], ['車尾有乜嘢？', '午飯', '地圖', '車匙', 8], ['最後佢想點樣？', '唔急，留低先', '即刻返屋企', '問隻牛', 12]] },
      { k: 'letter', t: '寫俾我差啲嫁咗嘅人', from: 'Rosa Whitlock', sub: 'Platform 4, 1987', pic: 'train heart', b: `
- Dear Henry,=Henry：
S You|V will not remember|O me.|- Or perhaps you will.=你唔會記得我。又可能會。
M In 1987|S you|V asked|O me|O a question|A on Platform 4.|S A train|V was coming in.=1987 年，你喺四號月台問咗我一個問題。有火車入緊站。
S I|V *nodded*|- and|V smiled,|N as one does.|S I|V had not heard|O a word.=我點頭微笑，就好似平時咁。其實我一個字都聽唔到。

S You|V looked|C so happy.|- Then|S you|V ran|N to *catch* your train.=你睇落好開心，跟住跑去趕火車。
S My sister|V was standing|A behind me.|M Years later|S she|V told|O me|N what you had asked.=我姐姐就企喺我後面。多年後佢先話俾我知，你問咗乜。

M Had I heard you,|S I|V would have said|O no.=如果嗰陣聽到，我會講「唔得」。
M Had I known you better,|S I|V would have said|O yes.=如果嗰陣同你熟啲，我會講「好」。
S I|V have been|C very happy.|S I|V hope|N you have too.=我一直過得好幸福，希望你都係。
- But|S I|V do wonder|N what you told your mother.=不過我真係好想知，你點樣同你媽媽講。
- With love, and an *apology*,=送上祝福，仲有一句對唔住，
- Rosa=Rosa`,
        w: [['nodded', 54, ['點頭', '逃走', '喊咗'], 'and smiled', '同微笑一齊做嘅動作，令佢以為係「好」。'], ['catch', 8, ['趕上', '捉住', '感染'], 'your train', 'catch 火車：唔係捉，係趕得上。'], ['apology', 48, ['道歉', '相', '婚禮'], 'I had not heard a word', '佢令佢誤會咗，所以送上呢個。']],
        q: [['佢當年問嘅係乜嘢？', '嫁俾佢好唔好', '幾點咗', '火車去邊度', 2], ['佢點解點頭？', '聽唔到，只係禮貌', '佢應承咗', '佢識得佢', 3], ['如果嗰陣聽得到，佢會點樣答？', '唔好', '好', '問姐姐', 6]] },
      { k: 'news', t: '賣咗十分之一個蘋果', head: 'The Third Man at Apple', pic: 'wayne10', b: `
M On 1 April 1976,|S three men|V started|O a small company|D called Apple.=1976 年 4 月 1 日，三個人開咗間叫 Apple 嘅細公司。
S You|V know|O two of them.|S The other|V was|C Ronald Wayne.=其中兩個你認識。另一個叫 Ronald Wayne。

S He|V wrote|O the contract.|S He|V drew|O the first *logo*.|S One tenth of the company|V was|C his.=佢寫咗合約，畫咗第一個標誌。公司嘅十分之一係佢嘅。
M Twelve days later,|S he|V left.=十二日後，佢退出咗。

- Why?|S The company|V had to *borrow*|O money.=點解？因為公司要借錢。
M If the business had failed,|S the other two|V would have lost|O very little.=如果生意失敗，另外兩個人冇乜嘢可以輸。
S He|V was|C older,|- and|S he|V owned|O things.=佢年紀大啲，有啲身家。
S He|V had seen|O a company of his own|V fail|M before.=佢見過自己嘅公司執笠。

S He|V was paid|O $800,|- and|M later|O $1,500 more.=佢收咗八百蚊，後來再收一千五百。
M Had he kept his share,|S it|V would now be worth|O many *billions*.=如果佢留返嗰一份，而家會值好多個十億。

V Does|S he|V wish|N he had stayed?|- No, he says.=佢後唔後悔走？佢話唔後悔。
S He|V made|O the best choice he could|- with what he knew then.=佢話，以嗰陣知道嘅嘢嚟講，嗰個已經係最好嘅決定。
S There|V is|C one thing|D he wishes he had not sold:|- his copy of the contract.|S He|V got|O $500|- for it.=有一樣嘢，佢希望冇賣到：佢嗰份合約。佢只賣咗五百蚊。
M In 2011,|S a copy|V was sold|- for more than a million and a half.=2011 年，有一份以超過一百五十萬蚊賣出。`,
        w: [['logo', 5, ['標誌', '木頭', '電腦'], 'drew the first', '為公司畫出嚟嘅嘢：標誌。'], ['borrow', 75, ['借入', '借出', '埋葬'], 'money|failed', '生意失敗就要還：佢哋問人哋借錢。'], ['billions', 73, ['十億', '獎牌', '單'], 'many|$800', '同 million 一家，更大：十億。']],
        q: [['佢點解退出？', '驚生意失敗要還債', '同另外兩個嗌交', '想開另一間', 6], ['佢後唔後悔退出？', '唔後悔', '非常後悔', '文章冇講', 10], ['佢後悔嘅係乜嘢？', '賣咗合約', '畫咗標誌', '借咗錢', 12]] },
      { k: 'feat', t: '過關：要唔要換一道門', from: 'THINK TWICE', head: 'Three Doors, One Car, Ten Thousand Letters', sub: 'The question looked easy. That was the trouble.', by: 'Priya Nand', pic: 'threedoors', pull: 'You are wrong, they wrote. She was not.', b: `
V Imagine|O a game on television.|S There|V are|C three doors.=想像一個電視遊戲，有三道門。
A Behind one|V is|S a car.|A Behind each of the others|V is|S a *goat*.=一道門後面係車，另外兩道後面各有一隻山羊。
S You|V choose|O door one.=你揀咗一號門。

S The *host*|V knows|N where the car is.=主持人知道架車喺邊度。
S He|V opens|O another door, always one with a goat.=佢打開另一道門，而且一定係有山羊嘅嗰道。
- Then|S he|V asks:|V would|S you|V like|V to *switch*?=跟住佢問：你換唔換？

S Most people|V say|N it makes no difference.=大部分人話冇分別。
S Two doors|V are left,|- so|S it|V must be|C half and half.=淨返兩道門，咁一定係一半一半啦。

M In 1990|S a reader|V sent|O this question|- to Marilyn vos Savant,|- who wrote for a Sunday magazine.=1990 年，一位讀者將呢題寄俾一本星期日雜誌嘅專欄作家 Marilyn vos Savant。
- Yes, she answered.|- Always switch.=佢答：要，永遠都要換。

S About ten thousand people|V wrote|N to tell her she was wrong.=大約一萬人寫信話佢錯咗。
S Nearly a thousand of them|V had|O a *doctorate*.=當中接近一千人有博士學位。
M Had she been wrong,|S it|V would have been|C a very bad week.=如果佢真係錯咗，嗰個星期就好唔開心。

- She was right.|V Think|- of it|- this way.=佢係啱嘅。咁樣諗啦。
S Your first choice|V is|C right|M one time in three.=你第一次揀中嘅機會，係三分之一。
- So|S two times in three|S the car|V is|A behind one of the other doors.=所以有三分之二機會，車喺另外兩道門後面。
S The host|V has just shown|O you|O which of them it is not.=主持人啱啱話俾咗你，唔係邊一道。

M If you switch,|S you|V win|M two times in three.=換嘅話，三次會贏兩次。
S You|V need not believe|O her.|V Take|O three cups and a *coin*,|- and|V play|O it|M fifty times.=你唔使信佢。攞三隻杯同一個銀仔，玩五十次。
S You|V will wish|N you had switched.=你會希望自己有換。`,
        w: [['goat', 92, ['山羊', '外套', '船'], 'Behind each of the others', '唔係大獎嘅嗰啲：一隻動物。同 coat 差一個字母。'], ['host', 8, ['主持人', '主人哋', '醫院'], 'a game on television', '電視遊戲入面開門、問問題嘅人。'], ['switch', 8, ['換', '開關掣', '鞭子'], 'Two doors are left', '淨返兩道門：換唔換另一道？'], ['doctorate', 48, ['博士學位', '醫生', '病'], 'wrong', '-ate 係學位，讀到最高：博士。'], ['coin', 5, ['硬幣', '角落', '咖啡'], 'three cups', '自己喺屋企試：杯下面收埋一粒細嘢。']],
        q: [['主持人會打開邊一道門？', '一定係有山羊嘅', '是但一道', '有車嘅', 4], ['嗰一萬人啱唔啱？', '唔啱', '對', '一半對', 13], ['換門嘅話，贏嘅機會係幾多？', '三分之二', '一半', '三分之一', 17]] }
    ],
    wd: [
      { n: '作決定', w: ['consideration|O|考慮；體諒|After long consideration, he said no.|佢考慮咗好耐，話「唔得」。', 'criteria|O|標準；準則|My only criteria are soft and cheap.|我嘅準則得兩個：軟同平。', 'preference|O|偏好|Do you have a preference, tea or coffee?|茶或者咖啡，你鍾意邊樣多啲？', 'dilemma|O|兩難|It is a dilemma: two cakes, one plate.|真係兩難：兩個蛋糕，一隻碟。', 'uncertainty|O|唔確定|She does not like uncertainty.|佢唔鍾意唔確定嘅事。', 'probability|O|機會率|The probability of rain is high.|落雨嘅機會好高。', 'confusion|O|混亂；困惑|There was some confusion about the time.|大家對個時間有啲混亂。', 'outcome|O|結果|Nobody knows the outcome yet.|仲未有人知結果。'] },
      { n: '人生嘅路口', w: ['profession|O|職業；專業|Cooking is an old profession.|煮餸係門古老嘅專業。', 'bankruptcy|O|破產|The shop is close to bankruptcy.|嗰間舖頭就快破產。', 'prospect|O|前景|The prospect of a Monday is sad.|諗到就快星期一，就覺得唔開心。', 'threshold|O|門檻；開端|He stopped at the threshold.|佢停喺門檻前。', 'boundary|O|界線|The wall is the boundary.|嗰道牆就係界線。', 'privilege|O|特權；榮幸|It is a privilege to meet you.|可以認識你，係我嘅榮幸。', 'instinct|O|本能；直覺|Her instinct was to run.|佢本能咁想走佬。', 'addition|O|加上；新增嘅人或者物|The dog is a new addition to the family.|隻狗係屋企嘅新成員。'] },
      { n: '點樣嘅選擇', w: ['crucial|C|關鍵嘅|The next minute is crucial.|下一分鐘好關鍵。', 'critical|C|批評嘅；關鍵嘅|My mother is critical of my hair.|媽媽對我個頭諸多批評。', 'vulnerable|C|脆弱嘅；易受傷嘅|The young birds are vulnerable.|雀BB好容易受傷。', 'unnecessary|C|唔必要嘅|That was an unnecessary joke.|嗰個笑話係多餘嘅。', 'rational|C|理性嘅|Love is not always rational.|愛唔一定講道理。', 'bold|C|大膽嘅；粗體嘅|It was a bold choice of hat.|揀呢頂帽子真大膽。', 'competitive|C|競爭激烈嘅；好勝嘅|He is competitive, even at breakfast.|佢好好勝，連食早餐都係。', 'unfortunate|C|不幸嘅|It was an unfortunate haircut.|嗰次剪髮真不幸。'] },
      { n: '做，定係唔做', w: ['proceed|V|繼續進行|Please proceed to gate nine.|請去九號閘口。', 'quit|V|辭職；放棄|He quit his job and bought a boat.|佢辭咗職，買咗一條船。', 'hire|V|聘用；租用|They hired a cook for the island.|佢哋幫個細島請咗個廚師。', 'intend|V|打算|I intend to sleep until noon.|我打算瞓到中午。', 'eliminate|V|消除；淘汰|First, eliminate the wrong answers.|先刪去錯嘅答案。', 'engage|V|吸引；參與|The story engages even small children.|嗰個故事連細路都吸引。', 'necessarily|M|必然地|Cheap is not necessarily bad.|平唔一定差。', 'moreover|M|而且|It is late; moreover, it is raining.|好遲咗，而且落緊雨。'] }
    ],
    tl: { t: '發生咗，定係只係想像？', tip: ['虛線嘅圈，係冇發生嘅事', 'would have、should have、wish I had 講嘅都係以前，但冇真係發生。would later 就唔同：企喺嗰陣向前睇，後來真係發生咗。'], s: [
      ['If I had turned left, I *would have met* him.', '如果嗰陣轉左，我就會遇到佢。', ['turn:d28 meet:d46', 'turn:g28 meet:g46', 'turn:g78 meet:g92'], 1, 'had turned、would have met：都喺以前，都冇發生。'],
      ['You *should have told* me.', '你一早就應該話俾我知。', ['tell:g44', 'tell:d44', 'tell:d86'], 0, 'should have told：應該講，但冇講。'],
      ['He said yes. He *would later regret* it.', '佢應承咗。佢後來會後悔。', ['regret:d20 yes:d44', 'yes:d26 regret:g52', 'yes:d24 regret:d52'], 2, 'would later 係企喺嗰陣睇將來：先應承，後來真係後悔。'],
      ['We *were about to sign* when she called.', '我哋啱啱要簽名，佢就打嚟咗。', ['call:d44 sign:g52', 'sign:d38 call:d50', 'call:d26 sign:b34-60'], 0, 'were about to：就快做，仲未做，就俾打斷。'],
      ['I wish I *had bought* it.', '早知就買咗佢。', ['buy:d38', 'buy:g88', 'buy:g38'], 2, 'wish 加 had bought：以前冇買，而家後悔。'],
      ['By the time he asked, she *had chosen*.', '佢問嗰陣，佢已經揀好喇。', ['ask:d30 choose:d52', 'choose:d28 ask:d50', 'choose:g30 ask:d50'], 1, 'had chosen 更加早，而且真係發生咗：實心嘅點。']] },
    jb: { t: 'had 嘅六份工作', tip: ['had 後面係乜嘢', '後面係一件嘢，就係擁有或者食飲；後面係過去分詞，就係更加早已經；後面係 to，就係一定要；企喺句頭，就係代替 if。'], s: [
      ['She *had* two choices.', '佢有兩個選擇。', ['擁有', '更加早已經', '一定要'], 'Two choices were open to her.', '後面係一件嘢：擁有。'],
      ['She *had* already chosen when he asked.', '佢問嗰陣，佢已經揀好喇。', ['更加早已經', '擁有', '代替「如果」'], 'First she chose. Then he asked.', '後面係 chosen：比 asked 更加早。'],
      ['She *had* to choose before noon.', '佢一定要喺中午前揀好。', ['一定要', '擁有', '叫人哋做'], 'There was no other way.', '後面係 to choose：冇得避。'],
      ['*Had* she chosen the sea, she would be a captain now.', '如果佢當時揀咗大海，而家就係船長。', ['代替「如果」', '更加早已經', '一定要'], 'If she had chosen the sea, she would be a captain.', '企喺句頭，後面唔係問號：就係 if。'],
      ['She *had* her son choose for her.', '佢叫仔替佢揀。', ['叫人哋做', '擁有', '更加早已經'], 'She told her son to choose.', 'had 加人加動詞：叫佢做。'],
      ['She *had* a cup of tea and thought about it.', '佢飲咗一杯茶，想咗一想。', ['食飲', '一定要', '代替「如果」'], 'She drank some tea.', 'have 加食嘅飲嘅：食、飲。']] },
    fl: { t: '唔准，定係唔使？', tip: ['must、need、should 加 have', 'must not 係唔准，need not 係唔使；must have 係我估一定，should have 係應該但冇，need not have 係做咗先知唔使。'], s: [
      ['You _ tell him.', '講唔講都可以，隨你。', ['don\'t have to', 'must not', 'should'], ['唔使', '唔准', '應該'], 'don\'t have to：冇呢個需要，但可以做。'],
      ['She _ taken the job.', '佢今日着住嗰間公司嘅制服。', ['must have', 'should have', 'could have'], ['我估佢一定接咗', '應該接，但冇', '本來可以接'], 'must have：見到證據，估一定係咁樣。'],
      ['You _ brought food.', '張枱已經放滿晒，你仲帶多一袋嚟。', ['need not have', 'should have', 'cannot have'], ['其實唔使，但帶咗', '應該帶，但冇', '冇可能帶咗'], 'need not have：做咗先知唔使。'],
      ['_ it rains, we will go.', '乜嘢天氣都照去。', ['Even if', 'Only if', 'Unless'], ['就算落雨都去', '落雨先去', '唔落雨先去'], 'even if 係「就算」：唔影響。'],
      ['I would rather _.', '你唔好走，好唔好？', ['you stayed', 'stay', 'not stay'], ['想你留低', '我自己想留低', '我自己唔想留低'], 'would rather 後面有 you：講嘅係你。'],
      ['He _ swim when he was four.', '佢四歲已經識游水。', ['could', 'had to', 'would not'], ['識，有呢個能力', '俾逼', '唔肯'], 'could 係以前有呢個能力。']] }
  });

  /* ═════ 第 108 站 魔術 ═════ */
  S(108, {
    st: { n: '魔術', can: '睇得明倒轉講、加強講、雖然但換咗次序嘅句子：先搵返主角同動作，再讀語氣', st: [112], art: 's108',
      more: ['句頭有 not once、only，動詞先走', 'do、did 係「真嘅」', 'Hard as he tried 係雖然好努力'] },
    tr: { n: '兩句一對', idea: '好嘅作者鍾意將兩句排成一對，啲字嘅位置一模一樣。一句你睇得明，另一句就有答案：同一個位置嘅字，唔係相同，就係相反。分號、not…but、some…others，都係兩句一對嘅記號。',
      ex: ['Some men hide their fear; others *flaunt* it.', 'hide 同 flaunt 喺同一個位置，some 對 others：一個收埋咗，一個攞出嚟俾人睇。', 'hide|others'],
      l: [
        { n: '同一個位置，相反', s: [
          ['Some men hide their fear; others *flaunt* it.', '有啲人收埋個驚字，有啲人攞嚟炫耀。', ['攞出嚟炫耀', '收起嚟', '食掉'], 'hide|others', '同 hide 同一個位置，some 對 others：相反。'],
          ['The hand is slow; the eye is *slower*. That is magic.', '手好慢，眼仲慢，呢個就係魔術。', ['更加慢', '更加快', '更加靚'], 'The hand is slow|That is magic', '眼跟唔上手，魔術先成功：比 slow 更加 slow。'],
          ['He came in a fool and went out a *sage*.', '佢入嚟時係個傻瓜，出去時成咗智者。', ['智者', '賊仔', '小丑'], 'came in a fool', 'came in 對 went out，fool 對 sage：傻變聰明。'],
          ['In public he was calm; in private he was *frantic*.', '佢喺人前好冷靜，私底下就急到發癲。', ['急到發癲', '好靜', '好有錢'], 'calm|in private', 'public 對 private：相反，所以同 calm 相反。'],
          ['The trick is old, but the smile is *fresh*.', '魔術係舊嘅，不過啲笑容係新鮮嘅。', ['新鮮嘅', '好攰嘅', '假嘅'], 'old, but', 'old 後面有 but：相反。'],
          ['She did not whisper the word; she *bellowed* it.', '佢唔係細細聲講嗰個字，係大聲嗌出嚟。', ['大吼', '寫低', '唔記得'], 'did not whisper', 'not 咁樣，而係嗰樣：同細聲相反。']] },
        { n: '同一個位置，差唔多', s: [
          ['The crowd gasped, the children *shrieked*, and the dog barked.', '觀眾倒抽一啖氣，細路尖叫，狗都吠咗。', ['尖叫', '瞓着', '俾錢'], 'gasped|barked', '三件事排喺一齊，都係發出聲。'],
          ['No strings, no mirrors, no *wires*: just two hands.', '冇繩，冇鏡，冇鐵線，得一雙手。', ['鐵線', '觀眾', '晚飯'], 'strings|mirrors', '三個 no 排喺一齊：都係變魔術會用嘅工具。'],
          ['He can make a coin vanish, a card *evaporate*, a rabbit disappear.', '佢可以令銀仔消失，啤牌蒸發，兔仔唔見。', ['唔見咗', '變大', '起火'], 'vanish|disappear', '三件事同一個位置：都係唔見咗。'],
          ['To watch is easy; to copy is hard; to *invent* is rare.', '睇好容易，模仿好難，創造就更加少見。', ['創造', '離開', '唔記得'], 'To watch|to copy', '睇、抄、再上一級：自己諗出嚟。'],
          ['She bent the spoon, twisted the fork and *warped* the knife.', '佢整彎隻匙羹，扭曲隻叉，又令把刀變晒形。', ['整變形', '洗乾淨', '買下'], 'bent|twisted', '三件餐具，同一類動作。'],
          ['It was not luck, it was not chance, it was not a *fluke*.', '嗰啲唔係好彩，唔係啱啱好，都唔係撞彩。', ['僥倖', '魚', '錯誤'], 'luck|chance', '三個 it was not：三個差唔多嘅字。']] }] },
    tx: [
      { k: 'playb', t: '只演一晚！', from: 'THE ALBION THEATRE', head: 'PROFESSOR MIDNIGHT', on: 'Saturday 9 March, at eight', acts: ['THE EMPTY BIRDCAGE', 'THE LADY WHO FLOATS', 'THE LAST BOX'], b: `
M Never before|V has|S a bird|V gone in|- as one|- and|V come out|- as twelve.=以前從來未有一隻雀入去，出嚟變咗十二隻。
M Not once|V will|S you|V see|O his hands *move*.=你一次都唔會見到佢嘅手郁。

M Hard as you look,|S you|V will find|O no strings.=無論你點樣努力睇，都搵唔到繩。
S The lady|V does float.|S She|V also *does* the tickets.=嗰位女士真係會浮起㗎。佢仲負責賣飛。

M Only when the clock strikes ten|V will|S the box|V be opened.=直到個鐘敲十下，個箱先會打開。
S Last year|S a man from the third row|V *stepped* inside.|S His wife|V is|M still|V waiting.=舊年，第三行一位男士走咗入去。佢太太仲喺等。
- Children half price.|- Wives may not choose the box.=小童半價。太太們唔可以替老公揀箱。`,
        w: [['move', 5, ['動', '搬屋', '電影'], 'his hands', '隻手快到你睇唔到佢郁。'], ['does', 8, ['負責', '加強：真嘅', '跳舞'], 'the tickets', 'do 後面跟住工作：佢負責賣飛。'], ['stepped', 54, ['行入', '逃走', '跳舞'], 'inside', 'step 係一步：走咗入去。']],
        q: [['嗰位女士做幾多份工作？', '兩份', '一份', '三份', 3], ['個箱幾時打開？', '十點', '八點', '三月', 4], ['舊年嗰位男士點樣咗？', '仲未出嚟', '坐喺第三行', '賣票', 5]] },
      { k: 'talk', t: '請揀一張牌', av: 'man', pic: 'cards hand', vo: 'mg', b: `
A>V Choose|O a card.|V Don't show|O me.=揀一張牌，唔好俾我睇。
B>- Done.=揀好喇。
A>- Now|V put|O it|M back.|S I|V will not look.=而家放返入去，我唔會睇㗎。
B>S You|V did look.=你真係有睇喎。
A>- I did not.=我冇。
B>- You did.|S I|V saw|O you|V look.=你有。我見到你睇。
A>- ... Is this your card?|- The seven of hearts?=……呢張係咪你隻牌？紅心七？
B>- No.=唔係。
A>- Strange as it sounds,|S that|V is|M never|C wrong.=講起都奇，呢招從來唔會錯㗎。
B>V Look|A in your *pocket*.=睇吓你個袋。
A>- My pocket?|- ... The queen of clubs!|- How did you...?=我個袋？……梅花皇后！你點樣……？
B>- So busy were you with my hands|N that you forgot your own.=你淨係掛住睇我隻手，唔記得咗自己隻手。
A>S You|V 're|C a *magician*!=你係魔術師！
B>- I'm a *dentist*.|S People|V never watch|O my hands.|V Open|C wide.=我係牙醫。啲人從來唔睇我隻手㗎。擘大口。`,
        w: [['pocket', 5, ['口袋', '火箭', '包裹'], 'Look in your', '喺佢身上面，可以收埋一張牌嘅地方。'], ['magician', 48, ['魔術師', '音樂家', '磁石'], 'How did you', 'magic 加 -ian：變魔術嘅人。'], ['dentist', 48, ['牙醫', '警察', '學生'], 'Open wide', '最後一句叫人擘大口：牙醫。']],
        q: [['第一個人係咪真係冇偷睇？', '有偷睇', '冇', '文章冇講', 5], ['紅心七係唔係佢隻牌？', '唔係', '係', '佢唔記得咗', 7], ['佢點解做得到？', '佢淨係掛住睇佢隻手', '佢有兩副牌', '佢幫手', 11]] },
      { k: 'mail', t: '兔仔嘅辭職信', from: 'Snow (the rabbit)', sub: 'I am leaving the hat', pic: 'hat heartx', b: `
- Dear Professor Midnight,=Midnight 教授：
M Much as I love the stage,|S I|V can no longer work|A in a hat.=我雖然好鍾意個舞台，但唔可以再喺頂帽入面做嘢喇。
M For nine years|S you|V have pulled|O me|A out by the *ears*.=九年嚟，你都係捉住我對耳仔拉我出嚟。
M Not once|V did|S you|V ask|N if it hurt.|S It|V does hurt.=你一次都冇問過痛唔痛。真係會痛㗎。
M Only last night|V did|S I|V read|O the *poster*.|S It|V says|O "and a rabbit".=直到尋晚，我先見到張海報。上面寫住「仲有一隻兔仔」。
S I|V do have|O a name.=我有名㗎。
- So|C tired|V am|S I of carrots|N that I dream of cheese.=紅蘿蔔我食到厭晒，厭到連發夢都諗住芝士。
S I|V have taken|O a job at the library.|S They|V have given|O me|O a *chair*.=我喺圖書館搵到一份工作。佢哋俾咗張櫈我。
V Please tell|O the birds|N that there are twelve of them and only one of you.=請話俾嗰啲雀知：佢哋有十二隻，而你得一個。
- Yours, for the last time,=最後一次，
- Snow=Snow`,
        w: [['ears', 51, ['耳仔', '年', '眼淚'], 'pulled me out', '兔仔身上，最容易抓住嘅地方。'], ['poster', 41, ['海報', '郵差', '郵票'], 'It says', '寫住節目同名字嘅嘢：海報。'], ['chair', 11, ['櫈：得到尊重', '胡蘿蔔', '帽'], 'a job', '以前喺帽入面，而家有位坐：俾人當係員工。']],
        q: [['佢點解嬲？', '冇人問過佢痛唔痛', '紅蘿蔔太少', '帽太大', 3], ['海報上點樣稱呼佢？', '一隻兔仔', 'Snow', '教授', 4], ['最後嗰句叫啲雀仔做乜嘢？', '一齊走', '留低嚟', '學唱歌', 8]] },
      { k: 'news', t: '五千雙眼，一隻大象', head: 'How to Lose an Elephant', pic: 'elephantx', b: `
M On 7 January 1918,|S Harry Houdini|V walked onto|O the biggest stage in New York.=1918 年 1 月 7 日，胡迪尼行上紐約最大嘅舞台。
S He|V was|C the most famous escape artist in the world.|M That night,|- however,|S somebody else|V was going to disappear.=佢係世上最有名嘅逃脫大師。不過嗰一晚，要消失嘅係另一位。
S Her name|V was|C Jennie.|S She|V was|C an *elephant*.=佢叫 Jennie，係一隻大象。

S Jennie|V greeted|O Houdini|- and|V walked into|O a huge wooden box on wheels.=Jennie 同胡迪尼打過招呼，就行入一個有轆嘅大木箱。
S The box|V was closed|- and|V *turned*.=個箱閂埋，再轉咗方向。
M When it was opened again,|S there|V was|C no elephant.=再打開嗰陣，隻大象唔見咗。

M Hard as they looked,|S five thousand people|V saw|O nothing.=五千人點樣努力睇，都睇唔到啲乜嘢。
- And|S that|V was|C the *trouble*.=問題就喺呢度。
M So wide|V was|S the theatre|N that only a few people could see into the box.=劇院實在太闊，得好少人睇到個箱入面。
S The others|V *had* to believe|O them.=其他人唯有信佢哋。

M More than a hundred years later,|S nobody|V can say|M for certain|N how it was done.=一百多年後，仍然冇人可以肯定佢係點樣做到嘅。
S Jennie|V never told|O anyone.=Jennie 從來冇話俾過人。`,
        w: [['elephant', 32, ['大象', '電話', '演員'], 'a huge wooden box', '要一個巨大嘅箱先裝得下。'], ['turned', 5, ['轉咗方向', '變成', '熄咗燈'], 'The box', '個箱有轆：推住轉。'], ['trouble', 22, ['問題', '掌聲', '雙倍'], 'only a few people could see', '大部分人睇唔到箱入面：呢個就係問題。'], ['had', 24, ['一定要', '擁有', '食咗'], 'to believe', 'had to：自己睇唔到，唯有信。']],
        q: [['嗰晚消失嘅係邊個？', 'Jennie', 'Houdini', '觀眾', 2], ['點解「睇唔到乜嘢」係個問題？', '大部分人睇唔到箱入面', '燈太暗', '大象仲喺', 8], ['而家有冇人知個方法？', '冇人可以肯定', '有，係鏡子', '有，寫喺書上', 10]] },
      { k: 'feat', t: '過關：最後一個魔術', from: 'LIVES ON STAGE', head: 'The Man Who Was Never There', sub: 'For eighteen years he kept one secret. It was not a trick.', by: 'Marcus Oyelaran', pic: 'soobullet', pull: 'The voice was that of a New Yorker.', b: `
M A hundred years ago,|S few magicians in Britain|V were|C as famous as Chung Ling Soo.=一百年前，英國冇幾個魔術師好似「程連蘇」咁有名。
S He|V wore|O silk.|S He|V *bowed*.|S He|V hardly|V said|O a word on stage.=佢着住絲綢衫，鞠躬，喺台上差唔多一句說話都唔講。
M When *reporters* came,|S another man|V turned|O his words into English.=記者嚟訪問嗰陣，由另一個人將佢嘅話翻譯成英文。

S There|V was,|- in fact,|S a real Chinese magician|D called Ching Ling Foo.=其實真係有一位中國魔術師，叫金陵福。
M Not only|V had|S Soo|V copied|O his tricks;|S he|V had almost copied|O his name.=程連蘇唔止抄咗佢嘅魔術，連個名都差唔多抄埋。
M In 1905|S Foo|V told|O the London papers|N that Soo was not Chinese at all.=1905 年，金陵福話俾倫敦嘅報紙，程連蘇根本唔係中國人。
S The papers|V did not *care*.=報紙唔在乎。

S Soo's most famous trick|V was|C the last one in the show.=程連蘇最有名嘅魔術，係最後一個。
S Two guns|V were fired|- at him,|- and|S he|V *caught*|O the bullets|A on a plate.=兩支槍向佢開火，佢用碟接住子彈。
S The bullets|V were|C real.|S They|V were|C already|A in his hand.=子彈係真嘅，不過一早就喺佢手入面。

M On 23 March 1918,|S he|V lifted|O the plate|M as he always did.=1918 年 3 月 23 日，佢好似平時一樣舉起碟。
S The guns|V went off.|S He|V fell.=槍響咗，佢冧咗低。
M Only then|V did|S the *audience*|V hear|O him|V speak.=直到嗰陣，觀眾先聽到佢講嘢。
- "Oh my God," he said, in perfect English.|- "Something's happened."=「天呀，」佢用標準嘅英語話，「出事咗。」

S He|V died|M the next morning.|S His name|V was|C William Robinson,|- and|S he|V was|C from New York.=佢第二日朝早過身。佢叫 William Robinson，係紐約人。
S The gun|V was|C old|- and|S he|V had not cleaned|O it|C properly.=嗰支槍好舊，佢又冇好好清潔。

M Hard as it is to believe,|S the face, the name and the silence|V had all been|C part of the act.=雖然好難信，嗰塊面、嗰個名字、嗰份沉默，原來都係表演嘅一部分。
S Ching Ling Foo|V had been telling|O the truth.=金陵福講嘅一直係真話。`,
        w: [['bowed', 54, ['鞠躬', '大叫', '射箭'], 'He wore silk', '喺台上、唔出聲嗰陣做嘅動作。'], ['reporters', 48, ['記者', '警察', '司機'], 'The papers', '嚟問問題，再寫入報紙嘅人。'], ['care', 8, ['在乎', '照顧', '小心'], 'did not', '知咗都唔理：唔在乎。'], ['caught', 15, ['接住', '買咗', '教咗'], 'on a plate', 'catch 嘅過去式：子彈飛嚟，用碟接住。'], ['audience', 5, ['觀眾', '演員', '錄音'], 'on stage', '坐喺下面睇、聽到佢講嘢嘅人。']],
        q: [['金陵福話俾報紙乜嘢？', '程連蘇唔係中國人', '魔術嘅祕密', '自己要退休', 5], ['平時子彈其實喺邊度？', '一早就喺佢手入面', '喺槍入面', '喺碟入面', 9], ['點解佢一開口，啲觀眾就嚇親？', '佢講標準英語', '佢鬧緊人', '佢聲好大', 13]] }
    ],
    wd: [
      { n: '舞台上', w: ['illusion|O|幻覺；幻術|The floating lady is an illusion.|浮起嚟嘅女士係幻術。', 'cape|O|披風|He wears a cape to buy milk.|佢披住斗篷去買牛奶。', 'cabinet|O|櫃；內閣|She stepped into the cabinet.|佢行入櫃入面。', 'premiere|O|首演|The premiere is tonight.|今晚首演。', 'entertainment|O|娛樂|The dog is free entertainment.|隻狗係免費娛樂。', 'performer|S|表演者|The performer forgot his hat.|嗰個表演者唔記得咗帶帽。', 'applause|O|掌聲|The applause lasted two minutes.|掌聲咗兩分鐘。', 'wand|O|魔術棒|He waved his wand, and it broke.|佢揮一揮魔術棒，枝棒就斷咗。'] },
      { n: '點樣嘅表演', w: ['spectacular|C|壯觀嘅|The ending was spectacular.|結局非常壯觀。', 'magnetic|C|有磁力嘅|The magnetic card stuck to the spoon.|磁力啤牌黐住隻匙羹。', 'unexpected|C|意料之外嘅|It was an unexpected visit.|嗰次係突然嚟探我。', 'fascinating|C|迷人嘅|Ants are fascinating.|螞蟻好有趣。', 'sophisticated|C|精密嘅；有品味嘅|It is a sophisticated machine.|嗰個係一部精密嘅機器。', 'memorable|C|難忘嘅|It was a memorable meal: we lost the soup.|嗰餐飯好難忘：湯唔見咗。', 'compelling|C|好吸引人嘅；有說服力嘅|He told a compelling story.|佢話咗一個引人入勝嘅故事。', 'tragic|C|悲劇嘅|The song has a tragic end.|嗰首歌嘅結局好悲慘。'] },
      { n: '手上嘅動作', w: ['distract|V|分散注意力|The bird distracts you; the hand works.|雀令你分心，隻手就做緊嘢。', 'imitate|V|模仿|The child imitates his father\'s walk.|細路學爸爸行路。', 'combine|V|結合|He combines magic with cooking.|佢將魔術同煮餸夾埋一齊。', 'drag|V|拖|They dragged the box off the stage.|佢哋將箱拖下台。', 'strip|V|剝去；脫|He stripped the paint from the door.|佢將道門嘅油漆剝走。', 'dominate|V|支配；佔主導|One loud voice dominated the room.|一把響亮嘅聲冚過成間房。', 'gasp|V|倒抽一啖氣|The crowd gasped.|觀眾倒抽一啖氣。', 'assist|V|協助|Who will assist me tonight?|今晚邊個嚟幫我手？'] },
      { n: '睇唔到嘅部分', w: ['essence|O|本質；精華|Speed is the essence of the trick.|速度就係呢個魔術嘅精髓。', 'curiosity|O|好奇心|Curiosity opened the box.|好奇心打開咗個箱。', 'variation|O|變化；變奏|It is a variation on an old trick.|嗰個係舊魔術嘅變化版。', 'expertise|O|專門技術|He has expertise in knots.|佢係繩結專家。', 'excitement|O|興奮|The excitement kept her awake.|佢興奮到瞓唔着。', 'imagination|O|想像力|All you need is imagination.|你只需要想像力。', 'notion|O|概念；諗法|He had a strange notion about cats.|佢對貓有個奇怪嘅諗法。', 'tragedy|O|悲劇|The dropped cake was a tragedy.|蛋糕跌喺地下，係場悲劇。'] }
    ],
    tl: { t: '邊件先，邊件後？', tip: ['倒轉講，先後唔變', 'No sooner、only after 將字調咗位置，件事嘅先後冇變。先搵出兩件事，再問邊件先。'], s: [
      ['*No sooner had he bowed* than the lights went out.', '佢啱啱鞠完躬，啲燈就熄咗。', ['bow:d44 lights:d50', 'lights:d28 bow:d50', 'bow:d16 lights:d58'], 0, 'no sooner … than：一件啱啱完，下一件就嚟，兩點貼住。'],
      ['*Only after the show* did we find out.', '表演完咗，我哋先知。', ['find:d14 show:b24-50', 'show:b16-44 find:d52', 'show:b16-50 find:d34'], 1, 'only after：表演嗰條棒完咗，先有嗰一點。'],
      ['He *had hidden* the card before we sat down.', '我哋坐低之前，佢已經收埋咗啲牌。', ['sit:d24 hide:d48', 'hide:g26 sit:d48', 'hide:d26 sit:d48'], 2, 'had hidden 比 sat down 更加早，而且真係做咗。'],
      ['He *has been performing* since he was ten.', '佢由十歲表演到而家。', ['perform:b14-70', 'perform:b14-44', 'perform:d14'], 0, 'has been performing：由十歲一直到而家。'],
      ['The rabbit *will have escaped* by the time he looks.', '到佢去睇嗰陣，兔子已經走甩咗。', ['look:d80 escape:d93', 'escape:d81 look:d94', 'escape:d46 look:d94'], 1, 'will have escaped：都喺將來，但逃走比較早。'],
      ['He *stopped performing* after he broke his hand.', '佢整斷咗隻手，之後就唔再表演。', ['perform:b40-70 break:d36', 'break:d20 perform:b28-60', 'perform:b12-46 break:d46'], 2, 'stopped performing：嗰條棒喺受傷時停咗。']] },
    jb: { t: 'do 嘅六份工作', tip: ['do 係個萬能幫手', '問句、否定句要佢幫手；平常嘅句子入面突然多咗個 do，就係「真係」；放喺最後嘅 do，代替前面講過嘅動作。'], s: [
      ['*Do* you believe in magic?', '你信唔信魔術？', ['幫手發問', '加強：真嘅', '做一件事'], 'Is magic real for you?', '句頭有 do，句尾有問號：只係幫手發問。'],
      ['I *do* believe in magic.', '我真係信魔術。', ['加強：真嘅', '幫手發問', '代替前面嘅動作'], 'I really believe in it.', '唔係問句，都冇 not：多出嚟嘅 do 就係「真係」。'],
      ['I *do* magic at parties.', '我喺派對上變魔術。', ['做一件事', '加強：真嘅', '幫手講唔'], 'I perform tricks at parties.', '後面直接係 magic：do 就係動作本身。'],
      ['His hands move faster than mine *do*.', '佢隻手郁得快過我。', ['代替前面嘅動作', '做一件事', '幫手發問'], 'His hands move faster than mine move.', '放喺句尾：代替 move，唔使再講一次。'],
      ['*Do* not touch the box.', '唔好掂嗰個箱。', ['幫手講唔', '代替前面嘅動作', '加強：真嘅'], 'Keep your hands off it.', '後面跟住 not：叫人唔好做。'],
      ['Never *do* I tell the secret.', '我從來唔講出祕密。', ['倒轉句嘅幫手', '做一件事', '幫手發問'], 'I never tell the secret.', 'never 搬去句頭，do 就要行到主角前面。']] },
    fl: { t: '字換一換位置', tip: ['hard 同 hardly，只係差兩個字母', '加咗 -ly，意思可以完全唔同：hard 係努力，hardly 係差唔多唔。only、even 就睇企喺邊個前面。'], s: [
      ['He _.', '老細唔喺度，佢就坐住飲茶。', ['hardly works', 'works hard', 'works alone'], ['差唔多唔做事', '好努力工作', '自己一個做嘢'], 'hardly 係差唔多唔；hard 放喺後面先係努力。'],
      ['_ saw the card.', '其他人都睇唔到。', ['Only he', 'Even he', 'Not even he'], ['得佢一個', '連佢都見到', '連佢都睇唔到'], 'only 企喺 he 前面：得佢。'],
      ['He is _ magician.', '佢嘅魔術，冇一個成功。', ['no', 'not just a', 'a young'], ['差得好，算唔上', '唔止係，仲有其他', '後生嘅'], 'He is no magician：語氣好重，話佢差。'],
      ['He _ cut the rope.', '好險！好彩繩冇斷。', ['nearly', 'finally', 'never'], ['差啲就', '終於', '從來冇'], 'nearly 係差啲：冇真係發生。'],
      ['I _ understand.', '明白一半，仲有一半唔明。', ['don\'t really', 'really don\'t', 'do'], ['唔係好明', '真係完全唔明', '真係明白'], 'not 喺 really 前面：唔係好。really 喺前面：真係唔。'],
      ['The box is _ for the elephant.', '隻大象啱啱好行到入去。', ['big enough', 'too big', 'not big enough'], ['夠大', '太大', '唔夠大'], 'enough 放喺 big 後面：夠喇。']] }
  });
})(window.ENG_ROUTE);
