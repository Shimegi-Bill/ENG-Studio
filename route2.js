/* ENG Studio 第二程教材：第 7–12 站、估字第 7–12 招、閱讀 30 篇、字庫 24 組
   格式同 route.js 一樣（句型 11–16 喺 data.js）。全部原創；人名、公司、電話都係虛構。
   文件多咗五款：shop 網購頁／評語（price 價錢、star 星、who 邊個寫）、pass 車票（cells 三格）、
   label 藥盒、pin 街招、story 故事書。
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序 */
(R => {
  const stations = [
    { n: '網購', can: '自己看貨品頁、評語，買得對、也退得到。', st: [11], art: 's7',
      more: ['哪部便宜一點、哪部較划算', '別人寫的評語是好還是差', '沒有貨、換貨、退款怎麼辦'] },
    { n: '旅行', can: '去到外國，車票、機場、酒店都應付得來。', st: [12], art: 's8',
      more: ['航班延誤了，下一步去哪裏', '從酒店評語看得出好壞', '看得懂朋友寄來的遊記'] },
    { n: '健康', can: '藥盒、診所單張、醫生說的話，看得懂才放心。', st: [13], art: 's9',
      more: ['一天吃多少粒、什麼時候不要吃', '做手術之前要準備什麼', '分得出「一定要」和「最好」'] },
    { n: '工作', can: '看得出同事、老闆客氣的話後面真正想怎樣。', st: [14], art: 's10',
      more: ['客氣地說「不行」', '會議紀錄、請人廣告', '評語裏的讚和彈'] },
    { n: '新聞', can: '看英文新聞，找到誰、什麼事、為什麼。', st: [15], art: 's11',
      more: ['縮短了的標題看得懂', '很長的主角也找到動詞', '贊成和反對兩邊怎樣說'] },
    { n: '故事', can: '讀完一個英文故事，連沒有說出來的東西也明白。', st: [16], art: 's12',
      more: ['誰和誰說了什麼', '人物的心情', '故事其實想說什麼'] }
  ];

  /* ───── 估字第 7–12 招 ───── */
  const tricks = [
    { n: '整塊看', idea: '兩、三個小字黏在一起，意思會變。不要逐個字解，要整塊看。',
      ex: ['The milk has *run out*. Can you buy some?', 'run（跑）＋ out（出）一起 ＝ 用完。', 'Can you buy some'],
      l: [
        { n: '動詞帶着小字', s: [
          ['Please *turn down* the music. The baby is sleeping.', '請把音樂調小一點，嬰兒正在睡覺。', ['調小聲', '轉左', '關門'], 'music|The baby is sleeping', 'turn（轉）＋ down（低）：把聲音轉低。'],
          ['I *ran into* an old friend at the market.', '我在街市碰見老朋友。', ['撞見', '追着', '激怒'], 'an old friend|at the market', '不是真的在跑：ran into ＋人 ＝碰巧看見。'],
          ['The lift *broke down*, so we took the stairs.', '升降機壞了，所以我們走樓梯。', ['壞了', '下到地面', '很快到'], 'so we took the stairs', 'break（破）＋ down：機器壞了，停了。'],
          ['Can you *look after* my dog this weekend?', '這個週末可以幫我照顧狗嗎？', ['照顧', '看着後面', '找'], 'my dog|this weekend', 'look（看）＋ after：看着牠，即是照顧。'],
          ['He *gave up* smoking last year. He feels much better now.', '他去年戒了煙，現在覺得好得多。', ['停止、戒了', '開始', '送給了別人'], 'feels much better now', 'give up ＋正在做的事 ＝不再做。'],
          ['Hurry! The shop will *run out of* bread.', '快點！店裏的麵包快賣光了。', ['用完、賣完', '跑出去買', '多做一些'], 'Hurry', 'run out of ＝用完、賣光。所以要快。']
        ] },
        { n: '兩個名詞拼起來', s: [
          ['Please write your *delivery address* here.', '請在這裏寫下你的送貨地址。', ['送貨的地址', '地址的送貨', '店鋪的電話'], 'write your', '最後那個字才是主角：address（地址）。前面說是哪種地址。'],
          ['I lost my *car key* in the park.', '我在公園弄丟了車匙。', ['那輛車的鑰匙', '用鑰匙開的車', '停車場'], 'lost', '主角是 key（鑰匙）。car 告訴你是哪種。'],
          ['The *customer service desk* is on the second floor.', '客戶服務台在二樓。', ['幫客人的服務台', '買桌子的客人', '二樓的客人'], 'is on the second floor', '從尾看到頭：desk（服務台）← service（服務）← customer（客人）。'],
          ['Check the *size chart* before you order.', '下單之前看看尺碼表。', ['尺碼表', '最長的尺碼', '價錢牌'], 'before you order', 'chart ＝表。size chart ＝寫着尺碼的表。'],
          ['Please bring a *passport photo*.', '請帶一張護照照片。', ['護照用的照片', '拍下一本護照', '護照套'], 'bring', '主角是 photo（照片），不是 passport。'],
          ['The *staff car park* is behind the building.', '員工停車場在大樓後面。', ['員工用的停車場', '停車場的員工', '員工的車'], 'is behind the building', '在大樓後面的是一個地方：car park。']
        ] }
      ] },
    { n: '一字兩義', idea: '很多簡單字有另一個意思。你認識的那個意思說不通，就看旁邊在說什麼。',
      ex: ['There is a *charge* of $20 for a bag.', '不是「充電」。後面有 $20，即是「收費」。', 'of $20'],
      l: [
        { n: '你以為認識的字', s: [
          ['I would like to *book* a table for two.', '我想訂一張兩人桌子。', ['訂位', '一本書', '看書'], 'a table for two', '前面有 to，book 就是動作：訂。'],
          ['There is a $50 *fine* for smoking here.', '在這裏吸煙罰款 $50。', ['罰款', '挺好', '很幼'], '$50|smoking', '有金額，又是吸煙：罰款。'],
          ['Do you have any *change* for the bus?', '你有沒有零錢坐巴士？', ['零錢', '改變', '換衣服'], 'for the bus', '坐巴士要用的，就是零錢。'],
          ['Take a *light* jacket. It is not very cold.', '帶一件薄外套吧，不是很冷。', ['薄', '燈', '明亮'], 'jacket|not very cold', '說一件外套，又不冷：輕、薄。'],
          ['He is a very *kind* man. He helps everyone.', '他很善良，人人都幫。', ['好人', '種類', '小孩'], 'He helps everyone', 'kind 可以是「種類」。說人就是「好心」。'],
          ['Turn *right* at the bank.', '在銀行那裏轉右。', ['右邊', '正確', '立刻'], 'Turn|at the bank', 'right 可以是「對」。說轉彎，就是「右」。']
        ] },
        { n: '外出旅行用', s: [
          ['The *present* price is $80. It was $100 last year.', '現在的價錢是 $80，去年是 $100。', ['現在的', '禮物', '出席'], 'last year', '和「去年」比，present 就是「現在」。'],
          ['We need to *catch* the 8:15 train.', '我們要趕八點十五分的火車。', ['趕上，乘坐', '捉住', '接球'], '8:15 train', '火車不能用手接：catch a train ＝趕上火車。'],
          ['Is this seat *free*?', '這個座位有沒有人坐？', ['沒有人坐', '免費', '自由'], 'this seat', '問座位，free 就是「空着」，不是「免費」。'],
          ['The bus *leaves* at nine.', '巴士九點開出。', ['開出', '那些樹葉', '留下'], 'The bus|at nine', '巴士後面、時間前面，是動作：開走。'],
          ['Please *watch* your bag at the station.', '在車站請看管好你的袋子。', ['看管好', '手錶', '看電影'], 'your bag|at the station', '前面有 Please，即是叫你做：看管着。'],
          ['Your room is on the top *floor*.', '你的房間在頂層。', ['樓層', '地板', '花'], 'room|top', 'floor 可以是「地板」。有 top，就是「層」。']
        ] }
      ] },
    { n: '它是誰', idea: '看見 it、they、this 就停一停，回看上一句，找回它指着誰。',
      ex: ['I bought a phone, but *it* was broken.', 'it 指着前面的 phone。', 'a phone'],
      l: [
        { n: 'it 和 they', s: [
          ['Take an umbrella. *It* is raining.', '帶一把雨傘吧，正在下雨。', ['天氣', '雨傘', '你'], 'is raining', '說天氣、時間，英文用 it 佔着主角的位置，不是指前面的傘。'],
          ['The boxes are heavy. Please don\'t lift *them* alone.', '那些箱子很重，不要自己一個人搬。', ['那些箱子', '那些客人', '那些燈'], 'The boxes', 'them 是很多樣東西。前面只有箱子是很多個。'],
          ['My phone fell on my foot, and *it* still hurts!', '電話掉到我的腳上，到現在還痛！', ['那隻腳', '那部電話', '地板'], 'my foot|hurts', '電話不會痛：it 是腳。'],
          ['The shop sent me two lamps. *One* was broken.', '店鋪寄了兩盞燈給我，有一盞壞了。', ['其中一盞燈', '其中一間店鋪', '我自己'], 'two lamps', '兩盞之中的一盞。'],
          ['Workers asked for more pay, but the company said no. *They* stopped work today.', '員工要求加薪，公司說不行。他們今天停工。', ['那些員工', '那家公司', '那些客人'], 'Workers|stopped work', '誰會停工？是員工。'],
          ['Put the milk back in the fridge or *it* will go bad.', '把牛奶放回冰箱，否則會壞。', ['牛奶', '冰箱', '你'], 'the milk|go bad', '會變壞的是牛奶。']
        ] },
        { n: 'this、that、one', s: [
          ['He never says thank you. *That* makes me angry.', '他從來不說多謝，這件事令我很生氣。', ['他不說多謝', '他這個人很高', '我很生氣'], 'never says thank you', 'That 可以指前面整句：他不說多謝這件事。'],
          ['Don\'t take the black bag. Take the blue *one*.', '不要拿黑色的袋子，拿藍色那個。', ['袋', '外套', '人'], 'the black bag', 'one 代替了 bag，不用再說一次。'],
          ['Turn off the light and lock the door. *This* is very important.', '關燈和鎖門，這件事很重要。', ['關燈和鎖門', '那盞燈很漂亮', '門很重'], 'Turn off the light and lock the door', 'This 指前面剛剛說的兩件事。'],
          ['My flat is smaller than *yours*.', '我的單位比你的小。', ['你的單位', '你本人', '你的公司'], 'My flat', 'yours ＝ your flat。同類的東西才可以比。'],
          ['She lived in Japan for ten years. Her son was born *there*.', '她在日本住了十年，兒子在那裏出生。', ['日本', '家', '醫院'], 'in Japan', 'there 指回前面那個地方。'],
          ['We met in 2010. I was a student *then*.', '我們 2010 年認識，那時我是學生。', ['2010 年', '今年', '之後'], 'in 2010', 'then 指回前面那個時間。']
        ] }
      ] },
    { n: '聽語氣', idea: '英文很客氣，壞消息和命令都說得很軟。看後面那句，才是真正的意思。',
      ex: ['*Unfortunately*, your room is not ready.', '一見 Unfortunately，後面就是壞消息。', 'is not ready'],
      l: [
        { n: '客氣地說不行', s: [
          ['*I\'m afraid* the doctor is not here today.', '不好意思，醫生今天不在。', ['不好意思', '我很害怕', '我很開心'], 'is not here', '不是怕：是客氣地說壞消息。'],
          ['*We regret that* the 9 p.m. show has been cancelled.', '非常抱歉，九點那場取消了。', ['好抱歉', '很高興', '我們記得'], 'has been cancelled', '取消是壞消息，前面就是道歉。'],
          ['That is an interesting idea, but *let\'s think about it*.', '這個主意很可愛，不過先想想吧。', ['暫時不做', '立刻去做', '想到了'], 'but', '讚完有個 but：客氣地說「還不行」。'],
          ['Your work is good. *However*, it was two days late.', '你做得好，不過遲了兩天。', ['不過（後面才是重點）', '所以', '還有'], 'two days late', 'However 後面才是老闆真正想說的話。'],
          ['Thank you for coming. We will *keep your CV on file*.', '多謝你來。我們會保留你的履歷。', ['這次沒有聘請你', '你明天上班', '你弄丟了履歷'], 'Thank you for coming', '請你的話就會說什麼時候上班。只說保留履歷，即是這次不請。'],
          ['*I wish I could*, but I have to work on Sunday.', '我也想，不過星期日要上班。', ['我去不了', '我一定去', '我想上班'], 'but I have to work', 'I wish I could ＝很想，但是做不到。']
        ] },
        { n: '客氣地叫你做', s: [
          ['*Could you* send me the file by noon?', '可以中午前把檔案傳給我嗎？', ['叫你做', '問你懂不懂', '說他做了'], 'by noon', '有時限，不是問你懂不懂：是叫你做。'],
          ['*Would you mind* closing the window? I\'m cold.', '可以關窗嗎？我很冷。', ['請你幫忙', '問你生氣嗎', '叫你不要關'], 'I\'m cold', '他冷，所以想你關窗。'],
          ['*You may want to* bring a jacket. The cinema is very cold.', '最好帶外套，戲院很冷。', ['最好', '你不准', '你已經'], 'is very cold', '客氣地給建議：最好帶。'],
          ['*Kindly* pay before 5 p.m., or we will close your order.', '請在五點前付款，否則會取消你的訂單。', ['請', '好心人', '慢慢'], 'or we will close your order', '後面有後果，即是一定要做。Kindly ＝請。'],
          ['*It would be great if* you could finish this today.', '如果你今天可以做完就好了。', ['想你今天做完', '你做得很厲害', '不用做'], 'finish this today', '說得很軟，其實是想你今天交。'],
          ['Visitors *are asked to* wait outside.', '訪客請在外面等。', ['要（客氣說法）', '問問題', '已經'], 'wait outside', '不是「被人問」：是客氣地說你要怎樣做。']
        ] }
      ] },
    { n: '縮短了', idea: '通告和標題要省位置，會把字縮短、拿走 the 和 is。補回去就看得懂。',
      ex: ['Meeting at 3, Room 5. Reply *ASAP*.', 'as soon as possible ＝ 越快越好。', 'Reply'],
      l: [
        { n: '縮寫', s: [
          ['*Max.* 4 people in this lift.', '這部升降機最多 4 個人。', ['最多', '最少', '大約'], '4 people', 'maximum 縮短 ＝最多。'],
          ['Lunch $90 *incl.* a drink.', '午餐 $90，包一杯飲品。', ['包', '不包', '或者'], 'a drink', 'incl. ＝ including，包括。'],
          ['The time of the party is *TBC*. We will tell you soon.', '派對時間還沒定，我們很快告訴你。', ['未確定', '取消了', '很早'], 'We will tell you soon', 'to be confirmed ＝等確定。'],
          ['Flat for rent. No agents. Call Ho *re* viewing.', '有房子出租，中介免問。看房子請打電話給何先生。', ['關於', '再一次', '不要'], 'Call|viewing', 're ＝ about。email 標題經常看到。'],
          ['Open daily *exc.* Mon.', '每天開門，星期一除外。', ['除了', '包括', '直到'], 'Open daily', 'exc. ＝ except，除了。Mon. ＝ Monday。'],
          ['Bring a pen, paper, *etc.*', '帶筆、紙之類的東西。', ['等等', '不用帶', '一定'], 'a pen, paper', '列完一堆東西，最後加 etc. ＝等等。']
        ] },
        { n: '標題短字', s: [
          ['Police *probe* bank fire', '警方調查銀行火警', ['調查', '放火', '開銀行戶口'], 'Police|fire', '火警之後，警察會做什麼？查。'],
          ['Shop *axes* 50 jobs', '有店鋪裁員 50 人', ['裁走', '多加', '找到'], '50 jobs', 'axe 是斧頭：砍掉 ＝裁員。'],
          ['Two *held* after bag theft', '有人偷袋子，兩人被捕', ['被人逮捕了', '抱着', '贏了'], 'after bag theft', '有人偷東西，兩個人被警察抓住。標題拿走了 were。'],
          ['Rain to *hit* city tonight', '今晚有大雨到', ['會來到', '打人', '停止'], 'Rain|tonight', '標題 to ＋動詞 ＝將會。hit ＝達到、影響。'],
          ['Oil prices *slump* after good news', '有好消息之後油價急跌', ['急跌', '急升', '沒有變'], 'good news', 'slump 就像整個人倒下：下跌。對買油的人是好事。'],
          ['Minister *quits* over money row', '部長因為金錢爭執辭職', ['辭職', '安靜', '加薪'], 'over money row', 'row 在這裏是「吵架」。出了事，部長不做了。']
        ] }
      ] },
    { n: '沒有說出來', idea: '好的文章不會什麼都說出來。把線索拼起來，問自己：那麼即是怎樣？',
      ex: ['He looked at the clock and *started to run*.', '沒有說他遲到，但是看完鐘就跑，你就知道了。', 'looked at the clock'],
      l: [
        { n: '猜心情', s: [
          ['She read the letter and *threw it in the bin*.', '她看完那封信，把它扔進垃圾桶。', ['她很生氣', '她很開心', '她很餓'], 'read the letter', '看完立刻扔掉，那封信一定令她不高興。'],
          ['He checked his phone *every two minutes*.', '他每兩分鐘看一次電話。', ['他在等別人回覆', '他很無聊', '他想睡'], 'checked his phone', '看得這麼頻密，即是在等一個很重要的消息。'],
          ['Tom *couldn\'t stop smiling*. "I start on Monday!" he said.', 'Tom 笑得停不下來。「我星期一上班了！」他說。', ['他找到工作了', '他不見了錢', '他病了'], 'I start on Monday', '開心，又說星期一開始：找到工作了。'],
          ['The boy looked at the big dog and *stood behind his mother*.', '男孩看着大狗，躲在媽媽後面。', ['他很害怕', '他想買狗', '他很冷'], 'the big dog', '躲在媽媽後面，即是怕那隻狗。'],
          ['"It\'s fine," she said, and *closed the door hard*.', '「沒事。」她說完，大力關門。', ['其實她很生氣', '她真的沒事', '她想外出'], 'It\'s fine', '口裏說沒事，但是做出來的事告訴你她很生氣。'],
          ['He put on his best shirt and *brushed his teeth twice*.', '他穿上最漂亮的衣服，刷了兩次牙。', ['他要見重要的人', '他準備睡覺', '他牙痛'], 'his best shirt', '穿漂亮衣服，刷兩次牙：想給人好印象。']
        ] },
        { n: '猜他想說什麼', s: [
          ['The food was cold, and we waited an hour. *We won\'t be back*.', '食物全冷了，還等了一個小時。我們不會再來。', ['那間餐廳很差', '他們搬了家', '他們還沒吃飽'], 'cold|waited an hour', '冷、等得久，不再來：即是差評。'],
          ['"Is it far?" "*Bring good shoes*."', '「遠不遠？」「穿一雙好走的鞋。」', ['很遠', '很近', '不用穿鞋'], 'Is it far?', '沒有直接答很遠，但是叫你穿好走的鞋子。'],
          ['"Can Ken cook?" "*Well, he can make tea*."', '「Ken 會不會做飯？」「嗯，他會泡茶。」', ['不會做飯', '做飯很好吃', '他開茶餐廳'], 'Can Ken cook?', '只說到泡茶，即是其他都不會。'],
          ['The shop is always full, but *nobody buys anything*.', '店鋪經常很多人，但是沒有人買東西。', ['店鋪賺不到錢', '店鋪生意很好', '店鋪沒有人知道'], 'but', '人多但是沒有人買，即是沒有生意。'],
          ['My father is 80. *He still beats me at tennis*.', '我爸爸 80 歲，打網球還贏我。', ['他身體很好', '他經常打我', '他不喜歡我'], 'is 80', '80 歲還能贏年輕人，即是很壯健。beat 在這裏是「贏」。'],
          ['Everyone says they love the park. *Nobody wants to pay for it*.', '人人都說喜歡那個公園，但是沒有人想付錢。', ['口裏說喜歡，但不肯出錢', '公園要收入場費', '沒有人去公園'], 'love the park', '兩句放在一起，才看見作者想說的：光說不做。']
        ] }
      ] }
  ];
  /* ───── 閱讀：每站 4 篇＋過關 1 篇 ───── */
  const texts = [
    /* 7 網購 */
    [
      { k: 'shop', t: '背包貨品頁', from: 'PackRight', head: 'Everyday Backpack', price: '$329', star: 4.5, pic: 'pack', b: `
S This backpack|V is|C light, strong and *waterproof*.=這個背包輕、結實，又防水。
S Your things|V stay|C dry|M even in heavy rain.=就算下大雨，你的東西也是乾的。
S It|V has|O three pockets|- and|O a special place|D for your laptop.=有三個袋子，還有一個位置專門放手提電腦。
S The *straps*|V are|C soft,|- so|S your shoulders|V won't hurt.=帶子很軟，肩膀不會痛。
S It|V comes in|O black, green and blue.=有黑、綠、藍三種顏色。

S The green one|V is|C almost *sold out*:|S only two|V are left.=綠色差不多賣光，只剩兩個。
S Delivery|V is|C free|M if you spend more than $300.=買滿 $300 免運費。`,
        w: [['waterproof', 2, ['防水', '很重', '很便宜'], 'heavy rain|dry', 'water（水）＋ proof（防）＝防水。下大雨也全乾。'], ['straps', 5, ['帶', '顏色', '拉鏈'], 'your shoulders', '背包上面和肩膀有關的，就是帶子。'], ['sold out', 7, ['賣光', '減價', '推出新款'], 'only two are left', 'sold（賣）和 out（清光）一起看：賣光了。']],
        q: [['買這個背包要付運費嗎？', '不用，過了 $300', '要，加 $30', '買兩個才免', 6], ['哪個顏色要快點買？', '綠色', '黑色', '藍色', 5], ['下大雨會怎樣？', '東西也是乾的', '背包會掉色', '帶子會斷', 1]] },
      { k: 'shop', t: '用家評語', from: 'Reviews', head: 'Nice look, bad shoes', who: 'Tom K.', star: 2, pic: 'shoe', b: `
S I|V bought|O these shoes|M for work.=我買這雙鞋子上班穿。
S They|V look|C nice|- and|S they|V are|C cheaper|M than other *brands*.=挺漂亮，又比其他牌子便宜。
M After three weeks,|- however,|S the bottom|V *came off*.=但是三個星期之後，鞋底掉了。
S They|V are|C also smaller|M than normal,|- so|V order|O a bigger size.=還比正常的小，所以要買大一個碼。

S I|V asked for|O my money back|- and|S the shop|V answered|M quickly.=我要求退款，店鋪很快就回覆了。
S The *quality*|V is|C poor,|- but|S the service|V is|C great.=質量很差，但是服務很好。
S I|V won't buy|O them|M again.=我不會再買。`,
        w: [['brands', 5, ['牌子', '鞋帶', '客人'], 'cheaper than other', '和其他什麼比價錢？牌子。'], ['came off', 7, ['掉了', '洗乾淨', '變漂亮了'], 'the bottom|After three weeks', 'come（來）加 off（離開）：離開了原本的位置，即是掉了。'], ['quality', 5, ['質素', '價錢', '顏色'], 'poor|the service', '鞋子穿三個星期就壞，差的是質量。']],
        q: [['他最後怎樣看？', '鞋子差，服務好', '鞋子好，服務差', '兩樣都好', 5], ['想買的話，怎樣選碼？', '大一個尺碼', '小一個碼', '正常碼', 3], ['鞋子出了什麼事？', '鞋底掉了', '掉色', '太大', 2]] },
      { k: 'mail', t: '有一件沒有貨', from: 'QuickBox Shop', sub: 'About your order', pic: 'box mail', b: `
- Hi Ben,=Ben：

- Thank you|M for your order.=多謝你下單。
S One item, the desk lamp,|V is|C *out of stock*.=其中一樣，桌燈，沒有貨。
S We|V have packed|O the other two items|- and|V will send|O them|M today.=另外兩件我們已經包好，今天寄出。
S They|V should arrive|M by Friday.=應該星期五之前到。
S You|V can track|O the box|M with this number:|- QB2208.=你可以用這個號碼查箱子到了哪裏：QB2208。

S The lamp|V will be sent|M *separately*,|M in about ten days.=桌燈會分開寄，大約十天後。
V Would|S you|V *prefer*|O a refund|M for the lamp?=桌燈你想不想改為退款？
V Just click|O the button|A below.=按下面的按鈕就行。

S There|V is|O no charge|M for the second delivery.=第二次送貨免費。
- Best regards,=此致
- The QuickBox Team=QuickBox 團隊`,
        w: [['out of stock', 7, ['沒有貨', '減價', '很重'], 'in about ten days', 'stock ＝存貨，out of ＝用完。沒有貨，所以要等十天。'], ['separately', 2, ['分開', '一起', '免費'], 'the other two items|The lamp', 'separate（分開）＋ ly ＝分開地。'], ['prefer', 4, ['比較想要', '忘記了', '已經收到'], 'a refund|Just click', '問你選哪樣：等貨，還是比較想退款。']],
        q: [['星期五之前會收到什麼？', '另外兩件貨', '桌燈', '退款', 4], ['桌燈什麼時候寄？', '大約十天後', '今天', '星期五', 6], ['不想等桌燈，可以怎樣？', '按按鈕退款', '打電話投訴', '多付一點運費', 7]] },
      { k: 'sms', t: '換大一點的外套', who: 'Shop Help', pic: 'shirt arrow', b: `
A>- Hi!|M How|V can|S I|V help?=你好！有什麼可以幫你？
B>S I|V tried on|O the jacket|M yesterday,|- but|S it|V doesn't fit.=我昨天試了那件外套，但是不合身。
B>V Can|S I|V *exchange*|O it|M for a larger one?=可以換大一點的嗎？
A>- Of course.|V Is|S it|C still *unused*?=當然可以。那件外套還沒穿過吧？
B>- Yes.|S The label|V is|M still on it.=對，標籤還在。
A>- Great.|V Put|O it|A in the box|- and|V *drop it off*|A at any of our shops.=好。放回盒子裏，拿到我們任何一家店鋪放下。
B>V Do|S I|V need to pay?=要付錢嗎？
A>- No,|S returns|V are|C free|M within 30 days.=不用，30 天內退貨免費。
A>V Don't forget|O your receipt!=不要忘記收據！`,
        w: [['exchange', 5, ['換', '洗', '賣'], 'doesn\'t fit|a larger one', '不合身，想要大一點的：換。'], ['unused', 2, ['沒用過', '很舊', '穿了洞'], 'The label', 'un（未）＋ used（用過）＝沒用過。標籤也還在。'], ['drop it off', 7, ['拿去放下', '扔掉它', '穿回身上'], 'at any of our shops', 'drop … off ＝拿到一個地方放下，不是「掉」。']],
        q: [['為什麼要換？', '不合身', '穿了洞', '顏色不對', 1], ['怎樣還外套？', '放回盒子，交到店鋪', '等人上門拿', '去郵局寄', 5], ['多久之內免費？', '30 天', '兩星期', '一年', 7]] },
      { k: 'news', t: '買哪部風扇好？', head: 'Which fan should you buy?', pic: 'question money', b: `
S We|V tested|O two popular fans|M for one month.=我們試了兩款受歡迎的風扇一個月。
S Fan A|V is|C the cheaper one,|M at $180.=A 款便宜一點，$180。
S It|V is|C small|- and|C easy to carry,|- but|S it|V is|C *noisy*.=它小小的，很容易拿，但是很吵。
S You|V may not sleep well|M with it|A in your bedroom.=放在睡房，你可能睡得不好。

S Fan B|V costs|O twice as much.=B 款貴一倍。
S It|V is|C much quieter|- and|V uses|O less *electricity*.=B 款靜很多，用電也少一點。
S It|V also *turns off*|M by itself|M after two hours.=兩個小時之後還會自動關。
- However,|S it|V is|C as heavy as a chair.=不過，它和一張椅子一樣重。

S Our choice|M for the home|V is|C Fan B.=家用，我們選 B 款。
M If you move around a lot,|S Fan A|V is|C good *value*.=如果你經常搬來搬去，A 款值得買。`,
        w: [['noisy', 5, ['很吵', '很漂亮', '很冷'], 'may not sleep well', '睡得不好，因為機器很吵。'], ['electricity', 5, ['電', '水', '紙'], 'uses less', '風扇用的，就是電。'], ['turns off', 7, ['關', '跌倒', '開'], 'by itself|after two hours', 'turn off 一起看：關機。'], ['value', 5, ['划算', '重', '舊'], 'the cheaper one|good', '便宜又合用，就是划算。']],
        q: [['B 款要多少錢？', '$360', '$180', '$90', 4], ['放在睡房，選哪部好？', 'B 款，靜很多', 'A 款，便宜一點', '兩部一樣', 5], ['B 款有什麼不好？', '很重', '很吵', '用很多電', 7]] }
    ],
    /* 8 旅行 */
    [
      { k: 'pass', t: '一日遊車票', from: 'Sunny Tours', head: 'Old Town Walk', cells: [['DATE', '12 MAY'], ['BUS', '4'], ['SEAT', '7A']], pic: 'bus', b: `
V Please *board*|O the bus|M at 9:45.=請九點四十五分上巴士。
S The tour|V will start|M at ten|- and|V finish|M at one.=旅程十點開始，一點結束。
S We|V will walk|A through the old market|- and|V visit|O a *temple*.=我們會走過舊街市，再參觀一間廟。
V Wear|O comfortable shoes|- and|V bring|O some cash.=穿舒服的鞋子，帶一些現金。
S Many small shops|V don't take|O cards.=很多小店不收卡。
S Lunch|V is not included,|- but|S your guide|V can show|O you|O good places.=不包午餐，不過導遊可以介紹好地方。
M If it rains,|S the tour|V will still *go ahead*.=就算下雨，也照常出發。`,
        w: [['board', 8, ['上車', '一塊板', '很悶'], 'the bus', 'board 可以是「板」。後面是 the bus，在這裏就是「上」。'], ['temple', 5, ['廟宇', '機場', '泳池'], 'old market|visit', '舊城區裏，和舊街市一起去看的地方。'], ['go ahead', 7, ['照樣進行', '取消', '改期'], 'still', 'go（去）＋ ahead（向前）：繼續做。']],
        q: [['那天下雨怎麼辦？', '照去', '取消', '改天', 6], ['為什麼要帶現金？', '小店不收卡', '要給導遊', '要買車票', 4], ['午餐怎樣？', '要自己付錢', '包括', '在巴士上吃', 5]] },
      { k: 'notice', t: '航班延誤了', head: 'FLIGHT CHANGES', pic: 'plane clock', b: `
S Flight SK512|A to Osaka|V has been delayed.=SK512 往大阪的航班延誤。
S The new *departure* time|V is|C 15:20.=新的起飛時間是 15:20。
S The plane|V has not arrived|M yet|M because of strong wind.=因為大風，飛機還沒到。
S Passengers|V can get|O a free meal|A at the counter|A near Gate 22.=乘客可以在 22 號閘口附近的櫃枱拿免費餐。
M If you are going to *miss*|O your next flight,|V talk to|O our staff|M now.=如果趕不上下一班機，請立刻找我們職員。
S Families|D with babies|V can wait|A in Room 5.=有嬰兒的家庭可以在 5 號房等。
V Please listen for|O more *announcements*.=請留意之後的廣播。`,
        w: [['departure', 2, ['起飛', '吃飯', '泊車'], 'Flight|time', 'depart（出發）＋ ure ＝出發，航班就是起飛。'], ['miss', 8, ['趕不上', '掛念', '小姐'], 'your next flight', 'miss 可以是「掛念」。後面是航班，即是趕不上。'], ['announcements', 5, ['廣播', '禮物', '行李'], 'listen for', '在機場要留心聽的，就是廣播。']],
        q: [['為什麼會延誤？', '大風', '下雪', '飛機壞了', 2], ['免費餐在哪裏拿？', '22 號閘口附近', '5 號房', '飛機上面', 3], ['哪些人要立刻找職員？', '趕不上下一班機的人', '去大阪的人', '想吃東西的人', 4]] },
      { k: 'shop', t: '酒店評語', from: 'Harbour Hotel', head: 'Small room, big smile', who: 'The Lams', star: 4, pic: 'bed', b: `
S We|V have just spent|O a week|A at this hotel.=我們剛剛在這家酒店住了一個星期。
S It|V is|C close to the beach|- and|C five minutes from the night market.=它靠近沙灘，走五分鐘就到夜市。
S The room|V was|C small|- but|C *spotless*.=房間小，但是一塵不染。
S The staff|V were|C friendly|- and|V gave|O us|O a map.=職員很友善，還給了我們地圖。

S The only problem|V was|C the *view*:|S our window|V faced|O a wall.=唯一的問題是景觀：窗戶對着一面牆。
S Breakfast|V was|C *fine*,|- but|S it|V was|C the same|M every day.=早餐還可以，不過每天一樣。
S We|V have already booked|O a room|M for next summer!=我們已經訂了明年夏天的房間！`,
        w: [['spotless', 2, ['一塵不染', '很髒', '很黑'], 'small but', 'spot（污點）＋ less（沒有）＝一點髒也沒有。'], ['view', 5, ['景觀', '早餐', '價錢'], 'our window faced a wall', '從窗戶望出去看見的東西。'], ['fine', 8, ['也算可以', '罰款', '很幼'], 'but it was the same', 'fine 可以是「罰款」。這裏說早餐，就是「還可以」。']],
        q: [['他們會不會再來？', '會，已經訂了房間', '不會，房間太小', '還沒決定', 6], ['酒店有什麼不好？', '窗外是牆', '不乾淨', '離沙灘很遠', 4], ['房間怎樣？', '小，但是很乾淨', '大，但是很髒', '小，又很髒', 2]] },
      { k: 'mail', t: '在山上迷路', from: 'Amy', sub: 'Hello from Kyoto', pic: 'train photo', b: `
- Hi Sam,=Sam：

S I|V am writing|O this|A on the train.=我在火車上寫這封信。
S We|V have been|A here|M for five days|- and|S I|V don't want to go home!=我們來了五天，我不想回家！
M Yesterday|S we|V *got lost*|A in the mountains.=昨天我們在山上迷路了。
S An old man|V stopped|O his car|- and|V showed|O us|O the way.=有一個老伯停下車，指路給我們。
S He|V even *gave us a lift*|A to the station.=他還載我們到車站。
S People|V have been|C so kind.=這裏的人很好。

M Tomorrow|S we|V are going to sit|A in a hot *spring*.=明天我們打算去泡溫泉。
V See|O you|M on Monday!=星期一見！
- Amy=Amy`,
        w: [['got lost', 7, ['迷路', '弄丟東西', '很累'], 'showed us the way', '要人指路，即是迷路。'], ['gave us a lift', 8, ['載我們去', '送升降機給我們', '幫我們拿袋子'], 'his car|to the station', 'lift 平時是「升降機」。他有一輛車，即是載我們去。'], ['spring', 8, ['溫泉', '春天', '彈弓'], 'sit in a hot', 'spring 可以是「春天」。可以坐進去、又熱，就是溫泉。']],
        q: [['昨天發生什麼事？', '在山上迷路', '趕不上火車', '弄丟了行李', 3], ['誰幫了他們？', '一個老伯', '車站職員', 'Sam', 4], ['Amy 什麼時候見 Sam？', '星期一', '明天', '五天之後', 8]] },
      { k: 'news', t: '帶少一點，玩多一點', head: 'Pack less, enjoy more', pic: 'bag plane', b: `
S Most travellers|V take|O too many clothes.=大部分旅客都帶太多衣服。
S Heavy bags|V *wear you out*|- and|V cost|O extra money|A at the airport.=重的行李令你很累，在機場還要多付錢。
V Try|O this rule:|V pack|O for five days,|M even if you stay longer.=試試這個規則：就算你留久一點，也只收拾五天的衣服。
S You|V can wash|O your clothes|A at the hotel.=你可以在酒店洗衣服。

V Choose|O colours|D that *match* each other.=選互相搭配得來的顏色。
V Wear|O your heaviest shoes|A on the plane.=最重的那雙鞋，穿着登機。
V Keep|O your medicine and passport|A in your *hand luggage*,|M not in your big bag.=藥和護照放手提行李，不要放大行李。
M If the airline loses your big bag,|S you|V will still have|O the things you need.=就算航空公司弄丟了你的大行李，重要的東西都還在。

- And|V leave|O some *space*|M for gifts!=還有，留一些位置放手信！`,
        w: [['wear you out', 7, ['令你很累', '令你很漂亮', '令你穿多幾件衣服'], 'Heavy bags', 'wear out 一起看，不是「穿」，是「令人很累」。'], ['match', 8, ['搭配', '比賽', '火柴'], 'colours|each other', 'match 可以是「比賽」「火柴」。說顏色，就是「搭配」。'], ['hand luggage', 7, ['手提行李', '手袋店', '大行李'], 'not in your big bag', 'hand（手）＋ luggage（行李）：拿在手上的行李。'], ['space', 8, ['位', '太空', '時間'], 'leave some|for gifts', 'space 可以是「太空」。留給手信的，是「位置」。']],
        q: [['這篇文章叫你怎樣做？', '少帶一點衣服', '買一個大一點的行李箱', '早點去機場', 2], ['為什麼護照不要放大行李？', '大行李可能會不見', '護照很重', '要多付錢', 7], ['最重的那雙鞋怎麼辦？', '穿着登機', '放進大行李', '留在家', 5]] }
    ],
    /* 9 健康 */
    [
      { k: 'label', t: '感冒藥盒', from: 'City Pharmacy', head: 'COLD TABLETS', pic: 'plus', b: `
V Take|O two tablets|M every six hours|M with water.=每六個小時吃兩粒，用水送服。
V Do not take|O more than eight tablets|M in one day.=一天不要吃超過八粒。
S This medicine|V may make|O you|C *drowsy*.=這種藥可能會令你很睏。
M If you feel sleepy,|S you|V must not drive.=如果覺得睏，就不可以開車。
V Stop taking|O the medicine|- and|V see|O a doctor|M if you get a *rash*.=如果出疹，就停藥，去看醫生。
V Always keep|O *it*|A out of the reach of children.=一定要放在小孩碰不到的地方。`,
        w: [['drowsy', 5, ['很睏', '肚子餓', '開心'], 'If you feel sleepy', '下一句就用 sleepy 再說一次。'], ['rash', 5, ['出疹', '加薪', '放假'], 'see a doctor|Stop taking', '要停藥、看醫生，即是身體有不妥。'], ['it', 9, ['這種藥', '那杯水', '車'], 'This medicine|children', '整個盒子都是在說這種藥，it 就是它。']],
        q: [['一天最多吃多少粒？', '8 粒', '2 粒', '6 粒', 1], ['吃完很睏，不可以做什麼？', '開車', '喝水', '吃飯', 3], ['身體出疹怎麼辦？', '停藥，看醫生', '多吃兩粒', '多喝一點水', 4]] },
      { k: 'letter', t: '診所單張', from: 'Hill Road Clinic', sub: 'Get ready for winter', pic: 'plus', b: `
S Winter|V is|C flu season.=冬天是流感季節。
S A flu *jab*|V is|C the best way to protect yourself.=打流感針是保護自己最好的方法。
S It|V is|C free|M for people over 50.=50 歲以上的人免費。
S Everyone else|V has to pay|O $220.=其他人要付 $220。

S You|V don't have to book:|V just *walk in*|M on any weekday.=不用預約，平日直接走進來就可以。
S Your arm|V might feel|C *sore*|M for a day or two.=你的手臂可能會痛一兩天。
S This|V is|C normal.=這是正常的。
M If you have a fever,|S you|V should wait|M until you feel better.=如果發燒，應該等好了才來。`,
        w: [['jab', 5, ['針', '飯', '外套'], 'protect yourself|Your arm', '可以防流感，又打在手臂：打針。'], ['walk in', 7, ['直接走進來', '遠足', '走開'], 'don\'t have to book', '不用預約，走進去就可以。'], ['sore', 5, ['痛', '長', '乾淨'], 'Your arm might feel', '打完針，手臂會有什麼感覺？']],
        q: [['誰免費？', '50 歲以上的人', '小孩', '所有人', 2], ['打完針手臂痛，怎麼辦？', '正常，等一兩天', '立刻看醫生', '再打一次', 6], ['什麼時候不要去打？', '發燒的時候', '平日', '冬天', 7]] },
      { k: 'talk', t: '背部痛', av: 'doc', pic: 'man chair', b: `
A>S What|V is|C the problem?=有什麼不舒服？
B>S My back|V hurts|M when I sit|M for a long time.=我坐久了，背就會痛。
A>M How long|V have|S you|V had|O this pain?=痛了多久？
B>M About two months.|S It|V is|C worse|M in the evening.=大約兩個月。晚上會痛一點。
A>S You|V should stand up|M every half hour|- and|V *stretch*.=你應該每半小時站起來，伸展一下。
A>S Swimming|V could also help.=游泳也可能有幫助。
B>V Do|S I|V need|O an X-ray?=要不要照 X 光？
A>- Not yet.|V Try|O *this*|M for four weeks|M first.=暫時不用。先試這個方法四個星期。
A>M If the pain *gets worse*,|V come back|M sooner.=如果痛得更厲害，就早點回來。`,
        w: [['stretch', 5, ['伸展', '睡覺', '吃藥'], 'stand up', '站起來之後做，對背部好：伸展。'], ['this', 9, ['站起來伸展、游泳', '照 X 光', '吃止痛藥'], 'stand up|Swimming', 'this 指前面醫生教的做法。'], ['gets worse', 7, ['差了', '好起來', '弄丟了'], 'come back sooner', 'get（變）＋ worse（更差）：變差。']],
        q: [['醫生叫他怎樣做？', '每半小時站起來', '每天照 X 光', '坐着別動', 4], ['什麼時候痛一點？', '晚上', '早上', '游泳的時候', 3], ['什麼時候要早點回來？', '痛得更厲害', '四個星期之後', '好起來之後', 8]] },
      { k: 'news', t: '真的要走一萬步嗎？', head: 'Do you need 10,000 steps?', pic: 'shoe question', b: `
S Many people|V try to walk|O 10,000 steps|M a day.=很多人試着每天走一萬步。
- But|S this number|V came from|O an old *advert*,|M not from science.=但是這個數字來自一個舊廣告，不是科學。
S New studies|V say|N 7,000 steps may be enough.=新研究說，七千步可能已經足夠。

S You|V don't have to do|O *them*|M all at once.=不用一次走完。
S Three short walks|V can be|C as good as one long walk.=三次短的步行，可以和一次長的步行一樣好。
S People|D who sit all day|V should use|O the stairs.=經常坐着的人，應該試試走樓梯。
M If you haven't exercised for years,|V *build up*|M slowly.=如果很多年沒有運動，要慢慢加上去。
V Start|M with ten minutes|- and|V add|O a little|M each week.=從十分鐘開始，每個星期加一點。`,
        w: [['advert', 5, ['廣告', '醫生', '學校'], 'not from science', '不是科學，是別人賣東西用的廣告。'], ['them', 9, ['七千步', '新研究', '很多人'], '7,000 steps', '可以走、又可以分開做的，是步行。'], ['build up', 7, ['慢慢加上去', '蓋樓', '停下'], 'slowly|add a little each week', '不是真的蓋樓：從一點點加到很多。']],
        q: [['新研究說走多少步可能就夠？', '七千步', '一萬步', '三千步', 2], ['「一萬步」怎樣來？', '舊廣告', '新研究', '醫生', 1], ['很久沒有運動，應該怎樣？', '慢慢加', '立刻走一萬步', '不要走路', 6]] },
      { k: 'letter', t: '做手術之前', from: 'Green Hospital', sub: 'Before you come', pic: 'plus', b: `
- Dear Ms Lam,=林女士：

S Your *operation*|V is|M on Thursday, 9 March,|M at 8 a.m.=你的手術在 3 月 9 號星期四早上 8 點。
S You|V must not eat|M after midnight.=半夜之後不可以吃東西。
S You|V may drink|O a little water|M until 6 a.m.=早上 6 點前可以喝少量水。
S You|V must tell|O the doctor|M about any medicine you take.=正在吃什麼藥，一定要告訴醫生。

V Leave|O your *jewellery*|A at home|- and|V wear|O loose clothes.=首飾留在家裏，穿寬鬆的衣服。
S You|V can go home|M the same evening.=你當晚就可以回家。
- However,|S you|V must not travel|M alone,|- so|V ask|O a friend|N to *pick you up*.=但是不可以自己一個人走，所以找一個朋友來接你。
M If you feel sick before *then*,|V call|O us|M on 2555 0166.=如果那天之前不舒服，請打 2555 0166 給我們。`,
        w: [['operation', 5, ['手術', '生日', '旅行'], 'must not eat after midnight|the doctor', '有醫生，又要空肚：手術。'], ['jewellery', 5, ['首飾', '藥', '證件'], 'Leave|at home', '穿戴在身上、做手術要脫下留在家的東西。'], ['pick you up', 7, ['接你', '抱起你', '打電話給你'], 'must not travel alone', '不可以自己走，所以要人來接。'], ['then', 9, ['3 月 9 號', '半夜', '當晚'], '9 March', 'then 指前面說過的日子。']],
        q: [['手術那天早上 7 點，可以喝水嗎？', '不可以', '可以', '可以喝咖啡', 3], ['怎樣回家？', '找朋友接', '自己坐巴士', '坐醫院的車', 7], ['要告訴醫生什麼？', '正在吃什麼藥', '吃了什麼早餐', '住在哪裏', 4]] }
    ],
    /* 10 工作 */
    [
      { k: 'sms', t: '那份報告寄了嗎？', who: 'Kelly', pic: 'list clock', b: `
A>- Morning!|V Has|S the report|V been sent|A to the client?=早安！那份報告寄給客人了嗎？
B>- Not yet.|S Two numbers|V need to be checked.=還沒。有兩個數字要檢查。
A>- OK.|V *Would you mind*|N checking them before lunch?=還沒。可以在吃午飯之前檢查嗎？
A>S The client|V has been waiting|M since Monday.=客人從星期一等到現在。
B>- Sure.|S It|V will be done|M by eleven.=可以。十一點前完成。
A>- Thanks!|S You|V are|C a *lifesaver*.=多謝！你真是大救星。
B>- No problem.|V Shall|S I|V *copy you in*?=小事。寄的時候要不要抄送給你？
A>- Yes, please.|V Send|O a copy|A to Ben|M too.=好啊，也寄一份給 Ben。`,
        w: [['Would you mind', 10, ['客氣地叫你做', '問你生氣嗎', '問你想吃什麼'], 'before lunch|has been waiting', '客氣問法，其實是想你吃午飯之前做好。'], ['lifesaver', 2, ['大救星', '大麻煩', '新客人'], 'Thanks!', 'life（性命）＋ saver（救的人）＝救命恩人，開玩笑地多謝你。'], ['copy you in', 7, ['抄送給你', '影印你', '跟你學'], 'Send a copy', 'copy … in：email 也寄一份給你。']],
        q: [['為什麼還沒寄？', '有兩個數字要檢查', '電腦壞了', '忘記了', 1], ['什麼時候會完成？', '十一點前', '星期一', '吃完午飯', 4], ['客人等了多久？', '從星期一開始', '兩個小時', '一個月', 3]] },
      { k: 'mail', t: '那天可以放假嗎？', from: 'Grace Ho', sub: 'Your day off on 3 May', pic: 'calendar', b: `
- Hi Ben,=Ben：

- Thank you|M for your email.=多謝你的 email。
S I|V *am afraid*|N I can't approve 3 May.=不好意思，5 月 3 號我不能批准。
S Two people|V are|C already on *leave*|M that day.=那天已經有兩個人放假。
S The shop|V can't be run|M by one person.=店鋪不可以只有一個人看守。

V Would|S you|V consider|O 4 or 5 May|M *instead*?=改為 5 月 4 號或者 5 號，好不好？
S Both days|V are|C still free.=兩天都還可以。
V Please tell|O me|M by Friday|M so I can finish the plan.=請在星期五前告訴我，讓我完成更表。
- Thanks for understanding,=多謝體諒，
- Grace=Grace`,
        w: [['am afraid', 10, ['不好意思，不行', '很害怕', '很開心'], 'can\'t approve', '不是真的怕：是客氣地說壞消息。'], ['leave', 8, ['放假', '離開', '樹葉'], 'already on|that day', 'on leave ＝正在放假。平時 leave 才是「離開」。'], ['instead', 4, ['改為', '一起', '已經'], '4 or 5 May|can\'t approve 3 May', '3 號不行，用另一天代替。']],
        q: [['5 月 3 號 Ben 可以放假嗎？', '不可以', '可以', '還沒決定', 2], ['為什麼？', '已經有兩個人放假', 'Ben 放太多假', '店鋪那天關門', 3], ['Ben 要做什麼？', '星期五前選另一天', '找人頂更', '3 號上半天班', 7]] },
      { k: 'pin', t: '請人廣告', from: 'Blue Cup Cafe', head: 'JOIN OUR TEAM', pic: 'cup', b: `
S A full-time *barista*|V is needed|A in our new cafe.=新 cafe 請全職咖啡師。
S No *experience*|V is required:|S you|V will be trained.=不用經驗，我們會教你。
S You|V must be|C friendly and on time.=要友善和準時。
S Basic English|V is needed.=要懂基本英文。

S The pay|V is|C $68 an hour,|M *plus* tips.=薪金每小時 $68，另外有小費。
S Uniforms and meals|V are included.=包制服和膳食。
S *Shifts*|V can be changed|M with one week's notice.=一個星期前通知，就可以調更。
V Email|O your CV|M by 31 July.=請在 7 月 31 日前把履歷用 email 寄來。`,
        w: [['barista', 5, ['咖啡師', '司機', '客人'], 'cafe', 'cafe 請的人，就是沖咖啡的那個。'], ['experience', 5, ['經驗', '制服', '身份證'], 'you will be trained', '會教你，所以不用以前做過。'], ['plus', 5, ['再加', '沒有', '或者'], '$68 an hour|tips', '薪金之外，還有小費。'], ['Shifts', 8, ['更', '衣服', '門'], 'can be changed|notice', '可以調、要早點通知的，是上班的更次。']],
        q: [['不會沖咖啡，可以做嗎？', '可以，會教', '不可以', '要付學費', 1], ['包膳食嗎？', '包', '不包', '只包飲品', 5], ['想調更，要怎樣？', '一個星期前說', '即日說', '不可以調', 6]] },
      { k: 'mail', t: '開完會的重點', from: 'Office Team', sub: 'Notes from Tuesday', pic: 'list people', b: `
- Hi all,=各位：

- Here|V are|S the main points.=以下是重點。
S The move|A to the new office|V has been *put off*|M until October.=搬到新辦公室，推遲到十月。
S The lifts|V haven't been *inspected*|M yet.=升降機還沒檢查。
S Old computers|V will be replaced|M this month.=舊電腦這個月會換。
S Ben|V will make|O a list.=Ben 會做一張清單。

V *Please note*|N that food can't be left in the meeting room.=請留意：會議室裏不可以放食物。
S Ants|V were found|A there|M last week!=上星期在那裏發現螞蟻！
S The next meeting|V will be held|M on 6 June.=下次會議在 6 月 6 號開。`,
        w: [['put off', 7, ['推遲', '取消', '提早'], 'until October|yet', '不是「放下」：put off 一起是「推遲」。'], ['inspected', 5, ['檢查', '油漆', '賣'], 'The lifts|yet', '升降機還沒完成，所以還不能搬：還沒檢查。'], ['Please note', 10, ['要跟的規矩', '叫你寫下', '多謝你'], 'can\'t be left', '客氣，但是後面是規矩，一定要跟。']],
        q: [['搬辦公室怎樣？', '改到十月', '取消了', '下個月搬', 2], ['為什麼會議室不可以放食物？', '有螞蟻', '很小', '很臭', 7], ['Ben 要做什麼？', '做一張電腦清單', '檢查升降機', '買東西吃', 5]] },
      { k: 'mail', t: '老闆的評語', from: 'John Smith', sub: 'Your work this year', pic: 'boss list', b: `
- Dear Amy,=Amy：

- Thank you|M for your hard work|M this year.=多謝你今年這麼努力。
S Your reports|V are written|M clearly|- and|S our customers|V like|O you.=你的報告寫得很清楚，客人都喜歡你。
- However,|S there|V is|O *room for improvement*.=不過，還有些地方要做好一點。
S Three reports|V were sent|C late|M last month.=上個月有三份報告遲了寄。
V *Could you please*|V plan|O your time|M better?=麻煩你把時間計劃好一點。

S A free class|V will be offered|M in May|- and|S I|V *suggest*|N you join it.=五月會有免費課程，我建議你參加。
M If everything goes well,|S your pay|V will *go up*|M in July.=如果一切順利，你七月會加薪。
- Best wishes,=祝好
- John Smith=John Smith`,
        w: [['room for improvement', 10, ['還要做好一點', '房間要裝修', '已經很完美'], 'However|were sent late', '客氣說法：讚完之後，說你有事情還沒做好。'], ['Could you please', 10, ['客氣地叫你做', '問你有沒有空', '多謝你'], 'plan your time better', '雖然是問句，其實是老闆要你做。'], ['suggest', 5, ['建議', '不准', '忘記了'], 'you join it|A free class', '免費課程，老闆想你去：建議。'], ['go up', 7, ['加', '減', '停'], 'If everything goes well', 'pay go up ＝薪金向上，即是加薪。']],
        q: [['老闆不滿意什麼？', '報告遲了寄', '報告寫得差', '對客人沒有禮貌', 4], ['五月老闆想 Amy 做什麼？', '上免費課程', '放假', '多寫三份報告', 6], ['什麼時候可能加薪？', '七月', '五月', '上個月', 7]] }
    ],
    /* 11 新聞 */
    [
      { k: 'news', t: '風暴正在來', head: 'Storm to hit city on Friday', pic: 'rain building', b: `
S A storm|D moving up from the south|V is expected|M on Friday.=由南面上來的風暴，預計星期五到。
S Winds|D of up to 120 km an hour|V are *forecast*.=預測風速最高每小時 120 公里。
S Schools|D in the area|V will close|M at noon.=區內學校中午關門。

S People|D living near the sea|V are asked|N to move to a safe place.=住在海邊附近的人，要搬到安全的地方。
S The city|V has opened|O 40 *shelters*.=市政府開了 40 個避風中心。
S *Approx.* 3,000 beds|V are|C ready.=大約 3,000 張牀準備好。
S The storm|V should be|C over|M by Sunday morning.=風暴應該在星期日早上之前過去。`,
        w: [['forecast', 5, ['預測', '停了', '弄丟了'], 'is expected', '上一句 expected（預計），這句換一個字再說。'], ['shelters', 5, ['避風的地方', '店鋪', '車站'], 'a safe place|beds', '有牀、安全，讓人躲避風暴。'], ['Approx.', 11, ['大約', '最少', '不夠'], '3,000 beds', '句尾有一點，即是縮短了：approximately ＝大約。']],
        q: [['住海邊的人要怎樣？', '搬去安全地方', '留在家', '去學校', 3], ['學校什麼時候關門？', '中午', '晚上', '星期日', 2], ['風暴什麼時候過去？', '星期日早上之前', '星期五', '一個星期後', 6]] },
      { k: 'news', t: '巴士加價', head: 'Bus fares up 5% from Monday', pic: 'bus money', b: `
S Bus *fares*|D in the city|V will rise|M by 5%|M from Monday.=從星期一開始，市內巴士車費加 5%。
S A $10 ticket|V will now cost|O $10.50.=$10 的車票會變成 $10.50。
S The bus company|V says|N the price of oil has *soared*.=巴士公司說，油價急升。
S Children and people|D *aged* 65 or over|V will still pay|O half.=小孩和 65 歲或以上的人，照舊付一半。

S Some passengers|D waiting at the station|V were|C angry.=有些在車站等車的乘客很生氣。
S "The buses|V are|C always late,"|V said|S one woman.=「那些巴士經常遲到，」一個女人說。
S The company|V plans|N to buy 80 new buses this year.=公司今年打算買 80 輛新巴士。`,
        w: [['fares', 5, ['車費', '車站', '司機'], 'will rise by 5%|A $10 ticket', '會加 5%，又和車票有關：車費。'], ['soared', 5, ['升了很多', '跌了', '沒有變'], 'will rise', '巴士要加價，因為油價也上升。'], ['aged', 5, ['多大年紀', '很慢', '住在哪裏'], 'Children|65 or over', '小孩之後，後面有一個數字：年紀。']],
        q: [['為什麼要加價？', '油貴了', '買了新巴士', '乘客多了', 2], ['65 歲以上要付多少？', '一半', '不用付', '加 5%', 3], ['那個女人為什麼生氣？', '巴士經常遲到', '車站太遠', '沒有座位', 5]] },
      { k: 'news', t: '一隻狗救了一家人', head: 'Dog saves family from fire', pic: 'dog fire', b: `
S A dog|D called Lucky|V saved|O a family of four|M last night.=一隻叫 Lucky 的狗，昨晚救了一家四口。
S A fire|V *broke out*|A in their kitchen|M at about 3 a.m.=大約凌晨三點，他們的廚房起火。
S Everyone|V was|C asleep.=所有人都睡着了。
S The dog,|D which sleeps downstairs,|V ran up|- and|V *barked*|M until they woke up.=平時睡在樓下的 Lucky 跑上去，一直吠到他們醒來。

S The family|V *escaped*|A through a window.=一家人從窗口逃走。
S Firefighters|D who arrived ten minutes later|V stopped|O the fire.=十分鐘後到達的消防員救熄了火。
S The cause|D of the fire|V is not|C clear.=起火原因還不清楚。
S "He|V will get|O a very big dinner,"|V said|S Mr Chan.=「牠會有一頓很豐富的晚餐，」陳先生說。`,
        w: [['broke out', 7, ['突然發生', '熄了', '弄壞'], 'A fire|at about 3 a.m.', 'fire 和 broke out 一起，就是「突然起火」。'], ['barked', 5, ['吠', '睡', '吃'], 'The dog|until they woke up', '狗會做、又可以吵醒人：吠。'], ['escaped', 5, ['逃走', '進屋', '望出去'], 'through a window', '家裏着火，從窗戶走了出去。']],
        q: [['誰叫醒他們？', '那隻狗', '消防員', '隔壁', 3], ['他們怎樣離開？', '從窗戶', '從大門', '坐升降機', 4], ['知不知道為什麼起火？', '還不知道', '做飯', '電線壞了', 6]] },
      { k: 'news', t: '上班族睡不夠', head: 'One in three workers too tired', pic: 'zzz bed', b: `
S One in three workers|V sleeps|M less than six hours,|N a new *survey* shows.=一項新調查顯示，三個上班族有一個睡不夠六個小時。
S It|V asked|O 2,000 people|D aged 20 to 60.=它問了 2,000 個 20 至 60 歲的人。
S Most of them|V said|N they look at their phones in bed.=大部分人說，會在牀上看電話。
S People|D working at night|V slept|M the *least*.=上夜班的人睡得最少。

S Dr Ho,|D who led the study,|V says|N tired workers make more mistakes.=帶領研究的何醫生說，累的人會做錯更多事。
S She|V wants|O companies|N to *cut* working hours.=她想公司減工時。
S Some companies|V have already let|O staff|N start later.=有些公司已經讓員工晚一點上班。`,
        w: [['survey', 5, ['調查', '公司', '夜班'], 'asked 2,000 people|shows', '問很多人，再說結果：調查。'], ['least', 4, ['最少', '最多', '最好'], 'less than six hours', 'less（少一點）→ least（最少）。上夜班，睡得最少。'], ['cut', 11, ['減少', '剪開', '加長'], 'working hours', '新聞經常用短字：cut ＝減。工時減少。']],
        q: [['哪些人睡得最少？', '上夜班的人', '20 歲的人', '醫生', 3], ['何醫生想公司怎樣？', '減少工作時數', '加薪', '多請一點人', 5], ['大部分人在牀上做什麼？', '看電話', '看書', '喝咖啡', 2]] },
      { k: 'news', t: '舊學校變新房子', head: 'Old school to become 120 homes', pic: 'building people', b: `
S A school|D built in 1965|V will become|O 120 homes|D for the *elderly*.=一間 1965 年建的學校，會變成 120 個長者單位。
S The building,|D which closed in 2019,|V has been|C empty|M since then.=那座大樓 2019 年停用，之後一直空着。
S Work|V will start|M in March|- and|V take|O approx. two years.=三月動工，大約要兩年。

S Some people|D living nearby|V are|C *against* the plan.=有些住在附近的人反對計劃。
S They|V worry|N there will be more noise and traffic.=他們擔心會吵，又會多了車。
S Others|V *welcome*|O it.=有些人就歡迎。
S "Many older people|D in this area|V live|C alone,"|V said|S Ms Cheung, 72.=「這區很多老人家自己一個人住，」72 歲的張女士說。

S A meeting|V will be held|M on 8 January.|S Time:|C *TBC*.=1 月 8 號會開會，時間還沒定。`,
        w: [['elderly', 5, ['老人家', '小孩', '學生'], 'older people', '後面的女士說 older people，就是他們。'], ['against', 5, ['反對', '很喜歡', '不知道'], 'They worry', '他們擔心會吵，所以反對。'], ['welcome', 4, ['歡迎', '反對', '擔心'], 'Others|Some people', '有些人反對，另一些人（others）就相反。'], ['TBC', 11, ['還沒定', '已經完了', '早上'], 'Time:', '三個大寫字母是縮寫：to be confirmed ＝還沒確定。']],
        q: [['那間學校會變成什麼？', '老人家住的房子', '新學校', '停車場', 0], ['為什麼有人反對？', '怕吵和多車', '太貴', '想要回學校', 4], ['會議幾點開？', '還沒定', '八點', '中午', 7]] }
    ],
    /* 12 故事 */
    [
      { k: 'story', t: '打不開的門', head: 'The Wrong Door', pic: 'door', b: `
M One night,|S Mr Lee|V came|A home|M very late.=有一晚，李先生很晚才回家。
S He|V put|O his key|A in the door,|- but|S it|V didn't turn.=他把鑰匙插進門鎖，但是扭不動。
S He|V tried|M again and again.=他試了又試。
M Suddenly,|S the door|V opened.=突然，那道門開了。

S A woman|D in *pyjamas*|V looked at|O him.=一個穿着睡衣的女人望着他。
C "Who|V are|S you?"|S she|V asked.=「你是誰？」她問。
S Mr Lee|V looked at|O the number|D on the door.=李先生看一看門上面的號碼。
S His face|V *turned red*.=他的臉立刻全紅了。

S He|V lived|A on the fifth floor,|- but|S this|V was|C the fourth.=他住五樓，但是這裏是四樓。
S "I|V am|C so sorry!"|S he|V said,|- and|V *rushed*|A up the stairs.=「真對不起！」他說完，就衝上樓梯。`,
        w: [['pyjamas', 5, ['睡衣', '西裝', '雨衣'], 'very late', '很晚，人在家，穿的是睡衣。'], ['turned red', 12, ['他很不好意思', '他很冷', '他很開心'], 'the number on the door|so sorry', '沒有說他尷尬，但是看完門牌臉就紅了，你就猜到。'], ['rushed', 5, ['衝', '慢慢走', '跌'], 'so sorry|up the stairs', '這麼不好意思，當然會走得很快。']],
        q: [['為什麼鑰匙扭不動？', '他去錯了樓層', '鎖壞了', '拿錯鑰匙', 8], ['他住幾樓？', '五樓', '四樓', '三樓', 8], ['那時是什麼時候？', '晚上', '早上', '中午', 0]] },
      { k: 'letter', t: '吃飯不要看電話', from: 'Letters', sub: 'Phones at dinner', pic: 'phone plate', b: `
S I|V think|N families should eat without phones.=我覺得一家人吃飯，不應該看電話。
M Last Sunday,|S I|V sat|A near a family of four|A in a restaurant.=上星期日，我在餐廳坐在一家四口旁邊。
S Nobody|V spoke|M for twenty minutes.=整整二十分鐘，沒有人作聲。
S The children|V watched|O videos|- and|S the parents|V read|O their email.=小孩看影片，父母看 email。

S Some people|V say|N phones keep children calm.=有人說，電話令小孩安靜一點。
S They|V may *have a point*,|- but|S dinner|V is|C a time to talk.=他們說得也對，但是吃飯是聊天的時間。
M At first,|S my children|V told|O me|N they were *bored*.=起初，我的子女說很悶。
M Now|S they|V ask|O me|N what I did today.=現在他們會問我今天做了什麼。

V Try|O *it*|M for one week.=試試一個星期吧。
- Mrs Ho=何太`,
        w: [['have a point', 7, ['說得有道理', '有一支尖的筆', '說錯了'], 'may|but', 'point 是「重點」。先承認別人說對一點，再用 but 說自己的看法。'], ['bored', 5, ['悶', '開心', '飽'], 'At first|Now', '起初沒有電話不習慣，現在才好起來：悶。'], ['it', 9, ['吃飯不看電話', '帶小孩去餐廳', '看影片'], 'eat without phones', 'it 指整封信叫你做的事。']],
        q: [['何太想說什麼？', '吃飯不要看電話', '餐廳太吵', '小孩不要看 email', 0], ['她怎樣看「電話令小孩安靜一點」？', '有些道理，但是不夠好', '完全同意', '沒有說', 5], ['她的子女現在怎樣？', '會問她今天做了什麼', '還是很悶', '繼續看影片', 7]] },
      { k: 'talk', t: '昨晚的約會', av: 'f1', pic: 'woman heart', b: `
A>M How|V was|S your *date*|M last night?=昨晚的約會怎樣呢？
A>S You two|V looked|C happy together|A in the photo.=照片裏面，你們好像很開心。
B>- *Well…*|S the food|V was|C nice.=呃……食物挺好。
A>- Oh no.|S What|V happened?=不會吧。發生什麼事？
B>S He|V said|N he was ten minutes away,|- but|S he|V came|M an hour later.=他說還有十分鐘到，但是一個小時之後才來。
A>V Did|S he|V *apologise*?=他有沒有道歉？
B>- No.|S He|V asked|O me|N why I looked so tired!=沒有。他還問我為什麼看來這麼累！
A>V Are|S you|V going to see|O him|M again?=你會不會再見他？
B>S I|V told|O him|N I was busy until next year.=我跟他說，我忙到明年。
A>- Ha!|S I|V think|N he *got the message*.=哈！我想他明白了。`,
        w: [['date', 8, ['約會', '日期', '生日'], 'You two|together', 'date 平時是「日期」。兩個人一起、拍照，就是約會。'], ['Well…', 12, ['其實不是挺好', '很滿意', '一口井'], 'the food was nice', '問約會，他只讚食物：沒有說出來的是「其他都不好」。'], ['apologise', 5, ['道歉', '付款', '唱歌'], 'an hour later', '遲了一個小時，應該要做什麼？道歉。'], ['got the message', 7, ['明白你意思', '收到短訊', '弄丟了電話'], 'busy until next year', '不是真的收短訊：是明白你不想再見。']],
        q: [['約會怎樣？', '不要', '很好', '取消了', 2], ['那個男人遲了多久？', '差不多一個小時', '十分鐘', '一天', 4], ['「忙到明年」即是什麼？', '不想再見他', '真的很忙', '明年再約', 8]] },
      { k: 'story', t: '藍色的雨傘', head: 'The Blue Umbrella', pic: 'rain heart', b: `
S It|V was raining|M hard|- and|S Mei|V had|O no umbrella.=正在下大雨，阿美沒有帶傘。
S An old man|A at the bus stop|V held|O his blue umbrella|A over her.=巴士站有一個老伯，用他的藍色雨傘為她擋雨。
S "My bus|V is|A here,"|S he|V said.|V "Take|O this."=「我的車到了，」他說：「這把傘你拿去。」
M Before she could thank him,|S the bus|V *pulled away*.=她還沒來得及多謝，巴士就開走了。

M After that,|S Mei|V took|O the umbrella|A to the same stop|M every wet day.=之後每逢下雨，阿美都帶着那把雨傘去那個車站。
S She|V never saw|O him|M again.=她再也沒有見過那位老伯。

M Ten years later,|S a young boy|V stood|A there,|D wet and *shivering*.=十年之後，有一個小孩站在那裏，全身濕透，冷得發抖。
S Mei|V smiled|- and|V opened|O the blue umbrella.=阿美笑了笑，打開那把藍色雨傘。
S "My bus|V is|A here,"|S she|V said.|V "*Take this*."=「我的車到了，」她說：「這把傘你拿去。」`,
        w: [['pulled away', 7, ['開走了', '停下了', '壞了'], 'the bus|Before she could thank him', '她還沒多謝，車子已經走了。'], ['shivering', 5, ['冷得發抖', '正在笑', '正在跑'], 'wet and', '全身淋濕了，站在這裏，身體會怎樣？'], ['Take this', 12, ['把好意傳下去', '不喜歡那把雨傘', '她趕時間'], 'the blue umbrella|My bus is here', '和老伯當年說的一樣。她沒有解釋，但是你明白。']],
        q: [['老伯為什麼把雨傘給阿美？', '他的車到了，阿美沒有傘', '雨傘壞了', '他買了新的', 2], ['阿美有沒有再看見老伯？', '沒有', '有', '十年之後有', 5], ['那個故事想說什麼？', '好意可以傳下去', '下雨要帶傘', '巴士很快走', 8]] },
      { k: 'story', t: '什麼時候學都不晚', head: 'Her First Book', pic: 'book light', b: `
S Mrs Tam|V left|O school|M at thirteen|M to work in a factory.=譚太十三歲就沒有讀書，去了工廠工作。
M For years,|S she|V told|O people|N she had lost her glasses.=很多年來，她都跟別人說找不到眼鏡。
S The *truth*|V was|N that she couldn't read.=真相是，她不識字。

M When her grandson started school,|S he|V asked|O her|N to read him a story.=孫兒上學之後，叫她讀故事。
S She|V *made one up*|M from the pictures.=她看着圖畫，自己作了一個。
M The next morning,|S she|V *signed up*|M for a night class.=第二天早上，她就報讀了夜校。
S It|V was not|C easy,|- and|S she|V almost stopped|M twice.=不容易，她有兩次差點放棄了。

M Last month,|S she|V read|O her first book|A to him.=上個月，她讀了人生第一本書給孫兒聽。
M By the last page,|S neither of them|V *could see clearly*.=讀到最後一頁，兩個人都看不清楚。
S Her teacher|V says|N Mrs Tam now asks for more homework!=老師說，譚太現在還會問她多拿一些功課！`,
        w: [['truth', 5, ['真相', '眼鏡', '工廠'], 'couldn\'t read|had lost her glasses', '說了很多年謊話，真正原因是不識字。'], ['made one up', 7, ['自己作了一個', '化了妝', '買了一本'], 'from the pictures|couldn\'t read', '不識字，只看圖畫，那個故事就是自己作的。'], ['signed up', 7, ['報名', '簽收', '走了'], 'a night class', 'sign up for a class ＝報名上課。'], ['could see clearly', 12, ['兩個都正在哭', '眼鏡不見了', '房間太暗'], 'her first book', 'neither ＝兩個都不。不是眼鏡的問題：讀完第一本書，感動得哭了。']],
        q: [['她為什麼說找不到眼鏡？', '不想別人知道她不識字', '她真的經常弄丟東西', '想買一副新的', 2], ['什麼令她去讀夜校？', '孫兒叫她讀故事', '工廠要她讀', '老師找她', 3], ['那個故事想說什麼？', '什麼時候開始學都不晚', '小孩要多讀書', '在工廠工作很辛苦', 7]] }
    ]
  ];
  /* ───── 字庫：每站 4 組，每組 8 個字；第 k 組配第 k 篇閱讀 ───── */
  const words = [
    [ /* 7 網購 */
      { n: '看貨品', w: ['pocket|O|小袋子|My phone is in my pocket.|我的電話在那裏。', 'laptop|O|手提電腦|I left my laptop at home.|我把手提電腦遺漏在家裏了。', 'shoulder|O|肩膀|My shoulder hurts.|我肩膀痛。', 'strong|C|結實，強|This box is strong.|這個箱子很結實。', 'dry|C|乾|My clothes are dry now.|我的衣服乾了。', 'special|C|特別|Today is a special day.|今天是特別的日子。', 'delivery|O|送貨|Delivery is free today.|今天免費送貨。', 'spend|V|用（錢），用（時間）|I spend too much money.|我花了太多錢。'] },
      { n: '寫評語', w: ['shoe|O|鞋子|I can\'t find my other shoe.|我找不到另一隻鞋。', 'bottom|A|底|Look at the bottom of the box.|看看箱子底部。', 'normal|C|正常|This noise is normal.|這種聲音是正常的。', 'poor|C|差，窮|The light here is poor.|這裏的光線很差。', 'service|O|服務|The service was very good.|服務很好。', 'answer|V|回答，答案|Please answer my question.|請回答我的問題。', 'quickly|M|很快地|He ate his lunch quickly.|他很快就吃完午飯。', 'again|M|再|Please say it again.|請再說一次。'] },
      { n: '下單', w: ['item|O|一件貨|I ordered one item.|我訂了一件貨。', 'pack|V|收拾，包裝|I need to pack my bag.|我要收拾行李。', 'track|V|追查|You can track the box online.|你可以上網查箱子到了哪裏。', 'second|D|第二|This is my second cup of tea.|這是我的第二杯茶。', 'button|O|按鈕|Push the red button.|按紅色的按鈕。', 'should|V|應該|You should sleep early.|你應該早點睡。', 'today|M|今天|The shop is closed today.|店鋪今天關門。', 'stock|O|存貨|We have no more stock.|我們沒有存貨了。'] },
      { n: '換貨', w: ['try|V|試|Can I try this shirt?|我可以試這件衣服嗎？', 'yesterday|M|昨天|I called you yesterday.|我昨天打過電話給你。', 'fit|V|合身|These shoes don\'t fit.|這雙鞋不合腳。', 'label|O|標籤，牌子|Read the label first.|先看標籤。', 'put|V|放|Put the box on the table.|把箱子放在桌子上。', 'of course|M|當然|Of course you can come.|你當然可以來。', 'within|M|在…之內|Please reply within two days.|請兩天內回覆。', 'great|C|很好|That is a great idea.|好主意。'] }
    ],
    [ /* 8 旅行 */
      { n: '去遊覽', w: ['tour|O|旅程，參觀團|The tour starts at ten.|旅程十點開始。', 'guide|O|導遊|Our guide speaks English.|我們的導遊會說英文。', 'market|A|街市，市場|I bought fish at the market.|我在街市買了魚。', 'comfortable|C|舒服|This bed is comfortable.|這張牀很舒服。', 'cash|O|現金|Do you have any cash?|你有沒有現金？', 'through|A|穿過|We walked through the park.|我們走過公園。', 'lunch|O|午餐|Let\'s have lunch together.|不如一起吃午飯。', 'clothes|O|衣服|My clothes are wet.|我的衣服全濕了。'] },
      { n: '在機場', w: ['wind|S|風|The wind is very strong.|風很大。', 'counter|A|櫃枱|Please pay at the counter.|請在櫃枱付錢。', 'gate|A|閘口|Our gate is number 22.|我們的閘口是 22 號。', 'yet|M|（還）沒|I haven\'t eaten yet.|我還沒吃飯。', 'plane|O|飛機|The plane is late.|飛機遲了。', 'family|O|家人，家庭|My family lives in Hong Kong.|我的家人住在香港。', 'listen|V|留心聽|Please listen to me.|請聽我說。', 'talk|V|聊天，說|Can we talk now?|我們現在可以談談嗎？'] },
      { n: '酒店', w: ['beach|A|沙灘|The kids are at the beach.|小孩在沙灘。', 'close|C|近|My office is close to the station.|我的辦公室靠近車站。', 'friendly|C|友善|The people here are friendly.|這裏的人很友善。', 'only|D|唯一，得|I only have ten dollars.|我只有十元。', 'wall|O|牆|There is a clock on the wall.|牆上有一個鐘。', 'window|O|窗|Please open the window.|請開窗。', 'summer|M|夏天|It is hot in summer.|夏天很熱。', 'give|V|給|Give me your hand.|把手給我。'] },
      { n: '請回信。', w: ['write|V|寫|Write your name here.|在這裏寫你的名字。', 'mountain|A|山|We climbed the mountain.|我們爬了山。', 'way|O|路，方法|Can you show me the way?|可以指路給我嗎？', 'old|C|老，舊|This is an old photo.|這是一張舊照片。', 'even|M|連…也，甚至|Even my son can cook it.|連我的兒子也會做飯。', 'kind|C|好人，好心|You are very kind.|你真是好人。', 'people|S|人|There are many people here.|這裏很多人。', 'see|V|見，看|See you on Monday.|星期一見。'] }
    ],
    [ /* 9 健康 */
      { n: '吃藥', w: ['medicine|O|藥|Take your medicine now.|現在吃藥。', 'tablet|O|藥丸|I took one tablet.|我吃了一粒藥。', 'every|D|每|I run every morning.|我每天早上跑步。', 'more|D|更多|Do you want more rice?|要不要多一點飯？', 'doctor|S|醫生|The doctor is very busy.|醫生很忙。', 'child|O|小孩|The child is sleeping.|小孩正在睡覺。', 'reach|O|碰到，到達|I can\'t reach the box.|我碰不到那個箱子。', 'always|M|一定，經常|I always lock the door.|我一定會鎖門。'] },
      { n: '診所', w: ['winter|M|冬天|It is cold in winter.|冬天很冷。', 'season|O|季節|Summer is my favourite season.|夏天是我最喜歡的季節。', 'protect|V|保護|This hat will protect you from the sun.|這頂帽子會幫你擋太陽。', 'clinic|A|診所|The clinic is closed on Sunday.|診所星期日休息。', 'weekday|M|平日|I am free on weekdays.|我平日有空。', 'arm|O|手臂|He broke his arm.|他弄斷了手臂。', 'fever|O|發燒|My son has a fever.|我的兒子發燒。', 'feel|V|覺得|I feel much better.|我覺得好得多了。'] },
      { n: '見醫生', w: ['back|O|背部|My back hurts.|我背部痛。', 'sit|V|坐|Please sit here.|請坐在這裏。', 'pain|O|痛|I have a pain in my knee.|我膝蓋痛。', 'worse|C|更差|The weather is worse today.|今天天氣更差了。', 'evening|M|晚上，黃昏|I cook in the evening.|我晚上做飯。', 'stand|V|站|I stand all day at work.|我上班要經常站着。', 'half|D|一半|I ate half the cake.|我吃了半個蛋糕。', 'swim|V|游泳|My mother swims every day.|我媽媽每天游泳。'] },
      { n: '多走一點', w: ['step|O|一步|Take one step back.|退後一步。', 'science|O|科學|I like science books.|我喜歡科學書。', 'study|O|研究，讀書|A new study says coffee is OK.|新研究說喝咖啡沒問題。', 'enough|D|足夠|We have enough food.|我們有足夠食物。', 'short|C|短，矮|This is a short film.|這是一部短片。', 'exercise|V|運動|I exercise after work.|我下班之後做運動。', 'year|M|年|I moved here last year.|我去年搬來。', 'each|D|每一個|Each ticket is $50.|每張票 $50。'] }
    ],
    [ /* 10 工作 */
      { n: '同事', w: ['client|O|客戶|I am meeting a client.|我約了見客人。', 'since|M|從…到現在|I have been here since 2015.|我從 2015 年在這裏到現在。', 'done|C|做完|The work is done.|工作做完了。', 'morning|M|早上|I drink tea every morning.|我每天早上喝茶。', 'shall|V|不如，要不要|Shall we go now?|不如現在走？', 'too|M|都，太|I want one too.|我也要一個。', 'copy|O|一份副本|Please send me a copy.|請寄一份給我。', 'life|O|生活，性命|Life here is slow.|這裏的生活很慢。'] },
      { n: '請假', w: ['approve|V|批准|My boss approved the plan.|老闆批了計劃。', 'day off|O|放假那天|Monday is my day off.|我星期一放假。', 'person|O|一個人|This job needs one person.|這份工作要一個人做。', 'consider|V|考慮|Please consider my plan.|請考慮我的計劃。', 'both|D|兩個都|Both shops are open.|兩間店鋪都開。', 'finish|V|做完|I finish work at six.|我六點下班。', 'understand|V|明白|I don\'t understand this letter.|我不明白這封信。', 'run|V|經營，跑|She runs a small shop.|她經營一間小店。'] },
      { n: '找工作', w: ['cafe|A|咖啡店|I will wait in the cafe.|我會在咖啡店等。', 'full-time|C|全職|I want a full-time job.|我想找全職工。', 'on time|M|準時|The train was on time.|火車準時到。', 'basic|C|基本|I know basic Japanese.|我懂基本日文。', 'require|V|需要，規定要|This job requires English.|這份工作要懂英文。', 'tip|O|小費|He left a big tip.|他給了很多小費。', 'uniform|O|制服|Our uniform is blue.|我們的制服是藍色的。', 'notice|O|通知，通告|Read the notice on the door.|看看門上的通告。'] },
      { n: '開會', w: ['main|D|主要|This is the main door.|這裏是正門。', 'point|O|重點|What is your point?|你想說什麼重點？', 'move|V|搬，動|We will move next week.|我們下星期搬。', 'replace|V|換新|I need to replace this lamp.|我要換掉那盞燈。', 'list|O|清單|Make a list first.|先做一張清單。', 'find|V|找到|I can\'t find my key.|我找不到鑰匙。', 'hold|V|舉行，握着|We will hold a meeting on Friday.|我們星期五會開會。', 'food|O|食物|This food is too hot.|食物太熱了。'] }
    ],
    [ /* 11 新聞 */
      { n: '天氣', w: ['storm|S|風暴|The storm is coming.|風暴正在來。', 'south|A|南面|My flat faces south.|我的單位向南。', 'expect|V|預計|We expect rain tonight.|預計今晚下雨。', 'area|A|地區|This is a quiet area.|這區很安靜。', 'noon|M|中午|Meet me at noon.|中午見。', 'safe|C|安全|You are safe here.|你在這裏很安全。', 'sea|A|海|The hotel is near the sea.|酒店靠近海邊。', 'place|O|地方|I know a good place to eat.|我知道有一個好地方吃東西。'] },
      { n: '加價', w: ['rise|V|上升|Prices rise every year.|物價每年上升。', 'oil|O|油|Oil is expensive now.|現在的油很貴。', 'plenty|O|很多|We have plenty of time.|我們有很多時間。', 'angry|C|生氣|My boss was angry.|老闆很生氣。', 'some|D|有些|Some shops are closed.|有些店鋪關了。', 'percent|M|百分之|Fifty percent of us are men.|我們有百分之五十是男人。', 'buy|V|買|I want to buy a fan.|我想買一把風扇。', 'say|V|說|What did he say?|他說了什麼？'] },
      { n: '火警', w: ['fire|O|火，火警|There is a fire in the kitchen.|廚房起火。', 'dog|S|狗|My dog is old.|我的狗老了。', 'downstairs|A|樓下|The shop is downstairs.|店鋪在樓下。', 'wake up|V|睡醒|I wake up at seven.|我七點起牀。', 'firefighter|S|消防員|A firefighter saved the cat.|消防員救了貓。', 'dinner|O|晚餐|Dinner is ready.|晚餐準備好了。', 'big|C|大|This room is big.|這間房間很大。', 'call|V|打電話，稱為|Call me after work.|下班後打電話給我。'] },
      { n: '調查', w: ['less|D|少一點|Eat less sugar.|少吃一點糖。', 'ask|V|問|Can I ask you something?|可以問你一件事嗎？', 'look|V|看|Look at this photo.|看看這張照片。', 'phone|O|電話|My phone is broken.|我的電話壞了。', 'mistake|O|錯誤|I made a mistake.|我做錯了。', 'lead|V|帶領|She leads our team.|她帶領我們的團隊。', 'tired|C|累|You look tired.|你看來很累。', 'bed|A|牀|The cat is on my bed.|貓在我的牀上。'] }
    ],
    [ /* 12 故事 */
      { n: '走錯門', w: ['turn|V|轉，扭|Turn left here.|在這裏轉左。', 'suddenly|M|突然|The light suddenly went out.|燈突然關了。', 'open|V|打開|Open your book, please.|請打開書。', 'face|O|臉|Wash your face.|去洗面。', 'key|O|鑰匙|I can\'t find the key.|我找不到鑰匙。', 'wrong|C|錯|You have the wrong number.|你打錯電話。', 'fifth|D|第五|My office is on the fifth floor.|我的辦公室在五樓。', 'come|V|來|Come here, please.|請過來。'] },
      { n: '說意見', w: ['nobody|S|沒有人|Nobody knows the answer.|沒有人知道答案。', 'speak|V|說|Do you speak English?|你會不會說英文？', 'watch|V|看（影片、電影）|We watch TV after dinner.|我們吃完飯看電視。', 'video|O|影片|This video is very funny.|這段影片很好笑。', 'parent|S|爸爸或者媽媽|Every parent worries.|每個父母都會擔心。', 'without|M|沒有，不用|I drink coffee without sugar.|我喝咖啡不加糖。', 'think|V|覺得，想|I think you are right.|我覺得你是對的。', 'calm|C|冷靜|Please stay calm.|請保持冷靜。'] },
      { n: '約會', w: ['nice|C|挺好|The soup is nice.|這個湯挺好喝。', 'happen|V|發生|What happened to your car?|你的車發生了什麼事？', 'busy|C|忙|I am busy this week.|我這個星期很忙。', 'well|M|好好地|I didn\'t sleep well.|我睡得不好。', 'why|M|為什麼|Why are you late?|你為什麼遲到？', 'photo|O|照片|Can I take a photo?|我可以拍照片嗎？', 'together|M|一起|We had lunch together.|我們一起吃午飯。', 'happy|C|開心|I am happy to see you.|看見你很開心。'] },
      { n: '下雨那天', w: ['never|M|從來不|I never eat meat.|我從來不吃肉。', 'smile|V|笑|The baby smiled at me.|嬰兒對着我笑。', 'young|C|年輕，小時候|He looks very young.|他看來很年輕。', 'boy|S|男孩|The boy is five years old.|男孩五歲。', 'blue|C|藍色|I like the blue one.|我喜歡藍色那個。', 'wet|C|濕|My shoes are wet.|我的鞋子全濕了。', 'over|A|在…上面，結束|The plane flew over the city.|飛機飛過城市。', 'thank|V|多謝|I want to thank you.|我想多謝你。'] }
    ]
  ];

  R.stations.push(...stations);R.tricks.push(...tricks);R.texts.push(...texts);R.words.push(...words);
})(window.ENG_ROUTE);
