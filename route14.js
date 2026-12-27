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
    st: { n: '桌遊', can: '看得懂遊戲規則：輪到誰、可以做什麼、怎樣才算贏；玩到一半吵起來，也知道誰有道理', st: [83], art: 's79',
      more: ['讀完指示，腦裏先有一幅畫', '誰做、做在誰身上？不要只看次序', '英文會省去說過的字，自己補回'] },
    tr: { n: '遊戲裏來的話', idea: '英文有很多說法由紙牌、骰子和棋盤來，談工作、談感情也會用。想一想那個遊戲怎樣玩，再看前後，就知道意思。',
      ex: ['I have told you everything. It is *your move*.', 'move 是下棋的一步。我說完了，現在輪到你決定。', 'I have told you everything'],
      l: [
        { n: '紙牌和骰子', s: [
          ['He smiled, but it was a *bluff*: he had nothing.', '他在笑，但那是虛張聲勢：他手上什麼都沒有。', ['虛張聲勢', '一個好消息', '生日禮物'], 'he had nothing', '手上沒有好牌，還裝作很有把握：虛張聲勢。'],
          ['Stop hiding things. *Put your cards on the table*.', '不要再隱瞞了，坦白說出來吧。', ['坦白說出來', '收起紙牌', '放下筷子'], 'Stop hiding things', '把手上的牌都給人看：什麼都不隱瞞。'],
          ['She kept a *poker face*, so nobody knew she was angry.', '她不露表情，所以沒有人知道她在生氣。', ['不露表情', '不停大笑', '滿臉通紅'], 'nobody knew she was angry', '玩撲克的人，不會讓你看出他有什麼牌。'],
          ['Do not give up yet. I still have a *trick up my sleeve*.', '先不要放棄，我還有一招未用。', ['一招未用的妙計', '一件破了的衣服', '一隻手錶'], 'Do not give up yet', '衣袖裏藏着一張牌：還有後着。'],
          ['She *holds all the cards*: only she has the key.', '主動權在她手上，因為只有她有鑰匙。', ['掌握主動', '買了很多卡', '雙手很大'], 'only she has the key', '所有好牌都在她手上：別人只能聽她的。'],
          ['He *rolled the dice* and left his job with no plan.', '他豁出去了，沒有計劃就辭職。', ['冒險一試', '回家睡覺', '玩了一晚'], 'with no plan', '擲骰子，不知道會擲出什麼：冒險。']] },
        { n: '棋盤和球場', s: [
          ['I have made my offer. The *ball is in your court*, so call me.', '我開了價，現在輪到你決定，給我電話吧。', ['輪到你決定', '你打破了窗', '你要上法庭'], 'I have made my offer|call me', '球到了你那邊：下一步由你走。court 在這裏是球場。'],
          ['The plan failed. We are *back to square one*.', '計劃失敗了，我們要由頭再來。', ['由頭再來', '回到廣場', '只差一步'], 'The plan failed', '棋子回到第一格：一切重新開始。'],
          ['Talks ended in *stalemate*: neither side would move.', '談判陷入僵局，雙方都不肯讓步。', ['僵局', '大勝', '一場大雨'], 'neither side would move', '下棋時沒有人走得動，也沒有人贏。'],
          ['Small shops pay more tax. It is not a *level playing field*.', '小店交更多稅，這樣不公平。', ['公平的環境', '平坦的草地', '新的運動場'], 'Small shops pay more tax', 'level 是平的。球場斜了，總有一邊吃虧。'],
          ['Nobody expected him to win. He was the *wild card*.', '沒有人想到他會贏，他是大家算漏了的人。', ['意料之外的人', '兇猛的動物', '生氣的球迷'], 'Nobody expected him to win', '紙牌的「百搭」可以變成任何牌：猜不到他會怎樣。'],
          ['They lost both big customers. It was *game over*.', '他們兩個大客戶都走了，一切都完了。', ['完了', '開始了', '打成平手'], 'lost both big customers', '遊戲結束的時候，螢幕會出這兩個字。']] }] },
    tx: [
      { k: 'rules', t: '四座燈塔', from: 'FOUR LIGHTHOUSES', head: 'How to Play', cells: [['PLAYERS', '2–4'], ['TIME', '30 min'], ['AGE', '8+']], heads: ['What is in the box', 'On your turn', 'How to win'], b: `
S A storm|V is coming.|S Each player|V must light|O three lighthouses|M before it arrives.=風暴快來了。每個玩家要在它來到之前，點亮三座燈塔。

- One board,|- four boats,|- two dice,|- and|S a *deck*|D of forty cards.=一塊圖板、四隻小船、兩粒骰子，還有一副四十張的牌。

V Roll|O both dice|- and|V move|O your boat|M that many spaces.=擲兩粒骰子，小船就走那麼多格。
M If you land on a shell,|V take|O a card.=走到貝殼那格，就拿一張牌。
M If you land on a rock,|V *skip*|O your next turn|- and|V watch|O the others.=走到礁石那格，就停一次，看別人玩。

S The first player|N to light three lighthouses|V wins.=最先點亮三座燈塔的人贏。
M If the storm card *turns up* first,|S everybody|V loses|M together.=如果風暴牌先出現，大家一起輸。`,
        w: [['deck', 5, ['一副牌', '一塊木板', '一本書'], 'of forty cards', '四十張牌疊在一起：一副牌。'], ['skip', 38, ['跳過', '搶先', '加倍'], 'watch the others', '只可以看別人玩：你這一次沒有了。'], ['turns up', 25, ['出現', '轉左', '調大聲'], 'storm card|first', '牌翻開來，看見它了：出現。']],
        q: [['走到礁石那格會怎樣？', '停一次', '拿一張牌', '立刻輸了', 4], ['怎樣才算贏？', '最先點亮三座燈塔', '拿到最多牌', '最先走完一圈', 5], ['什麼情況下大家都輸？', '風暴牌先出現', '骰子不見了', '有人停了兩次', 6]] },
      { k: 'talk', t: '是隻貓做的', av: 'granny', pic: 'dice cat', vo: 'gf', b: `
B>S You|V moved|O my piece|M while I was making tea!=我去泡茶的時候，你移動了我的棋子！
A>S The cat|V did|O it.=是隻貓做的。
B>S The cat|V *rolled*|O a six|- and|V bought|O two houses?=那隻貓擲了個六，還買了兩間屋？
A>S She|V is|C very good.|S She|V has|O a *strategy*.=牠很厲害，牠有一套策略。
B>- Grandma,|- are|S you|V *cheating*?=外婆，你在作弊嗎？
A>S I|V am|C eighty-one.|S I|V call|O it|C "saving time".=我八十一歲了。我把它叫做「節省時間」。
B>V Put|O the money|A back|A in the box.=把錢放回盒子裏。
A>- Fine.|- But|S the loser|V washes|O the dishes.=好吧。不過，輸的那個要洗碗。
B>- And|M if I win?=如果我贏呢？
A>S The winner|V dries|O them.=贏的那個負責抹乾。`,
        w: [['rolled', 8, ['擲', '捲起', '吃'], 'a six', '骰子上的六：擲出來的。'], ['strategy', 22, ['致勝的方法', '一種貓糧', '一個朋友'], 'She is very good', '玩得好的人，腦裏會有一套計劃。'], ['cheating', 41, ['作弊', '睡覺', '取笑'], 'Put the money back', '偷偷移棋子、拿錢：不守規則。']],
        q: [['外婆說是誰移動了棋子？', '那隻貓', '她自己', '風', 1], ['「saving time」其實是說什麼？', '作弊', '早睡', '煮飯', 5], ['最後誰不用做家務？', '沒有人', '外婆', '那隻貓', 9]] },
      { k: 'news', t: '會下棋的機器', head: 'The Machine That Played Chess', pic: 'gearbox crown', b: `
M In 1770,|S an inventor|V showed|O a wooden man|A to the empress|A in Vienna.=1770 年，一個發明家在維也納，向女皇展示一個木頭人。
S It|V sat|A behind a large box|- and|V played|O chess.=它坐在一個大箱子後面，懂得下棋。
M First,|S the doors of the box|V were opened,|N so that everyone could see the *gears*.=首先，箱子的門會打開，讓人人看見裏面的齒輪。
M Then|S the machine|V beat|O almost everybody.=之後，機器差不多打敗了所有人。

A In Paris|S it|V beat|O Benjamin Franklin.=在巴黎，它贏了富蘭克林。
S Napoleon|V tried|N to *cheat* it|M three times.=拿破崙三次想騙過它。
M The third time,|S it|V *swept*|O all the pieces|A off the board.=第三次，它一手把棋子全部掃落棋盤。

S The secret|V was|C a man.=秘密是一個人。
S A chess master|V was hiding|A inside,|M working by candlelight.=箱子裏藏着一個棋藝高手，靠燭光下棋。
S His seat|V slid|A away|M whenever a door opened.=每次有門打開，他的座位就會滑到另一邊。

M For eighty-four years,|S the cleverest machine in the world|V was|C a person.=八十四年來，世上最聰明的機器，其實是一個人。`,
        w: [['gears', 5, ['齒輪', '衣服', '書本'], 'machine', '打開機器的門，看見的是什麼零件？'], ['cheat', 22, ['欺騙', '擁抱', '修理'], 'swept all the pieces off', '它生氣得掃走棋子：因為有人不守規則。'], ['swept', 54, ['一下掃走', '慢慢吃掉', '小心數清'], 'all the pieces off the board', 'sweep 是掃地。棋子全部離開了棋盤。']],
        q: [['為什麼要先打開箱子的門？', '令人相信裏面沒有人', '讓空氣進去', '加一點油', 2], ['拿破崙做了什麼？', '三次不守規則', '買下了機器', '拆開了箱子', 5], ['機器其實是怎樣下棋的？', '裏面藏着一個人', '用電腦計算', '每次走同一步', 8]] },
      { k: 'mail', t: '少了一塊的拼圖', from: 'Owl & Oak Puzzles', sub: 'Your missing piece', pic: 'puzz owlx', b: `
- Dear Mr Lau,=劉先生：
- Thank you|M for your letter about "Lake in Winter".=多謝你來信談「冬天的湖」。
S You|V say|N that your puzzle has 999 pieces, not 1,000.=你說你的拼圖只有 999 塊，不是 1,000 塊。
S We|V understand.|S It|V is|C *maddening*.=我們明白，這真是令人抓狂。
S We|V keep|O no *spare* pieces,|- so|S our designer|V has cut|I you|O a new one|M by hand.=我們沒有備用的拼圖塊，所以設計師親手為你剪了一塊新的。
S The blue|V is|C a little too dark,|- but|S the shape|V is|C *spot on*.=藍色深了一點，不過形狀分毫不差。
M Last week|S a lady in Leeds|V wrote|N to say that she had 1,001.=上星期，列斯有位女士來信，說她有 1,001 塊。
S We|V have given|I her|O your address.=我們把你的地址給了她。
- Yours,|- Owl & Oak=Owl & Oak 敬上`,
        w: [['maddening', 2, ['令人抓狂的', '很便宜的', '很漂亮的'], '999 pieces, not 1,000', 'mad 是瘋。砌到最後少了一塊：會令人發瘋。'], ['spare', 22, ['備用的', '很貴的', '破爛的'], 'cut you a new one', '沒有多出來的，才要剪一塊新的。'], ['spot on', 40, ['分毫不差', '有一點污漬', '太大了'], 'but the shape', '前面說顏色不夠準，but 之後就相反：形狀很準。']],
        q: [['劉先生的拼圖有什麼問題？', '少了一塊', '多了一塊', '顏色錯了', 2], ['新的一塊由哪裏來？', '設計師親手剪的', '由另一盒拿來', '在工廠印的', 4], ['為什麼把地址給那位女士？', '她多了一塊', '她想買拼圖', '她住在隔壁', 6]] },
      { k: 'feat', t: '過關：不見了的發明人', from: 'GAMES AND PEOPLE', head: 'The Woman Who Lost Monopoly', sub: 'She wrote two sets of rules. The world kept only one.', by: 'Hal Finch', pic: 'magie', pull: 'Hardly anyone listened.', b: `
M In 1904,|S an office worker named Lizzie Magie|V received|O a patent|D for a board game.=1904 年，一個叫 Lizzie Magie 的文員，為一個桌遊取得專利。
M In the Landlord's Game,|S players|V went|A round the board,|M buying land and paying rent.=在《地主遊戲》裏，玩家沿着棋盤走，買地、交租。
S She|V wrote|O two sets of rules.=她寫了兩套規則。
M Under the first,|S everybody|V gained|M when anyone grew rich.=用第一套，只要有人變富，人人都有好處。
M Under the second,|S one player|V *crushed*|O all the others.=用第二套，一個玩家會打垮所有人。
S Magie|V hoped|N people would play both and see the difference.=Magie 希望大家兩套都玩，看看有什麼不同。

S Friends|V copied|O the game|M by hand|- and|V *passed it on*.=朋友用手抄下這個遊戲，一個傳一個。
M Thirty years later,|S a man called Charles Darrow|V sold|O a version of it|A to a big company,|M saying it was his own idea.=三十年後，一個叫 Charles Darrow 的男人，把其中一個版本賣給一間大公司，說是他自己想出來的。
S The company|V bought|O Magie's patent|M too,|M for only 500 dollars.=公司也買下 Magie 的專利，只付了五百元。
S Millions of games|V were sold,|M with one set of rules inside:|C the second.=遊戲賣出幾百萬盒，裏面只有一套規則：第二套。
S Magie|V told|O the newspapers.|S Hardly anyone|V listened.=Magie 把事情告訴報紙，但幾乎沒有人理會。

M In the 1970s,|S the company|V took|O a professor|A to court|M over a game he had made.=1970 年代，公司因為一個教授設計的遊戲，把他告上法庭。
M While he was preparing his case,|S he|V *came across*|O her old patent.=他準備官司的時候，偶然看見她那份舊專利。
S The truth|V was|C out at last,|M twenty-five years after her death.=真相終於大白，那時她已經去世二十五年。`,
        w: [['crushed', 15, ['打垮', '照顧', '餵飽'], 'one player|all the others', '一個人贏晒，其他人會怎樣？'], ['passed it on', 25, ['傳給別人', '丟進垃圾桶', '走過了頭'], 'copied the game by hand', '抄下來做什麼？給下一個人。on 是一直下去。'], ['came across', 25, ['偶然看見', '走過馬路', '大聲讀出'], 'While he was preparing his case', '本來在準備官司，無意中遇到。']],
        q: [['兩套規則有什麼不同？', '一套大家有好處，一套一人獨贏', '一套給小孩，一套給大人', '一套用骰子，一套用牌', 3], ['公司付了多少錢給 Magie？', '五百元', '幾百萬元', '一分錢也沒有', 8], ['真相是怎樣被人發現的？', '有人準備官司時看到舊專利', '她寫了一本書', 'Darrow 自己承認', 12]] }
    ],
    wd: [
      { n: '桌上的東西', w: ['dice|O|骰子|Roll the dice again.|再擲一次骰子。', 'token|O|代幣；代表你的小物|My token is a small boat.|我的棋子是一隻小船。', 'deck|O|一副牌|Take a card from the deck.|由牌堆拿一張牌。', 'pawn|O|小兵；棋子|He lost only one pawn.|他只輸了一隻小兵。', 'puzzle|O|拼圖；謎題|The puzzle has 500 pieces.|這幅拼圖有五百塊。', 'timer|O|計時器|Turn over the timer.|把計時器翻轉。', 'marble|O|玻璃珠；大理石|A marble rolled off the table.|一粒玻璃珠由桌上滾落。', 'chessboard|O|棋盤|The chessboard is made of wood.|棋盤是木做的。'] },
      { n: '玩的動作', w: ['shuffle|V|洗牌|Shuffle the cards well.|好好洗牌。', 'roll|V|擲；滾動|It is your turn to roll.|輪到你擲了。', 'flip|V|翻轉|Flip the card over.|把牌翻過來。', 'discard|V|棄掉|Discard one card each turn.|每次棄掉一張牌。', 'skip|V|跳過|You can skip this part.|你可以跳過這部分。', 'stack|V|疊起|Stack the blocks neatly.|把積木疊整齊。', 'spin|V|轉動|Spin the wheel.|轉動那個輪。', 'bluff|V|虛張聲勢|He likes to bluff.|他喜歡虛張聲勢。'] },
      { n: '一起玩的人', w: ['beginner|S|初學者|She plays well for a beginner.|以初學者來說，她玩得很好。', 'rival|S|對手；競爭者|My rival is my own sister.|我的對手是我妹妹。', 'loser|S|輸的人|The loser makes the tea.|輸的那個去泡茶。', 'dealer|S|派牌的人；經銷商|The dealer gave me two cards.|派牌的人給了我兩張牌。', 'gambler|S|賭徒|A gambler never stops in time.|賭徒從來不懂得適時收手。', 'challenger|S|挑戰者|The challenger is only twelve.|挑戰者只有十二歲。', 'know-it-all|S|自以為什麼都懂的人|Nobody likes a know-it-all.|沒有人喜歡自以為是的人。', 'novice|S|新手|The rules are easy for a novice.|規則對新手來說很容易。'] },
      { n: '怎樣贏', w: ['strategy|O|策略|We need a better strategy.|我們需要更好的策略。', 'objective|O|目標|The objective is to get home first.|目標是最先回到家。', 'advantage|O|優勢；好處|Going first is an advantage.|先走有優勢。', 'bonus|O|額外獎勵；花紅|You get a bonus for every six.|每擲到一個六就有獎勵。', 'combination|O|組合|It is a lucky combination.|這是個幸運的組合。', 'sequence|O|一連串；順序|Put the cards in sequence.|按順序排好那些牌。', 'tactic|O|戰術；手段|Waiting is also a tactic.|等待也是一種戰術。', 'odds|O|機會率；勝算|The odds are against us.|我們的勝算不高。'] }
    ],
    ac: { t: '擺好棋子', tip: ['讀完，腦裏先有一幅畫', '指示裏的小字最重要：between 是中間，on top of 是上面，at the bottom 是最下面。先在腦裏擺一次，再選圖。'], s: [
      ['Put the red piece *between* the two blue ones.', '把紅色棋子放在兩隻藍色棋子中間。', ['pawn:b@22,62 pawn:r@50,62 pawn:b@78,62', 'pawn:r@22,62 pawn:b@50,62 pawn:b@78,62', 'pawn:b@30,74 pawn:b@70,74 pawn:r@50,34'], 0, 'between：左右各有一隻藍色。'],
      ['Turn your card *face down* and put a coin *on top of* it.', '把你的牌面向下，再放一枚硬幣在上面。', ['card:f@50,54 coin@50,54', 'card:b@34,54 coin@80,62', 'card:b@50,54 coin@50,54'], 2, 'face down 是看不見數字；on top of 是壓在上面。'],
      ['Stack the tiles in order, with *the smallest at the bottom*.', '把方塊按大小疊起，最小的放在最下面。', ['tile:1@50,30 tile:2@50,52 tile:3@50,74', 'tile:3@50,30 tile:2@50,52 tile:1@50,74', 'tile:1@13,74 tile:2@40,74 tile:3@78,74'], 1, 'at the bottom 是最下面。不要靠習慣，要看清楚字。'],
      ['Move three spaces forward, then *one space back*.', '向前走三格，再退後一格。', ['trk:2', 'trk:3', 'trk:4'], 0, '三減一，停在第 2 格。'],
      ['Give *everyone but yourself* a coin.', '除了自己，每人給一枚硬幣。', ['seats:1111', 'seats:1000', 'seats:0111'], 2, 'but 在這裏是「除了」：人人都有，只有你沒有。'],
      ['Line them up so that *no two* of the same colour are *touching*.', '把它們排成一行，同色的不可以相鄰。', ['pawn:r@17,58 pawn:r@39,58 pawn:b@61,58 pawn:b@83,58', 'pawn:r@17,58 pawn:b@39,58 pawn:r@61,58 pawn:b@83,58', 'pawn:r@17,58 pawn:b@39,58 pawn:b@61,58 pawn:r@83,58'], 1, 'no two … touching：沒有兩隻同色的貼在一起。'] ] },
    wh: { t: '誰贏了誰？', tip: ['先找動作，再問：誰做的？', '英文會把人物調來調去。看見 was 加動作，後面的 by 才是做的人；看見 that 後面有人，那個人才做動作。'], s: [
      ['The boy that the girl beat wants his sister to play too.', '輸給那個女孩的男孩，想他妹妹也來玩。', ['beat', '打敗'], [['boy', 'the boy', '男孩'], ['girl', 'the girl', '女孩'], ['kid', 'his sister', '他妹妹']], [1, 0], 'that 後面的 the girl 才是贏的人。'],
      ['While the waiter slept, the dealer was being watched by a man at the bar.', '侍應睡着的時候，派牌的人正被吧枱的男人盯着。', ['watch', '盯着'], [['cook', 'the waiter', '侍應'], ['suit', 'the dealer', '派牌的人'], ['man', 'a man at the bar', '吧枱的男人']], [2, 1], 'was being watched by：by 後面的人在看。'],
      ['Grandpa was taught chess by his granddaughter, not by her father.', '教爺爺下棋的是孫女，不是她爸爸。', ['teach', '教'], [['gramp', 'Grandpa', '爺爺'], ['girl', 'his granddaughter', '孫女'], ['man', 'her father', '她爸爸']], [1, 0], 'was taught by：小的教老的。'],
      ['It was Ben, not Leo, that Ida accused of cheating.', 'Ida 說作弊的是 Ben，不是 Leo。', ['accuse', '指責'], [['woman', 'Ida', 'Ida'], ['boy', 'Leo', 'Leo'], ['man', 'Ben', 'Ben']], [0, 2], 'It was … that：先說出被指責的那個。'],
      ['Before passing the dice to Sam, Ana was given a coin by Leo.', '把骰子遞給 Sam 之前，Ana 收到 Leo 給的一枚硬幣。', ['give a coin to', '給硬幣'], [['boy', 'Sam', 'Sam'], ['woman', 'Ana', 'Ana'], ['man', 'Leo', 'Leo']], [2, 1], 'was given 是「收到」；給的人是 Leo。'],
      ['The champion, who never lost, was beaten by Mia, his neighbour\'s daughter.', '從沒輸過的冠軍，輸了給 Mia，即是鄰居的女兒。', ['beat', '打敗'], [['crown', 'the champion', '冠軍'], ['woman', 'his neighbour', '他的鄰居'], ['girl', 'Mia', 'Mia']], [2, 0], 'was beaten by Mia：贏的是 Mia，不是鄰居。'] ] },
    ik: { t: '規則沒有寫出來的字', tip: ['說過的字，不會再說一次', '看見 did、not、to、so do 後面忽然停了，就回頭找：前面說過什麼動作？補回去再讀一次。'], s: [
      ['Anna {wanted to stop}, but Ben did not [want to stop].', 'Anna 想停，但 Ben 不想。', ['want to win', 'want to stop', 'know Anna'], 1, 'did not 後面省了整個動作：want to stop。'],
      ['If you {have a six}, play it. If you do not [have a six], pass.', '有六就打出來；沒有就不打。', ['play it', 'pass', 'have a six'], 2, 'do not 代替前面的 have a six。'],
      ['Leo bought two {games}, and Mia bought three [games].', 'Leo 買了兩個遊戲，Mia 買了三個。', ['games', 'friends', 'times'], 0, '數字後面省了名詞：兩個什麼，就三個什麼。'],
      ['He told me to {cheat}, but I would rather not [cheat].', '他叫我作弊，但我不想。', ['tell him', 'cheat', 'win'], 1, 'would rather not 後面省了 cheat。'],
      ['The first round was {easy}; the second was not [easy].', '第一局容易，第二局不容易。', ['first', 'a round', 'easy'], 2, 'was not 後面省了形容詞 easy。'],
      ['You can {see my cards}, but the others cannot [see my cards].', '你可以看我的牌，但其他人不可以。', ['see my cards', 'play cards', 'be others'], 0, 'cannot 後面省了 see my cards。'] ] }
  });

  /* ═════ 第 80 站 維修 ═════ */
  S(80, {
    st: { n: '維修', can: '看得懂故障表、維修師傅的指示和保養說明：哪裏壞了、怎樣修、什麼時候要找人', st: [84], art: 's80',
      more: ['讀完指示，腦裏先有一幅畫', '誰做、做在誰身上？不要只看次序', '英文會省去說過的字，自己補回'] },
    tr: { n: '看修法，猜毛病', idea: '說毛病的字很多，但旁邊多數會寫怎樣修，或者有什麼後果。要加油，就是不順滑；要用針線，就是破了。看解決方法，倒回去猜毛病。',
      ex: ['The door *squeaks*, so put some oil on it.', '要加油：門軸不順滑，開關時吱吱作響。', 'put some oil on it'],
      l: [
        { n: '工具說出毛病', s: [
          ['The pipe is *clogged*; push a long wire through it.', '水管塞住了，用長鐵線捅過去。', ['塞住了', '斷開了', '太熱了'], 'push a long wire through it', '要用東西捅過去：裏面塞住了。'],
          ['My coat is *ripped*. Do you have a needle and thread?', '我的大衣撕破了，你有針線嗎？', ['撕破了', '濕透了', '不見了'], 'needle and thread', '針線用來縫：布破了。'],
          ['The knife is *blunt*. Sharpen it on this stone.', '刀不夠利，在這塊石上磨一磨。', ['不夠利', '太長', '很漂亮'], 'Sharpen it', 'sharpen 是令它變利：現在一定不利。'],
          ['The shelf is *crooked*; lift the left side a little.', '架子歪了，左邊抬高一點。', ['歪了', '滿了', '太新'], 'lift the left side', '只抬一邊：兩邊不一樣高。'],
          ['The lamp keeps *flickering*; the bulb needs a turn.', '燈閃來閃去，要把燈泡轉一轉。', ['一閃一閃', '發出香味', '掉在地上'], 'the bulb needs a turn', '燈泡鬆了，光會怎樣？一時有，一時沒有。'],
          ['The pan is *stained*. Leave it in hot water overnight.', '鍋有污漬，用熱水浸一晚。', ['有污漬', '太重', '有個洞'], 'Leave it in hot water', '浸熱水是為了洗掉什麼？']] },
        { n: '後果說出毛病', s: [
          ['The screen is *shattered*; I cut my finger on it.', '螢幕碎了，割傷了我的手指。', ['碎了', '太暗', '黏住了'], 'I cut my finger', '會割手的，是碎玻璃。'],
          ['My phone is *dead*, so nobody can call me.', '我的電話沒有電，所以沒有人找得到我。', ['沒有電', '不見了', '很新'], 'nobody can call me', '東西不會死：dead 是完全沒有反應。'],
          ['One tyre is *flat*, so we are pushing the bike home.', '一條車胎沒有氣，我們推着單車回家。', ['沒有氣', '很漂亮', '太闊'], 'pushing the bike home', '不能騎，要推：車胎扁了。'],
          ['The paint has *faded*. The red door is pink now.', '油漆褪色了，紅門變成了粉紅色。', ['褪色', '未乾', '發光'], 'red door is pink now', '紅變粉紅：顏色淡了。'],
          ['The drawer is *jammed*; it takes two of us to pull it.', '抽屜卡住了，要兩個人才拉得動。', ['卡住了', '裝滿果醬', '太輕'], 'takes two of us to pull', '兩個人才拉得動：卡得很緊。'],
          ['The old bridge is *unsafe*; no trucks may use it.', '舊橋不安全，貨車不准上去。', ['不安全', '太短', '還未開'], 'no trucks may use it', 'un（不）＋ safe（安全）。後果也對得上。']] }] },
    tx: [
      { k: 'fixit', t: '會走路的洗衣機', from: 'QUIETSPIN 5 WASHING MACHINE', head: 'Something Wrong?', ic: ['plug', 'drop', 'shoe', 'sock'], heads: ['It will not start', 'It leaks', 'It shakes and walks', 'It smells'], b: `
V Find|O your problem|A below|M before you call us.=打電話給我們之前，先在下面找出你的問題。

V Check|N that the door is shut.|- Then|V check|O the plug.=看看門關好了沒有，再看看插頭。
S You|V would be|C surprised.=說出來你也不信。

V Turn off|O the water.|V *Tighten*|O the hose at the back|M by hand.=關掉水，再用手扭緊後面的水喉。

S It|V is not|C *haunted*.|S One leg|V is|C too short.=不是有鬼。是有一隻腳太短。
V Turn|O the leg|M until it touches the floor.=轉一轉那隻腳，直到它碰到地。

V Take out|O the *filter*|- and|V wash|O it.=拿出隔濾網，洗乾淨。
S You|V may find|O a sock.|S It|V may be|C the one you lost in March.=你可能會找到一隻襪，可能就是你三月不見了的那隻。`,
        w: [['Tighten', 59, ['扭緊', '剪斷', '洗乾淨'], 'hose at the back|by hand', 'tight（緊）加 en：令它變緊，就不漏水。'], ['haunted', 41, ['有鬼的', '太舊的', '很貴的'], 'One leg|until it touches the floor', '自己會走路，令人以為有什麼？'], ['filter', 32, ['隔濾網', '說明書', '一封信'], 'Take out|wash it|a sock', '隔住襪子和毛髮的零件。']],
        q: [['機器不動，應該先看什麼？', '門和插頭', '隔濾網', '水喉', 1], ['洗衣機為什麼會「走路」？', '有一隻腳太短', '裏面有鬼', '洗衣粉太多', 4], ['隔濾網裏可能有什麼？', '一隻襪', '一封信', '一隻老鼠', 7]] },
      { k: 'talk', t: '天花板在滴水', av: 'f1', pic: 'drop bucketx', vo: 'fm', b: `
A>S Water|V is *dripping*|A through my ceiling!=有水由我的天花板滴下來！
B>- All right.|V Do|S you|V know|N where the main *valve* is?=好的。你知道總水掣在哪裏嗎？
A>- The what?=總什麼？
B>S The tap|D that shuts off all the water.=可以關掉所有水的那個掣。
A>V Is|S it|C the red thing|A behind the cat food?=是不是貓糧後面那個紅色的東西？
B>- Yes.|V Turn|O it|M clockwise|M until it stops.=是。順時針轉，轉到不能再轉。
A>S It|V will not|V *budge*.=它動也不動。
B>V Use|O both hands.=用兩隻手。
A>S I|V can't.|S I|V am holding|O the bucket.=不行，我正拿着水桶。
B>V Put|O the bucket|A on the floor.|S It|V knows|N what to do.=把水桶放在地上。它知道怎樣做。`,
        w: [['dripping', 72, ['一滴一滴流下', '飛來飛去', '唱歌'], 'Water|the bucket', '水由上面下來，要用桶接：滴水。'], ['valve', 20, ['水掣', '水桶', '水杯'], 'shuts off all the water', '下一句解釋了：可以關掉所有水的那個。'], ['budge', 38, ['移動', '說話', '變熱'], 'Use both hands', '對方叫她用兩隻手：即是轉不動。']],
        q: [['總水掣在哪裏？', '貓糧後面', '天花板上', '水桶裏', 4], ['應該怎樣轉？', '順時針，轉到盡', '逆時針，轉一圈', '左右各轉一下', 5], ['她為什麼不能用兩隻手？', '拿着水桶', '抱着貓', '在講電話', 8]] },
      { k: 'news', t: '先不要扔', head: 'Do Not Throw It Away Yet', pic: 'spannerx cup', b: `
M One Sunday in 2009,|S a journalist|V opened|O the doors of a theatre|A in Amsterdam.=2009 年一個星期日，一名記者在阿姆斯特丹打開了一間劇院的門。
S People|V came in|M carrying broken things.=人們拿着壞了的東西走進來。
S *Volunteers*|V were waiting|A at the tables|M with their tools.=義工帶着工具，在桌子前等着。
S It|V was|C the first Repair Café.=那就是第一間「維修咖啡店」。

S The idea|V is|C simple.=做法很簡單。
S You|V do not leave|O your toaster|- and|V go|A home.=你不是放下多士爐就回家。
S You|V sit down|- and|V help|N to *mend* it.=你要坐下來，幫忙把它修好。
S The repair|V is|C free,|- and|S so|V is|C the company.=維修不用錢，有人陪你聊天也不用錢。

M Today|S there|V are|C more than three thousand of them|A around the world.=今天，全世界有超過三千間。
S Not everything|V can be|V *saved*.=不是每樣東西都救得回。
- But|S people who have looked inside a toaster|V do not throw|O the next one|A away|M so quickly.=不過，看過多士爐裏面的人，下次不會那麼快就扔掉它。`,
        w: [['Volunteers', 5, ['義工', '客人', '警察'], 'with their tools|free', '帶着工具，又不收錢：義工。'], ['mend', 80, ['修好', '賣掉', '借走'], 'broken things|help to', '東西壞了，坐下來幫忙做什麼？'], ['saved', 8, ['救得回', '儲起來', '寫下來'], 'Not everything', '在這裏不是儲錢：是修不修得好。']],
        q: [['第一間 Repair Café 在哪裏開？', '一間劇院', '一間工廠', '一所學校', 0], ['來的人要做什麼？', '坐下來一起修', '放下東西就走', '付錢買新的', 6], ['文章最後想說什麼？', '懂得東西怎樣做，就會珍惜', '多士爐很危險', '應該買貴一點的', 10]] },
      { k: 'letter', t: '爸爸的工具箱', from: 'Dad', sub: 'The toolbox', pic: 'tbox hammerx', b: `
S You|V have|O your own flat|M now,|- so|S this toolbox|V is|C yours.=你有自己的家了，所以這個工具箱是你的。
S The hammer|V was|C my grandfather's.=那個鎚子是我爺爺的。
S I|V have changed|O the *handle*|M twice|- and|O the head|M once,|- but|S it|V is still|C the same hammer.=我換過兩次手柄、一次鎚頭，不過它還是同一個鎚子。
V Learn|N to fix small things|M while they are small.=東西還是小毛病的時候，就要學會修理。
M If a screw *comes loose*,|V tighten|O it|M that day.=螺絲鬆了，當天就扭緊它。
S The same|V *goes for*|O friends.=對朋友也一樣。
V Do not touch|O anything electric|M yourself.|V Call|O me.=有電的東西，不要自己碰。打電話給我。
S I|V do not know|N how to fix it|M either,|- but|S I|V would like|O the call.=我也不懂得修，不過我想接到你的電話。
- Dad=爸爸`,
        w: [['handle', 81, ['手柄', '盒子', '鎖匙'], 'and the head once', '鎚子有兩部分：頭，和你拿着的那截。'], ['comes loose', 80, ['鬆了', '發光', '長高了'], 'tighten it', '要扭緊它：現在鬆了。'], ['goes for', 7, ['對…也適用', '去買', '離開'], 'The same', 'the same goes for：同樣的道理，也可以用在…']],
        q: [['「同一個鎚子」為什麼好笑？', '每一部分都換過了', '鎚子太新', '爸爸記錯了', 2], ['「The same goes for friends」是說什麼？', '小問題要早點處理', '朋友要借工具', '朋友會幫你修', 5], ['爸爸為什麼叫她打電話？', '想聽到她的聲音', '他是電工', '想拿回工具箱', 7]] },
      { k: 'feat', t: '過關：不肯熄的燈泡', from: 'SMALL WONDERS', head: 'The Bulb That Will Not Go Out', sub: 'It was switched on in 1901. Nobody has dared to switch it off.', by: 'Nora Wells', pic: 'oldbulb', pull: 'It was dark for twenty-two minutes.', b: `
A In a fire station in California,|S a small light|V hangs|A from the ceiling.=加州一間消防局裏，天花板吊着一盞小燈。
S Nobody|V turns|O it|A off.=沒有人會關掉它。
S It|V has been burning|M since 1901.=它由 1901 年一直亮到現在。
S It|V was made|M by hand,|M with a thick carbon thread inside.=它是人手做的，裏面有一條粗粗的碳絲。
M At first|S it|V was|C as bright as any other lamp.=起初，它和其他燈一樣亮。
M Now|S it|V *gives off*|O about as much light as a child's night light.=現在，它發出的光和小孩的夜燈差不多。

M In 1976,|S the firefighters|V moved|A to a new building.=1976 年，消防員搬到新的大樓。
S They|V were|C afraid to unscrew the bulb,|- so|S they|V cut|O the wire|M instead.=他們怕扭壞燈泡，所以剪斷電線，不去碰它。
S It|V travelled|A in a special box,|M *escorted* by a fire engine.=它放在特製的箱子裏，由一輛消防車護送。
S It|V was|C dark|M for twenty-two minutes.=它只熄了二十二分鐘。

M Today|S a camera|V watches|O it,|- and|S anyone in the world|V can look.=今天，有一部鏡頭對着它，全世界的人都可以看。
M One evening in 2013,|S the light|V went out.|S People|V feared|O the worst.=2013 年一個晚上，燈熄了。大家以為完了。
- But|S the bulb|V was|C fine.=但燈泡沒有事。
S The machine|D that fed it power|V had broken down.=壞了的，是供電給它的機器。
S The old bulb|V had *outlasted*|O the thing|D that was meant to protect it.=這個老燈泡，比用來保護它的東西更耐用。`,
        w: [['gives off', 25, ['發出', '送走', '關掉'], 'about as much light', '燈和光的關係：發出來。off 是離開它身上。'], ['escorted', 41, ['護送', '追趕', '撞到'], 'in a special box', '這樣小心，消防車在旁邊做什麼？'], ['outlasted', 2, ['比…更耐用', '弄壞', '買下'], 'The machine that fed it power had broken down', 'out（超過）＋ last（持續）：機器壞了，它還在。']],
        q: [['為什麼剪斷電線？', '怕扭壞燈泡', '電線太舊', '想省電', 7], ['1976 年它熄了多久？', '二十二分鐘', '二十二日', '一個晚上', 9], ['2013 年壞了的是什麼？', '供電的機器', '燈泡', '鏡頭', 13]] }
    ],
    wd: [
      { n: '工具箱', w: ['screwdriver|O|螺絲批|Pass me the screwdriver.|把螺絲批遞給我。', 'spanner|O|扳手|This spanner is too big.|這個扳手太大了。', 'pliers|O|鉗子|Hold the nail with the pliers.|用鉗子夾住釘子。', 'toolbox|O|工具箱|The toolbox is under the stairs.|工具箱在樓梯下面。', 'tape|O|膠紙；捲尺|Put some tape over the hole.|用膠紙貼住那個洞。', 'glue|O|膠水|The glue is not dry yet.|膠水還未乾。', 'rag|O|抹布|Wipe your hands on this rag.|用這塊抹布抹手。', 'bucket|O|水桶|Put a bucket under it.|在下面放一個水桶。'] },
      { n: '壞了的樣子', w: ['rusty|C|生鏽的|The old key is rusty.|那條舊鑰匙生鏽了。', 'cracked|C|裂了的|My favourite cup is cracked.|我最愛的杯裂了。', 'leaky|C|漏水的|We have a leaky roof.|我們的屋頂漏水。', 'worn out|C|用到破舊的|These shoes are worn out.|這雙鞋穿到破了。', 'outdated|C|過時的|The map is outdated.|這張地圖過時了。', 'blocked|C|塞住了的|The sink is blocked again.|洗碗盆又塞住了。', 'bent|C|彎了的|This fork is bent.|這隻叉彎了。', 'wobbly|C|搖晃的|Do not sit on the wobbly chair.|不要坐那張搖晃的椅。'] },
      { n: '動手修', w: ['tighten|V|扭緊|Tighten the screws well.|把螺絲扭緊。', 'loosen|V|弄鬆|Loosen the lid with hot water.|用熱水令蓋子鬆開。', 'unscrew|V|扭開|Unscrew the old bulb first.|先扭出舊燈泡。', 'patch|V|補|She can patch the hole.|她可以補好那個洞。', 'polish|V|擦亮|Polish your shoes tonight.|今晚擦亮你的鞋。', 'assemble|V|組裝；集合|We can assemble it at home.|我們可以在家組裝。', 'sharpen|V|磨利；削尖|Sharpen your pencil.|削尖你的鉛筆。', 'dismantle|V|拆開|He had to dismantle the bed.|他要把牀拆開。'] },
      { n: '小零件', w: ['hinge|O|門鉸|The hinge needs oil.|門鉸要加油。', 'fuse|O|保險絲|The fuse has blown.|保險絲燒斷了。', 'socket|O|插座；插口|The socket is behind the desk.|插座在書桌後面。', 'wire|O|電線；鐵線|Do not touch the wire.|不要碰那條電線。', 'valve|O|閥門；水掣|Close the valve slowly.|慢慢關上閥門。', 'hose|O|軟水喉|The hose has a hole in it.|那條軟水喉有個洞。', 'spring|O|彈簧；春天|A spring jumped out of the clock.|一條彈簧由時鐘彈出來。', 'plug|O|插頭；塞子|Pull out the plug.|拔出插頭。'] }
    ],
    ac: { t: '工作枱上', tip: ['讀完，腦裏先有一幅畫', '留意方向和程度：upside down 是上下倒轉，halfway 是一半，leave … loose 是由它鬆着。'], s: [
      ['Turn the dial to *halfway between* 2 and 3.', '把轉盤轉到 2 和 3 正中間。', ['dial:2', 'dial:2.5', 'dial:3.5'], 1, 'halfway between：兩個數字的正中間。'],
      ['Hang the hammer *upside down* on the nail *on the left*.', '把鎚子倒轉，掛在左邊那口釘上。', ['pegs:ld', 'pegs:lu', 'pegs:rd'], 0, 'upside down：鎚頭在下面。left 是左。'],
      ['Tighten the top two screws, but *leave the bottom ones loose*.', '扭緊上面兩粒螺絲，下面的由它鬆着。', ['plate:llll', 'plate:lltt', 'plate:ttll'], 2, 'leave … loose：不要扭緊，保持鬆的。'],
      ['Cut the red wire, but keep the blue one *in one piece*.', '剪斷紅線，但要保持藍線完整。', ['wires:r', 'wires:b', 'wires:rb'], 0, 'in one piece：一整條，沒有斷。'],
      ['Wrap the tape round the pipe *twice*, just *below* the crack.', '在裂縫下面一點，用膠紙繞水管兩圈。', ['pipe:a2', 'pipe:b2', 'pipe:b1'], 1, 'below 是下面；twice 是兩次。'],
      ['Fill the bucket *three quarters full* and take the mop *out of it*.', '水桶裝滿四分之三，再拿出拖把。', ['bucket:75m', 'bucket:25', 'bucket:75'], 2, 'three quarters 是四分之三；拖把要在桶外面。'] ] },
    wh: { t: '誰修好誰的東西？', tip: ['先找動作，再問：誰做的？', 'by 後面的人做動作，但句子後面可能還有別人。介紹人物的那截（who、whose、that）先放在一邊。'], s: [
      ['The plumber the landlord sent was let in by my neighbour.', '業主派來的水管師傅，是我鄰居開門給他的。', ['let in', '開門給'], [['suit', 'the landlord', '業主'], ['staff', 'the plumber', '水管師傅'], ['woman', 'my neighbour', '我的鄰居']], [2, 1], 'was let in by my neighbour：開門的是鄰居。'],
      ['The cat was rescued by the electrician that the baker had called.', '救了貓的，是麵包師傅叫來的電工。', ['rescue', '救'], [['cook', 'the baker', '麵包師傅'], ['staff', 'the electrician', '電工'], ['cat', 'the cat', '貓']], [1, 2], '麵包師傅只是打電話；救貓的是電工。'],
      ['What woke the baby was the dog, not the drill.', '弄醒嬰兒的是狗，不是電鑽。', ['wake', '弄醒'], [['baby', 'the baby', '嬰兒'], ['dog', 'the dog', '狗'], ['drillx', 'the drill', '電鑽']], [1, 0], 'What woke … was：was 後面才是兇手。'],
      ['The mechanic was paid by the daughter of the man who owned the car.', '付錢給修車師傅的，是車主的女兒。', ['pay', '付錢給'], [['staff', 'the mechanic', '修車師傅'], ['man', 'the man', '車主'], ['girl', 'the daughter', '女兒']], [2, 0], 'by the daughter：後面 of the man 只是說誰的女兒。'],
      ['The painter blamed the builder for what the owner had done.', '業主做的事，油漆師傅卻怪在建築工人頭上。', ['blame', '怪'], [['suit', 'the owner', '業主'], ['hat', 'the builder', '建築工人'], ['staff', 'the painter', '油漆師傅']], [2, 1], '怪的是油漆師傅，被怪的是建築工人。'],
      ['The owner, who had shouted at the builder, was thanked by the painter.', '業主罵過建築工人，但油漆師傅卻多謝業主。', ['thank', '多謝'], [['hat', 'the builder', '建築工人'], ['suit', 'the owner', '業主'], ['staff', 'the painter', '油漆師傅']], [2, 1], '拿走夾在中間那截：The owner was thanked by the painter.'] ] },
    ik: { t: '師傅沒有說完的話', tip: ['說過的字，不會再說一次', '問自己：「would 什麼？」「does not 什麼？」答案一定在前面。'], s: [
      ['I had to {fix it} myself because nobody else would [fix it].', '我要自己修，因為沒有別人肯。', ['know', 'fix it', 'pay me'], 1, 'would 後面省了 fix it。'],
      ['The fan works if you {hit it} and stops if you do not [hit it].', '你打它，風扇就會動；不打，就停。', ['stop it', 'work', 'hit it'], 2, 'do not 代替 hit it。'],
      ['We asked for one {plumber}, and they sent us two [plumbers].', '我們要一個師傅，他們派來兩個。', ['plumbers', 'taps', 'letters'], 0, '兩個什麼？前面說的 plumber，多過一個要加 s。'],
      ['Call me if the noise {comes back}, and even if it does not [come back].', '聲音再出現就打給我，沒有出現也打給我。', ['call me', 'come back', 'make a noise'], 1, 'does not 後面是動詞原形：come back。'],
      ['It is {broken}, but it does not look [broken].', '它壞了，但外表看不出來。', ['old', 'at me', 'broken'], 2, 'look 後面省了形容詞 broken。'],
      ['Somebody {painted over the crack}, but nobody knows who [painted over it].', '有人用油漆蓋住了裂縫，但沒有人知道是誰。', ['painted over it', 'knows it', 'cracked it'], 0, 'who 後面省了整件事：painted over it。'] ] }
  });

  /* ═════ 第 81 站 發明 ═════ */
  S(81, {
    st: { n: '發明', can: '看得懂產品介紹、設計圖和發明故事：它用來做什麼、靠什麼來動、為什麼會想出來', st: [85], art: 's81',
      more: ['讀完指示，腦裏先有一幅畫', '誰做、做在誰身上？不要只看次序', '英文會省去說過的字，自己補回'] },
    tr: { n: '整件猜零件', idea: '不認得零件的名？句裏通常有整件東西，也會說零件用來做什麼。先想那件東西的樣子，再問：做這件事的，是哪一部分？',
      ex: ['The *lid* of the jar is stuck; I cannot open it.', '整件是玻璃瓶，打開時要扭的：蓋子。', 'of the jar|open it'],
      l: [
        { n: '整件說出零件', s: [
          ['Tea ran down the *spout* of the pot, not into my cup.', '茶沿着壺嘴流下，沒有流進我的杯。', ['壺嘴', '茶葉', '茶碟'], 'of the pot|into my cup', '茶壺上，茶由哪裏出來？'],
          ['One *blade* of the fan is bent, so it makes a noise.', '風扇有一塊扇葉彎了，所以有噪音。', ['扇葉', '開關', '說明書'], 'of the fan', '風扇上會轉、有幾塊的：扇葉。blade 也是刀刃。'],
          ['There is a hole in the *sole* of my shoe; my sock is wet.', '我的鞋底有個洞，襪子濕了。', ['鞋底', '鞋帶', '鞋盒'], 'of my shoe|my sock is wet', '走路時水由下面進來：鞋底。'],
          ['She held the *handlebars* of the bike with one hand.', '她用一隻手握着單車的把手。', ['單車把手', '單車鎖', '單車輪'], 'of the bike with one hand', 'handle（手柄）＋ bar（橫杆）：手握的橫杆。'],
          ['Salt on the *rim* of the glass makes the drink taste better.', '杯邊有鹽，飲料會更好喝。', ['杯邊', '杯底', '杯套'], 'of the glass|makes the drink', '喝的時候嘴會碰到的地方。'],
          ['The *strap* of my bag broke, so I carried it in my arms.', '我的袋帶斷了，所以抱着它走。', ['背帶', '拉鏈', '價錢牌'], 'carried it in my arms', '不能背了，只可以抱：斷的是帶。']] },
        { n: '用途說出零件', s: [
          ['Press the *pedal* with your foot to make it go.', '用腳踏那個踏板，它就會走。', ['踏板', '按鈕', '門鈴'], 'with your foot', '用腳壓的零件。ped 也見於 pedestrian（步行的人）。'],
          ['Pull the *lever* down and the door will open.', '拉下那條操縱杆，門就會開。', ['操縱杆', '窗簾', '風箏'], 'Pull|down', '一條長杆，拉下來就令機器動。'],
          ['The *propeller* turns and pushes the boat forward.', '螺旋槳轉動，把船推向前。', ['螺旋槳', '船長', '帆'], 'turns and pushes the boat', 'propel 是推動，er 是做這件事的東西。'],
          ['Light the *wick*, and the candle will burn for six hours.', '點着燭芯，蠟燭可以燒六小時。', ['燭芯', '火柴盒', '燭台'], 'candle will burn', '蠟燭上，用火點着的是哪一截？'],
          ['A small *sensor* turns the light on when it feels you move.', '一個小感應器，感覺到你在動，就會開燈。', ['感應器', '小偷', '燈罩'], 'when it feels you move', 'sense 是感覺，or 是做這件事的東西。'],
          ['The *gauge* shows how much oil is left.', '儀表顯示還剩多少油。', ['儀表', '油渣', '車門'], 'shows how much', '給你看數字的那個零件。']] }] },
    tx: [
      { k: 'blue', t: '餵貓機設計圖', from: 'DRAWING NO. 7', head: 'The Fair Cat Feeder', by: 'Maya Lin, age 12', fig: 'feeder', key: ['clock', 'food box', 'slide', 'bowl', 'camera'], b: `
S This machine|V is designed|N to feed two cats who do not trust each other.=這部機器是設計來餵兩隻互相不信任的貓。

S The clock (1)|V opens|O the food box (2)|M at seven.=七點，時鐘（1）會打開糧食箱（2）。
S The food|V *slides*|A down here (3)|A into two bowls (4).=糧食由這裏（3）滑下去，進入兩個碗（4）。
S A camera (5)|V checks|N whose face it is.=鏡頭（5）會看看那是誰的臉。
M If the wrong cat comes near,|S the *lid*|V closes|M gently.=如果來的是另一隻貓，蓋子就會輕輕關上。

S It|V *runs on*|O two small batteries.=它用兩粒小電池來運作。
- Problem:|S the fat cat|V has learned|N to wear a paper mask.=問題：胖的那隻學會了戴紙面具。`,
        w: [['slides', 72, ['滑下', '飛走', '煮熟'], 'down here|into two bowls', '由高處順着斜面落下去。'], ['lid', 81, ['蓋子', '貓', '電池'], 'closes gently', '碗上可以關上的那部分。'], ['runs on', 25, ['靠…運作', '跑過', '用完'], 'two small batteries', 'run 在這裏不是跑，是機器在動。靠電池來動。']],
        q: [['這部機器要解決什麼問題？', '兩隻貓會搶對方的糧', '貓不肯吃糧', '主人沒有錢', 0], ['機器怎樣知道是哪隻貓？', '用鏡頭看臉', '聽聲音', '看體重', 3], ['胖的貓怎樣騙過機器？', '戴紙面具', '拆掉電池', '扮睡着', 6]] },
      { k: 'talk', t: '一定叫得醒你的牀', av: 'kid', pic: 'bed clock', vo: 'mf', b: `
A>S I|V have made|O a bed|D that gets you up.=我做了一張會叫人起牀的牀。
B>- Does|S it|V play|O music?=它會播音樂嗎？
A>- No.|S It|V *tips*|M at seven o'clock.=不會。七點它會傾側。
B>V Tips?=傾側？
A>S One side|V goes|A up,|- and|S you|V *roll out*.=一邊升高，你就滾出來了。
B>- Is|S it|V *powered* by|O electricity?=它是用電的嗎？
A>- No,|- by your little brother.=不是，用你弟弟。
B>- And|S what|V does|S he|V get?=那他有什麼好處？
A>S Your breakfast.=你的早餐。`,
        w: [['tips', 8, ['傾側', '給小費', '睡着'], 'One side goes up', '下一句解釋了：一邊升高，即是斜了。'], ['roll out', 22, ['滾出來', '捲起來', '跑出去'], 'One side goes up', '牀斜了，躺着的人會怎樣？'], ['powered', 35, ['靠…推動', '洗乾淨', '付錢買'], 'by electricity', 'power 是動力：靠什麼來動？']],
        q: [['這張牀怎樣叫你起來？', '把你倒出來', '播音樂', '開燈', 4], ['牀靠什麼來動？', '弟弟', '電', '電池', 6], ['弟弟有什麼好處？', '吃你的早餐', '可以遲起牀', '有零用錢', 8]] },
      { k: 'news', t: '忘在門外的一杯汽水', head: 'He Forgot His Drink Outside', pic: 'icepop snow', b: `
M One cold night in 1905,|S an eleven-year-old boy in California|V mixed|O a drink|M with a wooden stick.=1905 年一個寒冷的晚上，加州一個十一歲男孩用木棒攪拌一杯飲料。
S He|V forgot|O it|A on the *porch*|- and|V went|A to bed.=他把它忘在門廊，就去睡覺了。
M In the morning|S it|V was *frozen solid*,|M with the stick still standing in it.=早上，它凍得硬邦邦，木棒還直直插在裏面。
S Frank Epperson|V pulled|O it|A out|- and|V *licked*|O it.=Frank Epperson 把它拔出來，舔了一口。

M For years|S he|V made|O them|M only for friends.=很多年，他只做給朋友吃。
S He|V called|O it|C the Epsicle.=他把它叫做 Epsicle。
M Later|S his children|V asked|M every day|M for "Pop's 'sicle".=後來，他的孩子每天都嚷着要「爸爸的冰棒」。
S The children|V won.|S The world|V calls|O it|C the Popsicle.=孩子贏了。全世界都叫它 Popsicle。

S He|V did not set out|N to invent anything.=他沒有打算發明什麼。
S He|V was|C just forgetful,|- and|S the weather|V helped.=他只是善忘，加上天氣幫忙。`,
        w: [['porch', 3, ['門廊', '廚房', '冰箱'], 'One cold night|frozen solid', '在屋外才會結冰，又近得可以隨手放下。'], ['frozen solid', 5, ['凍得硬邦邦', '溶掉了', '變甜了'], 'the stick still standing in it', '木棒站得住：整杯都變硬了。'], ['licked', 38, ['舔', '扔掉', '踢'], 'pulled it out', '拿着木棒，把冰放近嘴，會怎樣？']],
        q: [['為什麼飲料會結冰？', '忘在門外，天氣很冷', '放在冰箱太久', '加了很多冰', 1], ['Popsicle 這個名字是誰想的？', '他的孩子', '他自己', '一間公司', 6], ['文章說這個發明靠什麼？', '善忘和天氣', '多年研究', '很多錢', 9]] },
      { k: 'letter', t: '專利局的回信', from: 'THE PATENT OFFICE', sub: 'Your seven applications', pic: 'umbrella dog', b: `
- Dear Mr Webb,=韋伯先生：
- Thank you|M for your seven letters.=多謝你的七封信。
S An umbrella for dogs|V already exists.|S So|V does|O a hat for the umbrella.=給狗用的雨傘已經有了。給雨傘戴的帽也有了。
S Your "silent alarm clock"|V is|C *original*,|- but|S we|V cannot see|N what it is for.=你的「無聲鬧鐘」很有新意，不過我們看不出它有什麼用。
S We|V *turned down*|O the glass hammer|M for the same reason.=玻璃鎚子也因為同樣的理由，沒有批准。
- However,|S your shoe|D with a small light in the heel|V is|C new,|- and|S it|V works.=不過，你那隻鞋跟有小燈的鞋是新的，而且真的管用。
S It|V allows|O nurses|N to see where they step|M without waking anyone.=它令護士看得見腳下的路，又不會弄醒人。
S We|V are|C *delighted*|N to accept it.=我們很高興接受它。
V Please|V do not send|O the eighth letter|M yet.=請先不要寄第八封信。
- L. Marsh=L. Marsh`,
        w: [['original', 15, ['有新意的', '很舊的', '很吵的'], 'already exists|but', '前兩個已經有人做過；這個不一樣：是新的。'], ['turned down', 22, ['拒絕了', '關小聲', '翻轉了'], 'for the same reason', '看不出用途，專利局會批准嗎？'], ['delighted', 10, ['很高興的', '很疲倦的', '很生氣的'], 'to accept it', '接受一件好東西時的心情。']],
        q: [['無聲鬧鐘的問題是什麼？', '沒有用處', '已經有人做過', '太貴', 3], ['哪一件東西批准了？', '有燈的鞋', '玻璃鎚子', '狗雨傘', 5], ['為什麼叫他先不要寄信？', '他寄得太多了', '郵局關門', '地址錯了', 8]] },
      { k: 'feat', t: '過關：失敗的膠水', from: 'MADE BY MISTAKE', head: 'The Glue That Did Not Stick', sub: 'It took one man to invent it and another to need it.', by: 'Ada Pell', pic: 'postit', pull: 'He had an answer without a question.', b: `
M In 1968,|S a scientist named Spencer Silver|V was trying|N to make a very strong glue.=1968 年，一個叫 Spencer Silver 的科學家，想做一種很強力的膠水。
S He|V made|O a very weak one|M instead.=結果，他做出了一種很弱的。
S It|V held|O paper,|- but|S you|V could *peel* it off|- and|V use|O it|M again.=它可以黏住紙，但又可以撕下來，再用一次。
S Nobody|V knew|N what it was for.=沒有人知道它有什麼用。
M For years|S he|V told|O everyone at work|M about it.=多年來，他向公司每一個人說起它。
S He|V had|O an answer|M without a question.=他有了答案，卻沒有問題。

S One of his listeners,|S Art Fry,|V sang|A in a church *choir*.=其中一個聽他說的人叫 Art Fry，在教堂的合唱團唱歌。
S The bits of paper|D that marked his songs|V kept falling out|A of the book.=他用來夾歌頁的小紙片，總是由歌書裏掉出來。
M One Sunday,|S he|V remembered|O the weak glue.=有一個星期日，他想起那種很弱的膠水。
S A bookmark|D that sticks but does no harm:|S here|V was|C the question.=一張會黏住、又不會弄壞書的書籤：問題終於出現了。

S The first notes|V were|C yellow|M because the lab next door had only yellow paper *to spare*.=最初的便條紙是黃色的，因為隔壁實驗室只有黃色的紙多出來。
M When shops first tried selling them,|S few people|V bought|O any.=商店最初試賣的時候，沒有什麼人買。
S They|V had to touch|O one|M first.=人們要先摸過一張才明白。
M After that,|S nobody in the office|V could do|M without them.=之後，辦公室裏就沒有人少得了它。`,
        w: [['peel', 22, ['撕下來', '寫上去', '燒掉'], 'use it again', 'peel 是剝皮。黏得很弱，所以可以怎樣拿開？'], ['choir', 41, ['合唱團', '廚房', '球隊'], 'sang in a church', '在教堂裏一起唱歌的一羣人。'], ['to spare', 7, ['多出來', '不夠用', '很貴'], 'had only yellow paper', '用不完，可以給別人的。']],
        q: [['Silver 本來想做什麼？', '很強力的膠水', '黃色的紙', '一本歌書', 0], ['Art Fry 為什麼需要那種膠水？', '書籤總是掉出來', '他的書破了', '他想寫便條', 7], ['「有答案，沒有問題」是說什麼？', '東西做出來，卻不知有什麼用', '考試太容易', '沒有人肯回答他', 5]] }
    ],
    wd: [
      { n: '零件', w: ['lid|O|蓋子|Put the lid back on.|把蓋子蓋回去。', 'blade|O|刀刃；葉片|The blade is very sharp.|刀刃很鋒利。', 'pedal|O|踏板|One pedal fell off.|有一個踏板掉了。', 'strap|O|帶子|The strap is too short.|帶子太短了。', 'wheel|O|輪|The back wheel is flat.|後輪沒有氣。', 'lever|O|操縱杆；槓桿|Pull this lever gently.|輕輕拉這條操縱杆。', 'motor|O|摩打；馬達|The motor is still warm.|馬達還是暖的。', 'gear|O|齒輪；裝備|A small gear is missing.|少了一個小齒輪。'] },
      { n: '材料', w: ['material|O|材料；布料|What material is this?|這是什麼材料？', 'rubber|O|橡膠；擦膠|The ball is made of rubber.|這個球是橡膠做的。', 'iron|O|鐵；熨斗|The gate is made of iron.|大門是鐵做的。', 'copper|O|銅|Old copper turns green.|舊的銅會變綠。', 'leather|O|皮革|He wore a leather belt.|他繫着一條皮帶。', 'fabric|O|布料|This fabric feels soft.|這種布料摸起來很軟。', 'foam|O|泡沫；海綿|The seat is filled with foam.|座位裏面是海綿。', 'thread|O|線；一串留言|I need some white thread.|我要一些白線。'] },
      { n: '怎樣好用', w: ['portable|C|方便攜帶的|It comes with a portable fan.|它附送一把可以帶走的風扇。', 'durable|C|耐用的|We want something durable.|我們想要耐用的東西。', 'waterproof|C|防水的|My watch is waterproof.|我的手錶防水。', 'lightweight|C|輕身的|She bought a lightweight coat.|她買了一件輕身的大衣。', 'handy|C|好用的；就手的|That is a handy little tool.|那是件好用的小工具。', 'compact|C|小巧的|The new model is more compact.|新款更小巧。', 'automatic|C|自動的|The doors are automatic.|那些門是自動的。', 'technical|C|技術的|It is a technical problem.|這是技術問題。'] },
      { n: '由無到有', w: ['inventor|S|發明家|The inventor was only eleven.|那個發明家只有十一歲。', 'patent|O|專利|She has a patent for it.|她為它取得了專利。', 'prototype|O|樣板；原型|The first prototype broke.|第一個樣板壞了。', 'laboratory|A|實驗室|He slept in the laboratory.|他在實驗室裏睡覺。', 'flaw|O|缺陷|The plan has one big flaw.|計劃有一個很大的缺陷。', 'breakthrough|O|突破|It was a real breakthrough.|那真是一個突破。', 'component|O|組件；零件|Every component is tested.|每個組件都經過測試。', 'innovation|O|創新|We need more innovation.|我們需要更多創新。'] }
    ],
    ac: { t: '砌一件東西', tip: ['讀完，腦裏先有一幅畫', '比較的字要看清楚：twice as long 是長一倍，the longer side 是比較長的那邊。先畫在腦裏，再選。'], s: [
      ['Make the handle *twice as long as* the blade.', '手柄要比刀刃長一倍。', ['knife:12', 'knife:21', 'knife:11'], 1, 'twice as long as：前面那個（handle）是長的。'],
      ['Fold the paper in half, then cut a circle *out of the fold*.', '把紙對摺，再在摺痕上剪走一個圓形。', ['fold:c', 'fold:e', 'fold:2'], 0, '在摺痕上剪：打開之後，洞在正中間。'],
      ['Fix the wheels to the *longer* side, and leave the top *open*.', '輪子裝在比較長的那一邊，上面不要封。', ['cartb:lc', 'cartb:so', 'cartb:lo'], 2, 'the longer side 是長的那邊；open 是沒有蓋。'],
      ['Drill three holes in a row, *closer to the left end*.', '鑽三個排成一行的洞，要靠近左邊。', ['bar:r', 'bar:l', 'bar:v'], 1, 'in a row 是一行；closer to the left end 是偏左。'],
      ['Tie a knot in *every string but the shortest*.', '除了最短那條，每條繩都打一個結。', ['str:s', 'str:a', 'str:n'], 2, 'every … but：全部都要，只有一個例外。'],
      ['Balance the two boxes by moving the heavy one *nearer the middle*.', '把重的箱子移近中間，令兩邊平衡。', ['bal:n', 'bal:t', 'bal:f'], 0, 'nearer the middle：靠近中間；兩邊要一樣平。'] ] },
    wh: { t: '誰想出來的？', tip: ['先找動作，再問：誰做的？', '名字放在最前，不一定是他做的。It was … who 會直接說出是誰；whose 後面是那個人的東西或者家人。'], s: [
      ['The inventor was robbed of her idea by the man she had trained, and her boss said nothing.', '發明家教過的男人偷走了她的主意，她的老闆卻一聲不響。', ['rob', '搶走…的東西'], [['woman', 'the inventor', '發明家'], ['man', 'the man', '那個男人'], ['suit', 'her boss', '她的老闆']], [1, 0], 'was robbed by the man：搶的是男人，她是受害的。'],
      ['It was the student who corrected the professor; his friend only laughed.', '改正教授的是學生，他的朋友只是在笑。', ['correct', '改正'], [['prof', 'the professor', '教授'], ['girl', 'the student', '學生'], ['boy', 'his friend', '他的朋友']], [1, 0], 'It was … who：前面那個人（學生）做動作。'],
      ['The robot that Nina built chased the dog that belonged to Omar.', 'Nina 做的機械人，追着 Omar 的狗。', ['chase', '追'], [['girl', 'Nina', 'Nina'], ['robotx', 'the robot', '機械人'], ['dog', 'the dog', '狗']], [1, 2], '拿走兩截 that：The robot chased the dog.'],
      ['The boy whose sister fixed the plane was praised by their teacher.', '妹妹修好了飛機的那個男孩，得到老師稱讚。', ['praise', '稱讚'], [['girl', 'his sister', '他妹妹'], ['boy', 'the boy', '男孩'], ['prof', 'their teacher', '他們的老師']], [2, 1], 'whose sister … 只是介紹他。得到稱讚的是男孩。'],
      ['The banker laughed at the woman his son later worked for.', '銀行家取笑那個女人，後來他兒子卻替她工作。', ['work for', '替…工作'], [['suit', 'the banker', '銀行家'], ['woman', 'the woman', '那個女人'], ['boy', 'his son', '他兒子']], [2, 1], 'the woman his son worked for：替她工作的是兒子。'],
      ['Having been taught by her aunt, Zoe went on to teach the king.', 'Zoe 跟阿姨學會之後，還去教國王。', ['teach', '教（最後一次）'], [['woman', 'her aunt', '她阿姨'], ['girl', 'Zoe', 'Zoe'], ['crown', 'the king', '國王']], [1, 2], 'Having been taught 是「被教完之後」；接着她去教國王。'] ] },
    ik: { t: '說明書省去的字', tip: ['說過的字，不會再說一次', '說明書和廣告最喜歡省字。than 後面、as … as 後面、可以省去的都會省去。'], s: [
      ['This lamp {uses} less power than the old one [uses].', '這盞燈比舊的那盞省電。', ['uses', 'costs', 'lamp'], 0, 'than 後面省了動詞 uses。'],
      ['The robot can {climb stairs}, though not very fast [climb stairs].', '機械人可以上樓梯，不過不太快。', ['be a robot', 'climb stairs', 'talk'], 1, 'though not very fast：上樓梯上得不快。'],
      ['Press the red {button} once and the green one [button] twice.', '按紅色掣一次，綠色掣兩次。', ['light', 'time', 'button'], 2, 'one 代替 button。'],
      ['She said it would {fly}, and to our surprise it did [fly].', '她說它會飛，想不到真的飛了。', ['fly', 'say so', 'surprise us'], 0, 'did 代替 flew（fly 的過去式）。'],
      ['{Use it} at home, at work, or [use it] on the train.', '在家、上班、坐火車，都可以用。', ['stay', 'buy it', 'use it'], 2, '廣告只說一次 use it，後面的都省去。'],
      ['Some {parts} are made of steel, others [parts] of wood.', '有些零件是鋼做的，有些是木做的。', ['houses', 'parts', 'people'], 1, 'others 是 other parts；are made 也省去了。'] ] }
  });

  /* ═════ 第 82 站 城市 ═════ */
  S(82, {
    st: { n: '城市', can: '看得懂規劃通告、地區介紹和城市新聞：那裏以前是什麼、將來會變成什麼、對誰有好處', st: [86], art: 's82',
      more: ['讀完指示，腦裏先有一幅畫', '誰做、做在誰身上？不要只看次序', '英文會省去說過的字，自己補回'] },
    tr: { n: '地方字，拆開看', idea: '城市的長字很多是兩個短字合成：foot（腳）加 bridge（橋）是行人天橋。先由中間切開，兩邊各想一幅畫，再合起來。',
      ex: ['We crossed the busy road by the *footbridge*.', 'foot（腳）＋ bridge（橋）：用腳走的橋。', 'crossed the busy road'],
      l: [
        { n: '兩個短字', s: [
          ['The old harbour is now a *waterfront* full of cafes.', '舊海港變成了滿是咖啡店的海濱。', ['海濱', '水塘', '水喉'], 'old harbour', 'water（水）＋ front（前面）：在水的前面。'],
          ['From the hill you can see the whole *skyline* at night.', '晚上由山上，可以看到整條大廈的輪廓線。', ['大廈輪廓', '飛機航線', '晾衣繩'], 'From the hill|at night', 'sky（天空）＋ line（線）：大廈和天空之間的線。'],
          ['Take the *underpass*; the road above is too busy.', '走行人隧道吧，上面的路太多車。', ['行人隧道', '天橋', '考試'], 'the road above', 'under（下面）＋ pass（通過）：由下面過。'],
          ['He sells fruit from a *roadside* stall.', '他在路邊的攤檔賣水果。', ['路邊的', '網上的', '船上的'], 'sells fruit from a', 'road（路）＋ side（旁邊）。'],
          ['Our street is a *dead end*, so few cars come in.', '我們的街是掘頭路，所以很少車進來。', ['掘頭路', '墳場', '終點站'], 'few cars come in', 'dead（死）＋ end（盡頭）：走不通，只可以掉頭。'],
          ['The *doorstep* was wet, and I nearly fell going in.', '門前的梯級濕了，我進去時差點跌倒。', ['門前梯級', '門匙', '門鈴'], 'going in', 'door（門）＋ step（梯級）。']] },
        { n: '城市的樣子', s: [
          ['It is a *built-up* area with hardly a tree in sight.', '那是個樓宇密集的地方，幾乎看不到一棵樹。', ['樓宇密集的', '很高興的', '剛起牀的'], 'hardly a tree in sight', 'build（建）＋ up：到處都建滿了。'],
          ['They live on the *outskirts*, an hour from the centre.', '他們住在市郊，離市中心一小時。', ['市郊', '裙子外面', '海底'], 'an hour from the centre', 'out（外）＋ skirts：城市的裙邊，最外面。'],
          ['The *run-down* cinema has broken windows.', '那間破落的戲院，窗都爛了。', ['破落的', '最新的', '正在跑的'], 'broken windows', '像一部用到沒電的機器：沒有人打理。'],
          ['The streets are *spotless*; even the bins shine.', '街道一塵不染，連垃圾桶都發亮。', ['一塵不染', '沒有燈', '很多斑點'], 'even the bins shine', 'spot（污點）＋ less（沒有）。'],
          ['It is a *landlocked* town; the children have never seen the sea.', '那是個內陸小鎮，孩子從沒見過海。', ['四面都是陸地', '鎖了門', '在小島上'], 'have never seen the sea', 'land（陸地）＋ locked（鎖住）：被陸地圍住。'],
          ['We need more *low-cost* homes for young families.', '我們需要更多便宜的房子給年輕家庭。', ['便宜的', '很矮的', '低音的'], 'for young families', 'low（低）＋ cost（價錢）。']] }] },
    tx: [
      { k: 'plan', t: '停車場變公園', from: 'CITY PLANNING DEPARTMENT', head: 'Mill Street Car Park', no: 'NOTICE 82', key: [['g', 'new park'], ['w', 'old well'], ['b', 'bus stop'], ['r', 'your home, perhaps']], heads: ['What we want to do', 'When', 'Tell us what you think'], b: `
S This notice|V is|C for everyone who lives within five minutes of Mill Street.=這份通告，是給住在磨坊街五分鐘範圍內的每一個人。

S The car park|V will be *turned into*|O a public garden.=停車場會變成一個公眾花園。
S Ninety parking *spaces*|V will go.|S Two hundred trees|V will come.=九十個車位會消失，換來二百棵樹。
S The old well|V will be opened|M again.=那口古井會重新開放。

S Work|V *is due to* start|M in March|- and|V should take|O eight months.=工程預定三月開始，大約需要八個月。
S We|V know|O that "should" is a dangerous word.=我們知道，「大約」是個危險的詞。

V Write|A to us|M before 15 February.=請在二月十五日前寫信給我們。
S All letters|V will be read,|- even|O the angry ones.=所有信都會有人看，連罵人的也會。`,
        w: [['turned into', 25, ['變成', '走進', '轉彎'], 'car park|public garden', '前面是舊的，後面是新的：由一樣變成另一樣。'], ['spaces', 8, ['車位', '太空', '空白鍵'], 'parking', 'parking 後面的 space：可以停一部車的位置。'], ['is due to', 7, ['預定', '因為', '欠錢'], 'start in March', 'due to 加動詞：排好了時間，將會發生。']],
        q: [['停車場將來會變成什麼？', '有樹的花園', '商場', '巴士站', 1], ['「should」為什麼危險？', '工程可能會遲', '工地很危險', '這個字很難拼', 5], ['想表示反對，應該怎樣做？', '二月十五日前寫信', '三月去示威', '打電話給司機', 6]] },
      { k: 'talk', t: '問路', av: 'f2', pic: 'mapx lost', vo: 'fm', b: `
A>- Excuse me,|- is|S the old town|C near here?=請問，舊城在這附近嗎？
B>S You|V are standing|A in it.=你正站在舊城裏。
A>S The one|D with the *narrow* streets|D and the little shops?=有窄窄的街、小小的店那個？
B>S They|V *widened*|O the streets|M last year.=去年他們把街道擴闊了。
A>- And|S the shops?=那些小店呢？
B>- See|S that hotel?=看見那間酒店嗎？
A>- Oh.|S The guidebook|V says|N it is "full of *charm*".=噢。旅遊書說這裏「充滿魅力」。
B>S The hotel|V has|O a photo of it|A in the lift.=酒店的升降機裏有一張它的照片。
A>- And|S the fish market?=那魚市場呢？
B>S Second floor.|S It|V is|C a spa|M now.=二樓，現在是水療中心。`,
        w: [['narrow', 15, ['窄的', '新的', '濕的'], 'the little shops', '舊城的街道，和「小店」是同一種感覺；後來又要擴闊。'], ['widened', 59, ['擴闊了', '洗乾淨了', '關閉了'], 'the streets last year', 'wide（闊）＋ en（令它變）。'], ['charm', 29, ['魅力', '噪音', '老鼠'], 'full of|guidebook', '旅遊書用來稱讚一個地方的字。']],
        q: [['舊城怎樣了？', '差不多全部沒有了', '搬到海邊', '在維修', 3], ['小店變成了什麼？', '一間酒店', '停車場', '一條隧道', 5], ['哪裏還看得到舊城？', '升降機裏的照片', '旅遊書的封面', '魚市場', 7]] },
      { k: 'news', t: '山坡上的扶手電梯', head: 'The Hill With an Escalator', pic: 'stairs home', b: `
S Comuna 13|V is|C a crowded hillside in Medellín, Colombia.=Comuna 13 是哥倫比亞麥德林一個擠滿房子的山坡。
M For years|S it|V was known|M for one thing:|O *violence*.=多年來，它只因為一件事出名：暴力。
S People there|V climbed|O the equal of twenty-eight floors|N to get home.=那裏的人回家，等於要爬二十八層樓。
S They|V did|O it|M with shopping,|- with babies,|- and in the rain.=提着買來的東西要爬，抱着嬰兒要爬，下雨也要爬。

M In December 2011,|S the city|V opened|O an outdoor *escalator*|A there.=2011 年 12 月，市政府在那裏開了一條戶外扶手電梯。
S It|V is|C 384 metres long,|M in six parts,|- and|S it|V is|C free.=它長 384 米，分成六段，不用付錢。
S A climb of thirty-five minutes|V became|O a ride of six.=本來要爬三十五分鐘，變成只要六分鐘。

M Today|S the walls beside it|V are covered|M in paintings,|- and|S visitors|V *queue*|N to see them.=今天，旁邊的牆畫滿了壁畫，遊客排隊來看。
S Not everyone|V is|C happy|M about the crowds.=對於人羣，不是每個人都高興。
- But|S an old woman|V told|O reporters|N that her bread now came home warm.=不過有位老婆婆對記者說，她買的麪包，現在回到家還是暖的。`,
        w: [['violence', 29, ['暴力', '音樂', '美食'], 'one thing', '後面說它變好了，遊客才敢來：以前是壞事。'], ['escalator', 20, ['扶手電梯', '圖書館', '泳池'], 'A climb|a ride of six', '本來要爬，現在可以坐着上去。'], ['queue', 41, ['排隊', '逃走', '付錢'], 'visitors|the crowds', '人很多，又想看：要等。']],
        q: [['以前那裏的人回家有什麼困難？', '要爬很高的山', '沒有巴士錢', '要過一條河', 2], ['扶手電梯帶來什麼改變？', '三十五分鐘變六分鐘', '房租便宜了', '不再下雨', 6], ['麪包還是暖的，說明了什麼？', '回家快了很多', '麪包店搬近了', '天氣很熱', 9]] },
      { k: 'mail', t: '噴泉投訴', from: 'Westbay City Council', sub: 'RE: The fountain outside your window', pic: 'fount moon', b: `
- Dear Mrs Tran,=陳太太：
- Thank you|M for your letter about the new *fountain*.=多謝你來信談新的噴泉。
S We|V are|C sorry|N to hear that it wakes you at night.=得知它在晚上吵醒你，我們很抱歉。
S The water|V is|C now switched off|M between 11 p.m. and 7 a.m.=現在，晚上十一點到早上七點會關水。
S You|V also ask|O about the frogs.|S Those|V are not|C ours.=你也問到那些青蛙。牠們不是我們的。
S They|V *moved in*|M on their own|M last Tuesday,|- and|S we|V have no power|M over them.=牠們上星期二自己搬進來，我們管不了牠們。
S One resident|V has suggested|N closing the window.=有居民建議關上窗。
S Another|V has suggested|N opening it wider.=另一位建議開大一點。
S We|V *pass on* both ideas|M without comment.=我們兩個意見都轉告你，不加評論。
- Yours sincerely,|- Parks and Water=公園及水務組 敬上`,
        w: [['fountain', 41, ['噴泉', '鐘樓', '工地'], 'The water|the frogs', '有水、會響、青蛙喜歡：在廣場上噴水的。'], ['moved in', 25, ['搬進來', '走動', '感動'], 'on their own last Tuesday', '像人搬家：由別處來住下。'], ['pass on', 25, ['轉告', '去世', '超車'], 'both ideas without comment', '聽到了，再告訴你：不加自己的意見。']],
        q: [['噴泉現在什麼時候沒有水？', '晚上十一點到早上七點', '整個星期二', '下雨的時候', 3], ['青蛙是誰放進去的？', '牠們自己來', '市議會', '陳太太', 5], ['有人建議開大窗，為什麼？', '喜歡聽青蛙叫', '想噴泉大一點', '天氣太熱', 7]] },
      { k: 'feat', t: '過關：路下面的河', from: 'CITIES', head: 'The River Under the Road', sub: 'Seoul buried a stream. Forty years later, it dug it up again.', by: 'Min Seo Park', pic: 'cheong', pull: 'Fish, birds and office workers with bare feet have come back.', b: `
S A stream|V runs|A through the middle of Seoul.=一條小河流過首爾市中心。
M After the war,|S poor families|V lived|A along it|A in wooden *huts*,|- and|S the water|V turned|C black.=戰爭之後，窮苦人家住在河邊的木屋裏，河水變成黑色。
M From 1958,|S the city|V covered|O it|M with concrete.=由 1958 年起，市政府用混凝土蓋住了它。
S A motorway on legs|V was built|A on top.=上面再建了一條高架公路。
S People|V were|C proud of it.=那時的人都引以為榮。

M By 2003,|S about 168,000 cars|V used|O the road|M every day,|- and|S it|V was *falling apart*.=到了 2003 年，每天約有十六萬八千架車使用那條路，而它正在破爛。
S The city|V could repair|O it.|- Instead,|S it|V pulled it down.=市政府可以維修它，卻選擇把它拆掉。
S Shop owners|V were|C furious.|S Experts|V expected|O terrible traffic.=店主很憤怒。專家預計交通會一團糟。

M In 2005,|S nearly six kilometres of water|V saw|O the sky|M again.=2005 年，差不多六公里長的河水，再次見到天空。
S The feared traffic jam|V never quite came:|S some people|V had left|O the car|A at home.=大家擔心的大塞車沒有真的出現：有些人把車留在家裏。
M On summer days|S it|V is|C several degrees cooler|A beside the stream|M than a few streets away.=夏天，河邊比隔幾條街涼幾度。
S Fish, birds and office workers with bare feet|V have come back.=魚、雀鳥和赤腳的上班族都回來了。

S Some|V say|N it cost too much,|- and that|S the water|V has to be *pumped*|A in.=有人說花費太大，而且河水要用泵抽進來。
S They|V are|C right.|- But|S nobody|V has asked|M for the road|A back.=他們說得對。不過，沒有人要求把那條路要回來。`,
        w: [['huts', 5, ['小屋', '帽子', '木船'], 'poor families lived|wooden', '木做的，窮人住在裏面。'], ['falling apart', 25, ['快要散架', '掉進河裏', '越來越熱鬧'], 'could repair it', '要維修：路已經一塊塊壞掉。'], ['pumped', 72, ['用泵抽', '喝掉', '染色'], 'the water has to be', '水不會自己來，要用機器打進來。']],
        q: [['市政府為什麼不維修公路？', '選擇讓河重見天日', '沒有工人', '公路太短', 6], ['拆了路之後，交通怎樣？', '沒有大家擔心的那樣差', '完全停頓', '多了很多車', 9], ['對這條河有什麼批評？', '花費大，水要用泵抽', '河太長', '魚太多', 12]] }
    ],
    wd: [
      { n: '城市的部分', w: ['district|A|地區|This is a quiet district.|這是個安靜的地區。', 'suburb|A|郊區|They moved to a suburb.|他們搬到郊區。', 'downtown|A|市中心|I work downtown.|我在市中心上班。', 'avenue|A|大道|Trees line the avenue.|大道兩旁都是樹。', 'alley|A|小巷|A cat ran down the alley.|一隻貓跑進小巷。', 'plaza|A|廣場|We met in the plaza.|我們在廣場見面。', 'landmark|O|地標|The tower is a landmark.|那座塔是地標。', 'skyscraper|O|摩天大廈|They are building a skyscraper.|他們在建一座摩天大廈。'] },
      { n: '哪一種地方', w: ['urban|C|城市的|Urban life is fast.|城市生活節奏很快。', 'rural|C|鄉郊的|She teaches at a rural school.|她在鄉郊學校教書。', 'residential|C|住宅的|It is a residential street.|這是一條住宅街。', 'industrial|C|工業的|The industrial area is by the river.|工業區在河邊。', 'historic|C|有歷史價值的|We stayed in a historic hotel.|我們住在一間歷史悠久的酒店。', 'coastal|C|沿海的|Coastal towns get more wind.|沿海城鎮比較大風。', 'vacant|C|空置的|The shop has been vacant for years.|那間店空置了多年。', 'entire|C|整個的|The entire street was closed.|整條街都封了。'] },
      { n: '路上的東西', w: ['traffic|S|交通；車流|The traffic is terrible today.|今天交通很差。', 'tram|O|電車|The tram stops here.|電車在這裏停。', 'highway|A|公路|The highway is closed tonight.|公路今晚封閉。', 'overpass|O|天橋|Walk under the overpass.|由天橋下面走過。', 'cyclist|S|騎單車的人|A cyclist waved at me.|一個騎單車的人向我揮手。', 'commuter|S|通勤的人|Every commuter knows this song.|每個通勤的人都認識這首歌。', 'congestion|S|擠塞|Congestion is worse at eight.|八點擠塞得更厲害。', 'pavement|A|行人路|Keep to the pavement.|請走在行人路上。'] },
      { n: '管理城市', w: ['committee|S|委員會|The committee meets on Mondays.|委員會逢星期一開會。', 'association|S|協會|She joined a tenants association.|她加入了租客協會。', 'facility|O|設施|The town has a new sports facility.|小鎮有新的運動設施。', 'capacity|O|容量；能力|The hall has a capacity of 300.|禮堂可以容納三百人。', 'storage|O|儲存；貯物|We need more storage space.|我們需要更多貯物空間。', 'transportation|O|交通工具；運輸|Public transportation is cheap here.|這裏的公共交通很便宜。', 'agency|S|代理公司；機構|The agency found us a flat.|代理公司幫我們找到一個單位。', 'conference|A|大型會議|She spoke at the conference.|她在大型會議上發言。'] }
    ],
    ac: { t: '在地圖上', tip: ['讀完，腦裏先有一幅畫', '想像自己站在路上。past 是走過它，across from 是對面，one stop before 是早一個站下車。'], s: [
      ['Go *past* the bank and take the *second* turning on the left.', '走過銀行，在第二個路口轉左。', ['way:1l', 'way:2r', 'way:2l'], 2, 'the second turning on the left：數到第二個路口，向左。'],
      ['The new bench goes *across from* the school, not next to it.', '新的長椅放在學校對面，不是旁邊。', ['strt:across', 'strt:next', 'strt:front'], 0, 'across from：隔着一條路。'],
      ['Get off *one stop before* the museum.', '在博物館前一個站下車。', ['tramx:3', 'tramx:2', 'tramx:4'], 1, '博物館是第三個站，早一個就是第二個。'],
      ['Plant a tree at *each end* of the bridge, but *none* in the middle.', '橋的兩頭各種一棵樹，中間不要種。', ['brdg:101', 'brdg:010', 'brdg:111'], 0, 'each end：兩頭都要；none：一棵也沒有。'],
      ['The path runs *alongside* the river and never *crosses* it.', '小路沿着河走，從來不過河。', ['rivr:x', 'rivr:e', 'rivr:a'], 2, 'alongside：並排走，像兩條平行線。'],
      ['Park the car *with its back to* the wall.', '停車時，車尾對着牆。', ['park:f', 'park:b', 'park:s'], 1, 'with its back to：背對着。車頭向外。'] ] },
    wh: { t: '誰拆了誰的？', tip: ['先找動作，再問：誰做的？', '新聞喜歡把受影響的人放在最前。看見 be 加動作，就去找 by；沒有 by，就在前後找是誰。'], s: [
      ['The mayor whom the shop owners had attacked in the papers was cheered by the cyclists.', '店主在報紙上罵過的市長，得到騎單車的人歡呼。', ['cheer', '為…歡呼'], [['crown', 'the mayor', '市長'], ['cook', 'the shop owners', '店主'], ['cyc', 'the cyclists', '騎單車的人']], [2, 0], '主幹是 The mayor was cheered by the cyclists.'],
      ['The tourists, who had lost their guide, were followed all day by a dog.', '遊客和導遊走散了，被一隻狗跟了一整天。', ['follow', '跟着'], [['man', 'the tourists', '遊客'], ['staff', 'their guide', '導遊'], ['dog', 'a dog', '一隻狗']], [2, 0], 'were followed by a dog：跟在後面的是狗。'],
      ['The builder said that the engineer, not he, had misled the council.', '建築商說，誤導議會的是工程師，不是他。', ['mislead', '誤導'], [['hat', 'the builder', '建築商'], ['suit', 'the engineer', '工程師'], ['hallx', 'the council', '議會']], [1, 2], 'the engineer, not he：做的是工程師。這是建築商的說法。'],
      ['A letter from the old lady, not from her son, made the architect change his mind.', '令建築師改變主意的，是老太太的信，不是她兒子的信。', ['persuade', '說服'], [['gran', 'the old lady', '老太太'], ['suit', 'the architect', '建築師'], ['man', 'her son', '她兒子']], [0, 1], 'made … change his mind：是老太太說服了建築師。'],
      ['The cat the bus driver feeds bit the inspector.', '巴士司機餵的那隻貓，咬了督察。', ['bite', '咬'], [['staff', 'the bus driver', '巴士司機'], ['cat', 'the cat', '貓'], ['suit', 'the inspector', '督察']], [1, 2], 'the bus driver feeds 是介紹貓。主幹：The cat bit the inspector.'],
      ['Not until the student sued the company did the city thank her.', '直到那個學生告了公司，市政府才多謝她。', ['sue', '控告'], [['suit', 'the company', '公司'], ['girl', 'the student', '學生'], ['hallx', 'the city', '市政府']], [1, 0], '前半句次序沒有變：the student sued the company。'] ] },
    ik: { t: '通告省去的字', tip: ['說過的字，不會再說一次', '兩件事對比的時候，第二件只會說不同的部分。相同的動作，要自己補回去。'], s: [
      ['The north side {has a park}; the south side does not [have a park].', '北面有公園，南面沒有。', ['have a side', 'like it', 'have a park'], 2, 'does not 後面省了 have a park。'],
      ['Buses may {turn left}, but cars may not [turn left].', '巴士可以轉左，但其他車不可以。', ['turn left', 'be buses', 'stop'], 0, 'may not 後面省了 turn left。'],
      ['The library {will move} in May, and the clinic [will move] in June.', '圖書館五月搬，診所六月搬。', ['is new', 'will move', 'will close'], 1, '逗號後面省了 will move：clinic in June 中間少了動作。'],
      ['Fewer {people} live here now than [people] did in 1960.', '現在住在這裏的人，比 1960 年少。', ['houses', 'years', 'people'], 2, 'than 後面省了 people；did 代替 lived。'],
      ['We asked for {more trees}, and we got them [more trees].', '我們要求多種樹，結果真的有了。', ['more trees', 'questions', 'the city'], 0, 'them 代替 more trees。'],
      ['They promised to {finish by spring}, but I doubt they will [finish by spring].', '他們答應春天前完工，但我很懷疑。', ['promise', 'finish by spring', 'doubt it'], 1, 'they will 後面省了 finish by spring。'] ] }
  });

  /* ═════ 第 83 站 音樂 ═════ */
  S(83, {
    st: { n: '音樂', can: '看得懂唱片介紹、樂評和音樂會故事：聲音是怎樣的、誰在唱、那一晚發生了什麼事', st: [87], art: 's83',
      more: ['讀完指示，腦裏先有一幅畫', '誰做、做在誰身上？不要只看次序', '英文會省去說過的字，自己補回'] },
    tr: { n: '聽得見的形容詞', idea: '聲音看不見，英文就借其他感覺來說：絲絨是滑的，碎石是粗的。先想那樣東西摸起來怎樣，再看聽的人有什麼反應。',
      ex: ['His *gravelly* voice sounded like a truck on stones.', 'gravel 是碎石：粗粗沙沙的聲音。', 'like a truck on stones'],
      l: [
        { n: '聲音的觸感', s: [
          ['Her *velvet* voice sent the baby to sleep.', '她柔滑的聲音，把嬰兒哄睡了。', ['柔滑的', '刺耳的', '沙啞的'], 'sent the baby to sleep', 'velvet 是絲絨：又軟又滑。'],
          ['A *piercing* whistle made us cover our ears.', '一聲刺耳的哨子聲，令我們掩住耳朵。', ['刺耳的', '很低的', '好聽的'], 'cover our ears', 'pierce 是刺穿：好像刺進耳朵裏。'],
          ['From under the pillow came a *muffled* ring.', '枕頭下傳來一下悶悶的鈴聲。', ['被悶住的', '很清楚的', '很昂貴的'], 'From under the pillow', '電話被枕頭壓住，聲音會怎樣？'],
          ['Each *crisp* note fell like a drop of ice.', '每個清脆的音，都像一滴冰落下。', ['清脆的', '混濁的', '過鹹的'], 'like a drop of ice', 'crisp 也用來說薯片：一咬就碎，乾淨利落。'],
          ['The *mellow* sound of the cello made everyone relax.', '大提琴圓潤的聲音，令每個人都放鬆下來。', ['圓潤柔和的', '急速吵鬧的', '走了音的'], 'made everyone relax', '熟透的水果、陳年的酒也叫 mellow：不刺激。'],
          ['He gave a *hollow* laugh; he was not really amused.', '他乾笑了一聲，其實不覺得好笑。', ['空洞的', '開懷的', '小孩的'], 'not really amused', 'hollow 是中間空的：笑聲裏沒有感情。']] },
        { n: '聽完的感覺', s: [
          ['It was an *upbeat* song, and even my father danced.', '那是首輕快的歌，連爸爸也跳起舞來。', ['輕快的', '悲傷的', '很長的'], 'even my father danced', 'up（向上）＋ beat（拍子）：令人精神起來。'],
          ['It is a *haunting* tune. I could not forget it for days.', '那段旋律縈繞不散，我幾天都忘不了。', ['縈繞不散的', '很吵的', '便宜的'], 'could not forget it', 'haunt 是鬼魂不肯走：旋律留在腦裏。'],
          ['The *soothing* music took my headache away.', '舒緩的音樂帶走了我的頭痛。', ['令人舒服的', '令人害怕的', '令人肚餓的'], 'took my headache away', '頭痛也好了：這種音樂令人平靜。'],
          ['They played a *rousing* march, and the crowd stood up.', '他們奏起激昂的進行曲，觀眾都站了起來。', ['激昂的', '催眠的', '很短的'], 'the crowd stood up', 'rouse 是喚醒：令人起來。'],
          ['The song is *monotonous*: the same two notes for an hour.', '那首歌很單調，一小時都是那兩個音。', ['單調的', '感人的', '新鮮的'], 'the same two notes for an hour', 'mono（一個）＋ tone（音）。'],
          ['He sang *off-key*, and the dog left the room.', '他唱走了音，連狗也離開了房間。', ['走音', '很準', '忘了鎖門'], 'the dog left the room', 'off（離開）＋ key（調）：離開了調。']] }] },
    tx: [
      { k: 'disc', t: '洗碗時聽的唱片', from: 'THE LATE DISHES', head: 'Songs for Washing Up', heads: ['Hot Water', 'Whose Turn Is It?', 'The Pan (Slow Version)', 'Dry'], len: ['2:41', '3:05', '9:58', '0:32'], b: `
S Four songs about one kitchen,|- made|M for people with wet hands.=四首關於一個廚房的歌，寫給雙手濕透的人。

S A warm, *upbeat* start.|S You|V can hear|O real plates.=溫暖輕快的開始。你會聽到真的碟子聲。

S Two voices|V *argue*|M in perfect time.=兩把聲音在吵架，拍子卻完全一致。
S The *chorus*|V is|C one word:|C "Yours."=副歌只有一個字：「你。」

S Nearly ten minutes long,|M like the job itself.=差不多十分鐘，就像這份工作一樣長。
S Halfway through,|S you|V can hear|O somebody|V giving up.=到了一半，你會聽到有人放棄。

S No words.|S Just|O a towel, a cupboard door and a cat asking for dinner.=沒有歌詞。只有毛巾聲、櫃門聲，和一隻討吃的貓。
S It|V reminds|O me|M of my mother.=它令我想起媽媽。`,
        w: [['upbeat', 13, ['輕快的', '悲傷的', '很貴的'], 'warm', '和 warm 放在一起，是正面的字。up 是向上。'], ['argue', 41, ['吵架', '睡着', '結婚'], 'Two voices|"Yours."', '歌名是「輪到誰？」，兩個人都說是對方。'], ['chorus', 5, ['副歌', '廚房', '結他'], 'is one word', '一首歌裏重複唱的那一段。']],
        q: [['第二首歌的人在吵什麼？', '誰去洗碗', '誰唱得好', '誰煮飯', 3], ['第三首為什麼那麼長？', '那個鍋也要洗很久', '歌手忘了歌詞', '有很多樂器', 4], ['最後一首有什麼特別？', '沒有歌詞', '沒有聲音', '由貓來唱', 6]] },
      { k: 'talk', t: '樓上的小提琴', av: 'man', pic: 'violinx stairs', vo: 'mf', b: `
A>S I|V heard|O you|V playing|M last night.=昨晚我聽到你在拉琴。
B>- Oh no.|S I|V am|C so sorry.|S I|V *practise*|M with a towel over it.=糟了，真對不起。我練習時用毛巾蓋住它。
A>S It|V sounded|M like a cat in a washing machine.=聽起來像一隻貓在洗衣機裏。
B>S That|V was|C the slow part.=那是慢板。
A>S My wife|V says|N it is getting better.=我太太說，愈來愈好了。
B>- Really?=真的嗎？
A>S She|V can *recognise*|O the song|M now.|S It|V is|C "Happy Birthday".=她現在認得出是什麼歌，是《生日快樂》。
B>S It|V is|C Bach.=是巴赫。
A>- Ah.|- Well,|M whatever it is,|V keep going.=噢。總之，不管是什麼，繼續拉吧。
A>S The man downstairs|V has *moved out*,|- and|S we|V never liked|O him.=樓下那個人搬走了，而我們一向不喜歡他。`,
        w: [['practise', 22, ['練習', '表演', '修理'], 'It is getting better', '同一段拉了又拉，愈來愈好。'], ['recognise', 45, ['認得出', '寫下來', '忘記'], 'the song now', '以前聽不出是什麼，現在知道了。'], ['moved out', 25, ['搬走', '走出來', '感動'], 'never liked him', 'out 是出去。鄰居不見了，他們很高興。']],
        q: [['男人說琴聲像什麼？', '洗衣機裏的貓', '生日歌', '巴赫', 2], ['他太太有沒有認對那首歌？', '沒有，其實是巴赫', '有，是生日快樂', '她沒有說', 7], ['他為什麼叫她繼續拉？', '討厭的鄰居搬走了', '她拉得很好', '他想學琴', 9]] },
      { k: 'news', t: '還有六百多年', head: 'The Concert With 600 Years to Go', pic: 'organx hourg', b: `
A In a small church in Halberstadt, Germany,|S an organ|V is playing|O one *chord*.=在德國哈爾伯施塔特一間小教堂，一部管風琴正奏着一個和弦。
S It|V has been playing|O it|M for a long time.=它已經奏了很久。
S The piece|V is called|C "As Slow as Possible".=這首作品叫《越慢越好》。
S Its composer, John Cage,|V did not say|N how slow.=作曲家 John Cage 沒有說要多慢。

S The town|V chose|O 639 years.=小鎮選了六百三十九年。
S The performance|V began|M in September 2001|- with|O a *rest*.=演出在 2001 年 9 月開始，第一個是休止符。
M For seventeen months|S there|V was|C nothing to hear.=足足十七個月，什麼也聽不到。
S Small bags of sand|V hold down|O the keys,|- so|S nobody|V has to sit|A there.=小沙包壓住琴鍵，所以不用有人坐在那裏。

M When the chord changes,|S hundreds of people|V *turn up*|N to hear it happen.=每次轉和弦，都有數以百計的人來聽。
M Then|S they|V go|A home,|- and|S the organ|V carries on.=之後他們回家，管風琴繼續奏。
S It|V is to finish|M in 2640.=它會在 2640 年奏完。
S Nobody who is listening today|V will know|N how it ends.=今天在聽的人，沒有一個會知道結局。`,
        w: [['chord', 3, ['和弦', '電線', '門鈴'], 'an organ is playing', '在琴上可以「奏」的東西：幾個音一起響。'], ['rest', 8, ['休止符', '其餘的人', '餐廳'], 'nothing to hear', 'rest 本來是休息。音樂休息的時候，沒有聲音。'], ['turn up', 25, ['到場', '調大聲', '翻開'], 'hundreds of people|Then they go home', '後面說他們回家，所以之前是來了。']],
        q: [['演出頭十七個月有什麼聲音？', '沒有聲音', '一個和弦', '掌聲', 6], ['為什麼不用有人坐着彈？', '沙包壓住琴鍵', '用電腦控制', '有機械人', 7], ['最後一句想說什麼？', '沒有人活得到結束那天', '結局是秘密', '音樂會取消了', 11]] },
      { k: 'qa', t: '替人翻琴譜的人', from: 'BACKSTAGE', head: 'The Man Nobody Claps For', who: 'Otto Brandt', av: 'man', pic: 'notesx hand', b: `
- Q:|S What|V do|S you|V do|M all evening?=問：整個晚上你做些什麼？
S I|V sit|A beside the pianist|- and|V turn|O the pages.|S I|V must be|C *invisible*.=我坐在鋼琴家旁邊翻琴譜。我一定不可以給人看見。

- Q:|- Is|S it|C hard?=問：難不難？
S I|V stand up,|M I turn, I sit.|S My sleeve|V must not touch|O a key.=站起來，翻，坐下。衣袖不可以碰到琴鍵。
M Once|S I|V turned|O two pages|M *by mistake*.=有一次，我不小心翻了兩頁。
S She|V played|O them|M from memory|- and|V smiled|A at me.=她憑記憶彈了那兩頁，還對我微笑。
S It|V was|C the coldest smile of my life.=那是我一生見過最冷的微笑。

- Q:|V Do|S you|V play|O the piano|M yourself?=問：你自己會彈鋼琴嗎？
S I|V used to.|S I|V was|C good|C but not good enough.=以前會。我彈得不錯，但還不夠好。
S Now|S I|V have|O the best seat|A in the house.=現在我坐在全場最好的位置。
S I|V hear|O her|V breathe|M before the first note.=第一個音之前，我聽得到她的呼吸。

- Q:|- And|M at the end?=問：那結束的時候呢？
S Everyone|V *rises*.|S I|V pick up|O the music|- and|V leave|M by the side door.=全場起立。我收好琴譜，由側門離開。`,
        w: [['invisible', 45, ['看不見的', '很高大的', '很吵的'], 'must be|leave by the side door', 'in（不）＋ visible（看得見）。'], ['by mistake', 7, ['不小心', '很快地', '用手'], 'turned two pages', '本來只應該翻一頁。'], ['rises', 41, ['站起來', '升職', '離開'], 'Everyone|at the end', '音樂會完了，觀眾會做什麼？']],
        q: [['他的工作是什麼？', '替鋼琴家翻琴譜', '修理鋼琴', '開門', 1], ['為什麼那個微笑很冷？', '他翻錯了頁', '天氣很冷', '他遲到了', 4], ['他喜歡這份工作的什麼？', '坐得最近，聽得最清楚', '人工很高', '有很多掌聲', 10]] },
      { k: 'feat', t: '過關：送錯的鋼琴', from: 'ONE NIGHT', head: 'The Wrong Piano', sub: 'It was too small, out of tune and half broken. Four million people own the recording.', by: 'Ines Vogel', pic: 'koln', pull: 'A better piano would have given us a different night.', b: `
M In January 1975,|S a teenager named Vera Brandes|V had *booked*|O the opera house in Cologne.=1975 年 1 月，一個叫 Vera Brandes 的少女，租了科隆歌劇院。
S Keith Jarrett|V was to play|O the piano|A there|M alone,|M with no written music.=Keith Jarrett 會在那裏獨奏，而且沒有樂譜。
S All 1,400 tickets|V were sold.=一千四百張門票全部賣清。
M At half past eleven at night,|M after the opera,|S he|V would begin.=晚上十一點半，歌劇完了之後，他就會開始。

- But|S the hall staff|V had put out|O the wrong piano.=但歌劇院的職員搬出了錯的鋼琴。
S It|V was|C a small one,|M used for practice.=那是部小鋼琴，平時用來練習。
S The high notes|V were|C thin,|S the low ones|V were|C weak,|- and|S the pedals|V did not work.=高音很單薄，低音很弱，踏板又壞了。
S Jarrett|V had not slept|- and|S his back|V hurt.=Jarrett 沒有睡過，背又痛。
S He|V *refused* to play.=他不肯彈。

S No other piano|V could be brought|A through the rain|M in time.=外面下大雨，來不及運來另一部鋼琴。
M For hours|S the tuners|V worked on|O the small one,|M while Brandes talked him round.=調音師花了幾小時修那部小鋼琴，Brandes 就在旁邊說服他。
M At last|S he|V agreed.=最後他答應了。

S He|V kept away|A from the bad notes|- and|V stayed|A in the middle.=他避開不好的音，只留在中間那一段。
S He|V repeated|O simple patterns|M with his left hand,|M again and again,|N to make the sound bigger.=他左手不停重複簡單的音型，令聲音更厚。
S You|V can hear|O him|V *groaning*|M as he fights it.=你可以聽到他和鋼琴搏鬥時的呻吟聲。
S The microphones|V were|C on.=當時有咪高峰在錄音。

S The record|V has sold|O about four million copies.=唱片賣了大約四百萬張。
S It|V is|C one of the best-selling piano albums|A ever.=它是史上最暢銷的鋼琴唱片之一。
S A better piano|V would have given|I us|O a different night.=如果那部鋼琴好一點，那一晚就不一樣了。`,
        w: [['booked', 35, ['預訂了', '寫了一本書', '關閉了'], 'the opera house|tickets were sold', '開音樂會之前，要先訂好場地。'], ['refused', 22, ['拒絕', '急着', '學會'], 'He|his back hurt', '後面說她要說服他，所以他起初不肯。'], ['groaning', 66, ['呻吟', '唱歌', '大笑'], 'as he fights it', '很辛苦、很用力時發出的聲音。']],
        q: [['Jarrett 起初為什麼不肯彈？', '鋼琴不好，他又很累', '沒有人買票', '他忘了樂譜', 6], ['他怎樣應付那部鋼琴？', '避開不好的音', '自己修好踏板', '換了另一部', 12], ['最後一句是說什麼？', '正因為鋼琴不好，才有那場演出', '應該換好鋼琴', '那晚應該取消', 18]] }
    ],
    wd: [
      { n: '樂器', w: ['violin|O|小提琴|She plays the violin at night.|她晚上拉小提琴。', 'cello|O|大提琴|The cello has a deep sound.|大提琴的聲音很低沉。', 'trumpet|O|小號|Someone is playing a trumpet.|有人在吹小號。', 'flute|O|長笛|The flute sounds like a bird.|長笛的聲音像小鳥。', 'drum|O|鼓|He hit the drum twice.|他敲了兩下鼓。', 'keyboard|O|鍵盤；電子琴|She bought a second-hand keyboard.|她買了一部二手電子琴。', 'harp|O|豎琴|The harp is taller than me.|豎琴比我還高。', 'instrument|O|樂器；儀器|What instrument do you play?|你玩什麼樂器？'] },
      { n: '一首歌裏面', w: ['rhythm|O|節奏|I like the rhythm of this song.|我喜歡這首歌的節奏。', 'melody|O|旋律|The melody is easy to remember.|這段旋律很容易記。', 'lyrics|O|歌詞|I forgot the lyrics.|我忘了歌詞。', 'chorus|O|副歌；合唱|Everyone sang the chorus.|大家一起唱副歌。', 'tune|O|曲調|What is that tune?|那是什麼曲調？', 'chord|O|和弦|He only knows three chords.|他只懂得三個和弦。', 'harmony|O|和聲；和諧|They sang in harmony.|他們唱和聲。', 'volume|O|音量；一冊|Turn the volume down.|把音量調低。'] },
      { n: '發出聲音', w: ['hum|V|哼唱|She likes to hum while she cooks.|她煮飯時喜歡哼歌。', 'strum|V|撥弦|He began to strum his guitar.|他開始撥弄結他。', 'clap|V|拍手|Do not clap yet.|先不要拍手。', 'chant|V|齊聲喊；吟唱|The fans began to chant his name.|球迷開始齊聲喊他的名字。', 'echo|V|發出回聲|Our steps echo in the hall.|我們的腳步聲在大堂迴響。', 'compose|V|作曲；組成|She can compose a song in an hour.|她一小時就可以作一首歌。', 'rehearse|V|排練|We rehearse every Friday.|我們逢星期五排練。', 'conduct|V|指揮；進行|He will conduct the orchestra.|他會指揮樂團。'] },
      { n: '台上台下', w: ['choir|S|合唱團|My aunt sings in a choir.|我阿姨在合唱團唱歌。', 'orchestra|S|管弦樂團|The orchestra has eighty people.|樂團有八十人。', 'composer|S|作曲家|The composer was only twelve.|那位作曲家只有十二歲。', 'soloist|S|獨奏者|The soloist came on last.|獨奏者最後出場。', 'pianist|S|鋼琴家|The pianist closed her eyes.|鋼琴家閉上眼睛。', 'concert|A|音樂會|We met at a concert.|我們在音樂會上認識。', 'microphone|O|咪高峰|Is this microphone on?|這個咪高峰開了嗎？', 'theme|O|主題|The theme of the party is the sea.|派對的主題是大海。'] }
    ],
    ac: { t: '在舞台上', tip: ['讀完，腦裏先有一幅畫', 'from the right 是由右邊數起；all the way 是去到盡頭；outer 是外面的。先看清楚由哪裏數起。'], s: [
      ['Stand to the left of the piano with your *back to the audience*.', '站在鋼琴左邊，背對觀眾。', ['stg:lf', 'stg:lb', 'stg:rb'], 1, 'back to the audience：觀眾只看到你的背。'],
      ['Press the *second key from the right* and hold it down.', '按住由右邊數起的第二個琴鍵。', ['keys:2', 'keys:7', 'keys:6'], 2, 'from the right：由右邊開始數。'],
      ['Turn the volume *all the way down*, then up *just a little*.', '把音量調到最低，再調高一點點。', ['vol:15', 'vol:0', 'vol:85'], 0, '先去到零，再加一點點。'],
      ['Leave the *front row* empty; everyone else sits *behind* it.', '留空第一行，其他人坐在後面。', ['rows:110', 'rows:011', 'rows:001'], 1, 'front row 是最近舞台的那一行。'],
      ['Play three *short* notes, then one *long* one.', '彈三個短音，再彈一個長音。', ['nts:lsss', 'nts:slll', 'nts:sssl'], 2, 'then 之後的 one 是一個音，而且是長的。'],
      ['Hold down only the two *outer* strings; leave the middle ones *alone*.', '只按住最外面的兩條弦，不要碰中間的。', ['strg:1001', 'strg:0110', 'strg:1100'], 0, 'outer 是外側；leave … alone 是不要碰。'] ] },
    wh: { t: '誰聽到誰？', tip: ['先找動作，再問：誰做的？', 'followed by、was heard by：做的人在 by 後面。only、no one but 後面的，才是真正做的人。'], s: [
      ['The drummer, followed by the pianist, walked past the singer.', '鼓手走過歌手身邊，鋼琴家跟在後面。', ['follow', '跟着'], [['punk', 'the drummer', '鼓手'], ['woman', 'the pianist', '鋼琴家'], ['boy', 'the singer', '歌手']], [1, 0], 'followed by the pianist：鋼琴家在後面跟着鼓手。'],
      ['Of all the people in the hall, only the cleaner heard the old man sing to his wife.', '全場只有清潔工人聽到老人對太太唱歌。', ['hear', '聽到'], [['staff', 'the cleaner', '清潔工人'], ['gramp', 'the old man', '老人'], ['gran', 'his wife', '他太太']], [0, 1], '聽到的是 the cleaner；唱的是老人。'],
      ['The singer whose dog bit the manager was fired by him.', '咬傷經理的狗，牠的主人是歌手，結果歌手被經理解僱。', ['fire', '解僱'], [['woman', 'the singer', '歌手'], ['dog', 'her dog', '她的狗'], ['suit', 'the manager', '經理']], [2, 0], 'him 是經理。The singer was fired by him.'],
      ['The boy sang so badly that his own mother begged the teacher to stop him.', '男孩唱得太差，連媽媽都求老師叫他停。', ['beg', '哀求'], [['boy', 'the boy', '男孩'], ['woman', 'his mother', '他媽媽'], ['prof', 'the teacher', '老師']], [1, 2], 'begged the teacher：媽媽求老師。'],
      ['Ella was given her first guitar by the uncle her parents never spoke of.', 'Ella 的第一把結他，是父母從來不提的那個叔叔送的。', ['give a guitar to', '送結他給'], [['girl', 'Ella', 'Ella'], ['man', 'the uncle', '叔叔'], ['woman', 'her parents', '她父母']], [1, 0], 'was given … by the uncle：送的是叔叔。'],
      ['What the critic hated, the children loved, and it was they who made the clown a star.', '樂評人討厭的，小孩卻很愛；令小丑成名的，正是他們。', ['make … a star', '捧紅'], [['suit', 'the critic', '樂評人'], ['kid', 'the children', '小孩'], ['clownx', 'the clown', '小丑']], [1, 2], 'they 是 the children：捧紅小丑的是小孩。'] ] },
    ik: { t: '歌裏沒有唱出來的字', tip: ['說過的字，不會再說一次', 'to 後面停了，是省了整個動作；used to be 後面停了，是省了形容詞或名詞。'], s: [
      ['She can {play by ear}, but her twin cannot [play by ear].', '她聽一次就會彈，但她的孿生妹妹不會。', ['play by ear', 'be a twin', 'hear her'], 0, 'cannot 後面省了 play by ear。'],
      ['I meant to {record it}, but I forgot to [record it].', '我本來想錄下來，但忘記了。', ['meet it', 'forget it', 'record it'], 2, 'forgot to 後面省了 record it。'],
      ['The first {song} was slow; the last two [songs] were very fast.', '第一首很慢，最後兩首很快。', ['bands', 'songs', 'days'], 1, '兩個什麼？前面說的 song，要加 s。'],
      ['Is he still {famous}? No, but he used to be [famous].', '他還出名嗎？不，不過以前是。', ['famous', 'here', 'used'], 0, 'used to be 後面省了 famous。'],
      ['Please {clap} at the end, not [clap] between the parts.', '請在完結時才拍手，不要在中間拍。', ['sing', 'end', 'clap'], 2, 'not 後面省了 clap。'],
      ['Nobody asked him to {sing}, and nobody could stop him [singing].', '沒有人叫他唱，也沒有人能夠令他停。', ['asking', 'singing', 'nobody'], 1, 'stop him 後面省了 singing。'] ] }
  });

  /* ═════ 第 84 站 神話 ═════ */
  S(84, {
    st: { n: '神話', can: '看得懂神話、傳說和星空的故事；也知道很多日常的英文字，原來藏着神的名字', st: [88], art: 's84',
      more: ['讀完指示，腦裏先有一幅畫', '誰做、做在誰身上？不要只看次序', '英文會省去說過的字，自己補回'] },
    tr: { n: '字裏有神', idea: '很多英文字由神的名字變來。句子會先說那個神做什麼，你就知道那個字為什麼是這個意思。以後再見到，就會想起他。',
      ex: ['*Volcano* comes from Vulcan, the Roman god of fire.', 'Vulcan 是火神：會噴火的山，就是火山。', 'god of fire'],
      l: [
        { n: '每天都見到的神', s: [
          ['Ceres looked after the corn. We eat *cereal* in the morning.', 'Ceres 掌管農作物，我們早上吃的穀物片由她得名。', ['穀物片', '牛肉', '咖啡'], 'looked after the corn', 'Ceres → cereal：用穀物做的早餐。'],
          ['Pan\'s shout filled people with fear. *Panic* spread through the village.', '牧神 Pan 一叫，人人害怕。恐慌傳遍了村子。', ['恐慌', '歡樂', '麪包香'], 'filled people with fear', 'Pan → panic：忽然而來的害怕。'],
          ['Janus has two faces: one sees the old year, one the new. So comes *January*.', 'Janus 有兩張臉，一張看舊年，一張看新年，一月就是這樣來的。', ['一月', '七月', '生日'], 'one sees the old year, one the new', '看着舊年和新年的，是一年的哪個月？'],
          ['The Muses gave people songs, and from them we get *music*.', 'Muses 把歌帶給人類，music 這個字由她們而來。', ['音樂', '博物', '數學'], 'gave people songs', 'Muses → music。museum（博物館）也是。'],
          ['Thor makes the thunder. His day comes before Friday: *Thursday*.', 'Thor 掌管雷聲，他的日子在星期五之前：星期四。', ['星期四', '打雷天', '生日'], 'before Friday', 'Thor\'s day → Thursday。'],
          ['Vulcan worked with fire, and a *volcano* is a mountain that burns.', 'Vulcan 和火一起工作，volcano 就是會燃燒的山。', ['火山', '雪山', '工廠'], 'a mountain that burns', 'Vulcan → volcano。']] },
        { n: '故事變成的說法', s: [
          ['He is a strong man, but chocolate is his *Achilles heel*.', '他很強壯，但朱古力是他的死穴。', ['唯一的弱點', '最愛的鞋', '腳痛'], 'He is a strong man, but', 'Achilles 全身都不會受傷，只有腳跟例外。'],
          ['Everything he touches makes money. He has the *Midas touch*.', '他碰什麼都賺錢，真有點石成金的本領。', ['賺錢的本領', '很冷的手', '一隻手套'], 'Everything he touches makes money', 'Midas 王碰到的東西都會變成金。'],
          ['Asking about her ex opened *Pandora\'s box*; they argued all night.', '問起她的舊情人，引出一大堆麻煩，他們吵了一晚。', ['引出一堆麻煩', '收到禮物', '打開行李'], 'they argued all night', 'Pandora 打開容器，所有災禍都飛了出來。'],
          ['It took a *herculean* effort: ten men and three days.', '那要花極大力氣：十個人，三天時間。', ['極費力的', '輕鬆的', '偷偷的'], 'ten men and three days', 'Hercules 是大力士，完成了十二件苦差。'],
          ['The *titanic* wave was taller than the church.', '那個巨大的浪，比教堂還高。', ['巨大的', '很暖的', '透明的'], 'taller than the church', 'Titans 是一族巨大的神。那艘大船也用這個名。'],
          ['His journey home became an *odyssey* of ten years.', '他回家的路，變成了十年的漂泊。', ['漫長的旅程', '一場比賽', '一封信'], 'journey home|of ten years', 'Odysseus 打完仗，花了十年才回到家。']] }] },
    tx: [
      { k: 'star', t: '銀河的名字', from: 'NIGHT SKY GUIDE', head: 'One Sky, Many Stories', heads: ['The Milky Way', 'The Silver River', 'The Path of the Birds', 'Winter Street'], who: ['Greece', 'China', 'Finland', 'Sweden'], b: `
V Look up|M on a night with no moon.|S A pale *band*|V crosses|O the sky.=在沒有月亮的晚上抬頭看，一條淡淡的光帶橫過天空。
S Everyone|V sees|O the same light.|S Nobody|V sees|O the same thing.=人人看見同一片光，但沒有人看見同一樣東西。

S A goddess|V pushed|O a baby|A away|A from her breast.|S Her milk|V *spilled*|A across the dark.=女神把嬰兒推開，乳汁灑在黑夜裏。

S Two lovers|V live|A on *opposite* banks.|S They|V may meet|M one night a year.=一對戀人住在兩岸，一年只可以見面一晚。

S Birds|V fly|A south|A along it|M before the snow.=下雪之前，鳥兒沿着它飛向南方。

S It|V is|C brightest|M in winter,|M when people most need a road home.=它在冬天最亮，那正是人們最需要一條回家路的時候。`,
        w: [['band', 8, ['帶狀的東西', '樂隊', '銀行'], 'pale|crosses the sky', '橫過天空、淡淡的一條：不是樂隊。'], ['spilled', 72, ['灑出來', '喝光了', '變酸了'], 'Her milk|across the dark', '奶忽然離開了嬰兒，散開一大片。'], ['opposite', 5, ['對面的', '相同的', '乾燥的'], 'Two lovers|may meet one night a year', '不能見面：一個在這邊，一個在那邊。']],
        q: [['在中國的故事裏，它是什麼？', '一條河', '牛奶', '一條街', 3], ['芬蘭人為什麼這樣叫它？', '鳥沿着它飛', '鳥是白色的', '那裏很冷', 4], ['這篇文章想說什麼？', '同一片天空，人人看出不同的故事', '哪個國家最聰明', '怎樣拍星空', 1]] },
      { k: 'talk', t: '眾神客戶服務', av: 'f1', pic: 'light hphone', vo: 'fm', b: `
A>- Olympus help desk.|S How|V can|S I|V help?=奧林匹斯客戶服務，有什麼可以幫你？
B>S My thunder|V has stopped working.=我的雷壞了。
A>- Sorry to hear that, sir.|V Can|S I|V have|O your name?=先生，很抱歉。請問你叫什麼名字？
B>S I|V am|C ZEUS.=我是宙斯。
A>- And|S how|V do|S you|V *spell*|O that?=請問怎樣拼？
B>S I|V am|C the king of the gods!=我是眾神之王！
A>S I|V understand.|V Have|S you|V tried|N turning it off and on again?=明白。你有沒有試過關掉再開？
B>S I|V will turn|O you|A into a *goat*.=我會把你變成一隻山羊。
A>S That|V is|C a different department.=那是另一個部門負責的。
B>- Oh.|S It|V is working|M now.|S It|V was not *plugged in*.=噢，現在好了，原來沒有插電。
A>S Is there|C anything else, sir?=先生，還有什麼可以幫你？
B>- No.|- Thank you.|- And|V do not tell|O my brother.=沒有了，謝謝。還有，不要告訴我弟弟。`,
        w: [['spell', 8, ['拼寫', '唸咒語', '聞到'], 'your name|how do you', '問完名字，再問每個字母。神會唸咒語，但客服只想知道怎樣寫。'], ['goat', 41, ['山羊', '船', '經理'], 'turn you into a', 'turn … into：變成。生氣的神喜歡把人變成動物。'], ['plugged in', 80, ['插了電', '賣掉', '洗乾淨'], 'It is working now', '電器不動，最常見的原因。']],
        q: [['宙斯為什麼打電話來？', '他的雷不響', '他忘了名字', '他想要一隻羊', 1], ['客服怕不怕他？', '不怕，照常做事', '怕得掛了線', '怕得哭了', 8], ['原來毛病是什麼？', '沒有插電', '雷太舊', '弟弟偷了', 9]] },
      { k: 'news', t: '潘朵拉沒有盒子', head: 'Pandora Never Had a Box', pic: 'jarx moon', b: `
S Everyone|V knows|O the story.=人人都知道這個故事。
S Zeus|V was|C angry with people for having fire.=宙斯因為人類有了火而生氣。
S He|V gave|I Pandora|O something|- and|V told|O her|N never to open it.=他給了 Pandora 一樣東西，叫她永遠不要打開。
S She|V was *bound* to|M sooner or later.=她遲早會打開的。
S Illness, hunger and grief|V flew out|A into the world.=疾病、飢餓和悲傷都飛到世上。

- But|S the old Greek poem|V says|O nothing|M about a box.=不過，古希臘的詩沒有提過盒子。
S Pandora|V had|O a jar:|O the huge kind|D used for wine and oil,|C as tall as a person.=Pandora 有的是一個大甕，用來裝酒和油的那種，和人一樣高。
S The mistake|V came|M two thousand years later.=錯誤在二千年後才出現。
S A *scholar* named Erasmus|V told|O the story|M in Latin|- and|V wrote|O the word for a small box.=一個叫 Erasmus 的學者用拉丁文講這個故事，寫了「小盒」那個字。
S Painters|V *followed* him,|- and|S the jar|V was forgotten.=畫家跟着他畫，大甕就被人忘記了。

S One thing|V did not fly out.|S At the bottom,|M under the lid,|S hope|V stayed|A behind.=有一樣東西沒有飛走。在最底下，蓋子下面，「希望」留了下來。
S Whether that is good news,|S the poem|V does not say.=這算不算好消息，詩裏沒有說。`,
        w: [['bound', 7, ['一定會', '綁住了', '跳起來'], 'sooner or later', 'be bound to：遲早都會發生。'], ['scholar', 1, ['學者', '學校', '船長'], 'in Latin|wrote', '懂得拉丁文、會寫書的人。school 也是同一個來源。'], ['followed', 22, ['跟着他做', '追着他跑', '罵他'], 'Painters|the jar was forgotten', '他寫盒子，畫家也畫盒子。']],
        q: [['Pandora 打開的其實是什麼？', '大甕', '小盒', '一封信', 6], ['「盒子」是怎樣來的？', '有人翻譯時寫錯', '畫家喜歡盒子', '希臘人改了故事', 8], ['什麼留在裏面？', '希望', '疾病', '火', 10]] },
      { k: 'tale', t: '天河兩岸', from: 'An old Chinese story, told again', head: 'The Weaver and the Cowherd', pic: 'moon cat', b: `
S The Weaver|V made|O the clouds.|S She|V was|C a granddaughter of heaven,|- and|S her *cloth*|V never ended.=織女負責織雲。她是天帝的孫女，織的布永遠織不完。
M One day|S she|V came down|A to earth|- and|V met|O a young man|D with one old ox.=有一天，她來到人間，遇見一個只有一頭老牛的年輕人。
S They|V married,|- had|O two children,|- and|V were|C happy.=他們結了婚，生了兩個孩子，過得很快樂。
S Nobody|V was weaving|O the clouds.=沒有人織雲了。

S The Queen of Heaven|V *was furious*.|S She|V pulled|O a pin|A from her hair|- and|V drew|O a line|A across the sky.=天后大怒，拔下頭上的髮簪，在天空劃了一條線。
S The line|V became|O a river of stars,|- with|S the husband|A on one side|- and|S the wife|A on the other.=那條線變成星河，丈夫在一邊，妻子在另一邊。

S He|V put|O the children|A in two baskets|- and|V walked|A up and down the bank,|M calling her name.=他把孩子放在兩個籮裏，沿着河岸走來走去，叫她的名字。
S The birds|V could not *bear*|O the sound.=鳥兒受不了那聲音。
M So once a year,|M on the seventh night of the seventh month,|S they|V fly up|- and|V make|O a bridge|M with their wings.=於是每年一次，七月初七的晚上，牠們飛上天，用翅膀搭成一條橋。

M If it rains that night,|S old people|V say,|N it is not rain.=如果那晚下雨，老人家會說：那不是雨。`,
        w: [['cloth', 5, ['布', '衣櫃', '時鐘'], 'The Weaver|never ended', 'weave 是織。織出來的是什麼？'], ['was furious', 10, ['非常生氣', '很快樂', '很害怕'], 'pulled a pin from her hair', '沒有人織雲，她又把他們分開：很生氣。'], ['bear', 8, ['忍受', '熊', '模仿'], 'could not|the sound', '和 could not 一起用：聽得太難過，受不了。']],
        q: [['天后為什麼生氣？', '沒有人織雲', '丟了髮簪', '牛走失了', 3], ['鳥兒做了什麼？', '用翅膀搭橋', '把孩子帶走', '替她織布', 8], ['「it is not rain」是說什麼？', '是他們的眼淚', '是河水', '是鳥的羽毛', 9]] },
      { k: 'feat', t: '過關：不要回頭', from: 'OLD STORIES, NEW EYES', head: 'Do Not Look Back', sub: 'He won her back from the dead. He had only one thing to do.', by: 'Thea Marsh', pic: 'orph', pull: 'She said only one word: goodbye.', b: `
M When Orpheus played,|S trees|V *leaned* closer|- and|S rivers|V stopped|N to listen.=Orpheus 彈琴的時候，樹會靠過來，河水會停下來聽。
S He|V loved|O Eurydice.=他愛上了 Eurydice。
M On their wedding day|S she|V stepped on|O a snake,|- and|M by evening|S she|V was|C dead.=結婚那天，她踩到一條蛇，到了晚上就死了。

S He|V would not accept|O it.=他不肯接受。
S He|V walked|A down into the *underworld*,|A where no living person goes,|- and|V sang.=他走到活人不會去的地府，唱起歌來。
S The dead|V wept.|S Even the king of that place|V could not speak.=死去的人都哭了，連那裏的王也說不出話。
S "Take her,"|S he|V said|M at last,|M "on one condition.=「帶她走吧，」他最後說，「但有一個條件。
S She|V will walk|A behind you.|V Do not look back|M until you both stand in the sun."=她會走在你後面。你們兩個都站在陽光下之前，不可以回頭。」

S They|V climbed|M in the dark.|S He|V heard|O nothing:|O no step, no breath.=他們在黑暗中向上走。他什麼也聽不到：沒有腳步聲，也沒有呼吸聲。
- Was|S she|A there?|- Had|S the king|V *tricked*|O him?=她在嗎？那個王是不是騙他？
S He|V saw|O light ahead.|S He|V stepped out|A into the sun,|- and|V turned|N to share it.=他看見前面有光。他踏出去，走進陽光，然後轉身，想和她一起分享。
S He|V was|C outside.|S She|V was not.=他已經在外面，她還沒有。
S She|V said|O only one word:|O goodbye.=她只說了一個詞：再見。

S People|V have asked|M for three thousand years|N why he turned.=三千年來，人們一直問他為什麼回頭。
- Was|S it|C love,|- or|C doubt?|S Perhaps|S they|V are|C the same mistake.=是因為愛，還是因為懷疑？也許兩者是同一個錯。`,
        w: [['leaned', 72, ['傾側靠近', '學會了', '倒下死去'], 'closer|to listen', '想聽清楚一點，身體會怎樣？'], ['underworld', 24, ['地府', '內衣', '海底'], 'where no living person goes', 'under（下面）＋ world（世界）：死人的地方。'], ['tricked', 10, ['騙了', '救了', '等了'], 'Was she there?', '聽不到她的聲音，他開始懷疑。']],
        q: [['地府的王定了什麼條件？', '兩人都出去之前不可以回頭', '不可以唱歌', '要留下他的琴', 7], ['他為什麼還是失敗了？', '他出去了，但她還未', '蛇又來了', '他迷了路', 11], ['作者認為他為什麼回頭？', '愛和懷疑分不開', '他很粗心', '王推了他', 14]] }
    ],
    wd: [
      { n: '故事裏的角色', w: ['goddess|S|女神|The goddess turned him into a tree.|女神把他變成一棵樹。', 'monster|S|怪物|There is no monster under the bed.|牀下面沒有怪物。', 'demon|S|惡魔|The demon guards the gate.|惡魔守着大門。', 'warrior|S|戰士|The warrior put down his sword.|戰士放下他的劍。', 'prophet|S|先知|Nobody listened to the prophet.|沒有人聽先知的話。', 'serpent|S|大蛇|A serpent slept round the tree.|一條大蛇圍着樹睡覺。', 'mortal|S|凡人|No mortal has ever seen it.|從來沒有凡人見過它。', 'hunter|S|獵人|The hunter became a group of stars.|獵人變成了一組星。'] },
      { n: '神和人做的事', w: ['obey|V|服從|Dogs obey him at once.|狗立刻聽他的話。', 'punish|V|懲罰|Do not punish the child for that.|不要因為那件事懲罰孩子。', 'forbid|V|禁止|The rules forbid photographs.|規則禁止拍照。', 'tempt|V|引誘|You cannot tempt me with cake.|你不能用蛋糕引誘我。', 'summon|V|召喚|The king will summon his sons.|國王會召見他的兒子。', 'transform|V|徹底改變|A little paint can transform a room.|一點油漆就可以令房間完全不同。', 'conquer|V|征服|She wants to conquer her fear.|她想戰勝自己的恐懼。', 'betray|V|出賣|I would never betray a friend.|我永遠不會出賣朋友。'] },
      { n: '看不見的力量', w: ['soul|O|靈魂|Music is good for the soul.|音樂對心靈有益。', 'destiny|O|命運|He believed it was his destiny.|他相信那是他的命運。', 'greed|O|貪心|Greed cost him everything.|貪心令他失去一切。', 'pride|O|自豪；驕傲|She looked at him with pride.|她自豪地看着他。', 'glory|O|光榮|They fought for glory.|他們為榮耀而戰。', 'mercy|O|憐憫；寬恕|The prisoner asked for mercy.|囚犯請求寬恕。', 'wisdom|O|智慧|Wisdom comes with age.|智慧隨年齡而來。', 'evil|O|邪惡|Money is not the root of all evil.|金錢不是萬惡之源。'] },
      { n: '天上和地下', w: ['heaven|A|天堂；天上|It feels like heaven in here.|這裏舒服得像天堂。', 'hell|A|地獄|The traffic was hell.|交通像地獄一樣。', 'underworld|A|地府；黑社會|He went down to the underworld.|他走到地府去。', 'maze|A|迷宮|We got lost in the maze.|我們在迷宮裏迷路了。', 'kingdom|A|王國|The kingdom had no king.|那個王國沒有國王。', 'paradise|A|樂園|For cats, this house is paradise.|對貓來說，這屋是樂園。', 'constellation|O|星座|Can you see that constellation?|你看見那個星座嗎？', 'comet|O|彗星|The comet returns every 76 years.|這顆彗星每 76 年回來一次。'] }
    ],
    ac: { t: '夜空和神殿', tip: ['讀完，腦裏先有一幅畫', 'every other 是隔一個；all but 是「除了…之外全部」，也可以是「幾乎全部」。這些小字會改變整幅畫。'], s: [
      ['Draw a line from the *brightest* star to the two *below* it.', '由最亮的星畫線到下面兩顆。', ['strs:t', 'strs:v', 'strs:s'], 1, '由一顆分開兩條線，畫到它下面的兩顆。'],
      ['Light *every other* candle, starting with the *first*.', '由第一支開始，隔一支點一支。', ['cndl:10101', 'cndl:11111', 'cndl:01010'], 0, 'every other 不是「其他全部」，是隔一個。'],
      ['Lay the sword *across* the shield, with the point to the *right*.', '把劍橫放在盾上，劍尖向右。', ['arms:u', 'arms:l', 'arms:r'], 2, 'across 是橫過；point 是尖的一端。'],
      ['The moon should sit *just above* the temple, *half hidden* by a cloud.', '月亮應該剛好在神殿上方，被雲遮住一半。', ['moonx:lc', 'moonx:mh', 'moonx:mc'], 2, 'just above：緊貼在上面；half hidden：遮住一半。'],
      ['Open the *smaller* jar and leave the lid *on* the larger one.', '打開小的那個甕，大的那個不要動蓋子。', ['jars:s', 'jars:l', 'jars:b'], 0, '小的開；大的蓋子還在上面。'],
      ['Pour out *all but a drop* of the wine.', '把酒倒掉，只剩一滴。', ['cupx:f', 'cupx:d', 'cupx:0'], 1, 'all but a drop：全部，除了一滴。'] ] },
    wh: { t: '誰騙了誰？', tip: ['先找動作，再問：誰做的？', '神話句子又長又多人。先劃走 who、that、whose 介紹人物的那截，剩下的主幹會很短。'], s: [
      ['The monster that every soldier feared was killed by a girl with a mirror.', '每個士兵都害怕的怪物，被一個拿着鏡子的女孩殺死了。', ['kill', '殺死'], [['monsx', 'the monster', '怪物'], ['sold', 'every soldier', '士兵'], ['girl', 'a girl', '一個女孩']], [2, 0], '主幹：The monster was killed by a girl.'],
      ['The god was tricked by the very man the king had asked him to punish.', '國王叫神去懲罰的那個人，反過來騙了神。', ['trick', '騙'], [['godx', 'the god', '神'], ['crown', 'the king', '國王'], ['man', 'the man', '那個人']], [2, 0], 'was tricked by the very man：騙人的是那個人。'],
      ['The queen begged the witch to wake the sleeping prince.', '王后求女巫弄醒沉睡的王子。', ['wake', '弄醒'], [['queen', 'the queen', '王后'], ['witchx', 'the witch', '女巫'], ['boy', 'the prince', '王子']], [1, 2], 'begged the witch to wake：動手弄醒的是女巫。'],
      ['It is the sun, not the wolf, that the moon chases in this story.', '在這個故事裏，月亮追的是太陽，不是狼。', ['chase', '追'], [['sunx', 'the sun', '太陽'], ['wolfx', 'the wolf', '狼'], ['moonf', 'the moon', '月亮']], [2, 0], 'that 後面的 the moon 才是追的那個。'],
      ['The king offered his daughter\'s hand to the stranger who had saved him.', '陌生人救了國王，國王把女兒許配給他。', ['save', '救'], [['crown', 'the king', '國王'], ['girl', 'his daughter', '他女兒'], ['man', 'the stranger', '陌生人']], [2, 0], 'who had saved him：陌生人救了國王。'],
      ['The bird whose feathers the boy had stolen forgave him, but not his father.', '男孩偷了鳥的羽毛，鳥原諒了他，但沒有原諒他爸爸。', ['forgive', '原諒'], [['birdx', 'the bird', '鳥'], ['boy', 'the boy', '男孩'], ['man', 'his father', '他爸爸']], [0, 1], '主幹：The bird forgave him。him 是男孩。'] ] },
    ik: { t: '神沒有說出口的字', tip: ['說過的字，不會再說一次', '故事最緊張的地方，句子最短：He did. He could not. 停一停，把省去的字補回來。'], s: [
      ['He was told not to {look back}, but he did [look back].', '有人叫他不要回頭，但他回頭了。', ['tell him', 'look back', 'go down'], 1, 'did 代替 looked back。'],
      ['The gods {live for ever}, but we do not [live for ever].', '神永遠活着，但我們不會。', ['live for ever', 'know gods', 'love them'], 0, 'do not 後面省了 live for ever。'],
      ['She asked where {he was going}, but he would not say where [he was going].', '她問他去哪裏，但他不肯說。', ['she asked', 'he would say', 'he was going'], 2, 'where 後面省了整句：he was going。'],
      ['Three {wishes} were given, and two [wishes] were wasted.', '給了三個願望，浪費了兩個。', ['gods', 'wishes', 'years'], 1, 'two 後面省了 wishes。'],
      ['If you are {afraid of the dark}, bring a lamp; if not [afraid], come as you are.', '怕黑就帶燈；不怕就直接來。', ['afraid', 'dark', 'a lamp'], 0, 'if not 是 if you are not afraid。'],
      ['No one has ever {opened it}, and no one ever will [open it].', '從來沒有人打開過，以後也不會有。', ['close it', 'be no one', 'open it'], 2, 'will 後面用動詞原形：open it。'] ] }
  });
})(window.ENG_ROUTE);
