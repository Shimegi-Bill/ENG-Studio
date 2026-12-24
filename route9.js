/* ENG Studio 第九程教材「細讀」：第 49–54 站、估字第 49–54 招、閱讀 30 篇、字庫 24 組、說人話 6 課、有沒有說 6 課、剪重點 6 課
   格式同 route.js 一樣（句型 53–58 喺 data.js）。人名、公司、醫院、法庭、樓盤都係虛構；第 53 站百科係真資料，寫之前對過兩個來源
   文件多咗六款：home 樓盤頁（price、cells 3 格、fig 平面圖）、fund 基金單張（risk 1–7、cells 3 格、pts 折線、cap）、ward 醫院文件（cells [姓名, 病房, 日期]、heads 每段標題）、
     court 法庭文件（cells [案件號, 日期]，逐段編號）、wiki 百科（sub、box 資料格、heads 每段標題）、feat 雜誌長文（by 作者、sub 引子、pull 大字引句）
   一站一個 S(站號, {…})：st、tr、tx、wd 同之前一樣；
     pl 說人話 { t, from, tip [標題, 解釋], s [['條文 {艱深字|平常字}…（2–3 處）', 中文, 問題, [啱, 錯, 錯], 解釋]×6] }
     cl 有沒有說 { t, head, from, pic, tip, b 每句「English=中文」（空一行＝另起一段）, s [[英文一句, 中文, y 有說｜n 相反｜u 沒有說, 第幾句（u 寫 -1）, 解釋]×6] }
     cu 剪重點 { t, head, from, pic, tip, b 七句, k 要留低嗰 3 句, r {第幾句: 點解剪得}, sum [[啱, 中文], [錯, 點解唔啱], [錯, 點解唔啱]] }
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序；改咗英文要補錄音 */
(R => {
  R.plains = {}; R.claims = {}; R.cuts = {};
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.plains[n] = m.pl; R.claims[n] = m.cl; R.cuts[n] = m.cu; };

  /* ═════ 第 49 站 買房子 ═════ */
  S(49, {
    st: { n: '買房子', can: '看得懂樓盤、驗樓報告和按揭信，知道自己有什麼權利和責任。', st: [53], art: 's49',
      more: ['艱深的條款，換成平常話', '分得出「有說」和「沒說」', '從長長的電郵剪出重點'] },
    tr: { n: '數字字頭', idea: '有些字，開頭藏着數字：uni 和 mono 是一，bi 和 du 是二，tri 是三，semi 是一半，multi 是很多。先數一數，意思就猜到一半。',
      ex: ['We bought a *duplex*, so there are stairs inside.', 'du 是二，裏面還有樓梯：一個單位，兩層。', 'stairs inside'],
      l: [
        { n: '一、二、三', s: [
          ['The shop has one *unisex* changing room for everyone.', '那家店只有一間男女共用的更衣室。', ['男女共用的', '只限女士的', '很小的'], 'one|for everyone', 'uni（一）＋ sex（性別）＝男女用同一間。'],
          ['The two sisters sang a *duet* together.', '兩姊妹一起唱了一首合唱歌。', ['二人合唱', '搖籃曲', '一支舞'], 'two sisters|together', 'du 是二：兩個人一起唱。'],
          ['She had *triplets*, so they needed three beds.', '她生了三胞胎，所以要三張牀。', ['三胞胎', '三份工作', '三個客人'], 'three beds', 'tri 是三：一次生了三個。'],
          ['He put the camera on a *tripod* so it would not shake.', '他把相機放在三腳架上，不會搖晃。', ['三腳架', '相簿', '肩膀'], 'camera|not shake', 'tri（三）＋ pod（腳）＝三隻腳的架。'],
          ['The city built a *monorail*, a train that runs on one rail.', '城市建了單軌火車，只靠一條路軌行走。', ['單軌火車', '海底隧道', '高速公路'], 'a train|one rail', 'mono（一）＋ rail（路軌）＝只有一條路軌。'],
          ['The magazine is *bimonthly*, so we get six a year.', '這本雜誌兩個月出版一次，一年有六本。', ['兩個月一次', '每天一次', '免費的'], 'six a year', 'bi（二）＋ monthly（每月）＝兩個月一次，一年六本。']] },
        { n: '一半、很多', s: [
          ['They live in a *semi-detached* house and share one wall with the neighbours.', '他們的房子有一面牆和鄰居共用。', ['一邊相連的', '完全獨立的', '有泳池的'], 'share one wall', 'semi（一半）＋ detached（分開）＝只分開了一半。'],
          ['The chairs were placed in a *semicircle* facing the speaker.', '椅子排成半圓形，向着講者。', ['半圓形', '正方形', '長長一行'], 'facing the speaker', 'semi（一半）＋ circle（圓）＝半個圓。'],
          ['You will get a *quarterly* bill, so expect four a year.', '你會收到按季的帳單，一年四張。', ['每季一次的', '每天一次的', '很貴的'], 'four a year', 'quarter 是四分之一：一年分四次。'],
          ['He left the car on the third floor of a *multi-storey* car park.', '他把車泊在多層停車場的三樓。', ['很多層的', '露天的', '免費的'], 'third floor', 'multi（很多）＋ storey（樓層）＝有很多層。'],
          ['The hall is *multipurpose*: weddings, exams and even basketball.', '這個禮堂有很多用途：婚禮、考試，連打籃球也可以。', ['有很多用途', '只給小孩用', '快要拆掉'], 'weddings, exams and even basketball', 'multi（很多）＋ purpose（用途）＝有很多用途。'],
          ['She won the *semi-final* and will play for the gold medal on Sunday.', '她贏了準決賽，星期日爭金牌。', ['準決賽', '第一場比賽', '練習'], 'will play for the gold medal', 'semi（一半）＋ final（決賽）＝還差一場才到決賽。']] }] },
    tx: [
      { k: 'home', t: '樓盤頁', from: 'KEY & DOOR', head: 'Flat 5B, Linden Court', price: '$620,000', cells: [['Beds', '2'], ['Size', '58 m²'], ['Floor', '5 of 8']], fig: 'plan', b: `
S This sunny two-bedroom flat|V is|C five minutes from the tram.=這個陽光充足的兩房單位，離電車站五分鐘。
S The living room|V *overlooks*|O a quiet park,|- and|S nobody|V can build|A in front of it.=客廳看下去是一個寧靜的公園，前面不會再建樓。
S The kitchen|V was *refurbished*|M last year|M with new cupboards and a new floor.=廚房去年翻新過，換了新櫥櫃和新地板。
S The second bedroom|V is|C small,|- but|S it|V would suit|O a child or a home office.=第二間睡房比較小，不過適合小孩住，或者做書房。

S Monthly fees|V are|C $180|- and|V cover|O cleaning, the lift and the guard.=每月管理費一百八十元，包括清潔、升降機和保安。
S Pets|V are|C welcome.|S Parking|V is not included.=可以養寵物，不包車位。
S The owners|V are moving|A abroad,|- so|S they|V hope for|O a quick sale.=業主要搬去外國，所以希望快點賣掉。
S *Viewings*|V are|M by appointment only,|M Tuesday to Saturday.=看房子要先預約，星期二至星期六。`,
        w: [['overlooks', 2, ['從高處看到', '忘記了', '走過去'], 'a quiet park', 'over 是在上面，look 是看：從上面看下去。'], ['refurbished', 5, ['翻新過', '拆掉了', '租出去'], 'new cupboards and a new floor', '新櫥櫃、新地板：答案就在旁邊。'], ['Viewings', 14, ['看房子', '搬家', '付款'], 'by appointment only', 'view 是看，加 ing 就變成「來看」這件事。']],
        q: [['這一頁想做什麼？', '賣一個單位', '租一間辦公室', '請一個保安', 0], ['每月 $180 包括什麼？', '清潔、升降機和保安', '水費和電費', '一個車位', 4], ['業主為什麼想快點賣？', '要搬去外國', '和鄰居吵架', '廚房壞了', 6]] },
      { k: 'mail', t: '經紀的回覆', from: 'Nadia Cole', sub: 'Flat 5B: your three questions', b: `
- Dear Mr Tse,=謝先生：
- Thank you|M for coming to see Flat 5B|M on Thursday.=多謝你星期四來看 5B。
S I|V asked|I the owners|M about the price.=我問過業主價錢。
S They|V will not go|A below $600,000,|- but|S they|V are|C happy to leave the fridge and the beds.=他們最低要六十萬，不過願意留下冰箱和牀。
S The mark on the ceiling|V is|C old.=天花板的污漬是舊的。
S A pipe upstairs|V *burst*|M three years ago|- and|V was repaired|M the same week.=樓上一條水管三年前爆了，同一個星期已經修好。
S You|V are|C entitled to see|O the repair bill.=你有權看那張維修單。

- Finally,|S another buyer|V is coming|M for a second visit|M tomorrow.=最後，另一位買家明天會來看第二次。
S I|V do not want to *rush*|O you,|- but|S a flat like this|V does not stay|A on the market|M for long.=我不想催你，不過這樣的單位很快就有人買。
M If you are serious,|V make|O an *offer*|M by Friday noon.=如果你真的想買，請在星期五中午之前出價。
- Best regards,|- Nadia=祝好，Nadia`,
        w: [['burst', 22, ['爆開', '唱歌', '變乾淨'], 'was repaired', '水管要修理，天花板又有污漬：是爆開了。'], ['rush', 4, ['催', '騙', '罵'], 'does not stay', 'but 轉彎：不想催，但是很快就賣掉。'], ['offer', 8, ['出價', '優惠', '幫忙'], 'buyer|If you are serious', 'offer 平時是提供、優惠。買家 make an offer，就是出價。']],
        q: [['Nadia 寫信來做什麼？', '回答買家的問題', '請他來上班', '介紹另一個單位', 1], ['天花板為什麼有污漬？', '樓上的水管爆過', '業主養狗', '屋頂正在漏水', 5], ['真的想買，要怎樣做？', '星期五中午前出價', '明天再看一次', '先買冰箱', 9]] },
      { k: 'form', t: '驗樓報告', from: 'SAFE HOME SURVEYORS', head: 'Survey Report: Flat 5B', heads: ['The short answer', 'What we found', 'What to do next'], b: `
S The flat|V is|C in good condition|M for its age.=以樓齡來說，單位狀況良好。
S We|V found|O no serious problems|- and|O three small ones.=我們沒有發現大問題，只有三個小問題。

S The bathroom wall|V is|C *damp*,|M because|S the old fan|V does not work.=浴室的牆很潮濕，因為舊抽風機壞了。
S Two windows|V do not close|M properly,|- so|S rain|V could get|A in.=有兩扇窗關不緊，雨水可能會滲進來。
S There|V are|C *hairline* cracks|A above the bedroom door.=睡房門上面有很幼的裂痕。
S They|V are|C only in the paint|- and|V are not|C dangerous.=裂痕只在油漆上，沒有危險。

V Replace|O the fan|M first.|S It|V should cost|O under $300.=先換抽風機，應該不用三百元。
V Ask|O the owner|N to repair the windows|M before you sign anything.=簽任何文件之前，請業主先修好窗。
S We|V had|O no *access* to the roof,|- so|S this report|V does not cover|O it.=我們上不到屋頂，所以報告不包括屋頂。`,
        w: [['damp', 22, ['潮濕', '很新', '很高'], 'the old fan does not work', '抽風機壞了，濕氣走不掉。'], ['hairline', 2, ['很幼的', '很深的', '黑色的'], 'only in the paint', 'hair 是頭髮，line 是線：像頭髮那麼幼。'], ['access', 4, ['可以進去的路', '說明書', '相片'], 'so this report does not cover it', 'so 後面說不包括屋頂：因為上不去。']],
        q: [['報告說單位怎樣？', '大致良好，有三個小問題', '很危險，不要買', '完全沒有問題', 1], ['簽名之前要做什麼？', '請業主修好窗', '自己修理屋頂', '先付三百元', 7], ['報告沒有檢查哪裏？', '屋頂', '浴室', '窗', 8]] },
      { k: 'talk', t: '在銀行談按揭', av: 'staff', pic: 'column money', vo: 'gm', b: `
A>- Good morning.|- How much|V would|S you|V like|N to borrow?=早安，你想借多少？
B>S The flat|V costs|O $610,000,|- and|S we|V have saved|O $130,000.=單位要六十一萬，我們存了十三萬。
A>- So|S you|V need|O a *mortgage* of $480,000.|S That|V is|C possible.=那麼你要借四十八萬按揭，可以的。
A>S We|V can *spread*|O it|M over 25 years.=我們可以分二十五年還。
B>- And|C what|V is|S the interest rate?=利率是多少？
A>S It|V is|C *fixed* at 4.1 per cent|M for three years.|M After that,|S it|V can go|A up or down.=頭三年固定在 4.1 厘，之後可以升或者跌。
B>- What if|S I|V lose|O my job?=如果我沒有了工作呢？
A>V Talk|A to us|M early.|S You|V can stop|O paying|M for up to three months.=早點告訴我們，最多可以停供三個月。
B>- And if|S we|V want|N to pay it all back|M sooner?=如果我們想早點還清呢？
A>S You|V are|C free to do that,|- but|S there|V is|C a small fee|M in the first three years.=可以，不過頭三年要付一點手續費。`,
        w: [['mortgage', 24, ['買房子的貸款', '存款', '管理費'], 'borrow|The flat costs', '兩條線索：要借錢，又是為了單位。'], ['spread', 8, ['分開來還', '塗在麵包上', '傳開去'], 'over 25 years', 'spread 平時是塗牛油。一筆錢也可以「塗開」，分很多年還。'], ['fixed', 8, ['固定不變', '修好了', '壞了'], 'After that, it can go up or down', 'fix 平時是修理。後面說之後才會升跌，即是頭三年不變。']],
        q: [['他們在談什麼？', '借錢買單位', '找工作', '開一家店', 2], ['三年之後，利率會怎樣？', '可能升，可能跌', '一定會跌', '不用再付', 5], ['沒有了工作，可以怎樣？', '最多停供三個月', '不用再還錢', '立刻賣掉單位', 7]] },
      { k: 'letter', t: '按揭批核信', from: 'HARBOUR BANK', sub: 'Your mortgage has been approved', pic: 'column', b: `
- Dear Mr and Mrs Tse,=謝先生、謝太太：
S We|V are|C pleased to tell you|N that your mortgage has been approved.=很高興通知你們，按揭已經批核。
S The bank|V will lend|I you|O $480,000|M over 25 years.=銀行會借四十八萬給你們，分二十五年還。
S Your monthly *repayment*|V will be|C $2,560.=你們每月要還 $2,560。
S This offer|V is|C *valid*|M for 30 days.=這份批核三十日內有效。

S It|V is|C subject to one condition:|S you|V must insure|O the flat|M against fire.=有一個條件：你們必須為單位買火險。
S You|V are|C responsible for|N paying on time.=你們有責任準時還款。
M If you miss two payments *in a row*,|S we|V may ask|I you|N to repay the whole loan.=如果連續兩期沒有還款，我們可能要求你們還清全部貸款。

- Please|V read|O the full terms|- and|V sign|O both copies.=請看清楚所有條款，兩份都要簽名。
V Keep|O one|- and|V send|O the other|A back to us|M by 14 March.=自己保留一份，另一份在三月十四日之前寄回給我們。
- Congratulations|M on your new home!=恭喜你們有新居！`,
        w: [['repayment', 2, ['還款', '維修', '送貨'], 'lend you $480,000', 're 是回去，pay 是付錢：把錢還回去。'], ['valid', 5, ['有效', '很貴', '取消了'], 'for 30 days', '這份批核可以用三十日：有效。'], ['in a row', 7, ['連續', '坐成一行', '太多'], 'miss two payments', '一期接一期排成一行：連續。']],
        q: [['這封信帶來什麼消息？', '按揭批核了', '按揭申請失敗', '單位賣給了別人', 1], ['他們一定要做什麼？', '買火險', '賣掉舊房子', '每星期去銀行', 5], ['連續兩期沒有還款，會怎樣？', '可能要還清全部貸款', '銀行多送一個月', '利率會跌', 7]] }
    ],
    pl: { t: '賣樓合約', from: 'SALE AGREEMENT', tip: ['艱深字，換平常字', '合約喜歡用大字：purchaser 其實是 buyer，prior to 其實是 before。按亮了的字，逐個換走，整條就看得懂。'], s: [
      ['The {purchaser|buyer} {shall|must} pay the {balance|rest of the money} on 30 June.', '買方必須在六月三十日付清餘款。', '六月三十日，買家要做什麼？', ['付清剩下的錢', '搬走', '先付訂金'], 'balance 是餘下的錢，不是平衡。'],
      ['The {vendor|seller} must {vacate the premises|leave the flat} {prior to|before} that day.', '賣方必須在那天之前搬走。', '誰要搬走？', ['賣家', '買家', '經紀'], 'vendor 是賣的那個人。'],
      ['No {alterations|changes} may be made {without the consent of|unless you ask} the owner.', '沒有業主同意，不可以改動。', '想拆掉一面牆，要先怎樣？', ['問准業主', '先拆再說', '付清餘款'], 'alter 是改變，consent 是同意。'],
      ['The flat is sold {in its present condition|as it is now}, {inclusive of|with} all lights and cupboards.', '單位按現狀出售，連同所有燈和櫥櫃。', '有東西壞了，賣家會先修好嗎？', ['不會，現在怎樣就怎樣', '會，全部修好', '只會換燈'], '「現狀」就是現在的樣子，好壞都由你接手。'],
      ['Should the buyer {fail to complete|not finish the deal}, the deposit will be {forfeited|lost}.', '如果買方不完成交易，訂金會被沒收。', '買家反悔，會怎樣？', ['拿不回訂金', '拿回全部訂金', '多付一倍'], 'Should 開頭，即是「如果」。'],
      ['Fees are {payable in advance|paid before each month} and {subject to annual review|may change every year}.', '管理費要預先繳付，每年可能調整。', '管理費會不會變？', ['每年可能會變', '永遠不變', '每個月都減'], 'annual 是每年，review 是再看一次。']] },
    cl: { t: '河邊的房子', head: 'A House by the Canal', from: 'KEY & DOOR', pic: 'home tree', tip: ['它真的有說嗎？', '看完一句，回到文章找。找到一樣的，是有說；找到相反的，是說相反；找不到，就是沒有說。不要自己幫它補上去。'], b: `
This three-bedroom house was built in 1936 and has had only two owners.=這間三房的房子建於 1936 年，只換過兩任業主。
The roof was replaced four years ago.=屋頂四年前換過。
There is a small garden at the back and space for one car at the front.=後面有個小花園，前面可以泊一輛車。
The nearest school is a ten-minute walk away.=最近的學校走路十分鐘。

Trains pass behind the house twice an hour, but the last one is at nine in the evening.=火車每小時在房子後面經過兩次，不過最後一班是晚上九點。
The owners have lived here for thirty years and hope a family will buy it.=業主在這裏住了三十年，希望有一家人買下它。
The price includes the washing machine but not the piano.=價錢包括洗衣機，但不包括鋼琴。`,
      s: [
        ['The roof is four years old.', '屋頂用了四年。', 'y', 1, '四年前換的，今年就是四年。'],
        ['There is space for two cars.', '可以泊兩輛車。', 'n', 2, '文章說只可以泊一輛：one car。'],
        ['The garden gets a lot of sun.', '花園陽光充足。', 'u', -1, '只說花園小，沒有說陽光。'],
        ['You can hear trains all night.', '整晚都聽到火車聲。', 'n', 4, '最後一班是晚上九點，不是整晚。'],
        ['The washing machine comes with the house.', '買房子就有洗衣機。', 'y', 6, 'The price includes：價錢已經包括。'],
        ['The owners are selling because of the noise.', '業主因為太吵才賣房子。', 'u', -1, '它沒有說為什麼賣，原因是自己猜的。']] },
    cu: { t: '經紀的長電郵', head: 'Good news about the house', from: 'Nadia Cole', pic: 'home mail', tip: ['畫走枝葉，留下重點', '重點就是：沒有了它，你就不知道要做什麼。感想、例子、題外話，全部可以畫走。'], b: `
Good news: the owner has agreed to sell the house to you.=好消息：業主答應把房子賣給你。
She is a lovely lady who used to teach the piano.=她是個很好的人，以前教鋼琴。
You need to pay a deposit of $20,000 by Monday.=你要在星期一之前付兩萬元訂金。
That is about the price of a small car, I suppose.=我猜，差不多是一輛小車的價錢。
If you do not, she will sell it to another buyer.=如果不付，她會賣給另一個買家。
At least three other people like it, including a dentist and his brother.=至少還有三個人喜歡它，包括一個牙醫和他的弟弟。
Something like this happened to me last year, and it was quite a story.=去年我也遇過這樣的事，真是說來話長。`,
      k: [0, 2, 4], r: { 1: '題外話', 3: '感想', 5: '例子', 6: '題外話' },
      sum: [['Pay $20,000 by Monday and the house is yours.', '星期一之前付兩萬元，房子就是你的。'], ['The owner used to teach the piano.', '這是題外話，沒有它，信的意思也不變。'], ['Three other people want to buy the house.', '這只是例子，沒有說你要做什麼。']] },
    wd: [
      { n: '看房子', w: ['property|O|物業|They own property in two cities.|他們在兩個城市都有物業。', 'estate agent|S|地產經紀|The estate agent showed us five flats.|地產經紀帶我們看了五個單位。', 'spacious|C|寬敞|The living room is spacious.|客廳很寬敞。', 'basement|A|地牢|We keep the bikes in the basement.|我們把單車放在地牢。', 'square metres|C|平方米|The flat is fifty square metres.|單位有五十平方米。', 'detached|C|獨立（房子）|They dream of a detached house.|他們夢想有一間獨立房子。', 'staircase|A|樓梯|The staircase is narrow and dark.|樓梯又窄又暗。', 'renovate|V|裝修；翻新|We plan to renovate the kitchen.|我們打算裝修廚房。'] },
      { n: '借錢買', w: ['down payment|O|首期|We saved ten years for the down payment.|我們存了十年錢付首期。', 'lender|S|貸款機構|The lender wants to see your payslips.|貸款機構要看你的糧單。', 'valuation|S|估價|The valuation was lower than the price.|估價比售價低。', 'instalment|O|分期的一期|You can pay in twelve instalments.|你可以分十二期付款。', 'guarantee|O|保證|There is no guarantee of a refund.|不保證可以退款。', 'first-time buyer|S|首次置業的人|Is she a first-time buyer?|她是首次置業嗎？', 'household income|O|家庭收入|What is your household income?|你的家庭收入是多少？', 'stamp duty|O|印花稅|The buyer pays the stamp duty.|印花稅由買家付。'] },
      { n: '檢查房子', w: ['mould|O|發霉|There is mould on the bathroom wall.|浴室的牆發霉了。', 'wiring|S|電線|The wiring is forty years old.|電線用了四十年。', 'plumbing|S|水管系統|The plumbing needs some work.|水管系統要修一修。', 'drain|S|去水口；渠|The kitchen drain is blocked.|廚房的去水口塞了。', 'tile|O|瓷磚|One tile has come loose.|有一塊瓷磚鬆了。', 'insulation|O|隔熱層|Good insulation keeps the heat in.|好的隔熱層可以保暖。', 'sturdy|C|堅固|The shelves are old but sturdy.|架子很舊，但很堅固。', 'repaint|V|重新油漆|We will repaint the front door.|我們會重新油漆大門。'] },
      { n: '簽約搬進去', w: ['solicitor|S|律師（合約）|Our solicitor checks every contract.|我們的律師會檢查每份合約。', 'ownership|O|業權|You need papers to prove ownership.|你要有文件證明業權。', 'completion|S|成交|Completion will be on 30 June.|六月三十日成交。', 'settle in|V|安頓下來|It took us a month to settle in.|我們用了一個月才安頓下來。', 'moving van|O|搬家車|The moving van arrived at eight.|搬家車八點到了。', 'spare key|O|後備鑰匙|Leave a spare key with me.|留一條後備鑰匙在我這裏。', 'housewarming|O|入伙派對|You are invited to our housewarming.|請你來我們的入伙派對。', 'resident|S|住客|Every resident gets a card.|每個住客都有一張卡。'] }
    ]
  });

  /* ═════ 第 50 站 投資 ═════ */
  S(50, {
    st: { n: '投資', can: '看得懂基金單張、風險警告和年報信，也認得出投資騙局。', st: [54], art: 's50',
      more: ['小字裏的「可能」和「不保證」', '別人說的話，有沒有證據', '一封長信，剪到剩三句'] },
    tr: { n: '外來小字', idea: '正式文件喜歡用幾個拉丁文、法文小字，好像 per annum、vice versa。不用怕，它們每次都是同一個意思，看前後就猜到。',
      ex: ['The account pays 3% *per annum*, so $100 becomes $103 after a year.', '一年之後才多了三元：per annum 就是每年。', 'after a year'],
      l: [
        { n: '和錢有關', s: [
          ['The country is rich: its income *per capita* is $60,000 for each person.', '這個國家很富有，人均收入六萬元。', ['每個人計', '每間公司計', '每小時計'], 'for each person', 'per 是每，capita 是人頭。'],
          ['You joined in July, so the fee is *pro rata*: half a year, half the price.', '你七月才加入，會費按比例計：半年就付一半。', ['按比例計', '全數付清', '下年才付'], 'half a year, half the price', '用了多少，就付多少。'],
          ['He took two days off *in lieu of* pay: no money, but more rest.', '他用兩天假期代替加班費：沒有錢，但多了休息。', ['代替', '加上', '因為'], 'no money, but more rest', '不收錢，改放假：代替。'],
          ['The tour is *gratis*; you only pay for your lunch.', '導賞團免費，你只需要付午飯錢。', ['免費', '很長', '用英文'], 'you only pay for your lunch', '只付午飯錢，即是團費不用錢。'],
          ['We flew to Rome *via* Dubai, where we changed planes.', '我們經杜拜飛去羅馬，在那裏轉機。', ['經過', '離開', '代替'], 'where we changed planes', 'via 是路過那裏。'],
          ['The shop makes $900 *per diem*, which means each day.', '那家店每天賺九百元。', ['每天', '每人', '每年'], 'each day', 'per 是每，後面自己解釋了。']] },
        { n: '文章常見', s: [
          ['When prices go up, sales go down, and *vice versa*.', '價錢升，銷量就跌；反過來也一樣。', ['反過來也一樣', '很快就沒事', '沒有人知道'], 'go up|go down', '前後掉轉也對。'],
          ['Nobody wants change; they all prefer the *status quo*.', '沒有人想改變，人人都喜歡維持現狀。', ['現狀', '新計劃', '老闆'], 'Nobody wants change', '不想改變，就是保持現在這樣。'],
          ['We have no fixed plan; we meet on an *ad hoc* basis.', '我們沒有固定時間，有需要才開會。', ['有需要才做', '每星期做', '很有禮貌'], 'no fixed plan', '沒有固定，臨時才安排。'],
          ['Check that the charity is *bona fide*, not a trick to take your money.', '查清楚那個慈善機構是不是真的，不要給人騙錢。', ['真的', '很大的', '外國的'], 'not a trick', 'not 後面說是騙局，前面就是相反：真的。'],
          ['The bus broke down *en route* to the airport, so we took a taxi.', '巴士在去機場途中壞了，我們改坐的士。', ['在途中', '到達後', '在車站'], 'to the airport|so we took a taxi', 'route 是路線：在路上。'],
          ['He called her by the wrong name, and that *faux pas* made him blush.', '他叫錯了她的名字，這樣失禮，令他臉也紅了。', ['失禮的事', '有趣的笑話', '好消息'], 'the wrong name|made him blush', '叫錯名又臉紅：做了失禮的事。']] }] },
    tx: [
      { k: 'fund', t: '基金單張', from: 'CLEARWATER FUNDS', head: 'World Shares Fund', risk: 5, cells: [['Yearly fee', '0.4%'], ['Started', '2011'], ['Least you can put in', '$50']], cap: '$100 put in ten years ago', pts: [100, 108, 121, 114, 133, 149, 128, 156, 171, 163, 188], b: `
S This fund|V owns|O small pieces of 900 companies|A in 23 countries.=這個基金持有二十三個國家、九百家公司的一小部分。
M When the companies do well,|S your money|V grows.|M When they do badly,|S it|V *shrinks*.=公司做得好，你的錢就增加；做得不好，就減少。
S We|V charge|O 0.4% a year,|M which is low for a fund like this.=我們每年收 0.4% 費用，在同類基金裏算低。

S There|V is|C a real risk|N that you will get back less than you put in.=你拿回來的錢，真的有可能比放進去的少。
M In 2020,|S the fund|V *tumbled* by a third|M in five weeks.=2020 年，基金五個星期內跌了三分之一。
S It|V climbed back|M within a year,|- but|S nobody|V can promise|N that it will do so next time.=它一年內升回原位，但沒有人保證下次也一樣。
S Past results|V are not|C a *guide* to the future.=過去的成績，不代表將來。
S This fund|V suits|O people who can leave their money alone|M for ten years.=這個基金適合可以十年不動那筆錢的人。`,
        w: [['shrinks', 15, ['縮小', '變大', '停下來'], 'When they do badly|grows', '做得好就 grows，做得不好就相反。'], ['tumbled', 21, ['急跌', '急升', '沒有變'], 'by a third', '後面說升回來（climbed back），所以之前是跌。'], ['guide', 8, ['可以參考的東西', '導遊', '地圖'], 'Past results|the future', 'guide 平時是導遊。這裏是「帶你看將來」的東西，它說沒有這回事。']],
        q: [['這張單張在介紹什麼？', '一個買很多公司的基金', '一家新銀行', '一份保險', 0], ['2020 年發生了什麼事？', '五個星期跌了三分之一', '升了一倍', '停止收費', 4], ['誰適合買？', '可以等十年的人', '下個月要用錢的人', '想快點發財的人', 7]] },
      { k: 'im', t: '「保證賺錢」', from: 'Coach Leon', on: 'typing', vo: 'mf', b: `
A>- Hi!|S A friend|V gave|I me|O your number.|V Do|S you|V want|N to double your money?=你好！朋友給了我你的號碼。想不想把錢變成兩倍？
B>- Which friend?=哪位朋友？
A>S I|V can't say.|S He|V is|C very private.=不方便說，他很低調。
A>S My members|V earn|O 20% a month.|S It|V is|C *guaranteed*.=我的會員每月賺兩成，保證的。
B>S Nobody|V can guarantee|O that.|- What|V do|S you|V invest|A in?=沒有人可以保證這種事。你投資什麼？
A>S A secret system.|S My *track record*|V is|C perfect:|S I|V have never lost.=一套秘密系統。我的紀錄很完美，從來沒有輸過。
A>- But|S the group|V closes|M tonight.|V Send|O $500|M now|- to hold your place.=不過羣組今晚就截止，現在先轉五百元留位。
B>- Send me|O your licence number|- and|S I|V 'll check|O it|A with the regulator.=把你的牌照號碼給我，我去監管機構查一查。
A>S You|V are *missing out*.|S Smart people|V do not ask|O questions.=你會錯過機會的。聰明人不會問問題。
B>S Smart people|V ask|M first.|- Goodbye.=聰明人會先問。再見。`,
        w: [['guaranteed', 18, ['保證的', '很難的', '免費的'], 'Nobody can guarantee', '對方回答「沒有人可以保證」：這個字就是保證。'], ['track record', 7, ['以往的成績', '跑道', '唱片'], 'perfect: I have never lost', '走過的路留下的紀錄：以往的成績。'], ['missing out', 25, ['錯過機會', '數漏了', '走出去'], 'the group closes tonight', '他想你急：再不加入，就錯過了。']],
        q: [['Leon 想你做什麼？', '立刻轉錢給他', '見一位朋友', '學英文', 6], ['哪一樣最可疑？', '保證每月賺兩成', '他打字很快', '他有朋友', 3], ['你怎樣做最聰明？', '查他有沒有牌照', '先轉五百元', '介紹朋友加入', 7]] },
      { k: 'op', t: '我投資的第一年', from: 'MONEY AND ME', who: 'Aaron Pike', head: 'My First Year of Doing Nothing', pic: 'leaf money', b: `
S I|V started|M with $100 a month|- and|O one rule:|V do nothing.=我每月放一百元進去，只有一條規則：什麼也不做。
S It|V sounds|C easy.|S It|V was not.=聽起來很容易，其實不是。
M In March,|S my fund|V dropped|M by a tenth,|- and|S I|V checked|O my phone|M forty times a day.=三月，基金跌了一成，我一天看四十次電話。
S A *colleague*|V sold|O everything.|S He|V looked|C so calm|N that I nearly copied him.=一個同事全部賣掉。他看起來很冷靜，我差點跟着做。

- Instead,|S I|V *deleted*|O the app|- and|V went|A for a walk.=我沒有賣，我刪掉了 App，出去散步。
M By August,|S the price|V had come back.|S My colleague|V bought|M again,|M at a higher price.=到了八月，價錢回來了。同事又買回來，價錢比之前高。
S I|V did not make|O much money|M this year:|O thirty-one dollars.=我今年賺得不多：三十一元。
- But|S I|V learned|N that the hard part is not picking a fund.=但我學到，最難的不是選哪個基金。
S It|V is|C sitting *still*.=最難的是坐着不動。`,
        w: [['colleague', 20, ['同事', '老師', '弟弟'], 'My colleague bought again', '前後說的是同一個人；前面說看着他賣掉，是一起上班的人。'], ['deleted', 24, ['刪掉', '下載', '打開'], 'went for a walk|checked my phone', '之前一天看四十次，現在去散步：把 App 刪掉了。'], ['still', 8, ['不動', '仍然', '安靜的地方'], 'sitting|do nothing', 'still 平時是「仍然」。坐着 still，就是不動。']],
        q: [['作者的規則是什麼？', '放錢進去，然後不動它', '每天買賣一次', '跟着同事做', 0], ['三月發生了什麼事？', '基金跌了一成', '他沒有了工作', '電話壞了', 2], ['作者覺得最難是什麼？', '忍住什麼也不做', '選哪個基金', '賺三十一元', 8]] },
      { k: 'letter', t: '寫給股東的信', from: 'BRIGHT OVEN BAKERIES', sub: 'A letter to our shareholders', pic: 'graph', b: `
- Dear shareholders,=各位股東：
S This|V was|C a hard year,|- and|S I|V will not *sugar-coat*|O it.=這一年很艱難，我不會說得好聽一點。
S Profit|V fell|M by 12%,|M mainly because|S flour|V cost|O almost a third more.=利潤跌了 12%，主要因為麵粉貴了接近三分之一。
S We|V also opened|O two shops|M too early,|- and|S that|V was|C my mistake.=我們也太早開了兩家分店，那是我的錯。

S There|V is|C good news|M too.=也有好消息。
S Online orders|V *doubled*,|- and|S we|V paid off|O our last bank loan|M in May.=網上訂單多了一倍，五月也還清了最後一筆銀行貸款。
S The board|V has decided|N to pay a smaller *dividend* this year:|O four cents a share instead of six.=董事會決定今年派少一點股息：每股四仙，不是六仙。
S We|V would rather keep|O the money|- and|V repair|O our ovens|M than borrow again.=我們寧願留着錢修理焗爐，也不想再借。
S I|V understand|N if you are disappointed.=如果你失望，我明白。
S I|V own|O shares|M too.|- Yours,|- Helena Marsh=我也有股票。Helena Marsh 敬上`,
        w: [['sugar-coat', 28, ['說得好聽一點', '加糖', '寫得更長'], 'a hard year|my mistake', '苦的東西包一層糖：把壞事說得好聽。'], ['doubled', 21, ['多了一倍', '少了一半', '取消了'], 'good news', '這一段是好消息；double 是兩倍。'], ['dividend', 5, ['分給股東的錢', '新股票', '罰款'], 'pay|four cents a share', '每一股派四仙：分給股東的錢。']],
        q: [['Helena 寫信來做什麼？', '老實交代這一年', '請人來上班', '宣佈公司關門', 1], ['利潤為什麼跌？', '麵粉貴了很多', '沒有人在網上買', '焗爐被偷了', 2], ['為什麼股息少了？', '想留錢修理焗爐', '要開更多店', '股東太多', 7]] },
      { k: 'gov', t: '投資之前先看', from: 'MONEY SAFETY OFFICE', head: 'Read This Before You Invest', b: `
S Any investment|V can lose|O money.|- If anyone tells you something else,|V walk|A away.=任何投資都可能蝕錢。如果有人說不會，請離開。
M First,|V pay off|O your credit cards.|S Few investments|V earn|O more than a card costs.=第一，先還清信用卡。很少投資賺得比卡數利息多。
M Second,|V keep|O enough cash|M for three months|M in case of *emergencies*.=第二，留三個月的現金，以防有急事。
M Third,|V do not put|O all your eggs|A in one basket.|V *Diversify*:|V buy|O many things, not one.=第三，不要把雞蛋放在同一個籃子：買很多種，不要只買一種。

V Be|C careful|- when|S an offer|V is|C urgent, secret or guaranteed.=如果一個機會很急、很秘密、又說保證，就要小心。
S Real companies|V let|O you|V take|O your time.=正當的公司會讓你慢慢考慮。
V Check|O every name|A on our public *register*|M before you send money.=轉錢之前，在我們的公開名冊查清楚每個名稱。
- If it is not on the list,|S it|V is not|C legal.=名冊上沒有的，就不合法。
S The fact|N that a friend recommended it|V does not make|O it|C safe.=朋友介紹，不等於安全。`,
        w: [['emergencies', 24, ['急事', '假期', '投資'], 'in case of|keep enough cash', '留着現金以防……：突然要用錢的事。'], ['Diversify', 5, ['分散來買', '全部賣掉', '快點決定'], 'buy many things, not one', '冒號後面就是解釋。'], ['register', 20, ['名冊', '收銀機', '護照'], 'the list', '下一句換了名稱：it is not on the list。']],
        q: [['這張告示想你怎樣？', '投資之前先保護自己', '快點開始投資', '借錢投資', 0], ['第一步要做什麼？', '還清信用卡', '買雞蛋', '找朋友介紹', 1], ['怎樣知道一家公司合不合法？', '查公開名冊', '看它急不急', '問問朋友', 6]] }
    ],
    pl: { t: '投資小字', from: 'TERMS AND RISKS', tip: ['小字才是重點', '大字說賺錢，小字說風險。把難字逐個換走，看清楚它「保證」了什麼，「沒有保證」什麼。'], s: [
      ['The value of your {investment|money} may {fluctuate|go up and down}.', '你的投資價值可能會波動。', '你的錢會怎樣？', ['可能升，可能跌', '一定會升', '永遠不變'], 'fluctuate 像海浪：上上落落。'],
      ['We {accept no liability for|will not pay for} losses {incurred|you have} through late orders.', '因遲了下單造成的損失，我們概不負責。', '遲了下單，蝕了錢，誰負責？', ['自己', '公司', '政府'], 'liability 是法律責任；accept no 就是不接受。'],
      ['Money may be {withdrawn|taken out} {upon|after} 30 days\' {written notice|warning in writing}.', '提款要在三十日前以書面通知。', '想拿回錢，要怎樣？', ['三十日前寫信通知', '立刻可以拿', '等三十年'], 'withdraw 是提款，notice 是預先通知。'],
      ['Fees are {deducted|taken} {irrespective of|no matter} how the fund {performs|does}.', '不論基金表現如何，都會收取費用。', '基金跌了，還要付費用嗎？', ['要，升跌都要付', '不用', '只付一半'], 'irrespective of 就是「無論怎樣都一樣」。'],
      ['{Past performance|The past} is not {indicative of|a sign of} future {returns|results}.', '過往表現並不代表將來。', '去年賺了錢，今年呢？', ['不能保證', '一定再賺', '一定會蝕'], '每份投資單張都有這一句。'],
      ['This offer is {void|not allowed} where {prohibited by law|the law says no}.', '在法律禁止的地方，本優惠無效。', '在某些地方，這個優惠會怎樣？', ['不能用', '更便宜', '自動加倍'], 'void 是空的、沒有效力。']] },
    cl: { t: '基金半年報告', head: 'The First Six Months', from: 'CLEARWATER FUNDS', pic: 'graph money', tip: ['小心自己補上去', '投資報告不會騙你，但它沒有說的，你很容易自己補上去。只相信文字上有的。'], b: `
The fund grew by 3% between January and June.=基金在一月至六月升了 3%。
Most of the growth came from companies that make medicine.=大部分升幅來自製藥公司。
Energy companies lost money, so we sold half of them in April.=能源公司蝕了錢，所以我們四月賣出了一半。
The yearly fee has not changed.=每年的費用沒有變。

We now own shares in 940 companies, 40 more than last year.=我們現在持有九百四十家公司的股票，比去年多四十家。
Some experts expect a difficult autumn.=有些專家預計秋天會很艱難。
We do not plan to change our approach.=我們不打算改變做法。`,
      s: [
        ['The fund is worth more than it was in January.', '基金比一月時更值錢。', 'y', 0, 'grew by 3%：升了 3%。'],
        ['The fund sold all its energy companies.', '基金賣掉了所有能源公司。', 'n', 2, '只賣了一半：half of them。'],
        ['The fund will grow in the autumn.', '基金秋天會升。', 'u', -1, '只說有些專家覺得秋天很難，沒有說基金會怎樣。'],
        ['The fee is the same as before.', '費用和以前一樣。', 'y', 3, 'has not changed：沒有變。'],
        ['Last year the fund owned 900 companies.', '去年基金持有九百家公司。', 'y', 4, '九百四十，比去年多四十：去年是九百。'],
        ['The managers are going to try something new.', '經理打算試新方法。', 'n', 6, '他們說不打算改變做法。']] },
    cu: { t: '老闆的長信', head: 'From the desk of the chairman', from: 'NORTH STAR FERRIES', pic: 'boat letter', tip: ['先找「做了什麼決定」', '公司的信通常先說天氣和心情。找出三樣：發生什麼事、為什麼、決定怎樣做。'], b: `
It has been a year of high waves and long nights, as sailors like to say.=正如水手常說，這是風高浪急的一年。
We carried 8% fewer passengers than last year.=我們的乘客比去年少了 8%。
On a sunny day, I still love to stand at the pier and count the birds.=天氣好的時候，我仍然喜歡站在碼頭數海鳥。
The main reason is the new bridge, which opened in May.=主要原因是新的大橋，五月通車。
A bridge, of course, is a fine thing to look at.=大橋當然很好看。
We will therefore close two routes and start night tours.=所以我們會取消兩條航線，開辦夜遊。
My grandfather, for example, never crossed a bridge in his life.=就好像我祖父，一輩子沒有走過大橋。`,
      k: [1, 3, 5], r: { 0: '開場白', 2: '感想', 4: '題外話', 6: '例子' },
      sum: [['A new bridge took our passengers, so we are changing our routes.', '新大橋搶走了乘客，所以公司要改航線。'], ['The chairman loves birds and bridges.', '這是他的感想，不是公司的消息。'], ['The company is doing better than last year.', '相反：乘客比去年少了 8%。']] },
    wd: [
      { n: '買些什麼', w: ['stock market|S|股票市場|The stock market opens at nine.|股票市場九點開市。', 'bond|O|債券|A bond pays you a little every year.|債券每年付你一點利息。', 'asset|S|資產|The house is our biggest asset.|房子是我們最大的資產。', 'portfolio|S|投資組合|Her portfolio has three funds.|她的投資組合有三個基金。', 'savings account|A|儲蓄戶口|I keep it in a savings account.|我把錢放在儲蓄戶口。', 'currency|O|貨幣|You can pay in any currency.|你可以用任何貨幣付款。', 'property tax|S|物業稅|The property tax is due in April.|物業稅四月要付。', 'nest egg|O|積蓄；老本|They have built up a small nest egg.|他們存了一點老本。'] },
      { n: '升跌和賺蝕', w: ['volatile|C|大上大落|Oil prices are very volatile.|油價大上大落。', 'skyrocket|V|急升|Shares may skyrocket after good news.|好消息之後，股價可能急升。', 'rebound|V|反彈|The market rebounded in June.|市場六月反彈。', 'break even|V|不賺不蝕|We only hope to break even.|我們只希望不賺不蝕。', 'revenue|S|收入（公司）|Revenue grew by 5% this year.|今年收入多了 5%。', 'downturn|O|經濟轉差|Many shops closed in the downturn.|經濟轉差時，很多店鋪關門。', 'worthless|C|一文不值|The old coins are worthless.|那些舊硬幣一文不值。', 'cash in|V|兌現|I want to cash in my shares.|我想把股票兌現。'] },
      { n: '小心風險', w: ['gamble|O|賭博；冒險|Buying it was a gamble.|買它是一場賭博。', 'regulator|S|監管機構|Report it to the regulator.|向監管機構舉報。', 'fine print|O|小字條款|Always read the fine print.|一定要看小字條款。', 'too good to be true|C|好得不像真的|The deal was too good to be true.|這個優惠好得不像真的。', 'trap|S|陷阱|The free lunch was a trap.|那頓免費午餐是個陷阱。', 'fraud|O|詐騙|He was arrested for fraud.|他因為詐騙被捕。', 'cautious|C|謹慎|Be cautious with your savings.|用積蓄要謹慎。', 'licence|O|牌照|Ask to see his licence.|要求看他的牌照。'] },
      { n: '公司年報', w: ['chairman|S|主席|The chairman spoke for an hour.|主席說了一個小時。', 'annual|D|每年的|Read the annual report.|看看年度報告。', 'board|S|董事會|The board said no.|董事會說不。', 'expand|V|擴展|We plan to expand into Asia.|我們打算擴展到亞洲。', 'cut costs|V|減省成本|The company must cut costs.|公司必須減省成本。', 'stake|O|股份；份兒|She owns a 10% stake in the firm.|她持有公司一成股份。', 'firm|S|公司；商行|The firm has sixty staff.|公司有六十個員工。', 'shareholder|S|股東|Every shareholder has one vote.|每個股東有一票。'] }
    ]
  });

  /* ═════ 第 51 站 住院 ═════ */
  S(51, {
    st: { n: '住院', can: '看得懂入院通知、手術同意書和出院指示，知道什麼可以做、什麼不可以做。', st: [55], art: 's51',
      more: ['醫院的長句，換成簡單的指示', '哪些是醫生說過，哪些是自己擔心出來的', '從長短訊剪出照顧重點'] },
    tr: { n: '身體字', idea: '醫院的長字是用身體零件拼成的：cardi 是心，derm 是皮膚，neuro 是神經；字尾 itis 是發炎，tomy 是切開。認得零件，長字就不可怕。',
      ex: ['A *cardiologist* listened to his heart.', 'cardi 是心，ologist 是專家：心臟科醫生。', 'his heart'],
      l: [
        { n: '看哪一科', s: [
          ['The rash did not go away, so she saw a *dermatologist* about her skin.', '紅疹一直不退，所以她看了皮膚科醫生。', ['皮膚科醫生', '牙醫', '眼科醫生'], 'rash|her skin', 'derm（皮膚）＋ ologist（專家）＝皮膚科醫生。'],
          ['He broke his leg, so they took him to the *orthopaedic* ward.', '他斷了腿，所以被送去骨科病房。', ['骨科的', '兒科的', '眼科的'], 'broke his leg', 'ortho 是「弄直」：把骨頭弄直的那一科。'],
          ['Her hands shake, so she needs a *neurological* test of her brain and nerves.', '她的手會發抖，所以要做腦和神經的檢查。', ['神經的', '皮膚的', '牙齒的'], 'brain and nerves', 'neuro 是神經。'],
          ['Grandpa puts his *dentures* in a glass of water at night.', '爺爺晚上把假牙放進一杯水裏。', ['假牙', '眼鏡', '手錶'], 'in a glass of water at night', 'dent 是牙：晚上脫下來浸水的牙。'],
          ['The *optician* tested my eyes and sold me new glasses.', '驗眼師替我驗眼，還賣了新眼鏡給我。', ['驗眼配鏡的人', '藥劑師', '理髮師'], 'tested my eyes', 'opti 是眼、看。'],
          ['The *pulmonary* clinic helps people who have trouble breathing.', '胸肺科診所幫助呼吸有困難的人。', ['肺的', '胃的', '耳朵的'], 'trouble breathing', 'pulmo 是肺：呼吸就靠它。']] },
        { n: '出了什麼事', s: [
          ['His throat was red and swollen: it was *tonsillitis*.', '他喉嚨又紅又腫，是扁桃腺發炎。', ['扁桃腺發炎', '骨折', '食物過敏'], 'throat was red and swollen', 'itis 是發炎，喉嚨那裏的。'],
          ['The new soap gave me *dermatitis*, and my hands were red for days.', '新肥皂令我皮膚發炎，雙手紅了好幾天。', ['皮膚發炎', '頭痛', '感冒'], 'soap|my hands were red', 'derm（皮膚）＋ itis（發炎）＝皮膚發炎。'],
          ['He takes a pill for *hypertension* because his blood pressure is too high.', '他吃藥控制高血壓。', ['高血壓', '糖尿病', '失眠'], 'blood pressure is too high', 'hyper（太高）＋ tension（壓力）＝血壓太高。'],
          ['The climber was lost in the snow and nearly died of *hypothermia*.', '登山的人在雪地迷路，差點因為體溫過低而死。', ['體溫過低', '中暑', '缺水'], 'lost in the snow', 'hypo（太低）＋ therm（溫度）＝體溫太低。'],
          ['After the *appendectomy*, there was a small cut on the right side of her tummy.', '切除盲腸後，她右邊肚子有一道小傷口。', ['切除盲腸的手術', '洗牙', '驗血'], 'a small cut|tummy', 'ectomy 是切走。'],
          ['*Post-operative* pain is normal and usually goes in three days.', '手術後會痛是正常的，通常三天就好。', ['手術後的', '手術前的', '不會有的'], 'usually goes in three days', 'post（之後）＋ operative（手術的）＝手術之後的。']] }] },
    tx: [
      { k: 'letter', t: '入院通知', from: 'ST BRIGID\'S HOSPITAL', sub: 'Your operation: Monday 9 June', pic: 'plus bed', b: `
- Dear Ms Farrow,=Farrow 女士：
S Your knee operation|V is planned|M for Monday 9 June.=你的膝蓋手術定在六月九日星期一。
V Come|A to Ward 7|A on the third floor|M at 7 a.m.=早上七時到三樓 7 號病房。

V Do not eat|M after midnight.=半夜十二點之後不要吃東西。
S You|V may *sip*|O water|M until 5 a.m.,|- but|O nothing else.=清晨五點之前可以喝一點點水，其他都不可以。
V Take|O your usual medicine|M unless we have told you not to.=平時的藥照吃，除非我們叫你不要吃。
V Leave|O rings, watches and nail polish|A at home.=戒指、手錶留在家，也不要塗指甲油。

S We|V will keep|O you|A in|M *overnight*,|- so|V pack|O a small bag.=我們會留你住一晚，所以帶一個小袋。
S You|V will not be allowed|N to drive for two weeks,|- so|V arrange|N for someone to take you home.=你兩星期不可以開車，所以要安排人接你回家。
M If you have a cold or a *fever*,|V ring|O us|M before you come.=如果你感冒或者發燒，來之前先打電話給我們。`,
        w: [['sip', 24, ['小口喝', '大口喝', '倒掉'], 'nothing else', '手術前只可以喝一點點：小口喝。'], ['overnight', 2, ['過夜', '整天', '上夜班'], 'pack a small bag', 'over 是經過，night 是晚上；要帶小袋，即是住一晚。'], ['fever', 14, ['發燒', '指甲油', '假期'], 'a cold or a', '和感冒 cold 排在一起，是同一類：不舒服。']],
        q: [['這封信通知什麼？', '做手術的安排', '病房搬遷', '驗血結果', 1], ['手術前幾點之後不可以吃東西？', '半夜十二點', '早上七點', '早上五點', 3], ['為什麼要找人接？', '兩星期不可以開車', '醫院沒有車站', '袋子太重', 8]] },
      { k: 'ward', t: '手術同意書', from: 'ST BRIGID\'S HOSPITAL', head: 'Consent to an Operation', cells: ['Ida Farrow', 'Ward 7', '9 June'], heads: ['What we will do', 'What could go wrong', 'Your choice'], b: `
S The surgeon|V will make|O two small cuts|- and|V repair|O the inside of your left knee.=外科醫生會開兩個小傷口，修補你左膝的裏面。
S It|V *takes about*|O forty minutes.=手術大約四十分鐘。
S We|V will give|I you|O an *anaesthetic*,|M so that you will sleep|- and|V feel|O nothing.=我們會替你麻醉，讓你睡着，什麼也感覺不到。

S Most people|V have|O no problems.=大部分人都沒有問題。
S About one in a hundred|V gets|O an infection.=大約一百個人裏有一個會感染。
M Very rarely,|S a blood clot|V can form|A in the leg.=極少數情況，腿裏會有血塊。

S You|V may change|O your mind|M at any time,|M even on the day.=你隨時可以改變主意，即使是當天。
S Saying no|V will not affect|O your *care*.=說「不」，不會影響我們怎樣照顧你。
V Sign|A below|M only when|S all your questions|V have been answered.=所有問題都有了答案，才在下面簽名。`,
        w: [['takes about', 8, ['大約需要', '拿走', '談論'], 'forty minutes', 'take 平時是拿。後面是時間，就是「需要多久」。'], ['anaesthetic', 24, ['麻醉藥', '早餐', '繃帶'], 'you will sleep and feel nothing', '後面說會睡着、沒有感覺：麻醉。'], ['care', 8, ['照顧', '小心', '擔心'], 'will not affect', 'care 平時是在乎。在醫院說 your care，就是你得到的照顧。']],
        q: [['這張紙要你做什麼？', '明白後才簽名同意', '付錢', '寫下你的意見', 8], ['感染的機會有多大？', '大約一百人裏有一個', '一半', '完全不會', 4], ['當天改變主意，可以嗎？', '可以', '不可以', '要付罰款', 6]] },
      { k: 'talk', t: '手術之後', av: 'staff', pic: 'bed bell', vo: 'fg', b: `
A>- Hello, Ida.|S You|V 're|C awake.|- How|V do|S you|V feel?=Ida，你醒了。覺得怎樣？
B>C *Groggy*.|- And|S my mouth|V is|C so dry.=迷迷糊糊的，口也很乾。
A>S That|V 's|N the medicine wearing off.|S It|V 'll *pass*|M in an hour.=那是藥力在退，一小時後就會好。
B>V Can|S I|V get|C up|N to use the bathroom?=我可以起來上洗手間嗎？
A>- Not yet.|V Don't put|O any weight|A on that leg.=還不可以，那條腿不要用力。
A>V Press|O this buzzer|- and|S I|V 'll help|O you|N walk there.=按這個鈴，我會扶你去。
B>V Will|S it|V hurt|M tonight?=今晚會痛嗎？
A>S It|V might.|S I|V can give|I you|O something|M every four hours.=可能會。我每四小時可以給你一次藥。
A>V Tell|I me|M before it gets bad.|V Don't *grit your teeth*|- and|V wait.=開始痛就告訴我，不要咬着牙忍。`,
        w: [['Groggy', 22, ['迷迷糊糊', '很精神', '很餓'], 'awake|the medicine', '剛剛睡醒，藥力還沒退：昏昏的。'], ['pass', 8, ['過去', '合格', '遞給別人'], 'in an hour|wearing off', 'pass 平時是合格、經過。不舒服會 pass，就是會過去。'], ['grit your teeth', 7, ['咬着牙忍', '刷牙', '笑出來'], 'Tell me before it gets bad', 'Don\'t 後面和前面相反：前面叫你說出來，所以是忍着不說。']],
        q: [['護士叫 Ida 不要做什麼？', '自己下牀走路', '喝水', '睡覺', 4], ['想去洗手間要怎樣？', '按鈴找護士', '自己慢慢走', '等明天', 5], ['晚上開始痛，要怎樣？', '早點告訴護士', '忍到早上', '自己吃兩倍的藥', 8]] },
      { k: 'ward', t: '出院指示', from: 'ST BRIGID\'S HOSPITAL', head: 'Going Home', cells: ['Ida Farrow', 'Ward 7', '10 June'], heads: ['Your knee', 'Moving about', 'Call us at once'], b: `
V Keep|O the *dressing*|C clean and dry|M for five days.=傷口的敷料五天內要保持乾淨和乾爽。
V Do not have|O a bath.|S A quick shower|V is|C fine|M if you cover the knee.=不要浸浴。包好膝蓋，快快沖身就可以。
S A little *swelling*|V is|C normal.|V Put|O ice|A on it|M for ten minutes at a time.=有點腫是正常的，每次敷冰十分鐘。

V Use|O the crutches|M for a week.=用拐杖一星期。
V Walk|M a little|M every hour|M to stop your leg from getting stiff.=每小時走幾步，不要讓腿變僵硬。
V Do not kneel|- or|V *squat*|M until we see you again.=覆診之前，不要跪，也不要蹲。

V Call|M if the pain gets worse|M instead of better.=如果越來越痛，而不是慢慢好轉，要打電話來。
V Call|M if the skin turns hot and red,|- or if|S you|V have|O a fever.=如果皮膚變熱變紅，或者發燒，要打電話來。
V Call|O an ambulance|M if you cannot breathe easily.=如果呼吸困難，要叫救護車。`,
        w: [['dressing', 8, ['傷口的敷料', '沙律醬', '裙子'], 'Keep the dressing clean and dry|knee', 'dressing 平時是沙律醬。在傷口上面的，是包紮的敷料。'], ['swelling', 22, ['腫', '流血', '很冷'], 'Put ice on it', '要敷冰，是腫起來。'], ['squat', 13, ['蹲下', '唱歌', '睡覺'], 'kneel or', '和 kneel（跪）排在一起：都是屈膝的動作。']],
        q: [['頭五天要怎樣？', '傷口保持乾爽', '每天浸浴', '整天不可以動', 0], ['為什麼每小時要走幾步？', '不讓腿變僵硬', '快點減肥', '試試拐杖', 4], ['哪一樣要立刻打電話？', '皮膚變熱變紅', '有一點點腫', '覺得悶', 7]] },
      { k: 'op', t: '隔壁牀的人', from: 'WEEKEND PAGES', who: 'Ida Farrow', head: 'The Man in the Next Bed', pic: 'bed window', b: `
S I|V spent|O one night in hospital,|- and|S it|V changed|O the way I listen.=我住了一晚醫院，從此改變了我聽別人說話的方式。
S The man in the next bed|V was|C eighty-one|- and|V had|O no visitors.=隔壁牀的伯伯八十一歲，沒有人來看他。
S The nurses|V made|O him|N drink water every hour,|- and|S he|V *grumbled*|M each time.=護士每小時都要他喝水，他每次都發牢騷。

M At midnight|S he|V whispered,|O "Are you awake?"|- and|V began|N to talk.=半夜他小聲問：「你醒着嗎？」然後開始說話。
S He|V had driven|O a night bus|M for forty years.=他開了四十年通宵巴士。
S He|V knew|O every *insomniac* in the city|M by name.=城裏每個睡不着的人，他都叫得出名字。
S I|V wanted|N to sleep,|- but|S something|V stopped|O me|N from saying so.=我很想睡，但有些什麼令我沒有說出口。

M In the morning|S his bed|V was|C empty|- and|S my heart|V *sank*.=早上他的牀空了，我的心往下沉。
- Then|S he|V came|A back|M from his walk,|M eating my toast.=然後他散完步回來，正在吃我的多士。
S Listening|V costs|O nothing,|- and|S it|V lets|O a person|N feel less alone.=聽人說話不用錢，卻可以讓一個人沒那麼孤單。`,
        w: [['grumbled', 22, ['發牢騷', '大笑', '睡着了'], 'made him drink', '被人逼着喝水，每次都……：嘮嘮叨叨地埋怨。'], ['insomniac', 2, ['睡不着的人', '司機', '醫生'], 'night bus|Are you awake?', 'in 是不，somn 是睡：半夜還坐巴士的人。'], ['sank', 29, ['往下沉', '跳得很快', '開心起來'], 'empty', '牀空了，他以為伯伯死了：心往下沉。']],
        q: [['作者學到什麼？', '聽人說話很有價值', '醫院的多士很難吃', '晚上不要說話', 9], ['伯伯以前做什麼？', '開通宵巴士', '做護士', '做廚師', 4], ['早上伯伯去了哪裏？', '去了散步', '出了院', '死了', 8]] }
    ],
    pl: { t: '醫院告示', from: 'PATIENT INFORMATION', tip: ['醫院字，換簡單字', '醫生寫 commence，其實是 start；寫 administer，其實是 give。換完再看一次，就知道要做什麼。'], s: [
      ['Patients must {refrain from|not start} {consuming|eating} food {prior to|before} the test.', '病人在檢查前不可進食。', '檢查之前要怎樣？', ['不要吃東西', '多吃一點', '只吃水果'], 'refrain from 是忍住不做。'],
      ['The first {dose|amount of medicine} will be {administered|given} by a nurse.', '第一劑藥由護士施用。', '第一次的藥，誰給你？', ['護士', '自己', '藥房'], 'dose 是一次的份量。'],
      ['{Discontinue use|Stop taking it} and {seek medical attention|see a doctor} if a rash appears.', '如出現紅疹，請停藥並求醫。', '起了紅疹，要怎樣？', ['停藥，去看醫生', '再吃多一次', '塗潤手霜'], 'seek 是尋找：去找醫生。'],
      ['{Elevate|Lift up} the leg {whenever feasible|as often as you can} to {alleviate|reduce} swelling.', '盡可能抬高腿部，以減輕腫脹。', '想消腫，要怎樣？', ['抬高腿', '多跑步', '包熱毛巾'], 'elevate 和 elevator（升降機）是一家。'],
      ['{Visitors are restricted to|You can have only} two {persons|people} per bed {at any one time|at once}.', '每張牀每次只限兩名訪客。', '三個人一起來，可以嗎？', ['不可以，每次兩個', '可以', '只有星期日可以'], 'restrict 是限制。'],
      ['You may {resume|go back to} normal activities {in the absence of|if there is no} pain.', '如無痛楚，可恢復正常活動。', '什麼時候可以照常活動？', ['不痛就可以', '一年之後', '立刻，痛也可以'], 'resume 是重新開始，absence 是沒有。']] },
    cl: { t: '醫生的信', head: 'After your check-up', from: 'DR LENA ORTIZ', pic: 'heart letter', tip: ['擔心，不等於寫了', '看醫生的信，很容易自己嚇自己。先看清楚：它說了什麼，沒有說什麼。'], b: `
Your heart sounds healthy, and your blood pressure is normal.=你的心跳正常，血壓也正常。
Your cholesterol is a little higher than last year.=膽固醇比去年高一點。
It is not dangerous, but I advise you to eat less fried food.=不算危險，不過我建議你少吃煎炸食物。
You told me that you have trouble sleeping.=你說過睡得不好。

This is common, and pills are not the first thing I would try.=這很普遍，我不會先開藥。
Please keep a sleep diary for two weeks and bring it with you.=請寫兩星期睡眠日記，下次帶來。
I would like to see you again in March.=我想三月再見你。`,
      s: [
        ['Your blood pressure is fine.', '你的血壓沒有問題。', 'y', 0, 'normal 就是正常。'],
        ['Your cholesterol has gone down.', '膽固醇下降了。', 'n', 1, 'higher than last year：是高了一點。'],
        ['You must stop eating meat.', '你不可以再吃肉。', 'u', -1, '只說少吃煎炸，沒有提過肉。'],
        ['The doctor gave you sleeping pills.', '醫生開了安眠藥給你。', 'n', 4, '她說不會先用藥。'],
        ['You should write down how you sleep.', '你要記下睡得怎樣。', 'y', 5, 'sleep diary 就是睡眠日記。'],
        ['Something is wrong with your heart.', '你的心臟有問題。', 'n', 0, '第一句就說心臟健康。']] },
    cu: { t: '姐姐的長短訊', head: 'About Dad', from: 'Rosa', pic: 'phone heart', tip: ['擔心的話，不是資料', '家人的短訊常常夾着心情。找出三樣：他現在怎樣、什麼時候回家、你要做什麼。'], b: `
I have hardly slept, and the hospital coffee is terrible.=我幾乎沒有睡過，醫院的咖啡又很難喝。
Dad's operation went well, and he is awake.=爸爸的手術很順利，他已經醒了。
You know how he hates hospitals; remember the time with his finger?=你知道他多討厭醫院，記得他手指那次嗎？
He can come home on Friday if there is no fever.=如果沒有發燒，他星期五可以回家。
The nurse with the red hair is from the same town as Mum, by the way.=對了，紅頭髮的護士和媽媽是同鄉。
Can you put his bed downstairs before then?=你可以在那之前把他的牀搬到樓下嗎？
He is already complaining, which I suppose is a good sign.=他已經開始抱怨，我想這是好兆頭。`,
      k: [1, 3, 5], r: { 0: '心情', 2: '往事', 4: '題外話', 6: '感想' },
      sum: [['Dad is fine and may come home on Friday, so please move his bed downstairs.', '爸爸沒事，星期五可能回家，請先把牀搬到樓下。'], ['Rosa is tired and wants better coffee.', '這是她的心情，不是最重要的消息。'], ['Dad hates hospitals and is complaining.', '他一向這樣，沒有說你要做什麼。']] },
    wd: [
      { n: '入院那天', w: ['surgeon|S|外科醫生|The surgeon explained every step.|外科醫生解釋每一步。', 'admission|S|入院|Admission is at seven in the morning.|早上七點入院。', 'visiting hours|S|探病時間|Visiting hours end at eight.|探病時間八點結束。', 'wristband|O|手帶|A nurse checked my wristband.|護士看了我的手帶。', 'next of kin|O|最親的家人|Who is your next of kin?|你最親的家人是誰？', 'gown|O|病人袍|Please put on this gown.|請穿上這件病人袍。', 'medical history|O|病歷|She asked about my medical history.|她問了我的病歷。', 'empty stomach|A|空肚|Come in on an empty stomach.|請空肚來。'] },
      { n: '做手術', w: ['anaesthetist|S|麻醉師|The anaesthetist told me to count to ten.|麻醉師叫我數到十。', 'theatre|A|手術室；劇場|They took her into theatre at nine.|九點他們送她進手術室。', 'stitches|O|縫的針|He needed six stitches.|他要縫六針。', 'unconscious|C|昏迷；不省人事|He was unconscious for an hour.|他昏迷了一小時。', 'bleed|V|流血|The cut may bleed a little.|傷口可能會流一點血。', 'scar|O|疤痕|You will have a small scar.|你會有一道小疤痕。', 'procedure|S|手術；程序|The procedure is quick and safe.|程序很快，也很安全。', 'organ|S|器官|The liver is a large organ.|肝是一個很大的器官。'] },
      { n: '病房裏', w: ['pulse|O|脈搏|She took my pulse.|她替我量脈搏。', 'dizzy|C|頭暈|I felt dizzy when I stood up.|我站起來時覺得頭暈。', 'drip|A|點滴|He is on a drip.|他正在吊點滴。', 'bedpan|O|便盆|Ask the nurse for a bedpan.|向護士要便盆。', 'painkiller|O|止痛藥|This painkiller works in ten minutes.|這種止痛藥十分鐘見效。', 'pregnant|C|懷孕|The woman by the window is pregnant.|窗邊那位女士懷孕了。', 'wheelchair|A|輪椅|They took him down in a wheelchair.|他們用輪椅送他下樓。', 'blood test|O|驗血|You need another blood test.|你要再驗一次血。'] },
      { n: '慢慢康復', w: ['heal|V|癒合|The cut will heal in a week.|傷口一星期就癒合。', 'crutches|A|拐杖|He walked on crutches for a month.|他用拐杖走了一個月。', 'physiotherapy|O|物理治療|She has physiotherapy twice a week.|她每星期做兩次物理治療。', 'therapy|S|治療；輔導|Therapy helped him talk about it.|輔導幫助他說出心事。', 'anxiety|O|焦慮|Many patients feel anxiety at night.|很多病人晚上會焦慮。', 'depression|O|抑鬱症|She got help for her depression.|她為抑鬱症找了人幫忙。', 'side effect|S|副作用|One side effect is a dry mouth.|其中一個副作用是口乾。', 'get well soon|-|祝早日康復|Get well soon, from all of us!|我們全體祝你早日康復！'] }
    ]
  });

  /* ═════ 第 52 站 法律 ═════ */
  S(52, {
    st: { n: '法律', can: '看得懂陪審員通知、工作合約和判決摘要，知道自己答應了什麼。', st: [56], art: 's52',
      more: ['合約裏沒有 if 的「如果」', '證人真的說過什麼', '把律師的電郵剪到三句'] },
    tr: { n: 'here 和 there', idea: '合約喜歡把小字黏在 here 和 there 後面：here 是「這份文件」，there 是「剛才說的那件事」。hereby 就是「憑這份文件」。',
      ex: ['I *hereby* agree to pay the rent on time.', 'here 是這份文件，by 是憑着：簽了這份，就答應了。', 'agree to pay'],
      l: [
        { n: 'here、there 開頭', s: [
          ['The rules *herein* apply to every guest who reads this page.', '本文件內的規則適用於每位客人。', ['在這份文件裏', '在那邊', '從前'], 'this page', 'here（這份）＋ in（裏面）＝在這份文件裏。'],
          ['Harriet Moss, *hereafter* called "the Artist", will paint the wall.', 'Harriet Moss（以下稱「畫家」）會畫這面牆。', ['以下', '從前', '因為'], 'called "the Artist"', 'here（這裏）＋ after（之後）＝從這裏開始都這樣叫。'],
          ['He left the firm in 2009 and lived quietly *thereafter*.', '他 2009 年離開公司，之後過着平靜的生活。', ['從此以後', '在那之前', '在公司裏'], 'left the firm in 2009', 'there（那件事）＋ after（之後）＝那件事之後。'],
          ['She broke the window, *thereby* setting off the alarm.', '她打破了窗，因而觸動了警鐘。', ['因而', '不過', '在上面'], 'broke the window|setting off the alarm', 'there（那件事）＋ by（憑着）＝因為前面那件事。'],
          ['You are buying the house and everything *therein*, even the old sofa.', '你買下房子和裏面所有東西，連舊沙發也是。', ['在它裏面', '在它外面', '在它旁邊'], 'even the old sofa', 'there（那間房子）＋ in（裏面）＝在那裏面。'],
          ['The *undersigned* agree to the plan; please write your names below.', '下面簽名的人同意計劃，請在下面寫上名字。', ['在下面簽名的人', '不同意的人', '沒有來的人'], 'write your names below', 'under（下面）＋ signed（簽了名）＝在下面簽名的人。']] },
        { n: '合約常見', s: [
          ['The *aforementioned* car, the blue one in part 1, now belongs to Ms Reid.', '上述的車（第一部分那輛藍色車）現在屬於 Reid 女士。', ['上面提過的', '還沒有說的', '很貴的'], 'the blue one in part 1', 'afore（之前）＋ mention（提到）＝前面提過的。'],
          ['Stop work *forthwith*: nobody may stay in the building.', '立刻停工，任何人不可以留在大廈裏。', ['立刻', '慢慢', '明年'], 'nobody may stay', '所有人都要走，很急。'],
          ['We have a system *whereby* members share the cost.', '我們有一個制度，會員憑這個方法分擔費用。', ['憑這個方法', '在那個地方', '在那一天'], 'a system', 'whereby 是「靠它」。'],
          ['*Notwithstanding* the rain, the work was finished on time.', '儘管下雨，工程仍然準時完成。', ['儘管', '因為', '除了'], 'finished on time', '下雨也準時完成：儘管。'],
          ['The contract was signed by a child, so it is *null and void*.', '合約是小孩子簽的，所以無效。', ['無效', '很好', '很長'], 'signed by a child', '小孩子簽的不算數。'],
          ['Each worker is paid $30, $40 and $50 a day *respectively* in years one, two and three.', '工人第一、二、三年的日薪分別是 30、40、50 元。', ['分別', '一共', '平均'], 'years one, two and three', '三個數目，順次序配三年。']] }] },
    tx: [
      { k: 'court', t: '證人的話', from: 'HARBOUR COURT', head: 'Witness Statement: Joan Pell', cells: ['Case 214', '3 May'], b: `
S My name|V is|C Joan Pell,|- and|S I|V own|O the flower shop on Pine Street.=我叫 Joan Pell，是松樹街花店的店主。
M On 28 April,|M at about 6.15 p.m.,|S I|V was sweeping|O the floor.=四月二十八日，大約下午六時十五分，我正在掃地。
S I|V heard|O a loud *bang* outside.=我聽到外面砰的一聲。
S I|V ran|A to the door|- and|V saw|O a grey van|A against a lamp post.=我跑到門口，看見一輛灰色貨車撞在燈柱上。
S The driver|V got out|- and|V looked|A around.=司機下車，四處張望。
S He|V was|C tall|- and|V had|O a *limp*:|S he|V walked badly|A on his left leg.=他很高，走路一拐一拐，左腿不方便。
S He|V did not see|O me,|M because|S my lights|V were|C off.=他沒有看見我，因為我關了燈。
S He|V drove|A off|A towards the harbour.=他開車向海港走了。
S I|V wrote|O the number of the van|A on a paper bag.=我把車牌寫在紙袋上。
S I|V *swear*|N that this is true.=我發誓以上都是真的。`,
        w: [['bang', 27, ['砰的一聲', '一首歌', '一陣風'], 'I heard a loud', '聽到的，很大聲；讀出來就像那個聲音。'], ['limp', 5, ['走路一拐一拐', '黑色頭髮', '一副眼鏡'], 'he walked badly on his left leg', '冒號後面就是解釋。'], ['swear', 8, ['發誓', '說粗話', '懷疑'], 'that this is true', 'swear 平時是說粗話。在法庭上，是發誓。']],
        q: [['Joan 看見了什麼？', '貨車撞到燈柱後走了', '有人偷花', '兩個人打架', 3], ['司機有什麼特徵？', '左腿不方便', '戴眼鏡', '頭髮很長', 5], ['為什麼司機看不見她？', '店裏關了燈', '她在樓上', '下大雨', 6]] },
      { k: 'gov', t: '你被選做陪審員', from: 'THE COURTS OFFICE', head: 'You Have Been Called for Jury Service', b: `
S Your name|V was chosen|M *at random*|A from the list of voters.=你的名字是從選民名單隨機抽出來的。
S Twelve ordinary people|V will listen|A to a case|- and|V decide|O the result.=十二個普通市民會聽一宗案件，然後決定結果。
S You|V do not need|O any legal *knowledge*.=你不需要懂法律。

V Come|A to the court|M on 12 October|M at 9 a.m.|M and bring this letter.=十月十二日早上九時到法庭，帶同這封信。
S Most cases|V last|M three to five days.=大部分案件要三至五天。
S Your employer|V must let|O you|N go.|S We|V will pay|O your *fares* and lunch.=僱主必須讓你去，我們會付車費和午飯錢。

- Should you be ill,|V send|I us|O a doctor's note.=如果你生病，請寄醫生紙給我們。
- Should you know anyone in the case,|V tell|I the clerk|M at once.=如果你認識案中任何人，請立刻告訴書記。
V Do not talk|A about the case,|M even at home.=不要談論案件，在家也不可以。
S Failing to come without a reason|V may cost|I you|O $1,000.=沒有理由不來，可能罰一千元。`,
        w: [['at random', 25, ['隨機', '很小心', '按年紀'], 'chosen', '從一長串名字中抽出來，沒有原因：隨機。'], ['knowledge', 14, ['知識', '衣服', '錢'], 'ordinary people|decide', 'know 是知道，加 ledge 就是知道的東西。'], ['fares', 13, ['車費', '罰款', '工資'], 'and lunch', '和午飯錢排在一起，去法庭要付的：車費。']],
        q: [['這封信叫你做什麼？', '去法庭當陪審員', '去投票', '找律師', 1], ['老闆不讓你去，可以嗎？', '不可以，他必須讓你去', '可以', '要付他錢', 5], ['認識案中的人，要怎樣？', '立刻告訴書記', '不說出來', '和他談案件', 7]] },
      { k: 'news', t: '小店告大公司', from: 'THE HARBOUR POST', head: 'Baker Beats Big Oven Maker in Court', pic: 'vote plate', b: `
S A baker with one small shop|V has won|O $4,800|A from an oven company.=一個只有一家小店的麵包師，從焗爐公司贏回 $4,800。
S Pedro Lima|V bought|O the oven|M in January.|S It|V *broke down*|M nine times in two months.=Pedro Lima 一月買了焗爐，兩個月壞了九次。
S The company|V refused|N to take it back.=公司拒絕退貨。

M Without a lawyer,|S Mr Lima|V went|A to the small claims court.=Lima 先生沒有請律師，自己去小額錢債法庭。
S He|V brought|O photos, receipts|- and|O a very flat loaf.=他帶了相片、收據，還有一個扁塌塌的麵包。
S The company's *lawyer*|V argued|N that he had used it too much.=公司的律師說，是他用得太多。
O "It is an oven in a bakery,"|S the judge|V *replied*.|- "What|V was|S he|V meant|N to do with it?"=法官回答：「這是麵包店的焗爐，他應該拿來做什麼？」

S The company|V has|O 28 days|N to pay.=公司要在二十八日內付錢。
S Mr Lima|V says|N he will spend the money on an oven, but not on theirs.=Lima 先生說會用這筆錢買焗爐，但不會再買他們的。`,
        w: [['broke down', 7, ['壞了', '跌下來', '哭了'], 'refused to take it back|oven', '機器 break down，就是壞了。'], ['lawyer', 14, ['律師', '廚師', '司機'], 'argued|court', 'law 是法律，er 是做這行的人。'], ['replied', 24, ['回答', '哭了', '離開'], 'argued that', '律師說完，法官就……：回答。']],
        q: [['誰贏了官司？', '麵包店老闆', '焗爐公司', '律師', 0], ['公司怎樣解釋？', '說他用得太多', '說沒有賣過給他', '說焗爐是偷來的', 5], ['法官認為怎樣？', '麵包店當然會常用焗爐', '他應該少用', '他應該買兩個', 6]] },
      { k: 'lease', t: '接工作的合約', from: 'STUDIO LARK', head: 'Agreement for Freelance Work', cells: ['Mia Chan', '1 June', '$3,600'], sign: ['Mia Chan', 'Studio Lark'], b: `
S This agreement|V is|C between Studio Lark ("we") and Mia Chan ("you").=本合約由 Studio Lark（「我們」）和 Mia Chan（「你」）訂立。
S You|V will draw|O twelve pictures for a children's book|M by 31 August.=你會在八月三十一日前，為一本兒童書畫十二幅圖。
S We|V will pay|O $3,600|M in three equal parts,|M provided that each part is on time.=只要每部分準時交，我們會分三次平均支付 $3,600。
S You|V may *subcontract*|O the work|M only if we agree in writing.=要我們書面同意，你才可以把工作轉給別人做。
S The drawings|V belong|A to us|M once we have paid in full.=我們付清錢之後，圖畫就屬於我們。
S You|V may show|O them|A on your own website.=你可以把圖畫放在自己的網站。
S Both sides|V must keep|O the story|C *confidential*|M until the book is out.=書出版之前，雙方都要把故事保密。
M In the event of illness,|S you|V will get|O two extra weeks.=如果生病，你可以多兩個星期。
S Either side|V may *terminate*|O this agreement|M with 14 days' notice.=任何一方都可以提前十四天通知，終止合約。`,
        w: [['subcontract', 16, ['轉給別人做', '取消', '加快'], 'the work|only if we agree', 'sub 是下面，contract 是合約：把工作再判給下面的人。'], ['confidential', 22, ['保密的', '有信心的', '公開的'], 'until the book is out', '書出版之前要 keep：不可以說出去。'], ['terminate', 24, ['終止', '開始', '延長'], '14 days\' notice', '要提前十四天通知的，是結束合約。']],
        q: [['這份合約要 Mia 做什麼？', '畫十二幅圖', '寫一個故事', '設計網站', 1], ['圖畫什麼時候屬於公司？', '付清錢之後', '畫完立刻', '書出版之後', 4], ['想找朋友幫忙畫，要怎樣？', '先得到書面同意', '不用說', '付錢給公司', 3]] },
      { k: 'court', t: '判決摘要', from: 'HARBOUR COURT', head: 'Summary of the Judgment: Pell v Dorn', cells: ['Case 214', '9 September'], b: `
S Mrs Pell|V asks|O the court|N to make Mr Dorn pay for her window.=Pell 太太要求法庭判 Dorn 先生賠償她的窗。
S Mr Dorn|V says|N he was not driving that night.=Dorn 先生說當晚開車的不是他。
S I|V do not believe|O him,|M for three reasons.=我不相信他，原因有三個。
M First,|S a witness|V wrote down|O the number of his van.=第一，證人記下了他的車牌。
M Second,|S he|V *limps*|A on the left leg,|M as the witness said.=第二，他左腳一拐一拐，和證人說的一樣。
M Third,|S his own brother|V could not support|O his *alibi*;|S he|V said|N they were not together that night.=第三，連他弟弟也不能證明他不在場，說當晚兩人不在一起。
S It|V follows|N that Mr Dorn was the driver.=由此可見，司機就是 Dorn 先生。
S He|V must pay|I Mrs Pell|O $1,150|M within 28 days.=他必須在二十八日內付 $1,150 給 Pell 太太。
- Should he fail to do so,|S the court|V may *seize*|O the van.=如果他不付，法庭可以扣押貨車。
S I|V thank|O the witness,|S whose paper bag|V was|C more useful|M than any camera.=我感謝那位證人，她的紙袋比任何鏡頭都有用。`,
        w: [['limps', 2, ['一拐一拐地走', '跳舞', '跑得快'], 'on the left leg', '左腳有問題：走路一拐一拐。'], ['alibi', 5, ['不在場證明', '汽車保險', '道歉信'], 'they were not together that night', '弟弟說當晚不在一起，那個說法就站不住：不在場證明。'], ['seize', 24, ['扣押', '洗乾淨', '送還'], 'Should he fail to', '不付錢，法庭就可以拿走他的車。']],
        q: [['法官怎樣判？', 'Dorn 先生要賠錢', 'Pell 太太要道歉', '兩邊都不用付', 7], ['下面哪一樣是法官不相信他的原因？', '證人記下了車牌', '他沒有來法庭', '他說話太快', 3], ['他不付錢，會怎樣？', '貨車可能被扣押', '要坐牢十年', '證人要付', 8]] }
    ],
    pl: { t: '合約條款', from: 'TERMS OF SERVICE', tip: ['先找出「誰」要「做什麼」', '合約句子很長，不過換掉難字之後，只剩下：誰、可以或者必須、做什麼。'], s: [
      ['{Either party|You or we} may {terminate|end} this agreement at any time.', '任何一方可隨時終止本協議。', '誰可以結束合約？', ['兩邊都可以', '只有公司', '只有法庭'], 'party 在合約裏是「一方」，不是派對。'],
      ['The tenant shall be {liable for|made to pay for} any damage {caused|done} by {negligence|not being careful}.', '租客須對因疏忽造成的損壞負責。', '不小心弄壞東西，誰付錢？', ['租客', '房東', '沒有人'], 'negligence 是沒有小心。'],
      ['{In the event of|If there is} a dispute, the {parties|two sides} shall {endeavour|try} to settle it by talking.', '如有爭議，雙方應盡力商討解決。', '有爭執，先做什麼？', ['先談一談', '立刻告上法庭', '找警察'], 'endeavour 是努力嘗試。'],
      ['These terms may be {amended|changed} {without prior notice|and we may not tell you first}.', '條款可隨時修改，不另行通知。', '公司改條款，會先通知你嗎？', ['不一定', '一定會', '會寄信'], 'prior 是之前：沒有事前通知。'],
      ['You {hereby|now} {waive|give up} your right to {seek|ask for} compensation.', '你現放棄索償的權利。', '簽了之後，會怎樣？', ['不可以再要求賠償', '可以拿更多錢', '合約取消'], 'waive 是放棄。看到這個字，簽名之前停一停。'],
      ['This agreement is {governed by|under} the laws of Hong Kong {and no others|only}.', '本協議只受香港法律管轄。', '有問題，用哪裏的法律？', ['香港', '日本', '隨便哪裏'], 'govern 是管理，government 就是政府。']] },
    cl: { t: '那天晚上', head: 'What the neighbour said', from: 'HARBOUR COURT', pic: 'light ear', tip: ['證人只說看見的', '在法庭上，「看見他跑」不等於「看見他偷」。只選證人真的說過的。'], b: `
I live on the second floor, above the bicycle shop.=我住在二樓，下面是單車店。
At eleven o'clock I heard glass break.=十一點，我聽到玻璃碎的聲音。
I looked out and saw a boy in a yellow jacket running away.=我往外看，看見一個穿黃色外套的男孩跑走。
He was not carrying anything.=他手上沒有拿東西。

I could not see his face, because the street light was broken.=我看不見他的臉，因為街燈壞了。
I called the police and waited at my door.=我報了警，在門口等。
They came after twenty minutes.=警察二十分鐘後到了。`,
      s: [
        ['The neighbour saw the boy break the window.', '鄰居看見男孩打破玻璃。', 'n', 1, '他只是「聽到」：heard。看出去時，男孩已經在跑。'],
        ['The boy wore something yellow.', '男孩穿着黃色的衣服。', 'y', 2, 'a yellow jacket：黃色外套。'],
        ['The boy stole a bicycle.', '男孩偷了一輛單車。', 'u', -1, '證人沒有說少了單車，這是自己猜的。'],
        ['It was too dark to see the boy\'s face.', '太暗，看不見男孩的臉。', 'y', 4, '街燈壞了，所以看不見臉。'],
        ['The boy had a bag in his hand.', '男孩手上拿着袋子。', 'n', 3, 'not carrying anything：手上什麼也沒有。'],
        ['The police arrived before midnight.', '警察在半夜十二點之前到。', 'y', 6, '十一點加二十分鐘，還沒到十二點。']] },
    cu: { t: '律師的電郵', head: 'Your case against Dorn', from: 'Priya Nair, solicitor', pic: 'mail vote', tip: ['法律電郵：結果、限期、你要做的事', '律師習慣解釋很多。先圈出三樣，其他可以慢慢看。'], b: `
I hope this finds you well after the long weekend.=希望你長週末過得好。
Mr Dorn has offered to pay $900 to end the case.=Dorn 先生願意付九百元了結案件。
In my first year as a lawyer, I saw an offer made on a napkin.=我做律師第一年，見過有人把條件寫在餐巾上。
We believe the court would give you more, perhaps $1,150.=我們相信法庭會判你更多，大概 $1,150。
Courts are busy places, and the chairs are very hard.=法庭很忙，椅子也很硬。
Please tell us by Thursday whether you accept.=請在星期四之前告訴我們接不接受。
For example, you could ring, write or simply drop in.=例如可以打電話、寫信，或者直接過來。`,
      k: [1, 3, 5], r: { 0: '客氣話', 2: '往事', 4: '題外話', 6: '例子' },
      sum: [['He offers $900, but we could win more; decide by Thursday.', '他出九百元，不過我們可能贏得更多，星期四前決定。'], ['The court gave you $1,150.', '還沒有判，那只是律師的估計。'], ['You must drop in at the office on Thursday.', '怎樣回覆都可以，而且星期四是最後限期。']] },
    wd: [
      { n: '法庭裏的人', w: ['jury|S|陪審團|The jury talked for two days.|陪審團商討了兩天。', 'defendant|S|被告|The defendant said nothing.|被告什麼也沒有說。', 'attorney|S|律師（美式）|You may call your attorney.|你可以打電話給你的律師。', 'clerk|S|書記；文員|The clerk read out the names.|書記讀出名字。', 'prosecutor|S|檢控官|The prosecutor asked one question.|檢控官問了一條問題。', 'bystander|S|旁觀者|A bystander called the police.|一個旁觀者報了警。', 'offender|S|犯事的人|The young offender was sent home.|那個年輕犯事者被送回家。', 'stranger|S|陌生人|A stranger was at the door.|門口有個陌生人。'] },
      { n: '犯了什麼事', w: ['theft|S|偷竊|The theft was caught on camera.|偷竊過程被鏡頭拍到。', 'burglar|S|入屋的賊|The burglar came in by the window.|賊人從窗口進來。', 'assault|O|襲擊|He was charged with assault.|他被控襲擊。', 'illegal|C|犯法的|It is illegal to park here.|在這裏泊車是犯法的。', 'trespass|V|擅自進入|Do not trespass on the farm.|不要擅自進入農場。', 'bribe|O|賄款|He refused to take a bribe.|他拒絕收賄款。', 'vandalism|O|惡意破壞|The park was closed after vandalism.|公園被人破壞，要關閉。', 'commit a crime|V|犯罪|He did not commit a crime.|他沒有犯罪。'] },
      { n: '合約字', w: ['clause|S|條款|Clause 4 is about noise.|第四條關於噪音。', 'breach|S|違反|Late payment is a breach of contract.|遲付款就是違約。', 'binding|C|有約束力|The agreement is binding.|這份協議有約束力。', 'dispute|O|爭議|They settled the dispute in a day.|他們一天就解決了爭議。', 'amendment|S|修訂|One amendment was added in May.|五月加了一項修訂。', 'expire|V|到期|The contract will expire in June.|合約六月到期。', 'custody|O|監護權；看管|She has custody of the children.|她有孩子的監護權。', 'copyright|O|版權|The writer keeps the copyright.|作者保留版權。'] },
      { n: '打官司', w: ['trial|S|審訊|The trial begins on Monday.|審訊星期一開始。', 'verdict|S|裁決|The verdict was "not guilty".|裁決是「無罪」。', 'sentenced|V|被判刑|He was sentenced to two years.|他被判兩年。', 'sue|V|控告（索償）|She plans to sue the company.|她打算控告那家公司。', 'bail|O|保釋|He was let out on bail.|他獲准保釋。', 'oath|O|誓言|You must take an oath first.|你要先宣誓。', 'cross-examine|V|盤問|The lawyer cross-examined her.|律師盤問她。', 'beyond doubt|D|毫無疑問|They proved it beyond doubt.|他們毫無疑問地證明了。'] }
    ]
  });

  /* ═════ 第 53 站 百科（真資料：寫之前對過兩個來源） ═════ */
  S(53, {
    st: { n: '百科', can: '看得懂百科全書的介紹，知道一個人、一種動物、一個地方最重要的事。', st: [57], art: 's53',
      more: ['學術長句，換成平常話', '分得出資料和自己的想像', '把一段解釋剪成三個步驟'] },
    tr: { n: '科學字尾', idea: '科學字的尾巴會說出它是什麼：meter 是量度的儀器，scope 是用來看的，ologist 是專家，vore 是「吃什麼的」，phobia 是很怕。',
      ex: ['The *barometer* is falling, so a storm is coming.', 'meter 是量度的儀器：量氣壓，知道天氣。', 'a storm is coming'],
      l: [
        { n: '量和看的儀器', s: [
          ['The *speedometer* showed 120, so I slowed down.', '車速表顯示 120，所以我減速。', ['車速表', '時鐘', '油缸'], 'slowed down', 'speed（速度）＋ meter（量度）＝量度速度的儀器。'],
          ['Under the *microscope*, a drop of pond water was full of tiny animals.', '在顯微鏡下，一滴池水裏全是小生物。', ['顯微鏡', '雨傘', '冰箱'], 'tiny animals', 'micro（很小）＋ scope（用來看）＝看很小的東西。'],
          ['The doctor put her cold *stethoscope* on my chest to hear my heart.', '醫生把冰冷的聽診器放在我胸口。', ['聽診器', '毛巾', '手套'], 'hear my heart', 'stetho（胸口）＋ scope（儀器）＝放在胸口聽心跳。'],
          ['The *seismograph* drew a wild line when the earthquake began.', '地震開始時，地震儀畫出大起大落的線。', ['地震儀', '畫家', '電視'], 'the earthquake began', 'seismo（地震）＋ graph（畫）＝把地震畫出來。'],
          ['My *pedometer* says I walked 9,000 steps today.', '我的計步器說今天走了九千步。', ['計步器', '體重磅', '鬧鐘'], 'walked 9,000 steps', 'ped（腳）＋ meter（量度）＝數步數的儀器。'],
          ['Sailors used a *telescope* to see ships far away.', '水手用望遠鏡看遠處的船。', ['望遠鏡', '魚網', '木船槳'], 'see ships far away', 'tele（遠）＋ scope（用來看）＝看很遠的東西。']] },
        { n: '人、動物、害怕', s: [
          ['The *archaeologist* found a cup that was three thousand years old.', '考古學家找到一隻三千年前的杯。', ['考古學家', '陶瓷店老闆', '洗碗工人'], 'three thousand years old', 'archae（古老）＋ ologist（專家）＝研究古物的專家。'],
          ['The *astronomer* watches the stars every clear night.', '天文學家每個晴朗的晚上都看星。', ['天文學家', '電影導演', '夜更司機'], 'the stars', 'astro 是星。'],
          ['Lions are *carnivores*: they eat only meat.', '獅子是食肉動物，只吃肉。', ['食肉動物', '會飛的動物', '寵物'], 'eat only meat', 'carni（肉）＋ vore（吃）＝吃肉的動物。'],
          ['Cows are *herbivores* and spend the day eating grass.', '牛是食草動物，整天吃草。', ['食草動物', '野獸', '海裏的動物'], 'eating grass', 'herbi（草）＋ vore（吃）＝吃草的動物。'],
          ['He takes the stairs because he has *claustrophobia* and hates small closed rooms.', '他有幽閉恐懼症，討厭細小密封的地方，所以走樓梯。', ['怕密封的地方', '怕狗', '怕黑'], 'hates small closed rooms', 'phobia 是很怕：連升降機也不敢坐。'],
          ['The farmer sprayed *insecticide* to kill the flies.', '農夫噴殺蟲劑殺死蒼蠅。', ['殺蟲劑', '香水', '肥料'], 'kill the flies', 'insecti（昆蟲）＋ cide（殺）＝殺蟲用的。']] }] },
    tx: [
      { k: 'wiki', t: '美西螈', from: 'OPEN PAGES', head: 'Axolotl', sub: 'a salamander from Mexico', pic: 'axo', box: [['Lives in', 'fresh water'], ['Home', 'Mexico City'], ['Length', 'about 23 cm'], ['In danger?', 'Yes, critically']], heads: ['A child for ever', 'New legs', 'In the wild'], b: `
S The axolotl,|S a kind of *salamander*,|V lives|A only in the lakes and canals of Mexico City.=美西螈是一種蠑螈，只住在墨西哥城的湖和運河。
S Most salamanders|V grow|O lungs|- and|V leave|O the water.=大部分蠑螈會長出肺，然後離開水。
S The axolotl|V keeps|O its soft outside *gills*|- and|V stays|A under water|M all its life.=美西螈保留着外面柔軟的鰓，一輩子住在水裏。

M If it loses a leg,|S it|V can grow|O a new one|M in a few weeks or months.=如果斷了腿，它幾星期或者幾個月就能長出新的。
S It|V can even repair|O parts of its heart and brain.=它連心臟和腦的一部分也可以修補。
S Scientists|V study|O it|M for this reason.=科學家因此研究它。

S Many thousands|V live|A in laboratories and home tanks.=成千上萬隻住在實驗室和家中的水缸裏。
M In the wild,|- however,|S it|V has almost *vanished*.=不過，野生的已經差不多消失了。
S Dirty water and hungry fish|N brought in from other countries|V are|C the main reasons.=主要原因是水污染，還有從外國帶來、會吃它的魚。`,
        w: [['salamander', 2, ['蠑螈（像蜥蜴的動物）', '一種水草', '一種船'], 'a kind of|grow lungs', '它會長出肺、離開水：是一種動物。'], ['gills', 13, ['鰓', '翅膀', '牙齒'], 'stays under water all its life', '一輩子在水裏，要靠它呼吸。'], ['vanished', 24, ['消失了', '變多了', '長大了'], 'In the wild, however', 'however 轉彎：前面說有很多，後面就相反。']],
        q: [['美西螈和其他蠑螈有什麼不同？', '一輩子住在水裏', '不會游泳', '有翅膀', 2], ['科學家為什麼研究它？', '它可以長出新的腿', '它跑得快', '它會說話', 3], ['野生的為什麼那麼少？', '水污染和外來的魚', '太多人養', '天氣太冷', 8]] },
      { k: 'wiki', t: '找化石的女人', from: 'OPEN PAGES', head: 'Mary Anning', sub: 'English fossil hunter, 1799 – 1847', pic: 'ammo', box: [['Born', '21 May 1799'], ['Home', 'Lyme Regis'], ['Died', '9 March 1847'], ['Known for', 'sea reptiles']], heads: ['Early life', 'The great finds', 'Forgotten, then remembered'], b: `
S Mary Anning,|S the daughter of a poor *cabinetmaker*,|V was born|A in Lyme Regis, a small town on the south coast of England.=Mary Anning 是一個窮木匠的女兒，生於英格蘭南岸的小鎮 Lyme Regis。
M As a baby,|S she|V *survived*|O a lightning strike that killed three women.=她還是嬰兒時，一次雷擊死了三個女人，她卻活了下來。
S Her father|V taught|I her|N to look for fossils on the beach and sell them to visitors.=父親教她在沙灘找化石，賣給遊客。

M When she was twelve,|S she|V uncovered|O the skeleton of an ichthyosaur,|O a sea reptile *shaped* like a dolphin.=十二歲時，她挖出一副魚龍的骨頭，那是一種外形像海豚的海洋爬行動物。
M In 1823,|S she|V found|O the first complete plesiosaur.=1823 年，她找到第一副完整的蛇頸龍。
S The work|V was|C dangerous:|M in 1833,|S a landslide|V killed|O her dog, Tray, beside her.=這工作很危險：1833 年一次山泥傾瀉，狗兒 Tray 就死在她身邊。

S Scientists|V bought|O her finds|- but|V did not always mention|O her name.=科學家買了她的發現，卻不一定提到她的名字。
M As a woman,|S she|V could not join|O the Geological Society of London.=因為是女性，她不可以加入倫敦地質學會。
S A statue of Anning and her dog|V was put up|A in the town|M in 2022.=2022 年，鎮上豎立了她和狗兒的銅像。`,
        w: [['cabinetmaker', 2, ['做櫃的木匠', '內閣大臣', '廚師'], 'poor', 'cabinet 是櫃，maker 是做的人。'], ['survived', 24, ['活了下來', '受了傷', '跑得快'], 'that killed three women', '別人死了，她還有後面的故事：活了下來。'], ['shaped', 21, ['形狀是…的', '被切開的', '很大的'], 'like a dolphin', 'shape 是形狀：樣子像海豚。']],
        q: [['Mary Anning 為什麼出名？', '找到很多古代海洋動物的骨頭', '做櫃', '畫海豚', 3], ['她為什麼不可以加入學會？', '因為她是女性', '因為她太年輕', '因為她住得太遠', 7], ['她的狗怎樣死的？', '山泥傾瀉', '雷擊', '年老', 5]] },
      { k: 'talk', t: '常識問答夜', av: 'staff', pic: 'mic trophy', vo: 'mb', b: `
A>- Round three!|- Table four,|V are|S you|C ready?=第三回合！四號桌，準備好了嗎？
B>S We|V were born|C ready.=我們天生就準備好。
A>S Which city|V is|C further north:|- Rome|- or|- New York?=哪個城市比較北：羅馬還是紐約？
B>- New York, surely.|S It|V has|O snow.=一定是紐約，那裏會下雪。
A>- Sorry, it's Rome.|S That one|V *catches*|O everyone|A out.=對不起，是羅馬。這條題目人人都中招。
A>- Next.|C What|V does|S a seismograph|V measure?=下一題，seismograph 是量什麼的？
B>- Earthquakes!|- "Graph" as in drawing.=地震！graph 就是畫。
A>- Correct.|S The other tables|V are *stumped*|M by that word every week.=答對了。其他桌每個星期都給這個字難倒。
A>- Last one.|S A lake in Russia, the deepest in the world.=最後一題：俄羅斯一個湖，全世界最深的。
B>- Lake Baikal.|S I|V read|O about it|M last night!=貝加爾湖，我昨晚才看過！
A>- Two out of three.|S You|V are|C *level* with table one.=三題答對兩題，你們和一號桌同分。`,
        w: [['catches', 7, ['難倒、令人中招', '接住', '趕上車'], 'everyone', 'catch 平時是接住。catch someone out，就是令人答錯。'], ['stumped', 24, ['答不出', '跳起來', '很高興'], 'Correct. The other tables', '你答對，其他桌相反：答不出。'], ['level', 8, ['同分', '樓層', '水平儀'], 'Two out of three', 'level 平時是一層。兩邊一樣高，就是同分。']],
        q: [['他們在做什麼？', '玩常識問答', '計劃旅行', '上地理課', 0], ['哪個答案是對的？', '羅馬比紐約北', '紐約比羅馬北', '兩個一樣', 4], ['四號桌答對了幾題？', '兩題', '三題', '沒有', 10]] },
      { k: 'wiki', t: '最深的湖', from: 'OPEN PAGES', head: 'Lake Baikal', sub: 'the deepest lake in the world', pic: 'lake', box: [['Country', 'Russia'], ['Deepest point', '1,642 m'], ['Age', '25 million years or more'], ['Rivers out', 'only one']], heads: ['Size', 'Ice', 'Animals'], b: `
S Lake Baikal,|S a long, narrow lake in *Siberia*,|V is|C the deepest on Earth.=貝加爾湖在西伯利亞，又長又窄，是地球上最深的湖。
S It|V holds|O about a fifth of the world's fresh water that is not frozen.=地球上沒有結冰的淡水，大約五分之一在這裏。
S More than three hundred rivers|V flow|A in,|- but|S only one, the Angara,|V flows|A out.=三百多條河流進來，只有一條安加拉河流出去。

S The lake|V is covered|M with ice|M for four to five months a year.=湖面每年有四至五個月被冰覆蓋。
S In places the ice|V is|C *thick* enough|N to drive on.=有些地方，冰厚得可以在上面開車。

S Many of its animals|V are found|A nowhere else.=這裏很多動物，別的地方都沒有。
S The best known|V is|C the Baikal seal,|C also known as the *nerpa*.=最有名的是貝加爾海豹，又叫做 nerpa。
S It|V spends|O its whole life|A in fresh water,|M which is unusual for a seal.=它一輩子住在淡水裏，在海豹之中很特別。
S How its ancestors got there|V is still debated.=它的祖先怎樣來到這裏，到現在還有爭論。`,
        w: [['Siberia', 6, ['一個地方的名字', '一種魚', '一位科學家'], 'lake in', '大寫開頭，前面有 in：是地名。右邊寫着俄羅斯。'], ['thick', 24, ['厚', '薄', '滑'], 'enough to drive on', '可以在上面開車，一定很厚。'], ['nerpa', 2, ['那種海豹的名字', '一種冰', '一條河'], 'also known as', 'also known as 是「又叫做」：前後是同一樣東西。']],
        q: [['這個湖最特別是什麼？', '全世界最深', '全世界最熱', '沒有魚', 0], ['有多少條河流出去？', '一條', '三百多條', '沒有', 2], ['貝加爾海豹有什麼特別？', '一輩子住在淡水', '不會游泳', '住在樹上', 7]] },
      { k: 'wiki', t: '六點的字', from: 'OPEN PAGES', head: 'Braille', sub: 'a way of reading with the fingers', pic: 'dots', box: [['Made by', 'Louis Braille'], ['Year', '1824'], ['Each letter', 'up to six dots'], ['Read with', 'the fingers']], heads: ['The accident', 'Six dots', 'After his death'], b: `
S Louis Braille,|S the son of a leather worker,|V was born|A near Paris|M in 1809.=Louis Braille 是皮革匠的兒子，1809 年生於巴黎附近。
M At the age of three,|S he|V hurt|O one eye|M while playing with a sharp tool.=三歲時，他玩尖銳的工具，弄傷了一隻眼。
S The infection|V spread,|- and|M by five|S he|V was|C completely *blind*.=後來感染擴散，五歲時他完全失明。

M At his school for blind children|S he|V heard|O of "night writing",|O a code of raised dots invented by an army officer, Charles Barbier.=在盲童學校，他聽說了「夜間文字」，那是軍官 Charles Barbier 發明的凸點密碼。
S It|V used|O twelve dots,|O too many for one finger to feel *at once*.=它用十二點，太多了，一隻手指不能一次摸完。
M By fifteen,|S Braille|V had made|O a simpler system|M with only six.=到十五歲，Braille 做出更簡單的方法，只用六點。
S He|V later *adapted*|O it|A for music and numbers.=後來他把它改編，用來寫音樂和數字。

S Some teachers|V resisted|O the change,|- and|S he|V died|M in 1852|M before his own school accepted it.=有些老師抗拒改變，他在 1852 年去世，學校還沒有正式採用。
S Today|S his dots|V are read|A in most languages,|A from lifts to medicine boxes.=今天，大部分語言都有點字，由升降機到藥盒都看得到。`,
        w: [['blind', 22, ['失明', '生氣', '受歡迎'], 'hurt one eye', '眼睛受傷，感染又擴散：看不見。'], ['at once', 25, ['一次過', '立刻', '從前'], 'too many for one finger', 'at once 平時是立刻。這裏說一隻手指「同一時間」摸不完。'], ['adapted', 24, ['改編', '賣掉', '忘記'], 'for music and numbers', '本來寫字母，改一改，就可以寫音樂和數字。']],
        q: [['Braille 發明了什麼？', '用手指讀的六點字', '一種尖銳的工具', '一首音樂', 5], ['Barbier 的方法有什麼問題？', '點太多，摸不完', '沒有點', '太貴', 4], ['他去世時，學校怎樣看他的方法？', '還沒有正式採用', '早已採用', '沒有聽過', 7]] }
    ],
    pl: { t: '百科長句', from: 'OPEN PAGES', tip: ['百科字，換日常字', '百科不是想難倒你，只是習慣用正式字：approximately 就是 about，situated 就是「在」。'], s: [
      ['The town is {situated|found} on the coast and has {approximately|about} 9,000 {inhabitants|people}.', '小鎮位於海邊，約有九千名居民。', '小鎮有多少人？', ['大約九千', '剛好九千', '九百'], 'approximately 是大約。'],
      ['The bird is {native to|from} Peru and {feeds on|eats} insects.', '這種鳥原產於秘魯，以昆蟲為食。', '這種鳥吃什麼？', ['昆蟲', '魚', '水果'], 'feed on 是「以……為食」。'],
      ['The bridge was {constructed|built} {over a period of|in} six years and {subsequently|later} painted green.', '大橋用六年建成，其後漆成綠色。', '哪件事先發生？', ['先建橋', '先油漆', '同一天'], 'subsequently 是之後。'],
      ['The word is {derived from|made from} two Greek words {denoting|meaning} "far" and "sound".', '這個字源自兩個希臘字，意思是「遠」和「聲音」。', '這個字很可能是什麼？', ['telephone', 'microscope', 'umbrella'], 'tele 是遠，phone 是聲音。'],
      ['The disease was {eradicated|wiped out}, {chiefly|mostly} {owing to|because of} clean water.', '這種病已經絕跡，主要因為有清潔的水。', '這種病現在怎樣？', ['沒有了', '越來越多', '沒有藥醫'], 'eradicate 是連根拔起。'],
      ['The painting, {hitherto|until then} {thought to be lost|missing}, was discovered in {an attic|a room under the roof}.', '這幅一直以為失去了的畫，在閣樓被人發現。', '畫在哪裏找到？', ['屋頂下的房間', '博物館', '海底'], 'hitherto 是「一直到那時」。']] },
    cl: { t: '一座小島', head: 'Port Ellory', from: 'OPEN PAGES', pic: 'boat map', tip: ['百科沒寫的，是你的想像', '看介紹時，腦裏會自動畫圖。畫圖很好，不過答問題要回到文字。'], b: `
Port Ellory, the only town on Saint Bram Island, has about 2,300 people.=Port Ellory 是 Saint Bram 島上唯一的小鎮，大約有二千三百人。
It was founded in 1820 by whale hunters.=1820 年由捕鯨人建立。
Whale hunting was banned in 1964, and today most families live from tourism.=1964 年禁止捕鯨，今天大部分家庭靠旅遊業生活。
The island has one road, which is eleven kilometres long.=島上只有一條路，長十一公里。

A ferry comes twice a week, except in January, when the sea is too rough.=渡輪每星期來兩次，一月除外，因為風浪太大。
The old church, known as the Whale House, has a roof shaped like a boat.=古老的教堂又叫「鯨魚屋」，屋頂像一艘船。
Its bell came from a ship that sank in 1871.=教堂的鐘來自一艘 1871 年沉沒的船。`,
      s: [
        ['There are several towns on the island.', '島上有幾個小鎮。', 'n', 0, 'the only town：唯一的小鎮。'],
        ['People no longer hunt whales there.', '那裏的人不再捕鯨。', 'y', 2, 'banned in 1964：1964 年禁止了。'],
        ['The road goes around the whole island.', '那條路環繞全島。', 'u', -1, '只說有一條路，長十一公里，沒有說怎樣走。'],
        ['You can take the ferry in January.', '一月可以坐渡輪。', 'n', 4, 'except in January：一月沒有船。'],
        ['The church bell is older than the church.', '鐘比教堂更古老。', 'u', -1, '沒有說教堂什麼時候建成。'],
        ['The bell was once on a ship.', '那個鐘以前在船上。', 'y', 6, 'came from a ship：來自一艘船。']] },
    cu: { t: '海水為什麼是鹹的', head: 'Why Is the Sea Salty?', from: 'OPEN PAGES', pic: 'wave sun', tip: ['找「怎樣變成這樣」', '解釋一件事，重點就是一步接一步。古老傳說、比喻、感想，全部可以剪。'], b: `
Old stories say that a magic mill is still grinding salt under the waves.=古老傳說說，海底有一個魔法石磨，仍然在磨鹽。
Rain slowly wears tiny amounts of salt out of the rocks on land.=雨水慢慢把岸上石頭裏少量的鹽帶出來。
It is a little like tea coming out of a tea bag.=有點像茶從茶包裏滲出來。
Rivers carry that salt down to the sea.=河流把那些鹽帶到海裏。
Few people think of this as they float on their backs in summer.=夏天躺在水上漂浮的人，很少想到這件事。
The sun lifts the water into the sky, but the salt stays behind.=太陽把水帶上天空，鹽卻留了下來。
A cup of sea water, for example, holds about a teaspoon and a half of salt.=例如一杯海水，大約有一茶匙半的鹽。`,
      k: [1, 3, 5], r: { 0: '傳說', 2: '比喻', 4: '感想', 6: '例子' },
      sum: [['Rivers bring salt from the land, and it stays when the water dries up.', '河流從陸地帶來鹽，水蒸發了，鹽就留下。'], ['A magic mill makes salt under the sea.', '那只是古老傳說。'], ['Sea water is a kind of tea.', '茶包只是比喻。']] },
    wd: [
      { n: '地方', w: ['province|O|省|Each province has its own food.|每個省都有自己的食物。', 'population|S|人口|The population is about two million.|人口大約二百萬。', 'desert|S|沙漠|The desert is freezing at night.|沙漠晚上非常冷。', 'equator|A|赤道|The city lies near the equator.|那個城市在赤道附近。', 'peninsula|S|半島|The peninsula has water on three sides.|半島三面都是水。', 'capital city|S|首都|What is the capital city of Peru?|秘魯的首都是哪裏？', 'located|C|位於|The museum is located by the river.|博物館位於河邊。', 'continent|S|洲；大陸|Asia is the largest continent.|亞洲是最大的洲。'] },
      { n: '動物和植物', w: ['mammal|O|哺乳動物|A whale is a mammal, not a fish.|鯨魚是哺乳動物，不是魚。', 'habitat|O|棲息地|The forest is their habitat.|森林是牠們的棲息地。', 'predator|S|捕食者|The owl is a silent predator.|貓頭鷹是無聲的捕食者。', 'prey|O|獵物|It waits for its prey.|牠等着獵物。', 'extinct|C|絕種|The bird became extinct in 1900.|那種鳥在 1900 年絕種。', 'offspring|O|後代|She feeds her offspring at night.|牠晚上餵後代。', 'root|S|根|The roots go down ten metres.|樹根深入地下十米。', 'poisonous|C|有毒的|This plant is poisonous to dogs.|這種植物對狗有毒。'] },
      { n: '人物生平', w: ['biography|O|傳記|I read a biography of the painter.|我看了那位畫家的傳記。', 'career|O|事業|She began her career as a singer.|她以歌手身分開始事業。', 'explore|V|探索|She explored the caves alone.|她獨自探索那些洞穴。', 'invention|S|發明|His best invention was the zip.|他最好的發明是拉鏈。', 'influence|O|影響|She had a great influence on him.|她對他有很大影響。', 'pioneer|S|先驅|She was a pioneer of modern dance.|她是現代舞的先驅。', 'raised|V|養大|He was raised by his aunt.|他由姑媽養大。', 'devote|V|獻出|He devoted his life to birds.|他把一生獻給鳥類。'] },
      { n: '數量和次序', w: ['approximately|D|大約|It weighs approximately two kilos.|它大約重兩公斤。', 'century|M|世紀|It was built in the last century.|它是上個世紀建成的。', 'decade|M|十年|The work took a decade.|工程花了十年。', 'minority|S|少數|Only a minority voted no.|只有少數人投反對票。', 'consist of|V|由…組成|The meals consist of rice and fish.|餐點由米飯和魚組成。', 'typically|D|通常|The flowers are typically white.|那些花通常是白色。', 'multiply|V|倍增|Rabbits multiply quickly.|兔子繁殖得很快。', 'one-third|O|三分之一|One-third of the land is forest.|三分之一土地是森林。'] }
    ]
  });

  /* ═════ 第 54 站 長文章 ═════ */
  S(54, {
    st: { n: '長文章', can: '看得完一篇雜誌長文，說得出作者想說什麼，也看得出他用什麼字表達心情。', st: [58], art: 's54',
      more: ['文藝句子，換成平常話', '作者的意思，還是自己的想像', '把一段文章剪到只剩骨架'] },
    tr: { n: '動作有樣子', idea: '好文章不寫 walked slowly，會寫 trudged；不寫 said angrily，會寫 snapped。動作後面藏着心情，看前後就猜到。',
      ex: ['After ten hours at work, he *trudged* home in the rain.', '累了十小時，還下雨：很吃力地走。', 'After ten hours at work'],
      l: [
        { n: '怎樣走，怎樣看', s: [
          ['She *tiptoed* past the baby so as not to wake him.', '她踮着腳走過嬰兒身邊，不想吵醒他。', ['踮着腳走', '大步跑', '跳過去'], 'not to wake him', 'tip 是尖，toe 是腳趾。'],
          ['He *stormed* out of the meeting and slammed the door.', '他怒氣沖沖離開會議，大力關門。', ['怒氣沖沖地走', '安靜地走', '跳着舞走'], 'slammed the door', 'storm 是暴風雨：像暴風雨一樣走出去。'],
          ['She *glanced* at her watch for a second and went on talking.', '她瞄了一眼手錶，繼續說話。', ['瞄了一眼', '看了很久', '修理'], 'for a second', '只看了一秒。'],
          ['They lay on the grass and *gazed* at the stars for hours.', '他們躺在草地上，凝望星空幾個小時。', ['凝望', '拍照', '數錢'], 'for hours', '看了幾小時，捨不得移開。'],
          ['He *peered* at the tiny letters and reached for his glasses.', '他瞇着眼看那些小字，伸手拿眼鏡。', ['瞇着眼用力看', '大聲讀', '擦掉'], 'tiny letters|glasses', '看不清楚，才要用力看。'],
          ['The old dog *limped* slowly to its bed because its paw hurt.', '老狗的腳掌痛，一拐一拐慢慢走回牀。', ['一拐一拐地走', '飛奔', '爬樹'], 'its paw hurt', '腳痛，走得慢。']] },
        { n: '怎樣說', s: [
          ['"Fine," he *muttered*, so low that I could hardly hear.', '「好吧。」他咕噥着，聲音小得我幾乎聽不見。', ['小聲咕噥', '大叫', '唱歌'], 'so low that I could hardly hear', '聲音很低。'],
          ['The girls *giggled* behind their hands at the teacher\'s odd socks.', '女孩們掩着嘴偷笑老師不成對的襪子。', ['吃吃地笑', '大哭', '生氣'], 'behind their hands|odd socks', '掩着嘴，忍不住笑。'],
          ['"Not now!" she *snapped*, without looking up from her desk.', '「現在不行！」她不耐煩地說，頭也不抬。', ['不耐煩地說', '溫柔地說', '慢慢地說'], 'Not now!', 'snap 像樹枝斷開：又短又兇。'],
          ['"I have three cars and a boat," he *boasted*.', '「我有三輛車和一艘船。」他炫耀說。', ['炫耀說', '道歉說', '小聲問'], 'three cars and a boat', '說自己有多厲害。'],
          ['"Please, just one more chance," he *pleaded* with tears in his eyes.', '「求求你，再給我一次機會。」他含着淚哀求。', ['哀求', '命令', '開玩笑'], 'Please|tears in his eyes', '流着淚說 please。'],
          ['"It\'s you!" she *gasped*, and dropped her cup.', '「是你！」她倒抽一口氣，杯也掉了。', ['嚇得倒抽一口氣', '打呵欠', '小聲唱'], 'dropped her cup', '嚇一跳，連杯也拿不穩。']] }] },
    tx: [
      { k: 'feat', t: '最後的打字機醫生', from: 'THE SLOW MAGAZINE', head: 'The Last Typewriter Doctor', sub: 'Everyone told him to close. Then the letters began to arrive.', by: 'Tessa Quill', pic: 'typer', pull: 'A machine remembers the hands that used it.', b: `
S The shop|V has|O no sign.|S You|V find|O it|M by the sound.=那家店沒有招牌，你要靠聲音去找。
S Emil Varga,|S eighty-two,|V sits|A among three hundred typewriters|- and|V *taps*|O each key|M as a doctor taps a chest.=八十二歲的 Emil Varga 坐在三百部打字機中間，敲每個鍵，像醫生敲病人的胸口。
S He|V opened|O the shop|M in 1968.|S By 2005|S customers|V had *dwindled* to one or two a month.=他 1968 年開店，到 2005 年，客人越來越少，每個月只剩一兩個。

- "My son|V begged|O me|N to close,"|S he|V says.|- "He|V was|C right.|S I|V am|C *stubborn*."=「兒子求我關門。」他說，「他是對的，是我固執。」
- Then|S a teenager|V posted|O a film of him at work.=後來，一個少年把他工作的影片放上網。
M As the film spread,|S parcels|V began|N to arrive from all over the world.=影片傳開之後，世界各地的包裹開始寄來。
S Inside|V were|S broken machines|- and,|M almost always,|S a letter.=裏面是壞了的打字機，還有，幾乎每次都有一封信。

- "This|V was|C my mother's."|- "This one|V wrote|O my first book."=「這是我媽媽的。」「我第一本書就是用這部寫的。」
S Varga|V answers|O each letter|- typing, of course.=Varga 每封信都回，當然是用打字機。
S He|V will not take|O an apprentice|M who only wants to be famous.=只想出名的人，他不收做徒弟。
S His first real student,|S a girl of nineteen,|V starts|M on Monday.=他第一個真正的學生是個十九歲女孩，星期一開始學。`,
        w: [['taps', 24, ['輕輕敲', '水龍頭', '塗油'], 'each key|as a doctor', 'tap 平時是水龍頭。這裏是動作：輕輕敲。'], ['dwindled', 15, ['越來越少', '越來越多', '沒有改變'], 'one or two a month|begged me to close', '每月只剩一兩個，人人叫他關門：越來越少。'], ['stubborn', 22, ['固執', '聰明', '疲倦'], 'He was right', '兒子說得對，他偏偏不聽：固執。']],
        q: [['這篇文章在說什麼？', '一個修理打字機的老人', '一部新電腦', '一個年輕作家', 1], ['為什麼生意變好了？', '影片在網上傳開', '他減了價', '兒子回來幫忙', 5], ['星期一會發生什麼事？', '第一個學生來上課', '店鋪關門', '他去拍電影', 10]] },
      { k: 'op', t: '讚美迷路', from: 'WEEKEND PAGES', who: 'Omar Lind', head: 'In Praise of Getting Lost', pic: 'map pin', b: `
S My phone|V died|M in Lisbon,|- and|S I|V have never been|C so grateful.=我的電話在里斯本沒電了，我從來沒有這麼感激過。
M As long as the little blue dot moved,|S I|V had seen|O nothing but the dot.=只要那個藍點還在動，我眼裏就只有那個點。
- Now|S I|V had|O streets.=現在，我有了街道。
S I|V asked|O a man|A for the station.|S He|V *insisted* on|N walking me there,|M by way of his sister's bakery.=我問一個男人車站在哪裏，他堅持陪我走，還經過他妹妹的麵包店。
S I|V missed|O my train.|S I|V gained|O a friend, a cake recipe and a story.=我錯過了火車，卻得到一個朋友、一個蛋糕食譜，還有一個故事。

- Of course,|S maps|V are|C useful.|S I|V would not want|O a *surgeon*|N to get lost.=當然，地圖很有用，我也不想外科醫生迷路。
- But|S we|V now use|O them|A for everything,|A even for finding a sandwich.=不過我們現在什麼都用它，連找一份三文治也用。
S A city|V is|C not a list of answers.=城市不是一張答案清單。
M So once a month,|S I|V leave|O the phone|A at home|- and|V turn|A left|M whenever I feel like it.=所以每個月有一次，我把電話留在家，想轉左就轉左。
S I|V have not found|O a better way|N to *wander*.=我還沒有找到更好的閒逛方法。`,
        w: [['insisted', 24, ['堅持', '拒絕', '忘記'], 'walking me there', '他一定要陪你走：堅持。'], ['surgeon', 5, ['外科醫生', '遊客', '司機'], 'I would not want', '第 51 站見過。做手術的人，當然不可以迷路。'], ['wander', 13, ['閒逛', '想知道', '趕路'], 'whenever I feel like it', '想轉左就轉左，沒有目的地：閒逛。小心，wonder 才是想知道。']],
        q: [['作者想說什麼？', '有時不看地圖更好', '地圖沒有用', '里斯本很危險', 8], ['他錯過火車，覺得怎樣？', '值得，得到更多', '很生氣', '再也不去旅行', 4], ['他現在每個月怎樣做？', '有一次不帶電話出門', '去一次里斯本', '買一張新地圖', 8]] },
      { k: 'feat', t: '舊手機去了哪裏', from: 'THE SLOW MAGAZINE', head: 'Where Old Phones Go', sub: 'There is one in your drawer right now. This is the journey it is waiting for.', by: 'Hugo Bain', pic: 'phone', pull: 'We call it waste as if it were finished.', b: `
S Most old phones|V go|A nowhere.|S They|V lie|A in *drawers*,|M next to dead batteries and foreign coins.=大部分舊手機哪裏也沒有去，它們躺在抽屜裏，旁邊是沒電的電池和外國硬幣。
S A few|V are|C lucky.|S They|V reach|O people like Ama Boateng.=有少數比較幸運，會去到 Ama Boateng 這樣的人手上。
S Her workshop, as she calls it,|V is|C a table and a lamp.=她所說的工作室，只是一張桌和一盞燈。

S She|V opens|O a phone|M in forty seconds.|S A screen from one, a battery from another:|M by noon|S she|V has *revived* five.=她四十秒就打開一部手機。這部拿屏幕，那部拿電池，到中午已經救活了五部。
S The rest|V are sorted|M by hand.=其餘的用手分類。
S There|V is|C gold inside,|M as well as copper and silver,|- but|O only a *trace*.=裏面有金，還有銅和銀，不過只有極少量。

S Worldwide,|S less than a quarter of electronic waste|V is recorded|M as properly recycled.=全世界有紀錄妥善回收的電子廢物，不到四分之一。
S The rest|V is|C buried, burned or simply lost.=其餘的埋掉、燒掉，或者不知去向。
- "People|V ask|N if this is a sad job,"|S Ama|V says.|- "Look.|S This one|V lights up."=「有人問我，這份工作是不是很悲傷。」Ama 說，「你看，這部亮了。」`,
        w: [['drawers', 6, ['抽屜', '畫家', '垃圾桶'], 'next to dead batteries', '家裏放電池和硬幣的地方。'], ['revived', 24, ['救活了', '丟掉了', '賣出了'], 'A screen from one, a battery from another', '拼好零件，手機又活過來：re 再，viv 是生命。'], ['trace', 8, ['極少量', '追蹤', '一大塊'], 'but only a', 'trace 平時是追蹤、痕跡。只有一點痕跡，就是極少。']],
        q: [['大部分舊手機在哪裏？', '在家裏的抽屜', '在 Ama 的工作室', '在商店', 0], ['全球有多少電子廢物有紀錄回收？', '不到四分之一', '差不多全部', '一半', 6], ['Ama 覺得自己的工作怎樣？', '不悲傷，會令東西復活', '很悲傷', '太累了', 8]] },
      { k: 'mail', t: '編輯的回信', from: 'Dora Finch, The Slow Magazine', sub: 'Your article: yes, but shorter', b: `
- Dear Kit,=Kit：
S I|V read|O your piece|M twice,|M once on the bus and once properly.=我看了你的文章兩次，一次在巴士上，一次認真地看。
S It|V is|C good.|S It|V is also|C far too long.=寫得好，也實在太長。
S The *opening*|V is|C lovely,|- but|S the story|V starts|A in paragraph four.|V Cut|O the first three.=開頭很美，不過故事由第四段才開始。把前三段刪掉。
S You|V use|O "very" nineteen times.|S I|V *counted*.=你用了十九次 very，我數過。

- As for the ending,|V trust|O your reader.|S You|V do not need|N to explain what the bird means.=至於結尾，相信讀者吧，不用解釋那隻鳥代表什麼。
V Keep|O the line about your father's coat.|S I|V *teared up*|M on the bus.=寫你爸爸外套的那句要留着，我在巴士上眼也濕了。
V Send|I me|O 900 words|M by the 20th,|- and|S we|V will print|O it|M in spring.=二十日之前給我九百字，我們春天刊登。
- Yours,|- Dora=Dora 上
- P.S.|S Writing|V is|C cutting.|S It|V hurts|M less|M each time.=附筆：寫作就是刪改，每次會少痛一點。`,
        w: [['opening', 2, ['開頭', '職位空缺', '洞'], 'the first three', 'opening 也可以是空缺。這裏後面說頭三段：是文章開頭。'], ['counted', 24, ['數過', '重要', '忘記了'], 'nineteen times', '說得出十九次，是真的數過。'], ['teared up', 7, ['眼濕了', '撕碎了', '站起來'], "father's coat", 'tear 是眼淚。說爸爸外套的句子，令人想哭。']],
        q: [['Dora 決定怎樣？', '縮短之後會刊登', '不要這篇文章', '一個字也不改', 7], ['她叫 Kit 刪掉哪部分？', '頭三段', '爸爸外套那句', '整個故事', 3], ['為什麼不用解釋那隻鳥？', '讀者自己會明白', '鳥不重要', '字數太少', 5]] },
      { k: 'feat', t: '關燈的村', from: 'THE SLOW MAGAZINE', head: 'The Village That Turned Off Its Lights', sub: 'Four hundred people voted for darkness. What they got back surprised them.', by: 'Tessa Quill', pic: 'nightv', pull: 'We had forgotten that the sky was there.', b: `
M As the sun sets over Harrow Fell,|S nobody|V reaches|A for a switch.=太陽在 Harrow Fell 下山，沒有人伸手開燈。
S The street lamps|V went off|M six years ago|- and|V have never come|A back|A on.=街燈六年前關掉，之後再沒有亮過。
S It|V began|M as an argument about money.|S The village|V could not pay|O the electricity bill.=事情由錢開始：村子付不起電費。
S Some people|V *warned* that|O there would be thieves.|S Others|V feared|O broken legs.=有人警告會有小偷，也有人怕摔斷腿。
S The vote|V was|C close:|O 212 to 188.=投票很接近：212 對 188。

S The first week|V was|C miserable.|S People|V stayed|A in|- and|V *complained*.=第一個星期很難熬，人人留在家裏抱怨。
- Then,|M one clear night,|S a boy called Finn|V ran|A down the road|V shouting|O that the sky was broken.=後來一個晴朗的晚上，一個叫 Finn 的男孩沿路跑，大叫天空裂開了。
S It|V was|C the Milky Way.|S He|V was|C nine,|- and|S he|V had never seen|O it.=那是銀河。他九歲，從來沒有見過。
S Two hundred people|V stood|A in the lane in their slippers.|S Nobody|V spoke.=二百人穿着拖鞋站在小巷，沒有人說話。

- Since then,|S other things|V have come|A back,|A such as owls, moths and glow-worms.=從此，其他東西也回來了，例如貓頭鷹、飛蛾和螢火蟲。
S There|V have been|C no more thefts than before.|S As for legs,|S one ankle.=偷竊沒有比以前多。至於腿，只傷過一隻腳踝。
S Visitors|V come|N to look up.|S The inn, once empty,|V is|C *fully booked* until March.=遊客來抬頭看天，以前空着的旅館，三月之前全部訂滿。
S A lighting company|V offered|I them|O new lamps for free.|S The village|V thanked|O them|- and|V said|O no.=一家照明公司願意免費送新街燈，村民道謝，然後推辭了。
- "We|V had forgotten|N that the sky was there,"|S an old farmer|V told|I me,|M as though he were talking about a friend.=「我們忘記了天空在那裏。」一個老農夫對我說，好像在說一個老朋友。`,
        w: [['warned', 24, ['警告', '保證', '唱歌'], 'there would be thieves|feared', '說會有小偷，和 feared 排在一起：警告。'], ['complained', 28, ['抱怨', '慶祝', '跳舞'], 'miserable', '日子難熬，留在家裏……：抱怨。'], ['fully booked', 5, ['全部訂滿', '全是書', '關門了'], 'once empty', '以前空，現在相反：滿了。book 是預訂。']],
        q: [['村子為什麼關燈？', '起初是付不起電費', '想看星', '有太多小偷', 2], ['Finn 看見了什麼？', '銀河', '火災', '小偷', 7], ['村民最後怎樣看黑夜？', '捨不得把燈開回來', '想快點裝新燈', '決定搬走', 12]] }
    ],
    pl: { t: '文藝長句', from: 'THE SLOW MAGAZINE', tip: ['先換字，再看畫面', '作家喜歡用少見的字。換成平常字，畫面就出來了；之後再看原句，你會明白他為什麼選那個字。'], s: [
      ['He {beheld|saw} the {vast|very big} sea and was {overcome with|filled with} joy.', '他看見遼闊的大海，充滿喜悅。', '他看見大海，心情怎樣？', ['非常高興', '很害怕', '覺得悶'], 'overcome 是給心情淹沒了。'],
      ['The house had {fallen into disrepair|become broken and old} {in the wake of|after} the war.', '戰後，房子變得破破爛爛。', '房子什麼時候開始變壞？', ['戰爭之後', '建好那天', '戰爭之前'], 'in the wake of 是「跟在後面」。'],
      ['She {harboured a lifelong resentment|was angry all her life} {towards|with} her brother.', '她一輩子都在怨恨弟弟。', '她對弟弟怎樣？', ['一直生氣', '很疼他', '不認識他'], 'harbour 是海港：把怒氣停泊在心裏。'],
      ['His {demeanour|way of acting} {betrayed|showed} no {trace|sign} of fear.', '從他的舉止看不出一點恐懼。', '他看起來怕不怕？', ['看不出怕', '很怕', '正在哭'], 'betray 是出賣：樣子沒有「出賣」他。'],
      ['The news {elicited|got} a {muted|quiet} {response|answer} from the crowd.', '羣眾對消息反應冷淡。', '大家聽到消息，怎樣？', ['沒有什麼反應', '大聲歡呼', '全部走了'], 'mute 是靜音，電話上也有這個字。'],
      ['{Had it not been for|Without} her {candour|honest words}, we {would have remained in ignorance|would never have known}.', '要不是她坦白，我們永遠不會知道。', '我們為什麼知道了？', ['因為她坦白說出來', '因為看了報紙', '因為她忘記了'], 'candour 是坦白，ignorance 是不知道。']] },
    cl: { t: '圖書館的椅子', head: 'The Chair by the Window', from: 'THE SLOW MAGAZINE', pic: 'chair book', tip: ['作者暗示，還是自己猜？', '長文章會留白給你想像。不過先分清楚：哪些寫了出來，哪些是你補上去的。'], b: `
Every weekday for eleven years, a man in a grey hat sat in the chair by the library window.=十一年來，平日每天都有一個戴灰帽的男人坐在圖書館窗邊的椅子上。
He always read the same book, and he never borrowed it.=他總是看同一本書，從來沒有借走。
The staff called him Mr Tuesday, although he came on other days too.=職員叫他星期二先生，雖然他其他日子也會來。
One morning in May, the chair was empty.=五月一個早上，椅子空了。

A week later, a young woman came to the desk with a grey hat in her hand.=一個星期後，一個年輕女人拿着灰帽來到櫃枱。
She asked if she could sit there for a while.=她問可不可以在那裏坐一會兒。
Nobody has moved the chair since.=從此沒有人移動過那張椅子。`,
      s: [
        ['The man came only on Tuesdays.', '那個男人只在星期二來。', 'n', 2, '他其他日子也來：on other days too。'],
        ['He never took the book home.', '他從來沒有把書帶回家。', 'y', 1, 'never borrowed it：沒有借過。'],
        ['The man has died.', '那個男人死了。', 'u', -1, '看起來很像，不過作者沒有寫出來，留給你想。'],
        ['The young woman is his daughter.', '那個年輕女人是他的女兒。', 'u', -1, '只說她拿着灰帽，沒有說是誰。'],
        ['She wanted to sit in his chair.', '她想坐他的椅子。', 'y', 5, 'asked if she could sit there：她問可不可以坐。'],
        ['The library threw the chair away.', '圖書館把椅子丟了。', 'n', 6, 'Nobody has moved the chair：椅子一直在原位。']] },
    cu: { t: '剪一段文章', head: 'What the Tide Taught Me', from: 'THE SLOW MAGAZINE', pic: 'wave pen', tip: ['最後一課：自己做編輯', '作者的重點，通常是：發生了什麼、他怎樣想、他之後怎樣做。美麗的細節可以剪，意思仍然在。'], b: `
When I lost my job at fifty, I moved to a hut by the sea.=五十歲沒有了工作，我搬到海邊一間小屋。
The hut was blue, or had been once, and smelled of rope.=小屋是藍色的，或者曾經是，還有繩子的氣味。
Every day I watched the tide go out, and every day it came back.=每天我看着潮水退去，每天它又回來。
Gulls, like angry waiters, shouted at me from the roof.=海鷗像生氣的侍應，在屋頂向我大叫。
Slowly I understood that being empty is not the same as being finished.=慢慢我明白，空了不等於完了。
My sister sent me socks, three pairs, all of them green.=姐姐寄了襪子給我，三雙，全部是綠色。
At times it rained so hard that I read the same page all day.=有時雨大得我整天都在看同一頁。`,
      k: [0, 2, 4], r: { 1: '細節', 3: '比喻', 5: '題外話', 6: '細節' },
      sum: [['After losing a job, the writer learned from the sea that things come back.', '失業之後，作者從大海學到：失去的會再回來。'], ['The writer moved because he liked blue huts.', '他搬走是因為沒有了工作。'], ['It rains a lot by the sea.', '下雨只是細節。']] },
    wd: [
      { n: '把意思連起來', w: ['eventually|D|最後；終於|Eventually, he found his keys.|最後他找到鑰匙。', 'thus|D|因此|The road was closed; thus we walked.|道路封了，因此我們步行。', 'rather than|I|而不是|We walked rather than drove.|我們走路，而不是開車。', 'likewise|D|同樣地|He smiled, and she did likewise.|他笑了，她也一樣。', 'in contrast|D|相反地|In contrast, the north is dry.|相反，北部很乾燥。', 'to some extent|D|某程度上|I agree with you to some extent.|某程度上我同意你。', 'admittedly|D|要承認|Admittedly, it is expensive.|要承認，它很貴。', 'so to speak|D|可以這樣說|He is, so to speak, the captain.|可以這樣說，他就是隊長。'] },
      { n: '描寫人', w: ['humble|C|謙虛|She is famous but humble.|她很有名，但很謙虛。', 'ambitious|C|有野心|He is young and ambitious.|他年輕，有野心。', 'sensitive|C|敏感|My skin is sensitive to the sun.|我的皮膚對陽光敏感。', 'witty|C|機智風趣|His letters are witty.|他的信很風趣。', 'wrinkled|C|滿是皺紋|She held my hand in her wrinkled hand.|她用滿是皺紋的手握着我。', 'restless|C|坐立不安|The children grew restless.|孩子們開始坐立不安。', 'gentle|C|溫柔|He has a gentle voice.|他聲音很溫柔。', 'outspoken|C|直言的|She is an outspoken critic.|她是個直言的評論人。'] },
      { n: '描寫地方', w: ['valley|A|山谷|A river runs through the valley.|一條河流過山谷。', 'horizon|A|地平線|A ship appeared on the horizon.|地平線上出現一艘船。', 'misty|C|有薄霧的|The hills were misty at dawn.|清晨山上有薄霧。', 'deserted|C|空無一人|The beach was deserted.|沙灘空無一人。', 'gloomy|C|陰暗|It was a gloomy old house.|那是一間陰暗的老房子。', 'picturesque|C|風景如畫|They live in a picturesque village.|他們住在風景如畫的村子。', 'bustling|C|熱鬧|The market is bustling by six.|六點市場已經很熱鬧。', 'silence|O|寂靜|A bell broke the silence.|鐘聲打破了寂靜。'] },
      { n: '作者怎樣想', w: ['emphasise|V|強調|She emphasised the need for sleep.|她強調睡眠很重要。', 'imply|V|暗示|Are you implying that I lied?|你在暗示我說謊嗎？', 'reluctant|C|不情願|He was reluctant to leave.|他不情願離開。', 'sympathy|O|同情|I have no sympathy for him.|我不同情他。', 'biased|C|有偏見|The report is biased.|那份報告有偏見。', 'moving|C|感人|It is a moving story.|那是個感人的故事。', 'irony|S|諷刺；反話|The irony is that he hates books.|諷刺的是，他討厭書。', 'viewpoint|O|觀點|Try to see her viewpoint.|試試從她的觀點看。'] }
    ]
  });
})(window.ENG_ROUTE);
