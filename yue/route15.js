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
    st: { n: '海上', can: '睇得明海上嘅故事：船喺邊度、天氣點樣、出咗乜嘢事；見到求救嘅消息，都知要做乜嘢', st: [89], art: 's85',
      more: ['一個字好多意思？由中心諗開去', '有一句同其他句對唔上，搵佢出嚟', '望住答案，倒返轉諗佢問咗乜嘢'] },
    tr: { n: '字尾指方向', idea: '字尾 -ward 係「向住」，-bound 係「開往」，-ways 同 -wise 係「照呢個方向」。攞走尾，前面嗰個字就係方向：homeward 係向屋企嘅方向，eastbound 係往東。',
      ex: ['After a year at sea, the ship turned *homeward*.', 'home 係屋企，-ward 係向住：船掉頭，向屋企嘅方向走。', 'After a year at sea'],
      l: [
        { n: '向住、開往', s: [
          ['She looked *upward* and saw a plane.', '佢向上望，見到一架飛機。', ['向上', '向後', '慢慢咁'], 'saw a plane', 'up 係上，-ward 係向住。飛機喺天上：向上睇。'],
          ['The *eastbound* train goes to the sea, not to the city.', '往東嘅火車去海邊，唔係去市區。', ['往東嘅', '好舊嘅', '免費嘅'], 'goes to the sea', 'east 係東，-bound 係開往。'],
          ['Swim *shoreward*; the water is safer near the beach.', '向岸邊游，近沙灘嘅水比較安全。', ['向岸邊', '向深海', '喺水底'], 'near the beach', 'shore 係岸，-ward 係向住。'],
          ['Take one step *backward*. You are too close to the edge.', '向後退一步，你太埋邊喇。', ['向後', '向上', '向前'], 'too close to the edge', 'back 係後面。太近邊緣，梗係要向後退。'],
          ['*Outbound* flights leave from Gate 4; returning flights land at Gate 9.', '出發嘅航班喺四號閘口，返程嘅喺九號。', ['出發嘅', '取消咗嘅', '最平嘅'], 'returning flights|leave', 'out 係外，-bound 係開往。同 returning 相反：離開呢度。'],
          ['The wind was blowing *seaward*, away from the land.', '風向住大海吹，離開陸地。', ['向大海', '向山上', '向窗戶'], 'away from the land', '離開陸地，向 sea（海）嗰邊去。']] },
        { n: '朝邊一邊放', s: [
          ['The sofa would not fit, so we turned it *sideways*.', '沙發放唔入去，我哋就將佢打側。', ['打側', '洗乾淨', '賣咗'], 'would not fit', 'side 係側面，-ways 係照呢個方向：側住放。'],
          ['Cut the carrot *lengthways*, from top to tail.', '將紅蘿蔔由頭到尾直住切。', ['直住切', '切成圓片', '切成細粒'], 'from top to tail', 'length 係長度：順住長嘅嗰一邊切。'],
          ['Turn the key *clockwise*, to the right.', '將鎖匙順時針、向右轉。', ['順時針', '大力咁', '兩次'], 'to the right', 'clock 係時鐘，-wise 係照呢個方向：跟住鐘針行。'],
          ['Your T-shirt is on *backwards*: the label is in front.', '你嘅 T 恤前後反轉咗，標籤喺前面。', ['前後反轉', '太細咗', '好耐咗'], 'the label is in front', '標籤本來喺後面，而家行到前面。'],
          ['Hot air rises *skyward*, and the balloon goes with it.', '熱空氣向天空升，氣球都跟住上去。', ['向天空', '向地底', '向水邊'], 'rises|balloon', 'sky 係天空，-ward 係向住。'],
          ['The boat was *southbound*, so the sun set on our right.', '船向南行，所以太陽喺我哋右邊落山。', ['往南嘅', '停住嘅', '沉沒咗嘅'], 'the sun set on our right', '太陽喺西邊落山。西喺右手邊，即係面向南方。']] }] },
    tx: [
      { k: 'btl', t: '樽中信', from: 'MESSAGE IN A BOTTLE', head: 'To whoever finds this', no: 'Off the ferry, 2 June', by: 'Nora, nine and three quarters', b: `
M If you are reading this,|S my bottle|V has reached|O *land*.=如果你讀到呢封信，我嘅樽已經到咗陸地。
S I|V threw|O it|A off a ferry|M on the second of June.=六月二日，我喺一艘渡輪上將佢拋落海。
S My brother|V said|N it would *sink*.|V Please prove|O him|C wrong.=哥哥話佢會沉。請證明佢錯咗。

S I|V want to know|N where the sea goes.=我想知，大海會流到邊度。
V Please write back|- and|V tell|I me|N three things:=請回信，話俾我知三件事：
N where you found it,|N what was next to it,|N and what you had for lunch.=你喺邊度搵到佢、隔籬有乜嘢，仲有你午餐食咗乜嘢。

A Inside|S there|V is|O a coin|N for the stamp.=樽入面有一個硬幣，俾你買郵票。
M If it is not enough,|- sorry.|S I|V am still *saving up*.=如果唔夠，對唔住，我仲儲緊錢。`,
        w: [['land', 8, ['陸地', '降落', '海底'], 'off a ferry', '喺船上拋落海嘅樽，最後漂到岸上。'], ['sink', 24, ['沉下去', '洗碗盆', '唱歌'], 'prove him wrong', '你收到信，即係樽冇沉：哥哥錯咗。'], ['saving up', 7, ['儲錢', '去救人', '爬樓梯'], 'a coin|not enough', '錢唔夠，所以慢慢儲起嚟。']],
        q: [['哥哥覺得嗰個樽會點樣？', '沉下去', '漂到岸上', '俾魚食掉', 2], ['佢最想知乜嘢？', '大海會流到邊度', '哥哥喺邊度', '郵票幾多錢', 3], ['樽入面仲有乜嘢？', '一個買郵票嘅硬幣', '一張船票', '一份午餐', 6]] },
      { k: 'talk', t: '暈船嘅人', av: 'man', pic: 'boat', vo: 'mf', b: `
B>S You|V look|C green.|- Are|S you|C *seasick*?=你面色發青，係咪暈船？
A>- No.|S I|V am|C just thinking about land.=唔係。我只係掛住陸地。
B>V Look at|O the *horizon*.|S It|V does not move.=望住水平線啦，佢唔會郁。
A>S Everything|V is moving.|S Even my breakfast|V is moving.=乜都郁緊，連我份早餐都郁緊。
B>S The sea|V is|C *calm* today!|S This|V is|C nothing.=今日海面好平靜！呢啲算得乜嘢。
A>M How long|V does|S it|V take?=要坐幾耐？
B>S The island|V is|C two hours away.=仲有兩個鐘先到個島。
A>S I|V have been|A on this ship|M all morning!=我已經喺船上坐咗成個朝早！
B>- Sir,|S we|V have not left|O the harbour|M yet.=先生，我哋仲未離開海港。`,
        w: [['seasick', 2, ['暈船', '想屋企', '嬲'], 'You look green', 'sea 係海，sick 係唔舒服：喺船上想嘔。'], ['horizon', 5, ['水平線', '船長', '窗簾'], 'It does not move', '船上乜都郁緊，得遠處天同海嗰條線唔郁。'], ['calm', 15, ['平靜', '好深', '好凍'], 'This is nothing', '佢覺得海面冇乜嘢浪，根本唔算一回事。']],
        q: [['佢點解面色發青？', '暈船', '肚餓', '想屋企', 0], ['去島上要幾耐？', '兩個鐘', '兩分鐘', '成個朝早', 6], ['船而家喺邊度？', '仲喺海港', '到咗島上', '喺大海中間', 8]] },
      { k: 'news', t: '兩萬八千隻浴缸玩具', head: '28,800 Bath Toys Went to Sea', pic: 'wave box', b: `
M In January 1992,|S a storm|V hit|O a cargo ship|A in the Pacific.=1992 年 1 月，一艘貨船喺太平洋遇上風暴。
S Twelve containers|V fell|A *overboard*,|- and|S one|V broke open.=十二個貨櫃跌落海，其中一個裂開咗。
A Inside|V were|S 28,800 plastic toys:|N ducks, frogs, turtles and beavers.=入面有 28,800 件塑膠玩具：鴨子、青蛙、海龜同海狸。

S They|V were made|M for the bath,|- so|S they|V floated.=佢哋係為浴缸而做嘅，所以會浮。
M Ten months later,|S the first ones|V came|A *ashore*|A in Alaska,|D 3,000 kilometres away.=十個月後，第一批喺三千公里外嘅阿拉斯加上岸。
S Scientists|V asked|O people|N to report every duck they found.=科學家請大家每搵到一隻鴨子，就話俾佢哋知。

M Usually|S they|V drop|O 500 bottles|A into the sea|- and|V wait.=平時，佢哋會拋五百個樽落海，跟住等。
M Now|S they|V had|O 28,800 bright little boats.=而家，佢哋有 28,800 隻顏色鮮艷嘅細船。
S Each toy|V helped|N to draw a map of the ocean's *currents*.=每一件玩具，都幫手畫出海洋水流嘅地圖。
S Some of them|V are still travelling|M today.=有啲到今日可能仲旅行緊。`,
        w: [['overboard', 45, ['由船上跌落海', '到咗船頭', '留喺甲板'], 'containers fell', 'over 係越過，board 係船邊：越過船邊，跌落海。'], ['ashore', 2, ['到岸上', '沉到海底', '飛上天'], 'in Alaska', 'shore 係岸。由海入面嚟到陸地。'], ['currents', 8, ['海水流動嘅方向', '而家嘅事', '好細嘅魚'], 'a map of the ocean', 'current 平時係「而家嘅」。講海洋，就係水流。']],
        q: [['玩具點解會跌落海？', '貨船遇上風暴', '細路拋下去', '科學家做實驗', 0], ['第一批喺邊度上岸？', '阿拉斯加', '香港', '冇上岸', 4], ['科學家點解開心？', '可以知海水點樣流', '可以賣玩具', '搵到嗰艘船', 8]] },
      { k: 'live', t: '擱淺嘅鯨魚', from: 'COAST NEWS', head: 'LIVE: Whale on West Beach', heads: ['16:50', '14:20', '11:05', '07:30'], pic: 'wave fish', b: `
S She|V is|A back|A in deep water.=佢返到深水喇。
S Two hundred people|V cheered,|- and|S some of them|V cried.=二百人歡呼，有啲人仲喊埋。

S The *tide*|V is coming in.|S The water|V now covers|O her tail.=潮水升緊，已經冚過佢條尾。
S Three fishing boats|V are waiting|N to guide her out.=三艘漁船等緊帶佢出去。

S Volunteers|V are keeping|O her skin|C wet|M with towels and buckets.=義工用毛巾同水桶，令佢嘅皮膚保持濕潤。
V Please keep|O dogs|C away|- and|V *keep your voice down*.=請將狗帶開，講嘢都要細細聲。

S A young whale|V is *stranded*|A on West Beach.=一條後生嘅鯨魚擱淺喺西灘。
S She|V cannot swim away|M until the sea returns.=海水未返嚟，佢就游唔走。
S A schoolgirl|V found|O her|M on the way to class.=一個女學生喺返學途中發現佢。`,
        w: [['tide', 5, ['潮水', '鯨魚', '太陽'], 'The water now covers', '海水每日會升會退。而家升到佢嘅尾。'], ['keep your voice down', 7, ['講嘢細細聲少少', '大聲唱歌', '踎低嚟'], 'keep dogs away', '鯨魚好驚：狗要行開，人都要靜。'], ['stranded', 5, ['擱淺咗，走唔到', '表演緊', '瞓着咗'], 'cannot swim away', '下一句解釋咗：海水退咗，佢游唔走。']],
        q: [['最新嘅消息係乜嘢？', '鯨魚返到深水入面', '鯨魚死咗', '漁船沉咗', 0], ['義工用水桶做乜嘢？', '令佢嘅皮膚保持濕潤', '清潔沙灘', '餵佢飲水', 4], ['邊個最先發現佢？', '一個女學生', '漁夫', '警察', 8]] },
      { k: 'feat', t: '過關：冰入面嘅船', from: 'GREAT JOURNEYS', head: 'The Boss May Come Today', sub: 'Their ship was gone. Twenty-two men lived under two boats and waited.', by: 'Alma Reyes', pic: 'endice', pull: 'All well, boss.', b: `
M In 1915,|S the ship Endurance|V was *trapped*|A in the ice near Antarctica.=1915 年，「堅忍號」喺南極附近俾冰困住。
M For ten months|S the ice|V held|O her|- and|V slowly crushed|O her.=冰夾住佢十個月，慢慢將佢壓碎。
M In November|S she|V sank.|S Her twenty-eight men|V were left|A on the ice|M with three small boats.=十一月，船沉咗。二十八個人留喺冰上，得三艘細艇。

M In April 1916|S they|V reached|O Elephant Island,|D a place of rock, wind and *seals*.=1916 年 4 月，佢哋到咗象島，嗰度得石頭、風同海豹。
S No ship|V ever passed.=從來冇船經過嗰度。
S Ernest Shackleton, the leader,|V took|O five men and the best boat|- and|V *set out* for help.=隊長沙克爾頓帶住五個人同最好嘅一艘細艇，出發求救。
S He|V had to cross|O 1,300 kilometres of the worst sea in the world.=佢要橫渡一千三百公里，嗰度係世上最兇險嘅海。

S The other twenty-two|V turned over|O the last two boats|- and|V lived|A under them.=另外二十二個人將淨返兩艘艇反轉，住喺下面。
M Every morning|S Frank Wild|V told|I them|N to pack their bags, because the boss might come today.=每日朝早，Frank Wild 都叫佢哋收拾行李，因為老細今日可能會嚟。
S He|V said|O it|M for more than four months.=呢句說話，佢講咗四個多月。

M On the thirtieth of August,|S a small ship|V appeared.=八月三十日，一艘細船出現咗。
S Shackleton|V shouted|A across the water:|- "Are|S you|C all well?"=沙克爾頓隔住水大叫：「你哋都好嗎？」
- "All well, boss."=「全部都好，老細。」
S Not one of the twenty-eight|V was lost.=二十八個人，一個都冇少。`,
        w: [['trapped', 5, ['困住咗', '油漆過', '賣咗'], 'the ice held her', '冰夾住佢，行唔郁。'], ['seals', 13, ['海豹', '印章', '商店'], 'a place of rock, wind', '同石頭、風排喺一齊，都係荒島上有嘅嘢。'], ['set out', 25, ['出發', '放低嚟', '瞓着'], 'for help|the best boat', '帶住人同船去求救：出發。']],
        q: [['船點解會沉？', '俾冰壓碎', '撞到石頭', '起火', 1], ['二十二個人住喺邊度？', '反轉咗嘅細艇下面', '山洞入面', '另一艘大船上', 7], ['最後有幾多人死咗？', '一個都冇', '二十二個', '五個', 13]] }
    ],
    wd: [
      { n: '船上', w: ['anchor|O|錨|Drop the anchor here.|喺呢度拋錨。', 'sail|O|帆；搭船航行|The wind filled the sail.|風吹滿咗帆。', 'cabin|O|船艙；細木屋|Our cabin has one small window.|我哋嘅船艙有一個細窗。', 'raft|O|木筏；救生筏|They made a raft from old doors.|佢哋用舊門做咗一隻木筏。', 'lifeboat|O|救生艇|There is a seat for you in the lifeboat.|救生艇上有你嘅座位。', 'life jacket|O|救生衣|Put on your life jacket first.|先着好你嘅救生衣。', 'porthole|O|船上嘅圓窗|A fish looked in through the porthole.|一條魚由圓窗望入嚟。', 'oar|O|船槳|He lost an oar in the dark.|佢喺黑暗中唔見咗一枝槳。'] },
      { n: '海上見到嘅', w: ['tide|S|潮水|The tide comes in twice a day.|潮水每日漲兩次。', 'shore|A|岸邊|We walked along the shore.|我哋沿住岸邊行。', 'current|S|水流；而家嘅|The current is strong here.|呢度水流好急。', 'reef|O|礁；珊瑚礁|The boat hit a reef.|船撞到礁石。', 'lighthouse|O|燈塔|The lighthouse is still working.|嗰座燈塔仲運作緊。', 'harbour|A|海港|Forty boats sleep in the harbour.|四十艘船停喺海港過夜。', 'whale|S|鯨魚|A whale came up for air.|一條鯨魚浮上嚟換氣。', 'seagull|S|海鷗|A seagull stole my chips.|海鷗偷咗我嘅薯條。'] },
      { n: '水上嘅動作', w: ['sink|V|沉；洗碗盆|Stones sink in water.|石頭喺水入面會沉。', 'float|V|浮|Wood and ducks float.|木頭同鴨子會浮。', 'drift|V|漂流|We let the boat drift.|我哋由得細船漂。', 'row|V|划船；一排|Row faster, please!|划快少少！', 'steer|V|控制方向|Who is going to steer?|邊個嚟控制方向？', 'dock|V|泊岸；碼頭|We dock at six tomorrow.|我哋明早六時泊岸。', 'capsize|V|翻船|Small boats capsize easily.|細船好容易翻。', 'drown|V|淹死|Nobody will drown today.|今日唔會有人淹死。'] },
      { n: '出海嘅人和事', w: ['sailor|S|水手|My uncle was a sailor.|我叔叔以前係水手。', 'captain|S|船長；隊長|Ask the captain first.|先問船長。', 'diver|S|潛水員|The diver found a phone.|潛水員搵到一部手機。', 'survivor|S|生還者|The last survivor was a cook.|最後一個生還者係廚師。', 'voyage|O|航程|The voyage took forty days.|今次航程用咗四十日。', 'shipwreck|O|沉船|There is a shipwreck near the island.|細島附近有一艘沉船。', 'cargo|O|貨物|The cargo was only bananas.|船上嘅貨物淨係得香蕉。', 'coastguard|S|海岸救援隊|Call the coastguard now!|即刻打電話俾海岸救援隊！'] }
    ],
    bl: { t: '帶水嘅字', tip: ['先記中心，再諗開去', '一個字有好多意思，多數由同一個中心伸出嚟。current 嘅中心係「流動緊」：水流緊，係水流；時間流到而家，就係而家嘅。'], s: [
      ['current', '流動緊', 'wave', ['The *current* pulled the boat away from the beach.', '水流將細船拉離沙灘。', '水流', '而家嘅', '葡萄乾', '喺水入面流動：水流。'], ['What is your *current* address?', '你而家嘅地址係乜嘢？', '而家嘅', '水流', '舊嘅', '時間流到呢刻：而家嘅。']],
      ['bank', '堆起嚟、存起嚟', 'money', ['We sat on the *bank* and watched the boats.', '我哋坐喺河岸睇船。', '河岸', '銀行', '長椅', '泥土喺河邊堆起嚟：河岸。'], ['The *bank* closes at four.', '銀行四點閂門。', '銀行', '河岸', '血庫', '將錢存起嚟嘅地方：銀行。']],
      ['wave', '一上一下', 'hand', ['A big *wave* knocked me over.', '一個大浪將我打倒。', '海浪', '揮手', '一陣風', '海水一上一下：海浪。'], ['Give the captain a *wave*.', '向船長揮揮手。', '揮手', '海浪', '一封信', '手一上一下：揮手。']]] },
    fl: { t: '航海日記', tip: ['一邊讀，一邊問：合理嗎？', '高手讀文章，會不停問自己：呢句同前面對得上嗎？有一句對唔上，就停低，回頭再睇。嗰度多數有一個字你想錯咗，或者係作者寫錯咗。'], s: [
      ['A QUIET DAY', [['There was no wind at all today.', '今日完全冇風。'], ['Huge waves broke over the deck.', '巨浪不停打上甲板。'], ['The sea was as flat as glass.', '海面平得好似玻璃。'], ['We ate our lunch outside.', '我哋喺出面食午餐。']], 1, ['Not one wave touched the deck.', '一個浪都冇打到甲板。'], '冇風，海面平得好似玻璃，就唔會有巨浪。'],
      ['LUNCH ON THE ISLAND', [['We reached the island at noon.', '我哋中午到咗嗰個島。'], ['The beach was completely empty.', '沙灘上一個人都冇。'], ['We swam and slept in the sun.', '我哋游水，又喺太陽下瞓覺。'], ['The other tourists were very noisy.', '其他遊客非常嘈。']], 3, ['The only noise was the sea.', '唯一嘅聲係海浪。'], 'completely empty 係完全冇人，邊有遊客？'],
      ['THE LIFE JACKETS', [['There are ten of us on the boat.', '我哋船上有十個人。'], ['We have only six life jackets.', '我哋得六件救生衣。'], ['Luckily, there is one for everyone.', '好彩人人都有一件。'], ['The captain will buy more tomorrow.', '船長聽日會再買。']], 2, ['Four of us have to go without.', '我哋有四個人冇得着。'], '十個人，得六件：唔夠。數字都係線索。'],
      ['A LETTER HOME', [['Dear Mum, I love the sea.', '媽媽，我好鍾意大海。'], ['I have not been seasick once.', '我一次都冇暈船。'], ['The food is good and I sleep well.', '食物好食，我都瞓得好。'], ['I hope I stop being sick soon.', '希望我快啲唔再嘔。']], 3, ['I hope you will come next time.', '希望你下次一齊嚟。'], 'not … once 係一次都冇，就唔使「唔再嘔」。'],
      ['THE OLD LIGHTHOUSE', [['Nobody has lived there since 1970.', '1970 年之後，嗰度冇人住。'], ['The keeper waves to us every evening.', '守燈塔嘅人每晚向我哋揮手。'], ['The door is locked and the glass is broken.', '門鎖咗，玻璃都破咗。'], ['Only birds go in and out.', '得雀仔飛入飛出。']], 1, ['The keeper left a long time ago.', '守燈塔嘅人好耐之前就走咗。'], '1970 年之後冇人住，邊個向你揮手？'],
      ['THE FERRY', [['The last ferry leaves at nine.', '尾班渡輪九點開。'], ['We got to the harbour at half past nine.', '我哋九點半先到海港。'], ['The ferry was already gone.', '渡輪已經開走喇。'], ['We caught it and were home by ten.', '我哋趕上咗，十點前返到屋企。']], 3, ['We had to sleep at the harbour.', '我哋要喺海港過夜。'], '九點半到，九點嘅船已經走咗：趕唔到。']] },
    qs: { t: '船長嘅答', tip: ['睇答案重點，諗用邊個問字', '每一句說話，都係答緊一個問題。答案講地方，問嘅係 where；講時間，係 when；講原因，係 why。讀文章時自己問一問，會記得更加牢。'], s: [
      ['We left *at six in the morning*.', '我哋朝早六點出發。', [['What time did you leave?', '你哋幾點出發？'], ['Why did you leave?', '你哋點解離開？'], ['Who did you leave with?', '你哋同邊個一齊走？']], '答案係時間：問幾點，用 what time。'],
      ['She fell asleep *because the boat was rocking*.', '佢瞓着咗，因為隻船輕輕咁搖。', [['Why did she fall asleep?', '佢點解瞓着咗？'], ['Where did she fall asleep?', '佢喺邊度瞓着咗？'], ['When did she fall asleep?', '佢幾時瞓着？']], '有 because，就係答緊 why。'],
      ['It is *two hundred kilometres* to the island.', '去嗰個島有二百公里。', [['How far is the island?', '嗰個島有幾遠？'], ['How big is the island?', '嗰個島有幾大？'], ['How old is the island?', '嗰個島有幾老？']], '答案係距離：how far。'],
      ['*The cook* saw the whale first.', '廚師最先見到鯨魚。', [['Who saw the whale first?', '邊個最先見到鯨魚？'], ['What did the cook see?', '廚師見到乜嘢？'], ['Where was the cook?', '廚師喺邊度？']], '重點係人：who。雖然句入面有鯨魚，但重點唔喺佢。'],
      ['We steer *by looking at the stars*.', '我哋睇星星嚟控制方向。', [['How do you steer at night?', '你哋夜晚點樣控制方向？'], ['How many stars are there?', '有幾多粒星？'], ['When do the stars come out?', '星星幾時出嚟？']], 'by 加 ing 係方法：how。'],
      ['I bring *a book and a warm hat*.', '我會帶一本書同一頂暖帽。', [['What do you take with you?', '你會帶乜嘢去？'], ['Whose hat is this?', '呢頂帽係邊個嘅？'], ['Which book is better?', '邊本書比較好？']], '答案係嘢：what。']] }
  });

  /* ═════ 第 86 站 花園 ═════ */
  S(86, {
    st: { n: '花園', can: '睇得明種子包同種植貼士：幾時種、幾耐淋一次水、葉黃咗係乜嘢問題', st: [90], art: 's86',
      more: ['字好似一朵花：中心一個，花瓣好多', '四句說話，有一句露出馬腳', '聽到答案，就知佢問乜嘢'] },
    tr: { n: '諗法會發芽', idea: '英文講諗法、生意同感情，好鍾意借花草嘅字：諗法有種子（seed）、問題有根（root）、公司會開分枝（branch out）。先諗嗰種植物做緊乜嘢，再放返句子入面。',
      ex: ['We must find the *root* of the problem, or it will grow back.', 'root 係根。野草唔連根拔走，會再生出嚟；問題都係。', 'it will grow back'],
      l: [
        { n: '諗法同問題', s: [
          ['Her words *planted a seed*, and a year later I changed jobs.', '佢嘅話喺我心入面種下一個念頭，一年後我轉咗工。', ['令我開始想', '令我去種花', '令我好嬲'], 'a year later I changed jobs', '一粒種子，後來長大成決定。'],
          ['Stop this small lie now. *Nip it in the bud*.', '呢個細細嘅大話，而家就要制止佢。', ['一開始就制止', '由佢長大', '送一束花'], 'Stop this small lie now', 'bud 係花蕾。未開花就剪走：一開始就制止。'],
          ['The idea never *took root*; everyone forgot it in a week.', '嗰個諗法冇留低嚟，一星期大家就唔記得咗。', ['留喺人心入面', '賣到錢', '寫喺紙上'], 'everyone forgot it', '冇生根，風一吹就走咗。'],
          ['Their friendship *blossomed*, and now they are never apart.', '佢哋嘅友情開晒花，而家形影不離。', ['變得好好', '慢慢變淡', '突然完咗'], 'never apart', '好似花一樣開得燦爛：感情越嚟越好。'],
          ['We *weeded out* the weak plans and kept the best two.', '我哋淘汰咗差嘅計劃，留低最好嘅兩個。', ['挑出嚟掉咗', '全部留低', '重寫一次'], 'kept the best two', 'weed 係野草。拔行唔要嘅，留低好嘅。'],
          ['His hopes *withered* when nobody called back.', '冇人返電，佢嘅希望慢慢枯萎咗。', ['慢慢消失', '越嚟越大', '終於成真'], 'nobody called back', '冇水嘅花會枯：希望都會。']] },
        { n: '生意同人', s: [
          ['The bakery is *branching out*: now it sells soup too.', '麵包舖頭擴展業務，而家都賣湯。', ['做多幾樣生意', '閂門', '搬去樹下'], 'now it sells soup too', 'branch 係樹枝。大樹伸出新枝：做新嘅生意。'],
          ['After ten years of work, they can *reap the rewards*.', '努力咗十年，佢哋終於有收穫。', ['得到成果', '俾出更多', '重新開始'], 'After ten years of work', 'reap 係收割。種咗十年，而家收成。'],
          ['She is a *late bloomer*: she wrote her first book at sixty.', '佢大器晚成，六十歲先寫第一本書。', ['好遲先成功嘅人', '晚瞓嘅人', '種花嘅人'], 'her first book at sixty', 'bloom 係開花。開得遲，一樣靚。'],
          ['Money does not *grow on trees*, so turn off the lights.', '錢唔會喺樹上面生出嚟，所以要熄燈。', ['好容易得到', '好難數', '會生鏽'], 'turn off the lights', '如果樹上有錢，就唔使省電咗。'],
          ['He is a *thorn in my side*: he complains every day.', '佢係我嘅眼中釘，每日都投訴。', ['令我煩嘅人', '我最好嘅朋友', '我嘅醫生'], 'complains every day', 'thorn 係刺。身邊有一條刺：不停令你難受。'],
          ['Do not *beat around the bush*. Just tell me the price.', '唔好兜圈，直接話俾我知價錢。', ['兜圈唔直講', '喺樹下休息', '大聲叫'], 'Just tell me the price', '只喺樹叢出面打嚟打去，唔走入去：唔講重點。']] }] },
    tx: [
      { k: 'seed', t: '種子包', from: 'OLD BARN SEEDS', head: 'Giant Sunflower', cells: [['SOW', 'Mar–May'], ['DEPTH', '2 cm'], ['HEIGHT', '3 m']], heads: ['Sowing', 'Care', 'Harvest'], b: `
S The tallest flower in our book.|S It|V will look|A into your bedroom window.=我哋目錄入面最高嘅花。佢會望入你瞓房嘅窗。

V *Sow*|O two seeds|A in each hole,|D two centimetres deep.=每個洞放兩粒種子，兩厘米深。
M When both come up,|V keep|O the stronger one.=兩棵都生出嚟嘅話，留低比較壯嘅一棵。

V Keep|O the soil|C *moist*,|- but|V never leave|O the roots|A in water.=泥土要保持濕潤，但唔好俾條根浸喺水入面。
V Tie|O the *stem*|A to a stick|M before the summer winds arrive.=夏天嘅風嚟到之前，將莖綁喺一枝棍上。

M When the back of the flower turns yellow,|S the seeds|V are|C ready.=花嘅背面變黃，啲種子就可以收喇。
V Leave|O some|M for the birds.|S They|V are|C better at this than you.=留一啲俾雀仔。呢件事，佢哋叻過你。`,
        w: [['Sow', 3, ['種下（種子）', '縫衫', '豬'], 'two seeds in each hole', '將種子放入洞入面：種下。讀音好似 so。'], ['moist', 15, ['有啲濕', '好乾', '好硬'], 'never leave the roots in water', '要有水，但唔可以浸喺水入面：啱啱好濕濕嘅。'], ['stem', 81, ['莖', '花瓣', '種子'], 'to a stick', '成枝花靠佢撐住，風大就要綁住：莖。']],
        q: [['兩棵都生出嚟，要點樣做？', '留低比較壯嘅一棵', '全部拔走', '分俾鄰居', 2], ['淋水要注意乜嘢？', '濕潤，但唔好浸水', '越多越好', '夏天唔使淋', 3], ['點樣知種子可以收？', '花嘅背面變黃', '花瓣變紅', '雀仔飛走', 5]] },
      { k: 'talk', t: '我嘅植物死咗', av: 'staff', pic: 'glyphpot', vo: 'fm', b: `
B>S My plant|V is dying.|S I|V do|O everything|M for it.=我嘅植物就快死。我乜都為佢做齊。
A>M How often|V do|S you|V water|O it?=你幾耐淋一次水？
B>M Every morning.|- And|M every night.|- And|M when it looks sad.=每日朝早，仲有每日夜晚，仲有佢睇落傷心嗰陣。
A>S It|V is|C a cactus.|S It|V lives|A in the *desert*.=佢係仙人掌，住喺沙漠。
B>- So?=嗰又點樣？
A>- So|S you|V are *drowning*|O it.|S The roots|V are rotting.=即係你就快浸死佢。佢嘅根爛咗。
B>- Oh.|S I|V thought|N it was crying.=吓，我以為佢喊緊。
A>V Take|O it|A out,|V cut off|O the brown bits,|- and|V *leave* it alone.=將佢攞出嚟，剪走啡色嘅部分，跟住唔好理佢。
B>- For how long?=幾耐？
A>V Come back|M in a month.|V Bring|O photos,|C not flowers.=一個月後再嚟。帶相嚟，唔好帶花嚟。`,
        w: [['desert', 32, ['沙漠', '甜品', '海底'], 'It is a cactus', '仙人掌住嘅地方，差唔多冇水。'], ['drowning', 28, ['用太多水整死', '畫畫', '救活'], 'Every morning|every night', '早晚淋水，好似將佢撳落水。'], ['leave', 7, ['唔好理佢', '離開佢', '樹葉'], 'alone|in a month', 'leave it alone 係一成塊：唔好再理佢。']],
        q: [['植物點解就快死？', '水太多', '水太少', '太陽太猛', 5], ['店員叫佢點樣做？', '剪走壞嘅，唔好理佢', '每日多淋一次', '買一盆新嘅', 7], ['「帶相，唔好帶花」係講乜嘢？', '希望植物仲在生', '舖頭入面唔收花', '佢鍾意影相', 9]] },
      { k: 'news', t: '紅蘿蔔上嘅戒指', head: 'The Ring on the Carrot', pic: 'glyphcarrot', b: `
M In 1995,|S a woman in Sweden|V took off|O her wedding ring|M before baking for Christmas.=1995 年，瑞典一個女人焗聖誕糕點之前，脫下咗結婚戒指。
M When she finished,|S the ring|V had *vanished*.=做完之後，戒指唔見咗。
S The family|V even lifted|O the kitchen floor.=屋企人連廚房嘅地板都揭開嚟搵。

M Sixteen years later,|S she|V was pulling up|O carrots|A in the garden.=十六年後，佢喺花園入面拔紅蘿蔔。
S One|V was|C tiny.|S She|V nearly *threw* it away.=其中一條好細，佢差啲掉咗佢。
A Around its middle,|C tight as a belt,|V was|S the ring.=佢條腰上面套住嘅，就係嗰隻戒指。

S Her husband|V thinks|N it fell into the kitchen waste and became *compost* for the garden.=老公估計，戒指跌入廚餘，變成咗花園嘅堆肥。
S The carrot|V had simply grown|A through it.=紅蘿蔔只係啱啱好穿過佢生大。
S It|V happened|M again|A in Canada|M in 2017:|C another garden, another carrot, another ring.=2017 年，加拿大又發生一次：另一個花園、另一條紅蘿蔔、另一隻戒指。`,
        w: [['vanished', 12, ['唔見咗', '變大咗', '變乾淨咗'], 'even lifted the kitchen floor', '要揭開地板去搵，即係唔見咗。'], ['threw', 25, ['掉咗（同 away 一齊）', '收藏', '食掉'], 'tiny|nearly', '太細，冇用，差啲唔好佢。'], ['compost', 5, ['堆肥', '電腦', '一份禮物'], 'the kitchen waste|for the garden', '菜葉果皮放久咗，變成花園嘅養分。']],
        q: [['佢點解脫下戒指？', '要焗糕點', '要種花', '同老公嗌交', 0], ['戒指喺邊度搵到？', '套喺一條紅蘿蔔上', '廚房地板下面', '鄰居屋企', 5], ['老公估計戒指點樣去到花園？', '跟廚餘變成堆肥', '俾雀仔叼走', '細路埋下去', 6]] },
      { k: 'chat', t: '天台花園羣組', from: 'Rooftop Garden', who: ['Priya', 'Tom', 'Mrs Lau', 'You'], me: 'D', heads: ['Sunday 18:20'], b: `
A>S Who|V watered|O the tomatoes|M today?=今日邊個替番茄淋咗水？
B>- Me!|M At nine.=我！九點嗰陣。
C>- Me too.|S They|V looked|C *thirsty*.=我都有，佢哋睇落好頸渴。
D>- Oh no.|S I|V did|O it|M at lunch.=弊喇，我中午都淋咗。
A>- And|S it|V rained|M at four.=而且四點仲下咗雨。
B>- So|S we|V are growing|O soup.=咁我哋種緊湯喇。
C>S We|V need|O a *rota*:|C one name for each day.=我哋要一張輪值表：每日寫一個名字。
D>S I|V 'll take|O Mondays.|S Who|V 's *in charge of*|O the snails?=我做星期一。蝸牛由邊個負責？
A>S Nobody|V waters|O the snails,|- please.=請唔好替蝸牛淋水。`,
        w: [['thirsty', 28, ['口渴', '三十歲', '好污糟'], 'watered the tomatoes', '覺得佢哋要飲水，先會去淋水。'], ['rota', 5, ['輪值表', '焗爐', '一種番茄'], 'one name for each day', '隔籬解釋咗：每日一個名字。'], ['in charge of', 7, ['負責', '收費', '充電'], 'I\'ll take Mondays', '前一句分緊工：我做星期一。']],
        q: [['番茄今日有乜嘢問題？', '水太多', '俾人偷咗', '仲未熟', 5], ['Mrs Lau 提議點樣做？', '每日一個人負責', '唔再種番茄', '買一把遮', 6], ['「we are growing soup」係講乜嘢？', '泥土濕得好似湯', '今晚飲番茄湯', '佢哋煮緊飯', 5]] },
      { k: 'feat', t: '過關：唔可以食嘅米', from: 'SEEDS AND PEOPLE', head: 'The Hungry Men Who Guarded the Food', sub: 'They had tonnes of rice, beans and potatoes. They did not eat one.', by: 'Ivo Lang', pic: 'seedvault', pull: 'The seeds were not theirs.', b: `
M In 1941,|S the city of Leningrad|V was surrounded|M by the German army.=1941 年，列寧格勒俾德軍包圍。
S No food|V could *get in*.=食物運唔入去。
M That winter,|S hundreds of thousands of people|V died|M of hunger and cold.=嗰個冬天，幾十萬人餓死、凍死。

A In the middle of the city|V stood|S a building|D full of food.=市中心有一座大樓，入面全係食物。
S It|V was|C one of the largest *collections* of seeds|D in the world.=佢係世上最大嘅種子收藏之一。
S A scientist named Nikolai Vavilov|V had gathered|O them|M from five continents.=佢哋由科學家瓦維洛夫由五大洲收集返嚟。
S He|V had seen|O hunger|M as a boy,|- and|S he|V wanted to end|O it.=佢細個嗰陣見過饑荒，好想終結饑荒。

S His workers|V locked|O the doors|- and|V *guarded*|O the seeds|M day and night,|M from thieves and from rats.=佢嘅同事鎖上門，日夜睇實啲種子，防賊，都防老鼠。
S They|V burned|O boxes and old paper|N to keep the potatoes from freezing.=佢哋燒紙箱同舊紙，令薯仔唔會結冰。
S At least nine of them|V starved to death.|S One|V died|A at his desk,|M with bags of rice all around him.=佢哋最少有九個人餓死。有一個死喺書桌前，四周都係一袋袋嘅米。

S Why|V did|S they|V not eat|O them?=佢哋點解唔食？
S The seeds|V were not|C theirs.|S They|V were|C for the people who came after the war.=嗰啲種子唔係佢哋嘅，係留俾戰後嘅人。
S Some of the plants on your plate tonight|V may be|C grandchildren of those seeds.=今晚你碟上嘅蔬菜，可能就係嗰啲種子嘅後代。`,
        w: [['get in', 25, ['入到入面', '起身', '落車'], 'surrounded', '四面俾包圍，乜嘢都入唔到。'], ['collections', 14, ['收藏', '機場', '俾錢'], 'gathered them from five continents', 'collect 係收集。由各地收集返嚟嘅嘢。'], ['guarded', 22, ['把守', '食晒', '賣出'], 'from thieves and from rats', '鎖門、防賊：睇實佢。']],
        q: [['大樓入面有乜嘢？', '世界各地嘅種子', '德國軍人', '好多書', 4], ['佢哋點解燒紙箱？', '令薯仔唔會結冰', '煮飯', '嚇走老鼠', 8], ['佢哋點解唔食嗰啲米？', '要留俾將來嘅人', '米已經壞喇', '唔明點樣煮', 11]] }
    ],
    wd: [
      { n: '花園入面嘅嘢', w: ['greenhouse|A|溫室|It is warm in the greenhouse.|溫室入面好暖。', 'watering can|O|淋水壺|Fill the watering can.|將淋水壺裝滿。', 'spade|O|鏟子|I dug a hole with a spade.|我用把鏟掘咗一個洞。', 'lawn|A|草地|Please keep off the lawn.|請唔好踏草地。', 'hedge|O|樹籬|A cat came through the hedge.|一隻貓穿過樹籬行過嚟。', 'compost|O|堆肥|Old tea leaves make good compost.|舊茶葉可以做好好嘅堆肥。', 'fence|O|圍欄|The fence needs paint.|圍欄要油喇。', 'shed|A|細木棚|The tools are in the shed.|工具喺細木棚入面。'] },
      { n: '植物嘅部分', w: ['stem|O|莖|The stem is as thick as my arm.|莖同我嘅手臂一樣粗。', 'petal|O|花瓣|One petal fell on the table.|一片花瓣跌咗喺枱上。', 'leaf|O|葉|A yellow leaf means too much water.|葉變黃，係水太多。', 'bud|O|花蕾|There is a new bud today.|今日有一個新花蕾。', 'thorn|O|刺|I have a thorn in my finger.|我嘅手指有一條刺。', 'seed|O|種子|This seed is a hundred years old.|呢粒種子有一百年咗。', 'trunk|O|樹幹；車尾箱|We could not get our arms around the trunk.|我哋攬唔晒嗰條樹幹。', 'vine|O|藤|The vine has reached the roof.|藤已經爬到屋頂。'] },
      { n: '種花嘅動作', w: ['dig|V|掘|Dig a deep hole.|掘一個深洞。', 'sow|V|播種|We sow beans in April.|我哋四月種豆。', 'prune|V|修剪|Prune the roses in winter.|冬天修剪玫瑰。', 'weed|V|拔野草；野草|I weed the garden on Sundays.|我星期日拔野草。', 'pick|V|摘；揀|You can pick the tomatoes now.|你可以摘番茄喇。', 'bloom|V|開花|These flowers bloom at night.|呢啲花喺夜晚開。', 'wither|V|枯萎|Roses wither without water.|冇水，玫瑰會枯萎。', 'sprout|V|發芽|Old potatoes sprout in the dark.|舊薯仔喺暗處會發芽。'] },
      { n: '花園入面嘅客人', w: ['bee|S|蜜蜂|A bee is asleep in the flower.|一隻蜜蜂喺花入面瞓着咗。', 'worm|S|蟲；蚯蚓|A worm is good for the soil.|蚯蚓對泥土有益。', 'snail|S|蝸牛|The snail crossed the path by lunch.|蝸牛喺午飯前過咗嗰條小路。', 'butterfly|S|蝴蝶|A butterfly landed on her hat.|一隻蝴蝶停喺佢嘅帽上。', 'squirrel|S|松鼠|The squirrel hid every nut.|松鼠將每粒果仁都收埋咗。', 'ladybird|S|瓢蟲|A ladybird eats fifty insects a day.|瓢蟲一日食五十隻細蟲。', 'gardener|S|園丁|Our gardener talks to the trees.|我哋嘅園丁同樹講嘢。', 'scarecrow|S|稻草人|Birds sit on our scarecrow.|雀仔坐喺我哋嘅稻草人上。'] }
    ],
    bl: { t: '花園入面嘅字', tip: ['中心唔變，用法會變', '諗吓嗰個字最原本嘅樣：branch 係由主幹分出去嘅一枝。樹有分枝，銀行都有分行。中心一樣，換咗地方用。'], s: [
      ['branch', '由主幹分出去', 'tree', ['A bird is sitting on the top *branch*.', '一隻雀坐喺最高嘅樹枝上。', '樹枝', '分行', '樹根', '由樹幹分出去：樹枝。'], ['My bank has a *branch* near the station.', '我嘅銀行喺車站附近有分行。', '分行', '樹枝', '一棵樹', '由總行分出去：分行。']],
      ['pick', '由好多入面攞一個', 'hand', ['*Pick* a card, any card.', '揀一張牌，邊張都可以。', '揀', '摘', '打', '由一疊牌入面攞一張：揀。'], ['We *pick* apples every October.', '我哋每年十月摘蘋果。', '摘', '投票揀', '賣', '由樹上一個個攞落嚟：摘。']],
      ['plant', '放落地，固定咗', 'glyphpot', ['Do not forget to water the *plant*.', '唔好唔記得替嗰盆植物淋水。', '植物', '工廠', '計劃', '種落泥度生大嘅：植物。'], ['Two hundred people work at the car *plant*.', '二百人喺嗰間車廠工作。', '工廠', '植物', '花園', '機器固定喺一個地方：工廠。']]] },
    fl: { t: '花園筆記', tip: ['時間、數目、顏色，都要對得上', '捉甩漏，先睇三樣：時間對得上嗎？數目夠嗎？前面有冇講過相反嘅話？讀真文章嗰陣，發現對唔上，就回頭重讀嗰一句。'], s: [
      ['MY TOMATOES', [['I planted ten tomato seeds in April.', '四月，我種咗十粒番茄種子。'], ['Every one of them came up.', '每一粒都發咗芽。'], ['I was sorry to lose half of them.', '可惜死咗一半。'], ['Now I have ten strong plants.', '而家我有十棵健壯嘅番茄。']], 2, ['I was very proud of them.', '我為佢哋感到驕傲。'], '全部發芽，最後都有十棵：冇死過一半。'],
      ['THE ROSE', [['This rose has no smell at all.', '呢種玫瑰完全冇香味。'], ['It is loved for its deep red colour.', '大家鍾意佢深紅嘅顏色。'], ['It flowers from May to July.', '佢五月到七月開花。'], ['Its sweet smell fills the garden.', '佢嘅香味充滿成個花園。']], 3, ['Its colour lights up the garden.', '佢嘅顏色照亮成個花園。'], '第一句講冇香味，尾句又講好香。'],
      ['A DRY SUMMER', [['It did not rain for three months.', '三個月冇落雨。'], ['The river was full to the top.', '河水滿到邊。'], ['The lawn turned brown.', '草地變成啡色。'], ['We gave the trees our bath water.', '我哋用沖涼水淋樹。']], 1, ['The river was only a line of mud.', '條河淨返泥。'], '三個月冇雨，河水唔會滿。'],
      ['THE NEW NEIGHBOUR', [['She has never had a garden before.', '佢以前從來冇過花園。'], ['She asks me the name of every flower.', '每種花佢都問我叫乜嘢名。'], ['Yesterday she watered a plastic plant.', '尋日佢替一棵膠花淋水。'], ['She has been a gardener for thirty years.', '佢做咗三十年園丁。']], 3, ['She has been learning for one week.', '佢學咗一個星期。'], '從來冇過花園，唔會係三十年嘅園丁。'],
      ['SNAILS', [['Snails come out at night.', '蝸牛夜晚出嚟。'], ['So look for them at noon.', '所以中午去搵佢哋啦。'], ['Take a torch with you.', '帶一枝手電筒去。'], ['They hate the hot sun.', '佢哋憎猛烈嘅太陽。']], 1, ['So look for them after dark.', '所以天黑之後去搵佢哋啦。'], '夜晚先出嚟，又要帶手電筒：唔係中午。'],
      ['THE OLD TREE', [['My father planted this tree last spring.', '呢棵樹係我爸爸舊年春天種嘅。'], ['It is older than our house.', '佢比我哋嘅屋仲要老。'], ['My grandfather used to climb it.', '我爺爺以前成日爬上去。'], ['Nobody will ever cut it down.', '永遠唔會有人斬咗佢。']], 0, ['Nobody knows who planted this tree.', '冇人知呢棵樹係邊個種嘅。'], '爺爺細個嗰陣已經爬過，唔會係舊年先種。']] },
    qs: { t: '園丁嘅答', tip: ['How 後面，多一個字', '答案係次數：how often；幾長時間：how long；數目：how many；水、泥土呢啲數唔到嘅：how much。'], s: [
      ['I water them *twice a week*.', '我一星期淋兩次水。', [['How often do you water them?', '你幾耐淋一次水？'], ['How much water do you use?', '你用幾多水？'], ['How long is the hose?', '水喉有幾長？']], 'twice a week 係次數：how often。'],
      ['They need *about ten weeks* to grow.', '佢哋要大約十個星期先長大。', [['How long do they take to grow?', '佢哋要幾耐先長大？'], ['How tall do they grow?', '佢哋會長到幾高？'], ['How many did you plant?', '你種咗幾多棵？']], 'ten weeks 係一段時間：how long。'],
      ['*The one with the yellow flowers* is the oldest.', '開黃花嗰棵最老。', [['Which plant is the oldest?', '邊一棵最老？'], ['Why are the flowers yellow?', '花點解係黃色？'], ['How old are you?', '你幾歲？']], '由幾棵入面指出一棵：which。'],
      ['Those are *my neighbour\'s* gloves.', '嗰個係我鄰居嘅手套。', [['Whose gloves are those?', '嗰個係邊個嘅手套？'], ['Who is your neighbour?', '你嘅鄰居係邊個？'], ['Where are my gloves?', '我嘅手套喺邊度？']], '答案係「邊個嘅」：whose。'],
      ['*Snails* ate the lettuce.', '蝸牛食咗生菜。', [['What happened to the lettuce?', '生菜發生咗乜嘢事？'], ['Do you like lettuce?', '你鍾意生菜嗎？'], ['When do snails sleep?', '蝸牛幾時瞓覺？']], '生菜唔見咗，問嘅係發生咗乜嘢事。'],
      ['No, *it is too early*. Wait until May.', '唔得，太早喇，等到五月啦。', [['Can I plant them now?', '我而家可以種嗎？'], ['When is your birthday?', '你幾時生日？'], ['Where should I plant them?', '我應該種喺邊度？']], '答案由 No 開始：問嘅係「可唔可以」。']] }
  });
})(window.ENG_ROUTE);
/* 第 87、88 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.blooms[n] = m.bl; R.flaws[n] = m.fl; R.asks[n] = m.qs; };

  /* ═════ 第 87 站 山上 ═════ */
  S(87, {
    st: { n: '山上', can: '睇得明行山路線、天氣警告同求救建議；讀登山故事，都知佢哋有幾凍、有幾攰', st: [91], art: 's87',
      more: ['由中心諗開去，唔使逐個背', '讀到唔妥，就要停低', '答案係「因為…」，佢問嘅係點解'] },
    tr: { n: '凍暖講人', idea: '英文用溫度講人嘅態度：暖（warm）係親切，凍（cold、icy）係唔友善，熱（heated）係激動，涼（cool）係冷靜。唔明嘅字如果同凍暖有關，先諗吓你想唔想行埋嗰個人度。',
      ex: ['He gave me an *icy* look and turned his back.', 'icy 係好似冰一樣。佢仲轉過身去：好唔友善。', 'turned his back'],
      l: [
        { n: '凍', s: [
          ['We got a *frosty* welcome: nobody smiled.', '對方好冷淡，冇人笑。', ['冷淡嘅', '熱情嘅', '落雪嘅'], 'nobody smiled', 'frost 係霜。迎接你嘅人好似結咗霜。'],
          ['She gave him *the cold shoulder* all evening and never spoke to him.', '佢成晚都唔理佢，一句話都冇講。', ['唔理睬', '一件外套', '一個擁抱'], 'never spoke to him', '用膊頭對住你，唔用塊面：唔理你。'],
          ['He got *cold feet* the day before the wedding and ran away.', '婚禮前一日，佢臨陣退縮，走咗。', ['臨陣退縮', '腳受傷', '買咗新鞋'], 'ran away', '隻腳凍咗就唔想行前：突然驚。'],
          ['The news *sent a chill* down my spine; I could not sleep.', '嗰個消息令我打冷震，瞓唔着。', ['令人驚', '令人發笑', '令人肚餓'], 'could not sleep', '背脊一陣涼：係驚，唔係天氣凍。'],
          ['Prices are *frozen* until June. They cannot go up.', '價錢凍結到六月，唔可以加。', ['唔准變動', '放喺雪櫃', '大減價'], 'They cannot go up', '結咗冰嘅嘢唔會動：價錢都一樣。'],
          ['He killed them *in cold blood*, without feeling a thing.', '佢冷血咁殺咗佢哋，毫無感覺。', ['毫無感情咁', '喺冬天', '唔小心'], 'without feeling a thing', '血係凍嘅：完全冇感情。']] },
        { n: '熱同涼', s: [
          ['Grandma gave my friends a *warm* welcome and a lot of cake.', '外婆好親切咁招呼我嘅朋友，仲請佢哋食好多蛋糕。', ['親切嘅', '好短嘅', '奇怪嘅'], 'a lot of cake', '令人覺得暖：親切。'],
          ['It became a *heated* argument, and someone threw a cup.', '爭論越嚟越激烈，有人仲掟杯。', ['激烈嘅', '靜嘅', '有趣嘅'], 'threw a cup', '好似煮滾咗一樣：人人都好激動。'],
          ['When the lights went out, she *kept a cool head* and found the door.', '燈熄咗，佢保持冷靜，搵到門口。', ['保持冷靜', '戴上帽', '大聲叫'], 'found the door', '頭腦係涼嘅，就諗得清楚。'],
          ['He is *hot-headed*: he shouts first and thinks later.', '佢好衝動，鬧咗人先，之後先諗。', ['衝動嘅', '發燒嘅', '聰明嘅'], 'shouts first', '頭係熱嘅：唔諗清楚就做。'],
          ['Her speech *warmed* the crowd up, and soon everyone was singing.', '佢嘅話炒熱咗氣氛，好快人人都唱緊歌。', ['炒熱氣氛', '令人入瞓', '趕走'], 'soon everyone was singing', '一開始凍凍嘅，之後全部人熱起嚟。'],
          ['Go for a walk and *cool off*. You are too angry to talk.', '去行吓，冷靜一下啦，你太嬲，傾唔下去。', ['冷靜一下', '開冷氣', '繼續鬧'], 'too angry to talk', '由熱變涼：等怒氣退去。']] }] },
    tx: [
      { k: 'peak', t: '行山路線卡', from: 'EAGLE PASS TRAILS', head: 'Mount Garrow in a Day', no: '14 km · 7 hours · Hard', pts: [['Car park', 0, 300], ['Lake', 4, 620], ['Hut', 6, 980], ['Summit', 8, 1420], ['Car park', 14, 300]], heads: ['Car park to lake', 'Lake to hut', 'Hut to summit', 'The way down'], b: `
V Start|M before seven.|S Clouds|V often cover|O the top|M after noon.=七點前出發。中午之後，山頂成日有雲。

S An easy path|A through the forest.=一條穿過森林嘅易行小路。
V Fill|O your bottles|A here.|S There|V is|S no water|A higher up.=喺呢度裝滿水樽，再上去就冇水喇。

S The path|V becomes|C *steep*.|V Use|O your hands|M as well as your feet.=路變得好斜，手腳都要用。

V Stay|A on the *ridge*,|- and|V keep away|A from the edge.=沿住山脊行，唔好行近邊緣。
S The last twenty metres|V are|C loose stones.=最後二十米係鬆動嘅石頭。
M In fog,|V turn back.|S The mountain|V will wait|M for you.=有霧就回頭。山會等你。

V Take|O the same path|A down.|S Most accidents|V happen|M on the way *down*,|M when people are tired.=沿原路落山。大部分意外都喺落山時發生，因為人攰咗。`,
        w: [['steep', 22, ['斜', '平', '闊'], 'Use your hands as well as your feet', '要用手爬，即係好斜。'], ['ridge', 81, ['山脊', '湖底', '停車場'], 'keep away from the edge', '兩邊都係邊緣，行喺中間最高嗰條線：山脊。'], ['down', 15, ['落山', '上山', '休息'], 'when people are tired', '先上山，後落山。攰嗰陣係落山。']],
        q: [['點解要喺湖邊裝水？', '再上去就冇水', '嗰度嘅水最好飲', '要洗手', 2], ['有霧要點樣做？', '回頭', '行快少少', '喺山頂等', 6], ['最多意外喺幾時發生？', '落山嗰陣', '過湖嗰陣', '出發嗰陣', 7]] },
      { k: 'talk', t: '爭少少就到', av: 'f1', pic: 'mountain flag', vo: 'fm', b: `
B>S The top|V is|A just there!|S I|V can see|O it.=山頂就喺嗰度！我睇到。
A>S I|V can see|O the clouds behind it.=我見到佢後面嘅雲。
B>- Twenty minutes,|- that's all.|S We|V 've come|A so far.=二十分鐘就到，我哋已經行咗咁遠。
A>S Your lips|V are|C blue.|- And|S you|V 're *shivering*.=你嘅口唇發藍，仲打緊冷震。
B>S I|V 'm|C fine.|S I|V just need|N to sit down.=我冇事，坐一陣就好。
A>- No.|S That|V 's|C the cold talking.|M If you sit,|S you|V won't get up.=唔得，係寒冷令你咁樣講。你一坐低，就唔會再起身。
B>- So|S we|V *give up*?=咁我哋就放棄？
A>S We|V turn back.|S That|V 's not|C the same thing.=我哋回頭。嗰樣係兩回事。
B>S The mountain|V *beat* us.=山贏咗我哋。
A>- No.|S The mountain|V is still|A here.|- And|S so|V are|S we.=唔係，山仲喺度，我哋都仲喺度。`,
        w: [['shivering', 5, ['打冷震', '唱歌', '出汗'], 'Your lips are blue', '口唇發藍，係好凍：身體打緊冷震。'], ['give up', 25, ['放棄', '企起身', '送禮物'], 'turn back', '行到一半回頭，佢覺得係認輸。'], ['beat', 73, ['打敗', '拍打', '帶領'], 'The mountain|give up', '好似比賽一樣：山贏咗，人輸咗。']],
        q: [['A 點解唔俾 B 坐低？', '坐低就起唔到身', '石頭好污糟', '時間好早', 5], ['佢哋最後點樣做？', '回頭', '行到山頂', '等人嚟救', 7], ['A 覺得回頭係乜嘢？', '唔等於放棄', '好瘀', '山嘅錯', 7]] },
      { k: 'news', t: '唔聽電話嘅迷路人', head: 'Lost Hiker Ignores Unknown Number', pic: 'mountain phone', b: `
M At nine o'clock one morning in October 2021,|S a hiker|V set off|A up the highest mountain in Colorado.=2021 年 10 月一個朝早九點，一個人出發去爬科羅拉多州最高嘅山。
M By eight that evening,|S he or she|V had not come back,|- and|S someone|V *raised the alarm*.=到夜晚八點仲未返嚟，有人報咗警。

S Five rescuers|V searched|M until three in the morning.=五個救援人員搜索到凌晨三點。
S They|V also rang|O the hiker's phone|M again and again.=佢哋亦不停打嗰個人嘅手機。
S Nobody|V *picked up*.=冇人接聽。

M The next morning|S the hiker|V walked|A back to the car,|C cold but unhurt.=第二日朝早，嗰個人自己行返停車場，好凍，但冇受傷。
S The calls|V had come through.|S The hiker|V had ignored|O them,|M because the number was unknown.=電話係打得通嘅，不過佢冇理會，因為係陌生號碼。

S The rescue team|V had|O one request.=救援隊得一個請求。
M If you are lost and your phone keeps ringing,|- please|V *answer* it.=如果你迷咗路，而電話不停響，請接聽。`,
        w: [['raised the alarm', 7, ['報警求助', '調高鬧鐘', '熄咗燈'], 'had not come back', '人冇返嚟，要叫人去搵。'], ['picked up', 25, ['接聽', '撿起嚟', '載走'], 'rang the hiker\'s phone', '電話響咗，攞起嚟聽。今次冇人接。'], ['answer', 24, ['接聽', '答案', '賣咗'], 'your phone keeps ringing', '電話響，就要接。']],
        q: [['救援隊點樣搵嗰個人？', '上山搜索，都打電話', '只打電話', '用直升機', 3], ['嗰個人點解唔聽電話？', '唔識嗰個號碼', '電話冇電', '瞓着咗', 6], ['嗰個人最後點樣？', '自己行返停車場', '俾直升機救走', '受咗重傷', 5]] },
      { k: 'step', t: '迷路點算', from: 'MOUNTAIN RESCUE', head: 'Lost? Remember S.T.O.P.', cells: [['CARRY', 'WHISTLE + TORCH'], ['SIGNAL', '3 BLASTS']], pic: 'lost whistle', b: `
S Being lost|V is not|C dangerous.|S *Panic*|V is.=迷路唔危險，慌張先危險。

- S for Stop.|V Sit down.|V Drink|O some water.=S 係 Stop：坐低，飲啲水。
- T for Think.|M When|V did|S you|M last|V know|N where you were?=T 係 Think：你最後一次知自己喺邊度，係幾時？
- O for Observe.|V Look|A for paths, rivers and smoke.|V Listen|A for cars.=O 係 Observe：搵小路、河流同煙，聽吓有冇車聲。
- P for Plan.|M If you are not sure,|V *stay put*.=P 係 Plan：唔肯定嘅話，就留喺原地。

V Blow|O your whistle|M three times,|V wait|O a minute,|- and|V blow|M again.=吹三下哨子，等一分鐘，再吹。
M At night,|V put on|O all your clothes|- and|V sit|A on your bag,|C not on the *bare* ground.=夜晚，着上所有衫，坐喺背囊上，唔好直接坐喺地下。
S People|V are looking for|O you.|V Make|O it|C easy|N to find you.=有人搵緊你。令佢哋容易啲搵到你。`,
        w: [['Panic', 15, ['慌張', '野餐', '迷路'], 'is not dangerous', '迷路本身唔危險；一慌，就會做錯事。'], ['stay put', 7, ['留喺原地', '放低嘢', '繼續行'], 'If you are not sure', '唔肯定就唔好亂行。'], ['bare', 3, ['乜嘢都冇鋪嘅', '熊', '好硬嘅'], 'sit on your bag, not on', '要墊住背囊坐，唔好直接坐喺地下。']],
        q: [['四個步驟嘅第一個係乜嘢？', '停低', '大聲叫', '向山下跑', 1], ['唔肯定嗰陣要點樣？', '留喺原地', '跟住條河行', '爬上樹', 4], ['吹哨子要吹幾多下？', '三下', '一下', '不停吹', 5]] },
      { k: 'feat', t: '過關：第三十六個人', from: 'WOMEN WHO WENT FIRST', head: 'Buried on Everest, Then on Top of It', sub: 'They told her to stay at home. She climbed the highest mountain in the world.', by: 'Maya Osei', pic: 'everest', pull: 'You should be raising children.', b: `
M In 1969,|S a woman from northern Japan named Junko Tabei|V started|O a climbing club|D for women only.=1969 年，嚟自日本東北嘅田部井淳子，成立咗一個只收女性嘅登山會。
S Some men|V had refused|N to climb with her.=有啲男人唔肯同佢一齊行山。

M When the club planned to climb Everest,|S they|V looked for|O *sponsors*.=登山會計劃爬珠穆朗瑪峯時，佢哋四出搵人贊助。
S "You|V should be raising|O children."|S One company|V really said|O that.=「你哋應該留喺屋企帶細路。」真係有公司咁樣講。
S Each of them|V had to pay|O almost a year's wages.=每人要俾差唔多一年嘅工資。
S They|V sewed|O gloves|M from old car-seat covers.=佢哋用舊車座椅套縫手套。

M One night in May 1975,|S they|V were sleeping|A at 6,300 metres|M when an *avalanche* came down.=1975 年 5 月一個夜晚，佢哋瞓喺六千三百米高嘅地方，雪崩嚟咗。
S Tabei|V was buried|A under ice and snow|A with four others.=田部井同另外四個人俾冰雪活埋。
S Their guides|V *dug* them out.|S Everyone|V was|C alive.=嚮導將佢哋掘出嚟，所有人都生還。
S She|V could hardly walk|M for two days.=佢兩日差唔多行唔郁。
S She|V did not go home.=佢冇返屋企。

M Twelve days after the avalanche,|S she|V stood|A on top of the world,|C the first woman ever to do so.=雪崩後十二日，佢企喺世界之巔，係第一個做到嘅女人。
M Later|S she|V cleaned|O rubbish|A off mountains|- and|V kept climbing|M into her seventies.=後來，佢喺山上清理垃圾，七十多歲仲爬緊山。
S She|V did not like|O being called "the first woman".|S She|V preferred|O "the thirty-sixth person".=佢唔鍾意人哋叫佢「第一個女人」，寧願叫「第三十六個人」。`,
        w: [['sponsors', 32, ['出錢支持嘅人', '廚師', '對手'], "pay almost a year's wages", '有人肯出錢，就唔使自己俾咁多：要搵嘅係出錢嘅人。'], ['avalanche', 5, ['雪崩', '早餐', '閃電'], 'buried under ice and snow', '冰同雪由山上衝落嚟，將人埋住。'], ['dug', 25, ['掘出嚟（同 out 一齊）', '搵地方瞓', '綁住'], 'buried|alive', '人埋喺雪入面，要用手同工具掘。']],
        q: [['每個隊員要俾幾多？', '差唔多一年工資', '唔使俾', '一對手套嘅錢', 4], ['雪崩之後佢點樣做？', '繼續爬上去', '返屋企休息', '唔再行山', 10], ['佢鍾意人哋點樣叫佢？', '第三十六個人', '第一個女人', '隊長', 13]] }
    ],
    wd: [
      { n: '山嘅樣', w: ['ridge|A|山脊|We walked along the ridge.|我哋沿住山脊行。', 'cliff|A|懸崖|Do not stand near the cliff.|唔好站近懸崖。', 'slope|A|斜坡|The slope is covered in snow.|斜坡鋪滿咗雪。', 'cave|A|山洞|Bats live in this cave.|呢個山洞住咗蝙蝠。', 'stream|A|細溪；串流播放|We drank from a cold stream.|我哋飲冰涼嘅溪水。', 'boulder|O|大石|A boulder blocked the road.|一塊大石擋住咗路。', 'hut|A|細屋|The hut has six beds.|細屋有六張牀。', 'crevasse|A|冰川裂縫|The crevasse was hidden by snow.|裂縫俾雪冚住咗。'] },
      { n: '背囊入面', w: ['tent|O|帳篷|It took an hour to put up the tent.|搭帳篷用咗一個鐘。', 'sleeping bag|O|瞓袋|My sleeping bag smells of smoke.|我嘅瞓袋有煙味。', 'torch|O|手電筒|The torch needs new batteries.|手電筒要換電池。', 'compass|O|指南針|The compass always points north.|指南針永遠指住北方。', 'boots|O|靴|Dry your boots by the fire.|將靴放喺火隔籬整乾。', 'first-aid kit|O|急救包|There are plasters in the first-aid kit.|急救包入面有膠布。', 'flask|O|保溫樽|The tea in the flask is still hot.|保溫樽入面嘅茶仲係熱嘅。', 'gloves|O|手套|I lost one of my gloves.|我唔見咗一隻手套。'] },
      { n: '山上嘅動作', w: ['climb|V|爬|We climb slowly and talk a lot.|我哋慢慢爬，傾咗好多嘢。', 'descend|V|落山；下降|It is time to descend.|係時候落山咗。', 'stumble|V|絆一下|Tired people stumble more.|人攰咗，比較容易絆倒。', 'cling|V|緊緊捉住|Cling to the rope with both hands.|雙手緊緊捉住繩。', 'camp|V|露營|We camp by the lake every year.|我哋每年喺湖邊露營。', 'turn back|V|回頭|It is never too late to turn back.|回頭永遠唔會太遲。', 'shiver|V|打冷震|I began to shiver.|我開始打冷震。', 'trip|V|絆倒；旅程|Mind you do not trip on that root.|小心，唔好俾嗰條樹根絆倒。'] },
      { n: '天氣同身體', w: ['avalanche|S|雪崩|An avalanche can be very fast.|雪崩可以非常快。', 'blizzard|S|暴風雪|The blizzard lasted two days.|暴風雪持續咗兩日。', 'fog|S|霧|The fog hid the path.|霧遮住咗小路。', 'frostbite|S|凍傷|He lost a toe to frostbite.|佢因為凍傷，失去一隻腳趾。', 'blister|O|水泡|New boots gave me a blister.|新靴令我起咗水泡。', 'altitude|O|高度；海拔|Cooking is slow at this altitude.|喺呢個高度，煮食好慢。', 'numb|C|麻木嘅|My fingers are numb.|我嘅手指麻木咗。', 'breathless|C|抖唔到氣嘅|The stairs left me breathless.|行完樓梯，我抖唔到氣。'] }
    ],
    bl: { t: '山入面嘅字', tip: ['動作一樣，做嘅嘢唔同', '一個動作有一個最基本嘅樣。climb 係「一步步向上」，人可以行山，價錢都可以爬升。先睇主角係人定係嘢。'], s: [
      ['climb', '一步步向上', 'mountain', ['It took us six hours to *climb* the mountain.', '我哋用咗六個鐘爬上嗰座山。', '爬', '上升', '見到', '人一步步向上：爬。'], ['Prices *climb* every winter.', '每年冬天價錢都會上升。', '上升', '爬', '下跌', '價錢冇腳，慢慢向上：上升。']],
      ['trip', '腳步行出去', 'shoe', ['Our *trip* to the lake took two days.', '我哋去湖邊嘅旅程用咗兩日。', '旅程', '絆倒', '生意', '行出去一轉：旅程。'], ['Tie your laces or you will *trip*.', '綁好鞋帶，唔係你會絆倒。', '絆倒', '旅行', '遲到', '腳步行錯咗一下：絆倒。']],
      ['peak', '最高嗰點', 'flag', ['The *peak* is covered with snow all year.', '山頂成年都有雪。', '山頂', '繁忙時間', '山腳', '山最高嗰點：山頂。'], ['Trains cost more at *peak* times.', '繁忙時間，車費比較貴。', '最繁忙嘅', '山頂', '最平嘅', '人數最多嗰一刻：繁忙時間。']]] },
    fl: { t: '山上嘅紀錄', tip: ['唔合理，先回頭，唔好硬讀下去', '讀到一句覺得奇怪，有兩個可能：你漏睇咗一個細字（not、never、only），或者文章真係寫錯。望返轉頭一次，花三秒，慳三分鐘。'], s: [
      ['CAMP TWO', [['It is minus twenty tonight.', '今晚零下二十度。'], ['We slept outside in our shirts.', '我哋只着恤衫喺出面瞓。'], ['The water in my bottle is frozen.', '我樽入面嘅水結咗冰。'], ['My fingers hurt when I write this.', '我寫呢啲字時，手指好痛。']], 1, ['We slept in all our clothes.', '我哋着上所有衫瞓。'], '零下二十度，水都結咗冰，冇可能只着恤衫。'],
      ['THE GUIDE', [['Our guide has climbed this peak forty times.', '我哋嘅嚮導爬過呢座山四十次。'], ['He asked us which way to go.', '佢問我哋要行邊條路。'], ['He knows every stone on the path.', '佢識得路上每一嚿石頭。'], ['We felt safe with him.', '同佢一齊，我哋覺得好安全。']], 1, ['He never looked at the map.', '佢從來唔使睇地圖。'], '識得每一嚿石頭嘅人，唔使問你路。'],
      ['LOST AND FOUND', [['We could see nothing in the fog.', '霧入面乜嘢都睇唔到。'], ['We held one rope and walked slowly.', '我哋拉住一條繩，慢慢行。'], ['The view of the valley was beautiful.', '山谷嘅景色好靚。'], ['Then we heard a dog and found the hut.', '跟住聽到狗叫，搵到咗細屋。']], 2, ['We could not even see our feet.', '我哋連自己嘅腳都睇唔到。'], '霧入面乜嘢都睇唔到，邊度有景色？'],
      ['A SHORT WALK', [['The walk is only two kilometres.', '呢段路得兩公里。'], ['It is flat, and there is a cafe at the end.', '路係平嘅，終點有間咖啡舖。'], ['Small children can do it easily.', '細路都可以輕鬆行完。'], ['Bring a tent, a rope and food for three days.', '請帶帳篷、繩同三日食物。']], 3, ['Bring a hat and some coffee money.', '請帶頂帽同買咖啡嘅錢。'], '平路兩公里，唔使帶三日食物。'],
      ['THE CLIMBERS', [['Four climbers left the hut at dawn.', '四個登山者天亮時離開細屋。'], ['One of them hurt his knee and turned back.', '其中一個膝頭受傷，返咗轉頭。'], ['The other four reached the top at noon.', '其餘四個中午到達山頂。'], ['They took a photo for him.', '佢哋替佢影咗張相。']], 2, ['The other three reached the top at noon.', '其餘三個中午到達山頂。'], '四個人，一個回頭，淨返三個。'],
      ['ADVICE', [['The weather here changes very fast.', '呢度嘅天氣變得好快。'], ['Sun in the morning can be snow by lunch.', '朝早有太陽，中午可能落雪。'], ['Check the forecast, and check it again.', '睇天氣預報，再睇一次。'], ['If it is sunny at eight, leave your coat at home.', '八點有太陽嘅話，大衣就留喺屋企。']], 3, ['Even if it is sunny, take your coat.', '就算有太陽，都要帶大衣。'], '天氣會突然變，唔可以唔帶大衣。']] },
    qs: { t: '登山者嘅答', tip: ['先睇答案嘅第一個字', 'Because … 答嘅係 why；To … 都可以答 why（為咗乜嘢）；Yes／No 答嘅係 Did、Were、Can 開頭嘅問題。'], s: [
      ['*Because the wind was too strong*.', '因為風太大。', [['Why did you turn back?', '你哋點解回頭？'], ['How strong are you?', '你有幾強壯？'], ['Where does the wind come from?', '風由邊度嚟？']], 'Because 開頭，一定係答緊 why。'],
      ['*To see the sun come up*.', '為咗睇日出。', [['Why did you start at midnight?', '你哋點解半夜出發？'], ['When does the sun set?', '太陽幾時落山？'], ['What did you eat at the top?', '你哋喺山頂食咗乜嘢？']], 'To 加動作，係講「為咗乜嘢」：都係答 why。'],
      ['*Yes, once*. I cried all the way down.', '有，一次。我一路喊住落山。', [['Have you ever given up?', '你試過放棄嗎？'], ['How do you get down?', '你點樣落山？'], ['Who was crying?', '邊個喺喊？']], 'Yes 開頭，加上次數：問嘅係「有冇試過」。'],
      ['It was *cold, dark and very loud*.', '又凍又黑，仲好嘈。', [['What was the cave like?', '嗰個山洞係點樣嘅？'], ['Do you like the cave?', '你鍾意嗰個山洞嗎？'], ['Who found the cave?', '邊個發現嗰個山洞？']], 'What … like? 問嘅係「點樣嘅」，唔係鍾唔鍾意。'],
      ['We slept *in a small wooden hut*.', '我哋瞓喺一間細木屋。', [['Where did you spend the night?', '你哋喺邊度過夜？'], ['How did you sleep?', '你瞓得好嗎？'], ['Who built the hut?', '細屋係邊個起嘅？']], '答案係地方：where。'],
      ['*My father*. He took me up when I was six.', '我爸爸。我六歲時佢帶我上去。', [['Who taught you to climb?', '邊個教你行山？'], ['How old is your father?', '你爸爸幾歲？'], ['When did you stop climbing?', '你幾時唔再行山？']], '答案係一個人：who。']] }
  });

  /* ═════ 第 88 站 天空 ═════ */
  S(88, {
    st: { n: '天空', can: '睇得明機艙安全卡，聽得明機長講乜嘢；讀飛行故事，都知飛機出咗乜嘢事', st: [92], art: 's88',
      more: ['同一個字，喺天上同地下唔同', '數字、時間對唔上，就係甩漏', '答案唔完整？先補返問題'] },
    tr: { n: '字頭講大細', idea: '有啲字頭係講大細同程度：mini、micro 係細，mega 係大，super、ultra、hyper 係「超過、非常」，sub 係「喺下面」。遮住字頭，睇後面嗰個字，再放大或者縮細。',
      ex: ['The plane is *supersonic*: it flies faster than sound.', 'sonic 係聲，super 係超過：比聲仲要快。', 'faster than sound'],
      l: [
        { n: '大同細', s: [
          ['Tokyo is a *megacity*, with more than thirty million people.', '東京係超級大城市，有三千多萬人。', ['超大嘅城市', '小鎮', '空城'], 'more than thirty million people', 'mega 係非常大，city 係城市。'],
          ['Ten of us fitted into the *minibus*.', '我哋十個人坐入咗小巴。', ['小巴', '單車', '火車'], 'Ten of us', 'mini 係細，bus 係巴士。'],
          ['He took a *mini-break*: only two nights by the sea.', '佢放咗一個短假，只喺海邊住兩晚。', ['好短嘅假期', '長假', '細意外'], 'only two nights', 'break 係休息，mini 係細細嘅。'],
          ['A *microchip* smaller than my nail runs the whole camera.', '一塊比指甲仲細嘅晶片，控制成部相機。', ['微型晶片', '大薯條', '電池'], 'smaller than my nail', 'micro 係微細，chip 係細片。'],
          ['The *superstar* cannot walk down a street without a crowd.', '嗰個巨星一上街，就有一大羣人圍住。', ['巨星', '太陽', '新人'], 'without a crowd', 'star 係明星，super 係超級。'],
          ['They sell everything here, from fish to TVs: it is a *hypermarket*.', '呢度乜嘢都賣，由魚到電視都有，係一間特大超市。', ['特大嘅超市', '細攤子', '魚市場'], 'They sell everything here', 'hyper 比 super 仲要大。']] },
        { n: '超過同不足', s: [
          ['It was a *subzero* night, and the lake turned to ice.', '嗰晚喺零度以下，湖水結咗冰。', ['零度以下嘅', '好暖嘅', '好長嘅'], 'turned to ice', 'sub 係喺下面，zero 係零。'],
          ['His ears are *hypersensitive*: a dropped pin wakes him.', '佢嘅耳仔極敏感，跌一枝針都會整醒佢。', ['過分敏感', '完全聽唔到', '好靚'], 'a dropped pin wakes him', 'hyper 係過分，sensitive 係敏感。'],
          ['The new laptop is *ultra-light*; I forgot it was in my bag.', '新電腦極輕，我唔記得咗佢喺袋入面。', ['極輕嘅', '極光亮嘅', '極貴嘅'], 'forgot it was in my bag', 'ultra 係極，light 喺呢度係輕。'],
          ['Read the *subtitles* if you cannot follow the words.', '聽唔明嘅話，就睇字幕。', ['下面嘅字幕', '大標題', '結局'], 'cannot follow the words', 'sub 係喺下面，title 係字：喺畫面下面嘅字。'],
          ['She has *superhuman* patience: she answered him forty times.', '佢嘅耐性超乎常人，答咗佢四十次。', ['超乎常人嘅', '好普通嘅', '少少都冇嘅'], 'answered him forty times', '超過一個人可以做到嘅。'],
          ['The *submarine* stayed under the waves for a month.', '嗰艘潛艇喺水入面留咗一個月。', ['潛艇', '飛機', '帆船'], 'under the waves', 'sub 係喺下面，marine 係海：喺海下面行嘅船。']] }] },
    tx: [
      { k: 'cabin', t: '安全須知卡', from: 'BLUEWING AIR', head: 'For Your Safety', no: 'Please read, even if you fly every week.', heads: ['Seat belt', 'Oxygen mask', 'Life vest', 'Getting out'], b: `
V Push|O the two ends|A together|M until they click.=將兩端推喺一齊，直到「咔」一聲。
V Keep|O the belt|C *fastened*|M whenever you are in your seat.=只要坐喺座位上，就要扣好安全帶。

M If a mask drops from above,|V pull|O it|A towards you.=面罩由上面跌落嚟嘅話，將佢拉向自己。
V Put on|O your own mask|M before you help anyone else.=先戴好自己嘅，再幫人哋。

S It|V is|A under your seat.|V Slip|O it|A over your head|- and|V tie|O it|M at the side.=喺你座位下面。套過頭，喺側邊綁好。
V Do not *blow* it up|M until you are outside the plane.=離開飛機之前，唔好吹脹佢。

V Find|O the two *nearest* exits|M now.|S One|V may be|A behind you.=而家就搵最近嘅兩個出口，可能喺你後面。
V Leave|O everything|A behind.|S No bag|V is worth|O a life.=乜嘢都唔好攞。冇一個袋比得上一條命。`,
        w: [['fastened', 3, ['扣好', '加快', '鬆開'], 'the belt|in your seat', '坐住嗰陣，安全帶要扣住。'], ['blow', 25, ['吹脹（同 up 一齊）', '吹走', '洗乾淨'], 'until you are outside', '救生衣要有氣先會浮。出咗機門先吹。'], ['nearest', 14, ['最近嘅', '最新嘅', '最大嘅'], 'One may be behind you', 'near 係近，-est 係最。']],
        q: [['面罩跌落嚟，先替邊個戴？', '自己', '身邊嘅細路', '機組人員', 3], ['救生衣幾時吹脹？', '離開飛機之後', '坐低嗰陣', '一攞到手', 5], ['離開時可以帶乜嘢？', '乜嘢都唔好帶', '細袋', '護照同大衣', 7]] },
      { k: 'talk', t: '14A 同 14B', av: 'f1', pic: 'plane heart', vo: 'fm', b: `
A>- Excuse me.|S You|V 're holding|O my hand.=唔好意思，你揸住咗我隻手。
B>- Oh!|- Sorry.|S I|V *hate* flying.=呀！對唔住，我好驚搭飛機。
A>S We|V haven't *taken off*|M yet.=我哋仲未起飛呢。
B>S That|V 's|C the worst part.|S What|V was|S that noise?=呢個係最得人驚嘅部分。嗰下係乜嘢聲？
A>S A man|V opened|O his crisps.=有人打開包薯片。
B>- And that?=嗰呢個呢？
A>S That|V was|C you.=嗰個係你。
B>S My wife|V says|N it's safer than driving.=我太太話，呢樣仲安全過揸車。
A>S She|V 's|C right.|- Is|S she|A on this *flight*?=佢講得啱。佢都喺呢班機度嗎？
B>- No.|S She|V took|O the train.=唔係，佢搭咗火車去。`,
        w: [['hate', 34, ['好唔鍾意', '好鍾意', '戴帽'], 'the worst part', '佢捉住人哋隻手，仲講最得人驚：好驚、好憎。'], ['taken off', 25, ['起飛', '脫下', '攞走'], 'flying', '講飛機，off 係離開地面。'], ['flight', 14, ['呢班飛機', '打交', '燈'], 'She took the train', 'fly 變名詞：一班飛機。']],
        q: [['飛機而家喺邊度？', '仲喺地面', '喺海上', '啱啱降落', 2], ['嗰啲聲係乜嘢？', '薯片同佢自己', '引擎壞咗', '太太打電話嚟', 6], ['好笑喺邊度？', '太太講安全，自己就搭火車', '太太都驚薯片', '佢其實係機師', 9]] },
      { k: 'news', t: '不停站十一日嘅雀', head: 'Eleven Days Without Landing', pic: 'bird globe', b: `
M In October 2022,|S a young bird known only as B6|V left|O Alaska.=2022 年 10 月，一隻只叫 B6 嘅雀仔離開阿拉斯加。
S It|V weighed|C less than a bag of sugar.=佢比一包糖仲要輕。
S It|V was|C only a few months old,|- and|S nobody|V had shown|I it|O the way.=佢得幾個月大，冇人教過佢點行。

M Eleven days later,|S it|V *landed*|A in Tasmania, Australia.=十一日後，佢喺澳洲塔斯曼尼亞降落。
S It|V had flown|O 13,560 kilometres|M *without a break*:|C the longest non-stop flight ever recorded for a bird.=佢不停咁飛咗 13,560 公里：係有紀錄以嚟，雀鳥最長嘅不停站飛行。

S The bird|V is|C a bar-tailed godwit.|S It|V cannot rest|A on the sea,|M because its *feathers* are not waterproof.=呢種雀叫斑尾塍鷸。佢唔可以喺海上休息，因為羽毛唔防水。
M Before the trip|S it|V eats|M until it is almost round.=出發前，佢會食到差唔多圓滾滾。
S Then|S its stomach|V shrinks|N to make room for fuel.=跟住，佢嘅胃會縮細，騰出位置放「燃料」。

S Scientists|V followed|O B6|M by a tiny satellite tag.=科學家靠一個好細嘅衞星追蹤器跟住 B6。
S It|V weighed|C as much as a small coin.=佢同一個細硬幣一樣重。`,
        w: [['landed', 8, ['降落', '買咗地', '迷路'], 'It had flown', '飛咗十一日，終於落到地下。'], ['without a break', 7, ['完全冇停', '冇打破', '冇食早餐'], 'non-stop', '後面換個字再講一次：不停站。'], ['feathers', 81, ['羽毛', '翅膀嘅骨', '腳'], 'not waterproof', '雀身上會濕嘅嘢：羽毛。']],
        q: [['今次飛行最犀利嘅係乜嘢？', '中途完全冇停', '飛得最高', '載住人', 4], ['佢點解唔可以喺海上休息？', '羽毛會濕透', '海入面有鯊魚', '佢唔鍾意水', 5], ['科學家點樣知佢喺邊度？', '用衞星追蹤器', '搭船跟住佢', '有人打電話嚟', 8]] },
      { k: 'pa', t: '機長廣播', from: 'FLIGHT 218', head: 'YOUR CAPTAIN SPEAKING', pic: 'plane cloud', vo: 'm', b: `
- Good evening.|S This|V is|C your captain.=各位晚安，我係機長。
S We|V are flying|A at 38,000 feet,|- and|S the sky|V is|C clear.=我哋喺三萬八千呎高空，天氣晴朗。
S There|V may be|O some *turbulence*|A over the mountains.=飛過山脈時，可能會有啲顛簸。

S It|V feels|C bad,|- but|S it|V is|C only *bumpy* air,|D like a road with holes in it.=感覺唔好受，但只係空氣唔平穩，好似有洞嘅馬路。
V Please go back|A to your seats.=請各位返返座位。

S We|V are|C forty minutes late,|- but|S we|V have|O a strong wind behind us.=我哋遲咗四十分鐘，不過有強風喺後面推住。
S I|V hope|N to *make up* most of that time.=我希望可以追返大部分時間。
- Finally,|M if you look out on the left,|S you|V will see|O the lights of my house.=最後，望向左邊，你會見到我屋企嘅燈光。
S My wife|V is waving.=我太太揮緊手。`,
        w: [['turbulence', 5, ['氣流顛簸', '日落', '音樂'], 'bumpy air', '下面解釋咗：唔平穩嘅空氣。'], ['bumpy', 28, ['凹凸不平嘅', '乾淨嘅', '好凍嘅'], 'like a road with holes in it', '好似有洞嘅路：車會跳上跳下。'], ['make up', 25, ['追返', '化妝', '編造'], 'late|a strong wind behind us', '遲咗四十分鐘，有順風：將失去嘅時間補返嚟。']],
        q: [['搭客而家要做乜嘢？', '返返座位', '睇窗外嘅山', '着救生衣', 4], ['點解可以追返時間？', '後面有強風', '不停站', '換咗機師', 5], ['左邊嘅燈光係乜嘢？', '機長嘅屋企', '機場', '另一架飛機', 7]] },
      { k: 'feat', t: '過關：冇油嘅飛機', from: 'CLOSE CALLS', head: 'The Jet That Became a Glider', sub: 'One wrong number. Two quiet engines. Twelve kilometres above the ground.', by: 'Dan Okafor', pic: 'gimliair', pull: 'The cockpit went dark.', b: `
M In July 1983,|S an almost new Air Canada jet|V was flying|A across Canada|A with sixty-nine people on board.=1983 年 7 月，加拿大航空一架差唔多全新嘅客機，載住六十九人飛越加拿大。
M Halfway there,|S both engines|V stopped.=去到一半，兩個引擎都停咗。
S The plane|V had *run out of* fuel.=飛機用光咗燃油。

S Canada|V was changing|M from pounds to kilograms|M at that time.=當時，加拿大正由磅改用公斤。
S The ground crew|V had used|O the old number|M by mistake,|- and|S the tanks|V were|C less than half full.=地勤人員誤用咗舊數字，油缸裝咗唔夠一半。

S The *cockpit*|V went dark.=駕駛室漆黑一片。
M By luck,|S Captain Bob Pearson|V flew|O gliders|M at the weekend.=好彩，機長 Bob Pearson 週末會開滑翔機。
S He|V knew|O an old air base|A near the town of Gimli|- and|V turned|A towards it.=佢知 Gimli 鎮附近有一個舊空軍基地，就轉向嗰邊。

S What he did not know|V was|N that the runway was now a racetrack, and that it was family day.=佢唔知嘅係，嗰條跑道已經變成賽車場，當日仲要係家庭日。
S Families|V were camping|A beside it.|S Two boys|V were riding|O bikes|A on the runway.=一家大細喺隔籬露營，兩個男仔喺跑道上踩單車。
S A plane without engines|V makes|O almost no noise.=冇引擎嘅飛機，差唔多冇聲。
S The boys|V looked up|- and|V rode for their lives.=男仔擔高頭一睇，拚命咁踩。

S The front wheels|V *gave way*,|- and|S the nose|V slid|A along the ground.=前輪撐唔住，機頭貼住地面滑行。
S It|V stopped|A a short way from the crowd.=佢喺人羣附近停低。
S Everyone|V walked away.|S The plane|V was repaired|- and|V flew|M for almost twenty-five more years.=所有人都平安離開。飛機整返好之後，再飛咗差唔多二十五年。`,
        w: [['run out of', 7, ['用光咗', '跑出去', '發明咗'], 'both engines stopped', '冇油，引擎先會停。'], ['cockpit', 32, ['駕駛室', '廁所', '雞籠'], 'Captain', '機長坐嘅地方。'], ['gave way', 25, ['撐唔住，冧咗', '俾路', '送出去'], 'the nose slid along the ground', '前輪冧咗，機頭先會碰到地面。']],
        q: [['飛機點解冇油？', '用錯咗單位計算', '油缸着咗', '有人偷油', 4], ['機長點解做得到？', '佢平時會開滑翔機', '佢用電腦降落', '佢成日去 Gimli 賽車', 6], ['跑道上有乜嘢人？', '兩個踩單車嘅男仔', '軍人', '冇人', 9]] }
    ],
    wd: [
      { n: '飛機上', w: ['cockpit|A|駕駛室|Nobody may enter the cockpit.|任何人唔可以入去駕駛室。', 'seat belt|O|安全帶|Is your seat belt on?|你扣好安全帶未？', 'overhead locker|O|座位上嘅行李櫃|Mind your head on the overhead locker.|小心頭，唔好撞到行李櫃。', 'emergency exit|A|緊急出口|My seat is by the emergency exit.|我坐喺緊急出口隔籬。', 'cabin crew|S|機艙服務員|Ask the cabin crew for a blanket.|向機艙服務員要一張毛毯。', 'runway|A|跑道|A dog was on the runway.|有一隻狗喺跑道上。', 'window seat|O|窗口位|I always ask for a window seat.|我成日要窗口位。', 'tray table|O|座位細桌板|Please close your tray table.|請收起細桌板。'] },
      { n: '飛行嘅動作', w: ['land|V|降落；陸地|We land in ten minutes.|我哋十分鐘後降落。', 'glide|V|滑翔|Big birds glide for hours.|大雀可以滑翔幾個鐘。', 'hover|V|停喺半空|A drone can hover over one spot.|無人機可以停喺同一點上空。', 'crash|V|墜毀；相撞|Paper planes crash all the time.|紙飛機成日墜毀。', 'circle|V|盤旋；圓圈|We had to circle the airport.|我哋要喺機場上空盤旋。', 'flap|V|拍翼|Ducks flap their wings very fast.|鴨子拍翼拍得好快。', 'migrate|V|遷徙|These birds migrate every autumn.|呢啲雀每年秋天遷徙。', 'fasten|V|扣好|Fasten your belt, please.|請扣好安全帶。'] },
      { n: '天上飛嘅', w: ['pilot|S|機師|The pilot thanked us.|機師多謝我哋。', 'helicopter|O|直升機|The helicopter landed on the roof.|直升機降落咗喺屋頂。', 'hot-air balloon|O|熱氣球|We ate breakfast in a hot-air balloon.|我哋喺熱氣球上食早餐。', 'parachute|O|降落遮|The parachute opened at last.|降落遮終於打開咗。', 'drone|O|無人機|My neighbour\'s drone is in our tree.|鄰居嘅無人機喺我哋嘅樹上。', 'kite|O|風箏|The kite is higher than the tower.|風箏比嗰座塔仲高。', 'feather|O|羽毛|A white feather fell on my book.|一條白色羽毛跌咗喺我嘅書上。', 'eagle|S|鷹|An eagle built its nest up there.|一隻鷹喺上面築咗巢。'] },
      { n: '搭飛機嘅麻煩', w: ['turbulence|O|氣流顛簸|There was some turbulence.|有啲顛簸。', 'jet lag|O|時差反應|I was awake at three with jet lag.|因為時差，我三點就醒咗。', 'layover|O|轉機等候|We have a six-hour layover in Doha.|我哋要喺多哈等六個鐘轉機。', 'baggage claim|A|行李認領處|Meet me at baggage claim.|喺行李認領處等我。', 'boarding gate|A|登機閘口|The boarding gate has changed.|登機閘口改咗。', 'thunderstorm|S|雷暴|A thunderstorm closed the airport.|雷暴令機場關閉。', 'bumpy|C|顛簸不平嘅|It was a bumpy landing.|降落時好顛簸。', 'nonstop|C|不停站嘅|Is it a nonstop flight?|係不停站嘅航班嗎？'] }
    ],
    bl: { t: '天上嘅字', tip: ['先睇講嘅係人、係機、定係雀', '同一個動作，放喺唔同主角身上，中文會變。land 嘅中心係「到咗地下」：飛機到咗地下，係降落；船上嘅人話 land，係陸地。'], s: [
      ['land', '腳踏得到嘅地面', 'glyphland', ['After ten days at sea, they saw *land*.', '喺海上十日之後，佢哋見到陸地。', '陸地', '降落', '海雀', '海以外，踏得到嘅地方：陸地。'], ['We will *land* at six.', '我哋六點降落。', '降落', '陸地', '起飛', '由天上返到地面：降落。']],
      ['circle', '圓圈', 'clock', ['Draw a *circle* around the right answer.', '喺正確答案出面畫一個圈。', '圓圈', '盤旋', '三角形', '圓嘅形狀：圓圈。'], ['The planes *circle* until it is their turn.', '飛機會盤旋，直到輪到佢哋。', '盤旋', '圓圈', '降落', '喺天上一直畫圈：盤旋。']],
      ['board', '一塊板', 'plane', ['Write your name on the *board*.', '將你嘅名字寫喺板上。', '板', '登上', '門', '一塊平嘅嘢：板。'], ['Families may *board* first.', '有細路嘅家庭可以先登機。', '登上（飛機、船）', '木板', '俾錢', '踏上甲板：登上船或者飛機。']]] },
    fl: { t: '飛行紀錄', tip: ['睇住數字、時間同次序', '先後次序係最常見嘅甩漏：未起飛，就唔會喺雲上面；已經降落，就唔會再顛簸。讀嗰陣，喺個腦度放一條時間線。'], s: [
      ['FLIGHT NOTES', [['Below us I can see the clouds.', '我見到雲喺我哋下面。'], ['We are still waiting on the runway.', '我哋仲喺跑道上等。'], ['There are nine planes in front of us.', '前面仲有九架飛機。'], ['The captain says it will take an hour.', '機長話要等一個鐘。']], 0, ['Out of the window I can see rabbits.', '窗外，我見到兔仔。'], '仲喺跑道上，雲唔會喺你下面。'],
      ['MY FIRST SOLO', [['Today I flew alone for the first time.', '今日我第一次獨自飛行。'], ['My teacher sat next to me.', '老師坐喺我隔籬。'], ['She watched me from the ground.', '佢喺地面望住我。'], ['I landed with only one bounce.', '我降落時，只彈咗一下。']], 1, ['My teacher only waved to me.', '老師只係向我揮揮手。'], '獨自飛行，老師喺地面，唔會坐喺隔籬。'],
      ['THE LONG FLIGHT', [['The flight is eleven hours long.', '呢班機要飛十一個鐘。'], ['It leaves at eight in the evening.', '夜晚八點起飛。'], ['It is dark for most of the way.', '大部分時間都係黑夜。'], ['We arrive after only two hours.', '我哋兩個鐘後就到。']], 3, ['We arrive in time for breakfast.', '我哋到達時，啱啱好食早餐。'], '十一個鐘嘅航班，唔會兩個鐘就到。'],
      ['A BIRD\'S YEAR', [['These birds spend the summer here.', '呢啲雀喺呢度過夏天。'], ['In autumn they fly south.', '秋天，佢哋向南飛。'], ['In winter our lake is full of them.', '冬天，我哋嘅湖充滿呢種雀。'], ['They come back in April.', '四月，佢哋會返嚟。']], 2, ['In winter our lake is quiet.', '冬天，我哋嘅湖好靜。'], '秋天已經飛走，冬天唔會喺呢度。'],
      ['THE BALLOON', [['A hot-air balloon has no engine.', '熱氣球冇引擎。'], ['It goes where the wind goes.', '風去邊度，佢就去邊度。'], ['The pilot can only go up or down.', '駕駛嘅人只可以控制上落。'], ['So it always lands exactly where he wants.', '所以佢成日停喺佢想要嘅地方。']], 3, ['So nobody knows where it will land.', '所以冇人知佢會喺邊度降落。'], '方向由風決定，冇可能次次停喺想要嘅地方。'],
      ['LOST BAG', [['My bag did not arrive with me.', '我嘅行李冇跟我一齊到。'], ['All my clothes were in it.', '我所有衫都喺入面。'], ['I changed into a clean shirt from my bag.', '我由行李攞咗件乾淨恤衫換上。'], ['It came two days later, by taxi.', '兩日後，佢搭的士嚟咗。']], 2, ['I wore the same shirt for two days.', '同一件恤衫，我着咗兩日。'], '行李仲未到，攞唔到入面嘅衫。']] },
    qs: { t: '機長嘅答', tip: ['答案好短？補返問題就明', '人哋答嗰陣，成日淨係講重點：「Thirty-eight thousand feet.」知佢答緊「幾高」，你就睇得明。'], s: [
      ['*Thirty-eight thousand feet*.', '三萬八千呎。', [['How high are we?', '我哋喺幾高？'], ['How many people are on board?', '機上有幾多人？'], ['How much is the ticket?', '機票幾多錢？']], 'feet 喺呢度係呎：講高度，how high。'],
      ['*Not until we land*, sorry.', '對唔住，要等到降落之後。', [['When can I use my phone?', '我幾時可以用手機？'], ['Where is my phone?', '我嘅手機喺邊度？'], ['Whose phone is ringing?', '邊個嘅手機響緊？']], 'not until 係「要等到…先」：答嘅係時間。'],
      ['*The chicken*, please.', '雞肉，多謝。', [['Chicken or fish?', '雞定係魚？'], ['Are you hungry?', '你餓嗎？'], ['Is there any fish left?', '仲有魚嗎？']], '由兩樣入面揀一樣：問嘅係「A 定係 B」。'],
      ['*By train*. I hate flying.', '搭火車。我好驚搭飛機。', [['How will you get there?', '你會點樣去嗰度？'], ['When will you get there?', '你幾時到？'], ['Why do you like trains?', '你點解鍾意火車？']], 'by 加交通工具：答嘅係「點樣去」。'],
      ['It was *the best landing of my life*.', '嗰個係我一生最好嘅一次降落。', [['How was the landing?', '降落得點樣？'], ['Where did you land?', '你喺邊度降落？'], ['Who landed the plane?', '係邊個將飛機降落嘅？']], '講緊好唔好：how was。'],
      ['*Fourteen C*. It is on your left.', '十四 C，喺你嘅左邊。', [['Where is my seat?', '我嘅座位喺邊度？'], ['Is this seat free?', '呢個座位有人嗎？'], ['Can I change my seat?', '我可以換座位嗎？']], '號碼加上「喺左邊」：答嘅係地方。']] }
  });
})(window.ENG_ROUTE);
/* 第 89、90 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.blooms[n] = m.bl; R.flaws[n] = m.fl; R.asks[n] = m.qs; };

  /* ═════ 第 89 站 考古 ═════ */
  S(89, {
    st: { n: '考古', can: '睇得明博物館同考古新聞：嘢有幾舊、用嚟做乜嘢、喺邊度搵到；都分得出真品同複製品', st: [93], art: 's89',
      more: ['字都有歷史：由最原本嘅意思諗起', '年份對唔上，就係假嘅', '答案講用途，佢問嘅係用嚟做乜嘢'] },
    tr: { n: '字頭講前後', idea: '字頭都會講時間：pre- 同 fore- 係「喺之前」，post- 係「喺之後」。先睇後面嗰個你識嘅字，再放喺佢嘅前面或者後面。',
      ex: ['*Prehistoric* people painted on cave walls long before anyone could write.', 'pre 係之前，history 係有文字嘅歷史：文字出現之前。', 'long before anyone could write'],
      l: [
        { n: '喺之前', s: [
          ['You must *prepay*: no money, no ticket.', '你要先俾錢，冇俾錢就冇票。', ['先俾錢', '退錢', '排隊'], 'no money, no ticket', 'pre 係之前，pay 係俾錢。'],
          ['Nobody *foresaw* the storm, so we had no coats.', '冇人預料到風暴，所以我哋冇帶大衣。', ['預先諗到', '行過去睇', '唔記得'], 'we had no coats', 'fore 係之前，saw 係見到：事前已經見到。'],
          ['My *forefathers* built this house 200 years ago.', '我嘅祖先二百年前建咗呢間屋。', ['祖先', '四個爸爸', '鄰居'], '200 years ago', '喺爸爸之前嘅爸爸：祖先。'],
          ['The baby was *premature*: she came six weeks early.', 'BB早產，早咗六個星期。', ['早產嘅', '好重嘅', '遲嚟嘅'], 'six weeks early', 'mature 係成熟，pre 係之前：未夠月就出世。'],
          ['We saw a *preview* of the film a week before it opened.', '電影上映前一星期，我哋睇咗預先放映。', ['預先放映', '大結局', '海報'], 'a week before it opened', 'pre 係之前，view 係睇：預先睇。'],
          ['She is on *pre-wedding* leave, with a hundred things to do before Saturday.', '佢放緊婚前假，星期六之前有一百件事要做。', ['結婚之前嘅', '離婚嘅', '婚後嘅'], 'before Saturday', 'pre 係之前：婚禮之前。']] },
        { n: '喺之後', s: [
          ['*Post-war* Britain had to build a million new homes.', '戰後，英國要建一百萬個新屋企。', ['戰後嘅', '戰前嘅', '郵局嘅'], 'build a million new homes', 'post 係之後。戰爭毀咗屋，之後要重建。'],
          ['They *postponed* the wedding until spring.', '佢哋將婚禮推遲到春天。', ['推遲', '提早', '取消'], 'until spring', 'post 係之後：放到後面嘅日子。'],
          ['Her last book came out *posthumously*, a year after she died.', '佢最後一本書喺死後一年先出版。', ['喺死後', '喺朝早', '喺郵局'], 'a year after she died', '人唔喺度喇，本書先出。'],
          ['He added a *postscript* under his name: "I forgot to say thank you."', '佢喺名字下面加咗一句附言：「我唔記得咗講多謝。」', ['信尾加寫嘅話', '一張郵票', '一個信封'], 'under his name|I forgot to say', 'post 係之後，script 係寫。縮寫就係 P.S.。'],
          ['After four years of university, she took a *postgraduate* course.', '讀完四年大學，佢再讀研究院課程。', ['大學畢業後再讀嘅', '小學嘅', '學駕駛嘅'], 'After four years of university', 'graduate 係畢業，post 係之後。'],
          ['The *aftermath* of the flood was mud and broken chairs.', '水災之後，淨返泥同爛櫈。', ['之後嘅情況', '數學課', '起因'], 'mud and broken chairs', 'after 係之後：件事過去之後留低嘅樣。']] }] },
    tx: [
      { k: 'digs', t: '考古筆記', from: 'FIELD NOTES', head: 'Trench 4, Low Hill', no: 'Day 12. Dry and windy.', key: ['grass', 'black layer', 'the pot', 'a surprise'], by: 'R. Amin', b: `
S We|V have dug|A down|A to 1.6 metres.=我哋已經掘到 1.6 米深。
S Each *layer*|V is|C older|M than the one above it.=每一層都比上面嗰層古老。
S The third one|V is|C black.|S There|V was|S a fire here.=第三層係黑色嘅，呢度曾經起火。

S We|V found|O a pot,|D broken into nineteen pieces.=我哋搵到一個罐，碎成十九塊。
S Someone|V had already *mended*|O it|M once,|M with small iron pins.=以前已經有人用細鐵釘補過佢。
S They|V must have loved|O it.=佢哋一定好錫呢個罐。

A Next to it|V was|S a child's *footprint*|A in the old mud.=隔籬嘅舊泥上，有一個細路嘅腳印。
S It|V is|C 1,800 years old,|- and|S it|V is|C the same size as my daughter's.=佢有一千八百年歷史，同我個女嘅腳一樣大。
S Nobody|V spoke|M for a while.=好一陣，冇人講嘢。`,
        w: [['layer', 81, ['一層', '一個人', '一把刀'], 'the one above it', '泥土一層蓋一層：越深越古老。'], ['mended', 80, ['補返', '打破', '賣咗'], 'with small iron pins', '用鐵釘將碎片連返去：整返好佢。'], ['footprint', 82, ['腳印', '鞋舖頭', '相'], 'in the old mud', 'foot 係腳，print 係印。']],
        q: [['第三層點解係黑色？', '嗰度曾經起火', '泥土濕咗', '有人倒墨水', 2], ['點樣知以前嘅人好錫嗰個罐？', '佢哋補過佢', '佢係金做嘅', '上面有名字', 4], ['點解冇人講嘢？', '腳印令佢哋好感動', '太攰咗', '佢哋嗌緊交', 7]] },
      { k: 'talk', t: '貓用嘅碗', av: 'boss', pic: 'bowl cat', vo: 'fm', b: `
B>S It|V was|C my grandmother's.|S The cat|V eats|A from it.=呢個係我外婆嘅，隻貓用佢食飯。
A>- The cat?=貓？
B>S He|V likes|O the blue fish at the bottom.=佢鍾意碗底嗰條藍色嘅魚。
A>- Madam,|S this bowl|V is|C four hundred years old.=太太，呢個碗有四百年歷史。
B>- Oh!|- Is|S it|C *worth* anything?=呀！佢值錢嗎？
A>S I|V would say|O thirty thousand pounds.=我會話，三萬英鎊。
B>- Even|M with that *crack* in it?=就算有嗰條裂縫？
A>M Without it,|S we|V would be talking|A about sixty.=冇裂縫嘅話，就係六萬。
B>- What|V should|S I|V do?=我應該點樣做？
A>V *Insure*|O it.|V Wrap|O it|A in something soft.=替佢買保險，再用柔軟嘅嘢包好。
B>- And|S what|V do|S I|V tell|I the cat?=咁我點同隻貓講？`,
        w: [['worth', 26, ['值（幾多錢）', '寫咗字', '好重'], 'thirty thousand pounds', '答係一個價錢，問嘅就係值唔值錢。'], ['crack', 24, ['裂縫', '笑話', '一條魚'], 'Even with that', '冇佢就值六萬：佢令碗唔值錢，係一條裂縫。'], ['Insure', 32, ['買保險', '賣咗', '洗乾淨'], 'Wrap it in something soft', '咁貴嘅嘢，既要包好，都要防萬一。']],
        q: [['嗰個碗而家用嚟做乜嘢？', '俾貓食飯', '放水果', '養金魚', 0], ['佢點解唔值六萬？', '有一條裂縫', '太新咗', '貓整污糟咗', 7], ['專家叫佢點樣做？', '買保險，包好佢', '即刻賣咗', '繼續俾貓用', 9]] },
      { k: 'news', t: '掘井掘到一支軍隊', head: 'They Were Digging for Water', pic: 'spadex helmet', b: `
M In March 1974,|S farmers near Xi'an, China,|V were digging|O a *well*.=1974 年 3 月，中國西安附近嘅農民掘緊井。
S It|V had not rained|M for a long time.=好耐冇落過雨。
S They|V did not find|O water.|S They|V found|O a head.=佢哋冇搵到水，但搵到一個頭。
S It|V was made|M of *clay*,|- and|S it|V had|O a face.=佢係陶土做嘅，有塊面。

M For many years,|S people there|V had dug up|O bits of old pots|- and|V thought nothing|M of it.=多年嚟，嗰度嘅人不時掘到陶片，從來唔當一回事。
M This time|S experts|V came|- and|V looked.=今次，專家嚟睇咗。
A Under the field|V stood|S an army:|N thousands of soldiers, each with a different face.=田地下面企住一支軍隊：幾千個士兵，每個嘅樣都唔同。
S They|V had guarded|O the tomb of China's first emperor|M for 2,200 years.=佢哋守護秦始皇嘅陵墓，已經二千二百年。

S The soldiers|V were once|C red, blue, green and purple.=士兵身上本來有紅、藍、綠、紫嘅顏色。
M When one is dug up,|S the old paint|V can *peel off*|M in only four minutes.=一掘出嚟，舊油漆可以喺四分鐘內剝落。
S So|S most of the army|V is still|A under the ground,|M waiting for better science.=所以，大部分軍隊仍然喺地下，等待更好嘅技術。`,
        w: [['well', 8, ['井', '好好', '牆'], 'did not find water', '喺地下掘，為咗搵水：唔係「好好」，係井。'], ['clay', 32, ['陶土', '黃金', '玻璃'], 'bits of old pots', '同舊陶片係同一種嘢。'], ['peel off', 25, ['剝落', '變亮', '煮熟'], 'the old paint', 'off 係離開：油漆離開咗士兵。']],
        q: [['農民本來搵緊乜嘢？', '水', '士兵', '黃金', 0], ['士兵本來係點樣嘅？', '有好多顏色', '全身灰色', '冇塊面', 8], ['點解大部分仲喺地下？', '驚顏色剝落', '冇錢掘', '農民反對', 10]] },
      { k: 'mail', t: '博物館嘅回信', from: 'Dr Ruth Abbot', sub: 'RE: Is my stone a dinosaur egg?', pic: 'egg leaf', b: `
- Dear Leo,=親愛嘅 Leo：
- Thank you|M for your stone,|- and|M for the drawing of the dinosaur.=多謝你嘅石頭，仲有嗰幅恐龍畫。
S Three of us|V *examined*|O it|M this morning|M under a strong light.=今朝，我哋三個人喺強光下仔細睇過佢。
S I|V am afraid|N it is not an egg.|S It|V is|C a stone|D that looks like one.=恐怕佢唔係蛋，只係一塊好好似蛋嘅石頭。
- However,|V please look|A at the other side.=不過，請你睇吓另一面。
S Those thin lines|V are|C the *prints* of a plant|D that died 300 million years ago.=嗰啲細紋，係一棵三億年前死咗嘅植物留低嘅印。
S That|V is|C older|M than any dinosaur.=呢比任何恐龍都要古老。
S We|V would like|N to *display* it for a year, with your name on the card.=我哋想展出佢一年，牌上面會寫你嘅名。
M After that|S you|V may have|O it|A back,|M unless your mother would like us to keep it.=之後你可以攞返去，除非你媽媽想我哋留返佢。
- Yours sincerely,|- Ruth Abbot=Ruth Abbot 敬上`,
        w: [['examined', 32, ['仔細檢查', '考試', '掉咗'], 'under a strong light', '三個人喺強光下睇一塊石頭：仔細檢查。'], ['prints', 8, ['留低嘅印', '打印機', '種子'], 'thin lines', '植物壓喺石頭上，留低細紋。'], ['display', 32, ['展出', '賣咗', '收埋咗'], 'with your name on the card', '博物館放嘢出嚟，隔籬有一張牌：展出。']],
        q: [['嗰嚿石頭係恐龍蛋嗎？', '唔係', '係', '佢哋睇唔出', 3], ['石頭另一面有乜嘢？', '植物留低嘅印', '一隻細蟲', '一個名字', 5], ['博物館想點樣做？', '展出一年', '買落嚟', '將佢切開', 7]] },
      { k: 'feat', t: '過關：唔可以呼吸嘅山洞', from: 'LOST AND FOUND', head: 'The Cave That Could Not Breathe', sub: 'Four boys found it. Then the whole world came to look.', by: 'Celine Roy', pic: 'lascaux', pull: 'They only breathed.', b: `
M In September 1940,|S a teenager named Marcel|V was walking|A in the woods in the south-west of France.=1940 年 9 月，少年 Marcel 喺法國西南部嘅樹林入面行。
S One story|V says|N his dog found a hole under a fallen tree.=有一種講法係，佢嘅狗喺一棵冧低嘅樹下搵到一個洞。
M A few days later|S he|V came back|M with three friends and a lamp.=幾日後，佢帶住三個朋友同一盞燈返嚟。
S They|V made|O the hole|C bigger|- and|V *slid*|A down into the dark.=佢哋將洞整大，滑入黑暗之中。
S Huge bulls and horses|V were running|A across the walls.=巨大嘅公牛同馬喺牆上奔跑。
S The paintings|V were|C about 17,000 years old.=呢啲畫大約有一萬七千年歷史。

M After the war|S the cave|V was opened|A to *the public*.=戰後，山洞開放咗。
S About 1,200 people|V came|M every day.=每日大約有一千二百人嚟。
S They|V did not touch|O anything.|S They|V only breathed.=佢哋乜都冇掂，只係呼吸。
- But|S their warm, wet breath|V changed|O the air,|- and|S green spots|V began to *spread*|A over the walls.=但係，又暖又濕嘅氣改變咗空氣，綠色斑點開始喺牆上蔓延。
M In 1963|S the cave|V was closed.=1963 年，山洞關閉咗。

M Twenty years later,|S a careful copy|V opened|A 200 metres away.=二十年後，一個仔細做成嘅複製品，喺二百米外開放。
S People|V still fall silent|A in front of it.=喺佢面前，啲人仍然會靜落嚟。
S The real horses|V are running|A in the dark again,|M just as they always did.=真正嘅馬又喺黑暗中奔跑，一如以前。`,
        w: [['slid', 54, ['滑下去', '寫低嚟', '企起身'], 'down into the dark', '由洞口往下，入到黑暗入面：滑下去。'], ['the public', 13, ['大眾', '酒吧', '軍隊'], '1,200 people came', '人人都可以入去睇：大眾。'], ['spread', 22, ['蔓延', '消失', '唱歌'], 'green spots began', '空氣變咗，斑點越嚟越多，鋪滿牆。']],
        q: [['男仔喺洞入面見到乜嘢？', '牆上畫咗牛同馬', '好多黃金', '一副骨頭', 4], ['山洞點解要關閉？', '人嘅呼吸傷害咗牆', '洞頂冧落嚟', '冇人參觀', 9], ['而家遊客見到嘅係乜嘢？', '附近嘅複製品', '真正嘅山洞', '得相', 11]] }
    ],
    wd: [
      { n: '地下搵到嘅', w: ['tomb|A|墳墓|The tomb has three rooms.|嗰座墳墓有三間房。', 'skeleton|O|骸骨；骨架|The skeleton is taller than me.|嗰副骸骨比我仲高。', 'treasure|O|寶藏|The real treasure was a letter.|真正嘅寶藏係一封信。', 'grave|A|墳|There were flowers on the grave.|墳上有花。', 'mummy|S|木乃伊；媽媽|The mummy is behind glass.|木乃伊放喺玻璃後面。', 'fossil|O|化石|A child found this fossil.|一個細路搵到呢塊化石。', 'vase|O|花樽|The vase is in forty pieces.|花樽碎成四十塊。', 'arrowhead|O|箭咀|The arrowhead is still sharp.|嗰個箭咀仍然利。'] },
      { n: '考古嘅動作', w: ['uncover|V|揭開；發現|They uncover something new each day.|佢哋每日都發現新嘢。', 'bury|V|埋|Dogs bury bones.|狗會將骨頭埋起嚟。', 'restore|V|修復|It took two years to restore the painting.|修復嗰幅畫用咗兩年。', 'unearth|V|掘出嚟|They hope to unearth a whole street.|佢哋希望掘出一成條街。', 'excavate|V|掘掘（考古）|We excavate only in summer.|我哋只喺夏天發掘。', 'donate|V|捐出|She will donate the coins to a museum.|佢會將硬幣捐俾博物館。', 'crumble|V|碎成粉|Old paper can crumble in your hand.|舊紙會喺你手中碎開。', 'piece together|V|拼合起嚟|We must piece together the story.|我哋要將故事拼合起嚟。'] },
      { n: '人同生物', w: ['archaeologist|S|考古學家|The archaeologist works on her knees.|嗰個考古學家跪住工作。', 'historian|S|歷史學家|A historian read the old letters.|一個歷史學家讀咗嗰啲舊信。', 'emperor|S|皇帝|The emperor was afraid of death.|嗰個皇帝驚死。', 'villager|S|村民|Every villager helped us.|每個村民都幫我哋。', 'slave|S|奴隸|A slave carved this cup.|呢個杯係一個奴隸刻嘅。', 'dinosaur|S|恐龍|No human ever saw a dinosaur.|冇人類見過恐龍。', 'auctioneer|S|拍賣官|The auctioneer hit the table once.|拍賣官敲咗一下枱。', 'treasure hunter|S|尋寶人|The treasure hunter found a spoon.|尋寶人搵到一隻匙羹。'] },
      { n: '真假同價值', w: ['priceless|C|無價嘅|These notes are priceless to me.|呢啲筆記對我嚟講係無價嘅。', 'intact|C|完整無缺嘅|The bowl was still intact.|嗰個碗仍然完整無缺。', 'antique|O|古董|That chair is an antique.|嗰張椅係古董。', 'replica|O|複製品|The one in the shop is a replica.|舖頭入面嗰個係複製品。', 'auction|O|拍賣|The auction starts at noon.|拍賣中午開始。', 'layer|O|一層|There is a layer of dust on it.|上面有一層灰塵。', 'bronze|O|青銅|The bell is made of bronze.|呢個鐘係青銅造嘅。', 'artefact|O|古物|Each artefact gets a number.|每件古物都有一個編號。'] }
    ],
    bl: { t: '古物入面嘅字', tip: ['最老嘅意思，多數最具體', '一個字最原本嘅意思，通常係一件睇到嘅嘢。iron 本來係鐵；熨斗用鐵做，後來「熨衫」都叫 iron。'], s: [
      ['iron', '鐵', 'hammerx', ['They found an *iron* sword.', '佢哋搵到一把鐵劍。', '鐵嘅', '熨', '木嘅', '用鐵做嘅：鐵嘅。'], ['Please *iron* my shirt for the interview.', '請幫我熨好面試着嘅恤衫。', '熨', '鐵嘅', '買', '以前嘅熨斗係一塊熱鐵：熨。']],
      ['date', '一個日子', 'calendar', ['The *date* on the letter is 3 May 1912.', '信上嘅日期係 1912 年 5 月 3 日。', '日期', '約會', '地址', '日曆上嘅一日：日期。'], ['She has a *date* with the man from the museum.', '佢同博物館嗰個男人有約會。', '約會', '日期', '合約', '約好一個日子見面：約會。']],
      ['remains', '留低嚟嘅', 'column', ['Only one wall *remains* today.', '今日淨返一道牆。', '仍然留返', '遺骸', '冧低', '其他都冇咗，佢留低嚟。'], ['The *remains* of a king were found under a car park.', '一個國王嘅遺骸喺停車場下面搵到。', '遺骸', '仍然留返', '皇冠', '人死後留低嚟嘅：遺骸。']]] },
    fl: { t: '真定假', tip: ['年份同發明，要對得上', '考古學家都用呢招：1820 年嘅信，唔會講到電話。讀到年份，就諗吓嗰陣有乜嘢、冇乜嘢。'], s: [
      ['THE COIN', [['We found a silver coin in the mud.', '我哋喺泥入面搵到一枚銀幣。'], ['It has "Made in 2005" on the back.', '背面有「2005 年製造」。'], ['It is about three hundred years old.', '佢大約有三百年歷史。'], ['It will go to the city museum.', '佢會送去市立博物館。']], 1, ['It has the face of a king on the back.', '背面有一個國王嘅頭像。'], '三百年前嘅嘢，唔會寫住 2005 年。'],
      ['AN OLD LETTER', [['This letter was written in 1820.', '呢封信寫喺 1820 年。'], ['The paper is thin and brown.', '紙好薄，已經變啡。'], ['He says he will telephone her tomorrow.', '佢話聽日會打電話俾佢。'], ['He signs it, "Yours for ever".', '佢署名：「永遠屬於你」。']], 2, ['He says he will write again tomorrow.', '佢話聽日會再寫信。'], '1820 年，電話仲未發明。'],
      ['MUSEUM RULES', [['Please do not touch the pots.', '請勿觸摸陶罐。'], ['Feel free to pick them up.', '歡迎隨便攞起嚟睇。'], ['They are very easy to break.', '佢哋好容易整爛。'], ['Photos are fine without flash.', '唔開閃光燈就可以影相。']], 1, ['Please stay behind the yellow line.', '請留喺黃線後面。'], '唔准碰，又叫你隨便攞起嚟：對唔上。'],
      ['THE GRAVE', [['She was only about six years old.', '佢得大約六歲。'], ['She was buried with her three children.', '佢同三個細路葬喺一齊。'], ['Her hair was already grey.', '佢嘅頭髮已經灰白。'], ['There was a cup in her hand.', '佢手入面有一個杯。']], 0, ['She was about sixty years old.', '佢大約六十歲。'], '有三個細路，頭髮灰白，唔會係六歲。'],
      ['THE DARK ROOM', [['The room had no windows at all.', '嗰間房完全冇窗。'], ['Our lamps were the only light.', '我哋嘅燈係唯一嘅光。'], ['The air smelled of old dust.', '空氣有舊灰塵嘅氣味。'], ['Sunlight came in through the window.', '陽光由窗口照入嚟。']], 3, ['Our lamps threw shadows on the walls.', '我哋嘅燈喺牆上照出影。'], '冇窗，又得燈光：唔會有陽光。'],
      ['THE AUCTION', [['Two people wanted the vase very much.', '兩個人好想要嗰個花樽。'], ['Nobody else in the room made an offer.', '房入面再冇人出價。'], ['The price went up for ten minutes.', '價錢不停上升咗十分鐘。'], ['In the end, nobody wanted it.', '最後，冇人想要佢。']], 3, ['In the end, the woman in red got it.', '最後，紅衣女人買到咗。'], '兩個人搶咗十分鐘，唔會冇人要。']] },
    qs: { t: '考古學家嘅答', tip: ['記住三句：幾舊、做乜嘢、乜嘢造', '睇古物，都會問：How old is it?（幾舊）What was it for?（做乜嘢用）What is it made of?（乜嘢造）'], s: [
      ['It is *about two thousand years old*.', '大約有二千年歷史。', [['How old is the pot?', '呢個罐有幾舊？'], ['How big is the pot?', '呢個罐有幾大？'], ['Where did you find the pot?', '你喺邊度搵到呢個罐？']], 'years old 係講有幾舊：how old。'],
      ['It was *for keeping oil*.', '佢係用嚟放油嘅。', [['What was it used for?', '佢用嚟做乜嘢？'], ['Who used it?', '邊個用佢？'], ['What colour is the oil?', '油係乜嘢顏色？']], 'for 加 ing 係用途：what … for。'],
      ['*Clay, with a little sand in it*.', '陶土，入面有少少沙。', [['What is it made of?', '佢用乜嘢造？'], ['When was it made?', '佢幾時造嘅？'], ['Who made it?', '邊個造嘅？']], '答案係材料：made of。'],
      ['*Sixteen people and one dog*.', '十六個人同一隻狗。', [['How many skeletons did you find?', '你哋搵到幾多副骸骨？'], ['How old was the dog?', '嗰隻狗幾歲？'], ['Who found the skeletons?', '邊個搵到骸骨？']], '答案係數目：how many。'],
      ['No, *it is a copy*. The real one is in Paris.', '唔係，呢個係複製品，真嗰個喺巴黎。', [['Is this the real one?', '呢個係真嘅嗎？'], ['Where is Paris?', '巴黎喺邊度？'], ['How much is a copy?', '複製品幾多錢？']], 'No 開頭，再講真假：問嘅係「係咪真嘅」。'],
      ['*A boy who was looking for his goat*.', '一個搵山羊嘅男仔。', [['Who found the cave?', '邊個搵到嗰個山洞？'], ['What do goats eat?', '山羊食乜嘢？'], ['Why was the cave dark?', '山洞點解黑？']], '重點係一個男仔：who。']] }
  });

  /* ═════ 第 90 站 密碼 ═════ */
  S(90, {
    st: { n: '密碼', can: '睇得明冇直接講出嚟嘅話：暗號、好聽嘅講法、收埋喺字入面嘅真正意思', st: [94], art: 's90',
      more: ['一個字兩個身份，睇佢同邊個一齊', '講大話嘅人，總有一句對唔上', '連問題都收埋咗，你都搵得到'] },
    tr: { n: '換個好聽嘅講法', idea: '遇到死亡、失業、年老、上廁所呢啲事，英文多數唔會直講，會換一個好聽嘅講法。字面好溫柔，但件事可能好嚴重：睇吓隔籬真正發生咗乜嘢。',
      ex: ['He was *let go* on Friday, and now he is looking for work.', 'let go 字面係「放手」。但佢要搵工作：佢俾人炒咗。', 'he is looking for work'],
      l: [
        { n: '人生大事', s: [
          ['My uncle is *no longer with us*. We put flowers on his grave.', '我叔叔已經唔喺度喇，我哋喺佢墳前放咗花。', ['過身咗', '搬走咗', '辭職咗'], 'flowers on his grave', '有墳，即係人死咗。'],
          ['The dog was very old and ill, so the vet *put him to sleep*.', '嗰隻狗又老又病，獸醫俾佢安樂死。', ['人道毀滅', '唱歌哄佢', '替佢鋪牀'], 'very old and ill|the vet', '獸醫令佢唔再痛苦：永遠瞓着。'],
          ['She is *expecting*. The baby is due in May.', '佢有咗BB，預產期係五月。', ['有咗BB', '喺等巴士', '病咗'], 'The baby is due', '等緊一個人嚟：肚入面嘅BB。'],
          ['These seats are for *senior citizens*, people over 65.', '呢啲座位俾六十五歲以上嘅長者。', ['長者', '高級職員', '學生'], 'people over 65', '唔講 old people，講「年長嘅市民」。'],
          ['He is *between jobs*, so he has time to cook every night.', '佢暫時冇工作，所以每晚有空煮飯。', ['失業中', '非常忙', '有兩份工'], 'he has time', '一份工完咗，下一份未開始：失業嘅客氣講法。'],
          ['May I *freshen up*? I have been on a bus all day.', '我可以梳洗一下嗎？我坐咗成日巴士。', ['梳洗一下', '買水果', '瞓午覺'], 'on a bus all day', 'fresh 係清新：洗吓塊面，順便上廁所。']] },
        { n: '工作同買賣', s: [
          ['The company is *downsizing*: 200 people must leave.', '公司要裁員，二百人要走。', ['裁員', '減價', '搬去地下'], '200 people must leave', 'size 係大細，down 係向下：公司變細，人要走。'],
          ['We will *keep your details on file*, but the job has gone to someone else.', '我哋會保留你嘅資料，但職位已經俾咗人哋。', ['客氣咁講「唔請你」', '聽日請你返工', '將資料賣咗'], 'gone to someone else', '職位已經有人喇：資料多數唔會再睇。'],
          ['The flat is *cosy*: the bed touches all four walls.', '單位好「溫馨」，牀碰到四面牆。', ['好細', '好暖', '好貴'], 'touches all four walls', '賣屋嘅人唔會講細，會講溫馨。'],
          ['My first shop was a *learning experience*. I lost all my money.', '我第一間舖頭係個寶貴嘅教訓，我蝕晒啲錢。', ['失敗', '成功', '考試'], 'I lost all my money', '講「學到嘢」，唔肯講失敗。'],
          ['This car is *pre-owned*, so it is cheaper than a new one.', '呢架車係二手嘅，所以比新嘅平。', ['二手嘅', '最新款嘅', '租嚟嘅'], 'cheaper than a new one', '以前有主人：即係 second-hand。'],
          ['He was *economical with the truth*: half of it never happened.', '佢唔太老實，一半嘅事都冇發生過。', ['唔老實', '好節儉', '好坦白'], 'half of it never happened', '真話用得好「省」：即係講大話。']] }] },
    tx: [
      { k: 'dossi', t: '絕密行動', from: 'TOP SECRET', head: 'Operation Candle', no: 'FILE 070', heads: ['The target', 'The plan', 'If something goes wrong'], b: `
S This file|V must not leave|O the kitchen.=呢份檔案唔可以離開廚房。
V Read|O it,|V remember|O it,|- and|V eat|O it.=讀完，記住，跟住食咗佢。

S The *target*|V will be|C seventy|M on Saturday.=目標人物星期六七十歲。
S She|V is|C clever,|- and|S she|V hears|O everything.=佢好聰明，乜嘢都聽得見。
S We|V call|I her|O "Grandma".=我哋叫佢「外婆」。

M At three,|S Agent Uncle|V will take|O her|A to buy shoes.=三點，舅舅特工會帶佢去買鞋。
S Twenty people|V will come in|M by the back door,|M *in silence*.=二十個人會由後門一聲唔響咁入嚟。
S The cake|V is hidden|A at number 42,|M under a false name.=蛋糕用假名收埋喺 42 號。

M If she asks about the balloons,|V say|N they are for work.=如果佢問起氣球，就話係工作用嘅。
M If she smiles,|S she|V already knows.|V *Carry on*|M anyway.=如果佢笑，即係佢已經知。照樣做下去。`,
        w: [['target', 8, ['要對付嘅人', '箭靶', '特工'], 'We call her', '特工嘅「目標」係一個人：就係外婆。'], ['in silence', 22, ['一聲唔響', '大聲地', '一個接一個'], 'she hears everything', '佢乜嘢都聽得見，所以唔可以有聲。'], ['Carry on', 25, ['繼續', '帶走', '停止'], 'anyway', '佢知咗都冇關係：on 係繼續下去。']],
        q: [['呢個行動其實係乜嘢？', '生日派對', '偷蛋糕', '搬屋', 2], ['舅舅負責乜嘢？', '帶外婆去買鞋', '買氣球', '開後門', 5], ['佢笑，代表乜嘢？', '佢一早就知', '佢唔開心', '計劃失敗', 9]] },
      { k: 'talk', t: '暗號對錯人', av: 'guard', pic: 'bird question', vo: 'mf', b: `
A>S The *geese*|V fly|A south|M in winter.=大雁冬天向南飛。
B>- Do they?=係嗎？
A>S I|V said:|S the geese|V fly|A south|M in winter.=我話：大雁冬天向南飛。
B>S I|V heard|O you.|S I|V prefer|O ducks.=我聽到咗。我比較鍾意鴨子。
A>S That|V is not|C the *password*.=呢句唔係暗號。
B>- What password?=乜嘢暗號？
A>S You|V 're|C Agent Nine,|- aren't you?=你係九號特工，唔係嗎？
B>S I|V 'm|C Brian.|S I|V eat|O my lunch|A here.=我係 Brian，嚟呢度食午餐嘅。
A>S I|V am|C *mistaken*.|V Forget|O everything I said.=我搞錯咗。請忘記我講過嘅一切。
B>- Fine.|- But|S a woman in a red hat|V asked|I me|O the same thing.=好啦。不過，有個戴紅帽嘅女人問過我同一件事。
A>- What|V did|S you|V tell|I her?=你點樣同佢講？
B>S I|V told|I her|O about ducks.=我同佢傾咗鴨仔。`,
        w: [['geese', 13, ['大雁', '玻璃', '將軍'], 'fly south|ducks', '會飛，又同鴨子一齊講：係雀。一隻係 goose。'], ['password', 8, ['見面嘅暗號', '網站嘅密碼', '一張字條'], 'Agent Nine', '特工見面，要講對一句話：暗號。'], ['mistaken', 2, ['搞錯咗', '遲到咗', '受傷咗'], "I'm Brian", 'mis 係錯，taken 係當作：當錯咗人。']],
        q: [['Brian 係咩人？', '嚟食午餐嘅普通人', '九號特工', '賣鴨嘅人', 7], ['戴紅帽嘅女人最可能係邊個？', '真正嘅九號特工', 'Brian 嘅太太', '警察', 9], ['A 點解將嗰句話講兩次？', '等對方講出暗號', '佢好鍾意大雁', '對方聽唔到', 4]] },
      { k: 'news', t: '煙囱入面嘅白鴿', head: 'The Message Nobody Can Read', pic: 'bird letter', b: `
M In 1982,|S a man in Surrey, England,|V was cleaning|O his old *chimney*|M when some small bones fell down.=1982 年，英國薩里郡一個男人清理緊舊煙囱，跌落嚟幾塊細骨頭。
S They|V belonged to|O a pigeon.=嗰啲係一隻白鴿嘅骨。
A On one leg|V was|S a tiny red tube|D with a paper inside.=其中一隻腳上有個細紅管，入面有一張紙。
A On the paper|V were|S twenty-seven groups of letters,|D five letters in each.=紙上有二十七組字母，每組五個。

M During the Second World War,|S Britain|V used|O about 250,000 pigeons|N to carry messages.=第二次世界大戰時，英國用咗大約二十五萬隻白鴿傳信。
S This one|V was|M perhaps|C on its way home from France.=呢隻，可能正由法國飛返屋企。
S It|V stopped|A on a warm chimney|- and|V never left.=佢停喺一個暖嘅煙囱上，從此冇離開。

M In 2012,|S Britain's best code experts|V tried|N to *crack* it.=2012 年，英國最好嘅密碼專家嘗試破解佢。
S They|V could not.|S The book of codes|V was probably *destroyed*|M long ago.=佢哋做唔到。嗰本密碼簿，多數好耐之前已經銷毀。
S Nobody|V knows|N what the pigeon was trying to tell us.=冇人知，嗰隻白鴿想話俾我哋知乜嘢。`,
        w: [['chimney', 32, ['煙囱', '猴子', '花園'], 'fell down|warm', '屋上面，暖、會跌嘢落嚟嘅地方。'], ['crack', 8, ['破解', '打碎', '唱出嚟'], 'code experts', '對住密碼，crack 就係將佢解開。'], ['destroyed', 22, ['銷毀', '出版', '借出'], 'They could not', '冇嗰本簿，所以讀唔到：簿已經冇喇。']],
        q: [['白鴿嘅骨喺邊度搵到？', '煙囱入面', '田入面', '法國', 0], ['紙上寫咗乜嘢？', '一組組嘅字母', '一幅地圖', '一個名字', 3], ['專家點解讀唔明？', '冇咗密碼簿', '字太細', '紙爛咗', 8]] },
      { k: 'forum', t: '老細嘅話點樣譯？', from: 'WorkTalk', head: 'What does my boss really mean?', heads: [['Kenji', '6 h', 41], ['Lorna', '5 h', -3], ['Ade', '3 h', 212]], pic: 'boss question', b: `
S My boss|V says|N the company is "going through changes".=老細話，公司「經歷緊一啲改變」。
S He|V wants|N me to have "more time for my family".=佢想我「多少少時間陪屋企人」。
S I|V live|A alone.|- Should|S I|V be|C *worried*?=我一個人住。我應該擔心嗎？

- Relax!|S He|V sounds|C kind.|S You|V will get|O a long holiday.=放鬆點！佢聽起嚟好好人，你會有個長假期。

- Yes.|- Here|V is|S the *translation*.=應該。我幫你翻譯。
S "Changes"|V means|N people are leaving.=「改變」，即係有人要走。
S "Time for your family"|V means|N you are one of them.=「陪屋企人」，即係你係其中一個。
V *Update*|O your CV|M tonight,|- and|V copy|O your own files|M before lunch.=今晚更新你嘅履歷，午飯前複製好自己嘅檔案。
S It|V happened|A to me|M last year.|S My new boss|V says|O exactly what she means.=舊年我都遇過。我嘅新老細有話直講。`,
        w: [['worried', 22, ['擔心', '開心', '出名'], 'going through changes', '聽到壞消息嘅先兆，自然會不安。'], ['translation', 9, ['翻譯', '火車站', '假期'], 'means', '下面兩句都係「甲即係乙」：將老細嘅話譯出嚟。'], ['Update', 45, ['更新', '約會', '撕掉'], 'My new boss', '要搵新工作，履歷就要最新嘅。']],
        q: [['老細真正想講乜嘢？', '佢會失去工作', '佢會有長假期', '佢會加薪', 6], ['邊個睇得比較準？', 'Ade', 'Lorna', '兩個都唔準', 4], ['Ade 叫佢今晚做乜嘢？', '更新履歷', '陪屋企人', '打俾老細', 7]] },
      { k: 'feat', t: '過關：唔存在嘅間諜', from: 'SECRET LIVES', head: 'The Spy Who Was Never There', sub: 'He had twenty-seven agents. He had invented every one of them.', by: 'Tess Morrow', pic: 'garbo', pull: 'Nobody in Berlin laughed.', b: `
M In 1941,|S a Spanish man named Juan Pujol|V wanted|N to fight Hitler.=1941 年，西班牙人普霍爾想對抗希特拉。
S He|V offered|N to spy for Britain.|S Britain|V said|O no|M again and again.=佢提出替英國做間諜，英國一次又一次拒絕。
- So|S he|V went|A to the Germans|- and|V *pretended*|N to love them.=於是佢去搵德國人，假裝好愛佢哋。
S They|V gave|I him|O money, invisible ink and a job:|N to spy on London.=佢哋俾佢錢、隱形墨水同一份工作：去倫敦做間諜。

S He|V did not go|A to London.|S He|V sat|A in a library in Lisbon|M with a guidebook and a train timetable.=佢冇去倫敦，而係坐喺里斯本嘅圖書館，攞住旅遊書同火車時間表。
A From there|S he|V sent|O long reports|A from a city he had never seen.=佢由嗰度寄出長長嘅報告，寫一個佢從來未見過嘅城市。
S He|V once wrote|N that men in Glasgow would do anything for a litre of wine.=有一次佢寫道，格拉斯哥嘅男人為咗一公升葡萄酒，乜嘢都肯做。
S Nobody in Berlin|V laughed.=柏林冇人笑。

M In 1942,|S Britain|V finally *took him on*|- and|V called|I him|O "Garbo".=1942 年，英國終於請咗佢，叫佢「嘉寶」。
S His team|V grew|A to twenty-seven agents.|S Every one|V was|C made up.=佢嘅團隊增加到二十七個特工，每一個都係虛構嘅。
M When armies landed in Normandy in June 1944,|S Garbo|V told|I the Germans|N that the real attack would come somewhere else.=1944 年 6 月，大軍喺諾曼第登陸，嘉寶話俾德國人，真正嘅進攻會喺別處。
S They|V believed|O him|- and|V kept|O many soldiers|A in the wrong place.=佢哋相信咗，將好多士兵留喺錯嘅地方。
M That year|S Germany|V gave|I him|O a medal.|S So|V did|S Britain.=嗰一年，德國頒咗勳章俾佢，英國都頒咗。
M After the war|S he|V *faked*|O his own death|- and|V opened|O a bookshop|A in Venezuela.=戰後，佢假裝自己死咗，喺委內瑞拉開咗一間書店。`,
        w: [['pretended', 12, ['假裝', '應承', '驚'], 'wanted to fight Hitler', '佢明明想對抗希特拉，唔會真係愛佢哋。'], ['took him on', 25, ['請咗佢', '載佢走', '捉咗佢'], 'said no again and again|finally', '一直拒絕，最後終於肯請佢。'], ['faked', 24, ['造假', '唔記得', '慶祝'], 'opened a bookshop', '「死咗」之後仲開書店：係假嘅。']],
        q: [['佢喺邊度寫倫敦嘅報告？', '里斯本嘅圖書館', '倫敦嘅酒店', '柏林', 4], ['嗰二十七個特工喺邊度？', '根本唔存在', '喺諾曼第', '喺監獄', 9], ['邊個頒勳章俾佢？', '德國同英國都有', '得英國', '冇人', 12]] }
    ],
    wd: [
      { n: '間諜世界嘅人', w: ['spy|S|間諜|The spy had a very boring car.|嗰個間諜嘅車好普通。', 'double agent|S|雙重間諜|A double agent works for both sides.|雙重間諜替兩邊做事。', 'enemy|S|敵人|Sleep is the enemy of a night guard.|眼瞓係夜更保安嘅敵人。', 'traitor|S|叛徒|Someone here is a traitor.|呢度有人係叛徒。', 'messenger|S|送信人|Do not blame the messenger.|唔好怪送信嘅人。', 'codebreaker|S|破解密碼嘅人|The codebreaker was a music teacher.|破解密碼嘅人係個音樂老師。', 'impostor|S|冒充嘅人|The impostor did not know my birthday.|嗰個冒充嘅人唔知我嘅生日。', 'mole|S|臥底；鼴鼠|There is a mole in our team.|我哋嘅團隊有臥底。'] },
      { n: '秘密工具', w: ['disguise|O|偽裝|Nobody saw through his disguise.|冇人睇穿佢嘅偽裝。', 'briefcase|O|公事包|The briefcase was full of socks.|公事包入面全係襪子。', 'wig|O|假髮|The wind took his wig.|風吹走咗佢嘅假髮。', 'envelope|O|信封|Open the envelope at noon.|中午先拆開信封。', 'invisible ink|O|隱形墨水|Lemon juice works like invisible ink.|檸檬汁可以當隱形墨水。', 'padlock|O|掛鎖|The padlock was already open.|掛鎖本來就開住。', 'hidden camera|O|隱藏鏡頭|There is a hidden camera in the clock.|時鐘入面有隱藏鏡頭。', 'code name|O|代號|My code name is Marmalade.|我嘅代號係「果醬」。'] },
      { n: '暗中做嘅事', w: ['decode|V|解碼|Can you decode this note?|你可以解開呢張字條嗎？', 'overhear|V|無意中聽到|I did not want to overhear that.|我唔想聽到嗰番說話嘅。', 'eavesdrop|V|偷聽|It is rude to eavesdrop.|偷聽係冇禮貌嘅。', 'smuggle|V|偷運|He tried to smuggle a cat onto the bus.|佢想將貓偷運上巴士。', 'shred|V|撕碎；切絲|Shred the letter after you read it.|讀完將信撕碎。', 'recruit|V|招募|They recruit people at the library.|佢哋喺圖書館招募人。', 'trick|V|呃；把戲|You cannot trick my mother.|你呃唔到我媽媽。', 'tip off|V|暗中通知|Someone had to tip off the police.|一定有人暗中通知警方。'] },
      { n: '秘密嘅樣', w: ['top-secret|C|絕密嘅|The recipe is top-secret.|嗰份食譜係絕密嘅。', 'undercover|C|臥底嘅；秘密嘅|She is an undercover officer.|佢係臥底警員。', 'classified|C|保密嘅|I am sorry, that is classified.|對唔住，嗰個係機密。', 'sneaky|C|鬼鬼祟祟嘅|That was a sneaky trick.|嗰招真狡猾。', 'nosy|C|愛打聽嘅|Our nosy neighbour sees everything.|愛打聽嘅鄰居乜嘢都見到。', 'harmless|C|無害嘅|It is only a harmless joke.|只係個無傷大雅嘅笑話。', 'secret passage|A|秘密通道|The secret passage smells of cheese.|嗰條秘密通道有芝士味。', 'cover story|O|掩飾嘅講法|Your cover story is weak.|你嘅掩飾講法好牽強。'] }
    ],
    bl: { t: '兩個身份嘅字', tip: ['字同間諜一樣，有兩個身份', '同一個字，換咗地方就換咗身份。隔籬係 lamp（燈），bug 就係偷聽器；隔籬係 leaf（葉），bug 就係蟲。'], s: [
      ['bug', '細細、唔容易見到', 'bee', ['There is a *bug* on that leaf.', '嗰片葉上有一隻蟲。', '細蟲', '偷聽器', '水滴', '細細嘅生物：蟲。'], ['They hid a *bug* in the lamp to hear us.', '佢哋喺燈入面收埋咗偷聽器。', '偷聽器', '細蟲', '燈膽', '細細、收埋咗聽你講嘢：偷聽器。']],
      ['tail', '跟喺後面', 'dog', ['The dog hid with its *tail* between its legs.', '嗰隻狗夾住尾匿埋。', '尾', '跟蹤', '耳仔', '跟喺身體後面：尾。'], ['Two men will *tail* him all day.', '兩個人會成日跟蹤佢。', '跟蹤', '尾', '邀請', '好似尾一樣跟喺後面：跟蹤。']],
      ['code', '約好嘅記號', 'puzz', ['The letter was in *code*, so I could not read it.', '嗰封信用密碼寫，我讀唔明。', '密碼', '程式碼', '法文', '得自己人明嘅記號：密碼。'], ['She writes *code* for a game company.', '佢替一間遊戲公司寫程式。', '程式碼', '密碼', '情信', '電腦明嘅記號：程式碼。']]] },
    fl: { t: '特工報告', tip: ['講大話嘅人，會自己講漏口', '讀到最後一站，你已經會用呢招睇人：聽完一個故事，搵一搵邊一句同其他對唔上。可疑嘅短訊、廣告，都係咁樣睇穿嘅。'], s: [
      ['WHERE WERE YOU?', [['I was at home all evening.', '我成晚都喺屋企。'], ['I was alone and watched a film.', '我一個人睇電影。'], ['My friend next to me fell asleep.', '我隔籬嘅朋友瞓着咗。'], ['I went to bed at eleven.', '我十一點上牀。']], 2, ['I fell asleep before the end.', '未到結局，我就瞓着咗。'], '佢話 alone，隔籬就唔會有朋友。'],
      ['THE DISGUISE', [['Agent Five has a completely new face.', '五號特工完全換咗樣。'], ['"Hello, Five!" said the man in the shop.', '舖頭入面嘅人話：「五號，你好！」'], ['Even his mother did not know him.', '連佢媽媽都認唔出佢。'], ['He bought milk and left.', '佢買咗牛奶就走。']], 1, ['"Are you new here?" said the man in the shop.', '舖頭入面嘅人話：「你係新嚟嘅嗎？」'], '連媽媽都認唔出，舖頭入面嘅人點會叫得出？'],
      ['THE LOCKED ROOM', [['The room has one door and no windows.', '房有一道門，冇窗。'], ['The door was locked from the inside.', '門由入面鎖上。'], ['Inside, the safe was empty.', '入面嘅保險箱空咗。'], ['The thief climbed out of the window.', '賊人由窗口爬走。']], 3, ['Nobody knows how the thief got out.', '冇人知賊人點樣離開。'], '第一句已經講：冇窗。'],
      ['A SECRET LETTER', [['Anyone can read this letter at once.', '呢封信，任何人一睇就明。'], ['It was written in invisible ink.', '佢用隱形墨水寫成。'], ['Hold it near a candle to see the words.', '攞近蠟燭，字先會出現。'], ['Do not hold it too close.', '唔好攞得太近。']], 0, ['This letter looks like an empty page.', '呢封信睇落係一張白紙。'], '用隱形墨水寫，冇可能一睇就明。'],
      ['MEET ME', [['Meet me at the station at six.', '六點喺車站等我。'], ['Come alone and carry a red book.', '你一個人嚟，攞住一本紅色嘅書。'], ['I have never seen your face.', '我從來冇見過你嘅樣。'], ['I will know you by your green umbrella.', '見到綠色遮，我就知係你。']], 3, ['I will know you by the red book.', '見到紅色嘅書，我就知係你。'], '叫你帶紅書，就會靠紅書認人。'],
      ['THE QUIET NEIGHBOUR', [['He has lived here for ten years.', '佢喺呢度住咗十年。'], ['He tells everyone about his job.', '佢將工作嘅事話俾所有人。'], ['He never talks to any of us.', '佢從來唔同我哋講嘢。'], ['Nobody even knows his name.', '連佢嘅名字都冇人知。']], 1, ['We often guess what his job is.', '我哋成日估佢做乜嘢工作。'], '從來唔講嘢嘅人，唔會話俾所有人。']] },
    qs: { t: '間諜嘅答', tip: ['聽到一半電話，都估得到全部', '你喺巴士上，只聽到人哋講電話嘅一邊，都估得到對方問乜嘢。呢個就係最高級嘅估字：連冇寫出嚟嘅，你都知。'], s: [
      ['*Under the third bench*, as always.', '第三張長椅下面，同平時一樣。', [['Where did you hide the key?', '你將鎖匙收埋喺邊度？'], ['When did you hide the key?', '你幾時收埋好鎖匙？'], ['Why do you need a key?', '你點解要鎖匙？']], 'under 帶出地方：where。'],
      ['*Only you and me*.', '得你同我。', [['Who knows about this?', '呢件事邊個知？'], ['Where shall we meet?', '我哋喺邊度見面？'], ['What is your name?', '你叫乜嘢名？']], '答案係人：who。'],
      ['Knock *three times, then twice*.', '敲三下，再敲兩下。', [['How should I knock?', '我應該點樣敲門？'], ['Who is knocking?', '邊個敲緊門？'], ['Why is the door locked?', '門點解鎖咗？']], '講嘅係做法：how。'],
      ['*Since 1998*. Nobody ever noticed.', '由 1998 年開始，從來冇人發現。', [['How long have you been a spy?', '你做咗間諜幾耐？'], ['How many spies are there?', '有幾多個間諜？'], ['When will you stop?', '你幾時唔再做？']], 'since 係由嗰陣到而家：how long。'],
      ['It means *"run"*.', '意思係「快走」。', [['What does this sign mean?', '呢個記號係乜嘢意思？'], ['Who wrote this sign?', '邊個寫呢個記號？'], ['Can you run fast?', '你跑得快嗎？']], '答案有 means，問題就有 mean。'],
      ['*Neither*. It was the cat.', '兩個都唔係，係隻貓。', [['Was it you or your sister?', '係你定係你妹妹？'], ['Do you have a cat?', '你有養貓嗎？'], ['Where were you last night?', '你尋晚喺邊度？']], 'neither 係兩個都唔係：問嘅係「A 定係 B」。']] }
  });
})(window.ENG_ROUTE);
