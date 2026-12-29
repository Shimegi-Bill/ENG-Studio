/* ENG Studio 第十五程教材「冒險」：第 85–90 站、估字第 85–90 招、閱讀 30 篇、字庫 24 組、一字開花 6 課、找破綻 6 課、找回問題 6 課
   格式同 route.js 一樣（句型 89–94 喺 data.js）。人名、公司、地方都係虛構；真資料寫之前對過兩個來源（浴缸膠鴨、Endurance 號、紅蘿蔔戒指、瓦維洛夫種子庫、Mount Elbert 迷路人、田部井淳子、斑尾塍鷸 B6、Gimli Glider、兵馬俑、Lascaux、煙囱白鴿、間諜 Garbo）
   文件多咗六款：btl 瓶中信（no 日期地點）、seed 種子包（cells 幾時種幾深、heads 三段）、peak 行山路線卡（pts 高度點 [名, 公里, 米]、heads 每段）、
     cabin 機艙安全卡（heads 每格，圖喺 index.html）、digs 考古筆記（no 日期、key 圖上號碼）、dossi 絕密檔案（no 檔案號碼、heads 三段）
   一站一個 S(站號, {…})：st、tr、tx、wd 同之前一樣；
     bl 一字開花 { t, tip, s [[字, 中心意思, 圖示, [英文 *字*, 中文, 啱, 錯, 錯, 解釋], [第二句…]]×3] }（一個字兩句，共 6 題）
     fl 找破綻 { t, tip, s [[英文題目, [[英文, 中文]×4], 邊句有問題（由 0 起）, [改啱咗英文, 中文], 解釋]×6] }
     qs 找回問題 { t, tip, s [[答句 *重點*, 中文, [[問題, 中文]×3（第一個啱）], 解釋]×6] }
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序；改咗英文要補錄音 */
(R => {
  R.blooms = {}; R.flaws = {}; R.asks = {};
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.blooms[n] = m.bl; R.flaws[n] = m.fl; R.asks[n] = m.qs; };

  /* ═════ 第 85 站 海上 ═════ */
  S(85, {
    st: { n: '海上', can: '看得懂海上的故事：船在哪裏、天氣怎樣、出了什麼事；看到求救的消息，也知道要做什麼', st: [89], art: 's85',
      more: ['一個字很多意思？由中心想出去', '有一句和其他句對不上，找它出來', '看着答案，倒過來想他問了什麼'] },
    tr: { n: '字尾指方向', idea: '字尾 -ward 是「向着」，-bound 是「開往」，-ways 和 -wise 是「照這個方向」。拿走尾巴，前面那個字就是方向：homeward 是向家的方向，eastbound 是往東。',
      ex: ['After a year at sea, the ship turned *homeward*.', 'home 是家，-ward 是向着：船掉頭，向家的方向走。', 'After a year at sea'],
      l: [
        { n: '向着、開往', s: [
          ['She looked *upward* and saw a plane.', '她向上望，看見一架飛機。', ['向上', '向後', '慢慢地'], 'saw a plane', 'up 是上，-ward 是向着。飛機在天上：向上看。'],
          ['The *eastbound* train goes to the sea, not to the city.', '往東的火車去海邊，不是去市區。', ['往東的', '很舊的', '免費的'], 'goes to the sea', 'east 是東，-bound 是開往。'],
          ['Swim *shoreward*; the water is safer near the beach.', '向岸邊游，近沙灘的水比較安全。', ['向岸邊', '向深海', '在水底'], 'near the beach', 'shore 是岸，-ward 是向着。'],
          ['Take one step *backward*. You are too close to the edge.', '向後退一步，你太靠近邊緣了。', ['向後', '向上', '向前'], 'too close to the edge', 'back 是後面。太近邊緣，當然要向後退。'],
          ['*Outbound* flights leave from Gate 4; returning flights land at Gate 9.', '出發的航班在四號閘口，回程的在九號。', ['出發的', '取消了的', '最便宜的'], 'returning flights|leave', 'out 是外，-bound 是開往。和 returning 相反：離開這裏。'],
          ['The wind was blowing *seaward*, away from the land.', '風向着大海吹，離開陸地。', ['向大海', '向山上', '向窗戶'], 'away from the land', '離開陸地，向 sea（海）那邊去。']] },
        { n: '朝哪一邊放', s: [
          ['The sofa would not fit, so we turned it *sideways*.', '沙發放不進去，我們就把它打側。', ['打側', '洗乾淨', '賣掉'], 'would not fit', 'side 是側面，-ways 是照這個方向：側着放。'],
          ['Cut the carrot *lengthways*, from top to tail.', '把紅蘿蔔由頭到尾直着切。', ['直着切', '切成圓片', '切成小粒'], 'from top to tail', 'length 是長度：順着長的那一邊切。'],
          ['Turn the key *clockwise*, to the right.', '把鑰匙順時針、向右轉。', ['順時針', '大力地', '兩次'], 'to the right', 'clock 是時鐘，-wise 是照這個方向：跟着鐘針走。'],
          ['Your T-shirt is on *backwards*: the label is in front.', '你的 T 恤前後反轉了，標籤在前面。', ['前後反轉', '太小了', '很久了'], 'the label is in front', '標籤本來在後面，現在走到前面。'],
          ['Hot air rises *skyward*, and the balloon goes with it.', '熱空氣向天空升，氣球也跟着上去。', ['向天空', '向地底', '向水邊'], 'rises|balloon', 'sky 是天空，-ward 是向着。'],
          ['The boat was *southbound*, so the sun set on our right.', '船往南走，所以太陽在我們右邊下山。', ['往南的', '停着的', '沉沒了的'], 'the sun set on our right', '太陽在西邊下山。西在右手邊，即是面向南方。']] }] },
    tx: [
      { k: 'btl', t: '瓶中信', from: 'MESSAGE IN A BOTTLE', head: 'To whoever finds this', no: 'Off the ferry, 2 June', by: 'Nora, nine and three quarters', b: `
M If you are reading this,|S my bottle|V has reached|O *land*.=如果你讀到這封信，我的瓶子已經到了陸地。
S I|V threw|O it|A off a ferry|M on the second of June.=六月二日，我在一艘渡輪上把它拋下海。
S My brother|V said|N it would *sink*.|V Please prove|O him|C wrong.=哥哥說它會沉。請證明他錯了。

S I|V want to know|N where the sea goes.=我想知道，大海會流到哪裏。
V Please write back|- and|V tell|I me|N three things:=請回信，告訴我三件事：
N where you found it,|N what was next to it,|N and what you had for lunch.=你在哪裏找到它、旁邊有什麼，還有你午餐吃了什麼。

A Inside|S there|V is|O a coin|N for the stamp.=瓶裏有一個硬幣，給你買郵票。
M If it is not enough,|- sorry.|S I|V am still *saving up*.=如果不夠，對不起，我還在儲錢。`,
        w: [['land', 8, ['陸地', '降落', '海底'], 'off a ferry', '在船上拋下海的瓶子，最後漂到岸上。'], ['sink', 24, ['沉下去', '洗碗盆', '唱歌'], 'prove him wrong', '你收到信，即是瓶子沒有沉：哥哥錯了。'], ['saving up', 7, ['儲錢', '去救人', '爬樓梯'], 'a coin|not enough', '錢不夠，所以慢慢儲起來。']],
        q: [['哥哥覺得那個瓶會怎樣？', '沉下去', '漂到岸上', '被魚吃掉', 2], ['她最想知道什麼？', '大海會流到哪裏', '哥哥在哪裏', '郵票多少錢', 3], ['瓶裏還有什麼？', '一個買郵票的硬幣', '一張船票', '一份午餐', 6]] },
      { k: 'talk', t: '暈船的人', av: 'man', pic: 'boat', vo: 'mf', b: `
B>S You|V look|C green.|- Are|S you|C *seasick*?=你臉色發青，是不是暈船？
A>- No.|S I|V am|C just thinking about land.=不是。我只是在想念陸地。
B>V Look at|O the *horizon*.|S It|V does not move.=看着水平線吧，它不會動。
A>S Everything|V is moving.|S Even my breakfast|V is moving.=什麼都在動，連我的早餐也在動。
B>S The sea|V is|C *calm* today!|S This|V is|C nothing.=今天海面很平靜！這算不了什麼。
A>M How long|V does|S it|V take?=要坐多久？
B>S The island|V is|C two hours away.=離島上還有兩小時。
A>S I|V have been|A on this ship|M all morning!=我已經在船上坐了整個早上！
B>- Sir,|S we|V have not left|O the harbour|M yet.=先生，我們還未離開海港。`,
        w: [['seasick', 2, ['暈船', '想家', '生氣'], 'You look green', 'sea 是海，sick 是不舒服：在船上想吐。'], ['horizon', 5, ['水平線', '船長', '窗簾'], 'It does not move', '船上什麼都在動，只有遠處天和海那條線不動。'], ['calm', 15, ['平靜', '很深', '很冷'], 'This is nothing', '他覺得海面沒有什麼浪，根本不算一回事。']],
        q: [['他為什麼臉色發青？', '暈船', '肚餓', '想家', 0], ['去島上要多久？', '兩小時', '兩分鐘', '整個早上', 6], ['船現在在哪裏？', '還在海港', '到了島上', '在大海中間', 8]] },
      { k: 'news', t: '兩萬八千隻浴缸玩具', head: '28,800 Bath Toys Went to Sea', pic: 'wave box', b: `
M In January 1992,|S a storm|V hit|O a cargo ship|A in the Pacific.=1992 年 1 月，一艘貨船在太平洋遇上風暴。
S Twelve containers|V fell|A *overboard*,|- and|S one|V broke open.=十二個貨櫃跌進海裏，其中一個裂開了。
A Inside|V were|S 28,800 plastic toys:|N ducks, frogs, turtles and beavers.=裏面有 28,800 件塑膠玩具：鴨子、青蛙、海龜和海狸。

S They|V were made|M for the bath,|- so|S they|V floated.=它們是為浴缸而做的，所以會浮。
M Ten months later,|S the first ones|V came|A *ashore*|A in Alaska,|D 3,000 kilometres away.=十個月後，第一批在三千公里外的阿拉斯加上岸。
S Scientists|V asked|O people|N to report every duck they found.=科學家請大家每找到一隻鴨子，就告訴他們。

M Usually|S they|V drop|O 500 bottles|A into the sea|- and|V wait.=平時，他們會拋五百個瓶下海，然後等。
M Now|S they|V had|O 28,800 bright little boats.=現在，他們有 28,800 隻顏色鮮艷的小船。
S Each toy|V helped|N to draw a map of the ocean's *currents*.=每一件玩具，都幫忙畫出海洋水流的地圖。
S Some of them|V are still travelling|M today.=有些到今天可能仍在旅行。`,
        w: [['overboard', 45, ['由船上跌進海裏', '到了船頭', '留在甲板'], 'containers fell', 'over 是越過，board 是船邊：越過船邊，跌進海裏。'], ['ashore', 2, ['到岸上', '沉到海底', '飛上天'], 'in Alaska', 'shore 是岸。由海裏來到陸地。'], ['currents', 8, ['海水流動的方向', '現在的事', '很小的魚'], 'a map of the ocean', 'current 平時是「現在的」。說海洋，就是水流。']],
        q: [['玩具為什麼會跌進海裏？', '貨船遇上風暴', '小孩拋下去', '科學家做實驗', 0], ['第一批在哪裏上岸？', '阿拉斯加', '香港', '沒有上岸', 4], ['科學家為什麼高興？', '可以知道海水怎樣流', '可以賣玩具', '找到那艘船', 8]] },
      { k: 'live', t: '擱淺的鯨魚', from: 'COAST NEWS', head: 'LIVE: Whale on West Beach', heads: ['16:50', '14:20', '11:05', '07:30'], pic: 'wave fish', b: `
S She|V is|A back|A in deep water.=牠回到深水裏了。
S Two hundred people|V cheered,|- and|S some of them|V cried.=二百人歡呼，有些人還哭了。

S The *tide*|V is coming in.|S The water|V now covers|O her tail.=潮水正在上漲，已經蓋過牠的尾巴。
S Three fishing boats|V are waiting|N to guide her out.=三艘漁船在等着帶牠出去。

S Volunteers|V are keeping|O her skin|C wet|M with towels and buckets.=義工用毛巾和水桶，令牠的皮膚保持濕潤。
V Please keep|O dogs|C away|- and|V *keep your voice down*.=請把狗帶開，說話也要小聲。

S A young whale|V is *stranded*|A on West Beach.=一條年輕的鯨魚擱淺在西灘。
S She|V cannot swim away|M until the sea returns.=海水未回來，牠就游不走。
S A schoolgirl|V found|O her|M on the way to class.=一個女學生在上學途中發現牠。`,
        w: [['tide', 5, ['潮水', '鯨魚', '太陽'], 'The water now covers', '海水每天會升會退。現在升到牠的尾巴。'], ['keep your voice down', 7, ['說話小聲一點', '大聲唱歌', '蹲下來'], 'keep dogs away', '鯨魚很害怕：狗要走開，人也要安靜。'], ['stranded', 5, ['擱淺了，走不了', '正在表演', '睡着了'], 'cannot swim away', '下一句解釋了：海水退了，牠游不走。']],
        q: [['最新的消息是什麼？', '鯨魚回到深水裏', '鯨魚死了', '漁船沉了', 0], ['義工用水桶做什麼？', '令牠的皮膚保持濕潤', '清潔沙灘', '餵牠喝水', 4], ['誰最先發現牠？', '一個女學生', '漁夫', '警察', 8]] },
      { k: 'feat', t: '過關：冰裏的船', from: 'GREAT JOURNEYS', head: 'The Boss May Come Today', sub: 'Their ship was gone. Twenty-two men lived under two boats and waited.', by: 'Alma Reyes', pic: 'endice', pull: 'All well, boss.', b: `
M In 1915,|S the ship Endurance|V was *trapped*|A in the ice near Antarctica.=1915 年，「堅忍號」在南極附近被冰困住。
M For ten months|S the ice|V held|O her|- and|V slowly crushed|O her.=冰夾住它十個月，慢慢把它壓碎。
M In November|S she|V sank.|S Her twenty-eight men|V were left|A on the ice|M with three small boats.=十一月，船沉了。二十八個人留在冰上，只有三艘小艇。

M In April 1916|S they|V reached|O Elephant Island,|D a place of rock, wind and *seals*.=1916 年 4 月，他們到了象島，那裏只有石頭、風和海豹。
S No ship|V ever passed.=從來沒有船經過那裏。
S Ernest Shackleton, the leader,|V took|O five men and the best boat|- and|V *set out* for help.=隊長沙克爾頓帶着五個人和最好的一艘小艇，出發求救。
S He|V had to cross|O 1,300 kilometres of the worst sea in the world.=他要橫渡一千三百公里，那是世上最兇險的海。

S The other twenty-two|V turned over|O the last two boats|- and|V lived|A under them.=另外二十二個人把剩下兩艘艇反轉，住在下面。
M Every morning|S Frank Wild|V told|I them|N to pack their bags, because the boss might come today.=每天早上，Frank Wild 都叫他們收拾行李，因為老闆今天可能會來。
S He|V said|O it|M for more than four months.=這句話，他說了四個多月。

M On the thirtieth of August,|S a small ship|V appeared.=八月三十日，一艘小船出現了。
S Shackleton|V shouted|A across the water:|- "Are|S you|C all well?"=沙克爾頓隔着水大叫：「你們都好嗎？」
- "All well, boss."=「全部都好，老闆。」
S Not one of the twenty-eight|V was lost.=二十八個人，一個也沒有少。`,
        w: [['trapped', 5, ['困住了', '油漆過', '賣掉了'], 'the ice held her', '冰夾住它，走不動。'], ['seals', 13, ['海豹', '印章', '商店'], 'a place of rock, wind', '和石頭、風排在一起，都是荒島上有的東西。'], ['set out', 25, ['出發', '放下來', '睡着'], 'for help|the best boat', '帶着人和船去求救：出發。']],
        q: [['船為什麼會沉？', '被冰壓碎', '撞到石頭', '起火', 1], ['二十二個人住在哪裏？', '反轉了的小艇下面', '山洞裏', '另一艘大船上', 7], ['最後有多少人死了？', '一個也沒有', '二十二個', '五個', 13]] }
    ],
    wd: [
      { n: '船上', w: ['anchor|O|錨|Drop the anchor here.|在這裏拋錨。', 'sail|O|帆；坐船航行|The wind filled the sail.|風吹滿了帆。', 'cabin|O|船艙；小木屋|Our cabin has one small window.|我們的船艙有一個小窗。', 'raft|O|木筏；救生筏|They made a raft from old doors.|他們用舊門做了一隻木筏。', 'lifeboat|O|救生艇|There is a seat for you in the lifeboat.|救生艇上有你的座位。', 'life jacket|O|救生衣|Put on your life jacket first.|先穿好你的救生衣。', 'porthole|O|船上的圓窗|A fish looked in through the porthole.|一條魚從圓窗望進來。', 'oar|O|船槳|He lost an oar in the dark.|他在黑暗中丟了一枝槳。'] },
      { n: '海上看見的', w: ['tide|S|潮水|The tide comes in twice a day.|潮水每天漲兩次。', 'shore|A|岸邊|We walked along the shore.|我們沿着岸邊走。', 'current|S|水流；現在的|The current is strong here.|這裏水流很急。', 'reef|O|礁；珊瑚礁|The boat hit a reef.|船撞到礁石。', 'lighthouse|O|燈塔|The lighthouse is still working.|那座燈塔仍在運作。', 'harbour|A|海港|Forty boats sleep in the harbour.|四十艘船停在海港過夜。', 'whale|S|鯨魚|A whale came up for air.|一條鯨魚浮上來換氣。', 'seagull|S|海鷗|A seagull stole my chips.|海鷗偷了我的薯條。'] },
      { n: '水上的動作', w: ['sink|V|沉；洗碗盆|Stones sink in water.|石頭在水裏會沉。', 'float|V|浮|Wood and ducks float.|木頭和鴨子會浮。', 'drift|V|漂流|We let the boat drift.|我們由得小船漂。', 'row|V|划船；一排|Row faster, please!|划快一點！', 'steer|V|控制方向|Who is going to steer?|誰來控制方向？', 'dock|V|泊岸；碼頭|We dock at six tomorrow.|我們明早六時泊岸。', 'capsize|V|翻船|Small boats capsize easily.|小船很容易翻。', 'drown|V|淹死|Nobody will drown today.|今天不會有人淹死。'] },
      { n: '出海的人和事', w: ['sailor|S|水手|My uncle was a sailor.|我叔叔以前是水手。', 'captain|S|船長；隊長|Ask the captain first.|先問船長。', 'diver|S|潛水員|The diver found a phone.|潛水員找到一部手機。', 'survivor|S|生還者|The last survivor was a cook.|最後一個生還者是廚師。', 'voyage|O|航程|The voyage took forty days.|這次航程用了四十日。', 'shipwreck|O|沉船|There is a shipwreck near the island.|小島附近有一艘沉船。', 'cargo|O|貨物|The cargo was only bananas.|船上的貨物只有香蕉。', 'coastguard|S|海岸救援隊|Call the coastguard now!|立即打電話給海岸救援隊！'] }
    ],
    bl: { t: '帶水的字', tip: ['先記中心，再想出去', '一個字有很多意思，多數由同一個中心伸出來。current 的中心是「正在流動」：水在流，是水流；時間流到現在，就是現在的。'], s: [
      ['current', '正在流動', 'wave', ['The *current* pulled the boat away from the beach.', '水流把小船拉離沙灘。', '水流', '現在的', '葡萄乾', '在水裏流動：水流。'], ['What is your *current* address?', '你現在的地址是什麼？', '現在的', '水流', '舊的', '時間流到這一刻：現在的。']],
      ['bank', '堆起來、存起來', 'money', ['We sat on the *bank* and watched the boats.', '我們坐在河岸看船。', '河岸', '銀行', '長椅', '泥土在河邊堆起來：河岸。'], ['The *bank* closes at four.', '銀行四點關門。', '銀行', '河岸', '血庫', '把錢存起來的地方：銀行。']],
      ['wave', '一上一下', 'hand', ['A big *wave* knocked me over.', '一個大浪把我打倒。', '海浪', '揮手', '一陣風', '海水一上一下：海浪。'], ['Give the captain a *wave*.', '向船長揮揮手。', '揮手', '海浪', '一封信', '手一上一下：揮手。']]] },
    fl: { t: '航海日記', tip: ['一邊讀，一邊問：合理嗎？', '高手讀文章，會不停問自己：這句和前面對得上嗎？有一句對不上，就停下來，回頭再看。那裏多數有一個字你想錯了，或者是作者寫錯了。'], s: [
      ['A QUIET DAY', [['There was no wind at all today.', '今天完全沒有風。'], ['Huge waves broke over the deck.', '巨浪不停打上甲板。'], ['The sea was as flat as glass.', '海面平得像玻璃。'], ['We ate our lunch outside.', '我們在外面吃午餐。']], 1, ['Not one wave touched the deck.', '一個浪也沒有打到甲板。'], '沒有風，海面平得像玻璃，就不會有巨浪。'],
      ['LUNCH ON THE ISLAND', [['We reached the island at noon.', '我們中午到了那個島。'], ['The beach was completely empty.', '沙灘上一個人也沒有。'], ['We swam and slept in the sun.', '我們游水，又在太陽下睡覺。'], ['The other tourists were very noisy.', '其他遊客非常吵。']], 3, ['The only noise was the sea.', '唯一的聲音是海浪。'], 'completely empty 是完全沒有人，哪來遊客？'],
      ['THE LIFE JACKETS', [['There are ten of us on the boat.', '我們船上有十個人。'], ['We have only six life jackets.', '我們只有六件救生衣。'], ['Luckily, there is one for everyone.', '幸好人人都有一件。'], ['The captain will buy more tomorrow.', '船長明天會再買。']], 2, ['Four of us have to go without.', '我們有四個人沒有得穿。'], '十個人，只有六件：不夠。數字也是線索。'],
      ['A LETTER HOME', [['Dear Mum, I love the sea.', '媽媽，我很喜歡大海。'], ['I have not been seasick once.', '我一次也沒有暈船。'], ['The food is good and I sleep well.', '食物好吃，我也睡得好。'], ['I hope I stop being sick soon.', '希望我快點不再吐。']], 3, ['I hope you will come next time.', '希望你下次一起來。'], 'not … once 是一次也沒有，就不用「不再吐」。'],
      ['THE OLD LIGHTHOUSE', [['Nobody has lived there since 1970.', '1970 年之後，那裏沒有人住。'], ['The keeper waves to us every evening.', '守燈塔的人每晚向我們揮手。'], ['The door is locked and the glass is broken.', '門鎖了，玻璃也破了。'], ['Only birds go in and out.', '只有鳥兒飛進飛出。']], 1, ['The keeper left a long time ago.', '守燈塔的人很久以前就走了。'], '1970 年之後沒有人住，誰向你揮手？'],
      ['THE FERRY', [['The last ferry leaves at nine.', '尾班渡輪九點開。'], ['We got to the harbour at half past nine.', '我們九點半才到海港。'], ['The ferry was already gone.', '渡輪已經開走了。'], ['We caught it and were home by ten.', '我們趕上了，十點前回到家。']], 3, ['We had to sleep at the harbour.', '我們要在海港過夜。'], '九點半到，九點的船已經走了：趕不上。']] },
    qs: { t: '船長的回答', tip: ['看答案重點，想用哪個問字', '每一句話，都在回答一個問題。答案說地方，問的是 where；說時間，是 when；說原因，是 why。讀文章時自己問一問，會記得更牢。'], s: [
      ['We left *at six in the morning*.', '我們早上六點出發。', [['What time did you leave?', '你們幾點出發？'], ['Why did you leave?', '你們為什麼離開？'], ['Who did you leave with?', '你們和誰一起走？']], '答案是時間：問幾點，用 what time。'],
      ['She fell asleep *because the boat was rocking*.', '她睡着了，因為船在輕輕搖。', [['Why did she fall asleep?', '她為什麼睡着了？'], ['Where did she fall asleep?', '她在哪裏睡着了？'], ['When did she fall asleep?', '她什麼時候睡着？']], '有 because，就是在答 why。'],
      ['It is *two hundred kilometres* to the island.', '去那個島有二百公里。', [['How far is the island?', '那個島有多遠？'], ['How big is the island?', '那個島有多大？'], ['How old is the island?', '那個島有多老？']], '答案是距離：how far。'],
      ['*The cook* saw the whale first.', '廚師最先看見鯨魚。', [['Who saw the whale first?', '誰最先看見鯨魚？'], ['What did the cook see?', '廚師看見什麼？'], ['Where was the cook?', '廚師在哪裏？']], '重點是人：who。雖然句裏有鯨魚，但重點不在它。'],
      ['We steer *by looking at the stars*.', '我們看星星來控制方向。', [['How do you steer at night?', '你們晚上怎樣控制方向？'], ['How many stars are there?', '有多少粒星？'], ['When do the stars come out?', '星星什麼時候出來？']], 'by 加 ing 是方法：how。'],
      ['I bring *a book and a warm hat*.', '我會帶一本書和一頂暖帽。', [['What do you take with you?', '你會帶什麼去？'], ['Whose hat is this?', '這頂帽是誰的？'], ['Which book is better?', '哪本書比較好？']], '答案是東西：what。']] }
  });

  /* ═════ 第 86 站 花園 ═════ */
  S(86, {
    st: { n: '花園', can: '看得懂種子包和種植貼士：什麼時候種、多久澆一次水、葉子黃了是什麼問題', st: [90], art: 's86',
      more: ['字像一朵花：中心一個，花瓣很多', '四句話，有一句露出馬腳', '聽見答案，就知道他問什麼'] },
    tr: { n: '想法會發芽', idea: '英文說想法、生意和感情，很愛借花草的字：想法有種子（seed）、問題有根（root）、公司會開分枝（branch out）。先想那種植物在做什麼，再放回句子裏。',
      ex: ['We must find the *root* of the problem, or it will grow back.', 'root 是根。野草不連根拔走，會再長出來；問題也是。', 'it will grow back'],
      l: [
        { n: '想法和問題', s: [
          ['Her words *planted a seed*, and a year later I changed jobs.', '她的話在我心裏種下一個念頭，一年後我轉了工。', ['令我開始想', '令我去種花', '令我很生氣'], 'a year later I changed jobs', '一粒種子，後來長大成決定。'],
          ['Stop this small lie now. *Nip it in the bud*.', '這個小謊言，現在就要制止它。', ['一開始就制止', '由它長大', '送一束花'], 'Stop this small lie now', 'bud 是花蕾。未開花就剪掉：一開始就制止。'],
          ['The idea never *took root*; everyone forgot it in a week.', '那個想法沒有留下來，一星期大家就忘了。', ['留在人心裏', '賣到錢', '寫在紙上'], 'everyone forgot it', '沒有生根，風一吹就走了。'],
          ['Their friendship *blossomed*, and now they are never apart.', '他們的友情開花了，現在形影不離。', ['變得很好', '慢慢變淡', '突然結束'], 'never apart', '像花一樣開得燦爛：感情越來越好。'],
          ['We *weeded out* the weak plans and kept the best two.', '我們淘汰了差的計劃，留下最好的兩個。', ['挑出來丟掉', '全部留下', '重寫一次'], 'kept the best two', 'weed 是野草。拔走不要的，留下好的。'],
          ['His hopes *withered* when nobody called back.', '沒有人回電，他的希望慢慢枯萎了。', ['慢慢消失', '越來越大', '終於成真'], 'nobody called back', '沒有水的花會枯：希望也會。']] },
        { n: '生意和人', s: [
          ['The bakery is *branching out*: now it sells soup too.', '麵包店擴展業務，現在也賣湯。', ['做多幾樣生意', '關門', '搬到樹下'], 'now it sells soup too', 'branch 是樹枝。大樹伸出新枝：做新的生意。'],
          ['After ten years of work, they can *reap the rewards*.', '努力了十年，他們終於有收穫。', ['得到成果', '付出更多', '重新開始'], 'After ten years of work', 'reap 是收割。種了十年，現在收成。'],
          ['She is a *late bloomer*: she wrote her first book at sixty.', '她大器晚成，六十歲才寫第一本書。', ['很遲才成功的人', '晚睡的人', '種花的人'], 'her first book at sixty', 'bloom 是開花。開得遲，一樣漂亮。'],
          ['Money does not *grow on trees*, so turn off the lights.', '錢不會由樹上長出來，所以要關燈。', ['很容易得到', '很難數', '會生鏽'], 'turn off the lights', '如果樹上有錢，就不用省電了。'],
          ['He is a *thorn in my side*: he complains every day.', '他是我的眼中釘，每天都在投訴。', ['令我煩的人', '我最好的朋友', '我的醫生'], 'complains every day', 'thorn 是刺。身邊有一條刺：不停令你難受。'],
          ['Do not *beat around the bush*. Just tell me the price.', '不要兜圈子，直接告訴我價錢。', ['兜圈子不直說', '在樹下休息', '大聲叫'], 'Just tell me the price', '只在樹叢外面打來打去，不走進去：不說重點。']] }] },
    tx: [
      { k: 'seed', t: '種子包', from: 'OLD BARN SEEDS', head: 'Giant Sunflower', cells: [['SOW', 'Mar–May'], ['DEPTH', '2 cm'], ['HEIGHT', '3 m']], heads: ['Sowing', 'Care', 'Harvest'], b: `
S The tallest flower in our book.|S It|V will look|A into your bedroom window.=我們目錄裏最高的花。它會望進你睡房的窗。

V *Sow*|O two seeds|A in each hole,|D two centimetres deep.=每個洞放兩粒種子，兩厘米深。
M When both come up,|V keep|O the stronger one.=兩棵都長出來的話，留下比較壯的一棵。

V Keep|O the soil|C *moist*,|- but|V never leave|O the roots|A in water.=泥土要保持濕潤，但不要讓根泡在水裏。
V Tie|O the *stem*|A to a stick|M before the summer winds arrive.=夏天的風來到之前，把莖綁在一枝棍上。

M When the back of the flower turns yellow,|S the seeds|V are|C ready.=花的背面變黃，種子就可以收了。
V Leave|O some|M for the birds.|S They|V are|C better at this than you.=留一些給小鳥。這件事，牠們比你拿手。`,
        w: [['Sow', 3, ['種下（種子）', '縫衣服', '豬'], 'two seeds in each hole', '把種子放進洞裏：種下。讀音像 so。'], ['moist', 15, ['有點濕', '很乾', '很硬'], 'never leave the roots in water', '要有水，但不可以泡在水裏：剛好濕濕的。'], ['stem', 81, ['莖', '花瓣', '種子'], 'to a stick', '整枝花靠它撐着，風大就要綁住：莖。']],
        q: [['兩棵都長出來，要怎樣做？', '留下比較壯的一棵', '全部拔走', '分給鄰居', 2], ['澆水要注意什麼？', '濕潤，但不要泡水', '越多越好', '夏天不用澆', 3], ['怎樣知道種子可以收了？', '花的背面變黃', '花瓣變紅', '小鳥飛走', 5]] },
      { k: 'talk', t: '我的植物死了', av: 'staff', pic: 'glyphpot', vo: 'fm', b: `
B>S My plant|V is dying.|S I|V do|O everything|M for it.=我的植物快死了。我什麼都為它做。
A>M How often|V do|S you|V water|O it?=你多久澆一次水？
B>M Every morning.|- And|M every night.|- And|M when it looks sad.=每天早上，還有每天晚上，還有它看起來傷心的時候。
A>S It|V is|C a cactus.|S It|V lives|A in the *desert*.=它是仙人掌，住在沙漠。
B>- So?=那又怎樣？
A>- So|S you|V are *drowning*|O it.|S The roots|V are rotting.=所以你在淹死它。它的根爛了。
B>- Oh.|S I|V thought|N it was crying.=啊，我以為它在哭。
A>V Take|O it|A out,|V cut off|O the brown bits,|- and|V *leave* it alone.=把它拿出來，剪走啡色的部分，然後不要理它。
B>- For how long?=多久？
A>V Come back|M in a month.|V Bring|O photos,|C not flowers.=一個月後再來。帶照片來，不要帶花來。`,
        w: [['desert', 32, ['沙漠', '甜品', '海底'], 'It is a cactus', '仙人掌住的地方，差不多沒有水。'], ['drowning', 28, ['用太多水弄死', '畫畫', '救活'], 'Every morning|every night', '早晚澆水，像把它按進水裏。'], ['leave', 7, ['不要理它', '離開它', '樹葉'], 'alone|in a month', 'leave it alone 是一整塊：不要再理它。']],
        q: [['植物為什麼快死？', '水太多', '水太少', '太陽太猛', 5], ['店員叫他怎樣做？', '剪走壞的，不要理它', '每天多澆一次', '買一盆新的', 7], ['「帶照片，不要帶花」是說什麼？', '希望植物還活着', '店裏不收花', '他喜歡拍照', 9]] },
      { k: 'news', t: '紅蘿蔔上的戒指', head: 'The Ring on the Carrot', pic: 'glyphcarrot', b: `
M In 1995,|S a woman in Sweden|V took off|O her wedding ring|M before baking for Christmas.=1995 年，瑞典一個女人烤聖誕糕點之前，脫下了結婚戒指。
M When she finished,|S the ring|V had *vanished*.=做完之後，戒指不見了。
S The family|V even lifted|O the kitchen floor.=家人連廚房的地板也揭開來找。

M Sixteen years later,|S she|V was pulling up|O carrots|A in the garden.=十六年後，她在花園裏拔紅蘿蔔。
S One|V was|C tiny.|S She|V nearly *threw* it away.=其中一條很小，她差點丟掉它。
A Around its middle,|C tight as a belt,|V was|S the ring.=它的腰上緊緊套着的，就是那隻戒指。

S Her husband|V thinks|N it fell into the kitchen waste and became *compost* for the garden.=丈夫估計，戒指跌進廚餘，變成了花園的堆肥。
S The carrot|V had simply grown|A through it.=紅蘿蔔只是剛好穿過它長大。
S It|V happened|M again|A in Canada|M in 2017:|C another garden, another carrot, another ring.=2017 年，加拿大又發生一次：另一個花園、另一條紅蘿蔔、另一隻戒指。`,
        w: [['vanished', 12, ['不見了', '變大了', '變乾淨了'], 'even lifted the kitchen floor', '要揭開地板去找，即是不見了。'], ['threw', 25, ['丟掉（和 away 一起）', '收藏', '吃掉'], 'tiny|nearly', '太小，沒有用，差點不要它。'], ['compost', 5, ['堆肥', '電腦', '一份禮物'], 'the kitchen waste|for the garden', '菜葉果皮放久了，變成給花園的養分。']],
        q: [['她為什麼脫下戒指？', '要烤糕點', '要種花', '和丈夫吵架', 0], ['戒指在哪裏找到？', '套在一條紅蘿蔔上', '廚房地板下面', '鄰居家裏', 5], ['丈夫估計戒指怎樣去到花園？', '跟廚餘變成堆肥', '被小鳥叼走', '小孩埋下去', 6]] },
      { k: 'chat', t: '天台花園羣組', from: 'Rooftop Garden', who: ['Priya', 'Tom', 'Mrs Lau', 'You'], me: 'D', heads: ['Sunday 18:20'], b: `
A>S Who|V watered|O the tomatoes|M today?=今天誰替番茄澆了水？
B>- Me!|M At nine.=我！九點的時候。
C>- Me too.|S They|V looked|C *thirsty*.=我也有，它們看起來很口渴。
D>- Oh no.|S I|V did|O it|M at lunch.=糟了，我中午也澆了。
A>- And|S it|V rained|M at four.=而且四點還下了雨。
B>- So|S we|V are growing|O soup.=那我們在種湯了。
C>S We|V need|O a *rota*:|C one name for each day.=我們要一張輪值表：每天寫一個名字。
D>S I|V 'll take|O Mondays.|S Who|V 's *in charge of*|O the snails?=我做星期一。蝸牛由誰負責？
A>S Nobody|V waters|O the snails,|- please.=請不要替蝸牛澆水。`,
        w: [['thirsty', 28, ['口渴', '三十歲', '很髒'], 'watered the tomatoes', '覺得它們要喝水，才會去澆水。'], ['rota', 5, ['輪值表', '烤爐', '一種番茄'], 'one name for each day', '旁邊解釋了：每天一個名字。'], ['in charge of', 7, ['負責', '收費', '充電'], 'I\'ll take Mondays', '前一句在分工：我做星期一。']],
        q: [['番茄今天有什麼問題？', '水太多', '被人偷了', '還未熟', 5], ['Mrs Lau 提議怎樣做？', '每天一個人負責', '不再種番茄', '買一把傘', 6], ['「we are growing soup」是說什麼？', '泥土濕得像湯', '今晚喝番茄湯', '他們在煮飯', 5]] },
      { k: 'feat', t: '過關：不可以吃的米', from: 'SEEDS AND PEOPLE', head: 'The Hungry Men Who Guarded the Food', sub: 'They had tonnes of rice, beans and potatoes. They did not eat one.', by: 'Ivo Lang', pic: 'seedvault', pull: 'The seeds were not theirs.', b: `
M In 1941,|S the city of Leningrad|V was surrounded|M by the German army.=1941 年，列寧格勒被德軍包圍。
S No food|V could *get in*.=食物運不進去。
M That winter,|S hundreds of thousands of people|V died|M of hunger and cold.=那個冬天，幾十萬人餓死、凍死。

A In the middle of the city|V stood|S a building|D full of food.=市中心有一座大樓，裏面全是食物。
S It|V was|C one of the largest *collections* of seeds|D in the world.=它是世上最大的種子收藏之一。
S A scientist named Nikolai Vavilov|V had gathered|O them|M from five continents.=它們由科學家瓦維洛夫從五大洲收集回來。
S He|V had seen|O hunger|M as a boy,|- and|S he|V wanted to end|O it.=他小時候見過饑荒，很想終結它。

S His workers|V locked|O the doors|- and|V *guarded*|O the seeds|M day and night,|M from thieves and from rats.=他的同事鎖上門，日夜看守種子，防小偷，也防老鼠。
S They|V burned|O boxes and old paper|N to keep the potatoes from freezing.=他們燒紙箱和舊紙，令馬鈴薯不會結冰。
S At least nine of them|V starved to death.|S One|V died|A at his desk,|M with bags of rice all around him.=他們最少有九個人餓死。有一個死在書桌前，四周都是一袋袋的米。

S Why|V did|S they|V not eat|O them?=他們為什麼不吃？
S The seeds|V were not|C theirs.|S They|V were|C for the people who came after the war.=那些種子不是他們的，是留給戰後的人。
S Some of the plants on your plate tonight|V may be|C grandchildren of those seeds.=今晚你碟上的蔬菜，可能就是那些種子的後代。`,
        w: [['get in', 25, ['進到裏面', '起牀', '下車'], 'surrounded', '四面被包圍，什麼都進不去。'], ['collections', 14, ['收藏', '機場', '付款'], 'gathered them from five continents', 'collect 是收集。由各地收集回來的東西。'], ['guarded', 22, ['看守', '吃光', '賣出'], 'from thieves and from rats', '鎖門、防小偷：在看守。']],
        q: [['大樓裏有什麼？', '世界各地的種子', '德國軍人', '很多書', 4], ['他們為什麼燒紙箱？', '令馬鈴薯不會結冰', '煮飯', '嚇走老鼠', 8], ['他們為什麼不吃那些米？', '要留給將來的人', '米已經壞了', '不懂怎樣煮', 11]] }
    ],
    wd: [
      { n: '花園裏的東西', w: ['greenhouse|A|溫室|It is warm in the greenhouse.|溫室裏很暖。', 'watering can|O|澆水壺|Fill the watering can.|把澆水壺裝滿。', 'spade|O|鏟子|I dug a hole with a spade.|我用鏟子挖了一個洞。', 'lawn|A|草地|Please keep off the lawn.|請不要踏草地。', 'hedge|O|樹籬|A cat came through the hedge.|一隻貓穿過樹籬走來。', 'compost|O|堆肥|Old tea leaves make good compost.|舊茶葉可以做很好的堆肥。', 'fence|O|圍欄|The fence needs paint.|圍欄要油漆了。', 'shed|A|小木棚|The tools are in the shed.|工具在小木棚裏。'] },
      { n: '植物的部分', w: ['stem|O|莖|The stem is as thick as my arm.|莖和我的手臂一樣粗。', 'petal|O|花瓣|One petal fell on the table.|一片花瓣掉在桌上。', 'leaf|O|葉|A yellow leaf means too much water.|葉子變黃，是水太多。', 'bud|O|花蕾|There is a new bud today.|今天有一個新花蕾。', 'thorn|O|刺|I have a thorn in my finger.|我的手指有一條刺。', 'seed|O|種子|This seed is a hundred years old.|這粒種子有一百年了。', 'trunk|O|樹幹；車尾箱|We could not get our arms around the trunk.|我們抱不住那樹幹。', 'vine|O|藤|The vine has reached the roof.|藤已經爬到屋頂。'] },
      { n: '種花的動作', w: ['dig|V|挖|Dig a deep hole.|挖一個深洞。', 'sow|V|播種|We sow beans in April.|我們四月種豆。', 'prune|V|修剪|Prune the roses in winter.|冬天修剪玫瑰。', 'weed|V|拔野草；野草|I weed the garden on Sundays.|我星期日拔野草。', 'pick|V|摘；揀|You can pick the tomatoes now.|你可以摘番茄了。', 'bloom|V|開花|These flowers bloom at night.|這些花在晚上開。', 'wither|V|枯萎|Roses wither without water.|沒有水，玫瑰會枯萎。', 'sprout|V|發芽|Old potatoes sprout in the dark.|舊馬鈴薯在暗處會發芽。'] },
      { n: '花園裏的客人', w: ['bee|S|蜜蜂|A bee is asleep in the flower.|一隻蜜蜂在花裏睡着了。', 'worm|S|蟲；蚯蚓|A worm is good for the soil.|蚯蚓對泥土有益。', 'snail|S|蝸牛|The snail crossed the path by lunch.|蝸牛在午飯前過了那條小路。', 'butterfly|S|蝴蝶|A butterfly landed on her hat.|一隻蝴蝶停在她的帽上。', 'squirrel|S|松鼠|The squirrel hid every nut.|松鼠把每粒果仁都藏起來。', 'ladybird|S|瓢蟲|A ladybird eats fifty insects a day.|瓢蟲一天吃五十隻小蟲。', 'gardener|S|園丁|Our gardener talks to the trees.|我們的園丁和樹說話。', 'scarecrow|S|稻草人|Birds sit on our scarecrow.|小鳥坐在我們的稻草人上。'] }
    ],
    bl: { t: '花園裏的字', tip: ['中心不變，用法會變', '想想那個字最原本的樣子：branch 是由主幹分出去的一枝。樹有分枝，銀行也有分行。中心一樣，換了地方用。'], s: [
      ['branch', '由主幹分出去', 'tree', ['A bird is sitting on the top *branch*.', '一隻鳥坐在最高的樹枝上。', '樹枝', '分行', '樹根', '由樹幹分出去：樹枝。'], ['My bank has a *branch* near the station.', '我的銀行在車站附近有分行。', '分行', '樹枝', '一棵樹', '由總行分出去：分行。']],
      ['pick', '由很多裏面拿一個', 'hand', ['*Pick* a card, any card.', '選一張牌，哪張都可以。', '選', '摘', '打', '由一疊牌裏拿一張：選。'], ['We *pick* apples every October.', '我們每年十月摘蘋果。', '摘', '投票選', '賣', '由樹上一個個拿下來：摘。']],
      ['plant', '放進地裏，固定下來', 'glyphpot', ['Do not forget to water the *plant*.', '不要忘記替那盆植物澆水。', '植物', '工廠', '計劃', '放進泥裏長大的：植物。'], ['Two hundred people work at the car *plant*.', '二百人在那間汽車廠工作。', '工廠', '植物', '花園', '機器固定在一個地方：工廠。']]] },
    fl: { t: '花園筆記', tip: ['時間、數目、顏色，都要對得上', '找破綻，先看三樣：時間對得上嗎？數目夠嗎？前面有沒有說過相反的話？讀真的文章時，發現對不上，就回頭重讀那一句。'], s: [
      ['MY TOMATOES', [['I planted ten tomato seeds in April.', '四月，我種了十粒番茄種子。'], ['Every one of them came up.', '每一粒都發了芽。'], ['I was sorry to lose half of them.', '可惜死了一半。'], ['Now I have ten strong plants.', '現在我有十棵健壯的番茄。']], 2, ['I was very proud of them.', '我為它們感到驕傲。'], '全部發芽，最後也有十棵：沒有死過一半。'],
      ['THE ROSE', [['This rose has no smell at all.', '這種玫瑰完全沒有香味。'], ['It is loved for its deep red colour.', '大家喜歡它深紅的顏色。'], ['It flowers from May to July.', '它五月到七月開花。'], ['Its sweet smell fills the garden.', '它的香味充滿整個花園。']], 3, ['Its colour lights up the garden.', '它的顏色照亮整個花園。'], '第一句說沒有香味，尾句又說很香。'],
      ['A DRY SUMMER', [['It did not rain for three months.', '三個月沒有下雨。'], ['The river was full to the top.', '河水滿到邊。'], ['The lawn turned brown.', '草地變成啡色。'], ['We gave the trees our bath water.', '我們用洗澡水澆樹。']], 1, ['The river was only a line of mud.', '河只剩下一條泥。'], '三個月沒有雨，河水不會滿。'],
      ['THE NEW NEIGHBOUR', [['She has never had a garden before.', '她以前從沒有過花園。'], ['She asks me the name of every flower.', '每種花她都問我叫什麼名。'], ['Yesterday she watered a plastic plant.', '昨天她替一棵膠花澆水。'], ['She has been a gardener for thirty years.', '她做了三十年園丁。']], 3, ['She has been learning for one week.', '她學了一個星期。'], '從沒有過花園，不會是三十年的園丁。'],
      ['SNAILS', [['Snails come out at night.', '蝸牛晚上出來。'], ['So look for them at noon.', '所以中午去找牠們吧。'], ['Take a torch with you.', '帶一枝手電筒去。'], ['They hate the hot sun.', '牠們討厭猛烈的太陽。']], 1, ['So look for them after dark.', '所以天黑之後去找牠們吧。'], '晚上才出來，又要帶手電筒：不是中午。'],
      ['THE OLD TREE', [['My father planted this tree last spring.', '這棵樹是我爸爸去年春天種的。'], ['It is older than our house.', '它比我們的房子還要老。'], ['My grandfather used to climb it.', '我爺爺以前常常爬上去。'], ['Nobody will ever cut it down.', '永遠不會有人斬掉它。']], 0, ['Nobody knows who planted this tree.', '沒有人知道這棵樹是誰種的。'], '爺爺小時候已經爬過，不會是去年才種。']] },
    qs: { t: '園丁的回答', tip: ['How 後面，多一個字', '答案是次數：how often；多長時間：how long；數目：how many；水、泥土這些數不到的：how much。'], s: [
      ['I water them *twice a week*.', '我一星期澆兩次水。', [['How often do you water them?', '你多久澆一次水？'], ['How much water do you use?', '你用多少水？'], ['How long is the hose?', '水喉有多長？']], 'twice a week 是次數：how often。'],
      ['They need *about ten weeks* to grow.', '它們要大約十個星期才長大。', [['How long do they take to grow?', '它們要多久才長大？'], ['How tall do they grow?', '它們會長到多高？'], ['How many did you plant?', '你種了多少棵？']], 'ten weeks 是一段時間：how long。'],
      ['*The one with the yellow flowers* is the oldest.', '開黃花那棵最老。', [['Which plant is the oldest?', '哪一棵最老？'], ['Why are the flowers yellow?', '花為什麼是黃色？'], ['How old are you?', '你幾歲？']], '由幾棵裏面指出一棵：which。'],
      ['Those are *my neighbour\'s* gloves.', '那是我鄰居的手套。', [['Whose gloves are those?', '那是誰的手套？'], ['Who is your neighbour?', '你的鄰居是誰？'], ['Where are my gloves?', '我的手套在哪裏？']], '答案是「誰的」：whose。'],
      ['*Snails* ate the lettuce.', '蝸牛吃了生菜。', [['What happened to the lettuce?', '生菜發生了什麼事？'], ['Do you like lettuce?', '你喜歡生菜嗎？'], ['When do snails sleep?', '蝸牛什麼時候睡覺？']], '生菜不見了，問的是發生了什麼事。'],
      ['No, *it is too early*. Wait until May.', '不，太早了，等到五月吧。', [['Can I plant them now?', '我現在可以種嗎？'], ['When is your birthday?', '你什麼時候生日？'], ['Where should I plant them?', '我應該種在哪裏？']], '答案由 No 開始：問的是「可不可以」。']] }
  });
})(window.ENG_ROUTE);
/* 第 87、88 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.blooms[n] = m.bl; R.flaws[n] = m.fl; R.asks[n] = m.qs; };

  /* ═════ 第 87 站 山上 ═════ */
  S(87, {
    st: { n: '山上', can: '看得懂行山路線、天氣警告和求救建議；讀登山故事，也知道他們有多冷、有多累', st: [91], art: 's87',
      more: ['由中心想出去，不用逐個背', '讀到不對勁，就要停下來', '答案是「因為…」，他問的是為什麼'] },
    tr: { n: '冷暖說人', idea: '英文用溫度說人的態度：暖（warm）是親切，冷（cold、icy）是不友善，熱（heated）是激動，涼（cool）是冷靜。不懂的字如果和冷暖有關，先想想你會不會想靠近那個人。',
      ex: ['He gave me an *icy* look and turned his back.', 'icy 是像冰一樣。他還轉過身去：很不友善。', 'turned his back'],
      l: [
        { n: '冷', s: [
          ['We got a *frosty* welcome: nobody smiled.', '對方很冷淡，沒有人笑。', ['冷淡的', '熱情的', '下雪的'], 'nobody smiled', 'frost 是霜。迎接你的人像結了霜。'],
          ['She gave him *the cold shoulder* all evening and never spoke to him.', '她整晚都不理他，一句話也沒有說。', ['不理睬', '一件外套', '一個擁抱'], 'never spoke to him', '用膊頭對着你，不用臉：不理你。'],
          ['He got *cold feet* the day before the wedding and ran away.', '婚禮前一天，他臨陣退縮，走了。', ['臨陣退縮', '腳受傷', '買了新鞋'], 'ran away', '腳冷了就不想走向前：突然害怕。'],
          ['The news *sent a chill* down my spine; I could not sleep.', '那個消息令我打冷顫，睡不着。', ['令人害怕', '令人發笑', '令人肚餓'], 'could not sleep', '背脊一陣涼：是害怕，不是天氣冷。'],
          ['Prices are *frozen* until June. They cannot go up.', '價錢凍結到六月，不可以加。', ['不准變動', '放在冰箱', '大減價'], 'They cannot go up', '結了冰的東西不會動：價錢也一樣。'],
          ['He killed them *in cold blood*, without feeling a thing.', '他冷血地殺了他們，毫無感覺。', ['毫無感情地', '在冬天', '不小心'], 'without feeling a thing', '血是冷的：完全沒有感情。']] },
        { n: '熱和涼', s: [
          ['Grandma gave my friends a *warm* welcome and a lot of cake.', '外婆很親切地招呼我的朋友，還請他們吃很多蛋糕。', ['親切的', '很短的', '奇怪的'], 'a lot of cake', '令人覺得暖：親切。'],
          ['It became a *heated* argument, and someone threw a cup.', '爭論越來越激烈，有人還擲杯。', ['激烈的', '安靜的', '有趣的'], 'threw a cup', '像煮滾了一樣：人人都很激動。'],
          ['When the lights went out, she *kept a cool head* and found the door.', '燈熄了，她保持冷靜，找到門口。', ['保持冷靜', '戴上帽子', '大聲叫'], 'found the door', '頭腦是涼的，就想得清楚。'],
          ['He is *hot-headed*: he shouts first and thinks later.', '他很衝動，先罵人，後來才想。', ['衝動的', '發燒的', '聰明的'], 'shouts first', '頭是熱的：不想清楚就做。'],
          ['Her speech *warmed* the crowd up, and soon everyone was singing.', '她的話炒熱了氣氛，很快人人都在唱歌。', ['炒熱氣氛', '令人入睡', '趕走'], 'soon everyone was singing', '一開始冷冷的，之後全部人熱起來。'],
          ['Go for a walk and *cool off*. You are too angry to talk.', '去走走，冷靜一下吧，你太生氣，談不下去。', ['冷靜一下', '開冷氣', '繼續罵'], 'too angry to talk', '由熱變涼：等怒氣退去。']] }] },
    tx: [
      { k: 'peak', t: '行山路線卡', from: 'EAGLE PASS TRAILS', head: 'Mount Garrow in a Day', no: '14 km · 7 hours · Hard', pts: [['Car park', 0, 300], ['Lake', 4, 620], ['Hut', 6, 980], ['Summit', 8, 1420], ['Car park', 14, 300]], heads: ['Car park to lake', 'Lake to hut', 'Hut to summit', 'The way down'], b: `
V Start|M before seven.|S Clouds|V often cover|O the top|M after noon.=七點前出發。中午之後，山頂常常有雲。

S An easy path|A through the forest.=一條穿過森林的易走小路。
V Fill|O your bottles|A here.|S There|V is|S no water|A higher up.=在這裏裝滿水瓶，再上去就沒有水了。

S The path|V becomes|C *steep*.|V Use|O your hands|M as well as your feet.=路變得很斜，手腳都要用。

V Stay|A on the *ridge*,|- and|V keep away|A from the edge.=沿着山脊走，不要靠近邊緣。
S The last twenty metres|V are|C loose stones.=最後二十米是鬆動的石頭。
M In fog,|V turn back.|S The mountain|V will wait|M for you.=有霧就回頭。山會等你。

V Take|O the same path|A down.|S Most accidents|V happen|M on the way *down*,|M when people are tired.=沿原路下山。大部分意外都在下山時發生，因為人累了。`,
        w: [['steep', 22, ['斜', '平', '闊'], 'Use your hands as well as your feet', '要用手爬，即是很斜。'], ['ridge', 81, ['山脊', '湖底', '停車場'], 'keep away from the edge', '兩邊都是邊緣，走在中間最高那條線：山脊。'], ['down', 15, ['下山', '上山', '休息'], 'when people are tired', '先上山，後下山。累的時候是下山。']],
        q: [['為什麼要在湖邊裝水？', '再上去就沒有水', '那裏的水最好喝', '要洗手', 2], ['有霧要怎樣做？', '回頭', '走快一點', '在山頂等', 6], ['最多意外在什麼時候發生？', '下山的時候', '過湖的時候', '出發的時候', 7]] },
      { k: 'talk', t: '還差一點就到', av: 'f1', pic: 'mountain flag', vo: 'fm', b: `
B>S The top|V is|A just there!|S I|V can see|O it.=山頂就在那裏！我看得見。
A>S I|V can see|O the clouds behind it.=我看見它後面的雲。
B>- Twenty minutes,|- that's all.|S We|V 've come|A so far.=二十分鐘就到，我們已經走了這麼遠。
A>S Your lips|V are|C blue.|- And|S you|V 're *shivering*.=你的嘴唇發藍，還在發抖。
B>S I|V 'm|C fine.|S I|V just need|N to sit down.=我沒事，坐一會就好。
A>- No.|S That|V 's|C the cold talking.|M If you sit,|S you|V won't get up.=不行，那是寒冷令你這樣說。你一坐下，就不會再起來。
B>- So|S we|V *give up*?=那我們就放棄？
A>S We|V turn back.|S That|V 's not|C the same thing.=我們回頭。那是兩回事。
B>S The mountain|V *beat* us.=山贏了我們。
A>- No.|S The mountain|V is still|A here.|- And|S so|V are|S we.=不，山還在這裏，我們也還在。`,
        w: [['shivering', 5, ['發抖', '唱歌', '出汗'], 'Your lips are blue', '嘴唇發藍，是很冷：身體在抖。'], ['give up', 25, ['放棄', '站起來', '送禮物'], 'turn back', '走到一半回頭，他覺得是認輸。'], ['beat', 73, ['打敗', '拍打', '帶領'], 'The mountain|give up', '好像比賽一樣：山贏了，人輸了。']],
        q: [['A 為什麼不讓 B 坐下？', '坐下就起不來', '石頭很髒', '時間很早', 5], ['他們最後怎樣做？', '回頭', '走到山頂', '等人來救', 7], ['A 覺得回頭是什麼？', '不等於放棄', '很丟臉', '山的錯', 7]] },
      { k: 'news', t: '不接電話的迷路人', head: 'Lost Hiker Ignores Unknown Number', pic: 'mountain phone', b: `
M At nine o'clock one morning in October 2021,|S a hiker|V set off|A up the highest mountain in Colorado.=2021 年 10 月一個早上九點，一個人出發去爬科羅拉多州最高的山。
M By eight that evening,|S he or she|V had not come back,|- and|S someone|V *raised the alarm*.=到晚上八點還未回來，有人報了警。

S Five rescuers|V searched|M until three in the morning.=五個救援人員搜索到凌晨三點。
S They|V also rang|O the hiker's phone|M again and again.=他們也不停打那個人的手機。
S Nobody|V *picked up*.=沒有人接聽。

M The next morning|S the hiker|V walked|A back to the car,|C cold but unhurt.=第二天早上，那個人自己走回停車場，很冷，但沒有受傷。
S The calls|V had come through.|S The hiker|V had ignored|O them,|M because the number was unknown.=電話是打得通的，不過他沒有理會，因為是陌生號碼。

S The rescue team|V had|O one request.=救援隊只有一個請求。
M If you are lost and your phone keeps ringing,|- please|V *answer* it.=如果你迷了路，而電話不停響，請接聽。`,
        w: [['raised the alarm', 7, ['報警求助', '調高鬧鐘', '關了燈'], 'had not come back', '人沒有回來，要叫人去找。'], ['picked up', 25, ['接聽', '撿起來', '載走'], 'rang the hiker\'s phone', '電話響了，拿起來聽。這次沒有人接。'], ['answer', 24, ['接聽', '答案', '賣掉'], 'your phone keeps ringing', '電話響，就要接。']],
        q: [['救援隊怎樣找那個人？', '上山搜索，也打電話', '只打電話', '用直升機', 3], ['那個人為什麼不接電話？', '不認識那個號碼', '電話沒有電', '睡着了', 6], ['那個人最後怎樣？', '自己走回停車場', '被直升機救走', '受了重傷', 5]] },
      { k: 'step', t: '迷路怎麼辦', from: 'MOUNTAIN RESCUE', head: 'Lost? Remember S.T.O.P.', cells: [['CARRY', 'WHISTLE + TORCH'], ['SIGNAL', '3 BLASTS']], pic: 'lost whistle', b: `
S Being lost|V is not|C dangerous.|S *Panic*|V is.=迷路不危險，慌張才危險。

- S for Stop.|V Sit down.|V Drink|O some water.=S 是 Stop：坐下來，喝點水。
- T for Think.|M When|V did|S you|M last|V know|N where you were?=T 是 Think：你最後一次知道自己在哪裏，是什麼時候？
- O for Observe.|V Look|A for paths, rivers and smoke.|V Listen|A for cars.=O 是 Observe：找小路、河流和煙，聽聽有沒有車聲。
- P for Plan.|M If you are not sure,|V *stay put*.=P 是 Plan：不肯定的話，就留在原地。

V Blow|O your whistle|M three times,|V wait|O a minute,|- and|V blow|M again.=吹三下哨子，等一分鐘，再吹。
M At night,|V put on|O all your clothes|- and|V sit|A on your bag,|C not on the *bare* ground.=晚上，穿上所有衣服，坐在背囊上，不要直接坐在地上。
S People|V are looking for|O you.|V Make|O it|C easy|N to find you.=有人正在找你。讓他們容易找到你。`,
        w: [['Panic', 15, ['慌張', '野餐', '迷路'], 'is not dangerous', '迷路本身不危險；一慌，就會做錯事。'], ['stay put', 7, ['留在原地', '放下東西', '繼續走'], 'If you are not sure', '不肯定就不要亂走。'], ['bare', 3, ['什麼都沒有鋪的', '熊', '很硬的'], 'sit on your bag, not on', '要墊住背囊坐，不要直接坐在地上。']],
        q: [['四個步驟的第一個是什麼？', '停下來', '大聲叫', '向山下跑', 1], ['不肯定的時候要怎樣？', '留在原地', '跟着河走', '爬上樹', 4], ['吹哨子要吹多少下？', '三下', '一下', '不停吹', 5]] },
      { k: 'feat', t: '過關：第三十六個人', from: 'WOMEN WHO WENT FIRST', head: 'Buried on Everest, Then on Top of It', sub: 'They told her to stay at home. She climbed the highest mountain in the world.', by: 'Maya Osei', pic: 'everest', pull: 'You should be raising children.', b: `
M In 1969,|S a woman from northern Japan named Junko Tabei|V started|O a climbing club|D for women only.=1969 年，來自日本東北的田部井淳子，成立了一個只收女性的登山會。
S Some men|V had refused|N to climb with her.=有些男人不肯和她一起爬山。

M When the club planned to climb Everest,|S they|V looked for|O *sponsors*.=登山會計劃爬珠穆朗瑪峯時，她們四出找人贊助。
S "You|V should be raising|O children."|S One company|V really said|O that.=「你們應該留在家裏帶孩子。」真的有公司這樣說。
S Each of them|V had to pay|O almost a year's wages.=每人要付差不多一年的工資。
S They|V sewed|O gloves|M from old car-seat covers.=她們用舊車座椅套縫手套。

M One night in May 1975,|S they|V were sleeping|A at 6,300 metres|M when an *avalanche* came down.=1975 年 5 月一個晚上，她們睡在六千三百米高的地方，雪崩來了。
S Tabei|V was buried|A under ice and snow|A with four others.=田部井和另外四個人被冰雪活埋。
S Their guides|V *dug* them out.|S Everyone|V was|C alive.=嚮導把她們挖出來，所有人都生還。
S She|V could hardly walk|M for two days.=她兩天幾乎走不動。
S She|V did not go home.=她沒有回家。

M Twelve days after the avalanche,|S she|V stood|A on top of the world,|C the first woman ever to do so.=雪崩後十二日，她站在世界之巔，是第一個做到的女人。
M Later|S she|V cleaned|O rubbish|A off mountains|- and|V kept climbing|M into her seventies.=後來，她在山上清理垃圾，七十多歲仍然在爬。
S She|V did not like|O being called "the first woman".|S She|V preferred|O "the thirty-sixth person".=她不喜歡別人叫她「第一個女人」，寧願叫「第三十六個人」。`,
        w: [['sponsors', 32, ['出錢支持的人', '廚師', '對手'], "pay almost a year's wages", '有人肯出錢，就不用自己付這麼多：要找的是出錢的人。'], ['avalanche', 5, ['雪崩', '早餐', '閃電'], 'buried under ice and snow', '冰和雪由山上衝下來，把人埋住。'], ['dug', 25, ['挖出來（和 out 一起）', '找地方睡', '綁住'], 'buried|alive', '人埋在雪裏，要用手和工具挖。']],
        q: [['每個隊員要付多少？', '差不多一年工資', '不用付', '一對手套的錢', 4], ['雪崩之後她怎樣做？', '繼續爬上去', '回家休息', '不再爬山', 10], ['她喜歡別人怎樣叫她？', '第三十六個人', '第一個女人', '隊長', 13]] }
    ],
    wd: [
      { n: '山的樣子', w: ['ridge|A|山脊|We walked along the ridge.|我們沿着山脊走。', 'cliff|A|懸崖|Do not stand near the cliff.|不要站近懸崖。', 'slope|A|斜坡|The slope is covered in snow.|斜坡鋪滿了雪。', 'cave|A|山洞|Bats live in this cave.|這個山洞住着蝙蝠。', 'stream|A|小溪；串流播放|We drank from a cold stream.|我們喝冰涼的溪水。', 'boulder|O|大石|A boulder blocked the road.|一塊大石擋住了路。', 'hut|A|小屋|The hut has six beds.|小屋有六張牀。', 'crevasse|A|冰川裂縫|The crevasse was hidden by snow.|裂縫被雪蓋住了。'] },
      { n: '背囊裏', w: ['tent|O|帳篷|It took an hour to put up the tent.|搭帳篷用了一小時。', 'sleeping bag|O|睡袋|My sleeping bag smells of smoke.|我的睡袋有煙味。', 'torch|O|手電筒|The torch needs new batteries.|手電筒要換電池。', 'compass|O|指南針|The compass always points north.|指南針永遠指着北方。', 'boots|O|靴|Dry your boots by the fire.|把靴放在火旁邊弄乾。', 'first-aid kit|O|急救包|There are plasters in the first-aid kit.|急救包裏有膠布。', 'flask|O|保溫瓶|The tea in the flask is still hot.|保溫瓶裏的茶還是熱的。', 'gloves|O|手套|I lost one of my gloves.|我不見了一隻手套。'] },
      { n: '山上的動作', w: ['climb|V|爬|We climb slowly and talk a lot.|我們慢慢爬，聊很多。', 'descend|V|下山；下降|It is time to descend.|是時候下山了。', 'stumble|V|絆一下|Tired people stumble more.|人累了，比較容易絆倒。', 'cling|V|緊緊抓住|Cling to the rope with both hands.|雙手緊緊抓住繩。', 'camp|V|露營|We camp by the lake every year.|我們每年在湖邊露營。', 'turn back|V|回頭|It is never too late to turn back.|回頭永遠不會太遲。', 'shiver|V|發抖|I began to shiver.|我開始發抖。', 'trip|V|絆倒；旅程|Mind you do not trip on that root.|小心，不要被那條樹根絆倒。'] },
      { n: '天氣和身體', w: ['avalanche|S|雪崩|An avalanche can be very fast.|雪崩可以非常快。', 'blizzard|S|暴風雪|The blizzard lasted two days.|暴風雪持續了兩日。', 'fog|S|霧|The fog hid the path.|霧遮住了小路。', 'frostbite|S|凍傷|He lost a toe to frostbite.|他因為凍傷，失去一隻腳趾。', 'blister|O|水泡|New boots gave me a blister.|新靴令我起了水泡。', 'altitude|O|高度；海拔|Cooking is slow at this altitude.|在這個高度，煮食很慢。', 'numb|C|麻木的|My fingers are numb.|我的手指麻木了。', 'breathless|C|喘不過氣的|The stairs left me breathless.|走完樓梯，我喘不過氣。'] }
    ],
    bl: { t: '山裏的字', tip: ['動作一樣，做的東西不同', '一個動作有一個最基本的樣子。climb 是「一步步向上」，人可以爬山，價錢也可以爬升。先看主角是人還是東西。'], s: [
      ['climb', '一步步向上', 'mountain', ['It took us six hours to *climb* the mountain.', '我們用了六小時爬上那座山。', '爬', '上升', '看見', '人一步步向上：爬。'], ['Prices *climb* every winter.', '每年冬天價錢都會上升。', '上升', '爬', '下跌', '價錢沒有腳，一點點向上：上升。']],
      ['trip', '腳步走出去', 'shoe', ['Our *trip* to the lake took two days.', '我們去湖邊的旅程用了兩日。', '旅程', '絆倒', '生意', '走出去一轉：旅程。'], ['Tie your laces or you will *trip*.', '綁好鞋帶，不然你會絆倒。', '絆倒', '旅行', '遲到', '腳步走錯了一下：絆倒。']],
      ['peak', '最高的一點', 'flag', ['The *peak* is covered with snow all year.', '山頂整年都有雪。', '山頂', '繁忙時間', '山腳', '山最高的一點：山頂。'], ['Trains cost more at *peak* times.', '繁忙時間，車費比較貴。', '最繁忙的', '山頂', '最便宜的', '人數最多那一刻：繁忙時間。']]] },
    fl: { t: '山上的紀錄', tip: ['不合理，先回頭，不要硬讀下去', '讀到一句覺得奇怪，有兩個可能：你漏看了一個小字（not、never、only），或者文章真的寫錯。回頭看一次，花三秒，省三分鐘。'], s: [
      ['CAMP TWO', [['It is minus twenty tonight.', '今晚零下二十度。'], ['We slept outside in our shirts.', '我們只穿襯衫在外面睡。'], ['The water in my bottle is frozen.', '我瓶裏的水結了冰。'], ['My fingers hurt when I write this.', '我寫這些字時，手指很痛。']], 1, ['We slept in all our clothes.', '我們穿上所有衣服睡。'], '零下二十度，水都結冰了，不可能只穿襯衫。'],
      ['THE GUIDE', [['Our guide has climbed this peak forty times.', '我們的嚮導爬過這座山四十次。'], ['He asked us which way to go.', '他問我們要走哪條路。'], ['He knows every stone on the path.', '他認識路上每一塊石頭。'], ['We felt safe with him.', '和他一起，我們覺得很安全。']], 1, ['He never looked at the map.', '他從來不用看地圖。'], '認識每一塊石頭的人，不用問你路。'],
      ['LOST AND FOUND', [['We could see nothing in the fog.', '霧裏什麼都看不見。'], ['We held one rope and walked slowly.', '我們拉着一條繩，慢慢走。'], ['The view of the valley was beautiful.', '山谷的景色很美。'], ['Then we heard a dog and found the hut.', '然後聽見狗叫，找到了小屋。']], 2, ['We could not even see our feet.', '我們連自己的腳也看不見。'], '霧裏什麼都看不見，哪裏有景色？'],
      ['A SHORT WALK', [['The walk is only two kilometres.', '這段路只有兩公里。'], ['It is flat, and there is a cafe at the end.', '路是平的，終點有間咖啡店。'], ['Small children can do it easily.', '小孩也可以輕鬆走完。'], ['Bring a tent, a rope and food for three days.', '請帶帳篷、繩和三日食物。']], 3, ['Bring a hat and some coffee money.', '請帶頂帽和買咖啡的錢。'], '平路兩公里，不用帶三日食物。'],
      ['THE CLIMBERS', [['Four climbers left the hut at dawn.', '四個登山者天亮時離開小屋。'], ['One of them hurt his knee and turned back.', '其中一個膝蓋受傷，回頭了。'], ['The other four reached the top at noon.', '其餘四個中午到達山頂。'], ['They took a photo for him.', '他們替他拍了一張照片。']], 2, ['The other three reached the top at noon.', '其餘三個中午到達山頂。'], '四個人，一個回頭，只剩三個。'],
      ['ADVICE', [['The weather here changes very fast.', '這裏的天氣變得很快。'], ['Sun in the morning can be snow by lunch.', '早上有太陽，中午可能下雪。'], ['Check the forecast, and check it again.', '看天氣預報，再看一次。'], ['If it is sunny at eight, leave your coat at home.', '八點有太陽的話，大衣就留在家。']], 3, ['Even if it is sunny, take your coat.', '就算有太陽，也要帶大衣。'], '天氣會突然變，不可以不帶大衣。']] },
    qs: { t: '登山者的回答', tip: ['先看答案的第一個字', 'Because … 答的是 why；To … 也可以答 why（為了什麼）；Yes／No 答的是 Did、Were、Can 開頭的問題。'], s: [
      ['*Because the wind was too strong*.', '因為風太大。', [['Why did you turn back?', '你們為什麼回頭？'], ['How strong are you?', '你有多強壯？'], ['Where does the wind come from?', '風由哪裏來？']], 'Because 開頭，一定在答 why。'],
      ['*To see the sun come up*.', '為了看日出。', [['Why did you start at midnight?', '你們為什麼半夜出發？'], ['When does the sun set?', '太陽什麼時候下山？'], ['What did you eat at the top?', '你們在山頂吃了什麼？']], 'To 加動作，是說「為了什麼」：也是答 why。'],
      ['*Yes, once*. I cried all the way down.', '有，一次。我一路哭着下山。', [['Have you ever given up?', '你試過放棄嗎？'], ['How do you get down?', '你怎樣下山？'], ['Who was crying?', '誰在哭？']], 'Yes 開頭，加上次數：問的是「有沒有試過」。'],
      ['It was *cold, dark and very loud*.', '又冷又黑，還很吵。', [['What was the cave like?', '那個山洞是怎樣的？'], ['Do you like the cave?', '你喜歡那個山洞嗎？'], ['Who found the cave?', '誰發現那個山洞？']], 'What … like? 問的是「怎樣的」，不是喜不喜歡。'],
      ['We slept *in a small wooden hut*.', '我們睡在一間小木屋。', [['Where did you spend the night?', '你們在哪裏過夜？'], ['How did you sleep?', '你睡得好嗎？'], ['Who built the hut?', '小屋是誰建的？']], '答案是地方：where。'],
      ['*My father*. He took me up when I was six.', '我爸爸。我六歲時他帶我上去。', [['Who taught you to climb?', '誰教你爬山？'], ['How old is your father?', '你爸爸幾歲？'], ['When did you stop climbing?', '你什麼時候不再爬山？']], '答案是一個人：who。']] }
  });

  /* ═════ 第 88 站 天空 ═════ */
  S(88, {
    st: { n: '天空', can: '看得懂機艙安全卡，聽得懂機長說什麼；讀飛行故事，也知道飛機出了什麼事', st: [92], art: 's88',
      more: ['同一個字，在天上和地上不同', '數字、時間對不上，就是破綻', '答案不完整？先補回問題'] },
    tr: { n: '字頭說大小', idea: '有些字頭在說大小和程度：mini、micro 是小，mega 是大，super、ultra、hyper 是「超過、非常」，sub 是「在下面」。遮住字頭，看後面那個字，再放大或者縮小。',
      ex: ['The plane is *supersonic*: it flies faster than sound.', 'sonic 是聲音，super 是超過：比聲音還要快。', 'faster than sound'],
      l: [
        { n: '大和小', s: [
          ['Tokyo is a *megacity*, with more than thirty million people.', '東京是超級大城市，有三千多萬人。', ['超大的城市', '小鎮', '空城'], 'more than thirty million people', 'mega 是非常大，city 是城市。'],
          ['Ten of us fitted into the *minibus*.', '我們十個人坐進了小巴。', ['小巴', '單車', '火車'], 'Ten of us', 'mini 是小，bus 是巴士。'],
          ['He took a *mini-break*: only two nights by the sea.', '他放了一個短假，只在海邊住兩晚。', ['很短的假期', '長假', '小意外'], 'only two nights', 'break 是休息，mini 是小小的。'],
          ['A *microchip* smaller than my nail runs the whole camera.', '一塊比指甲還小的晶片，控制整部相機。', ['微型晶片', '大薯條', '電池'], 'smaller than my nail', 'micro 是微小，chip 是小片。'],
          ['The *superstar* cannot walk down a street without a crowd.', '那個巨星一上街，就有一大羣人圍着。', ['巨星', '太陽', '新人'], 'without a crowd', 'star 是明星，super 是超級。'],
          ['They sell everything here, from fish to TVs: it is a *hypermarket*.', '這裏什麼都賣，由魚到電視都有，是一間特大超市。', ['特大的超市', '小攤子', '魚市場'], 'They sell everything here', 'hyper 比 super 還要大。']] },
        { n: '超過和不足', s: [
          ['It was a *subzero* night, and the lake turned to ice.', '那晚在零度以下，湖水結了冰。', ['零度以下的', '很暖的', '很長的'], 'turned to ice', 'sub 是在下面，zero 是零。'],
          ['His ears are *hypersensitive*: a dropped pin wakes him.', '他的耳朵極敏感，掉一枝針也會弄醒他。', ['過分敏感', '完全聽不見', '很漂亮'], 'a dropped pin wakes him', 'hyper 是過分，sensitive 是敏感。'],
          ['The new laptop is *ultra-light*; I forgot it was in my bag.', '新電腦極輕，我忘了它在袋裏。', ['極輕的', '極光亮的', '極貴的'], 'forgot it was in my bag', 'ultra 是極，light 在這裏是輕。'],
          ['Read the *subtitles* if you cannot follow the words.', '聽不懂的話，就看字幕。', ['下面的字幕', '大標題', '結局'], 'cannot follow the words', 'sub 是在下面，title 是字：在畫面下面的字。'],
          ['She has *superhuman* patience: she answered him forty times.', '她的耐性超乎常人，回答了他四十次。', ['超乎常人的', '很普通的', '一點也沒有的'], 'answered him forty times', '超過一個人能做到的。'],
          ['The *submarine* stayed under the waves for a month.', '那艘潛艇在水裏留了一個月。', ['潛艇', '飛機', '帆船'], 'under the waves', 'sub 是在下面，marine 是海：在海下面走的船。']] }] },
    tx: [
      { k: 'cabin', t: '安全須知卡', from: 'BLUEWING AIR', head: 'For Your Safety', no: 'Please read, even if you fly every week.', heads: ['Seat belt', 'Oxygen mask', 'Life vest', 'Getting out'], b: `
V Push|O the two ends|A together|M until they click.=把兩端推在一起，直到「咔」一聲。
V Keep|O the belt|C *fastened*|M whenever you are in your seat.=只要坐在座位上，就要扣好安全帶。

M If a mask drops from above,|V pull|O it|A towards you.=面罩由上面跌下來的話，把它拉向自己。
V Put on|O your own mask|M before you help anyone else.=先戴好自己的，再幫別人。

S It|V is|A under your seat.|V Slip|O it|A over your head|- and|V tie|O it|M at the side.=在你座位下面。套過頭，在旁邊綁好。
V Do not *blow* it up|M until you are outside the plane.=離開飛機之前，不要吹脹它。

V Find|O the two *nearest* exits|M now.|S One|V may be|A behind you.=現在就找最近的兩個出口，可能在你後面。
V Leave|O everything|A behind.|S No bag|V is worth|O a life.=什麼都不要拿。沒有一個袋比得上一條命。`,
        w: [['fastened', 3, ['扣好', '加快', '鬆開'], 'the belt|in your seat', '坐着的時候，安全帶要扣着。'], ['blow', 25, ['吹脹（和 up 一起）', '吹走', '洗乾淨'], 'until you are outside', '救生衣要有氣才會浮。出了機門才吹。'], ['nearest', 14, ['最近的', '最新的', '最大的'], 'One may be behind you', 'near 是近，-est 是最。']],
        q: [['面罩跌下來，先替誰戴？', '自己', '身邊的小孩', '機組人員', 3], ['救生衣什麼時候吹脹？', '離開飛機之後', '坐下的時候', '一拿到手', 5], ['離開時可以帶什麼？', '什麼都不要帶', '小袋', '護照和大衣', 7]] },
      { k: 'talk', t: '14A 和 14B', av: 'f1', pic: 'plane heart', vo: 'fm', b: `
A>- Excuse me.|S You|V 're holding|O my hand.=不好意思，你在握着我的手。
B>- Oh!|- Sorry.|S I|V *hate* flying.=啊！對不起，我很怕坐飛機。
A>S We|V haven't *taken off*|M yet.=我們還未起飛呢。
B>S That|V 's|C the worst part.|S What|V was|S that noise?=這是最可怕的部分。那是什麼聲音？
A>S A man|V opened|O his crisps.=有個人打開薯片。
B>- And that?=那這個呢？
A>S That|V was|C you.=那是你。
B>S My wife|V says|N it's safer than driving.=我太太說，這比開車還安全。
A>S She|V 's|C right.|- Is|S she|A on this *flight*?=她說得對。她也在這班機嗎？
B>- No.|S She|V took|O the train.=不，她坐火車去了。`,
        w: [['hate', 34, ['很不喜歡', '很喜歡', '戴帽'], 'the worst part', '他抓住人家的手，還說最可怕：很怕、很討厭。'], ['taken off', 25, ['起飛', '脫下', '拿走'], 'flying', '說飛機，off 是離開地面。'], ['flight', 14, ['這班飛機', '打架', '燈'], 'She took the train', 'fly 變名詞：一班飛機。']],
        q: [['飛機現在在哪裏？', '還在地面', '在海上', '剛剛降落', 2], ['那些聲音是什麼？', '薯片和他自己', '引擎壞了', '太太打電話來', 6], ['好笑在哪裏？', '太太說安全，自己卻坐火車', '太太也怕薯片', '他其實是機師', 9]] },
      { k: 'news', t: '不停站十一日的鳥', head: 'Eleven Days Without Landing', pic: 'bird globe', b: `
M In October 2022,|S a young bird known only as B6|V left|O Alaska.=2022 年 10 月，一隻只叫 B6 的小鳥離開阿拉斯加。
S It|V weighed|C less than a bag of sugar.=牠比一包糖還要輕。
S It|V was|C only a few months old,|- and|S nobody|V had shown|I it|O the way.=牠只有幾個月大，沒有誰教過牠怎樣走。

M Eleven days later,|S it|V *landed*|A in Tasmania, Australia.=十一日後，牠在澳洲塔斯曼尼亞降落。
S It|V had flown|O 13,560 kilometres|M *without a break*:|C the longest non-stop flight ever recorded for a bird.=牠不停地飛了 13,560 公里：是有紀錄以來，鳥類最長的不停站飛行。

S The bird|V is|C a bar-tailed godwit.|S It|V cannot rest|A on the sea,|M because its *feathers* are not waterproof.=這種鳥叫斑尾塍鷸。牠不可以在海上休息，因為羽毛不防水。
M Before the trip|S it|V eats|M until it is almost round.=出發前，牠會吃到差不多圓滾滾。
S Then|S its stomach|V shrinks|N to make room for fuel.=然後，牠的胃會縮小，騰出位置放「燃料」。

S Scientists|V followed|O B6|M by a tiny satellite tag.=科學家靠一個很小的衞星追蹤器跟着 B6。
S It|V weighed|C as much as a small coin.=它和一個小硬幣一樣重。`,
        w: [['landed', 8, ['降落', '買了地', '迷路'], 'It had flown', '飛了十一日，終於落到地上。'], ['without a break', 7, ['完全沒有停', '沒有打破', '沒有吃早餐'], 'non-stop', '後面換個字再說一次：不停站。'], ['feathers', 81, ['羽毛', '翅膀的骨', '腳'], 'not waterproof', '鳥身上會濕的東西：羽毛。']],
        q: [['這次飛行最厲害的是什麼？', '中途完全沒有停', '飛得最高', '載着人', 4], ['牠為什麼不可以在海上休息？', '羽毛會濕透', '海裏有鯊魚', '牠不喜歡水', 5], ['科學家怎樣知道牠在哪裏？', '用衞星追蹤器', '坐船跟着牠', '有人打電話來', 8]] },
      { k: 'pa', t: '機長廣播', from: 'FLIGHT 218', head: 'YOUR CAPTAIN SPEAKING', pic: 'plane cloud', vo: 'm', b: `
- Good evening.|S This|V is|C your captain.=各位晚安，我是機長。
S We|V are flying|A at 38,000 feet,|- and|S the sky|V is|C clear.=我們在三萬八千呎高空，天氣晴朗。
S There|V may be|O some *turbulence*|A over the mountains.=飛過山脈時，可能會有點顛簸。

S It|V feels|C bad,|- but|S it|V is|C only *bumpy* air,|D like a road with holes in it.=感覺不好受，但只是空氣不平，像有洞的馬路。
V Please go back|A to your seats.=請各位返回座位。

S We|V are|C forty minutes late,|- but|S we|V have|O a strong wind behind us.=我們遲了四十分鐘，不過有強風在後面推着。
S I|V hope|N to *make up* most of that time.=我希望可以追回大部分時間。
- Finally,|M if you look out on the left,|S you|V will see|O the lights of my house.=最後，望向左邊，你會見到我家的燈光。
S My wife|V is waving.=我太太正在揮手。`,
        w: [['turbulence', 5, ['氣流顛簸', '日落', '音樂'], 'bumpy air', '下面解釋了：不平的空氣。'], ['bumpy', 28, ['凹凸不平的', '乾淨的', '很冷的'], 'like a road with holes in it', '像有洞的路：車會跳上跳下。'], ['make up', 25, ['追回', '化妝', '編造'], 'late|a strong wind behind us', '遲了四十分鐘，有順風：把失去的時間補回來。']],
        q: [['乘客現在要做什麼？', '返回座位', '看窗外的山', '穿救生衣', 4], ['為什麼可以追回時間？', '後面有強風', '不停站', '換了機師', 5], ['左邊的燈光是什麼？', '機長的家', '機場', '另一架飛機', 7]] },
      { k: 'feat', t: '過關：沒有油的飛機', from: 'CLOSE CALLS', head: 'The Jet That Became a Glider', sub: 'One wrong number. Two quiet engines. Twelve kilometres above the ground.', by: 'Dan Okafor', pic: 'gimliair', pull: 'The cockpit went dark.', b: `
M In July 1983,|S an almost new Air Canada jet|V was flying|A across Canada|A with sixty-nine people on board.=1983 年 7 月，加拿大航空一架差不多全新的客機，載着六十九人飛越加拿大。
M Halfway there,|S both engines|V stopped.=去到一半，兩個引擎都停了。
S The plane|V had *run out of* fuel.=飛機用光了燃油。

S Canada|V was changing|M from pounds to kilograms|M at that time.=當時，加拿大正由磅改用公斤。
S The ground crew|V had used|O the old number|M by mistake,|- and|S the tanks|V were|C less than half full.=地勤人員誤用了舊數字，油缸裝了不夠一半。

S The *cockpit*|V went dark.=駕駛室漆黑一片。
M By luck,|S Captain Bob Pearson|V flew|O gliders|M at the weekend.=幸好，機長 Bob Pearson 週末會開滑翔機。
S He|V knew|O an old air base|A near the town of Gimli|- and|V turned|A towards it.=他知道 Gimli 鎮附近有一個舊空軍基地，就轉向那邊。

S What he did not know|V was|N that the runway was now a racetrack, and that it was family day.=他不知道的是，那條跑道已經變成賽車場，當日還是家庭日。
S Families|V were camping|A beside it.|S Two boys|V were riding|O bikes|A on the runway.=一家大小在旁邊露營，兩個男孩在跑道上踩單車。
S A plane without engines|V makes|O almost no noise.=沒有引擎的飛機，幾乎沒有聲音。
S The boys|V looked up|- and|V rode for their lives.=男孩抬頭一看，拼命地踩。

S The front wheels|V *gave way*,|- and|S the nose|V slid|A along the ground.=前輪撐不住，機頭貼着地面滑行。
S It|V stopped|A a short way from the crowd.=它在人羣不遠處停下來。
S Everyone|V walked away.|S The plane|V was repaired|- and|V flew|M for almost twenty-five more years.=所有人都平安離開。飛機修好之後，再飛了差不多二十五年。`,
        w: [['run out of', 7, ['用光了', '跑出去', '發明了'], 'both engines stopped', '沒有油，引擎才會停。'], ['cockpit', 32, ['駕駛室', '廁所', '雞籠'], 'Captain', '機長坐的地方。'], ['gave way', 25, ['撐不住，塌了', '讓路', '送出去'], 'the nose slid along the ground', '前輪塌了，機頭才會碰到地面。']],
        q: [['飛機為什麼沒有油？', '用錯了單位計算', '油缸穿了', '有人偷油', 4], ['機長為什麼做得到？', '他平時會開滑翔機', '他用電腦降落', '他常常去 Gimli 賽車', 6], ['跑道上有什麼人？', '兩個踩單車的男孩', '軍人', '沒有人', 9]] }
    ],
    wd: [
      { n: '飛機上', w: ['cockpit|A|駕駛室|Nobody may enter the cockpit.|任何人不可以進入駕駛室。', 'seat belt|O|安全帶|Is your seat belt on?|你扣好安全帶了嗎？', 'overhead locker|O|座位上的行李櫃|Mind your head on the overhead locker.|小心頭，不要撞到行李櫃。', 'emergency exit|A|緊急出口|My seat is by the emergency exit.|我坐在緊急出口旁邊。', 'cabin crew|S|機艙服務員|Ask the cabin crew for a blanket.|向機艙服務員要一張毛毯。', 'runway|A|跑道|A dog was on the runway.|有一隻狗在跑道上。', 'window seat|O|窗口位|I always ask for a window seat.|我總是要窗口位。', 'tray table|O|座位小桌板|Please close your tray table.|請收起小桌板。'] },
      { n: '飛行的動作', w: ['land|V|降落；陸地|We land in ten minutes.|我們十分鐘後降落。', 'glide|V|滑翔|Big birds glide for hours.|大鳥可以滑翔幾小時。', 'hover|V|停在半空|A drone can hover over one spot.|無人機可以停在同一點上空。', 'crash|V|墜毀；相撞|Paper planes crash all the time.|紙飛機常常墜毀。', 'circle|V|盤旋；圓圈|We had to circle the airport.|我們要在機場上空盤旋。', 'flap|V|拍翼|Ducks flap their wings very fast.|鴨子拍翼拍得很快。', 'migrate|V|遷徙|These birds migrate every autumn.|這些鳥每年秋天遷徙。', 'fasten|V|扣好|Fasten your belt, please.|請扣好安全帶。'] },
      { n: '天上飛的', w: ['pilot|S|機師|The pilot thanked us.|機師多謝我們。', 'helicopter|O|直升機|The helicopter landed on the roof.|直升機降落在屋頂。', 'hot-air balloon|O|熱氣球|We ate breakfast in a hot-air balloon.|我們在熱氣球上吃早餐。', 'parachute|O|降落傘|The parachute opened at last.|降落傘終於打開了。', 'drone|O|無人機|My neighbour\'s drone is in our tree.|鄰居的無人機在我們的樹上。', 'kite|O|風箏|The kite is higher than the tower.|風箏比那座塔還高。', 'feather|O|羽毛|A white feather fell on my book.|一條白色羽毛掉在我的書上。', 'eagle|S|鷹|An eagle built its nest up there.|一隻鷹在上面築了巢。'] },
      { n: '坐飛機的麻煩', w: ['turbulence|O|氣流顛簸|There was some turbulence.|有點顛簸。', 'jet lag|O|時差反應|I was awake at three with jet lag.|因為時差，我三點就醒了。', 'layover|O|轉機等候|We have a six-hour layover in Doha.|我們要在多哈等六小時轉機。', 'baggage claim|A|行李認領處|Meet me at baggage claim.|在行李認領處等我。', 'boarding gate|A|登機閘口|The boarding gate has changed.|登機閘口改了。', 'thunderstorm|S|雷暴|A thunderstorm closed the airport.|雷暴令機場關閉。', 'bumpy|C|顛簸不平的|It was a bumpy landing.|降落時很顛簸。', 'nonstop|C|不停站的|Is it a nonstop flight?|是不停站的航班嗎？'] }
    ],
    bl: { t: '天上的字', tip: ['先看說的是人、是機、還是鳥', '同一個動作，放在不同主角身上，中文會變。land 的中心是「到了地上」：飛機到了地上，是降落；船上的人說 land，是陸地。'], s: [
      ['land', '腳踏得到的地面', 'glyphland', ['After ten days at sea, they saw *land*.', '在海上十日之後，他們看見陸地。', '陸地', '降落', '海鳥', '海以外，踏得到的地方：陸地。'], ['We will *land* at six.', '我們六點降落。', '降落', '陸地', '起飛', '由天上回到地面：降落。']],
      ['circle', '圓圈', 'clock', ['Draw a *circle* around the right answer.', '在正確答案外面畫一個圈。', '圓圈', '盤旋', '三角形', '圓的形狀：圓圈。'], ['The planes *circle* until it is their turn.', '飛機會盤旋，直到輪到它們。', '盤旋', '圓圈', '降落', '在天上一直畫圈：盤旋。']],
      ['board', '一塊板', 'plane', ['Write your name on the *board*.', '把你的名字寫在板上。', '板', '登上', '門', '一塊平的東西：板。'], ['Families may *board* first.', '有小孩的家庭可以先登機。', '登上（飛機、船）', '木板', '付款', '踏上甲板：登上船或者飛機。']]] },
    fl: { t: '飛行紀錄', tip: ['看住數字、時間和次序', '先後次序是最常見的破綻：未起飛，就不會在雲上面；已經降落，就不會再顛簸。讀的時候，在腦裏放一條時間線。'], s: [
      ['FLIGHT NOTES', [['Below us I can see the clouds.', '我看見雲在我們下面。'], ['We are still waiting on the runway.', '我們還在跑道上等。'], ['There are nine planes in front of us.', '前面還有九架飛機。'], ['The captain says it will take an hour.', '機長說要等一小時。']], 0, ['Out of the window I can see rabbits.', '窗外，我看見兔子。'], '還在跑道上，雲不會在你下面。'],
      ['MY FIRST SOLO', [['Today I flew alone for the first time.', '今天我第一次獨自飛行。'], ['My teacher sat next to me.', '老師坐在我旁邊。'], ['She watched me from the ground.', '她在地面看着我。'], ['I landed with only one bounce.', '我降落時，只彈了一下。']], 1, ['My teacher only waved to me.', '老師只是向我揮揮手。'], '獨自飛行，老師在地面，不會坐在旁邊。'],
      ['THE LONG FLIGHT', [['The flight is eleven hours long.', '這班機要飛十一小時。'], ['It leaves at eight in the evening.', '晚上八點起飛。'], ['It is dark for most of the way.', '大部分時間都是黑夜。'], ['We arrive after only two hours.', '我們兩小時後就到。']], 3, ['We arrive in time for breakfast.', '我們到達時，剛好吃早餐。'], '十一小時的航班，不會兩小時就到。'],
      ['A BIRD\'S YEAR', [['These birds spend the summer here.', '這些鳥在這裏過夏天。'], ['In autumn they fly south.', '秋天，牠們向南飛。'], ['In winter our lake is full of them.', '冬天，我們的湖滿是這種鳥。'], ['They come back in April.', '四月，牠們會回來。']], 2, ['In winter our lake is quiet.', '冬天，我們的湖很安靜。'], '秋天已經飛走，冬天不會在這裏。'],
      ['THE BALLOON', [['A hot-air balloon has no engine.', '熱氣球沒有引擎。'], ['It goes where the wind goes.', '風去哪裏，它就去哪裏。'], ['The pilot can only go up or down.', '駕駛的人只可以控制上落。'], ['So it always lands exactly where he wants.', '所以它總是停在他想要的地方。']], 3, ['So nobody knows where it will land.', '所以沒有人知道它會在哪裏降落。'], '方向由風決定，不可能次次停在想要的地方。'],
      ['LOST BAG', [['My bag did not arrive with me.', '我的行李沒有跟我一起到。'], ['All my clothes were in it.', '我所有衣服都在裏面。'], ['I changed into a clean shirt from my bag.', '我從行李拿了件乾淨襯衫換上。'], ['It came two days later, by taxi.', '兩日後，它坐的士來了。']], 2, ['I wore the same shirt for two days.', '同一件襯衫，我穿了兩日。'], '行李還未到，拿不到裏面的衣服。']] },
    qs: { t: '機長的回答', tip: ['答案很短？補回問題就懂', '人回答時，常常只說重點：「Thirty-eight thousand feet.」知道他在答「多高」，你就看得明。'], s: [
      ['*Thirty-eight thousand feet*.', '三萬八千呎。', [['How high are we?', '我們在多高？'], ['How many people are on board?', '機上有多少人？'], ['How much is the ticket?', '機票多少錢？']], 'feet 在這裏是呎：說高度，how high。'],
      ['*Not until we land*, sorry.', '對不起，要等到降落之後。', [['When can I use my phone?', '我什麼時候可以用手機？'], ['Where is my phone?', '我的手機在哪裏？'], ['Whose phone is ringing?', '誰的手機在響？']], 'not until 是「要等到…才」：答的是時間。'],
      ['*The chicken*, please.', '雞肉，謝謝。', [['Chicken or fish?', '雞還是魚？'], ['Are you hungry?', '你餓嗎？'], ['Is there any fish left?', '還有魚嗎？']], '由兩樣裏面選一樣：問的是「A 還是 B」。'],
      ['*By train*. I hate flying.', '坐火車。我很怕坐飛機。', [['How will you get there?', '你會怎樣去那裏？'], ['When will you get there?', '你什麼時候到？'], ['Why do you like trains?', '你為什麼喜歡火車？']], 'by 加交通工具：答的是「怎樣去」。'],
      ['It was *the best landing of my life*.', '那是我一生最好的一次降落。', [['How was the landing?', '降落得怎樣？'], ['Where did you land?', '你在哪裏降落？'], ['Who landed the plane?', '是誰把飛機降落的？']], '在說好不好：how was。'],
      ['*Fourteen C*. It is on your left.', '十四 C，在你的左邊。', [['Where is my seat?', '我的座位在哪裏？'], ['Is this seat free?', '這個座位有人嗎？'], ['Can I change my seat?', '我可以換座位嗎？']], '號碼加上「在左邊」：答的是地方。']] }
  });
})(window.ENG_ROUTE);
/* 第 89、90 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.blooms[n] = m.bl; R.flaws[n] = m.fl; R.asks[n] = m.qs; };

  /* ═════ 第 89 站 考古 ═════ */
  S(89, {
    st: { n: '考古', can: '看得懂博物館和考古新聞：東西有多舊、用來做什麼、在哪裏找到；也分得出真品和複製品', st: [93], art: 's89',
      more: ['字也有歷史：由最原本的意思想起', '年份對不上，就是假的', '答案說用途，他問的是用來做什麼'] },
    tr: { n: '字頭說前後', idea: '字頭也會說時間：pre- 和 fore- 是「在之前」，post- 是「在之後」。先看後面那個你認識的字，再放在它的前面或者後面。',
      ex: ['*Prehistoric* people painted on cave walls long before anyone could write.', 'pre 是之前，history 是有文字的歷史：文字出現之前。', 'long before anyone could write'],
      l: [
        { n: '在之前', s: [
          ['You must *prepay*: no money, no ticket.', '你要先付錢，沒付錢就沒有票。', ['先付錢', '退錢', '排隊'], 'no money, no ticket', 'pre 是之前，pay 是付錢。'],
          ['Nobody *foresaw* the storm, so we had no coats.', '沒有人預料到風暴，所以我們沒帶大衣。', ['預先想到', '走過去看', '忘記'], 'we had no coats', 'fore 是之前，saw 是看見：事前已經看見。'],
          ['My *forefathers* built this house 200 years ago.', '我的祖先二百年前建了這間屋。', ['祖先', '四個爸爸', '鄰居'], '200 years ago', '在爸爸之前的爸爸：祖先。'],
          ['The baby was *premature*: she came six weeks early.', '嬰兒早產，早了六個星期。', ['早產的', '很重的', '遲來的'], 'six weeks early', 'mature 是成熟，pre 是之前：未夠月就出生。'],
          ['We saw a *preview* of the film a week before it opened.', '電影上映前一星期，我們看了預先放映。', ['預先放映', '大結局', '海報'], 'a week before it opened', 'pre 是之前，view 是看：預先看。'],
          ['She is on *pre-wedding* leave, with a hundred things to do before Saturday.', '她在放婚前假，星期六之前有一百件事要做。', ['結婚之前的', '離婚的', '婚後的'], 'before Saturday', 'pre 是之前：婚禮之前。']] },
        { n: '在之後', s: [
          ['*Post-war* Britain had to build a million new homes.', '戰後，英國要建一百萬個新家。', ['戰後的', '戰前的', '郵局的'], 'build a million new homes', 'post 是之後。戰爭毀了房子，之後要重建。'],
          ['They *postponed* the wedding until spring.', '他們把婚禮推遲到春天。', ['推遲', '提早', '取消'], 'until spring', 'post 是之後：放到後面的日子。'],
          ['Her last book came out *posthumously*, a year after she died.', '她最後一本書在死後一年才出版。', ['在死後', '在早上', '在郵局'], 'a year after she died', '人不在了，書才出來。'],
          ['He added a *postscript* under his name: "I forgot to say thank you."', '他在名字下面加了一句附言：「我忘了說多謝。」', ['信尾加寫的話', '一張郵票', '一個信封'], 'under his name|I forgot to say', 'post 是之後，script 是寫。縮寫就是 P.S.。'],
          ['After four years of university, she took a *postgraduate* course.', '讀完四年大學，她再讀研究院課程。', ['大學畢業後再讀的', '小學的', '學駕駛的'], 'After four years of university', 'graduate 是畢業，post 是之後。'],
          ['The *aftermath* of the flood was mud and broken chairs.', '水災之後，只剩下泥和爛椅子。', ['之後的情況', '數學課', '起因'], 'mud and broken chairs', 'after 是之後：事情過去之後留下的樣子。']] }] },
    tx: [
      { k: 'digs', t: '考古筆記', from: 'FIELD NOTES', head: 'Trench 4, Low Hill', no: 'Day 12. Dry and windy.', key: ['grass', 'black layer', 'the pot', 'a surprise'], by: 'R. Amin', b: `
S We|V have dug|A down|A to 1.6 metres.=我們挖到 1.6 米深了。
S Each *layer*|V is|C older|M than the one above it.=每一層都比上面那層古老。
S The third one|V is|C black.|S There|V was|S a fire here.=第三層是黑色的，這裏曾經起火。

S We|V found|O a pot,|D broken into nineteen pieces.=我們找到一個罐，碎成十九塊。
S Someone|V had already *mended*|O it|M once,|M with small iron pins.=以前已經有人用小鐵釘修補過它。
S They|V must have loved|O it.=他們一定很愛這個罐。

A Next to it|V was|S a child's *footprint*|A in the old mud.=旁邊的舊泥上，有一個小孩的腳印。
S It|V is|C 1,800 years old,|- and|S it|V is|C the same size as my daughter's.=它有一千八百年歷史，和我女兒的腳一樣大。
S Nobody|V spoke|M for a while.=好一會兒，沒有人說話。`,
        w: [['layer', 81, ['一層', '一個人', '一把刀'], 'the one above it', '泥土一層蓋一層：越深越古老。'], ['mended', 80, ['修補', '打破', '賣掉'], 'with small iron pins', '用鐵釘把碎片連回去：修好它。'], ['footprint', 82, ['腳印', '鞋店', '照片'], 'in the old mud', 'foot 是腳，print 是印。']],
        q: [['第三層為什麼是黑色？', '那裏曾經起火', '泥土濕了', '有人倒墨水', 2], ['怎樣知道以前的人很愛那個罐？', '他們修補過它', '它是金做的', '上面有名字', 4], ['為什麼沒有人說話？', '腳印令他們很感動', '太累了', '他們在吵架', 7]] },
      { k: 'talk', t: '貓用的碗', av: 'boss', pic: 'bowl cat', vo: 'fm', b: `
B>S It|V was|C my grandmother's.|S The cat|V eats|A from it.=這是我外婆的，貓用它吃飯。
A>- The cat?=貓？
B>S He|V likes|O the blue fish at the bottom.=牠喜歡碗底那條藍色的魚。
A>- Madam,|S this bowl|V is|C four hundred years old.=太太，這個碗有四百年歷史。
B>- Oh!|- Is|S it|C *worth* anything?=啊！它值錢嗎？
A>S I|V would say|O thirty thousand pounds.=我會說，三萬英鎊。
B>- Even|M with that *crack* in it?=就算有那條裂縫？
A>M Without it,|S we|V would be talking|A about sixty.=沒有裂縫的話，就是六萬。
B>- What|V should|S I|V do?=我應該怎樣做？
A>V *Insure*|O it.|V Wrap|O it|A in something soft.=替它買保險，再用柔軟的東西包好。
B>- And|S what|V do|S I|V tell|I the cat?=那我怎樣跟貓說？`,
        w: [['worth', 26, ['值（多少錢）', '寫了字', '很重'], 'thirty thousand pounds', '回答是一個價錢，問的就是值不值錢。'], ['crack', 24, ['裂縫', '笑話', '一條魚'], 'Even with that', '沒有它就值六萬：它令碗不值錢，是一條裂縫。'], ['Insure', 32, ['買保險', '賣掉', '洗乾淨'], 'Wrap it in something soft', '這麼貴的東西，既要包好，也要防萬一。']],
        q: [['那個碗現在用來做什麼？', '給貓吃飯', '放水果', '養金魚', 0], ['它為什麼不值六萬？', '有一條裂縫', '太新了', '貓弄髒了', 7], ['專家叫她怎樣做？', '買保險，包好它', '立即賣掉', '繼續給貓用', 9]] },
      { k: 'news', t: '挖井挖到一支軍隊', head: 'They Were Digging for Water', pic: 'spadex helmet', b: `
M In March 1974,|S farmers near Xi'an, China,|V were digging|O a *well*.=1974 年 3 月，中國西安附近的農民在挖井。
S It|V had not rained|M for a long time.=很久沒有下雨了。
S They|V did not find|O water.|S They|V found|O a head.=他們沒有找到水，卻找到一個頭。
S It|V was made|M of *clay*,|- and|S it|V had|O a face.=它是陶土做的，有一張臉。

M For many years,|S people there|V had dug up|O bits of old pots|- and|V thought nothing|M of it.=多年來，那裏的人不時挖到陶片，從不當一回事。
M This time|S experts|V came|- and|V looked.=這次，專家來看了。
A Under the field|V stood|S an army:|N thousands of soldiers, each with a different face.=田地下面站着一支軍隊：幾千個士兵，每個的臉都不同。
S They|V had guarded|O the tomb of China's first emperor|M for 2,200 years.=他們守護秦始皇的陵墓，已經二千二百年。

S The soldiers|V were once|C red, blue, green and purple.=士兵身上本來有紅、藍、綠、紫的顏色。
M When one is dug up,|S the old paint|V can *peel off*|M in only four minutes.=一挖出來，舊油漆可以在四分鐘內剝落。
S So|S most of the army|V is still|A under the ground,|M waiting for better science.=所以，大部分軍隊仍在地下，等待更好的技術。`,
        w: [['well', 8, ['井', '很好', '牆'], 'did not find water', '在地上挖，為了找水：不是「很好」，是井。'], ['clay', 32, ['陶土', '黃金', '玻璃'], 'bits of old pots', '和舊陶片是同一種東西。'], ['peel off', 25, ['剝落', '變亮', '煮熟'], 'the old paint', 'off 是離開：油漆離開了士兵。']],
        q: [['農民本來在找什麼？', '水', '士兵', '黃金', 0], ['士兵本來是怎樣的？', '有很多顏色', '全身灰色', '沒有臉', 8], ['為什麼大部分還在地下？', '怕顏色剝落', '沒有錢挖', '農民反對', 10]] },
      { k: 'mail', t: '博物館的回信', from: 'Dr Ruth Abbot', sub: 'RE: Is my stone a dinosaur egg?', pic: 'egg leaf', b: `
- Dear Leo,=親愛的 Leo：
- Thank you|M for your stone,|- and|M for the drawing of the dinosaur.=多謝你的石頭，還有那幅恐龍畫。
S Three of us|V *examined*|O it|M this morning|M under a strong light.=今早，我們三個人在強光下仔細看過它。
S I|V am afraid|N it is not an egg.|S It|V is|C a stone|D that looks like one.=恐怕它不是蛋，只是一塊很像蛋的石頭。
- However,|V please look|A at the other side.=不過，請你看看另一面。
S Those thin lines|V are|C the *prints* of a plant|D that died 300 million years ago.=那些細紋，是一棵三億年前死去的植物留下的印。
S That|V is|C older|M than any dinosaur.=這比任何恐龍都要古老。
S We|V would like|N to *display* it for a year, with your name on the card.=我們想展出它一年，牌子上會寫你的名字。
M After that|S you|V may have|O it|A back,|M unless your mother would like us to keep it.=之後你可以拿回去，除非你媽媽想我們留着它。
- Yours sincerely,|- Ruth Abbot=Ruth Abbot 敬上`,
        w: [['examined', 32, ['仔細檢查', '考試', '丟掉'], 'under a strong light', '三個人在強光下看一塊石頭：仔細檢查。'], ['prints', 8, ['留下的印', '打印機', '種子'], 'thin lines', '植物壓在石頭上，留下細紋。'], ['display', 32, ['展出', '賣掉', '藏起來'], 'with your name on the card', '博物館放東西出來，旁邊有一張牌：展出。']],
        q: [['那塊石頭是恐龍蛋嗎？', '不是', '是', '他們看不出', 3], ['石頭另一面有什麼？', '植物留下的印', '一隻小蟲', '一個名字', 5], ['博物館想怎樣做？', '展出一年', '買下來', '把它切開', 7]] },
      { k: 'feat', t: '過關：不能呼吸的山洞', from: 'LOST AND FOUND', head: 'The Cave That Could Not Breathe', sub: 'Four boys found it. Then the whole world came to look.', by: 'Celine Roy', pic: 'lascaux', pull: 'They only breathed.', b: `
M In September 1940,|S a teenager named Marcel|V was walking|A in the woods in the south-west of France.=1940 年 9 月，少年 Marcel 在法國西南部的樹林裏走。
S One story|V says|N his dog found a hole under a fallen tree.=有一種說法是，他的狗在一棵倒下的樹下找到一個洞。
M A few days later|S he|V came back|M with three friends and a lamp.=幾天後，他帶着三個朋友和一盞燈回來。
S They|V made|O the hole|C bigger|- and|V *slid*|A down into the dark.=他們把洞弄大，滑進黑暗之中。
S Huge bulls and horses|V were running|A across the walls.=巨大的公牛和馬在牆上奔跑。
S The paintings|V were|C about 17,000 years old.=這些畫大約有一萬七千年歷史。

M After the war|S the cave|V was opened|A to *the public*.=戰後，山洞開放了。
S About 1,200 people|V came|M every day.=每天大約有一千二百人來。
S They|V did not touch|O anything.|S They|V only breathed.=他們什麼都沒有碰，只是呼吸。
- But|S their warm, wet breath|V changed|O the air,|- and|S green spots|V began to *spread*|A over the walls.=但是，溫暖潮濕的氣息改變了空氣，綠色斑點開始在牆上蔓延。
M In 1963|S the cave|V was closed.=1963 年，山洞關閉了。

M Twenty years later,|S a careful copy|V opened|A 200 metres away.=二十年後，一個仔細做成的複製品，在二百米外開放。
S People|V still fall silent|A in front of it.=在它面前，人們仍然會靜下來。
S The real horses|V are running|A in the dark again,|M just as they always did.=真正的馬又在黑暗中奔跑，一如從前。`,
        w: [['slid', 54, ['滑下去', '寫下來', '站起來'], 'down into the dark', '由洞口往下，進到黑暗裏：滑下去。'], ['the public', 13, ['大眾', '酒吧', '軍隊'], '1,200 people came', '人人都可以進去看：大眾。'], ['spread', 22, ['蔓延', '消失', '唱歌'], 'green spots began', '空氣變了，斑點越來越多，鋪滿牆。']],
        q: [['男孩在洞裏看見什麼？', '牆上畫了牛和馬', '很多黃金', '一副骨頭', 4], ['山洞為什麼要關閉？', '人的呼吸傷害了牆壁', '洞頂塌下來', '沒有人參觀', 9], ['現在遊客看到的是什麼？', '附近的複製品', '真正的山洞', '只有照片', 11]] }
    ],
    wd: [
      { n: '地下找到的', w: ['tomb|A|墳墓|The tomb has three rooms.|那座墳墓有三間房。', 'skeleton|O|骸骨；骨架|The skeleton is taller than me.|那副骸骨比我還高。', 'treasure|O|寶藏|The real treasure was a letter.|真正的寶藏是一封信。', 'grave|A|墳|There were flowers on the grave.|墳上有花。', 'mummy|S|木乃伊；媽媽|The mummy is behind glass.|木乃伊放在玻璃後面。', 'fossil|O|化石|A child found this fossil.|一個小孩找到這塊化石。', 'vase|O|花瓶|The vase is in forty pieces.|花瓶碎成四十塊。', 'arrowhead|O|箭頭|The arrowhead is still sharp.|那個箭頭仍然鋒利。'] },
      { n: '考古的動作', w: ['uncover|V|揭開；發現|They uncover something new each day.|他們每天都發現新東西。', 'bury|V|埋|Dogs bury bones.|狗會把骨頭埋起來。', 'restore|V|修復|It took two years to restore the painting.|修復那幅畫用了兩年。', 'unearth|V|挖出來|They hope to unearth a whole street.|他們希望挖出一整條街。', 'excavate|V|挖掘（考古）|We excavate only in summer.|我們只在夏天挖掘。', 'donate|V|捐出|She will donate the coins to a museum.|她會把硬幣捐給博物館。', 'crumble|V|碎成粉|Old paper can crumble in your hand.|舊紙會在你手中碎開。', 'piece together|V|拼合起來|We must piece together the story.|我們要把故事拼合起來。'] },
      { n: '人和生物', w: ['archaeologist|S|考古學家|The archaeologist works on her knees.|那個考古學家跪着工作。', 'historian|S|歷史學家|A historian read the old letters.|一個歷史學家讀了那些舊信。', 'emperor|S|皇帝|The emperor was afraid of death.|那個皇帝怕死。', 'villager|S|村民|Every villager helped us.|每個村民都幫我們。', 'slave|S|奴隸|A slave carved this cup.|這個杯是一個奴隸刻的。', 'dinosaur|S|恐龍|No human ever saw a dinosaur.|沒有人類見過恐龍。', 'auctioneer|S|拍賣官|The auctioneer hit the table once.|拍賣官敲了一下桌子。', 'treasure hunter|S|尋寶人|The treasure hunter found a spoon.|尋寶人找到一隻匙羹。'] },
      { n: '真假和價值', w: ['priceless|C|無價的|These notes are priceless to me.|這些筆記對我來說是無價的。', 'intact|C|完整無缺的|The bowl was still intact.|那個碗仍然完整無缺。', 'antique|O|古董|That chair is an antique.|那張椅是古董。', 'replica|O|複製品|The one in the shop is a replica.|店裏那個是複製品。', 'auction|O|拍賣|The auction starts at noon.|拍賣中午開始。', 'layer|O|一層|There is a layer of dust on it.|上面有一層灰塵。', 'bronze|O|青銅|The bell is made of bronze.|這個鐘是青銅造的。', 'artefact|O|古物|Each artefact gets a number.|每件古物都有一個編號。'] }
    ],
    bl: { t: '古物裏的字', tip: ['最老的意思，多數最具體', '一個字最原本的意思，通常是一件看得到的東西。iron 本來是鐵；熨斗用鐵做，後來「熨衣服」也叫 iron。'], s: [
      ['iron', '鐵', 'hammerx', ['They found an *iron* sword.', '他們找到一把鐵劍。', '鐵的', '熨', '木的', '用鐵做的：鐵的。'], ['Please *iron* my shirt for the interview.', '請替我熨好面試穿的襯衫。', '熨', '鐵的', '買', '以前的熨斗是一塊熱鐵：熨。']],
      ['date', '一個日子', 'calendar', ['The *date* on the letter is 3 May 1912.', '信上的日期是 1912 年 5 月 3 日。', '日期', '約會', '地址', '日曆上的一日：日期。'], ['She has a *date* with the man from the museum.', '她和博物館那個男人有約會。', '約會', '日期', '合約', '約好一個日子見面：約會。']],
      ['remains', '留下來的', 'column', ['Only one wall *remains* today.', '今天只剩下一道牆。', '仍然留着', '遺骸', '倒下', '其他都沒有了，它留下來。'], ['The *remains* of a king were found under a car park.', '一個國王的遺骸在停車場下面找到。', '遺骸', '仍然留着', '皇冠', '人死後留下來的：遺骸。']]] },
    fl: { t: '真的還是假的', tip: ['年份和發明，要對得上', '考古學家也用這一招：1820 年的信，不會說到電話。讀到年份，就想想那時候有什麼、沒有什麼。'], s: [
      ['THE COIN', [['We found a silver coin in the mud.', '我們在泥裏找到一枚銀幣。'], ['It has "Made in 2005" on the back.', '背面有「2005 年製造」。'], ['It is about three hundred years old.', '它大約有三百年歷史。'], ['It will go to the city museum.', '它會送去市立博物館。']], 1, ['It has the face of a king on the back.', '背面有一個國王的頭像。'], '三百年前的東西，不會寫着 2005 年。'],
      ['AN OLD LETTER', [['This letter was written in 1820.', '這封信寫於 1820 年。'], ['The paper is thin and brown.', '紙很薄，已經變啡。'], ['He says he will telephone her tomorrow.', '他說明天會打電話給她。'], ['He signs it, "Yours for ever".', '他署名：「永遠屬於你」。']], 2, ['He says he will write again tomorrow.', '他說明天會再寫信。'], '1820 年，電話還未發明。'],
      ['MUSEUM RULES', [['Please do not touch the pots.', '請勿觸摸陶罐。'], ['Feel free to pick them up.', '歡迎隨便拿起來看。'], ['They are very easy to break.', '它們很容易打破。'], ['Photos are fine without flash.', '不開閃光燈就可以拍照。']], 1, ['Please stay behind the yellow line.', '請留在黃線後面。'], '不准碰，又叫你隨便拿起來：對不上。'],
      ['THE GRAVE', [['She was only about six years old.', '她只有大約六歲。'], ['She was buried with her three children.', '她和三個孩子葬在一起。'], ['Her hair was already grey.', '她的頭髮已經灰白。'], ['There was a cup in her hand.', '她手裏有一個杯。']], 0, ['She was about sixty years old.', '她大約六十歲。'], '有三個孩子，頭髮灰白，不會是六歲。'],
      ['THE DARK ROOM', [['The room had no windows at all.', '那間房完全沒有窗。'], ['Our lamps were the only light.', '我們的燈是唯一的光。'], ['The air smelled of old dust.', '空氣有舊灰塵的氣味。'], ['Sunlight came in through the window.', '陽光由窗口照進來。']], 3, ['Our lamps threw shadows on the walls.', '我們的燈在牆上照出影子。'], '沒有窗，又只有燈光：不會有陽光。'],
      ['THE AUCTION', [['Two people wanted the vase very much.', '兩個人很想要那個花瓶。'], ['Nobody else in the room made an offer.', '房裏再沒有人出價。'], ['The price went up for ten minutes.', '價錢不停上升了十分鐘。'], ['In the end, nobody wanted it.', '最後，沒有人想要它。']], 3, ['In the end, the woman in red got it.', '最後，紅衣女人買到了。'], '兩個人搶了十分鐘，不會沒有人要。']] },
    qs: { t: '考古學家的回答', tip: ['記住三句：多舊、做什麼、什麼造', '看古物，都會問：How old is it?（多舊）What was it for?（做什麼用）What is it made of?（什麼造）'], s: [
      ['It is *about two thousand years old*.', '大約有二千年歷史。', [['How old is the pot?', '這個罐有多舊？'], ['How big is the pot?', '這個罐有多大？'], ['Where did you find the pot?', '你在哪裏找到這個罐？']], 'years old 是說有多舊：how old。'],
      ['It was *for keeping oil*.', '它是用來放油的。', [['What was it used for?', '它用來做什麼？'], ['Who used it?', '誰用它？'], ['What colour is the oil?', '油是什麼顏色？']], 'for 加 ing 是用途：what … for。'],
      ['*Clay, with a little sand in it*.', '陶土，裏面有一點沙。', [['What is it made of?', '它用什麼造？'], ['When was it made?', '它什麼時候造的？'], ['Who made it?', '誰造的？']], '答案是材料：made of。'],
      ['*Sixteen people and one dog*.', '十六個人和一隻狗。', [['How many skeletons did you find?', '你們找到多少副骸骨？'], ['How old was the dog?', '那隻狗幾歲？'], ['Who found the skeletons?', '誰找到骸骨？']], '答案是數目：how many。'],
      ['No, *it is a copy*. The real one is in Paris.', '不是，這是複製品，真的在巴黎。', [['Is this the real one?', '這個是真的嗎？'], ['Where is Paris?', '巴黎在哪裏？'], ['How much is a copy?', '複製品多少錢？']], 'No 開頭，再說真假：問的是「是不是真的」。'],
      ['*A boy who was looking for his goat*.', '一個找山羊的男孩。', [['Who found the cave?', '誰找到那個山洞？'], ['What do goats eat?', '山羊吃什麼？'], ['Why was the cave dark?', '山洞為什麼黑？']], '重點是一個男孩：who。']] }
  });

  /* ═════ 第 90 站 密碼 ═════ */
  S(90, {
    st: { n: '密碼', can: '看得懂沒有直接說出來的話：暗號、好聽的說法、藏在字裏的真正意思', st: [94], art: 's90',
      more: ['一個字兩個身份，看它跟誰一起', '說謊的人，總有一句對不上', '連問題也藏起來，你都找得到'] },
    tr: { n: '換個好聽的說法', idea: '遇到死亡、失業、年老、上廁所這些事，英文多數不會直說，會換一個好聽的說法。字面很溫柔，但事情可能很嚴重：看看旁邊真正發生了什麼。',
      ex: ['He was *let go* on Friday, and now he is looking for work.', 'let go 字面是「放手」。但他要找工作：他被解僱了。', 'he is looking for work'],
      l: [
        { n: '人生大事', s: [
          ['My uncle is *no longer with us*. We put flowers on his grave.', '我叔叔已經不在了，我們在他墳前放了花。', ['去世了', '搬走了', '辭職了'], 'flowers on his grave', '有墳，即是人死了。'],
          ['The dog was very old and ill, so the vet *put him to sleep*.', '那隻狗又老又病，獸醫讓牠安樂死。', ['人道毀滅', '唱歌哄牠', '替牠鋪牀'], 'very old and ill|the vet', '獸醫令牠不再痛苦：永遠睡着。'],
          ['She is *expecting*. The baby is due in May.', '她懷孕了，預產期是五月。', ['懷孕了', '在等巴士', '生病了'], 'The baby is due', '等着一個人來：肚裏的嬰兒。'],
          ['These seats are for *senior citizens*, people over 65.', '這些座位給六十五歲以上的長者。', ['長者', '高級職員', '學生'], 'people over 65', '不說 old people，說「年長的市民」。'],
          ['He is *between jobs*, so he has time to cook every night.', '他暫時沒有工作，所以每晚有空煮飯。', ['失業中', '非常忙', '有兩份工'], 'he has time', '一份工完了，下一份未開始：失業的客氣說法。'],
          ['May I *freshen up*? I have been on a bus all day.', '我可以梳洗一下嗎？我坐了整天巴士。', ['梳洗一下', '買水果', '睡午覺'], 'on a bus all day', 'fresh 是清新：洗洗臉，順便上廁所。']] },
        { n: '工作和買賣', s: [
          ['The company is *downsizing*: 200 people must leave.', '公司要裁員，二百人要走。', ['裁員', '減價', '搬去地下'], '200 people must leave', 'size 是大小，down 是向下：公司變小，人要走。'],
          ['We will *keep your details on file*, but the job has gone to someone else.', '我們會保留你的資料，但職位已給了別人。', ['客氣地說「不請你」', '明天請你上班', '把資料賣掉'], 'gone to someone else', '職位已經有人了：資料多數不會再看。'],
          ['The flat is *cosy*: the bed touches all four walls.', '單位很「溫馨」，牀碰到四面牆。', ['很小', '很暖', '很貴'], 'touches all four walls', '賣房子的人不會說小，會說溫馨。'],
          ['My first shop was a *learning experience*. I lost all my money.', '我第一間店是個寶貴的教訓，我輸光了錢。', ['失敗', '成功', '考試'], 'I lost all my money', '說「學到東西」，不肯說失敗。'],
          ['This car is *pre-owned*, so it is cheaper than a new one.', '這輛車是二手的，所以比新的便宜。', ['二手的', '最新款的', '租來的'], 'cheaper than a new one', '以前有主人：即是 second-hand。'],
          ['He was *economical with the truth*: half of it never happened.', '他不太老實，一半的事都沒有發生過。', ['不老實', '很節儉', '很坦白'], 'half of it never happened', '真話用得很「省」：即是說謊。']] }] },
    tx: [
      { k: 'dossi', t: '絕密行動', from: 'TOP SECRET', head: 'Operation Candle', no: 'FILE 070', heads: ['The target', 'The plan', 'If something goes wrong'], b: `
S This file|V must not leave|O the kitchen.=這份檔案不可以離開廚房。
V Read|O it,|V remember|O it,|- and|V eat|O it.=讀完，記住，然後吃掉。

S The *target*|V will be|C seventy|M on Saturday.=目標人物星期六七十歲。
S She|V is|C clever,|- and|S she|V hears|O everything.=她很聰明，什麼都聽得見。
S We|V call|I her|O "Grandma".=我們叫她「外婆」。

M At three,|S Agent Uncle|V will take|O her|A to buy shoes.=三點，舅舅特工會帶她去買鞋。
S Twenty people|V will come in|M by the back door,|M *in silence*.=二十個人會由後門一聲不響地進來。
S The cake|V is hidden|A at number 42,|M under a false name.=蛋糕用假名藏在 42 號。

M If she asks about the balloons,|V say|N they are for work.=如果她問起氣球，就說是工作用的。
M If she smiles,|S she|V already knows.|V *Carry on*|M anyway.=如果她笑，即是她已經知道。照樣做下去。`,
        w: [['target', 8, ['要對付的人', '箭靶', '特工'], 'We call her', '特工的「目標」是一個人：就是外婆。'], ['in silence', 22, ['一聲不響', '大聲地', '一個接一個'], 'she hears everything', '她什麼都聽得見，所以不可以有聲音。'], ['Carry on', 25, ['繼續', '帶走', '停止'], 'anyway', '她知道了也沒關係：on 是繼續下去。']],
        q: [['這個行動其實是什麼？', '生日派對', '偷蛋糕', '搬家', 2], ['舅舅負責什麼？', '帶外婆去買鞋', '買氣球', '開後門', 5], ['她笑，代表什麼？', '她早就知道', '她不開心', '計劃失敗', 9]] },
      { k: 'talk', t: '暗號對錯人', av: 'guard', pic: 'bird question', vo: 'mf', b: `
A>S The *geese*|V fly|A south|M in winter.=大雁冬天向南飛。
B>- Do they?=是嗎？
A>S I|V said:|S the geese|V fly|A south|M in winter.=我說：大雁冬天向南飛。
B>S I|V heard|O you.|S I|V prefer|O ducks.=我聽到了。我比較喜歡鴨子。
A>S That|V is not|C the *password*.=這不是暗號。
B>- What password?=什麼暗號？
A>S You|V 're|C Agent Nine,|- aren't you?=你是九號特工，不是嗎？
B>S I|V 'm|C Brian.|S I|V eat|O my lunch|A here.=我是 Brian，來這裏吃午餐的。
A>S I|V am|C *mistaken*.|V Forget|O everything I said.=我弄錯了。請忘記我說過的一切。
B>- Fine.|- But|S a woman in a red hat|V asked|I me|O the same thing.=好吧。不過，有個戴紅帽的女人問過我同一件事。
A>- What|V did|S you|V tell|I her?=你怎樣跟她說？
B>S I|V told|I her|O about ducks.=我跟她談鴨子。`,
        w: [['geese', 13, ['大雁', '玻璃', '將軍'], 'fly south|ducks', '會飛，又和鴨子一起說：是鳥。一隻是 goose。'], ['password', 8, ['見面的暗號', '網站的密碼', '一張字條'], 'Agent Nine', '特工見面，要說對一句話：暗號。'], ['mistaken', 2, ['弄錯了', '遲到了', '受傷了'], "I'm Brian", 'mis 是錯，taken 是當作：當錯了人。']],
        q: [['Brian 是什麼人？', '來吃午餐的普通人', '九號特工', '賣鴨的人', 7], ['戴紅帽的女人最可能是誰？', '真正的九號特工', 'Brian 的太太', '警察', 9], ['A 為什麼把那句話說兩次？', '等對方說出暗號', '他很喜歡大雁', '對方聽不見', 4]] },
      { k: 'news', t: '煙囱裏的白鴿', head: 'The Message Nobody Can Read', pic: 'bird letter', b: `
M In 1982,|S a man in Surrey, England,|V was cleaning|O his old *chimney*|M when some small bones fell down.=1982 年，英國薩里郡一個男人在清理舊煙囱，掉下來幾塊小骨頭。
S They|V belonged to|O a pigeon.=那是一隻鴿子的骨。
A On one leg|V was|S a tiny red tube|D with a paper inside.=其中一隻腳上有個小紅管，裏面有一張紙。
A On the paper|V were|S twenty-seven groups of letters,|D five letters in each.=紙上有二十七組字母，每組五個。

M During the Second World War,|S Britain|V used|O about 250,000 pigeons|N to carry messages.=第二次世界大戰時，英國用了大約二十五萬隻鴿子傳信。
S This one|V was|M perhaps|C on its way home from France.=這一隻，可能正由法國飛回家。
S It|V stopped|A on a warm chimney|- and|V never left.=牠停在一個溫暖的煙囱上，從此沒有離開。

M In 2012,|S Britain's best code experts|V tried|N to *crack* it.=2012 年，英國最好的密碼專家嘗試破解它。
S They|V could not.|S The book of codes|V was probably *destroyed*|M long ago.=他們做不到。那本密碼簿，多數很久以前已經銷毀。
S Nobody|V knows|N what the pigeon was trying to tell us.=沒有人知道，那隻鴿子想告訴我們什麼。`,
        w: [['chimney', 32, ['煙囱', '猴子', '花園'], 'fell down|warm', '房子上面，溫暖、會掉東西下來的地方。'], ['crack', 8, ['破解', '打碎', '唱出來'], 'code experts', '對着密碼，crack 就是把它解開。'], ['destroyed', 22, ['銷毀', '出版', '借出'], 'They could not', '沒有那本簿，所以讀不到：簿已經沒有了。']],
        q: [['鴿子的骨在哪裏找到？', '煙囱裏', '田裏', '法國', 0], ['紙上寫了什麼？', '一組組的字母', '一幅地圖', '一個名字', 3], ['專家為什麼讀不懂？', '沒有了密碼簿', '字太小', '紙爛了', 8]] },
      { k: 'forum', t: '老闆的話怎樣譯？', from: 'WorkTalk', head: 'What does my boss really mean?', heads: [['Kenji', '6 h', 41], ['Lorna', '5 h', -3], ['Ade', '3 h', 212]], pic: 'boss question', b: `
S My boss|V says|N the company is "going through changes".=老闆說，公司「正在經歷一些改變」。
S He|V wants|N me to have "more time for my family".=他想我「多一點時間陪家人」。
S I|V live|A alone.|- Should|S I|V be|C *worried*?=我一個人住。我應該擔心嗎？

- Relax!|S He|V sounds|C kind.|S You|V will get|O a long holiday.=放鬆點！他聽起來很好人，你會有個長假期。

- Yes.|- Here|V is|S the *translation*.=應該。我替你翻譯。
S "Changes"|V means|N people are leaving.=「改變」，即是有人要走。
S "Time for your family"|V means|N you are one of them.=「陪家人」，即是你是其中一個。
V *Update*|O your CV|M tonight,|- and|V copy|O your own files|M before lunch.=今晚更新你的履歷，午飯前複製好自己的檔案。
S It|V happened|A to me|M last year.|S My new boss|V says|O exactly what she means.=去年我也遇過。我的新老闆有話直說。`,
        w: [['worried', 22, ['擔心', '高興', '出名'], 'going through changes', '聽到壞消息的先兆，自然會不安。'], ['translation', 9, ['翻譯', '火車站', '假期'], 'means', '下面兩句都是「甲即是乙」：把老闆的話譯出來。'], ['Update', 45, ['更新', '約會', '撕掉'], 'My new boss', '要找新工作，履歷就要最新的。']],
        q: [['老闆真正想說什麼？', '他會失去工作', '他會有長假期', '他會加薪', 6], ['誰看得比較準？', 'Ade', 'Lorna', '兩個都不準', 4], ['Ade 叫他今晚做什麼？', '更新履歷', '陪家人', '打給老闆', 7]] },
      { k: 'feat', t: '過關：不存在的間諜', from: 'SECRET LIVES', head: 'The Spy Who Was Never There', sub: 'He had twenty-seven agents. He had invented every one of them.', by: 'Tess Morrow', pic: 'garbo', pull: 'Nobody in Berlin laughed.', b: `
M In 1941,|S a Spanish man named Juan Pujol|V wanted|N to fight Hitler.=1941 年，西班牙人普霍爾想對抗希特拉。
S He|V offered|N to spy for Britain.|S Britain|V said|O no|M again and again.=他提出替英國做間諜，英國一次又一次拒絕。
- So|S he|V went|A to the Germans|- and|V *pretended*|N to love them.=於是他去找德國人，假裝很愛他們。
S They|V gave|I him|O money, invisible ink and a job:|N to spy on London.=他們給他錢、隱形墨水和一份工作：去倫敦做間諜。

S He|V did not go|A to London.|S He|V sat|A in a library in Lisbon|M with a guidebook and a train timetable.=他沒有去倫敦，而是坐在里斯本的圖書館，拿着旅遊書和火車時間表。
A From there|S he|V sent|O long reports|A from a city he had never seen.=他從那裏寄出長長的報告，寫一個他從未見過的城市。
S He|V once wrote|N that men in Glasgow would do anything for a litre of wine.=有一次他寫道，格拉斯哥的男人為了一公升葡萄酒，什麼都肯做。
S Nobody in Berlin|V laughed.=柏林沒有人笑。

M In 1942,|S Britain|V finally *took him on*|- and|V called|I him|O "Garbo".=1942 年，英國終於請了他，叫他「嘉寶」。
S His team|V grew|A to twenty-seven agents.|S Every one|V was|C made up.=他的團隊增加到二十七個特工，每一個都是虛構的。
M When armies landed in Normandy in June 1944,|S Garbo|V told|I the Germans|N that the real attack would come somewhere else.=1944 年 6 月，大軍在諾曼第登陸，嘉寶告訴德國人，真正的進攻會在別處。
S They|V believed|O him|- and|V kept|O many soldiers|A in the wrong place.=他們相信了，把很多士兵留在錯的地方。
M That year|S Germany|V gave|I him|O a medal.|S So|V did|S Britain.=那一年，德國頒了勳章給他，英國也頒了。
M After the war|S he|V *faked*|O his own death|- and|V opened|O a bookshop|A in Venezuela.=戰後，他假裝自己死了，在委內瑞拉開了一間書店。`,
        w: [['pretended', 12, ['假裝', '答應', '害怕'], 'wanted to fight Hitler', '他明明想對抗希特拉，不會真的愛他們。'], ['took him on', 25, ['請了他', '載他走', '捉了他'], 'said no again and again|finally', '一直拒絕，最後終於肯請他。'], ['faked', 24, ['造假', '忘記', '慶祝'], 'opened a bookshop', '「死了」之後還開書店：是假的。']],
        q: [['他在哪裏寫倫敦的報告？', '里斯本的圖書館', '倫敦的酒店', '柏林', 4], ['那二十七個特工在哪裏？', '根本不存在', '在諾曼第', '在監獄', 9], ['誰頒勳章給他？', '德國和英國都有', '只有英國', '沒有人', 12]] }
    ],
    wd: [
      { n: '間諜世界的人', w: ['spy|S|間諜|The spy had a very boring car.|那個間諜的車很普通。', 'double agent|S|雙重間諜|A double agent works for both sides.|雙重間諜替兩邊做事。', 'enemy|S|敵人|Sleep is the enemy of a night guard.|睡意是夜更保安的敵人。', 'traitor|S|叛徒|Someone here is a traitor.|這裏有人是叛徒。', 'messenger|S|送信人|Do not blame the messenger.|不要怪送信的人。', 'codebreaker|S|破解密碼的人|The codebreaker was a music teacher.|破解密碼的人是個音樂老師。', 'impostor|S|冒充的人|The impostor did not know my birthday.|那個冒充的人不知道我的生日。', 'mole|S|臥底；鼴鼠|There is a mole in our team.|我們的團隊有臥底。'] },
      { n: '秘密工具', w: ['disguise|O|偽裝|Nobody saw through his disguise.|沒有人看穿他的偽裝。', 'briefcase|O|公事包|The briefcase was full of socks.|公事包裏全是襪子。', 'wig|O|假髮|The wind took his wig.|風吹走了他的假髮。', 'envelope|O|信封|Open the envelope at noon.|中午才拆開信封。', 'invisible ink|O|隱形墨水|Lemon juice works like invisible ink.|檸檬汁可以當隱形墨水。', 'padlock|O|掛鎖|The padlock was already open.|掛鎖本來就開着。', 'hidden camera|O|隱藏鏡頭|There is a hidden camera in the clock.|時鐘裏有隱藏鏡頭。', 'code name|O|代號|My code name is Marmalade.|我的代號是「果醬」。'] },
      { n: '暗中做的事', w: ['decode|V|解碼|Can you decode this note?|你可以解開這張字條嗎？', 'overhear|V|無意中聽見|I did not want to overhear that.|我不想聽見那番話的。', 'eavesdrop|V|偷聽|It is rude to eavesdrop.|偷聽是沒有禮貌的。', 'smuggle|V|偷運|He tried to smuggle a cat onto the bus.|他想把貓偷運上巴士。', 'shred|V|撕碎；切絲|Shred the letter after you read it.|讀完把信撕碎。', 'recruit|V|招募|They recruit people at the library.|他們在圖書館招募人。', 'trick|V|騙；把戲|You cannot trick my mother.|你騙不到我媽媽。', 'tip off|V|暗中通知|Someone had to tip off the police.|一定有人暗中通知警方。'] },
      { n: '秘密的樣子', w: ['top-secret|C|絕密的|The recipe is top-secret.|那份食譜是絕密的。', 'undercover|C|臥底的；秘密的|She is an undercover officer.|她是臥底警員。', 'classified|C|保密的|I am sorry, that is classified.|對不起，那是機密。', 'sneaky|C|鬼鬼祟祟的|That was a sneaky trick.|那招真狡猾。', 'nosy|C|愛打聽的|Our nosy neighbour sees everything.|愛打聽的鄰居什麼都看見。', 'harmless|C|無害的|It is only a harmless joke.|只是個無傷大雅的笑話。', 'secret passage|A|秘密通道|The secret passage smells of cheese.|那條秘密通道有芝士味。', 'cover story|O|掩飾的說法|Your cover story is weak.|你的掩飾說法很牽強。'] }
    ],
    bl: { t: '兩個身份的字', tip: ['字和間諜一樣，有兩個身份', '同一個字，換了地方就換了身份。旁邊是 lamp（燈），bug 就是偷聽器；旁邊是 leaf（葉），bug 就是蟲。'], s: [
      ['bug', '細小、不容易看見', 'bee', ['There is a *bug* on that leaf.', '那片葉上有一隻蟲。', '小蟲', '偷聽器', '水滴', '細小的生物：蟲。'], ['They hid a *bug* in the lamp to hear us.', '他們在燈裏藏了偷聽器。', '偷聽器', '小蟲', '燈泡', '細小、藏起來聽你說話：偷聽器。']],
      ['tail', '跟在後面', 'dog', ['The dog hid with its *tail* between its legs.', '那隻狗夾着尾巴躲起來。', '尾巴', '跟蹤', '耳朵', '跟在身體後面：尾巴。'], ['Two men will *tail* him all day.', '兩個人會整天跟蹤他。', '跟蹤', '尾巴', '邀請', '像尾巴一樣跟在後面：跟蹤。']],
      ['code', '約好的記號', 'puzz', ['The letter was in *code*, so I could not read it.', '那封信用密碼寫，我讀不懂。', '密碼', '程式碼', '法文', '只有自己人懂的記號：密碼。'], ['She writes *code* for a game company.', '她替一間遊戲公司寫程式。', '程式碼', '密碼', '情信', '電腦懂的記號：程式碼。']]] },
    fl: { t: '特工報告', tip: ['說謊的人，會自己說漏嘴', '讀到最後一站，你已經會用這一招看人：聽完一個故事，找一找哪一句和其他對不上。可疑的短訊、廣告，也是這樣看穿的。'], s: [
      ['WHERE WERE YOU?', [['I was at home all evening.', '我整晚都在家。'], ['I was alone and watched a film.', '我一個人看電影。'], ['My friend next to me fell asleep.', '我旁邊的朋友睡着了。'], ['I went to bed at eleven.', '我十一點上牀。']], 2, ['I fell asleep before the end.', '未到結局，我就睡着了。'], '他說 alone，旁邊就不會有朋友。'],
      ['THE DISGUISE', [['Agent Five has a completely new face.', '五號特工完全換了樣子。'], ['"Hello, Five!" said the man in the shop.', '店裏的人說：「五號，你好！」'], ['Even his mother did not know him.', '連他媽媽也認不出他。'], ['He bought milk and left.', '他買了牛奶就走。']], 1, ['"Are you new here?" said the man in the shop.', '店裏的人說：「你是新來的嗎？」'], '連媽媽都認不出，店裏的人怎會叫得出？'],
      ['THE LOCKED ROOM', [['The room has one door and no windows.', '房間有一道門，沒有窗。'], ['The door was locked from the inside.', '門由裏面鎖上。'], ['Inside, the safe was empty.', '裏面的保險箱空了。'], ['The thief climbed out of the window.', '賊人由窗口爬走。']], 3, ['Nobody knows how the thief got out.', '沒有人知道賊人怎樣離開。'], '第一句已經說：沒有窗。'],
      ['A SECRET LETTER', [['Anyone can read this letter at once.', '這封信，任何人一看就懂。'], ['It was written in invisible ink.', '它用隱形墨水寫成。'], ['Hold it near a candle to see the words.', '拿近蠟燭，字才會出現。'], ['Do not hold it too close.', '不要拿得太近。']], 0, ['This letter looks like an empty page.', '這封信看起來是一張白紙。'], '用隱形墨水寫，不可能一看就懂。'],
      ['MEET ME', [['Meet me at the station at six.', '六點在車站等我。'], ['Come alone and carry a red book.', '你一個人來，拿着一本紅色的書。'], ['I have never seen your face.', '我從沒見過你的樣子。'], ['I will know you by your green umbrella.', '看見綠色雨傘，我就知道是你。']], 3, ['I will know you by the red book.', '看見紅色的書，我就知道是你。'], '叫你帶紅書，就會靠紅書認人。'],
      ['THE QUIET NEIGHBOUR', [['He has lived here for ten years.', '他在這裏住了十年。'], ['He tells everyone about his job.', '他把工作的事告訴所有人。'], ['He never talks to any of us.', '他從不和我們說話。'], ['Nobody even knows his name.', '連他的名字也沒有人知道。']], 1, ['We often guess what his job is.', '我們常常猜他做什麼工作。'], '從不說話的人，不會告訴所有人。']] },
    qs: { t: '間諜的回答', tip: ['聽到一半電話，也猜得到全部', '你在巴士上，只聽到別人講電話的一邊，也猜得到對方問什麼。這就是最高級的估字：連沒有寫出來的，你都知道。'], s: [
      ['*Under the third bench*, as always.', '第三張長椅下面，和平時一樣。', [['Where did you hide the key?', '你把鑰匙藏在哪裏？'], ['When did you hide the key?', '你什麼時候藏好鑰匙？'], ['Why do you need a key?', '你為什麼要鑰匙？']], 'under 帶出地方：where。'],
      ['*Only you and me*.', '只有你和我。', [['Who knows about this?', '這件事誰知道？'], ['Where shall we meet?', '我們在哪裏見面？'], ['What is your name?', '你叫什麼名？']], '答案是人：who。'],
      ['Knock *three times, then twice*.', '敲三下，再敲兩下。', [['How should I knock?', '我應該怎樣敲門？'], ['Who is knocking?', '誰在敲門？'], ['Why is the door locked?', '門為什麼鎖了？']], '說的是做法：how。'],
      ['*Since 1998*. Nobody ever noticed.', '由 1998 年開始，從沒有人發現。', [['How long have you been a spy?', '你做間諜多久了？'], ['How many spies are there?', '有多少個間諜？'], ['When will you stop?', '你什麼時候不再做？']], 'since 是由那時到現在：how long。'],
      ['It means *"run"*.', '意思是「快走」。', [['What does this sign mean?', '這個記號是什麼意思？'], ['Who wrote this sign?', '誰寫這個記號？'], ['Can you run fast?', '你跑得快嗎？']], '答案有 means，問題就有 mean。'],
      ['*Neither*. It was the cat.', '兩個都不是，是隻貓。', [['Was it you or your sister?', '是你還是你妹妹？'], ['Do you have a cat?', '你有養貓嗎？'], ['Where were you last night?', '你昨晚在哪裏？']], 'neither 是兩個都不是：問的是「A 還是 B」。']] }
  });
})(window.ENG_ROUTE);
