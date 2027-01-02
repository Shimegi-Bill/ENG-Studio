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
    st: { n: '怪獸', can: '分得出作者係肯定、係聽講，定係唔信：聽講、好似、自稱', st: [113], art: 's109',
      more: ['is said to have、seems to have 後面都係更加早嘅事', 'claims to 係佢自己講嘅，作者冇講係真', '一羣狼、一羣魚、一羣蜜蜂，各有各嘅字'] },
    tr: { n: '一羣、少少、一細塊', idea: '唔認識嘅字夾喺 a 同 of 中間，佢多數係講緊「幾多」。先睇 of 後面係乜嘢：係動物同人，就係「一羣」；係水、紙、光，就係「少少」或者「一大堆」。',
      ex: ['A *swarm* of bees came out of the tree.', 'a 同 of 中間，後面係好多蜜蜂：一大羣。', 'of bees'],
      l: [
        { n: 'of 後面係動物同人', s: [
          ['A *swarm* of bees came out of the tree, and we ran.', '一大羣蜜蜂由棵樹飛出嚟，我哋即刻跑。', ['一大羣', '一張圖', '一聲'], 'of bees', 'of 後面係好多蜜蜂：講嘅係一羣。'],
          ['We heard a *pack* of wolves. There were at least ten.', '我哋聽到一羣狼叫，最少有十隻。', ['一羣', '一隻', '一塊'], 'at least ten', '最少十隻：係一羣。狼用 pack。'],
          ['A *school* of fish turned at the same time, like one big animal.', '一大羣魚同時轉身，好似一隻大動物。', ['一羣', '一間學校', '一條'], 'of fish|like one big animal', '魚唔返學。好多魚一齊游，叫 a school。'],
          ['A *crew* of six sailed the boat across the sea.', '六個船員揸船過大海。', ['一隊人', '一陣風', '一張地圖'], 'sailed the boat', '六個人一齊開船：一隊船員。'],
          ['The farmer lost a whole *herd* of cows in the fog.', '農夫喺霧入面唔見咗成羣牛。', ['一羣', '一杯', '一日'], 'of cows', 'of 後面係好多牛：一羣。'],
          ['A *horde* of tourists ran to the lake, and nobody could move.', '一大羣遊客跑去湖邊，迫到郁都郁唔到。', ['一大羣', '幾個', '冇'], 'nobody could move', '迫到郁唔到：人多到極。']] },
        { n: 'of 後面數唔出', s: [
          ['There was only a *trickle* of water from the tap. I could not fill a cup.', '水喉得一絲水流出嚟，連一杯都裝唔滿。', ['好少嘅一絲', '一大桶', '一場大雨'], 'could not fill a cup', '連一杯都裝唔滿：好少好少。'],
          ['He had a *heap* of letters on his desk, as high as his head.', '佢張枱有一大堆信，疊到同佢個頭一樣高。', ['一大堆', '一封', '一行'], 'as high as his head', '疊到同個頭一樣高：好多。'],
          ['She wrote the name on a *scrap* of paper, no bigger than a stamp.', '佢將名字寫喺一細塊紙度，大唔過一個郵票。', ['一細片', '一大箱', '一本'], 'no bigger than a stamp', '大唔過一個郵票：好細嘅一塊。'],
          ['A *beam* of light crossed the water from the boat.', '一道光由船上射過水面。', ['一道', '一羣', '一碗'], 'crossed the water', '光行過水面，係長長嘅一道。'],
          ['There is not a *shred* of evidence. Nobody has a photo or a bone.', '少少證據都冇：冇人有相或者骨頭。', ['少少', '一大批', '一件完整嘅'], 'Nobody has', 'not a … of：連少少都冇。'],
          ['He ate a *handful* of nuts and put the rest back.', '佢食咗一揸果仁，其餘放返去。', ['一揸（隻手裝得落）', '一成箱', '一棵樹'], 'put the rest back', '字入面有 hand：隻手裝得落咁多。']] }] },
    tx: [
      { k: 'sight', t: '湖上有三嚿黑色嘅嘢', from: 'LAKE TARN VISITOR OFFICE', head: 'Sighting Report', no: '212', cells: [['Date', '14 June'], ['Seen for', '40 seconds'], ['Size', 'as long as a bus']], res: 'A DUCK FAMILY', b: `
S The visitor|V claims to have seen|O three dark shapes|A near the old pier.=訪客話，佢喺舊碼頭附近見到三個黑影。
S They|V appeared to be moving|- together,|- like the back of one long animal.=佢哋好似一齊郁，好似一隻長長嘅動物嘅背脊。

S He|V admits|N that he was not wearing his glasses.=佢認咗自己冇戴眼鏡。
S His wife|V is said to have laughed.|S He|V denies|O this.=聽講佢太太笑咗。佢唔認有呢件事。

S Our boat|V went out|M at noon.=我哋隻船中午出去睇過。
S The monster|V turned out to be|C a mother duck and two *chicks*.|S They|V were|C pleased with our bread.=怪獸原來係一隻鴨乸同兩隻鴨仔。佢哋好鍾意我哋啲麵包。
S The case|V is now *closed*.|S The duck|V seems not to have noticed.=呢宗個案已經咗結，鴨乸好似冇留意到。`,
        w: [['chicks', 2, ['鴨仔、雀仔', '遊客', '船'], 'a mother duck', '跟住鴨媽媽嘅，係佢啲細路。'], ['closed', 8, ['查完，完咗', '鎖上咗門', '好近'], 'turned out to be', '原來係鴨，唔使再查：個案咗結。']],
        q: [['嗰個訪客有乜嘢冇話俾大家，後來先承認？', '冇戴眼鏡', '佢飲咗酒', '佢驚水', 2], ['佢唔認邊一件事？', '太太笑佢', '見過怪獸', '餵過鴨', 3], ['怪獸其實係乜嘢？', '鴨媽媽同兩隻鴨仔', '一條大魚', '一艘船', 5]] },
      { k: 'talk', t: '導遊，你有冇見過佢？', av: 'man', pic: 'boat eye', vo: 'fm', b: `
A>- Has|S anyone|V ever *caught*|O it?=有冇人捉到過佢？
B>- No, madam.|S No one|V is known to have caught|O it.=冇，太太。據我哋所知，從來冇人捉到過。
A>- But|S people|V have seen|O it.=但有人見過佢。
B>S Many people|V claim to have seen|O it,|- usually|M after lunch.=好多人話見過，通常係食完晏之後。
A>V Have|S you|V seen|O it?=你有冇見過？
B>- I've been on this lake for thirty years.|S I|V have seen|O four thousand logs.=我喺呢個湖度三十年喇，見過四千條木頭。
A>- So|S it|V isn't|C real?=咁佢唔係真㗎？
B>S I|V didn't say|O that.|S It|V is said to be|C very *shy*.=我冇咁講。聽講佢好怕醜。
A>S What|V does|S it|V eat?=佢食乜嘢？
B>S It|V seems to live|- on ticket money.=佢好似係靠啲船飛錢過日嘅。`,
        w: [['caught', 8, ['捉到', '見到', '餵飽'], 'No one', '冇人做到過：捉到嗰隻怪獸。catch 嘅過去式。'], ['shy', 23, ['驚見人', '好大', '好餓'], 'I have seen four thousand logs', '三十年只見到木頭：佢唔肯出嚟，驚見人。']],
        q: [['聽講嘅怪獸，有冇人捉到過？', '冇', '捉過一次', '導遊捉過', 1], ['導遊三十年嚟見過嘅係乜嘢？', '四千條木頭', '四千隻怪獸', '一條大魚', 5], ['導遊最後一句係乜嘢意思？', '怪獸幫佢哋賺錢', '怪獸食紙', '船票太貴', 9]] },
      { k: 'mail', t: '我哋需要一隻新怪獸', from: 'Gil Tranter, Lake Tarn Hotel', sub: 'The monster has a hole in it', pic: 'boat wrench', b: `
- Dear Ms Okafor,=Okafor 女士：

S Our monster|V appears to have sunk.=我哋嘅怪獸好似沉咗。
S It|V is believed to be|A at the bottom of the lake,|A near the hotel.=大家相信佢喺湖底，就喺酒店附近。
S The head|V was found|M on Tuesday|A by a child.|S She|V is *thrilled*.|S She|V has told|O everyone.=星期二有個細路搵到佢嘅頭。佢興奮到極，已經話晒俾人知。

S We|V need|O a new one|M before August.=我哋八月前要有隻新嘅。
V Could|S you|V make|O it|C a little less *cheerful*?=可唔可以整到冇咁開心？
S The old one|V seemed to be smiling.|S Two guests|V claimed|N it had waved at them.=舊嗰隻好似笑緊。有兩個客人話佢同佢哋揮過手。

V Please|V don't mention|O this|- to anyone.|S The guests|V are said to be|C very happy|- with the mystery.=請唔好話俾任何人。聽講客人好鍾意呢個謎。

- Yours,|- Gil=Gil 敬上`,
        w: [['thrilled', 23, ['興奮到極', '好嬲', '受咗傷'], 'has told everyone', '搵到怪獸個頭，話晒俾人知：興奮。'], ['cheerful', 29, ['開心嘅', '得人驚嘅', '平嘅'], 'seemed to be smiling', '舊嗰隻笑緊，佢想要冇咁開心嘅。']],
        q: [['怪獸個頭係邊個搵到？', '一個細路', '酒店老細', '兩個客人', 3], ['佢想新怪獸點樣？', '唔好咁開心', '大少少', '識講話', 5], ['點解唔好話俾人知？', '啲客鍾意呢個謎', '驚要交稅', '驚細路傷心', 7]] },
      { k: 'news', t: '呃咗大家六十年嘅相', head: 'The Head and Neck That Fooled the World', pic: 'nessx', b: `
M In April 1934|S a London newspaper|V printed|O a photo.=1934 年 4 月，一份倫敦報紙登咗一張相。
S It|V showed|O a small head and a long neck|A above the water of Loch Ness.=張相入面，尼斯湖嘅水面上有個細細嘅頭同一條長長嘅頸。
S The photo|V was said to have been taken|- by a doctor.|- So|S people|V *trusted*|O it.=聽講張相係一位醫生影嘅，所以大家都相信。

S It|V is|M now|V known to be|C a *fake*.=而家大家知張相係假嘅。
S The monster|V was|C a toy submarine with a wooden neck.=嗰隻怪獸係一艘玩具潛艇，加條木造嘅頸。
S Behind it|V was|S a hunter who had been laughed at.=幕後係一個俾人笑過嘅獵人。
S The same newspaper|V had sent|O him|N to find the monster,|- and|S he|V had found|O only false footprints.=同一份報紙曾經派佢去搵怪獸，佢只搵到假腳印。
S He|V wanted|O *revenge*.=佢想報仇。

M Sixty years later|S the story|V came out.=六十年後，真相先傳開。
S The man who made the model|V was|M by then|C about ninety.=整模型嗰個人嗰陣已經九十歲左右。
S The toy|V is thought to be|M still|A in the lake.=大家相信嗰件玩具仲喺個湖度。
- So|S there|V is|O something|A down there,|M after all.=所以，湖底始終都係有啲嘢嘅。`,
        w: [['trusted', 5, ['相信', '笑', '撕掉'], 'by a doctor', '話係醫生影嘅，大家就放心信。'], ['fake', 5, ['假嘅嘢', '名畫', '動物'], 'a toy submarine', '後面講咗：係玩具潛艇，所以係假嘅。'], ['revenge', 22, ['報復', '食物', '休息'], 'had been laughed at', '俾人笑過，所以想報仇。']],
        q: [['大家當初點解信張相？', '聽講係醫生影嘅', '張相好清楚', '報紙好貴', 2], ['嗰隻怪獸係用乜嘢做嘅？', '玩具潛艇同木頭', '一條大蛇', '膠水樽', 4], ['獵人點解要咁樣做？', '報紙笑過佢', '想賣玩具', '想做醫生', 7]] },
      { k: 'feat', t: '過關：死咗六千萬年嘅魚', from: 'LOST AND FOUND', head: 'The Fish That Was Not Dead', sub: 'It was supposed to have died with the dinosaurs.', by: 'Noor Halden', pic: 'coelac', pull: 'There was not a shadow of a doubt.', b: `
M Three days before Christmas in 1938,|S the phone|V rang|A in a small museum in South Africa.=1938 年聖誕節前三日，南非一間細博物館嘅電話響。
S A fishing boat|V had come in.|V Did|S Miss Courtenay-Latimer|V want to look|- at the fish?=一艘漁船返嚟咗。Courtenay-Latimer 小姐要唔要嚟睇吓魚？

S She|V was|C busy,|- but|S she|V went|A to say Merry Christmas to the crew.=佢好忙，但都係去同啲船員講聲聖誕快樂。
A Under a *heap* of sharks|S she|V saw|O a blue fin.=喺一堆鯊魚下面，佢見到一塊藍色嘅鰭。
S She|V pulled away|O the others.|S The fish|V was|C as long as a child, pale blue, with white spots.=佢拉開其他魚。嗰條魚有成個細路咁長，淡藍色，有白色斑點。
S It|V had|O four fins like legs|- and|O a tail like a puppy's.=佢有四塊好似腳嘅鰭，仲有一條好似狗仔咁嘅尾。

S She|V took|O it|A back to the museum|- in a taxi.=佢搭的士帶咗佢返博物館。
S The books|V did not help.|S Nobody|V would *store*|O it,|M not even the town mortuary.=啲書幫唔到手。冇人肯擺佢，連鎮上嘅殮房都唔肯。
S The weather|V was|C hot.|S The fish|V began|V to *rot*.=天氣好熱，條魚開始臭。

S She|V drew|O a picture|- and|V sent|O it|- to a friend who knew about fish.=佢畫咗一幅圖，寄俾一位熟悉魚嘅朋友。
S He|V was|A away|A on holiday.|M When he opened the letter,|S he|V could not believe|O his eyes.=佢放咗假。佢拆開封信嗰陣，簡直唔信自己對眼。
S This fish|V was known|M only|- from *fossils*.=呢種魚，大家只喺化石入面見過。
S It|V was thought to have died out|M more than sixty million years before.=大家以為佢六千多萬年前已經絕種。

S "Most important,"|V said|S his telegram.|V "Preserve|O skeleton and gills."=佢嘅電報講：「極之重要。保存骨骼同魚鰓。」
S It|V came|M too late.|S Those parts|V had gone|A out with the rubbish.=電報嚟得太遲。嗰啲部分已經當垃圾掉咗。
- But|S the skin|V was|C enough.|S He|V named|O the fish|- after her.=但有塊魚皮已經夠。佢用佢個名幫嗰條魚改名。
S The next one|V was not found|M for fourteen years.=要過多十四年，先搵到下一條。`,
        w: [['heap', 109, ['一堆', '一條', '一張圖'], 'of sharks|pulled away the others', '喺 a 同 of 中間，後面係好多鯊魚：一堆。'], ['store', 8, ['存放', '商店', '買'], 'Nobody would', '呢度係動作：冇人肯擺住佢。'], ['rot', 92, ['腐爛', '跳動', '變凍'], 'The weather was hot', '天氣熱，死魚擺住：會爛。'], ['fossils', 5, ['化石', '相', '水族館'], 'sixty million years before', '六千多萬年前嘅生物，淨係留低石頭入面個樣。']],
        q: [['佢點解去碼頭？', '祝船員聖誕快樂', '買魚', '接朋友', 2], ['個朋友點解好耐先覆？', '放咗假', '唔相信佢', '封信寄失咗', 10], ['封電報嚟到嗰陣，點樣？', '魚骨同魚鰓已經唔見咗', '條魚仲生勾勾', '魚俾人偷走', 14]] }
    ],
    wd: [
      { n: '佢嘅樣', w: ['claw|O|爪|The bear has long claws.|嗰隻熊啲爪好長。', 'fang|O|尖牙|The snake showed its fangs.|條蛇露出尖牙。', 'scale|O|鱗片；比例|A fish has scales, not hair.|魚有鱗片，冇毛。', 'fin|O|鰭|A blue fin came up.|一塊藍色嘅鰭伸出水面。', 'tail|O|尾|The dog moved its tail.|隻狗擺擺尾。', 'specimen|O|標本；樣本|It is the only specimen in the world.|呢個係世上唯一嘅標本。', 'sphere|O|球體|The egg was almost a perfect sphere.|嗰隻蛋差唔多係個完美嘅圓球。', 'shiny|C|閃亮嘅|It had shiny black eyes.|佢有對閃令令嘅黑眼。'] },
      { n: '真定假', w: ['supernatural|C|超自然嘅|He loves supernatural stories.|佢鍾意靈異故事。', 'fictional|C|虛構嘅|The town is fictional.|嗰個小鎮係虛構嘅。', 'uncertain|C|唔肯定嘅|The date is uncertain.|日期未肯定。', 'vague|C|含糊嘅|She gave a vague answer.|佢答得好含糊。', 'unclear|C|唔清楚嘅|It is unclear who took the photo.|唔清楚係邊個影嘅相。', 'obscure|C|鮮為人知嘅|It comes from an obscure book.|佢出自一本好少人知嘅書。', 'allegation|O|指控（未證實）|He denied the allegation.|佢唔認嗰項指控。', 'speculation|O|估計|There is a lot of speculation.|出面有好多人估。'] },
      { n: '有多得人驚', w: ['fierce|C|兇猛嘅|The dog looks fierce.|隻狗個樣好惡。', 'savage|C|野蠻兇殘嘅|It was a savage attack.|嗰個係一次兇殘嘅襲擊。', 'hostile|C|有敵意嘅|The crowd was hostile.|人羣充滿敵意。', 'mighty|C|強大嘅|It is a mighty river.|嗰條係大河。', 'immense|C|極大嘅|The whale was immense.|嗰條鯨魚大得驚人。', 'tremendous|C|巨大嘅；極好嘅|There was a tremendous noise.|有一聲巨響。', 'creepy|C|令人打冷震嘅|This house is creepy.|呢間屋陰陰森森。', 'vampire|O|吸血鬼|A vampire never eats garlic.|吸血鬼從來唔食蒜頭。'] },
      { n: '出發去搵', w: ['expedition|O|探險隊；遠征|The expedition left in May.|探險隊五月出發。', 'terrain|O|地形|The terrain is rocky.|嗰度嘅地形多石。', 'descent|O|下降；下坡|The descent took two hours.|落去用咗兩個鐘。', 'diving|O|潛水|Diving is not allowed here.|呢度唔准潛水。', 'underwater|D|喺水底|The camera works underwater.|呢部相機可以喺水底用。', 'glance|O|睇一眼|I took a quick glance.|我匆匆望咗一眼。', 'persistent|C|唔放棄嘅|She is persistent.|佢點都唔放手。', 'unaware|C|唔知嘅|He was unaware of the danger.|佢唔知有危險。'] }
    ],
    gp: { t: '貓食緊嘢嗰陣，條魚……', tip: ['讀到一半，停一停', '英文有啲句子會引你走錯路。行到一半覺得解唔通，就退返去，搵吓邊度少咗一個停頓。前面有 While、When、After，特別要小心。'], s: [
      ['While|the cat|was eating|/the fish|!swam away', '隻貓食緊嘢嗰陣，條魚游走咗。', '隻貓食緊條魚？', '游走嘅係魚，所以 the fish 係新一段嘅主角。隻貓食緊嘅係其他嘢。'],
      ['Last night|when|the monster|moved|/the boat|!turned over', '尋晚，怪獸一郁，隻船就反咗。', '怪獸搬隻船？', '反嘅係隻船，所以 the boat 開始新一段。moved 只係「郁咗」。'],
      ['After|he left|/the lake|!became|quiet', '佢走咗之後，個湖靜返落嚟。', '佢離開咗個湖？', '靜落嚟嘅係個湖，所以 the lake 係新主角。'],
      ['As|the old hunter|slowly|drew|/the monster|!opened its eyes', '老獵人慢慢畫緊畫嗰陣，怪獸擘大咗眼。', '老獵人畫緊隻怪獸？', '擘大眼嘅係怪獸。佢畫緊乜嘢，句子冇講。'],
      ['If|you stop|/the boat|!will sink', '如果你停手，隻船就會沉。', '你停低隻船？', '會沉嘅係隻船，the boat 開始新一段。you stop 係你停手。'],
      ['Before|the crew|ate|/the sharks|!were put|on ice', '船員食飯之前，擺咗條鯊魚喺冰上面。', '船員食鯊魚？', '擺喺冰上面嘅係鯊魚，所以停喺 ate 後面。']] },
    vs: { t: '湖邊嘅一夜', tip: ['呢句係邊個把聲？', '故事入面有三把聲：作者講發生咗乜嘢；有人開口講嘢；仲有人物心入面嘅說話。心入面嘅說話成日冇引號，都冇「佢諗」。'], s: [
      ['Gil sat by the lake with a cup of soup.', 'Gil 坐喺湖邊，手入面攞住杯湯。', 0, '人哋都睇到嘅事：作者講緊。'],
      ['What was that? A head?', '嗰嚿係乜嘢？一個頭？', 2, '冇引號，又係問句：係 Gil 個心嚇咗一跳。'],
      ['He told his wife to look at the water.', '佢叫太太睇吓水面。', 1, 'told 後面係佢講出口嘅說話，只係冇照抄。'],
      ['She said it was a log.', '佢話嗰條係木頭。', 1, 'said：佢開口講咗。'],
      ['A log? Logs did not have eyes.', '木頭？木頭邊有眼㗎。', 2, '佢唔同意，但冇講出嚟：心入面嘅說話。'],
      ['The log went under the water and did not come up.', '條木頭潛咗落水，再冇浮返上嚟。', 0, '件事發生咗，作者講緊。']] },
    gr: { t: '怪獸瞓咗', tip: ['長句係一節一節加上去嘅', '再長嘅句子，入面都有一個短句。今次倒過嚟玩：由三個字開始，每次擺一節車卡去啱嘅位，自己砌條長句出嚟。'], b: ['the|monster|slept', '隻怪獸瞓着咗。'], s: [
      ['old', 1, '隻老怪獸瞓着咗。', '點樣嘅怪獸？', 'old 講怪獸嘅樣，放喺 monster 前面。'],
      ['at the bottom of the lake', [4, 3], '隻老怪獸喺湖底瞓着咗。', '喺邊度瞓？', '地方多數放喺動作後面。'],
      ['that nobody had ever caught', 3, '隻從來冇人捉到過嘅老怪獸，喺湖底瞓着咗。', '係邊一隻怪獸？', 'that 成串字講嘅係怪獸，要貼住佢。'],
      ['deeply', [5, 4, 6], '隻從來冇人捉到過嘅老怪獸，喺湖底瞓得好熟。', '瞓得點樣？', 'deeply 講瞓得幾深，放喺 slept 後面。'],
      ['While the tourists were taking photos of a log,', 0, '遊客影緊條木頭嗰陣，隻從來冇人捉到過嘅老怪獸，喺湖底瞓得好熟。', '嗰陣人哋做緊乜嘢？', '大楷開頭，又有逗號：放喺最前面，做背景。'],
      ['and dreamed of fish.', 8, '遊客影緊條木頭嗰陣，隻從來冇人捉到過嘅老怪獸，喺湖底瞓得好熟，仲夢見咗魚。', '佢仲做咗乜嘢？', 'and 跟住另一個動作，有句號：擺喺最後。']] }
  });

  /* ═════ 第 110 站 皇宮 ═════ */
  S(110, {
    st: { n: '皇宮', can: '睇得明要求、規矩同祝願：insist that he leave、as if he were、come what may', st: [114], art: 's110',
      more: ['要求人哋做，動詞唔加 -s', 'as if he were 係「好似」，其實唔係', '睇手入面攞住乜嘢，估到嗰個動作'] },
    tr: { n: '睇手入面嘅嘢，估動作', idea: '唔認識嗰個動詞，就睇佢掂到乜嘢。銀器會俾人抹到令，繩會俾人綁實，茶會俾人斟出嚟。一樣嘢，大家平時對佢做嘅事得幾件。',
      ex: ['The maid *polished* the silver until she could see her face in it.', '對住銀器，做到照得見自己塊面：抹令。', 'the silver|see her face in it'],
      l: [
        { n: '隻手對件嘢做咗乜嘢', s: [
          ['The maid *polished* the silver until she could see her face in it.', '女僕將啲銀器擦到照到自己塊面。', ['抹令', '打破', '偷走'], 'the silver|see her face in it', '銀器，做到可以當鏡用：抹令。'],
          ['He *folded* the napkins into little birds.', '佢將條餐巾摺成隻雀仔。', ['摺', '燒', '洗'], 'the napkins into little birds', '塊布變咗雀仔個樣：摺出嚟嘅。'],
          ['She *poured* the tea without losing one drop.', '佢斟茶，一滴都冇瀉出嚟。', ['倒', '切', '縫'], 'the tea|one drop', '對住茶，又講一滴：斟茶。'],
          ['The boy *buttoned* his coat up to his chin.', '個男仔將件褸啲鈕一路扣到下巴。', ['扣上鈕', '撕爛', '賣咗'], 'his coat up to his chin', '字入面有 button，對住件褸：扣鈕。'],
          ['The cook *peeled* forty potatoes before breakfast.', '廚師食早餐前批咗四十個薯仔。', ['批皮', '種', '數'], 'forty potatoes', '廚師對薯仔做嘅第一件事：批皮。'],
          ['He *dusted* the clocks with a long feather.', '佢用一條長羽毛掃走時鐘上面嘅塵。', ['掃走啲塵', '整返', '調快'], 'with a long feather', '用羽毛掃個鐘：掃塵。']] },
        { n: '腳、身體同門', s: [
          ['She *tiptoed* past the Queen\'s door, because the baby was asleep.', 'BB瞓咗，佢躡高腳行過女王門口。', ['躡高腳行', '大步跑', '踢'], 'the baby was asleep', '有人瞓緊覺，行過門口要好輕。toe 係腳趾。'],
          ['He *knelt* on one knee in front of the King.', '佢喺國王面前單膝跪低。', ['跪低', '跳舞', '瞓低'], 'on one knee', '一個膝頭掂地：跪低。'],
          ['The guard *bolted* the gate and put the key in his pocket.', '守衛閂實大門，再將條鎖匙放入袋。', ['閂上', '油漆', '打開'], 'put the key in his pocket', '對住大門，之後收埋條鎖匙：鎖好咗。'],
          ['The boy *squeezed* through a small window.', '個男仔由一隻細窗迫咗入去。', ['擠過去', '睇過去', '掉過去'], 'through a small window', '隻窗好細，人要過去：迫。'],
          ['The ladies *curtsied* to the Queen, one after another.', '啲女士一個接一個向女王屈膝行禮。', ['屈膝行禮', '大叫', '揮手道別'], 'to the Queen', '喺皇宮，對住女王做：行禮。'],
          ['She *lifted* the lid and found a live frog.', '佢揭起個蓋，發現一隻生勾勾嘅青蛙。', ['揭起', '冚上', '買下'], 'the lid and found', '對住個蓋，之後見到入面：揭開。']] }] },
    tx: [
      { k: 'royal', t: '女王請你飲茶', from: 'THE LORD OF THE HOUSEHOLD', head: 'A Garden Party', on: 'Thursday 3 July, at four', dress: 'Hats. No swords.', b: `
S The Queen|V *requests*|O the pleasure of your company.=女王誠意邀請閣下光臨。

S We|V ask|N that every guest arrive by half past three.=我哋希望每位嚟賓三點半前到達。
S It|V is|C vital|N that nobody feed the swans.=最緊要係，邊個都唔好餵天鵝。
S The Queen|V insists|N that no one wait in the rain.|S There|V are|O six hundred umbrellas.=女王堅持唔可以有人淋住雨等。我哋有六百把遮。

- Be it rain or sun,|S tea|V will be served|M at four.=無論落雨定係天晴，四點都有茶。
- Come what may,|S the band|V will play|M until six.=無論發生乜嘢，樂隊都會玩到六點。

V Should|S you|V be *unable* to come,|V please|V return|O this card.=如果你嚟唔到，請將張卡寄返嚟。`,
        w: [['requests', 46, ['請求（客氣）', '拒絕', '唔記得'], 'the pleasure of your company', '請柬嘅正式講法：請你嚟。'], ['unable', 15, ['唔可以', '願意', '好早'], 'return this card', 'un- 係「唔」：嚟唔到，就寄返張卡。']],
        q: [['最重要嘅規矩係乜嘢？', '唔好餵天鵝', '唔好影相', '唔好講嘢', 2], ['落雨嘅話點樣？', '照樣有茶飲', '取消', '改去第二日', 4], ['嚟唔到嘅人要做乜嘢？', '寄返張卡', '打電話俾女王', '派第二個嚟', 6]] },
      { k: 'talk', t: '新嚟嘅男僕', av: 'boss', pic: 'plate crown', vo: 'mg', b: `
A>- Name?=名字？
B>- Toby, sir.|S It|V is|C my first day.=Toby，先生。今日係我第一日。
A>V Walk|A to that door.|- No, no.|S You|V walk|N as if you were late for a bus.=行去嗰道門。唔係，唔係。你行路好似追巴士咁。
B>- I am, a little.=我真係有啲趕。
A>S I|V must insist|N that you *breathe* quietly.=我一定要要求你呼吸輕啲。
B>V Is|S there|O anything else?=仲有冇其他？
A>V Never speak|- first.|V Never turn|O your back.|V Hold|O the plate|N as though it were a baby.=唔好先開口。唔好背住啲客。攞碟要好似抱BB咁。
B>S I|V have never held|O a baby.=我從來未抱過BB。
A>- So be it.|V Hold|O it|N as though it were your *wages*.=咁就算啦。當佢係你份人工咁攞住。
B>- Ah.|S Now|V I understand,|- sir.=呀，咁我明喇，先生。`,
        w: [['breathe', 51, ['呼吸', '唱歌', '食飯'], 'quietly', '人人都做緊嘅嘢，佢連呢樣都要你輕啲。'], ['wages', 22, ['工資', '朋友', '鞋'], 'Now I understand', '要佢小心攞住嘅嘢，一講就明：自己份人工。']],
        q: [['Toby 行路好似乜嘢？', '趕巴士', '抱BB', '跳舞', 2], ['佢攞碟要好似攞住乜嘢？', 'BB', '足球', '書', 6], ['乜嘢令佢終於明白？', '當佢係自己份人工', '多練一次', '睇人哋做', 8]] },
      { k: 'letter', t: '寫俾下一位國王', from: 'The old King', sub: 'To be opened on your first morning', pic: 'crown letter', b: `
- Dear boy,=細路：

M Today|S everyone|V will look|- at you|N as if you were made of gold.=今日，人人睇你，都會當你係金造嘅。
S You|V are not.|S You|V have|O a cold|- and|O your shoes|V hurt.=你唔係。你感冒，對鞋又夾腳。

S They|V will suggest|N that you wear the big crown.|V Don't.|S It|V *weighs*|O more than a dog.=佢哋會建議你戴大皇冠。唔好。佢重過一隻狗。
S They|V will insist|N that the speech be long.|S It|V is|C better|N that it be short and true.=佢哋會堅持篇演講要長。最好係短而真心。

M When people shout|- "Long live the King!",|V look|- at the smallest person in the crowd.=大家高呼「國王萬歲」嗰陣，望住人羣入面最細粒嗰個人。
S That|V is|C your boss.=嗰個就係你老細。

- Come what may,|V eat|O breakfast.=無論發生乜嘢，都要食早餐。
V May|S your soup|V never be|C cold,|- and|V may|S you|V never think|N you are the sun.=願你碗湯永遠唔會凍，都願你永遠唔會以為自己係太陽。`,
        w: [['weighs', 21, ['有多重', '有多貴', '有幾高'], 'more than a dog', '同狗比：講嘅係重量，所以唔好戴。']],
        q: [['老國王點解叫佢唔好戴大皇冠？', '太重咗', '太舊咗', '唔見咗', 3], ['演講最好點樣？', '短而真心', '好長', '搵人代講', 4], ['佢話邊個先係國王嘅老細？', '人羣入面最細粒嘅人', '將軍', '太陽', 6]] },
      { k: 'news', t: '國王驚飲咖啡', head: 'The King Who Was Afraid of Coffee', pic: 'coffeek', b: `
S King Gustav III of Sweden|V is said to have hated|O coffee.=聽講瑞典國王古斯塔夫三世好憎咖啡。
S He|V believed|N that it killed people slowly.|- So,|S the story|V goes,|S he|V set up|O a test.=佢相信咖啡會慢慢殺人。故事講，佢於是做咗一個測試。

S Two brothers|V were|A in prison,|V waiting to die.=有兩兄弟喺監入面等處決。
S The King|V agreed|N to let them live,|- but|O on one *condition*.=國王應承放過佢哋條命，但有一個條件。
S One|V must drink|O three pots of coffee|M every day.|S The other|V must drink|O three pots of tea.=一個每日要飲三壺咖啡，另一個要飲三壺茶。
S Two doctors|V would watch|O them|- and|V wait.=兩位醫生會睇住佢哋，等結果。

S The first to die|V was|C one of the doctors.|S Then|V went|S the other.=最先死嘅，係其中一位醫生。跟住另一位都死埋。
S The King himself|V was shot|A at a party|M in 1792.=國王自己喺 1792 年嘅一個舞會上俾人開槍打中。
S The tea drinker|V is said to have died|M at eighty-three.=聽講飲茶嗰位活到八十三歲先死。
S The coffee drinker|V was|M still|C *alive*.=飲咖啡嗰位仲生存。

V Is|S it|C true?|- Probably not.|S It|V seems to be|C just a good story, best told with a cup of coffee.=係咪真㗎？多數唔係。睇嚟只係個好故事，最好一邊飲咖啡一邊講。`,
        w: [['condition', 5, ['條件', '病', '天氣'], 'let them live, but', '後面講咗要佢哋每日做乜嘢：係條件。'], ['alive', 13, ['在生', '嬲', '口渴'], 'died at eighty-three|still', '人哋都死咗，得佢仲……：生存。']],
        q: [['兩兄弟點樣先可以唔死？', '每日飲三壺', '離開瑞典', '做醫生', 4], ['最先死嘅係邊個？', '其中一位醫生', '飲咖啡嘅人', '國王', 6], ['作者覺得個故事係咪真？', '多數唔係', '一定係真', '佢冇講', 10]] },
      { k: 'feat', t: '過關：匿喺女王沙發下面嘅男仔', from: 'ROYAL ODDITIES', head: 'The Boy Under the Sofa', sub: 'He broke into the palace again and again. He only wanted to look.', by: 'Imogen Sayle', pic: 'boyjones', pull: 'He sat upon the throne as if he were the King.', b: `
M Just after midnight, in December 1840,|S a nurse|V heard|O a noise|A near the Queen's bedroom.=1840 年 12 月，啱啱過午夜，一個保母聽到女王瞓房附近有聲。
S The servants|V pulled out|O a sofa.|A Under it|V lay|S a boy.=僕人拉開一張沙發，下面瞓住一個男仔。

S His name|V was|C Edward Jones.|S He|V was|C the son of a poor *tailor*.=佢叫 Edward Jones，係一個窮裁縫個仔。
S The newspapers|V knew|O him|M already.|S They|V called|O him|C "the boy Jones".=報紙一早識得佢，叫佢「嗰個 Jones 細路」。
M Two years before,|S he|V had been caught|A in the same palace,|C black with *soot*.=兩年前佢已經喺同一座皇宮俾人捉到，成身煤灰。

S He|V had climbed|O the garden wall|- and|V *squeezed*|A in through a window.=佢爬過花園幅圍牆，由隻窗迫咗入去。
S He|V told|O the police|N that he had sat upon the throne, seen the Queen and heard the baby cry.=佢同警察講，佢坐過寶座，見過女王，仲聽到細公主喊。
S Why|V had|S he|V come?|S He|V wanted to know|N how they lived at the palace.=佢點解嚟？佢想知皇宮入面啲人點樣生活。
S He|V was going to write|O a book.=佢打算寫一本書。

S It|V is not as if|S he|V had stolen|O anything|M that night.=嗰晚佢又冇偷到嘢。
- Still,|S the judges|V insisted|N that he be locked up.|S He|V got|O three months of hard work.=但法官堅持要閂住佢，判佢做三個月苦工。
M Two weeks after he came out,|S he|V was found|A in the palace|M again.|S He|V was eating.=佢放監兩個星期後，又喺皇宮俾人搵到。佢仲食緊嘢。

M In the end|S the police|V wanted|O him|A far away,|- and|S he|V was sent|A to sea.=最後警察想佢走得遠遠，佢就俾人送咗上船。
S The Queen|V wrote|- about him|A in her diary.=女王喺日記入面寫過佢。
- "Supposing he had come into the bedroom,"|S she|V wrote,|- "how *frightened* I should have been."=佢寫道：「如果佢行咗入瞓房，我會有幾驚。」`,
        w: [['tailor', 44, ['裁縫', '國王', '水手'], 'a poor', '-or 結尾，係做某種工作嘅人。窮，唔係皇宮嘅人。'], ['soot', 104, ['煤灰', '牛奶', '香水'], 'black with', '冇 a，又令佢一身黑：係一種粉末。'], ['squeezed', 110, ['擠入去', '飛入去', '買'], 'through a window', '人要過一隻窗：迫入去。'], ['frightened', 10, ['驚', '開心', '攰'], 'come into the bedroom', '陌生人行入瞓房，女王會驚。']],
        q: [['佢點解去皇宮？', '想知佢哋點樣生活', '想偷皇冠', '想搵工', 7], ['佢放監之後點樣？', '兩星期後又入咗去', '返屋企做裁縫', '寫咗一本書', 11], ['警察最後點樣處理佢？', '送佢上船', '請佢做守衛', '放咗佢', 12]] }
    ],
    wd: [
      { n: '皇家嘅人', w: ['majesty|S|陛下；威嚴|Good morning, Your Majesty.|早晨，陛下。', 'sovereign|S|君主|The sovereign signs the law.|君主簽署法律。', 'dynasty|S|王朝|The dynasty lasted 300 years.|嗰個王朝維持咗三百年。', 'heir|S|繼承人|She is the heir to the throne.|佢係王位繼承人。', 'baron|S|男爵|The baron owns the forest.|嗰片森林屬於男爵。', 'maid|S|女僕|The maid lit the fire.|女僕生咗火。', 'footman|S|男僕|A footman opened the door.|一個男僕開咗門。', 'intruder|S|闖入者|The dog found the intruder.|隻狗搵到個闖入者。'] },
      { n: '住喺邊度', w: ['mansion|O|豪宅|They live in a mansion.|佢哋住喺豪宅。', 'villa|O|別墅|We rented a villa by the sea.|我哋租咗一間海邊別墅。', 'suite|O|套房|The suite has two bathrooms.|套房有兩個浴室。', 'lounge|O|休息室|Wait in the lounge, please.|請喺休息室等候。', 'chimney|O|煙囪|Smoke came from the chimney.|煙囪出緊煙。', 'chandelier|O|大吊燈|The chandelier fell at midnight.|盞大吊燈喺半夜跌咗落嚟。', 'monument|O|紀念碑|Meet me at the monument.|喺紀念碑等我。', 'banquet|O|宴會|The banquet had twelve dishes.|宴會有十二道菜。'] },
      { n: '貴重嘅嘢', w: ['ruby|O|紅寶石|There is a ruby in her ring.|佢嘅戒指上有一顆紅寶石。', 'ivory|O|象牙|It is illegal to sell ivory.|賣象牙係違法嘅。', 'amber|O|琥珀|There is a fly in the amber.|琥珀入面有隻烏蠅。', 'granite|O|花崗岩|The steps are made of granite.|嗰啲梯級係花崗岩造嘅。', 'champagne|O|香檳|They opened the champagne.|佢哋開咗香檳。', 'cocktail|O|雞尾酒|She ordered a cocktail.|佢點咗一杯雞尾酒。', 'velvet|O|天鵝絨|The chair is red velvet.|嗰張櫈係紅色天鵝絨嘅。', 'ballet|O|芭蕾舞|We saw a ballet last night.|我哋尋晚睇咗一場芭蕾舞。'] },
      { n: '點樣稱讚，點樣守規矩', w: ['glorious|C|輝煌嘅|It was a glorious morning.|嗰個朝早好燦爛。', 'prestigious|C|有名望嘅|She won a prestigious prize.|佢贏咗一個好有名望嘅獎。', 'renowned|C|有名嘅|He is a renowned cook.|佢係有名嘅廚師。', 'faithful|C|忠心嘅|The dog was faithful to the end.|隻狗忠心到底。', 'modest|C|謙虛嘅|He is modest about his work.|佢對自己嘅工作好謙虛。', 'forbidden|C|禁止嘅|Smoking is forbidden here.|呢度唔准食煙。', 'courtesy|O|禮貌|Thank them as a courtesy.|出於禮貌，要多謝佢哋。', 'protocol|O|禮節；規程|Protocol says the Queen sits first.|按照禮節，女王先坐。'] }
    ],
    gp: { t: '國王知道答案？', tip: ['少咗隻 that，就會行錯路', 'knew、believed、heard、saw 後面可以係一樣嘢，都可以係一成句話。中間隻 that 成日唔見咗。讀到第二個動詞，就知後面其實係一成句。'], s: [
      ['The King|knew|/the answer|!was wrong', '國王知道個答案係錯嘅。', '國王知道答案？', 'was wrong 講嘅係答案。knew 後面係一成句，慳咗 that。'],
      ['The new|maid|soon heard|/the Queen|!had gone out', '新嚟嘅女僕好快就聽講女王出咗去。', '女僕聽到女王把聲？', 'had gone out 嘅主角係女王：heard 後面慳咗 that。'],
      ['The guard|at the gate|believed|/the boy|!was a cleaner', '門口嘅守衛以為嗰個男仔係清潔工。', '守衛信嗰個男仔講嘅嘢？', 'was a cleaner 講嘅係男仔：believed 後面係一成句。'],
      ['She|saw|/the King|!was not|hungry', '佢睇得出國王唔肚餓。', '佢見到國王？', 'was not hungry 講嘅係國王：saw 後面係一成句，意思係「睇得出」。'],
      ['On Sunday|the Queen|forgot|/her crown|!was on the chair', '星期日，女王唔記得咗個皇冠喺張櫈度。', '女王唔記得咗帶皇冠？', '喺張櫈度嘅係皇冠。佢唔記得嘅係呢件事。'],
      ['In the end|the old|judge|understood|/the thief|!could not read', '最後，老法官先明白個賊仔唔識字。', '法官聽得明賊仔講乜？', 'could not read 嘅主角係賊仔：understood 後面係一成句。']] },
    vs: { t: '沙發下面', tip: ['心入面嘅說話，口氣唔同', '作者把聲好平靜。人物心入面嘅說話會有驚訝、有問句、有 must 同 would，好似你捐咗入佢個腦。'], s: [
      ['The boy lay under the sofa and did not move.', '個男仔瞓喺沙發下面，郁都唔郁。', 0, '人哋睇到嘅情景：作者講緊。'],
      ['How soft the carpet was! He would tell his mother.', '張地氈真係好軟！佢要話俾媽媽知。', 2, '感嘆加上打算，冇講出口：心入面嘅說話。'],
      ['A nurse asked who was there.', '保母問係邊個喺嗰度。', 1, 'asked：佢開口問咗。'],
      ['Nobody. There was nobody here.', '冇人。呢度冇人。', 2, '佢梗係冇答：係心入面求佢信。'],
      ['Two men pulled the sofa away from the wall.', '兩個男人將張沙發由牆邊拉開。', 0, '動作，睇到：作者講緊。'],
      ['He said he had only come to look.', '佢話佢只係嚟睇吓。', 1, 'said：佢終於開口咗。']] },
    gr: { t: '守衛打乞嚏', tip: ['先問：佢講嘅係邊個？', '要擺一節車卡，先問佢答乜嘢：講人嘅，就貼住嗰個人；講時間嘅，多數喺頭或者尾。'], b: ['the|guard|sneezed', '守衛打咗個乞嚏。'], s: [
      ['tall', 1, '嗰個高佬守衛打咗個乞嚏。', '點樣嘅守衛？', 'tall 講守衛嘅樣，放喺 guard 前面。'],
      ['at the palace gate', [3, 4], '皇宮門口嗰個高佬守衛打咗個乞嚏。', '邊一個守衛？', '講嘅係邊一個守衛，貼喺 guard 後面。'],
      ['loudly', [5, 4], '皇宮門口嗰個高佬守衛大聲咁打咗個乞嚏。', '點樣打乞嚏？', '-ly 講動作點樣，放喺 sneezed 後面。'],
      ['who had not moved for six hours', [4, 3], '皇宮門口嗰個六個鐘冇郁過嘅高佬守衛，大聲咁打咗個乞嚏。', '佢之前點樣？', 'who 講嘅係人，放喺守衛嗰一截後面。'],
      ['just as the Queen was passing', 7, '女王經過嗰陣，皇宮門口嗰個六個鐘冇郁過嘅高佬守衛，正好大聲咁打咗個乞嚏。', '幾時？', 'just as 講嗰一刻，放喺動作後面。'],
      ['and lost his hat.', 8, '女王經過嗰陣，皇宮門口嗰個六個鐘冇郁過嘅高佬守衛，正好大聲咁打咗個乞嚏，連頂帽都跌咗。', '結果點樣？', 'and 跟住另一個動作，有句號：擺喺最後。']] }
  });
})(window.ENG_ROUTE);
/* 第 111、112 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.paths[n] = m.gp; R.voices[n] = m.vs; R.grows[n] = m.gr; };

  /* ═════ 第 111 站 燈塔 ═════ */
  S(111, {
    st: { n: '燈塔', can: '睇得明冇主角嘅開頭：While climbing、If lost、Weather permitting', st: [115], art: 's111',
      more: ['While climbing：爬嗰個人喺逗號後面', 'If possible、When in doubt 省跌咗 it is', '睇單位，就知量嘅係乜嘢'] },
    tr: { n: '睇單位，知量乜嘢', idea: '數字後面嘅單位會露底。metres 同 feet 量高度、深度、闊度；tons 量重量；miles per hour 量速度；litres 量水同油。先睇單位，再估前面嗰個字。',
      ex: ['The *depth* of the water here is ninety metres.', '水有九十 metres：講嘅係有幾深。', 'of the water|ninety metres'],
      l: [
        { n: '幾高、幾深、多重', s: [
          ['The *depth* of the water here is ninety metres.', '呢度水深九十米。', ['深度', '溫度', '價錢'], 'of the water|ninety metres', '水用米嚟度：講有幾深。'],
          ['The *width* of the door is only fifty centimetres. Breathe in.', '道門得五十厘米闊，索啖氣啦。', ['闊度', '重量', '年齡'], 'fifty centimetres. Breathe in', '五十厘米，要索氣先過到：講有多闊。'],
          ['The *load* is four tons. The old bridge can only carry three.', '貨物重四噸，條舊橋淨係頂得住三噸。', ['貨物嘅重量', '長度', '顏色'], 'four tons', 'tons 係噸：量重量。'],
          ['The *altitude* is 3,000 metres, so the air is thin.', '海拔三千米，所以空氣好薄。', ['海拔高度', '深度', '速度'], 'the air is thin', '三千米，空氣好薄：喺高處。'],
          ['The *circumference* of the tower is forty metres. Walk around it and see.', '塔嘅圓周係四十米，行一圈就知。', ['圓周（一圈有幾長）', '重量', '高度'], 'Walk around it', '行一圈：量嘅係一圈有幾長。'],
          ['Its *capacity* is two hundred litres of oil.', '佢裝得落二百公升油。', ['容量', '高度', '年齡'], 'litres of oil', '公升量嘅係水同油：裝得落幾多。']] },
        { n: '多快、幾耐、多熱', s: [
          ['The wind reached a *velocity* of ninety miles per hour.', '風速達到每個鐘九十英里。', ['速度', '深度', '價錢'], 'miles per hour', '每個鐘幾多英里：講有幾快。'],
          ['The *interval* between flashes is seven seconds.', '每次閃光隔七秒。', ['隔開嘅時間', '闊度', '重量'], 'between flashes|seven seconds', '兩次閃光中間，用秒嚟量：隔幾耐。'],
          ['The *temperature* of the lamp is 600 degrees. Do not touch it.', '盞燈有六百度，唔好掂。', ['溫度', '長度', '容量'], 'Do not touch it', '度數，又唔可以掂：講有多熱。'],
          ['The *voyage* took eleven weeks, and there were no lemons left.', '嗰次航程用咗十一個星期，啲檸檬都食晒。', ['海上嘅旅程', '一分鐘', '體重'], 'eleven weeks|no lemons left', '用星期嚟量，啲嘢都食晒：好長嘅旅程。'],
          ['The bulb has a *voltage* of 240 volts.', '嗰個燈膽嘅電壓係二百四十伏特。', ['電壓', '氣味', '高度'], '240 volts', 'volts 係伏特：量電。'],
          ['The ship was going at twenty *knots*, faster than any boat in the bay.', '隻船時速二十海里，比海灣入面任何船都快。', ['船速嘅單位', '繩結', '個鐘'], 'going at|faster than any boat', '前面係 going at，後面講快：船嘅速度。']] }] },
    tx: [
      { k: 'beaml', t: '燈塔員嘅一夜', from: 'GULL ROCK LIGHT', head: 'Keeper\'s Log', on: '9 January', heads: [['16:30', 3], ['21:10', 7], ['02:40', 10], ['07:55', 2]], b: `
- Lamp lit.|M While cleaning the glass,|S I|V counted|O nine ships.=着咗燈。一邊抹玻璃，一邊數到九隻船。
M Once lit,|S she|V burns|M all night|M if fed every four hours.=盞燈點着咗，每四個鐘加一次油，就會光成晚。

- Wind rising.|- Judging by the sound,|S it|V will be|M worse|M by midnight.=風越嚟越大。聽把聲，半夜會更加犀利。
M Though tired,|S I|V will not sleep.=雖然攰，我唔會瞓。

S A wave|V hit|O the window.|S The window|V is|A forty metres|A up.=一個浪打中隻窗。隻窗喺四十米高。
S I|V sang|M *loudly*.|S It|V did not help,|- but|S I|V felt|C less alone.=我大聲唱歌。冇用，但冇咁寂寞。

- All ships safe.|- All things considered,|- a good night.=所有船平安。成體嚟講，係個唔錯嘅夜晚。
S The boat|V will bring|O bread|M on Friday,|- weather *permitting*.=天氣許可嘅話，隻船會喺星期五送麵包嚟。`,
        w: [['loudly', 29, ['大聲咁', '輕輕地', '準時地'], 'hit the window|felt less alone', '風浪咁嘈，唱歌壯膽：要好大聲。'], ['permitting', 23, ['許可嘅話', '好凍嘅話', '俾錢嘅話'], 'The boat will bring bread|weather', '隻船嚟唔嚟，要睇天氣俾唔俾。']],
        q: [['盞燈要點先光到成晚？', '每四個鐘加油', '不停搖佢', '閂上窗', 1], ['浪打到幾高？', '四十米', '四米', '九米', 4], ['麵包星期五係咪一定會到？', '要睇天氣', '一定會', '唔會嚟', 7]] },
      { k: 'talk', t: '一百九十九級樓梯', av: 'granny', pic: 'stairs light', vo: 'fm', b: `
A>- Two hundred steps?=二百級樓梯？
B>- One hundred and ninety-nine, madam.=一百九十九級，太太。
A>V Is|S there|O a lift?=有冇𨋢？
B>- There is a chair.|S It|V is|A halfway.=有張櫈，喺半路。
A>- When tired, I stop.|S That|V is|C my rule.=一攰我就停。呢個係我嘅規矩。
B>- When tired,|S most people|V sit|A on step sixty.=攰咗，多數人坐喺第六十級。
A>- And|S the view?|V Is|S it|C *worth* it?=咁風景呢？值唔值得？
B>- On a clear day,|S you|V can see|O France.=天氣好嘅話，可以見到法國。
A>- And today?=今日呢？
B>- Judging by that cloud,|S you|V will see|O the inside of that cloud.=睇嗰嚿雲，你會見到嗰嚿雲嘅入面。
A>- That said,|S I|V have paid.|V *Lead*|O the way.=話雖咁，我都俾咗錢喇。帶路啦。`,
        w: [['worth', 29, ['值得', '好遠', '免費'], 'you can see France', '問爬上去抵唔抵，佢就話睇到乜嘢。'], ['Lead', 8, ['帶路', '鉛', '離開'], 'the way', '後面係 the way，叫佢行喺前面。']],
        q: [['佢攰咗會點樣？', '停低', '坐𨋢', '返屋企', 4], ['今日睇唔睇到法國？', '睇唔到，淨係見到雲', '睇得好清楚', '夜晚先見到', 9], ['佢點解都係要上去？', '已經俾咗錢', '想坐嗰張櫈', '想睇海雀', 10]] },
      { k: 'notice', t: '上塔之前請睇', from: 'Gull Rock Trust', head: 'Before You Climb', by: 'The Trust · Ring the bell for help', pic: 'stairs helmet', b: `
M If possible,|V come|M before noon.=可以嘅話，請喺中午前嚟。
M Unless told otherwise,|V keep|O to the left|A on the stairs.=除非有人另外話你知，否則上落樓梯行左邊。
M When going down,|V go|A backwards.|S It|V looks|C silly|- and|V works|C well.=落樓嗰陣，倒轉行。個樣好傻，但好有用。

M If lost,|V follow|O the *rope*.=如果迷路，就跟住條繩行。
M If stuck,|V ring|O the bell|M once.|M If frightened,|M twice.=如果卡住咗，敲一下鐘；如果驚，敲兩下。
M When in doubt,|V sit down.|S Someone|V will come.=有疑問就坐低，會有人嚟。

V Do not touch|O the lamp|M when lit.|M Even when *switched* off,|S it|V stays|C hot|M for an hour.=盞燈着緊嗰陣唔好掂。就算熄咗，一個鐘內都係好熱。

- Dogs welcome,|M if carried.=歡迎狗隻，但要抱住。`,
        w: [['rope', 32, ['繩子', '老師', '地圖'], 'follow the|If lost', '盪失路嗰陣跟住佢行：一條長長嘅嘢。'], ['switched', 15, ['熄咗', '整返好', '買'], 'Even when|stays hot', '同 lit 相反：燈熄咗。']],
        q: [['落樓梯要點行？', '倒住走', '跑', '踎住', 2], ['驚嗰陣點樣做？', '敲兩下鐘', '敲一下鐘', '大叫', 4], ['狗可唔可以上去？', '要攬住', '唔可以', '自己走', 7]] },
      { k: 'news', t: '燈塔行咗二十三日', head: 'The Lighthouse That Took a Walk', pic: 'hatteras', b: `
M When built in 1870,|S the Cape Hatteras Lighthouse|V stood|A about 1,500 feet from the sea.=1870 年建成嗰陣，哈特拉斯角燈塔離海大約 1,500 呎。
S The sea|V came|C closer|M every year.|M By 1970|S only 120 feet of sand|V were left.=海一年比一年近。到咗 1970 年，淨返 120 呎沙灘。

M Given the danger,|S there|V were|O two choices:|V fight|O the sea,|- or|V move|O the tower.=因為有危險，得兩個選擇：同大海鬥，或者搬走座塔。
S The tower|V *weighed*|O 4,800 tons.|S It|V was made|- of brick.=嗰座塔重 4,800 噸，用磚造嘅。

M In June 1999,|S it|V was lifted|- off the ground|- and|V put|A on steel rails.=1999 年 6 月，佢俾人抬離地面，放上鋼軌。
S Machines|V *pushed*|O it|A forward,|M five feet at a time.=機器推佢向前，每次五呎。
M While moving,|S it|V looked|C still.|S You|V had to watch|O a stone|A on the ground.=佢行緊嗰陣，睇落冇郁。你要望實地下一嚿石頭。

M Twenty-three days later|S it|V had walked|O 2,900 feet.=二十三日之後，佢行咗 2,900 呎。
S It|V is|M now|A 1,500 feet|- from the sea|M again.=而家佢又離海 1,500 呎喇。
M That said,|S the sea|V has not stopped.=話雖咁，大海冇停過。`,
        w: [['weighed', 21, ['重', '高', '值'], '4,800 tons', 'tons 係噸：講有多重。'], ['pushed', 110, ['推', '拉倒', '油漆'], 'forward, five feet at a time', '機器頂住佢，佢就向前行：推。']],
        q: [['燈塔點解要搬？', '海越嚟越近', '太舊咗', '太高咗', 1], ['機器點樣搬佢？', '每次推五呎', '拆開再起', '用船運', 6], ['而家佢離海幾遠？', '1,500 呎', '120 呎', '2,900 呎', 9]] },
      { k: 'feat', t: '過關：一對槳救咗十八個人', from: 'THE SEA PAGES', head: 'The Woman on Lime Rock', sub: 'The job was her father\'s. The work was hers.', by: 'Delia Marchbank', pic: 'idalewis', pull: 'She was asked to rest. She was asked too late.', b: `
S Lime Rock|V is|C a small island|A near Newport, in America.=Lime Rock 係美國 Newport 附近嘅一個細島。
M In 1857|S a lighthouse keeper|V took|O his family|A to live there.=1857 年，一位燈塔員帶住屋企人搬去嗰度。
M Four months later|S he|V fell|C ill|- and|V never walked well|M again.=四個月後佢病倒咗，之後行路都唔方便。

- So|S his daughter Ida|V did|O the work.|S She|V was|C fifteen.=於是個女 Ida 接手做。佢十五歲。
M Every evening|S she|V filled|O the lamp,|- and|M again at midnight.=佢每日傍晚幫盞燈加油，半夜再加一次。
M Every morning|S she|V *rowed*|O the younger children|A to school.=每日朝早，佢扒艇送細佬妹返學。

M On 29 March 1869,|M with snow in the air,|S a small boat|V turned over.=1869 年 3 月 29 日，落緊雪，一隻艇仔反咗。
S Two soldiers|V *held on* to it.|S Ida's mother|V saw|O them.=兩個士兵捉實隻艇。Ida 嘅媽媽見到咗。
M Though ill with a cold,|S Ida|V ran|A to her boat|M without stopping for shoes.=Ida 雖然感冒，都係跑去隻艇度，連鞋都冇着。
- With her brother's help,|S she|V pulled|O both men|A out of the water.=有細佬幫手，佢將兩個人由水入面拉返上嚟。

M Soon|S everyone|V wanted to see|O her.|S The town|V gave|O her|O a new boat|- and|O a *parade*.=好快人人都想見佢。個鎮送咗隻新艇俾佢，仲幫佢搞巡遊。
S She|V even met|O the President.=佢仲見到總統添。
S Some people|V asked|N if rowing was right for a lady.=有人問，扒艇適唔適合淑女。
S One magazine|V answered|N that only a donkey would ask.=有本雜誌答，得驢仔先會咁問。

- Even so,|S the job|V did not become|C hers|M until 1879.=就算係咁，要到 1879 年，份工先正式屬於佢。
S She|V kept|O the light|M for the rest of her life.=佢一世都守住嗰盞燈。
S She|V is said to have saved|O eighteen people.|S She|V kept|O no list.=聽講佢救咗十八個人。佢冇記低名單。
M When she died in 1911,|S the rock|V was later given|O a new name:|- hers.=佢 1911 年過身；後來，嗰嚿石改咗新名：佢個名。`,
        w: [['rowed', 110, ['划船', '教書', '煮飯'], 'her boat', '佢有自己隻艇，住喺細島：扒艇送佢哋去。'], ['held on', 110, ['捉實', '打電話', '賣咗'], 'a small boat turned over', '隻艇反咗，兩個人要點先唔會沉：捉實隻艇。'], ['parade', 11, ['巡遊', '麵包', '遮'], 'everyone wanted to see her|The town gave her', '成個鎮幫佢慶祝：喺條街巡遊。']],
        q: [['點解由 Ida 嚟做燈塔份工？', '爸爸病倒咗', '佢考到牌照', '冇人住嗰度', 2], ['佢去救人之前，冇做乜嘢？', '着鞋', '叫細佬', '點燈', 8], ['雜誌講邊個會問嗰個問題？', '得驢', '總統', '佢媽媽', 13]] }
    ],
    wd: [
      { n: '岸邊嘅嘢', w: ['beacon|O|燈標；信號燈|Follow the beacon home.|跟住燈標返屋企。', 'pole|O|杆；極地|The flag is on a pole.|支旗掛喺支杆度。', 'hull|O|船身|There is a hole in the hull.|船身穿咗個窿。', 'wreck|O|沉船；殘骸|Divers found the wreck.|潛水員搵到嗰隻沉船。', 'debris|O|碎片；殘骸|The beach was covered in debris.|沙灘周圍都係碎片。', 'gulf|O|海灣；鴻溝|The ship crossed the gulf.|隻船過咗個海灣。', 'coral|O|珊瑚|Do not touch the coral.|唔好掂珊瑚。', 'depot|O|車廠；倉庫|The oil is kept in a depot.|啲油放喺倉庫。'] },
      { n: '形狀同方向', w: ['vertical|C|垂直嘅|The cliff is almost vertical.|個懸崖幾乎係垂直嘅。', 'horizontal|C|水平嘅|Draw a horizontal line.|畫條橫線。', 'circular|C|圓形嘅|The room is circular.|嗰個房係圓形嘅。', 'spiral|O|螺旋|The stairs go up in a spiral.|樓梯螺旋向上。', 'triangle|O|三角形|The three lights make a triangle.|三盞燈組成一個三角形。', 'arch|O|拱門|Walk under the arch.|喺拱門下面行過。', 'rim|O|邊緣|The rim of the cup is broken.|隻杯嘅邊崩咗。', 'shaft|O|豎井；長桿|The lift shaft is empty.|𨋢槽係空嘅。'] },
      { n: '船同機器', w: ['aboard|A|喺船上；上船|Welcome aboard!|歡迎上船！', 'maritime|C|海事嘅|We visited the maritime museum.|我哋參觀咗海事博物館。', 'naval|C|海軍嘅|He is a naval officer.|佢係海軍軍官。', 'offshore|D|離岸|The wind farm is ten miles offshore.|風力發電場離岸十英里。', 'navigation|O|導航|The phone is used for navigation.|用電話嚟導航。', 'generator|O|發電機|The generator stopped at midnight.|部發電機半夜停咗。', 'thermal|C|保暖嘅；熱嘅|Wear thermal socks.|着上保暖襪。', 'relay|O|接力|They ran a relay race.|佢哋跑咗接力賽。'] },
      { n: '一個人守住', w: ['isolation|O|隔離；同世隔絕|He lived in isolation.|佢過住同世隔絕嘅生活。', 'lone|C|獨自嘅|A lone gull sat on the roof.|一隻海鷗自己企喺屋頂。', 'solely|D|得；完全|The job is solely yours.|呢份工淨係屬於你。', 'distress|O|危難；痛苦|The ship is in distress.|隻船遇險。', 'gale|O|大風|A gale blew all night.|大風吹咗成晚。', 'fury|O|狂怒|The sea hit the rock with fury.|啲浪好狂咁打落啲石度。', 'hail|O|冰雹|Hail broke two windows.|冰雹打爛咗兩隻窗。', 'fortunately|D|好彩|Fortunately, nobody was hurt.|好彩冇人受傷。'] }
    ],
    gp: { t: '俾人救咗嘅人喺邊度？', tip: ['呢個動作，邊個做嘅？', 'The men rescued last night 唔係佢哋去救人，而係「尋晚俾人救返嘅嗰啲人」。真正嘅動作仲喺後面。讀到第二個動詞，就要退返嚟。'], s: [
      ['The men|rescued|last night|/are|safe', '尋晚俾人救返嘅人都平安。', '嗰啲人尋晚去救人？', 'are 先係真正嘅動作。rescued last night 只係講係邊啲人。'],
      ['The boat|washed ashore|/was|empty', '俾浪沖上岸嗰隻船係空嘅。', '隻船自己上岸？', 'was 先係主要動作。washed ashore 講嘅係邊一隻船。'],
      ['The girl|sent|a letter|/was|my sister', '收到信嗰個女仔係我細妹。', '女仔寄出一封信？', 'was 先係主要動作：sent a letter 係「有人寄信俾佢」。'],
      ['The lamp|dropped|on the stairs|in May|/still works', '五月跌咗落樓梯嗰盞燈，仲用得着。', '盞燈跌咗落樓梯，完？', 'works 先係主要動作。dropped on the stairs 講嘅係邊一盞燈。'],
      ['The keeper|offered|a new house|/said|no', '有人想俾間新屋嗰個燈塔員，佢推咗。', '燈塔員送出一間屋？', 'said 先係佢做嘅事：offered a new house 係「人哋俾佢」。'],
      ['The ship|warned|by the light|on the rock|/turned|away', '隻船收到岩石上面盞燈嘅警告，就轉頭走。', '隻船警告人哋？', 'by the light 露咗底：隻船係俾人警告。turned 先係佢做嘅事。']] },
    vs: { t: '最後一班船', tip: ['睇動詞，聽得出邊個開緊口', 'shouted、told、promised 之後係講出口嘅說話。could、must、surely 同問號，成日係心入面嘅說話。其餘嘅，多數係作者講緊。'], s: [
      ['The boat came round the rock at six.', '六點，隻船兜過啲石駛嚟。', 0, '時間同動作：作者講緊。'],
      ['The captain shouted that it was the last one before spring.', '船長大聲話，呢班係春天前最後一班。', 1, 'shouted：佢大聲講出嚟。'],
      ['The last one? It could not be. It was only October.', '最後一班？冇可能。而家先十月。', 2, '驚訝嘅問句，冇講出口：心入面嘅說話。'],
      ['Mara looked at her bag on the floor.', 'Mara 望住地下個行李袋。', 0, '睇到嘅動作：作者講緊。'],
      ['Who would light the lamp if she went? Nobody would.', '佢走咗，邊個嚟着燈？冇人。', 2, '問自己，又自己答：心入面嘅說話。'],
      ['She told him to bring more books in the spring.', '佢叫佢春天多帶幾本書嚟。', 1, 'told him to：佢開口講咗，即係話佢唔走。']] },
    gr: { t: '一盞燈着咗', tip: ['頭、中、尾，各有各嘅位置', '天氣、時間同 While 一截鍾意擺喺頭，講名詞嘅貼住名詞，目的同結果擺喺尾。睇清楚大楷同句號。'], b: ['the|light|went|on', '盞燈着咗。'], s: [
      ['small', 1, '細盞燈着咗。', '點樣嘅燈？', 'small 講燈嘅樣，放喺 light 前面。'],
      ['again', [5, 3], '細盞燈又着咗。', '第幾次？', 'again 講又一次，放喺動作後面。'],
      ['at the top of the tower', [3, 5, 6], '塔頂嗰盞細燈又着咗。', '邊度嘅燈？', '講邊一盞燈，貼喺 light 後面。'],
      ['Just before midnight,', 0, '快到半夜嗰陣，塔頂嗰盞細燈又着咗。', '幾時？', '大楷同逗號：時間放喺最前面。'],
      [', which everyone had thought was broken,', 5, '快到半夜嗰陣，塔頂嗰盞人人以為壞咗嘅細燈又着咗。', '大家點樣睇嗰盞燈？', 'which 成串字補充嗰盞燈，接喺 tower 後面。'],
      ['and the ship turned.', 9, '快到半夜嗰陣，塔頂嗰盞人人以為壞咗嘅細燈又着咗，隻船就轉咗頭。', '結果點樣？', 'and 加上新主角，有句號：放喺最後。']] }
  });

  /* ═════ 第 112 站 心理 ═════ */
  S(112, {
    st: { n: '心理', can: '睇得明否定嘅係邊一部分：not everyone、I don\'t think、can\'t be too careful', st: [116], art: 's112',
      more: ['Not everyone 係「唔係人人」', 'I don\'t think 嘅 not 其實屬於後面', 'hardly、lately、shortly 會呃你'] },
    tr: { n: '似樣嘅字會呃你', idea: '有啲字睇嚟好面熟，其實係另一個字：lately 唔係「遲」，desert 唔係「甜品」。如果你識嗰個意思放入去解唔通，就唔好夾硬嚟，用隔籬嘅字再估一次。',
      ex: ['Have you seen any good films *lately*?', '唔係「遲」。問你睇過乜嘢電影，講嘅係最近。', 'Have you seen any good films'],
      l: [
        { n: '加咗 -ly，意思變咗', s: [
          ['Have you seen any good films *lately*? I saw one on Sunday.', '最近有冇睇過好戲？我星期日睇咗一齣。', ['最近', '好遲', '最後'], 'on Sunday', 'late 係遲，lately 係最近。'],
          ['The doctor will see you *shortly*. Please take a seat.', '醫生好快就會見你，請坐。', ['好快', '好矮', '簡短地'], 'Please take a seat', '叫你坐低等陣：好快就到。'],
          ['I was so tired that I could *hardly* open my eyes.', '我攰到差啲擘唔開眼。', ['差唔多做唔到', '好努力咁', '好硬'], 'so tired', 'hard 係努力，hardly 係差唔多唔。'],
          ['The shop is *nearly* empty. Only one cup is left.', '間舖就嚟空晒，淨返一隻杯。', ['差唔多', '好近', '從來唔'], 'Only one cup is left', 'near 係近，nearly 係差唔多。'],
          ['She thinks very *highly* of you. She says you are the best.', '佢對你評價好高，話你係最好嘅。', ['評價好高', '站得好高', '好少'], 'you are the best', 'high 係高，think highly of 係好欣賞。'],
          ['He was *deeply* sorry, and he cried for an hour.', '佢非常抱歉，喊咗一個鐘。', ['非常', '喺深水入面', '少少'], 'cried for an hour', '唔係水深，係心情深。']] },
        { n: '差一兩個字母', s: [
          ['There is no water in the *desert*, only sand.', '沙漠冇水，淨係得沙。', ['沙漠', '甜品', '部門'], 'only sand', 'desert 一個 s 係沙漠，dessert 兩個 s 係甜品。'],
          ['Please be *quiet*. The baby has just fallen asleep.', '請靜啲，BB啱啱瞓着。', ['靜', '相當', '放棄'], 'fallen asleep', 'quiet 係靜，quite 係相當。'],
          ['She is a *sensible* girl. She always takes an umbrella.', '佢係個懂事嘅女仔，實會帶遮。', ['明事嘅', '敏感嘅', '愛喊嘅'], 'always takes an umbrella', 'sensible 係懂事；sensitive 先係敏感。'],
          ['My trousers are too *loose*. They fall down when I run.', '我條褲太鬆，一跑就甩。', ['鬆', '失去', '緊'], 'They fall down', 'loose 係鬆，lose 係失去。'],
          ['You need a *costume* for the party. I am going as a banana.', '個派對要着戲服，我會扮香蕉。', ['扮嘢着嘅衫', '風俗', '客人'], 'going as a banana', 'costume 係戲服，custom 係風俗，customer 係客人。'],
          ['It is good *advice*, but nobody ever follows it.', '嗰個係好建議，但從來冇人跟住做。', ['建議', '裝置', '廣告'], 'nobody ever follows it', '講咗出嚟，可以跟住做：advice 係建議。']] }] },
    tx: [
      { k: 'illus', t: '你對眼會講大話', from: 'THE MIND MUSEUM', head: 'Do Not Trust Your Eyes', b: `
V Look|- at the two red lines.|S Which one|V is|C longer?=睇吓嗰兩條紅線，邊一條長一啲？
S Not everyone|V gives|O the same answer,|- but|S most people|V say|O the lower one.=唔係人人答案都一樣，但大部分人話下面嗰條。
V Use|O a *ruler*.|S Neither line|V is|C longer.=用尺度一度。兩條都唔會長過另一條。

V Now look|- at the two orange circles.=再睇吓兩個橙色圓形。
S I|V don't think|N you will believe this.|S They|V are|C *equal*.=我諗你唔會信：佢哋一樣大。

S How many triangles|V can|S you|V see|A here?=呢度你見到幾多個三角形？
S There|V are|O none.|S Your brain|V made|O one|- for you.=一個都冇。係你個腦幫你整咗一個。
S You|V can't be|C too careful|- with your own eyes.=對自己嘅眼，點樣小心都唔夠。`,
        w: [['ruler', 32, ['尺', '國王', '紅筆'], 'Use a|longer', '想知邊條長，就要用佢嚟度。'], ['equal', 5, ['一樣大', '圓嘅', '錯嘅'], 'believe this', '前面講兩個圓，同你見到嘅唔同：其實一樣大。']],
        q: [['兩條紅線，邊條長一啲？', '一樣長', '上面嗰條', '下面嗰條', 2], ['嗰個三角形由邊度嚟？', '自己個腦整出嚟', '有人畫上去', '印錯咗', 6], ['最後一句係乜嘢意思？', '對自己對眼，幾小心都唔夠', '唔使太細心', '要去睇眼科', 7]] },
      { k: 'talk', t: '我記性好到極', av: 'granny', pic: 'brain key', vo: 'mf', b: `
A>S I|V don't think|N my memory is bad.=我唔覺得自己記性差。
B>- No?|S You|V said|O that|M ten minutes ago.=唔差？你十分鐘前講過喇。
A>- Not in those words.=唔係用嗰啲字。
B>- In exactly those words.|V Where|S are|O your keys?=一隻字都冇差。你啲鎖匙呢？
A>S They|V are not|A where I left them.=唔喺我放低嘅地方。
B>S They|V are|A in your hand.=喺你手入面。
A>- I see.|S I|V was *testing*|O you.=我知。我考緊你。
B>- And|O our anniversary?=咁我哋嘅結婚紀念日呢？
A>S Nobody|V *forgets*|O that.=冇人會唔記得嗰個。
B>- Not everyone remembers it, either.=都唔係人人都記得。
A>S It|V isn't that|S I|V don't remember.|S It|V is just that|S I|V don't know.=唔係我唔記得，只係我唔知。
B>- It's today.=就係今日。`,
        w: [['testing', 23, ['考驗', '食', '等'], 'in your hand', '鎖匙喺手入面，佢死撐話係考緊佢。'], ['forgets', 15, ['唔記得', '買', '慶祝'], 'remembers it', '同後面嘅 remembers 相反：唔記得。']],
        q: [['佢嘅鎖匙喺邊度？', '喺自己手入面', '喺門上', '唔見咗', 5], ['結婚紀念日係邊日？', '就係今日', '尋日', '下星期', 11], ['佢真係考緊佢咩？', '唔係，係死撐', '係', '睇唔出', 6]] },
      { k: 'mail', t: '你嘅腦部測試結果', from: 'Dr Lucille Amari', sub: 'Your results are not bad news', pic: 'brain graph', b: `
- Dear Mr Plum,=Plum 先生：

S I|V don't believe|N there is anything wrong with your brain.=我唔覺得你嘅腦有乜嘢問題。
S You|V are not|C slow.|S You|V are|C tired.=你唔係遲鈍，你係攰。

S You|V told|O me|N you could not *concentrate*.=你話你集中唔到精神。
- But|S you|V answer|O 140 messages|M a day.|S Not one of us|V could think|M like that.=但你每日回覆 140 個訊息。我哋冇一個人可以咁樣諗嘢。
S You|V did not do|C badly|- because you are old,|- but because your phone rang six times during the test.=你成績差，唔係因為年紀大，而係因為測試期間電話響咗六次。

V Turn|O it|A off|M for two hours|M every evening.|S It|V is|C far from easy.=每日夜晚閂機兩個鐘。呢樣絕對唔容易。
S You|V will feel|C *anxious*|M at first.|S Nearly everyone|V does.=初初你會唔安樂，差唔多人人都會。
V Come back|M in a month.|- No tablets.|- No phone, either.=一個月後再嚟。唔使食藥，都唔好帶電話。`,
        w: [['concentrate', 23, ['集中精神', '濃縮', '瞓覺'], 'answer 140 messages a day', '成日返訊息，做唔到嘅就係集中。'], ['anxious', 92, ['不安嘅', '自由嘅', '飢餓嘅'], 'far from easy|at first', '熄咗電話，初初唔慣：個心唔安樂。']],
        q: [['佢個腦有冇問題？', '冇，只係攰', '有，要食藥', '醫生唔肯定', 1], ['點解測試成績差？', '電話響咗六次', '年紀大', '冇瞓', 5], ['下次嚟唔好帶乜嘢？', '電話', '藥', '太太', 8]] },
      { k: 'news', t: '你有冇見到大猩猩？', head: 'Did You See the Gorilla?', pic: 'gorillax', b: `
M In 1999|S two scientists in America|V made|O a short film.=1999 年，美國兩位科學家拍咗一條短片。
A In it,|S six people|V pass|O balls|- to each other.=片入面有六個人傳波。
S Three|V wear|O white shirts,|- and|S three|V wear|O black.=三個着白衣，三個着黑衣。
V Count|O the passes|- by the white team,|S the scientists|V said.=科學家話：請數一數白隊傳咗幾多次波。

M Halfway through,|S a person in a *gorilla* suit|V walks|A into the middle.=到咗中途，一個着住大猩猩戲服嘅人行到中間。
S It|V stops,|V beats|O its *chest*|- and|V leaves.=佢停低，捶吓心口，跟住行開。
S It|V is|A there|M for nine seconds.=佢喺畫面入面有九秒。

V Did|S you|V see|O a gorilla?|S About half of them|V said|O no.=你有冇見到大猩猩？大約一半人話冇。
S They|V were not|C blind.|S They|V were|C busy.=佢哋唔係盲咗，只係忙緊。
S We|V see|O nothing but the thing|N we are looking for.=我哋淨係睇到自己搵緊嘅嘢。

S Not even doctors|V are|C safe.=連醫生都逃不過。
M In 2013|S a tiny gorilla|V was put|A into pictures of lungs.|S Most of the doctors|V *missed*|O it.=2013 年，有人將一隻細細嘅大猩猩放咗入肺部掃描圖，大部分醫生都冇見到。`,
        w: [['gorilla', 5, ['大猩猩', '警察', '白兔'], 'beats its chest', '會捶心口嘅大動物。'], ['chest', 51, ['胸口', '箱', '耳仔'], 'beats its', '大猩猩用手捶嘅身體部位。'], ['missed', 8, ['冇見到', '想念', '趕唔到'], 'Not even doctors are safe', '連醫生都逃不過：冇見到。']],
        q: [['睇片嘅人要做乜嘢？', '數白隊傳波', '搵大猩猩', '數人頭', 3], ['有幾多人話冇見到大猩猩？', '大約一半', '全部', '冇人', 7], ['點解佢哋睇唔到？', '淨係睇住要搵嘅嘢', '片太短', '燈太暗', 9]] },
      { k: 'feat', t: '過關：識計數嘅馬', from: 'MINDS AND MACHINES', head: 'The Horse Who Could Count', sub: 'Everyone was watching the horse. The horse was watching everyone.', by: 'Conrad Aske', pic: 'hansx', pull: 'He could not count. He could do something harder.', b: `
M In 1904|S people in Berlin|V stood|A in a yard|N to watch a horse.=1904 年，柏林嘅人企喺一個院睇一隻馬。
S His name|V was|C Hans.|S He|V could count.=佢叫 Hans，識得計數。

- "What is three and two?"|S Mr von Osten|V asked.=von Osten 先生問：「三加二係幾多？」
S Hans|V hit|O the ground|- with his foot|M five times.|M Then|S he|V stopped.=Hans 用隻腳踏地五下，跟住停低。
S He|V could tell|O the day of the week|- and|V *pick out*|O colours.=佢講得出星期幾，仲可以挑出唔同嘅顏色。
S His owner|V had taught|O him|M for four years.|S He|V never asked for|O money.=主人教咗佢四年，從來唔收錢。

S Not everyone|V believed|O it.|S A group of experts|V came,|- and|S they|V found|O no *trick*.=唔係人人都信。一羣專家嚟過，搵唔到出貓嘅地方。
S A young man called Pfungst|V was not|C so sure.=但有個叫 Pfungst 嘅後生仔唔係好肯定。

S He|V asked|O a question|N to which he did not know the answer himself.=佢問咗一條連自己都唔知答案嘅問題。
S Hans|V was|C wrong.=Hans 答錯咗。
M When Hans could see the person who asked,|S he|V was|C right|M nine times out of ten.=Hans 睇到問嗰個人，十次有九次答啱。
M When he could not,|S he|V was *hardly ever*|C right.=睇唔到嗰陣，佢差唔多從來冇答啱。

S People|V lean|A forward|M when they begin to count.=人開始數嗰陣，個身會向前傾。
M At the right number|S the head|V goes up,|- just a little.|S Nobody|V knows|N they are doing it.=數到啱嘅數，個頭會輕輕抬起。冇人知自己咁樣做。
S Hans|V did.=Hans 知。

- So|S he|V was anything but|C stupid.=所以佢一啲都唔蠢。
S He|V could not read|O numbers,|- but|S he|V could read|O us.=佢唔識讀數字，但識讀我哋。
S His owner|V never *accepted*|O this.|S He|V went on showing|O the horse|- to happy crowds.=主人始終唔接受呢個講法，繼續帶隻馬去俾開心嘅人羣睇。`,
        w: [['pick out', 7, ['挑出嚟', '油漆', '食掉'], 'colours', '好多顏色入面，指出啱嘅嗰一種。'], ['trick', 15, ['出貓嘅手法', '糖', '馬蹄'], 'Not everyone believed it|experts', '有人唔信，請專家嚟查：查有冇呃人。'], ['hardly ever', 112, ['差唔多從來冇', '好努力咁', '每次'], 'right nine times out of ten|could not', '同十次對九次相反：差唔多冇對過。'], ['accepted', 15, ['接受', '聽到', '寫低'], 'went on showing the horse', '佢照樣表演：唔肯接受。']],
        q: [['Pfungst 點樣考嗰隻馬？', '問自己都唔知嘅問題', '俾佢食糖', '矇住隻馬對眼三日', 8], ['隻馬其實睇緊乜嘢？', '人個頭抬起嚟', '黑板上嘅數字', '主人嘅鞭子', 13], ['作者點睇嗰隻馬？', '一啲都唔蠢', '係個騙子', '乜嘢都唔明', 15]] }
    ],
    wd: [
      { n: '個腦做緊乜嘢', w: ['cognitive|C|認知嘅|It is a cognitive test.|嗰個係認知測試。', 'assumption|O|假設|Your assumption is wrong.|你個假設錯咗。', 'perceived|C|大家覺得嘅|The perceived danger is small.|大家覺得危險唔大。', 'judgment|O|判斷|Trust your own judgment.|信自己嘅判斷。', 'logical|C|合邏輯嘅|There is a logical answer.|有一個合邏輯嘅答案。', 'reflex|O|反射動作|Blinking is a reflex.|眨眼係反射動作。', 'concentrate|V|集中精神|I cannot concentrate here.|我喺呢度集中唔到精神。', 'meditation|O|冥想|Meditation helps me sleep.|冥想幫我入瞓。'] },
      { n: '心入面嘅感覺', w: ['guilt|O|內疚|He felt guilt for years.|佢內疚咗好多年。', 'hatred|O|仇恨|There was no hatred in her voice.|佢把聲冇仇恨。', 'rage|O|暴怒|He shouted in rage.|佢暴怒大嗌。', 'trauma|O|心理創傷|She never spoke about the trauma.|佢從來唔提嗰段創傷。', 'obsession|O|沉迷；執着|Chess became an obsession.|捉棋變咗一種執着。', 'frustration|O|挫敗感|He hit the table in frustration.|佢灰到拍枱。', 'optimistic|C|樂觀嘅|I am optimistic about it.|我對呢件事好樂觀。', 'satisfying|C|令人滿足嘅|It was a satisfying meal.|嗰餐飯好滿足。'] },
      { n: '你係邊種人', w: ['trait|O|特質|Patience is a useful trait.|有耐性係好有用嘅特質。', 'ego|O|自我；面子|He has a big ego.|佢自視好高。', 'mindset|O|心態|You need a new mindset.|你要轉個心態。', 'tendency|O|傾向|I have a tendency to be late.|我成日都傾向遲到。', 'dependent|C|依賴嘅|He is dependent on his phone.|佢好依賴部電話。', 'sober|C|清醒嘅；冇飲醉嘅|The driver must be sober.|司機一定要清醒。', 'gut|O|直覺；腸|My gut says no.|我嘅直覺話唔好。', 'therapist|S|治療師|My therapist never laughs.|我個治療師從來唔笑。'] },
      { n: '研究入面嘅字', w: ['hypothesis|O|假說|Test the hypothesis first.|先驗證嗰個假說。', 'correlation|O|相關性|There is a correlation between sleep and marks.|睡眠同分數有關連。', 'median|C|中位數嘅|The median age is forty.|年齡中位數係四十。', 'statistical|C|統計嘅|It is only a statistical error.|嗰個只係統計上嘅誤差。', 'magnitude|O|大細；規模|Nobody knew the magnitude of the problem.|冇人知個問題有幾大。', 'incentive|O|鼓勵；誘因|Free cake is a good incentive.|免費蛋糕係好好嘅誘因。', 'angle|O|角度|Look at it from another angle.|由另一個角度睇。', 'variable|O|變數|Change one variable at a time.|每次只改一個變數。'] }
    ],
    gp: { t: '老人家做緊乜嘢？', tip: ['有啲字可以做名詞，都可以做動詞', 'man、watch、water、park 睇落係一樣嘢，其實可以係動作。讀到最後搵唔到動作，就退返去：其中一個「名詞」其實係動詞。'], s: [
      ['The old|/man|!the boats', '老人家負責揸嗰啲船。', '老人家、船？冇動作？', 'man 係動詞：操作。The old 就係「老人家」。'],
      ['On Sundays|the young|/watch|!the children', '星期日，後生仔湊細路。', '後生嘅手錶？', 'watch 係動詞：湊、睇住。The young 係後生仔。'],
      ['The test|/questions|!our memory', '嗰個測試質疑我哋嘅記憶。', '測試嘅問題、我哋嘅記憶？', 'questions 係動詞：質疑。主角係 The test。'],
      ['In the dark|the brain|/pictures|!a face', '喺黑暗入面，個腦會幻想出一塊面。', '腦部嘅圖片、一塊面？', 'pictures 係動詞：喺心入面畫出嚟。'],
      ['In this town|the rich|/house|!the poor', '喺呢個鎮，有錢人俾窮人地方住。', '有錢嘅屋？', 'house 係動詞：俾地方住。The rich 係有錢人。'],
      ['Every night|at nine|the doctor|/phones|!me', '每晚九點，醫生都打電話俾我。', '醫生嘅電話、我？', 'phones 係動詞：打電話。主角係 The doctor。']] },
    vs: { t: '測試室', tip: ['心入面嘅說話會同講出口嘅相反', '人物把口講一樣，個心諗另一樣。分得清邊句講出口、邊句冇，就睇得出佢講緊大話。'], s: [
      ['There was one chair in the room, and a red light.', '房入面有一張櫈同一盞紅燈。', 0, '講間房個樣：作者講緊。'],
      ['The woman asked him if he was nervous.', '嗰個女人問佢緊唔緊張。', 1, 'asked：佢開口問。'],
      ['He told her that he was not.', '佢同佢講，佢唔緊張。', 1, 'told：佢講咗出口。'],
      ['Nervous? His hands were wet. Could she see them?', '緊張？佢對手都濕晒。佢睇唔睇到？', 2, '同講出口嘅相反，又問自己：心入面嘅說話。'],
      ['She wrote one word on her paper.', '佢喺張紙度寫咗一個字。', 0, '動作：作者講緊。'],
      ['Was it his name? It was too short to be his name.', '係咪佢個名？太短喇，唔會係佢個名。', 2, '佢估緊，冇問出口：心入面嘅說話。']] },
    gr: { t: '冇人留意', tip: ['加上去，唔好拆散一對', '動作同佢對住嘅嘢係一對，唔好喺中間亂塞。先搵出一對一對，再睇空位。'], b: ['a|man|walked|in', '一個男人行咗入嚟。'], s: [
      ['in a gorilla suit', [2, 4], '一個着住大猩猩戲服嘅男人行咗入嚟。', '點樣嘅男人？', '話佢着乜嘢，貼喺 man 後面。'],
      ['While we were counting,', 0, '我哋數緊嗰陣，一個着住大猩猩戲服嘅男人行咗入嚟。', '嗰陣我哋做緊乜嘢？', '大楷同逗號：放喺最前面做背景。'],
      ['slowly', [4, 5, 6], '我哋數緊嗰陣，一個着住大猩猩戲服嘅男人慢慢行咗入嚟。', '點樣走？', 'slowly 講點樣行，放喺 walked 前面。'],
      ['tall', 2, '我哋數緊嗰陣，一個着住大猩猩戲服嘅高佬慢慢行咗入嚟。', '仲係點樣？', 'tall 講個男人個樣，放喺 a 同 man 中間。'],
      ['and waved at us', 8, '我哋數緊嗰陣，一個着住大猩猩戲服嘅高佬慢慢行咗入嚟，同我哋揮手。', '佢入嚟之後做乜嘢？', 'and 加另一個動作，接喺 in 後面。'],
      [', then sat down beside my mother.', 9, '我哋數緊嗰陣，一個着住大猩猩戲服嘅高佬慢慢行咗入嚟，同我哋揮手，仲坐低喺我媽媽隔籬。', '最後呢？', 'then 講之後嘅事，又有句號：放喺最後。']] }
  });
})(window.ENG_ROUTE);
/* 第 113、114 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.paths[n] = m.gp; R.voices[n] = m.vs; R.grows[n] = m.gr; };

  /* ═════ 第 113 站 語言 ═════ */
  S(113, {
    st: { n: '語言', can: '睇得出 a、the 同唔放細字嘅分別：go to prison 定係 go to the prison', st: [117], art: 's113',
      more: ['go to school 係返學，go to the school 係去嗰個地方', 'the deaf、the old 講嘅係一類人', 'a Mr Lee 係一位你唔認識嘅李先生'] },
    tr: { n: 'the 加形容詞，係一類人', idea: '見到 the 後面得一個形容詞，冇名詞，唔係漏咗字：佢講嘅係「所有咁樣嘅人」。the sick 係病人，the rich 係有錢人。先估嗰個形容詞，再加「嘅人」。',
      ex: ['The hospital looks after *the injured*.', 'the 後面冇名詞，又喺醫院：受傷嘅人。', 'The hospital looks after'],
      l: [
        { n: '係邊一類人', s: [
          ['The hospital looks after *the injured*. Most of them fell on the ice.', '醫院照顧傷者，大部分人係喺冰上面跣親嘅。', ['受傷嘅人', '醫生', '司機'], 'fell on the ice', '喺冰上面跌親，要去醫院：傷者。'],
          ['These seats are for *the elderly*. My grandmother loves them.', '呢啲座位係俾老人家嘅，我阿嫲好鍾意。', ['老人家', '細路', '職員'], 'My grandmother', '阿嫲坐得到：老人家。'],
          ['The city must build homes for *the homeless*.', '個城市一定要幫冇屋企嘅人起屋。', ['冇屋企嘅人', '有錢人', '建築師'], 'build homes for', '-less 係冇：冇屋企嘅人，先要起俾佢哋。'],
          ['Only *the wealthy* can buy a house on this street.', '得有錢人買得起呢條街嘅屋。', ['有錢人', '後生仔', '鄰居'], 'Only|can buy a house', '得呢類人買得起：有錢人。'],
          ['The office finds jobs for *the unemployed*.', '嗰個辦事處幫失業嘅人搵工。', ['冇工做嘅人', '老細', '學生'], 'finds jobs for', 'un- 係冇：冇工做嘅人，先要幫佢搵。'],
          ['*The accused* stood up and said, "I did not do it."', '被告企起身講：「唔係我做嘅。」', ['俾人告嘅人', '法官', '記者'], '"I did not do it."', '企起身話唔係嘅人：被告。']] },
        { n: '唔係人，係一類事', s: [
          ['Sailors fear *the unknown* more than the storm.', '水手驚未知嘅嘢，多過驚風暴。', ['唔知嘅事', '名人', '地圖'], 'fear', 'un- 加 known：冇人知嘅事，先得人驚。'],
          ['She did *the impossible*: she made my father dance.', '佢做到咗冇可能嘅事：令我爸爸跳舞。', ['冇可能嘅事', '家務', '功課'], 'made my father dance', '人人以為做唔到，佢做到咗。'],
          ['You are only saying *the obvious*. Of course water is wet.', '你講嘅係廢話，水梗係濕㗎啦。', ['擺到明嘅事', '祕密', '大話'], 'Of course water is wet', '人人都知嘅事，唔使講。'],
          ['Hope for the best, but prepare for *the worst*.', '抱最好嘅希望，做最壞嘅打算。', ['最壞嘅情況', '最好嘅情況', '第一名'], 'Hope for the best, but', '同 the best 相反：最壞嘅情況。'],
          ['He looked for a doctor in the village, but *in vain*. There was none.', '佢喺村入面搵醫生，但嘥晒啲工夫，一個都冇。', ['嘥晒啲工夫', '好順利', '喺車上'], 'There was none', '一個都搵唔到：白搵咗。'],
          ['*The former* is a word; the latter is only a noise.', '前者係一個字，後者只係一種聲。', ['前面講嘅嗰個', '農夫', '最後嘅嗰個'], 'the latter', '同 the latter（後者）一對：前者。']] }] },
    tx: [
      { k: 'miswd', t: '尋字啟事', from: 'THE HOUSE OF OLD WORDS', head: 'MISSING', word: 'overmorrow', tear: 'overmorrow', b: `
- Have you seen this word?=你有冇見過呢個字？
S It|V was last seen|A in some very old books.=佢最後一次出現，係喺一啲好舊嘅書入面。

S It|V means|O the day after tomorrow.=佢嘅意思係後日。
S It|V is|C quiet and useful.|S It|V is good|- with children and the old.=佢又靜又有用，同細路同老人家都夾得埋。

S Most languages|V *still*|V have|O a word like this.|- English|V lost|O it.=好多語言而家仲有咁樣嘅字，英文就整唔見咗佢。
- Now|S we|V must say|O four words|- in place of one.=而家我哋要用四個字嚟代替一個。

M If found,|V please use|O it.|V Take|O a piece of paper|- and|V *try*|O it|- on a friend|M today, tomorrow or overmorrow.=如果搵到佢，請使用。撕一張紙，今日、聽日或者後日，同朋友試用吓。`,
        w: [['still', 23, ['仍然', '靜', '從來唔'], 'English lost it', '英文冇咗，人哋就仲有：仍然。'], ['try', 8, ['試用', '審判', '喊'], 'Take a piece of paper|on a friend', '攞張紙，對住朋友用一用：試。']],
        q: [['overmorrow 係乜嘢意思？', '後日', '聽日夜晚', '前日', 2], ['點解要用四個字？', '英文冇咗嗰個字', '寫得好睇', '驚人聽唔明', 5], ['搵到嘅人要做乜嘢？', '用佢', '交俾警察', '收好佢', 6]] },
      { k: 'talk', t: '一位李先生打嚟', av: 'f1', pic: 'phone man', vo: 'fm', b: `
A>- A Mr Lee called.=有一位李先生打過電話嚟。
B>- The Mr Lee?|- The one who owns the building?=嗰位李先生？呢座大廈嘅業主？
A>- No,|- just a Mr Lee.|S He|V wants to sell|O you|O a *parrot*.=唔係，只係一位李先生。佢想賣一隻鸚鵡俾你。
B>S I|V don't need|O a parrot.=我唔需要鸚鵡。
A>- Not a parrot.|- The parrot.|S It|V speaks|O four languages.=唔係是但一隻，係嗰一隻。佢識講四種語言。
B>- Which four?=邊四種？
A>- Dutch, Arabic, Korean|- and some English.|- Mostly *rude* English.=荷蘭語、阿拉伯語、韓語，仲有少少英語，多數係污糟話。
B>V Is|S that|O the parrot from the bank?=係咪銀行嗰隻鸚鵡？
A>- The very one.=正正係嗰隻。
B>V Tell|O a Mr Lee|N that the Mr Chan is out.=同嗰位乜嘢李先生講，話呢位陳先生出咗去。`,
        w: [['parrot', 5, ['鸚鵡', '字典', '電話'], 'speaks four languages', '會學人講嘢，又可以買賣嘅動物。'], ['rude', 29, ['粗魯嘅', '有禮嘅', '好慢嘅'], 'from the bank', '佢講嘅話令佢「出咗名」：唔係好話。']],
        q: [['打電話嚟嘅係邊個？', '一個唔認識嘅李先生', '大廈業主', '銀行經理', 2], ['隻鸚鵡有乜嘢特別？', '識講四種語言', '係綠色嘅', '好平', 4], ['最後嗰句係乜嘢意思？', '佢唔想聽電話', '陳先生真係出咗去', '佢想買', 9]] },
      { k: 'mail', t: '我冇坐過監', from: 'Walter Pym', sub: 'About my job form. Please read this first.', pic: 'pen cuffs', b: `
- Dear Ms Rahman,=Rahman 女士：

S I|V made|O a small mistake|A on my job form.=我喺求職表上犯咗一個細錯。
S I|V wrote|N that I went to prison for eleven years.=我寫咗我坐咗十一年監。
S I|V *meant*|O the prison.|S I|V was|C the cook.=我嘅意思係去嗰間監獄。我係嗰度嘅廚師。

S I also|V wrote|N that I left school at forty-two.=我仲寫咗我四十二歲先離開學校。
- Again,|O the school.|S I|V cooked|A there, too.=同樣，係嗰間學校。我都係喺嗰度煮飯。

S The *article*|V is|C a very small word,|- my wife says,|- but|S it|V sits|A at the front|- and|V drives.=我太太話，冠詞係好細嘅字，但佢坐喺最前面，負責揸車。

V Could|S you|V put|O "the"|A in both places?=可唔可以請你喺兩個地方都加上 the？
S My last boss|V will tell|O you|N I am an honest man.|S He|V is|M still|A in prison.=我上一個老細會話你知，我係個老實人。佢仲喺監入面。

- Yours,|- Walter Pym=Walter Pym 敬上
- P.S.|O The prison!|S He|V runs|O it.=又及：係嗰間監獄！佢係監獄長。`,
        w: [['meant', 8, ['意思係', '唔記得咗', '買咗'], 'I made a small mistake|the prison', '寫錯咗，再講真正想講嘅。mean 嘅過去式。'], ['article', 8, ['冠詞（a、the）', '文章', '物件'], 'a very small word', '佢講嘅係一個好細嘅字，就係 the。']],
        q: [['佢喺監獄做乜嘢？', '煮飯', '坐監', '把守', 3], ['佢想對方點樣做？', '喺兩處加上 the', '打電話俾佢', '撕咗張表格', 7], ['佢上一個老細喺監獄做乜嘢？', '管理監獄', '坐監', '煮飯', 10]] },
      { k: 'news', t: '跌咗落書後面嘅字', head: 'The Word That Fell Behind the Books', pic: 'bondmaid', b: `
S The Oxford English Dictionary|V was to hold|O every word in English.=《牛津英語詞典》本來要收齊英文所有嘅字。
S It|V took|O seventy years.=佢用咗七十年先完成。
S Hundreds of people|V sent in|O words|- on small pieces of paper.=好幾百人將啲字寫喺細紙仔度寄嚟。
S The editor, James Murray,|V worked|A in an iron *hut* in his garden.|S His children|V helped to put|O the papers|A in order.=主編 James Murray 喺花園入面嘅一間鐵皮屋工作，佢啲細路幫手排好啲紙仔。

M In 1901|S someone|V *noticed*|O a hole.=1901 年，有人發現咗一個缺口。
S The word "bondmaid"|V was not|A there.|S It|V is|C an old word for a girl who is not free.=bondmaid 呢個字唔喺入面。嗰個係一個舊字，指冇自由嘅女仔。
S Its papers|V had been lost.|S They|V are said to have fallen|A behind some books.=佢張紙仔唔見咗。聽講係跌咗落幾本書後面。
S Nobody|V knows|C for sure.=冇人可以肯定。

S It|V is believed to be|O the only word|N they ever lost.=大家相信，嗰個係佢哋唯一唔見咗嘅字。
S It|V had to wait|- for the next *volume*,|M in 1933.=佢要等到 1933 年嘅下一卷先補上。`,
        w: [['hut', 5, ['細屋', '帽', '車'], 'worked in an iron|in his garden', '放喺花園入面，人可以喺入面做嘢：細屋。'], ['noticed', 23, ['發現', '補好', '跌入'], 'was not there', '少咗一個字，有人睇咗出嚟。'], ['volume', 8, ['（書嘅）一卷', '音量', '假期'], 'the next', '詞典太厚，分開一本一本：卷。']],
        q: [['大家點樣寄字嚟？', '寫喺細紙仔度', '打電話', '寫成一本書', 2], ['嗰個字點解唔見咗？', '聽講跌咗落書後面', '俾人偷走', '冇人明', 6], ['佢幾時先補返？', '1933 年', '1901 年', '七十年後', 9]] },
      { k: 'feat', t: '過關：細路自己整嘅語言', from: 'HOW WE SPEAK', head: 'The Language the Children Made', sub: 'The teachers thought it was a game. It was a language.', by: 'Paloma Reyes', pic: 'nicasign', pull: 'Nobody had taught it to them.', b: `
M Before the 1970s,|S the deaf in Nicaragua|V lived|C alone,|- one in this village, one in that.=1970 年代以前，尼加拉瓜嘅聾人各自生活，呢條村一個，嗰條村一個。
S Each family|V made up|O a few hand signs:|- eat, sleep, come.=每家人自己整幾個手勢：食、瞓、過嚟。
S There|V was|O no sign language.=當時冇手語。

M In 1977|S a school for the deaf|V opened|A in the *capital*.|S Fifty children|V came.|M By 1983|S there|V were|O four hundred.=1977 年，首都開咗一間聾人學校，嚟咗五十個細路。到咗 1983 年，有四百個。
S The teachers|V wanted|O the children|V to read lips|- and|V learn|O Spanish.|S It|V did not work.=老師想細路讀唇語、學西班牙文，但冇成功。

- But|A in the *playground* and on the bus,|S something|V was happening.=但喺操場同巴士上，有件事發生緊。
S Hands|V were moving|C fast.|S The children|V put|O their family signs|A together|- and|V made|O new ones.=啲手郁得好快。啲細路將各自屋企嘅手勢夾埋，又整啲新嘅出嚟。
S The teachers|V thought|N they were only playing.|S They|V could not understand|O a word.=老師以為佢哋只係玩緊。佢哋一個字都睇唔明。

M In 1986|S the country|V asked|O an *expert*|N to come from America.|S Her name|V was|C Judy Kegl.=1986 年，國家請咗一位美國專家嚟。佢叫 Judy Kegl。
S She|V watched|O the older children|M first.|S Their signs|V were|C simple.=佢先睇大啲嘅細路。佢哋嘅手勢好簡單。
M Then|S she|V watched|O the little ones.|S Theirs|V were|C faster, with rules of their own.=跟住佢睇細啲嘅。佢哋嘅快啲，仲有自己嘅規則。
S The young|V had taken|O a few signs|- and|V turned|O them|A into a grammar.=細啲嗰班攞咗幾個手勢，將佢哋變咗一套文法。

S No one|V had taught|O it|- to them.|S No book|V had|O it.=冇人教過佢哋，都冇一本書寫過。
S For the first time,|S people|V could watch|O a language|V being born.=有史以嚟第一次，有人可以親眼睇住一種語言誕生。`,
        w: [['capital', 8, ['首都', '大楷', '資金'], 'a school for the deaf opened', '同條村相對，係開學校嘅大城市：首都。'], ['playground', 24, ['操場', '教室', '戲院'], 'only playing', 'play 加 ground：玩嘅地方。'], ['expert', 32, ['專家', '遊客', '學生'], 'could not understand a word', '老師睇唔明，就請識嘅人嚟。']],
        q: [['老師初初想細路學乜嘢？', '讀唇語同西班牙文', '美國手語', '畫畫', 4], ['新語言喺邊度出現？', '操場同巴士', '課室', '屋企', 5], ['邊個將啲手勢變成文法？', '細啲嘅細路', '老師', '美國專家', 11]] }
    ],
    wd: [
      { n: '講邊一種話', w: ['Italian|C|意大利嘅；意大利語|She sings in Italian.|佢用意大利話唱歌。', 'Dutch|C|荷蘭嘅；荷蘭語|My boss is Dutch.|我老細係荷蘭人。', 'Portuguese|C|葡萄牙嘅；葡萄牙語|They speak Portuguese in Brazil.|巴西人講葡萄牙話。', 'Turkish|C|土耳其嘅；土耳其語|I love Turkish coffee.|我好鍾意土耳其咖啡。', 'Korean|C|韓國嘅；韓語|He is learning Korean.|佢學緊韓文。', 'Indian|C|印度嘅|We had Indian food.|我哋食咗印度菜。', 'African|C|非洲嘅|This is an African drum.|呢個係非洲鼓。', 'Arabic|O|阿拉伯語|Arabic is written from right to left.|阿拉伯文由右寫到左。'] },
      { n: '口講嘅話', w: ['verbal|C|口頭嘅；言語嘅|It was only a verbal promise.|嗰個只係口頭承諾。', 'oral|C|口嘅；口試嘅|The oral test is on Friday.|口試喺星期五。', 'vocal|C|聲嘅；直言嘅|She is vocal about her rights.|佢為自己嘅權利出聲。', 'syllable|O|音節|The word has three syllables.|呢個字有三個音節。', 'gesture|O|手勢|He made a small gesture.|佢做咗個細細嘅手勢。', 'informal|C|非正式嘅|The letter is too informal.|封信太隨便喇。', 'explicit|C|講得清楚嘅|Her answer was explicit.|佢答得好明確。', 'passive|C|被動嘅|He is passive in class.|佢上堂好被動。'] },
      { n: '書同字', w: ['alphabet|O|字母表|The alphabet has 26 letters.|字母表有 26 個字母。', 'noun|O|名詞|"Dog" is a noun.|dog 係名詞。', 'grammar|O|文法|The children made their own grammar.|啲細路整咗自己嘅文法。', 'manuscript|O|手稿|The manuscript was lost in a fire.|份手稿喺場火災入面冇咗。', 'publication|O|出版；刊物|The book is ready for publication.|本書可以出版喇。', 'index|O|索引；指數|Look it up in the index.|喺個索引度搵一搵。', 'extract|O|節錄；抽取物|Read this short extract.|讀讀呢段節錄。', 'literacy|O|識字能力|Literacy changed the village.|識字改變咗條村。'] },
      { n: '點樣搵到意思', w: ['decipher|V|解讀；睇明|Can you decipher his handwriting?|你睇唔睇得明佢啲字？', 'derived|C|源自…嘅|The word is derived from Latin.|呢個字源自拉丁文。', 'compiled|V|彙編|She compiled a list of old words.|佢編咗一張舊字清單。', 'corresponding|C|相應嘅|Find the corresponding picture.|搵出相應嘅圖。', 'conjunction|O|連接詞|"But" is a conjunction.|but 係連接詞。', 'equation|O|方程式；等式|Write the equation on the board.|將條方程式寫喺黑板度。', 'gist|O|大意|Just tell me the gist.|話我知個大意就得。', 'misread|V|讀錯|I misread the sign.|我睇錯咗嗰個牌。'] }
    ],
    gp: { t: '音樂老師太大聲？', tip: ['兩個名詞黐埋一齊，唔一定係一對', 'music teachers 係音樂老師，但 The music teachers play is too loud 就唔係。第二個名詞後面有動詞，佢就係新嘅主角，中間慳咗 that。'], s: [
      ['The music|/teachers|play|!is too loud', '啲老師播嗰啲音樂太嘈喇。', '音樂老師太嘈？', '嘈嘅係音樂。teachers play 係「老師播嘅」，中間慳咗 that。'],
      ['In this church|the glass|/windows|are made of|!is very old', '呢間教堂啲窗用嘅玻璃好舊。', '玻璃窗？', '好舊嘅係玻璃。windows are made of 講嘅係邊種玻璃。'],
      ['The English|/children|speak|!changes|every year', '細路講嘅英文年年都變緊。', '英國細路？', '變緊嘅係英文。children speak 係「細路講嘅」。'],
      ['All|the gold|/rings|are made of|!came|from the sea', '造戒指嘅金，全部嚟自大海。', '金戒指？', '嚟自大海嘅係金。rings are made of 講嘅係邊啲金。'],
      ['The paper|/birds|build nests with|!was my homework', '雀仔用嚟築巢嘅紙，係我嘅功課。', '紙整嘅雀仔？', '係功課嘅係紙。birds build nests with 講嘅係邊啲紙。'],
      ['In my office|the night|/workers|hate most|!is Sunday', '喺我公司，啲員工最憎嗰晚係星期日。', '夜班員工？', 'is Sunday 講嘅係嗰一晚。workers hate most 係「員工最憎嘅」。']] },
    vs: { t: '新嚟嘅女仔', tip: ['講出口嘅話，唔一定有聲', '用手語講嘅、寫喺紙度嘅，都係「講出口」。睇吓人哋收唔收得到。得自己知嘅，先係心入面嘅說話。'], s: [
      ['The new girl stood at the school gate with her bag.', '新嚟嗰個女仔攞住書包企喺校門口。', 0, '睇到嘅情景：作者講緊。'],
      ['So many hands! What were they all saying?', '咁多對手！佢哋都講緊乜嘢？', 2, '感嘆同問句，係個女仔心入面嘅驚訝。'],
      ['A boy asked her name with two quick signs.', '一個男仔用兩個好快嘅手勢問佢個名。', 1, 'asked：用手語問，都係講出口。'],
      ['Her name? At home she was only "you".', '佢個名？喺屋企，佢只係「你」。', 2, '佢諗起屋企，冇話俾人知：心入面嘅說話。'],
      ['She told him that she did not have one.', '佢話佢知，佢冇名。', 1, 'told him：佢答咗。'],
      ['By lunch the children had given her three.', '到咗食晏時間，啲細路已經俾咗三個名佢。', 0, '件事嘅結果：作者講緊。']] },
    gr: { t: '巴士上嘅新字', tip: ['補充名詞嘅，貼住名詞', 'who 同 that 帶住嘅一大串，講嘅係前面嗰個名詞。先搵出佢講嘅係人定係物，再放。'], b: ['the|girl|invented|a|word', '個女仔發明咗一個字。'], s: [
      ['deaf', 1, '嗰個聾嘅女仔發明咗一個字。', '點樣嘅女仔？', 'deaf 講嘅係女仔，放喺 girl 前面。'],
      ['new', [5, 1, 2], '嗰個聾嘅女仔發明咗一個新字。', '點樣嘅字？', 'new 講嘅係字，放喺 a 同 word 中間。'],
      ['that all her friends still use', 7, '嗰個聾嘅女仔發明咗一個朋友到而家仲用緊嘅新字。', '邊一個字？', 'that 一串講嘅係字，接喺 word 後面。'],
      ['On the bus home,', 0, '喺返屋企嘅巴士上，嗰個聾嘅女仔發明咗一個朋友到而家仲用緊嘅新字。', '喺邊度？', '大楷同逗號：放喺最前面。'],
      [', who had only just come to the school,', 4, '喺返屋企嘅巴士上，嗰個啱啱嚟到學校嘅聾女仔，發明咗一個朋友到而家仲用緊嘅新字。', '佢係邊個？', 'who 講嘅係人，貼喺 girl 後面。'],
      [', and then fell asleep.', 10, '喺返屋企嘅巴士上，嗰個啱啱嚟到學校嘅聾女仔，發明咗一個朋友到而家仲用緊嘅新字，跟住瞓着咗。', '之後點樣？', '另一個動作，有句號：放喺最後。']] }
  });

  /* ═════ 第 114 站 小說 ═════ */
  S(114, {
    st: { n: '小說', can: '睇得明原著小說：分得出作者嘅說話同人物心入面嘅說話', st: [118], art: 's114',
      more: ['She would buy a hat. 係佢腦入面嘅說話', 'found it hard to：it 幫後面霸位', '睇一段一隻字都冇改嘅原著（1897 年）'] },
    tr: { n: '引號隔籬嘅細動作', idea: '小說好少寫「佢好嬲」，會寫佢做咗一個細動作。唔識嗰個動作，就睇引號入面嘅說話：講嘅係乜嘢心情，動作多數係同一種心情。',
      ex: ['"Not again!" She *scowled* at the clock.', '「又嚟喇！」講嘅係唔耐煩，所以係皺住眉睥住個鐘。', '"Not again!"'],
      l: [
        { n: '面上嘅動作', s: [
          ['"Not again!" She *scowled* at the clock.', '「又嚟喇！」佢皺住眉睥住個鐘。', ['皺住眉睥', '溫柔咁笑', '輕輕咁錫'], '"Not again!"', '啲說話唔耐煩，塊面都係。'],
          ['"You did it!" He *beamed* at his son.', '「你做到咗！」佢對住個仔笑到合唔埋口。', ['笑到好燦爛', '鬧', '匿開'], '"You did it!"', '說話係開心嘅：塊面好似發光咁。'],
          ['"Is that... my hair?" She *winced* at the mirror.', '「嗰啲係……我啲頭髮？」佢對住塊鏡，塊面縮咗一縮。', ['難受到縮咗一縮', '鼓掌', '瞓着'], '"Is that... my hair?"', '見到肉酸嘅嘢：塊面會一縮。'],
          ['"Who ate my cake?" The boy *blushed* and looked at his shoes.', '「邊個食咗我個蛋糕？」個男仔面紅晒，望住自己對鞋。', ['面紅', '大笑', '跑步'], 'looked at his shoes', '唔敢擔高頭：唔好意思，面紅咗。'],
          ['"I have a plan," she said, and she *winked* at me.', '「我有個計劃。」佢講完，同我單咗吓眼。', ['單眼', '打喊露', '轉身'], '"I have a plan,"', '有祕密想同你分享：單眼。'],
          ['"Five more minutes of this?" He *yawned* at the back of the room.', '「仲有五分鐘？」佢喺間房後面打喊露。', ['打喊露', '唱歌', '舉手'], '"Five more minutes of this?"', '悶得想走：打喊露。']] },
        { n: '手同身體', s: [
          ['"I don\'t know. Maybe." He *shrugged*.', '「我唔知，可能啦。」佢縮一縮膊頭。', ['聳肩', '拍手', '跪低'], '"I don\'t know. Maybe."', '唔知、無所謂：縮膊頭。'],
          ['"Enough!" She *slammed* the book on the table.', '「夠喇！」佢將本書大力拍落張枱度。', ['大力咁放', '輕輕咁放', '打開'], '"Enough!"', '嬲嗰陣，放嘢會好大聲。'],
          ['"Don\'t let go," the child said, and *clutched* his sleeve.', '「唔好放手。」個細路講住，捉實佢隻衫袖。', ['捉實', '剪開', '洗'], '"Don\'t let go,"', '驚人走：隻手就捉實。'],
          ['"It\'s nothing," he said, but his hands *trembled*.', '「冇事。」佢話，但對手震緊。', ['手震', '好暖', '鼓掌'], 'but', '口講冇事，but 後面相反：手震。'],
          ['"Is anyone there?" She *crept* to the door.', '「有冇人呀？」佢靜靜雞行到門口。', ['靜靜雞、慢慢咁行', '跳住走', '跑'], '"Is anyone there?"', '唔知門外係邊個：會行得好輕。'],
          ['"We won!" They *flung* their hats into the air.', '「我哋贏咗！」佢哋將啲帽拋上天。', ['用力拋', '戴上', '縫好'], '"We won!"|into the air', '贏咗，啲帽飛上天：大力一拋。']] }] },
    tx: [
      { k: 'manus', t: '小說第一頁，編輯有嘢講', from: 'DRAFT 9', head: 'Chapter One', by: 'Hugo Wren', heads: ['Too much weather!', 'Good. Who is she?', 'YES. Keep this.', 'No snakes, please.'], b: `
S It|V was|C a dark night.|S It|V was|C also a wet night.|S The rain|V rained.=嗰晚好黑，嗰晚都好濕。雨落緊雨。

S A woman|V stood|A at the door of the hotel.|S Her coat|V *dripped*|A on the carpet.=一個女人企喺旅館門口，佢件褸啲水滴落張地氈度。

S Room 9.|S She|V would ask for|O Room 9.|S They|V would not remember|O her.=九號房。佢會要九號房。佢哋唔會記得佢。
V Would|S they?|- No.|S It|V was|O thirty years|M ago.=會唔會？唔會。已經三十年喇。

- "Name?"|S said|S the man.|S He|V did not look up.|M Then|S a snake|V fell|A from the lamp.=「名字？」個男人冇擔高頭。呢個時候，一條蛇由盞燈跌咗落嚟。
S He|V found it|C hard|N to stay *calm*.=佢覺得好難保持冷靜。`,
        w: [['dripped', 110, ['滴水', '燃燒', '跳舞'], 'a wet night|on the carpet', '濕嘅褸，掂到地氈：滴水。'], ['calm', 92, ['冷靜', '大聲', '飢餓'], 'a snake fell from the lamp', '有蛇跌落嚟，好難做到嘅係：唔慌。']],
        q: [['編輯覺得第一段點樣？', '寫天氣寫得太多', '寫得最好', '太短', 0], ['邊一段係女人心入面嘅說話？', '九號房嗰一段', '落雨嗰一段', '有蛇嗰一段', 2], ['編輯想刪咗乜嘢？', '嗰條蛇', '嗰個女人', '九號房', 4]] },
      { k: 'talk', t: '第三章仲未有人死', av: 'granny', pic: 'book pen', vo: 'fm', b: `
A>S I|V read|O your novel.|S Nobody|V dies|M before page 200.=我睇咗你本小說，頭兩百頁都冇人死。
B>- It's a love story.=呢個係愛情故事。
A>S It|V occurred to|O me|N that someone could die of love.=我諗過，可以有人為愛而死。
B>- Nobody dies of love.=冇人會為愛而死。
A>- Have you met my readers?|S They|V take it|C for granted.=你有冇見過我啲讀者？佢哋覺得係理所當然㗎。
B>- What about a *funeral*?|- A small one.=咁不如嚟個喪禮？細細哋嘅。
A>- Whose?=邊個嘅？
B>- The cat's.=貓嘅。
A>- No!|S You|V can't kill|O a cat.|S They|V would *burn*|O my office.=唔得！唔可以殺隻貓，佢哋會燒咗我個寫字樓。
B>- The husband, then.=咁就老公啦。
A>- Perfect.|S Nobody|V will mind.=好極，冇人會介意。`,
        w: [['funeral', 23, ['葬禮', '派對', '訂婚'], 'dies of love', '編輯想有人死，作者就讓步：搞喪事。'], ['burn', 22, ['燒掉', '執屋', '租'], 'You can\'t kill a cat', '殺咗隻貓，讀者會好嬲：燒咗佢。']],
        q: [['編輯覺得本小說爭咗乜嘢？', '有人死', '愛情', '一隻貓', 0], ['點解唔可以殺隻貓？', '讀者會好嬲', '貓太貴', '佢驚貓', 8], ['最後決定邊個要死？', '老公', '貓', '編輯', 9]] },
      { k: 'letter', t: '第二十七封拒絕信', from: 'Marlowe & Finch, Publishers', sub: 'Your novel "The Long Soup"', pic: 'box letter', b: `
- Dear Mr Wren,=Wren 先生：

- Thank you for your novel.|S It|V arrived|M on Monday|A in three boxes.=多謝你本小說。佢星期一送到，一共三箱。
S I|V must make it|C clear|N that I read every page.=我要講清楚，我每一頁都睇過。
S My wife|V found it|C *odd*|N that I was laughing at two in the morning.=我太太覺得奇怪，我點解會喺半夜兩點大笑。
M Then|S I|V remembered|N it was not a funny book.=跟住我先記起，呢本唔係搞笑書。

S We|V cannot print|O it.|S Nobody|V can carry|O it.=我哋唔可以出版。冇人搬得郁。
- But|S one page|V *stayed with*|O me.|- Page 611,|- the girl and the bus ticket.=但有一頁我一直都記住：第 611 頁，個女仔同張車飛。
V Throw away|O the other nine hundred|- and|V send|O me|O that girl.=將其餘九百頁掉咗佢，將個女仔寄俾我。

- Yours, and still laughing,=仲笑緊嘅
- Conrad Finch=Conrad Finch 敬上`,
        w: [['odd', 8, ['奇怪', '單數', '好食'], 'laughing at two in the morning', '半夜兩點大笑，太太覺得：奇怪。'], ['stayed with', 17, ['唔會忘記', '住喺一齊', '俾錢俾'], 'Page 611', '一頁書唔會同你住：係留喺個心度。']],
        q: [['點解唔可以出版嗰本小說？', '太長太重', '太搞笑', '寄失咗', 5], ['佢最鍾意邊一部分？', '女仔同車飛嗰頁', '第一章', '最後一頁', 6], ['佢想作者點樣做？', '只寫嗰個女仔', '再寫九百頁', '唔好再寫', 7]] },
      { k: 'news', t: '嗰道唔准整嘅門', head: 'The Door That Was Never Mended', pic: 'austendoor', b: `
M From 1809|S Jane Austen|V lived|A in a house in the village of Chawton.=由 1809 年起，珍‧奧斯汀住喺喬頓村嘅一間屋入面。
S She|V wrote|O her novels|A at a small table,|A in a room where people came and went.=佢喺一張細枱上寫小說，嗰個房成日有人出出入入。
S Her first book|V said|O only|- "By a Lady".=佢第一本書嘅作者，只寫住「一位女士」。

M Long after she died,|S her nephew|V told|O a story.=佢死後好耐，佢個姪講咗一個故事。
S One door|V made|O a noise|M whenever it opened.=有一道門，每次打開都會有聲。
S She|V asked|N that it not be mended.=佢要求唔好整返好佢。
S It|V told|O her|N that someone was coming.|S She|V wrote|- on small pieces of paper,|S he said,|N so that she could hide them *quickly*.=道門會話佢知有人嚟。佢話，佢用細張嘅紙寫，咁就可以好快收埋。

V Is|S it|C true?|S Not everyone|V thinks|O so.|S Her family|V knew|N she was writing.=係咪真㗎？唔係人人都咁諗。佢屋企人知佢寫緊嘢。
- Even so,|S the door|V is|M still|A there,|- and|S it|V is|M still|V allowed|V to *creak*.=就算係咁，嗰道門仲喺度，而且仲由得佢吱吱聲。`,
        w: [['quickly', 29, ['好快咁', '好貴地', '大聲咁'], 'someone was coming|hide them', '有人嚟，就要快快收埋。'], ['creak', 66, ['吱吱聲', '打開', '冧低'], 'made a noise whenever it opened', '嗰道門會發出嘅聲。讀出嚟都好似。']],
        q: [['佢點解唔俾人整道門？', '把聲話佢知有人嚟', '整返太貴', '鍾意嗰聲', 6], ['故事係邊個講嘅？', '佢個姪', '佢自己', '佢啲讀者', 3], ['係咪人人都信呢個故事？', '唔係', '係', '冇人提過', 7]] },
      { k: 'feat', t: '過關：一對絲襪（原著）', from: 'FROM A REAL BOOK, 1897', head: 'A Pair of Silk Stockings', sub: 'Lines from the story. Not one word has been changed.', by: 'Kate Chopin', pic: 'silkstock', pull: 'What a very small parcel it was!', b: `
S Little Mrs. Sommers|M one day|V found|O herself|C the unexpected *possessor* of fifteen dollars.=有一日，身材嬌細嘅 Sommers 太太發現自己意外擁有咗十五蚊。
S She|V did not wish to act|D *hastily*,|V to do|O anything she might afterward regret.=佢唔想衝動，做咗啲日後會後悔嘅事。

S Mag|V should have|O another gown.=Mag 應該有條新裙。
- And still|S there|V would be left|O enough for new stockings|- — two pairs apiece —|- and|O what darning|S that|V would save|M for a while!=仲會淨返夠錢買新襪，每人兩對，有排唔使補襪喇！
S She|V would get|O caps|- for the boys|- and|O sailor-hats|- for the girls.=佢要買鴨嘴帽俾啲仔，買水手帽俾啲女。

- But|M that day|S she|V was|C a little faint and tired.=但嗰日，佢有啲頭暈，又攰。
S She|V wore|O no gloves.=佢冇戴手套。
S She|V looked down to see|N that her hand lay upon a pile of silk stockings.=佢低頭一睇，原來自己隻手擺咗喺一疊絲襪上面。

- "Do you think|S there|V are|O any eights-and-a-half|A among these?"=「呢度面有冇八號半嘅？」
S There|V were|O any number of eights-and-a-half.=八號半嘅多到極。
C What a very small parcel|S it|V was!=嗰包真係好細呀！

S She|V was not thinking|D at all.=佢完全冇諗嘢。
C How good|V was|S the touch of the raw silk|- to her flesh!=啲絲貼住皮膚嘅感覺幾好呀！

S She|V was|C very hungry.|S There|V was|O a restaurant|A at the corner.=佢好餓。街角有一間餐廳。
S The price of it|V made|O no difference.=價錢幾多，都無所謂。

S The play|V was|C over,|S the music|V *ceased*,|S the crowd|V filed out.|S It|V was|C like a dream ended.=齣戲做完，音樂停咗，啲人一個接一個走。就好似夢醒咗咁。
S Mrs. Sommers|V went|A to the corner|- and|V waited|- for the cable car.=Sommers 太太行到街角等電車。

S A man with keen eyes, who sat opposite to her,|V seemed to like|O the study of her small, pale face.=一個眼利、坐喺佢對面嘅男人，好似好鍾意打量佢嗰塊蒼白嘅細塊面。
S It|V puzzled|O him|N to decipher what he saw there.=佢睇唔透嗰塊面寫住乜嘢。
M In truth,|S he|V saw|O nothing|- — unless|S he|V were|C wizard enough|N to detect a poignant wish, a powerful *longing* that the cable car would never stop anywhere, but go on and on with her forever.=其實佢乜嘢都冇見到，除非佢係個巫師，可以睇出一個辛酸嘅心願，一種強烈嘅渴望：希望呢架電車永遠唔好停，就咁載住佢一路一路行落去。`,
        w: [['possessor', 48, ['擁有者', '教授', '賊仔'], 'fifteen dollars', 'possess 係擁有，-or 係人：有咗十五蚊嘅人。'], ['hastily', 106, ['匆忙地', '快樂地', '平地'], 'might afterward regret', '做得太快，事後會後悔。'], ['ceased', 24, ['停止', '開始', '變大聲'], 'The play was over', '齣戲完咗，啲人走咗，音樂都停咗。'], ['longing', 57, ['渴望', '長度', '行李'], 'wish|never stop anywhere', '同 wish 一齊，話佢好想架電車永遠唔停。']],
        q: [['佢初初打算點使嗰十五蚊？', '買嘢俾細路', '自己食飯', '去睇戲', 4], ['點解佢隻手會掂到絲襪？', '冇戴手套，攰咗放低隻手', '想偷', '店員叫佢摸', 7], ['佢喺架電車度嘅心願係乜嘢？', '架車永遠唔好停', '快啲返屋企', '嗰個男人同佢講嘢', 19]] }
    ],
    wd: [
      { n: '書嘅種類', w: ['genre|O|類型；體裁|What genre is this book?|呢本書屬於邊一類？', 'narrative|O|敘事；故事|The narrative moves slowly.|故事進展得好慢。', 'sequel|O|續集|The sequel is better.|續集更好睇。', 'saga|O|長篇家族故事|It is a family saga in nine books.|嗰個係九本嘅家族長篇。', 'trilogy|O|三部曲|This is the end of the trilogy.|呢個係三部曲嘅結局。', 'commentary|O|評論；旁述|I read the commentary first.|我先讀評論。', 'illustration|O|插圖|The illustrations are by her son.|啲插圖係佢個仔畫嘅。', 'prologue|O|序幕|Do not skip the prologue.|唔好跳過序幕。'] },
      { n: '人物嘅心情', w: ['darling|S|親愛嘅|Good night, darling.|晚安，親愛嘅。', 'misery|O|痛苦；悲慘|The rain added to his misery.|落雨令佢仲難受。', 'unhappy|C|唔開心嘅|She was rich and unhappy.|佢有錢，但唔開心。', 'longing|O|渴望|He looked at the sea with longing.|佢好渴望咁望住個海。', 'adorable|C|得意到極嘅|What an adorable baby!|幾得意嘅BB！', 'pathetic|C|可憐嘅；差勁嘅|It was a pathetic excuse.|嗰個藉口好差勁。', 'fond|C|鍾意嘅|She is fond of old songs.|佢鍾意老歌。', 'dislike|V|唔鍾意|I dislike sad endings.|我唔鍾意悲劇結局。'] },
      { n: '小說愛用嘅細字', w: ['utterly|D|完全地|He was utterly alone.|佢完全孤單一人。', 'altogether|D|完全；總共|That is another matter altogether.|嗰樣完全係另一回事。', 'nonetheless|D|就算咁|It was late. Nonetheless, she went.|好夜喇，但佢都係去咗。', 'consequently|D|所以|He lied. Consequently, nobody trusts him.|佢講大話，所以冇人信佢。', 'whatsoever|D|任何都（唔）|I have no money whatsoever.|我一個仙都冇。', 'mere|C|只不過係|He was a mere child.|佢只不過係個細路。', 'hastily|D|匆忙地|She hastily closed the letter.|佢急急腳摺埋封信。', 'scarcely|D|差唔多唔|She could scarcely breathe.|佢差啲唞唔到氣。'] },
      { n: '人同人之間', w: ['admire|V|欣賞；敬佩|I admire her courage.|我好佩服佢嘅勇氣。', 'communicate|V|溝通|They communicate by letter.|佢哋用書信溝通。', 'recognition|O|認出；認同|There was no recognition in his eyes.|佢個眼神，冇認出佢。', 'appreciation|O|欣賞；感謝|Here is a gift in appreciation.|送上禮物，以表謝意。', 'occasion|O|場合|She kept the dress for a special occasion.|佢留返嗰條裙，等特別場合。', 'suggestion|O|建議|Do you have a better suggestion?|你有冇更好嘅建議？', 'forehead|O|額頭|He kissed her forehead.|佢錫咗吓佢個額頭。', 'parcel|O|包裹|The parcel was very small.|個包裹好細。'] }
    ],
    gp: { t: '最後一章嘅陷阱', tip: ['五種陷阱，全部都嚟晒', '少咗逗號、慳咗 that、-ed 扮動作、名詞變動詞、兩個名詞黐埋一齊。一覺得解唔通，就退返去搵嗰個停頓。'], s: [
      ['While|she|was writing|/the letter|!arrived', '佢寫緊嘢嗰陣，封信到咗。', '佢寫緊封信？', '到咗嘅係信，所以 the letter 係新主角。'],
      ['She|knew|/the man|!was lying', '佢知嗰個男人講緊大話。', '佢識嗰個男人？', 'was lying 講嘅係男人：knew 後面慳咗 that。'],
      ['The woman|handed|the letter|in the rain|/burned|it', '喺雨入面收到信嗰個女人，燒咗封信。', '個女人交封信出去？', 'burned 先係佢做嘅事：handed the letter 係「有人交封信俾佢」。'],
      ['The old|/train|!the young', '老一輩訓練後生仔。', '舊火車？', 'train 係動詞：訓練。The old 係老一輩。'],
      ['In this book|the love|/stories|need|!is missing', '呢本書入面，故事需要嗰份愛唔見咗。', '愛情故事？', '唔見咗嘅係愛。stories need 係「故事需要嘅」。'],
      ['Long before|he|left|/the room|!was|empty', '早喺佢走之前，房已經空喇。', '佢離開間房？', '空咗嘅係間房，所以 the room 開始新一段。']] },
    vs: { t: '執到嘅十五蚊', tip: ['原著小說，就係咁寫', '作者唔寫「佢諗」，直接寫 She would buy…。時間仍然係過去式，口氣就係佢嘅。分得出嚟，就讀得明真正嘅小說。'], s: [
      ['Dora found the money in the pocket of an old coat.', 'Dora 喺一件舊褸嘅袋度搵到啲錢。', 0, '發生咗嘅事：作者講緊。'],
      ['Fifteen dollars! She would buy shoes for the boys.', '十五蚊！佢要買鞋俾啲仔。', 2, '感嘆加 would：係佢腦入面嘅打算。'],
      ['The girl in the shop said that the hat was the last one.', '舖頭個女仔話，嗰頂係最後一頂帽。', 1, 'said：個女仔開口講咗。'],
      ['The boys had shoes, really. Old ones, but shoes.', '啲仔其實有鞋。舊係舊，但都係鞋。', 2, '佢說服緊自己，冇講出口：心入面嘅說話。'],
      ['She told the girl that she did not need a box.', '佢同個女仔講，唔使盒喇。', 1, 'told：佢講咗出口。佢買咗！'],
      ['On the bus a small woman in a red hat was smiling.', '架巴士度，一個戴紅帽嘅細粒女人笑緊。', 0, '由出面望住佢：作者又返嚟咗。']] },
    gr: { t: '三十年前嘅信', tip: ['你已經識寫小說嘅長句', '每加一節，都問佢答乜嘢：幾時？邊一封？點樣？之後呢？砌完之後，由頭到尾讀一次。'], b: ['she|opened|the|letter', '佢打開咗封信。'], s: [
      ['old', 3, '佢打開咗封舊信。', '點樣嘅信？', 'old 講嘅係信，放喺 the 同 letter 中間。'],
      ['that she had carried for thirty years', 5, '佢打開咗嗰封帶喺身邊三十年嘅舊信。', '邊一封信？', 'that 一串講嘅係信，接喺 letter 後面。'],
      ['When the house was quiet,', 0, '間屋靜返落嚟之後，佢打開咗嗰封帶喺身邊三十年嘅舊信。', '幾時？', '大楷同逗號：放喺最前面。'],
      ['and read it twice', 7, '間屋靜返落嚟之後，佢打開咗嗰封帶喺身邊三十年嘅舊信，讀咗兩次。', '打開之後呢？', 'and 加另一個動作，接喺最後。'],
      ['carefully', [2, 3, 8, 7], '間屋靜返落嚟之後，佢小心咁打開咗嗰封帶喺身邊三十年嘅舊信，讀咗兩次。', '點樣打開？', 'carefully 講點樣打開，放喺 opened 前面。'],
      [', laughing until she cried.', 9, '間屋靜返落嚟之後，佢小心咁打開咗嗰封帶喺身邊三十年嘅舊信，讀咗兩次，笑到喊咗出嚟。', '同時點樣？', '-ing 講同一時間做緊嘅嘢，有句號：放喺最後。']] }
  });
})(window.ENG_ROUTE);
