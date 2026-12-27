/* ENG Studio 第十四程教材「好奇心」：第 79–84 站、估字第 79–84 招、閱讀 30 篇、字庫 24 組、照着做 6 課、誰對誰 6 課、隱形字 6 課
   格式同 route.js 一樣（句型 83–88 喺 data.js）。人名、公司、地方都係虛構；真資料寫之前對過兩個來源（下棋機器、Lizzie Magie、Repair Café、百年燈泡、冰棒、便利貼、麥德林扶手電梯、清溪川、639 年音樂會、科隆鋼琴、潘朵拉、銀河嘅名）
   文件多咗六款：rules 桌遊規則（cells 人數時間年齡、heads 三段）、fixit 故障表（ic 每行圖、heads 每行毛病）、blue 設計圖（key 圖上號碼、fig 圖）、
     plan 規劃通告（key 地圖圖例、heads）、disc 唱片封套（heads 每首歌、len 長度）、star 星圖（heads 每個名）
   一站一個 S(站號, {…})：st、tr、tx、wd 同之前一樣；
     ac 照着做 { t, tip, s [['英文 *關鍵字*', 中文, [三幅圖], 啱嗰幅係第幾, 解釋]×6] }；圖寫法：'名:資料@x,y,大細,轉幾度'，一幅可以有幾件，畫板 100×100（index.html 嘅 ACP）
     wh 誰對誰 { t, tip, s [[英文, 中文, [動作, 中文], [[圖, 英文, 中文]×3], [邊個做, 做落邊個], 解釋]×6] }
     ik 隱形字 { t, tip, s [['… {講過嘅字} … [冇寫出嚟嘅字]', 中文, [三個選項], 啱嗰個係第幾, 解釋]×6] }；啱嗰個要同 [ ] 入面一樣
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序；改咗英文要補錄音 */
(R => {
  R.acts = {}; R.whos = {}; R.inks = {};
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.acts[n] = m.ac; R.whos[n] = m.wh; R.inks[n] = m.ik; };

  /* ═════ 第 79 站 桌遊 ═════ */
  S(79, {
    st: { n: '桌遊', can: '睇得明遊戲規則：輪到邊個、可以做乜嘢、點樣先算贏；玩到一半嘈起嚟，都知邊個有道理', st: [83], art: 's79',
      more: ['讀完指示，腦入面先有一幅畫', '邊個做、做喺邊個身上？唔好淨係睇次序', '英文會省去講過嘅字，自己補返'] },
    tr: { n: '遊戲入面嚟嘅話', idea: '英文有好多講法由紙牌、骰子同棋盤嚟，傾工作、傾感情都會用。諗一諗嗰個遊戲點樣玩，再睇前後，就知意思。',
      ex: ['I have told you everything. It is *your move*.', 'move 係捉棋嘅一步。我講完喇，而家輪到你決定。', 'I have told you everything'],
      l: [
        { n: '紙牌同骰子', s: [
          ['He smiled, but it was a *bluff*: he had nothing.', '佢笑緊，但嗰個係虛張聲勢：佢手上乜嘢都冇。', ['虛張聲勢', '一個好消息', '生日禮物'], 'he had nothing', '手上冇好牌，仲裝作好有把握：虛張聲勢。'],
          ['Stop hiding things. *Put your cards on the table*.', '唔好再隱瞞喇，坦白講出嚟啦。', ['坦白講出嚟', '收起紙牌', '放低筷子'], 'Stop hiding things', '將手上嘅牌都俾人睇：乜嘢都唔隱瞞。'],
          ['She kept a *poker face*, so nobody knew she was angry.', '佢唔露表情，所以冇人知佢嬲緊。', ['唔露表情', '不停大笑', '滿塊面通紅'], 'nobody knew she was angry', '玩撲克嘅人，唔會俾你睇出佢有乜嘢牌。'],
          ['Do not give up yet. I still have a *trick up my sleeve*.', '先唔好放棄，我仲有一招未用。', ['一招未用嘅妙計', '一件破咗嘅衫', '一隻手錶'], 'Do not give up yet', '衣袖入面收埋咗一張牌：仲有後着。'],
          ['She *holds all the cards*: only she has the key.', '主動權喺佢手上，因為得佢有鎖匙。', ['掌握主動', '買咗好多卡', '雙手好大'], 'only she has the key', '所有好牌都喺佢手上：人哋只可以聽佢嘅。'],
          ['He *rolled the dice* and left his job with no plan.', '佢搏一鋪，冇計劃就辭職。', ['冒險一試', '返屋企瞓覺', '玩咗一晚'], 'with no plan', '擲骰子，唔知會擲出乜嘢：冒險。']] },
        { n: '棋盤同球場', s: [
          ['I have made my offer. The *ball is in your court*, so call me.', '我開咗價，而家輪到你決定，俾我電話啦。', ['輪到你決定', '你打破咗窗', '你要上法庭'], 'I have made my offer|call me', '球到咗你嗰邊：下一步由你走。court 喺呢度係球場。'],
          ['The plan failed. We are *back to square one*.', '計劃失敗咗，我哋要由頭再嚟。', ['由頭再嚟', '返到廣場', '只差一步'], 'The plan failed', '棋子返到第一格：一切重新開始。'],
          ['Talks ended in *stalemate*: neither side would move.', '談判陷入僵局，雙方都唔肯讓步。', ['僵局', '大勝', '一場大雨'], 'neither side would move', '捉棋時冇人行得郁，都冇人贏。'],
          ['Small shops pay more tax. It is not a *level playing field*.', '細舖要交多啲稅，咁樣不公平。', ['公平嘅環境', '平坦嘅草地', '新嘅運動場'], 'Small shops pay more tax', 'level 係平坦嘅。球場斜咗，總有一邊食虧。'],
          ['Nobody expected him to win. He was the *wild card*.', '冇人諗到佢會贏，佢係大家算漏咗嘅人。', ['意料之外嘅人', '兇猛嘅動物', '嬲嘅球迷'], 'Nobody expected him to win', '紙牌嘅「百搭」可以變成任何牌：估唔到佢會點樣。'],
          ['They lost both big customers. It was *game over*.', '佢哋兩個大客都走咗，乜都完喇。', ['完咗', '開始咗', '打成平手'], 'lost both big customers', '遊戲完咗嗰陣，螢幕會出呢兩個字。']] }] },
    tx: [
      { k: 'rules', t: '四座燈塔', from: 'FOUR LIGHTHOUSES', head: 'How to Play', cells: [['PLAYERS', '2–4'], ['TIME', '30 min'], ['AGE', '8+']], heads: ['What is in the box', 'On your turn', 'How to win'], b: `
S A storm|V is coming.|S Each player|V must light|O three lighthouses|M before it arrives.=風暴就嚟到。每個玩家要喺佢嚟到之前，點亮三座燈塔。

- One board,|- four boats,|- two dice,|- and|S a *deck*|D of forty cards.=一塊圖板、四隻細船、兩粒骰子，仲有一副四十張嘅牌。

V Roll|O both dice|- and|V move|O your boat|M that many spaces.=擲兩粒骰子，細船就行咁多格。
M If you land on a shell,|V take|O a card.=行到貝殼嗰格，就攞一張牌。
M If you land on a rock,|V *skip*|O your next turn|- and|V watch|O the others.=行到礁石嗰格，就停一次，睇人哋玩。

S The first player|N to light three lighthouses|V wins.=最先點亮三座燈塔嘅人贏。
M If the storm card *turns up* first,|S everybody|V loses|M together.=如果風暴牌先出現，大家一齊輸。`,
        w: [['deck', 5, ['一副牌', '一塊木板', '一本書'], 'of forty cards', '四十張牌疊喺一齊：一副牌。'], ['skip', 38, ['跳過', '搶先', '加倍'], 'watch the others', '只可以睇人哋玩：你今次冇得玩。'], ['turns up', 25, ['出現', '轉左', '調大聲'], 'storm card|first', '牌翻開嚟，見到佢咗：出現。']],
        q: [['行到礁石嗰格會點樣？', '停一次', '攞一張牌', '即刻輸咗', 4], ['點樣先算贏？', '最先點亮三座燈塔', '攞到最多牌', '最先行完一圈', 5], ['乜嘢情況下大家都輸？', '風暴牌先出現', '骰子唔見咗', '有人停咗兩次', 6]] },
      { k: 'talk', t: '係隻貓做嘅', av: 'granny', pic: 'dice cat', vo: 'gf', b: `
B>S You|V moved|O my piece|M while I was making tea!=我去泡茶嗰陣，你郁咗我隻棋！
A>S The cat|V did|O it.=係隻貓做嘅。
B>S The cat|V *rolled*|O a six|- and|V bought|O two houses?=嗰隻貓擲咗個六，仲買咗兩間屋？
A>S She|V is|C very good.|S She|V has|O a *strategy*.=佢好犀利，佢有一套策略。
B>- Grandma,|- are|S you|V *cheating*?=外婆，你係咪出貓呀？
A>S I|V am|C eighty-one.|S I|V call|O it|C "saving time".=我八十一歲喇。我將佢叫做「節省時間」。
B>V Put|O the money|A back|A in the box.=將錢放返盒入面。
A>- Fine.|- But|S the loser|V washes|O the dishes.=好啦。不過，輸嘅嗰個要洗碗。
B>- And|M if I win?=如果我贏呢？
A>S The winner|V dries|O them.=贏嘅嗰個負責抹乾。`,
        w: [['rolled', 8, ['擲', '捲起', '食'], 'a six', '骰子上嘅六：擲出嚟嘅。'], ['strategy', 22, ['致勝嘅方法', '一種貓糧', '一個朋友'], 'She is very good', '玩得好嘅人，腦入面會有一套計劃。'], ['cheating', 41, ['出貓', '瞓覺', '取笑'], 'Put the money back', '偷偷郁棋子、攞錢：唔守規則。']],
        q: [['外婆話係邊個郁咗棋子？', '嗰隻貓', '佢自己', '風', 1], ['「saving time」其實係講乜嘢？', '出貓', '早瞓', '煮飯', 5], ['最後邊個唔使做家務？', '冇人', '外婆', '嗰隻貓', 9]] },
      { k: 'news', t: '會捉棋嘅機器', head: 'The Machine That Played Chess', pic: 'gearbox crown', b: `
M In 1770,|S an inventor|V showed|O a wooden man|A to the empress|A in Vienna.=1770 年，一個發明家喺維也納，向女皇展示一個木頭人。
S It|V sat|A behind a large box|- and|V played|O chess.=佢坐喺一個大箱後面，識捉棋。
M First,|S the doors of the box|V were opened,|N so that everyone could see the *gears*.=首先，箱嘅門會打開，令人人見到入面嘅齒輪。
M Then|S the machine|V beat|O almost everybody.=之後，機器差唔多打敗咗所有人。

A In Paris|S it|V beat|O Benjamin Franklin.=喺巴黎，佢贏咗富蘭克林。
S Napoleon|V tried|N to *cheat* it|M three times.=拿破崙三次想呃過佢。
M The third time,|S it|V *swept*|O all the pieces|A off the board.=第三次，佢一手將棋子全部掃落棋盤。

S The secret|V was|C a man.=秘密係一個人。
S A chess master|V was hiding|A inside,|M working by candlelight.=箱入面收埋咗一個棋藝高手，靠燭光捉棋。
S His seat|V slid|A away|M whenever a door opened.=每次有門打開，佢嘅座位就會滑到另一邊。

M For eighty-four years,|S the cleverest machine in the world|V was|C a person.=八十四年嚟，世上最聰明嘅機器，其實係一個人。`,
        w: [['gears', 5, ['齒輪', '衫', '書本'], 'machine', '打開機器嘅門，見到嘅係乜嘢零件？'], ['cheat', 22, ['呃', '擁抱', '整返'], 'swept all the pieces off', '佢嬲到掃走棋子：因為有人唔守規則。'], ['swept', 54, ['一下掃走', '慢慢食掉', '小心數清'], 'all the pieces off the board', 'sweep 係掃地。棋子全部離開咗棋盤。']],
        q: [['點解要先打開箱嘅門？', '令人相信入面冇人', '俾空氣入去', '加少少油', 2], ['拿破崙做咗乜嘢？', '三次唔守規則', '買下咗機器', '拆開咗箱', 5], ['機器其實係點樣捉棋嘅？', '入面收埋咗一個人', '用電腦計算', '每次行同一步', 8]] },
      { k: 'mail', t: '少咗一塊嘅拼圖', from: 'Owl & Oak Puzzles', sub: 'Your missing piece', pic: 'puzz owlx', b: `
- Dear Mr Lau,=劉先生：
- Thank you|M for your letter about "Lake in Winter".=多謝你來信講「冬天嘅湖」。
S You|V say|N that your puzzle has 999 pieces, not 1,000.=你話你嘅拼圖得 999 塊，唔係 1,000 塊。
S We|V understand.|S It|V is|C *maddening*.=我哋明白，呢真係令人抓狂。
S We|V keep|O no *spare* pieces,|- so|S our designer|V has cut|I you|O a new one|M by hand.=我哋冇備用嘅拼圖塊，所以設計師親手為你剪咗一塊新嘅。
S The blue|V is|C a little too dark,|- but|S the shape|V is|C *spot on*.=藍色深咗少少，不過形狀分毫唔差。
M Last week|S a lady in Leeds|V wrote|N to say that she had 1,001.=上星期，列斯有位女士來信，話佢有 1,001 塊。
S We|V have given|I her|O your address.=我哋將你嘅地址俾咗佢。
- Yours,|- Owl & Oak=Owl & Oak 敬上`,
        w: [['maddening', 2, ['令人抓狂嘅', '好平嘅', '好靚嘅'], '999 pieces, not 1,000', 'mad 係瘋。砌到最後少咗一塊：會令人發瘋。'], ['spare', 22, ['備用嘅', '好貴嘅', '破爛嘅'], 'cut you a new one', '冇多出嚟嘅，先要剪一塊新嘅。'], ['spot on', 40, ['分毫唔差', '有少少污漬', '太大咗'], 'but the shape', '前面講顏色唔夠準，but 之後就相反：形狀好準。']],
        q: [['劉先生嘅拼圖有乜嘢問題？', '少咗一塊', '多咗一塊', '顏色錯咗', 2], ['新嗰塊由邊度嚟？', '設計師親手剪嘅', '由另一盒攞嚟', '喺工廠印嘅', 4], ['點解將地址俾嗰位女士？', '佢多咗一塊', '佢想買拼圖', '佢住喺隔籬', 6]] },
      { k: 'feat', t: '過關：唔見咗嘅發明人', from: 'GAMES AND PEOPLE', head: 'The Woman Who Lost Monopoly', sub: 'She wrote two sets of rules. The world kept only one.', by: 'Hal Finch', pic: 'magie', pull: 'Hardly anyone listened.', b: `
M In 1904,|S an office worker named Lizzie Magie|V received|O a patent|D for a board game.=1904 年，一個叫 Lizzie Magie 嘅文員，為一個桌遊攞到專利。
M In the Landlord's Game,|S players|V went|A round the board,|M buying land and paying rent.=喺《地主遊戲》入面，玩家沿住棋盤行，買地、交租。
S She|V wrote|O two sets of rules.=佢寫咗兩套規則。
M Under the first,|S everybody|V gained|M when anyone grew rich.=用第一套，只要有人變富，人人都有好處。
M Under the second,|S one player|V *crushed*|O all the others.=用第二套，一個玩家會打垮所有人。
S Magie|V hoped|N people would play both and see the difference.=Magie 希望大家兩套都玩，睇吓有乜嘢唔同。

S Friends|V copied|O the game|M by hand|- and|V *passed it on*.=朋友用手抄下呢個遊戲，一個傳一個。
M Thirty years later,|S a man called Charles Darrow|V sold|O a version of it|A to a big company,|M saying it was his own idea.=三十年後，一個叫 Charles Darrow 嘅男人，將其中一個版本賣俾一間大公司，話係佢自己諗出嚟嘅。
S The company|V bought|O Magie's patent|M too,|M for only 500 dollars.=公司都買下 Magie 嘅專利，只俾咗五百元。
S Millions of games|V were sold,|M with one set of rules inside:|C the second.=遊戲賣出幾百萬盒，入面得一套規則：第二套。
S Magie|V told|O the newspapers.|S Hardly anyone|V listened.=Magie 將件事話俾報紙知，但差唔多冇人理會。

M In the 1970s,|S the company|V took|O a professor|A to court|M over a game he had made.=1970 年代，公司因為一個教授設計嘅遊戲，將佢告上法庭。
M While he was preparing his case,|S he|V *came across*|O her old patent.=佢準備官司嗰陣，偶然見到佢嗰份舊專利。
S The truth|V was|C out at last,|M twenty-five years after her death.=真相終於大白，嗰陣佢已經過身二十五年。`,
        w: [['crushed', 15, ['打垮', '照顧', '餵飽'], 'one player|all the others', '一個人贏晒，其他人會點樣？'], ['passed it on', 25, ['傳俾人哋', '掉入垃圾桶', '行過咗頭'], 'copied the game by hand', '抄落嚟做乜嘢？俾下一個人。on 係一直下去。'], ['came across', 25, ['偶然見到', '行過馬路', '大聲讀出'], 'While he was preparing his case', '本來喺準備官司，無意中遇到。']],
        q: [['兩套規則有乜嘢唔同？', '一套大家有好處，一套一人獨贏', '一套俾細路，一套俾大人', '一套用骰子，一套用牌', 3], ['公司俾咗幾多錢俾 Magie？', '五百元', '幾百萬元', '一分錢都冇', 8], ['真相係點樣俾人發現嘅？', '有人準備官司時見到舊專利', '佢寫咗一本書', 'Darrow 自己承認', 12]] }
    ],
    wd: [
      { n: '枱上嘅嘢', w: ['dice|O|骰子|Roll the dice again.|再擲一次骰子。', 'token|O|代幣；代表你嘅細物|My token is a small boat.|我嘅棋子係一隻細船。', 'deck|O|一副牌|Take a card from the deck.|由牌堆攞一張牌。', 'pawn|O|細兵；棋子|He lost only one pawn.|佢只係輸咗一隻兵。', 'puzzle|O|拼圖；謎題|The puzzle has 500 pieces.|呢幅拼圖有五百塊。', 'timer|O|計時器|Turn over the timer.|將計時器翻轉。', 'marble|O|玻璃珠；大理石|A marble rolled off the table.|一粒玻璃珠由枱上碌落嚟。', 'chessboard|O|棋盤|The chessboard is made of wood.|棋盤係木做嘅。'] },
      { n: '玩嘅動作', w: ['shuffle|V|洗牌|Shuffle the cards well.|好好洗牌。', 'roll|V|擲；滾動|It is your turn to roll.|輪到你擲喇。', 'flip|V|翻轉|Flip the card over.|將牌翻過嚟。', 'discard|V|棄掉|Discard one card each turn.|每次棄掉一張牌。', 'skip|V|跳過|You can skip this part.|你可以跳過呢部分。', 'stack|V|疊起|Stack the blocks neatly.|將積木疊整齊。', 'spin|V|轉動|Spin the wheel.|轉動嗰個輪。', 'bluff|V|虛張聲勢|He likes to bluff.|佢鍾意虛張聲勢。'] },
      { n: '一齊玩嘅人', w: ['beginner|S|初學者|She plays well for a beginner.|以初學者嚟講，佢玩得好好。', 'rival|S|對手；競爭者|My rival is my own sister.|我嘅對手係我妹妹。', 'loser|S|輸嘅人|The loser makes the tea.|輸嘅嗰個去泡茶。', 'dealer|S|派牌嘅人；經銷商|The dealer gave me two cards.|派牌嘅人俾咗我兩張牌。', 'gambler|S|賭徒|A gambler never stops in time.|賭徒從來唔識得適時收手。', 'challenger|S|挑戰者|The challenger is only twelve.|挑戰者得十二歲。', 'know-it-all|S|自以為乜都識嘅人|Nobody likes a know-it-all.|冇人鍾意自以為是嘅人。', 'novice|S|新手|The rules are easy for a novice.|規則對新手嚟講好容易。'] },
      { n: '點樣贏', w: ['strategy|O|策略|We need a better strategy.|我哋需要更好嘅策略。', 'objective|O|目標|The objective is to get home first.|目標係最先返到屋企。', 'advantage|O|優勢；好處|Going first is an advantage.|先走有優勢。', 'bonus|O|額外獎勵；花紅|You get a bonus for every six.|每擲到一個六就有獎勵。', 'combination|O|組合|It is a lucky combination.|呢個係個好彩嘅組合。', 'sequence|O|一連串；順序|Put the cards in sequence.|按順序排好嗰啲牌。', 'tactic|O|戰術；手段|Waiting is also a tactic.|等待都係一種戰術。', 'odds|O|機會率；勝算|The odds are against us.|我哋嘅勝算唔高。'] }
    ],
    ac: { t: '擺好棋子', tip: ['讀完，腦入面先有一幅畫', '指示入面嘅細字最重要：between 係中間，on top of 係上面，at the bottom 係最下面。先喺腦入面擺一次，再揀圖。'], s: [
      ['Put the red piece *between* the two blue ones.', '將紅色棋子放喺兩隻藍色棋子中間。', ['pawn:b@22,62 pawn:r@50,62 pawn:b@78,62', 'pawn:r@22,62 pawn:b@50,62 pawn:b@78,62', 'pawn:b@30,74 pawn:b@70,74 pawn:r@50,34'], 0, 'between：左右各有一隻藍色。'],
      ['Turn your card *face down* and put a coin *on top of* it.', '將你嘅牌面向下，再放一枚硬幣喺上面。', ['card:f@50,54 coin@50,54', 'card:b@34,54 coin@80,62', 'card:b@50,54 coin@50,54'], 2, 'face down 係睇唔到數字；on top of 係壓喺上面。'],
      ['Stack the tiles in order, with *the smallest at the bottom*.', '將方塊按大細疊起，最細嘅放喺最下面。', ['tile:1@50,30 tile:2@50,52 tile:3@50,74', 'tile:3@50,30 tile:2@50,52 tile:1@50,74', 'tile:1@13,74 tile:2@40,74 tile:3@78,74'], 1, 'at the bottom 係最下面。唔好靠習慣，要睇清楚字。'],
      ['Move three spaces forward, then *one space back*.', '向前走三格，再退後一格。', ['trk:2', 'trk:3', 'trk:4'], 0, '三減一，停喺第 2 格。'],
      ['Give *everyone but yourself* a coin.', '除咗自己，每人俾一枚硬幣。', ['seats:1111', 'seats:1000', 'seats:0111'], 2, 'but 喺呢度係「除咗」：人人都有，得你冇。'],
      ['Line them up so that *no two* of the same colour are *touching*.', '將佢哋排成一行，同色嘅唔可以相鄰。', ['pawn:r@17,58 pawn:r@39,58 pawn:b@61,58 pawn:b@83,58', 'pawn:r@17,58 pawn:b@39,58 pawn:r@61,58 pawn:b@83,58', 'pawn:r@17,58 pawn:b@39,58 pawn:b@61,58 pawn:r@83,58'], 1, 'no two … touching：冇兩隻同色嘅貼喺一齊。'] ] },
    wh: { t: '邊個贏咗邊個？', tip: ['先搵動作，再問：邊個做嘅？', '英文會將人物調嚟調去。見到 was 加動作，後面嘅 by 先係做嘅人；見到 that 後面有人，嗰個人先做動作。'], s: [
      ['The boy that the girl beat wants his sister to play too.', '輸俾嗰個女仔嘅男仔，想佢妹妹都嚟玩。', ['beat', '打敗'], [['boy', 'the boy', '男仔'], ['girl', 'the girl', '女仔'], ['kid', 'his sister', '佢妹妹']], [1, 0], 'that 後面嘅 the girl 先係贏嘅人。'],
      ['While the waiter slept, the dealer was being watched by a man at the bar.', '侍應瞓着嗰陣，派牌嘅人俾吧枱嘅男人望實。', ['watch', '望實'], [['cook', 'the waiter', '侍應'], ['suit', 'the dealer', '派牌嘅人'], ['man', 'a man at the bar', '吧枱嘅男人']], [2, 1], 'was being watched by：by 後面嘅人喺睇。'],
      ['Grandpa was taught chess by his granddaughter, not by her father.', '教爺爺捉棋嘅係孫女，唔係佢爸爸。', ['teach', '教'], [['gramp', 'Grandpa', '爺爺'], ['girl', 'his granddaughter', '孫女'], ['man', 'her father', '佢爸爸']], [1, 0], 'was taught by：細嘅教老嘅。'],
      ['It was Ben, not Leo, that Ida accused of cheating.', 'Ida 講出貓嘅係 Ben，唔係 Leo。', ['accuse', '指責'], [['woman', 'Ida', 'Ida'], ['boy', 'Leo', 'Leo'], ['man', 'Ben', 'Ben']], [0, 2], 'It was … that：先講出俾人指責嗰個。'],
      ['Before passing the dice to Sam, Ana was given a coin by Leo.', '將骰子遞俾 Sam 之前，Ana 收到 Leo 俾嘅一枚硬幣。', ['give a coin to', '俾硬幣'], [['boy', 'Sam', 'Sam'], ['woman', 'Ana', 'Ana'], ['man', 'Leo', 'Leo']], [2, 1], 'was given 係「收到」；俾嘅人係 Leo。'],
      ['The champion, who never lost, was beaten by Mia, his neighbour\'s daughter.', '由冇輸過嘅冠軍，輸咗俾 Mia，即係鄰居嘅女。', ['beat', '打敗'], [['crown', 'the champion', '冠軍'], ['woman', 'his neighbour', '佢嘅鄰居'], ['girl', 'Mia', 'Mia']], [2, 0], 'was beaten by Mia：贏嘅係 Mia，唔係鄰居。'] ] },
    ik: { t: '規則冇寫出嚟嘅字', tip: ['講過嘅字，唔會再講一次', '見到 did、not、to、so do 後面突然停咗，就回頭搵：前面講過乜嘢動作？補返去再讀一次。'], s: [
      ['Anna {wanted to stop}, but Ben did not [want to stop].', 'Anna 想停，但 Ben 唔想。', ['want to win', 'want to stop', 'know Anna'], 1, 'did not 後面省咗成個動作：want to stop。'],
      ['If you {have a six}, play it. If you do not [have a six], pass.', '有六就打出嚟；冇就唔打。', ['play it', 'pass', 'have a six'], 2, 'do not 代替前面嘅 have a six。'],
      ['Leo bought two {games}, and Mia bought three [games].', 'Leo 買咗兩個遊戲，Mia 買咗三個。', ['games', 'friends', 'times'], 0, '數字後面省咗名詞：兩個乜嘢，就三個乜嘢。'],
      ['He told me to {cheat}, but I would rather not [cheat].', '佢叫我出貓，但我唔想。', ['tell him', 'cheat', 'win'], 1, 'would rather not 後面省咗 cheat。'],
      ['The first round was {easy}; the second was not [easy].', '第一局容易，第二局唔容易。', ['first', 'a round', 'easy'], 2, 'was not 後面省咗形容詞 easy。'],
      ['You can {see my cards}, but the others cannot [see my cards].', '你可以睇我嘅牌，但其他人唔可以。', ['see my cards', 'play cards', 'be others'], 0, 'cannot 後面省咗 see my cards。'] ] }
  });

  /* ═════ 第 80 站 維修 ═════ */
  S(80, {
    st: { n: '維修', can: '睇得明故障表、維修師傅嘅指示同保養說明：邊度壞咗、點樣修、幾時要搵人', st: [84], art: 's80',
      more: ['讀完指示，腦入面先有一幅畫', '邊個做、做喺邊個身上？唔好淨係睇次序', '英文會省去講過嘅字，自己補返'] },
    tr: { n: '睇修法，估毛病', idea: '講毛病嘅字好多，但隔籬多數會寫點樣修，或者有乜嘢後果。要加油，就係唔順滑；要用針線，就係破咗。睇解決方法，倒返去估毛病。',
      ex: ['The door *squeaks*, so put some oil on it.', '要加油：門軸唔順滑，開開閂閂嗰陣吱吱聲。', 'put some oil on it'],
      l: [
        { n: '工具講出毛病', s: [
          ['The pipe is *clogged*; push a long wire through it.', '水管塞住咗，用長鐵線篤過去。', ['塞住咗', '斷開咗', '太熱咗'], 'push a long wire through it', '要用嘢篤過去：入面塞住咗。'],
          ['My coat is *ripped*. Do you have a needle and thread?', '我嘅大衣撕破咗，你有針線嗎？', ['撕破咗', '濕透咗', '唔見咗'], 'needle and thread', '針線用嚟縫：布破咗。'],
          ['The knife is *blunt*. Sharpen it on this stone.', '刀唔夠利，喺呢塊石上磨一磨。', ['唔夠利', '太長', '好靚'], 'Sharpen it', 'sharpen 係令佢變利：而家一定不利。'],
          ['The shelf is *crooked*; lift the left side a little.', '個架歪咗，左邊抬高少少。', ['歪咗', '滿咗', '太新'], 'lift the left side', '只抬一邊：兩邊唔一樣高。'],
          ['The lamp keeps *flickering*; the bulb needs a turn.', '燈閃嚟閃去，要將燈膽轉一轉。', ['一閃一閃', '發出香味', '跌咗喺地下'], 'the bulb needs a turn', '燈膽鬆咗，光會點樣？一時有，一時冇。'],
          ['The pan is *stained*. Leave it in hot water overnight.', '煲有污漬，用熱水浸一晚。', ['有污漬', '太重', '有個洞'], 'Leave it in hot water', '浸熱水係為咗洗掉乜嘢？']] },
        { n: '後果講出毛病', s: [
          ['The screen is *shattered*; I cut my finger on it.', '螢幕碎咗，割傷咗我嘅手指。', ['碎咗', '太暗', '黏住咗'], 'I cut my finger', '會割手嘅，係碎玻璃。'],
          ['My phone is *dead*, so nobody can call me.', '我嘅電話冇電，所以冇人搵得到我。', ['冇電', '唔見咗', '好新'], 'nobody can call me', '嘢唔會死：dead 係完全冇反應。'],
          ['One tyre is *flat*, so we are pushing the bike home.', '一條車胎冇氣，我哋推住單車返屋企。', ['冇氣', '好靚', '太闊'], 'pushing the bike home', '唔可以騎，要推：車胎扁咗。'],
          ['The paint has *faded*. The red door is pink now.', '油漆褪色咗，紅門變成咗粉紅色。', ['褪色', '未乾', '發光'], 'red door is pink now', '紅變粉紅：顏色淡咗。'],
          ['The drawer is *jammed*; it takes two of us to pull it.', '抽屜卡住咗，要兩個人才拉得動。', ['卡住咗', '裝滿果醬', '太輕'], 'takes two of us to pull', '兩個人才拉得動：卡得好緊。'],
          ['The old bridge is *unsafe*; no trucks may use it.', '舊橋不安全，貨車唔准上去。', ['不安全', '太短', '仲未開'], 'no trucks may use it', 'un（唔）＋ safe（安全）。後果都對得上。']] }] },
    tx: [
      { k: 'fixit', t: '會行路嘅洗衣機', from: 'QUIETSPIN 5 WASHING MACHINE', head: 'Something Wrong?', ic: ['plug', 'drop', 'shoe', 'sock'], heads: ['It will not start', 'It leaks', 'It shakes and walks', 'It smells'], b: `
V Find|O your problem|A below|M before you call us.=打電話俾我哋之前，先喺下面搵出你嘅問題。

V Check|N that the door is shut.|- Then|V check|O the plug.=睇吓門閂好未，再睇吓插頭。
S You|V would be|C surprised.=講出嚟你都唔信。

V Turn off|O the water.|V *Tighten*|O the hose at the back|M by hand.=閂咗水，再用手扭緊後面嘅水喉。

S It|V is not|C *haunted*.|S One leg|V is|C too short.=唔係有鬼。係有一隻腳太短。
V Turn|O the leg|M until it touches the floor.=轉一轉嗰隻腳，直到佢碰到地。

V Take out|O the *filter*|- and|V wash|O it.=攞出隔濾網，洗乾淨。
S You|V may find|O a sock.|S It|V may be|C the one you lost in March.=你可能會搵到一隻襪，可能就係你三月唔見咗嘅嗰隻。`,
        w: [['Tighten', 59, ['扭緊', '剪斷', '洗乾淨'], 'hose at the back|by hand', 'tight（緊）加 en：令佢變緊，就唔漏水。'], ['haunted', 41, ['有鬼嘅', '太舊嘅', '好貴嘅'], 'One leg|until it touches the floor', '自己會行路，令人以為有乜嘢？'], ['filter', 32, ['隔濾網', '說明書', '一封信'], 'Take out|wash it|a sock', '隔住襪子同毛髮嘅零件。']],
        q: [['機器唔動，應該先睇乜嘢？', '門同插頭', '隔濾網', '水喉', 1], ['洗衣機點解會「行路」？', '有一隻腳太短', '入面有鬼', '洗衣粉太多', 4], ['隔濾網入面可能有乜嘢？', '一隻襪', '一封信', '一隻老鼠', 7]] },
      { k: 'talk', t: '天花板滴緊水', av: 'f1', pic: 'drop bucketx', vo: 'fm', b: `
A>S Water|V is *dripping*|A through my ceiling!=有水由我嘅天花板滴落嚟！
B>- All right.|V Do|S you|V know|N where the main *valve* is?=好嘅。你知總水掣喺邊度嗎？
A>- The what?=總乜嘢？
B>S The tap|D that shuts off all the water.=可以閂晒所有水嘅嗰個掣。
A>V Is|S it|C the red thing|A behind the cat food?=係咪貓糧後面嗰個紅色嘅嘢？
B>- Yes.|V Turn|O it|M clockwise|M until it stops.=係。順時針轉，轉到盡為止。
A>S It|V will not|V *budge*.=佢郁都唔郁。
B>V Use|O both hands.=用兩隻手。
A>S I|V can't.|S I|V am holding|O the bucket.=唔得，我攞緊個水桶。
B>V Put|O the bucket|A on the floor.|S It|V knows|N what to do.=將水桶放喺地下。佢知點樣做。`,
        w: [['dripping', 72, ['一滴一滴流下', '飛嚟飛去', '唱歌'], 'Water|the bucket', '水由上面落嚟，要用桶接：滴水。'], ['valve', 20, ['水掣', '水桶', '水杯'], 'shuts off all the water', '下一句解釋咗：可以閂晒所有水嘅嗰個。'], ['budge', 38, ['移動', '講嘢', '變熱'], 'Use both hands', '對方叫佢用兩隻手：即係轉唔動。']],
        q: [['總水掣喺邊度？', '貓糧後面', '天花板上', '水桶入面', 4], ['應該點樣轉？', '順時針，轉到盡', '逆時針，轉一圈', '左右各轉一下', 5], ['佢點解唔可以用兩隻手？', '攞住水桶', '攬住貓', '喺講電話', 8]] },
      { k: 'news', t: '先唔好掉', head: 'Do Not Throw It Away Yet', pic: 'spannerx cup', b: `
M One Sunday in 2009,|S a journalist|V opened|O the doors of a theatre|A in Amsterdam.=2009 年一個星期日，一名記者喺阿姆斯特丹打開咗一間劇院嘅門。
S People|V came in|M carrying broken things.=啲人攞住壞咗嘅嘢行入嚟。
S *Volunteers*|V were waiting|A at the tables|M with their tools.=義工帶住工具，喺枱前等緊。
S It|V was|C the first Repair Café.=嗰間就係第一間「維修咖啡舖」。

S The idea|V is|C simple.=做法好簡單。
S You|V do not leave|O your toaster|- and|V go|A home.=你唔係放低多士爐就返屋企。
S You|V sit down|- and|V help|N to *mend* it.=你要坐低，幫手將佢整返好。
S The repair|V is|C free,|- and|S so|V is|C the company.=維修唔使錢，有人陪你傾偈都唔使錢。

M Today|S there|V are|C more than three thousand of them|A around the world.=今日，全世界有超過三千間。
S Not everything|V can be|V *saved*.=唔係每樣嘢都救得返。
- But|S people who have looked inside a toaster|V do not throw|O the next one|A away|M so quickly.=不過，睇過多士爐入面嘅人，下次唔會咁快就掉咗佢。`,
        w: [['Volunteers', 5, ['義工', '客人', '警察'], 'with their tools|free', '帶住工具，又唔收錢：義工。'], ['mend', 80, ['整返好', '賣咗', '借走'], 'broken things|help to', '嘢壞咗，坐低幫手做乜嘢？'], ['saved', 8, ['救得返', '儲起嚟', '寫低嚟'], 'Not everything', '喺呢度唔係儲錢：係修唔修得好。']],
        q: [['第一間 Repair Café 喺邊度開？', '一間劇院', '一間工廠', '一所學校', 0], ['嚟嘅人要做乜嘢？', '坐低一齊修', '放低嘢就走', '俾錢買新嘅', 6], ['文章最後想講乜嘢？', '識得嘢點樣做，就會珍惜', '多士爐好危險', '應該買貴少少嘅', 10]] },
      { k: 'letter', t: '爸爸嘅工具箱', from: 'Dad', sub: 'The toolbox', pic: 'tbox hammerx', b: `
S You|V have|O your own flat|M now,|- so|S this toolbox|V is|C yours.=你有自己嘅屋企喇，所以呢個工具箱係你嘅。
S The hammer|V was|C my grandfather's.=嗰個鎚仔係我爺爺嘅。
S I|V have changed|O the *handle*|M twice|- and|O the head|M once,|- but|S it|V is still|C the same hammer.=我換過兩次手柄、一次鎚頭，不過佢仍然係同一個鎚仔。
V Learn|N to fix small things|M while they are small.=嘢仲係細毛病嗰陣，就要學識整返。
M If a screw *comes loose*,|V tighten|O it|M that day.=螺絲鬆咗，當日就扭緊佢。
S The same|V *goes for*|O friends.=對朋友都一樣。
V Do not touch|O anything electric|M yourself.|V Call|O me.=有電嘅嘢，唔好自己碰。打電話俾我。
S I|V do not know|N how to fix it|M either,|- but|S I|V would like|O the call.=我都唔識整，不過我想接到你嘅電話。
- Dad=爸爸`,
        w: [['handle', 81, ['手柄', '盒', '鎖匙'], 'and the head once', '鎚仔有兩部分：頭，同你攞住嘅嗰截。'], ['comes loose', 80, ['鬆咗', '發光', '長高咗'], 'tighten it', '要扭緊佢：而家鬆咗。'], ['goes for', 7, ['對…都適用', '去買', '離開'], 'The same', 'the same goes for：同樣嘅道理，都可以用喺…']],
        q: [['「同一個鎚仔」點解好笑？', '每一部分都換過咗', '鎚仔太新', '爸爸記錯咗', 2], ['「The same goes for friends」係講乜嘢？', '細問題要早啲處理', '朋友要借工具', '朋友會幫你修', 5], ['爸爸點解叫佢打電話？', '想聽到佢嘅聲', '佢係電工', '想攞返工具箱', 7]] },
      { k: 'feat', t: '過關：唔肯熄嘅燈膽', from: 'SMALL WONDERS', head: 'The Bulb That Will Not Go Out', sub: 'It was switched on in 1901. Nobody has dared to switch it off.', by: 'Nora Wells', pic: 'oldbulb', pull: 'It was dark for twenty-two minutes.', b: `
A In a fire station in California,|S a small light|V hangs|A from the ceiling.=加州一間消防局入面，天花板吊住一盞細燈。
S Nobody|V turns|O it|A off.=冇人會熄佢。
S It|V has been burning|M since 1901.=佢由 1901 年一直亮到而家。
S It|V was made|M by hand,|M with a thick carbon thread inside.=佢係人手做嘅，入面有一條粗粗嘅碳絲。
M At first|S it|V was|C as bright as any other lamp.=初初，佢同其他燈一樣亮。
M Now|S it|V *gives off*|O about as much light as a child's night light.=而家，佢發出嘅光同細路嘅夜燈差唔多。

M In 1976,|S the firefighters|V moved|A to a new building.=1976 年，消防員搬去新嘅大樓。
S They|V were|C afraid to unscrew the bulb,|- so|S they|V cut|O the wire|M instead.=佢哋驚扭壞燈膽，所以剪斷電線，唔去碰佢。
S It|V travelled|A in a special box,|M *escorted* by a fire engine.=佢放喺特製嘅箱入面，由一架消防車護送。
S It|V was|C dark|M for twenty-two minutes.=佢只熄咗二十二分鐘。

M Today|S a camera|V watches|O it,|- and|S anyone in the world|V can look.=今日，有一部鏡頭對住佢，全世界嘅人都可以睇。
M One evening in 2013,|S the light|V went out.|S People|V feared|O the worst.=2013 年一個夜晚，燈熄咗。大家以為完喇。
- But|S the bulb|V was|C fine.=但燈膽冇事。
S The machine|D that fed it power|V had broken down.=壞咗嘅，係供電俾佢嘅機器。
S The old bulb|V had *outlasted*|O the thing|D that was meant to protect it.=呢個老燈膽，比用嚟保護佢嘅嘢更加耐用。`,
        w: [['gives off', 25, ['發出', '送走', '熄咗'], 'about as much light', '燈同光嘅關係：發出嚟。off 係離開佢身上。'], ['escorted', 41, ['護送', '追趕', '撞到'], 'in a special box', '咁樣小心，消防車喺隔籬做乜嘢？'], ['outlasted', 2, ['比…更加耐用', '整壞', '買下'], 'The machine that fed it power had broken down', 'out（超過）＋ last（持續）：機器壞咗，佢仲喺。']],
        q: [['點解剪斷電線？', '驚扭壞燈膽', '電線太舊', '想省電', 7], ['1976 年佢熄咗幾耐？', '二十二分鐘', '二十二日', '一個夜晚', 9], ['2013 年壞咗嘅係乜嘢？', '供電嘅機器', '燈膽', '鏡頭', 13]] }
    ],
    wd: [
      { n: '工具箱', w: ['screwdriver|O|螺絲批|Pass me the screwdriver.|將螺絲批遞俾我。', 'spanner|O|扳手|This spanner is too big.|呢個扳手太大喇。', 'pliers|O|鉗子|Hold the nail with the pliers.|用鉗子夾住釘子。', 'toolbox|O|工具箱|The toolbox is under the stairs.|工具箱喺樓梯下面。', 'tape|O|膠紙；捲尺|Put some tape over the hole.|用膠紙貼住嗰個洞。', 'glue|O|膠水|The glue is not dry yet.|膠水仲未乾。', 'rag|O|抹布|Wipe your hands on this rag.|用呢塊抹布抹手。', 'bucket|O|水桶|Put a bucket under it.|喺下面放一個水桶。'] },
      { n: '壞咗嘅樣', w: ['rusty|C|生鏽嘅|The old key is rusty.|嗰條舊鎖匙生鏽咗。', 'cracked|C|裂咗嘅|My favourite cup is cracked.|我最愛嘅杯裂咗。', 'leaky|C|漏水嘅|We have a leaky roof.|我哋嘅屋頂漏水。', 'worn out|C|用到破舊嘅|These shoes are worn out.|呢雙鞋着到爛咗。', 'outdated|C|過時嘅|The map is outdated.|呢張地圖過時咗。', 'blocked|C|塞住咗嘅|The sink is blocked again.|洗碗盆又塞住咗。', 'bent|C|彎咗嘅|This fork is bent.|呢隻叉彎咗。', 'wobbly|C|搖晃嘅|Do not sit on the wobbly chair.|唔好坐嗰張搖晃嘅椅。'] },
      { n: '動手修', w: ['tighten|V|扭緊|Tighten the screws well.|將螺絲扭緊。', 'loosen|V|整鬆|Loosen the lid with hot water.|用熱水令蓋子鬆開。', 'unscrew|V|扭開|Unscrew the old bulb first.|先扭出舊燈膽。', 'patch|V|補|She can patch the hole.|佢可以補好嗰個洞。', 'polish|V|抹亮|Polish your shoes tonight.|今晚抹亮你嘅鞋。', 'assemble|V|組裝；集合|We can assemble it at home.|我哋可以喺屋企組裝。', 'sharpen|V|磨利；削尖|Sharpen your pencil.|削尖你嘅鉛筆。', 'dismantle|V|拆開|He had to dismantle the bed.|佢要將牀拆開。'] },
      { n: '細零件', w: ['hinge|O|門鉸|The hinge needs oil.|門鉸要加油。', 'fuse|O|保險絲|The fuse has blown.|保險絲燒斷咗。', 'socket|O|插座；插口|The socket is behind the desk.|插座喺書桌後面。', 'wire|O|電線；鐵線|Do not touch the wire.|唔好碰嗰條電線。', 'valve|O|閥門；水掣|Close the valve slowly.|慢慢閂上閥門。', 'hose|O|軟水喉|The hose has a hole in it.|嗰條軟水喉有個洞。', 'spring|O|彈簧；春天|A spring jumped out of the clock.|一條彈簧由時鐘彈出嚟。', 'plug|O|插頭；塞子|Pull out the plug.|拔出插頭。'] }
    ],
    ac: { t: '工作枱上', tip: ['讀完，腦入面先有一幅畫', '留意方向同程度：upside down 係上下倒轉，halfway 係一半，leave … loose 係由佢鬆住。'], s: [
      ['Turn the dial to *halfway between* 2 and 3.', '將轉盤轉到 2 同 3 正中間。', ['dial:2', 'dial:2.5', 'dial:3.5'], 1, 'halfway between：兩個數字嘅正中間。'],
      ['Hang the hammer *upside down* on the nail *on the left*.', '將鎚仔倒轉，掛喺左邊嗰口釘上。', ['pegs:ld', 'pegs:lu', 'pegs:rd'], 0, 'upside down：鎚頭喺下面。left 係左。'],
      ['Tighten the top two screws, but *leave the bottom ones loose*.', '扭緊上面兩粒螺絲，下面嘅由佢鬆住。', ['plate:llll', 'plate:lltt', 'plate:ttll'], 2, 'leave … loose：唔好扭緊，保持鬆嘅。'],
      ['Cut the red wire, but keep the blue one *in one piece*.', '剪斷紅線，但要保持藍線完整。', ['wires:r', 'wires:b', 'wires:rb'], 0, 'in one piece：一成條，冇斷。'],
      ['Wrap the tape round the pipe *twice*, just *below* the crack.', '喺裂縫下面少少，用膠紙繞水管兩圈。', ['pipe:a2', 'pipe:b2', 'pipe:b1'], 1, 'below 係下面；twice 係兩次。'],
      ['Fill the bucket *three quarters full* and take the mop *out of it*.', '水桶裝四分三滿，再攞出地拖。', ['bucket:75m', 'bucket:25', 'bucket:75'], 2, 'three quarters 係四分之三；地拖要喺桶出面。'] ] },
    wh: { t: '邊個整返好邊個嘅嘢？', tip: ['先搵動作，再問：邊個做嘅？', 'by 後面嘅人做動作，但句子後面可能仲有其他人。介紹人物嘅嗰截（who、whose、that）先放喺一邊。'], s: [
      ['The plumber the landlord sent was let in by my neighbour.', '業主派嚟嘅水管師傅，係我鄰居開門俾佢嘅。', ['let in', '開門俾'], [['suit', 'the landlord', '業主'], ['staff', 'the plumber', '水管師傅'], ['woman', 'my neighbour', '我嘅鄰居']], [2, 1], 'was let in by my neighbour：開門嘅係鄰居。'],
      ['The cat was rescued by the electrician that the baker had called.', '救咗貓嘅，係麵包師傅叫嚟嘅電工。', ['rescue', '救'], [['cook', 'the baker', '麵包師傅'], ['staff', 'the electrician', '電工'], ['cat', 'the cat', '貓']], [1, 2], '麵包師傅只係打電話；救貓嘅係電工。'],
      ['What woke the baby was the dog, not the drill.', '整醒BB嘅係狗，唔係電鑽。', ['wake', '整醒'], [['baby', 'the baby', 'BB'], ['dog', 'the dog', '狗'], ['drillx', 'the drill', '電鑽']], [1, 0], 'What woke … was：was 後面先係兇手。'],
      ['The mechanic was paid by the daughter of the man who owned the car.', '俾錢俾修車師傅嘅，係車主嘅女。', ['pay', '俾錢俾'], [['staff', 'the mechanic', '修車師傅'], ['man', 'the man', '車主'], ['girl', 'the daughter', '女']], [2, 0], 'by the daughter：後面 of the man 只係講邊個嘅女。'],
      ['The painter blamed the builder for what the owner had done.', '業主做嘅事，油漆師傅反而怪落建築工人度。', ['blame', '怪'], [['suit', 'the owner', '業主'], ['hat', 'the builder', '建築工人'], ['staff', 'the painter', '油漆師傅']], [2, 1], '怪嘅係油漆師傅，俾人怪嗰個係建築工人。'],
      ['The owner, who had shouted at the builder, was thanked by the painter.', '業主鬧過建築工人，但油漆師傅反而多謝業主。', ['thank', '多謝'], [['hat', 'the builder', '建築工人'], ['suit', 'the owner', '業主'], ['staff', 'the painter', '油漆師傅']], [2, 1], '攞走夾喺中間嗰截：The owner was thanked by the painter.'] ] },
    ik: { t: '師傅冇講完嘅話', tip: ['講過嘅字，唔會再講一次', '問自己：「would 乜嘢？」「does not 乜嘢？」答案一定喺前面。'], s: [
      ['I had to {fix it} myself because nobody else would [fix it].', '我要自己修，因為冇第二個肯。', ['know', 'fix it', 'pay me'], 1, 'would 後面省咗 fix it。'],
      ['The fan works if you {hit it} and stops if you do not [hit it].', '你打佢，風扇就會轉；唔打，就停。', ['stop it', 'work', 'hit it'], 2, 'do not 代替 hit it。'],
      ['We asked for one {plumber}, and they sent us two [plumbers].', '我哋要一個師傅，佢哋派嚟兩個。', ['plumbers', 'taps', 'letters'], 0, '兩個乜嘢？前面講嘅 plumber，多過一個要加 s。'],
      ['Call me if the noise {comes back}, and even if it does not [come back].', '聲再出現就打俾我，冇出現都打俾我。', ['call me', 'come back', 'make a noise'], 1, 'does not 後面係動詞原形：come back。'],
      ['It is {broken}, but it does not look [broken].', '佢壞咗，但外表睇唔出嚟。', ['old', 'at me', 'broken'], 2, 'look 後面省咗形容詞 broken。'],
      ['Somebody {painted over the crack}, but nobody knows who [painted over it].', '有人用油漆冚住咗裂縫，但冇人知係邊個。', ['painted over it', 'knows it', 'cracked it'], 0, 'who 後面省咗成件事：painted over it。'] ] }
  });

  /* ═════ 第 81 站 發明 ═════ */
  S(81, {
    st: { n: '發明', can: '睇得明產品介紹、設計圖同發明故事：佢用嚟做乜嘢、靠乜嘢嚟動、點解會諗出嚟', st: [85], art: 's81',
      more: ['讀完指示，腦入面先有一幅畫', '邊個做、做喺邊個身上？唔好淨係睇次序', '英文會省去講過嘅字，自己補返'] },
    tr: { n: '由成件嘢估零件', idea: '唔認得零件嘅名？句入面通常有成件嘢，都會講零件用嚟做乜嘢。先想嗰件嘢嘅樣，再問：做呢件事嘅，係邊一部分？',
      ex: ['The *lid* of the jar is stuck; I cannot open it.', '成件係玻璃樽，打開時要扭嘅：蓋子。', 'of the jar|open it'],
      l: [
        { n: '成件嘢講出零件', s: [
          ['Tea ran down the *spout* of the pot, not into my cup.', '茶沿住壺口流落嚟，冇流入我嘅杯。', ['壺口', '茶葉', '茶碟'], 'of the pot|into my cup', '茶壺上，茶由邊度出嚟？'],
          ['One *blade* of the fan is bent, so it makes a noise.', '風扇有一塊扇葉彎咗，所以有噪音。', ['扇葉', '開關掣', '說明書'], 'of the fan', '風扇上會轉、有幾塊嘅：扇葉。blade 都係刀刃。'],
          ['There is a hole in the *sole* of my shoe; my sock is wet.', '我嘅鞋底有個洞，襪子濕咗。', ['鞋底', '鞋帶', '鞋盒'], 'of my shoe|my sock is wet', '行路時水由下面入嚟：鞋底。'],
          ['She held the *handlebars* of the bike with one hand.', '佢用一隻手揸住單車嘅手柄。', ['單車手柄', '單車鎖', '單車輪'], 'of the bike with one hand', 'handle（手柄）＋ bar（橫杆）：手握嘅橫杆。'],
          ['Salt on the *rim* of the glass makes the drink taste better.', '杯邊有鹽，飲料會更好飲。', ['杯邊', '杯底', '杯套'], 'of the glass|makes the drink', '飲嗰陣口會碰到嘅地方。'],
          ['The *strap* of my bag broke, so I carried it in my arms.', '我嘅袋帶斷咗，所以攬住佢走。', ['背帶', '拉鏈', '價錢牌'], 'carried it in my arms', '唔可以孭喇，只可以抱：斷嘅係帶。']] },
        { n: '用途講出零件', s: [
          ['Press the *pedal* with your foot to make it go.', '用腳踩嗰個踏板，佢就會行。', ['踏板', '掣', '門鈴'], 'with your foot', '用腳壓嘅零件。ped 都見喺 pedestrian（步行嘅人）。'],
          ['Pull the *lever* down and the door will open.', '拉低嗰條操縱杆，門就會開。', ['操縱杆', '窗簾', '風箏'], 'Pull|down', '一條長杆，拉落嚟就令機器動。'],
          ['The *propeller* turns and pushes the boat forward.', '螺旋槳轉動，將船推向前。', ['螺旋槳', '船長', '帆'], 'turns and pushes the boat', 'propel 係推動，er 係做呢件事嘅嘢。'],
          ['Light the *wick*, and the candle will burn for six hours.', '點住燭芯，蠟燭可以燒六個鐘。', ['燭芯', '火柴盒', '燭台'], 'candle will burn', '蠟燭上，用火點住嘅係邊一截？'],
          ['A small *sensor* turns the light on when it feels you move.', '一個細感應器，感覺到你郁，就會開燈。', ['感應器', '賊仔', '燈罩'], 'when it feels you move', 'sense 係感覺，or 係做呢件事嘅嘢。'],
          ['The *gauge* shows how much oil is left.', '儀表顯示仲淨幾多油。', ['儀表', '油渣', '車門'], 'shows how much', '俾你睇數字嘅嗰個零件。']] }] },
    tx: [
      { k: 'blue', t: '餵貓機設計圖', from: 'DRAWING NO. 7', head: 'The Fair Cat Feeder', by: 'Maya Lin, age 12', fig: 'feeder', key: ['clock', 'food box', 'slide', 'bowl', 'camera'], b: `
S This machine|V is designed|N to feed two cats who do not trust each other.=呢部機器係設計嚟餵兩隻互相唔信任嘅貓。

S The clock (1)|V opens|O the food box (2)|M at seven.=七點，時鐘（1）會打開糧食箱（2）。
S The food|V *slides*|A down here (3)|A into two bowls (4).=糧食由呢度（3）滑落去，去到兩個碗（4）。
S A camera (5)|V checks|N whose face it is.=鏡頭（5）會睇吓嗰塊係邊個嘅面。
M If the wrong cat comes near,|S the *lid*|V closes|M gently.=如果嚟嘅係另一隻貓，蓋子就會輕輕閂上。

S It|V *runs on*|O two small batteries.=佢用兩粒細電池嚟運作。
- Problem:|S the fat cat|V has learned|N to wear a paper mask.=問題：肥嘅嗰隻學識咗戴紙面具。`,
        w: [['slides', 72, ['滑下', '飛走', '煮熟'], 'down here|into two bowls', '由高處順住斜面落去。'], ['lid', 81, ['蓋子', '貓', '電池'], 'closes gently', '碗上可以閂上嘅嗰部分。'], ['runs on', 25, ['靠…運作', '跑過', '用完'], 'two small batteries', 'run 喺呢度唔係跑，係機器行緊。靠電池嚟動。']],
        q: [['呢部機器要解決乜嘢問題？', '兩隻貓會搶對方嘅糧', '貓唔肯食糧', '主人冇錢', 0], ['機器點樣知係邊隻貓？', '用鏡頭睇塊面', '聽聲', '睇體重', 3], ['肥嘅貓點樣呃過機器？', '戴紙面具', '拆咗電池', '扮瞓着', 6]] },
      { k: 'talk', t: '一定叫得醒你嘅牀', av: 'kid', pic: 'bed clock', vo: 'mf', b: `
A>S I|V have made|O a bed|D that gets you up.=我做咗一張會叫人起身嘅牀。
B>- Does|S it|V play|O music?=佢會播音樂嗎？
A>- No.|S It|V *tips*|M at seven o'clock.=唔會。七點佢會傾側。
B>V Tips?=傾側？
A>S One side|V goes|A up,|- and|S you|V *roll out*.=一邊升高，你就碌出嚟喇。
B>- Is|S it|V *powered* by|O electricity?=佢係用電嘅嗎？
A>- No,|- by your little brother.=唔係，用你細佬。
B>- And|S what|V does|S he|V get?=咁佢有乜嘢好處？
A>S Your breakfast.=你嘅早餐。`,
        w: [['tips', 8, ['傾側', '俾貼士', '瞓着'], 'One side goes up', '下一句解釋咗：一邊升高，即係斜咗。'], ['roll out', 22, ['滾出嚟', '捲起嚟', '跑出去'], 'One side goes up', '牀斜咗，瞓喺度嘅人會點樣？'], ['powered', 35, ['靠…推動', '洗乾淨', '俾錢買'], 'by electricity', 'power 係動力：靠乜嘢嚟動？']],
        q: [['呢張牀點樣叫你起嚟？', '將你倒出嚟', '播音樂', '開燈', 4], ['牀靠乜嘢嚟動？', '細佬', '電', '電池', 6], ['細佬有乜嘢好處？', '食你嘅早餐', '可以遲起身', '有零用錢', 8]] },
      { k: 'news', t: '漏咗喺門外嘅一杯汽水', head: 'He Forgot His Drink Outside', pic: 'icepop snow', b: `
M One cold night in 1905,|S an eleven-year-old boy in California|V mixed|O a drink|M with a wooden stick.=1905 年一個凍嘅夜晚，加州一個十一歲男仔用木棒攪拌一杯飲料。
S He|V forgot|O it|A on the *porch*|- and|V went|A to bed.=佢將杯嘢漏咗喺門廊，就去瞓覺喇。
M In the morning|S it|V was *frozen solid*,|M with the stick still standing in it.=朝早，佢凍得硬邦邦，木棒仲直直插喺入面。
S Frank Epperson|V pulled|O it|A out|- and|V *licked*|O it.=Frank Epperson 將佢拔出嚟，舐咗一啖。

M For years|S he|V made|O them|M only for friends.=好多年，佢只做俾朋友食。
S He|V called|O it|C the Epsicle.=佢將佢叫做 Epsicle。
M Later|S his children|V asked|M every day|M for "Pop's 'sicle".=後來，佢嘅細路每日都嗌住要「爸爸嘅雪條」。
S The children|V won.|S The world|V calls|O it|C the Popsicle.=細路贏咗。全世界都叫佢 Popsicle。

S He|V did not set out|N to invent anything.=佢冇打算發明乜嘢。
S He|V was|C just forgetful,|- and|S the weather|V helped.=佢只係冇記性，加上天氣幫手。`,
        w: [['porch', 3, ['門廊', '廚房', '雪櫃'], 'One cold night|frozen solid', '喺屋外先會結冰，又近得可以隨手放低。'], ['frozen solid', 5, ['凍得硬邦邦', '溶跌咗', '變甜咗'], 'the stick still standing in it', '木棒站得住：成杯都變硬咗。'], ['licked', 38, ['舔', '掉咗', '踢'], 'pulled it out', '攞住木棒，將冰放近口，會點樣？']],
        q: [['點解飲料會結冰？', '漏咗喺門外，天氣好凍', '放喺雪櫃太久', '加咗好多冰', 1], ['Popsicle 呢個名字係邊個想嘅？', '佢嘅細路', '佢自己', '一間公司', 6], ['文章話呢個發明靠乜嘢？', '冇記性同天氣', '多年研究', '好多錢', 9]] },
      { k: 'letter', t: '專利局嘅回信', from: 'THE PATENT OFFICE', sub: 'Your seven applications', pic: 'umbrella dog', b: `
- Dear Mr Webb,=韋伯先生：
- Thank you|M for your seven letters.=多謝你嘅七封信。
S An umbrella for dogs|V already exists.|S So|V does|O a hat for the umbrella.=俾狗用嘅遮已經有喇。俾遮戴嘅帽都有喇。
S Your "silent alarm clock"|V is|C *original*,|- but|S we|V cannot see|N what it is for.=你嘅「無聲鬧鐘」好有新意，不過我哋睇唔出佢有乜嘢用。
S We|V *turned down*|O the glass hammer|M for the same reason.=玻璃鎚仔都因為同樣嘅理由，冇批准。
- However,|S your shoe|D with a small light in the heel|V is|C new,|- and|S it|V works.=不過，你嗰隻鞋跟有細燈嘅鞋係新嘅，而且真係用得。
S It|V allows|O nurses|N to see where they step|M without waking anyone.=佢令護士睇到腳下嘅路，又唔會整醒人。
S We|V are|C *delighted*|N to accept it.=我哋好開心接受佢。
V Please|V do not send|O the eighth letter|M yet.=請先唔好寄第八封信。
- L. Marsh=L. Marsh`,
        w: [['original', 15, ['有新意嘅', '好舊嘅', '好嘈嘅'], 'already exists|but', '前兩個已經有人做過；呢個唔一樣：係新嘅。'], ['turned down', 22, ['拒絕咗', '閂細細聲', '翻轉咗'], 'for the same reason', '睇唔出用途，專利局會批准嗎？'], ['delighted', 10, ['好開心嘅', '好攰嘅', '好嬲嘅'], 'to accept it', '接受一件好嘢時嘅心情。']],
        q: [['無聲鬧鐘嘅問題係乜嘢？', '冇用處', '已經有人做過', '太貴', 3], ['邊一件嘢批准咗？', '有燈嘅鞋', '玻璃鎚仔', '狗遮', 5], ['點解叫佢先唔好寄信？', '佢寄得太多喇', '郵局閂門', '地址錯咗', 8]] },
      { k: 'feat', t: '過關：失敗嘅膠水', from: 'MADE BY MISTAKE', head: 'The Glue That Did Not Stick', sub: 'It took one man to invent it and another to need it.', by: 'Ada Pell', pic: 'postit', pull: 'He had an answer without a question.', b: `
M In 1968,|S a scientist named Spencer Silver|V was trying|N to make a very strong glue.=1968 年，一個叫 Spencer Silver 嘅科學家，想做一種好強力嘅膠水。
S He|V made|O a very weak one|M instead.=結果，佢做出咗一種好弱嘅。
S It|V held|O paper,|- but|S you|V could *peel* it off|- and|V use|O it|M again.=佢可以黏住紙，但又可以撕落嚟，再用一次。
S Nobody|V knew|N what it was for.=冇人知佢有乜嘢用。
M For years|S he|V told|O everyone at work|M about it.=多年嚟，佢向公司每一個人講起佢。
S He|V had|O an answer|M without a question.=佢有咗答案，但冇問題。

S One of his listeners,|S Art Fry,|V sang|A in a church *choir*.=其中一個聽佢講嘅人叫 Art Fry，喺教堂嘅合唱團唱歌。
S The bits of paper|D that marked his songs|V kept falling out|A of the book.=佢用嚟夾歌頁嘅細紙片，成日由歌書入面跌出嚟。
M One Sunday,|S he|V remembered|O the weak glue.=有一個星期日，佢諗起嗰種好弱嘅膠水。
S A bookmark|D that sticks but does no harm:|S here|V was|C the question.=一張會黏住、又唔會整壞書嘅書籤：問題終於出現咗。

S The first notes|V were|C yellow|M because the lab next door had only yellow paper *to spare*.=最初嘅便條紙係黃色嘅，因為隔籬實驗室得黃色嘅紙多出嚟。
M When shops first tried selling them,|S few people|V bought|O any.=商店最初試賣嗰陣，冇咩人買。
S They|V had to touch|O one|M first.=啲人要先摸過一張先明白。
M After that,|S nobody in the office|V could do|M without them.=之後，辦公室入面就冇人少得咗佢。`,
        w: [['peel', 22, ['撕落嚟', '寫上去', '燒掉'], 'use it again', 'peel 係剝皮。黏得好弱，所以可以點樣攞開？'], ['choir', 41, ['合唱團', '廚房', '球隊'], 'sang in a church', '喺教堂入面一齊唱歌嘅一羣人。'], ['to spare', 7, ['多出嚟', '唔夠用', '好貴'], 'had only yellow paper', '用唔完，可以俾人哋嘅。']],
        q: [['Silver 本來想做乜嘢？', '好強力嘅膠水', '黃色嘅紙', '一本歌書', 0], ['Art Fry 點解需要嗰種膠水？', '書籤成日跌出嚟', '佢嘅書破咗', '佢想寫便條', 7], ['「有答案，冇問題」係講乜嘢？', '嘢做出嚟，但唔知有乜嘢用', '考試太容易', '冇人肯答佢', 5]] }
    ],
    wd: [
      { n: '零件', w: ['lid|O|蓋子|Put the lid back on.|將蓋子蓋返去。', 'blade|O|刀刃；葉片|The blade is very sharp.|刀刃好利。', 'pedal|O|踏板|One pedal fell off.|有一個踏板跌咗。', 'strap|O|帶子|The strap is too short.|條帶太短喇。', 'wheel|O|輪|The back wheel is flat.|後輪冇氣。', 'lever|O|操縱杆；槓桿|Pull this lever gently.|輕輕拉呢條操縱杆。', 'motor|O|摩打；馬達|The motor is still warm.|個馬達仲係暖嘅。', 'gear|O|齒輪；裝備|A small gear is missing.|少咗一個細齒輪。'] },
      { n: '材料', w: ['material|O|材料；布料|What material is this?|呢個係乜嘢材料？', 'rubber|O|橡膠；抹膠|The ball is made of rubber.|呢個球係橡膠做嘅。', 'iron|O|鐵；熨斗|The gate is made of iron.|大門係鐵做嘅。', 'copper|O|銅|Old copper turns green.|舊嘅銅會變綠。', 'leather|O|皮革|He wore a leather belt.|佢戴住一條皮帶。', 'fabric|O|布料|This fabric feels soft.|呢種布料摸起嚟好軟。', 'foam|O|泡沫；海綿|The seat is filled with foam.|座位入面係海綿。', 'thread|O|線；一串留言|I need some white thread.|我要一啲白線。'] },
      { n: '點樣好用', w: ['portable|C|方便攜帶嘅|It comes with a portable fan.|佢附送一把可以帶走嘅風扇。', 'durable|C|耐用嘅|We want something durable.|我哋想要耐用嘅嘢。', 'waterproof|C|防水嘅|My watch is waterproof.|我嘅手錶防水。', 'lightweight|C|輕身嘅|She bought a lightweight coat.|佢買咗一件輕身嘅大衣。', 'handy|C|好用嘅；就手嘅|That is a handy little tool.|嗰個係件好用嘅細工具。', 'compact|C|細巧嘅|The new model is more compact.|新款更加細巧。', 'automatic|C|自動嘅|The doors are automatic.|嗰啲門係自動嘅。', 'technical|C|技術嘅|It is a technical problem.|呢個係技術問題。'] },
      { n: '由無到有', w: ['inventor|S|發明家|The inventor was only eleven.|嗰個發明家得十一歲。', 'patent|O|專利|She has a patent for it.|佢幫件嘢攞到專利。', 'prototype|O|樣板；原型|The first prototype broke.|第一個樣板壞咗。', 'laboratory|A|實驗室|He slept in the laboratory.|佢喺實驗室入面瞓覺。', 'flaw|O|缺陷|The plan has one big flaw.|計劃有一個好大嘅缺陷。', 'breakthrough|O|突破|It was a real breakthrough.|嗰真係一個突破。', 'component|O|組件；零件|Every component is tested.|每個組件都經過測試。', 'innovation|O|創新|We need more innovation.|我哋需要更多創新。'] }
    ],
    ac: { t: '砌一件嘢', tip: ['讀完，腦入面先有一幅畫', '比較嘅字要睇清楚：twice as long 係長一倍，the longer side 係比較長嘅嗰邊。先畫喺腦入面，再揀。'], s: [
      ['Make the handle *twice as long as* the blade.', '手柄要比刀刃長一倍。', ['knife:12', 'knife:21', 'knife:11'], 1, 'twice as long as：前面嗰個（handle）係長嘅。'],
      ['Fold the paper in half, then cut a circle *out of the fold*.', '將紙對摺，再喺摺痕上剪走一個圓形。', ['fold:c', 'fold:e', 'fold:2'], 0, '喺摺痕上剪：打開之後，洞喺正中間。'],
      ['Fix the wheels to the *longer* side, and leave the top *open*.', '輪子裝喺比較長嘅嗰一邊，上面唔好封。', ['cartb:lc', 'cartb:so', 'cartb:lo'], 2, 'the longer side 係長嘅嗰邊；open 係冇蓋。'],
      ['Drill three holes in a row, *closer to the left end*.', '鑽三個排成一行嘅洞，要貼近左邊。', ['bar:r', 'bar:l', 'bar:v'], 1, 'in a row 係一行；closer to the left end 係偏左。'],
      ['Tie a knot in *every string but the shortest*.', '除咗最短嗰條，每條繩都打一個結。', ['str:s', 'str:a', 'str:n'], 2, 'every … but：全部都要，得一個例外。'],
      ['Balance the two boxes by moving the heavy one *nearer the middle*.', '將重嘅箱移近中間，令兩邊平衡。', ['bal:n', 'bal:t', 'bal:f'], 0, 'nearer the middle：靠近中間；兩邊要一樣平。'] ] },
    wh: { t: '邊個諗出嚟嘅？', tip: ['先搵動作，再問：邊個做嘅？', '名字放喺最前，唔一定係佢做嘅。It was … who 會直接講出係邊個；whose 後面係嗰個人嘅嘢或者屋企人。'], s: [
      ['The inventor was robbed of her idea by the man she had trained, and her boss said nothing.', '發明家教過嘅男人偷走咗佢嘅主意，佢嘅老細竟然一聲都唔出。', ['rob', '搶走…嘅嘢'], [['woman', 'the inventor', '發明家'], ['man', 'the man', '嗰個男人'], ['suit', 'her boss', '佢嘅老細']], [1, 0], 'was robbed by the man：搶嘅係男人，佢係受害嘅。'],
      ['It was the student who corrected the professor; his friend only laughed.', '改正教授嘅係學生，佢嘅朋友只係喺度笑。', ['correct', '改正'], [['prof', 'the professor', '教授'], ['girl', 'the student', '學生'], ['boy', 'his friend', '佢嘅朋友']], [1, 0], 'It was … who：前面嗰個人（學生）做動作。'],
      ['The robot that Nina built chased the dog that belonged to Omar.', 'Nina 做嘅機械人，追住 Omar 嘅狗。', ['chase', '追'], [['girl', 'Nina', 'Nina'], ['robotx', 'the robot', '機械人'], ['dog', 'the dog', '狗']], [1, 2], '攞走兩截 that：The robot chased the dog.'],
      ['The boy whose sister fixed the plane was praised by their teacher.', '妹妹整好咗飛機嘅嗰個男仔，得到老師稱讚。', ['praise', '稱讚'], [['girl', 'his sister', '佢妹妹'], ['boy', 'the boy', '男仔'], ['prof', 'their teacher', '佢哋嘅老師']], [2, 1], 'whose sister … 只係介紹佢。得到稱讚嘅係男仔。'],
      ['The banker laughed at the woman his son later worked for.', '銀行家取笑嗰個女人，後來佢個仔反而幫佢做嘢。', ['work for', '替…工作'], [['suit', 'the banker', '銀行家'], ['woman', 'the woman', '嗰個女人'], ['boy', 'his son', '佢仔']], [2, 1], 'the woman his son worked for：替佢工作嘅係仔。'],
      ['Having been taught by her aunt, Zoe went on to teach the king.', 'Zoe 跟阿姨學識之後，仲去教國王。', ['teach', '教（最後一次）'], [['woman', 'her aunt', '佢阿姨'], ['girl', 'Zoe', 'Zoe'], ['crown', 'the king', '國王']], [1, 2], 'Having been taught 係「俾人教完之後」；跟住佢去教國王。'] ] },
    ik: { t: '說明書省去嘅字', tip: ['講過嘅字，唔會再講一次', '說明書同廣告最鍾意省字。than 後面、as … as 後面、可以省去嘅都會省去。'], s: [
      ['This lamp {uses} less power than the old one [uses].', '呢盞燈慳電過舊嗰盞。', ['uses', 'costs', 'lamp'], 0, 'than 後面省咗動詞 uses。'],
      ['The robot can {climb stairs}, though not very fast [climb stairs].', '機械人可以上樓梯，不過唔太快。', ['be a robot', 'climb stairs', 'talk'], 1, 'though not very fast：上樓梯上得唔快。'],
      ['Press the red {button} once and the green one [button] twice.', '撳紅色掣一次，綠色掣兩次。', ['light', 'time', 'button'], 2, 'one 代替 button。'],
      ['She said it would {fly}, and to our surprise it did [fly].', '佢話佢會飛，估唔到真係飛咗。', ['fly', 'say so', 'surprise us'], 0, 'did 代替 flew（fly 嘅過去式）。'],
      ['{Use it} at home, at work, or [use it] on the train.', '喺屋企、返工、搭火車，都可以用。', ['stay', 'buy it', 'use it'], 2, '廣告淨係講一次 use it，後面嘅都省去。'],
      ['Some {parts} are made of steel, others [parts] of wood.', '有啲零件係鋼做嘅，有啲係木做嘅。', ['houses', 'parts', 'people'], 1, 'others 係 other parts；are made 都省去咗。'] ] }
  });

  /* ═════ 第 82 站 城市 ═════ */
  S(82, {
    st: { n: '城市', can: '睇得明規劃通告、地區介紹同城市新聞：嗰度以前係乜嘢、將來會變成乜嘢、對邊個有好處', st: [86], art: 's82',
      more: ['讀完指示，腦入面先有一幅畫', '邊個做、做喺邊個身上？唔好淨係睇次序', '英文會省去講過嘅字，自己補返'] },
    tr: { n: '地方字，拆開睇', idea: '城市嘅長字好多係兩個短字合成：foot（腳）加 bridge（橋）係行人天橋。先由中間切開，兩邊各想一幅畫，再合起嚟。',
      ex: ['We crossed the busy road by the *footbridge*.', 'foot（腳）＋ bridge（橋）：用腳走嘅橋。', 'crossed the busy road'],
      l: [
        { n: '兩個短字', s: [
          ['The old harbour is now a *waterfront* full of cafes.', '舊海港變成咗充滿咖啡舖嘅海濱。', ['海濱', '水塘', '水喉'], 'old harbour', 'water（水）＋ front（前面）：喺水嘅前面。'],
          ['From the hill you can see the whole *skyline* at night.', '夜晚由山上，可以見到成條大廈嘅輪廓線。', ['大廈輪廓', '飛機航線', '晾衣繩'], 'From the hill|at night', 'sky（天空）＋ line（線）：大廈同天空之間嘅線。'],
          ['Take the *underpass*; the road above is too busy.', '行地下隧道啦，上面嘅路太多車。', ['行人隧道', '天橋', '考試'], 'the road above', 'under（下面）＋ pass（通過）：由下面過。'],
          ['He sells fruit from a *roadside* stall.', '佢喺路邊嘅攤檔賣水果。', ['路邊嘅', '網上嘅', '船上嘅'], 'sells fruit from a', 'road（路）＋ side（隔籬）。'],
          ['Our street is a *dead end*, so few cars come in.', '我哋嘅街係掘頭路，所以好少車入嚟。', ['掘頭路', '墳場', '終點站'], 'few cars come in', 'dead（死）＋ end（盡頭）：行唔通，只可以掉頭。'],
          ['The *doorstep* was wet, and I nearly fell going in.', '門前嘅梯級濕咗，我入去時差啲跌低。', ['門前梯級', '門匙', '門鈴'], 'going in', 'door（門）＋ step（梯級）。']] },
        { n: '城市嘅樣', s: [
          ['It is a *built-up* area with hardly a tree in sight.', '嗰個係個樓宇密集嘅地方，差唔多睇唔到一棵樹。', ['樓宇密集嘅', '好開心嘅', '啱啱起身嘅'], 'hardly a tree in sight', 'build（建）＋ up：周圍都建滿咗。'],
          ['They live on the *outskirts*, an hour from the centre.', '佢哋住喺市郊，離市中心一個鐘。', ['市郊', '裙出面', '海底'], 'an hour from the centre', 'out（外）＋ skirts：城市嘅裙邊，最出面。'],
          ['The *run-down* cinema has broken windows.', '嗰間破落嘅戲院，窗都爛咗。', ['破落嘅', '最新嘅', '跑緊嘅'], 'broken windows', '好似一部用到冇電嘅機器：冇人打理。'],
          ['The streets are *spotless*; even the bins shine.', '街道一塵唔染，連垃圾桶都發光。', ['一塵唔染', '冇燈', '好多斑點'], 'even the bins shine', 'spot（污點）＋ less（冇）。'],
          ['It is a *landlocked* town; the children have never seen the sea.', '嗰個係個內陸小鎮，細路從來冇見過海。', ['四面都係陸地', '鎖咗門', '喺細島上'], 'have never seen the sea', 'land（陸地）＋ locked（鎖住）：俾陸地圍住。'],
          ['We need more *low-cost* homes for young families.', '我哋需要更多平嘅屋俾後生家庭。', ['平嘅', '好矮嘅', '低音嘅'], 'for young families', 'low（低）＋ cost（價錢）。']] }] },
    tx: [
      { k: 'plan', t: '停車場變公園', from: 'CITY PLANNING DEPARTMENT', head: 'Mill Street Car Park', no: 'NOTICE 82', key: [['g', 'new park'], ['w', 'old well'], ['b', 'bus stop'], ['r', 'your home, perhaps']], heads: ['What we want to do', 'When', 'Tell us what you think'], b: `
S This notice|V is|C for everyone who lives within five minutes of Mill Street.=呢份通告，係俾住喺磨坊街五分鐘範圍內嘅每一個人。

S The car park|V will be *turned into*|O a public garden.=停車場會變成一個公眾花園。
S Ninety parking *spaces*|V will go.|S Two hundred trees|V will come.=九十個車位會消失，換返二百棵樹。
S The old well|V will be opened|M again.=嗰口古井會重新開放。

S Work|V *is due to* start|M in March|- and|V should take|O eight months.=工程預定三月開始，大約需要八個月。
S We|V know|O that "should" is a dangerous word.=我哋知，「大約」係個危險嘅詞。

V Write|A to us|M before 15 February.=請喺二月十五日前寫信俾我哋。
S All letters|V will be read,|- even|O the angry ones.=所有信都會有人睇，連鬧人嘅都會。`,
        w: [['turned into', 25, ['變成', '行入', '轉彎'], 'car park|public garden', '前面係舊嘅，後面係新嘅：由一樣變成另一樣。'], ['spaces', 8, ['車位', '太空', '空白鍵'], 'parking', 'parking 後面嘅 space：可以停一部車嘅位置。'], ['is due to', 7, ['預定', '因為', '欠錢'], 'start in March', 'due to 加動詞：排好咗時間，將會發生。']],
        q: [['停車場將來會變成乜嘢？', '有樹嘅花園', '商場', '巴士站', 1], ['「should」點解危險？', '工程可能會遲', '工地好危險', '呢個字好難拼', 5], ['想表示反對，應該點樣做？', '二月十五日前寫信', '三月去示威', '打電話俾司機', 6]] },
      { k: 'talk', t: '問路', av: 'f2', pic: 'mapx lost', vo: 'fm', b: `
A>- Excuse me,|- is|S the old town|C near here?=請問，舊城喺呢度附近嗎？
B>S You|V are standing|A in it.=你而家就企喺舊城入面。
A>S The one|D with the *narrow* streets|D and the little shops?=有窄窄嘅街、細細嘅舖頭嗰個？
B>S They|V *widened*|O the streets|M last year.=舊年佢哋將街道擴闊咗。
A>- And|S the shops?=嗰啲細舖呢？
B>- See|S that hotel?=見到嗰間酒店嗎？
A>- Oh.|S The guidebook|V says|N it is "full of *charm*".=噢。旅遊書話呢入面「充滿魅力」。
B>S The hotel|V has|O a photo of it|A in the lift.=酒店嘅𨋢入面有一張佢嘅照片。
A>- And|S the fish market?=咁魚市場呢？
B>S Second floor.|S It|V is|C a spa|M now.=二樓，而家係水療中心。`,
        w: [['narrow', 15, ['窄嘅', '新嘅', '濕嘅'], 'the little shops', '舊城嘅街道，同「細舖」係同一種感覺；後來又要擴闊。'], ['widened', 59, ['擴闊咗', '洗乾淨咗', '關閉咗'], 'the streets last year', 'wide（闊）＋ en（令佢變）。'], ['charm', 29, ['魅力', '噪音', '老鼠'], 'full of|guidebook', '旅遊書用嚟稱讚一個地方嘅字。']],
        q: [['舊城點樣咗？', '差唔多全部冇喇', '搬去海邊', '喺維修', 3], ['細舖變成咗乜嘢？', '一間酒店', '停車場', '一條隧道', 5], ['邊度仲睇到舊城？', '𨋢入面嘅照片', '旅遊書嘅封面', '魚市場', 7]] },
      { k: 'news', t: '山坡上嘅扶手電梯', head: 'The Hill With an Escalator', pic: 'stairs home', b: `
S Comuna 13|V is|C a crowded hillside in Medellín, Colombia.=Comuna 13 係哥倫比亞麥德林一個擠滿屋嘅山坡。
M For years|S it|V was known|M for one thing:|O *violence*.=多年嚟，佢只因為一件事出名：暴力。
S People there|V climbed|O the equal of twenty-eight floors|N to get home.=嗰度嘅人返屋企，等於要爬二十八層樓。
S They|V did|O it|M with shopping,|- with babies,|- and in the rain.=拎住買嚟嘅嘢要爬，攬住BB要爬，落雨都要爬。

M In December 2011,|S the city|V opened|O an outdoor *escalator*|A there.=2011 年 12 月，市政府喺嗰度開咗一條戶外扶手電梯。
S It|V is|C 384 metres long,|M in six parts,|- and|S it|V is|C free.=佢長 384 米，分成六段，唔使俾錢。
S A climb of thirty-five minutes|V became|O a ride of six.=本來要爬三十五分鐘，變成只要六分鐘。

M Today|S the walls beside it|V are covered|M in paintings,|- and|S visitors|V *queue*|N to see them.=今日，隔籬嘅牆畫滿咗壁畫，遊客排隊嚟睇。
S Not everyone|V is|C happy|M about the crowds.=有咁多人，唔係個個都開心。
- But|S an old woman|V told|O reporters|N that her bread now came home warm.=不過有位老婆婆對記者話，佢買嘅麪包，而家返到屋企仲係暖嘅。`,
        w: [['violence', 29, ['暴力', '音樂', '美食'], 'one thing', '後面講佢變好喇，遊客先敢嚟：以前係壞事。'], ['escalator', 20, ['扶手電梯', '圖書館', '泳池'], 'A climb|a ride of six', '本來要爬，而家可以坐住上去。'], ['queue', 41, ['排隊', '逃走', '俾錢'], 'visitors|the crowds', '人好多，又想睇：要等。']],
        q: [['以前嗰度嘅人返屋企有乜嘢困難？', '要爬好高嘅山', '冇巴士錢', '要過一條河', 2], ['扶手電梯帶嚟乜嘢改變？', '三十五分鐘變六分鐘', '房租平咗', '唔再落雨', 6], ['麪包仲係暖嘅，說明咗乜嘢？', '返屋企快咗好多', '麪包舖搬近咗', '天氣好熱', 9]] },
      { k: 'mail', t: '噴泉投訴', from: 'Westbay City Council', sub: 'RE: The fountain outside your window', pic: 'fount moon', b: `
- Dear Mrs Tran,=陳太太：
- Thank you|M for your letter about the new *fountain*.=多謝你來信講新嘅噴泉。
S We|V are|C sorry|N to hear that it wakes you at night.=知道佢喺夜晚嘈醒你，我哋好抱歉。
S The water|V is|C now switched off|M between 11 p.m. and 7 a.m.=而家，夜晚十一點到朝早七點會閂水。
S You|V also ask|O about the frogs.|S Those|V are not|C ours.=你都問到嗰啲青蛙。佢哋唔係我哋嘅。
S They|V *moved in*|M on their own|M last Tuesday,|- and|S we|V have no power|M over them.=佢哋上星期二自己搬入嚟，我哋管唔到佢哋。
S One resident|V has suggested|N closing the window.=有居民建議閂上窗。
S Another|V has suggested|N opening it wider.=另一位建議開大少少。
S We|V *pass on* both ideas|M without comment.=我哋兩個意見都轉告你，唔加評論。
- Yours sincerely,|- Parks and Water=公園同水務組 敬上`,
        w: [['fountain', 41, ['噴泉', '鐘樓', '工地'], 'The water|the frogs', '有水、會響、青蛙鍾意：喺廣場上噴水嘅。'], ['moved in', 25, ['搬入嚟', '行吓', '感動'], 'on their own last Tuesday', '好似人搬屋：由別處嚟住下。'], ['pass on', 25, ['轉告', '過身', '超車'], 'both ideas without comment', '聽到咗，再話俾你知：唔加自己嘅意見。']],
        q: [['噴泉而家幾時冇水？', '夜晚十一點到朝早七點', '成個星期二', '落雨嗰陣', 3], ['青蛙係邊個放入去嘅？', '佢哋自己嚟', '市議會', '陳太太', 5], ['有人建議開大窗，點解？', '鍾意聽青蛙叫', '想噴泉大少少', '天氣太熱', 7]] },
      { k: 'feat', t: '過關：路下面嘅河', from: 'CITIES', head: 'The River Under the Road', sub: 'Seoul buried a stream. Forty years later, it dug it up again.', by: 'Min Seo Park', pic: 'cheong', pull: 'Fish, birds and office workers with bare feet have come back.', b: `
S A stream|V runs|A through the middle of Seoul.=一條細河流過首爾市中心。
M After the war,|S poor families|V lived|A along it|A in wooden *huts*,|- and|S the water|V turned|C black.=戰爭之後，窮苦人家住喺河邊嘅木屋入面，河水變成黑色。
M From 1958,|S the city|V covered|O it|M with concrete.=由 1958 年起，市政府用混凝土冚住咗佢。
S A motorway on legs|V was built|A on top.=上面再建咗一條高架公路。
S People|V were|C proud of it.=嗰陣嘅人都引以為榮。

M By 2003,|S about 168,000 cars|V used|O the road|M every day,|- and|S it|V was *falling apart*.=到咗 2003 年，每日約有十六萬八千架車使用嗰條路，而佢越嚟越爛。
S The city|V could repair|O it.|- Instead,|S it|V pulled it down.=市政府可以維修佢，但選擇將佢拆咗。
S Shop owners|V were|C furious.|S Experts|V expected|O terrible traffic.=店主好嬲。專家預計交通會一團糟。

M In 2005,|S nearly six kilometres of water|V saw|O the sky|M again.=2005 年，差唔多六公里長嘅河水，再次見到天空。
S The feared traffic jam|V never quite came:|S some people|V had left|O the car|A at home.=大家擔心嘅大塞車冇真係出現：有啲人將車留喺屋企。
M On summer days|S it|V is|C several degrees cooler|A beside the stream|M than a few streets away.=夏天，河邊比隔幾條街涼幾度。
S Fish, birds and office workers with bare feet|V have come back.=魚、雀仔同赤腳嘅返工族都返嚟咗。

S Some|V say|N it cost too much,|- and that|S the water|V has to be *pumped*|A in.=有人話花費太大，而且河水要用泵抽入嚟。
S They|V are|C right.|- But|S nobody|V has asked|M for the road|A back.=佢哋講得啱。不過，冇人話要返嗰條路。`,
        w: [['huts', 5, ['細屋', '帽', '木船'], 'poor families lived|wooden', '木做嘅，窮人住喺入面。'], ['falling apart', 25, ['就快散架', '跌入河入面', '越嚟越熱鬧'], 'could repair it', '要維修：路已經一塊塊爛落嚟。'], ['pumped', 72, ['用泵抽', '飲掉', '染色'], 'the water has to be', '水唔會自己嚟，要用機器打入嚟。']],
        q: [['市政府點解唔維修公路？', '選擇俾河重見天日', '冇工人', '公路太短', 6], ['拆咗路之後，交通點樣？', '冇大家擔心嘅咁差', '完全停頓', '多咗好多車', 9], ['對呢條河有乜嘢批評？', '花費大，水要用泵抽', '河太長', '魚太多', 12]] }
    ],
    wd: [
      { n: '城市嘅部分', w: ['district|A|地區|This is a quiet district.|呢區好靜。', 'suburb|A|郊區|They moved to a suburb.|佢哋搬去郊區。', 'downtown|A|市中心|I work downtown.|我喺市中心返工。', 'avenue|A|大道|Trees line the avenue.|大道兩旁都係樹。', 'alley|A|小巷|A cat ran down the alley.|一隻貓跑入小巷。', 'plaza|A|廣場|We met in the plaza.|我哋喺廣場見面。', 'landmark|O|地標|The tower is a landmark.|嗰座塔係地標。', 'skyscraper|O|摩天大廈|They are building a skyscraper.|佢哋起緊一座摩天大廈。'] },
      { n: '邊一種地方', w: ['urban|C|城市嘅|Urban life is fast.|城市生活節奏好快。', 'rural|C|鄉郊嘅|She teaches at a rural school.|佢喺鄉郊學校教書。', 'residential|C|住宅嘅|It is a residential street.|呢個係一條住宅街。', 'industrial|C|工業嘅|The industrial area is by the river.|工業區喺河邊。', 'historic|C|有歷史價值嘅|We stayed in a historic hotel.|我哋住喺一間歷史悠久嘅酒店。', 'coastal|C|沿海嘅|Coastal towns get more wind.|沿海城鎮比較大風。', 'vacant|C|吉咗嘅|The shop has been vacant for years.|嗰間舖頭吉咗多年。', 'entire|C|成個嘅|The entire street was closed.|成條街都封咗。'] },
      { n: '路上嘅嘢', w: ['traffic|S|交通；車流|The traffic is terrible today.|今日交通好差。', 'tram|O|電車|The tram stops here.|電車喺呢度停。', 'highway|A|公路|The highway is closed tonight.|公路今晚封閉。', 'overpass|O|天橋|Walk under the overpass.|由天橋下面行過。', 'cyclist|S|踩單車嘅人|A cyclist waved at me.|一個踩單車嘅人向我揮手。', 'commuter|S|通勤嘅人|Every commuter knows this song.|每個通勤嘅人都識呢首歌。', 'congestion|S|擠塞|Congestion is worse at eight.|八點塞得更加犀利。', 'pavement|A|行人路|Keep to the pavement.|請行行人路。'] },
      { n: '管理城市', w: ['committee|S|委員會|The committee meets on Mondays.|委員會逢星期一開會。', 'association|S|協會|She joined a tenants association.|佢加入咗租客協會。', 'facility|O|設施|The town has a new sports facility.|小鎮有新嘅運動設施。', 'capacity|O|容量；能力|The hall has a capacity of 300.|禮堂可以容納三百人。', 'storage|O|儲存；貯物|We need more storage space.|我哋需要更多貯物空間。', 'transportation|O|交通工具；運輸|Public transportation is cheap here.|呢度嘅公共交通好平。', 'agency|S|代理公司；機構|The agency found us a flat.|代理公司幫我哋搵到一個單位。', 'conference|A|大型會議|She spoke at the conference.|佢喺大型會議上發言。'] }
    ],
    ac: { t: '喺地圖上', tip: ['讀完，腦入面先有一幅畫', '想像自己企喺路上。past 係行過佢，across from 係對面，one stop before 係早一個站落車。'], s: [
      ['Go *past* the bank and take the *second* turning on the left.', '行過銀行，喺第二個路口轉左。', ['way:1l', 'way:2r', 'way:2l'], 2, 'the second turning on the left：數到第二個路口，向左。'],
      ['The new bench goes *across from* the school, not next to it.', '新嘅長椅放喺學校對面，唔係隔籬。', ['strt:across', 'strt:next', 'strt:front'], 0, 'across from：隔住一條路。'],
      ['Get off *one stop before* the museum.', '喺博物館前一個站落車。', ['tramx:3', 'tramx:2', 'tramx:4'], 1, '博物館係第三個站，早一個就係第二個。'],
      ['Plant a tree at *each end* of the bridge, but *none* in the middle.', '橋嘅兩頭各種一棵樹，中間唔好種。', ['brdg:101', 'brdg:010', 'brdg:111'], 0, 'each end：兩頭都要；none：一棵都冇。'],
      ['The path runs *alongside* the river and never *crosses* it.', '細路沿住河走，從來不過河。', ['rivr:x', 'rivr:e', 'rivr:a'], 2, 'alongside：並排走，好似兩條平行線。'],
      ['Park the car *with its back to* the wall.', '泊車時，車尾對住牆。', ['park:f', 'park:b', 'park:s'], 1, 'with its back to：背向。車頭向外。'] ] },
    wh: { t: '邊個拆咗邊個嘅？', tip: ['先搵動作，再問：邊個做嘅？', '新聞鍾意將受影響嘅人放喺最前。見到 be 加動作，就去搵 by；冇 by，就喺前後搵係邊個。'], s: [
      ['The mayor whom the shop owners had attacked in the papers was cheered by the cyclists.', '店主喺報紙上鬧過嘅市長，得到踩單車嘅人歡呼。', ['cheer', '為…歡呼'], [['crown', 'the mayor', '市長'], ['cook', 'the shop owners', '店主'], ['cyc', 'the cyclists', '踩單車嘅人']], [2, 0], '主幹係 The mayor was cheered by the cyclists.'],
      ['The tourists, who had lost their guide, were followed all day by a dog.', '遊客同導遊走散咗，俾一隻狗跟咗成日。', ['follow', '跟住'], [['man', 'the tourists', '遊客'], ['staff', 'their guide', '導遊'], ['dog', 'a dog', '一隻狗']], [2, 0], 'were followed by a dog：跟喺後面嘅係狗。'],
      ['The builder said that the engineer, not he, had misled the council.', '建築商話，誤導議會嘅係工程師，唔係佢。', ['mislead', '誤導'], [['hat', 'the builder', '建築商'], ['suit', 'the engineer', '工程師'], ['hallx', 'the council', '議會']], [1, 2], 'the engineer, not he：做嘅係工程師。呢個係建築商嘅講法。'],
      ['A letter from the old lady, not from her son, made the architect change his mind.', '令建築師改變主意嘅，係老太太嘅信，唔係佢仔嘅信。', ['persuade', '說服'], [['gran', 'the old lady', '老太太'], ['suit', 'the architect', '建築師'], ['man', 'her son', '佢仔']], [0, 1], 'made … change his mind：係老太太說服咗建築師。'],
      ['The cat the bus driver feeds bit the inspector.', '巴士司機餵嘅嗰隻貓，咬咗督察。', ['bite', '咬'], [['staff', 'the bus driver', '巴士司機'], ['cat', 'the cat', '貓'], ['suit', 'the inspector', '督察']], [1, 2], 'the bus driver feeds 係介紹貓。主幹：The cat bit the inspector.'],
      ['Not until the student sued the company did the city thank her.', '直到嗰個學生告咗公司，市政府先多謝佢。', ['sue', '控告'], [['suit', 'the company', '公司'], ['girl', 'the student', '學生'], ['hallx', 'the city', '市政府']], [1, 0], '前半句次序冇變：the student sued the company。'] ] },
    ik: { t: '通告省去嘅字', tip: ['講過嘅字，唔會再講一次', '兩件事對比嗰陣，第二件只會講唔同嘅部分。相同嘅動作，要自己補返去。'], s: [
      ['The north side {has a park}; the south side does not [have a park].', '北面有公園，南面冇。', ['have a side', 'like it', 'have a park'], 2, 'does not 後面省咗 have a park。'],
      ['Buses may {turn left}, but cars may not [turn left].', '巴士可以轉左，但其他車唔可以。', ['turn left', 'be buses', 'stop'], 0, 'may not 後面省咗 turn left。'],
      ['The library {will move} in May, and the clinic [will move] in June.', '圖書館五月搬，診所六月搬。', ['is new', 'will move', 'will close'], 1, '逗號後面省咗 will move：clinic in June 中間少咗動作。'],
      ['Fewer {people} live here now than [people] did in 1960.', '而家住喺呢度嘅人，比 1960 年少。', ['houses', 'years', 'people'], 2, 'than 後面省咗 people；did 代替 lived。'],
      ['We asked for {more trees}, and we got them [more trees].', '我哋要求多種樹，結果真係有。', ['more trees', 'questions', 'the city'], 0, 'them 代替 more trees。'],
      ['They promised to {finish by spring}, but I doubt they will [finish by spring].', '佢哋應承春天前完工，但我好懷疑。', ['promise', 'finish by spring', 'doubt it'], 1, 'they will 後面省咗 finish by spring。'] ] }
  });

  /* ═════ 第 83 站 音樂 ═════ */
  S(83, {
    st: { n: '音樂', can: '睇得明唱片介紹、樂評同音樂會故事：聲係點樣嘅、邊個喺唱、嗰一晚發生咗乜嘢事', st: [87], art: 's83',
      more: ['讀完指示，腦入面先有一幅畫', '邊個做、做喺邊個身上？唔好淨係睇次序', '英文會省去講過嘅字，自己補返'] },
    tr: { n: '聽得到嘅形容詞', idea: '聲睇唔到，英文就借其他感覺嚟講：絲絨係滑嘅，碎石係粗嘅。先想嗰樣嘢摸起嚟點樣，再睇聽嘅人有乜嘢反應。',
      ex: ['His *gravelly* voice sounded like a truck on stones.', 'gravel 係碎石：粗粗沙沙嘅聲。', 'like a truck on stones'],
      l: [
        { n: '聲嘅觸感', s: [
          ['Her *velvet* voice sent the baby to sleep.', '佢柔滑嘅聲，氹到BB瞓着咗。', ['柔滑嘅', '刺耳嘅', '沙啞嘅'], 'sent the baby to sleep', 'velvet 係絲絨：又軟又滑。'],
          ['A *piercing* whistle made us cover our ears.', '一聲刺耳嘅哨子聲，令我哋掩住耳仔。', ['刺耳嘅', '好低嘅', '好聽嘅'], 'cover our ears', 'pierce 係刺着：好似刺入耳仔入面。'],
          ['From under the pillow came a *muffled* ring.', '枕頭下傳嚟一下悶悶嘅鈴聲。', ['俾悶住嘅', '好清楚嘅', '好貴嘅'], 'From under the pillow', '電話俾枕頭壓住，聲會點樣？'],
          ['Each *crisp* note fell like a drop of ice.', '每個清脆嘅音，都好似一滴冰跌落嚟。', ['清脆嘅', '混濁嘅', '過鹹嘅'], 'like a drop of ice', 'crisp 都會用嚟講薯片：一咬就碎，乾淨利落。'],
          ['The *mellow* sound of the cello made everyone relax.', '大提琴圓潤嘅聲，令每個人都放鬆落嚟。', ['圓潤柔和嘅', '急速嘈嘅', '走咗音嘅'], 'made everyone relax', '熟透嘅水果、陳年嘅酒都叫 mellow：唔刺激。'],
          ['He gave a *hollow* laugh; he was not really amused.', '佢乾笑咗一聲，其實唔覺得好笑。', ['空洞嘅', '開懷嘅', '細路嘅'], 'not really amused', 'hollow 係中間吉嘅：笑聲入面冇感情。']] },
        { n: '聽完嘅感覺', s: [
          ['It was an *upbeat* song, and even my father danced.', '嗰個係首輕快嘅歌，連爸爸都跳起舞嚟。', ['輕快嘅', '悲傷嘅', '好長嘅'], 'even my father danced', 'up（向上）＋ beat（拍子）：令人精神起嚟。'],
          ['It is a *haunting* tune. I could not forget it for days.', '嗰段旋律縈繞唔散，我幾日都忘記唔到。', ['縈繞唔散嘅', '好嘈嘅', '平嘅'], 'could not forget it', 'haunt 係鬼魂唔肯走：旋律留喺腦入面。'],
          ['The *soothing* music took my headache away.', '舒緩嘅音樂帶走咗我嘅頭痛。', ['令人舒服嘅', '令人驚嘅', '令人肚餓嘅'], 'took my headache away', '頭痛都好喇：呢種音樂令人平靜。'],
          ['They played a *rousing* march, and the crowd stood up.', '佢哋奏起激昂嘅進行曲，觀眾都企咗起身。', ['激昂嘅', '催眠嘅', '好短嘅'], 'the crowd stood up', 'rouse 係喚醒：令人起嚟。'],
          ['The song is *monotonous*: the same two notes for an hour.', '嗰首歌好單調，一個鐘都係嗰兩個音。', ['單調嘅', '感人嘅', '新鮮嘅'], 'the same two notes for an hour', 'mono（一個）＋ tone（音）。'],
          ['He sang *off-key*, and the dog left the room.', '佢唱走音，連隻狗都走咗出房。', ['走音', '好準', '唔記得咗鎖門'], 'the dog left the room', 'off（離開）＋ key（調）：離開咗調。']] }] },
    tx: [
      { k: 'disc', t: '洗碗時聽嘅唱片', from: 'THE LATE DISHES', head: 'Songs for Washing Up', heads: ['Hot Water', 'Whose Turn Is It?', 'The Pan (Slow Version)', 'Dry'], len: ['2:41', '3:05', '9:58', '0:32'], b: `
S Four songs about one kitchen,|- made|M for people with wet hands.=四首關於一個廚房嘅歌，寫俾雙手濕透嘅人。

S A warm, *upbeat* start.|S You|V can hear|O real plates.=溫暖輕快嘅開始。你會聽到真係碟聲。

S Two voices|V *argue*|M in perfect time.=兩把聲嗌緊交，拍子就完全一致。
S The *chorus*|V is|C one word:|C "Yours."=副歌得一個字：「你。」

S Nearly ten minutes long,|M like the job itself.=差唔多十分鐘，就好似呢份工作一樣長。
S Halfway through,|S you|V can hear|O somebody|V giving up.=到咗一半，你會聽到有人放棄。

S No words.|S Just|O a towel, a cupboard door and a cat asking for dinner.=冇歌詞。得毛巾聲、櫃門聲，同一隻討食嘅貓。
S It|V reminds|O me|M of my mother.=佢令我諗起媽媽。`,
        w: [['upbeat', 13, ['輕快嘅', '悲傷嘅', '好貴嘅'], 'warm', '同 warm 放喺一齊，係正面嘅字。up 係向上。'], ['argue', 41, ['嗌交', '瞓着', '結婚'], 'Two voices|"Yours."', '歌名係「輪到邊個？」，兩個人都話係對方。'], ['chorus', 5, ['副歌', '廚房', '結他'], 'is one word', '一首歌入面重複唱嘅嗰一段。']],
        q: [['第二首歌嘅人嘈緊乜嘢？', '邊個去洗碗', '邊個唱得好', '邊個煮飯', 3], ['第三首點解咁長？', '嗰個煲都要洗好耐', '歌手唔記得咗歌詞', '有好多樂器', 4], ['最後一首有乜嘢特別？', '冇歌詞', '冇聲', '由貓嚟唱', 6]] },
      { k: 'talk', t: '樓上嘅小提琴', av: 'man', pic: 'violinx stairs', vo: 'mf', b: `
A>S I|V heard|O you|V playing|M last night.=尋晚我聽到你拉琴。
B>- Oh no.|S I|V am|C so sorry.|S I|V *practise*|M with a towel over it.=弊喇，真係對唔住。我練習時用毛巾冚住佢。
A>S It|V sounded|M like a cat in a washing machine.=聽起嚟好似一隻貓喺洗衣機入面。
B>S That|V was|C the slow part.=嗰個係慢板。
A>S My wife|V says|N it is getting better.=我太太話，愈嚟愈好喇。
B>- Really?=真係嗎？
A>S She|V can *recognise*|O the song|M now.|S It|V is|C "Happy Birthday".=佢而家認得出係乜嘢歌，係《生日快樂》。
B>S It|V is|C Bach.=係巴赫。
A>- Ah.|- Well,|M whatever it is,|V keep going.=噢。總之，無論係乜嘢，繼續拉啦。
A>S The man downstairs|V has *moved out*,|- and|S we|V never liked|O him.=樓下嗰個人搬走咗，而我哋一向唔鍾意佢。`,
        w: [['practise', 22, ['練習', '表演', '整返'], 'It is getting better', '同一段拉咗又拉，愈嚟愈好。'], ['recognise', 45, ['認得出', '寫低嚟', '唔記得'], 'the song now', '以前聽唔出係乜嘢，而家知咗。'], ['moved out', 25, ['搬走', '走出嚟', '感動'], 'never liked him', 'out 係出去。鄰居唔見咗，佢哋好開心。']],
        q: [['男人講琴聲好似乜嘢？', '洗衣機入面嘅貓', '生日歌', '巴赫', 2], ['佢太太有冇認啱嗰首歌？', '冇，其實係巴赫', '有，係生日快樂', '佢冇講', 7], ['佢點解叫佢繼續拉？', '憎嘅鄰居搬走咗', '佢拉得好好', '佢想學琴', 9]] },
      { k: 'news', t: '仲有六百多年', head: 'The Concert With 600 Years to Go', pic: 'organx hourg', b: `
A In a small church in Halberstadt, Germany,|S an organ|V is playing|O one *chord*.=喺德國哈爾伯施塔特一間細教堂，一部管風琴奏緊一個和弦。
S It|V has been playing|O it|M for a long time.=佢已經奏咗好耐。
S The piece|V is called|C "As Slow as Possible".=呢首作品叫《越慢越好》。
S Its composer, John Cage,|V did not say|N how slow.=作曲家 John Cage 冇講要幾慢。

S The town|V chose|O 639 years.=小鎮揀咗六百三十九年。
S The performance|V began|M in September 2001|- with|O a *rest*.=演出喺 2001 年 9 月開始，第一個係休止符。
M For seventeen months|S there|V was|C nothing to hear.=足足十七個月，乜嘢都聽唔到。
S Small bags of sand|V hold down|O the keys,|- so|S nobody|V has to sit|A there.=細沙包壓住琴鍵，所以唔使有人坐喺嗰度。

M When the chord changes,|S hundreds of people|V *turn up*|N to hear it happen.=每次轉和弦，都有數以百計嘅人嚟聽。
M Then|S they|V go|A home,|- and|S the organ|V carries on.=之後佢哋返屋企，管風琴繼續奏。
S It|V is to finish|M in 2640.=佢會喺 2640 年奏完。
S Nobody who is listening today|V will know|N how it ends.=今日聽緊嘅人，冇一個會知結局。`,
        w: [['chord', 3, ['和弦', '電線', '門鈴'], 'an organ is playing', '喺琴上可以「奏」嘅嘢：幾個音一齊響。'], ['rest', 8, ['休止符', '其餘嘅人', '餐廳'], 'nothing to hear', 'rest 本來係休息。音樂休息嗰陣，冇聲。'], ['turn up', 25, ['到場', '調大聲', '翻開'], 'hundreds of people|Then they go home', '後面話佢哋返屋企，所以之前係嚟咗。']],
        q: [['演出頭十七個月有乜嘢聲？', '冇聲', '一個和弦', '掌聲', 6], ['點解唔使有人坐住彈？', '沙包壓住琴鍵', '用電腦控制', '有機械人', 7], ['最後一句想講乜嘢？', '冇人活得到完咗嗰日', '結局係秘密', '音樂會取消咗', 11]] },
      { k: 'qa', t: '替人翻琴譜嘅人', from: 'BACKSTAGE', head: 'The Man Nobody Claps For', who: 'Otto Brandt', av: 'man', pic: 'notesx hand', b: `
- Q:|S What|V do|S you|V do|M all evening?=問：成個夜晚你做啲乜嘢？
S I|V sit|A beside the pianist|- and|V turn|O the pages.|S I|V must be|C *invisible*.=我坐喺鋼琴家隔籬翻琴譜。我一定唔可以俾人見到。

- Q:|- Is|S it|C hard?=問：難唔難？
S I|V stand up,|M I turn, I sit.|S My sleeve|V must not touch|O a key.=企起身，翻，坐低。衣袖唔可以碰到琴鍵。
M Once|S I|V turned|O two pages|M *by mistake*.=有一次，我唔小心翻咗兩頁。
S She|V played|O them|M from memory|- and|V smiled|A at me.=佢憑記憶彈咗嗰兩頁，仲對我微笑。
S It|V was|C the coldest smile of my life.=嗰個係我一生見過最凍嘅微笑。

- Q:|V Do|S you|V play|O the piano|M yourself?=問：你自己會彈鋼琴嗎？
S I|V used to.|S I|V was|C good|C but not good enough.=以前會。我彈得唔錯，但仲唔夠好。
S Now|S I|V have|O the best seat|A in the house.=而家我坐喺全場最好嘅位置。
S I|V hear|O her|V breathe|M before the first note.=第一個音之前，我聽得到佢嘅呼吸。

- Q:|- And|M at the end?=問：咁完咗之後呢？
S Everyone|V *rises*.|S I|V pick up|O the music|- and|V leave|M by the side door.=全場起立。我收好琴譜，由側門離開。`,
        w: [['invisible', 45, ['睇唔到嘅', '好高大嘅', '好嘈嘅'], 'must be|leave by the side door', 'in（唔）＋ visible（睇到）。'], ['by mistake', 7, ['唔小心', '好快地', '用手'], 'turned two pages', '本來只應該翻一頁。'], ['rises', 41, ['企起身', '升職', '離開'], 'Everyone|at the end', '音樂會完咗，觀眾會做乜嘢？']],
        q: [['佢嘅工作係乜嘢？', '替鋼琴家翻琴譜', '整返鋼琴', '開門', 1], ['點解嗰個微笑好凍？', '佢翻錯咗頁', '天氣好凍', '佢遲到咗', 4], ['佢鍾意呢份工作嘅乜嘢？', '坐得最近，聽得最清楚', '人工好高', '有好多掌聲', 10]] },
      { k: 'feat', t: '過關：送錯嘅鋼琴', from: 'ONE NIGHT', head: 'The Wrong Piano', sub: 'It was too small, out of tune and half broken. Four million people own the recording.', by: 'Ines Vogel', pic: 'koln', pull: 'A better piano would have given us a different night.', b: `
M In January 1975,|S a teenager named Vera Brandes|V had *booked*|O the opera house in Cologne.=1975 年 1 月，一個叫 Vera Brandes 嘅少女，租咗科隆歌劇院。
S Keith Jarrett|V was to play|O the piano|A there|M alone,|M with no written music.=Keith Jarrett 會喺嗰度獨奏，而且冇樂譜。
S All 1,400 tickets|V were sold.=一千四百張門票全部賣清。
M At half past eleven at night,|M after the opera,|S he|V would begin.=夜晚十一點半，歌劇完咗之後，佢就會開始。

- But|S the hall staff|V had put out|O the wrong piano.=但歌劇院嘅職員搬錯咗鋼琴出嚟。
S It|V was|C a small one,|M used for practice.=嗰個係部細鋼琴，平時用嚟練習。
S The high notes|V were|C thin,|S the low ones|V were|C weak,|- and|S the pedals|V did not work.=高音好單薄，低音好弱，踏板又壞咗。
S Jarrett|V had not slept|- and|S his back|V hurt.=Jarrett 冇瞓過，背又痛。
S He|V *refused* to play.=佢唔肯彈。

S No other piano|V could be brought|A through the rain|M in time.=出面下大雨，嚟唔切運嚟另一部鋼琴。
M For hours|S the tuners|V worked on|O the small one,|M while Brandes talked him round.=調音師用咗幾個鐘修嗰部細鋼琴，Brandes 就喺隔籬說服佢。
M At last|S he|V agreed.=最後佢應承咗。

S He|V kept away|A from the bad notes|- and|V stayed|A in the middle.=佢避開唔好嘅音，只留喺中間嗰一段。
S He|V repeated|O simple patterns|M with his left hand,|M again and again,|N to make the sound bigger.=佢左手不停重複簡單嘅音型，令聲更加厚。
S You|V can hear|O him|V *groaning*|M as he fights it.=你可以聽到佢同鋼琴搏鬥時嘅呻吟聲。
S The microphones|V were|C on.=當時有咪高峰錄緊音。

S The record|V has sold|O about four million copies.=唱片賣咗大約四百萬張。
S It|V is|C one of the best-selling piano albums|A ever.=佢係史上最暢銷嘅鋼琴唱片之一。
S A better piano|V would have given|I us|O a different night.=如果嗰部鋼琴好少少，嗰一晚就唔同喇。`,
        w: [['booked', 35, ['預訂咗', '寫咗一本書', '關閉咗'], 'the opera house|tickets were sold', '開音樂會之前，要先訂好場地。'], ['refused', 22, ['拒絕', '急住', '學識'], 'He|his back hurt', '後面話佢要說服佢，所以佢初初唔肯。'], ['groaning', 66, ['呻吟', '唱歌', '大笑'], 'as he fights it', '好辛苦、好用力時發出嘅聲。']],
        q: [['Jarrett 初初點解唔肯彈？', '鋼琴唔好，佢又好攰', '冇人買票', '佢唔記得咗樂譜', 6], ['佢點樣應付嗰部鋼琴？', '避開唔好嘅音', '自己整返好踏板', '換咗另一部', 12], ['最後一句係講乜嘢？', '正因為鋼琴唔好，先有嗰場演出', '應該換好鋼琴', '嗰晚應該取消', 18]] }
    ],
    wd: [
      { n: '樂器', w: ['violin|O|小提琴|She plays the violin at night.|佢夜晚拉小提琴。', 'cello|O|大提琴|The cello has a deep sound.|大提琴嘅聲好低沉。', 'trumpet|O|小號|Someone is playing a trumpet.|有人吹緊小號。', 'flute|O|長笛|The flute sounds like a bird.|長笛嘅聲好似雀仔。', 'drum|O|鼓|He hit the drum twice.|佢敲咗兩下鼓。', 'keyboard|O|鍵盤；電子琴|She bought a second-hand keyboard.|佢買咗一部二手電子琴。', 'harp|O|豎琴|The harp is taller than me.|豎琴比我仲高。', 'instrument|O|樂器；儀器|What instrument do you play?|你玩乜嘢樂器？'] },
      { n: '一首歌入面', w: ['rhythm|O|節奏|I like the rhythm of this song.|我鍾意呢首歌嘅節奏。', 'melody|O|旋律|The melody is easy to remember.|呢段旋律好容易記。', 'lyrics|O|歌詞|I forgot the lyrics.|我唔記得咗歌詞。', 'chorus|O|副歌；合唱|Everyone sang the chorus.|大家一齊唱副歌。', 'tune|O|曲調|What is that tune?|嗰個係乜嘢曲調？', 'chord|O|和弦|He only knows three chords.|佢只識得三個和弦。', 'harmony|O|同聲；同諧|They sang in harmony.|佢哋唱和聲。', 'volume|O|音量；一冊|Turn the volume down.|將音量調低。'] },
      { n: '發出聲', w: ['hum|V|哼唱|She likes to hum while she cooks.|佢煮飯時鍾意哼歌。', 'strum|V|撥弦|He began to strum his guitar.|佢開始撥結他。', 'clap|V|拍手|Do not clap yet.|先唔好拍手。', 'chant|V|齊聲大叫；吟唱|The fans began to chant his name.|球迷開始齊聲大叫佢嘅名字。', 'echo|V|發出返聲|Our steps echo in the hall.|我哋嘅腳步聲喺大堂迴響。', 'compose|V|作曲；組成|She can compose a song in an hour.|佢一個鐘就可以作一首歌。', 'rehearse|V|排練|We rehearse every Friday.|我哋逢星期五排練。', 'conduct|V|指揮；進行|He will conduct the orchestra.|佢會指揮樂團。'] },
      { n: '台上台下', w: ['choir|S|合唱團|My aunt sings in a choir.|我阿姨喺合唱團唱歌。', 'orchestra|S|管弦樂團|The orchestra has eighty people.|樂團有八十人。', 'composer|S|作曲家|The composer was only twelve.|嗰位作曲家得十二歲。', 'soloist|S|獨奏者|The soloist came on last.|獨奏者最後出場。', 'pianist|S|鋼琴家|The pianist closed her eyes.|鋼琴家閉上眼。', 'concert|A|音樂會|We met at a concert.|我哋喺音樂會上認識。', 'microphone|O|咪高峰|Is this microphone on?|呢個咪高峰開咗未？', 'theme|O|主題|The theme of the party is the sea.|派對嘅主題係大海。'] }
    ],
    ac: { t: '喺舞台上', tip: ['讀完，腦入面先有一幅畫', 'from the right 係由右邊數起；all the way 係去到盡頭；outer 係出面嘅。先睇清楚由邊度數起。'], s: [
      ['Stand to the left of the piano with your *back to the audience*.', '企喺鋼琴左邊，背對觀眾。', ['stg:lf', 'stg:lb', 'stg:rb'], 1, 'back to the audience：觀眾淨係睇到你嘅背。'],
      ['Press the *second key from the right* and hold it down.', '撳住由右邊數起嘅第二個琴鍵。', ['keys:2', 'keys:7', 'keys:6'], 2, 'from the right：由右邊開始數。'],
      ['Turn the volume *all the way down*, then up *just a little*.', '將音量調到最低，再調高少少。', ['vol:15', 'vol:0', 'vol:85'], 0, '先去到零，再加少少。'],
      ['Leave the *front row* empty; everyone else sits *behind* it.', '留空第一行，其他人坐喺後面。', ['rows:110', 'rows:011', 'rows:001'], 1, 'front row 係最近舞台嘅嗰一行。'],
      ['Play three *short* notes, then one *long* one.', '彈三個短音，再彈一個長音。', ['nts:lsss', 'nts:slll', 'nts:sssl'], 2, 'then 之後嘅 one 係一個音，而且係長嘅。'],
      ['Hold down only the two *outer* strings; leave the middle ones *alone*.', '只撳住最出面嘅兩條弦，唔好碰中間嘅。', ['strg:1001', 'strg:0110', 'strg:1100'], 0, 'outer 係外側；leave … alone 係唔好碰。'] ] },
    wh: { t: '邊個聽到邊個？', tip: ['先搵動作，再問：邊個做嘅？', 'followed by、was heard by：做嘅人喺 by 後面。only、no one but 後面嘅，先係真正做嘅人。'], s: [
      ['The drummer, followed by the pianist, walked past the singer.', '鼓手行過歌手身邊，鋼琴家跟喺後面。', ['follow', '跟住'], [['punk', 'the drummer', '鼓手'], ['woman', 'the pianist', '鋼琴家'], ['boy', 'the singer', '歌手']], [1, 0], 'followed by the pianist：鋼琴家喺後面跟住鼓手。'],
      ['Of all the people in the hall, only the cleaner heard the old man sing to his wife.', '全場得清潔工人聽到老人家對太太唱歌。', ['hear', '聽到'], [['staff', 'the cleaner', '清潔工人'], ['gramp', 'the old man', '老人家'], ['gran', 'his wife', '佢太太']], [0, 1], '聽到嘅係 the cleaner；唱嘅係老人家。'],
      ['The singer whose dog bit the manager was fired by him.', '咬傷經理嘅狗，佢嘅主人係歌手，結果歌手俾經理解僱。', ['fire', '解僱'], [['woman', 'the singer', '歌手'], ['dog', 'her dog', '佢嘅狗'], ['suit', 'the manager', '經理']], [2, 0], 'him 係經理。The singer was fired by him.'],
      ['The boy sang so badly that his own mother begged the teacher to stop him.', '男仔唱得太差，連媽媽都求老師叫佢停。', ['beg', '哀求'], [['boy', 'the boy', '男仔'], ['woman', 'his mother', '佢媽媽'], ['prof', 'the teacher', '老師']], [1, 2], 'begged the teacher：媽媽求老師。'],
      ['Ella was given her first guitar by the uncle her parents never spoke of.', 'Ella 嘅第一把結他，係父母從來唔提嘅嗰個叔叔送嘅。', ['give a guitar to', '送結他俾'], [['girl', 'Ella', 'Ella'], ['man', 'the uncle', '叔叔'], ['woman', 'her parents', '佢父母']], [1, 0], 'was given … by the uncle：送嘅係叔叔。'],
      ['What the critic hated, the children loved, and it was they who made the clown a star.', '樂評人憎嘅，細路反而好鍾意；令小丑成名嘅，正係佢哋。', ['make … a star', '捧紅'], [['suit', 'the critic', '樂評人'], ['kid', 'the children', '細路'], ['clownx', 'the clown', '小丑']], [1, 2], 'they 係 the children：捧紅小丑嘅係細路。'] ] },
    ik: { t: '歌入面冇唱出嚟嘅字', tip: ['講過嘅字，唔會再講一次', 'to 後面停咗，係省咗成個動作；used to be 後面停咗，係省咗形容詞或者名詞。'], s: [
      ['She can {play by ear}, but her twin cannot [play by ear].', '佢聽一次就識彈，但佢嘅孖生妹妹唔識。', ['play by ear', 'be a twin', 'hear her'], 0, 'cannot 後面省咗 play by ear。'],
      ['I meant to {record it}, but I forgot to [record it].', '我本來想錄落嚟，但唔記得咗。', ['meet it', 'forget it', 'record it'], 2, 'forgot to 後面省咗 record it。'],
      ['The first {song} was slow; the last two [songs] were very fast.', '第一首好慢，最後兩首好快。', ['bands', 'songs', 'days'], 1, '兩個乜嘢？前面講嘅 song，要加 s。'],
      ['Is he still {famous}? No, but he used to be [famous].', '佢仲出名嗎？唔出名喇，不過以前係。', ['famous', 'here', 'used'], 0, 'used to be 後面省咗 famous。'],
      ['Please {clap} at the end, not [clap] between the parts.', '請喺完結時先拍手，唔好喺中間拍。', ['sing', 'end', 'clap'], 2, 'not 後面省咗 clap。'],
      ['Nobody asked him to {sing}, and nobody could stop him [singing].', '冇人叫佢唱，都冇人可以令佢停。', ['asking', 'singing', 'nobody'], 1, 'stop him 後面省咗 singing。'] ] }
  });

  /* ═════ 第 84 站 神話 ═════ */
  S(84, {
    st: { n: '神話', can: '睇得明神話、傳說同星空嘅故事；都知好多日常嘅英文字，原來收埋咗神嘅名字', st: [88], art: 's84',
      more: ['讀完指示，腦入面先有一幅畫', '邊個做、做喺邊個身上？唔好淨係睇次序', '英文會省去講過嘅字，自己補返'] },
    tr: { n: '字入面有神', idea: '好多英文字由神嘅名字變嚟。句子會先講嗰個神做乜嘢，你就知嗰個字點解係呢個意思。以後再見到，就會諗起佢。',
      ex: ['*Volcano* comes from Vulcan, the Roman god of fire.', 'Vulcan 係火神：會噴火嘅山，就係火山。', 'god of fire'],
      l: [
        { n: '每日都見到嘅神', s: [
          ['Ceres looked after the corn. We eat *cereal* in the morning.', 'Ceres 掌管農作物，我哋朝早食嘅穀物片由佢得名。', ['穀物片', '牛肉', '咖啡'], 'looked after the corn', 'Ceres → cereal：用穀物做嘅早餐。'],
          ['Pan\'s shout filled people with fear. *Panic* spread through the village.', '牧神 Pan 一叫，人人都驚。恐慌傳遍咗條村。', ['恐慌', '歡樂', '麪包香'], 'filled people with fear', 'Pan → panic：突然而嚟嘅驚。'],
          ['Janus has two faces: one sees the old year, one the new. So comes *January*.', 'Janus 有兩塊面，一塊睇舊年，一塊睇新年，一月就係咁樣嚟嘅。', ['一月', '七月', '生日'], 'one sees the old year, one the new', '望住舊年同新年嘅，係一年嘅邊個月？'],
          ['The Muses gave people songs, and from them we get *music*.', 'Muses 將歌帶俾人類，music 呢個字由佢哋而嚟。', ['音樂', '博物', '數學'], 'gave people songs', 'Muses → music。museum（博物館）都係。'],
          ['Thor makes the thunder. His day comes before Friday: *Thursday*.', 'Thor 掌管雷聲，佢嘅日子喺星期五之前：星期四。', ['星期四', '打雷天', '生日'], 'before Friday', 'Thor\'s day → Thursday。'],
          ['Vulcan worked with fire, and a *volcano* is a mountain that burns.', 'Vulcan 同火一齊工作，volcano 就係會燃燒嘅山。', ['火山', '雪山', '工廠'], 'a mountain that burns', 'Vulcan → volcano。']] },
        { n: '故事變成嘅講法', s: [
          ['He is a strong man, but chocolate is his *Achilles heel*.', '佢好強壯，但朱古力係佢嘅死穴。', ['唯一嘅弱點', '最愛嘅鞋', '腳痛'], 'He is a strong man, but', 'Achilles 全身都唔會受傷，得腳跟例外。'],
          ['Everything he touches makes money. He has the *Midas touch*.', '佢碰乜嘢都賺錢，真有啲石成金嘅本領。', ['賺錢嘅本領', '好凍嘅手', '一隻手套'], 'Everything he touches makes money', 'Midas 王碰到嘅嘢都會變成金。'],
          ['Asking about her ex opened *Pandora\'s box*; they argued all night.', '問起佢嘅舊情人，引出一大堆麻煩，佢哋嘈咗一晚。', ['引出一堆麻煩', '收到禮物', '打開行李'], 'they argued all night', 'Pandora 打開容器，所有災禍都飛咗出嚟。'],
          ['It took a *herculean* effort: ten men and three days.', '嗰件事要花極大力氣：十個人，三日時間。', ['極費力嘅', '輕鬆嘅', '偷偷嘅'], 'ten men and three days', 'Hercules 係大力士，完成咗十二件苦差。'],
          ['The *titanic* wave was taller than the church.', '嗰個巨大嘅浪，比教堂仲高。', ['巨大嘅', '好暖嘅', '透明嘅'], 'taller than the church', 'Titans 係一族巨大嘅神。嗰艘大船都用呢個名。'],
          ['His journey home became an *odyssey* of ten years.', '佢返屋企嘅路，變成咗十年嘅漂泊。', ['漫長嘅旅程', '一場比賽', '一封信'], 'journey home|of ten years', 'Odysseus 打完仗，用咗十年先返到屋企。']] }] },
    tx: [
      { k: 'star', t: '銀河嘅名字', from: 'NIGHT SKY GUIDE', head: 'One Sky, Many Stories', heads: ['The Milky Way', 'The Silver River', 'The Path of the Birds', 'Winter Street'], who: ['Greece', 'China', 'Finland', 'Sweden'], b: `
V Look up|M on a night with no moon.|S A pale *band*|V crosses|O the sky.=喺冇月亮嘅夜晚擔高頭望，一條淡淡嘅光帶橫過天空。
S Everyone|V sees|O the same light.|S Nobody|V sees|O the same thing.=人人見到同一片光，但冇人見到同一樣嘢。

S A goddess|V pushed|O a baby|A away|A from her breast.|S Her milk|V *spilled*|A across the dark.=女神將BB推開，乳汁灑喺黑夜入面。

S Two lovers|V live|A on *opposite* banks.|S They|V may meet|M one night a year.=一對戀人住喺兩岸，一年只可以見面一晚。

S Birds|V fly|A south|A along it|M before the snow.=落雪之前，雀仔沿住佢飛向南方。

S It|V is|C brightest|M in winter,|M when people most need a road home.=佢喺冬天最亮，嗰陣啲人正正最需要一條返屋企嘅路。`,
        w: [['band', 8, ['帶狀嘅嘢', '樂隊', '銀行'], 'pale|crosses the sky', '橫過天空、淡淡嘅一條：唔係樂隊。'], ['spilled', 72, ['灑出嚟', '飲光咗', '變酸咗'], 'Her milk|across the dark', '奶突然離開咗BB，散開一大片。'], ['opposite', 5, ['對面嘅', '相同嘅', '乾燥嘅'], 'Two lovers|may meet one night a year', '唔可以見面：一個喺呢邊，一個喺嗰邊。']],
        q: [['喺中國嘅故事入面，佢係乜嘢？', '一條河', '牛奶', '一條街', 3], ['芬蘭人點解咁樣叫佢？', '雀沿住佢飛', '雀係白色嘅', '嗰度好凍', 4], ['呢篇文章想講乜嘢？', '同一片天空，人人睇出唔同嘅故事', '邊個國家最聰明', '點樣拍星空', 1]] },
      { k: 'talk', t: '眾神客戶服務', av: 'f1', pic: 'light hphone', vo: 'fm', b: `
A>- Olympus help desk.|S How|V can|S I|V help?=奧林匹斯客戶服務，有乜嘢可以幫你？
B>S My thunder|V has stopped working.=我嘅雷壞咗。
A>- Sorry to hear that, sir.|V Can|S I|V have|O your name?=先生，好抱歉。請問你叫乜嘢名字？
B>S I|V am|C ZEUS.=我係宙斯。
A>- And|S how|V do|S you|V *spell*|O that?=請問點樣拼？
B>S I|V am|C the king of the gods!=我係眾神之王！
A>S I|V understand.|V Have|S you|V tried|N turning it off and on again?=明白。你有冇試過熄咗再開？
B>S I|V will turn|O you|A into a *goat*.=我會將你變成一隻山羊。
A>S That|V is|C a different department.=嗰個係另一個部門負責嘅。
B>- Oh.|S It|V is working|M now.|S It|V was not *plugged in*.=噢，而家好喇，原來冇插電。
A>S Is there|C anything else, sir?=先生，仲有乜嘢可以幫你？
B>- No.|- Thank you.|- And|V do not tell|O my brother.=冇喇，多謝。仲有，唔好話俾我細佬知。`,
        w: [['spell', 8, ['拼寫', '唸咒語', '聞到'], 'your name|how do you', '問完名字，再問每個字母。神會唸咒語，但客服只想知點樣寫。'], ['goat', 41, ['山羊', '船', '經理'], 'turn you into a', 'turn … into：變成。嬲嘅神鍾意將人變成動物。'], ['plugged in', 80, ['插咗電', '賣咗', '洗乾淨'], 'It is working now', '電器唔動，最常見嘅原因。']],
        q: [['宙斯點解打電話嚟？', '佢嘅雷唔響', '佢唔記得咗名字', '佢想要一隻羊', 1], ['客服驚唔驚佢？', '唔驚，照常做事', '驚到收咗線', '驚得喊咗', 8], ['原來毛病係乜嘢？', '冇插電', '雷太舊', '細佬偷咗', 9]] },
      { k: 'news', t: '潘朵拉冇盒', head: 'Pandora Never Had a Box', pic: 'jarx moon', b: `
S Everyone|V knows|O the story.=人人都知呢個故事。
S Zeus|V was|C angry with people for having fire.=宙斯因為人類有咗火而嬲。
S He|V gave|I Pandora|O something|- and|V told|O her|N never to open it.=佢俾咗 Pandora 一樣嘢，叫佢永遠唔好打開。
S She|V was *bound* to|M sooner or later.=佢遲早會打開嘅。
S Illness, hunger and grief|V flew out|A into the world.=疾病、飢餓同悲傷都飛到世上。

- But|S the old Greek poem|V says|O nothing|M about a box.=不過，古希臘嘅詩冇提過盒。
S Pandora|V had|O a jar:|O the huge kind|D used for wine and oil,|C as tall as a person.=Pandora 有嘅係一個大甕，用嚟裝酒同油嘅嗰種，同人一樣高。
S The mistake|V came|M two thousand years later.=錯誤喺二千年後先出現。
S A *scholar* named Erasmus|V told|O the story|M in Latin|- and|V wrote|O the word for a small box.=一個叫 Erasmus 嘅學者用拉丁文講呢個故事，寫咗「細盒」嗰個字。
S Painters|V *followed* him,|- and|S the jar|V was forgotten.=畫家跟住佢畫，大甕就俾人忘記咗。

S One thing|V did not fly out.|S At the bottom,|M under the lid,|S hope|V stayed|A behind.=有一樣嘢冇飛走。喺最下面，蓋子下面，「希望」留咗落嚟。
S Whether that is good news,|S the poem|V does not say.=呢樣算唔算好消息，詩入面冇講。`,
        w: [['bound', 7, ['一定會', '綁住咗', '跳起嚟'], 'sooner or later', 'be bound to：遲早都會發生。'], ['scholar', 1, ['學者', '學校', '船長'], 'in Latin|wrote', '識得拉丁文、會寫書嘅人。school 都係同一個來源。'], ['followed', 22, ['跟住佢做', '追住佢跑', '鬧佢'], 'Painters|the jar was forgotten', '佢寫盒，畫家都畫盒。']],
        q: [['Pandora 打開嘅其實係乜嘢？', '大甕', '細盒', '一封信', 6], ['「盒」係點樣嚟嘅？', '有人翻譯時寫錯', '畫家鍾意盒', '希臘人改咗故事', 8], ['乜嘢留喺入面？', '希望', '疾病', '火', 10]] },
      { k: 'tale', t: '天河兩岸', from: 'An old Chinese story, told again', head: 'The Weaver and the Cowherd', pic: 'moon cat', b: `
S The Weaver|V made|O the clouds.|S She|V was|C a granddaughter of heaven,|- and|S her *cloth*|V never ended.=織女負責織雲。佢係天帝嘅孫女，織嘅布永遠織唔完。
M One day|S she|V came down|A to earth|- and|V met|O a young man|D with one old ox.=有一日，佢嚟到人間，遇到一個得一頭老牛嘅後生仔。
S They|V married,|- had|O two children,|- and|V were|C happy.=佢哋結咗婚，生咗兩個細路，過得好快樂。
S Nobody|V was weaving|O the clouds.=冇人再織雲喇。

S The Queen of Heaven|V *was furious*.|S She|V pulled|O a pin|A from her hair|- and|V drew|O a line|A across the sky.=天后大怒，拔下頭上嘅髮簪，喺天空劃咗一條線。
S The line|V became|O a river of stars,|- with|S the husband|A on one side|- and|S the wife|A on the other.=嗰條線變成星河，老公喺一邊，老婆喺另一邊。

S He|V put|O the children|A in two baskets|- and|V walked|A up and down the bank,|M calling her name.=佢將細路放喺兩個籮入面，沿住河岸走嚟走去，叫佢嘅名字。
S The birds|V could not *bear*|O the sound.=雀仔聽到都頂唔順。
M So once a year,|M on the seventh night of the seventh month,|S they|V fly up|- and|V make|O a bridge|M with their wings.=於是每年一次，七月初七嘅夜晚，佢哋飛上天，用翅膀搭成一條橋。

M If it rains that night,|S old people|V say,|N it is not rain.=如果嗰晚落雨，老人家會話：嗰啲唔係雨。`,
        w: [['cloth', 5, ['布', '衣櫃', '時鐘'], 'The Weaver|never ended', 'weave 係織。織出嚟嘅係乜嘢？'], ['was furious', 10, ['非常嬲', '好快樂', '好驚'], 'pulled a pin from her hair', '冇人織雲，佢又將佢哋分開：好嬲。'], ['bear', 8, ['忍受', '熊', '模仿'], 'could not|the sound', '同 could not 一齊用：聽得太唔開心，頂唔順。']],
        q: [['天后點解嬲？', '冇人織雲', '唔見咗髮簪', '牛走失咗', 3], ['雀仔做咗乜嘢？', '用翅膀搭橋', '將細路帶走', '替佢織布', 8], ['「it is not rain」係講乜嘢？', '係佢哋嘅眼淚', '係河水', '係雀嘅羽毛', 9]] },
      { k: 'feat', t: '過關：唔好回頭', from: 'OLD STORIES, NEW EYES', head: 'Do Not Look Back', sub: 'He won her back from the dead. He had only one thing to do.', by: 'Thea Marsh', pic: 'orph', pull: 'She said only one word: goodbye.', b: `
M When Orpheus played,|S trees|V *leaned* closer|- and|S rivers|V stopped|N to listen.=Orpheus 彈琴嗰陣，樹會靠過嚟，河水會停低聽。
S He|V loved|O Eurydice.=佢愛上咗 Eurydice。
M On their wedding day|S she|V stepped on|O a snake,|- and|M by evening|S she|V was|C dead.=結婚嗰日，佢踩到一條蛇，到咗夜晚就死咗。

S He|V would not accept|O it.=佢唔肯接受。
S He|V walked|A down into the *underworld*,|A where no living person goes,|- and|V sang.=佢行到活人唔會去嘅地府，唱起歌嚟。
S The dead|V wept.|S Even the king of that place|V could not speak.=死咗嘅人都喊咗，連嗰度嘅王都講唔出話。
S "Take her,"|S he|V said|M at last,|M "on one condition.=「帶佢走啦，」佢最後話，「但有一個條件。
S She|V will walk|A behind you.|V Do not look back|M until you both stand in the sun."=佢會行喺你後面。你哋兩個都企喺陽光下之前，唔可以回頭。」

S They|V climbed|M in the dark.|S He|V heard|O nothing:|O no step, no breath.=佢哋喺黑暗中向上走。佢乜嘢都聽唔到：冇腳步聲，都冇呼吸聲。
- Was|S she|A there?|- Had|S the king|V *tricked*|O him?=佢喺度嗎？嗰個王係咪呃佢？
S He|V saw|O light ahead.|S He|V stepped out|A into the sun,|- and|V turned|N to share it.=佢見到前面有光。佢踏出去，行入陽光，跟住轉身，想同佢一齊分享。
S He|V was|C outside.|S She|V was not.=佢自己已經喺出面，老婆仲未。
S She|V said|O only one word:|O goodbye.=佢淨係講咗一個詞：再見。

S People|V have asked|M for three thousand years|N why he turned.=三千年嚟，啲人一直問佢點解回頭。
- Was|S it|C love,|- or|C doubt?|S Perhaps|S they|V are|C the same mistake.=係因為愛，定係因為懷疑？可能兩者係同一個錯。`,
        w: [['leaned', 72, ['傾側行近', '學識咗', '冧低死咗'], 'closer|to listen', '想聽清楚少少，身體會點樣？'], ['underworld', 24, ['地府', '內衣', '海底'], 'where no living person goes', 'under（下面）＋ world（世界）：死人嘅地方。'], ['tricked', 10, ['呃咗', '救咗', '等咗'], 'Was she there?', '聽唔到佢嘅聲，佢開始懷疑。']],
        q: [['地府嘅王定咗乜嘢條件？', '兩人都出去之前唔可以回頭', '唔可以唱歌', '要留低佢嘅琴', 7], ['佢點解最後都係失敗咗？', '佢出咗去，但老婆仲未', '蛇又嚟咗', '佢迷咗路', 11], ['作者覺得佢點解回頭？', '愛同懷疑分唔開', '佢好粗心', '王推咗佢', 14]] }
    ],
    wd: [
      { n: '故事入面嘅角色', w: ['goddess|S|女神|The goddess turned him into a tree.|女神將佢變成一棵樹。', 'monster|S|怪物|There is no monster under the bed.|牀下面冇怪物。', 'demon|S|惡魔|The demon guards the gate.|惡魔守住大門。', 'warrior|S|戰士|The warrior put down his sword.|戰士放低佢嘅劍。', 'prophet|S|先知|Nobody listened to the prophet.|冇人聽先知嘅話。', 'serpent|S|大蛇|A serpent slept round the tree.|一條大蛇圍住樹瞓覺。', 'mortal|S|凡人|No mortal has ever seen it.|從來冇凡人見過佢。', 'hunter|S|獵人|The hunter became a group of stars.|獵人變成咗一組星。'] },
      { n: '神同人做嘅事', w: ['obey|V|服從|Dogs obey him at once.|狗即刻聽佢嘅話。', 'punish|V|懲罰|Do not punish the child for that.|唔好因為嗰件事懲罰細路。', 'forbid|V|禁止|The rules forbid photographs.|規則禁止拍照。', 'tempt|V|引誘|You cannot tempt me with cake.|你唔可以用蛋糕引誘我。', 'summon|V|召喚|The king will summon his sons.|國王會召見佢嘅仔。', 'transform|V|徹底改變|A little paint can transform a room.|少少油漆就可以令房完全唔同。', 'conquer|V|征服|She wants to conquer her fear.|佢想戰勝自己嘅恐懼。', 'betray|V|出賣|I would never betray a friend.|我永遠唔會出賣朋友。'] },
      { n: '睇唔到嘅力量', w: ['soul|O|靈魂|Music is good for the soul.|音樂對心靈有益。', 'destiny|O|命運|He believed it was his destiny.|佢相信嗰個係佢嘅命運。', 'greed|O|貪心|Greed cost him everything.|貪心令佢失去一切。', 'pride|O|自豪；驕傲|She looked at him with pride.|佢自豪地望住佢。', 'glory|O|光榮|They fought for glory.|佢哋為榮耀而戰。', 'mercy|O|憐憫；寬恕|The prisoner asked for mercy.|囚犯請求寬恕。', 'wisdom|O|智慧|Wisdom comes with age.|智慧隨年齡而嚟。', 'evil|O|邪惡|Money is not the root of all evil.|金錢唔係萬惡之源。'] },
      { n: '天上同地下', w: ['heaven|A|天堂；天上|It feels like heaven in here.|呢度舒服得好似天堂。', 'hell|A|地獄|The traffic was hell.|交通好似地獄一樣。', 'underworld|A|地府；黑社會|He went down to the underworld.|佢行到地府去。', 'maze|A|迷宮|We got lost in the maze.|我哋喺迷宮入面迷咗路。', 'kingdom|A|王國|The kingdom had no king.|嗰個王國冇國王。', 'paradise|A|樂園|For cats, this house is paradise.|對貓嚟講，呢間屋係樂園。', 'constellation|O|星座|Can you see that constellation?|你見到嗰個星座嗎？', 'comet|O|彗星|The comet returns every 76 years.|呢顆彗星每 76 年返嚟一次。'] }
    ],
    ac: { t: '夜空同神殿', tip: ['讀完，腦入面先有一幅畫', 'every other 係隔一個；all but 係「除咗…之外全部」，都可以係「差唔多全部」。呢啲細字會改變成幅畫。'], s: [
      ['Draw a line from the *brightest* star to the two *below* it.', '由最亮嘅星畫線到下面兩顆。', ['strs:t', 'strs:v', 'strs:s'], 1, '由一顆分開兩條線，畫到佢下面嘅兩顆。'],
      ['Light *every other* candle, starting with the *first*.', '由第一枝開始，隔一枝點一枝。', ['cndl:10101', 'cndl:11111', 'cndl:01010'], 0, 'every other 唔係「其他全部」，係隔一個。'],
      ['Lay the sword *across* the shield, with the point to the *right*.', '將劍橫放喺盾上，劍尖向右。', ['arms:u', 'arms:l', 'arms:r'], 2, 'across 係橫過；point 係尖嘅一端。'],
      ['The moon should sit *just above* the temple, *half hidden* by a cloud.', '月亮應該啱啱好喺神殿上方，俾雲遮住一半。', ['moonx:lc', 'moonx:mh', 'moonx:mc'], 2, 'just above：緊貼喺上面；half hidden：遮住一半。'],
      ['Open the *smaller* jar and leave the lid *on* the larger one.', '打開細嗰個甕，大嗰個唔好郁個蓋。', ['jars:s', 'jars:l', 'jars:b'], 0, '細嘅開；大嘅蓋子仲喺上面。'],
      ['Pour out *all but a drop* of the wine.', '將酒倒掉，淨返一滴。', ['cupx:f', 'cupx:d', 'cupx:0'], 1, 'all but a drop：全部，除咗一滴。'] ] },
    wh: { t: '邊個呃咗邊個？', tip: ['先搵動作，再問：邊個做嘅？', '神話句子又長又多人。先劃走 who、that、whose 介紹人物嘅嗰截，淨返嘅主幹會好短。'], s: [
      ['The monster that every soldier feared was killed by a girl with a mirror.', '每個士兵都驚嘅怪物，俾一個攞住鏡子嘅女仔殺死咗。', ['kill', '殺死'], [['monsx', 'the monster', '怪物'], ['sold', 'every soldier', '士兵'], ['girl', 'a girl', '一個女仔']], [2, 0], '主幹：The monster was killed by a girl.'],
      ['The god was tricked by the very man the king had asked him to punish.', '國王叫神去懲罰嘅嗰個人，反過嚟呃咗神。', ['trick', '呃'], [['godx', 'the god', '神'], ['crown', 'the king', '國王'], ['man', 'the man', '嗰個人']], [2, 0], 'was tricked by the very man：呃人嘅係嗰個人。'],
      ['The queen begged the witch to wake the sleeping prince.', '王后求女巫整醒瞓緊嘅王子。', ['wake', '整醒'], [['queen', 'the queen', '王后'], ['witchx', 'the witch', '女巫'], ['boy', 'the prince', '王子']], [1, 2], 'begged the witch to wake：動手整醒嘅係女巫。'],
      ['It is the sun, not the wolf, that the moon chases in this story.', '喺呢個故事入面，月亮追嘅係太陽，唔係狼。', ['chase', '追'], [['sunx', 'the sun', '太陽'], ['wolfx', 'the wolf', '狼'], ['moonf', 'the moon', '月亮']], [2, 0], 'that 後面嘅 the moon 先係追嘅嗰個。'],
      ['The king offered his daughter\'s hand to the stranger who had saved him.', '陌生人救咗國王，國王將女許配俾佢。', ['save', '救'], [['crown', 'the king', '國王'], ['girl', 'his daughter', '佢女'], ['man', 'the stranger', '陌生人']], [2, 0], 'who had saved him：陌生人救咗國王。'],
      ['The bird whose feathers the boy had stolen forgave him, but not his father.', '男仔偷咗雀嘅羽毛，雀原諒咗佢，但冇原諒佢爸爸。', ['forgive', '原諒'], [['birdx', 'the bird', '雀'], ['boy', 'the boy', '男仔'], ['man', 'his father', '佢爸爸']], [0, 1], '主幹：The bird forgave him。him 係男仔。'] ] },
    ik: { t: '神冇講出口嘅字', tip: ['講過嘅字，唔會再講一次', '故事最緊張嘅地方，句子最短：He did. He could not. 停一停，將省去嘅字補返嚟。'], s: [
      ['He was told not to {look back}, but he did [look back].', '有人叫佢唔好回頭，但佢都係回咗頭。', ['tell him', 'look back', 'go down'], 1, 'did 代替 looked back。'],
      ['The gods {live for ever}, but we do not [live for ever].', '神永遠在生，但我哋唔會。', ['live for ever', 'know gods', 'love them'], 0, 'do not 後面省咗 live for ever。'],
      ['She asked where {he was going}, but he would not say where [he was going].', '佢問佢去邊度，但佢唔肯講。', ['she asked', 'he would say', 'he was going'], 2, 'where 後面省咗成句：he was going。'],
      ['Three {wishes} were given, and two [wishes] were wasted.', '俾咗三個願望，浪費咗兩個。', ['gods', 'wishes', 'years'], 1, 'two 後面省咗 wishes。'],
      ['If you are {afraid of the dark}, bring a lamp; if not [afraid], come as you are.', '驚黑就帶燈；唔驚就直接嚟。', ['afraid', 'dark', 'a lamp'], 0, 'if not 係 if you are not afraid。'],
      ['No one has ever {opened it}, and no one ever will [open it].', '從來冇人打開過，以後都唔會有。', ['close it', 'be no one', 'open it'], 2, 'will 後面用動詞原形：open it。'] ] }
  });
})(window.ENG_ROUTE);
