/* ENG Studio 第十七程教材「幕後的世界」：第 97–102 站、估字第 97–102 招、閱讀 30 篇、字庫 24 組、標點 6 課、有多少 6 課、話中有話 6 課
   格式同 route.js 一樣（句型 101–106 喺 data.js）。人名、公司、地方都係虛構；真資料寫之前對過兩個來源（Wilhelm scream、《大白鯊》、平田繁實、George Dantzig、瀝青滴漏實驗、Barry Marshall、Margaret Knight、Ideal X 貨櫃船、改名嘅乳牛、鴯鶓戰爭、紐西蘭議長餵奶、Harry Burn）
   第十七程字庫揀字：用 wordfreq 最常用 5,000 字對返 App，揀「最常用但未教」嘅先；第 97 站有一組美國串法
   文件多咗六款：callx 片場通告表（rows [時間, 做乜, 邊個]）、redpn 有紅筆批語嘅論文（單數段係批語，grade 分數）、labnb 實驗紀錄簿（days 每段日期）、
     qcard 工廠檢查單（cells [項目, 1 過／0 唔過]、mark 印章）、eggbx 雞蛋盒（on 日期、band 腰封）、billx 法案（heads 條文標題、cut 刪咗嘅句子編號、add 新加嘅）
   一站一個 S(站號, {…})：st、tr、tx、wd 同之前一樣；
     pc 標點 { t, tip, s [[英文（標點用 *,* 圍住）, 中文, [啱, 錯, 錯], 冇咗／換咗標點嘅英文, 中文, 解釋]×6] }
     am 有多少 { t, u 圖示, lab [兩條棒嘅名], tip, s [[英文 *數量*, 中文, [三幅圖，由細到大], 邊幅啱（由 0 起）, 解釋]×6] }；圖：g20:5＝20 格有 5 格亮、b5:10＝兩條棒、r100:20-50＝尺上面 20 至 50
     im 話中有話 { t, tip, s [[[A 英, 中], [B 英, 中], [啱, 錯, 錯], 真正意思（英）, 解釋]×6] }
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序；改咗英文要補錄音 */
(R => {
  R.points = {}; R.amounts = {}; R.hints = {};
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.points[n] = m.pc; R.amounts[n] = m.am; R.hints[n] = m.im; };

  /* ═════ 第 97 站 片場 ═════ */
  S(97, {
    st: { n: '片場', can: '睇得明片場通告、影評同網上留言；知道一套戲點樣拍出嚟，都認得美國嘅串法', st: [101], art: 's97',
      more: ['少咗一個逗號，意思差好遠', '戲院坐滿咗幾多？', '佢話「配樂好好」，其實係乜嘢意思'] },
    tr: { n: '美國串法', idea: '電影同網站多數用美國串法，個字只係差一兩個字母，讀出嚟一樣：colour 同 color、centre 同 center、organise 同 organize。先讀出聲，再認返嗰個字。',
      ex: ['My *favorite* color is gray.', 'favorite 即係 favourite，只係少咗一個 u：最鍾意嘅。', 'color is gray'],
      l: [
        { n: '戲院門口', s: [
          ['The *theater* opens at six. Bring your ticket.', '戲院六點開門，記得帶票。', ['戲院', '茶樓', '理論'], 'Bring your ticket', '英國串 theatre，尾 re 變成 er。'],
          ['Meet me in the *center* of the square, by the clock.', '喺廣場中央嘅鐘隔籬等我。', ['中央', '入口', '分店'], 'of the square', '英國串 centre，尾 re 變成 er。'],
          ['The whole *neighborhood* came out to watch the film crew.', '成區人都出嚟睇攝製隊。', ['社區', '海灘', '醫院'], 'came out to watch', 'neighbour 係鄰居，美國少咗 u。-hood 係嗰一帶。'],
          ['She *realized* the camera was on and stopped eating.', '佢發覺鏡頭開住，就停低唔食。', ['發覺', '整返', '借走'], 'stopped eating', '英國串 realise，s 變成 z。'],
          ['They *canceled* the show because the star was ill.', '主角病咗，所以佢哋取消咗演出。', ['取消', '延長', '慶祝'], 'the star was ill', '英國串 cancelled，美國少咗一個 l。'],
          ['He has a great sense of *humor*. Even the police laughed.', '佢好有幽默感，連警察都笑咗。', ['幽默', '方向', '危險'], 'Even the police laughed', '英國串 humour，美國少咗 u。']] },
        { n: '電影入面嘅對白', s: [
          ['He works for the Department of *Defense*, so he never talks about soldiers.', '佢喺國防部工作，所以從來唔講軍隊嘅事。', ['國防', '教育', '交通'], 'never talks about soldiers', '英國串 defence，c 變成 s。'],
          ['The *labor* union wants better pay for its workers.', '工會想替工人爭取更好嘅工資。', ['勞工', '律師', '實驗室'], 'better pay for its workers', '英國串 labour，美國少咗 u。'],
          ['Good *behavior* got him out of prison a year early.', '佢行為良好，提早一年出獄。', ['行為', '天氣', '律師'], 'out of prison', '英國串 behaviour，美國少咗 u。'],
          ['It is an *honor* to meet you, Mr. President.', '總統先生，見到你係我嘅榮幸。', ['榮幸', '誤會', '工作'], 'Mr. President', '英國串 honour，美國少咗 u。'],
          ['She *organized* the whole party: food, music, even the chairs.', '成個派對由佢籌辦：食物、音樂，連櫈都係佢搞掂。', ['籌辦', '破壞', '唔記得'], 'food, music, even the chairs', '英國串 organise，s 變成 z。'],
          ['Your left *tire* looks flat, and it is a long drive.', '你左邊嘅車胎好似冇氣，但路程又長。', ['車胎', '攰', '領帶'], 'looks flat', '英國串 tyre。呢度唔係「攰」：佢冇氣。']] }] },
    tx: [
      { k: 'callx', t: '片場通告表', from: 'NIGHT FERRY', head: 'Call Sheet', no: 'Day 12 of 30', rows: [['05:30', 'Make-up', 'Rita, dead man'], ['06:15', 'Scene 14', 'Rita, dead man'], ['13:00', 'Lunch', 'everyone'], ['14:00', 'Scene 3', 'Rita, dog, rain']], b: `
S Everyone|V meets|A at Gate 4|M at 05:30.|V Be|C on time.|S The sun|V will not wait.=所有人五點半喺四號閘集合。要準時，太陽唔會等人。
M Today|S we|V *shoot*|O two scenes.|S Scene 14|V comes|M first, because it needs the sunrise.=今日拍兩場。先拍第十四場，因為嗰一場要拍日出。

S Scene 3|V needs|O rain.|S The sky|V will be|C blue,|- so|S we|V are bringing|O our own.=第三場要落雨。個天會係藍色，所以我哋自己帶雨嚟。
V Wear|O a coat.|S The *rain machine*|V does not know|N who is an actor and who is not.=請着雨衣。造雨機唔知邊個係演員，邊個唔係。

V Do not feed|O the dog.|S He|V is|C an actor,|- and|S he|V works|A for sausages.=唔好餵嗰隻狗。佢係演員，為咗香腸先開工。
S The man on the floor in Scene 14|V is|C dead.|V Please do not say|O good morning|- to him.=第十四場瞓喺地下嗰個男人死咗。請唔好同佢講早晨。
V Turn off|O your phone.|S The last one that rang|V is now|A in the river.=熄咗電話。上一部響過嘅，而家喺條河入面。

S We|V *wrap*|M at six.|- Then|S you|V may be|C dry again.=我哋六點收工。之後你就可以乾返晒。`,
        w: [['shoot', 8, ['拍攝', '開槍', '大叫'], 'two scenes|needs the sunrise', '呢度冇槍。拍一場戲，都叫 shoot。'], ['rain machine', 24, ['造雨機', '洗衣機', '抽濕機'], 'needs rain|bringing our own', '天係藍嘅，雨要自己帶嚟：一部造雨嘅機器。'], ['wrap', 8, ['收工', '包禮物', '開始'], 'at six|dry again', '片場話 wrap，即係今日拍完咗。']],
        q: [['點解先拍第十四場？', '要趁日出拍', '狗要食早餐', '落雨咗', 1], ['第三場嘅雨由邊度嚟？', '機器造出嚟', '天上面落嚟', '由個海抽上嚟', 3], ['點解唔可以同地下嗰個人講早晨？', '佢扮緊死人', '佢瞓緊覺', '佢唔明英文', 5]] },
      { k: 'talk', t: '我演死人', av: 'f1', pic: 'film zzz', vo: 'fm', b: `
A>- Hi.|V Are|S you|C an actor?=你好，你係演員嗎？
B>- An *extra*.|S I|V play|O a dead man.=臨時演員。我演死人。
A>- Wow!|V Is|S it|C hard?=嘩！難唔難㗎？
B>S Dying|V is|C easy.|S Not *breathing*|V is|C hard.=死就容易，唔抖氣先難。
A>S I|V 'm|C "Woman with Bag".|S I|V cross|O the road.=我演「攞袋嘅女人」。我負責過馬路。
B>- Nice.|V Do|S you|V say|O anything?=唔錯。你有冇對白？
A>S I|V had|O one *line*: "Taxi!"|S They|V cut|O it.=我本來有一句對白：「的士！」佢哋剪走咗。
B>M Last year|S I|V was|C a tree.|S You|V are doing|C fine.=我舊年演一棵樹。你已經好好㗎喇。
A>V Are|S you|V going|A to the big party?=你去唔去嗰個大派對？
B>- No.|S They|V invited|O the dog.=唔會。佢哋請咗嗰隻狗。
A>- Quiet!|S They|V 're starting.=靜！要開始喇。
B>- Good.|S I|V 'll go back|- to being dead.=好，我返去繼續死啦。`,
        w: [['extra', 8, ['臨時演員', '額外收費', '導演'], 'play a dead man|cross the road', '唔係「額外」：喺套戲入面行嚟行去、冇名字嘅人。'], ['breathing', 41, ['呼吸', '講嘢', '行路'], 'a dead man|Dying is easy', '演死人，最難係唔俾胸口上下動。'], ['line', 8, ['對白', '排隊', '直線'], '"Taxi!"|say anything', '演員口中嘅一句話，都叫 line。']],
        q: [['佢喺戲入面演乜嘢？', '死人', '的士司機', '一隻狗', 1], ['佢嗰句對白點樣咗？', '俾剪走咗', '俾人讚', '改長咗', 6], ['邊個會去嗰個派對？', '嗰隻狗', '佢哋兩個', '嗰棵樹', 9]] },
      { k: 'forum', t: '預告片下面嘅留言', from: 'ClipBox', head: 'NIGHT FERRY | Official trailer', heads: [['moviemom', '2 h', 980], ['Dez', '2 h', -14], ['PopcornPete', '1 h', 402], ['moviemom', '40 min', 655]], pic: 'film speech', b: `
- Wow.|S That dog|V is|C *awesome*!=嘩，隻狗太勁喇！
S I|V have watched|O this|M nine times.|V Am|S I|C crazy?=呢段片我睇咗九次。我係咪癲咗？

S This|V looks|C dumb.|S Nobody|V takes|O a ferry|M at night anymore.=睇落好蠢。而家邊有人夜晚坐渡輪㗎。
- And|S the music|V *sucks*.=仲有，配樂爛透咗。

- Dude.|S I|V work|A on a night ferry.=老友，我就喺夜班渡輪度返工。
S Forty people|V ride|O it|M every night:|- nurses, cooks, my mom.=每晚有四十個人搭：護士、廚師，仲有我媽媽。

- Best comment ever.|S I|V hate|O scary films,|- but|S I|V 'm going|- to this one.=史上最正嘅留言。我憎恐怖片，但呢套我會去睇。
S I|V just need|N to know if the dog lives.|- But|- no *spoilers*, please!=我淨係想知隻狗會唔會冇事。但係，請唔好劇透！`,
        w: [['awesome', 29, ['太勁喇', '好得人驚', '好普通'], 'nine times|Wow', '睇咗九次，仲講 wow：一定係大讚特讚。'], ['sucks', 29, ['爛透咗', '好好聽', '太大聲'], 'looks dumb', '佢話呢套戲好蠢，再加一句 And：都係鬧緊。'], ['spoilers', 14, ['劇透', '垃圾食物', '廣告'], 'if the dog lives', '講咗結局出嚟，就唔好睇喇。spoil 係整壞。']],
        q: [['PopcornPete 點解知道夜船有人搭？', '佢喺船上面返工', '佢寫呢套戲', '佢睇咗九次', 4], ['邊個唔鍾意呢段預告片？', 'Dez', 'moviemom', 'PopcornPete', 2], ['moviemom 最想知乜嘢？', '狗會唔會死', '邊個係導演', '喺邊度買票', 7]] },
      { k: 'news', t: '喺四百套電影入面尖叫嘅人', head: 'One Scream, Four Hundred Films', pic: 'wilhelm', b: `
M In 1951,|S a man|V stood|A in front of a microphone|- and|V screamed,|- again and again.=1951 年，一個男人企喺麥克風前面，一次又一次尖叫。
S His job|V was|N to sound like a man *bitten* by an alligator.=佢份工，係嗌到好似俾短吻鱷咬到咁。
S The film company|V kept|O the recording|- and|V used|O it|A in other films.=電影公司將錄音留起，又用喺其他電影入面。

M About twenty-five years later,|S a sound man called Ben Burtt|V found|O it.=大約二十五年後，一位叫 Ben Burtt 嘅音效師搵返佢出嚟。
S He|V was working|A on the first Star Wars film.|S He|V put|O the scream|A in.=佢做緊第一套《星球大戰》，就將嗰聲尖叫放咗入去。
M After that|S it|V became|C a *private joke*.|S Sound people|V hid|O it|A in film after film.=之後佢變成行內笑話。做音效嘅人，將佢收埋喺一套又一套戲入面。
S It|V has been used|A in more than 400 films and TV shows.=佢喺四百幾套電影同電視節目入面出現過。

S The sound|V has|O a name, the Wilhelm scream, after a soldier in a 1953 film.=呢個聲有名字，叫「威廉尖叫」，嚟自 1953 年一套電影入面的士兵。
S Nobody|V wrote down|O the name of the man who made it.=冇人記低嗌嗰個人係邊個。
S He|V was *probably*|C Sheb Wooley, an actor and singer.=佢好可能係演員兼歌手 Sheb Wooley。

M Next time someone falls off a roof in a film,|V listen.=下次電影入面有人由屋頂跌落嚟，留心聽聽。`,
        w: [['bitten', 41, ['俾咬', '俾吻', '俾救'], 'an alligator|screamed', '遇到鱷魚，仲要尖叫：俾鱷魚咬到。'], ['private joke', 5, ['行內笑話', '私人電話', '祕密警察'], 'Sound people hid it', '得做音效嘅人先明，收埋咗俾自己人笑。'], ['probably', 18, ['好可能', '一定', '從來唔'], 'Nobody wrote down', '冇人記低名字，所以唔敢講「一定」。']],
        q: [['嗰聲尖叫原本係扮乜嘢？', '俾鱷魚咬', '由屋頂跌落嚟', '見到老鼠', 1], ['佢點解會出現喺咁多電影？', '音效師當笑話收埋入去', '法例規定', '佢最平', 5], ['嗌嘅人係邊個？', '未可以肯定', 'Ben Burtt', '一個士兵', 8]] },
      { k: 'feat', t: '過關：唔肯游水嘅鯊魚', from: 'BEHIND THE SCENES', head: 'The Shark That Would Not Swim', sub: 'It was the star of the film. Then it sank.', by: 'Maya Lorne', pic: 'jawsx', pull: 'How do you film a shark that is not there?', b: `
M In the summer of 1974,|S a young director|V took|O a film crew|A to an American island.=1974 年夏天，一位後生導演帶住攝製隊，去到美國一個小島。
S His name|V was|C Steven Spielberg.|S His star|V was|C a machine: a shark nearly eight metres long.=佢叫史提芬史匹堡。主角係一部機器：一條差唔多八米長嘅鯊魚。
S The crew|V called|O it|C Bruce, after Spielberg's lawyer.=攝製隊叫佢 Bruce，即係史匹堡個律師嘅名。

S Bruce|V went|A into the sea|- and|V *sank*|A to the bottom.=Bruce 一落水，就沉到海底。
S Salt water|V damaged|O the motors.|M On many days,|S the shark|V would not move|- at all.=鹽水整壞咗馬達。好多日子，條鯊魚郁都唔郁。
S The plan|V was|C fifty-five days of filming.|S It|V took|O about a hundred more.=原定拍五十五日，結果多拍咗大約一百天。
S The *budget*|V more than doubled.=預算超咗一倍有多。

- So|S Spielberg|V had|O a problem:|- how do you film a shark that is not there?=於是史匹堡有一個難題：冇鯊魚，點樣拍鯊魚？
S He|V showed|O a fin,|- or a yellow barrel|N racing across the water.=佢拍一塊魚鰭，或者一個喺水面飛快移動嘅黃色桶。
S The music|V used|O two low notes,|- again and again.=音樂用兩個低音，重複又重複。
M For the first hour,|S you|V hardly see|O the shark.|S You|V see|O the water,|- and|S you|V wait.=頭一個鐘，你差唔多睇唔到鯊魚。你望住水，等緊。

S The film|V was|C Jaws.|S It|V came out|M in 1975|- and|V became|C one of the biggest *hits* in history.=嗰套就係《大白鯊》，1975 年上映，變成史上最賣座嘅電影之一。
S What you cannot see|V is|C more frightening than what you can.=睇唔到嘅，比睇到嘅更加得人驚。
S A broken machine|V taught|O Hollywood|O that lesson.=呢一課，係一部壞機器教識荷里活嘅。`,
        w: [['sank', 5, ['沉咗', '游走咗', '瞓着咗'], 'to the bottom', '去到海底：冇浮起嚟。sink 嘅過去式。'], ['budget', 21, ['預算', '票價', '演員人數'], 'more than doubled|The plan was', '拍多咗一百天，錢就要多一倍：原定用嘅錢。'], ['hits', 8, ['大賣嘅作品', '打鬥', '意外'], 'the biggest|became', '一套戲中咗大家嘅心：好賣座。']],
        q: [['點解要多拍一百天？', '機器鯊魚成日壞', '天氣太差', '主角遲到', 4], ['導演點樣拍一條冇到場嘅鯊魚？', '拍魚鰭、桶同水面', '搵條真鯊魚', '將佢畫出嚟', 8], ['作者想講乜嘢？', '睇唔到嘅先最得人驚', '機器越貴越好', '唔好喺海上拍戲', 12]] }
    ],
    wd: [
      { n: '拍戲嘅人同嘢', w: ['actress|S|女演員|The actress cried real tears.|嗰位女演員流咗真眼淚。', 'producer|S|監製；製作人|The producer pays for everything.|所有嘢都係監製俾錢。', 'celebrity|S|名人|A celebrity sat next to me on the bus.|有位名人喺巴士上坐喺我隔籬。', 'script|O|劇本|Nobody has read the whole script.|冇人讀完整個劇本。', 'studio|A|片場；錄音室|They built a street inside the studio.|佢哋喺片場入面搭咗一條街。', 'documentary|O|紀錄片|We watched a documentary about bread.|我哋睇咗一套講麪包嘅紀錄片。', 'drama|O|戲劇；戲劇性嘅事|I like a quiet family drama.|我鍾意平淡嘅家庭劇。', 'makeup|O|化妝|The makeup took four hours.|化妝用咗四個鐘。'] },
      { n: '留言入面嘅字', w: ['crazy|C|瘋狂嘅|Nine hours in a car for a sandwich? You are crazy.|為一份三明治坐九個鐘車？你癲咗。', 'awesome|C|太勁嘅|Thank you. That was awesome.|多謝，太正喇。', 'dumb|C|蠢嘅|There are no dumb questions.|冇蠢問題。', 'scary|C|嚇人嘅|The scary part is the price.|嚇人嘅係價錢。', 'horrible|C|好弊嘅|The coffee on set is horrible.|片場嘅咖啡難飲極喇。', 'insane|C|離譜嘅；癲嘅|The queue outside was insane.|出面嗰條隊長得離譜。', 'gross|C|核突嘅；總共嘅|A hair in my soup? Gross.|碗湯有條頭髮？好核突。', 'decent|C|過得去嘅；正派嘅|It is a decent film, but not a great one.|嗰套戲過得去，但算唔上好好。'] },
      { n: '美國咁樣串', w: ['favorite|C|最鍾意嘅（英：favourite）|My favorite actor is a dog.|我最鍾意嘅演員係一隻狗。', 'theater|A|戲院（英：theatre）|We first met outside a theater.|我哋喺一間戲院出面認識。', 'defense|O|防守；國防（英：defence）|He works in defense.|佢做國防工作。', 'organization|S|機構（英：organisation）|It is a small organization with a big name.|嗰個係個名好大嘅細機構。', 'behavior|S|行為（英：behaviour）|Her behavior on set was perfect.|佢喺片場嘅表現完美。', 'labor|O|勞動；勞工（英：labour）|It took a year of hard labor.|用咗一年苦工。', 'honor|O|榮幸；榮譽（英：honour）|It was an honor to be there.|可以喺場係我嘅榮幸。', 'neighborhood|A|社區；附近一帶（英：neighbourhood）|I grew up in this neighborhood.|我喺呢帶長大。'] },
      { n: '講一套戲', w: ['broadcast|V|播出；廣播|They will broadcast it live.|佢哋會現場直播。', 'debut|O|首次亮相|She made her debut at seventy.|佢七十歲先首次登台。', 'horror|O|恐怖；驚恐|I never watch horror alone.|我從來唔一個人睇恐怖片。', 'fantasy|O|幻想；奇幻|A dragon is in every fantasy.|每套奇幻片都有一條龍。', 'romance|O|愛情故事；浪漫|It is a romance with no kiss.|嗰個係冇吻嘅愛情片。', 'dialogue|O|對白|The dialogue sounds real.|對白聽起嚟好真實。', 'dramatic|C|戲劇性嘅；巨大嘅|He left the room in a dramatic way.|佢好戲劇化咁離開咗間房。', 'outstanding|C|出色嘅；未俾清錢嘅|The acting is outstanding.|演技非常出色。'] }
    ],
    pc: { t: '喺片場叫人', tip: ['先睇嗰點，再睇意思', '標點唔係裝飾。一個逗號、一個問號，已經可以將意思倒轉。讀到標點就停一停，問自己：呢一點將邊啲字分開咗？'], s: [
      ['Cut*,* Tom!', '停機，Tom！', ['叫 Tom 停機', '將 Tom 剪走', 'Tom 受咗傷'], 'Cut Tom!', '將 Tom 剪走！', '叫一個人嘅名字，前面有逗號。'],
      ['Time to shoot*,* Anna.', 'Anna，係時候開拍喇。', ['話俾 Anna 知要開拍', '要向 Anna 開槍', 'Anna 會拍攝'], 'Time to shoot Anna.', '係時候向 Anna 開槍。', '有逗號，Anna 係聽嘅人；冇逗號，佢就危險喇。'],
      ['The actor*,* said the director*,* was late.', '導演話，演員遲到咗。', ['演員遲到', '導演遲到', '兩個人都遲到'], 'The actor said the director was late.', '演員話，導演遲到咗。', '兩個逗號夾住嘅係「邊個話嘅」，攞走佢，淨返演員遲到。'],
      ['No*.* More kisses.', '唔得。要錫多幾啖。', ['錫多幾啖', '唔好再錫', '冇人錫過'], 'No more kisses.', '唔好再錫喇。', '句號將 No 切開：先話唔得，再話要多啲。'],
      ['She is the star*?*', '佢係主角？', ['講嘅人唔敢相信', '講嘅人好肯定', '講嘅人就係主角'], 'She is the star.', '佢係主角。', '字嘅次序冇變，只換咗問號：係懷疑。'],
      ['The film was *...* interesting.', '嗰套戲……幾特別吖。', ['其實唔太鍾意', '非常鍾意', '仲未睇過'], 'The film was interesting.', '嗰套戲好有趣。', '三點係停頓：佢諗緊一個唔得罪人嘅字。']] },
    am: { t: '戲院坐滿咗幾多', u: 'seat', tip: ['讀到數量，個腦先出一幅圖', '英文講數量，好少直接講數字：half、a handful、all but two。讀到就喺腦入面畫一畫：亮咗幾多格？畫得出，就唔會睇錯。'], s: [
      ['*Half* the seats were taken.', '一半座位有人坐。', ['g20:4', 'g20:10', 'g20:18'], 1, 'half 係一半：二十個坐咗十個。'],
      ['*Almost every* seat was taken.', '差唔多每個座位都有人。', ['g20:6', 'g20:11', 'g20:19'], 2, 'almost every：差啲點就全部。'],
      ['*Only a handful of* people came.', '得好少幾個人嚟。', ['g20:4', 'g20:10', 'g20:17'], 0, 'handful 係一隻手攞得住嘅數目：三、四、五個。'],
      ['*A quarter of* the seats were sold.', '四分之一嘅座位賣出咗。', ['g20:5', 'g20:10', 'g20:15'], 0, 'a quarter 係四份嘅一份：二十個賣咗五個。'],
      ['The hall was *just over half* full.', '戲院坐咗一半多啲。', ['g20:5', 'g20:11', 'g20:19'], 1, 'just over 係啱啱超過：十個再多啲。'],
      ['*All but two* seats were sold.', '淨返兩個位未賣出。', ['g20:2', 'g20:10', 'g20:18'], 2, 'all but two：除咗兩個，全部。唔係得兩個。']] },
    im: { t: '佢係咪真係鍾意？', tip: ['佢冇答你，已經答咗你', '人唔想講「唔」嗰陣，會講第二件事。你問套戲好唔好睇，佢話配樂好好。問自己：佢點解唔直接答？嗰個就係答案。'], s: [
      [['Did you like my film?', '你鍾唔鍾意我套戲？'], ['The music was lovely.', '配樂好動聽。'], ['唔鍾意，唯有讚音樂', '非常鍾意', '佢係音樂家'], 'No, I did not like it.', '問嘅係套戲，佢淨係讚音樂：其他都唔敢講。'],
      [['Is he a good actor?', '佢演技好唔好？'], ['He is always on time.', '佢從來唔遲到。'], ['演得唔好', '演得非常好', '佢今日會遲到'], 'No, he is not.', '問演技，佢答守時：演技冇乜可以讚。'],
      [['Shall we watch part two tonight?', '今晚睇第二集好唔好？'], ['I have to wash my hair.', '我要洗頭。'], ['唔想睇', '洗完頭就嚟', '叫你都去洗頭'], 'No, thank you.', '洗頭唔使成晚：呢個係唔想去嘅藉口。'],
      [['Was it a long film?', '嗰套戲長唔長？'], ['I missed the last train home.', '我趕唔到尾班車。'], ['非常長', '好短', '佢坐錯咗車'], 'Yes, very long.', '睇完戲，連尾班車都走咗：戲一定好長。'],
      [['How do I look in this hat?', '我戴呢頂帽好唔好睇？'], ['It is a very brave hat.', '呢頂帽好勇敢。'], ['唔好睇', '好好睇', '帽係軍人嘅'], 'It does not look good.', 'brave 係勇敢：要有勇氣先夠膽戴出街。'],
      [['Can you lend me twenty dollars?', '借住二十蚊俾我得唔得？'], ['I get paid on Friday.', '我星期五先發薪。'], ['而家冇錢借俾你', '星期五你要還錢', '佢好有錢'], 'I have no money now.', '星期五先有錢，即係今日冇。']] }
  });

  /* ═════ 第 98 站 大學 ═════ */
  S(98, {
    st: { n: '大學', can: '睇得明課程簡介、老師嘅批語同交功課嘅規矩；知道一篇論文邊度出咗問題', st: [102], art: 's98',
      more: ['引號入面嘅話，係邊個講嘅？', '十個學生，有幾個合格', '教授講得客氣，其實係批評緊'] },
    tr: { n: '學科嘅尾', idea: '學科嘅名字，睇尾就認得：-ology 係「…學」，-ics 多數都係一門學科，-graphy 係描寫同記錄。再睇隔籬研究緊乜嘢，就知道係邊科。',
      ex: ['He studies *zoology*. He can name every monkey.', '-ology 係一門學問，隔籬有馬騮：動物學。', 'name every monkey'],
      l: [
        { n: '尾係 -ology', s: [
          ['She studies *biology*, so she spends her days with plants and frogs.', '佢讀生物學，成日對住啲植物同青蛙。', ['生物學', '法律', '音樂'], 'plants and frogs', 'bio 係生命：研究有生命嘅嘢。'],
          ['His *psychology* class asks why people lie.', '佢嘅心理學課，研究啲人點解講大話。', ['心理學', '烹飪', '體育'], 'why people lie', 'psych 係心：研究啲人諗緊乜。'],
          ['In *geology* we looked at rocks all year.', '地質學嗰一科，我哋睇咗一成年石頭。', ['地質學', '天文學', '文學'], 'looked at rocks', 'geo 係大地：研究石頭同泥土。'],
          ['*Sociology* looks at how people live together in towns and families.', '社會學研究人點樣喺城鎮同家庭入面一齊生活。', ['社會學', '化學', '建築學'], 'how people live together', 'soci 係人同人之間，同 society 係一家人。'],
          ['He teaches *criminology*. Half his students want to be detectives.', '佢教犯罪學，一半學生想做偵探。', ['犯罪學', '經濟學', '舞蹈'], 'want to be detectives', 'crime 係罪案，加上 -ology。'],
          ['A *meteorology* student always carries an umbrella.', '讀氣象學嘅學生，永遠帶住把遮。', ['氣象學', '數學', '歷史'], 'always carries an umbrella', '同流星冇關係：研究天氣嘅學科。']] },
        { n: '其他尾', s: [
          ['*Economics* is about money, prices and the choices we make.', '經濟學講錢、價格同我哋嘅選擇。', ['經濟學', '衛生學', '地理'], 'money, prices', '-ics 係學科。economy 係經濟。'],
          ['In *physics* we learned why the apple falls.', '物理課教我哋蘋果點解會跌落嚟。', ['物理學', '身體檢查', '園藝'], 'why the apple falls', '啲嘢點解會郁、會跌：物理。'],
          ['*Chemistry* homework: mix two liquids, then run.', '化學功課：混合兩種液體，跟住快跑。', ['化學', '地圖學', '語言學'], 'mix two liquids', '-istry 都係一門學問：將啲嘢撈埋一齊睇變化。'],
          ['He is good at *mathematics*, but he cannot split a bill.', '佢數學好好，但唔識分攤張單。', ['數學', '體育', '繪畫'], 'cannot split a bill', '大家平時淨係講前半：maths。'],
          ['We read old maps in *geography*.', '地理課上，我哋睇舊地圖。', ['地理', '攝影', '歷史'], 'old maps', 'geo 係大地，-graphy 係描寫。'],
          ['She took *linguistics* because she speaks five languages.', '佢識講五種語言，所以讀語言學。', ['語言學', '會計學', '護理學'], 'speaks five languages', 'lingu 係舌頭：研究語言。']] }] },
    tx: [
      { k: 'redpn', t: '有紅筆批語嘅論文', from: 'Sam Doyle · Psychology 101', head: 'Why Students Sleep in Class', grade: 'C+', b: `
S Everyone|V knows|N that students sleep in class.=人人都知，學生上堂會瞓覺。
S This essay|V will prove|N that it is not their fault.=呢篇論文會證明，唔係佢哋嘅錯。

- "Everyone knows"?|- Who?|V Give|O a *source*.=「人人都知」？邊個？請寫出處。

S I|V asked|O four friends.|S All four|V were|C tired.=我問咗四個朋友，四個都好攰。
- *Therefore*,|S 100% of students|V are|C tired.=所以，百分之一百嘅學生都好攰。

- Four friends?|S That|V is not|C a study.|S That|V is|C a table in a cafe.=四個朋友？嗰啲唔係研究，嗰啲係咖啡舖一枱人。

S One expert|V says|N that lectures should start at noon.=一位專家話，課應該中午先開始。

- Which expert?|- Your roommate?=邊位專家？你嘅室友？

- In short,|S sleep|V is|C good|- and|S lectures|V are|C long.=簡單嚟講，瞓覺係好嘅，啲課係長嘅。

- Sam,|S the question|V is|C good, and funny too.|- But|S you|V began|A with the answer.=Sam，題目好好，又有趣。但你由答案開始。
V Write|O it|M again.|M This time,|V begin|A with the *evidence*.=重寫一次。今次由證據開始。`,
        w: [['source', 5, ['出處', '醬汁', '分數'], 'Who?|Everyone knows', '老師問：邊個講嘅？要寫明呢句話由邊度嚟。'], ['Therefore', 22, ['所以', '雖然', '例如'], 'All four were tired', '前面係理由，後面係佢得出嘅結果。'], ['evidence', 15, ['證據', '結局', '朋友'], 'began with the answer', '唔可以先有答案：要先睇查到嘅嘢。']],
        q: [['Sam 問咗幾多人？', '四個', '一百個', '冇問過', 3], ['老師覺得最大嘅問題係乜嘢？', '有咗答案，先去搵理由', '字寫得唔好', '題目太悶', 9], ['Sam 要做乜嘢？', '重寫一次', '去瞓覺', '轉讀第二科', 10]] },
      { k: 'talk', t: '遲交嘅理由', av: 'boss', pic: 'letter clock', vo: 'fm', b: `
A>- Professor Hale?|S It|V 's|C about my essay.=Hale 教授？係關於我嘅論文。
B>- Ah, yes.|S It|V was *due*|M on Monday.=呀，對。星期一就到期㗎喇。
A>S My laptop|V died.=我部手提電腦壞咗。
B>- Again?|S It|V died|M in October too.=又壞？佢十月都死過一次喎。
A>S This|V is|C a different laptop.=呢個係另一部。
B>- I see.|- And|C how|V is|S your grandmother?=明白。咁你婆婆點樣呀？
A>S She|V 's|C fine, thank you.|- Why?=佢好好，多謝。點解咁問呀？
B>S You|V told|O me|N she had *passed away*. Twice.=你同我講過佢過咗身。兩次。
A>- Oh.|- Um.|V Can|S I|V have|O an *extension*?=噢。呃。可唔可以延期？
B>S You|V can have|O until Thursday.|S No more laptops.=俾你到星期四。唔好再講電腦喇。
A>- Thank you, Professor!=多謝教授！
B>- And|V say|O hello|- to your grandmother.=仲有，代我問候你婆婆。`,
        w: [['due', 23, ['到期', '合格', '寄失'], 'on Monday|about my essay', '論文邊日要交？星期一：到期。'], ['passed away', 90, ['過身', '行過', '考試合格'], "your grandmother|She's fine", '佢話婆婆好好，教授就奇怪：你唔係話佢死咗？'], ['extension', 8, ['延期', '分機', '加分'], 'until Thursday', '教授答「俾你到星期四」：佢要嘅係多幾日。']],
        q: [['論文本來邊日要交？', '星期一', '星期四', '十月', 1], ['教授點解問起婆婆？', '佢用過婆婆做藉口', '佢識佢婆婆', '婆婆都讀緊大學', 7], ['教授最後點樣做？', '多俾佢幾日', '唔收論文', '叫佢退學', 9]] },
      { k: 'mail', t: '交功課嘅規矩', from: 'Dr Lena Ortiz', sub: 'Your first essay: read this twice', pic: 'letter check', b: `
- Dear all,=各位同學：
S Your first essay|V is due|M on 3 November at noon.=第一篇論文 11 月 3 日正午截止。
S Late work|V loses|O five marks|M a day.=遲交嘅，每日扣五分。
V Use|O your own words.|M When you use someone else's,|V put|O them|A in *quotation marks*.=請用自己嘅話。用到人哋嘅話，就要放喺引號入面。
S Copying without saying so|V is called|C *plagiarism*.|S It|V is|C a kind of theft.=抄咗人哋嘅又唔講，叫做抄襲，等於偷嘢。
S A chatbot|V may check|O your spelling.|S It|V may not write|O your essay.=聊天機械人可以幫你檢查串字，但唔可以替你寫論文。
S I|V can usually tell.|S A machine|V never makes|O your mistakes.=我通常睇得出。機器從來唔會犯你犯嘅錯。
M If something goes wrong at home,|V write|- to me|M before the deadline, not after.=屋企有事，請喺限期前寫信俾我，唔好等到之後。
S I|V am|C *strict*, not cruel.=我好嚴格，但唔殘忍。
- Lena Ortiz=Lena Ortiz`,
        w: [['quotation marks', 32, ['引號', '問號', '考試分數'], 'someone else\'s', '人哋嘅話要跟自己嘅分開：前後各加一個「」。'], ['plagiarism', 5, ['抄襲', '遲到', '合作'], 'Copying without saying so|a kind of theft', '前面已經解釋咗：抄咗人哋嘅，又唔出聲。'], ['strict', 15, ['嚴格嘅', '好笑嘅', '病嘅'], 'not cruel|loses five marks', '遲一日扣五分，但又肯聽你解釋：嚴格。']],
        q: [['遲交兩日會扣幾多分？', '十分', '五分', '兩分', 2], ['聊天機械人可以做乜嘢？', '檢查串字', '寫論文', '改分數', 5], ['屋企有事，應該幾時話俾老師知？', '限期之前', '限期之後', '唔使講', 7]] },
      { k: 'news', t: '九十六歲嘅畢業生', head: 'The Student Who Was Ninety-Six', pic: 'hirata', b: `
M In March 2016,|S Shigemi Hirata|V *graduated*|A from a university in Kyoto, Japan.=2016 年 3 月，平田繁實在日本京都一間大學畢業。
S He|V was|C ninety-six years old.=佢九十六歲。
S Guinness World Records|V named|O him|C the oldest graduate in the world.=健力士世界紀錄將佢列為世上最年長嘅畢業生。

S Mr Hirata|V began|O the course|M when he was eighty-five.=平田先生八十五歲先開始讀呢個課程。
S It|V took|O him|M eleven years.=佢讀咗十一年。
S His subject|V was|C *ceramics*:|- bowls, cups and other things made from clay.=佢讀嘅係陶藝：碗、杯同其他用泥造嘅嘢。
S He|V did|O most of the work|A at home|- and|V went|A to the campus|M now and then.=大部分功課佢喺屋企做，間中先返校園。

M In the Second World War,|S he|V had been|A in the navy.=第二次世界大戰時，佢喺海軍。
S Making pots|V began|- as a *hobby*, after he stopped work.=做陶器原本係嗜好，退休之後先開始。
S He|V said|N that learning is fun at any age.=佢話，無論幾多歲，學習都係樂事。

S Some people|V say|N it is too late to learn.=有人話，而家先學，太遲喇。
S Too late for what?=遲咗去做乜呀？`,
        w: [['graduated', 1, ['畢業', '搬屋', '教書'], 'from a university|the oldest graduate', '下面話佢係最年長嘅 graduate：讀完大學。'], ['ceramics', 5, ['陶藝', '烹飪', '醫學'], 'made from clay|bowls, cups', '冒號後面就係解釋：用泥造嘅碗同杯。'], ['hobby', 23, ['嗜好', '全職工作', '功課'], 'after he stopped work', '唔使返工之後，為咗開心而做嘅事。']],
        q: [['佢幾歲開始讀大學？', '八十五歲', '九十六歲', '十一歲', 3], ['佢多數喺邊度做功課？', '屋企', '校園', '海軍', 6], ['作者最後想講乜嘢？', '學習冇太遲', '九十六歲太老', '大學太貴', 11]] },
      { k: 'feat', t: '過關：黑板上嘅功課', from: 'GREAT MINDS', head: 'The Homework Nobody Could Do', sub: 'He was late for class. It changed his life.', by: 'Theo Brandt', pic: 'dantzig', pull: 'The two problems were not homework.', b: `
M One day in 1939,|S a student named George Dantzig|V came|A late|- to a class at Berkeley, in California.=1939 年嘅一日，加州柏克萊大學一位叫 George Dantzig 嘅學生，上堂遲到。
S Two problems|V were|A on the blackboard.|S He|V thought|N they were homework,|- so|S he|V copied|O them.=黑板上有兩條題目。佢以為係功課，就抄咗落嚟。
S They|V seemed|C a little harder than usual.|S He|V needed|O a few days.=題目好似比平時難少少，佢做咗幾日。

M Then|S he|V said|C sorry|- to his professor, Jerzy Neyman, for being so slow.=跟住佢向教授 Jerzy Neyman 道歉，話自己太慢喇。
S Neyman|V told|O him|N to throw the work on his desk.=Neyman 叫佢將啲功課掉喺枱上。
S The desk|V was|C a mountain of paper.|S Dantzig|V was afraid|N it would be lost forever.=枱上嘅紙堆成一座山。Dantzig 驚份功課會永遠唔見咗。

M About six weeks later,|M at eight on a Sunday morning,|S somebody|V *banged*|A on his front door.=大約六星期後，一個星期日朝早八點，有人大力拍佢屋企嘅門。
S It|V was|C Neyman, very excited, with papers in his hand.=係 Neyman，手揸住啲紙，興奮到不得了。
S The two problems|V were not|C homework.|S They|V were|C famous problems in statistics that nobody had *solved*.=嗰兩條唔係功課，係統計學入面著名嘅難題，從來冇人解開。

M Later,|S Dantzig|V needed|O a subject for his *thesis*, the long paper at the end of a degree.=後來，Dantzig 要搵畢業論文嘅題目，即係讀完學位要交嘅嗰份長文。
S Neyman|V told|O him|N to put the two answers in a cover. That would do.=Neyman 叫佢將兩個答案加個封面就得喇。

S The story|V grew|M over the years.|S One version|V had|O five problems.|S There|V were|C only two.=呢個故事越傳越大。有一個版本講有五題，其實得兩題。
S Dantzig himself|V said|O the most useful thing.=最有用嘅話，係 Dantzig 自己講嘅。
M If he had known the problems were famous,|S he|V would never have tried.=如果佢知嗰個係著名嘅難題，佢根本唔會去試。`,
        w: [['banged', 54, ['大力拍', '輕輕閂上', '油漆'], 'very excited', '教授非常興奮，星期日一早就嚟拍門。'], ['solved', 22, ['解開', '抄寫', '唔記得'], 'famous problems', '難題出名，就係因為冇人做得到。'], ['thesis', 5, ['畢業論文', '家庭相', '考試卷'], 'the long paper at the end of a degree', '逗號後面就係解釋：讀完學位要交嘅長文。']],
        q: [['佢點解會做嗰兩題？', '以為係功課', '諗出名', '教授叫佢做', 1], ['教授點解星期日嚟拍門？', '佢解開咗冇人解到嘅題', '功課唔見咗', '佢又遲到', 8], ['Dantzig 自己點講？', '知道係難題就唔會試', '五題都好易', '遲到係壞習慣', 13]] }
    ],
    wd: [
      { n: '科目', w: ['physics|O|物理|She teaches physics to children.|佢教細路物理。', 'chemistry|O|化學|Cooking is a kind of chemistry.|煮飯都係一種化學。', 'biology|O|生物|I like biology, but not the frogs.|我鍾意生物，但唔鍾意青蛙。', 'psychology|O|心理學|He reads psychology books on the train.|佢喺火車上睇心理學嘅書。', 'economics|O|經濟學|Economics is about choice.|經濟學講嘅係選擇。', 'mathematics|O|數學|Mathematics is the same in every language.|數學喺每種語言入面都一樣。', 'educational|C|教育嘅|It is an educational toy.|呢個係件有教育意義嘅玩具。', 'elementary|C|初級嘅；基本嘅|I am in the elementary class.|我喺初級班。'] },
      { n: '校園入面', w: ['campus|A|校園|There is a cat on the campus.|校園入面有一隻貓。', 'academy|A|學院|She runs a small music academy.|佢開咗一間細細嘅音樂學院。', 'faculty|S|學系；全體教師|The whole faculty came to dinner.|全系教師都嚟食晚飯。', 'institute|A|學院；研究所|He works at an institute for sleep.|佢喺一間睡眠研究所工作。', 'principal|S|校長；主要嘅|The principal knows every name.|校長記得每個人嘅名字。', 'secondary|C|中等嘅；次要嘅|My son is in secondary school.|我仔讀中學。', 'dean|S|院長|The dean signed the letter.|院長簽咗嗰封信。', 'registration|S|登記；註冊|Registration ends on Friday.|星期五截止登記。'] },
      { n: '打分數', w: ['assessment|S|評核|There is an assessment every month.|每個月都有評核。', 'examination|S|考試；檢查|The examination lasts three hours.|考試長三個鐘。', 'presentation|O|演講；簡報|Her presentation had one slide.|佢嘅簡報得一頁。', 'participation|S|參與|Participation is ten per cent of the mark.|課堂參與佔一成分數。', 'percentage|O|百分比|What percentage of the class passed?|全班有百分之幾合格？', 'guidance|O|指導|He asked for guidance, not answers.|佢要嘅係指導，唔係答案。', 'interpretation|O|理解；解釋|That is only one interpretation.|嗰個只係其中一種理解。', 'recognize|V|認出；承認（英：recognise）|I did not recognize my own essay.|我認唔返自己篇論文。'] },
      { n: '好學生', w: ['intelligent|C|聰明嘅|Intelligent people ask simple questions.|聰明人會問簡單問題。', 'intellectual|C|智力嘅；知識嘅|It was an intellectual joke, and nobody laughed.|嗰個笑話好有學問，冇人笑。', 'educated|C|受過教育嘅|It is only an educated guess.|呢個只係有根據嘅估計。', 'productive|C|有成效嘅|I had a productive morning and a lazy afternoon.|我朝早好有成效，下晝好懶。', 'motivation|O|動力|Coffee is not motivation.|咖啡唔係動力。', 'inspiration|O|靈感；鼓舞|Her story was an inspiration to us all.|佢嘅故事鼓舞咗我哋所有人。', 'concentration|O|專注；濃度|One phone call broke my concentration.|一個電話就令我分咗心。', 'comprehensive|C|全面嘅|She wrote a comprehensive guide to the library.|佢寫咗一本全面嘅圖書館指南。'] }
    ],
    pc: { t: '引號內外', tip: ['引號係話：呢啲係人哋嘅字', '見到引號，先問：邊個講嘅？有時係照抄人哋嘅話；有時係作者唔同意，將嗰個字夾住，好似用兩隻手指比一比。'], s: [
      ['Our *"*free*"* lunch cost nine dollars.', '我哋嗰餐「免費」午餐，用咗九蚊。', ['其實唔係免費', '真係唔使錢', '餐廳叫 Free'], 'Our free lunch was very good.', '我哋嘅免費午餐好好食。', '引號夾住 free：佢哋話免費，我話唔係。'],
      ['Sam said*, "*I am late.*"*', 'Sam 話：「我遲到。」', ['Sam 遲到', '寫嘅人遲到', '老師遲到'], 'Sam said I am late.', 'Sam 話我遲到。', '引號入面係 Sam 嘅原話，I 就係 Sam 自己。'],
      ['He needs one thing*:* sleep.', '佢淨係爭一樣嘢：睡眠。', ['佢爭嘅就係睡眠', '佢要攬住啲嘢先瞓得着', '佢唔使瞓'], 'He needs one thing to sleep.', '佢要一樣嘢先瞓得着。', '冒號好似一道門：後面就係嗰樣嘢。'],
      ['My brother*,* the doctor*,* failed the test.', '我嗰個做醫生嘅哥哥，考試唔合格。', ['哥哥就係醫生', '哥哥同醫生兩個人', '醫生令哥哥唔合格'], 'My brother and the doctor failed the test.', '哥哥同嗰位醫生都唔合格。', '兩個逗號夾住嘅，係再講一次佢係邊個。'],
      ['She read *"*The Long Exam*"* in bed.', '佢喺牀上睇《The Long Exam》。', ['佢睇一個故事', '佢喺牀上考試', '佢改咗好長嘅卷'], 'She read the long exam in bed.', '佢喺牀上睇嗰份好長嘅卷。', '引號加大楷：係故事、文章或者歌嘅名稱。'],
      ['I love cooking*,* my family*,* and my cat.', '我鍾意煮嘢食、屋企人同隻貓。', ['三樣都鍾意', '鍾意煮屋企人', '教貓煮食'], 'I love cooking my family and my cat.', '我鍾意煮我啲屋企人同隻貓。', '逗號將三樣嘢分開。寫履歷時千祈唔好漏咗佢。']] },
    am: { t: '全班有幾多人', u: 'cap', lab: ['舊年', '今年'], tip: ['先搵總數，再搵嗰一份', 'one in four 係四個有一個，nine out of ten 係十個有九個。後面嘅數係總數，前面嘅先係你要嘅嗰一份。'], s: [
      ['*Nine out of ten* students passed.', '十個學生有九個合格。', ['g10:1', 'g10:5', 'g10:9'], 2, 'out of ten：總共十個。前面嘅九先係合格嘅人。'],
      ['*One in four* dropped out.', '四個有一個中途退學。', ['g20:1', 'g20:5', 'g20:14'], 1, '四個一組，每組走咗一個：二十個走咗五個。'],
      ['*A third of* the class was asleep.', '全班三分之一嘅人瞓着咗。', ['g12:1', 'g12:4', 'g12:8'], 1, 'a third 係三份嘅一份：十二個有四個。'],
      ['*Hardly anyone* raised a hand.', '差唔多冇人舉手。', ['g20:1', 'g20:9', 'g20:17'], 0, 'hardly 係差唔多冇。唔好睇錯做 hard。'],
      ['*Most of* the class had read the book.', '班入面大部分人讀過嗰本書。', ['g20:3', 'g20:8', 'g20:16'], 2, 'most 係大多數：一定超過一半。'],
      ['*Twice as many* people signed up this year.', '今年報名嘅人多咗一倍。', ['b10:5', 'b6:6', 'b5:10'], 2, 'twice as many 係兩倍：舊年五個，今年十個。']] },
    im: { t: '教授真客氣', tip: ['客氣嘅話，往下減一級聽', '老師同上司好少直接講「唔好」。brave、interesting、a good start 聽起嚟好似讚，其實叫你再做。睇佢讚嘅係乜嘢，又避開咗乜嘢。'], s: [
      [['Is my essay all right?', '我篇論文得唔得？'], ['It is a brave first try.', '第一次嘗試，好有勇氣。'], ['唔好，要重寫', '非常好', '佢仲未睇'], 'No. Write it again.', '講 first try，即係仲要有第二次。'],
      [['Did I pass?', '我合唔合格？'], ['Let us talk after the holiday.', '我哋放完假再傾。'], ['多數唔合格', '攞咗滿分', '放假唔使上堂'], 'No, I am afraid not.', '好消息一早就講咗，壞消息先要約時間傾。'],
      [['Can I hand it in on Friday?', '我可唔可以星期五先交？'], ['The deadline was Monday.', '限期係星期一。'], ['唔可以，已經遲喇', '可以，慢慢嚟', '星期一再嚟問'], 'No. It is already late.', '佢冇話唔得，淨係提醒你限期過咗。'],
      [['I only copied one page.', '我只抄咗一頁。'], ['The rules are on page one.', '規矩寫喺第一頁。'], ['一頁都唔可以', '第一頁可以抄', '佢搵唔到規矩'], 'You may not copy at all.', '叫你睇規矩，即係你犯咗規。'],
      [['Will this be in the exam?', '呢個會唔會考？'], ['I would not skip it.', '換咗係我，就唔會跳過。'], ['好可能會考', '一定唔會考', '佢都唔知'], 'Yes, it probably will.', '佢唔可以直接講，唯有勸你唔好跳過。'],
      [['Do you have five minutes?', '你有冇五分鐘？'], ['My bus leaves in four.', '我架巴士四分鐘後開。'], ['而家冇時間', '有四分鐘可以傾', '叫你一齊搭車'], 'No, not now.', '四分鐘後要上車，連行路都唔夠：冇時間。']] }
  });
})(window.ENG_ROUTE);
/* 第 99、100 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.points[n] = m.pc; R.amounts[n] = m.am; R.hints[n] = m.im; };

  /* ═════ 第 99 站 實驗室 ═════ */
  S(99, {
    st: { n: '實驗室', can: '睇得明實驗紀錄、試藥通知同科學新聞；知道兩組人點樣比較，都分得出「證明咗」同「可能」', st: [103], art: 's99',
      more: ['一條短線，由食人魚變成食魚嘅人', 'B 組好喇幾多人？', '科學家講嘢好小心，聽得出佢有幾肯定'] },
    tr: { n: '睇反應，估性質', idea: '講性質嘅字，隔籬多數有一個細實驗：遇到火、水、手，佢會點？見到反應，就知道佢係易燃、有毒，定係易碎。',
      ex: ['The glass is *transparent*. I can read a letter through it.', '隔住玻璃都睇到封信：透明嘅。', 'read a letter through it'],
      l: [
        { n: '啲嘢嘅反應', s: [
          ['Keep it away from fire. It is highly *flammable*.', '唔好俾佢埋近火，佢非常易燃。', ['易燃嘅', '平嘅', '新鮮嘅'], 'away from fire', 'flame 係火焰：一點就着。'],
          ['These berries are *toxic*. One is enough to kill a dog.', '呢啲莓果有毒，一粒就夠毒死一隻狗。', ['有毒嘅', '香甜嘅', '少見嘅'], 'kill a dog', '食一粒就會死：有毒。'],
          ['Sugar is *soluble*. Stir it into hot tea and it is gone.', '糖可以溶解。放落熱茶度攪一攪，就唔見咗。', ['可溶解嘅', '堅硬嘅', '單獨嘅'], 'it is gone', '放落水就睇唔到：溶咗。'],
          ['This paper is very *absorbent*. It drank the whole cup of tea.', '呢種紙好吸水，吸晒成杯茶。', ['吸水嘅', '防水嘅', '透明嘅'], 'drank the whole cup', '紙將茶「飲」咗：吸入去。'],
          ['Old film is *brittle*: bend it, and it breaks.', '舊膠片好脆：一拗就斷。', ['脆嘅', '柔軟嘅', '苦嘅'], 'bend it, and it breaks', '唔可以拗，一拗就斷。'],
          ['The rubber is *elastic*. Pull it, and it jumps back.', '橡膠有彈性，拉一拉，佢就彈返去。', ['有彈性嘅', '帶電嘅', '黏手嘅'], 'jumps back', '拉長咗，自己會變返原狀。']] },
        { n: '人同動物嘅反應', s: [
          ['The disease is *contagious*: one child has it on Monday, ten by Friday.', '呢種病會傳染：星期一一個細路有，星期五就有十個。', ['會傳染嘅', '會自己好嘅', '好少見嘅'], 'ten by Friday', '由一個人去到十個人：會傳開。'],
          ['She has had it once, so now she is *immune*.', '佢得過一次，所以而家有免疫力。', ['有免疫力嘅', '病嘅', '驚嘅'], 'had it once', '得過一次就唔怕再嚟：免疫。'],
          ['The pill makes you *drowsy*, so do not drive.', '呢種藥會令人昏昏欲瞓，所以唔好揸車。', ['想瞓嘅', '口渴嘅', '快樂嘅'], 'do not drive', '唔可以揸車：因為會眼瞓。'],
          ['He is *allergic* to eggs. One cake, and his face is red.', '佢對雞蛋敏感，食一件蛋糕，塊面就紅晒。', ['敏感嘅', '鍾意嘅', '負責嘅'], 'his face is red', '食咗就有反應：敏感。'],
          ['The snake looks frightening, but it is *harmless*. Children hold it.', '嗰條蛇個樣好嚇人，但無害，細路都攞住佢玩。', ['無害嘅', '有毒嘅', '飢餓嘅'], 'Children hold it', 'harm 係傷害，-less 係冇。'],
          ['His skin is *sensitive*. Even soap hurts it.', '佢皮膚好敏感，連肥皂都會整痛。', ['敏感嘅', '乾淨嘅', '堅硬嘅'], 'Even soap hurts it', 'sense 係感覺：少少就有反應。']] }] },
    tx: [
      { k: 'labnb', t: '實驗紀錄簿', from: 'Lab book · Mina Sato', head: 'Can beans grow on tea?', days: ['Day 1', 'Day 6', 'Day 9', 'Day 10'], b: `
S Tray A|V gets|O water.|S Tray B|V gets|O cold tea.=A 盤淋水，B 盤淋凍茶。
S Everything else|V is|C the same:|- the light, the soil, the number of beans.=其他一切都一樣：光、泥土、豆嘅數目。

S Both trays|V have|O small green *shoots*.=兩個盤都長出綠色細芽。
- Tray A:|- nine out of ten.|- Tray B:|- six out of ten.=A 盤：十粒有九粒。B 盤：十粒有六粒。
M *So far*,|S water|V is winning.|S I|V have drunk|O the rest of the tea.=到目前為止，水領先。淨返啲茶我飲咗。

M Last night|S the cleaner|V moved|O Tray B|A to a dark shelf.=尋晚清潔工將 B 盤搬咗去好暗嘅架上面。
S The trays|V are not|C the same any more.|S The test|V is|C *useless*.=兩個盤已經唔一樣，呢個測試冇用喇。

V Start|A again|M from Day 1.=由第一日重新開始。
V Put|O a note|A on the tray:|V DO NOT MOVE.|V DO NOT DRINK.=喺盤上貼張紙：唔好移動，唔好飲用。`,
        w: [['shoots', 8, ['細芽', '開槍', '鞋'], 'small green', '又綠又細，由粒豆度生出嚟：細芽。同片場嘅 shoot 唔同。'], ['So far', 23, ['到目前為止', '太遠咗', '所以'], 'is winning', '實驗未完，淨係講到今日嘅情況。'], ['useless', 2, ['冇用嘅', '好成功嘅', '好危險嘅'], 'not the same any more|Start again', 'use 係用處，-less 係冇：要由頭再嚟。']],
        q: [['兩個盤有乜嘢唔同？', '一個用水，一個用茶', '一個有光，一個冇', '豆嘅數目', 0], ['個測試點解冇用喇？', 'B 盤俾人搬去好暗嘅地方', '啲茶飲晒', '啲豆死晒', 6], ['佢貼紙叫人唔好做乜嘢？', '移動同飲用', '開燈', '淋水', 8]] },
      { k: 'talk', t: '藥，定係糖？', av: 'man', pic: 'plus question', vo: 'mf', b: `
A>- So|S this pill|V will stop|O my headaches?=咁，呢粒藥會醫好我個頭痛？
B>- Maybe.|- Or maybe|S it|V 's|C sugar.=可能啦。都可能係糖。
A>- Sugar?!=糖？！
B>S Half of you|V get|O the drug.|S The other half|V get|O a *placebo*.=你哋一半人攞到藥，另一半攞到安慰劑。
A>C Which one|V is|S this?=呢粒係邊種呀？
B>S I|V don't know.=我唔知。
A>S You|V 're|C the nurse!=你係護士㗎嘛！
B>S That|V 's|C the point.|M If I knew,|S my face|V would tell|O you.=呢個就係重點。如果我知，你睇我個樣就知。
A>- Wow.|S My head|V feels|C better|M already.=嘩，我個頭已經好啲喇。
B>S You|V haven't *swallowed*|O it|M yet.=你仲未吞喎。
A>- Oh.=噢。
B>- Don't worry.|S I|V 'll write|O that|A down.|S It|V 's|C good *data*.=唔使擔心，我會寫低，呢啲係好好嘅數據。`,
        w: [['placebo', 5, ['安慰劑', '最強嘅藥', '止血貼'], 'maybe it\'s sugar|The other half', '唔係藥，淨係個樣似：前面講可能係糖。'], ['swallowed', 22, ['吞下', '俾錢', '寫低'], 'feels better already', '粒藥仲喺手，個頭已經好咗：好笑喺呢度。'], ['data', 26, ['數據', '日期', '甜品'], 'write that down', '做研究嘅人寫低嘅嘢：數據。']],
        q: [['護士點解唔知嗰粒係乜嘢藥？', '費事個樣露餡', '佢係新嚟嘅', '樽唔見咗', 7], ['佢幾時覺得好啲？', '仲未食藥', '食藥之後', '第二日', 9], ['護士寫低咗乜嘢？', '佢未食藥就覺得好喇', '佢嘅電話', '藥嘅價錢', 11]] },
      { k: 'mail', t: '睡眠研究嘅通知', from: 'Northside Sleep Lab', sub: 'Your place in our study', pic: 'bed flask', b: `
- Dear Mr Owens,=Owens 先生：
- Thank you|- for offering your nights to science.=多謝你將夜晚獻俾科學。
S You|V will sleep|A in our lab|M for five nights.|S We|V will pay|O you|O $400.=你會喺實驗室瞓五晚，我哋會俾你 400 元。
S We|V will put|O twelve small wires|A on your head.=我哋會喺你頭上貼十二條細電線。
S They|V do not hurt,|- but|S you|V will look|C like a robot.=唔會痛，但你會成個機械人咁。
S The pill|V may have|O *side effects*:|- a dry mouth, a headache or strange dreams.=藥丸可能有副作用：口乾、頭痛或者怪夢。
S You|V may *withdraw*|M at any time.|S Just tell us|- and|V go|A home.=你可以隨時退出。話聲我哋知，就可以返屋企。
S Your name|V will not *appear*|A in the report.|S You|V will be|C "Sleeper 9".=你嘅名字唔會出現喺報告入面，你會係「瞓客九號」。
V Read|O the form|- and|V sign|O it|M only if you are happy with everything.=請細讀表格，滿意晒先好簽名。
- Dr Hanne Vik=Hanne Vik 醫生`,
        w: [['side effects', 13, ['副作用', '隔籬嘅房', '好結果'], 'a dry mouth, a headache', '冒號後面全係唔舒服嘅感覺：藥嘅副作用。'], ['withdraw', 8, ['退出', '提款', '畫畫'], 'go home', '話聲佢哋知就可以返屋企：唔再參加。'], ['appear', 22, ['出現', '道歉', '消失'], 'in the report|Sleeper 9', '報告只寫「瞓客九號」：你嘅名字唔喺入面。']],
        q: [['佢要瞓幾多晚？', '五晚', '九晚', '十二晚', 2], ['中途唔想做，可以嗎？', '隨時可以退出', '唔可以', '要賠 400 元', 6], ['報告入面會點樣叫佢？', '瞓客九號', 'Owens 先生', '機械人', 7]] },
      { k: 'news', t: '世上最慢嘅實驗', head: 'The Slowest Experiment in the World', pic: 'pitchd', b: `
M In 1927,|S a professor in Australia|V took|O some pitch, a hard black stuff like tar.=1927 年，澳洲一位教授攞咗一啲瀝青，一種好似柏油嘅黑色硬嘢。
S You|V can break|O it|A with a hammer.=你可以用鎚仔敲碎佢。
S He|V put|O it|A in a glass *funnel*,|- opened the bottom|- and|V waited.=佢將佢放入玻璃漏斗，打開底部，跟住等。

S He|V wanted|N to show his students that pitch is not a solid.=佢想俾啲學生知道，瀝青唔係固體。
S It|V *flows*,|- like honey,|- but very, very slowly.=佢會流動，好似蜜糖，不過非常非常慢。
S One drop|V falls|M about every ten years.=大約每十年先落一滴。

S Professor John Mainstone|V *looked after*|O the experiment|M for half a century.=John Mainstone 教授睇住呢個實驗半個世紀。
M In 1988,|S he|V went out|- for a drink|M for five minutes.|S The drop|V fell.=1988 年，佢出去飲杯嘢，淨係行開五分鐘，嗰滴就跌咗落嚟。
M In 2000,|S a camera|V was watching.|S The camera|V failed,|- and|S the drop|V fell.=2000 年有鏡頭影住。個鏡頭壞咗，嗰滴又跌咗落嚟。
S He|V died|M in 2013.|S He|V never saw|O one fall.=佢喺 2013 年過身，從來冇親眼見過一滴跌落嚟。

S The next drop|V came|A down|M a few months later.|M This time,|S the cameras|V worked.=幾個月後，下一滴嚟咗。今次，個鏡頭冇壞。`,
        w: [['funnel', 72, ['漏斗', '隧道', '火車'], 'opened the bottom', '上闊下窄，打開底部俾啲嘢滴落嚟。'], ['flows', 28, ['流動', '發光', '飛走'], 'like honey|very slowly', '好似蜜糖咁慢慢行：流動。'], ['looked after', 7, ['照顧', '搵', '唔記得'], 'for half a century', '守咗五十年：睇住佢。']],
        q: [['教授想證明乜嘢？', '瀝青會流動', '瀝青最硬', '玻璃會破', 3], ['1988 年發生咗乜嘢事？', '佢行開五分鐘就錯過咗', '鏡頭壞咗', '漏斗打破咗', 7], ['Mainstone 教授見過幾多滴跌落嚟？', '一滴都冇', '五滴', '九滴', 9]] },
      { k: 'feat', t: '過關：飲咗個實驗嘅醫生', from: 'TRUE SCIENCE', head: 'The Doctor Who Drank His Experiment', sub: 'Nobody believed him, so he picked up a glass.', by: 'Ines Calder', pic: 'marshg', pull: 'There was one patient left: himself.', b: `
M For most of the twentieth century,|S doctors|V were|C sure about stomach ulcers.=二十世紀大部分時間，醫生對胃潰瘍都好肯定。
S An ulcer|V is|C a sore inside the body that does not heal.=潰瘍係身體入面一個好唔到嘅傷口。
S The cause,|S they said,|V was|C worry, acid and bad food.=佢哋話，原因係憂慮、胃酸同亂食嘢。

A In Perth, Australia,|S two doctors|V had|O another idea.=喺澳洲珀斯，兩位醫生有第二個諗法。
S Robin Warren|V had found|O tiny *bacteria*|A in the stomachs of sick people.=Robin Warren 喺病人嘅胃入面搵到好細好細嘅細菌。
S Barry Marshall|V thought|N that these were the real cause.|S Few people|V listened.=Barry Marshall 覺得佢哋先至係真正原因。冇幾個人肯聽。

S He|V could not give|O the bacteria|- to a healthy patient.|S That|V would be|C wrong.=佢唔可以將細菌俾健康嘅病人，咁樣唔啱。
S There|V was|C one patient left:|- himself.=淨返一個病人：佢自己。
M In 1984,|S a doctor|V checked|O his stomach.|S It|V was|C healthy.=1984 年，有醫生檢查佢嘅胃，好健康。
M Then|S he|V drank|O a glass full of bacteria.=跟住，佢飲咗滿滿一杯細菌。

M After a few days,|S he|V felt|C sick|- and|V began to *vomit*.|S His breath|V smelled|C terrible.=幾日後，佢開始唔舒服、嘔，口氣臭到不得了。
S The next check|V found|O the bacteria|A everywhere.=再檢查，周圍都係嗰隻細菌。
S He|V did not get|O an ulcer,|- but|S he|V had shown|O the first step.=佢冇患上潰瘍，但已經證明咗第一步。

M In 2005,|S the two doctors|V won|O the Nobel Prize.=2005 年，兩位醫生得到諾貝爾獎。
M Today,|S a week or two of pills|V *cures*|O most of these ulcers.=今日，食一兩星期藥，就可以治好大部分呢類潰瘍。
V Please do not try|O this|A at home.=請唔好喺屋企試。`,
        w: [['bacteria', 5, ['細菌', '藥丸', '電池'], 'tiny|sick people', '喺病人嘅胃入面，又極之細：細菌。'], ['vomit', 22, ['嘔', '唱歌', '投票'], 'felt sick', '飲咗細菌，覺得唔舒服，跟住就會嘔。'], ['cures', 22, ['治好', '引起', '檢查'], 'a week or two of pills', '食藥之後，個病會點？醫好。']],
        q: [['以前嘅醫生以為潰瘍由乜嘢引起？', '憂慮、胃酸同食物', '細菌', '天氣', 2], ['佢點解要自己飲？', '唔可以攞病人嚟試', '佢口渴', '老細叫佢飲', 6], ['今日點樣醫呢種潰瘍？', '食一兩星期藥', '唔好憂慮', '飲牛奶', 14]] }
    ],
    wd: [
      { n: '做實驗', w: ['scientific|C|科學嘅|There is no scientific reason to be afraid.|冇科學理由要驚。', 'clinical|C|臨床嘅|The drug is in clinical tests.|嗰隻藥做緊臨床測試。', 'experimental|C|實驗性嘅|It is an experimental soup. Try it.|呢個係實驗性質嘅湯，試吓啦。', 'observation|S|觀察|Good science starts with observation.|好嘅科學由觀察開始。', 'comparison|O|比較|In comparison, my flat is tiny.|比較之下，我嘅住所好細。', 'exposure|S|接觸；暴露|Too much exposure to sun is bad.|曬太多太陽唔好。', 'ratio|O|比例|The ratio is two cups of rice to three of water.|比例係兩杯米、三杯水。', 'reduction|O|減少|We saw a reduction in pain.|我哋見到痛楚減少咗。'] },
      { n: '身體同病', w: ['genetic|C|遺傳嘅；基因嘅|Big ears are genetic in my family.|我屋企嘅大耳仔係遺傳嘅。', 'bacteria|S|細菌|Not all bacteria are bad.|唔係所有細菌都壞。', 'immune|C|有免疫力嘅|Nobody is immune to a good song.|冇人抵擋得住一首好歌。', 'syndrome|O|綜合症|The doctor named the syndrome after himself.|醫生用自己嘅名字幫嗰種綜合症改名。', 'disorder|O|失調；混亂|She has a sleep disorder.|佢有睡眠失調。', 'prevention|S|預防|Prevention is cheaper than a cure.|預防比治療平。', 'survival|S|生存|Survival depends on clean water.|生唔生存到，要睇有冇乾淨水。', 'biological|C|生物嘅；親生嘅|It is a biological clock.|嗰個係生理時鐘。'] },
      { n: '係乜嘢', w: ['substance|S|物質|A strange substance came out of the tap.|水龍頭流出奇怪嘅物質。', 'compound|S|化合物|Water is a simple compound.|水係簡單嘅化合物。', 'fluid|O|液體|Drink plenty of fluid.|多飲流質。', 'toxic|C|有毒嘅|The smoke is toxic.|啲煙有毒。', 'mechanism|S|機制；機件|Nobody understands the mechanism.|冇人明佢點樣運作。', 'isolated|C|孤立嘅；隔離嘅|It was an isolated case.|嗰單只係個別事件。', 'combined|C|合起嚟嘅|The combined weight is ten kilos.|合共重十公斤。', 'spectrum|O|光譜；範圍|A rainbow shows the whole spectrum.|彩虹展示咗成個光譜。'] },
      { n: '報告入面嘅字', w: ['occur|V|發生|Mistakes occur when people are tired.|人攰咗就會出錯。', 'obtain|V|攞到|You must obtain permission first.|你要攞到批准先。', 'extensive|C|廣泛嘅；大量嘅|The fire did extensive damage.|嗰場火整爛咗好多嘢。', 'substantial|C|相當大嘅|That is a substantial breakfast.|嗰份早餐真豐富。', 'apparent|C|明顯嘅；表面嘅|He left for no apparent reason.|佢冇乜明顯原因就走咗。', 'subsequent|C|之後嘅|Subsequent tests found nothing.|之後嘅測試乜嘢都搵唔到。', 'acceptable|C|可以接受嘅|Is it acceptable to eat in the lab?|喺實驗室食嘢得唔得㗎？', 'awareness|O|認識；意識|The poster raises awareness of the disease.|海報令更多人認識呢種病。'] }
    ],
    pc: { t: '一點之差', tip: ['短線將兩個字綁喺一齊', '短線（連字號）前後嘅字，要一口氣讀，合埋做一個意思。冇短線，就要分開讀。藥樽上嘅小數點更加要睇清楚：睇漏一點，份量就差十倍。'], s: [
      ['We saw a man*-*eating fish.', '我哋見到一條食人魚。', ['魚會食人', '有個男人食緊魚', '人同魚一齊食飯'], 'We saw a man eating fish.', '我哋見到一個男人食緊魚。', '短線將 man-eating 綁喺一齊：會食人嘅。'],
      ['They ate ten*-*day*-*old eggs.', '佢哋食咗啲擺咗十日嘅蛋。', ['啲蛋擺咗十日', '有十隻蛋', '啲蛋得一日'], 'They ate ten day-old eggs.', '佢哋食咗十隻得一日大嘅蛋。', 'ten-day-old 綁喺一齊：十日大。'],
      ['Stop*!* Heating the glass is dangerous.', '停手！將玻璃加熱好危險。', ['加熱呢件事好危險', '玻璃本身好危險', '繼續加熱就安全'], 'Stop heating! The glass is dangerous.', '停止加熱！塊玻璃好危險。', '感歎號放喺邊度，句子就喺邊度切開。'],
      ['After eating*,* the mice slept.', '食完之後，啲老鼠就瞓咗。', ['老鼠食飽就瞓', '有人食咗老鼠', '老鼠瞓醒先食'], 'After eating the mice, the cat slept.', '隻貓食咗啲老鼠，就瞓咗覺。', '逗號擋住咗：老鼠係食嘅嗰個，唔係俾人食嗰個。'],
      ['Give him 1*.*5 grams.', '俾佢 1.5 克。', ['一克半', '十五克', '一至五克'], 'Give him 15 grams.', '俾佢 15 克。', '小數點睇漏咗，份量就大十倍。'],
      ['Please re*-*cover the tray.', '請重新蓋好嗰個盤。', ['再蓋一次', '搵返個盤', '等個盤康復'], 'Please recover the tray.', '請搵返個盤。', 're-cover 有短線：再 cover 一次。']] },
    am: { t: 'A 組同 B 組', u: 'tube', lab: ['A 組', 'B 組'], tip: ['先睇同邊個比', '講「兩倍」「一半」，一定有兩樣嘢比緊。先睇主角係 group A 定係 group B，再睇佢係多咗定係少咗。'], s: [
      ['Group B slept *twice as long*.', 'B 組瞓多一倍時間。', ['b8:4', 'b6:6', 'b4:8'], 2, '主角係 B 組，twice 係兩倍：A 四個鐘，B 八個鐘。'],
      ['*Half as many* people in group B fell ill.', 'B 組病嘅人，得 A 組一半。', ['b8:4', 'b6:6', 'b4:8'], 0, 'half as many 係一半咁多：A 八個，B 四個。'],
      ['The two groups were *roughly equal*.', '兩組差唔多。', ['b9:3', 'b7:7', 'b2:10'], 1, 'equal 係相等，roughly 係大約。'],
      ['The drug helped *eight people in ten*.', '嗰隻藥幫到十個人入面嘅八個。', ['g10:2', 'g10:5', 'g10:8'], 2, 'in ten 係每十個，eight 先係有效嘅人。'],
      ['*Fewer than one in ten* felt sick.', '唔夠十分一人覺得唔舒服。', ['g20:1', 'g20:6', 'g20:12'], 0, 'fewer than 係少過：二十個唔夠兩個。'],
      ['*A small majority* got better.', '好轉嘅人，比一半多少少。', ['g20:4', 'g20:11', 'g20:19'], 1, 'majority 係過半數，small 係只多咗少少。']] },
    im: { t: '科學家好小心', tip: ['留意佢冇講嗰句', '你問有冇效，科學家答「啲老鼠仲生勾勾」。佢冇呃你，只係唔肯講多句。科學家越小心，你越要問：咁，即係未證明到？'], s: [
      [['Does the new drug work?', '新藥有冇效？'], ['The mice are still alive.', '啲老鼠仲生勾勾。'], ['淨係知道冇毒死佢哋', '非常有效', '老鼠病咗'], 'We only know that it is safe.', '問有冇效，佢淨係答冇死：未知有冇效。'],
      [['So coffee is good for us?', '咁咖啡對我哋有益㗎喇？'], ['A coffee company paid for the study.', '研究由咖啡公司出錢。'], ['唔好太相信', '咖啡免費', '每日要飲十杯'], 'Do not trust it too much.', '邊個出錢，邊個就想要嗰個答案。'],
      [['Is my idea right?', '我個諗法啱唔啱？'], ['It needs more work.', '仲要多做研究。'], ['仲未證明到', '完全正確', '你工作太少'], 'It is not proved yet.', '話仲要多做，即係而家唔夠證據。'],
      [['Did the old machine pass the test?', '部舊機合唔合格？'], ['We bought a new one.', '我哋買咗一部新嘅。'], ['唔合格', '合格', '測試取消咗'], 'No, it failed.', '合格就唔使買新嘅。'],
      [['Is the lab safe?', '實驗室安唔安全？'], ['I never take off my gloves.', '我從來唔除手套。'], ['唔係好安全', '非常安全', '嗰度好凍'], 'Not really.', '手套係擋嘢嘅，從來唔除：有嘢要擋。'],
      [['Are the results ready?', '結果出咗未？'], ['The printer is on fire.', '部打印機着咗火。'], ['仲未有', '已經印好', '啲結果好熱門'], 'No, not yet.', '打印機着火，乜嘢都印唔到。']] }
  });

  /* ═════ 第 100 站 工廠 ═════ */
  S(100, {
    st: { n: '工廠', can: '睇得明檢查單、出貨電郵同機器告示；知道一件貨點樣造、點樣包、點樣運到你屋企', st: [104], art: 's100',
      more: ['標籤上一條短線，貨就差好遠', '「最多五十公斤」係幾多？', '佢話「部機壞咗」，即係趕唔切'] },
    tr: { n: '入去同出嚟', idea: '講工序嘅動詞，睇「入去」同「出嚟」：入去係兩塊，出嚟係一塊，中間就係連埋。入去係污糟嘅，出嚟係乾淨嘅，中間就係洗。',
      ex: ['The arm *welds* two steel plates into one.', '入去兩塊鋼板，出嚟一塊：將佢哋焊埋。', 'two steel plates into one'],
      l: [
        { n: '整一件嘢', s: [
          ['Workers *assemble* the chair from nine parts.', '工人將九件零件砌成一張櫈。', ['砌成', '拆開', '出售'], 'from nine parts', '入去九件，出嚟一張櫈。'],
          ['The machine *grinds* the beans into powder.', '機器將豆磨成粉。', ['磨碎', '煮熟', '種植'], 'into powder', '入去係豆，出嚟係粉。'],
          ['We *melt* the plastic, then pour it like soup.', '我哋將塑膠熔掉，再好似湯咁倒出嚟。', ['熔化', '凍收埋', '剪開'], 'pour it like soup', '硬嘅塑膠，變到倒得出：要加熱。'],
          ['She *polishes* each spoon until she can see her face.', '佢將每隻匙羹擦到照到自己。', ['抹亮', '屈曲', '數'], 'see her face', '匙羹出嚟好似鏡：擦到發光。'],
          ['The blade *trims* the paper to the right size.', '刀片將紙修剪到合適嘅大細。', ['修剪', '印刷', '加長'], 'to the right size', '紙太大，剪走少少邊。'],
          ['He *drills* four holes in the wood for the screws.', '佢喺木板鑽四個孔放螺絲。', ['鑽', '搽', '填滿'], 'four holes', '入去係平嘅木，出嚟有孔。']] },
        { n: '裝好運走', s: [
          ['The lid is *sealed*, so no air can get in.', '個蓋封好喇，空氣入唔到。', ['封好', '打開', '畫上'], 'no air can get in', '連空氣都入唔到：封到密晒。'],
          ['Boxes are *stacked* ten high against the wall.', '啲箱挨住牆疊起，疊咗十層。', ['疊起', '燒掉', '分開'], 'ten high', '一個疊一個。'],
          ['Each egg is *wrapped* in soft paper so it does not break.', '每隻蛋都用軟紙包好，費事打爛。', ['包好', '煮熟', '洗淨'], 'in soft paper', '出面有一層紙。片場嘅 wrap 係收工，呢度係包。'],
          ['The truck was *loaded* in an hour. It is full now.', '貨車一個鐘就裝滿咗。', ['裝貨', '整返', '卸貨'], 'It is full now', '之前係吉嘅，之後滿晒：將啲貨擺上去。'],
          ['Your order was *dispatched* on Monday and is now at sea.', '你嘅貨星期一已經寄出，而家喺海上面。', ['寄出', '取消', '收到'], 'now at sea', '已經喺路上：由個倉送咗出去。'],
          ['The faulty cups were *recalled*. Shops sent back every one.', '有毛病嘅杯要回收，啲舖頭全部退返。', ['回收', '記得', '減價'], 'sent back every one', '賣咗出去，再叫返嚟。']] }] },
    tx: [
      { k: 'qcard', t: '出廠檢查單', from: 'LINE 3 · RICE COOKERS', head: 'Final Check', no: 'Unit 40817', cells: [['Lid closes', 1], ['Light turns on', 1], ['Cord is whole', 1], ['Right label', 0], ['No marks', 0]], mark: 'REJECTED', b: `
V Check|O every cooker|M before packing.|V *Tick*|O the box,|- or|V put|O a cross.=包裝之前，每個飯煲都要檢查。合格打剔，唔合格打交叉。
S One cross|V is|C enough.|V Do not pack|O it.=一個交叉就夠：唔好包裝。

- Fault 1:|S the label|V says|O "hair dryer".|S This|V is|C a rice cooker.=毛病一：標籤寫「風筒」，但呢個係電飯煲。
- Fault 2:|S there|V is|C a long *scratch*|A on the lid.|S It|V looks|C like a cat.=毛病二：蓋上有一條長刮痕，睇落好似貓。
V Send|O it|- back to Station 6.|S It|V needs|O a new lid and an honest label.=送返第六站。佢要一個新蓋，同埋一張老實嘅標籤。

M If you see the same *fault* three times in one hour,|V pull|O the yellow cord.=如果一個鐘內見到同一個毛病三次，就拉黃色繩。
S The line|V will stop.|S Nobody|V will be|C angry.=條生產線會停低，冇人會嬲。
S A bad cooker|V costs|O us|O ten dollars.|S An angry customer|V costs|O us|O ten customers.=一個壞飯煲，令我哋蝕十蚊；一個嬲爆嘅客，令我哋冇咗十個客。`,
        w: [['Tick', 15, ['打剔', '個鐘嘅聲', '買票'], 'or put a cross', '跟打交叉相反：合格就打一個剔。'], ['scratch', 8, ['刮痕', '火柴', '故事'], 'on the lid', '蓋上長長嘅一條，唔應該有：刮花咗。'], ['fault', 8, ['毛病', '錯喺你', '秋天'], 'three times in one hour', '喺工廠講 fault，係件貨有問題，唔係鬧人。']],
        q: [['呢個飯煲有幾多個毛病？', '兩個', '一個', '三個', 3], ['幾時要拉黃色繩？', '同一毛病一個鐘見到三次', '午飯時間', '每個飯煲之後', 5], ['拉咗繩會點？', '生產線停低，冇人嬲', '扣人工', '燈會熄滅', 6]] },
      { k: 'talk', t: '係邊個拉咗條繩？', av: 'boss', pic: 'gearbox question', vo: 'fm', b: `
A>- Who|V pulled|O the cord?=邊個拉咗嗰條繩？
B>- Me.|S There|V was|C a problem.=我。有嘢唔妥。
A>- Good.|- What kind?=好。乜嘢唔妥呀？
B>S A frog.|A In box 212.=一隻青蛙，喺 212 號箱入面。
A>V Is|S a frog|C on the packing list?=張裝箱單上面有冇青蛙？
B>- No.|S I|V checked.=冇，我睇過喇。
A>- Then|S you|V did|O the right thing.|- How long|V did|S we|V stop?=咁你做得啱。我哋停咗幾耐？
B>- Eleven minutes.|S The frog|V was|C faster than me.=十一分鐘。青蛙跑得比我快。
A>S We|V 're|C 200 boxes *behind*.=我哋落後咗二百箱。
B>V Am|S I|V *fired*?=我係咪俾人炒咗？
A>- No!|M Last year|S a customer in Norway|V found|O one.|S We|V lost|O the *contract*.=唔係！舊年挪威有個客發現一隻，我哋連份合約都冇埋。
B>- So|C where|V do|S I|V put|O him?=咁我放佢去邊？
A>- Outside.|- Not in Shipping.=出面。唔好放佢去出貨部。`,
        w: [['behind', 8, ['落後', '喺背後', '多咗'], 'Eleven minutes|200 boxes', '停咗十一分鐘，少做二百箱：追唔上進度。'], ['fired', 8, ['俾解僱', '着火', '升職'], 'Who pulled the cord', '停咗生產線，佢驚冇咗份工。'], ['contract', 22, ['合約', '聯絡', '青蛙'], 'a customer in Norway|We lost', '個客嬲，唔再買貨：份合約冇咗。']],
        q: [['佢點解拉繩？', '箱入面有青蛙', '佢想休息', '機器着火', 3], ['上司覺得佢做得點樣？', '做得對', '太慢', '要炒咗佢', 6], ['舊年發生咗乜嘢事？', '客人發現青蛙，合約冇咗', '青蛙逃去挪威', '生產線停咗一年', 10]] },
      { k: 'mail', t: '啲水煲去咗邊？', from: 'Ana Prado, Bell & Moss Homeware', sub: 'Order 5521: where are our kettles?', pic: 'pack umbrella', b: `
- Hello,=你好：
S We|V ordered|O 400 kettles|M on 2 May.=我哋 5 月 2 日訂咗四百個水煲。
S You|V *promised*|O delivery|M within three weeks.|S It|V is|C now week six.=你哋應承過三個星期內送到，而家已經係第六個星期。
M This morning,|S a truck|V finally arrived.|S We|V opened|O the boxes|- and|V found|O 400 umbrellas.=今朝貨車終於嚟咗。我哋打開箱，見到四百把遮。
S They|V are|C very nice umbrellas.|S They|V do not *boil*|O water.=係好靚嘅遮，但佢哋唔識煲水。
V Please tell|O us|N when the kettles will come and who will collect the umbrellas.=請話俾我哋知，水煲幾時嚟，邊個嚟攞走啲遮。
M If we do not hear from you by Friday,|S we|V want|O our *deposit*|- back.=如果星期五前冇你哋嘅消息，我哋要攞返訂金。
- Yours,=此致
- Ana Prado=Ana Prado
- PS|S It|V started|N to rain at noon.|S We|V have sold|O twelve.=又及：中午開始落雨，我哋賣咗十二把。`,
        w: [['promised', 23, ['應承', '唔記得', '俾錢'], 'within three weeks', '佢哋話過三星期內一定送到。'], ['boil', 32, ['煮沸', '擋住', '結冰'], 'They are very nice umbrellas|kettles', '水煲會做、遮唔會做嘅事：煲滾水。'], ['deposit', 22, ['訂金', '倉庫', '單'], 'back', '貨唔到，就想攞返之前俾咗嗰筆錢。']],
        q: [['佢訂咗乜嘢？', '四百個水煲', '四百把遮', '十二個箱', 1], ['佢星期五前要攞到乜嘢？', '一個回覆', '更多遮', '新貨車', 6], ['嗰批遮點呀？', '落雨，賣出咗一啲', '全部退返', '全部壞咗', 9]] },
      { k: 'news', t: '令紙袋企起身嘅女人', head: 'The Woman Who Made the Bag Stand Up', pic: 'paperbag', b: `
M In the 1860s,|S most paper bags|V were|C like big envelopes.|S They|V could not stand|A up.=1860 年代，大部分紙袋好似大信封，企唔起身。
S Margaret Knight|V worked|A in a paper bag factory in Massachusetts.=Margaret Knight 喺麻省一間紙袋廠工作。
S She|V built|O a machine that could cut, fold and *glue* a bag with a flat bottom.=佢造咗一部機器，可以剪好、摺好、黏好張紙，做出平底嘅袋。

M While a workshop was making her machine in iron,|S a man called Charles Annan|V came|N to look.=一間工場用鐵幫佢整緊部機，一個叫 Charles Annan 嘅男人嚟睇過。
S He|V copied|O it.|- Then|S he|V asked|- for a *patent* in his own name.=佢抄低咗，跟住用自己嘅名字申請專利。

S Knight|V went|A to law.=Knight 告上法庭。
S She|V brought|O years of drawings,|- and|S the workers who had helped her|V told|O their story.=佢帶嚟多年嘅圖紙，幫過佢嘅工人都嚟作證。
S She|V won.|S The patent|V was|C hers|M in 1871.=佢贏咗，1871 年專利歸佢。

M Today,|S the bag from your baker|V stands|A on the table|M *by itself*.=今日，麪包舖俾你嘅袋，自己就喺枱上面企得好好。
S It|V can hold|O your bread|- because|S she|V kept|O her drawings.=佢裝到你啲麪包，因為佢留住咗嗰啲圖紙。`,
        w: [['glue', 35, ['黏合', '撕開', '染色'], 'cut, fold and', '剪、摺，最後一步係乜嘢？黏起嚟。'], ['patent', 5, ['專利', '病人', '耐性'], 'in his own name|copied', '抄咗人哋嘅機器，再話係自己發明：想攞專利。'], ['by itself', 7, ['唔使人扶', '喺隔籬', '好孤單'], 'stands on the table', '以前嘅袋企唔起身，而家自己企得到。']],
        q: [['以前嘅紙袋有乜嘢問題？', '企唔起身', '太貴', '太重', 0], ['Annan 做咗乜嘢？', '抄佢部機去申請專利', '幫佢整機', '幫佢作證', 4], ['佢點解會贏？', '有圖紙，有工人作證', '佢認識法官', '佢自己認錯', 6]] },
      { k: 'feat', t: '過關：令世界變細嘅箱', from: 'HOW THINGS MOVE', head: 'The Box That Shrank the World', sub: 'It has no engine and no beauty. It is probably on your street.', by: 'Karim Boateng', pic: 'boxship', pull: 'Do not move the things. Move the box.', b: `
M Before 1956,|S loading a ship|V was|C slow, heavy work.=1956 年之前，裝船係又慢又重嘅工作。
S Teams of men|V carried|O sacks, barrels and boxes|A *on board*,|M one by one.=一隊隊工人將布袋、木桶同箱，一件一件搬上船。
S A ship|V could spend|O as many days in port as at sea.=一艘船停喺港口嘅日子，可以同航海一樣多。

S Malcom McLean|V owned|O a truck company.=Malcom McLean 有一間貨車公司。
S His drivers|V sat|A beside the ships|M all day,|- waiting.=佢嘅司機成日坐喺船邊等。
S He|V had|O a simple thought:|V do not move|O the things.|V Move|O the whole box.=佢有一個簡單嘅諗法：唔好搬嘢，搬成個箱。

M On 26 April 1956,|S an old oil ship, the Ideal X,|V left|O Newark, near New York.=1956 年 4 月 26 日，一艘舊油輪 Ideal X 由紐約附近嘅紐瓦克出發。
A On its *deck*|V stood|S fifty-eight metal boxes, each as big as a truck.=甲板上放咗五十八個鐵箱，每個都好似架貨車咁大。
S They|V had been loaded|M in less than eight hours.=唔使八個鐘就裝好晒。
S The old way|V cost|O almost six dollars a ton.|S The new way|V cost|O sixteen cents.=舊方法每噸差唔多要六美元，新方法只要十六美分。

M Later,|S the world|V agreed|- on standard sizes.=後來，全世界同意用統一嘅尺寸。
S Any box|V could now fit|O any ship, any train, any truck.=從此任何箱都放得落任何船、火車同貨車。
S Sending things|V became|C so cheap|N that distance hardly *mattered*.=運貨變得好平，遠近已經唔太緊要。
S Your shirt, your phone and your rice cooker|V have probably crossed|O the sea|A in one.=你嘅恤衫、電話同電飯煲，好可能都坐過呢種箱過海。`,
        w: [['on board', 7, ['上船', '喺木板上', '好悶'], 'carried|a ship', '將貨由岸上搬去船上。'], ['deck', 8, ['甲板', '書桌', '碼頭'], 'an old oil ship|stood fifty-eight metal boxes', '船上面嗰層平地，放得下五十八個鐵箱。'], ['mattered', 22, ['緊要', '變長', '完咗'], 'so cheap', '運費平到，遠定近都冇分別。']],
        q: [['以前裝船點解慢？', '要逐件搬', '船太細', '工人罷工', 1], ['McLean 嘅諗法係乜嘢？', '搬成個箱，唔使逐件搬', '用更大嘅船', '多請工人', 5], ['每噸貨嘅費用點樣變咗？', '由差唔多六元跌到十六分', '升咗一倍', '冇變', 9]] }
    ],
    wd: [
      { n: '工廠入面', w: ['manufacturing|S|製造業|Manufacturing moved to the north.|製造業搬咗去北方。', 'assembly|S|裝配；集會|Assembly takes six minutes.|裝配要六分鐘。', 'circuit|S|電路|The circuit is broken.|條電路斷咗。', 'electrical|C|電嘅|It was an electrical fault.|嗰個係電力故障。', 'mechanical|C|機械嘅|He loves mechanical toys.|佢鍾意機械玩具。', 'operator|S|操作員；接線員|The operator sleeps in the day.|嗰個操作員日頭瞓覺。', 'inspection|S|檢查|The inspection is at nine.|九點有檢查。', 'inventory|O|存貨；清單|We count the inventory twice a year.|我哋一年點存貨兩次。'] },
      { n: '運出去賣', w: ['distribution|S|分配；分發|Distribution starts at midnight.|午夜開始分發。', 'package|S|包裹；包裝|The package was bigger than the gift.|個包裝大過份禮物。', 'transmission|S|傳送；變速箱|The car needs a new transmission.|架車要換變速箱。', 'export|V|出口|We export more tea than we drink.|我哋出口嘅茶，比自己飲嘅多。', 'retail|C|零售嘅|The retail price is higher.|零售價高少少。', 'bulk|O|大量|It is cheaper to buy in bulk.|大量購買比較平。', 'consumption|S|消耗量|Our coffee consumption is a problem.|我哋飲咖啡嘅份量成咗問題。', 'commerce|O|商業|This town was built on commerce.|呢個鎮靠做生意起家。'] },
      { n: '入去同出嚟', w: ['produce|V|生產；製造|They produce nine cars an hour.|佢哋每個鐘生產九部車。', 'expansion|S|擴張|The expansion cost two million.|擴充用咗二百萬。', 'conversion|S|轉換|The conversion to electric took a year.|改用電力用咗一年。', 'transition|S|過渡|The transition was quiet.|過渡期好平靜。', 'preparation|S|準備|Good preparation saves time.|準備得好，可以省時間。', 'removal|S|移除；搬走|Snow removal starts at four.|四點開始剷雪。', 'formation|S|形成|The formation of ice is slow.|結冰嘅過程好慢。', 'efficiency|S|效率|Efficiency is not the same as speed.|效率同速度係兩回事。'] },
      { n: '機器嘅樣', w: ['permanent|C|永久嘅|Is this a permanent job?|呢個係長工嗎？', 'interior|O|內部|The interior smells of new plastic.|入面有陣新塑膠嘅味。', 'external|C|外部嘅|It is for external use only.|只供外用。', 'practical|C|實用嘅|She gave me a practical gift: tape.|佢送我一份實用嘅禮物：膠紙。', 'functional|C|可以運作嘅；實用嘅|The lift is not fully functional.|部𨋢未完全正常。', 'equipped|C|有裝備嘅|The kitchen is fully equipped.|廚房設備齊全。', 'dual|C|雙重嘅|It has a dual use.|佢有兩個用途。', 'monitor|V|監察；顯示器|Cameras monitor the door.|有鏡頭影住嗰道門。'] }
    ],
    pc: { t: '告示同標籤', tip: ['標籤字少，啲標點就更加重要', '工廠嘅告示得幾個字，冇動詞，都冇 the。要靠一條短線、一個冒號，分得出係叫你做嘢，定係講緊一件嘢。'], s: [
      ['Where is the small*-*parts box?', '裝細零件嘅箱喺邊？', ['個箱用嚟裝細零件', '箱好細', '啲零件唔見咗'], 'Where is the small parts box?', '嗰個細細嘅零件箱喺邊？', '短線將 small-parts 綁喺一齊：細嘅係零件，唔係個箱。'],
      ['Caution*:* workers above.', '小心：上面有工人。', ['上面有人做緊嘢，要小心', '去警告上面嘅工人', '工人都好小心'], 'Caution workers above.', '警告上面嘅工人。', '冒號後面係原因；冇冒號，就變成叫你去警告人。'],
      ['Don\'t*!* Stop*!*', '唔好！停手！', ['叫你即刻停手', '叫你繼續', '叫你唔好出聲'], 'Don\'t stop!', '唔好停！', '兩個感歎號係兩句話；合成一句，意思就相反。'],
      ['We make glass*,* doors*,* and locks.', '我哋造玻璃、門同鎖。', ['三種嘢', '玻璃門同鎖', '只造門'], 'We make glass doors and locks.', '我哋造玻璃門同鎖。', '逗號將 glass 同 doors 分開：係兩樣貨。'],
      ['Boxes 10*-*20 are missing.', '第 10 至 20 號箱唔見咗。', ['由 10 號到 20 號都唔見咗', '淨係兩個箱唔見咗', '十個有二十個唔見'], 'Boxes 10 and 20 are missing.', '第 10 號同第 20 號箱唔見咗。', '數字中間嘅短線，讀做「至」。'],
      ['Clean*,* empty bottles only.', '只收乾淨嘅空樽。', ['樽要又乾淨又空', '叫你去洗樽', '只要空樽，污糟都可以'], 'Clean empty bottles only.', '只洗空樽。', '有逗號，clean 係形容詞；冇逗號，佢變成動詞「洗」。']] },
    am: { t: '最多同最少', u: 'box', lab: ['舊機', '新機'], tip: ['先搵界線，再睇邊邊', 'up to 50 係五十或者以下，at least 50 係五十或者以上。界線一樣，方向相反。喺尺上諗一諗：着嗰邊係左邊，定係右邊？'], s: [
      ['This shelf holds *up to* 50 kilos.', '呢個架最多承受 50 公斤。', ['r100:0-50', 'r100:50-50', 'r100:50-100'], 0, 'up to 係「去到為止」：由零到五十都可以。'],
      ['Orders must be *at least* 50 boxes.', '每張訂單最少 50 箱。', ['r100:0-50', 'r100:50-50', 'r100:50-100'], 2, 'at least 係最少：五十或者更多。'],
      ['Keep the room *between* 20 *and* 30 degrees.', '室溫要保持喺 20 至 30 度。', ['r50:0-20', 'r50:20-30', 'r50:30-50'], 1, 'between … and …：夾喺兩個數中間。'],
      ['Stack *no more than* five boxes high.', '最多疊五箱高。', ['r10:0-5', 'r10:5-5', 'r10:5-10'], 0, 'no more than 係唔可以多過：五個或者以下。'],
      ['The new machine makes *three times as many*.', '新機嘅產量係三倍。', ['b9:3', 'b6:6', 'b3:9'], 2, 'three times as many 係三倍：舊機三個，新機九個。'],
      ['It takes 30 minutes, *give or take* five.', '要三十分鐘左右，差五分鐘上下。', ['r60:0-25', 'r60:25-35', 'r60:35-60'], 1, 'give or take 係可多可少：二十五至三十五。']] },
    im: { t: '工廠唔講「唔」', tip: ['佢講咗一件事，你要自己計落去', '你問趕唔趕得切，佢話部機壞咗。佢冇答，但你自己計得出：部機壞咗，就做唔到貨，即係趕唔切。'], s: [
      [['Will it be ready by Friday?', '星期五前做唔做得起？'], ['The machine broke this morning.', '部機今朝壞咗。'], ['趕唔切', '一定做得起', '星期五先整機'], 'No, it will be late.', '部機壞咗就造唔到貨：趕唔切。'],
      [['Can you make them cheaper?', '可唔可以平啲？'], ['We only use good steel.', '我哋只用好鋼。'], ['唔減價', '可以減價', '鋼好平'], 'No. The price stays.', '佢話緊啲貨好，即係值呢個價。'],
      [['Did you check every box?', '係咪每箱都檢查咗？'], ['There were four thousand.', '總共有四千箱。'], ['冇全部檢查', '全部檢查咗', '少咗四千箱'], 'No, not every one.', '話數目好大，即係查唔完。'],
      [['Who left the gate open?', '邊個冇閂閘？'], ['I was at lunch.', '我去咗食午飯。'], ['唔係我', '係我', '閘壞咗'], 'It was not me.', '當時唔喺場，所以唔關佢事。'],
      [['Is the boss in a good mood?', '老細心情好唔好？'], ['Wear a helmet.', '戴頂頭盔啦。'], ['心情好差', '心情好好', '佢喺地盤'], 'No. Be careful.', '要戴頭盔先好見佢：佢發緊脾氣。'],
      [['Can we have a longer break?', '可唔可以抖耐啲？'], ['The line starts at one.', '條生產線一點開動。'], ['唔可以', '可以', '一點先休息'], 'No. Be back at one.', '開工時間冇變，即係冇得加長。']] }
  });
})(window.ENG_ROUTE);
/* 第 101、102 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.points[n] = m.pc; R.amounts[n] = m.am; R.hints[n] = m.im; };

  /* ═════ 第 101 站 農場 ═════ */
  S(101, {
    st: { n: '農場', can: '睇得明食物標籤、農場來信同動物新聞；知道一隻蛋、一杯奶由邊度嚟', st: [105], art: 's101',
      more: ['一撇，由一個農夫變成幾個農夫', '一打、半打、幾十隻', '佢話「冇麪包喇」，其實想你做乜'] },
    tr: { n: '動物變動作', idea: '動物嘅名字可以變成動作。諗一諗嗰隻動物平日點樣：隻狼食得好急、鸚鵡只會照住講、鴨仔將頭一低。人做同一件事，就用佢個名。',
      ex: ['He *wolfed* down the pie in ten seconds.', '狼食嘢又快又急：狼吞虎嚥。', 'in ten seconds'],
      l: [
        { n: '食飯同行路', s: [
          ['She *ducked* and the ball flew over her head.', '佢個頭一低，個波就喺頭上飛過。', ['低下頭', '跳起嚟', '接住'], 'over her head', '鴨仔會將個頭伸入水：好快咁低頭。'],
          ['The boys *horsed* around until a lamp broke.', '幾個男仔一直玩玩打打，直到打爛一盞燈。', ['打鬧', '讀書', '排隊'], 'until a lamp broke', '好似馬仔咁亂跑亂跳。'],
          ['We *pigged* out on cake and could not move.', '我哋狂食蛋糕，食到郁唔到。', ['大食', '節食', '分俾人哋'], 'could not move', '好似豬咁食：食得太多。'],
          ['He *hared* off down the road to catch the bus.', '佢沿路飛奔去追巴士。', ['飛奔', '慢慢行', '坐低'], 'to catch the bus', 'hare 係野兔，跑得極快。'],
          ['The path *snakes* up the hill, left and right.', '條小路左彎右彎，一直上山。', ['彎彎曲曲咁行', '筆直咁行', '斷開'], 'left and right', '蛇行路唔會走直線。'],
          ['She *squirrels* away a little money every week.', '佢每個星期都靜靜雞儲少少錢。', ['收埋咗', '花光', '借嚟'], 'every week', '松鼠會將啲果仁一粒粒收埋。']] },
        { n: '對人哋做嘅事', s: [
          ['Reporters *hounded* the singer day and night.', '記者日夜追住嗰位歌手唔放。', ['緊追唔放', '保護', '讚賞'], 'day and night', 'hound 係獵犬：一直跟住獵物。'],
          ['He only *parrots* what his boss says.', '佢淨係識照住老細嘅話講。', ['照住講', '反對', '寫低'], 'what his boss says', '鸚鵡識講話，但唔明白意思。'],
          ['My son *badgered* me for a phone until I said yes.', '個仔一直纏住我要電話，直到我應承。', ['不停咁纏住', '感謝', '呃'], 'until I said yes', 'badger 係獾，咬住就唔放口。'],
          ['She *ferreted* out the truth after a month of questions.', '佢問咗一個月，終於搵到真相出嚟。', ['翻搵出嚟', '隱瞞', '唔記得'], 'a month of questions', 'ferret 係雪貂，會鑽入洞入面搵兔仔。'],
          ['What is *bugging* you? You have not smiled all day.', '乜嘢令你心煩呀？你成日冇笑過。', ['令人心煩', '逗人開心', '照顧'], 'have not smiled all day', '細蟲喺耳邊飛嚟飛去：煩人。'],
          ['He is *fishing* for compliments: "Is my singing really that bad?"', '佢想人讚佢：「我係咪真係唱得咁差？」', ['引人講出嚟', '唔好', '計算'], 'Is my singing really that bad?', '拋個魚餌，等你上釣講句「唔差」。']] }] },
    tx: [
      { k: 'eggbx', t: '雞蛋盒入面嘅話', from: 'HOLLOW LANE FARM', head: 'Twelve Good Eggs', on: 'Best before 14 April', band: 'FREE RANGE', b: `
S These eggs|V come|- from hens that walk about outside.=呢啲蛋，嚟自喺出面走嚟走去嘅雞。
S They|V eat|O grass, seeds|- and,|M once,|O my sandwich.=佢哋食草、種子，仲有一次食咗我嘅三明治。

S Two eggs|V may look|C different.=有兩隻蛋個樣可能唔同。
S One|V is|C blue.|S That|V is|C not paint.|S That|V is|C Gloria.=一隻係藍色。嗰啲唔係油漆，係 Gloria 生嘅。

V Keep|O them|C cool.|V Eat|O them|M before the date on the *lid*.=放喺涼嘅地方，喺蓋上嘅日期之前食。
- Not sure if an egg is *fresh*?|V Put|O it|A in water.|S A good egg|V *sinks*.=唔肯定蛋係咪新鮮？放入水入面，好嘅蛋會沉底。

S Our hens|V stop laying|M in the dark weeks of winter.=冬天日頭短嗰幾個星期，我哋啲雞唔會生蛋。
S We|V do not turn|O the lights|A on|N to make them work.=我哋唔會開住燈逼佢哋開工。
S Everyone|V needs|O a holiday.=個個都要放假。`,
        w: [['lid', 81, ['蓋', '底部', '單'], 'the date on', '日期印喺個盒邊度？打開嗰陣掀起嗰塊。'], ['fresh', 99, ['新鮮', '免費', '結冰'], 'A good egg', '放落水試吓，好嘅會沉：試佢夠唔夠新鮮。'], ['sinks', 1, ['沉下去', '浮起嚟', '變藍'], 'Put it in water', 'sink 係沉：同片場嗰條鯊魚一樣，去到水底。']],
        q: [['藍色嘅蛋係乜嘢一回事？', 'Gloria 生嘅蛋就係藍色', '搽咗油漆', '已經壞喇', 3], ['點樣知隻蛋新唔新鮮？', '放落水睇佢沉唔沉', '聞一聞', '搖一搖', 5], ['冬天點解少咗蛋？', '俾啲雞抖吓，唔開燈逼佢哋', '啲雞去咗旅行', '雞病咗', 7]] },
      { k: 'talk', t: '啲羊又過嚟喇', av: 'granny', pic: 'dog door', vo: 'gf', b: `
A>- Good morning, Bert.|S Your sheep|V are|A in my garden|M again.=早晨，Bert。你啲羊又走咗入我花園。
B>- Are they?|- How many?=係咩？有幾多隻呀？
A>- All of them.=全部。
B>- Ah.|S That|V 's|C the *gate*.|S It|V doesn't shut|D properly.=呀，係道閘，閂唔實。
A>S You|V said|O that|M in March.=你三月已經係咁講。
B>S I|V 've been|C busy.=我一直好唔得閒吖嘛。
A>S They|V 've eaten|O my roses.=佢哋食咗我啲玫瑰。
B>- Which ones?=邊啲玫瑰呀？
A>- The *prize* ones.|- The ones for the show.=得獎嗰啲，預備參展㗎。
B>- Oh dear.|V Would|S you|V like|O some wool?=弊。你要唔要啲羊毛？
A>S I|V 'd like|O a *fence*, Bert.=我想要一道圍欄，Bert。
B>- Right.|- A fence.|- And maybe|O some eggs?=好，圍欄。咁要唔要啲蛋？
A>- ... How many?=……有幾多？`,
        w: [['gate', 22, ['閘門', '羊欄嘅草', '狗'], 'doesn\'t shut', '閂唔實，啲羊先行得出嚟：一道閘。'], ['prize', 5, ['得獎嘅', '平嘅', '紅色嘅'], 'for the show', '攞去參展嘅花，係最好嘅嗰啲。同 price 差一個字母。'], ['fence', 32, ['圍欄', '羊冷衫', '道歉'], 'sheep are in my garden', '佢要一樣嘢，令啲羊過唔到嚟。']],
        q: [['啲羊點解過到去？', '道閘閂唔實', '有人放佢哋', '佢哋會跳', 3], ['啲羊食咗乜嘢？', '準備參展嘅玫瑰', '蛋', '三明治', 8], ['最後一句「有幾多？」係乜嘢意思？', '佢肯講數喇', '佢好嬲', '佢數緊羊', 12]] },
      { k: 'mail', t: '嚟農場住一星期之前', from: 'Joan and Pete, Lower Barn', sub: 'Before you come to help', pic: 'boots sun', b: `
- Dear Kai,=Kai：
S We|V are|C glad|N you want to spend a week with us.=你肯嚟住一星期，我哋好開心。
S You|V wrote|N that you love animals and peace and quiet.=你封信話，你鍾意動物，都鍾意清靜。
S We|V have|O the first.=第一樣我哋有。
S The day|V begins|M at five.|S The *rooster*|V will wake|O you|M at four,|- to be sure.=一日由五點開始。公雞四點就會叫醒你，費事你唔起身。
V Bring|O old clothes and boots.|S White shoes|V will not stay|C white.=帶舊衫同靴子。白鞋唔會一直咁白。
S You|V will feed|O the pigs, collect the eggs and help with the hay.=你要餵豬、收雞蛋、幫手搬乾草。
V Never stand|A behind the horse.|S She|V is|C kind,|- but|S she|V *kicks*.=千祈唔好企喺匹馬後面。佢好善良，但會踢人。
S There|V is|C no signal|A in the house.|S There|V is|C a little|A on top of the hill, beside the bull.=屋入面冇電話訊號。山頂有少少，就喺隻公牛隔籬。
S Dinner|V is|C at six, and there is always *plenty*.=六點食晚飯，每次都有好多嘢食。
- Joan and Pete=Joan 同 Pete`,
        w: [['rooster', 5, ['公雞', '鬧鐘', '爸爸'], 'will wake you at four', '農場入面，天未亮就叫嘅係乜嘢？'], ['kicks', 93, ['踢', '親吻', '瞓覺'], 'Never stand behind the horse', '唔可以企喺馬後面：會俾佢踢。'], ['plenty', 22, ['好多', '植物', '一片'], 'always', '做完一日農活，晚飯一定食得飽。']],
        q: [['「第一樣我哋有」係乜嘢意思？', '有動物，但唔清靜', '兩樣都有', '乜嘢都冇', 3], ['點解唔好着白鞋？', '會整污糟', '馬會驚', '唔夠暖', 5], ['邊度有電話訊號？', '山頂，公牛隔籬', '屋入面', '豬欄', 8]] },
      { k: 'news', t: '有名字嘅牛，多啲奶', head: 'Call Her Daisy, Get More Milk', pic: 'cowname', b: `
S Two scientists in the north of England|V asked|O 516 dairy farmers|O some simple questions.=英格蘭北部兩位科學家，問咗 516 位奶農一啲簡單嘅問題。
S One of them|V was:|V do|S you|V call|O your cows|- by name?=其中一條係：你會唔會叫啲牛嘅名？

S Almost half|V said|C yes.=差唔多一半人話會。
S Their cows|V gave|O more milk,|- about 258 *litres* more in a year.=佢哋啲牛奶量多啲，一年大約多 258 升。
S That|V is|C almost three cups|M every day.=即係每日多咗差唔多三杯。

- So|V is|S it|C the name?|- Not really.=咁，係咪因為個名？唔係。
S A farmer who knows a cow's name|V also knows|O the cow.=叫得出牛名嘅農夫，都識嗰隻牛。
S He|V speaks|- to her.|S He|V sees|N when something is wrong.=佢會同佢講嘢，睇得出佢有乜嘢唔妥。

S Cows that are afraid of people|V give|O less milk.|S Fear|V *holds it back*.=怕人嘅牛奶量會少，恐懼令啲奶出唔到嚟。
S A calm cow|V is|C a good cow.=隻牛放鬆咗，啲奶就多。

S The study|V *came out*|M in January 2009.=呢項研究喺 2009 年 1 月發表。
S It|V did not ask|O the cows.=佢哋冇問過啲牛嘅意見。`,
        w: [['litres', 97, ['升', '文學', '少少'], 'more milk|258', '數牛奶用嘅單位。美國串 liters。'], ['holds it back', 7, ['擋住', '放出嚟', '抱住'], 'less milk', '驚嘅牛，奶少咗：恐懼擋住咗啲奶。'], ['came out', 7, ['發表', '出門', '開花'], 'The study', '一項研究或者一本書，俾大家睇到。']],
        q: [['幾多農夫會叫啲牛嘅名？', '差唔多一半', '全部', '516 個', 2], ['點解有名字嘅牛多啲奶？', '農夫認識佢、照顧得好', '個名有魔法', '食得多啲', 6], ['乜嘢會令奶少咗？', '牛驚人', '個名太長', '冬天', 8]] },
      { k: 'feat', t: '過關：打唔贏嘅雀', from: 'STRANGE HISTORY', head: 'The Birds That Beat an Army', sub: 'Two machine guns. Ten thousand bullets. One very fast enemy.', by: 'Moira Penhall', pic: 'emuwar', pull: 'They did not even know there was a war.', b: `
M In 1932,|S farmers in Western Australia|V had|O a problem with long legs.=1932 年，西澳嘅農夫有一個長腳嘅難題。
S About twenty thousand emus|V walked|A into their wheat.=大約二萬隻鴯鶓行入咗佢哋嘅麥田。
S An emu|V is|C a bird as tall as a man.|S It|V cannot fly,|- but|S it|V can run|M at fifty kilometres an hour.=鴯鶓係一種同人一樣高嘅雀，唔會飛，但跑得到時速五十公里。

S Many of the farmers|V had been|C soldiers.|S They|V asked|- for machine guns.=好多農夫做過兵。佢哋要求用機槍。
S The army|V sent|O Major Meredith, two men, two guns and ten thousand *bullets*.=軍隊派咗 Meredith 少校、兩個士兵、兩支槍同一萬發子彈。

M On the second of November,|S they|V found|O about fifty birds.=11 月 2 日，佢哋搵到大約五十隻。
S The emus|V split up|A into small groups|- and|V ran.=鴯鶓分成一細羣一細羣，走咗去。
M Two days later,|S about a thousand|V came|A near a dam.|S The gun|V fired|- for a moment|- and|V *jammed*.=兩日後，大約一千隻走近水壩。支機槍響咗一陣，就卡住咗。

M Next|S they|V put|O a gun|A on a truck.=跟住，佢哋將支機槍裝上貨車。
S The truck|V could not catch|O the birds.|S The ride|V was|C so rough|N that nobody could shoot.=貨車追唔到嗰啲雀，條路又震到冇人開到槍。

M In December,|S the soldiers|V went|A home.=十二月，士兵返咗屋企。
S The major|V reported|O 986 dead birds and 9,860 bullets: exactly ten each.=少校報告話：打死 986 隻，用咗 9,860 發子彈，每隻啱啱好十發。
S Nobody|V counted|O the other nineteen thousand.=其餘嗰一萬九千隻，冇人數過。

S The emus|V stayed.|S They|V did not even know|N there was a war.=啲鴯鶓留咗喺度。佢哋根本唔知打過仗。
S They|V had|O one more *advantage*.|S The emu|V stands|A on Australia's coat of arms, next to the kangaroo.=佢哋仲有一個優勢：澳洲嘅國徽上，袋鼠隔籬就企住一隻鴯鶓。`,
        w: [['bullets', 5, ['子彈', '頭盔', '貨車'], 'two guns', '帶咗槍，仲要帶一萬發乜嘢？'], ['jammed', 22, ['卡住咗', '搽果醬', '打中咗'], 'fired for a moment', '響咗一陣，就唔再響：機件卡住。'], ['advantage', 22, ['優勢', '冒險', '年紀'], 'one more', '佢哋跑得快，又喺國徽上：對佢哋有利嘅事。']],
        q: [['農夫點解要求用機槍？', '鴯鶓行入麥田', '要打仗', '想練習射擊', 1], ['將支槍裝上貨車，結果點？', '追唔到，又開唔到槍', '大勝', '架貨車沉咗', 9], ['篇文用乜嘢語氣寫？', '帶少少取笑', '非常悲傷', '教人用槍', 13]] }
    ],
    wd: [
      { n: '田同倉', w: ['agricultural|C|農業嘅|It is an agricultural country.|嗰度係個農業國家。', 'organic|C|有機嘅|Organic carrots are not always pretty.|有機紅蘿蔔唔一定好睇。', 'grain|O|穀物；一粒|The mice ate half the grain.|啲老鼠食咗一半穀物。', 'acre|O|英畝|He bought an acre of mud.|佢買咗一英畝爛泥地。', 'fertile|C|肥沃嘅|The land by the river is fertile.|河邊嘅土地好肥沃。', 'orchard|A|果園|We ate lunch in the orchard.|我哋喺果園食午飯。', 'hay|O|乾草|The hay must be kept dry.|乾草要保持乾爽。', 'barn|A|穀倉|A family of owls lives in the barn.|穀倉入面住咗一家貓頭鷹。'] },
      { n: '一羣一羣', w: ['cattle|S|牛（總稱）|The cattle came home by themselves.|啲牛自己行返屋企。', 'deer|S|鹿|A deer looked in at the window.|有隻鹿望入隻窗度。', 'herd|S|牛羣；獸羣|The herd follows the oldest cow.|牛羣跟住最老嗰隻牛。', 'flock|S|羊羣；雀羣|A flock of birds covered the roof.|一羣雀冚滿咗個屋頂。', 'lamb|S|細羊|The lamb thinks she is a dog.|嗰隻羊仔以為自己係狗。', 'livestock|S|牲口|All livestock must wear a number.|所有牲口都要戴編號。', 'pasture|A|牧場；草地|The horses are out in the pasture.|啲馬喺出面草地。', 'wool|O|羊毛|This jumper is pure wool.|呢件冷衫係純羊毛嘅。'] },
      { n: '多唔多，常唔常', w: ['seasonal|C|季節性嘅|It is seasonal work, only in autumn.|嗰份係季節工，淨係秋天做。', 'frequent|C|頻繁嘅|Take frequent breaks.|要成日休息。', 'casual|C|隨意嘅；臨時嘅|It is a casual dinner. Wear anything.|係餐隨意嘅晚飯，着乜嘢都可以。', 'moderate|C|適中嘅|A moderate wind is good for drying hay.|風力適中，最適合曬乾草。', 'abundant|C|豐富嘅|Fish were abundant here once.|呢度以前有好多魚。', 'distinct|C|明顯唔同嘅|Each cheese has a distinct smell.|每種芝士都有獨特嘅氣味。', 'ideal|C|理想嘅|This is an ideal place to do nothing.|呢度最適合乜嘢都唔做。', 'diverse|C|各式各樣嘅|The menu is diverse: ten kinds of potato.|餐牌好豐富：十款薯仔。'] },
      { n: '睇風景', w: ['beneath|A|喺…下面|The dog sleeps beneath the tractor.|嗰隻狗瞓喺拖拉機下面。', 'creek|A|細溪|The children swim in the creek.|啲細路喺小溪度游水。', 'meadow|A|草原|Wild flowers fill the meadow.|草原上開滿野花。', 'tropical|C|熱帶嘅|She grows tropical fruit in a glass house.|佢喺玻璃屋入面種熱帶水果。', 'selection|O|選擇；精揀|We have a selection of local cheese.|我哋有精揀嘅本地芝士。', 'diversity|S|多樣性|Diversity keeps the soil healthy.|種得多樣，啲泥先健康。', 'naturally|D|自然咁；梗係|The colour comes naturally.|嗰種顏色係天然嘅。', 'sake|O|為咗…嘅緣故|He moved here for the sake of his lungs.|佢為咗自己嘅肺搬嚟呢度。'] }
    ],
    pc: { t: '細細一撇', tip: ['一撇有兩個用處', '一撇（撇號）有時講「邊個嘅」，有時代替冇寫出嚟嘅字母：it\'s 係 it is。先試讀做 is，讀得通就係佢；唔通，就係「邊個嘅」。'], s: [
      ['A clever dog knows it*\'*s master.', '聰明嘅狗知道自己先係主人。', ['隻狗覺得自己係主人', '隻狗認得主人', '個主人好聰明'], 'A clever dog knows its master.', '聰明嘅狗認得自己嘅主人。', 'it\'s 係 it is：佢就係主人。its 先係「佢嘅」。'],
      ['My neighbour*\'*s cows ate the corn.', '我鄰居啲牛食咗粟米。', ['一個鄰居嘅牛', '幾個鄰居嘅牛', '鄰居食咗粟米'], 'My neighbours\' cows ate the corn.', '我幾個鄰居啲牛食咗粟米。', '一撇喺 s 前面：一個人嘅。喺 s 後面：幾個人嘅。'],
      ['The horse*\'*s outside.', '匹馬喺出面。', ['馬喺出面', '出面有好多馬', '匹馬嘅出面'], 'The horses outside.', '出面嗰啲馬。', '呢度嘅 \'s 係 is：一匹馬，喺出面。'],
      ['We*\'*ll feed the pigs.', '我哋會去餵豬。', ['我哋會餵', '好啦，你去餵', '我哋啲豬食飽咗'], 'Well, feed the pigs.', '好啦，去餵豬啦。', 'we\'ll 係 we will。冇一撇，well 係「好啦」。'],
      ['Slow*:* children crossing.', '慢駛：有細路過馬路。', ['叫司機開慢啲', '細路行得慢', '細路開慢車'], 'Slow children crossing.', '行得慢嘅細路過緊馬路。', '冒號將 slow 分開：係對司機講嘅。'],
      ['No dogs*,* please.', '唔該唔好帶狗。', ['叫你唔好帶狗嚟', '冇狗討人鍾意', '俾我一隻狗吖'], 'No dogs please.', '冇一隻狗討人鍾意。', '有逗號，please 係「請」；冇，佢就變成動詞「討好」。']] },
    am: { t: '雞蛋有幾隻', u: 'egg', tip: ['一打係十二', '買蛋、買麪包，英文愛用「打」：a dozen 係十二，half a dozen 係六。後面有 s 又冇數字，dozens of，就係幾十、好多。'], s: [
      ['She sold *a dozen* eggs.', '佢賣咗一打蛋。', ['g24:2', 'g24:12', 'g24:22'], 1, 'a dozen 係十二。'],
      ['*A couple of* eggs were broken.', '有兩隻蛋打爛咗。', ['g12:2', 'g12:6', 'g12:11'], 0, 'a couple 係兩個左右。唔一定係夫婦。'],
      ['I need *half a dozen* for the cake.', '整蛋糕要半打。', ['g12:3', 'g12:6', 'g12:12'], 1, '十二嘅一半：六隻。'],
      ['*Not a single* egg was blue.', '冇一隻蛋係藍色。', ['g12:0', 'g12:1', 'g12:12'], 0, 'single 係一個，但前面有 not：連一個都冇。'],
      ['*Every other* egg was brown.', '每隔一隻，就有一隻係啡色。', ['g12:1', 'e12:6', 'g12:12'], 1, 'every other 係隔一個：啡、白、啡、白。'],
      ['There were *dozens of* eggs under the hay.', '乾草下面有幾十隻蛋。', ['g40:3', 'g40:12', 'g40:36'], 2, 'dozens 有 s：好幾打，幾十隻。']] },
    im: { t: '其實想你幫手', tip: ['講一件事，想你做一件事', '人唔好意思開口，就講一件事實出嚟：「冇麪包喇。」「我隻杯吉咗。」問自己：我可以做乜，搞掂呢件事？嗰樣就係佢想你做嘅。'], s: [
      [['I am making tea.', '我沖緊茶。'], ['My cup is empty.', '我隻杯吉咗。'], ['我都想要杯', '我唔飲茶', '隻杯洗好喇'], 'Please make me some too.', '你沖緊茶，佢話隻杯吉咗：想你順手斟杯俾佢。'],
      [['I am going to the village.', '我去村度一轉。'], ['We have no bread.', '我哋冇麪包喇。'], ['買麪包返嚟', '我唔餓', '村度冇麪包'], 'Please buy some bread.', '你要出門，佢提起麪包：叫你買。'],
      [['What a lovely morning!', '朝早天氣真好！'], ['The cows are waiting to be milked.', '啲牛仲等緊擠奶。'], ['快啲嚟幫手', '啲牛都鍾意好天', '今日唔使擠奶'], 'Come and help me.', '你欣賞緊天氣，佢提你仲有嘢做。'],
      [['I am free on Saturday.', '我星期六得閒。'], ['My roof is leaking.', '我個屋頂漏水。'], ['星期六嚟幫我整', '星期六會落雨', '我星期六唔得閒'], 'Can you come and fix it?', '你話得閒，佢話有麻煩：想你嚟幫手。'],
      [['This box is not heavy.', '呢個箱唔重。'], ['There are three more in the truck.', '架車上面仲有三個。'], ['其餘嗰啲都想你搬', '嗰三個好輕', '箱唔見咗'], 'Please carry those too.', '你話唔重，佢就話你知仲有：想你一齊搬。'],
      [['Shall I close the gate?', '使唔使閂閘？'], ['The pigs are very fast.', '啲豬走得好快。'], ['要，快啲閂', '唔使閂', '啲豬比緊賽'], 'Yes, and be quick.', '啲豬走得快，唔閂閘就走晒。']] }
  });

  /* ═════ 第 102 站 國會 ═════ */
  S(102, {
    st: { n: '國會', can: '睇得明一條法案、投票結果同議員嘅回信；分得出邊個支持、邊個反對、邊個避開緊問題', st: [106], art: 's102',
      more: ['兩個逗號，令所有議員都遲到', '贏兩票，定係得兩票', '佢答咗好多，但冇答你'] },
    tr: { n: '綠燈字同紅燈字', idea: '講一條法案過不過，動詞得兩邊：綠燈（approve、back、pass）同紅燈（reject、block、scrap）。遇到唔識嘅，睇後面發生乜嘢：開始做咗，定係停咗？',
      ex: ['The town *scrapped* the plan and kept the park.', '公園保住咗，個計劃點？取消咗：紅燈。', 'kept the park'],
      l: [
        { n: '綠燈：通過、支持', s: [
          ['The members *approved* the plan, and work began the next day.', '議員批准咗個計劃，第二日就開工。', ['批准', '否決', '延遲'], 'work began the next day', '第二日就開工：綠燈。'],
          ['She *backed* the bill and asked her friends to vote for it.', '佢支持嗰條法案，仲叫朋友投贊成票。', ['支持', '退返', '反對'], 'vote for it', 'back 係背：企喺你背後撐你。'],
          ['The court *upheld* the law, so nothing changes.', '法院維持嗰條法例，所以乜都冇變。', ['維持', '推翻', '重寫'], 'nothing changes', 'up＋held：托住佢，唔俾佢跌。'],
          ['Three more states *adopted* the rule this year.', '今年再有三個州採用呢條規則。', ['採用', '領養', '取消'], 'Three more', '唔係領養細路：將條規則攞嚟自己用。'],
          ['The paper *endorsed* him: "Vote for Bell," it said.', '嗰份報紙公開支持佢，寫住：「請投 Bell 一票。」', ['公開支持', '控告', '訪問'], 'Vote for Bell', '叫人投佢：公開講支持。'],
          ['Both sides *ratified* the deal, and the war was over.', '雙方正式批准協議，場戰爭完咗。', ['正式批准', '撕毀', '忽略'], 'the war was over', '簽咗仲要正式確認，先算數。']] },
        { n: '紅燈：唔准、取消', s: [
          ['The president *vetoed* the bill, so it did not become law.', '總統否決咗法案，所以佢做唔成法律。', ['否決', '簽署', '朗讀'], 'did not become law', '一個人話唔得，就停咗：紅燈。'],
          ['Angry farmers *blocked* the new road for a year.', '嬲爆嘅農夫阻止嗰條新路，拖咗一年。', ['阻止', '修築', '使用'], 'Angry', 'block 係一大塊嘢擋喺路中間。'],
          ['They *repealed* the old hat law. You may now wear what you like.', '佢哋廢除咗舊嘅帽法，而家你鍾意戴乜都得。', ['廢除', '重複', '加強'], 'may now wear what you like', '由唔准變成准：舊法律冇咗。'],
          ['The judge *overturned* the decision and set him free.', '法官推翻嗰個決定，放佢走。', ['推翻', '同意', '翻譯'], 'set him free', 'over＋turn：將佢反過嚟。'],
          ['The offer was *rejected*: not one hand went up.', '嗰個提議俾人否決咗：冇一個人舉手。', ['拒絕', '接受', '修改'], 'not one hand went up', '冇人舉手：紅燈。'],
          ['The vote was *postponed* until May because of the storm.', '因為風暴，投票延到五月。', ['延期', '取消', '提早'], 'until May', '唔係取消，係推後：黃燈。']] }] },
    tx: [
      { k: 'billx', t: '俾店員坐低嘅法案', from: 'CITY OF BRACKEN', head: 'The Shop Chairs Bill', no: 'Bill 27', heads: ['1  Name', '2  Chairs', '3  Money', '4  Start'], cut: [4], add: [5], b: `
S This law|V will be called|C the Shop Chairs Act.=呢條法律叫做《店員座椅法》。

S Every shop|V *shall* give|O each worker|O a chair.=每間舖頭都一定要俾每個員工一張櫈。
S A worker|V may sit|D whenever there is no customer to serve.=冇客人要招呼嗰陣，員工可以坐低。
S "Chair"|V means|O a seat with a back.|S A box|V is not|C a chair.=「椅」係指有靠背嘅座位。個箱唔算椅。
S A worker who sits for too long|V may lose|O the chair.=坐得太耐嘅員工，可能會冇咗張櫈。
S A manager|V may not remove|O the chair|- as a *punishment*.=經理唔可以攞走張櫈當作懲罰。

S A shop that breaks this law|V must pay|O a fine|- of $200 a day.=違反呢條法律嘅舖頭，每日要罰二百蚊。
S The money|V will go|- to a fund for tired feet.=呢筆錢會撥入「攰腳基金」。

S This law|V *takes effect*|M on 1 January.=呢條法律由 1 月 1 日起生效。`,
        w: [['shall', 8, ['一定要', '可能', '貝殼'], 'Every shop', '法律入面嘅 shall 唔係「將會」，係一定要做。'], ['punishment', 22, ['懲罰', '獎品', '整返'], 'may not remove', '攞走張櫈，令人難受：懲罰。'], ['takes effect', 7, ['生效', '攞走', '受傷'], 'on 1 January', '由嗰日開始，條法律算數。']],
        q: [['幾時可以坐？', '冇客人嗰陣', '成日', '淨係午飯時間', 2], ['俾員工坐個箱，得唔得？', '唔得，個箱唔算椅', '可以', '要經理同意', 3], ['刪走嘅係邊一條？', '坐太耐會冇咗張櫈', '每日罰二百蚊', '1 月 1 日生效', 4]] },
      { k: 'talk', t: '新議員第一日', av: 'guard', pic: 'chair question', vo: 'mf', b: `
A>- Excuse me.|C Where|V do|S I|V sit?=請問，我坐邊度呀？
B>- Are you new?|- Row six.|- Next to the man who is *asleep*.=你係新嚟嘅？第六行，喺嗰個瞓着咗嘅人隔籬。
A>- Is he all right?=佢冇事吖嘛？
B>S He|V 's|C fine.|S He|V 's|C very *experienced*.=冇事，佢經驗豐富。
A>- When|V do|S we|V vote?=我哋幾時投票㗎？
B>M When the bell rings.|S You|V have|O eight minutes.=個鐘響嗰陣。你有八分鐘。
A>- To think?=去想？
B>- To run.|S The café|V is|A on the other side.=跑過去。餐廳喺另一邊。
A>- And|C how|V do|S I|V know|O which way to vote?=咁我點知投邊邊好？
B>S Your party|V will tell|O you.|- Or|S your *conscience*.=你個黨會話你知，或者你嘅良心。
A>- And|M if they don't agree?=如果兩邊講法唔同呢？
B>- Then|S it|V 's|C a long eight minutes.=咁呢八分鐘就好長喇。`,
        w: [['asleep', 41, ['瞓着咗', '遲到', '嬲'], 'Is he all right?', '新議員問佢有冇事：郁都唔郁，瞓着咗。'], ['experienced', 22, ['經驗豐富', '身體唔好', '第一次嚟'], "He's fine", '見慣咗，所以瞓得住：做咗好耐。'], ['conscience', 15, ['良心', '科學', '司機'], 'Your party will tell you', '唔係人哋叫你，係你個心知道乜嘢係啱。']],
        q: [['個鐘響之後有幾耐？', '八分鐘', '六分鐘', '一個鐘', 5], ['點解要跑？', '餐廳離得遠', '有火警', '搶座位', 7], ['最後一句係乜嘢意思？', '要自己揀，好難', '投票要好耐', '鐘壞咗', 11]] },
      { k: 'mail', t: '議員嘅回信', from: 'Office of Gordon Pike', sub: 'Re: When will the bus stop get a roof?', pic: 'bus umbrella', b: `
- Dear Mrs Adeyemi,=Adeyemi 太太：
- Thank you|- for your letter about the bus stop.=多謝你來信提到巴士站。
S I|V share|O your feelings about rain.=對於落雨，我同你有同感。
S I|V have always been|C a strong friend of buses.=我一直係巴士嘅好朋友。
S My father|V took|O one|M in 1974.=阿爺喺 1974 年搭過一次。
S This|V is|C an important question,|- and|S it *deserves* a full answer.=呢個係個重要嘅問題，值得詳細答。
S We|V are looking|- at all the *options*.=我哋研究緊所有方案。
S A report|V will be written|M in due course.=適當時候會有一份報告。
S I|V hope|N that this answers your question.=希望咁樣答到你嘅問題。
- Yours,=此致
- Gordon Pike=Gordon Pike
- PS|- Vote Pike on 5 May!|S I|V *enclose*|O a free pen.=又及：5 月 5 日請投 Pike 一票！附上免費原子筆一枝。`,
        w: [['deserves', 22, ['值得', '沙漠', '拒絕'], 'an important question', '問題重要，所以應該有詳細答案。'], ['options', 5, ['選擇', '意見', '眼鏡'], 'looking at all', '有幾個做法可以揀。同 opinion 差幾個字母。'], ['enclose', 5, ['附上', '關閉', '要求'], 'a free pen', '信封入面，除咗封信仲有枝筆。']],
        q: [['佢本來問乜嘢？', '巴士站幾時有上蓋', '巴士票價', '選舉日期', 1], ['封信有冇答佢？', '冇', '有：5 月 5 日', '有：1974 年', 7], ['邊句最有用？', '一句都冇', '阿爺搭過巴士', '研究所有方案', 8]] },
      { k: 'news', t: '議長椅上嘅BB', head: 'Order! The Baby Is Drinking', pic: 'babyspk', b: `
M On 21 August 2019,|S members of New Zealand's parliament|V were arguing|- about the price of petrol.=2019 年 8 月 21 日，紐西蘭國會嘅議員爭論緊油價。
S The man who keeps *order* there|V is called|C the Speaker.=喺嗰度維持秩序嘅人，叫做議長。
M That day,|S he|V had|O a baby|A in his arms.=嗰一日，佢手抱住一個BB。

S The baby|V was|C about six weeks old.=BB大約六星期大。
S His father, Tamati Coffey,|V was|C a member too|- and|V had just come|A back to work.=爸爸 Tamati Coffey 都係議員，啱啱復工。
S The Speaker, Trevor Mallard,|V offered|O to hold him.=議長 Trevor Mallard 主動話可以幫手抱。
S He|V gave|O him|O a bottle of milk,|- and|V went on *running* the debate.=佢一邊餵奶，一邊繼續主持辯論。

M Later|S he|V wrote|A online.|S The big chair|V is usually|C only for the person in charge, he said.=後來佢喺網上寫道，呢張大椅平時淨係俾主持嘅人坐。
M But today|S a VIP|V had joined|O him.=但今日有一位貴賓加入。

M Since 2017,|S parents|V have been|C *freer*|N to bring babies into the room.=2017 年起，父母帶BB入會議廳鬆咗好多。
S The baby|V did not vote.|S He|V finished|O his milk.=BB冇投票。佢飲晒啲奶。`,
        w: [['order', 8, ['秩序', '點菜', '訂單'], 'The man who keeps', '一大羣人嘈緊，有個人要維持乜嘢？'], ['running', 8, ['主持', '跑步', '流動'], 'went on|the debate', '佢坐住，冇跑：run 一個會議係主持。'], ['freer', 14, ['更加自由', '免費', '更加驚'], 'to bring babies', 'free 係自由，-er 係更加：規則鬆咗。']],
        q: [['議長嘅工作係乜嘢？', '維持秩序、主持辯論', '照顧BB', '訂油價', 1], ['「貴賓」係邊個？', '嗰個BB', 'BB嘅爸爸', '一位總統', 8], ['2017 年之後有乜嘢變咗？', '帶BB入去比較容易', 'BB可以投票', '唔准飲奶', 9]] },
      { k: 'feat', t: '過關：媽媽嘅一封信', from: 'ONE DAY IN HISTORY', head: 'The Letter in His Pocket', sub: 'Half a country was waiting for one young man to say one small word.', by: 'Ruth Ansell', pic: 'burnl', pull: 'Be a good boy.', b: `
M In August 1920,|S women in most of America|V still could not vote|- for president.=1920 年 8 月，美國大部分地方嘅女性仍然唔可以投票揀總統。
S A change to the Constitution, the country's highest law,|V needed|O thirty-six states.|S Thirty-five|V had said|C yes.=要修改國家最高嘅法律「憲法」，需要三十六個州同意。三十五個已經話好。
S Everyone|V looked|A at Tennessee.=所有人都望住田納西州。

S Roses|V told|O you|N who was on which side.=睇玫瑰，就知道邊個企喺邊邊。
S Yellow|V meant|C yes.|S Red|V meant|C no.=黃色係贊成，紅色係反對。
S Harry Burn|V was|C twenty-four, the youngest man in the room.|S He|V wore|O a red one.=Harry Burn 二十四歲，係會議廳入面最後生嗰個。佢戴嘅係紅玫瑰。

S He|V also had|O a letter|A in his pocket.=佢口袋入面仲有一封信。
S It|V was|C from his mother, Febb.|S It|V had come|M that morning.=係媽媽 Febb 寫嘅，當日朝早先到。
A Among the family news,|S she|V told|O him|N to vote for *suffrage*, the right to vote.=喺一堆家常話之間，佢叫佢支持投票權。
- "Be a good boy," she wrote.=佢寫道：「做個乖仔。」

S The first count|V was|C forty-eight to forty-eight.|- A *tie*.=第一次點票，四十八對四十八，打成平手。
S They|V counted|M again.|S It|V was still|C a tie.=再點一次，仲係平手。
M Then|S they|V called|O the names|M one last time.|S Harry Burn|V said|O "Aye".=跟住最後一次逐個叫名。Harry Burn 話：「贊成。」

S It|V was|C so quick|N that people were not sure they had heard it.=佢答得太快，大家都唔敢肯定有冇聽錯。
S One small word|V had opened|O the door|- for millions of women.=一個細細嘅字，幫幾百萬女性打開咗道門。

M The next day|S he|V *explained* himself.=第二日，佢解釋咗自己嘅決定。
S A mother's advice,|S he said,|V is always|C safest|- for her boy to follow.=佢話，聽媽媽話，永遠最穩陣。`,
        w: [['suffrage', 5, ['投票權', '受苦', '家務'], 'the right to vote', '逗號後面就係解釋：投票嘅權利。同 suffer 冇關係。'], ['tie', 21, ['平手', '領帶', '大勝'], 'forty-eight to forty-eight', '兩邊一樣多：冇人贏。'], ['explained', 5, ['解釋', '後悔', '道歉'], 'A mother\'s advice', '下一句就係佢嘅理由。']],
        q: [['佢戴紅玫瑰，代表乜嘢？', '反對', '贊成', '未決定', 5], ['佢點解改變主意？', '媽媽寫信叫佢支持', '同事俾錢俾佢', '佢聽錯咗', 8], ['佢嗰票有幾重要？', '令第三十六個州通過', '只係多一票', '揀出總統', 14]] }
    ],
    wd: [
      { n: '喺邊度開會', w: ['congress|S|國會|Congress meets again in January.|國會一月再開會。', 'senate|S|參議院|The senate sat until midnight.|參議院開會到午夜。', 'commission|S|委員會；佣金|A commission will look into it.|會有委員會調查。', 'federation|S|聯邦；聯會|The federation has six members.|聯邦有六個成員。', 'coalition|S|聯盟；聯合政府|The coalition lasted one winter.|聯合政府淨係捱咗一個冬天。', 'treasury|S|財政部；國庫|The treasury is almost empty.|國庫差唔多空喇。', 'commonwealth|S|聯邦；共同體|The commonwealth has its own flag.|聯邦有自己嘅旗。', 'initiative|O|新措施；主動|It was a brave initiative.|嗰個新措施好大膽。'] },
      { n: '邊邊嘅人', w: ['politician|S|從政者；政客|A politician never forgets a baby.|政客從來唔會唔記得錫吓啲BB。', 'republican|S|共和黨人|Her uncle is a republican.|佢叔叔係共和黨人。', 'democratic|C|民主嘅|It was a democratic vote for lunch.|午飯食乜嘢，由大家投票決定。', 'progressive|C|進步嘅；逐步嘅|The town is small but progressive.|嗰個鎮好細，但好進步。', 'presidential|C|總統嘅|The presidential car has thick glass.|總統座駕嘅玻璃好厚。', 'collective|C|集體嘅|It was a collective mistake.|嗰個錯係大家一齊犯嘅。', 'supreme|C|最高嘅|The supreme court has nine judges.|最高法院有九位法官。', 'legitimate|C|正當嘅；合法嘅|That is a legitimate question.|嗰個問題好合理。'] },
      { n: '講道理', w: ['proposal|S|建議；提案|Your proposal is short. I like it.|你嘅建議好短，我鍾意。', 'provision|S|條文；供應|There is a provision for sick days.|有一條講病假嘅條文。', 'controversy|O|爭議|The new logo caused controversy.|新標誌引起爭議。', 'intent|S|意圖|The intent was good.|用意係好嘅。', 'representation|O|代表|We want equal representation.|我哋要有同等嘅代表。', 'corruption|O|貪污|The paper wrote about corruption.|報紙寫咗貪污嘅事。', 'inquiry|S|調查；查詢|The inquiry lasted two years.|調查進行咗兩年。', 'discipline|O|紀律；學科|Voting takes discipline.|投票要有紀律。'] },
      { n: '法律入面嘅字', w: ['constitutional|C|憲法嘅|It is a constitutional right.|嗰個係憲法俾你嘅權利。', 'mandatory|C|強制嘅|Seat belts are mandatory.|一定要扣上安全帶。', 'legislative|C|立法嘅|It has been a slow legislative year.|今年立法進展好慢。', 'administrative|C|行政嘅|She does administrative work.|佢做行政工作。', 'fundamental|C|基本嘅；根本嘅|There is one fundamental problem.|有一個根本嘅問題。', 'considerable|C|相當大嘅|It took a considerable time.|用咗相當長嘅時間。', 'welfare|O|福利|Animal welfare is on the list.|動物福利都喺名單上。', 'implementation|S|實行|Implementation begins in spring.|春天開始實行。'] }
    ],
    pc: { t: '逗號投下嘅一票', tip: ['兩個逗號之間，可以先攞走', '逗號夾住嗰段，係多講一句，攞走都唔影響主句。冇逗號，嗰段就係分緊「邊啲」，攞走意思就變。'], s: [
      ['The members*,* who were late*,* lost their seats.', '嗰啲議員都遲到，失去咗座位。', ['全部議員都遲到', '淨係部分議員遲到', '冇人遲到'], 'The members who were late lost their seats.', '遲到嗰啲議員，失去咗座位。', '有逗號：講嘅係全部。冇逗號：淨係講遲到嗰啲。'],
      ['No*,* taxes are good.', '唔係，稅係好嘢。', ['講嘢嗰個人覺得稅係好事', '冇一種稅係好嘅', '冇稅就好'], 'No taxes are good.', '冇一種稅係好嘅。', '逗號將 No 切開：先唔同意你，再講稅好。'],
      ['Stop the car*,* tax officer!', '停車，稅務官！', ['叫稅務官停車', '叫人取消車稅', '停車要交稅'], 'Stop the car tax, officer!', '取消車稅啦，警官！', '逗號搬一搬，叫緊嘅人同停嘅嘢都變晒。'],
      ['The minister*,* says the paper*,* is lying.', '報紙話，部長講緊大話。', ['部長講大話', '報紙講大話', '部長睇緊報紙'], 'The minister says the paper is lying.', '部長話，報紙講緊大話。', '兩個逗號夾住「報紙話」，攞走佢，淨返部長講緊大話。'],
      ['The meeting is over*.* Lunch is at one.', '個會開完喇。一點食午飯。', ['個會已經開完', '個會一點先開', '邊食邊開會'], 'The meeting is over lunch, at one.', '個會喺一點，邊食午飯邊開。', '句號一停，over 就係「完咗」；冇停，就係「一邊食」。'],
      ['I\'m sorry*.* You can\'t vote.', '對唔住，你唔可以投票。', ['佢唔俾你投票', '佢好同情你', '佢都唔可以投票'], 'I\'m sorry you can\'t vote.', '你唔可以投票，我好難過。', '句號之後係命令；冇句號，係為你難過。']] },
    am: { t: '邊個贏咗，贏幾多', u: 'hand', lab: ['反對', '贊成'], tip: ['by 後面係「差幾多」', 'win by two votes 唔係只得兩票，係多咗兩票。見到 by，就比一比兩條棒，差距先係嗰個數。'], s: [
      ['It passed *by two votes*.', '差兩票咁通過。', ['b10:10', 'b9:11', 'b2:18'], 1, 'by two 係相差兩票：九對十一。'],
      ['The vote ended in *a tie*.', '投票結果係平手。', ['b10:10', 'b9:11', 'b2:18'], 0, 'tie 係平手：兩邊一樣長。'],
      ['She won *by a landslide*.', '佢以壓倒性票數贏咗。', ['b10:10', 'b9:11', 'b2:18'], 2, 'landslide 係山泥傾瀉：一面倒。'],
      ['*Two-thirds of* the members said yes.', '三分之二嘅議員贊成。', ['g12:2', 'g12:6', 'g12:8'], 2, '分成三份，要兩份：十二個有八個。'],
      ['*Not all of* the members agreed.', '唔係所有議員都同意。', ['g20:0', 'g20:15', 'g20:20'], 1, 'not all 係「唔係全部」，唔係「全部唔」。'],
      ['*Fewer than half* the voters came.', '唔夠一半選民嚟投票。', ['g20:7', 'g20:10', 'g20:16'], 0, 'fewer than half：少過一半。']] },
    im: { t: '佢冇答你', tip: ['答咗好多，等於冇答', '政客最識講第二樣嘢。你問加唔加稅，佢話好愛國。先記實你條問題，再問：佢講嘅，有冇一個「係」或者「唔」？'], s: [
      [['Will you raise taxes?', '你會唔會加稅？'], ['I love this country.', '我愛呢個國家。'], ['會加，但唔敢講', '一定唔加', '佢想移民'], 'Yes, but I will not say it.', '唔加稅，一早就大聲講「唔會」喇。'],
      [['Did the plan work?', '個計劃成唔成功？'], ['We learned a great deal.', '我哋學到好多。'], ['失敗咗', '非常成功', '佢去咗上堂'], 'No, it failed.', '成功嘅人會講成績，失敗嘅人先會講學到好多。'],
      [['Are you for the new airport?', '你贊唔贊成起新機場？'], ['There are good people on both sides.', '兩邊都有好人。'], ['唔想表態', '非常贊成', '機場有兩邊'], 'I do not want to say.', '兩邊都讚，即係邊邊都唔肯企。'],
      [['Will you vote for my bill?', '你會唔會投票支持我條法案？'], ['It has a lovely cover.', '封面好靚。'], ['唔會', '會', '佢想買呢本書'], 'No, I will not.', '只讚封面：內容佢唔鍾意。'],
      [['Did you take the money?', '你有冇收錢？'], ['My lawyer will speak tomorrow.', '我個律師聽日會回應。'], ['而家唔敢答', '冇收過', '啲錢俾咗個律師'], 'I cannot say no.', '冇收過，一句「冇」就搞掂，唔使等律師。'],
      [['How long will the speech be?', '演講會有幾長？'], ['Bring a cushion.', '帶個坐墊嚟啦。'], ['非常長', '好短', '坐墊免費'], 'Very long.', '要坐墊，即係要坐好耐。']] }
  });
})(window.ENG_ROUTE);
