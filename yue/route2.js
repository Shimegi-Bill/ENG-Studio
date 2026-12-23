/* ENG Studio 第二程教材：第 7–12 站、估字第 7–12 招、閱讀 30 篇、字庫 24 組
   格式同 route.js 一樣（句型 11–16 喺 data.js）。全部原創；人名、公司、電話都係虛構。
   文件多咗五款：shop 網購頁／評語（price 價錢、star 星、who 邊個寫）、pass 車票（cells 三格）、
   label 藥盒、pin 街招、story 故事書。
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序 */
(R => {
  const stations = [
    { n: '網購', can: '自己睇貨品頁、評語，買得啱、退得到。', st: [11], art: 's7',
      more: ['邊部平啲、邊部抵啲', '人哋寫嘅評語係好定差', '冇貨、換貨、退錢點搞'] },
    { n: '旅行', can: '去到外國，車票、機場、酒店都搞得掂。', st: [12], art: 's8',
      more: ['班機遲咗，下一步去邊', '酒店評語睇得出好壞', '睇得明朋友寄嚟嘅遊記'] },
    { n: '健康', can: '藥盒、診所單張、醫生講嘅嘢，睇得明先放心。', st: [13], art: 's9',
      more: ['一日食幾多粒、幾時唔好食', '做手術之前要準備乜', '分得出「一定要」同「最好」'] },
    { n: '工作', can: '睇得出同事、老細客氣說話後面真正想點。', st: [14], art: 's10',
      more: ['客氣咁話你「唔得」', '會議紀錄、請人廣告', '評語入面讚同彈'] },
    { n: '新聞', can: '睇英文新聞，捉到邊個、乜事、點解。', st: [15], art: 's11',
      more: ['標題縮咗嘅字睇得明', '好長嘅主角都搵到動詞', '贊成同反對兩邊點講'] },
    { n: '故事', can: '讀完一個英文故事，連冇講出嚟嘅嘢都明。', st: [16], art: 's12',
      more: ['邊個同邊個講咗乜', '人物嘅心情', '個故事其實想講乜'] }
  ];

  /* ───── 估字第 7–12 招 ───── */
  const tricks = [
    { n: '一齊睇', idea: '兩、三個細字黐埋，意思會變。唔好逐個字解，要成嚿睇。',
      ex: ['The milk has *run out*. Can you buy some?', 'run（跑）＋ out（出）一齊 ＝ 用晒。', 'Can you buy some'],
      l: [
        { n: '動詞拖住細字', s: [
          ['Please *turn down* the music. The baby is sleeping.', '請較細聲啲音樂，BB 瞓緊覺。', ['較細聲', '轉左', '關門'], 'music|The baby is sleeping', 'turn（轉）＋ down（低）：將聲音轉低。'],
          ['I *ran into* an old friend at the market.', '我喺街市撞見個老朋友。', ['撞見', '追住', '激嬲'], 'an old friend|at the market', '唔係真係跑：ran into ＋人 ＝碰巧見到。'],
          ['The lift *broke down*, so we took the stairs.', '𨋢壞咗，所以我哋行樓梯。', ['壞咗', '落到地下', '好快到'], 'so we took the stairs', 'break（爛）＋ down：機器壞咗，停咗。'],
          ['Can you *look after* my dog this weekend?', '呢個週末可唔可以幫我睇住隻狗？', ['照顧', '望住後面', '搵'], 'my dog|this weekend', 'look（望）＋ after：睇住佢，即係照顧。'],
          ['He *gave up* smoking last year. He feels much better now.', '佢舊年戒咗煙，而家覺得好好多。', ['停止、戒咗', '開始', '送咗俾人'], 'feels much better now', 'give up ＋做緊嘅事 ＝唔再做。'],
          ['Hurry! The shop will *run out of* bread.', '快啲！間舖啲麵包就快賣晒。', ['冇晒', '跑出去買', '整多啲'], 'Hurry', 'run out of ＝用晒、賣晒。所以要快。']
        ] },
        { n: '兩個名詞砌埋', s: [
          ['Please write your *delivery address* here.', '請喺度寫低你嘅送貨地址。', ['送貨嘅地址', '地址嘅送貨', '舖頭嘅電話'], 'write your', '最尾嗰個字先係主角：address（地址）。前面講邊種地址。'],
          ['I lost my *car key* in the park.', '我喺公園唔見咗條車匙。', ['架車嘅鎖匙', '用鎖匙開嘅車', '停車場'], 'lost', '主角係 key（鎖匙）。car 話你知係邊種。'],
          ['The *customer service desk* is on the second floor.', '客戶服務台喺二樓。', ['幫客人嘅服務台', '買枱嘅客人', '二樓嘅客人'], 'is on the second floor', '由尾睇返轉頭：desk（枱）← service（服務）← customer（客人）。'],
          ['Check the *size chart* before you order.', '落單之前睇吓尺碼表。', ['尺碼表', '最大個碼', '價錢牌'], 'before you order', 'chart ＝表。size chart ＝寫住尺碼嘅表。'],
          ['Please bring a *passport photo*.', '請帶一張護照相。', ['護照用嘅相', '影低本護照', '護照套'], 'bring', '主角係 photo（相），唔係 passport。'],
          ['The *staff car park* is behind the building.', '員工停車場喺座樓後面。', ['員工用嘅停車場', '停車場嘅員工', '員工架車'], 'is behind the building', '喺座樓後面嘅係一個地方：car park。']
        ] }
      ] },
    { n: '一字兩義', idea: '好多簡單字有第二個意思。你識嗰個解唔通，就睇隔籬係講緊乜。',
      ex: ['There is a *charge* of $20 for a bag.', '唔係「充電」。後面有 $20，即係「收費」。', 'of $20'],
      l: [
        { n: '你以為識嘅字', s: [
          ['I would like to *book* a table for two.', '我想訂一張兩人枱。', ['訂位', '一本書', '睇書'], 'a table for two', '前面有 to，book 就係動作：訂。'],
          ['There is a $50 *fine* for smoking here.', '喺度食煙罰 $50。', ['罰款', '幾好', '好幼'], '$50|smoking', '有銀碼，又係食煙：罰款。'],
          ['Do you have any *change* for the bus?', '你有冇散紙搭巴士？', ['散紙', '改變', '換衫'], 'for the bus', '搭巴士要用嘅，就係散紙。'],
          ['Take a *light* jacket. It is not very cold.', '帶件薄褸啦，唔係好凍。', ['薄', '燈', '光猛'], 'jacket|not very cold', '講件褸，又唔凍：輕、薄。'],
          ['He is a very *kind* man. He helps everyone.', '佢好好人，個個都幫。', ['好人', '種類', '細路'], 'He helps everyone', 'kind 可以係「種類」。講人就係「好心」。'],
          ['Turn *right* at the bank.', '喺銀行嗰度轉右。', ['右邊', '正確', '即刻'], 'Turn|at the bank', 'right 可以係「啱」。講轉彎，就係「右」。']
        ] },
        { n: '去街旅行用', s: [
          ['The *present* price is $80. It was $100 last year.', '而家嘅價錢係 $80，舊年係 $100。', ['而家嘅', '禮物', '出席'], 'last year', '同「舊年」比，present 就係「而家」。'],
          ['We need to *catch* the 8:15 train.', '我哋要趕八點十五分班火車。', ['趕搭', '捉住', '接波'], '8:15 train', '捉唔到火車㗎：catch a train ＝趕搭。'],
          ['Is this seat *free*?', '呢個位有冇人坐？', ['冇人坐', '唔使錢', '自由'], 'this seat', '問個位，free 就係「吉」，唔係「免費」。'],
          ['The bus *leaves* at nine.', '巴士九點開。', ['開出', '啲樹葉', '留低'], 'The bus|at nine', '巴士後面、時間前面，係動作：開走。'],
          ['Please *watch* your bag at the station.', '喺車站請睇住你個袋。', ['睇住', '手錶', '睇戲'], 'your bag|at the station', '前面有 Please，即係叫你做：看管住。'],
          ['Your room is on the top *floor*.', '你間房喺頂樓。', ['樓層', '地板', '花'], 'room|top', 'floor 可以係「地板」。有 top，就係「層」。']
        ] }
      ] },
    { n: '佢係邊個', idea: '見到 it、they、this 就停一停，望返上一句，搵返佢指住邊個。',
      ex: ['I bought a phone, but *it* was broken.', 'it 指返前面嗰部 phone。', 'a phone'],
      l: [
        { n: 'it 同 they', s: [
          ['Take an umbrella. *It* is raining.', '帶把遮啦，落緊雨。', ['天氣', '把遮', '你'], 'is raining', '講天氣、時間，英文用 it 頂住個主角位，唔係指前面把遮。'],
          ['The boxes are heavy. Please don\'t lift *them* alone.', '啲箱好重，唔好自己一個人搬。', ['啲箱', '啲客人', '啲燈'], 'The boxes', 'them 係好多樣嘢。前面得啲箱係好多個。'],
          ['My phone fell on my foot, and *it* still hurts!', '電話跌落我隻腳度，到而家仲痛！', ['隻腳', '部電話', '塊地板'], 'my foot|hurts', '電話唔會痛：it 係隻腳。'],
          ['The shop sent me two lamps. *One* was broken.', '間舖寄咗兩盞燈俾我，有一盞爛咗。', ['其中一盞燈', '其中一間舖', '我自己'], 'two lamps', '兩盞之中嘅一盞。'],
          ['Workers asked for more pay, but the company said no. *They* stopped work today.', '員工要求加人工，公司話唔得。佢哋今日停工。', ['啲員工', '間公司', '啲客人'], 'Workers|stopped work', '邊個會停工？係員工。'],
          ['Put the milk back in the fridge or *it* will go bad.', '將啲奶放返入雪櫃，唔係會壞。', ['啲奶', '個雪櫃', '你'], 'the milk|go bad', '會變壞嘅係奶。']
        ] },
        { n: 'this、that、one', s: [
          ['He never says thank you. *That* makes me angry.', '佢從來唔講多謝，呢樣嘢令我好嬲。', ['佢唔講多謝', '佢呢個人好高', '我好嬲'], 'never says thank you', 'That 可以指返成句：佢唔講多謝呢件事。'],
          ['Don\'t take the black bag. Take the blue *one*.', '唔好攞黑色個袋，攞藍色嗰個。', ['袋', '褸', '人'], 'the black bag', 'one 頂替咗 bag，唔使講多次。'],
          ['Turn off the light and lock the door. *This* is very important.', '熄燈同鎖門，呢樣好緊要。', ['熄燈同鎖門', '盞燈好靚', '道門好重'], 'Turn off the light and lock the door', 'This 指返啱啱講嘅兩件事。'],
          ['My flat is smaller than *yours*.', '我層樓細過你嗰層。', ['你層樓', '你本人', '你間公司'], 'My flat', 'yours ＝ your flat。同樣嘢先可以比。'],
          ['She lived in Japan for ten years. Her son was born *there*.', '佢喺日本住咗十年，個仔喺嗰度出世。', ['日本', '屋企', '醫院'], 'in Japan', 'there 指返前面嗰個地方。'],
          ['We met in 2010. I was a student *then*.', '我哋 2010 年識，嗰陣我係學生。', ['2010 年', '今年', '之後'], 'in 2010', 'then 指返前面嗰個時間。']
        ] }
      ] },
    { n: '聽語氣', idea: '英文好客氣，壞消息同命令都講得好軟。睇後面嗰句，先係真正意思。',
      ex: ['*Unfortunately*, your room is not ready.', '一見 Unfortunately，後面就係壞消息。', 'is not ready'],
      l: [
        { n: '客氣咁話唔得', s: [
          ['*I\'m afraid* the doctor is not here today.', '唔好意思，醫生今日唔喺度。', ['唔好意思', '我好驚', '我好開心'], 'is not here', '唔係驚：係客氣咁講壞消息。'],
          ['*We regret that* the 9 p.m. show has been cancelled.', '好抱歉，九點嗰場取消咗。', ['好抱歉', '好高興', '我哋記得'], 'has been cancelled', '取消係壞消息，前面就係道歉。'],
          ['That is an interesting idea, but *let\'s think about it*.', '呢個主意幾得意，不過諗吓先。', ['暫時唔做住', '即刻去做', '諗到喇'], 'but', '讚完有個 but：客氣咁話「未得」。'],
          ['Your work is good. *However*, it was two days late.', '你做得好，不過遲咗兩日。', ['不過（後面先係重點）', '所以', '仲有'], 'two days late', 'However 後面先係老細真正想講嘅嘢。'],
          ['Thank you for coming. We will *keep your CV on file*.', '多謝你嚟。我哋會保留你份 CV。', ['今次未請到你', '你聽日返工', '你唔見咗份 CV'], 'Thank you for coming', '請到你就會講幾時返工。淨係話留低份 CV，即係今次唔請。'],
          ['*I wish I could*, but I have to work on Sunday.', '我都想，不過星期日要返工。', ['我去唔到', '我一定去', '我想返工'], 'but I have to work', 'I wish I could ＝想，但係做唔到。']
        ] },
        { n: '客氣咁叫你做', s: [
          ['*Could you* send me the file by noon?', '可唔可以中午前將個檔案傳俾我？', ['叫你做', '問你識唔識', '話佢做咗'], 'by noon', '有時限，唔係問你識唔識：係叫你做。'],
          ['*Would you mind* closing the window? I\'m cold.', '可唔可以閂窗？我好凍。', ['請你幫手', '問你嬲唔嬲', '叫你唔好閂'], 'I\'m cold', '佢凍，所以想你閂窗。'],
          ['*You may want to* bring a jacket. The cinema is very cold.', '最好帶件褸，戲院好凍。', ['最好', '你唔准', '你已經'], 'is very cold', '客氣咁俾建議：最好帶。'],
          ['*Kindly* pay before 5 p.m., or we will close your order.', '請五點前俾錢，唔係就取消你張單。', ['請', '好心人', '慢慢'], 'or we will close your order', '後面有後果，即係一定要做。Kindly ＝請。'],
          ['*It would be great if* you could finish this today.', '如果你今日做得完就好喇。', ['想你今日做完', '你做得好叻', '唔使做'], 'finish this today', '講到好軟，其實係想你今日交。'],
          ['Visitors *are asked to* wait outside.', '訪客請喺外面等。', ['要（客氣講法）', '問問題', '已經'], 'wait outside', '唔係「俾人問」：係客氣咁話你要點做。']
        ] }
      ] },
    { n: '縮短咗', idea: '通告同標題慳位，會將字縮短、拎走 the 同 is。補返落去就睇得明。',
      ex: ['Meeting at 3, Room 5. Reply *ASAP*.', 'as soon as possible ＝ 越快越好。', 'Reply'],
      l: [
        { n: '縮寫', s: [
          ['*Max.* 4 people in this lift.', '呢部𨋢最多 4 個人。', ['最多', '最少', '大約'], '4 people', 'maximum 縮短 ＝最多。'],
          ['Lunch $90 *incl.* a drink.', '午餐 $90，包一杯飲品。', ['包', '唔包', '或者'], 'a drink', 'incl. ＝ including，包埋。'],
          ['The time of the party is *TBC*. We will tell you soon.', '派對時間未定，我哋好快話你知。', ['未確定', '取消咗', '好早'], 'We will tell you soon', 'to be confirmed ＝等確定。'],
          ['Flat for rent. No agents. Call Ho *re* viewing.', '有樓出租，中介免問。睇樓請打俾何生。', ['關於', '再一次', '唔好'], 'Call|viewing', 're ＝ about。email 標題成日見。'],
          ['Open daily *exc.* Mon.', '每日開，星期一除外。', ['除咗', '包括', '直到'], 'Open daily', 'exc. ＝ except，除咗。Mon. ＝ Monday。'],
          ['Bring a pen, paper, *etc.*', '帶支筆、紙咁上下。', ['等等', '唔使帶', '一定'], 'a pen, paper', '列完一堆嘢，尾加 etc. ＝等等。']
        ] },
        { n: '標題短字', s: [
          ['Police *probe* bank fire', '警方調查銀行火警', ['調查', '放火', '開銀行'], 'Police|fire', '火警之後，警察會做乜？查。'],
          ['Shop *axes* 50 jobs', '有舖頭裁 50 人', ['裁走', '加多', '搵到'], '50 jobs', 'axe 係斧頭：斬走 ＝裁員。'],
          ['Two *held* after bag theft', '有人偷袋，兩人被捕', ['俾人拉咗', '攬住', '贏咗'], 'after bag theft', '有人偷嘢，兩個人俾警察捉住。標題拎走咗 were。'],
          ['Rain to *hit* city tonight', '今晚有大雨到', ['會嚟到', '打人', '停止'], 'Rain|tonight', '標題 to ＋動詞 ＝將會。hit ＝去到、影響。'],
          ['Oil prices *slump* after good news', '有好消息之後油價急跌', ['急跌', '急升', '冇變'], 'good news', 'slump 讀落好似成個人冧低：跌。對買油嘅人係好事。'],
          ['Minister *quits* over money row', '部長因為金錢爭執辭職', ['辭職', '安靜', '加人工'], 'over money row', 'row 喺度係「嘈交」。出咗事，部長唔做。']
        ] }
      ] },
    { n: '冇講出嚟', idea: '好嘅文章唔會乜都講晒。將線索砌埋，問自己：咁即係點？',
      ex: ['He looked at the clock and *started to run*.', '冇講佢遲到，但係望完鐘就跑，你就知。', 'looked at the clock'],
      l: [
        { n: '估心情', s: [
          ['She read the letter and *threw it in the bin*.', '佢睇完封信，掟咗入垃圾桶。', ['佢好嬲', '佢好開心', '佢好肚餓'], 'read the letter', '睇完即刻掟咗，封信一定令佢唔高興。'],
          ['He checked his phone *every two minutes*.', '佢每兩分鐘望一次電話。', ['佢等緊人覆', '佢好悶熱', '佢想瞓'], 'checked his phone', '望得咁密，即係等緊一個好緊要嘅消息。'],
          ['Tom *couldn\'t stop smiling*. "I start on Monday!" he said.', 'Tom 笑到停唔到。「我星期一返工喇！」佢話。', ['佢搵到工', '佢唔見咗錢', '佢病咗'], 'I start on Monday', '開心，又話星期一開始：搵到工。'],
          ['The boy looked at the big dog and *stood behind his mother*.', '個男仔望住隻大狗，企咗喺阿媽後面。', ['佢驚', '佢想買狗', '佢好凍'], 'the big dog', '匿喺阿媽後面，即係驚隻狗。'],
          ['"It\'s fine," she said, and *closed the door hard*.', '「冇事。」佢講完，大力閂門。', ['其實佢好嬲', '佢真係冇事', '佢想出街'], 'It\'s fine', '口講冇事，但係做出嚟嘅嘢話你知佢嬲。'],
          ['He put on his best shirt and *brushed his teeth twice*.', '佢著咗最靚嗰件衫，刷咗兩次牙。', ['佢要見個重要嘅人', '佢準備瞓覺', '佢牙痛'], 'his best shirt', '著靚衫，刷兩次牙：想俾人好印象。']
        ] },
        { n: '估佢想講乜', s: [
          ['The food was cold, and we waited an hour. *We won\'t be back*.', '啲嘢食凍晒，仲等咗一個鐘。我哋唔會再嚟。', ['間餐廳好差', '佢哋搬咗屋', '佢哋仲未食飽'], 'cold|waited an hour', '凍、等得耐，唔再嚟：即係差評。'],
          ['"Is it far?" "*Bring good shoes*."', '「遠唔遠？」「著對好行嘅鞋。」', ['好遠', '好近', '唔使著鞋'], 'Is it far?', '冇直接答遠，但係叫你著好行嘅鞋。'],
          ['"Can Ken cook?" "*Well, he can make tea*."', '「Ken 識唔識煮嘢食？」「呃，佢識沖茶。」', ['唔識煮', '煮得好好', '佢開茶餐廳'], 'Can Ken cook?', '淨係講到沖茶，即係其他都唔識。'],
          ['The shop is always full, but *nobody buys anything*.', '間舖成日好多人，但係冇人買嘢。', ['間舖賺唔到錢', '間舖好好生意', '間舖冇人知'], 'but', '人多但係冇人買，即係冇生意。'],
          ['My father is 80. *He still beats me at tennis*.', '我爸爸 80 歲，打網球仲贏我。', ['佢身體好好', '佢成日打我', '佢唔鍾意我'], 'is 80', '80 歲仲贏到後生，即係好壯健。beat 喺度係「贏」。'],
          ['Everyone says they love the park. *Nobody wants to pay for it*.', '個個都話鍾意個公園，但係冇人想俾錢。', ['口講鍾意，但唔肯出錢', '公園要收入場費', '冇人去公園'], 'love the park', '兩句放埋一齊，先見到作者想講：得把口。']
        ] }
      ] }
  ];
  /* ───── 閱讀：每站 4 篇＋過關 1 篇 ───── */
  const texts = [
    /* 7 網購 */
    [
      { k: 'shop', t: '背囊貨品頁', from: 'PackRight', head: 'Everyday Backpack', price: '$329', star: 4.5, pic: 'pack', b: `
S This backpack|V is|C light, strong and *waterproof*.=呢個背囊輕、實淨，又防水。
S Your things|V stay|C dry|M even in heavy rain.=就算落大雨，你啲嘢都係乾嘅。
S It|V has|O three pockets|- and|O a special place|D for your laptop.=有三個袋，仲有個位專放手提電腦。
S The *straps*|V are|C soft,|- so|S your shoulders|V won't hurt.=條帶好軟，膊頭唔會痛。
S It|V comes in|O black, green and blue.=有黑、綠、藍三隻色。

S The green one|V is|C almost *sold out*:|S only two|V are left.=綠色差唔多賣晒，得返兩個。
S Delivery|V is|C free|M if you spend more than $300.=買滿 $300 免運費。`,
        w: [['waterproof', 2, ['防水', '好重', '好平'], 'heavy rain|dry', 'water（水）＋ proof（防）＝防水。落大雨都乾，啱晒。'], ['straps', 5, ['帶', '顏色', '拉鏈'], 'your shoulders', '袋上面同膊頭有關嘅，就係條帶。'], ['sold out', 7, ['賣晒', '減價', '出新款'], 'only two are left', 'sold（賣）同 out（清光）一齊睇：賣清光。']],
        q: [['買呢個袋要唔要俾運費？', '唔使，過咗 $300', '要，加 $30', '買兩個先免', 6], ['邊隻色要快手啲買？', '綠色', '黑色', '藍色', 5], ['落大雨會點？', '啲嘢都係乾', '個袋會甩色', '條帶會斷', 1]] },
      { k: 'shop', t: '用家評語', from: 'Reviews', head: 'Nice look, bad shoes', who: 'Tom K.', star: 2, pic: 'shoe', b: `
S I|V bought|O these shoes|M for work.=我買呢對鞋返工著。
S They|V look|C nice|- and|S they|V are|C cheaper|M than other *brands*.=幾靚，又平過其他牌子。
M After three weeks,|- however,|S the bottom|V *came off*.=但係三個星期之後，鞋底甩咗。
S They|V are|C also smaller|M than normal,|- so|V order|O a bigger size.=仲細過正常，所以要買大一個碼。

S I|V asked for|O my money back|- and|S the shop|V answered|M quickly.=我要求退錢，間舖覆得好快。
S The *quality*|V is|C poor,|- but|S the service|V is|C great.=質素差，但係服務好好。
S I|V won't buy|O them|M again.=我唔會再買。`,
        w: [['brands', 5, ['牌子', '鞋帶', '客人'], 'cheaper than other', '同其他乜嘢比價錢？牌子。'], ['came off', 7, ['甩咗', '洗乾淨', '變靚咗'], 'the bottom|After three weeks', 'come（嚟）加 off（離開）：離開咗原本個位，即係甩咗。'], ['quality', 5, ['質素', '價錢', '顏色'], 'poor|the service', '對鞋著三個星期就甩底，差嘅係質素。']],
        q: [['佢最後點睇？', '鞋差，服務好', '鞋好，服務差', '兩樣都好', 5], ['想買嘅話，點揀碼？', '大一個碼', '細一個碼', '正常碼', 3], ['對鞋出咗咩事？', '鞋底甩咗', '甩色', '太大', 2]] },
      { k: 'mail', t: '有一件冇貨', from: 'QuickBox Shop', sub: 'About your order', pic: 'box mail', b: `
- Hi Ben,=Ben：

- Thank you|M for your order.=多謝你落單。
S One item, the desk lamp,|V is|C *out of stock*.=其中一樣，枱燈，冇貨。
S We|V have packed|O the other two items|- and|V will send|O them|M today.=另外兩件我哋已經包好，今日寄出。
S They|V should arrive|M by Friday.=應該星期五之前到。
S You|V can track|O the box|M with this number:|- QB2208.=你可以用呢個號碼查個箱去到邊：QB2208。

S The lamp|V will be sent|M *separately*,|M in about ten days.=枱燈會分開寄，大約十日後。
V Would|S you|V *prefer*|O a refund|M for the lamp?=枱燈你想唔想改為退錢？
V Just click|O the button|A below.=撳下面個掣就得。

S There|V is|O no charge|M for the second delivery.=第二次送貨唔使俾錢。
- Best regards,=此致
- The QuickBox Team=QuickBox 團隊`,
        w: [['out of stock', 7, ['冇貨', '減價', '好重'], 'in about ten days', 'stock ＝存貨，out of ＝清光。冇貨，所以要等十日。'], ['separately', 2, ['分開', '一齊', '免費'], 'the other two items|The lamp', 'separate（分開）＋ ly ＝分開咁做。'], ['prefer', 4, ['比較想要', '唔記得', '已經收到'], 'a refund|Just click', '問你揀邊樣：等貨，定係比較想退錢。']],
        q: [['星期五之前會收到乜？', '另外兩件貨', '枱燈', '退錢', 4], ['枱燈幾時寄？', '大約十日後', '今日', '星期五', 6], ['唔想等枱燈，可以點？', '撳掣退錢', '打電話投訴', '俾多啲運費', 7]] },
      { k: 'sms', t: '換件大啲嘅褸', who: 'Shop Help', pic: 'shirt arrow', b: `
A>- Hi!|M How|V can|S I|V help?=你好！有乜可以幫你？
B>S I|V tried on|O the jacket|M yesterday,|- but|S it|V doesn't fit.=我琴日試咗件褸，但係唔啱身。
B>V Can|S I|V *exchange*|O it|M for a larger one?=可唔可以換件大啲？
A>- Of course.|V Is|S it|C still *unused*?=當然得。件褸仲未用過？
B>- Yes.|S The label|V is|M still on it.=係，個牌仲喺度。
A>- Great.|V Put|O it|A in the box|- and|V *drop it off*|A at any of our shops.=好。放返入盒，攞去我哋任何一間舖交低。
B>V Do|S I|V need to pay?=使唔使俾錢？
A>- No,|S returns|V are|C free|M within 30 days.=唔使，30 日內退貨免費。
A>V Don't forget|O your receipt!=唔好唔記得張收據！`,
        w: [['exchange', 5, ['換', '洗', '賣'], 'doesn\'t fit|a larger one', '唔啱身，想要件大啲：換。'], ['unused', 2, ['未用過', '好舊', '穿咗窿'], 'The label', 'un（未）＋ used（用過）＝未用過。個牌都仲喺度。'], ['drop it off', 7, ['攞去交低', '掟咗佢', '著返上身'], 'at any of our shops', 'drop … off ＝攞去一個地方放低，唔係「跌」。']],
        q: [['點解要換？', '唔啱身', '穿咗窿', '顏色唔啱', 1], ['點樣還件褸？', '放返入盒，交去舖頭', '等人上門攞', '去郵局寄', 5], ['幾耐之內免費？', '30 日', '兩星期', '一年', 7]] },
      { k: 'news', t: '買邊部風扇好？', head: 'Which fan should you buy?', pic: 'question money', b: `
S We|V tested|O two popular fans|M for one month.=我哋試咗兩款受歡迎嘅風扇一個月。
S Fan A|V is|C the cheaper one,|M at $180.=A 款平啲，$180。
S It|V is|C small|- and|C easy to carry,|- but|S it|V is|C *noisy*.=佢細細部，易拎，但係好嘈。
S You|V may not sleep well|M with it|A in your bedroom.=放喺睡房，你可能瞓得唔好。

S Fan B|V costs|O twice as much.=B 款貴一倍。
S It|V is|C much quieter|- and|V uses|O less *electricity*.=靜好多，用電又少啲。
S It|V also *turns off*|M by itself|M after two hours.=兩個鐘之後仲會自動熄。
- However,|S it|V is|C as heavy as a chair.=不過，佢同張櫈一樣咁重。

S Our choice|M for the home|V is|C Fan B.=屋企用，我哋揀 B 款。
M If you move around a lot,|S Fan A|V is|C good *value*.=如果你成日搬嚟搬去，A 款抵買。`,
        w: [['noisy', 5, ['好嘈', '好靚', '好凍'], 'may not sleep well', '瞓得唔好，因為部機好嘈。'], ['electricity', 5, ['電', '水', '紙'], 'uses less', '風扇用嘅，就係電。'], ['turns off', 7, ['熄', '跌低', '開'], 'by itself|after two hours', 'turn off 一齊睇：閂機。'], ['value', 5, ['抵', '重', '舊'], 'the cheaper one|good', '平又啱用，就係抵。']],
        q: [['B 款要幾多錢？', '$360', '$180', '$90', 4], ['放喺睡房，揀邊部好？', 'B 款，靜好多', 'A 款，平啲', '兩部一樣', 5], ['B 款有乜唔好？', '好重', '好嘈', '用好多電', 7]] }
    ],
    /* 8 旅行 */
    [
      { k: 'pass', t: '一日遊車票', from: 'Sunny Tours', head: 'Old Town Walk', cells: [['DATE', '12 MAY'], ['BUS', '4'], ['SEAT', '7A']], pic: 'bus', b: `
V Please *board*|O the bus|M at 9:45.=請九點四十五分上巴士。
S The tour|V will start|M at ten|- and|V finish|M at one.=旅程十點開始，一點完。
S We|V will walk|A through the old market|- and|V visit|O a *temple*.=我哋會行過舊街市，再參觀一間廟。
V Wear|O comfortable shoes|- and|V bring|O some cash.=著對舒服嘅鞋，帶啲現金。
S Many small shops|V don't take|O cards.=好多細舖唔收卡。
S Lunch|V is not included,|- but|S your guide|V can show|O you|O good places.=唔包午餐，不過導遊可以介紹好地方。
M If it rains,|S the tour|V will still *go ahead*.=就算落雨，都照出團。`,
        w: [['board', 8, ['上車', '一塊板', '好悶'], 'the bus', 'board 可以係「板」。後面係 the bus，喺度就係「上」。'], ['temple', 5, ['廟', '機場', '泳池'], 'old market|visit', '舊城區入面，同舊街市一齊去睇嘅地方。'], ['go ahead', 7, ['照樣進行', '取消', '改期'], 'still', 'go（去）＋ ahead（向前）：繼續做。']],
        q: [['嗰日落雨點算？', '照去', '取消', '改第二日', 6], ['點解要帶現金？', '細舖唔收卡', '要俾導遊', '要買車票', 4], ['午餐點？', '要自己俾錢', '包埋', '喺巴士食', 5]] },
      { k: 'notice', t: '班機遲咗', head: 'FLIGHT CHANGES', pic: 'plane clock', b: `
S Flight SK512|A to Osaka|V has been delayed.=SK512 往大阪嘅班機延誤。
S The new *departure* time|V is|C 15:20.=新嘅起飛時間係 15:20。
S The plane|V has not arrived|M yet|M because of strong wind.=因為大風，架飛機仲未到。
S Passengers|V can get|O a free meal|A at the counter|A near Gate 22.=乘客可以喺 22 號閘口附近嘅櫃枱攞免費餐。
M If you are going to *miss*|O your next flight,|V talk to|O our staff|M now.=如果趕唔切下一班機，請即刻搵我哋職員。
S Families|D with babies|V can wait|A in Room 5.=有 BB 嘅家庭可以喺 5 號房等。
V Please listen for|O more *announcements*.=請留意之後嘅廣播。`,
        w: [['departure', 2, ['起飛', '食飯', '泊車'], 'Flight|time', 'depart（出發）＋ ure ＝出發，班機就係起飛。'], ['miss', 8, ['趕唔切', '掛住', '小姐'], 'your next flight', 'miss 可以係「掛住」。後面係班機，即係趕唔切。'], ['announcements', 5, ['廣播', '禮物', '行李'], 'listen for', '喺機場要留心聽嘅，就係廣播。']],
        q: [['點解會遲？', '大風', '落雪', '飛機壞咗', 2], ['免費餐喺邊攞？', '22 號閘口附近', '5 號房', '飛機上面', 3], ['邊啲人要即刻搵職員？', '趕唔切下一班機嘅人', '去大阪嘅人', '想食嘢嘅人', 4]] },
      { k: 'shop', t: '酒店評語', from: 'Harbour Hotel', head: 'Small room, big smile', who: 'The Lams', star: 4, pic: 'bed', b: `
S We|V have just spent|O a week|A at this hotel.=我哋啱啱喺呢間酒店住咗一個星期。
S It|V is|C close to the beach|- and|C five minutes from the night market.=佢近沙灘，行五分鐘就到夜市。
S The room|V was|C small|- but|C *spotless*.=間房細，但係一塵不染。
S The staff|V were|C friendly|- and|V gave|O us|O a map.=職員好友善，仲俾咗張地圖我哋。

S The only problem|V was|C the *view*:|S our window|V faced|O a wall.=唯一問題係景觀：個窗對住堵牆。
S Breakfast|V was|C *fine*,|- but|S it|V was|C the same|M every day.=早餐都算可以，不過日日一樣。
S We|V have already booked|O a room|M for next summer!=我哋已經訂咗下年夏天嘅房！`,
        w: [['spotless', 2, ['一塵不染', '好污糟', '好黑'], 'small but', 'spot（污點）＋ less（冇）＝一點污糟都冇。'], ['view', 5, ['景觀', '早餐', '價錢'], 'our window faced a wall', '由窗望出去見到嘅嘢。'], ['fine', 8, ['都算可以', '罰款', '好幼'], 'but it was the same', 'fine 可以係「罰款」。講緊早餐，就係「都可以」。']],
        q: [['佢哋會唔會再嚟？', '會，已經訂咗房', '唔會，間房太細', '未決定', 6], ['間酒店有乜唔好？', '窗外面係牆', '唔乾淨', '離沙灘好遠', 4], ['間房點？', '細，但係好乾淨', '大，但係好污糟', '細，又污糟', 2]] },
      { k: 'mail', t: '喺山度蕩失路', from: 'Amy', sub: 'Hello from Kyoto', pic: 'train photo', b: `
- Hi Sam,=Sam：

S I|V am writing|O this|A on the train.=我喺火車上面寫呢封信。
S We|V have been|A here|M for five days|- and|S I|V don't want to go home!=我哋嚟咗五日，我唔想返屋企！
M Yesterday|S we|V *got lost*|A in the mountains.=琴日我哋喺山度蕩失路。
S An old man|V stopped|O his car|- and|V showed|O us|O the way.=有個伯伯停低架車，指路俾我哋。
S He|V even *gave us a lift*|A to the station.=佢仲車埋我哋去車站。
S People|V have been|C so kind.=呢度啲人好好。

M Tomorrow|S we|V are going to sit|A in a hot *spring*.=聽日我哋打算去浸溫泉。
V See|O you|M on Monday!=星期一見！
- Amy=Amy`,
        w: [['got lost', 7, ['蕩失路', '唔見嘢', '好攰'], 'showed us the way', '要人指路，即係蕩失路。'], ['gave us a lift', 8, ['車我哋去', '送部𨋢俾我哋', '幫我哋拎袋'], 'his car|to the station', 'lift 平時係「𨋢」。佢有架車，即係車埋我哋去。'], ['spring', 8, ['溫泉', '春天', '彈弓'], 'sit in a hot', 'spring 可以係「春天」。坐得入去、又熱，就係溫泉。']],
        q: [['琴日發生咩事？', '喺山度蕩失路', '趕唔到火車', '唔見咗行李', 3], ['邊個幫咗佢哋？', '一個伯伯', '車站職員', 'Sam', 4], ['Amy 幾時見 Sam？', '星期一', '聽日', '五日之後', 8]] },
      { k: 'news', t: '帶少啲，玩多啲', head: 'Pack less, enjoy more', pic: 'bag plane', b: `
S Most travellers|V take|O too many clothes.=大部分旅客都帶太多衫。
S Heavy bags|V *wear you out*|- and|V cost|O extra money|A at the airport.=重嘅行李令你好攰，喺機場仲要俾多啲錢。
V Try|O this rule:|V pack|O for five days,|M even if you stay longer.=試吓呢個規則：就算你留耐啲，都淨係執五日嘅衫。
S You|V can wash|O your clothes|A at the hotel.=你可以喺酒店洗衫。

V Choose|O colours|D that *match* each other.=揀啲襯得埋嘅顏色。
V Wear|O your heaviest shoes|A on the plane.=最重嗰對鞋，著住上機。
V Keep|O your medicine and passport|A in your *hand luggage*,|M not in your big bag.=藥同護照放手提行李，唔好放大行李。
M If the airline loses your big bag,|S you|V will still have|O the things you need.=就算航空公司整失咗你個大行李，緊要嘅嘢都仲喺度。

- And|V leave|O some *space*|M for gifts!=仲有，留啲位放手信！`,
        w: [['wear you out', 7, ['令你好攰', '令你好靚', '令你著多件衫'], 'Heavy bags', 'wear out 一齊睇，唔係「著」，係「令人好攰」。'], ['match', 8, ['襯', '比賽', '火柴'], 'colours|each other', 'match 可以係「比賽」「火柴」。講顏色，就係「襯」。'], ['hand luggage', 7, ['手提行李', '手袋舖', '大行李'], 'not in your big bag', 'hand（手）＋ luggage（行李）：拎喺手嘅行李。'], ['space', 8, ['位', '太空', '時間'], 'leave some|for gifts', 'space 可以係「太空」。留俾手信嘅，係「位」。']],
        q: [['呢篇文叫你點做？', '帶少啲衫', '買個大啲嘅行李箱', '早啲去機場', 2], ['點解護照唔好放大行李？', '大行李可能會唔見', '護照好重', '要俾多啲錢', 7], ['最重嗰對鞋點算？', '著住上機', '放入大行李', '留喺屋企', 5]] }
    ],
    /* 9 健康 */
    [
      { k: 'label', t: '感冒藥盒', from: 'City Pharmacy', head: 'COLD TABLETS', pic: 'plus', b: `
V Take|O two tablets|M every six hours|M with water.=每六個鐘食兩粒，用水送。
V Do not take|O more than eight tablets|M in one day.=一日唔好食多過八粒。
S This medicine|V may make|O you|C *drowsy*.=呢隻藥可能會令你眼瞓。
M If you feel sleepy,|S you|V must not drive.=如果覺得眼瞓，就唔可以揸車。
V Stop taking|O the medicine|- and|V see|O a doctor|M if you get a *rash*.=如果出疹，停藥，去睇醫生。
V Always keep|O *it*|A out of the reach of children.=一定要放喺細路掂唔到嘅地方。`,
        w: [['drowsy', 5, ['眼瞓', '肚餓', '開心'], 'If you feel sleepy', '下一句就用 sleepy 再講一次。'], ['rash', 5, ['出疹', '加人工', '放假'], 'see a doctor|Stop taking', '要停藥、睇醫生，即係身體有唔妥。'], ['it', 9, ['呢隻藥', '杯水', '架車'], 'This medicine|children', '成個盒都係講緊呢隻藥，it 就係佢。']],
        q: [['一日最多食幾多粒？', '8 粒', '2 粒', '6 粒', 1], ['食完好眼瞓，唔可以做乜？', '揸車', '飲水', '食飯', 3], ['身體出疹點算？', '停藥，睇醫生', '食多兩粒', '飲多啲水', 4]] },
      { k: 'letter', t: '診所單張', from: 'Hill Road Clinic', sub: 'Get ready for winter', pic: 'plus', b: `
S Winter|V is|C flu season.=冬天係流感季節。
S A flu *jab*|V is|C the best way to protect yourself.=打流感針係保護自己最好嘅方法。
S It|V is|C free|M for people over 50.=50 歲以上嘅人免費。
S Everyone else|V has to pay|O $220.=其他人要俾 $220。

S You|V don't have to book:|V just *walk in*|M on any weekday.=唔使預約，平日直接行入嚟就得。
S Your arm|V might feel|C *sore*|M for a day or two.=你隻手臂可能會痛一兩日。
S This|V is|C normal.=呢個係正常嘅。
M If you have a fever,|S you|V should wait|M until you feel better.=如果發燒，應該等好返先嚟。`,
        w: [['jab', 5, ['針', '飯', '褸'], 'protect yourself|Your arm', '可以防流感，又打喺手臂：打針。'], ['walk in', 7, ['直接行入嚟', '行山', '行開'], 'don\'t have to book', '唔使預約，行入去就得。'], ['sore', 5, ['痛', '長', '乾淨'], 'Your arm might feel', '打完針，隻手會有乜感覺？']],
        q: [['邊個唔使俾錢？', '50 歲以上嘅人', '細路', '所有人', 2], ['打完針手臂痛，點算？', '正常，等一兩日', '即刻睇醫生', '再打一次', 6], ['幾時唔好去打？', '發緊燒嗰陣', '平日', '冬天', 7]] },
      { k: 'talk', t: '背脊痛', av: 'doc', pic: 'man chair', b: `
A>S What|V is|C the problem?=有乜唔舒服？
B>S My back|V hurts|M when I sit|M for a long time.=我坐得耐，背脊就痛。
A>M How long|V have|S you|V had|O this pain?=痛咗幾耐？
B>M About two months.|S It|V is|C worse|M in the evening.=大約兩個月。夜晚會痛啲。
A>S You|V should stand up|M every half hour|- and|V *stretch*.=你應該每半個鐘企起身，拉吓筋。
A>S Swimming|V could also help.=游水都可能有幫助。
B>V Do|S I|V need|O an X-ray?=使唔使照 X 光？
A>- Not yet.|V Try|O *this*|M for four weeks|M first.=暫時唔使。先試呢個方法四個星期。
A>M If the pain *gets worse*,|V come back|M sooner.=如果痛得仲犀利，就早啲返嚟。`,
        w: [['stretch', 5, ['拉筋', '瞓覺', '食藥'], 'stand up', '企起身之後做，對背脊好：拉筋。'], ['this', 9, ['企起身拉筋、游水', '照 X 光', '食止痛藥'], 'stand up|Swimming', 'this 指返前面醫生教嘅做法。'], ['gets worse', 7, ['差咗', '好返', '唔見咗'], 'come back sooner', 'get（變）＋ worse（差啲）：變差。']],
        q: [['醫生叫佢點做？', '每半個鐘企起身', '日日照 X 光', '坐定唔好郁', 4], ['幾時痛啲？', '夜晚', '朝早', '游水嗰陣', 3], ['幾時要早啲返嚟？', '痛得仲犀利', '四個星期之後', '好返之後', 8]] },
      { k: 'news', t: '真係要行一萬步？', head: 'Do you need 10,000 steps?', pic: 'shoe question', b: `
S Many people|V try to walk|O 10,000 steps|M a day.=好多人試住每日行一萬步。
- But|S this number|V came from|O an old *advert*,|M not from science.=但係呢個數字嚟自一個舊廣告，唔係科學。
S New studies|V say|N 7,000 steps may be enough.=新研究話，七千步可能已經夠。

S You|V don't have to do|O *them*|M all at once.=唔使一次過行晒。
S Three short walks|V can be|C as good as one long walk.=行三次短，可以同行一次長一樣好。
S People|D who sit all day|V should use|O the stairs.=成日坐嘅人，應該行吓樓梯。
M If you haven't exercised for years,|V *build up*|M slowly.=如果好多年冇運動，要慢慢加上去。
V Start|M with ten minutes|- and|V add|O a little|M each week.=由十分鐘開始，每個星期加少少。`,
        w: [['advert', 5, ['廣告', '醫生', '學校'], 'not from science', '唔係科學，係人哋賣嘢用嘅廣告。'], ['them', 9, ['七千步', '新研究', '好多人'], '7,000 steps', '行得、又可以分開做嘅，係啲步。'], ['build up', 7, ['慢慢加上去', '起樓', '停低'], 'slowly|add a little each week', '唔係真係起樓：由少少加到多。']],
        q: [['新研究話行幾多步可能夠？', '七千步', '一萬步', '三千步', 2], ['「一萬步」點嚟？', '舊廣告', '新研究', '醫生', 1], ['好耐冇運動，應該點？', '慢慢加', '即刻行一萬步', '唔好行', 6]] },
      { k: 'letter', t: '做手術之前', from: 'Green Hospital', sub: 'Before you come', pic: 'plus', b: `
- Dear Ms Lam,=林女士：

S Your *operation*|V is|M on Thursday, 9 March,|M at 8 a.m.=你嘅手術喺 3 月 9 號星期四朝早 8 點。
S You|V must not eat|M after midnight.=半夜之後唔可以食嘢。
S You|V may drink|O a little water|M until 6 a.m.=朝早 6 點前可以飲少少水。
S You|V must tell|O the doctor|M about any medicine you take.=食緊咩藥，一定要話醫生知。

V Leave|O your *jewellery*|A at home|- and|V wear|O loose clothes.=首飾留喺屋企，著鬆身衫。
S You|V can go home|M the same evening.=你當晚就可以返屋企。
- However,|S you|V must not travel|M alone,|- so|V ask|O a friend|N to *pick you up*.=但係唔可以自己一個走，所以搵個朋友嚟接你。
M If you feel sick before *then*,|V call|O us|M on 2555 0166.=如果嗰日之前唔舒服，打 2555 0166 俾我哋。`,
        w: [['operation', 5, ['手術', '生日', '旅行'], 'must not eat after midnight|the doctor', '有醫生，又要空肚：手術。'], ['jewellery', 5, ['首飾', '藥', '證件'], 'Leave|at home', '著喺身、做手術要除低留喺屋企嘅嘢。'], ['pick you up', 7, ['接你', '抱起你', '打俾你'], 'must not travel alone', '唔可以自己走，所以要人嚟接。'], ['then', 9, ['3 月 9 號', '半夜', '當晚'], '9 March', 'then 指返前面講過嘅日子。']],
        q: [['手術嗰日朝早 7 點，可唔可以飲水？', '唔可以', '可以', '可以飲咖啡', 3], ['點樣返屋企？', '搵朋友接', '自己搭巴士', '坐醫院車', 7], ['要話醫生知乜？', '食緊咩藥', '食咗乜早餐', '住喺邊', 4]] }
    ],
    /* 10 工作 */
    [
      { k: 'sms', t: '份報告寄咗未？', who: 'Kelly', pic: 'list clock', b: `
A>- Morning!|V Has|S the report|V been sent|A to the client?=早晨！份報告寄咗俾個客未？
B>- Not yet.|S Two numbers|V need to be checked.=未。有兩個數要檢查。
A>- OK.|V *Would you mind*|N checking them before lunch?=好。可唔可以食晏之前檢查？
A>S The client|V has been waiting|M since Monday.=個客由星期一等到而家。
B>- Sure.|S It|V will be done|M by eleven.=得。十一點前搞掂。
A>- Thanks!|S You|V are|C a *lifesaver*.=唔該！你真係大救星。
B>- No problem.|V Shall|S I|V *copy you in*?=小事。寄嗰陣要唔要抄送俾你？
A>- Yes, please.|V Send|O a copy|A to Ben|M too.=好呀，都寄一份俾 Ben。`,
        w: [['Would you mind', 10, ['客氣咁叫你做', '問你嬲唔嬲', '問你想食乜'], 'before lunch|has been waiting', '客氣問法，其實係想你食晏之前做好。'], ['lifesaver', 2, ['大救星', '大麻煩', '新客人'], 'Thanks!', 'life（條命）＋ saver（救嘅人）＝救命恩人，講笑咁多謝你。'], ['copy you in', 7, ['抄送俾你', '影印你', '學你做'], 'Send a copy', 'copy … in：email 寄埋一份俾你。']],
        q: [['點解仲未寄？', '有兩個數要檢查', '電腦壞咗', '唔記得咗', 1], ['幾時會搞掂？', '十一點前', '星期一', '食完晏', 4], ['個客等咗幾耐？', '由星期一開始', '兩個鐘', '一個月', 3]] },
      { k: 'mail', t: '嗰日放唔放到假？', from: 'Grace Ho', sub: 'Your day off on 3 May', pic: 'calendar', b: `
- Hi Ben,=Ben：

- Thank you|M for your email.=多謝你嘅 email。
S I|V *am afraid*|N I can't approve 3 May.=唔好意思，5 月 3 號我批唔到。
S Two people|V are|C already on *leave*|M that day.=嗰日已經有兩個人放假。
S The shop|V can't be run|M by one person.=間舖唔可以得一個人睇。

V Would|S you|V consider|O 4 or 5 May|M *instead*?=改為 5 月 4 號或者 5 號，好唔好？
S Both days|V are|C still free.=兩日都仲得。
V Please tell|O me|M by Friday|M so I can finish the plan.=請星期五前話我知，等我搞掂張更表。
- Thanks for understanding,=多謝體諒，
- Grace=Grace`,
        w: [['am afraid', 10, ['唔好意思，唔得', '好驚', '好開心'], 'can\'t approve', '唔係真係驚：客氣咁講壞消息。'], ['leave', 8, ['放假', '離開', '樹葉'], 'already on|that day', 'on leave ＝放緊假。平時 leave 先係「離開」。'], ['instead', 4, ['改為', '一齊', '已經'], '4 or 5 May|can\'t approve 3 May', '3 號唔得，用另一日代替。']],
        q: [['5 月 3 號 Ben 可唔可以放假？', '唔可以', '可以', '未決定', 2], ['點解？', '已經有兩個人放假', 'Ben 放得太多假', '間舖嗰日閂門', 3], ['Ben 要做乜？', '星期五前揀另一日', '搵人頂更', '3 號返半日', 7]] },
      { k: 'pin', t: '請人廣告', from: 'Blue Cup Cafe', head: 'JOIN OUR TEAM', pic: 'cup', b: `
S A full-time *barista*|V is needed|A in our new cafe.=新 cafe 請全職咖啡師。
S No *experience*|V is required:|S you|V will be trained.=唔使經驗，我哋會教你。
S You|V must be|C friendly and on time.=要友善同準時。
S Basic English|V is needed.=要識基本英文。

S The pay|V is|C $68 an hour,|M *plus* tips.=人工每個鐘 $68，另外有貼士。
S Uniforms and meals|V are included.=包制服同膳食。
S *Shifts*|V can be changed|M with one week's notice.=一個星期前通知，就可以調更。
V Email|O your CV|M by 31 July.=7 月 31 日前 email 份 CV 嚟。`,
        w: [['barista', 5, ['咖啡師', '司機', '客人'], 'cafe', 'cafe 請嘅人，就係沖咖啡嗰個。'], ['experience', 5, ['經驗', '制服', '身份證'], 'you will be trained', '會教你，所以唔使以前做過。'], ['plus', 5, ['再加', '冇', '或者'], '$68 an hour|tips', '人工之外，仲有貼士。'], ['Shifts', 8, ['更', '衫', '門'], 'can be changed|notice', '可以調、要早啲通知嘅，係返工嘅更。']],
        q: [['唔識沖咖啡，可唔可以做？', '可以，會教', '唔可以', '要俾學費', 1], ['包唔包食？', '包', '唔包', '淨係包飲嘢', 5], ['想調更，要點？', '一個星期前講', '即日講', '唔可以調', 6]] },
      { k: 'mail', t: '開完會嘅重點', from: 'Office Team', sub: 'Notes from Tuesday', pic: 'list people', b: `
- Hi all,=各位：

- Here|V are|S the main points.=以下係重點。
S The move|A to the new office|V has been *put off*|M until October.=搬去新辦公室，推遲到十月。
S The lifts|V haven't been *inspected*|M yet.=部𨋢仲未檢查。
S Old computers|V will be replaced|M this month.=舊電腦今個月會換。
S Ben|V will make|O a list.=Ben 會整張清單。

V *Please note*|N that food can't be left in the meeting room.=請留意：會議室唔可以放低嘢食。
S Ants|V were found|A there|M last week!=上星期喺嗰度發現螞蟻！
S The next meeting|V will be held|M on 6 June.=下次會議喺 6 月 6 號開。`,
        w: [['put off', 7, ['推遲', '取消', '提早'], 'until October|yet', '唔係「放低」：put off 一齊係「推遲」。'], ['inspected', 5, ['檢查', '油漆', '賣'], 'The lifts|yet', '𨋢未搞掂，所以未搬得：未檢查。'], ['Please note', 10, ['要跟嘅規矩', '叫你寫低', '多謝你'], 'can\'t be left', '客氣，但係後面係規矩，一定要跟。']],
        q: [['搬辦公室點？', '改到十月', '取消咗', '下個月搬', 2], ['點解會議室唔可以放嘢食？', '有螞蟻', '好細', '好臭', 7], ['Ben 要做乜？', '整張電腦清單', '檢查部𨋢', '買嘢食', 5]] },
      { k: 'mail', t: '老細嘅評語', from: 'John Smith', sub: 'Your work this year', pic: 'boss list', b: `
- Dear Amy,=Amy：

- Thank you|M for your hard work|M this year.=多謝你今年咁努力。
S Your reports|V are written|M clearly|- and|S our customers|V like|O you.=你啲報告寫得好清楚，客人都鍾意你。
- However,|S there|V is|O *room for improvement*.=不過，仲有啲位要做好啲。
S Three reports|V were sent|C late|M last month.=上個月有三份報告遲咗寄。
V *Could you please*|V plan|O your time|M better?=麻煩你計劃好啲時間。

S A free class|V will be offered|M in May|- and|S I|V *suggest*|N you join it.=五月會有免費課程，我建議你參加。
M If everything goes well,|S your pay|V will *go up*|M in July.=如果一切順利，你七月會加人工。
- Best wishes,=祝好
- John Smith=John Smith`,
        w: [['room for improvement', 10, ['仲要做好啲', '間房要裝修', '已經好完美'], 'However|were sent late', '客氣講法：讚完之後，話你有嘢未做好。'], ['Could you please', 10, ['客氣咁叫你做', '問你得唔得閒', '多謝你'], 'plan your time better', '雖然係問句，其實係老細要你做。'], ['suggest', 5, ['建議', '唔准', '唔記得'], 'you join it|A free class', '免費課程，老細想你去：建議。'], ['go up', 7, ['加', '減', '停'], 'If everything goes well', 'pay go up ＝人工向上，即係加。']],
        q: [['老細唔滿意乜？', '報告遲咗寄', '報告寫得差', '對客人冇禮貌', 4], ['五月老細想 Amy 做乜？', '上免費課程', '放假', '寫多三份報告', 6], ['幾時可能加人工？', '七月', '五月', '上個月', 7]] }
    ],
    /* 11 新聞 */
    [
      { k: 'news', t: '風暴嚟緊', head: 'Storm to hit city on Friday', pic: 'rain building', b: `
S A storm|D moving up from the south|V is expected|M on Friday.=由南面上嚟嘅風暴，預計星期五到。
S Winds|D of up to 120 km an hour|V are *forecast*.=預測風速最高每小時 120 公里。
S Schools|D in the area|V will close|M at noon.=區內學校中午閂門。

S People|D living near the sea|V are asked|N to move to a safe place.=住近海邊嘅人，要搬去安全地方。
S The city|V has opened|O 40 *shelters*.=市政府開咗 40 個避風中心。
S *Approx.* 3,000 beds|V are|C ready.=大約 3,000 張床準備好。
S The storm|V should be|C over|M by Sunday morning.=風暴應該喺星期日朝早之前過去。`,
        w: [['forecast', 5, ['預測', '停咗', '唔見咗'], 'is expected', '上一句 expected（預計），呢句換個字再講。'], ['shelters', 5, ['避風嘅地方', '舖頭', '車站'], 'a safe place|beds', '有床、安全，俾人避風。'], ['Approx.', 11, ['大約', '最少', '唔夠'], '3,000 beds', '有一點喺尾，即係縮短咗：approximately ＝大約。']],
        q: [['住海邊嘅人要點？', '搬去安全地方', '留喺屋企', '去學校', 3], ['學校幾時閂門？', '中午', '夜晚', '星期日', 2], ['風暴幾時過去？', '星期日朝早之前', '星期五', '一個星期後', 6]] },
      { k: 'news', t: '巴士加價', head: 'Bus fares up 5% from Monday', pic: 'bus money', b: `
S Bus *fares*|D in the city|V will rise|M by 5%|M from Monday.=由星期一開始，市內巴士車費加 5%。
S A $10 ticket|V will now cost|O $10.50.=$10 嘅車飛會變 $10.50。
S The bus company|V says|N the price of oil has *soared*.=巴士公司話，油價急升。
S Children and people|D *aged* 65 or over|V will still pay|O half.=細路同 65 歲或以上嘅人，照舊俾一半。

S Some passengers|D waiting at the station|V were|C angry.=有啲喺車站等車嘅乘客好嬲。
S "The buses|V are|C always late,"|V said|S one woman.=「啲巴士成日遲到，」一個女人話。
S The company|V plans|N to buy 80 new buses this year.=公司今年打算買 80 架新巴士。`,
        w: [['fares', 5, ['車費', '車站', '司機'], 'will rise by 5%|A $10 ticket', '會加 5%，又同車飛有關：車費。'], ['soared', 5, ['升咗好多', '跌咗', '冇變'], 'will rise', '巴士要加價，因為油價都升。'], ['aged', 5, ['幾多歲', '好慢', '住喺邊'], 'Children|65 or over', '細路之後，後面有個數字：年紀。']],
        q: [['點解要加價？', '油貴咗', '買咗新巴士', '乘客多咗', 2], ['65 歲以上俾幾多？', '一半', '唔使俾', '加 5%', 3], ['個女人嬲乜？', '巴士成日遲到', '車站太遠', '冇位坐', 5]] },
      { k: 'news', t: '一隻狗救咗一家人', head: 'Dog saves family from fire', pic: 'dog fire', b: `
S A dog|D called Lucky|V saved|O a family of four|M last night.=一隻叫 Lucky 嘅狗，琴晚救咗一家四口。
S A fire|V *broke out*|A in their kitchen|M at about 3 a.m.=大約凌晨三點，佢哋廚房起火。
S Everyone|V was|C asleep.=所有人都瞓著咗。
S The dog,|D which sleeps downstairs,|V ran up|- and|V *barked*|M until they woke up.=平時瞓喺樓下嘅 Lucky 跑上去，吠到佢哋醒為止。

S The family|V *escaped*|A through a window.=一家人由窗逃走。
S Firefighters|D who arrived ten minutes later|V stopped|O the fire.=十分鐘後到嘅消防員救熄咗火。
S The cause|D of the fire|V is not|C clear.=起火原因未清楚。
S "He|V will get|O a very big dinner,"|V said|S Mr Chan.=「佢會有餐好豐富嘅晚餐，」陳生話。`,
        w: [['broke out', 7, ['突然發生', '熄咗', '整爛'], 'A fire|at about 3 a.m.', 'fire 同 broke out 一齊，就係「突然起火」。'], ['barked', 5, ['吠', '瞓', '食'], 'The dog|until they woke up', '狗會做、又可以嘈醒人：吠。'], ['escaped', 5, ['逃走', '入屋', '望出去'], 'through a window', '屋企著火，由窗走咗出去。']],
        q: [['邊個叫醒佢哋？', '隻狗', '消防員', '隔籬屋', 3], ['佢哋點樣離開？', '由個窗', '由大門', '搭𨋢', 4], ['知唔知點解起火？', '仲未知', '煮嘢食', '電線壞咗', 6]] },
      { k: 'news', t: '打工仔瞓唔夠', head: 'One in three workers too tired', pic: 'zzz bed', b: `
S One in three workers|V sleeps|M less than six hours,|N a new *survey* shows.=一項新調查顯示，三個打工仔有一個瞓唔夠六個鐘。
S It|V asked|O 2,000 people|D aged 20 to 60.=佢問咗 2,000 個 20 至 60 歲嘅人。
S Most of them|V said|N they look at their phones in bed.=大部分人話，會喺床上睇電話。
S People|D working at night|V slept|M the *least*.=返夜班嘅人瞓得最少。

S Dr Ho,|D who led the study,|V says|N tired workers make more mistakes.=帶領研究嘅何醫生話，攰嘅人會做錯多啲嘢。
S She|V wants|O companies|N to *cut* working hours.=佢想公司減工時。
S Some companies|V have already let|O staff|N start later.=有啲公司已經俾員工遲啲返工。`,
        w: [['survey', 5, ['調查', '公司', '夜班'], 'asked 2,000 people|shows', '問好多人，再話結果：調查。'], ['least', 4, ['最少', '最多', '最好'], 'less than six hours', 'less（少啲）→ least（最少）。返夜班，瞓得最少。'], ['cut', 11, ['減少', '剪開', '加長'], 'working hours', '新聞成日用短字：cut ＝減。工時減少。']],
        q: [['邊啲人瞓得最少？', '返夜班嘅人', '20 歲嘅人', '醫生', 3], ['何醫生想公司點？', '減工時', '加人工', '請多啲人', 5], ['大部分人喺床上做乜？', '睇電話', '睇書', '飲咖啡', 2]] },
      { k: 'news', t: '舊學校變新屋', head: 'Old school to become 120 homes', pic: 'building people', b: `
S A school|D built in 1965|V will become|O 120 homes|D for the *elderly*.=一間 1965 年起嘅學校，會變做 120 個長者單位。
S The building,|D which closed in 2019,|V has been|C empty|M since then.=嗰座樓 2019 年停用，之後一直吉咗。
S Work|V will start|M in March|- and|V take|O approx. two years.=三月動工，大約要兩年。

S Some people|D living nearby|V are|C *against* the plan.=有啲住喺附近嘅人反對計劃。
S They|V worry|N there will be more noise and traffic.=佢哋擔心會嘈咗，又多咗車。
S Others|V *welcome*|O it.=有啲人就歡迎。
S "Many older people|D in this area|V live|C alone,"|V said|S Ms Cheung, 72.=「呢區好多老人家自己一個住，」72 歲嘅張女士話。

S A meeting|V will be held|M on 8 January.|S Time:|C *TBC*.=1 月 8 號會開會，時間未定。`,
        w: [['elderly', 5, ['老人家', '細路', '學生'], 'older people', '後面張女士講 older people，就係佢哋。'], ['against', 5, ['反對', '好鍾意', '唔知道'], 'They worry', '佢哋擔心會嘈，所以反對。'], ['welcome', 4, ['歡迎', '反對', '擔心'], 'Others|Some people', '有啲人反對，另一啲人（others）就相反。'], ['TBC', 11, ['仲未定', '已經完咗', '朝早'], 'Time:', '三個大字母係縮寫：to be confirmed ＝未確定。']],
        q: [['間學校會變做乜？', '老人家住嘅屋', '新學校', '停車場', 0], ['點解有人反對？', '怕嘈同多車', '太貴', '想要返間學校', 4], ['個會幾點開？', '仲未定', '八點', '中午', 7]] }
    ],
    /* 12 故事 */
    [
      { k: 'story', t: '扭唔開嘅門', head: 'The Wrong Door', pic: 'door', b: `
M One night,|S Mr Lee|V came|A home|M very late.=有一晚，李先生好夜先返屋企。
S He|V put|O his key|A in the door,|- but|S it|V didn't turn.=佢將鎖匙插入道門，但係扭唔到。
S He|V tried|M again and again.=佢試完又試。
M Suddenly,|S the door|V opened.=突然，道門開咗。

S A woman|D in *pyjamas*|V looked at|O him.=一個著住睡衣嘅女人望住佢。
C "Who|V are|S you?"|S she|V asked.=「你係邊個？」佢問。
S Mr Lee|V looked at|O the number|D on the door.=李先生望一望門上面嘅號碼。
S His face|V *turned red*.=佢塊面即刻紅晒。

S He|V lived|A on the fifth floor,|- but|S this|V was|C the fourth.=佢住五樓，但係呢度係四樓。
S "I|V am|C so sorry!"|S he|V said,|- and|V *rushed*|A up the stairs.=「真係對唔住！」佢講完，就衝咗上樓梯。`,
        w: [['pyjamas', 5, ['睡衣', '西裝', '雨褸'], 'very late', '好夜，人喺屋企，著嘅係睡衣。'], ['turned red', 12, ['佢好唔好意思', '佢好凍', '佢好開心'], 'the number on the door|so sorry', '冇講佢尷尬，但係望完門牌塊面紅，你就估到。'], ['rushed', 5, ['衝', '慢慢行', '跌'], 'so sorry|up the stairs', '咁唔好意思，梗係走得好快。']],
        q: [['點解條鎖匙扭唔到？', '佢去錯咗樓層', '把鎖壞咗', '攞錯鎖匙', 8], ['佢住幾樓？', '五樓', '四樓', '三樓', 8], ['嗰陣係幾時？', '夜晚', '朝早', '中午', 0]] },
      { k: 'letter', t: '食飯唔好睇電話', from: 'Letters', sub: 'Phones at dinner', pic: 'phone plate', b: `
S I|V think|N families should eat without phones.=我覺得一家人食飯，唔應該睇電話。
M Last Sunday,|S I|V sat|A near a family of four|A in a restaurant.=上星期日，我喺餐廳坐喺一家四口隔籬。
S Nobody|V spoke|M for twenty minutes.=成二十分鐘，冇人出聲。
S The children|V watched|O videos|- and|S the parents|V read|O their email.=細路睇片，父母睇 email。

S Some people|V say|N phones keep children calm.=有人話，電話令細路靜啲。
S They|V may *have a point*,|- but|S dinner|V is|C a time to talk.=佢哋講得都啱，但係食飯係傾偈嘅時間。
M At first,|S my children|V told|O me|N they were *bored*.=初初，我啲仔女話好悶。
M Now|S they|V ask|O me|N what I did today.=而家佢哋會問我今日做咗乜。

V Try|O *it*|M for one week.=試吓一個星期啦。
- Mrs Ho=何太`,
        w: [['have a point', 7, ['講得有道理', '有支尖嘅筆', '講錯咗'], 'may|but', 'point 係「重點」。先認人哋啱少少，再用 but 講自己睇法。'], ['bored', 5, ['悶', '開心', '飽'], 'At first|Now', '初初冇電話唔慣，而家先好返：悶。'], ['it', 9, ['食飯唔睇電話', '帶細路去餐廳', '睇片'], 'eat without phones', 'it 指返成封信叫你做嘅嘢。']],
        q: [['何太想講乜？', '食飯唔好睇電話', '餐廳太嘈', '細路唔好睇 email', 0], ['佢點睇「電話令細路靜啲」？', '有啲道理，但係唔夠好', '完全同意', '冇講', 5], ['佢啲仔女而家點？', '會問佢今日做咗乜', '仲係好悶', '繼續睇片', 7]] },
      { k: 'talk', t: '琴晚個約會', av: 'f1', pic: 'woman heart', b: `
A>M How|V was|S your *date*|M last night?=琴晚個約會點呀？
A>S You two|V looked|C happy together|A in the photo.=張相入面，你哋好似好開心。
B>- *Well…*|S the food|V was|C nice.=呃……啲嘢食幾好。
A>- Oh no.|S What|V happened?=唔係啩。發生咩事？
B>S He|V said|N he was ten minutes away,|- but|S he|V came|M an hour later.=佢話仲有十分鐘到，但係一個鐘之後先嚟。
A>V Did|S he|V *apologise*?=佢有冇道歉？
B>- No.|S He|V asked|O me|N why I looked so tired!=冇。佢仲問我點解個樣咁攰！
A>V Are|S you|V going to see|O him|M again?=你會唔會再見佢？
B>S I|V told|O him|N I was busy until next year.=我同佢講，我忙到下年。
A>- Ha!|S I|V think|N he *got the message*.=哈！我諗佢明㗎喇。`,
        w: [['date', 8, ['約會', '日期', '生日'], 'You two|together', 'date 平時係「日期」。兩個人一齊、影相，就係約會。'], ['Well…', 12, ['其實唔係幾好', '好滿意', '一口井'], 'the food was nice', '問約會，佢淨係讚嘢食：冇講出嚟嘅係「其他都唔好」。'], ['apologise', 5, ['道歉', '俾錢', '唱歌'], 'an hour later', '遲咗一個鐘，應該要做乜？道歉。'], ['got the message', 7, ['明白你意思', '收到短訊', '唔見咗電話'], 'busy until next year', '唔係真係收短訊：係明白你唔想再見。']],
        q: [['個約會點？', '唔好', '好好', '取消咗', 2], ['個男人遲咗幾耐？', '差唔多一個鐘', '十分鐘', '一日', 4], ['「忙到下年」即係乜？', '唔想再見佢', '真係好忙', '下年再約', 8]] },
      { k: 'story', t: '藍色嗰把遮', head: 'The Blue Umbrella', pic: 'rain heart', b: `
S It|V was raining|M hard|- and|S Mei|V had|O no umbrella.=落緊大雨，阿美冇帶遮。
S An old man|A at the bus stop|V held|O his blue umbrella|A over her.=巴士站有個伯伯，用佢把藍色遮幫佢擋雨。
S "My bus|V is|A here,"|S he|V said.|V "Take|O this."=「我架車到喇，」佢話：「呢把你攞去。」
M Before she could thank him,|S the bus|V *pulled away*.=佢未嚟得切多謝，架巴士就開走咗。

M After that,|S Mei|V took|O the umbrella|A to the same stop|M every wet day.=之後每逢落雨，阿美都帶把遮去嗰個站。
S She|V never saw|O him|M again.=佢再冇見過個伯伯。

M Ten years later,|S a young boy|V stood|A there,|D wet and *shivering*.=十年之後，有個細路企喺嗰度，濕晒，凍到震。
S Mei|V smiled|- and|V opened|O the blue umbrella.=阿美笑一笑，打開把藍色遮。
S "My bus|V is|A here,"|S she|V said.|V "*Take this*."=「我架車到喇，」佢話：「呢把你攞去。」`,
        w: [['pulled away', 7, ['開走咗', '停低咗', '壞咗'], 'the bus|Before she could thank him', '佢未多謝，架車已經走咗。'], ['shivering', 5, ['凍到震', '笑緊', '跑緊'], 'wet and', '淋濕晒，企喺度，身體會點？'], ['Take this', 12, ['將好意傳落去', '唔鍾意把遮', '佢趕時間'], 'the blue umbrella|My bus is here', '同伯伯當年講嘅一樣。佢冇解釋，但係你明。']],
        q: [['伯伯點解俾把遮阿美？', '佢架車到，阿美冇遮', '把遮壞咗', '佢買咗把新', 2], ['阿美有冇再見到伯伯？', '冇', '有', '十年之後有', 5], ['個故事想講乜？', '好意可以傳落去', '落雨要帶遮', '巴士好快走', 8]] },
      { k: 'story', t: '幾時學都唔遲', head: 'Her First Book', pic: 'book light', b: `
S Mrs Tam|V left|O school|M at thirteen|M to work in a factory.=譚太十三歲就冇讀書，去咗工廠做嘢。
M For years,|S she|V told|O people|N she had lost her glasses.=好多年，佢都同人講唔見咗副眼鏡。
S The *truth*|V was|N that she couldn't read.=真相係，佢唔識字。

M When her grandson started school,|S he|V asked|O her|N to read him a story.=孫仔返學之後，叫佢讀故事。
S She|V *made one up*|M from the pictures.=佢睇住啲圖，自己作咗一個。
M The next morning,|S she|V *signed up*|M for a night class.=第二朝，佢就報咗夜校。
S It|V was not|C easy,|- and|S she|V almost stopped|M twice.=唔容易，佢有兩次差啲停咗。

M Last month,|S she|V read|O her first book|A to him.=上個月，佢讀咗人生第一本書俾孫仔聽。
M By the last page,|S neither of them|V *could see clearly*.=讀到最後一頁，兩個都睇唔清楚。
S Her teacher|V says|N Mrs Tam now asks for more homework!=老師話，譚太而家仲會問佢攞多啲功課！`,
        w: [['truth', 5, ['真相', '眼鏡', '工廠'], 'couldn\'t read|had lost her glasses', '講咗大話好多年，真正原因係唔識字。'], ['made one up', 7, ['自己作咗一個', '化咗妝', '買咗一本'], 'from the pictures|couldn\'t read', '唔識字，淨係睇圖，個故事就係自己作。'], ['signed up', 7, ['報名', '簽收', '走咗'], 'a night class', 'sign up for a class ＝報名上堂。'], ['could see clearly', 12, ['兩個都喊緊', '眼鏡唔見咗', '間房太暗'], 'her first book', 'neither ＝兩個都唔。唔係眼鏡問題：讀到第一本書，感動到喊。']],
        q: [['佢點解話唔見咗眼鏡？', '唔想人知佢唔識字', '佢真係成日唔見嘢', '想買副新嘅', 2], ['乜嘢令佢去讀夜校？', '孫仔叫佢讀故事', '工廠要佢讀', '老師搵佢', 3], ['個故事想講乜？', '幾時開始學都唔遲', '細路要讀多啲書', '做工廠好辛苦', 7]] }
    ]
  ];
  /* ───── 字庫：每站 4 組，每組 8 個字；第 k 組配第 k 篇閱讀 ───── */
  const words = [
    [ /* 7 網購 */
      { n: '睇貨品', w: ['pocket|O|袋仔|My phone is in my pocket.|我部電話喺袋度。', 'laptop|O|手提電腦|I left my laptop at home.|我漏咗部手提電腦喺屋企。', 'shoulder|O|膊頭|My shoulder hurts.|我膊頭痛。', 'strong|C|實淨，強|This box is strong.|呢個箱好實淨。', 'dry|C|乾|My clothes are dry now.|我啲衫乾咗。', 'special|C|特別|Today is a special day.|今日係特別嘅日子。', 'delivery|O|送貨|Delivery is free today.|今日免費送貨。', 'spend|V|使（錢），用（時間）|I spend too much money.|我使太多錢。'] },
      { n: '寫評語', w: ['shoe|O|鞋|I can\'t find my other shoe.|我搵唔到另一隻鞋。', 'bottom|A|底|Look at the bottom of the box.|睇吓個箱底。', 'normal|C|正常|This noise is normal.|呢啲聲係正常嘅。', 'poor|C|差，窮|The light here is poor.|呢度啲光好差。', 'service|O|服務|The service was very good.|服務好好。', 'answer|V|回答，答案|Please answer my question.|請答我條問題。', 'quickly|M|快咁|He ate his lunch quickly.|佢好快食完晏。', 'again|M|再|Please say it again.|請再講一次。'] },
      { n: '落單', w: ['item|O|一件貨|I ordered one item.|我訂咗一件貨。', 'pack|V|執，包裝|I need to pack my bag.|我要執行李。', 'track|V|追查|You can track the box online.|你可以上網查個箱去到邊。', 'second|D|第二|This is my second cup of tea.|呢杯係我第二杯茶。', 'button|O|掣|Push the red button.|撳紅色個掣。', 'should|V|應該|You should sleep early.|你應該早啲瞓。', 'today|M|今日|The shop is closed today.|間舖今日閂門。', 'stock|O|存貨|We have no more stock.|我哋冇晒存貨。'] },
      { n: '換貨', w: ['try|V|試|Can I try this shirt?|我可唔可以試呢件衫？', 'yesterday|M|琴日|I called you yesterday.|我琴日打過俾你。', 'fit|V|啱身|These shoes don\'t fit.|呢對鞋唔啱腳。', 'label|O|標籤，牌仔|Read the label first.|先睇個標籤。', 'put|V|放|Put the box on the table.|將個箱放喺枱面。', 'of course|M|梗係啦|Of course you can come.|你梗係可以嚟。', 'within|M|喺…之內|Please reply within two days.|請兩日內覆。', 'great|C|好好|That is a great idea.|好主意。'] }
    ],
    [ /* 8 旅行 */
      { n: '去遊覽', w: ['tour|O|旅程，參觀團|The tour starts at ten.|旅程十點開始。', 'guide|O|導遊|Our guide speaks English.|我哋嘅導遊識講英文。', 'market|A|街市，市場|I bought fish at the market.|我喺街市買咗魚。', 'comfortable|C|舒服|This bed is comfortable.|呢張床好舒服。', 'cash|O|現金|Do you have any cash?|你有冇現金？', 'through|A|穿過|We walked through the park.|我哋行過公園。', 'lunch|O|午餐|Let\'s have lunch together.|不如一齊食晏。', 'clothes|O|衫|My clothes are wet.|我啲衫濕晒。'] },
      { n: '喺機場', w: ['wind|S|風|The wind is very strong.|風好大。', 'counter|A|櫃枱|Please pay at the counter.|請喺櫃枱俾錢。', 'gate|A|閘口|Our gate is number 22.|我哋嘅閘口係 22 號。', 'yet|M|（仲）未|I haven\'t eaten yet.|我仲未食飯。', 'plane|O|飛機|The plane is late.|架飛機遲咗。', 'family|O|家人，家庭|My family lives in Hong Kong.|我屋企人住喺香港。', 'listen|V|留心聽|Please listen to me.|請聽我講。', 'talk|V|傾偈，講|Can we talk now?|我哋而家可唔可以傾吓？'] },
      { n: '酒店', w: ['beach|A|沙灘|The kids are at the beach.|細路喺沙灘。', 'close|C|近|My office is close to the station.|我寫字樓近車站。', 'friendly|C|友善|The people here are friendly.|呢度啲人好友善。', 'only|D|唯一，得|I only have ten dollars.|我得十蚊。', 'wall|O|牆|There is a clock on the wall.|牆上有個鐘。', 'window|O|窗|Please open the window.|請開窗。', 'summer|M|夏天|It is hot in summer.|夏天好熱。', 'give|V|俾|Give me your hand.|俾隻手我。'] },
      { n: '寫信返嚟', w: ['write|V|寫|Write your name here.|喺度寫你個名。', 'mountain|A|山|We climbed the mountain.|我哋爬咗座山。', 'way|O|路，方法|Can you show me the way?|可唔可以指路俾我？', 'old|C|老，舊|This is an old photo.|呢張係舊相。', 'even|M|連…都，甚至|Even my son can cook it.|連我個仔都識煮。', 'kind|C|好人，好心|You are very kind.|你真係好人。', 'people|S|人|There are many people here.|呢度好多人。', 'see|V|見，睇|See you on Monday.|星期一見。'] }
    ],
    [ /* 9 健康 */
      { n: '食藥', w: ['medicine|O|藥|Take your medicine now.|而家食藥。', 'tablet|O|藥丸|I took one tablet.|我食咗一粒藥。', 'every|D|每|I run every morning.|我每朝跑步。', 'more|D|多啲|Do you want more rice?|要唔要多啲飯？', 'doctor|S|醫生|The doctor is very busy.|醫生好忙。', 'child|O|細路|The child is sleeping.|個細路瞓緊覺。', 'reach|O|掂到，去到|I can\'t reach the box.|我掂唔到個箱。', 'always|M|一定，成日|I always lock the door.|我一定會鎖門。'] },
      { n: '診所', w: ['winter|M|冬天|It is cold in winter.|冬天好凍。', 'season|O|季節|Summer is my favourite season.|夏天係我最鍾意嘅季節。', 'protect|V|保護|This hat will protect you from the sun.|呢頂帽會幫你擋太陽。', 'clinic|A|診所|The clinic is closed on Sunday.|診所星期日休息。', 'weekday|M|平日|I am free on weekdays.|我平日得閒。', 'arm|O|手臂|He broke his arm.|佢整斷咗隻手臂。', 'fever|O|發燒|My son has a fever.|我個仔發燒。', 'feel|V|覺得|I feel much better.|我覺得好好多。'] },
      { n: '見醫生', w: ['back|O|背脊|My back hurts.|我背脊痛。', 'sit|V|坐|Please sit here.|請坐喺度。', 'pain|O|痛|I have a pain in my knee.|我膝頭痛。', 'worse|C|差啲|The weather is worse today.|今日天氣差咗。', 'evening|M|夜晚，黃昏|I cook in the evening.|我夜晚煮飯。', 'stand|V|企|I stand all day at work.|我返工要企成日。', 'half|D|一半|I ate half the cake.|我食咗半個蛋糕。', 'swim|V|游水|My mother swims every day.|我阿媽日日游水。'] },
      { n: '行多啲', w: ['step|O|一步|Take one step back.|退後一步。', 'science|O|科學|I like science books.|我鍾意科學書。', 'study|O|研究，讀書|A new study says coffee is OK.|新研究話飲咖啡冇問題。', 'enough|D|足夠|We have enough food.|我哋夠嘢食。', 'short|C|短，矮|This is a short film.|呢套係短片。', 'exercise|V|運動|I exercise after work.|我收工之後做運動。', 'year|M|年|I moved here last year.|我舊年搬嚟。', 'each|D|每一個|Each ticket is $50.|每張飛 $50。'] }
    ],
    [ /* 10 工作 */
      { n: '同事', w: ['client|O|客戶|I am meeting a client.|我約咗見客。', 'since|M|由…到而家|I have been here since 2015.|我由 2015 年喺度到而家。', 'done|C|做完|The work is done.|啲工作做完喇。', 'morning|M|朝早|I drink tea every morning.|我每朝飲茶。', 'shall|V|不如，要唔要|Shall we go now?|不如而家走？', 'too|M|都，太|I want one too.|我都要一個。', 'copy|O|一份副本|Please send me a copy.|請寄一份俾我。', 'life|O|生活，條命|Life here is slow.|呢度生活好慢。'] },
      { n: '請假', w: ['approve|V|批准|My boss approved the plan.|老細批咗個計劃。', 'day off|O|放假嗰日|Monday is my day off.|我星期一放假。', 'person|O|一個人|This job needs one person.|呢份工要一個人做。', 'consider|V|考慮|Please consider my plan.|請考慮我嘅計劃。', 'both|D|兩個都|Both shops are open.|兩間舖都開。', 'finish|V|做完|I finish work at six.|我六點收工。', 'understand|V|明白|I don\'t understand this letter.|我唔明呢封信。', 'run|V|經營，跑|She runs a small shop.|佢經營一間細舖。'] },
      { n: '搵工', w: ['cafe|A|咖啡店|I will wait in the cafe.|我會喺咖啡店等。', 'full-time|C|全職|I want a full-time job.|我想搵全職工。', 'on time|M|準時|The train was on time.|火車準時到。', 'basic|C|基本|I know basic Japanese.|我識基本日文。', 'require|V|需要，規定要|This job requires English.|呢份工要識英文。', 'tip|O|貼士|He left a big tip.|佢俾咗好多貼士。', 'uniform|O|制服|Our uniform is blue.|我哋制服係藍色。', 'notice|O|通知，通告|Read the notice on the door.|睇吓門上嘅通告。'] },
      { n: '開會', w: ['main|D|主要|This is the main door.|呢度係正門。', 'point|O|重點|What is your point?|你想講乜重點？', 'move|V|搬，郁|We will move next week.|我哋下星期搬。', 'replace|V|換新|I need to replace this lamp.|我要換咗盞燈。', 'list|O|清單|Make a list first.|先整張清單。', 'find|V|搵到|I can\'t find my key.|我搵唔到條鎖匙。', 'hold|V|舉行，揸住|We will hold a meeting on Friday.|我哋星期五會開會。', 'food|O|食物|This food is too hot.|啲嘢食太熱。'] }
    ],
    [ /* 11 新聞 */
      { n: '天氣', w: ['storm|S|風暴|The storm is coming.|風暴嚟緊。', 'south|A|南面|My flat faces south.|我層樓向南。', 'expect|V|預計|We expect rain tonight.|預計今晚落雨。', 'area|A|地區|This is a quiet area.|呢區好靜。', 'noon|M|中午|Meet me at noon.|中午見。', 'safe|C|安全|You are safe here.|你喺度好安全。', 'sea|A|海|The hotel is near the sea.|間酒店近海邊。', 'place|O|地方|I know a good place to eat.|我知有個好地方食嘢。'] },
      { n: '加價', w: ['rise|V|上升|Prices rise every year.|物價年年升。', 'oil|O|油|Oil is expensive now.|而家啲油好貴。', 'plenty|O|好多|We have plenty of time.|我哋有好多時間。', 'angry|C|嬲|My boss was angry.|老細好嬲。', 'some|D|有啲|Some shops are closed.|有啲舖頭閂咗。', 'percent|M|百分之|Fifty percent of us are men.|我哋有百分之五十係男人。', 'buy|V|買|I want to buy a fan.|我想買把風扇。', 'say|V|話，講|What did he say?|佢講咗乜？'] },
      { n: '火警', w: ['fire|O|火，火警|There is a fire in the kitchen.|廚房起火。', 'dog|S|狗|My dog is old.|我隻狗老喇。', 'downstairs|A|樓下|The shop is downstairs.|間舖喺樓下。', 'wake up|V|瞓醒|I wake up at seven.|我七點起身。', 'firefighter|S|消防員|A firefighter saved the cat.|消防員救咗隻貓。', 'dinner|O|晚餐|Dinner is ready.|晚餐好喇。', 'big|C|大|This room is big.|呢間房好大。', 'call|V|打電話，叫做|Call me after work.|收工打俾我。'] },
      { n: '調查', w: ['less|D|少啲|Eat less sugar.|食少啲糖。', 'ask|V|問|Can I ask you something?|可唔可以問你啲嘢？', 'look|V|望|Look at this photo.|睇吓呢張相。', 'phone|O|電話|My phone is broken.|我部電話壞咗。', 'mistake|O|錯誤|I made a mistake.|我做錯咗。', 'lead|V|帶領|She leads our team.|佢帶領我哋隊人。', 'tired|C|攰|You look tired.|你個樣好攰。', 'bed|A|床|The cat is on my bed.|隻貓喺我張床上面。'] }
    ],
    [ /* 12 故事 */
      { n: '行錯門', w: ['turn|V|轉，扭|Turn left here.|喺度轉左。', 'suddenly|M|突然|The light suddenly went out.|盞燈突然熄咗。', 'open|V|打開|Open your book, please.|請打開本書。', 'face|O|塊面|Wash your face.|去洗面。', 'key|O|鎖匙|I can\'t find the key.|我搵唔到條鎖匙。', 'wrong|C|錯|You have the wrong number.|你打錯電話。', 'fifth|D|第五|My office is on the fifth floor.|我寫字樓喺五樓。', 'come|V|嚟|Come here, please.|請過嚟。'] },
      { n: '講意見', w: ['nobody|S|冇人|Nobody knows the answer.|冇人知答案。', 'speak|V|講|Do you speak English?|你識唔識講英文？', 'watch|V|睇（片、戲）|We watch TV after dinner.|我哋食完飯睇電視。', 'video|O|影片|This video is very funny.|呢條片好好笑。', 'parent|S|爸爸或者媽媽|Every parent worries.|每個父母都會擔心。', 'without|M|冇，唔用|I drink coffee without sugar.|我飲咖啡唔落糖。', 'think|V|覺得，諗|I think you are right.|我覺得你啱。', 'calm|C|冷靜|Please stay calm.|請保持冷靜。'] },
      { n: '約會', w: ['nice|C|幾好|The soup is nice.|啲湯幾好飲。', 'happen|V|發生|What happened to your car?|你架車發生咩事？', 'busy|C|忙|I am busy this week.|我今個星期好忙。', 'well|M|好好地|I didn\'t sleep well.|我瞓得唔好。', 'why|M|點解|Why are you late?|點解你遲到？', 'photo|O|相|Can I take a photo?|我可唔可以影張相？', 'together|M|一齊|We had lunch together.|我哋一齊食晏。', 'happy|C|開心|I am happy to see you.|見到你好開心。'] },
      { n: '落雨嗰日', w: ['never|M|從來唔|I never eat meat.|我從來唔食肉。', 'smile|V|笑|The baby smiled at me.|BB 對住我笑。', 'young|C|後生，細個|He looks very young.|佢個樣好後生。', 'boy|S|男仔|The boy is five years old.|個男仔五歲。', 'blue|C|藍色|I like the blue one.|我鍾意藍色嗰個。', 'wet|C|濕|My shoes are wet.|我對鞋濕晒。', 'over|A|喺…上面，完咗|The plane flew over the city.|架飛機飛過城市。', 'thank|V|多謝|I want to thank you.|我想多謝你。'] }
    ]
  ];

  R.stations.push(...stations);R.tricks.push(...tricks);R.texts.push(...texts);R.words.push(...words);
})(window.ENG_ROUTE);
