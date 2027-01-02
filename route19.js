/* ENG Studio 第十九程教材「作家的工具」：第 109–114 站、估字第 109–114 招、閱讀 30 篇、字庫 24 組、走錯路 6 課、誰的聲音 6 課、越加越長 6 課
   格式同 route.js 一樣（句型 113–118 喺 data.js）。人名、公司、地方都係虛構；真資料寫之前對過兩個來源（尼斯湖「外科醫生照片」、腔棘魚 1938、Gustav III 咖啡傳說、溜入白金漢宮的 Edward Jones、Cape Hatteras 燈塔搬遷、Ida Lewis、聰明漢斯、隱形大猩猩、bondmaid、尼加拉瓜手語、珍‧奧斯汀的門）
   第 114 站過關篇係 Kate Chopin "A Pair of Silk Stockings"（1897，公版）嘅選段，一字都唔好改
   文件多咗六款：sight 目擊報告（no 編號、cells [項目, 數值]、res 印上去嘅結論）、royal 宮廷請柬（on 日期、dress 服裝）、beaml 燈塔日誌（heads 每段 [時間, 風力 0-10]）、
     illus 錯覺卡（每段一幅圖，次序係 兩條線、兩個圓、四個缺角）、miswd 尋字啟事（word 唔見咗嗰個字、tear 底下撕紙條嘅字）、manus 手稿（heads 每段編輯嘅紅筆字）
   一站一個 S(站號, {…})：st、tr、tx、wd 同之前一樣；
     gp 走錯路 { t, tip, s [[石頭（| 分開；/ 前面要停一停；! 行到呢塊就跌落水）, 中文, 第一次讀錯成點, 解釋]×6] }
     vs 誰的聲音 { t, tip, s [[英文, 中文, 0 作者 1 說出口 2 心裏想, 解釋]×6] }：六句係一個故事
     gr 越加越長 { t, tip, b [第一句嘅車卡, 中文], s [[加嗰截, 放喺第幾個位（由 0 起；寫成 [啱, 另外…] 即係另外嗰啲位都講得通，唔好顯示）, 加咗之後成句中文, 問題, 解釋]×6] }
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序；改咗英文要補錄音 */
(R => {
  R.paths = {}; R.voices = {}; R.grows = {};
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.paths[n] = m.gp; R.voices[n] = m.vs; R.grows[n] = m.gr; };

  /* ═════ 第 109 站 怪獸 ═════ */
  S(109, {
    st: { n: '怪獸', can: '分得出作者是肯定、是聽說，還是不相信：據說、好像、聲稱', st: [113], art: 's109',
      more: ['is said to have、seems to have 後面都是更早的事', 'claims to 是他自己說的，作者沒有說是真', '一羣狼、一羣魚、一羣蜜蜂，各有各的字'] },
    tr: { n: '一羣、一點、一小片', idea: '不認識的字夾在 a 和 of 中間，它多數在說「多少」。先看 of 後面是什麼：是動物和人，就是「一羣」；是水、紙、光，就是「一點」或者「一大堆」。',
      ex: ['A *swarm* of bees came out of the tree.', 'a 和 of 中間，後面是很多蜜蜂：一大羣。', 'of bees'],
      l: [
        { n: 'of 後面是動物和人', s: [
          ['A *swarm* of bees came out of the tree, and we ran.', '一大羣蜜蜂從樹裏飛出來，我們拔腿就跑。', ['一大羣', '一張圖', '一聲'], 'of bees', 'of 後面是很多蜜蜂：說的是一羣。'],
          ['We heard a *pack* of wolves. There were at least ten.', '我們聽到一羣狼叫，最少有十隻。', ['一羣', '一隻', '一塊'], 'at least ten', '最少十隻：是一羣。狼用 pack。'],
          ['A *school* of fish turned at the same time, like one big animal.', '一大羣魚同時轉身，像一隻大動物。', ['一羣', '一間學校', '一條'], 'of fish|like one big animal', '魚不上學。很多魚一起游，叫 a school。'],
          ['A *crew* of six sailed the boat across the sea.', '六個船員把船開過大海。', ['一隊人', '一陣風', '一張地圖'], 'sailed the boat', '六個人一起開船：一隊船員。'],
          ['The farmer lost a whole *herd* of cows in the fog.', '農夫在霧裏弄丟了一整羣牛。', ['一羣', '一杯', '一天'], 'of cows', 'of 後面是很多牛：一羣。'],
          ['A *horde* of tourists ran to the lake, and nobody could move.', '一大羣遊客跑到湖邊，擠得動也動不了。', ['一大羣', '幾個', '沒有'], 'nobody could move', '擠得不能動：人多得很。']] },
        { n: 'of 後面數不出', s: [
          ['There was only a *trickle* of water from the tap. I could not fill a cup.', '水喉只有一絲水流出來，連一杯也裝不滿。', ['很少的一絲', '一大桶', '一場大雨'], 'could not fill a cup', '連一杯都裝不滿：很少很少。'],
          ['He had a *heap* of letters on his desk, as high as his head.', '他桌上有一大堆信，堆得跟他的頭一樣高。', ['一大堆', '一封', '一行'], 'as high as his head', '堆到跟頭一樣高：很多。'],
          ['She wrote the name on a *scrap* of paper, no bigger than a stamp.', '她把名字寫在一小片紙上，不比郵票大。', ['一小片', '一大箱', '一本'], 'no bigger than a stamp', '不比郵票大：很小的一片。'],
          ['A *beam* of light crossed the water from the boat.', '一道光從船上射過水面。', ['一道', '一羣', '一碗'], 'crossed the water', '光走過水面，是長長的一道。'],
          ['There is not a *shred* of evidence. Nobody has a photo or a bone.', '一點證據也沒有：沒有人有照片或者骨頭。', ['一點點', '一大批', '一件完整的'], 'Nobody has', 'not a … of：連一點也沒有。'],
          ['He ate a *handful* of nuts and put the rest back.', '他吃了一把果仁，其餘放回去。', ['一把（手裏放得下）', '一整箱', '一棵樹'], 'put the rest back', '字裏有 hand：手裏放得下那麼多。']] }] },
    tx: [
      { k: 'sight', t: '湖上有三個黑色的東西', from: 'LAKE TARN VISITOR OFFICE', head: 'Sighting Report', no: '212', cells: [['Date', '14 June'], ['Seen for', '40 seconds'], ['Size', 'as long as a bus']], res: 'A DUCK FAMILY', b: `
S The visitor|V claims to have seen|O three dark shapes|A near the old pier.=訪客聲稱，他在舊碼頭附近看見三個黑影。
S They|V appeared to be moving|- together,|- like the back of one long animal.=它們好像一起移動，像一隻長長的動物的背部。

S He|V admits|N that he was not wearing his glasses.=他承認自己沒有戴眼鏡。
S His wife|V is said to have laughed.|S He|V denies|O this.=據說他太太笑了。他否認這件事。

S Our boat|V went out|M at noon.=我們的船中午出去查看。
S The monster|V turned out to be|C a mother duck and two *chicks*.|S They|V were|C pleased with our bread.=怪獸原來是一隻母鴨和兩隻小鴨。牠們很喜歡我們的麵包。
S The case|V is now *closed*.|S The duck|V seems not to have noticed.=這宗個案已經了結，母鴨好像沒有留意到。`,
        w: [['chicks', 2, ['小鴨、小鳥', '遊客', '船'], 'a mother duck', '跟着鴨媽媽的，是牠的孩子。'], ['closed', 8, ['查完，結束了', '鎖上了門', '很近'], 'turned out to be', '原來是鴨，不用再查：個案了結。']],
        q: [['那個訪客有什麼沒有告訴大家，後來才承認？', '沒有戴眼鏡', '他喝了酒', '他怕水', 2], ['他否認哪一件事？', '太太笑他', '見過怪獸', '餵過鴨', 3], ['怪獸其實是什麼？', '鴨媽媽和兩隻小鴨', '一條大魚', '一艘船', 5]] },
      { k: 'talk', t: '導遊，你見過牠嗎？', av: 'man', pic: 'boat eye', vo: 'fm', b: `
A>- Has|S anyone|V ever *caught*|O it?=有沒有人捉到過牠？
B>- No, madam.|S No one|V is known to have caught|O it.=沒有，太太。據我們所知，從來沒有人捉到過。
A>- But|S people|V have seen|O it.=但有人見過牠。
B>S Many people|V claim to have seen|O it,|- usually|M after lunch.=很多人聲稱見過，通常是午飯之後。
A>V Have|S you|V seen|O it?=你見過嗎？
B>- I've been on this lake for thirty years.|S I|V have seen|O four thousand logs.=我在這個湖上三十年了，看見過四千根木頭。
A>- So|S it|V isn't|C real?=那麼牠不是真的？
B>S I|V didn't say|O that.|S It|V is said to be|C very *shy*.=我沒有這樣說。據說牠很害羞。
A>S What|V does|S it|V eat?=牠吃什麼？
B>S It|V seems to live|- on ticket money.=牠好像是靠船票錢過活的。`,
        w: [['caught', 8, ['捉到', '看見', '餵飽'], 'No one', '沒有人做到過：捉到那隻怪獸。catch 的過去式。'], ['shy', 23, ['怕見人', '很大', '很餓'], 'I have seen four thousand logs', '三十年只見到木頭：牠不肯出來，怕見人。']],
        q: [['據說的怪獸，有沒有人捉到過？', '沒有', '捉過一次', '導遊捉過', 1], ['導遊三十年來見過的是什麼？', '四千根木頭', '四千隻怪獸', '一條大魚', 5], ['導遊最後一句是什麼意思？', '怪獸幫他們賺錢', '怪獸吃紙', '船票太貴', 9]] },
      { k: 'mail', t: '我們需要一隻新怪獸', from: 'Gil Tranter, Lake Tarn Hotel', sub: 'The monster has a hole in it', pic: 'boat wrench', b: `
- Dear Ms Okafor,=Okafor 女士：

S Our monster|V appears to have sunk.=我們的怪獸好像沉了。
S It|V is believed to be|A at the bottom of the lake,|A near the hotel.=大家相信牠在湖底，就在酒店附近。
S The head|V was found|M on Tuesday|A by a child.|S She|V is *thrilled*.|S She|V has told|O everyone.=星期二有個小孩找到牠的頭。她興奮極了，已經告訴所有人。

S We|V need|O a new one|M before August.=我們八月前需要一隻新的。
V Could|S you|V make|O it|C a little less *cheerful*?=可不可以做得沒那麼開心？
S The old one|V seemed to be smiling.|S Two guests|V claimed|N it had waved at them.=舊的那隻好像在笑。有兩個客人聲稱牠向他們揮過手。

V Please|V don't mention|O this|- to anyone.|S The guests|V are said to be|C very happy|- with the mystery.=請不要告訴任何人。據說客人很喜歡這個謎。

- Yours,|- Gil=Gil 敬上`,
        w: [['thrilled', 23, ['興奮極了', '很生氣', '受了傷'], 'has told everyone', '找到怪獸的頭，告訴所有人：興奮。'], ['cheerful', 29, ['開心的', '可怕的', '便宜的'], 'seemed to be smiling', '舊的在笑，他想要不那麼開心的。']],
        q: [['怪獸的頭是誰找到的？', '一個小孩', '酒店老闆', '兩個客人', 3], ['他想新怪獸怎樣？', '不要那麼開心', '大一點', '會說話', 5], ['為什麼不要告訴別人？', '客人喜歡這個謎', '怕要交稅', '怕小孩傷心', 7]] },
      { k: 'news', t: '騙了大家六十年的照片', head: 'The Head and Neck That Fooled the World', pic: 'nessx', b: `
M In April 1934|S a London newspaper|V printed|O a photo.=1934 年 4 月，一份倫敦報紙登了一張照片。
S It|V showed|O a small head and a long neck|A above the water of Loch Ness.=照片裏，尼斯湖的水面上有一個小小的頭和一條長長的脖子。
S The photo|V was said to have been taken|- by a doctor.|- So|S people|V *trusted*|O it.=據說照片是一位醫生拍的，所以大家都相信。

S It|V is|M now|V known to be|C a *fake*.=現在大家知道照片是假的。
S The monster|V was|C a toy submarine with a wooden neck.=那隻怪獸是一艘玩具潛艇，加上木做的脖子。
S Behind it|V was|S a hunter who had been laughed at.=幕後是一個曾經被人取笑的獵人。
S The same newspaper|V had sent|O him|N to find the monster,|- and|S he|V had found|O only false footprints.=同一份報紙曾經派他去找怪獸，他只找到假腳印。
S He|V wanted|O *revenge*.=他想報復。

M Sixty years later|S the story|V came out.=六十年後，真相才傳開。
S The man who made the model|V was|M by then|C about ninety.=做模型的人那時已經大約九十歲。
S The toy|V is thought to be|M still|A in the lake.=大家相信那件玩具還在湖裏。
- So|S there|V is|O something|A down there,|M after all.=所以，湖底下到底是有點東西的。`,
        w: [['trusted', 5, ['相信', '笑', '撕掉'], 'by a doctor', '說是醫生拍的，大家就放心相信。'], ['fake', 5, ['假的東西', '名畫', '動物'], 'a toy submarine', '後面說了：是玩具潛艇，所以是假的。'], ['revenge', 22, ['報復', '食物', '休息'], 'had been laughed at', '被人笑過，所以想報復。']],
        q: [['大家當初為什麼相信照片？', '據說是醫生拍的', '照片很清楚', '報紙很貴', 2], ['那隻怪獸是用什麼做的？', '玩具潛艇和木頭', '一條大蛇', '膠水瓶', 4], ['獵人為什麼要這樣做？', '報紙取笑過他', '想賣玩具', '想當醫生', 7]] },
      { k: 'feat', t: '過關：死了六千萬年的魚', from: 'LOST AND FOUND', head: 'The Fish That Was Not Dead', sub: 'It was supposed to have died with the dinosaurs.', by: 'Noor Halden', pic: 'coelac', pull: 'There was not a shadow of a doubt.', b: `
M Three days before Christmas in 1938,|S the phone|V rang|A in a small museum in South Africa.=1938 年聖誕節前三天，南非一間小博物館的電話響了。
S A fishing boat|V had come in.|V Did|S Miss Courtenay-Latimer|V want to look|- at the fish?=一艘漁船回來了。Courtenay-Latimer 小姐要不要來看看魚？

S She|V was|C busy,|- but|S she|V went|A to say Merry Christmas to the crew.=她很忙，但還是去跟船員說聲聖誕快樂。
A Under a *heap* of sharks|S she|V saw|O a blue fin.=在一堆鯊魚下面，她看見一片藍色的鰭。
S She|V pulled away|O the others.|S The fish|V was|C as long as a child, pale blue, with white spots.=她把其他魚拉開。那條魚像小孩那麼長，淡藍色，有白色斑點。
S It|V had|O four fins like legs|- and|O a tail like a puppy's.=牠有四片像腳的鰭，還有一條像小狗的尾巴。

S She|V took|O it|A back to the museum|- in a taxi.=她坐計程車把牠帶回博物館。
S The books|V did not help.|S Nobody|V would *store*|O it,|M not even the town mortuary.=書本幫不上忙。沒有人肯存放牠，連鎮上的殮房也不肯。
S The weather|V was|C hot.|S The fish|V began|V to *rot*.=天氣很熱，魚開始發臭。

S She|V drew|O a picture|- and|V sent|O it|- to a friend who knew about fish.=她畫了一幅圖，寄給一位懂魚的朋友。
S He|V was|A away|A on holiday.|M When he opened the letter,|S he|V could not believe|O his eyes.=他放假去了。他打開信的時候，簡直不相信自己的眼睛。
S This fish|V was known|M only|- from *fossils*.=這種魚，大家只在化石裏見過。
S It|V was thought to have died out|M more than sixty million years before.=大家以為牠六千多萬年前已經絕種。

S "Most important,"|V said|S his telegram.|V "Preserve|O skeleton and gills."=他的電報說：「極之重要。保存骨骼和魚鰓。」
S It|V came|M too late.|S Those parts|V had gone|A out with the rubbish.=電報來得太遲了。那些部分已經當垃圾丟了。
- But|S the skin|V was|C enough.|S He|V named|O the fish|- after her.=但有魚皮已經足夠。他用她的名字為那條魚命名。
S The next one|V was not found|M for fourteen years.=要過十四年，才找到下一條。`,
        w: [['heap', 109, ['一堆', '一條', '一張圖'], 'of sharks|pulled away the others', '在 a 和 of 中間，後面是很多鯊魚：一堆。'], ['store', 8, ['存放', '商店', '買'], 'Nobody would', '這裏是動作：沒有人肯收着牠。'], ['rot', 92, ['腐爛', '跳動', '變冷'], 'The weather was hot', '天氣熱，死魚放着：會爛。'], ['fossils', 5, ['化石', '照片', '水族館'], 'sixty million years before', '六千多萬年前的生物，只留下石頭裏的樣子。']],
        q: [['她為什麼去碼頭？', '祝船員聖誕快樂', '買魚', '接朋友', 2], ['朋友為什麼很久才回覆？', '放假去了', '不相信她', '信寄失了', 10], ['電報來到的時候，怎樣了？', '魚骨和魚鰓已經丟了', '魚還活着', '魚被人偷走', 14]] }
    ],
    wd: [
      { n: '它的樣子', w: ['claw|O|爪|The bear has long claws.|那隻熊的爪很長。', 'fang|O|尖牙|The snake showed its fangs.|那條蛇露出尖牙。', 'scale|O|鱗片；比例|A fish has scales, not hair.|魚有鱗片，沒有毛。', 'fin|O|鰭|A blue fin came up.|一片藍色的鰭伸出水面。', 'tail|O|尾巴|The dog moved its tail.|那隻狗搖搖尾巴。', 'specimen|O|標本；樣本|It is the only specimen in the world.|這是世上唯一的標本。', 'sphere|O|球體|The egg was almost a perfect sphere.|那隻蛋幾乎是個完美的圓球。', 'shiny|C|閃亮的|It had shiny black eyes.|牠有一雙閃亮的黑眼睛。'] },
      { n: '真的還是假的', w: ['supernatural|C|超自然的|He loves supernatural stories.|他喜歡靈異故事。', 'fictional|C|虛構的|The town is fictional.|那個小鎮是虛構的。', 'uncertain|C|不肯定的|The date is uncertain.|日期不能肯定。', 'vague|C|含糊的|She gave a vague answer.|她的回答很含糊。', 'unclear|C|不清楚的|It is unclear who took the photo.|不清楚是誰拍的照片。', 'obscure|C|鮮為人知的|It comes from an obscure book.|它來自一本很少人知道的書。', 'allegation|O|指控（未證實）|He denied the allegation.|他否認那項指控。', 'speculation|O|猜測|There is a lot of speculation.|外面有很多猜測。'] },
      { n: '有多可怕', w: ['fierce|C|兇猛的|The dog looks fierce.|那隻狗看來很兇。', 'savage|C|野蠻兇殘的|It was a savage attack.|那是一次兇殘的襲擊。', 'hostile|C|有敵意的|The crowd was hostile.|人羣充滿敵意。', 'mighty|C|強大的|It is a mighty river.|那是一條大河。', 'immense|C|極大的|The whale was immense.|那條鯨魚大得驚人。', 'tremendous|C|巨大的；極好的|There was a tremendous noise.|有一聲巨響。', 'creepy|C|令人發毛的|This house is creepy.|這間屋令人發毛。', 'vampire|O|吸血鬼|A vampire never eats garlic.|吸血鬼從來不吃蒜頭。'] },
      { n: '出發去找', w: ['expedition|O|探險隊；遠征|The expedition left in May.|探險隊五月出發。', 'terrain|O|地形|The terrain is rocky.|那裏的地形多石。', 'descent|O|下降；下坡|The descent took two hours.|下去用了兩小時。', 'diving|O|潛水|Diving is not allowed here.|這裏不准潛水。', 'underwater|D|在水底|The camera works underwater.|這部相機可以在水底用。', 'glance|O|看一眼|I took a quick glance.|我匆匆看了一眼。', 'persistent|C|不放棄的|She is persistent.|她鍥而不捨。', 'unaware|C|不知道的|He was unaware of the danger.|他不知道有危險。'] }
    ],
    gp: { t: '貓吃的時候，魚……', tip: ['讀到一半，停一停', '英文有些句子會引你走錯路。走到一半覺得說不通，就退回去，找一找在哪裏少了一個停頓。前面有 While、When、After，特別要小心。'], s: [
      ['While|the cat|was eating|/the fish|!swam away', '貓在吃東西的時候，那條魚游走了。', '貓在吃那條魚？', '游走的是魚，所以 the fish 是新一段的主角。貓吃的是別的東西。'],
      ['Last night|when|the monster|moved|/the boat|!turned over', '昨晚，怪獸一動，船就翻了。', '怪獸搬動那艘船？', '翻的是船，所以 the boat 開始新一段。moved 只是「動了」。'],
      ['After|he left|/the lake|!became|quiet', '他離開之後，湖靜了下來。', '他離開了那個湖？', '靜下來的是湖，所以 the lake 是新主角。'],
      ['As|the old hunter|slowly|drew|/the monster|!opened its eyes', '老獵人慢慢畫畫的時候，怪獸睜開了眼睛。', '老獵人在畫那隻怪獸？', '睜開眼的是怪獸。他在畫什麼，句子沒有說。'],
      ['If|you stop|/the boat|!will sink', '如果你停手，船就會沉。', '你把船停下？', '會沉的是船，the boat 開始新一段。you stop 是你停手。'],
      ['Before|the crew|ate|/the sharks|!were put|on ice', '船員吃飯之前，先把鯊魚放在冰上。', '船員吃鯊魚？', '放在冰上的是鯊魚，所以停在 ate 後面。']] },
    vs: { t: '湖邊的一夜', tip: ['這一句是誰的聲音？', '故事裏有三種聲音：作者說發生了什麼；有人開口說話；還有人物心裏的話。心裏的話常常沒有引號，也沒有「他想」。'], s: [
      ['Gil sat by the lake with a cup of soup.', 'Gil 坐在湖邊，手裏拿着一杯湯。', 0, '別人也看得見的事：作者在說。'],
      ['What was that? A head?', '那是什麼？一個頭？', 2, '沒有引號，又是問句：是 Gil 心裏嚇了一跳。'],
      ['He told his wife to look at the water.', '他叫太太看看水面。', 1, 'told 後面是他說出口的話，只是沒有照抄。'],
      ['She said it was a log.', '她說那是一根木頭。', 1, 'said：她開口說了。'],
      ['A log? Logs did not have eyes.', '木頭？木頭哪有眼睛。', 2, '他不同意，但沒有說出來：心裏的話。'],
      ['The log went under the water and did not come up.', '那根木頭潛入水中，再也沒有浮上來。', 0, '事情發生了，作者在說。']] },
    gr: { t: '怪獸睡了', tip: ['長句是一節一節加上去的', '再長的句子，裏面都有一個短句。今次倒過來玩：由三個字開始，每次把一節車卡放到對的位置，自己把長句砌出來。'], b: ['the|monster|slept', '那隻怪獸睡着了。'], s: [
      ['old', 1, '那隻老怪獸睡着了。', '怎樣的怪獸？', 'old 說怪獸的樣子，放在 monster 前面。'],
      ['at the bottom of the lake', [4, 3], '那隻老怪獸在湖底睡着了。', '在哪裏睡？', '地方多數放在動作後面。'],
      ['that nobody had ever caught', 3, '那隻從來沒有人捉到過的老怪獸，在湖底睡着了。', '是哪一隻怪獸？', 'that 一串字說的是怪獸，要貼着它。'],
      ['deeply', [5, 4, 6], '那隻從來沒有人捉到過的老怪獸，在湖底睡得很熟。', '睡得怎樣？', 'deeply 說睡得多深，放在 slept 後面。'],
      ['While the tourists were taking photos of a log,', 0, '遊客正在拍木頭時，那隻從來沒有人捉到過的老怪獸，在湖底睡得很熟。', '那時別人在做什麼？', '大楷開頭，又有逗號：放在最前面，做背景。'],
      ['and dreamed of fish.', 8, '遊客正在拍木頭時，那隻從來沒有人捉到過的老怪獸，在湖底睡得很熟，還夢見了魚。', '牠還做了什麼？', 'and 接着另一個動作，有句號：放在最後。']] }
  });

  /* ═════ 第 110 站 皇宮 ═════ */
  S(110, {
    st: { n: '皇宮', can: '看得懂要求、規矩和祝願：insist that he leave、as if he were、come what may', st: [114], art: 's110',
      more: ['要求別人做，動詞不加 -s', 'as if he were 是「好像」，其實不是', '看手裏拿着什麼，猜到那個動作'] },
    tr: { n: '看手裏的東西，猜動作', idea: '不認識那個動詞，就看它碰到什麼東西。銀器會被擦亮，繩子會被綁起，茶會被倒出來。一樣東西，大家平常對它做的事只有幾件。',
      ex: ['The maid *polished* the silver until she could see her face in it.', '對着銀器，做到可以照見自己的臉：擦亮。', 'the silver|see her face in it'],
      l: [
        { n: '手對東西做了什麼', s: [
          ['The maid *polished* the silver until she could see her face in it.', '女僕把銀器擦到照得見自己的臉。', ['擦亮', '打破', '偷走'], 'the silver|see her face in it', '銀器，做到可以當鏡：擦亮。'],
          ['He *folded* the napkins into little birds.', '他把餐巾摺成小鳥。', ['摺', '燒', '洗'], 'the napkins into little birds', '布變成小鳥的樣子：摺出來的。'],
          ['She *poured* the tea without losing one drop.', '她倒茶，一滴也沒有濺出來。', ['倒', '切', '縫'], 'the tea|one drop', '對着茶，又說一滴：倒茶。'],
          ['The boy *buttoned* his coat up to his chin.', '男孩把外套的鈕扣一直扣到下巴。', ['扣上鈕扣', '撕破', '賣掉'], 'his coat up to his chin', '字裏有 button，對着外套：扣鈕。'],
          ['The cook *peeled* forty potatoes before breakfast.', '廚師早餐前削了四十個馬鈴薯的皮。', ['削皮', '種', '數'], 'forty potatoes', '廚師對馬鈴薯做的第一件事：削皮。'],
          ['He *dusted* the clocks with a long feather.', '他用一根長羽毛掃去時鐘上的灰塵。', ['掃去灰塵', '修理', '調快'], 'with a long feather', '用羽毛碰時鐘：掃塵。']] },
        { n: '腳、身體和門', s: [
          ['She *tiptoed* past the Queen\'s door, because the baby was asleep.', '寶寶睡了，她踮起腳尖走過女王的門口。', ['踮着腳尖走', '大步跑', '踢'], 'the baby was asleep', '有人在睡，走過門口要很輕。toe 是腳趾。'],
          ['He *knelt* on one knee in front of the King.', '他在國王面前單膝跪下。', ['跪下', '跳舞', '躺下'], 'on one knee', '一個膝蓋着地：跪下。'],
          ['The guard *bolted* the gate and put the key in his pocket.', '守衛把大門閂好，再把鑰匙放進口袋。', ['閂上', '油漆', '打開'], 'put the key in his pocket', '對着大門，之後收起鑰匙：鎖好了。'],
          ['The boy *squeezed* through a small window.', '男孩從一扇小窗擠了進去。', ['擠過去', '看過去', '丟過去'], 'through a small window', '窗很小，人要過去：擠。'],
          ['The ladies *curtsied* to the Queen, one after another.', '女士們一個接一個向女王屈膝行禮。', ['屈膝行禮', '大叫', '揮手道別'], 'to the Queen', '在皇宮，對着女王做：行禮。'],
          ['She *lifted* the lid and found a live frog.', '她揭起蓋子，發現一隻活的青蛙。', ['揭起', '蓋上', '買下'], 'the lid and found', '對着蓋子，之後看見裏面：揭開。']] }] },
    tx: [
      { k: 'royal', t: '女王請你喝茶', from: 'THE LORD OF THE HOUSEHOLD', head: 'A Garden Party', on: 'Thursday 3 July, at four', dress: 'Hats. No swords.', b: `
S The Queen|V *requests*|O the pleasure of your company.=女王誠意邀請閣下光臨。

S We|V ask|N that every guest arrive by half past three.=我們希望每位來賓三點半前到達。
S It|V is|C vital|N that nobody feed the swans.=最重要的是，誰也不要餵天鵝。
S The Queen|V insists|N that no one wait in the rain.|S There|V are|O six hundred umbrellas.=女王堅持不可以有人在雨中等。我們有六百把雨傘。

- Be it rain or sun,|S tea|V will be served|M at four.=不論下雨還是天晴，四點都有茶。
- Come what may,|S the band|V will play|M until six.=不管發生什麼，樂隊都會演奏到六點。

V Should|S you|V be *unable* to come,|V please|V return|O this card.=如果你不能來，請把這張卡寄回。`,
        w: [['requests', 46, ['請求（客氣）', '拒絕', '忘記'], 'the pleasure of your company', '請柬的正式說法：請你來。'], ['unable', 15, ['不能', '願意', '很早'], 'return this card', 'un- 是「不」：不能來，就寄回卡片。']],
        q: [['最重要的規矩是什麼？', '不要餵天鵝', '不要拍照', '不要說話', 2], ['下雨的話怎樣？', '照樣有茶喝', '取消', '改去第二天', 4], ['不能來的人要做什麼？', '寄回卡片', '打電話給女王', '派別人來', 6]] },
      { k: 'talk', t: '新來的男僕', av: 'boss', pic: 'plate crown', vo: 'mg', b: `
A>- Name?=名字？
B>- Toby, sir.|S It|V is|C my first day.=Toby，先生。今天是我第一天。
A>V Walk|A to that door.|- No, no.|S You|V walk|N as if you were late for a bus.=走到那道門。不，不。你走路好像趕巴士一樣。
B>- I am, a little.=我的確有點趕。
A>S I|V must insist|N that you *breathe* quietly.=我必須要求你呼吸輕一點。
B>V Is|S there|O anything else?=還有別的嗎？
A>V Never speak|- first.|V Never turn|O your back.|V Hold|O the plate|N as though it were a baby.=不要先開口。不要背對客人。拿碟子要像抱嬰兒一樣。
B>S I|V have never held|O a baby.=我從來沒有抱過嬰兒。
A>- So be it.|V Hold|O it|N as though it were your *wages*.=那就算了。當它是你的人工那樣拿着。
B>- Ah.|S Now|V I understand,|- sir.=啊，這樣我明白了，先生。`,
        w: [['breathe', 51, ['呼吸', '唱歌', '吃飯'], 'quietly', '人人都在做，他連這個也要你輕一點。'], ['wages', 22, ['工資', '朋友', '鞋'], 'Now I understand', '要他小心拿着的東西，一說就明白：自己的工資。']],
        q: [['Toby 走路像什麼？', '趕巴士', '抱嬰兒', '跳舞', 2], ['他拿碟子要像拿着什麼？', '嬰兒', '足球', '書', 6], ['什麼令他終於明白？', '想像那是自己的工資', '多練一次', '看別人做', 8]] },
      { k: 'letter', t: '寫給下一位國王', from: 'The old King', sub: 'To be opened on your first morning', pic: 'crown letter', b: `
- Dear boy,=孩子：

M Today|S everyone|V will look|- at you|N as if you were made of gold.=今天，人人都會把你當成金造的那樣看。
S You|V are not.|S You|V have|O a cold|- and|O your shoes|V hurt.=你不是。你感冒了，鞋子又夾腳。

S They|V will suggest|N that you wear the big crown.|V Don't.|S It|V *weighs*|O more than a dog.=他們會建議你戴大皇冠。不要。它比一隻狗還重。
S They|V will insist|N that the speech be long.|S It|V is|C better|N that it be short and true.=他們會堅持演說要長。最好是短而真心。

M When people shout|- "Long live the King!",|V look|- at the smallest person in the crowd.=大家高呼「國王萬歲」的時候，望着人羣裏最小的那個人。
S That|V is|C your boss.=那就是你的老闆。

- Come what may,|V eat|O breakfast.=不管發生什麼，都要吃早餐。
V May|S your soup|V never be|C cold,|- and|V may|S you|V never think|N you are the sun.=願你的湯永遠不涼，也願你永遠不會以為自己是太陽。`,
        w: [['weighs', 21, ['有多重', '有多貴', '有多高'], 'more than a dog', '跟狗比：說的是重量，所以不要戴。']],
        q: [['老國王為什麼叫他不要戴大皇冠？', '太重了', '太舊了', '不見了', 3], ['演說最好怎樣？', '短而真心', '很長', '找人代說', 4], ['他說誰才是國王的老闆？', '人羣裏最小的人', '將軍', '太陽', 6]] },
      { k: 'news', t: '國王怕喝咖啡', head: 'The King Who Was Afraid of Coffee', pic: 'coffeek', b: `
S King Gustav III of Sweden|V is said to have hated|O coffee.=據說瑞典國王古斯塔夫三世很討厭咖啡。
S He|V believed|N that it killed people slowly.|- So,|S the story|V goes,|S he|V set up|O a test.=他相信咖啡會慢慢殺人。故事說，他於是做了一個測試。

S Two brothers|V were|A in prison,|V waiting to die.=有兩兄弟在牢裏等候處決。
S The King|V agreed|N to let them live,|- but|O on one *condition*.=國王答應饒他們一命，但有一個條件。
S One|V must drink|O three pots of coffee|M every day.|S The other|V must drink|O three pots of tea.=一個每天要喝三壺咖啡，另一個要喝三壺茶。
S Two doctors|V would watch|O them|- and|V wait.=兩位醫生會看着他們，等結果。

S The first to die|V was|C one of the doctors.|S Then|V went|S the other.=最先死的，是其中一位醫生。然後另一位也死了。
S The King himself|V was shot|A at a party|M in 1792.=國王自己在 1792 年的一個舞會上被槍擊。
S The tea drinker|V is said to have died|M at eighty-three.=據說喝茶那位活到八十三歲才死。
S The coffee drinker|V was|M still|C *alive*.=喝咖啡那位還活着。

V Is|S it|C true?|- Probably not.|S It|V seems to be|C just a good story, best told with a cup of coffee.=是真的嗎？多半不是。看來只是個好故事，最好一邊喝咖啡一邊說。`,
        w: [['condition', 5, ['條件', '病', '天氣'], 'let them live, but', '後面說了要他們每天做什麼：是條件。'], ['alive', 13, ['活着', '生氣', '口渴'], 'died at eighty-three|still', '別人都死了，只有他還……：活着。']],
        q: [['兩兄弟怎樣才可以不死？', '每天喝三壺', '離開瑞典', '做醫生', 4], ['最先死的是誰？', '其中一位醫生', '喝咖啡的人', '國王', 6], ['作者認為故事是真的嗎？', '多半不是', '一定是真', '他沒有說', 10]] },
      { k: 'feat', t: '過關：躲在女王沙發下的男孩', from: 'ROYAL ODDITIES', head: 'The Boy Under the Sofa', sub: 'He broke into the palace again and again. He only wanted to look.', by: 'Imogen Sayle', pic: 'boyjones', pull: 'He sat upon the throne as if he were the King.', b: `
M Just after midnight, in December 1840,|S a nurse|V heard|O a noise|A near the Queen's bedroom.=1840 年 12 月，剛過午夜，一個保姆聽到女王睡房附近有聲音。
S The servants|V pulled out|O a sofa.|A Under it|V lay|S a boy.=僕人拉開一張沙發，下面躺着一個男孩。

S His name|V was|C Edward Jones.|S He|V was|C the son of a poor *tailor*.=他叫 Edward Jones，是一個窮裁縫的兒子。
S The newspapers|V knew|O him|M already.|S They|V called|O him|C "the boy Jones".=報紙早已認識他，叫他「那個 Jones 小子」。
M Two years before,|S he|V had been caught|A in the same palace,|C black with *soot*.=兩年前他已在同一座皇宮被捉到，滿身煤灰。

S He|V had climbed|O the garden wall|- and|V *squeezed*|A in through a window.=他爬過花園的圍牆，從一扇窗擠了進去。
S He|V told|O the police|N that he had sat upon the throne, seen the Queen and heard the baby cry.=他告訴警察，他坐過寶座，見過女王，還聽到小公主哭。
S Why|V had|S he|V come?|S He|V wanted to know|N how they lived at the palace.=他為什麼來？他想知道皇宮裏的人怎樣生活。
S He|V was going to write|O a book.=他打算寫一本書。

S It|V is not as if|S he|V had stolen|O anything|M that night.=那晚他又不是偷了東西。
- Still,|S the judges|V insisted|N that he be locked up.|S He|V got|O three months of hard work.=但法官堅持要把他關起來，判他做三個月苦工。
M Two weeks after he came out,|S he|V was found|A in the palace|M again.|S He|V was eating.=他出獄兩個星期後，又在皇宮被人找到。他正在吃東西。

M In the end|S the police|V wanted|O him|A far away,|- and|S he|V was sent|A to sea.=最後警察想他走得遠遠的，他就被送上了船。
S The Queen|V wrote|- about him|A in her diary.=女王在日記裏寫過他。
- "Supposing he had come into the bedroom,"|S she|V wrote,|- "how *frightened* I should have been."=她寫道：「要是他走進了睡房，我會有多害怕。」`,
        w: [['tailor', 44, ['裁縫', '國王', '水手'], 'a poor', '-or 結尾，是做某種工作的人。窮，不是皇宮的人。'], ['soot', 104, ['煤灰', '牛奶', '香水'], 'black with', '沒有 a，又令他一身黑：是一種粉末。'], ['squeezed', 110, ['擠進去', '飛進去', '買'], 'through a window', '人要過一扇窗：擠進去。'], ['frightened', 10, ['害怕', '高興', '疲倦'], 'come into the bedroom', '陌生人走進睡房，女王會怕。']],
        q: [['他為什麼去皇宮？', '想知道他們怎樣生活', '想偷皇冠', '想找工作', 7], ['他出獄之後怎樣？', '兩星期後又進去了', '回家做裁縫', '寫了一本書', 11], ['警察最後怎樣處理他？', '把他送上船', '請他做守衛', '放了他', 12]] }
    ],
    wd: [
      { n: '皇家的人', w: ['majesty|S|陛下；威嚴|Good morning, Your Majesty.|早晨，陛下。', 'sovereign|S|君主|The sovereign signs the law.|君主簽署法律。', 'dynasty|S|王朝|The dynasty lasted 300 years.|那個王朝維持了三百年。', 'heir|S|繼承人|She is the heir to the throne.|她是王位繼承人。', 'baron|S|男爵|The baron owns the forest.|那片森林屬於男爵。', 'maid|S|女僕|The maid lit the fire.|女僕生了火。', 'footman|S|男僕|A footman opened the door.|一個男僕開了門。', 'intruder|S|闖入者|The dog found the intruder.|那隻狗找到闖入者。'] },
      { n: '住在哪裏', w: ['mansion|O|豪宅|They live in a mansion.|他們住在豪宅。', 'villa|O|別墅|We rented a villa by the sea.|我們租了一間海邊別墅。', 'suite|O|套房|The suite has two bathrooms.|套房有兩個浴室。', 'lounge|O|休息室|Wait in the lounge, please.|請在休息室等候。', 'chimney|O|煙囪|Smoke came from the chimney.|煙囪冒出煙來。', 'chandelier|O|大吊燈|The chandelier fell at midnight.|大吊燈在午夜掉了下來。', 'monument|O|紀念碑|Meet me at the monument.|在紀念碑等我。', 'banquet|O|宴會|The banquet had twelve dishes.|宴會有十二道菜。'] },
      { n: '貴重的東西', w: ['ruby|O|紅寶石|There is a ruby in her ring.|她的戒指上有一顆紅寶石。', 'ivory|O|象牙|It is illegal to sell ivory.|賣象牙是違法的。', 'amber|O|琥珀|There is a fly in the amber.|琥珀裏面有一隻蒼蠅。', 'granite|O|花崗岩|The steps are made of granite.|那些梯級是花崗岩造的。', 'champagne|O|香檳|They opened the champagne.|他們開了香檳。', 'cocktail|O|雞尾酒|She ordered a cocktail.|她點了一杯雞尾酒。', 'velvet|O|天鵝絨|The chair is red velvet.|那張椅是紅色天鵝絨的。', 'ballet|O|芭蕾舞|We saw a ballet last night.|我們昨晚看了一場芭蕾舞。'] },
      { n: '怎樣稱讚，怎樣守規矩', w: ['glorious|C|輝煌的|It was a glorious morning.|那是個燦爛的早晨。', 'prestigious|C|有名望的|She won a prestigious prize.|她贏了一個很有名望的獎。', 'renowned|C|有名的|He is a renowned cook.|他是有名的廚師。', 'faithful|C|忠心的|The dog was faithful to the end.|那隻狗忠心到底。', 'modest|C|謙虛的|He is modest about his work.|他對自己的工作很謙虛。', 'forbidden|C|禁止的|Smoking is forbidden here.|這裏禁止吸煙。', 'courtesy|O|禮貌|Thank them as a courtesy.|出於禮貌，謝謝他們。', 'protocol|O|禮節；規程|Protocol says the Queen sits first.|按照禮節，女王先坐。'] }
    ],
    gp: { t: '國王知道答案？', tip: ['少了一個 that，就會走錯路', 'knew、believed、heard、saw 後面可以是一樣東西，也可以是一整句話。中間的 that 常常省掉。讀到第二個動詞，就知道後面其實是一整句。'], s: [
      ['The King|knew|/the answer|!was wrong', '國王知道那個答案是錯的。', '國王知道答案？', 'was wrong 說的是答案。knew 後面是一整句，省了 that。'],
      ['The new|maid|soon heard|/the Queen|!had gone out', '新來的女僕很快就聽說女王出去了。', '女僕聽到女王的聲音？', 'had gone out 的主角是女王：heard 後面省了 that。'],
      ['The guard|at the gate|believed|/the boy|!was a cleaner', '門口的守衛以為那男孩是清潔工。', '守衛相信那男孩的話？', 'was a cleaner 說的是男孩：believed 後面是一整句。'],
      ['She|saw|/the King|!was not|hungry', '她看得出國王不餓。', '她看見國王？', 'was not hungry 說的是國王：saw 後面是一整句，意思是「看得出」。'],
      ['On Sunday|the Queen|forgot|/her crown|!was on the chair', '星期天，女王忘了皇冠在椅子上。', '女王忘了帶皇冠？', '在椅子上的是皇冠。她忘記的是這件事。'],
      ['In the end|the old|judge|understood|/the thief|!could not read', '最後，老法官明白那個小偷不識字。', '法官聽得懂小偷的話？', 'could not read 的主角是小偷：understood 後面是一整句。']] },
    vs: { t: '沙發下面', tip: ['心裏的話，口氣不同', '作者的聲音很平靜。人物心裏的話會有驚訝、有問句、有 must 和 would，好像你鑽進了他的腦裏。'], s: [
      ['The boy lay under the sofa and did not move.', '男孩躺在沙發下面，一動不動。', 0, '別人看得見的情景：作者在說。'],
      ['How soft the carpet was! He would tell his mother.', '這地毯真軟！他要告訴媽媽。', 2, '感嘆加上打算，沒有說出口：心裏的話。'],
      ['A nurse asked who was there.', '保姆問是誰在那裏。', 1, 'asked：她開口問了。'],
      ['Nobody. There was nobody here.', '沒有人。這裏沒有人。', 2, '他當然沒有回答：是心裏求她相信。'],
      ['Two men pulled the sofa away from the wall.', '兩個男人把沙發從牆邊拉開。', 0, '動作，看得見：作者在說。'],
      ['He said he had only come to look.', '他說他只是來看看。', 1, 'said：他終於開口了。']] },
    gr: { t: '守衛打噴嚏', tip: ['先問：它說的是誰？', '要放一節車卡，先問它回答什麼：說人的，就貼着那個人；說時間的，多數在頭或者尾。'], b: ['the|guard|sneezed', '守衛打了個噴嚏。'], s: [
      ['tall', 1, '那個高個子守衛打了個噴嚏。', '怎樣的守衛？', 'tall 說守衛的樣子，放在 guard 前面。'],
      ['at the palace gate', [3, 4], '皇宮門口那個高個子守衛打了個噴嚏。', '哪一個守衛？', '說的是哪一個守衛，貼在 guard 後面。'],
      ['loudly', [5, 4], '皇宮門口那個高個子守衛大聲地打了個噴嚏。', '怎樣打噴嚏？', '-ly 說動作怎樣，放在 sneezed 後面。'],
      ['who had not moved for six hours', [4, 3], '皇宮門口那個六小時沒有動過的高個子守衛，大聲地打了個噴嚏。', '他之前怎樣？', 'who 說的是人，放在守衛那一截後面。'],
      ['just as the Queen was passing', 7, '女王經過的時候，皇宮門口那個六小時沒有動過的高個子守衛，正好大聲地打了個噴嚏。', '什麼時候？', 'just as 說那一刻，放在動作後面。'],
      ['and lost his hat.', 8, '女王經過的時候，皇宮門口那個六小時沒有動過的高個子守衛，正好大聲地打了個噴嚏，連帽子也掉了。', '結果怎樣？', 'and 接着另一個動作，有句號：放在最後。']] }
  });
})(window.ENG_ROUTE);
/* 第 111、112 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.paths[n] = m.gp; R.voices[n] = m.vs; R.grows[n] = m.gr; };

  /* ═════ 第 111 站 燈塔 ═════ */
  S(111, {
    st: { n: '燈塔', can: '看得懂沒有主角的開頭：While climbing、If lost、Weather permitting', st: [115], art: 's111',
      more: ['While climbing：爬的人在逗號後面', 'If possible、When in doubt 省掉了 it is', '看單位，就知道量的是什麼'] },
    tr: { n: '看單位，知道量什麼', idea: '數字後面的單位會露底。metres 和 feet 量高度、深度、闊度；tons 量重量；miles per hour 量速度；litres 量水和油。先看單位，再猜前面那個字。',
      ex: ['The *depth* of the water here is ninety metres.', '水有九十 metres：說的是有多深。', 'of the water|ninety metres'],
      l: [
        { n: '多高、多深、多重', s: [
          ['The *depth* of the water here is ninety metres.', '這裏水深九十米。', ['深度', '溫度', '價錢'], 'of the water|ninety metres', '水用米來量：說有多深。'],
          ['The *width* of the door is only fifty centimetres. Breathe in.', '門只有五十厘米闊，吸一口氣吧。', ['闊度', '重量', '年齡'], 'fifty centimetres. Breathe in', '五十厘米，要吸氣才過到：說有多闊。'],
          ['The *load* is four tons. The old bridge can only carry three.', '貨物重四噸，那條舊橋只可以承受三噸。', ['貨物的重量', '長度', '顏色'], 'four tons', 'tons 是噸：量重量。'],
          ['The *altitude* is 3,000 metres, so the air is thin.', '海拔三千米，所以空氣稀薄。', ['海拔高度', '深度', '速度'], 'the air is thin', '三千米，空氣稀薄：在高處。'],
          ['The *circumference* of the tower is forty metres. Walk around it and see.', '塔的圓周是四十米，走一圈就知道。', ['圓周（一圈有多長）', '重量', '高度'], 'Walk around it', '走一圈：量的是一圈有多長。'],
          ['Its *capacity* is two hundred litres of oil.', '它可以裝二百公升油。', ['容量', '高度', '年齡'], 'litres of oil', '公升量的是水和油：裝得下多少。']] },
        { n: '多快、多久、多熱', s: [
          ['The wind reached a *velocity* of ninety miles per hour.', '風速達到每小時九十英里。', ['速度', '深度', '價錢'], 'miles per hour', '每小時多少英里：說有多快。'],
          ['The *interval* between flashes is seven seconds.', '每次閃光相隔七秒。', ['相隔的時間', '闊度', '重量'], 'between flashes|seven seconds', '兩次閃光中間，用秒來量：隔多久。'],
          ['The *temperature* of the lamp is 600 degrees. Do not touch it.', '那盞燈有六百度，不要碰。', ['溫度', '長度', '容量'], 'Do not touch it', '度數，又不可以碰：說有多熱。'],
          ['The *voyage* took eleven weeks, and there were no lemons left.', '那次航程用了十一個星期，檸檬都吃光了。', ['海上的旅程', '一分鐘', '體重'], 'eleven weeks|no lemons left', '用星期來量，食物也吃光了：很長的旅程。'],
          ['The bulb has a *voltage* of 240 volts.', '那個燈泡的電壓是二百四十伏特。', ['電壓', '氣味', '高度'], '240 volts', 'volts 是伏特：量電。'],
          ['The ship was going at twenty *knots*, faster than any boat in the bay.', '那艘船時速二十海里，比海灣裏任何船都快。', ['船速的單位', '繩結', '小時'], 'going at|faster than any boat', '前面是 going at，後面說快：船的速度。']] }] },
    tx: [
      { k: 'beaml', t: '燈塔員的一夜', from: 'GULL ROCK LIGHT', head: 'Keeper\'s Log', on: '9 January', heads: [['16:30', 3], ['21:10', 7], ['02:40', 10], ['07:55', 2]], b: `
- Lamp lit.|M While cleaning the glass,|S I|V counted|O nine ships.=點了燈。一邊擦玻璃，一邊數到九艘船。
M Once lit,|S she|V burns|M all night|M if fed every four hours.=燈一點着，每四小時加一次油，就會亮一整晚。

- Wind rising.|- Judging by the sound,|S it|V will be|M worse|M by midnight.=風越來越大。聽聲音，半夜會更厲害。
M Though tired,|S I|V will not sleep.=雖然累，我不會睡。

S A wave|V hit|O the window.|S The window|V is|A forty metres|A up.=一個浪打中窗戶。窗戶在四十米高。
S I|V sang|M *loudly*.|S It|V did not help,|- but|S I|V felt|C less alone.=我大聲唱歌。沒有用，但沒那麼孤單。

- All ships safe.|- All things considered,|- a good night.=所有船平安。整體來說，是個不錯的晚上。
S The boat|V will bring|O bread|M on Friday,|- weather *permitting*.=天氣許可的話，船會在星期五送麵包來。`,
        w: [['loudly', 29, ['大聲地', '輕輕地', '準時地'], 'hit the window|felt less alone', '風浪那麼吵，唱歌壯膽：要很大聲。'], ['permitting', 23, ['許可的話', '很冷的話', '付錢的話'], 'The boat will bring bread|weather', '船來不來，要看天氣准不准。']],
        q: [['燈要怎樣才可以亮一整晚？', '每四小時加油', '不停搖它', '關上窗', 1], ['浪打到多高？', '四十米', '四米', '九米', 4], ['麵包星期五一定會到嗎？', '要看天氣', '一定會', '不會來', 7]] },
      { k: 'talk', t: '一百九十九級樓梯', av: 'granny', pic: 'stairs light', vo: 'fm', b: `
A>- Two hundred steps?=二百級樓梯？
B>- One hundred and ninety-nine, madam.=一百九十九級，太太。
A>V Is|S there|O a lift?=有升降機嗎？
B>- There is a chair.|S It|V is|A halfway.=有張椅子，在半路。
A>- When tired, I stop.|S That|V is|C my rule.=累了，我就停。這是我的規矩。
B>- When tired,|S most people|V sit|A on step sixty.=累了，大多數人坐在第六十級。
A>- And|S the view?|V Is|S it|C *worth* it?=那風景呢？值得嗎？
B>- On a clear day,|S you|V can see|O France.=天氣好的話，可以看見法國。
A>- And today?=今天呢？
B>- Judging by that cloud,|S you|V will see|O the inside of that cloud.=看那朵雲，你會看見那朵雲的裏面。
A>- That said,|S I|V have paid.|V *Lead*|O the way.=話雖如此，我已經付了錢。帶路吧。`,
        w: [['worth', 29, ['值得', '很遠', '免費'], 'you can see France', '問爬上去划不划算，他就說看得見什麼。'], ['Lead', 8, ['帶路', '鉛', '離開'], 'the way', '後面是 the way，叫他走在前面。']],
        q: [['她累了會怎樣？', '停下來', '坐升降機', '回家', 4], ['今天看得見法國嗎？', '不，只見到雲', '看得很清楚', '晚上才看到', 9], ['她為什麼還是要上去？', '已經付了錢', '想坐那張椅子', '想看海鳥', 10]] },
      { k: 'notice', t: '上塔之前請看', from: 'Gull Rock Trust', head: 'Before You Climb', by: 'The Trust · Ring the bell for help', pic: 'stairs helmet', b: `
M If possible,|V come|M before noon.=可以的話，請在中午前來。
M Unless told otherwise,|V keep|O to the left|A on the stairs.=除非有人另外告訴你，否則上落樓梯靠左走。
M When going down,|V go|A backwards.|S It|V looks|C silly|- and|V works|C well.=下樓的時候，倒着走。看來很傻，但很有用。

M If lost,|V follow|O the *rope*.=如果迷路，就跟着繩子走。
M If stuck,|V ring|O the bell|M once.|M If frightened,|M twice.=如果卡住了，敲一下鐘；如果害怕，敲兩下。
M When in doubt,|V sit down.|S Someone|V will come.=有疑問就坐下，會有人來。

V Do not touch|O the lamp|M when lit.|M Even when *switched* off,|S it|V stays|C hot|M for an hour.=燈亮着的時候不要碰。就算關了，一小時內還是燙的。

- Dogs welcome,|M if carried.=歡迎狗隻，但要抱着。`,
        w: [['rope', 32, ['繩子', '老師', '地圖'], 'follow the|If lost', '迷路時跟着它走：一條長長的東西。'], ['switched', 15, ['關掉', '修好', '買'], 'Even when|stays hot', '跟 lit 相反：燈關了。']],
        q: [['下樓梯要怎樣走？', '倒着走', '跑', '蹲着', 2], ['害怕的時候怎樣做？', '敲兩下鐘', '敲一下鐘', '大叫', 4], ['狗可以上去嗎？', '要抱着', '不可以', '自己走', 7]] },
      { k: 'news', t: '燈塔走了二十三日', head: 'The Lighthouse That Took a Walk', pic: 'hatteras', b: `
M When built in 1870,|S the Cape Hatteras Lighthouse|V stood|A about 1,500 feet from the sea.=1870 年建成的時候，哈特拉斯角燈塔離海大約 1,500 呎。
S The sea|V came|C closer|M every year.|M By 1970|S only 120 feet of sand|V were left.=海一年比一年近。到了 1970 年，只剩下 120 呎沙灘。

M Given the danger,|S there|V were|O two choices:|V fight|O the sea,|- or|V move|O the tower.=因為有危險，只有兩個選擇：跟大海搏鬥，或者把塔搬走。
S The tower|V *weighed*|O 4,800 tons.|S It|V was made|- of brick.=那座塔重 4,800 噸，用磚造的。

M In June 1999,|S it|V was lifted|- off the ground|- and|V put|A on steel rails.=1999 年 6 月，它被抬離地面，放到鋼軌上。
S Machines|V *pushed*|O it|A forward,|M five feet at a time.=機器推它向前，每次五呎。
M While moving,|S it|V looked|C still.|S You|V had to watch|O a stone|A on the ground.=它走動的時候，看來沒有動。你要盯着地上的一塊石頭。

M Twenty-three days later|S it|V had walked|O 2,900 feet.=二十三日之後，它走了 2,900 呎。
S It|V is|M now|A 1,500 feet|- from the sea|M again.=現在它又離海 1,500 呎了。
M That said,|S the sea|V has not stopped.=話雖如此，大海並沒有停下來。`,
        w: [['weighed', 21, ['重', '高', '值'], '4,800 tons', 'tons 是噸：說有多重。'], ['pushed', 110, ['推', '拉倒', '油漆'], 'forward, five feet at a time', '機器碰着它，它就向前走：推。']],
        q: [['燈塔為什麼要搬？', '海越來越近', '太舊了', '太高了', 1], ['機器怎樣搬它？', '每次推五呎', '拆開再建', '用船運', 6], ['現在它離海多遠？', '1,500 呎', '120 呎', '2,900 呎', 9]] },
      { k: 'feat', t: '過關：一雙槳救了十八個人', from: 'THE SEA PAGES', head: 'The Woman on Lime Rock', sub: 'The job was her father\'s. The work was hers.', by: 'Delia Marchbank', pic: 'idalewis', pull: 'She was asked to rest. She was asked too late.', b: `
S Lime Rock|V is|C a small island|A near Newport, in America.=Lime Rock 是美國 Newport 附近的一個小島。
M In 1857|S a lighthouse keeper|V took|O his family|A to live there.=1857 年，一位燈塔員帶着家人搬到那裏。
M Four months later|S he|V fell|C ill|- and|V never walked well|M again.=四個月後他病倒了，從此走路不便。

- So|S his daughter Ida|V did|O the work.|S She|V was|C fifteen.=於是女兒 Ida 接手工作。她十五歲。
M Every evening|S she|V filled|O the lamp,|- and|M again at midnight.=她每天黃昏替燈加油，半夜再加一次。
M Every morning|S she|V *rowed*|O the younger children|A to school.=每天早上，她划船送弟妹上學。

M On 29 March 1869,|M with snow in the air,|S a small boat|V turned over.=1869 年 3 月 29 日，天下着雪，一艘小船翻了。
S Two soldiers|V *held on* to it.|S Ida's mother|V saw|O them.=兩個士兵緊緊抓住船。Ida 的媽媽看見了。
M Though ill with a cold,|S Ida|V ran|A to her boat|M without stopping for shoes.=Ida 雖然患了感冒，還是跑去小船，連鞋子也沒有穿。
- With her brother's help,|S she|V pulled|O both men|A out of the water.=有弟弟幫忙，她把兩個人從水裏拉上來。

M Soon|S everyone|V wanted to see|O her.|S The town|V gave|O her|O a new boat|- and|O a *parade*.=很快人人都想見她。小鎮送她一艘新船，還為她巡遊。
S She|V even met|O the President.=她甚至見到了總統。
S Some people|V asked|N if rowing was right for a lady.=有人問，划船適不適合淑女。
S One magazine|V answered|N that only a donkey would ask.=有一本雜誌回答，只有驢才會這樣問。

- Even so,|S the job|V did not become|C hers|M until 1879.=即使這樣，要到 1879 年，那份工作才正式屬於她。
S She|V kept|O the light|M for the rest of her life.=她一生都守着那盞燈。
S She|V is said to have saved|O eighteen people.|S She|V kept|O no list.=據說她救了十八個人。她沒有記下名單。
M When she died in 1911,|S the rock|V was later given|O a new name:|- hers.=她 1911 年去世；後來，那塊岩石改了新名字：她的名字。`,
        w: [['rowed', 110, ['划船', '教書', '煮飯'], 'her boat', '她有自己的船，住在小島上：划船送他們去。'], ['held on', 110, ['緊緊抓住', '打電話', '賣掉'], 'a small boat turned over', '船翻了，兩個人要怎樣才不沉：抓住船。'], ['parade', 11, ['巡遊', '麵包', '雨傘'], 'everyone wanted to see her|The town gave her', '全鎮為她慶祝：在街上巡遊。']],
        q: [['為什麼由 Ida 來做燈塔的工作？', '爸爸病倒了', '她考到牌照', '沒有人住那裏', 2], ['她去救人之前，沒有做什麼？', '穿鞋', '叫弟弟', '點燈', 8], ['雜誌說誰會問那個問題？', '只有驢', '總統', '她的媽媽', 13]] }
    ],
    wd: [
      { n: '岸邊的東西', w: ['beacon|O|燈標；信號燈|Follow the beacon home.|跟着燈標回家。', 'pole|O|杆；極地|The flag is on a pole.|旗掛在杆上。', 'hull|O|船身|There is a hole in the hull.|船身有個洞。', 'wreck|O|沉船；殘骸|Divers found the wreck.|潛水員找到那艘沉船。', 'debris|O|碎片；殘骸|The beach was covered in debris.|沙灘滿是碎片。', 'gulf|O|海灣；鴻溝|The ship crossed the gulf.|那艘船越過海灣。', 'coral|O|珊瑚|Do not touch the coral.|不要碰珊瑚。', 'depot|O|車廠；倉庫|The oil is kept in a depot.|油存放在倉庫。'] },
      { n: '形狀和方向', w: ['vertical|C|垂直的|The cliff is almost vertical.|那個懸崖幾乎是垂直的。', 'horizontal|C|水平的|Draw a horizontal line.|畫一條橫線。', 'circular|C|圓形的|The room is circular.|那個房間是圓形的。', 'spiral|O|螺旋|The stairs go up in a spiral.|樓梯螺旋向上。', 'triangle|O|三角形|The three lights make a triangle.|三盞燈組成一個三角形。', 'arch|O|拱門|Walk under the arch.|從拱門下走過。', 'rim|O|邊緣|The rim of the cup is broken.|杯子的邊緣破了。', 'shaft|O|豎井；長桿|The lift shaft is empty.|升降機槽是空的。'] },
      { n: '船和機器', w: ['aboard|A|在船上；上船|Welcome aboard!|歡迎上船！', 'maritime|C|海事的|We visited the maritime museum.|我們參觀了海事博物館。', 'naval|C|海軍的|He is a naval officer.|他是海軍軍官。', 'offshore|D|離岸|The wind farm is ten miles offshore.|風力發電場離岸十英里。', 'navigation|O|導航|The phone is used for navigation.|電話用來導航。', 'generator|O|發電機|The generator stopped at midnight.|發電機在半夜停了。', 'thermal|C|保暖的；熱的|Wear thermal socks.|穿上保暖襪。', 'relay|O|接力|They ran a relay race.|他們跑了接力賽。'] },
      { n: '一個人守着', w: ['isolation|O|隔離；與世隔絕|He lived in isolation.|他過着與世隔絕的生活。', 'lone|C|獨自的|A lone gull sat on the roof.|一隻海鷗獨自站在屋頂。', 'solely|D|只有；完全|The job is solely yours.|這份工作只屬於你。', 'distress|O|危難；痛苦|The ship is in distress.|那艘船遇險了。', 'gale|O|大風|A gale blew all night.|大風吹了一整晚。', 'fury|O|狂怒|The sea hit the rock with fury.|海浪狂怒地打在岩石上。', 'hail|O|冰雹|Hail broke two windows.|冰雹打破了兩扇窗。', 'fortunately|D|幸好|Fortunately, nobody was hurt.|幸好沒有人受傷。'] }
    ],
    gp: { t: '被救的人在哪裏？', tip: ['這個動作，誰做的？', 'The men rescued last night 不是他們去救人，而是「昨晚被救的那些人」。真正的動作還在後面。讀到第二個動詞，就要退回來。'], s: [
      ['The men|rescued|last night|/are|safe', '昨晚獲救的人都平安。', '那些人昨晚去救人？', 'are 才是真正的動作。rescued last night 只是說哪些人。'],
      ['The boat|washed ashore|/was|empty', '被沖上岸的那艘船是空的。', '那艘船自己上岸？', 'was 才是主要動作。washed ashore 說的是哪一艘船。'],
      ['The girl|sent|a letter|/was|my sister', '收到信的那個女孩是我妹妹。', '女孩寄出一封信？', 'was 才是主要動作：sent a letter 是「有人寄信給她」。'],
      ['The lamp|dropped|on the stairs|in May|/still works', '五月掉在樓梯上的那盞燈，仍然用得着。', '燈掉在樓梯上，完？', 'works 才是主要動作。dropped on the stairs 說的是哪一盞燈。'],
      ['The keeper|offered|a new house|/said|no', '有人要給那個燈塔員一間新屋，他拒絕了。', '燈塔員送出一間屋？', 'said 才是他做的事：offered a new house 是「別人給他」。'],
      ['The ship|warned|by the light|on the rock|/turned|away', '那艘船得到岩石上的燈光警告，就轉頭離開。', '那艘船警告別人？', 'by the light 露了底：船是被警告的。turned 才是它做的事。']] },
    vs: { t: '最後一班船', tip: ['看動詞，聽出誰在開口', 'shouted、told、promised 之後是說出口的話。could、must、surely 和問號，常常是心裏的話。其餘的，多數是作者在說。'], s: [
      ['The boat came round the rock at six.', '六點，船繞過岩石駛來。', 0, '時間和動作：作者在說。'],
      ['The captain shouted that it was the last one before spring.', '船長大聲說，這是春天前的最後一班。', 1, 'shouted：他大聲說出來。'],
      ['The last one? It could not be. It was only October.', '最後一班？不可能。現在才十月。', 2, '驚訝的問句，沒有說出口：心裏的話。'],
      ['Mara looked at her bag on the floor.', 'Mara 望着地上的行李袋。', 0, '看得見的動作：作者在說。'],
      ['Who would light the lamp if she went? Nobody would.', '她走了，誰來點燈？沒有人。', 2, '問自己，又自己回答：心裏的話。'],
      ['She told him to bring more books in the spring.', '她叫他春天多帶幾本書來。', 1, 'told him to：她開口說了，也即是說她不走。']] },
    gr: { t: '一盞燈亮了', tip: ['頭、中、尾，各有各的位置', '天氣、時間和 While 一截喜歡放在頭，說名詞的貼着名詞，目的和結果放在尾。看清楚大楷和句號。'], b: ['the|light|went|on', '燈亮了。'], s: [
      ['small', 1, '小燈亮了。', '怎樣的燈？', 'small 說燈的樣子，放在 light 前面。'],
      ['again', [5, 3], '小燈又亮了。', '第幾次？', 'again 說又一次，放在動作後面。'],
      ['at the top of the tower', [3, 5, 6], '塔頂那盞小燈又亮了。', '哪裏的燈？', '說哪一盞燈，貼在 light 後面。'],
      ['Just before midnight,', 0, '快到半夜的時候，塔頂那盞小燈又亮了。', '什麼時候？', '大楷和逗號：時間放在最前面。'],
      [', which everyone had thought was broken,', 5, '快到半夜的時候，塔頂那盞人人以為壞了的小燈又亮了。', '大家怎樣看那盞燈？', 'which 一串字補充那盞燈，接在 tower 後面。'],
      ['and the ship turned.', 9, '快到半夜的時候，塔頂那盞人人以為壞了的小燈又亮了，船就轉了頭。', '結果怎樣？', 'and 加上新主角，有句號：放在最後。']] }
  });

  /* ═════ 第 112 站 心理 ═════ */
  S(112, {
    st: { n: '心理', can: '看得懂否定的是哪一部分：not everyone、I don\'t think、can\'t be too careful', st: [116], art: 's112',
      more: ['Not everyone 是「不是人人」', 'I don\'t think 的 not 其實屬於後面', 'hardly、lately、shortly 會騙你'] },
    tr: { n: '像的字會騙你', idea: '有些字看來很面熟，其實是另一個字：lately 不是「遲」，desert 不是「甜品」。如果你認識的那個意思放進去說不通，就不要硬塞，用旁邊的字再猜一次。',
      ex: ['Have you seen any good films *lately*?', '不是「遲」。問你看過什麼電影，說的是最近。', 'Have you seen any good films'],
      l: [
        { n: '加了 -ly，意思走了', s: [
          ['Have you seen any good films *lately*? I saw one on Sunday.', '最近看過什麼好電影嗎？我星期天看了一齣。', ['最近', '很遲', '最後'], 'on Sunday', 'late 是遲，lately 是最近。'],
          ['The doctor will see you *shortly*. Please take a seat.', '醫生很快就會見你，請坐。', ['很快', '很矮', '簡短地'], 'Please take a seat', '叫你坐下等一會：很快就到。'],
          ['I was so tired that I could *hardly* open my eyes.', '我累得差不多睜不開眼。', ['幾乎不能', '很努力地', '很硬'], 'so tired', 'hard 是努力，hardly 是幾乎不。'],
          ['The shop is *nearly* empty. Only one cup is left.', '店裏差不多空了，只剩一隻杯。', ['差不多', '很近', '從來不'], 'Only one cup is left', 'near 是近，nearly 是差不多。'],
          ['She thinks very *highly* of you. She says you are the best.', '她對你評價很高，說你是最好的。', ['評價很高', '站得很高', '很少'], 'you are the best', 'high 是高，think highly of 是很欣賞。'],
          ['He was *deeply* sorry, and he cried for an hour.', '他非常抱歉，哭了一小時。', ['非常', '在深水裏', '一點點'], 'cried for an hour', '不是水深，是心情深。']] },
        { n: '差一兩個字母', s: [
          ['There is no water in the *desert*, only sand.', '沙漠沒有水，只有沙。', ['沙漠', '甜品', '部門'], 'only sand', 'desert 一個 s 是沙漠，dessert 兩個 s 是甜品。'],
          ['Please be *quiet*. The baby has just fallen asleep.', '請安靜，寶寶剛睡着。', ['安靜', '相當', '放棄'], 'fallen asleep', 'quiet 是安靜，quite 是相當。'],
          ['She is a *sensible* girl. She always takes an umbrella.', '她是個懂事的女孩，總會帶雨傘。', ['懂事的', '敏感的', '愛哭的'], 'always takes an umbrella', 'sensible 是懂事；sensitive 才是敏感。'],
          ['My trousers are too *loose*. They fall down when I run.', '我的褲子太鬆，一跑就掉下來。', ['鬆', '失去', '緊'], 'They fall down', 'loose 是鬆，lose 是失去。'],
          ['You need a *costume* for the party. I am going as a banana.', '派對要穿戲服，我會扮香蕉。', ['扮演穿的衣服', '風俗', '客人'], 'going as a banana', 'costume 是戲服，custom 是風俗，customer 是客人。'],
          ['It is good *advice*, but nobody ever follows it.', '那是好建議，但從來沒有人跟着做。', ['建議', '裝置', '廣告'], 'nobody ever follows it', '說了出來，可以跟着做：advice 是建議。']] }] },
    tx: [
      { k: 'illus', t: '你的眼睛會說謊', from: 'THE MIND MUSEUM', head: 'Do Not Trust Your Eyes', b: `
V Look|- at the two red lines.|S Which one|V is|C longer?=看看那兩條紅線，哪一條長一些？
S Not everyone|V gives|O the same answer,|- but|S most people|V say|O the lower one.=不是人人答案一樣，但大部分人說下面那條。
V Use|O a *ruler*.|S Neither line|V is|C longer.=用尺量一量。兩條都不比另一條長。

V Now look|- at the two orange circles.=再看看兩個橙色圓形。
S I|V don't think|N you will believe this.|S They|V are|C *equal*.=我想你不會相信：它們一樣大。

S How many triangles|V can|S you|V see|A here?=這裏你看見多少個三角形？
S There|V are|O none.|S Your brain|V made|O one|- for you.=一個也沒有。是你的腦替你造了一個。
S You|V can't be|C too careful|- with your own eyes.=對自己的眼睛，怎樣小心也不夠。`,
        w: [['ruler', 32, ['尺', '國王', '紅筆'], 'Use a|longer', '想知道哪條長，就要用它來量。'], ['equal', 5, ['一樣大', '圓的', '錯的'], 'believe this', '前面說兩個圓，跟你看到的不同：其實一樣大。']],
        q: [['兩條紅線，哪條長一些？', '一樣長', '上面那條', '下面那條', 2], ['那個三角形從哪裏來？', '自己的腦造出來', '有人畫上去', '印錯了', 6], ['最後一句是什麼意思？', '對眼睛多小心都不夠', '不用太小心', '要去看眼科', 7]] },
      { k: 'talk', t: '我的記性好得很', av: 'granny', pic: 'brain key', vo: 'mf', b: `
A>S I|V don't think|N my memory is bad.=我不覺得自己記性差。
B>- No?|S You|V said|O that|M ten minutes ago.=不差嗎？你十分鐘前說過了。
A>- Not in those words.=不是用那些字。
B>- In exactly those words.|V Where|S are|O your keys?=一字不差。你的鑰匙呢？
A>S They|V are not|A where I left them.=不在我放的地方。
B>S They|V are|A in your hand.=在你手裏。
A>- I see.|S I|V was *testing*|O you.=我知道。我在考你。
B>- And|O our anniversary?=那我們的結婚紀念日呢？
A>S Nobody|V *forgets*|O that.=沒有人會忘記那個。
B>- Not everyone remembers it, either.=也不是人人都記得。
A>S It|V isn't that|S I|V don't remember.|S It|V is just that|S I|V don't know.=不是我不記得，只是我不知道。
B>- It's today.=就是今天。`,
        w: [['testing', 23, ['考驗', '吃', '等'], 'in your hand', '鑰匙在手裏，他死撐說是在考她。'], ['forgets', 15, ['忘記', '買', '慶祝'], 'remembers it', '跟後面的 remembers 相反：忘記。']],
        q: [['他的鑰匙在哪裏？', '在自己手裏', '在門上', '不見了', 5], ['結婚紀念日是哪天？', '就是今天', '昨天', '下星期', 11], ['他真的是在考她嗎？', '不是，是死撐', '是', '看不出', 6]] },
      { k: 'mail', t: '你的腦部測試結果', from: 'Dr Lucille Amari', sub: 'Your results are not bad news', pic: 'brain graph', b: `
- Dear Mr Plum,=Plum 先生：

S I|V don't believe|N there is anything wrong with your brain.=我不認為你的腦有什麼問題。
S You|V are not|C slow.|S You|V are|C tired.=你不是遲鈍，你是累。

S You|V told|O me|N you could not *concentrate*.=你說你不能集中精神。
- But|S you|V answer|O 140 messages|M a day.|S Not one of us|V could think|M like that.=但你每天回覆 140 個訊息。我們沒有一個人可以這樣思考。
S You|V did not do|C badly|- because you are old,|- but because your phone rang six times during the test.=你成績差，不是因為年紀大，而是因為測試期間電話響了六次。

V Turn|O it|A off|M for two hours|M every evening.|S It|V is|C far from easy.=每天晚上關機兩小時。這絕不容易。
S You|V will feel|C *anxious*|M at first.|S Nearly everyone|V does.=起初你會覺得不安，差不多人人都會。
V Come back|M in a month.|- No tablets.|- No phone, either.=一個月後再來。不用吃藥，也不要帶電話。`,
        w: [['concentrate', 23, ['集中精神', '濃縮', '睡覺'], 'answer 140 messages a day', '整天回訊息，做不到的就是集中。'], ['anxious', 92, ['不安的', '自由的', '飢餓的'], 'far from easy|at first', '關了電話，起初不習慣：心裏不安。']],
        q: [['他的腦有問題嗎？', '沒有，只是累', '有，要吃藥', '醫生不肯定', 1], ['為什麼測試成績差？', '電話響了六次', '年紀大', '沒有睡', 5], ['下次來不要帶什麼？', '電話', '藥', '太太', 8]] },
      { k: 'news', t: '你有看見大猩猩嗎？', head: 'Did You See the Gorilla?', pic: 'gorillax', b: `
M In 1999|S two scientists in America|V made|O a short film.=1999 年，美國兩位科學家拍了一條短片。
A In it,|S six people|V pass|O balls|- to each other.=片裏有六個人互相傳球。
S Three|V wear|O white shirts,|- and|S three|V wear|O black.=三個穿白衣，三個穿黑衣。
V Count|O the passes|- by the white team,|S the scientists|V said.=科學家說：請數一數白隊傳了多少次球。

M Halfway through,|S a person in a *gorilla* suit|V walks|A into the middle.=到了中途，一個穿大猩猩服裝的人走到中間。
S It|V stops,|V beats|O its *chest*|- and|V leaves.=牠停下來，捶捶胸口，然後離開。
S It|V is|A there|M for nine seconds.=牠在畫面裏有九秒。

V Did|S you|V see|O a gorilla?|S About half of them|V said|O no.=你有看見大猩猩嗎？大約一半人說沒有。
S They|V were not|C blind.|S They|V were|C busy.=他們不是瞎了，只是忙着。
S We|V see|O nothing but the thing|N we are looking for.=我們只看見自己在找的東西。

S Not even doctors|V are|C safe.=連醫生也逃不過。
M In 2013|S a tiny gorilla|V was put|A into pictures of lungs.|S Most of the doctors|V *missed*|O it.=2013 年，有人把一隻小小的大猩猩放進肺部的掃描圖裏，大部分醫生都沒有看見。`,
        w: [['gorilla', 5, ['大猩猩', '警察', '白兔'], 'beats its chest', '會捶胸口的大動物。'], ['chest', 51, ['胸口', '箱子', '耳朵'], 'beats its', '大猩猩用手捶的身體部位。'], ['missed', 8, ['沒有看見', '想念', '趕不上'], 'Not even doctors are safe', '連醫生也逃不過：沒有看見。']],
        q: [['看片的人要做什麼？', '數白隊傳球', '找大猩猩', '數人頭', 3], ['有多少人說沒有看見大猩猩？', '大約一半', '全部', '沒有人', 7], ['為什麼他們看不見？', '只看着要找的東西', '片太短', '燈太暗', 9]] },
      { k: 'feat', t: '過關：會計數的馬', from: 'MINDS AND MACHINES', head: 'The Horse Who Could Count', sub: 'Everyone was watching the horse. The horse was watching everyone.', by: 'Conrad Aske', pic: 'hansx', pull: 'He could not count. He could do something harder.', b: `
M In 1904|S people in Berlin|V stood|A in a yard|N to watch a horse.=1904 年，柏林的人站在一個院子裏看一匹馬。
S His name|V was|C Hans.|S He|V could count.=牠叫 Hans，懂得計數。

- "What is three and two?"|S Mr von Osten|V asked.=von Osten 先生問：「三加二是多少？」
S Hans|V hit|O the ground|- with his foot|M five times.|M Then|S he|V stopped.=Hans 用腳踏地五下，然後停下來。
S He|V could tell|O the day of the week|- and|V *pick out*|O colours.=牠說得出星期幾，還能挑出不同的顏色。
S His owner|V had taught|O him|M for four years.|S He|V never asked for|O money.=主人教了牠四年，從來不收錢。

S Not everyone|V believed|O it.|S A group of experts|V came,|- and|S they|V found|O no *trick*.=不是人人都相信。一羣專家來過，找不到作弊的地方。
S A young man called Pfungst|V was not|C so sure.=有個叫 Pfungst 的年輕人卻不太肯定。

S He|V asked|O a question|N to which he did not know the answer himself.=他問了一條連自己也不知道答案的問題。
S Hans|V was|C wrong.=Hans 答錯了。
M When Hans could see the person who asked,|S he|V was|C right|M nine times out of ten.=Hans 看得見發問的人，十次有九次答對。
M When he could not,|S he|V was *hardly ever*|C right.=看不見的時候，牠幾乎從來沒有答對。

S People|V lean|A forward|M when they begin to count.=人開始數的時候，身體會向前傾。
M At the right number|S the head|V goes up,|- just a little.|S Nobody|V knows|N they are doing it.=數到對的數字，頭會輕輕抬起。沒有人知道自己這樣做。
S Hans|V did.=Hans 知道。

- So|S he|V was anything but|C stupid.=所以牠一點也不笨。
S He|V could not read|O numbers,|- but|S he|V could read|O us.=牠不懂得讀數字，但懂得讀我們。
S His owner|V never *accepted*|O this.|S He|V went on showing|O the horse|- to happy crowds.=主人始終不接受這個說法，繼續帶着馬去給快樂的人羣看。`,
        w: [['pick out', 7, ['挑出來', '油漆', '吃掉'], 'colours', '很多顏色裏面，指出對的那一種。'], ['trick', 15, ['作弊的手法', '糖果', '馬蹄'], 'Not everyone believed it|experts', '有人不信，請專家來查：查有沒有騙人。'], ['hardly ever', 112, ['幾乎從來沒有', '很努力地', '每次'], 'right nine times out of ten|could not', '跟十次對九次相反：差不多沒有對過。'], ['accepted', 15, ['接受', '聽見', '寫下'], 'went on showing the horse', '他照樣表演：不肯接受。']],
        q: [['Pfungst 怎樣考那匹馬？', '問自己也不知道的問題', '給牠吃糖', '蒙着馬的眼睛三日', 8], ['馬其實在看什麼？', '人的頭抬起來', '黑板上的數字', '主人的鞭子', 13], ['作者怎樣看那匹馬？', '一點也不笨', '是個騙子', '什麼都不懂', 15]] }
    ],
    wd: [
      { n: '腦在做什麼', w: ['cognitive|C|認知的|It is a cognitive test.|那是一個認知測試。', 'assumption|O|假設|Your assumption is wrong.|你的假設錯了。', 'perceived|C|大家認為的|The perceived danger is small.|大家認為危險不大。', 'judgment|O|判斷|Trust your own judgment.|相信自己的判斷。', 'logical|C|合邏輯的|There is a logical answer.|有一個合邏輯的答案。', 'reflex|O|反射動作|Blinking is a reflex.|眨眼是反射動作。', 'concentrate|V|集中精神|I cannot concentrate here.|我在這裏集中不了精神。', 'meditation|O|冥想|Meditation helps me sleep.|冥想幫助我入睡。'] },
      { n: '心裏的感覺', w: ['guilt|O|內疚|He felt guilt for years.|他內疚了很多年。', 'hatred|O|仇恨|There was no hatred in her voice.|她的聲音裏沒有仇恨。', 'rage|O|暴怒|He shouted in rage.|他暴怒大叫。', 'trauma|O|心理創傷|She never spoke about the trauma.|她從來不提那段創傷。', 'obsession|O|着迷；執着|Chess became an obsession.|下棋變成了一種執着。', 'frustration|O|挫敗感|He hit the table in frustration.|他沮喪得拍桌子。', 'optimistic|C|樂觀的|I am optimistic about it.|我對這件事很樂觀。', 'satisfying|C|令人滿足的|It was a satisfying meal.|那頓飯令人滿足。'] },
      { n: '你是哪種人', w: ['trait|O|特質|Patience is a useful trait.|耐性是有用的特質。', 'ego|O|自我；面子|He has a big ego.|他自視很高。', 'mindset|O|心態|You need a new mindset.|你需要換一種心態。', 'tendency|O|傾向|I have a tendency to be late.|我有遲到的傾向。', 'dependent|C|依賴的|He is dependent on his phone.|他很依賴電話。', 'sober|C|清醒的；沒喝醉的|The driver must be sober.|司機必須清醒。', 'gut|O|直覺；腸|My gut says no.|我的直覺說不。', 'therapist|S|治療師|My therapist never laughs.|我的治療師從來不笑。'] },
      { n: '研究裏的字', w: ['hypothesis|O|假說|Test the hypothesis first.|先驗證那個假說。', 'correlation|O|相關性|There is a correlation between sleep and marks.|睡眠和分數有關連。', 'median|C|中位數的|The median age is forty.|年齡中位數是四十。', 'statistical|C|統計的|It is only a statistical error.|那只是統計上的誤差。', 'magnitude|O|大小；規模|Nobody knew the magnitude of the problem.|沒有人知道問題有多大。', 'incentive|O|鼓勵；誘因|Free cake is a good incentive.|免費蛋糕是很好的誘因。', 'angle|O|角度|Look at it from another angle.|從另一個角度看。', 'variable|O|變數|Change one variable at a time.|每次只改一個變數。'] }
    ],
    gp: { t: '老人在做什麼？', tip: ['有些字可以做名詞，也可以做動詞', 'man、watch、water、park 看來是一樣東西，其實可以是動作。讀到最後找不到動作，就退回去：其中一個「名詞」其實是動詞。'], s: [
      ['The old|/man|!the boats', '老人家負責開那些船。', '老人、船？沒有動作？', 'man 是動詞：操作。The old 就是「老人家」。'],
      ['On Sundays|the young|/watch|!the children', '星期天，年輕人照看孩子。', '年輕的手錶？', 'watch 是動詞：照看。The young 是年輕人。'],
      ['The test|/questions|!our memory', '那個測試質疑我們的記憶。', '測試的問題、我們的記憶？', 'questions 是動詞：質疑。主角是 The test。'],
      ['In the dark|the brain|/pictures|!a face', '在黑暗中，腦會想像出一張臉。', '腦部的圖片、一張臉？', 'pictures 是動詞：在心裏畫出來。'],
      ['In this town|the rich|/house|!the poor', '在這個小鎮，有錢人給窮人地方住。', '有錢的房子？', 'house 是動詞：給地方住。The rich 是有錢人。'],
      ['Every night|at nine|the doctor|/phones|!me', '每晚九點，醫生都打電話給我。', '醫生的電話、我？', 'phones 是動詞：打電話。主角是 The doctor。']] },
    vs: { t: '測試室', tip: ['心裏的話會跟說出口的相反', '人物口裏說一件事，心裏想另一件。分得清哪句說出口、哪句沒有，就看得出他在說謊。'], s: [
      ['There was one chair in the room, and a red light.', '房間裏有一張椅子和一盞紅燈。', 0, '說房間的樣子：作者在說。'],
      ['The woman asked him if he was nervous.', '那個女人問他緊不緊張。', 1, 'asked：她開口問。'],
      ['He told her that he was not.', '他告訴她，他不緊張。', 1, 'told：他說出了口。'],
      ['Nervous? His hands were wet. Could she see them?', '緊張？他雙手都濕了。她看不看得見？', 2, '跟說出口的相反，又問自己：心裏的話。'],
      ['She wrote one word on her paper.', '她在紙上寫了一個字。', 0, '動作：作者在說。'],
      ['Was it his name? It was too short to be his name.', '是他的名字嗎？太短了，不會是他的名字。', 2, '他在猜，沒有問出口：心裏的話。']] },
    gr: { t: '沒有人留意', tip: ['加上去，不要拆散一對', '動作和它對着的東西是一對，不要在中間亂塞。先找出一對一對，再看空位。'], b: ['a|man|walked|in', '一個男人走了進來。'], s: [
      ['in a gorilla suit', [2, 4], '一個穿大猩猩服裝的男人走了進來。', '怎樣的男人？', '說他穿什麼，貼在 man 後面。'],
      ['While we were counting,', 0, '我們在數的時候，一個穿大猩猩服裝的男人走了進來。', '那時我們在做什麼？', '大楷和逗號：放在最前面做背景。'],
      ['slowly', [4, 5, 6], '我們在數的時候，一個穿大猩猩服裝的男人慢慢走了進來。', '怎樣走？', 'slowly 說怎樣走，放在 walked 前面。'],
      ['tall', 2, '我們在數的時候，一個穿大猩猩服裝的高個子男人慢慢走了進來。', '還有什麼樣子？', 'tall 說男人的樣子，放在 a 和 man 中間。'],
      ['and waved at us', 8, '我們在數的時候，一個穿大猩猩服裝的高個子男人慢慢走了進來，向我們揮手。', '他進來之後做什麼？', 'and 加另一個動作，接在 in 後面。'],
      [', then sat down beside my mother.', 9, '我們在數的時候，一個穿大猩猩服裝的高個子男人慢慢走了進來，向我們揮手，還在我媽媽旁邊坐下。', '最後呢？', 'then 說之後的事，又有句號：放在最後。']] }
  });
})(window.ENG_ROUTE);
/* 第 113、114 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.paths[n] = m.gp; R.voices[n] = m.vs; R.grows[n] = m.gr; };

  /* ═════ 第 113 站 語言 ═════ */
  S(113, {
    st: { n: '語言', can: '看得出 a、the 和不放小字的分別：go to prison 還是 go to the prison', st: [117], art: 's113',
      more: ['go to school 是上學，go to the school 是去那個地方', 'the deaf、the old 說的是一類人', 'a Mr Lee 是一位你不認識的李先生'] },
    tr: { n: 'the 加形容詞，是一類人', idea: '看見 the 後面只有一個形容詞，沒有名詞，不是漏了字：它說的是「所有這樣的人」。the sick 是病人，the rich 是有錢人。先猜那個形容詞，再加「的人」。',
      ex: ['The hospital looks after *the injured*.', 'the 後面沒有名詞，又在醫院：受傷的人。', 'The hospital looks after'],
      l: [
        { n: '是哪一類人', s: [
          ['The hospital looks after *the injured*. Most of them fell on the ice.', '醫院照顧傷者，大部分人是在冰上滑倒的。', ['受傷的人', '醫生', '司機'], 'fell on the ice', '在冰上跌倒，要去醫院：傷者。'],
          ['These seats are for *the elderly*. My grandmother loves them.', '這些座位是給老人家的，我祖母很喜歡。', ['老人家', '小孩', '職員'], 'My grandmother', '祖母坐得到：老人家。'],
          ['The city must build homes for *the homeless*.', '城市必須為無家可歸的人建房子。', ['沒有家的人', '有錢人', '建築師'], 'build homes for', '-less 是沒有：沒有家的人，才要建給他們。'],
          ['Only *the wealthy* can buy a house on this street.', '只有富有的人買得起這條街的房子。', ['有錢人', '年輕人', '鄰居'], 'Only|can buy a house', '只有這類人買得起：有錢人。'],
          ['The office finds jobs for *the unemployed*.', '那個辦事處替失業的人找工作。', ['沒有工作的人', '老闆', '學生'], 'finds jobs for', 'un- 是沒有：沒有工作的人，才要替他找。'],
          ['*The accused* stood up and said, "I did not do it."', '被告站起來說：「不是我做的。」', ['被控告的人', '法官', '記者'], '"I did not do it."', '站起來否認的人：被告。']] },
        { n: '不是人，是一類事', s: [
          ['Sailors fear *the unknown* more than the storm.', '比起風暴，水手更怕未知的事。', ['不知道的事', '名人', '地圖'], 'fear', 'un- 加 known：沒有人知道的事，才可怕。'],
          ['She did *the impossible*: she made my father dance.', '她做到了不可能的事：令我爸爸跳舞。', ['不可能的事', '家務', '功課'], 'made my father dance', '人人以為做不到，她做到了。'],
          ['You are only saying *the obvious*. Of course water is wet.', '你說的是廢話，水當然是濕的。', ['明擺着的事', '祕密', '謊話'], 'Of course water is wet', '人人都知道的事，不用說。'],
          ['Hope for the best, but prepare for *the worst*.', '抱最好的希望，做最壞的打算。', ['最壞的情況', '最好的情況', '第一名'], 'Hope for the best, but', '跟 the best 相反：最壞的情況。'],
          ['He looked for a doctor in the village, but *in vain*. There was none.', '他在村裏找醫生，但白費工夫，一個也沒有。', ['白費工夫', '很順利', '在車上'], 'There was none', '一個都找不到：白找了。'],
          ['*The former* is a word; the latter is only a noise.', '前者是一個字，後者只是一種聲音。', ['前面說的那個', '農夫', '最後的那個'], 'the latter', '跟 the latter（後者）一對：前者。']] }] },
    tx: [
      { k: 'miswd', t: '尋字啟事', from: 'THE HOUSE OF OLD WORDS', head: 'MISSING', word: 'overmorrow', tear: 'overmorrow', b: `
- Have you seen this word?=你有見過這個字嗎？
S It|V was last seen|A in some very old books.=它最後一次出現，是在一些很舊的書裏。

S It|V means|O the day after tomorrow.=它的意思是後天。
S It|V is|C quiet and useful.|S It|V is good|- with children and the old.=它安靜又有用，跟小孩和老人家都合得來。

S Most languages|V *still*|V have|O a word like this.|- English|V lost|O it.=很多語言現在還有這樣的字，英文卻把它弄丟了。
- Now|S we|V must say|O four words|- in place of one.=現在我們要用四個字來代替一個。

M If found,|V please use|O it.|V Take|O a piece of paper|- and|V *try*|O it|- on a friend|M today, tomorrow or overmorrow.=如果找到它，請使用。撕一張紙，今天、明天或者後天，跟朋友試用一下。`,
        w: [['still', 23, ['仍然', '安靜', '從不'], 'English lost it', '英文沒有了，別人卻還有：仍然。'], ['try', 8, ['試用', '審判', '哭'], 'Take a piece of paper|on a friend', '拿一張紙，對着朋友用一用：試。']],
        q: [['overmorrow 是什麼意思？', '後天', '明天晚上', '前天', 2], ['為什麼要用四個字？', '英文沒有了那個字', '寫得好看', '怕人聽不懂', 5], ['找到的人要做什麼？', '用它', '交給警察', '把它藏好', 6]] },
      { k: 'talk', t: '一位李先生打來', av: 'f1', pic: 'phone man', vo: 'fm', b: `
A>- A Mr Lee called.=有一位李先生打過電話來。
B>- The Mr Lee?|- The one who owns the building?=那位李先生？這座大廈的業主？
A>- No,|- just a Mr Lee.|S He|V wants to sell|O you|O a *parrot*.=不是，只是一位李先生。他想賣一隻鸚鵡給你。
B>S I|V don't need|O a parrot.=我不需要鸚鵡。
A>- Not a parrot.|- The parrot.|S It|V speaks|O four languages.=不是隨便一隻，是那一隻。牠會說四種語言。
B>- Which four?=哪四種？
A>- Dutch, Arabic, Korean|- and some English.|- Mostly *rude* English.=荷蘭語、阿拉伯語、韓語，還有一點英語，多數是髒話。
B>V Is|S that|O the parrot from the bank?=是銀行那隻鸚鵡嗎？
A>- The very one.=正是那一隻。
B>V Tell|O a Mr Lee|N that the Mr Chan is out.=告訴那位什麼李先生，說這位陳先生出去了。`,
        w: [['parrot', 5, ['鸚鵡', '字典', '電話'], 'speaks four languages', '會學人說話，又可以買賣的動物。'], ['rude', 29, ['粗魯的', '有禮的', '很慢的'], 'from the bank', '牠說的話令牠「出了名」：不是好話。']],
        q: [['打電話來的是誰？', '一個不認識的李先生', '大廈業主', '銀行經理', 2], ['那隻鸚鵡有什麼特別？', '會說四種語言', '是綠色的', '很便宜', 4], ['最後那句是什麼意思？', '他不想接電話', '陳先生真的出去了', '他想買', 9]] },
      { k: 'mail', t: '我沒有坐過牢', from: 'Walter Pym', sub: 'About my job form. Please read this first.', pic: 'pen cuffs', b: `
- Dear Ms Rahman,=Rahman 女士：

S I|V made|O a small mistake|A on my job form.=我在求職表上犯了一個小錯。
S I|V wrote|N that I went to prison for eleven years.=我寫了我坐牢十一年。
S I|V *meant*|O the prison.|S I|V was|C the cook.=我的意思是去那間監獄。我是那裏的廚師。

S I also|V wrote|N that I left school at forty-two.=我還寫了我四十二歲離開學校。
- Again,|O the school.|S I|V cooked|A there, too.=同樣，是那間學校。我也在那裏煮飯。

S The *article*|V is|C a very small word,|- my wife says,|- but|S it|V sits|A at the front|- and|V drives.=我太太說，冠詞是很小的字，但它坐在最前面，負責開車。

V Could|S you|V put|O "the"|A in both places?=可以請你在兩個地方都加上 the 嗎？
S My last boss|V will tell|O you|N I am an honest man.|S He|V is|M still|A in prison.=我上一個老闆會告訴你，我是個老實人。他還在坐牢。

- Yours,|- Walter Pym=Walter Pym 敬上
- P.S.|O The prison!|S He|V runs|O it.=又及：是那間監獄！他是監獄長。`,
        w: [['meant', 8, ['意思是', '忘記了', '買了'], 'I made a small mistake|the prison', '寫錯了，再說真正想說的。mean 的過去式。'], ['article', 8, ['冠詞（a、the）', '文章', '物件'], 'a very small word', '他說的是一個很小的字，就是 the。']],
        q: [['他在監獄做什麼？', '煮飯', '坐牢', '看守', 3], ['他想對方怎樣做？', '在兩處加上 the', '打電話給他', '把表格撕掉', 7], ['他上一個老闆在監獄做什麼？', '管理監獄', '坐牢', '煮飯', 10]] },
      { k: 'news', t: '跌到書後面的字', head: 'The Word That Fell Behind the Books', pic: 'bondmaid', b: `
S The Oxford English Dictionary|V was to hold|O every word in English.=《牛津英語詞典》本來要收齊英文所有的字。
S It|V took|O seventy years.=它用了七十年才完成。
S Hundreds of people|V sent in|O words|- on small pieces of paper.=好幾百人把字寫在小紙片上寄來。
S The editor, James Murray,|V worked|A in an iron *hut* in his garden.|S His children|V helped to put|O the papers|A in order.=主編 James Murray 在花園裏的一間鐵皮屋工作，他的孩子幫忙把紙片排好。

M In 1901|S someone|V *noticed*|O a hole.=1901 年，有人發現了一個缺口。
S The word "bondmaid"|V was not|A there.|S It|V is|C an old word for a girl who is not free.=bondmaid 這個字不在裏面。那是一個舊字，指沒有自由的女孩。
S Its papers|V had been lost.|S They|V are said to have fallen|A behind some books.=它的紙片不見了。據說是跌到幾本書後面。
S Nobody|V knows|C for sure.=沒有人能肯定。

S It|V is believed to be|O the only word|N they ever lost.=大家相信，那是他們唯一弄丟的字。
S It|V had to wait|- for the next *volume*,|M in 1933.=它要等到 1933 年的下一卷才補上。`,
        w: [['hut', 5, ['小屋', '帽子', '車'], 'worked in an iron|in his garden', '放在花園裏，人可以在裏面工作：小屋。'], ['noticed', 23, ['發現', '補好', '掉進'], 'was not there', '少了一個字，有人看出來了。'], ['volume', 8, ['（書的）一卷', '音量', '假期'], 'the next', '詞典太厚，分開一本一本：卷。']],
        q: [['大家怎樣寄字來？', '寫在小紙片上', '打電話', '寫成一本書', 2], ['那個字為什麼不見了？', '據說跌到書後面', '被人偷走', '沒有人懂', 6], ['它什麼時候才補上？', '1933 年', '1901 年', '七十年後', 9]] },
      { k: 'feat', t: '過關：孩子自己造的語言', from: 'HOW WE SPEAK', head: 'The Language the Children Made', sub: 'The teachers thought it was a game. It was a language.', by: 'Paloma Reyes', pic: 'nicasign', pull: 'Nobody had taught it to them.', b: `
M Before the 1970s,|S the deaf in Nicaragua|V lived|C alone,|- one in this village, one in that.=1970 年代以前，尼加拉瓜的聾人各自生活，這條村一個，那條村一個。
S Each family|V made up|O a few hand signs:|- eat, sleep, come.=每家人自己造幾個手勢：吃、睡、過來。
S There|V was|O no sign language.=當時沒有手語。

M In 1977|S a school for the deaf|V opened|A in the *capital*.|S Fifty children|V came.|M By 1983|S there|V were|O four hundred.=1977 年，首都開了一間聾人學校，來了五十個孩子。到了 1983 年，有四百個。
S The teachers|V wanted|O the children|V to read lips|- and|V learn|O Spanish.|S It|V did not work.=老師想孩子讀唇語、學西班牙文，但沒有成功。

- But|A in the *playground* and on the bus,|S something|V was happening.=但在操場和巴士上，有件事正在發生。
S Hands|V were moving|C fast.|S The children|V put|O their family signs|A together|- and|V made|O new ones.=手動得很快。孩子們把各自家裏的手勢合起來，又造出新的。
S The teachers|V thought|N they were only playing.|S They|V could not understand|O a word.=老師以為他們只是在玩。他們一個字也看不懂。

M In 1986|S the country|V asked|O an *expert*|N to come from America.|S Her name|V was|C Judy Kegl.=1986 年，國家請了一位美國專家來。她叫 Judy Kegl。
S She|V watched|O the older children|M first.|S Their signs|V were|C simple.=她先看年紀大的孩子。他們的手勢很簡單。
M Then|S she|V watched|O the little ones.|S Theirs|V were|C faster, with rules of their own.=然後她看年紀小的。他們的更快，還有自己的規則。
S The young|V had taken|O a few signs|- and|V turned|O them|A into a grammar.=年紀小的拿了幾個手勢，把它們變成了一套文法。

S No one|V had taught|O it|- to them.|S No book|V had|O it.=沒有人教過他們，也沒有一本書寫過。
S For the first time,|S people|V could watch|O a language|V being born.=有史以來第一次，人可以看着一種語言誕生。`,
        w: [['capital', 8, ['首都', '大楷', '資金'], 'a school for the deaf opened', '跟村相對，是開學校的大城市：首都。'], ['playground', 24, ['操場', '教室', '戲院'], 'only playing', 'play 加 ground：玩的地方。'], ['expert', 32, ['專家', '遊客', '學生'], 'could not understand a word', '老師看不懂，就請懂的人來。']],
        q: [['老師起初想孩子學什麼？', '讀唇語和西班牙文', '美國手語', '畫畫', 4], ['新語言在哪裏出現？', '操場和巴士', '課室', '家裏', 5], ['誰把手勢變成文法？', '年紀小的孩子', '老師', '美國專家', 11]] }
    ],
    wd: [
      { n: '說哪一種話', w: ['Italian|C|意大利的；意大利語|She sings in Italian.|她用意大利語唱歌。', 'Dutch|C|荷蘭的；荷蘭語|My boss is Dutch.|我的老闆是荷蘭人。', 'Portuguese|C|葡萄牙的；葡萄牙語|They speak Portuguese in Brazil.|巴西人說葡萄牙語。', 'Turkish|C|土耳其的；土耳其語|I love Turkish coffee.|我很喜歡土耳其咖啡。', 'Korean|C|韓國的；韓語|He is learning Korean.|他在學韓語。', 'Indian|C|印度的|We had Indian food.|我們吃了印度菜。', 'African|C|非洲的|This is an African drum.|這是一個非洲鼓。', 'Arabic|O|阿拉伯語|Arabic is written from right to left.|阿拉伯文由右寫到左。'] },
      { n: '口說的話', w: ['verbal|C|口頭的；言語的|It was only a verbal promise.|那只是口頭承諾。', 'oral|C|口的；口試的|The oral test is on Friday.|口試在星期五。', 'vocal|C|聲音的；直言的|She is vocal about her rights.|她為自己的權利大聲說話。', 'syllable|O|音節|The word has three syllables.|這個字有三個音節。', 'gesture|O|手勢|He made a small gesture.|他做了一個小手勢。', 'informal|C|非正式的|The letter is too informal.|那封信太隨便了。', 'explicit|C|說得清楚的|Her answer was explicit.|她的回答很明確。', 'passive|C|被動的|He is passive in class.|他上課很被動。'] },
      { n: '書和字', w: ['alphabet|O|字母表|The alphabet has 26 letters.|字母表有 26 個字母。', 'noun|O|名詞|"Dog" is a noun.|dog 是名詞。', 'grammar|O|文法|The children made their own grammar.|孩子造了自己的文法。', 'manuscript|O|手稿|The manuscript was lost in a fire.|手稿在火災中失去了。', 'publication|O|出版；刊物|The book is ready for publication.|那本書可以出版了。', 'index|O|索引；指數|Look it up in the index.|在索引裏找一找。', 'extract|O|節錄；抽取物|Read this short extract.|讀讀這段節錄。', 'literacy|O|識字能力|Literacy changed the village.|識字改變了那條村。'] },
      { n: '怎樣找到意思', w: ['decipher|V|解讀；看懂|Can you decipher his handwriting?|你看得懂他的字嗎？', 'derived|C|源自…的|The word is derived from Latin.|這個字源自拉丁文。', 'compiled|V|彙編|She compiled a list of old words.|她彙編了一張舊字清單。', 'corresponding|C|相應的|Find the corresponding picture.|找出相應的圖。', 'conjunction|O|連接詞|"But" is a conjunction.|but 是連接詞。', 'equation|O|方程式；等式|Write the equation on the board.|把方程式寫在黑板上。', 'gist|O|大意|Just tell me the gist.|告訴我大意就好。', 'misread|V|讀錯|I misread the sign.|我讀錯了那個牌。'] }
    ],
    gp: { t: '音樂老師太大聲？', tip: ['兩個名詞貼在一起，不一定是一對', 'music teachers 是音樂老師，但 The music teachers play is too loud 就不是。第二個名詞後面有動詞，它就是新的主角，中間省了 that。'], s: [
      ['The music|/teachers|play|!is too loud', '老師播的那些音樂太吵了。', '音樂老師太吵？', '吵的是音樂。teachers play 是「老師播的」，中間省了 that。'],
      ['In this church|the glass|/windows|are made of|!is very old', '這間教堂造窗的玻璃很古老。', '玻璃窗？', '古老的是玻璃。windows are made of 說的是哪種玻璃。'],
      ['The English|/children|speak|!changes|every year', '孩子說的英語每年都在變。', '英國孩子？', '在變的是英語。children speak 是「孩子說的」。'],
      ['All|the gold|/rings|are made of|!came|from the sea', '造戒指的金，全部來自大海。', '金戒指？', '來自大海的是金。rings are made of 說的是哪些金。'],
      ['The paper|/birds|build nests with|!was my homework', '雀鳥用來築巢的紙，是我的功課。', '紙做的雀鳥？', '是功課的是紙。birds build nests with 說的是哪些紙。'],
      ['In my office|the night|/workers|hate most|!is Sunday', '在我公司，員工最討厭的那一晚是星期天。', '夜班員工？', 'is Sunday 說的是那一晚。workers hate most 是「員工最討厭的」。']] },
    vs: { t: '新來的女孩', tip: ['說出口的話，不一定有聲音', '用手語說的、寫在紙上的，也是「說出口」。看看別人收不收得到。只有自己知道的，才是心裏的話。'], s: [
      ['The new girl stood at the school gate with her bag.', '新來的女孩拿着書包站在校門口。', 0, '看得見的情景：作者在說。'],
      ['So many hands! What were they all saying?', '這麼多雙手！他們都在說什麼？', 2, '感嘆和問句，是女孩心裏的驚訝。'],
      ['A boy asked her name with two quick signs.', '一個男孩用兩個快快的手勢問她的名字。', 1, 'asked：用手語問，也是說出口。'],
      ['Her name? At home she was only "you".', '她的名字？在家裏，她只是「你」。', 2, '她想起家裏，沒有告訴別人：心裏的話。'],
      ['She told him that she did not have one.', '她告訴他，她沒有名字。', 1, 'told him：她回答了。'],
      ['By lunch the children had given her three.', '到了午飯時間，孩子們已經給了她三個。', 0, '事情的結果：作者在說。']] },
    gr: { t: '巴士上的新字', tip: ['補充名詞的，貼着名詞', 'who 和 that 帶着的一大串，說的是前面那個名詞。先找出它說的是人還是物，再放。'], b: ['the|girl|invented|a|word', '女孩發明了一個字。'], s: [
      ['deaf', 1, '那個聾的女孩發明了一個字。', '怎樣的女孩？', 'deaf 說的是女孩，放在 girl 前面。'],
      ['new', [5, 1, 2], '那個聾的女孩發明了一個新字。', '怎樣的字？', 'new 說的是字，放在 a 和 word 中間。'],
      ['that all her friends still use', 7, '那個聾的女孩發明了一個朋友到現在還在用的新字。', '哪一個字？', 'that 一串說的是字，接在 word 後面。'],
      ['On the bus home,', 0, '在回家的巴士上，那個聾的女孩發明了一個朋友到現在還在用的新字。', '在哪裏？', '大楷和逗號：放在最前面。'],
      [', who had only just come to the school,', 4, '在回家的巴士上，那個剛剛來到學校的聾女孩，發明了一個朋友到現在還在用的新字。', '她是誰？', 'who 說的是人，貼在 girl 後面。'],
      [', and then fell asleep.', 10, '在回家的巴士上，那個剛剛來到學校的聾女孩，發明了一個朋友到現在還在用的新字，然後睡着了。', '之後怎樣？', '另一個動作，有句號：放在最後。']] }
  });

  /* ═════ 第 114 站 小說 ═════ */
  S(114, {
    st: { n: '小說', can: '讀得懂原著小說：分得出作者的話和人物心裏的話', st: [118], art: 's114',
      more: ['She would buy a hat. 是她腦裏的話', 'found it hard to：it 替後面佔位', '讀一段一字不改的原著（1897 年）'] },
    tr: { n: '引號旁邊的小動作', idea: '小說很少寫「他很生氣」，會寫他做了一個小動作。不認識那個動作，就看引號裏的話：說的是什麼心情，動作多數是同一種心情。',
      ex: ['"Not again!" She *scowled* at the clock.', '「又來了！」說的是不耐煩，所以是皺着眉瞪那個鐘。', '"Not again!"'],
      l: [
        { n: '臉上的動作', s: [
          ['"Not again!" She *scowled* at the clock.', '「又來了！」她皺着眉瞪着時鐘。', ['皺着眉瞪', '溫柔地笑', '輕輕地吻'], '"Not again!"', '話裏不耐煩，臉也是。'],
          ['"You did it!" He *beamed* at his son.', '「你做到了！」他對着兒子笑得合不攏嘴。', ['笑得很燦爛', '罵', '躲開'], '"You did it!"', '話是高興的：臉像發光一樣。'],
          ['"Is that... my hair?" She *winced* at the mirror.', '「那是……我的頭髮？」她對着鏡子，臉縮了一縮。', ['難受得縮了一縮', '鼓掌', '睡着'], '"Is that... my hair?"', '看到難看的東西：臉會一縮。'],
          ['"Who ate my cake?" The boy *blushed* and looked at his shoes.', '「誰吃了我的蛋糕？」男孩臉紅了，望着自己的鞋。', ['臉紅', '大笑', '跑步'], 'looked at his shoes', '不敢抬頭：不好意思，臉紅了。'],
          ['"I have a plan," she said, and she *winked* at me.', '「我有個計劃。」她說着，向我單了單眼。', ['眨一隻眼', '打呵欠', '轉身'], '"I have a plan,"', '有祕密想跟你分享：單眼。'],
          ['"Five more minutes of this?" He *yawned* at the back of the room.', '「還有五分鐘？」他在房間後面打呵欠。', ['打呵欠', '唱歌', '舉手'], '"Five more minutes of this?"', '悶得想走：打呵欠。']] },
        { n: '手和身體', s: [
          ['"I don\'t know. Maybe." He *shrugged*.', '「我不知道，也許吧。」他聳聳肩。', ['聳肩', '拍手', '跪下'], '"I don\'t know. Maybe."', '不知道、無所謂：聳聳肩。'],
          ['"Enough!" She *slammed* the book on the table.', '「夠了！」她把書重重地拍在桌上。', ['重重地放', '輕輕地放', '打開'], '"Enough!"', '生氣的時候，放東西會很大聲。'],
          ['"Don\'t let go," the child said, and *clutched* his sleeve.', '「不要放手。」孩子說着，緊緊抓住他的衣袖。', ['緊緊抓住', '剪開', '洗'], '"Don\'t let go,"', '怕人走：手就抓緊。'],
          ['"It\'s nothing," he said, but his hands *trembled*.', '「沒事。」他說，但雙手在發抖。', ['發抖', '很暖', '鼓掌'], 'but', '口說沒事，but 後面相反：手在抖。'],
          ['"Is anyone there?" She *crept* to the door.', '「有人在嗎？」她躡手躡腳走到門口。', ['靜靜地、慢慢地走', '跳着走', '跑'], '"Is anyone there?"', '不知道門外是誰：會走得很輕。'],
          ['"We won!" They *flung* their hats into the air.', '「我們贏了！」他們把帽子拋向空中。', ['用力拋', '戴上', '縫好'], '"We won!"|into the air', '贏了，帽子飛上天：用力一拋。']] }] },
    tx: [
      { k: 'manus', t: '小說第一頁，編輯有話說', from: 'DRAFT 9', head: 'Chapter One', by: 'Hugo Wren', heads: ['Too much weather!', 'Good. Who is she?', 'YES. Keep this.', 'No snakes, please.'], b: `
S It|V was|C a dark night.|S It|V was|C also a wet night.|S The rain|V rained.=那是個漆黑的晚上，也是個潮濕的晚上。雨下着雨。

S A woman|V stood|A at the door of the hotel.|S Her coat|V *dripped*|A on the carpet.=一個女人站在旅館門口，她的外套把水滴在地毯上。

S Room 9.|S She|V would ask for|O Room 9.|S They|V would not remember|O her.=九號房。她會要九號房。他們不會記得她。
V Would|S they?|- No.|S It|V was|O thirty years|M ago.=會嗎？不會。已經三十年了。

- "Name?"|S said|S the man.|S He|V did not look up.|M Then|S a snake|V fell|A from the lamp.=「名字？」那個男人沒有抬頭。這時候，一條蛇從燈上掉下來。
S He|V found it|C hard|N to stay *calm*.=他覺得很難保持冷靜。`,
        w: [['dripped', 110, ['滴水', '燃燒', '跳舞'], 'a wet night|on the carpet', '濕的外套，碰到地毯：滴水。'], ['calm', 92, ['冷靜', '大聲', '飢餓'], 'a snake fell from the lamp', '有蛇掉下來，很難做到的是：不慌。']],
        q: [['編輯覺得第一段怎樣？', '寫天氣寫得太多', '寫得最好', '太短', 0], ['哪一段是女人心裏的話？', '九號房那一段', '下雨那一段', '有蛇那一段', 2], ['編輯想刪掉什麼？', '那條蛇', '那個女人', '九號房', 4]] },
      { k: 'talk', t: '第三章還沒有人死', av: 'granny', pic: 'book pen', vo: 'fm', b: `
A>S I|V read|O your novel.|S Nobody|V dies|M before page 200.=我看了你的小說，兩百頁前都沒有人死。
B>- It's a love story.=這是愛情故事。
A>S It|V occurred to|O me|N that someone could die of love.=我想到，可以有人為愛而死。
B>- Nobody dies of love.=沒有人會為愛而死。
A>- Have you met my readers?|S They|V take it|C for granted.=你見過我的讀者嗎？他們覺得理所當然。
B>- What about a *funeral*?|- A small one.=那來個葬禮？小小的。
A>- Whose?=誰的？
B>- The cat's.=貓的。
A>- No!|S You|V can't kill|O a cat.|S They|V would *burn*|O my office.=不行！不可以殺貓，他們會燒了我的辦公室。
B>- The husband, then.=那就丈夫吧。
A>- Perfect.|S Nobody|V will mind.=好極了，沒有人會介意。`,
        w: [['funeral', 23, ['葬禮', '派對', '訂婚'], 'dies of love', '編輯想有人死，作者就讓步：辦喪事。'], ['burn', 22, ['燒掉', '打掃', '租'], 'You can\'t kill a cat', '殺了貓，讀者會很生氣：燒了它。']],
        q: [['編輯覺得小說欠了什麼？', '有人死', '愛情', '一隻貓', 0], ['為什麼不可以殺貓？', '讀者會很生氣', '貓太貴', '她怕貓', 8], ['最後決定誰要死？', '丈夫', '貓', '編輯', 9]] },
      { k: 'letter', t: '第二十七封拒絕信', from: 'Marlowe & Finch, Publishers', sub: 'Your novel "The Long Soup"', pic: 'box letter', b: `
- Dear Mr Wren,=Wren 先生：

- Thank you for your novel.|S It|V arrived|M on Monday|A in three boxes.=謝謝你的小說。它星期一送到，一共三箱。
S I|V must make it|C clear|N that I read every page.=我要說清楚，我每一頁都看過。
S My wife|V found it|C *odd*|N that I was laughing at two in the morning.=我太太覺得奇怪，我怎麼會在凌晨兩點大笑。
M Then|S I|V remembered|N it was not a funny book.=然後我記起，這不是一本搞笑的書。

S We|V cannot print|O it.|S Nobody|V can carry|O it.=我們不能出版。沒有人拿得動。
- But|S one page|V *stayed with*|O me.|- Page 611,|- the girl and the bus ticket.=但有一頁我一直忘不了：第 611 頁，那個女孩和那張車票。
V Throw away|O the other nine hundred|- and|V send|O me|O that girl.=把其餘九百頁丟掉，把那個女孩寄給我。

- Yours, and still laughing,=仍然在笑的
- Conrad Finch=Conrad Finch 敬上`,
        w: [['odd', 8, ['奇怪', '單數', '好吃'], 'laughing at two in the morning', '凌晨兩點大笑，太太覺得：奇怪。'], ['stayed with', 17, ['忘不了', '住在一起', '付錢給'], 'Page 611', '一頁書不會跟你住：是留在心裏。']],
        q: [['為什麼不能出版那本小說？', '太長太重', '太搞笑', '寄失了', 5], ['他最喜歡哪一部分？', '女孩和車票那頁', '第一章', '最後一頁', 6], ['他想作者怎樣做？', '只寫那個女孩', '再寫九百頁', '不要再寫', 7]] },
      { k: 'news', t: '那道不准修的門', head: 'The Door That Was Never Mended', pic: 'austendoor', b: `
M From 1809|S Jane Austen|V lived|A in a house in the village of Chawton.=由 1809 年起，珍‧奧斯汀住在喬頓村的一間屋裏。
S She|V wrote|O her novels|A at a small table,|A in a room where people came and went.=她在一張小桌子上寫小說，那個房間常常有人出出入入。
S Her first book|V said|O only|- "By a Lady".=她第一本書的作者，只寫着「一位女士」。

M Long after she died,|S her nephew|V told|O a story.=她死後很久，她的姪兒說了一個故事。
S One door|V made|O a noise|M whenever it opened.=有一道門，每次打開都會發出聲音。
S She|V asked|N that it not be mended.=她要求不要修好它。
S It|V told|O her|N that someone was coming.|S She|V wrote|- on small pieces of paper,|S he said,|N so that she could hide them *quickly*.=它會告訴她有人來。他說，她用小張的紙寫，這樣就可以很快收起來。

V Is|S it|C true?|S Not everyone|V thinks|O so.|S Her family|V knew|N she was writing.=是真的嗎？不是人人都這樣想。她的家人知道她在寫作。
- Even so,|S the door|V is|M still|A there,|- and|S it|V is|M still|V allowed|V to *creak*.=即使這樣，那道門還在，而且仍然讓它吱吱作響。`,
        w: [['quickly', 29, ['很快地', '很貴地', '大聲地'], 'someone was coming|hide them', '有人來，就要快快藏起來。'], ['creak', 66, ['吱吱作響', '打開', '倒下'], 'made a noise whenever it opened', '那道門會發出的聲音。讀出來也像。']],
        q: [['她為什麼不要人修門？', '聲音告訴她有人來', '修理太貴', '喜歡那聲音', 6], ['故事是誰說的？', '她的姪兒', '她自己', '她的讀者', 3], ['人人都相信這個故事嗎？', '不是', '是', '沒有人提過', 7]] },
      { k: 'feat', t: '過關：一對絲襪（原著）', from: 'FROM A REAL BOOK, 1897', head: 'A Pair of Silk Stockings', sub: 'Lines from the story. Not one word has been changed.', by: 'Kate Chopin', pic: 'silkstock', pull: 'What a very small parcel it was!', b: `
S Little Mrs. Sommers|M one day|V found|O herself|C the unexpected *possessor* of fifteen dollars.=有一天，身材嬌小的 Sommers 太太發現自己意外擁有了十五元。
S She|V did not wish to act|D *hastily*,|V to do|O anything she might afterward regret.=她不想匆匆行事，做出日後會後悔的事。

S Mag|V should have|O another gown.=Mag 該有一條新裙子。
- And still|S there|V would be left|O enough for new stockings|- — two pairs apiece —|- and|O what darning|S that|V would save|M for a while!=還會剩下足夠的錢買新襪子，每人兩對，有一段時間不用補襪子了！
S She|V would get|O caps|- for the boys|- and|O sailor-hats|- for the girls.=她要給兒子買便帽，給女兒買水手帽。

- But|M that day|S she|V was|C a little faint and tired.=但那天，她有點頭暈，又累。
S She|V wore|O no gloves.=她沒有戴手套。
S She|V looked down to see|N that her hand lay upon a pile of silk stockings.=她低頭一看，原來自己的手放在一疊絲襪上。

- "Do you think|S there|V are|O any eights-and-a-half|A among these?"=「這裏面有沒有八號半的？」
S There|V were|O any number of eights-and-a-half.=八號半的多得很。
C What a very small parcel|S it|V was!=那一包真小啊！

S She|V was not thinking|D at all.=她完全沒有在想。
C How good|V was|S the touch of the raw silk|- to her flesh!=絲貼着皮膚的感覺多好啊！

S She|V was|C very hungry.|S There|V was|O a restaurant|A at the corner.=她很餓。街角有一間餐廳。
S The price of it|V made|O no difference.=價錢多少，都無所謂。

S The play|V was|C over,|S the music|V *ceased*,|S the crowd|V filed out.|S It|V was|C like a dream ended.=戲演完了，音樂停了，人羣一個接一個離開。就像夢醒了一樣。
S Mrs. Sommers|V went|A to the corner|- and|V waited|- for the cable car.=Sommers 太太走到街角等電車。

S A man with keen eyes, who sat opposite to her,|V seemed to like|O the study of her small, pale face.=一個目光銳利、坐在她對面的男人，好像很喜歡打量她那張蒼白的小臉。
S It|V puzzled|O him|N to decipher what he saw there.=他看不透那張臉上寫着什麼。
M In truth,|S he|V saw|O nothing|- — unless|S he|V were|C wizard enough|N to detect a poignant wish, a powerful *longing* that the cable car would never stop anywhere, but go on and on with her forever.=其實他什麼也沒有看見，除非他是個巫師，能看出一個辛酸的心願，一種強烈的渴望：願這輛電車永遠不要停，就這樣載着她一直走下去。`,
        w: [['possessor', 48, ['擁有者', '教授', '小偷'], 'fifteen dollars', 'possess 是擁有，-or 是人：有了十五元的人。'], ['hastily', 106, ['匆忙地', '快樂地', '便宜地'], 'might afterward regret', '做得太快，事後會後悔。'], ['ceased', 24, ['停止', '開始', '變大聲'], 'The play was over', '戲完了，人走了，音樂也停了。'], ['longing', 57, ['渴望', '長度', '行李'], 'wish|never stop anywhere', '跟 wish 一起，說她很想電車永遠不停。']],
        q: [['她起初打算怎樣花那十五元？', '買東西給孩子', '自己吃飯', '去看戲', 4], ['為什麼她的手會碰到絲襪？', '沒有戴手套，累了放下手', '想偷', '店員叫她摸', 7], ['她在電車上的心願是什麼？', '車永遠不要停', '快點回家', '那個男人跟她說話', 19]] }
    ],
    wd: [
      { n: '書的種類', w: ['genre|O|類型；體裁|What genre is this book?|這本書屬於哪一類？', 'narrative|O|敘事；故事|The narrative moves slowly.|故事進展得很慢。', 'sequel|O|續集|The sequel is better.|續集更好看。', 'saga|O|長篇家族故事|It is a family saga in nine books.|那是九本的家族長篇。', 'trilogy|O|三部曲|This is the end of the trilogy.|這是三部曲的結局。', 'commentary|O|評論；旁述|I read the commentary first.|我先讀評論。', 'illustration|O|插圖|The illustrations are by her son.|插圖是她兒子畫的。', 'prologue|O|序幕|Do not skip the prologue.|不要跳過序幕。'] },
      { n: '人物的心情', w: ['darling|S|親愛的|Good night, darling.|晚安，親愛的。', 'misery|O|痛苦；悲慘|The rain added to his misery.|下雨令他更難受。', 'unhappy|C|不快樂的|She was rich and unhappy.|她有錢，但不快樂。', 'longing|O|渴望|He looked at the sea with longing.|他滿懷渴望地看着海。', 'adorable|C|可愛極了的|What an adorable baby!|多可愛的寶寶！', 'pathetic|C|可憐的；差勁的|It was a pathetic excuse.|那個藉口很差勁。', 'fond|C|喜愛的|She is fond of old songs.|她喜愛老歌。', 'dislike|V|不喜歡|I dislike sad endings.|我不喜歡悲劇結局。'] },
      { n: '小說愛用的小字', w: ['utterly|D|完全地|He was utterly alone.|他完全孤單一人。', 'altogether|D|完全；總共|That is another matter altogether.|那完全是另一回事。', 'nonetheless|D|儘管如此|It was late. Nonetheless, she went.|很晚了，但她還是去了。', 'consequently|D|因此|He lied. Consequently, nobody trusts him.|他說謊，因此沒有人信他。', 'whatsoever|D|任何都（不）|I have no money whatsoever.|我一毛錢也沒有。', 'mere|C|只不過是|He was a mere child.|他只不過是個孩子。', 'hastily|D|匆忙地|She hastily closed the letter.|她匆忙合上那封信。', 'scarcely|D|幾乎不|She could scarcely breathe.|她幾乎不能呼吸。'] },
      { n: '人和人之間', w: ['admire|V|欣賞；敬佩|I admire her courage.|我敬佩她的勇氣。', 'communicate|V|溝通|They communicate by letter.|他們用書信溝通。', 'recognition|O|認出；認同|There was no recognition in his eyes.|他的眼神裏，沒有認出她。', 'appreciation|O|欣賞；感謝|Here is a gift in appreciation.|送上禮物，以表謝意。', 'occasion|O|場合|She kept the dress for a special occasion.|她留着那條裙子，等特別場合。', 'suggestion|O|建議|Do you have a better suggestion?|你有更好的建議嗎？', 'forehead|O|額頭|He kissed her forehead.|他吻了她的額頭。', 'parcel|O|包裹|The parcel was very small.|那個包裹很小。'] }
    ],
    gp: { t: '最後一章的陷阱', tip: ['五種陷阱，全部都來', '少了逗號、省了 that、-ed 扮動作、名詞變動詞、兩個名詞貼在一起。一覺得說不通，就退回去找那個停頓。'], s: [
      ['While|she|was writing|/the letter|!arrived', '她在寫東西的時候，那封信到了。', '她在寫那封信？', '到了的是信，所以 the letter 是新主角。'],
      ['She|knew|/the man|!was lying', '她知道那個男人在說謊。', '她認識那個男人？', 'was lying 說的是男人：knew 後面省了 that。'],
      ['The woman|handed|the letter|in the rain|/burned|it', '在雨中收到信的那個女人，把信燒了。', '女人把信交出去？', 'burned 才是她做的事：handed the letter 是「有人把信交給她」。'],
      ['The old|/train|!the young', '老一輩訓練年輕人。', '舊火車？', 'train 是動詞：訓練。The old 是老一輩。'],
      ['In this book|the love|/stories|need|!is missing', '這本書裏，故事需要的那份愛不見了。', '愛情故事？', '不見了的是愛。stories need 是「故事需要的」。'],
      ['Long before|he|left|/the room|!was|empty', '早在他離開之前，房間已經空了。', '他離開那個房間？', '空了的是房間，所以 the room 開始新一段。']] },
    vs: { t: '撿到的十五元', tip: ['原著小說，就是這樣寫', '作者不寫「她想」，直接寫 She would buy…。時間仍然是過去式，口氣卻是她的。分得出來，就讀得懂真正的小說。'], s: [
      ['Dora found the money in the pocket of an old coat.', 'Dora 在一件舊外套的口袋裏找到那些錢。', 0, '發生了的事：作者在說。'],
      ['Fifteen dollars! She would buy shoes for the boys.', '十五元！她要給兒子買鞋。', 2, '感嘆加 would：是她腦裏的打算。'],
      ['The girl in the shop said that the hat was the last one.', '店裏的女孩說，那是最後一頂帽子。', 1, 'said：女孩開口說了。'],
      ['The boys had shoes, really. Old ones, but shoes.', '兒子們其實有鞋。舊是舊，但也是鞋。', 2, '她在說服自己，沒有說出口：心裏的話。'],
      ['She told the girl that she did not need a box.', '她告訴女孩，不用盒子了。', 1, 'told：她說出了口。她買了！'],
      ['On the bus a small woman in a red hat was smiling.', '巴士上，一個戴紅帽子的小個子女人在微笑。', 0, '從外面看着她：作者又回來了。']] },
    gr: { t: '三十年前的信', tip: ['你已經會寫小說的長句', '每加一節，都問它回答什麼：什麼時候？哪一封？怎樣？之後呢？砌完之後，由頭到尾讀一次。'], b: ['she|opened|the|letter', '她打開了那封信。'], s: [
      ['old', 3, '她打開了那封舊信。', '怎樣的信？', 'old 說的是信，放在 the 和 letter 中間。'],
      ['that she had carried for thirty years', 5, '她打開了那封帶在身邊三十年的舊信。', '哪一封信？', 'that 一串說的是信，接在 letter 後面。'],
      ['When the house was quiet,', 0, '屋裏靜下來之後，她打開了那封帶在身邊三十年的舊信。', '什麼時候？', '大楷和逗號：放在最前面。'],
      ['and read it twice', 7, '屋裏靜下來之後，她打開了那封帶在身邊三十年的舊信，讀了兩次。', '打開之後呢？', 'and 加另一個動作，接在最後。'],
      ['carefully', [2, 3, 8, 7], '屋裏靜下來之後，她小心地打開了那封帶在身邊三十年的舊信，讀了兩次。', '怎樣打開？', 'carefully 說怎樣打開，放在 opened 前面。'],
      [', laughing until she cried.', 9, '屋裏靜下來之後，她小心地打開了那封帶在身邊三十年的舊信，讀了兩次，笑到哭了出來。', '同時怎樣？', '-ing 說同時在做的事，有句號：放在最後。']] }
  });
})(window.ENG_ROUTE);
