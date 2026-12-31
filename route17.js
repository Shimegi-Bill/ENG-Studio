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
    st: { n: '片場', can: '看得懂片場通告、影評和網上留言；知道一套戲怎樣拍出來，也認得美國的串法', st: [101], art: 's97',
      more: ['少了一個逗號，意思差很遠', '戲院坐滿了多少？', '他說「配樂很好」，其實是什麼意思'] },
    tr: { n: '美國串法', idea: '電影和網站多數用美國串法，字只差一兩個字母，讀出來一樣：colour 和 color、centre 和 center、organise 和 organize。先讀出聲，再認回那個字。',
      ex: ['My *favorite* color is gray.', 'favorite 即是 favourite，只是少了一個 u：最喜歡的。', 'color is gray'],
      l: [
        { n: '戲院門口', s: [
          ['The *theater* opens at six. Bring your ticket.', '戲院六點開門，記得帶票。', ['戲院', '茶樓', '理論'], 'Bring your ticket', '英國串 theatre，尾巴 re 變成 er。'],
          ['Meet me in the *center* of the square, by the clock.', '在廣場中央的鐘旁邊等我。', ['中央', '入口', '分店'], 'of the square', '英國串 centre，尾巴 re 變成 er。'],
          ['The whole *neighborhood* came out to watch the film crew.', '整個社區的人都出來看攝製隊。', ['社區', '海灘', '醫院'], 'came out to watch', 'neighbour 是鄰居，美國少了 u。-hood 是那一帶。'],
          ['She *realized* the camera was on and stopped eating.', '她發覺鏡頭開着，就停下不吃了。', ['發覺', '修理', '借走'], 'stopped eating', '英國串 realise，s 變成 z。'],
          ['They *canceled* the show because the star was ill.', '主角病了，所以他們取消了演出。', ['取消', '延長', '慶祝'], 'the star was ill', '英國串 cancelled，美國少了一個 l。'],
          ['He has a great sense of *humor*. Even the police laughed.', '他很有幽默感，連警察也笑了。', ['幽默', '方向', '危險'], 'Even the police laughed', '英國串 humour，美國少了 u。']] },
        { n: '電影裏的對白', s: [
          ['He works for the Department of *Defense*, so he never talks about soldiers.', '他在國防部工作，所以從不談軍隊的事。', ['國防', '教育', '交通'], 'never talks about soldiers', '英國串 defence，c 變成 s。'],
          ['The *labor* union wants better pay for its workers.', '工會想替工人爭取更好的工資。', ['勞工', '律師', '實驗室'], 'better pay for its workers', '英國串 labour，美國少了 u。'],
          ['Good *behavior* got him out of prison a year early.', '他行為良好，提早一年出獄。', ['行為', '天氣', '律師'], 'out of prison', '英國串 behaviour，美國少了 u。'],
          ['It is an *honor* to meet you, Mr. President.', '總統先生，見到你是我的榮幸。', ['榮幸', '誤會', '工作'], 'Mr. President', '英國串 honour，美國少了 u。'],
          ['She *organized* the whole party: food, music, even the chairs.', '整個派對由她籌辦：食物、音樂，連椅子也是。', ['籌辦', '破壞', '忘記'], 'food, music, even the chairs', '英國串 organise，s 變成 z。'],
          ['Your left *tire* looks flat, and it is a long drive.', '你左邊的車胎好像沒有氣，而路程又長。', ['車胎', '疲倦', '領帶'], 'looks flat', '英國串 tyre。這裏不是「累」：它沒有氣。']] }] },
    tx: [
      { k: 'callx', t: '片場通告表', from: 'NIGHT FERRY', head: 'Call Sheet', no: 'Day 12 of 30', rows: [['05:30', 'Make-up', 'Rita, dead man'], ['06:15', 'Scene 14', 'Rita, dead man'], ['13:00', 'Lunch', 'everyone'], ['14:00', 'Scene 3', 'Rita, dog, rain']], b: `
S Everyone|V meets|A at Gate 4|M at 05:30.|V Be|C on time.|S The sun|V will not wait.=所有人五點半在四號閘集合。要準時，太陽不會等人。
M Today|S we|V *shoot*|O two scenes.|S Scene 14|V comes|M first, because it needs the sunrise.=今天拍兩場。先拍第十四場，因為那一場要拍日出。

S Scene 3|V needs|O rain.|S The sky|V will be|C blue,|- so|S we|V are bringing|O our own.=第三場要下雨。天會是藍的，所以我們自己帶雨來。
V Wear|O a coat.|S The *rain machine*|V does not know|N who is an actor and who is not.=請穿雨衣。造雨機不知道誰是演員，誰不是。

V Do not feed|O the dog.|S He|V is|C an actor,|- and|S he|V works|A for sausages.=不要餵那隻狗。牠是演員，為了香腸才工作。
S The man on the floor in Scene 14|V is|C dead.|V Please do not say|O good morning|- to him.=第十四場躺在地上的男人死了。請不要跟他說早安。
V Turn off|O your phone.|S The last one that rang|V is now|A in the river.=關掉電話。上一部響過的，現在在河裏。

S We|V *wrap*|M at six.|- Then|S you|V may be|C dry again.=我們六點收工。之後你就可以乾回來。`,
        w: [['shoot', 8, ['拍攝', '開槍', '大叫'], 'two scenes|needs the sunrise', '這裏沒有槍。拍一場戲，也叫 shoot。'], ['rain machine', 24, ['造雨機', '洗衣機', '抽濕機'], 'needs rain|bringing our own', '天是藍的，雨要自己帶來：一部造雨的機器。'], ['wrap', 8, ['收工', '包禮物', '開始'], 'at six|dry again', '片場說 wrap，即是今天拍完了。']],
        q: [['為什麼先拍第十四場？', '要趁日出拍', '狗要吃早餐', '下雨了', 1], ['第三場的雨由哪裏來？', '機器造出來', '天上落下來', '由海裏抽上來', 3], ['為什麼不可以跟地上那個人說早安？', '他在演死人', '他在睡覺', '他不懂英文', 5]] },
      { k: 'talk', t: '我演死人', av: 'f1', pic: 'film zzz', vo: 'fm', b: `
A>- Hi.|V Are|S you|C an actor?=你好，你是演員嗎？
B>- An *extra*.|S I|V play|O a dead man.=臨時演員。我演死人。
A>- Wow!|V Is|S it|C hard?=嘩！難不難？
B>S Dying|V is|C easy.|S Not *breathing*|V is|C hard.=死很容易，不呼吸才難。
A>S I|V 'm|C "Woman with Bag".|S I|V cross|O the road.=我演「拿袋的女人」。我負責過馬路。
B>- Nice.|V Do|S you|V say|O anything?=不錯。你有話要說嗎？
A>S I|V had|O one *line*: "Taxi!"|S They|V cut|O it.=我本來有一句對白：「的士！」他們剪走了。
B>M Last year|S I|V was|C a tree.|S You|V are doing|C fine.=我去年演一棵樹。你已經很不錯。
A>V Are|S you|V going|A to the big party?=你會去那個大派對嗎？
B>- No.|S They|V invited|O the dog.=不會。他們請了那隻狗。
A>- Quiet!|S They|V 're starting.=安靜！要開始了。
B>- Good.|S I|V 'll go back|- to being dead.=好，我回去繼續死。`,
        w: [['extra', 8, ['臨時演員', '額外收費', '導演'], 'play a dead man|cross the road', '不是「額外」：在戲裏走來走去、沒有名字的人。'], ['breathing', 41, ['呼吸', '說話', '走路'], 'a dead man|Dying is easy', '演死人，最難是不讓胸口上下動。'], ['line', 8, ['對白', '排隊', '直線'], '"Taxi!"|say anything', '演員口中的一句話，也叫 line。']],
        q: [['他在戲裏演什麼？', '死人', '的士司機', '一隻狗', 1], ['她那句對白怎樣了？', '被剪走了', '被人讚', '改長了', 6], ['誰會去那個派對？', '那隻狗', '他們兩個', '那棵樹', 9]] },
      { k: 'forum', t: '預告片下面的留言', from: 'ClipBox', head: 'NIGHT FERRY | Official trailer', heads: [['moviemom', '2 h', 980], ['Dez', '2 h', -14], ['PopcornPete', '1 h', 402], ['moviemom', '40 min', 655]], pic: 'film speech', b: `
- Wow.|S That dog|V is|C *awesome*!=嘩，那隻狗太厲害了！
S I|V have watched|O this|M nine times.|V Am|S I|C crazy?=這段片我看了九次。我是不是瘋了？

S This|V looks|C dumb.|S Nobody|V takes|O a ferry|M at night anymore.=看起來很蠢。現在沒有人晚上坐渡輪了。
- And|S the music|V *sucks*.=還有，配樂爛透了。

- Dude.|S I|V work|A on a night ferry.=老兄，我就在夜班渡輪上工作。
S Forty people|V ride|O it|M every night:|- nurses, cooks, my mom.=每晚有四十個人坐：護士、廚師，還有我媽媽。

- Best comment ever.|S I|V hate|O scary films,|- but|S I|V 'm going|- to this one.=史上最好的留言。我討厭恐怖片，但這套我會去看。
S I|V just need|N to know if the dog lives.|- But|- no *spoilers*, please!=我只想知道那隻狗會不會活下來。但是，請不要劇透！`,
        w: [['awesome', 29, ['太厲害了', '很可怕', '很普通'], 'nine times|Wow', '看了九次，還說 wow：一定是大讚。'], ['sucks', 29, ['爛透了', '很好聽', '太大聲'], 'looks dumb', '他說這套戲很蠢，再加一句 And：也是在罵。'], ['spoilers', 14, ['劇透', '垃圾食物', '廣告'], 'if the dog lives', '說穿了結局，就不好看。spoil 是弄壞。']],
        q: [['PopcornPete 為什麼知道夜船有人坐？', '他在船上工作', '他寫這套戲', '他看了九次', 4], ['誰不喜歡這段預告片？', 'Dez', 'moviemom', 'PopcornPete', 2], ['moviemom 最想知道什麼？', '狗會不會死', '誰是導演', '在哪裏買票', 7]] },
      { k: 'news', t: '在四百套電影裏尖叫的人', head: 'One Scream, Four Hundred Films', pic: 'wilhelm', b: `
M In 1951,|S a man|V stood|A in front of a microphone|- and|V screamed,|- again and again.=1951 年，一個男人站在麥克風前面，一次又一次尖叫。
S His job|V was|N to sound like a man *bitten* by an alligator.=他的工作，是叫得像一個被短吻鱷咬到的人。
S The film company|V kept|O the recording|- and|V used|O it|A in other films.=電影公司把錄音留起，又用在別的電影裏。

M About twenty-five years later,|S a sound man called Ben Burtt|V found|O it.=大約二十五年後，一位叫 Ben Burtt 的音效師找到了它。
S He|V was working|A on the first Star Wars film.|S He|V put|O the scream|A in.=他正在做第一套《星球大戰》，就把那聲尖叫放了進去。
M After that|S it|V became|C a *private joke*.|S Sound people|V hid|O it|A in film after film.=之後它變成圈內笑話。做音效的人，把它藏在一套又一套電影裏。
S It|V has been used|A in more than 400 films and TV shows.=它在四百多套電影和電視節目裏用過。

S The sound|V has|O a name, the Wilhelm scream, after a soldier in a 1953 film.=這個聲音有名字，叫「威廉尖叫」，來自 1953 年一套電影裏的士兵。
S Nobody|V wrote down|O the name of the man who made it.=沒有人記下叫的那個人是誰。
S He|V was *probably*|C Sheb Wooley, an actor and singer.=他很可能是演員兼歌手 Sheb Wooley。

M Next time someone falls off a roof in a film,|V listen.=下次電影裏有人由屋頂掉下來，留心聽聽。`,
        w: [['bitten', 41, ['被咬', '被吻', '被救'], 'an alligator|screamed', '遇到鱷魚，還要尖叫：被咬到。'], ['private joke', 5, ['圈內笑話', '私人電話', '祕密警察'], 'Sound people hid it', '只有做音效的人才懂，藏起來給自己人笑。'], ['probably', 18, ['很可能', '一定', '從來不'], 'Nobody wrote down', '沒有人記下名字，所以不敢說「一定」。']],
        q: [['那聲尖叫原本要扮什麼？', '被鱷魚咬', '由屋頂掉下來', '見到老鼠', 1], ['它為什麼會出現在這麼多電影？', '音效師當笑話藏進去', '法例規定', '它最便宜', 5], ['叫的人是誰？', '不能肯定', 'Ben Burtt', '一個士兵', 8]] },
      { k: 'feat', t: '過關：不肯游泳的鯊魚', from: 'BEHIND THE SCENES', head: 'The Shark That Would Not Swim', sub: 'It was the star of the film. Then it sank.', by: 'Maya Lorne', pic: 'jawsx', pull: 'How do you film a shark that is not there?', b: `
M In the summer of 1974,|S a young director|V took|O a film crew|A to an American island.=1974 年夏天，一位年輕導演帶着攝製隊，去到美國一個小島。
S His name|V was|C Steven Spielberg.|S His star|V was|C a machine: a shark nearly eight metres long.=他叫史提芬史匹堡。主角是一部機器：一條差不多八米長的鯊魚。
S The crew|V called|O it|C Bruce, after Spielberg's lawyer.=攝製隊叫它 Bruce，那是史匹堡律師的名字。

S Bruce|V went|A into the sea|- and|V *sank*|A to the bottom.=Bruce 下了海，就沉到海底。
S Salt water|V damaged|O the motors.|M On many days,|S the shark|V would not move|- at all.=鹽水弄壞了馬達。很多日子，那條鯊魚動也不動。
S The plan|V was|C fifty-five days of filming.|S It|V took|O about a hundred more.=原定拍五十五天，結果多拍了大約一百天。
S The *budget*|V more than doubled.=預算超出一倍有多。

- So|S Spielberg|V had|O a problem:|- how do you film a shark that is not there?=於是史匹堡有一個難題：鯊魚不在，怎樣拍鯊魚？
S He|V showed|O a fin,|- or a yellow barrel|N racing across the water.=他拍一塊魚鰭，或者一個在水面飛快移動的黃色桶。
S The music|V used|O two low notes,|- again and again.=音樂用兩個低音，重複又重複。
M For the first hour,|S you|V hardly see|O the shark.|S You|V see|O the water,|- and|S you|V wait.=頭一個小時，你幾乎看不到鯊魚。你看着水，等着。

S The film|V was|C Jaws.|S It|V came out|M in 1975|- and|V became|C one of the biggest *hits* in history.=那套戲就是《大白鯊》，1975 年上映，成為史上最賣座的電影之一。
S What you cannot see|V is|C more frightening than what you can.=看不見的，比看得見的更可怕。
S A broken machine|V taught|O Hollywood|O that lesson.=這一課，是一部壞機器教荷里活的。`,
        w: [['sank', 5, ['沉了', '游走了', '睡着了'], 'to the bottom', '去到海底：沒有浮起來。sink 的過去式。'], ['budget', 21, ['預算', '票價', '演員人數'], 'more than doubled|The plan was', '拍多了一百天，錢就要多一倍：原定用的錢。'], ['hits', 8, ['大賣的作品', '打鬥', '意外'], 'the biggest|became', '一套戲中了大家的心：很賣座。']],
        q: [['為什麼要多拍一百天？', '機器鯊魚經常壞', '天氣太差', '主角遲到', 4], ['導演怎樣拍一條不在的鯊魚？', '拍魚鰭、桶和水面', '找一條真的鯊魚', '把它畫出來', 8], ['作者想說什麼？', '看不見的更可怕', '機器越貴越好', '不要在海上拍戲', 12]] }
    ],
    wd: [
      { n: '拍戲的人和東西', w: ['actress|S|女演員|The actress cried real tears.|那位女演員流了真眼淚。', 'producer|S|監製；製作人|The producer pays for everything.|一切都由監製付錢。', 'celebrity|S|名人|A celebrity sat next to me on the bus.|有位名人在巴士上坐在我旁邊。', 'script|O|劇本|Nobody has read the whole script.|沒有人讀完整個劇本。', 'studio|A|片場；錄音室|They built a street inside the studio.|他們在片場裏搭了一條街。', 'documentary|O|紀錄片|We watched a documentary about bread.|我們看了一套講麪包的紀錄片。', 'drama|O|戲劇；戲劇性的事|I like a quiet family drama.|我喜歡平淡的家庭劇。', 'makeup|O|化妝|The makeup took four hours.|化妝花了四小時。'] },
      { n: '留言裏的字', w: ['crazy|C|瘋狂的|Nine hours in a car for a sandwich? You are crazy.|為一份三明治坐九小時車？你瘋了。', 'awesome|C|太厲害的|Thank you. That was awesome.|謝謝，太厲害了。', 'dumb|C|蠢的|There are no dumb questions.|沒有蠢問題。', 'scary|C|嚇人的|The scary part is the price.|嚇人的是價錢。', 'horrible|C|很糟的|The coffee on set is horrible.|片場的咖啡難喝極了。', 'insane|C|離譜的；瘋的|The queue outside was insane.|外面那條隊長得離譜。', 'gross|C|噁心的；總共的|A hair in my soup? Gross.|湯裏有條頭髮？噁心。', 'decent|C|過得去的；正派的|It is a decent film, but not a great one.|那套戲過得去，但算不上很好。'] },
      { n: '美國這樣串', w: ['favorite|C|最喜歡的（英：favourite）|My favorite actor is a dog.|我最喜歡的演員是一隻狗。', 'theater|A|戲院（英：theatre）|We first met outside a theater.|我們在一間戲院外面認識。', 'defense|O|防守；國防（英：defence）|He works in defense.|他做國防工作。', 'organization|S|機構（英：organisation）|It is a small organization with a big name.|那是名字很大的小機構。', 'behavior|S|行為（英：behaviour）|Her behavior on set was perfect.|她在片場的表現完美。', 'labor|O|勞動；勞工（英：labour）|It took a year of hard labor.|花了一年苦工。', 'honor|O|榮幸；榮譽（英：honour）|It was an honor to be there.|能在場是我的榮幸。', 'neighborhood|A|社區；附近一帶（英：neighbourhood）|I grew up in this neighborhood.|我在這一帶長大。'] },
      { n: '說一套戲', w: ['broadcast|V|播出；廣播|They will broadcast it live.|他們會現場直播。', 'debut|O|首次亮相|She made her debut at seventy.|她七十歲才首次登台。', 'horror|O|恐怖；驚恐|I never watch horror alone.|我從不一個人看恐怖片。', 'fantasy|O|幻想；奇幻|A dragon is in every fantasy.|每套奇幻片都有一條龍。', 'romance|O|愛情故事；浪漫|It is a romance with no kiss.|那是沒有吻的愛情片。', 'dialogue|O|對白|The dialogue sounds real.|對白聽起來很真實。', 'dramatic|C|戲劇性的；巨大的|He left the room in a dramatic way.|他很戲劇化地離開房間。', 'outstanding|C|出色的；未付清的|The acting is outstanding.|演技非常出色。'] }
    ],
    pc: { t: '在片場叫人', tip: ['先看那一點，再看意思', '標點不是裝飾。一個逗號、一個問號，已經可以把意思倒轉。讀到標點就停一停，問自己：這一點把哪些字分開了？'], s: [
      ['Cut*,* Tom!', '停機，Tom！', ['叫 Tom 停機', '把 Tom 剪走', 'Tom 受了傷'], 'Cut Tom!', '把 Tom 剪走！', '叫一個人的名字，前面有逗號。'],
      ['Time to shoot*,* Anna.', 'Anna，是時候開拍了。', ['告訴 Anna 要開拍', '要向 Anna 開槍', 'Anna 會拍攝'], 'Time to shoot Anna.', '是時候向 Anna 開槍。', '有逗號，Anna 是聽的人；沒有逗號，她就危險了。'],
      ['The actor*,* said the director*,* was late.', '導演說，演員遲到了。', ['演員遲到', '導演遲到', '兩個人都遲到'], 'The actor said the director was late.', '演員說，導演遲到了。', '兩個逗號夾住的是「誰說的」，拿走它，剩下演員遲到。'],
      ['No*.* More kisses.', '不行。要再多幾個吻。', ['再吻多幾次', '不要再吻', '沒有人吻過'], 'No more kisses.', '不要再吻了。', '句號把 No 切開：先說不行，再說要多一點。'],
      ['She is the star*?*', '她是主角？', ['說的人不敢相信', '說的人很肯定', '說的人就是主角'], 'She is the star.', '她是主角。', '字的次序沒有變，只換了問號：是懷疑。'],
      ['The film was *...* interesting.', '那套戲……挺特別的。', ['其實不太喜歡', '非常喜歡', '還未看過'], 'The film was interesting.', '那套戲很有趣。', '三點是停頓：他在想一個不得罪人的字。']] },
    am: { t: '戲院坐滿了多少', u: 'seat', tip: ['讀到數量，腦裏先出一幅圖', '英文說數量，很少直接說數字：half、a handful、all but two。讀到就在腦裏畫一畫：亮了多少格？畫得出，就不會看錯。'], s: [
      ['*Half* the seats were taken.', '一半座位有人坐。', ['g20:4', 'g20:10', 'g20:18'], 1, 'half 是一半：二十個坐了十個。'],
      ['*Almost every* seat was taken.', '差不多每個座位都有人。', ['g20:6', 'g20:11', 'g20:19'], 2, 'almost every：差一點點就全部。'],
      ['*Only a handful of* people came.', '只有寥寥幾個人來。', ['g20:4', 'g20:10', 'g20:17'], 0, 'handful 是一隻手拿得住的數目：三、四、五個。'],
      ['*A quarter of* the seats were sold.', '四分之一的座位賣出了。', ['g20:5', 'g20:10', 'g20:15'], 0, 'a quarter 是四份的一份：二十個賣了五個。'],
      ['The hall was *just over half* full.', '戲院坐了一半多一點。', ['g20:5', 'g20:11', 'g20:19'], 1, 'just over 是剛剛超過：十個再多一點。'],
      ['*All but two* seats were sold.', '只剩兩個座位未賣出。', ['g20:2', 'g20:10', 'g20:18'], 2, 'all but two：除了兩個，全部。不是只有兩個。']] },
    im: { t: '他真的喜歡嗎？', tip: ['他沒有答你，已經答了你', '人不想說「不」的時候，會說第二件事。你問電影好不好看，他說配樂很好。問自己：他為什麼不直接答？那就是答案。'], s: [
      [['Did you like my film?', '你喜歡我的電影嗎？'], ['The music was lovely.', '配樂很動聽。'], ['不喜歡，只好讚音樂', '非常喜歡', '他是音樂家'], 'No, I did not like it.', '問的是電影，他只讚音樂：其他都不敢說。'],
      [['Is he a good actor?', '他演技好嗎？'], ['He is always on time.', '他從不遲到。'], ['演得不好', '演得非常好', '他今天會遲到'], 'No, he is not.', '問演技，他答守時：演技沒有什麼可以讚。'],
      [['Shall we watch part two tonight?', '今晚看第二集好嗎？'], ['I have to wash my hair.', '我要洗頭。'], ['不想看', '洗完頭就來', '叫你也去洗頭'], 'No, thank you.', '洗頭不用整晚：這是不想去的藉口。'],
      [['Was it a long film?', '那套戲長嗎？'], ['I missed the last train home.', '我趕不上尾班車。'], ['非常長', '很短', '他坐錯了車'], 'Yes, very long.', '看完戲，連尾班車也走了：戲一定很長。'],
      [['How do I look in this hat?', '我戴這頂帽好看嗎？'], ['It is a very brave hat.', '這頂帽很勇敢。'], ['不好看', '很好看', '帽子是軍人的'], 'It does not look good.', 'brave 是勇敢：要有勇氣才敢戴出街。'],
      [['Can you lend me twenty dollars?', '借二十元給我好嗎？'], ['I get paid on Friday.', '我星期五才發薪。'], ['現在沒有錢借給你', '星期五你要還錢', '他很有錢'], 'I have no money now.', '星期五才有錢，即是今天沒有。']] }
  });

  /* ═════ 第 98 站 大學 ═════ */
  S(98, {
    st: { n: '大學', can: '看得懂課程簡介、老師的批語和交功課的規矩；知道一篇論文哪裏出了問題', st: [102], art: 's98',
      more: ['引號裏的話，是誰說的？', '十個學生，有幾個合格', '教授說得客氣，其實在批評'] },
    tr: { n: '學科的尾巴', idea: '學科的名字，看尾巴就認得：-ology 是「…學」，-ics 多數也是一門學科，-graphy 是描寫和記錄。再看旁邊在研究什麼，就知道是哪一科。',
      ex: ['He studies *zoology*. He can name every monkey.', '-ology 是一門學問，旁邊有猴子：動物學。', 'name every monkey'],
      l: [
        { n: '尾巴是 -ology', s: [
          ['She studies *biology*, so she spends her days with plants and frogs.', '她讀生物學，整天對着植物和青蛙。', ['生物學', '法律', '音樂'], 'plants and frogs', 'bio 是生命：研究有生命的東西。'],
          ['His *psychology* class asks why people lie.', '他的心理學課，研究人為什麼說謊。', ['心理學', '烹飪', '體育'], 'why people lie', 'psych 是心：研究人在想什麼。'],
          ['In *geology* we looked at rocks all year.', '地質學那一科，我們看了一整年石頭。', ['地質學', '天文學', '文學'], 'looked at rocks', 'geo 是大地：研究石頭和泥土。'],
          ['*Sociology* looks at how people live together in towns and families.', '社會學研究人怎樣在城鎮和家庭裏一起生活。', ['社會學', '化學', '建築學'], 'how people live together', 'soci 是人和人之間，跟 society 一家。'],
          ['He teaches *criminology*. Half his students want to be detectives.', '他教犯罪學，一半學生想做偵探。', ['犯罪學', '經濟學', '舞蹈'], 'want to be detectives', 'crime 是罪案，加上 -ology。'],
          ['A *meteorology* student always carries an umbrella.', '讀氣象學的學生，永遠帶着雨傘。', ['氣象學', '數學', '歷史'], 'always carries an umbrella', '跟流星無關：研究天氣的學科。']] },
        { n: '其他尾巴', s: [
          ['*Economics* is about money, prices and the choices we make.', '經濟學講錢、價格和我們的選擇。', ['經濟學', '衛生學', '地理'], 'money, prices', '-ics 是學科。economy 是經濟。'],
          ['In *physics* we learned why the apple falls.', '物理課教我們蘋果為什麼會掉下來。', ['物理學', '身體檢查', '園藝'], 'why the apple falls', '東西為什麼會動、會掉：物理。'],
          ['*Chemistry* homework: mix two liquids, then run.', '化學功課：混合兩種液體，然後快跑。', ['化學', '地圖學', '語言學'], 'mix two liquids', '-istry 也是一門學問：把東西混在一起看變化。'],
          ['He is good at *mathematics*, but he cannot split a bill.', '他數學很好，卻不懂得分攤帳單。', ['數學', '體育', '繪畫'], 'cannot split a bill', '大家平時只說前半：maths。'],
          ['We read old maps in *geography*.', '地理課上，我們看舊地圖。', ['地理', '攝影', '歷史'], 'old maps', 'geo 是大地，-graphy 是描寫。'],
          ['She took *linguistics* because she speaks five languages.', '她會說五種語言，所以讀語言學。', ['語言學', '會計學', '護理學'], 'speaks five languages', 'lingu 是舌頭：研究語言。']] }] },
    tx: [
      { k: 'redpn', t: '有紅筆批語的論文', from: 'Sam Doyle · Psychology 101', head: 'Why Students Sleep in Class', grade: 'C+', b: `
S Everyone|V knows|N that students sleep in class.=人人都知道，學生上課會睡覺。
S This essay|V will prove|N that it is not their fault.=這篇論文會證明，錯不在他們。

- "Everyone knows"?|- Who?|V Give|O a *source*.=「人人都知道」？誰？請寫出處。

S I|V asked|O four friends.|S All four|V were|C tired.=我問了四個朋友，四個都很累。
- *Therefore*,|S 100% of students|V are|C tired.=因此，百分之一百的學生都很累。

- Four friends?|S That|V is not|C a study.|S That|V is|C a table in a cafe.=四個朋友？那不是研究，那是咖啡店一枱人。

S One expert|V says|N that lectures should start at noon.=一位專家說，課應該中午才開始。

- Which expert?|- Your roommate?=哪位專家？你的室友？

- In short,|S sleep|V is|C good|- and|S lectures|V are|C long.=簡單來說，睡眠是好的，課是長的。

- Sam,|S the question|V is|C good, and funny too.|- But|S you|V began|A with the answer.=Sam，題目很好，又有趣。但你由答案開始。
V Write|O it|M again.|M This time,|V begin|A with the *evidence*.=重寫一次。這次由證據開始。`,
        w: [['source', 5, ['出處', '醬汁', '分數'], 'Who?|Everyone knows', '老師問：誰說的？要寫明這句話由哪裏來。'], ['Therefore', 22, ['因此', '雖然', '例如'], 'All four were tired', '前面是理由，後面是他得出的結果。'], ['evidence', 15, ['證據', '結局', '朋友'], 'began with the answer', '不可以先有答案：先看查得到的東西。']],
        q: [['Sam 問了多少人？', '四個', '一百個', '沒有問過', 3], ['老師覺得最大的問題是什麼？', '先有答案，才找理由', '字寫得不好', '題目太悶', 9], ['Sam 要做什麼？', '重寫一次', '去睡覺', '轉讀第二科', 10]] },
      { k: 'talk', t: '遲交的理由', av: 'boss', pic: 'letter clock', vo: 'fm', b: `
A>- Professor Hale?|S It|V 's|C about my essay.=Hale 教授？是關於我的論文。
B>- Ah, yes.|S It|V was *due*|M on Monday.=啊，對。星期一就到期了。
A>S My laptop|V died.=我的手提電腦壞了。
B>- Again?|S It|V died|M in October too.=又壞？它十月也死過一次。
A>S This|V is|C a different laptop.=這是另一部。
B>- I see.|- And|C how|V is|S your grandmother?=明白。那你外婆怎樣？
A>S She|V 's|C fine, thank you.|- Why?=她很好，謝謝。為什麼這樣問？
B>S You|V told|O me|N she had *passed away*. Twice.=你跟我說過她去世了。兩次。
A>- Oh.|- Um.|V Can|S I|V have|O an *extension*?=噢。呃。可以延期嗎？
B>S You|V can have|O until Thursday.|S No more laptops.=給你到星期四。不要再有電腦了。
A>- Thank you, Professor!=多謝教授！
B>- And|V say|O hello|- to your grandmother.=還有，代我向你外婆問好。`,
        w: [['due', 23, ['到期', '合格', '寄失'], 'on Monday|about my essay', '論文哪天要交？星期一：到期。'], ['passed away', 90, ['去世', '走過', '考試合格'], "your grandmother|She's fine", '她說外婆很好，教授就奇怪：你不是說她死了？'], ['extension', 8, ['延期', '分機', '加分'], 'until Thursday', '教授答「給你到星期四」：她要的是多幾天。']],
        q: [['論文本來哪天要交？', '星期一', '星期四', '十月', 1], ['教授為什麼問起外婆？', '她用外婆做過藉口', '他認識外婆', '外婆也在讀大學', 7], ['教授最後怎樣做？', '多給她幾天', '不收論文', '叫她退學', 9]] },
      { k: 'mail', t: '交功課的規矩', from: 'Dr Lena Ortiz', sub: 'Your first essay: read this twice', pic: 'letter check', b: `
- Dear all,=各位同學：
S Your first essay|V is due|M on 3 November at noon.=第一篇論文 11 月 3 日正午截止。
S Late work|V loses|O five marks|M a day.=遲交的，每天扣五分。
V Use|O your own words.|M When you use someone else's,|V put|O them|A in *quotation marks*.=請用自己的話。用到別人的話，就要放在引號裏。
S Copying without saying so|V is called|C *plagiarism*.|S It|V is|C a kind of theft.=抄了別人的而不說，叫做抄襲，等於偷東西。
S A chatbot|V may check|O your spelling.|S It|V may not write|O your essay.=聊天機械人可以幫你檢查串字，但不可以替你寫論文。
S I|V can usually tell.|S A machine|V never makes|O your mistakes.=我通常看得出來。機器從來不會犯你犯的錯。
M If something goes wrong at home,|V write|- to me|M before the deadline, not after.=家裏出了事，請在限期前寫信給我，不是之後。
S I|V am|C *strict*, not cruel.=我很嚴格，但不殘忍。
- Lena Ortiz=Lena Ortiz`,
        w: [['quotation marks', 32, ['引號', '問號', '考試分數'], 'someone else\'s', '別人的話要跟自己的分開：前後各加一個「」。'], ['plagiarism', 5, ['抄襲', '遲到', '合作'], 'Copying without saying so|a kind of theft', '前面已經解釋了：抄了別人的，又不說。'], ['strict', 15, ['嚴格的', '好笑的', '生病的'], 'not cruel|loses five marks', '遲一天扣五分，但又肯聽你解釋：嚴格。']],
        q: [['遲交兩天會扣多少分？', '十分', '五分', '兩分', 2], ['聊天機械人可以做什麼？', '檢查串字', '寫論文', '改分數', 5], ['家裏有事，應該什麼時候告訴老師？', '限期之前', '限期之後', '不用說', 7]] },
      { k: 'news', t: '九十六歲的畢業生', head: 'The Student Who Was Ninety-Six', pic: 'hirata', b: `
M In March 2016,|S Shigemi Hirata|V *graduated*|A from a university in Kyoto, Japan.=2016 年 3 月，平田繁實在日本京都一間大學畢業。
S He|V was|C ninety-six years old.=他九十六歲。
S Guinness World Records|V named|O him|C the oldest graduate in the world.=健力士世界紀錄把他列為世上最年長的畢業生。

S Mr Hirata|V began|O the course|M when he was eighty-five.=平田先生八十五歲才開始讀這個課程。
S It|V took|O him|M eleven years.=他讀了十一年。
S His subject|V was|C *ceramics*:|- bowls, cups and other things made from clay.=他讀的是陶藝：碗、杯和其他用泥造的東西。
S He|V did|O most of the work|A at home|- and|V went|A to the campus|M now and then.=大部分功課他在家裏做，間中才回校園。

M In the Second World War,|S he|V had been|A in the navy.=第二次世界大戰時，他在海軍。
S Making pots|V began|- as a *hobby*, after he stopped work.=做陶器原本是嗜好，退休之後才開始。
S He|V said|N that learning is fun at any age.=他說，無論多少歲，學習都是樂事。

S Some people|V say|N it is too late to learn.=有人說，現在才學太遲了。
S Too late for what?=遲了去做什麼呢？`,
        w: [['graduated', 1, ['畢業', '搬家', '教書'], 'from a university|the oldest graduate', '下面說他是最年長的 graduate：讀完大學。'], ['ceramics', 5, ['陶藝', '烹飪', '醫學'], 'made from clay|bowls, cups', '冒號後面就是解釋：用泥造的碗和杯。'], ['hobby', 23, ['嗜好', '全職工作', '功課'], 'after he stopped work', '不用上班之後，為了開心而做的事。']],
        q: [['他幾歲開始讀大學？', '八十五歲', '九十六歲', '十一歲', 3], ['他多數在哪裏做功課？', '家裏', '校園', '海軍', 6], ['作者最後想說什麼？', '學習沒有太遲', '九十六歲太老', '大學太貴', 11]] },
      { k: 'feat', t: '過關：黑板上的功課', from: 'GREAT MINDS', head: 'The Homework Nobody Could Do', sub: 'He was late for class. It changed his life.', by: 'Theo Brandt', pic: 'dantzig', pull: 'The two problems were not homework.', b: `
M One day in 1939,|S a student named George Dantzig|V came|A late|- to a class at Berkeley, in California.=1939 年的一天，加州柏克萊大學一位叫 George Dantzig 的學生，上課遲到了。
S Two problems|V were|A on the blackboard.|S He|V thought|N they were homework,|- so|S he|V copied|O them.=黑板上有兩條題目。他以為是功課，就抄了下來。
S They|V seemed|C a little harder than usual.|S He|V needed|O a few days.=題目好像比平時難一點，他做了幾天。

M Then|S he|V said|C sorry|- to his professor, Jerzy Neyman, for being so slow.=然後他向教授 Jerzy Neyman 道歉，說自己太慢了。
S Neyman|V told|O him|N to throw the work on his desk.=Neyman 叫他把功課丟在桌上。
S The desk|V was|C a mountain of paper.|S Dantzig|V was afraid|N it would be lost forever.=桌上的紙堆成一座山。Dantzig 怕功課會永遠不見。

M About six weeks later,|M at eight on a Sunday morning,|S somebody|V *banged*|A on his front door.=大約六星期後，一個星期日早上八點，有人用力拍他家的門。
S It|V was|C Neyman, very excited, with papers in his hand.=是 Neyman，手裏拿着紙，非常興奮。
S The two problems|V were not|C homework.|S They|V were|C famous problems in statistics that nobody had *solved*.=那兩條不是功課，是統計學裏著名的難題，從來沒有人解開。

M Later,|S Dantzig|V needed|O a subject for his *thesis*, the long paper at the end of a degree.=後來，Dantzig 要找畢業論文的題目，即是讀完學位要交的那份長文。
S Neyman|V told|O him|N to put the two answers in a cover. That would do.=Neyman 叫他把兩個答案加個封面就可以。

S The story|V grew|M over the years.|S One version|V had|O five problems.|S There|V were|C only two.=這個故事越傳越大。有一個版本說有五題，其實只有兩題。
S Dantzig himself|V said|O the most useful thing.=最有用的話，是 Dantzig 自己說的。
M If he had known the problems were famous,|S he|V would never have tried.=如果他知道那是著名的難題，他根本不會去試。`,
        w: [['banged', 54, ['用力拍', '輕輕關上', '油漆'], 'very excited', '教授非常興奮，星期日一早就來拍門。'], ['solved', 22, ['解開', '抄寫', '忘記'], 'famous problems', '難題出名，就是因為沒有人做得到。'], ['thesis', 5, ['畢業論文', '家庭照片', '考試卷'], 'the long paper at the end of a degree', '逗號後面就是解釋：讀完學位要交的長文。']],
        q: [['他為什麼會做那兩題？', '以為是功課', '想出名', '教授叫他做', 1], ['教授為什麼星期日來拍門？', '他解開了沒有人解得開的題', '功課不見了', '他又遲到', 8], ['Dantzig 自己怎樣說？', '知道是難題就不會試', '五題都很易', '遲到是壞習慣', 13]] }
    ],
    wd: [
      { n: '科目', w: ['physics|O|物理|She teaches physics to children.|她教小孩子物理。', 'chemistry|O|化學|Cooking is a kind of chemistry.|煮飯也是一種化學。', 'biology|O|生物|I like biology, but not the frogs.|我喜歡生物，但不喜歡青蛙。', 'psychology|O|心理學|He reads psychology books on the train.|他在火車上看心理學的書。', 'economics|O|經濟學|Economics is about choice.|經濟學講的是選擇。', 'mathematics|O|數學|Mathematics is the same in every language.|數學在每種語言裏都一樣。', 'educational|C|教育的|It is an educational toy.|這是件有教育意義的玩具。', 'elementary|C|初級的；基本的|I am in the elementary class.|我在初級班。'] },
      { n: '校園裏', w: ['campus|A|校園|There is a cat on the campus.|校園裏有一隻貓。', 'academy|A|學院|She runs a small music academy.|她開了一間小小的音樂學院。', 'faculty|S|學系；全體教師|The whole faculty came to dinner.|全系教師都來吃晚飯。', 'institute|A|學院；研究所|He works at an institute for sleep.|他在一間睡眠研究所工作。', 'principal|S|校長；主要的|The principal knows every name.|校長記得每個人的名字。', 'secondary|C|中等的；次要的|My son is in secondary school.|我兒子讀中學。', 'dean|S|院長|The dean signed the letter.|院長簽了那封信。', 'registration|S|登記；註冊|Registration ends on Friday.|星期五截止登記。'] },
      { n: '打分數', w: ['assessment|S|評核|There is an assessment every month.|每個月都有評核。', 'examination|S|考試；檢查|The examination lasts three hours.|考試長三小時。', 'presentation|O|演講；簡報|Her presentation had one slide.|她的簡報只有一頁。', 'participation|S|參與|Participation is ten per cent of the mark.|課堂參與佔一成分數。', 'percentage|O|百分比|What percentage of the class passed?|全班有百分之幾合格？', 'guidance|O|指導|He asked for guidance, not answers.|他要的是指導，不是答案。', 'interpretation|O|理解；解釋|That is only one interpretation.|那只是其中一種理解。', 'recognize|V|認出；承認（英：recognise）|I did not recognize my own essay.|我認不出自己的論文。'] },
      { n: '好學生', w: ['intelligent|C|聰明的|Intelligent people ask simple questions.|聰明人會問簡單的問題。', 'intellectual|C|智力的；知識的|It was an intellectual joke, and nobody laughed.|那是個很有學問的笑話，沒有人笑。', 'educated|C|受過教育的|It is only an educated guess.|這只是有根據的猜測。', 'productive|C|有成效的|I had a productive morning and a lazy afternoon.|我早上很有成效，下午很懶。', 'motivation|O|動力|Coffee is not motivation.|咖啡不是動力。', 'inspiration|O|靈感；鼓舞|Her story was an inspiration to us all.|她的故事鼓舞了我們所有人。', 'concentration|O|專注；濃度|One phone call broke my concentration.|一個電話就令我分了心。', 'comprehensive|C|全面的|She wrote a comprehensive guide to the library.|她寫了一本全面的圖書館指南。'] }
    ],
    pc: { t: '引號裏外', tip: ['引號是說：這是別人的字', '看見引號，先問：誰說的？有時是照抄別人的話；有時是作者不同意，把那個字夾起來，像用兩隻手指比一比。'], s: [
      ['Our *"*free*"* lunch cost nine dollars.', '我們那頓「免費」午餐，花了九元。', ['其實不是免費', '真的不用錢', '餐廳叫 Free'], 'Our free lunch was very good.', '我們的免費午餐很好吃。', '引號夾住 free：他們說免費，我說不是。'],
      ['Sam said*, "*I am late.*"*', 'Sam 說：「我遲到了。」', ['Sam 遲到', '寫的人遲到', '老師遲到'], 'Sam said I am late.', 'Sam 說我遲到了。', '引號裏是 Sam 的原話，I 就是 Sam 自己。'],
      ['He needs one thing*:* sleep.', '他只欠一樣東西：睡眠。', ['他欠的就是睡眠', '他要抱着東西才睡得着', '他不用睡'], 'He needs one thing to sleep.', '他要一樣東西才睡得着。', '冒號像一扇門：後面就是那樣東西。'],
      ['My brother*,* the doctor*,* failed the test.', '我那位當醫生的哥哥，考試不合格。', ['哥哥就是醫生', '哥哥和醫生兩個人', '醫生令哥哥不合格'], 'My brother and the doctor failed the test.', '哥哥和那位醫生都不合格。', '兩個逗號夾住的，是再說一次他是誰。'],
      ['She read *"*The Long Exam*"* in bed.', '她在牀上看《The Long Exam》。', ['她看一個故事', '她在牀上考試', '她改了很長的卷'], 'She read the long exam in bed.', '她在牀上看那份很長的考卷。', '引號加大楷：是故事、文章或者歌的名稱。'],
      ['I love cooking*,* my family*,* and my cat.', '我喜歡煮食、家人和貓。', ['三樣都喜歡', '喜歡煮家人', '教貓煮食'], 'I love cooking my family and my cat.', '我喜歡煮我的家人和貓。', '逗號把三樣東西分開。寫履歷時千萬不要漏了它。']] },
    am: { t: '全班有多少人', u: 'cap', lab: ['去年', '今年'], tip: ['先找總數，再找那一份', 'one in four 是四個有一個，nine out of ten 是十個有九個。後面的數是總數，前面的才是你要的那一份。'], s: [
      ['*Nine out of ten* students passed.', '十個學生有九個合格。', ['g10:1', 'g10:5', 'g10:9'], 2, 'out of ten：總共十個。前面的九才是合格的人。'],
      ['*One in four* dropped out.', '四個有一個中途退學。', ['g20:1', 'g20:5', 'g20:14'], 1, '四個一組，每組走了一個：二十個走五個。'],
      ['*A third of* the class was asleep.', '全班三分之一的人睡着了。', ['g12:1', 'g12:4', 'g12:8'], 1, 'a third 是三份的一份：十二個有四個。'],
      ['*Hardly anyone* raised a hand.', '幾乎沒有人舉手。', ['g20:1', 'g20:9', 'g20:17'], 0, 'hardly 是幾乎沒有。不要看成 hard。'],
      ['*Most of* the class had read the book.', '班裏大部分人讀過那本書。', ['g20:3', 'g20:8', 'g20:16'], 2, 'most 是大多數：一定超過一半。'],
      ['*Twice as many* people signed up this year.', '今年報名的人多了一倍。', ['b10:5', 'b6:6', 'b5:10'], 2, 'twice as many 是兩倍：去年五個，今年十個。']] },
    im: { t: '教授真客氣', tip: ['客氣的話，往下減一級聽', '老師和上司很少直接說「不好」。brave、interesting、a good start 聽起來像讚，其實叫你再做。看他讚的是什麼，又避開了什麼。'], s: [
      [['Is my essay all right?', '我的論文還可以嗎？'], ['It is a brave first try.', '第一次嘗試，很有勇氣。'], ['不好，要重寫', '非常好', '他還未看'], 'No. Write it again.', '說 first try，即是還要有第二次。'],
      [['Did I pass?', '我合格了嗎？'], ['Let us talk after the holiday.', '我們放完假再談。'], ['多數不合格', '拿了滿分', '放假不用上課'], 'No, I am afraid not.', '好消息一早就說了，壞消息才要約時間談。'],
      [['Can I hand it in on Friday?', '我可以星期五才交嗎？'], ['The deadline was Monday.', '限期是星期一。'], ['不可以，已經遲了', '可以，慢慢來', '星期一再來問'], 'No. It is already late.', '他沒有說不行，只是提醒你限期已過。'],
      [['I only copied one page.', '我只抄了一頁。'], ['The rules are on page one.', '規矩寫在第一頁。'], ['一頁也不可以', '第一頁可以抄', '他找不到規矩'], 'You may not copy at all.', '叫你看規矩，即是你犯了規。'],
      [['Will this be in the exam?', '這個會考嗎？'], ['I would not skip it.', '換了是我，就不會跳過。'], ['很可能會考', '一定不會考', '他也不知道'], 'Yes, it probably will.', '他不可以直接說，只好勸你不要跳過。'],
      [['Do you have five minutes?', '你有五分鐘嗎？'], ['My bus leaves in four.', '我的巴士四分鐘後開。'], ['現在沒有時間', '有四分鐘可以談', '叫你一起坐車'], 'No, not now.', '四分鐘後要上車，連走路也不夠：沒有空。']] }
  });
})(window.ENG_ROUTE);
/* 第 99、100 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.points[n] = m.pc; R.amounts[n] = m.am; R.hints[n] = m.im; };

  /* ═════ 第 99 站 實驗室 ═════ */
  S(99, {
    st: { n: '實驗室', can: '看得懂實驗紀錄、試藥通知和科學新聞；知道兩組人怎樣比較，也分得出「證明了」和「可能」', st: [103], art: 's99',
      more: ['一條短線，由食人魚變成吃魚的人', 'B 組好了多少人？', '科學家說話很小心，聽得出他有多肯定'] },
    tr: { n: '看反應，猜性質', idea: '說性質的字，旁邊多數有一個小實驗：遇到火、水、手，它會怎樣？看見反應，就知道它是易燃、有毒，還是易碎。',
      ex: ['The glass is *transparent*. I can read a letter through it.', '隔着玻璃也看得到信：透明的。', 'read a letter through it'],
      l: [
        { n: '東西的反應', s: [
          ['Keep it away from fire. It is highly *flammable*.', '不要讓它接近火，它非常易燃。', ['易燃的', '便宜的', '新鮮的'], 'away from fire', 'flame 是火焰：一點就着。'],
          ['These berries are *toxic*. One is enough to kill a dog.', '這些莓果有毒，一粒就足以毒死一隻狗。', ['有毒的', '香甜的', '少見的'], 'kill a dog', '吃一粒就會死：有毒。'],
          ['Sugar is *soluble*. Stir it into hot tea and it is gone.', '糖可以溶解。放進熱茶攪一攪，就不見了。', ['可溶解的', '堅硬的', '單獨的'], 'it is gone', '放進水裏就看不見：溶了。'],
          ['This paper is very *absorbent*. It drank the whole cup of tea.', '這種紙很吸水，把整杯茶都吸了。', ['吸水的', '防水的', '透明的'], 'drank the whole cup', '紙把茶「喝」了：吸進去。'],
          ['Old film is *brittle*: bend it, and it breaks.', '舊膠片很脆：一屈就斷。', ['脆的', '柔軟的', '苦的'], 'bend it, and it breaks', '不能屈，一屈就斷。'],
          ['The rubber is *elastic*. Pull it, and it jumps back.', '橡膠有彈性，拉一拉，它就彈回去。', ['有彈性的', '帶電的', '黏手的'], 'jumps back', '拉長了，自己會回到原狀。']] },
        { n: '人和動物的反應', s: [
          ['The disease is *contagious*: one child has it on Monday, ten by Friday.', '這種病會傳染：星期一一個孩子有，星期五就有十個。', ['會傳染的', '會自己好的', '很少見的'], 'ten by Friday', '由一個人去到十個人：會傳開。'],
          ['She has had it once, so now she is *immune*.', '她得過一次，所以現在有免疫力。', ['有免疫力的', '生病的', '害怕的'], 'had it once', '得過一次就不怕再來：免疫。'],
          ['The pill makes you *drowsy*, so do not drive.', '這種藥會令人昏昏欲睡，所以不要開車。', ['想睡的', '口渴的', '快樂的'], 'do not drive', '不可以開車：因為會想睡。'],
          ['He is *allergic* to eggs. One cake, and his face is red.', '他對雞蛋敏感，吃一件蛋糕，臉就紅了。', ['敏感的', '喜歡的', '負責的'], 'his face is red', '吃了就有反應：敏感。'],
          ['The snake looks frightening, but it is *harmless*. Children hold it.', '那條蛇樣子嚇人，但無害，小孩也拿着牠。', ['無害的', '有毒的', '飢餓的'], 'Children hold it', 'harm 是傷害，-less 是沒有。'],
          ['His skin is *sensitive*. Even soap hurts it.', '他皮膚很敏感，連肥皂也會弄痛。', ['敏感的', '乾淨的', '堅硬的'], 'Even soap hurts it', 'sense 是感覺：一點點就有反應。']] }] },
    tx: [
      { k: 'labnb', t: '實驗紀錄簿', from: 'Lab book · Mina Sato', head: 'Can beans grow on tea?', days: ['Day 1', 'Day 6', 'Day 9', 'Day 10'], b: `
S Tray A|V gets|O water.|S Tray B|V gets|O cold tea.=A 盤給水，B 盤給凍茶。
S Everything else|V is|C the same:|- the light, the soil, the number of beans.=其他一切都一樣：光、泥土、豆的數目。

S Both trays|V have|O small green *shoots*.=兩個盤都長出綠色小芽。
- Tray A:|- nine out of ten.|- Tray B:|- six out of ten.=A 盤：十粒有九粒。B 盤：十粒有六粒。
M *So far*,|S water|V is winning.|S I|V have drunk|O the rest of the tea.=到目前為止，水領先。剩下的茶我喝了。

M Last night|S the cleaner|V moved|O Tray B|A to a dark shelf.=昨晚清潔工把 B 盤搬到黑暗的架上。
S The trays|V are not|C the same any more.|S The test|V is|C *useless*.=兩個盤已經不一樣，這個測試沒有用了。

V Start|A again|M from Day 1.=由第一天重新開始。
V Put|O a note|A on the tray:|V DO NOT MOVE.|V DO NOT DRINK.=在盤上貼一張紙：不要移動，不要飲用。`,
        w: [['shoots', 8, ['小芽', '開槍', '鞋子'], 'small green', '又綠又小，由豆裏長出來：小芽。跟片場的 shoot 不同。'], ['So far', 23, ['到目前為止', '太遠了', '因此'], 'is winning', '實驗未完，只說到今天的情況。'], ['useless', 2, ['沒有用的', '很成功的', '很危險的'], 'not the same any more|Start again', 'use 是用處，-less 是沒有：要由頭再來。']],
        q: [['兩個盤有什麼不同？', '一個用水，一個用茶', '一個有光，一個沒有', '豆的數目', 0], ['測試為什麼沒有用了？', 'B 盤被搬去黑暗的地方', '茶喝完了', '豆全部死了', 6], ['她貼紙叫人不要做什麼？', '移動和飲用', '開燈', '澆水', 8]] },
      { k: 'talk', t: '藥，還是糖？', av: 'man', pic: 'plus question', vo: 'mf', b: `
A>- So|S this pill|V will stop|O my headaches?=那麼，這粒藥會治好我的頭痛？
B>- Maybe.|- Or maybe|S it|V 's|C sugar.=可能。也可能是糖。
A>- Sugar?!=糖？！
B>S Half of you|V get|O the drug.|S The other half|V get|O a *placebo*.=你們一半人拿到藥，另一半拿到安慰劑。
A>C Which one|V is|S this?=這粒是哪一種？
B>S I|V don't know.=我不知道。
A>S You|V 're|C the nurse!=你是護士啊！
B>S That|V 's|C the point.|M If I knew,|S my face|V would tell|O you.=這就是重點。如果我知道，我的表情會告訴你。
A>- Wow.|S My head|V feels|C better|M already.=嘩，我的頭已經好一點了。
B>S You|V haven't *swallowed*|O it|M yet.=你還未吞下去。
A>- Oh.=噢。
B>- Don't worry.|S I|V 'll write|O that|A down.|S It|V 's|C good *data*.=不用擔心，我會寫下來，這是很好的數據。`,
        w: [['placebo', 5, ['安慰劑', '最強的藥', '止血貼'], 'maybe it\'s sugar|The other half', '不是藥，只是樣子像：前面說可能是糖。'], ['swallowed', 22, ['吞下', '付錢', '寫下'], 'feels better already', '藥還在手上，頭已經好了：好笑在這裏。'], ['data', 26, ['數據', '日期', '甜品'], 'write that down', '做研究的人寫下來的東西：數據。']],
        q: [['護士為什麼不知道那是什麼藥？', '免得露出表情', '她是新來的', '瓶子不見了', 7], ['他什麼時候覺得好一點？', '還未吃藥', '吃藥之後', '第二天', 9], ['護士把什麼寫下來？', '他未吃藥就覺得好了', '他的電話', '藥的價錢', 11]] },
      { k: 'mail', t: '睡眠研究的通知', from: 'Northside Sleep Lab', sub: 'Your place in our study', pic: 'bed flask', b: `
- Dear Mr Owens,=Owens 先生：
- Thank you|- for offering your nights to science.=多謝你把晚上獻給科學。
S You|V will sleep|A in our lab|M for five nights.|S We|V will pay|O you|O $400.=你會在實驗室睡五晚，我們會付你 400 元。
S We|V will put|O twelve small wires|A on your head.=我們會在你頭上貼十二條小電線。
S They|V do not hurt,|- but|S you|V will look|C like a robot.=不會痛，但你會像個機械人。
S The pill|V may have|O *side effects*:|- a dry mouth, a headache or strange dreams.=藥丸可能有副作用：口乾、頭痛或者怪夢。
S You|V may *withdraw*|M at any time.|S Just tell us|- and|V go|A home.=你可以隨時退出。告訴我們，就可以回家。
S Your name|V will not *appear*|A in the report.|S You|V will be|C "Sleeper 9".=你的名字不會出現在報告裏，你會是「睡客九號」。
V Read|O the form|- and|V sign|O it|M only if you are happy with everything.=請細讀表格，一切滿意才簽名。
- Dr Hanne Vik=Hanne Vik 醫生`,
        w: [['side effects', 13, ['副作用', '旁邊的房間', '好結果'], 'a dry mouth, a headache', '冒號後面全是不舒服的感覺：藥的副作用。'], ['withdraw', 8, ['退出', '提款', '畫畫'], 'go home', '告訴他們就可以回家：不再參加。'], ['appear', 22, ['出現', '道歉', '消失'], 'in the report|Sleeper 9', '報告只寫「睡客九號」：你的名字不在裏面。']],
        q: [['他要睡多少晚？', '五晚', '九晚', '十二晚', 2], ['中途不想做，可以嗎？', '隨時可以退出', '不可以', '要賠 400 元', 6], ['報告裏會怎樣叫他？', '睡客九號', 'Owens 先生', '機械人', 7]] },
      { k: 'news', t: '世上最慢的實驗', head: 'The Slowest Experiment in the World', pic: 'pitchd', b: `
M In 1927,|S a professor in Australia|V took|O some pitch, a hard black stuff like tar.=1927 年，澳洲一位教授拿了一些瀝青，一種像柏油的黑色硬東西。
S You|V can break|O it|A with a hammer.=你可以用鎚把它敲碎。
S He|V put|O it|A in a glass *funnel*,|- opened the bottom|- and|V waited.=他把它放進玻璃漏斗，打開底部，然後等。

S He|V wanted|N to show his students that pitch is not a solid.=他想讓學生知道，瀝青不是固體。
S It|V *flows*,|- like honey,|- but very, very slowly.=它會流動，像蜜糖，不過非常非常慢。
S One drop|V falls|M about every ten years.=大約每十年才落一滴。

S Professor John Mainstone|V *looked after*|O the experiment|M for half a century.=John Mainstone 教授照顧這個實驗半個世紀。
M In 1988,|S he|V went out|- for a drink|M for five minutes.|S The drop|V fell.=1988 年，他出去喝杯東西，只走開五分鐘，那一滴就落下了。
M In 2000,|S a camera|V was watching.|S The camera|V failed,|- and|S the drop|V fell.=2000 年有鏡頭看着。鏡頭壞了，那一滴又落下了。
S He|V died|M in 2013.|S He|V never saw|O one fall.=他在 2013 年去世，從來沒有見過一滴落下。

S The next drop|V came|A down|M a few months later.|M This time,|S the cameras|V worked.=幾個月後，下一滴來了。這一次，鏡頭沒有壞。`,
        w: [['funnel', 72, ['漏斗', '隧道', '火車'], 'opened the bottom', '上闊下窄，打開底部讓東西滴下來。'], ['flows', 28, ['流動', '發光', '飛走'], 'like honey|very slowly', '像蜜糖那樣慢慢走：流動。'], ['looked after', 7, ['照顧', '尋找', '忘記'], 'for half a century', '守了五十年：看顧着它。']],
        q: [['教授想證明什麼？', '瀝青會流動', '瀝青最硬', '玻璃會破', 3], ['1988 年發生什麼事？', '他走開五分鐘就錯過了', '鏡頭壞了', '漏斗打破了', 7], ['Mainstone 教授見過多少滴落下？', '一滴也沒有', '五滴', '九滴', 9]] },
      { k: 'feat', t: '過關：喝下實驗的醫生', from: 'TRUE SCIENCE', head: 'The Doctor Who Drank His Experiment', sub: 'Nobody believed him, so he picked up a glass.', by: 'Ines Calder', pic: 'marshg', pull: 'There was one patient left: himself.', b: `
M For most of the twentieth century,|S doctors|V were|C sure about stomach ulcers.=二十世紀大部分時間，醫生對胃潰瘍都很肯定。
S An ulcer|V is|C a sore inside the body that does not heal.=潰瘍是身體裏面一個好不了的傷口。
S The cause,|S they said,|V was|C worry, acid and bad food.=他們說，原因是憂慮、胃酸和亂吃東西。

A In Perth, Australia,|S two doctors|V had|O another idea.=在澳洲珀斯，兩位醫生有另一個想法。
S Robin Warren|V had found|O tiny *bacteria*|A in the stomachs of sick people.=Robin Warren 在病人的胃裏找到很細小的細菌。
S Barry Marshall|V thought|N that these were the real cause.|S Few people|V listened.=Barry Marshall 認為它們才是真正原因。沒有幾個人肯聽。

S He|V could not give|O the bacteria|- to a healthy patient.|S That|V would be|C wrong.=他不可以把細菌給健康的病人，那是不對的。
S There|V was|C one patient left:|- himself.=只剩下一個病人：他自己。
M In 1984,|S a doctor|V checked|O his stomach.|S It|V was|C healthy.=1984 年，有醫生檢查他的胃，很健康。
M Then|S he|V drank|O a glass full of bacteria.=然後，他喝下滿滿一杯細菌。

M After a few days,|S he|V felt|C sick|- and|V began to *vomit*.|S His breath|V smelled|C terrible.=幾天後，他開始不舒服、嘔吐，口氣難聞極了。
S The next check|V found|O the bacteria|A everywhere.=再檢查，到處都是那種細菌。
S He|V did not get|O an ulcer,|- but|S he|V had shown|O the first step.=他沒有患上潰瘍，但已經證明了第一步。

M In 2005,|S the two doctors|V won|O the Nobel Prize.=2005 年，兩位醫生得到諾貝爾獎。
M Today,|S a week or two of pills|V *cures*|O most of these ulcers.=今天，吃一兩星期藥，就能治好大部分這類潰瘍。
V Please do not try|O this|A at home.=請不要在家中嘗試。`,
        w: [['bacteria', 5, ['細菌', '藥丸', '電池'], 'tiny|sick people', '在病人的胃裏，又極細小：細菌。'], ['vomit', 22, ['嘔吐', '唱歌', '投票'], 'felt sick', '喝下細菌，覺得不舒服，接着就會嘔。'], ['cures', 22, ['治好', '引起', '檢查'], 'a week or two of pills', '吃藥之後，病會怎樣？治好。']],
        q: [['以前的醫生以為潰瘍由什麼引起？', '憂慮、胃酸和食物', '細菌', '天氣', 2], ['他為什麼要自己喝？', '不可以拿病人去試', '他口渴', '老闆叫他喝', 6], ['今天怎樣醫這種潰瘍？', '吃一兩星期藥', '不要憂慮', '喝牛奶', 14]] }
    ],
    wd: [
      { n: '做實驗', w: ['scientific|C|科學的|There is no scientific reason to be afraid.|沒有科學理由要害怕。', 'clinical|C|臨床的|The drug is in clinical tests.|那種藥正在做臨床測試。', 'experimental|C|實驗性的|It is an experimental soup. Try it.|這是實驗性質的湯，試試吧。', 'observation|S|觀察|Good science starts with observation.|好的科學由觀察開始。', 'comparison|O|比較|In comparison, my flat is tiny.|比較之下，我的住所很小。', 'exposure|S|接觸；暴露|Too much exposure to sun is bad.|曬太多太陽不好。', 'ratio|O|比例|The ratio is two cups of rice to three of water.|比例是兩杯米、三杯水。', 'reduction|O|減少|We saw a reduction in pain.|我們看到痛楚減少了。'] },
      { n: '身體和病', w: ['genetic|C|遺傳的；基因的|Big ears are genetic in my family.|我家的大耳朵是遺傳的。', 'bacteria|S|細菌|Not all bacteria are bad.|不是所有細菌都壞。', 'immune|C|有免疫力的|Nobody is immune to a good song.|沒有人抵擋得住一首好歌。', 'syndrome|O|綜合症|The doctor named the syndrome after himself.|醫生用自己的名字為那種綜合症命名。', 'disorder|O|失調；混亂|She has a sleep disorder.|她有睡眠失調。', 'prevention|S|預防|Prevention is cheaper than a cure.|預防比治療便宜。', 'survival|S|生存|Survival depends on clean water.|能不能生存，要看有沒有清水。', 'biological|C|生物的；親生的|It is a biological clock.|那是生理時鐘。'] },
      { n: '是什麼東西', w: ['substance|S|物質|A strange substance came out of the tap.|水龍頭流出奇怪的物質。', 'compound|S|化合物|Water is a simple compound.|水是簡單的化合物。', 'fluid|O|液體|Drink plenty of fluid.|多喝流質。', 'toxic|C|有毒的|The smoke is toxic.|那些煙有毒。', 'mechanism|S|機制；機件|Nobody understands the mechanism.|沒有人明白它怎樣運作。', 'isolated|C|孤立的；隔離的|It was an isolated case.|那只是個別事件。', 'combined|C|合起來的|The combined weight is ten kilos.|合共重十公斤。', 'spectrum|O|光譜；範圍|A rainbow shows the whole spectrum.|彩虹展示了整個光譜。'] },
      { n: '報告裏的字', w: ['occur|V|發生|Mistakes occur when people are tired.|人累了就會出錯。', 'obtain|V|取得|You must obtain permission first.|你要先取得批准。', 'extensive|C|廣泛的；大量的|The fire did extensive damage.|那場火造成大量破壞。', 'substantial|C|相當大的|That is a substantial breakfast.|那份早餐真豐富。', 'apparent|C|明顯的；表面的|He left for no apparent reason.|他沒有明顯原因就走了。', 'subsequent|C|之後的|Subsequent tests found nothing.|之後的測試什麼也找不到。', 'acceptable|C|可以接受的|Is it acceptable to eat in the lab?|可以在實驗室吃東西嗎？', 'awareness|O|認識；意識|The poster raises awareness of the disease.|海報令更多人認識這種病。'] }
    ],
    pc: { t: '一點之差', tip: ['短線把兩個字綁在一起', '短線（連字號）前後的字，要一口氣讀，合起來做一個意思。沒有短線，就要分開讀。藥瓶上的小數點更加要看清楚：少看一點，份量差十倍。'], s: [
      ['We saw a man*-*eating fish.', '我們見到一條食人魚。', ['魚會吃人', '有個男人在吃魚', '人和魚一起吃飯'], 'We saw a man eating fish.', '我們見到一個男人在吃魚。', '短線把 man-eating 綁在一起：會吃人的。'],
      ['They ate ten*-*day*-*old eggs.', '他們吃了放了十天的蛋。', ['蛋放了十天', '有十隻蛋', '蛋只放了一天'], 'They ate ten day-old eggs.', '他們吃了十隻只有一天大的蛋。', 'ten-day-old 綁在一起：十天大。'],
      ['Stop*!* Heating the glass is dangerous.', '停手！把玻璃加熱很危險。', ['加熱這件事很危險', '玻璃本身很危險', '繼續加熱就安全'], 'Stop heating! The glass is dangerous.', '停止加熱！那塊玻璃很危險。', '感歎號放在哪裏，句子就在哪裏切開。'],
      ['After eating*,* the mice slept.', '吃完之後，老鼠就睡了。', ['老鼠吃飽就睡', '有人吃了老鼠', '老鼠睡醒才吃'], 'After eating the mice, the cat slept.', '貓吃了老鼠，就睡了。', '逗號擋住了：老鼠是吃的那個，不是被吃的。'],
      ['Give him 1*.*5 grams.', '給他 1.5 克。', ['一克半', '十五克', '一至五克'], 'Give him 15 grams.', '給他 15 克。', '小數點看漏了，份量就大十倍。'],
      ['Please re*-*cover the tray.', '請重新蓋好那個盤。', ['再蓋一次', '把盤找回來', '等盤康復'], 'Please recover the tray.', '請把那個盤找回來。', 're-cover 有短線：再 cover 一次。']] },
    am: { t: 'A 組和 B 組', u: 'tube', lab: ['A 組', 'B 組'], tip: ['先看跟誰比', '說「兩倍」「一半」，一定有兩樣東西在比。先找 group A 還是 group B 做主角，再看它是多了還是少了。'], s: [
      ['Group B slept *twice as long*.', 'B 組睡多一倍時間。', ['b8:4', 'b6:6', 'b4:8'], 2, '主角是 B 組，twice 是兩倍：A 四小時，B 八小時。'],
      ['*Half as many* people in group B fell ill.', 'B 組生病的人，只有 A 組的一半。', ['b8:4', 'b6:6', 'b4:8'], 0, 'half as many 是一半那麼多：A 八個，B 四個。'],
      ['The two groups were *roughly equal*.', '兩組差不多。', ['b9:3', 'b7:7', 'b2:10'], 1, 'equal 是相等，roughly 是大約。'],
      ['The drug helped *eight people in ten*.', '那種藥幫到十個人之中的八個。', ['g10:2', 'g10:5', 'g10:8'], 2, 'in ten 是每十個，eight 才是有效的人。'],
      ['*Fewer than one in ten* felt sick.', '不夠十分一的人覺得不舒服。', ['g20:1', 'g20:6', 'g20:12'], 0, 'fewer than 是少過：二十個不夠兩個。'],
      ['*A small majority* got better.', '好轉的人，只比一半多一點。', ['g20:4', 'g20:11', 'g20:19'], 1, 'majority 是過半數，small 是只多了一點點。']] },
    im: { t: '科學家很小心', tip: ['留意他沒有說的那一句', '你問有沒有效，科學家答「老鼠還活着」。他沒有騙你，只是不肯說多一步。科學家越小心，你越要問：那麼，即是未證明？'], s: [
      [['Does the new drug work?', '新藥有效嗎？'], ['The mice are still alive.', '老鼠還活着。'], ['只知道沒有毒死牠們', '非常有效', '老鼠病了'], 'We only know that it is safe.', '問有沒有效，他只答沒有死：未知有效。'],
      [['So coffee is good for us?', '那麼咖啡對我們有益？'], ['A coffee company paid for the study.', '研究由咖啡公司出錢。'], ['不要太相信', '咖啡免費', '每天要喝十杯'], 'Do not trust it too much.', '誰出錢，誰就想要那個答案。'],
      [['Is my idea right?', '我的想法對嗎？'], ['It needs more work.', '還要多做研究。'], ['還未證明到', '完全正確', '你工作太少'], 'It is not proved yet.', '說還要多做，即是現在不夠證據。'],
      [['Did the old machine pass the test?', '舊機器合格嗎？'], ['We bought a new one.', '我們買了一部新的。'], ['不合格', '合格', '測試取消了'], 'No, it failed.', '合格就不用買新的。'],
      [['Is the lab safe?', '實驗室安全嗎？'], ['I never take off my gloves.', '我從不脫下手套。'], ['不太安全', '非常安全', '那裏很冷'], 'Not really.', '手套是擋東西的，從不脫下：有東西要擋。'],
      [['Are the results ready?', '結果出了嗎？'], ['The printer is on fire.', '打印機着火了。'], ['還未有', '已經印好', '結果很熱門'], 'No, not yet.', '打印機着火，什麼也印不到。']] }
  });

  /* ═════ 第 100 站 工廠 ═════ */
  S(100, {
    st: { n: '工廠', can: '看得懂檢查單、出貨電郵和機器告示；知道一件貨怎樣造、怎樣包、怎樣運到你家', st: [104], art: 's100',
      more: ['標籤上一條短線，貨就差很遠', '「最多五十公斤」是多少？', '他說「機器壞了」，即是趕不及'] },
    tr: { n: '進去和出來', idea: '說工序的動詞，看「進去」和「出來」：進去是兩塊，出來是一塊，中間就是連起來。進去是髒的，出來是乾淨的，中間就是洗。',
      ex: ['The arm *welds* two steel plates into one.', '進去兩塊鋼板，出來一塊：把它們焊起來。', 'two steel plates into one'],
      l: [
        { n: '造一件東西', s: [
          ['Workers *assemble* the chair from nine parts.', '工人把九件零件砌成一張椅子。', ['砌成', '拆開', '出售'], 'from nine parts', '進去九件，出來一張椅。'],
          ['The machine *grinds* the beans into powder.', '機器把豆磨成粉。', ['磨碎', '煮熟', '種植'], 'into powder', '進去是豆，出來是粉。'],
          ['We *melt* the plastic, then pour it like soup.', '我們把塑膠熔掉，再像湯那樣倒出來。', ['熔化', '冷藏', '剪開'], 'pour it like soup', '硬的塑膠，變到可以倒：要加熱。'],
          ['She *polishes* each spoon until she can see her face.', '她把每隻匙羹擦到照得見自己。', ['擦亮', '屈曲', '數'], 'see her face', '匙羹出來像鏡：擦得發亮。'],
          ['The blade *trims* the paper to the right size.', '刀片把紙修剪到合適的大小。', ['修剪', '印刷', '加長'], 'to the right size', '紙太大，剪走一點邊。'],
          ['He *drills* four holes in the wood for the screws.', '他在木板鑽四個孔放螺絲。', ['鑽', '塗', '填滿'], 'four holes', '進去是平的木，出來有孔。']] },
        { n: '裝好運走', s: [
          ['The lid is *sealed*, so no air can get in.', '蓋子封好了，空氣進不去。', ['封好', '打開', '畫上'], 'no air can get in', '連空氣也進不去：封得密密的。'],
          ['Boxes are *stacked* ten high against the wall.', '箱子靠牆疊起，疊了十層。', ['疊起', '燒掉', '分開'], 'ten high', '一個放在一個上面。'],
          ['Each egg is *wrapped* in soft paper so it does not break.', '每隻蛋都用軟紙包好，免得打破。', ['包好', '煮熟', '洗淨'], 'in soft paper', '外面有一層紙。片場的 wrap 是收工，這裏是包。'],
          ['The truck was *loaded* in an hour. It is full now.', '貨車一小時就裝滿了。', ['裝貨', '修理', '卸貨'], 'It is full now', '之前是空的，之後滿了：把貨放上去。'],
          ['Your order was *dispatched* on Monday and is now at sea.', '你的貨星期一已寄出，現在正在海上。', ['寄出', '取消', '收到'], 'now at sea', '已經在路上：由倉庫送出了。'],
          ['The faulty cups were *recalled*. Shops sent back every one.', '有毛病的杯子要回收，店舖全部退回。', ['回收', '記得', '減價'], 'sent back every one', '賣了出去，再叫回來。']] }] },
    tx: [
      { k: 'qcard', t: '出廠檢查單', from: 'LINE 3 · RICE COOKERS', head: 'Final Check', no: 'Unit 40817', cells: [['Lid closes', 1], ['Light turns on', 1], ['Cord is whole', 1], ['Right label', 0], ['No marks', 0]], mark: 'REJECTED', b: `
V Check|O every cooker|M before packing.|V *Tick*|O the box,|- or|V put|O a cross.=包裝之前，每個飯煲都要檢查。合格打剔，不合格打交叉。
S One cross|V is|C enough.|V Do not pack|O it.=一個交叉就夠了：不要包裝。

- Fault 1:|S the label|V says|O "hair dryer".|S This|V is|C a rice cooker.=毛病一：標籤寫「風筒」，但這是電飯煲。
- Fault 2:|S there|V is|C a long *scratch*|A on the lid.|S It|V looks|C like a cat.=毛病二：蓋上有一條長刮痕，看起來像貓。
V Send|O it|- back to Station 6.|S It|V needs|O a new lid and an honest label.=送回第六站。它要一個新蓋，和一張誠實的標籤。

M If you see the same *fault* three times in one hour,|V pull|O the yellow cord.=如果一小時內見到同一個毛病三次，就拉黃色繩。
S The line|V will stop.|S Nobody|V will be|C angry.=生產線會停下來，沒有人會生氣。
S A bad cooker|V costs|O us|O ten dollars.|S An angry customer|V costs|O us|O ten customers.=一個壞飯煲，令我們損失十元；一個生氣的客人，令我們損失十個客人。`,
        w: [['Tick', 15, ['打剔', '時鐘的聲音', '買票'], 'or put a cross', '跟打交叉相反：合格就打一個剔。'], ['scratch', 8, ['刮痕', '火柴', '故事'], 'on the lid', '蓋上長長的一條，不應該有：刮花了。'], ['fault', 8, ['毛病', '錯在你', '秋天'], 'three times in one hour', '在工廠說 fault，是貨品有問題，不是罵人。']],
        q: [['這個飯煲有多少個毛病？', '兩個', '一個', '三個', 3], ['什麼時候要拉黃色繩？', '同一毛病一小時見到三次', '午飯時間', '每個飯煲之後', 5], ['拉了繩會怎樣？', '生產線停下，沒有人生氣', '扣人工', '燈會熄滅', 6]] },
      { k: 'talk', t: '是誰拉了繩？', av: 'boss', pic: 'gearbox question', vo: 'fm', b: `
A>- Who|V pulled|O the cord?=誰拉了那條繩？
B>- Me.|S There|V was|C a problem.=我。有問題。
A>- Good.|- What kind?=很好。什麼問題？
B>S A frog.|A In box 212.=一隻青蛙，在 212 號箱裏。
A>V Is|S a frog|C on the packing list?=裝箱單上有青蛙嗎？
B>- No.|S I|V checked.=沒有，我查過了。
A>- Then|S you|V did|O the right thing.|- How long|V did|S we|V stop?=那你做得對。我們停了多久？
B>- Eleven minutes.|S The frog|V was|C faster than me.=十一分鐘。青蛙跑得比我快。
A>S We|V 're|C 200 boxes *behind*.=我們落後了二百箱。
B>V Am|S I|V *fired*?=我被解僱了嗎？
A>- No!|M Last year|S a customer in Norway|V found|O one.|S We|V lost|O the *contract*.=不是！去年挪威有個客人發現一隻，我們連合約也丟了。
B>- So|C where|V do|S I|V put|O him?=那我把牠放哪裏？
A>- Outside.|- Not in Shipping.=外面。不要放去出貨部。`,
        w: [['behind', 8, ['落後', '在背後', '多了'], 'Eleven minutes|200 boxes', '停了十一分鐘，少做二百箱：追不上進度。'], ['fired', 8, ['被解僱', '着火', '升職'], 'Who pulled the cord', '停了生產線，他怕失去工作。'], ['contract', 22, ['合約', '聯絡', '青蛙'], 'a customer in Norway|We lost', '客人生氣，不再買貨：合約沒有了。']],
        q: [['他為什麼拉繩？', '箱裏有青蛙', '他想休息', '機器着火', 3], ['上司覺得他做得怎樣？', '做得對', '太慢', '要解僱他', 6], ['去年發生什麼事？', '客人發現青蛙，合約沒有了', '青蛙逃去挪威', '生產線停了一年', 10]] },
      { k: 'mail', t: '水煲去了哪裏？', from: 'Ana Prado, Bell & Moss Homeware', sub: 'Order 5521: where are our kettles?', pic: 'pack umbrella', b: `
- Hello,=你好：
S We|V ordered|O 400 kettles|M on 2 May.=我們 5 月 2 日訂了四百個水煲。
S You|V *promised*|O delivery|M within three weeks.|S It|V is|C now week six.=你們答應三星期內送到，現在已經是第六個星期。
M This morning,|S a truck|V finally arrived.|S We|V opened|O the boxes|- and|V found|O 400 umbrellas.=今早貨車終於來了。我們打開箱子，見到四百把雨傘。
S They|V are|C very nice umbrellas.|S They|V do not *boil*|O water.=是很漂亮的雨傘，但它們不會煮水。
V Please tell|O us|N when the kettles will come and who will collect the umbrellas.=請告訴我們，水煲什麼時候來，誰來取走雨傘。
M If we do not hear from you by Friday,|S we|V want|O our *deposit*|- back.=如果星期五前沒有你們的消息，我們要取回訂金。
- Yours,=此致
- Ana Prado=Ana Prado
- PS|S It|V started|N to rain at noon.|S We|V have sold|O twelve.=又及：中午開始下雨，我們賣出了十二把。`,
        w: [['promised', 23, ['答應', '忘記', '付錢'], 'within three weeks', '他們說過三星期內一定送到。'], ['boil', 32, ['煮沸', '擋住', '結冰'], 'They are very nice umbrellas|kettles', '水煲會做、雨傘不會做的事：煮沸水。'], ['deposit', 22, ['訂金', '倉庫', '收據'], 'back', '貨不到，就想拿回先付的那筆錢。']],
        q: [['她訂了什麼？', '四百個水煲', '四百把雨傘', '十二個箱子', 1], ['她星期五前要什麼？', '一個回覆', '更多雨傘', '新貨車', 6], ['那批雨傘怎樣了？', '下雨，賣出了一些', '全部退回', '全部壞了', 9]] },
      { k: 'news', t: '令紙袋站起來的女人', head: 'The Woman Who Made the Bag Stand Up', pic: 'paperbag', b: `
M In the 1860s,|S most paper bags|V were|C like big envelopes.|S They|V could not stand|A up.=1860 年代，大部分紙袋像大信封，站不起來。
S Margaret Knight|V worked|A in a paper bag factory in Massachusetts.=Margaret Knight 在麻省一間紙袋廠工作。
S She|V built|O a machine that could cut, fold and *glue* a bag with a flat bottom.=她造了一部機器，可以把紙剪好、摺好、黏好，做出平底的袋。

M While a workshop was making her machine in iron,|S a man called Charles Annan|V came|N to look.=一間工場正用鐵替她做機器，一個叫 Charles Annan 的男人來看過。
S He|V copied|O it.|- Then|S he|V asked|- for a *patent* in his own name.=他抄了下來，然後用自己的名字申請專利。

S Knight|V went|A to law.=Knight 告上法庭。
S She|V brought|O years of drawings,|- and|S the workers who had helped her|V told|O their story.=她帶來多年的圖紙，幫過她的工人也來作證。
S She|V won.|S The patent|V was|C hers|M in 1871.=她贏了，1871 年專利歸她。

M Today,|S the bag from your baker|V stands|A on the table|M *by itself*.=今天，麪包店給你的袋，自己就能在桌上站好。
S It|V can hold|O your bread|- because|S she|V kept|O her drawings.=它裝得住你的麪包，因為她保留了那些圖紙。`,
        w: [['glue', 35, ['黏合', '撕開', '染色'], 'cut, fold and', '剪、摺，最後一步是什麼？黏起來。'], ['patent', 5, ['專利', '病人', '耐性'], 'in his own name|copied', '抄了人家的機器，再說是自己發明的：想拿專利。'], ['by itself', 7, ['不用人扶', '在旁邊', '很孤單'], 'stands on the table', '以前的袋站不起來，現在自己站得到。']],
        q: [['以前的紙袋有什麼問題？', '站不起來', '太貴', '太重', 0], ['Annan 做了什麼？', '抄她的機器去申請專利', '幫她做機器', '替她作證', 4], ['她為什麼會贏？', '有圖紙，有工人作證', '她認識法官', '他自己認錯', 6]] },
      { k: 'feat', t: '過關：令世界變小的箱', from: 'HOW THINGS MOVE', head: 'The Box That Shrank the World', sub: 'It has no engine and no beauty. It is probably on your street.', by: 'Karim Boateng', pic: 'boxship', pull: 'Do not move the things. Move the box.', b: `
M Before 1956,|S loading a ship|V was|C slow, heavy work.=1956 年之前，裝船是又慢又重的工作。
S Teams of men|V carried|O sacks, barrels and boxes|A *on board*,|M one by one.=一隊隊工人把布袋、木桶和箱子，一件一件搬上船。
S A ship|V could spend|O as many days in port as at sea.=一艘船停在港口的日子，可以跟航海一樣多。

S Malcom McLean|V owned|O a truck company.=Malcom McLean 有一間貨車公司。
S His drivers|V sat|A beside the ships|M all day,|- waiting.=他的司機整天坐在船邊等。
S He|V had|O a simple thought:|V do not move|O the things.|V Move|O the whole box.=他有一個簡單的想法：不要搬東西，搬整個箱。

M On 26 April 1956,|S an old oil ship, the Ideal X,|V left|O Newark, near New York.=1956 年 4 月 26 日，一艘舊油輪 Ideal X 由紐約附近的紐瓦克出發。
A On its *deck*|V stood|S fifty-eight metal boxes, each as big as a truck.=甲板上放了五十八個鐵箱，每個都像貨車那麼大。
S They|V had been loaded|M in less than eight hours.=不用八小時就裝好了。
S The old way|V cost|O almost six dollars a ton.|S The new way|V cost|O sixteen cents.=舊方法每噸差不多要六美元，新方法只要十六美分。

M Later,|S the world|V agreed|- on standard sizes.=後來，全世界同意用統一的尺寸。
S Any box|V could now fit|O any ship, any train, any truck.=從此任何箱都放得上任何船、火車和貨車。
S Sending things|V became|C so cheap|N that distance hardly *mattered*.=運貨變得很便宜，遠近已經不太要緊。
S Your shirt, your phone and your rice cooker|V have probably crossed|O the sea|A in one.=你的襯衫、電話和電飯煲，很可能都坐過這種箱過海。`,
        w: [['on board', 7, ['上船', '在木板上', '很悶'], 'carried|a ship', '把貨由岸上搬去船上。'], ['deck', 8, ['甲板', '書桌', '碼頭'], 'an old oil ship|stood fifty-eight metal boxes', '船上面那層平地，放得下五十八個鐵箱。'], ['mattered', 22, ['要緊', '變長', '結束'], 'so cheap', '運費便宜到，遠還是近都沒有分別。']],
        q: [['以前裝船為什麼慢？', '要逐件搬', '船太小', '工人罷工', 1], ['McLean 的想法是什麼？', '搬整個箱，不用逐件搬', '用更大的船', '多請工人', 5], ['每噸貨的費用怎樣變了？', '由差不多六元跌到十六分', '升了一倍', '沒有變', 9]] }
    ],
    wd: [
      { n: '工廠裏', w: ['manufacturing|S|製造業|Manufacturing moved to the north.|製造業搬到北方去了。', 'assembly|S|裝配；集會|Assembly takes six minutes.|裝配要六分鐘。', 'circuit|S|電路|The circuit is broken.|電路斷了。', 'electrical|C|電的|It was an electrical fault.|那是電力故障。', 'mechanical|C|機械的|He loves mechanical toys.|他喜歡機械玩具。', 'operator|S|操作員；接線員|The operator sleeps in the day.|那位操作員日間睡覺。', 'inspection|S|檢查|The inspection is at nine.|九點有檢查。', 'inventory|O|存貨；清單|We count the inventory twice a year.|我們一年點存貨兩次。'] },
      { n: '運出去賣', w: ['distribution|S|分配；分發|Distribution starts at midnight.|午夜開始分發。', 'package|S|包裹；包裝|The package was bigger than the gift.|包裝比禮物還大。', 'transmission|S|傳送；變速箱|The car needs a new transmission.|那部車要換變速箱。', 'export|V|出口|We export more tea than we drink.|我們出口的茶，比自己喝的多。', 'retail|C|零售的|The retail price is higher.|零售價高一點。', 'bulk|O|大量|It is cheaper to buy in bulk.|大量購買比較便宜。', 'consumption|S|消耗量|Our coffee consumption is a problem.|我們喝咖啡的份量成了問題。', 'commerce|O|商業|This town was built on commerce.|這個鎮靠做生意起家。'] },
      { n: '進去和出來', w: ['produce|V|生產；製造|They produce nine cars an hour.|他們每小時生產九部車。', 'expansion|S|擴張|The expansion cost two million.|擴充花了二百萬。', 'conversion|S|轉換|The conversion to electric took a year.|改用電力花了一年。', 'transition|S|過渡|The transition was quiet.|過渡期很平靜。', 'preparation|S|準備|Good preparation saves time.|準備得好，可以省時間。', 'removal|S|移除；搬走|Snow removal starts at four.|四點開始剷雪。', 'formation|S|形成|The formation of ice is slow.|結冰的過程很慢。', 'efficiency|S|效率|Efficiency is not the same as speed.|效率和速度是兩回事。'] },
      { n: '機器的樣子', w: ['permanent|C|永久的|Is this a permanent job?|這是長工嗎？', 'interior|O|內部|The interior smells of new plastic.|裏面有新塑膠的氣味。', 'external|C|外部的|It is for external use only.|只供外用。', 'practical|C|實用的|She gave me a practical gift: tape.|她送我一份實用的禮物：膠紙。', 'functional|C|能運作的；實用的|The lift is not fully functional.|升降機未完全正常。', 'equipped|C|有裝備的|The kitchen is fully equipped.|廚房設備齊全。', 'dual|C|雙重的|It has a dual use.|它有兩個用途。', 'monitor|V|監察；顯示器|Cameras monitor the door.|鏡頭監察着那道門。'] }
    ],
    pc: { t: '告示和標籤', tip: ['標籤字少，標點就更重要', '工廠的告示只有幾個字，沒有動詞，也沒有 the。要靠一條短線、一個冒號，分出是叫你做事，還是說一件東西。'], s: [
      ['Where is the small*-*parts box?', '裝小零件的箱在哪裏？', ['箱子用來裝小零件', '箱子很小', '零件不見了'], 'Where is the small parts box?', '那個小小的零件箱在哪裏？', '短線把 small-parts 綁在一起：小的是零件，不是箱。'],
      ['Caution*:* workers above.', '小心：上面有工人。', ['上面有人工作，要小心', '去警告上面的工人', '工人都很小心'], 'Caution workers above.', '警告上面的工人。', '冒號後面是原因；沒有冒號，就變成叫你去警告人。'],
      ['Don\'t*!* Stop*!*', '不要！停手！', ['叫你馬上停手', '叫你繼續', '叫你不要出聲'], 'Don\'t stop!', '不要停！', '兩個感歎號是兩句話；合成一句，意思就相反。'],
      ['We make glass*,* doors*,* and locks.', '我們造玻璃、門和鎖。', ['三種東西', '玻璃門和鎖', '只造門'], 'We make glass doors and locks.', '我們造玻璃門和鎖。', '逗號把 glass 和 doors 分開：是兩樣貨。'],
      ['Boxes 10*-*20 are missing.', '第 10 至 20 號箱不見了。', ['由 10 號到 20 號都不見了', '只有兩個箱不見了', '十個有二十個不見'], 'Boxes 10 and 20 are missing.', '第 10 號和第 20 號箱不見了。', '數字中間的短線，讀做「至」。'],
      ['Clean*,* empty bottles only.', '只收乾淨的空瓶。', ['瓶要又乾淨又空', '叫你去洗瓶', '只要空瓶，髒也可以'], 'Clean empty bottles only.', '只洗空瓶。', '有逗號，clean 是形容詞；沒有逗號，它變成動詞「洗」。']] },
    am: { t: '最多和最少', u: 'box', lab: ['舊機', '新機'], tip: ['先找界線，再看哪一邊', 'up to 50 是五十或以下，at least 50 是五十或以上。界線一樣，方向相反。在尺上想一想：亮的是左邊，還是右邊？'], s: [
      ['This shelf holds *up to* 50 kilos.', '這個架最多承受 50 公斤。', ['r100:0-50', 'r100:50-50', 'r100:50-100'], 0, 'up to 是「去到為止」：由零到五十都可以。'],
      ['Orders must be *at least* 50 boxes.', '每張訂單最少 50 箱。', ['r100:0-50', 'r100:50-50', 'r100:50-100'], 2, 'at least 是最少：五十或者更多。'],
      ['Keep the room *between* 20 *and* 30 degrees.', '室溫要保持在 20 至 30 度。', ['r50:0-20', 'r50:20-30', 'r50:30-50'], 1, 'between … and …：夾在兩個數中間。'],
      ['Stack *no more than* five boxes high.', '最多疊五箱高。', ['r10:0-5', 'r10:5-5', 'r10:5-10'], 0, 'no more than 是不可以多過：五個或以下。'],
      ['The new machine makes *three times as many*.', '新機的產量是三倍。', ['b9:3', 'b6:6', 'b3:9'], 2, 'three times as many 是三倍：舊機三個，新機九個。'],
      ['It takes 30 minutes, *give or take* five.', '要三十分鐘左右，差五分鐘上下。', ['r60:0-25', 'r60:25-35', 'r60:35-60'], 1, 'give or take 是可多可少：二十五至三十五。']] },
    im: { t: '工廠不說「不」', tip: ['他說了一件事，你要自己算下去', '你問趕不趕得及，他說機器壞了。他沒有答，但你自己算得出：機器壞了，就做不到貨，即是趕不及。'], s: [
      [['Will it be ready by Friday?', '星期五前做得好嗎？'], ['The machine broke this morning.', '機器今早壞了。'], ['趕不及', '一定做得好', '星期五才修機器'], 'No, it will be late.', '機器壞了就造不到貨：趕不及。'],
      [['Can you make them cheaper?', '可以做便宜一點嗎？'], ['We only use good steel.', '我們只用好鋼。'], ['不減價', '可以減價', '鋼很便宜'], 'No. The price stays.', '他在說貨好，即是值這個價。'],
      [['Did you check every box?', '每箱都檢查了嗎？'], ['There were four thousand.', '總共有四千箱。'], ['沒有全部檢查', '全部檢查了', '少了四千箱'], 'No, not every one.', '說數目很大，即是查不完。'],
      [['Who left the gate open?', '誰沒有關閘？'], ['I was at lunch.', '我去了吃午飯。'], ['不是我', '是我', '閘壞了'], 'It was not me.', '當時不在場，所以不關他的事。'],
      [['Is the boss in a good mood?', '老闆心情好嗎？'], ['Wear a helmet.', '戴頂頭盔吧。'], ['心情很差', '心情很好', '他在工地'], 'No. Be careful.', '要戴頭盔才好見他：他在發脾氣。'],
      [['Can we have a longer break?', '可以休息長一點嗎？'], ['The line starts at one.', '生產線一點開動。'], ['不可以', '可以', '一點才休息'], 'No. Be back at one.', '開工時間沒有變，即是不加長。']] }
  });
})(window.ENG_ROUTE);
/* 第 101、102 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.points[n] = m.pc; R.amounts[n] = m.am; R.hints[n] = m.im; };

  /* ═════ 第 101 站 農場 ═════ */
  S(101, {
    st: { n: '農場', can: '看得懂食物標籤、農場來信和動物新聞；知道一隻蛋、一杯奶由哪裏來', st: [105], art: 's101',
      more: ['一撇，由一個農夫變成幾個農夫', '一打、半打、幾十隻', '他說「沒有麪包了」，其實想你做什麼'] },
    tr: { n: '動物變動作', idea: '動物的名字可以變成動作。想一想那隻動物平日怎樣：狼吃得很急、鸚鵡只會照着說、鴨子把頭一低。人做同一件事，就用牠的名字。',
      ex: ['He *wolfed* down the pie in ten seconds.', '狼吃東西又快又急：狼吞虎嚥。', 'in ten seconds'],
      l: [
        { n: '吃飯和走路', s: [
          ['She *ducked* and the ball flew over her head.', '她把頭一低，球就在頭上飛過。', ['低下頭', '跳起來', '接住'], 'over her head', '鴨子會把頭伸進水裏：很快地低頭。'],
          ['The boys *horsed* around until a lamp broke.', '幾個男孩一直打打鬧鬧，直到打破一盞燈。', ['打鬧', '讀書', '排隊'], 'until a lamp broke', '像小馬那樣亂跑亂跳。'],
          ['We *pigged* out on cake and could not move.', '我們猛吃蛋糕，吃到動不了。', ['大吃', '節食', '分給別人'], 'could not move', '像豬那樣吃：吃得太多。'],
          ['He *hared* off down the road to catch the bus.', '他沿路飛奔去追巴士。', ['飛奔', '慢慢走', '坐下來'], 'to catch the bus', 'hare 是野兔，跑得極快。'],
          ['The path *snakes* up the hill, left and right.', '小路左彎右彎，一直上山。', ['彎彎曲曲地走', '筆直地走', '斷開'], 'left and right', '蛇走路不會走直線。'],
          ['She *squirrels* away a little money every week.', '她每星期都悄悄存一點錢。', ['藏起來', '花光', '借來'], 'every week', '松鼠會把果仁一粒粒收起。']] },
        { n: '對別人做的事', s: [
          ['Reporters *hounded* the singer day and night.', '記者日夜追着那位歌手不放。', ['緊追不放', '保護', '讚賞'], 'day and night', 'hound 是獵犬：一直跟着獵物。'],
          ['He only *parrots* what his boss says.', '他只會照着老闆的話說。', ['照着說', '反對', '寫下'], 'what his boss says', '鸚鵡會說話，但不明白意思。'],
          ['My son *badgered* me for a phone until I said yes.', '兒子一直纏着我要電話，直到我答應。', ['不停地纏着', '感謝', '欺騙'], 'until I said yes', 'badger 是獾，咬住就不放口。'],
          ['She *ferreted* out the truth after a month of questions.', '她問了一個月，終於把真相找了出來。', ['翻找出來', '隱瞞', '忘記'], 'a month of questions', 'ferret 是雪貂，會鑽進洞裏找兔子。'],
          ['What is *bugging* you? You have not smiled all day.', '什麼令你心煩？你整天沒有笑過。', ['令人心煩', '逗人開心', '照顧'], 'have not smiled all day', '小蟲在耳邊飛來飛去：煩人。'],
          ['He is *fishing* for compliments: "Is my singing really that bad?"', '他想人讚他：「我唱得真的那麼差嗎？」', ['引人說出來', '不要', '計算'], 'Is my singing really that bad?', '拋下魚餌，等你上釣說一句「不差」。']] }] },
    tx: [
      { k: 'eggbx', t: '雞蛋盒裏的話', from: 'HOLLOW LANE FARM', head: 'Twelve Good Eggs', on: 'Best before 14 April', band: 'FREE RANGE', b: `
S These eggs|V come|- from hens that walk about outside.=這些蛋，來自在外面走來走去的雞。
S They|V eat|O grass, seeds|- and,|M once,|O my sandwich.=牠們吃草、種子，還有一次吃了我的三明治。

S Two eggs|V may look|C different.=有兩隻蛋可能不一樣。
S One|V is|C blue.|S That|V is|C not paint.|S That|V is|C Gloria.=一隻是藍色。那不是油漆，是 Gloria 生的。

V Keep|O them|C cool.|V Eat|O them|M before the date on the *lid*.=放在涼的地方，在蓋上的日期之前吃。
- Not sure if an egg is *fresh*?|V Put|O it|A in water.|S A good egg|V *sinks*.=不肯定蛋是否新鮮？放進水裏，好的蛋會沉。

S Our hens|V stop laying|M in the dark weeks of winter.=冬天日照短的幾個星期，我們的雞會停止下蛋。
S We|V do not turn|O the lights|A on|N to make them work.=我們不會開着燈逼牠們工作。
S Everyone|V needs|O a holiday.=人人都需要放假。`,
        w: [['lid', 81, ['蓋', '底部', '收據'], 'the date on', '日期印在盒的哪裏？打開時掀起的那一塊。'], ['fresh', 99, ['新鮮', '免費', '結冰'], 'A good egg', '放進水試一試，好的會沉：試它夠不夠新鮮。'], ['sinks', 1, ['沉下去', '浮起來', '變藍'], 'Put it in water', 'sink 是沉：跟片場那條鯊魚一樣，去到水底。']],
        q: [['藍色的蛋是什麼回事？', 'Gloria 生的蛋就是藍色', '塗了油漆', '已經壞了', 3], ['怎樣知道蛋是否新鮮？', '放進水裏看它沉不沉', '聞一聞', '搖一搖', 5], ['冬天為什麼少了蛋？', '讓雞休息，不開燈逼牠們', '雞去了旅行', '雞生病了', 7]] },
      { k: 'talk', t: '羊又過來了', av: 'granny', pic: 'dog door', vo: 'gf', b: `
A>- Good morning, Bert.|S Your sheep|V are|A in my garden|M again.=早，Bert。你的羊又在我花園裏。
B>- Are they?|- How many?=是嗎？有多少隻？
A>- All of them.=全部。
B>- Ah.|S That|V 's|C the *gate*.|S It|V doesn't shut|D properly.=啊，是那道閘，關不好。
A>S You|V said|O that|M in March.=你三月已經這樣說。
B>S I|V 've been|C busy.=我一直很忙。
A>S They|V 've eaten|O my roses.=牠們吃了我的玫瑰。
B>- Which ones?=哪些玫瑰？
A>- The *prize* ones.|- The ones for the show.=得獎的那些，準備參展的。
B>- Oh dear.|V Would|S you|V like|O some wool?=糟了。你想要一點羊毛嗎？
A>S I|V 'd like|O a *fence*, Bert.=我想要一道圍欄，Bert。
B>- Right.|- A fence.|- And maybe|O some eggs?=好，圍欄。那要不要一些蛋？
A>- ... How many?=……有多少？`,
        w: [['gate', 22, ['閘門', '羊欄的草', '狗'], 'doesn\'t shut', '關不好，羊才走得出來：一道閘。'], ['prize', 5, ['得獎的', '便宜的', '紅色的'], 'for the show', '拿去參展的花，是最好的那些。跟 price 差一個字母。'], ['fence', 32, ['圍欄', '羊毛衣', '道歉'], 'sheep are in my garden', '她要一樣東西，令羊過不來。']],
        q: [['羊為什麼走得過去？', '閘關不好', '有人放牠們', '牠們會跳', 3], ['羊吃了什麼？', '準備參展的玫瑰', '蛋', '三明治', 8], ['最後一句「有多少？」是什麼意思？', '她肯談條件了', '她很生氣', '她在數羊', 12]] },
      { k: 'mail', t: '來農場住一星期之前', from: 'Joan and Pete, Lower Barn', sub: 'Before you come to help', pic: 'boots sun', b: `
- Dear Kai,=Kai：
S We|V are|C glad|N you want to spend a week with us.=你肯來住一星期，我們很高興。
S You|V wrote|N that you love animals and peace and quiet.=你信裏說，你喜歡動物，也喜歡清靜。
S We|V have|O the first.=第一樣我們有。
S The day|V begins|M at five.|S The *rooster*|V will wake|O you|M at four,|- to be sure.=一天由五點開始。公雞四點就會叫醒你，以防萬一。
V Bring|O old clothes and boots.|S White shoes|V will not stay|C white.=帶舊衣服和靴子。白鞋不會一直是白的。
S You|V will feed|O the pigs, collect the eggs and help with the hay.=你要餵豬、收雞蛋、幫忙搬乾草。
V Never stand|A behind the horse.|S She|V is|C kind,|- but|S she|V *kicks*.=千萬不要站在馬後面。牠很和善，但會踢人。
S There|V is|C no signal|A in the house.|S There|V is|C a little|A on top of the hill, beside the bull.=屋裏沒有電話訊號。山頂有一點點，就在公牛旁邊。
S Dinner|V is|C at six, and there is always *plenty*.=六點吃晚飯，每次都有很多。
- Joan and Pete=Joan 和 Pete`,
        w: [['rooster', 5, ['公雞', '鬧鐘', '爸爸'], 'will wake you at four', '農場裏，天未亮就叫的是什麼？'], ['kicks', 93, ['踢', '親吻', '睡覺'], 'Never stand behind the horse', '不可以站在馬後面：會被踢。'], ['plenty', 22, ['很多', '植物', '一片'], 'always', '做完一天農活，晚飯一定管飽。']],
        q: [['「第一樣我們有」是什麼意思？', '有動物，但不清靜', '兩樣都有', '什麼也沒有', 3], ['為什麼不要穿白鞋？', '會弄髒', '馬會怕', '不夠暖', 5], ['哪裏有電話訊號？', '山頂，公牛旁邊', '屋裏', '豬欄', 8]] },
      { k: 'news', t: '有名字的牛，多一點奶', head: 'Call Her Daisy, Get More Milk', pic: 'cowname', b: `
S Two scientists in the north of England|V asked|O 516 dairy farmers|O some simple questions.=英格蘭北部兩位科學家，問了 516 位奶農一些簡單的問題。
S One of them|V was:|V do|S you|V call|O your cows|- by name?=其中一條是：你會叫牛的名字嗎？

S Almost half|V said|C yes.=差不多一半人說會。
S Their cows|V gave|O more milk,|- about 258 *litres* more in a year.=他們的牛奶量較多，一年大約多 258 升。
S That|V is|C almost three cups|M every day.=即是每天多了差不多三杯。

- So|V is|S it|C the name?|- Not really.=那麼，是因為名字嗎？不是。
S A farmer who knows a cow's name|V also knows|O the cow.=叫得出牛名的農夫，也認識那隻牛。
S He|V speaks|- to her.|S He|V sees|N when something is wrong.=他會跟牠說話，看得出牠有什麼不妥。

S Cows that are afraid of people|V give|O less milk.|S Fear|V *holds it back*.=怕人的牛奶量會少，恐懼令奶出不來。
S A calm cow|V is|C a good cow.=牛放鬆了，奶就多。

S The study|V *came out*|M in January 2009.=這項研究在 2009 年 1 月發表。
S It|V did not ask|O the cows.=它沒有問過牛的意見。`,
        w: [['litres', 97, ['升', '文學', '一點點'], 'more milk|258', '數牛奶用的單位。美國串 liters。'], ['holds it back', 7, ['擋住', '放出來', '抱住'], 'less milk', '害怕的牛，奶少了：恐懼把奶擋住。'], ['came out', 7, ['發表', '出門', '開花'], 'The study', '一項研究或者一本書，讓大家看得到。']],
        q: [['多少農夫會叫牛的名字？', '差不多一半', '全部', '516 個', 2], ['為什麼有名字的牛多一點奶？', '農夫認識牠、照顧得好', '名字有魔法', '吃得比較多', 6], ['什麼會令奶變少？', '牛怕人', '名字太長', '冬天', 8]] },
      { k: 'feat', t: '過關：打不贏的鳥', from: 'STRANGE HISTORY', head: 'The Birds That Beat an Army', sub: 'Two machine guns. Ten thousand bullets. One very fast enemy.', by: 'Moira Penhall', pic: 'emuwar', pull: 'They did not even know there was a war.', b: `
M In 1932,|S farmers in Western Australia|V had|O a problem with long legs.=1932 年，西澳的農夫有一個長腿的難題。
S About twenty thousand emus|V walked|A into their wheat.=大約二萬隻鴯鶓走進他們的麥田。
S An emu|V is|C a bird as tall as a man.|S It|V cannot fly,|- but|S it|V can run|M at fifty kilometres an hour.=鴯鶓是一種跟人一樣高的鳥，不會飛，但跑得到時速五十公里。

S Many of the farmers|V had been|C soldiers.|S They|V asked|- for machine guns.=很多農夫當過兵。他們要求用機槍。
S The army|V sent|O Major Meredith, two men, two guns and ten thousand *bullets*.=軍隊派了 Meredith 少校、兩個士兵、兩支槍和一萬發子彈。

M On the second of November,|S they|V found|O about fifty birds.=11 月 2 日，他們找到大約五十隻。
S The emus|V split up|A into small groups|- and|V ran.=鴯鶓分成一小羣一小羣，跑了。
M Two days later,|S about a thousand|V came|A near a dam.|S The gun|V fired|- for a moment|- and|V *jammed*.=兩天後，大約一千隻走近水壩。機槍響了一陣，就卡住了。

M Next|S they|V put|O a gun|A on a truck.=接着，他們把機槍裝上貨車。
S The truck|V could not catch|O the birds.|S The ride|V was|C so rough|N that nobody could shoot.=貨車追不上那些鳥，路又顛簸得沒有人能開槍。

M In December,|S the soldiers|V went|A home.=十二月，士兵回家了。
S The major|V reported|O 986 dead birds and 9,860 bullets: exactly ten each.=少校報告說：打死 986 隻，用了 9,860 發子彈，每隻剛好十發。
S Nobody|V counted|O the other nineteen thousand.=其餘的一萬九千隻，沒有人數。

S The emus|V stayed.|S They|V did not even know|N there was a war.=鴯鶓留了下來。牠們根本不知道打過仗。
S They|V had|O one more *advantage*.|S The emu|V stands|A on Australia's coat of arms, next to the kangaroo.=牠們還有一個優勢：澳洲的國徽上，袋鼠旁邊就站着一隻鴯鶓。`,
        w: [['bullets', 5, ['子彈', '頭盔', '貨車'], 'two guns', '帶了槍，還要帶一萬發什麼？'], ['jammed', 22, ['卡住了', '塗果醬', '打中了'], 'fired for a moment', '響了一陣，就不再響：機件卡住。'], ['advantage', 22, ['優勢', '冒險', '年紀'], 'one more', '牠們跑得快，又在國徽上：對牠們有利的事。']],
        q: [['農夫為什麼要求用機槍？', '鴯鶓走進麥田', '要打仗', '想練習射擊', 1], ['把槍裝上貨車，結果怎樣？', '追不上，也開不到槍', '大勝', '貨車沉了', 9], ['文章用什麼語氣寫？', '帶點取笑', '非常悲傷', '教人用槍', 13]] }
    ],
    wd: [
      { n: '田和倉', w: ['agricultural|C|農業的|It is an agricultural country.|那是個農業國家。', 'organic|C|有機的|Organic carrots are not always pretty.|有機紅蘿蔔不一定好看。', 'grain|O|穀物；一粒|The mice ate half the grain.|老鼠吃掉了一半穀物。', 'acre|O|英畝|He bought an acre of mud.|他買了一英畝爛泥地。', 'fertile|C|肥沃的|The land by the river is fertile.|河邊的土地很肥沃。', 'orchard|A|果園|We ate lunch in the orchard.|我們在果園吃午飯。', 'hay|O|乾草|The hay must be kept dry.|乾草要保持乾爽。', 'barn|A|穀倉|A family of owls lives in the barn.|穀倉裏住了一家貓頭鷹。'] },
      { n: '一羣一羣', w: ['cattle|S|牛（總稱）|The cattle came home by themselves.|牛自己走回家。', 'deer|S|鹿|A deer looked in at the window.|一隻鹿往窗裏看。', 'herd|S|牛羣；獸羣|The herd follows the oldest cow.|牛羣跟着最老的那隻牛。', 'flock|S|羊羣；鳥羣|A flock of birds covered the roof.|一羣鳥蓋滿了屋頂。', 'lamb|S|小羊|The lamb thinks she is a dog.|那隻小羊以為自己是狗。', 'livestock|S|牲口|All livestock must wear a number.|所有牲口都要戴編號。', 'pasture|A|牧場；草地|The horses are out in the pasture.|馬在外面草地上。', 'wool|O|羊毛|This jumper is pure wool.|這件毛衣是純羊毛的。'] },
      { n: '多不多，常不常', w: ['seasonal|C|季節性的|It is seasonal work, only in autumn.|那是季節工，只在秋天做。', 'frequent|C|頻繁的|Take frequent breaks.|要經常休息。', 'casual|C|隨意的；臨時的|It is a casual dinner. Wear anything.|是頓隨意的晚飯，穿什麼都可以。', 'moderate|C|適中的|A moderate wind is good for drying hay.|風力適中，最適合曬乾草。', 'abundant|C|豐富的|Fish were abundant here once.|這裏以前有很多魚。', 'distinct|C|明顯不同的|Each cheese has a distinct smell.|每種芝士都有獨特的氣味。', 'ideal|C|理想的|This is an ideal place to do nothing.|這裏最適合什麼也不做。', 'diverse|C|各式各樣的|The menu is diverse: ten kinds of potato.|餐牌很豐富：十款薯仔。'] },
      { n: '看風景', w: ['beneath|A|在…下面|The dog sleeps beneath the tractor.|那隻狗睡在拖拉機下面。', 'creek|A|小溪|The children swim in the creek.|孩子在小溪裏游泳。', 'meadow|A|草原|Wild flowers fill the meadow.|草原上開滿野花。', 'tropical|C|熱帶的|She grows tropical fruit in a glass house.|她在玻璃屋裏種熱帶水果。', 'selection|O|選擇；精選|We have a selection of local cheese.|我們有精選的本地芝士。', 'diversity|S|多樣性|Diversity keeps the soil healthy.|種得多樣，泥土才健康。', 'naturally|D|自然地；當然|The colour comes naturally.|那種顏色是天然的。', 'sake|O|為了…的緣故|He moved here for the sake of his lungs.|他為了自己的肺搬來這裏。'] }
    ],
    pc: { t: '小小一撇', tip: ['一撇有兩個用處', '一撇（撇號）有時說「誰的」，有時代替沒有寫出來的字母：it\'s 是 it is。先試讀做 is，通就是它；不通，就是「誰的」。'], s: [
      ['A clever dog knows it*\'*s master.', '聰明的狗知道自己才是主人。', ['狗覺得自己是主人', '狗認得主人', '主人很聰明'], 'A clever dog knows its master.', '聰明的狗認得自己的主人。', 'it\'s 是 it is：牠就是主人。its 才是「牠的」。'],
      ['My neighbour*\'*s cows ate the corn.', '我鄰居的牛吃了粟米。', ['一個鄰居的牛', '幾個鄰居的牛', '鄰居吃了粟米'], 'My neighbours\' cows ate the corn.', '我幾個鄰居的牛吃了粟米。', '一撇在 s 前面：一個人的。在 s 後面：幾個人的。'],
      ['The horse*\'*s outside.', '那匹馬在外面。', ['馬在外面', '外面有很多馬', '馬的外面'], 'The horses outside.', '外面那些馬。', '這裏的 \'s 是 is：一匹馬，在外面。'],
      ['We*\'*ll feed the pigs.', '我們會去餵豬。', ['我們會餵', '好吧，你去餵', '我們的豬吃飽了'], 'Well, feed the pigs.', '好吧，去餵豬吧。', 'we\'ll 是 we will。沒有一撇，well 是「好吧」。'],
      ['Slow*:* children crossing.', '慢駛：有小孩過路。', ['叫司機開慢一點', '小孩走得慢', '小孩開慢車'], 'Slow children crossing.', '走得慢的小孩在過路。', '冒號把 slow 分開：是對司機說的。'],
      ['No dogs*,* please.', '請不要帶狗。', ['叫你不要帶狗來', '沒有狗討人喜歡', '請給我一隻狗'], 'No dogs please.', '沒有一隻狗討人喜歡。', '有逗號，please 是「請」；沒有，它就變成動詞「討好」。']] },
    am: { t: '雞蛋有幾隻', u: 'egg', tip: ['一打是十二', '買蛋、買麪包，英文愛用「打」：a dozen 是十二，half a dozen 是六。後面有 s 又沒有數字，dozens of，就是幾十、很多。'], s: [
      ['She sold *a dozen* eggs.', '她賣了一打蛋。', ['g24:2', 'g24:12', 'g24:22'], 1, 'a dozen 是十二。'],
      ['*A couple of* eggs were broken.', '有兩隻蛋打破了。', ['g12:2', 'g12:6', 'g12:11'], 0, 'a couple 是兩個左右。不一定是夫婦。'],
      ['I need *half a dozen* for the cake.', '做蛋糕要半打。', ['g12:3', 'g12:6', 'g12:12'], 1, '十二的一半：六隻。'],
      ['*Not a single* egg was blue.', '沒有一隻蛋是藍色。', ['g12:0', 'g12:1', 'g12:12'], 0, 'single 是一個，但前面有 not：連一個也沒有。'],
      ['*Every other* egg was brown.', '每隔一隻，就有一隻是啡色。', ['g12:1', 'e12:6', 'g12:12'], 1, 'every other 是隔一個：啡、白、啡、白。'],
      ['There were *dozens of* eggs under the hay.', '乾草下面有幾十隻蛋。', ['g40:3', 'g40:12', 'g40:36'], 2, 'dozens 有 s：好幾打，幾十隻。']] },
    im: { t: '其實想你幫手', tip: ['說一件事，想你做一件事', '人不好意思開口，就說出一件事實：「沒有麪包了。」「我的杯空了。」問自己：我可以做什麼，令這件事解決？那就是他想你做的。'], s: [
      [['I am making tea.', '我在泡茶。'], ['My cup is empty.', '我的杯空了。'], ['我也想要一杯', '我不喝茶', '杯子洗好了'], 'Please make me some too.', '你在泡茶，他說杯空了：想你順便倒一杯。'],
      [['I am going to the village.', '我去村裏一趟。'], ['We have no bread.', '我們沒有麪包了。'], ['買麪包回來', '我不餓', '村裏沒有麪包'], 'Please buy some bread.', '你要出門，他提起麪包：叫你買。'],
      [['What a lovely morning!', '早上天氣真好！'], ['The cows are waiting to be milked.', '牛還等着擠奶。'], ['快來幫忙工作', '牛也喜歡好天氣', '今天不用擠奶'], 'Come and help me.', '你在欣賞天氣，他提醒你還有工作。'],
      [['I am free on Saturday.', '我星期六有空。'], ['My roof is leaking.', '我的屋頂漏水。'], ['星期六來幫我修', '星期六會下雨', '我星期六沒有空'], 'Can you come and fix it?', '你說有空，他說有麻煩：想你來幫手。'],
      [['This box is not heavy.', '這個箱不重。'], ['There are three more in the truck.', '車上還有三個。'], ['其餘的也請你搬', '那三個很輕', '箱子不見了'], 'Please carry those too.', '你說不重，他就告訴你還有：想你一起搬。'],
      [['Shall I close the gate?', '要關閘嗎？'], ['The pigs are very fast.', '那些豬跑得很快。'], ['要，快點關', '不用關', '豬在比賽'], 'Yes, and be quick.', '豬跑得快，不關閘就全部走掉。']] }
  });

  /* ═════ 第 102 站 國會 ═════ */
  S(102, {
    st: { n: '國會', can: '看得懂一條法案、投票結果和議員的回信；分得出誰支持、誰反對、誰在避開問題', st: [106], art: 's102',
      more: ['兩個逗號，令所有議員都遲到', '贏兩票，還是只有兩票', '他答了很多，但沒有答你'] },
    tr: { n: '綠燈字和紅燈字', idea: '說一條法案過不過，動詞只有兩邊：綠燈（approve、back、pass）和紅燈（reject、block、scrap）。遇到不識的，看後面發生什麼：開始做了，還是停了？',
      ex: ['The town *scrapped* the plan and kept the park.', '公園保住了，計劃怎樣？取消了：紅燈。', 'kept the park'],
      l: [
        { n: '綠燈：通過、支持', s: [
          ['The members *approved* the plan, and work began the next day.', '議員批准了計劃，第二天就開工。', ['批准', '否決', '延遲'], 'work began the next day', '第二天就開工：綠燈。'],
          ['She *backed* the bill and asked her friends to vote for it.', '她支持那條法案，還叫朋友投贊成票。', ['支持', '退回', '反對'], 'vote for it', 'back 是背：站在你背後撐你。'],
          ['The court *upheld* the law, so nothing changes.', '法院維持那條法例，所以一切不變。', ['維持', '推翻', '重寫'], 'nothing changes', 'up＋held：托住它，不讓它跌。'],
          ['Three more states *adopted* the rule this year.', '今年再有三個州採用這條規則。', ['採用', '領養', '取消'], 'Three more', '不是領養孩子：把規則拿來自己用。'],
          ['The paper *endorsed* him: "Vote for Bell," it said.', '那份報紙公開支持他，寫着：「請投 Bell 一票。」', ['公開支持', '控告', '訪問'], 'Vote for Bell', '叫人投他：公開說支持。'],
          ['Both sides *ratified* the deal, and the war was over.', '雙方正式批准協議，戰爭結束了。', ['正式批准', '撕毀', '忽略'], 'the war was over', '簽了還要正式確認，才算數。']] },
        { n: '紅燈：不准、取消', s: [
          ['The president *vetoed* the bill, so it did not become law.', '總統否決了法案，所以它沒有成為法律。', ['否決', '簽署', '朗讀'], 'did not become law', '一個人說不，就停了：紅燈。'],
          ['Angry farmers *blocked* the new road for a year.', '憤怒的農夫阻止那條新路，拖了一年。', ['阻止', '修築', '使用'], 'Angry', 'block 是一大塊東西擋在路中間。'],
          ['They *repealed* the old hat law. You may now wear what you like.', '他們廢除了舊的帽子法，現在你愛戴什麼都可以。', ['廢除', '重複', '加強'], 'may now wear what you like', '由不准變成准：舊法律沒有了。'],
          ['The judge *overturned* the decision and set him free.', '法官推翻那個決定，放他走。', ['推翻', '同意', '翻譯'], 'set him free', 'over＋turn：把它反過來。'],
          ['The offer was *rejected*: not one hand went up.', '那個提議被否決：沒有一個人舉手。', ['拒絕', '接受', '修改'], 'not one hand went up', '沒有人舉手：紅燈。'],
          ['The vote was *postponed* until May because of the storm.', '因為風暴，投票延到五月。', ['延期', '取消', '提早'], 'until May', '不是取消，是推後：黃燈。']] }] },
    tx: [
      { k: 'billx', t: '讓店員坐下的法案', from: 'CITY OF BRACKEN', head: 'The Shop Chairs Bill', no: 'Bill 27', heads: ['1  Name', '2  Chairs', '3  Money', '4  Start'], cut: [4], add: [5], b: `
S This law|V will be called|C the Shop Chairs Act.=這條法律叫做《店員座椅法》。

S Every shop|V *shall* give|O each worker|O a chair.=每間店舖都必須給每位員工一張椅。
S A worker|V may sit|D whenever there is no customer to serve.=沒有客人要招呼的時候，員工可以坐下。
S "Chair"|V means|O a seat with a back.|S A box|V is not|C a chair.=「椅」指有靠背的座位。箱子不算椅。
S A worker who sits for too long|V may lose|O the chair.=坐得太久的員工，可能會失去椅子。
S A manager|V may not remove|O the chair|- as a *punishment*.=經理不可以拿走椅子當作懲罰。

S A shop that breaks this law|V must pay|O a fine|- of $200 a day.=違反這條法律的店舖，每天要罰款二百元。
S The money|V will go|- to a fund for tired feet.=這筆錢會撥入「累腳基金」。

S This law|V *takes effect*|M on 1 January.=這條法律由 1 月 1 日起生效。`,
        w: [['shall', 8, ['必須', '可能', '貝殼'], 'Every shop', '法律裏的 shall 不是「將會」，是一定要做。'], ['punishment', 22, ['懲罰', '獎品', '修理'], 'may not remove', '拿走椅子，令人不好受：懲罰。'], ['takes effect', 7, ['生效', '拿走', '受傷'], 'on 1 January', '由那一天開始，法律算數。']],
        q: [['什麼時候可以坐？', '沒有客人的時候', '整天', '只有午飯時間', 2], ['給員工一個箱子坐，可以嗎？', '不可以，箱子不算椅', '可以', '要經理同意', 3], ['刪走的是哪一條？', '坐太久會失去椅子', '每天罰二百元', '1 月 1 日生效', 4]] },
      { k: 'talk', t: '新議員第一天', av: 'guard', pic: 'chair question', vo: 'mf', b: `
A>- Excuse me.|C Where|V do|S I|V sit?=請問，我坐哪裏？
B>- Are you new?|- Row six.|- Next to the man who is *asleep*.=你是新來的？第六行，在那個睡着的人旁邊。
A>- Is he all right?=他沒事吧？
B>S He|V 's|C fine.|S He|V 's|C very *experienced*.=沒事，他經驗豐富。
A>- When|V do|S we|V vote?=我們什麼時候投票？
B>M When the bell rings.|S You|V have|O eight minutes.=鐘聲響起的時候。你有八分鐘。
A>- To think?=去想？
B>- To run.|S The café|V is|A on the other side.=去跑。餐廳在另一邊。
A>- And|C how|V do|S I|V know|O which way to vote?=那我怎麼知道該投哪一邊？
B>S Your party|V will tell|O you.|- Or|S your *conscience*.=你的黨會告訴你，或者你的良心。
A>- And|M if they don't agree?=如果兩邊意見不同呢？
B>- Then|S it|V 's|C a long eight minutes.=那這八分鐘就很長了。`,
        w: [['asleep', 41, ['睡着了', '遲到', '生氣'], 'Is he all right?', '新議員問他有沒有事：一動不動，睡着了。'], ['experienced', 22, ['經驗豐富', '身體不好', '第一次來'], "He's fine", '見慣了，所以睡得着：做了很久。'], ['conscience', 15, ['良心', '科學', '司機'], 'Your party will tell you', '不是別人叫你，是你心裏知道什麼是對。']],
        q: [['鐘響之後有多久？', '八分鐘', '六分鐘', '一小時', 5], ['為什麼要跑？', '餐廳離得遠', '有火警', '搶座位', 7], ['最後一句是什麼意思？', '要自己選，很難', '投票要很久', '鐘壞了', 11]] },
      { k: 'mail', t: '議員的回信', from: 'Office of Gordon Pike', sub: 'Re: When will the bus stop get a roof?', pic: 'bus umbrella', b: `
- Dear Mrs Adeyemi,=Adeyemi 太太：
- Thank you|- for your letter about the bus stop.=多謝你來信談到巴士站。
S I|V share|O your feelings about rain.=對於下雨，我和你有同感。
S I|V have always been|C a strong friend of buses.=我一直是巴士的好朋友。
S My father|V took|O one|M in 1974.=家父在 1974 年坐過一次。
S This|V is|C an important question,|- and|S it *deserves* a full answer.=這是個重要的問題，值得詳細回答。
S We|V are looking|- at all the *options*.=我們正在研究所有方案。
S A report|V will be written|M in due course.=適當時候會有一份報告。
S I|V hope|N that this answers your question.=希望這能解答你的問題。
- Yours,=此致
- Gordon Pike=Gordon Pike
- PS|- Vote Pike on 5 May!|S I|V *enclose*|O a free pen.=又及：5 月 5 日請投 Pike 一票！附上免費原子筆一枝。`,
        w: [['deserves', 22, ['值得', '沙漠', '拒絕'], 'an important question', '問題重要，所以應該有詳細答案。'], ['options', 5, ['選擇', '意見', '眼鏡'], 'looking at all', '有幾個做法可以揀。跟 opinion 差幾個字母。'], ['enclose', 5, ['附上', '關閉', '要求'], 'a free pen', '信封裏面，除了信還有一枝筆。']],
        q: [['她本來問什麼？', '巴士站什麼時候有上蓋', '巴士票價', '選舉日期', 1], ['信裏有沒有答她？', '沒有', '有：5 月 5 日', '有：1974 年', 7], ['哪一句最有用？', '一句也沒有', '家父坐過巴士', '研究所有方案', 8]] },
      { k: 'news', t: '議長椅上的寶寶', head: 'Order! The Baby Is Drinking', pic: 'babyspk', b: `
M On 21 August 2019,|S members of New Zealand's parliament|V were arguing|- about the price of petrol.=2019 年 8 月 21 日，紐西蘭國會的議員正在爭論油價。
S The man who keeps *order* there|V is called|C the Speaker.=在那裏維持秩序的人，叫做議長。
M That day,|S he|V had|O a baby|A in his arms.=那一天，他懷裏抱着一個寶寶。

S The baby|V was|C about six weeks old.=寶寶大約六星期大。
S His father, Tamati Coffey,|V was|C a member too|- and|V had just come|A back to work.=爸爸 Tamati Coffey 也是議員，剛剛復工。
S The Speaker, Trevor Mallard,|V offered|O to hold him.=議長 Trevor Mallard 主動說可以幫忙抱。
S He|V gave|O him|O a bottle of milk,|- and|V went on *running* the debate.=他一邊餵奶，一邊繼續主持辯論。

M Later|S he|V wrote|A online.|S The big chair|V is usually|C only for the person in charge, he said.=後來他在網上寫道，這張大椅平時只給主持的人坐。
M But today|S a VIP|V had joined|O him.=但今天有一位貴賓加入。

M Since 2017,|S parents|V have been|C *freer*|N to bring babies into the room.=2017 年起，父母帶嬰兒進會議廳寬鬆了。
S The baby|V did not vote.|S He|V finished|O his milk.=寶寶沒有投票。他把奶喝光了。`,
        w: [['order', 8, ['秩序', '點菜', '訂單'], 'The man who keeps', '一大羣人在吵，有個人要維持什麼？'], ['running', 8, ['主持', '跑步', '流動'], 'went on|the debate', '他坐着，沒有跑：run 一個會議是主持。'], ['freer', 14, ['更自由', '免費', '更害怕'], 'to bring babies', 'free 是自由，-er 是更加：規則放寬了。']],
        q: [['議長的工作是什麼？', '維持秩序、主持辯論', '照顧嬰兒', '訂油價', 1], ['「貴賓」是誰？', '那個寶寶', '寶寶的爸爸', '一位總統', 8], ['2017 年之後有什麼改變？', '帶嬰兒進去比較容易', '寶寶可以投票', '不准飲奶', 9]] },
      { k: 'feat', t: '過關：媽媽的一封信', from: 'ONE DAY IN HISTORY', head: 'The Letter in His Pocket', sub: 'Half a country was waiting for one young man to say one small word.', by: 'Ruth Ansell', pic: 'burnl', pull: 'Be a good boy.', b: `
M In August 1920,|S women in most of America|V still could not vote|- for president.=1920 年 8 月，美國大部分地方的女性仍然不能投票選總統。
S A change to the Constitution, the country's highest law,|V needed|O thirty-six states.|S Thirty-five|V had said|C yes.=要修改國家最高的法律「憲法」，需要三十六個州同意。三十五個已經說好。
S Everyone|V looked|A at Tennessee.=所有人都望着田納西州。

S Roses|V told|O you|N who was on which side.=看玫瑰，就知道誰站在哪一邊。
S Yellow|V meant|C yes.|S Red|V meant|C no.=黃色是贊成，紅色是反對。
S Harry Burn|V was|C twenty-four, the youngest man in the room.|S He|V wore|O a red one.=Harry Burn 二十四歲，是會議廳裏最年輕的人。他戴的是紅玫瑰。

S He|V also had|O a letter|A in his pocket.=他口袋裏還有一封信。
S It|V was|C from his mother, Febb.|S It|V had come|M that morning.=是媽媽 Febb 寫的，當天早上才到。
A Among the family news,|S she|V told|O him|N to vote for *suffrage*, the right to vote.=在一堆家常話之間，她叫他支持投票權。
- "Be a good boy," she wrote.=她寫道：「做個好孩子。」

S The first count|V was|C forty-eight to forty-eight.|- A *tie*.=第一次點票，四十八對四十八，打成平手。
S They|V counted|M again.|S It|V was still|C a tie.=再點一次，還是平手。
M Then|S they|V called|O the names|M one last time.|S Harry Burn|V said|O "Aye".=然後最後一次逐個叫名。Harry Burn 說：「贊成。」

S It|V was|C so quick|N that people were not sure they had heard it.=他答得太快，大家都不肯定有沒有聽錯。
S One small word|V had opened|O the door|- for millions of women.=一個小小的字，替幾百萬女性打開了門。

M The next day|S he|V *explained* himself.=第二天，他解釋了自己的決定。
S A mother's advice,|S he said,|V is always|C safest|- for her boy to follow.=他說，聽媽媽的話，總是最穩當的。`,
        w: [['suffrage', 5, ['投票權', '受苦', '家務'], 'the right to vote', '逗號後面就是解釋：投票的權利。跟 suffer 無關。'], ['tie', 21, ['平手', '領帶', '大勝'], 'forty-eight to forty-eight', '兩邊一樣多：沒有人贏。'], ['explained', 5, ['解釋', '後悔', '道歉'], 'A mother\'s advice', '下一句就是他的理由。']],
        q: [['他戴紅玫瑰，代表什麼？', '反對', '贊成', '未決定', 5], ['他為什麼改變主意？', '媽媽寫信叫他支持', '同事付錢給他', '他聽錯了', 8], ['他那一票有多重要？', '令第三十六個州通過', '只是多一票', '選出總統', 14]] }
    ],
    wd: [
      { n: '在哪裏開會', w: ['congress|S|國會|Congress meets again in January.|國會一月再開會。', 'senate|S|參議院|The senate sat until midnight.|參議院開會到午夜。', 'commission|S|委員會；佣金|A commission will look into it.|會有委員會調查。', 'federation|S|聯邦；聯會|The federation has six members.|聯邦有六個成員。', 'coalition|S|聯盟；聯合政府|The coalition lasted one winter.|聯合政府只維持了一個冬天。', 'treasury|S|財政部；國庫|The treasury is almost empty.|國庫差不多空了。', 'commonwealth|S|聯邦；共和體|The commonwealth has its own flag.|聯邦有自己的旗。', 'initiative|O|新措施；主動|It was a brave initiative.|那是個大膽的新措施。'] },
      { n: '哪一邊的人', w: ['politician|S|從政者；政客|A politician never forgets a baby.|政客從不忘記親一親嬰兒。', 'republican|S|共和黨人|Her uncle is a republican.|她叔叔是共和黨人。', 'democratic|C|民主的|It was a democratic vote for lunch.|午飯吃什麼，由大家投票決定。', 'progressive|C|進步的；逐步的|The town is small but progressive.|那個鎮很小，但很進步。', 'presidential|C|總統的|The presidential car has thick glass.|總統座駕的玻璃很厚。', 'collective|C|集體的|It was a collective mistake.|那是大家一起犯的錯。', 'supreme|C|最高的|The supreme court has nine judges.|最高法院有九位法官。', 'legitimate|C|正當的；合法的|That is a legitimate question.|那是個合理的問題。'] },
      { n: '講道理', w: ['proposal|S|建議；提案|Your proposal is short. I like it.|你的建議很短，我喜歡。', 'provision|S|條文；供應|There is a provision for sick days.|有一條講病假的條文。', 'controversy|O|爭議|The new logo caused controversy.|新標誌引起爭議。', 'intent|S|意圖|The intent was good.|用意是好的。', 'representation|O|代表|We want equal representation.|我們要有同等的代表。', 'corruption|O|貪污|The paper wrote about corruption.|報紙寫了貪污的事。', 'inquiry|S|調查；查詢|The inquiry lasted two years.|調查進行了兩年。', 'discipline|O|紀律；學科|Voting takes discipline.|投票要有紀律。'] },
      { n: '法律裏的字', w: ['constitutional|C|憲法的|It is a constitutional right.|那是憲法給你的權利。', 'mandatory|C|強制的|Seat belts are mandatory.|必須扣上安全帶。', 'legislative|C|立法的|It has been a slow legislative year.|今年立法進展很慢。', 'administrative|C|行政的|She does administrative work.|她做行政工作。', 'fundamental|C|基本的；根本的|There is one fundamental problem.|有一個根本的問題。', 'considerable|C|相當大的|It took a considerable time.|花了相當長的時間。', 'welfare|O|福利|Animal welfare is on the list.|動物福利也在名單上。', 'implementation|S|實行|Implementation begins in spring.|春天開始實行。'] }
    ],
    pc: { t: '逗號投下的一票', tip: ['兩個逗號之間，可以先拿走', '逗號夾住的一段，是多說一句，拿走也不影響主句。沒有逗號，那一段就是在分「哪一些」，拿走意思就變。'], s: [
      ['The members*,* who were late*,* lost their seats.', '那些議員都遲到，失去了座位。', ['全部議員都遲到', '只有部分議員遲到', '沒有人遲到'], 'The members who were late lost their seats.', '遲到的那些議員，失去了座位。', '有逗號：說的是全部。沒有逗號：只說遲到的那些。'],
      ['No*,* taxes are good.', '不，稅是好的。', ['說話的人覺得稅是好事', '沒有一種稅是好的', '沒有稅就好'], 'No taxes are good.', '沒有一種稅是好的。', '逗號把 No 切開：先不同意你，再說稅好。'],
      ['Stop the car*,* tax officer!', '停車，稅務官！', ['叫稅務官停車', '叫人取消汽車稅', '停車要交稅'], 'Stop the car tax, officer!', '取消汽車稅吧，警官！', '逗號搬一搬，叫的人和停的東西都變了。'],
      ['The minister*,* says the paper*,* is lying.', '報紙說，部長在說謊。', ['部長說謊', '報紙說謊', '部長在看報紙'], 'The minister says the paper is lying.', '部長說，報紙在說謊。', '兩個逗號夾住「報紙說」，拿走它，剩下部長在說謊。'],
      ['The meeting is over*.* Lunch is at one.', '會議完了。一點吃午飯。', ['會議已經結束', '會議一點才開', '邊吃邊開會'], 'The meeting is over lunch, at one.', '會議在一點，邊吃午飯邊開。', '句號一停，over 就是「完了」；沒有停，就是「一邊吃」。'],
      ['I\'m sorry*.* You can\'t vote.', '對不起，你不可以投票。', ['他不讓你投票', '他很同情你', '他也不可以投票'], 'I\'m sorry you can\'t vote.', '你不能投票，我很難過。', '句號之後是命令；沒有句號，是為你難過。']] },
    am: { t: '誰贏了，贏多少', u: 'hand', lab: ['反對', '贊成'], tip: ['by 後面是「差多少」', 'win by two votes 不是只得兩票，是多了兩票。看見 by，就比一比兩條棒，差距才是那個數。'], s: [
      ['It passed *by two votes*.', '以兩票之差通過。', ['b10:10', 'b9:11', 'b2:18'], 1, 'by two 是相差兩票：九對十一。'],
      ['The vote ended in *a tie*.', '投票結果是平手。', ['b10:10', 'b9:11', 'b2:18'], 0, 'tie 是平手：兩邊一樣長。'],
      ['She won *by a landslide*.', '她以壓倒性票數勝出。', ['b10:10', 'b9:11', 'b2:18'], 2, 'landslide 是山泥傾瀉：一面倒。'],
      ['*Two-thirds of* the members said yes.', '三分之二的議員贊成。', ['g12:2', 'g12:6', 'g12:8'], 2, '分成三份，要兩份：十二個有八個。'],
      ['*Not all of* the members agreed.', '不是所有議員都同意。', ['g20:0', 'g20:15', 'g20:20'], 1, 'not all 是「不是全部」，不是「全部不」。'],
      ['*Fewer than half* the voters came.', '不夠一半選民來投票。', ['g20:7', 'g20:10', 'g20:16'], 0, 'fewer than half：少過一半。']] },
    im: { t: '他沒有答你', tip: ['答了很多，等於沒有答', '政客最會說別的事。你問加不加稅，他說很愛國。先把你的問題記在心裏，再問：他說的，有沒有一個「是」或者「不」？'], s: [
      [['Will you raise taxes?', '你會加稅嗎？'], ['I love this country.', '我愛這個國家。'], ['會加，但不敢說', '一定不加', '他想移民'], 'Yes, but I will not say it.', '不加稅，早就大聲說「不」了。'],
      [['Did the plan work?', '計劃成功嗎？'], ['We learned a great deal.', '我們學到很多。'], ['失敗了', '非常成功', '他去上課了'], 'No, it failed.', '成功的人會說成績，失敗的人才說學到很多。'],
      [['Are you for the new airport?', '你贊成建新機場嗎？'], ['There are good people on both sides.', '兩邊都有好人。'], ['不想表態', '非常贊成', '機場有兩邊'], 'I do not want to say.', '兩邊都讚，即是哪一邊都不肯站。'],
      [['Will you vote for my bill?', '你會投票支持我的法案嗎？'], ['It has a lovely cover.', '封面很漂亮。'], ['不會', '會', '他想買這本書'], 'No, I will not.', '只讚封面：內容他不喜歡。'],
      [['Did you take the money?', '你有沒有收錢？'], ['My lawyer will speak tomorrow.', '我的律師明天會回應。'], ['現在不敢答', '沒有收過', '錢給了律師'], 'I cannot say no.', '沒有收過，一句「沒有」就完了，不用等律師。'],
      [['How long will the speech be?', '演說會有多長？'], ['Bring a cushion.', '帶個坐墊來。'], ['非常長', '很短', '坐墊免費'], 'Very long.', '要坐墊，即是要坐很久。']] }
  });
})(window.ENG_ROUTE);
