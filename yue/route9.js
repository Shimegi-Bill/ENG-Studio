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
    st: { n: '買屋', can: '睇得明樓盤、驗樓報告同按揭信，知自己有乜嘢權利同責任。', st: [53], art: 's49',
      more: ['艱深嘅條款，換成平常話', '分得出「有講」同「冇講」', '由長長嘅電郵剪出重點'] },
    tr: { n: '數字字頭', idea: '有啲字，開頭收埋咗數字：uni 同 mono 係一，bi 同 du 係二，tri 係三，semi 係一半，multi 係好多。先數一數，意思就估到一半。',
      ex: ['We bought a *duplex*, so there are stairs inside.', 'du 係二，入面仲有樓梯：一個單位，兩層。', 'stairs inside'],
      l: [
        { n: '一、二、三', s: [
          ['The shop has one *unisex* changing room for everyone.', '嗰間舖頭得一間男女共用嘅更衣室。', ['男女共用嘅', '只限女士嘅', '好細嘅'], 'one|for everyone', 'uni（一）＋ sex（性別）＝男女用同一間。'],
          ['The two sisters sang a *duet* together.', '兩姊妹一齊唱咗一首合唱歌。', ['二人合唱', '搖籃曲', '一隻舞'], 'two sisters|together', 'du 係二：兩個人一齊唱。'],
          ['She had *triplets*, so they needed three beds.', '佢生咗三胞胎，所以要三張牀。', ['三胞胎', '三份工作', '三個客人'], 'three beds', 'tri 係三：一次生咗三個。'],
          ['He put the camera on a *tripod* so it would not shake.', '佢將相機放喺三腳架上，唔會搖晃。', ['三腳架', '相簿', '肩膀'], 'camera|not shake', 'tri（三）＋ pod（腳）＝三隻腳嘅架。'],
          ['The city built a *monorail*, a train that runs on one rail.', '城市建咗單軌火車，只靠一條路軌行走。', ['單軌火車', '海底隧道', '高速公路'], 'a train|one rail', 'mono（一）＋ rail（路軌）＝得一條路軌。'],
          ['The magazine is *bimonthly*, so we get six a year.', '呢本雜誌兩個月出版一次，一年有六本。', ['兩個月一次', '每日一次', '免費嘅'], 'six a year', 'bi（二）＋ monthly（每月）＝兩個月一次，一年六本。']] },
        { n: '一半、好多', s: [
          ['They live in a *semi-detached* house and share one wall with the neighbours.', '佢哋嘅屋有一面牆同鄰居共用。', ['一邊相連嘅', '完全獨立嘅', '有泳池嘅'], 'share one wall', 'semi（一半）＋ detached（分開）＝只分開咗一半。'],
          ['The chairs were placed in a *semicircle* facing the speaker.', '櫈排成半圓形，向住講者。', ['半圓形', '正方形', '長長一行'], 'facing the speaker', 'semi（一半）＋ circle（圓）＝半個圓。'],
          ['You will get a *quarterly* bill, so expect four a year.', '你會收到按季嘅單，一年四張。', ['每季一次嘅', '每日一次嘅', '好貴嘅'], 'four a year', 'quarter 係四分之一：一年分四次。'],
          ['He left the car on the third floor of a *multi-storey* car park.', '佢將車泊喺多層停車場嘅三樓。', ['好多層嘅', '露天嘅', '免費嘅'], 'third floor', 'multi（好多）＋ storey（樓層）＝有好多層。'],
          ['The hall is *multipurpose*: weddings, exams and even basketball.', '呢個禮堂有好多用途：婚禮、考試，連打籃球都可以。', ['有好多用途', '只俾細路用', '就快拆喇'], 'weddings, exams and even basketball', 'multi（好多）＋ purpose（用途）＝有好多用途。'],
          ['She won the *semi-final* and will play for the gold medal on Sunday.', '佢贏咗準決賽，星期日爭金牌。', ['準決賽', '第一場比賽', '練習'], 'will play for the gold medal', 'semi（一半）＋ final（決賽）＝仲差一場先到決賽。']] }] },
    tx: [
      { k: 'home', t: '樓盤頁', from: 'KEY & DOOR', head: 'Flat 5B, Linden Court', price: '$620,000', cells: [['Beds', '2'], ['Size', '58 m²'], ['Floor', '5 of 8']], fig: 'plan', b: `
S This sunny two-bedroom flat|V is|C five minutes from the tram.=呢個陽光充足嘅兩房單位，離電車站五分鐘。
S The living room|V *overlooks*|O a quiet park,|- and|S nobody|V can build|A in front of it.=客廳望落去係一個寧靜嘅公園，前面唔會再建樓。
S The kitchen|V was *refurbished*|M last year|M with new cupboards and a new floor.=廚房舊年翻新過，換咗新廚櫃同新地板。
S The second bedroom|V is|C small,|- but|S it|V would suit|O a child or a home office.=第二間瞓房比較細，不過適合細路住，或者做書房。

S Monthly fees|V are|C $180|- and|V cover|O cleaning, the lift and the guard.=每月管理費一百八十元，包括清潔、𨋢同保安。
S Pets|V are|C welcome.|S Parking|V is not included.=可以養寵物，唔包車位。
S The owners|V are moving|A abroad,|- so|S they|V hope for|O a quick sale.=業主要搬去外國，所以希望快啲賣咗。
S *Viewings*|V are|M by appointment only,|M Tuesday to Saturday.=睇樓要先預約，星期二至星期六。`,
        w: [['overlooks', 2, ['由高處見到', '唔記得咗', '行過去'], 'a quiet park', 'over 係喺上面，look 係睇：由上面望落去。'], ['refurbished', 5, ['翻新過', '拆咗', '租出去'], 'new cupboards and a new floor', '新廚櫃、新地板：答案就喺隔籬。'], ['Viewings', 14, ['睇樓', '搬屋', '俾錢'], 'by appointment only', 'view 係睇，加 ing 就變成「嚟睇」呢件事。']],
        q: [['呢頁想做乜嘢？', '賣一個單位', '租一間辦公室', '請一個保安', 0], ['每月 $180 包括乜嘢？', '清潔、𨋢同保安', '水費同電費', '一個車位', 4], ['業主點解想快啲賣？', '要搬去外國', '同鄰居嗌交', '廚房壞咗', 6]] },
      { k: 'mail', t: '經紀嘅回覆', from: 'Nadia Cole', sub: 'Flat 5B: your three questions', b: `
- Dear Mr Tse,=謝先生：
- Thank you|M for coming to see Flat 5B|M on Thursday.=多謝你星期四嚟睇 5B。
S I|V asked|I the owners|M about the price.=我問過業主價錢。
S They|V will not go|A below $600,000,|- but|S they|V are|C happy to leave the fridge and the beds.=佢哋最低要六十萬，不過願意留低雪櫃同牀。
S The mark on the ceiling|V is|C old.=天花板嘅污漬係舊嘅。
S A pipe upstairs|V *burst*|M three years ago|- and|V was repaired|M the same week.=樓上一條水管三年前爆咗，同一個星期已經整返好。
S You|V are|C entitled to see|O the repair bill.=你有權睇嗰張維修單。

- Finally,|S another buyer|V is coming|M for a second visit|M tomorrow.=最後，另一位買家聽日會嚟睇第二次。
S I|V do not want to *rush*|O you,|- but|S a flat like this|V does not stay|A on the market|M for long.=我唔想催你，不過咁樣嘅單位好快就有人買。
M If you are serious,|V make|O an *offer*|M by Friday noon.=如果你真係想買，請喺星期五中午之前出價。
- Best regards,|- Nadia=祝好，Nadia`,
        w: [['burst', 22, ['爆開', '唱歌', '變乾淨'], 'was repaired', '水管要整返，天花板又有污漬：係爆開咗。'], ['rush', 4, ['催', '呃', '罵'], 'does not stay', 'but 轉彎：唔想催，但係好快就賣咗。'], ['offer', 8, ['出價', '優惠', '幫手'], 'buyer|If you are serious', 'offer 平時係提供、優惠。買家 make an offer，就係出價。']],
        q: [['Nadia 寫信嚟做乜嘢？', '答買家嘅問題', '請佢嚟返工', '介紹另一個單位', 1], ['天花板點解有污漬？', '樓上嘅水管爆過', '業主養狗', '屋頂正喺度漏水', 5], ['真係想買，要點樣做？', '星期五中午前出價', '聽日再睇一次', '先買雪櫃', 9]] },
      { k: 'form', t: '驗樓報告', from: 'SAFE HOME SURVEYORS', head: 'Survey Report: Flat 5B', heads: ['The short answer', 'What we found', 'What to do next'], b: `
S The flat|V is|C in good condition|M for its age.=以樓齡嚟講，單位狀況良好。
S We|V found|O no serious problems|- and|O three small ones.=我哋冇發現大問題，得三個細問題。

S The bathroom wall|V is|C *damp*,|M because|S the old fan|V does not work.=浴室嘅牆好潮濕，因為舊抽風機壞咗。
S Two windows|V do not close|M properly,|- so|S rain|V could get|A in.=有兩扇窗閂唔緊，雨水可能會滲入嚟。
S There|V are|C *hairline* cracks|A above the bedroom door.=瞓房門上面有好幼嘅裂痕。
S They|V are|C only in the paint|- and|V are not|C dangerous.=裂痕只喺油漆上，冇危險。

V Replace|O the fan|M first.|S It|V should cost|O under $300.=先換抽風機，應該唔使三百元。
V Ask|O the owner|N to repair the windows|M before you sign anything.=簽任何文件之前，請業主先整返好窗。
S We|V had|O no *access* to the roof,|- so|S this report|V does not cover|O it.=我哋上唔到屋頂，所以報告唔包括屋頂。`,
        w: [['damp', 22, ['潮濕', '好新', '好高'], 'the old fan does not work', '抽風機壞咗，濕氣行唔掉。'], ['hairline', 2, ['好幼嘅', '好深嘅', '黑色嘅'], 'only in the paint', 'hair 係頭髮，line 係線：好似頭髮咁幼。'], ['access', 4, ['可以入去嘅路', '說明書', '相片'], 'so this report does not cover it', 'so 後面講唔包括屋頂：因為上唔去。']],
        q: [['報告話單位點樣？', '大致良好，有三個細問題', '好危險，唔好買', '完全冇問題', 1], ['簽名之前要做乜嘢？', '請業主整返好窗', '自己整返屋頂', '先俾三百元', 7], ['報告冇檢查邊度？', '屋頂', '浴室', '窗', 8]] },
      { k: 'talk', t: '喺銀行傾按揭', av: 'staff', pic: 'column money', vo: 'gm', b: `
A>- Good morning.|- How much|V would|S you|V like|N to borrow?=早安，你想借幾多？
B>S The flat|V costs|O $610,000,|- and|S we|V have saved|O $130,000.=單位要六十一萬，我哋存咗十三萬。
A>- So|S you|V need|O a *mortgage* of $480,000.|S That|V is|C possible.=咁你要借四十八萬按揭，可以嘅。
A>S We|V can *spread*|O it|M over 25 years.=我哋可以分二十五年還。
B>- And|C what|V is|S the interest rate?=利率係幾多？
A>S It|V is|C *fixed* at 4.1 per cent|M for three years.|M After that,|S it|V can go|A up or down.=頭三年固定喺 4.1 厘，之後可以升或者跌。
B>- What if|S I|V lose|O my job?=如果我冇咗工作呢？
A>V Talk|A to us|M early.|S You|V can stop|O paying|M for up to three months.=早啲話俾我哋知，最多可以停供三個月。
B>- And if|S we|V want|N to pay it all back|M sooner?=如果我哋想早啲還清呢？
A>S You|V are|C free to do that,|- but|S there|V is|C a small fee|M in the first three years.=可以，不過頭三年要俾少少手續費。`,
        w: [['mortgage', 24, ['買屋嘅貸款', '存款', '管理費'], 'borrow|The flat costs', '兩條線索：要借錢，又係為咗單位。'], ['spread', 8, ['分開還', '搽喺麪包上', '傳開去'], 'over 25 years', 'spread 平時係搽牛油。一筆錢都可以「搽開」，分好多年還。'], ['fixed', 8, ['固定唔變', '整返好咗', '壞咗'], 'After that, it can go up or down', 'fix 平時係整返。後面講之後先會升跌，即係頭三年唔變。']],
        q: [['佢哋喺傾乜嘢？', '借錢買單位', '搵工作', '開一間舖頭', 2], ['三年之後，利率會點樣？', '可能升，可能跌', '一定會跌', '唔使再俾', 5], ['冇咗工作，可以點樣？', '最多停供三個月', '唔使再還錢', '即刻賣咗單位', 7]] },
      { k: 'letter', t: '按揭批核信', from: 'HARBOUR BANK', sub: 'Your mortgage has been approved', pic: 'column', b: `
- Dear Mr and Mrs Tse,=謝先生、謝太太：
S We|V are|C pleased to tell you|N that your mortgage has been approved.=好開心通知你哋，按揭已經批核。
S The bank|V will lend|I you|O $480,000|M over 25 years.=銀行會借四十八萬俾你哋，分二十五年還。
S Your monthly *repayment*|V will be|C $2,560.=你哋每月要還 $2,560。
S This offer|V is|C *valid*|M for 30 days.=呢份批核三十日內有效。

S It|V is|C subject to one condition:|S you|V must insure|O the flat|M against fire.=有一個條件：你哋一定要為單位買火險。
S You|V are|C responsible for|N paying on time.=你哋有責任準時還款。
M If you miss two payments *in a row*,|S we|V may ask|I you|N to repay the whole loan.=如果連續兩期冇還款，我哋可能要求你哋還清全部貸款。

- Please|V read|O the full terms|- and|V sign|O both copies.=請睇清楚所有條款，兩份都要簽名。
V Keep|O one|- and|V send|O the other|A back to us|M by 14 March.=自己保留一份，另一份喺三月十四日之前寄返俾我哋。
- Congratulations|M on your new home!=恭喜你哋有新居！`,
        w: [['repayment', 2, ['還款', '維修', '送貨'], 'lend you $480,000', 're 係返去，pay 係俾錢：將錢還返去。'], ['valid', 5, ['有效', '好貴', '取消咗'], 'for 30 days', '呢份批核可以用三十日：有效。'], ['in a row', 7, ['連續', '坐成一行', '太多'], 'miss two payments', '一期接一期排成一行：連續。']],
        q: [['呢封信帶嚟乜嘢消息？', '按揭批核咗', '按揭申請失敗', '單位賣俾咗人哋', 1], ['佢哋一定要做乜嘢？', '買火險', '賣咗舊屋', '每星期去銀行', 5], ['連續兩期冇還款，會點樣？', '可能要還清全部貸款', '銀行多送一個月', '利率會跌', 7]] }
    ],
    pl: { t: '賣樓合約', from: 'SALE AGREEMENT', tip: ['艱深字，換平常字', '合約鍾意用大字：purchaser 其實係 buyer，prior to 其實係 before。撳着咗嘅字，逐個換走，成條就睇得明。'], s: [
      ['The {purchaser|buyer} {shall|must} pay the {balance|rest of the money} on 30 June.', '買方一定要喺六月三十日俾清餘款。', '六月三十日，買家要做乜嘢？', ['俾清淨返嘅錢', '搬走', '先俾訂金'], 'balance 係餘下嘅錢，唔係平衡。'],
      ['The {vendor|seller} must {vacate the premises|leave the flat} {prior to|before} that day.', '賣方一定要喺嗰日之前搬走。', '邊個要搬走？', ['賣家', '買家', '經紀'], 'vendor 係賣嘅嗰個人。'],
      ['No {alterations|changes} may be made {without the consent of|unless you ask} the owner.', '冇業主同意，唔可以改動。', '想拆咗一面牆，要先點樣？', ['問准業主', '先拆再講', '俾清餘款'], 'alter 係改變，consent 係同意。'],
      ['The flat is sold {in its present condition|as it is now}, {inclusive of|with} all lights and cupboards.', '單位按現狀出售，連同所有燈同廚櫃。', '有嘢壞咗，賣家會先整返好嗎？', ['唔會，而家點樣就點樣', '會，全部整返好', '只會換燈'], '「現狀」就係而家嘅樣，好壞都由你接手。'],
      ['Should the buyer {fail to complete|not finish the deal}, the deposit will be {forfeited|lost}.', '如果買方唔完成交易，訂金會俾沒收。', '買家反悔，會點樣？', ['攞唔返訂金', '攞返全部訂金', '多俾一倍'], 'Should 開頭，即係「如果」。'],
      ['Fees are {payable in advance|paid before each month} and {subject to annual review|may change every year}.', '管理費要預先交，每年可能調整。', '管理費會唔會變？', ['每年可能會變', '永遠唔變', '每個月都減'], 'annual 係每年，review 係再睇一次。']] },
    cl: { t: '河邊嘅屋', head: 'A House by the Canal', from: 'KEY & DOOR', pic: 'home tree', tip: ['佢真係有講嗎？', '睇完一句，返到文章搵。搵到一樣嘅，係有講；搵到相反嘅，係講相反；搵唔到，就係冇講。唔好自己幫佢補上去。'], b: `
This three-bedroom house was built in 1936 and has had only two owners.=呢間三房嘅屋建喺 1936 年，只換過兩任業主。
The roof was replaced four years ago.=屋頂四年前換過。
There is a small garden at the back and space for one car at the front.=後面有個細花園，前面可以泊一架車。
The nearest school is a ten-minute walk away.=最近嘅學校行路十分鐘。

Trains pass behind the house twice an hour, but the last one is at nine in the evening.=火車每個鐘喺屋後面經過兩次，不過最後一班係夜晚九點。
The owners have lived here for thirty years and hope a family will buy it.=業主喺呢度住咗三十年，希望有一家人買下佢。
The price includes the washing machine but not the piano.=價錢包括洗衣機，但唔包括鋼琴。`,
      s: [
        ['The roof is four years old.', '屋頂用咗四年。', 'y', 1, '四年前換嘅，今年就係四年。'],
        ['There is space for two cars.', '可以泊兩架車。', 'n', 2, '文章話只可以泊一架：one car。'],
        ['The garden gets a lot of sun.', '花園陽光充足。', 'u', -1, '淨係講花園細，冇講陽光。'],
        ['You can hear trains all night.', '成晚都聽到火車聲。', 'n', 4, '最後一班係夜晚九點，唔係成晚。'],
        ['The washing machine comes with the house.', '買屋就有洗衣機。', 'y', 6, 'The price includes：價錢已經包括。'],
        ['The owners are selling because of the noise.', '業主因為太嘈先賣屋。', 'u', -1, '佢冇講點解賣，原因係自己估嘅。']] },
    cu: { t: '經紀嘅長電郵', head: 'Good news about the house', from: 'Nadia Cole', pic: 'home mail', tip: ['畫走枝葉，留低重點', '重點就係：冇咗佢，你就唔知要做乜嘢。感想、例子、題外話，全部可以畫走。'], b: `
Good news: the owner has agreed to sell the house to you.=好消息：業主應承將屋賣俾你。
She is a lovely lady who used to teach the piano.=佢係個好好嘅人，以前教鋼琴。
You need to pay a deposit of $20,000 by Monday.=你要喺星期一之前俾兩萬元訂金。
That is about the price of a small car, I suppose.=我估，差唔多係一架車仔嘅價錢。
If you do not, she will sell it to another buyer.=如果唔俾，佢會賣俾另一個買家。
At least three other people like it, including a dentist and his brother.=至少仲有三個人鍾意佢，包括一個牙醫同佢嘅弟弟。
Something like this happened to me last year, and it was quite a story.=舊年我都遇過咁樣嘅事，真係講起嚟好長。`,
      k: [0, 2, 4], r: { 1: '題外話', 3: '感想', 5: '例子', 6: '題外話' },
      sum: [['Pay $20,000 by Monday and the house is yours.', '星期一之前俾兩萬元，屋就係你嘅。'], ['The owner used to teach the piano.', '呢個係題外話，冇佢，信嘅意思都唔變。'], ['Three other people want to buy the house.', '呢個只係例子，冇講你要做乜嘢。']] },
    wd: [
      { n: '睇樓', w: ['property|O|物業|They own property in two cities.|佢哋喺兩個城市都有物業。', 'estate agent|S|地產經紀|The estate agent showed us five flats.|地產經紀帶我哋睇咗五個單位。', 'spacious|C|好闊落|The living room is spacious.|客廳好闊落。', 'basement|A|地牢|We keep the bikes in the basement.|我哋將單車放喺地牢。', 'square metres|C|平方米|The flat is fifty square metres.|單位有五十平方米。', 'detached|C|獨立（屋）|They dream of a detached house.|佢哋夢想有一間獨立屋。', 'staircase|A|樓梯|The staircase is narrow and dark.|樓梯又窄又暗。', 'renovate|V|裝修；翻新|We plan to renovate the kitchen.|我哋打算裝修廚房。'] },
      { n: '借錢買', w: ['down payment|O|首期|We saved ten years for the down payment.|我哋存咗十年錢俾首期。', 'lender|S|貸款機構|The lender wants to see your payslips.|貸款機構要睇你嘅糧單。', 'valuation|S|估價|The valuation was lower than the price.|估價比售價低。', 'instalment|O|分期嘅一期|You can pay in twelve instalments.|你可以分十二期俾錢。', 'guarantee|O|保證|There is no guarantee of a refund.|唔保證可以退款。', 'first-time buyer|S|首次置業嘅人|Is she a first-time buyer?|佢係首次置業嗎？', 'household income|O|家庭收入|What is your household income?|你嘅家庭收入係幾多？', 'stamp duty|O|印花稅|The buyer pays the stamp duty.|印花稅由買家俾。'] },
      { n: '檢查屋', w: ['mould|O|發霉|There is mould on the bathroom wall.|浴室嘅牆發霉咗。', 'wiring|S|電線|The wiring is forty years old.|電線用咗四十年。', 'plumbing|S|水管系統|The plumbing needs some work.|水管系統要修一修。', 'drain|S|去水口；渠|The kitchen drain is blocked.|廚房嘅去水口塞咗。', 'tile|O|瓷磚|One tile has come loose.|有一嚿瓷磚鬆咗。', 'insulation|O|隔熱層|Good insulation keeps the heat in.|好嘅隔熱層可以保暖。', 'sturdy|C|堅固|The shelves are old but sturdy.|個架好舊，但好堅固。', 'repaint|V|重新油漆|We will repaint the front door.|我哋會重新油漆大門。'] },
      { n: '簽約搬入去', w: ['solicitor|S|律師（合約）|Our solicitor checks every contract.|我哋嘅律師會檢查每份合約。', 'ownership|O|業權|You need papers to prove ownership.|你要有文件證明業權。', 'completion|S|成交|Completion will be on 30 June.|六月三十日成交。', 'settle in|V|安頓落嚟|It took us a month to settle in.|我哋用咗一個月先安頓落嚟。', 'moving van|O|搬屋車|The moving van arrived at eight.|搬屋車八點到咗。', 'spare key|O|後備鎖匙|Leave a spare key with me.|留一條後備鎖匙喺我呢度。', 'housewarming|O|入伙派對|You are invited to our housewarming.|請你嚟我哋嘅入伙派對。', 'resident|S|住客|Every resident gets a card.|每個住客都有一張卡。'] }
    ]
  });

  /* ═════ 第 50 站 投資 ═════ */
  S(50, {
    st: { n: '投資', can: '睇得明基金單張、風險警告同年報信，都認得出投資騙局。', st: [54], art: 's50',
      more: ['細字入面嘅「可能」同「唔保證」', '人哋講嘅話，有冇證據', '一封長信，剪到淨三句'] },
    tr: { n: '外嚟細字', idea: '正式文件鍾意用幾個拉丁文、法文細字，好似 per annum、vice versa。唔使驚，佢哋每次都係同一個意思，睇前後就估到。',
      ex: ['The account pays 3% *per annum*, so $100 becomes $103 after a year.', '一年之後先多咗三元：per annum 就係每年。', 'after a year'],
      l: [
        { n: '同錢有關', s: [
          ['The country is rich: its income *per capita* is $60,000 for each person.', '呢個國家好富有，人均收入六萬元。', ['每個人計', '每間公司計', '每個鐘計'], 'for each person', 'per 係每，capita 係人頭。'],
          ['You joined in July, so the fee is *pro rata*: half a year, half the price.', '你七月先加入，會費按比例計：半年就俾一半。', ['按比例計', '全數俾清', '下年先俾'], 'half a year, half the price', '用咗幾多，就俾幾多。'],
          ['He took two days off *in lieu of* pay: no money, but more rest.', '佢用兩日假期代替加班費：冇錢，但多咗休息。', ['代替', '加上', '因為'], 'no money, but more rest', '唔收錢，改放假：代替。'],
          ['The tour is *gratis*; you only pay for your lunch.', '導賞團免費，你只需要俾午飯錢。', ['免費', '好長', '用英文'], 'you only pay for your lunch', '只俾午飯錢，即係團費唔使錢。'],
          ['We flew to Rome *via* Dubai, where we changed planes.', '我哋經杜拜飛去羅馬，喺嗰度轉機。', ['經過', '離開', '代替'], 'where we changed planes', 'via 係路過嗰度。'],
          ['The shop makes $900 *per diem*, which means each day.', '嗰間舖頭每日賺九百元。', ['每日', '每人', '每年'], 'each day', 'per 係每，後面自己解釋咗。']] },
        { n: '文章常見', s: [
          ['When prices go up, sales go down, and *vice versa*.', '價錢升，銷量就跌；反過嚟都一樣。', ['反過嚟都一樣', '好快就冇事', '冇人知'], 'go up|go down', '前後掉轉都對。'],
          ['Nobody wants change; they all prefer the *status quo*.', '冇人想改變，人人都鍾意維持現狀。', ['現狀', '新計劃', '老細'], 'Nobody wants change', '唔想改變，就係保持而家咁樣。'],
          ['We have no fixed plan; we meet on an *ad hoc* basis.', '我哋冇固定時間，有需要先開會。', ['有需要先做', '每星期做', '好有禮貌'], 'no fixed plan', '冇固定，臨時先安排。'],
          ['Check that the charity is *bona fide*, not a trick to take your money.', '查清楚嗰個慈善機構係咪真嘅，唔好俾人呃錢。', ['真嘅', '好大嘅', '外國嘅'], 'not a trick', 'not 後面話係騙局，前面就係相反：真嘅。'],
          ['The bus broke down *en route* to the airport, so we took a taxi.', '巴士喺去機場途中壞咗，我哋改搭的士。', ['喺途中', '到達後', '喺車站'], 'to the airport|so we took a taxi', 'route 係路線：喺路上。'],
          ['He called her by the wrong name, and that *faux pas* made him blush.', '佢叫錯咗佢嘅名字，咁樣失禮，令佢塊面都紅咗。', ['失禮嘅事', '有趣嘅笑話', '好消息'], 'the wrong name|made him blush', '叫錯名又面紅：做咗失禮嘅事。']] }] },
    tx: [
      { k: 'fund', t: '基金單張', from: 'CLEARWATER FUNDS', head: 'World Shares Fund', risk: 5, cells: [['Yearly fee', '0.4%'], ['Started', '2011'], ['Least you can put in', '$50']], cap: '$100 put in ten years ago', pts: [100, 108, 121, 114, 133, 149, 128, 156, 171, 163, 188], b: `
S This fund|V owns|O small pieces of 900 companies|A in 23 countries.=呢個基金持有二十三個國家、九百間公司嘅一小部分。
M When the companies do well,|S your money|V grows.|M When they do badly,|S it|V *shrinks*.=公司做得好，你嘅錢就增加；做得唔好，就減少。
S We|V charge|O 0.4% a year,|M which is low for a fund like this.=我哋每年收 0.4% 費用，喺同類基金入面算低。

S There|V is|C a real risk|N that you will get back less than you put in.=你攞返嚟嘅錢，真係有可能比放入去嘅少。
M In 2020,|S the fund|V *tumbled* by a third|M in five weeks.=2020 年，基金五個星期內跌咗三分之一。
S It|V climbed back|M within a year,|- but|S nobody|V can promise|N that it will do so next time.=佢一年內升返原位，但冇人保證下次都一樣。
S Past results|V are not|C a *guide* to the future.=過去嘅成績，唔代表將來。
S This fund|V suits|O people who can leave their money alone|M for ten years.=呢個基金適合可以十年唔動嗰筆錢嘅人。`,
        w: [['shrinks', 15, ['縮細', '變大', '停低'], 'When they do badly|grows', '做得好就 grows，做得唔好就相反。'], ['tumbled', 21, ['急跌', '急升', '冇變'], 'by a third', '後面講升返嚟（climbed back），所以之前係跌。'], ['guide', 8, ['可以參考嘅嘢', '導遊', '地圖'], 'Past results|the future', 'guide 平時係導遊。呢度係「帶你睇將來」嘅嘢，佢講冇呢回事。']],
        q: [['呢張單張喺介紹乜嘢？', '一個買好多公司嘅基金', '一間新銀行', '一份保險', 0], ['2020 年發生咗乜嘢事？', '五個星期跌咗三分之一', '升咗一倍', '停止收費', 4], ['邊個適合買？', '可以等十年嘅人', '下個月要用錢嘅人', '想快啲發財嘅人', 7]] },
      { k: 'im', t: '「保證賺錢」', from: 'Coach Leon', on: 'typing', vo: 'mf', b: `
A>- Hi!|S A friend|V gave|I me|O your number.|V Do|S you|V want|N to double your money?=你好！朋友俾咗你個號碼我。想唔想將錢變成兩倍？
B>- Which friend?=邊位朋友？
A>S I|V can't say.|S He|V is|C very private.=唔方便講，佢好低調。
A>S My members|V earn|O 20% a month.|S It|V is|C *guaranteed*.=我嘅會員每月賺兩成，保證嘅。
B>S Nobody|V can guarantee|O that.|- What|V do|S you|V invest|A in?=冇人可以保證呢啲事。你投資乜嘢？
A>S A secret system.|S My *track record*|V is|C perfect:|S I|V have never lost.=一套秘密系統。我嘅紀錄好完美，從來冇輸過。
A>- But|S the group|V closes|M tonight.|V Send|O $500|M now|- to hold your place.=不過羣組今晚就截止，而家先轉五百元留位。
B>- Send me|O your licence number|- and|S I|V 'll check|O it|A with the regulator.=將你嘅牌照號碼俾我，我去監管機構查一查。
A>S You|V are *missing out*.|S Smart people|V do not ask|O questions.=你會錯過機會嘅。聰明人唔會問問題。
B>S Smart people|V ask|M first.|- Goodbye.=聰明人會先問。再見。`,
        w: [['guaranteed', 18, ['保證嘅', '好難嘅', '免費嘅'], 'Nobody can guarantee', '對方答「冇人可以保證」：呢個字就係保證。'], ['track record', 7, ['以往嘅成績', '跑道', '唱片'], 'perfect: I have never lost', '行過嘅路留低嘅紀錄：以往嘅成績。'], ['missing out', 25, ['錯過機會', '數漏咗', '走出去'], 'the group closes tonight', '佢想你急：再唔加入，就錯過咗。']],
        q: [['Leon 想你做乜嘢？', '即刻轉錢俾佢', '見一位朋友', '學英文', 6], ['邊一樣最可疑？', '保證每月賺兩成', '佢打字好快', '佢有朋友', 3], ['你點樣做最聰明？', '查佢有冇牌照', '先轉五百元', '介紹朋友加入', 7]] },
      { k: 'op', t: '我投資嘅第一年', from: 'MONEY AND ME', who: 'Aaron Pike', head: 'My First Year of Doing Nothing', pic: 'leaf money', b: `
S I|V started|M with $100 a month|- and|O one rule:|V do nothing.=我每月放一百元入去，得一條規則：乜嘢都唔做。
S It|V sounds|C easy.|S It|V was not.=聽起嚟好容易，其實唔係。
M In March,|S my fund|V dropped|M by a tenth,|- and|S I|V checked|O my phone|M forty times a day.=三月，基金跌咗一成，我一日睇四十次電話。
S A *colleague*|V sold|O everything.|S He|V looked|C so calm|N that I nearly copied him.=一個同事全部賣咗。佢睇落好冷靜，我差啲跟住做。

- Instead,|S I|V *deleted*|O the app|- and|V went|A for a walk.=我冇賣，我刪咗 App，出去散步。
M By August,|S the price|V had come back.|S My colleague|V bought|M again,|M at a higher price.=到咗八月，價錢返嚟咗。同事又買返嚟，價錢比之前高。
S I|V did not make|O much money|M this year:|O thirty-one dollars.=我今年賺得唔多：三十一元。
- But|S I|V learned|N that the hard part is not picking a fund.=但我學到，最難嘅唔係揀邊個基金。
S It|V is|C sitting *still*.=最難嘅係坐住唔動。`,
        w: [['colleague', 20, ['同事', '老師', '弟弟'], 'My colleague bought again', '前後講嘅係同一個人；前面講望住佢賣咗，係一齊返工嘅人。'], ['deleted', 24, ['刪咗', '下載', '打開'], 'went for a walk|checked my phone', '之前一日睇四十次，而家去散步：將 App 刪咗。'], ['still', 8, ['唔動', '仍然', '靜嘅地方'], 'sitting|do nothing', 'still 平時係「仍然」。坐住 still，就係唔動。']],
        q: [['作者嘅規則係乜嘢？', '放錢入去，跟住唔動佢', '每日買賣一次', '跟住同事做', 0], ['三月發生咗乜嘢事？', '基金跌咗一成', '佢冇咗工作', '電話壞咗', 2], ['作者覺得最難係乜嘢？', '忍住乜嘢都唔做', '揀邊個基金', '賺三十一元', 8]] },
      { k: 'letter', t: '寫俾股東嘅信', from: 'BRIGHT OVEN BAKERIES', sub: 'A letter to our shareholders', pic: 'graph', b: `
- Dear shareholders,=各位股東：
S This|V was|C a hard year,|- and|S I|V will not *sugar-coat*|O it.=呢年好艱難，我唔會講得好聽少少。
S Profit|V fell|M by 12%,|M mainly because|S flour|V cost|O almost a third more.=利潤跌咗 12%，主要因為麪粉貴咗接近三分之一。
S We|V also opened|O two shops|M too early,|- and|S that|V was|C my mistake.=我哋都太早開咗兩間分店，嗰個係我嘅錯。

S There|V is|C good news|M too.=都有好消息。
S Online orders|V *doubled*,|- and|S we|V paid off|O our last bank loan|M in May.=網上訂單多咗一倍，五月都還清咗最後一筆銀行貸款。
S The board|V has decided|N to pay a smaller *dividend* this year:|O four cents a share instead of six.=董事會決定今年派少少少股息：每股四仙，唔係六仙。
S We|V would rather keep|O the money|- and|V repair|O our ovens|M than borrow again.=我哋寧願留返錢整返焗爐，都唔想再借。
S I|V understand|N if you are disappointed.=如果你失望，我明白。
S I|V own|O shares|M too.|- Yours,|- Helena Marsh=我都有股票。Helena Marsh 敬上`,
        w: [['sugar-coat', 28, ['講得好聽少少', '加糖', '寫得更加長'], 'a hard year|my mistake', '苦嘅嘢包一層糖：將壞事講得好聽。'], ['doubled', 21, ['多咗一倍', '少咗一半', '取消咗'], 'good news', '呢段係好消息；double 係兩倍。'], ['dividend', 5, ['分俾股東嘅錢', '新股票', '罰款'], 'pay|four cents a share', '每一股派四仙：分俾股東嘅錢。']],
        q: [['Helena 寫信嚟做乜嘢？', '老實交代呢年', '請人嚟返工', '宣佈公司閂門', 1], ['利潤點解跌？', '麪粉貴咗好多', '冇人喺網上買', '焗爐俾偷咗', 2], ['點解股息少咗？', '想留錢整返焗爐', '要開更多舖頭', '股東太多', 7]] },
      { k: 'gov', t: '投資之前先睇', from: 'MONEY SAFETY OFFICE', head: 'Read This Before You Invest', b: `
S Any investment|V can lose|O money.|- If anyone tells you something else,|V walk|A away.=任何投資都可能蝕錢。如果有人話唔會，請離開。
M First,|V pay off|O your credit cards.|S Few investments|V earn|O more than a card costs.=第一，先還清信用卡。好少投資賺得比卡數利息多。
M Second,|V keep|O enough cash|M for three months|M in case of *emergencies*.=第二，留三個月嘅現金，以防有急事。
M Third,|V do not put|O all your eggs|A in one basket.|V *Diversify*:|V buy|O many things, not one.=第三，唔好將雞蛋放喺同一個籃子：買好多種，唔好只買一種。

V Be|C careful|- when|S an offer|V is|C urgent, secret or guaranteed.=如果一個機會好急、好秘密、又講保證，就要小心。
S Real companies|V let|O you|V take|O your time.=正當嘅公司會俾你慢慢考慮。
V Check|O every name|A on our public *register*|M before you send money.=轉錢之前，喺我哋嘅公開名冊查清楚每個名稱。
- If it is not on the list,|S it|V is not|C legal.=名冊上冇嘅，就唔合法。
S The fact|N that a friend recommended it|V does not make|O it|C safe.=朋友介紹，唔等於安全。`,
        w: [['emergencies', 24, ['急事', '假期', '投資'], 'in case of|keep enough cash', '留返現金以防……：突然要用錢嘅事。'], ['Diversify', 5, ['分散嚟買', '全部賣咗', '快啲決定'], 'buy many things, not one', '冒號後面就係解釋。'], ['register', 20, ['名冊', '收銀機', '護照'], 'the list', '下一句換咗名稱：it is not on the list。']],
        q: [['呢張告示想你點樣？', '投資之前先保護自己', '快啲開始投資', '借錢投資', 0], ['第一步要做乜嘢？', '還清信用卡', '買雞蛋', '搵朋友介紹', 1], ['點樣知一間公司合唔合法？', '查公開名冊', '睇佢急唔急', '問問朋友', 6]] }
    ],
    pl: { t: '投資細字', from: 'TERMS AND RISKS', tip: ['細字先係重點', '大字講賺錢，細字講風險。將難字逐個換走，睇清楚佢「保證」咗乜嘢，「冇保證」乜嘢。'], s: [
      ['The value of your {investment|money} may {fluctuate|go up and down}.', '你嘅投資價值可能會波動。', '你嘅錢會點樣？', ['可能升，可能跌', '一定會升', '永遠唔變'], 'fluctuate 好似海浪：上上落落。'],
      ['We {accept no liability for|will not pay for} losses {incurred|you have} through late orders.', '因遲咗下單造成嘅損失，我哋概唔負責。', '遲咗下單，蝕咗錢，邊個負責？', ['自己', '公司', '政府'], 'liability 係法律責任；accept no 就係唔接受。'],
      ['Money may be {withdrawn|taken out} {upon|after} 30 days\' {written notice|warning in writing}.', '提款要喺三十日前以書面通知。', '想攞返錢，要點樣？', ['三十日前寫信通知', '即刻可以攞', '等三十年'], 'withdraw 係提款，notice 係預先通知。'],
      ['Fees are {deducted|taken} {irrespective of|no matter} how the fund {performs|does}.', '無論基金表現如何，都會收取費用。', '基金跌咗，仲要俾費用嗎？', ['要，升跌都要俾', '唔使', '只俾一半'], 'irrespective of 就係「無論點樣都一樣」。'],
      ['{Past performance|The past} is not {indicative of|a sign of} future {returns|results}.', '過往表現並唔代表將來。', '舊年賺咗錢，今年呢？', ['唔可以保證', '一定再賺', '一定會蝕'], '每份投資單張都有呢句。'],
      ['This offer is {void|not allowed} where {prohibited by law|the law says no}.', '喺法律禁止嘅地方，本優惠無效。', '喺某啲地方，呢個優惠會點樣？', ['唔可以用', '更加平', '自動加倍'], 'void 係吉嘅、冇效力。']] },
    cl: { t: '基金半年報告', head: 'The First Six Months', from: 'CLEARWATER FUNDS', pic: 'graph money', tip: ['小心自己補上去', '投資報告唔會呃你，但佢冇講嘅，你好容易自己補上去。只相信文字上有嘅。'], b: `
The fund grew by 3% between January and June.=基金喺一月至六月升咗 3%。
Most of the growth came from companies that make medicine.=大部分升幅嚟自製藥公司。
Energy companies lost money, so we sold half of them in April.=能源公司蝕咗錢，所以我哋四月賣出咗一半。
The yearly fee has not changed.=每年嘅費用冇變。

We now own shares in 940 companies, 40 more than last year.=我哋而家持有九百四十間公司嘅股票，比舊年多四十間。
Some experts expect a difficult autumn.=有啲專家預計秋天會好艱難。
We do not plan to change our approach.=我哋唔打算改變做法。`,
      s: [
        ['The fund is worth more than it was in January.', '基金比一月時更加值錢。', 'y', 0, 'grew by 3%：升咗 3%。'],
        ['The fund sold all its energy companies.', '基金賣咗所有能源公司。', 'n', 2, '只賣咗一半：half of them。'],
        ['The fund will grow in the autumn.', '基金秋天會升。', 'u', -1, '淨係講有啲專家覺得秋天好難，冇講基金會點樣。'],
        ['The fee is the same as before.', '費用同以前一樣。', 'y', 3, 'has not changed：冇變。'],
        ['Last year the fund owned 900 companies.', '舊年基金持有九百間公司。', 'y', 4, '九百四十，比舊年多四十：舊年係九百。'],
        ['The managers are going to try something new.', '經理打算試新方法。', 'n', 6, '佢哋話唔打算改變做法。']] },
    cu: { t: '老細嘅長信', head: 'From the desk of the chairman', from: 'NORTH STAR FERRIES', pic: 'boat letter', tip: ['先搵「做咗乜嘢決定」', '公司嘅信通常先講天氣同心情。搵出三樣：發生乜嘢事、點解、決定點樣做。'], b: `
It has been a year of high waves and long nights, as sailors like to say.=正如水手常講，呢個係風高浪急嘅一年。
We carried 8% fewer passengers than last year.=我哋嘅搭客比舊年少咗 8%。
On a sunny day, I still love to stand at the pier and count the birds.=天氣好嗰陣，我仍然鍾意企喺碼頭數海雀。
The main reason is the new bridge, which opened in May.=主要原因係新嘅大橋，五月通車。
A bridge, of course, is a fine thing to look at.=大橋梗係好好睇。
We will therefore close two routes and start night tours.=所以我哋會取消兩條航線，開辦夜遊。
My grandfather, for example, never crossed a bridge in his life.=就好似我祖父，一世冇行過大橋。`,
      k: [1, 3, 5], r: { 0: '開場白', 2: '感想', 4: '題外話', 6: '例子' },
      sum: [['A new bridge took our passengers, so we are changing our routes.', '新大橋搶走咗搭客，所以公司要改航線。'], ['The chairman loves birds and bridges.', '呢個係佢嘅感想，唔係公司嘅消息。'], ['The company is doing better than last year.', '相反：搭客比舊年少咗 8%。']] },
    wd: [
      { n: '買啲乜嘢', w: ['stock market|S|股票市場|The stock market opens at nine.|股票市場九點開市。', 'bond|O|債券|A bond pays you a little every year.|債券每年俾你少少利息。', 'asset|S|資產|The house is our biggest asset.|屋係我哋最大嘅資產。', 'portfolio|S|投資組合|Her portfolio has three funds.|佢嘅投資組合有三個基金。', 'savings account|A|儲蓄戶口|I keep it in a savings account.|我將錢放喺儲蓄戶口。', 'currency|O|貨幣|You can pay in any currency.|你可以用任何貨幣俾錢。', 'property tax|S|物業稅|The property tax is due in April.|物業稅四月要俾。', 'nest egg|O|積蓄；老本|They have built up a small nest egg.|佢哋存咗少少老本。'] },
      { n: '升跌同賺蝕', w: ['volatile|C|大上大落|Oil prices are very volatile.|油價大上大落。', 'skyrocket|V|急升|Shares may skyrocket after good news.|好消息之後，股價可能急升。', 'rebound|V|反彈|The market rebounded in June.|市場六月反彈。', 'break even|V|唔賺唔蝕|We only hope to break even.|我哋只希望唔賺唔蝕。', 'revenue|S|收入（公司）|Revenue grew by 5% this year.|今年收入多咗 5%。', 'downturn|O|經濟轉差|Many shops closed in the downturn.|經濟轉差時，好多舖頭閂門。', 'worthless|C|一文唔值|The old coins are worthless.|嗰啲舊硬幣一文唔值。', 'cash in|V|兌現|I want to cash in my shares.|我想將股票兌現。'] },
      { n: '小心風險', w: ['gamble|O|賭博；冒險|Buying it was a gamble.|買佢係一場賭博。', 'regulator|S|監管機構|Report it to the regulator.|向監管機構舉報。', 'fine print|O|細字條款|Always read the fine print.|一定要睇細字條款。', 'too good to be true|C|好得唔好似真嘅|The deal was too good to be true.|呢個優惠好得唔好似真嘅。', 'trap|S|陷阱|The free lunch was a trap.|嗰頓免費午餐係個陷阱。', 'fraud|O|詐騙|He was arrested for fraud.|佢因為詐騙被捕。', 'cautious|C|謹慎|Be cautious with your savings.|用積蓄要謹慎。', 'licence|O|牌照|Ask to see his licence.|要求睇佢嘅牌照。'] },
      { n: '公司年報', w: ['chairman|S|主席|The chairman spoke for an hour.|主席講咗一個鐘。', 'annual|D|每年嘅|Read the annual report.|睇吓年度報告。', 'board|S|董事會|The board said no.|董事會講唔。', 'expand|V|擴展|We plan to expand into Asia.|我哋打算擴展到亞洲。', 'cut costs|V|減省成本|The company must cut costs.|公司一定要減省成本。', 'stake|O|股份；份兒|She owns a 10% stake in the firm.|佢持有公司一成股份。', 'firm|S|公司；商行|The firm has sixty staff.|公司有六十個員工。', 'shareholder|S|股東|Every shareholder has one vote.|每個股東有一票。'] }
    ]
  });

  /* ═════ 第 51 站 住院 ═════ */
  S(51, {
    st: { n: '住院', can: '睇得明入院通知、手術同意書同出院指示，知乜嘢可以做、乜嘢唔可以做。', st: [55], art: 's51',
      more: ['醫院嘅長句，換成簡單嘅指示', '邊啲係醫生講過，邊啲係自己擔心出嚟嘅', '由長短訊剪出照顧重點'] },
    tr: { n: '身體字', idea: '醫院嘅長字係用身體零件拼成嘅：cardi 係心，derm 係皮膚，neuro 係神經；字尾 itis 係發炎，tomy 係切開。認得零件，長字就唔得人驚。',
      ex: ['A *cardiologist* listened to his heart.', 'cardi 係心，ologist 係專家：心臟科醫生。', 'his heart'],
      l: [
        { n: '睇邊一科', s: [
          ['The rash did not go away, so she saw a *dermatologist* about her skin.', '紅疹一直唔退，所以佢睇咗皮膚科醫生。', ['皮膚科醫生', '牙醫', '眼科醫生'], 'rash|her skin', 'derm（皮膚）＋ ologist（專家）＝皮膚科醫生。'],
          ['He broke his leg, so they took him to the *orthopaedic* ward.', '佢斷咗腳，所以俾送去骨科病房。', ['骨科嘅', '兒科嘅', '眼科嘅'], 'broke his leg', 'ortho 係「整直」：將骨頭整直嘅嗰一科。'],
          ['Her hands shake, so she needs a *neurological* test of her brain and nerves.', '佢嘅手會發抖，所以要做腦同神經嘅檢查。', ['神經嘅', '皮膚嘅', '牙嘅'], 'brain and nerves', 'neuro 係神經。'],
          ['Grandpa puts his *dentures* in a glass of water at night.', '爺爺夜晚將假牙放入一杯水入面。', ['假牙', '眼鏡', '手錶'], 'in a glass of water at night', 'dent 係牙：夜晚脫落嚟浸水嘅牙。'],
          ['The *optician* tested my eyes and sold me new glasses.', '驗眼師替我驗眼，仲賣咗新眼鏡俾我。', ['驗眼配鏡嘅人', '藥劑師', '理髮師'], 'tested my eyes', 'opti 係眼、睇。'],
          ['The *pulmonary* clinic helps people who have trouble breathing.', '胸肺科診所幫呼吸有困難嘅人。', ['肺嘅', '胃嘅', '耳仔嘅'], 'trouble breathing', 'pulmo 係肺：呼吸就靠佢。']] },
        { n: '出咗乜嘢事', s: [
          ['His throat was red and swollen: it was *tonsillitis*.', '佢喉嚨又紅又腫，係扁桃腺發炎。', ['扁桃腺發炎', '骨折', '食物過敏'], 'throat was red and swollen', 'itis 係發炎，喉嚨嗰度嘅。'],
          ['The new soap gave me *dermatitis*, and my hands were red for days.', '新肥皂令我皮膚發炎，雙手紅咗好幾日。', ['皮膚發炎', '頭痛', '感冒'], 'soap|my hands were red', 'derm（皮膚）＋ itis（發炎）＝皮膚發炎。'],
          ['He takes a pill for *hypertension* because his blood pressure is too high.', '佢食藥控制高血壓。', ['高血壓', '糖尿病', '失眠'], 'blood pressure is too high', 'hyper（太高）＋ tension（壓力）＝血壓太高。'],
          ['The climber was lost in the snow and nearly died of *hypothermia*.', '登山嘅人喺雪地迷路，差啲因為體溫過低而死。', ['體溫過低', '中暑', '缺水'], 'lost in the snow', 'hypo（太低）＋ therm（溫度）＝體溫太低。'],
          ['After the *appendectomy*, there was a small cut on the right side of her tummy.', '切除盲腸後，佢右邊肚有一道細傷口。', ['切除盲腸嘅手術', '洗牙', '驗血'], 'a small cut|tummy', 'ectomy 係切走。'],
          ['*Post-operative* pain is normal and usually goes in three days.', '手術後會痛係正常嘅，通常三日就好。', ['手術後嘅', '手術前嘅', '唔會有嘅'], 'usually goes in three days', 'post（之後）＋ operative（手術嘅）＝手術之後嘅。']] }] },
    tx: [
      { k: 'letter', t: '入院通知', from: 'ST BRIGID\'S HOSPITAL', sub: 'Your operation: Monday 9 June', pic: 'plus bed', b: `
- Dear Ms Farrow,=Farrow 女士：
S Your knee operation|V is planned|M for Monday 9 June.=你嘅膝頭手術定喺六月九日星期一。
V Come|A to Ward 7|A on the third floor|M at 7 a.m.=朝早七時到三樓 7 號病房。

V Do not eat|M after midnight.=半夜十二點之後唔好食嘢。
S You|V may *sip*|O water|M until 5 a.m.,|- but|O nothing else.=清早五點之前可以飲少少水，其他都唔可以。
V Take|O your usual medicine|M unless we have told you not to.=平時嘅藥照食，除非我哋叫你唔好食。
V Leave|O rings, watches and nail polish|A at home.=戒指、手錶留喺屋企，都唔好搽指甲油。

S We|V will keep|O you|A in|M *overnight*,|- so|V pack|O a small bag.=我哋會留你住一晚，所以帶一個細袋。
S You|V will not be allowed|N to drive for two weeks,|- so|V arrange|N for someone to take you home.=你兩星期唔可以揸車，所以要安排人接你返屋企。
M If you have a cold or a *fever*,|V ring|O us|M before you come.=如果你感冒或者發燒，嚟之前先打電話俾我哋。`,
        w: [['sip', 24, ['細口飲', '大口飲', '倒掉'], 'nothing else', '手術前只可以飲少少：細口飲。'], ['overnight', 2, ['過夜', '成日', '上夜班'], 'pack a small bag', 'over 係經過，night 係夜晚；要帶細袋，即係住一晚。'], ['fever', 14, ['發燒', '指甲油', '假期'], 'a cold or a', '同感冒 cold 排喺一齊，係同一類：唔舒服。']],
        q: [['呢封信通知乜嘢？', '做手術嘅安排', '病房搬遷', '驗血結果', 1], ['手術前幾點之後唔可以食嘢？', '半夜十二點', '朝早七點', '朝早五點', 3], ['點解要搵人接？', '兩星期唔可以揸車', '醫院冇車站', '袋太重', 8]] },
      { k: 'ward', t: '手術同意書', from: 'ST BRIGID\'S HOSPITAL', head: 'Consent to an Operation', cells: ['Ida Farrow', 'Ward 7', '9 June'], heads: ['What we will do', 'What could go wrong', 'Your choice'], b: `
S The surgeon|V will make|O two small cuts|- and|V repair|O the inside of your left knee.=外科醫生會開兩個細傷口，補返你左膝頭嘅入面。
S It|V *takes about*|O forty minutes.=手術大約四十分鐘。
S We|V will give|I you|O an *anaesthetic*,|M so that you will sleep|- and|V feel|O nothing.=我哋會替你麻醉，俾你瞓着，乜嘢都感覺唔到。

S Most people|V have|O no problems.=大部分人都冇問題。
S About one in a hundred|V gets|O an infection.=大約一百個人入面有一個會感染。
M Very rarely,|S a blood clot|V can form|A in the leg.=極少數情況，腳入面會有血塊。

S You|V may change|O your mind|M at any time,|M even on the day.=你隨時可以改變主意，就算係當日。
S Saying no|V will not affect|O your *care*.=講「唔好」，唔會影響我哋點樣照顧你。
V Sign|A below|M only when|S all your questions|V have been answered.=所有問題都有咗答案，先喺下面簽名。`,
        w: [['takes about', 8, ['大約需要', '攞走', '傾'], 'forty minutes', 'take 平時係攞。後面係時間，就係「需要幾耐」。'], ['anaesthetic', 24, ['麻醉藥', '早餐', '繃帶'], 'you will sleep and feel nothing', '後面話會瞓着、冇感覺：麻醉。'], ['care', 8, ['照顧', '小心', '擔心'], 'will not affect', 'care 平時係在乎。喺醫院講 your care，就係你得到嘅照顧。']],
        q: [['呢張紙要你做乜嘢？', '明白後先簽名同意', '俾錢', '寫低你嘅意見', 8], ['感染嘅機會有幾大？', '大約一百人入面有一個', '一半', '完全唔會', 4], ['當日改變主意，可以嗎？', '可以', '唔可以', '要俾罰款', 6]] },
      { k: 'talk', t: '手術之後', av: 'staff', pic: 'bed bell', vo: 'fg', b: `
A>- Hello, Ida.|S You|V 're|C awake.|- How|V do|S you|V feel?=Ida，你醒咗。覺得點樣？
B>C *Groggy*.|- And|S my mouth|V is|C so dry.=迷迷糊糊嘅，口都好乾。
A>S That|V 's|N the medicine wearing off.|S It|V 'll *pass*|M in an hour.=嗰個係藥力喺退，一個鐘後就會好。
B>V Can|S I|V get|C up|N to use the bathroom?=我可以起嚟上洗手間嗎？
A>- Not yet.|V Don't put|O any weight|A on that leg.=仲唔可以，嗰條腳唔好用力。
A>V Press|O this buzzer|- and|S I|V 'll help|O you|N walk there.=撳呢個鈴，我會扶你去。
B>V Will|S it|V hurt|M tonight?=今晚會痛嗎？
A>S It|V might.|S I|V can give|I you|O something|M every four hours.=可能會。我每四個鐘可以俾你一次藥。
A>V Tell|I me|M before it gets bad.|V Don't *grit your teeth*|- and|V wait.=開始痛就話俾我知，唔好咬住牙忍。`,
        w: [['Groggy', 22, ['迷迷糊糊', '好精神', '好餓'], 'awake|the medicine', '啱啱瞓醒，藥力仲未退：昏昏嘅。'], ['pass', 8, ['過去', '合格', '遞俾人哋'], 'in an hour|wearing off', 'pass 平時係合格、經過。唔舒服會 pass，就係會過去。'], ['grit your teeth', 7, ['咬住牙忍', '刷牙', '笑出嚟'], 'Tell me before it gets bad', 'Don\'t 後面同前面相反：前面叫你講出嚟，所以係忍住唔講。']],
        q: [['護士叫 Ida 唔好做乜嘢？', '自己落牀行路', '飲水', '瞓覺', 4], ['想去洗手間要點樣？', '撳鈴搵護士', '自己慢慢行', '等聽日', 5], ['夜晚開始痛，要點樣？', '早啲話俾護士', '忍到朝早', '自己食兩倍嘅藥', 8]] },
      { k: 'ward', t: '出院指示', from: 'ST BRIGID\'S HOSPITAL', head: 'Going Home', cells: ['Ida Farrow', 'Ward 7', '10 June'], heads: ['Your knee', 'Moving about', 'Call us at once'], b: `
V Keep|O the *dressing*|C clean and dry|M for five days.=傷口嘅敷料五日內要保持乾淨同乾爽。
V Do not have|O a bath.|S A quick shower|V is|C fine|M if you cover the knee.=唔好浸浴。包好膝頭，快快沖身就可以。
S A little *swelling*|V is|C normal.|V Put|O ice|A on it|M for ten minutes at a time.=有啲腫係正常嘅，每次敷冰十分鐘。

V Use|O the crutches|M for a week.=用拐杖一星期。
V Walk|M a little|M every hour|M to stop your leg from getting stiff.=每個鐘走幾步，唔好俾腳變僵硬。
V Do not kneel|- or|V *squat*|M until we see you again.=覆診之前，唔好跪，都唔好踎。

V Call|M if the pain gets worse|M instead of better.=如果越嚟越痛，而唔係慢慢好轉，要打電話嚟。
V Call|M if the skin turns hot and red,|- or if|S you|V have|O a fever.=如果皮膚變熱變紅，或者發燒，要打電話嚟。
V Call|O an ambulance|M if you cannot breathe easily.=如果呼吸困難，要叫救護車。`,
        w: [['dressing', 8, ['傷口嘅敷料', '沙律醬', '裙'], 'Keep the dressing clean and dry|knee', 'dressing 平時係沙律醬。喺傷口上面嘅，係包紮嘅敷料。'], ['swelling', 22, ['腫', '流血', '好凍'], 'Put ice on it', '要敷冰，係腫起嚟。'], ['squat', 13, ['踎低', '唱歌', '瞓覺'], 'kneel or', '同 kneel（跪）排喺一齊：都係屈膝頭嘅動作。']],
        q: [['頭五日要點樣？', '傷口保持乾爽', '每日浸浴', '成日唔可以動', 0], ['點解每個鐘要走幾步？', '唔俾腳變僵硬', '快啲減肥', '試吓拐杖', 4], ['邊一樣要即刻打電話？', '皮膚變熱變紅', '有少少腫', '覺得悶', 7]] },
      { k: 'op', t: '隔籬牀嘅人', from: 'WEEKEND PAGES', who: 'Ida Farrow', head: 'The Man in the Next Bed', pic: 'bed window', b: `
S I|V spent|O one night in hospital,|- and|S it|V changed|O the way I listen.=我住咗一晚醫院，從此改變咗我聽人哋講嘢嘅方式。
S The man in the next bed|V was|C eighty-one|- and|V had|O no visitors.=隔籬牀嘅伯伯八十一歲，冇人嚟睇佢。
S The nurses|V made|O him|N drink water every hour,|- and|S he|V *grumbled*|M each time.=護士每個鐘都要佢飲水，佢每次都發牢騷。

M At midnight|S he|V whispered,|O "Are you awake?"|- and|V began|N to talk.=半夜佢細細聲問：「你醒住嗎？」跟住開始講嘢。
S He|V had driven|O a night bus|M for forty years.=佢開咗四十年通宵巴士。
S He|V knew|O every *insomniac* in the city|M by name.=城入面每個瞓唔着嘅人，佢都叫得出名字。
S I|V wanted|N to sleep,|- but|S something|V stopped|O me|N from saying so.=我好想瞓，但有啲乜嘢令我冇講出口。

M In the morning|S his bed|V was|C empty|- and|S my heart|V *sank*.=朝早佢嘅牀空咗，我嘅心往下沉。
- Then|S he|V came|A back|M from his walk,|M eating my toast.=跟住佢散完步返嚟，正喺度食我嘅多士。
S Listening|V costs|O nothing,|- and|S it|V lets|O a person|N feel less alone.=聽人講嘢唔使錢，卻可以俾一個人冇咁孤單。`,
        w: [['grumbled', 22, ['發牢騷', '大笑', '瞓着咗'], 'made him drink', '俾人逼住飲水，每次都……：吟吟沉沉咁埋怨。'], ['insomniac', 2, ['瞓唔着嘅人', '司機', '醫生'], 'night bus|Are you awake?', 'in 係唔，somn 係瞓：半夜仲搭巴士嘅人。'], ['sank', 29, ['往下沉', '跳得好快', '開心起嚟'], 'empty', '牀空咗，佢以為伯伯死咗：心往下沉。']],
        q: [['作者學到乜嘢？', '聽人講嘢好有價值', '醫院嘅多士好難食', '夜晚唔好講嘢', 9], ['伯伯以前做乜嘢？', '開通宵巴士', '做護士', '做廚師', 4], ['朝早伯伯去咗邊度？', '去咗散步', '出咗院', '死咗', 8]] }
    ],
    pl: { t: '醫院告示', from: 'PATIENT INFORMATION', tip: ['醫院字，換簡單字', '醫生寫 commence，其實係 start；寫 administer，其實係 give。換完再睇一次，就知要做乜嘢。'], s: [
      ['Patients must {refrain from|not start} {consuming|eating} food {prior to|before} the test.', '病人喺檢查前唔可以入食。', '檢查之前要點樣？', ['唔好食嘢', '多食少少', '只食水果'], 'refrain from 係忍住唔做。'],
      ['The first {dose|amount of medicine} will be {administered|given} by a nurse.', '第一劑藥由護士施用。', '第一次嘅藥，邊個俾你？', ['護士', '自己', '藥房'], 'dose 係一次嘅份量。'],
      ['{Discontinue use|Stop taking it} and {seek medical attention|see a doctor} if a rash appears.', '如出現紅疹，請停藥並求醫。', '起咗紅疹，要點樣？', ['停藥，去睇醫生', '再食多一次', '搽潤手霜'], 'seek 係搵：去搵醫生。'],
      ['{Elevate|Lift up} the leg {whenever feasible|as often as you can} to {alleviate|reduce} swelling.', '盡可能抬高腳部，以減輕腫脹。', '想消腫，要點樣？', ['抬高腳', '多跑步', '包熱毛巾'], 'elevate 同 elevator（𨋢）係一家。'],
      ['{Visitors are restricted to|You can have only} two {persons|people} per bed {at any one time|at once}.', '每張牀每次只限兩名訪客。', '三個人一齊嚟，可以嗎？', ['唔可以，每次兩個', '可以', '得星期日可以'], 'restrict 係限制。'],
      ['You may {resume|go back to} normal activities {in the absence of|if there is no} pain.', '如無痛楚，可恢復正常活動。', '幾時可以照常活動？', ['唔痛就可以', '一年之後', '即刻，痛都可以'], 'resume 係重新開始，absence 係冇。']] },
    cl: { t: '醫生嘅信', head: 'After your check-up', from: 'DR LENA ORTIZ', pic: 'heart letter', tip: ['擔心，唔等於寫咗', '睇醫生嘅信，好容易自己嚇自己。先睇清楚：佢講咗乜嘢，冇講乜嘢。'], b: `
Your heart sounds healthy, and your blood pressure is normal.=你嘅心跳正常，血壓都正常。
Your cholesterol is a little higher than last year.=膽固醇比舊年高少少。
It is not dangerous, but I advise you to eat less fried food.=唔算危險，不過我建議你少食煎炸食物。
You told me that you have trouble sleeping.=你講過瞓得唔好。

This is common, and pills are not the first thing I would try.=呢樣好普遍，我唔會先開藥。
Please keep a sleep diary for two weeks and bring it with you.=請寫兩星期瞓眠日記，下次帶嚟。
I would like to see you again in March.=我想三月再見你。`,
      s: [
        ['Your blood pressure is fine.', '你嘅血壓冇問題。', 'y', 0, 'normal 就係正常。'],
        ['Your cholesterol has gone down.', '膽固醇下降咗。', 'n', 1, 'higher than last year：係高咗少少。'],
        ['You must stop eating meat.', '你唔可以再食肉。', 'u', -1, '淨係講少食煎炸，冇提過肉。'],
        ['The doctor gave you sleeping pills.', '醫生開咗安眠藥俾你。', 'n', 4, '佢話唔會先用藥。'],
        ['You should write down how you sleep.', '你要記低瞓得點樣。', 'y', 5, 'sleep diary 就係瞓眠日記。'],
        ['Something is wrong with your heart.', '你嘅心臟有問題。', 'n', 0, '第一句就話心臟健康。']] },
    cu: { t: '姐姐嘅長短訊', head: 'About Dad', from: 'Rosa', pic: 'phone heart', tip: ['擔心嘅話，唔係資料', '屋企人嘅短訊成日夾住心情。搵出三樣：佢而家點樣、幾時返屋企、你要做乜嘢。'], b: `
I have hardly slept, and the hospital coffee is terrible.=我差唔多冇瞓過，醫院嘅咖啡又好難飲。
Dad's operation went well, and he is awake.=爸爸嘅手術好順利，佢已經醒喇。
You know how he hates hospitals; remember the time with his finger?=你知佢多憎醫院，記得佢手指嗰次嗎？
He can come home on Friday if there is no fever.=如果冇發燒，佢星期五可以返屋企。
The nurse with the red hair is from the same town as Mum, by the way.=啱喇，紅頭髮嘅護士同媽媽係同鄉。
Can you put his bed downstairs before then?=你可以喺嗰之前將佢嘅牀搬去樓下嗎？
He is already complaining, which I suppose is a good sign.=佢已經開始抱怨，我想呢個係好兆頭。`,
      k: [1, 3, 5], r: { 0: '心情', 2: '往事', 4: '題外話', 6: '感想' },
      sum: [['Dad is fine and may come home on Friday, so please move his bed downstairs.', '爸爸冇事，星期五可能返屋企，請先將牀搬去樓下。'], ['Rosa is tired and wants better coffee.', '呢個係佢嘅心情，唔係最重要嘅消息。'], ['Dad hates hospitals and is complaining.', '佢一向咁樣，冇講你要做乜嘢。']] },
    wd: [
      { n: '入院嗰日', w: ['surgeon|S|外科醫生|The surgeon explained every step.|外科醫生解釋每一步。', 'admission|S|入院|Admission is at seven in the morning.|朝早七點入院。', 'visiting hours|S|探病時間|Visiting hours end at eight.|探病時間八點完咗。', 'wristband|O|手帶|A nurse checked my wristband.|護士睇咗我嘅手帶。', 'next of kin|O|最親嘅屋企人|Who is your next of kin?|你最親嘅屋企人係邊個？', 'gown|O|病人袍|Please put on this gown.|請着上呢件病人袍。', 'medical history|O|病歷|She asked about my medical history.|佢問咗我嘅病歷。', 'empty stomach|A|空肚|Come in on an empty stomach.|請空肚嚟。'] },
      { n: '做手術', w: ['anaesthetist|S|麻醉師|The anaesthetist told me to count to ten.|麻醉師叫我數到十。', 'theatre|A|手術室；劇場|They took her into theatre at nine.|九點佢哋送佢入手術室。', 'stitches|O|縫嘅針|He needed six stitches.|佢要縫六針。', 'unconscious|C|昏迷；唔省人事|He was unconscious for an hour.|佢昏迷咗一個鐘。', 'bleed|V|流血|The cut may bleed a little.|傷口可能會流少少血。', 'scar|O|疤痕|You will have a small scar.|你會有一道細疤痕。', 'procedure|S|手術；程序|The procedure is quick and safe.|程序好快，都好安全。', 'organ|S|器官|The liver is a large organ.|肝係一個好大嘅器官。'] },
      { n: '病房入面', w: ['pulse|O|脈搏|She took my pulse.|佢替我量脈搏。', 'dizzy|C|頭暈|I felt dizzy when I stood up.|我企起身時覺得頭暈。', 'drip|A|點滴|He is on a drip.|佢正喺度吊點滴。', 'bedpan|O|便盆|Ask the nurse for a bedpan.|向護士要便盆。', 'painkiller|O|止痛藥|This painkiller works in ten minutes.|呢種止痛藥十分鐘見效。', 'pregnant|C|有咗BB|The woman by the window is pregnant.|窗邊嗰位女士有咗BB。', 'wheelchair|A|輪椅|They took him down in a wheelchair.|佢哋用輪椅送佢落樓。', 'blood test|O|驗血|You need another blood test.|你要再驗一次血。'] },
      { n: '慢慢康復', w: ['heal|V|癒合|The cut will heal in a week.|傷口一星期就癒合。', 'crutches|A|拐杖|He walked on crutches for a month.|佢用拐杖行咗一個月。', 'physiotherapy|O|物理治療|She has physiotherapy twice a week.|佢每星期做兩次物理治療。', 'therapy|S|治療；輔導|Therapy helped him talk about it.|輔導幫佢講出心事。', 'anxiety|O|焦慮|Many patients feel anxiety at night.|好多病人夜晚會焦慮。', 'depression|O|抑鬱症|She got help for her depression.|佢為抑鬱症搵咗人幫手。', 'side effect|S|副作用|One side effect is a dry mouth.|其中一個副作用係口乾。', 'get well soon|-|祝早日康復|Get well soon, from all of us!|我哋全體祝你早日康復！'] }
    ]
  });

  /* ═════ 第 52 站 法律 ═════ */
  S(52, {
    st: { n: '法律', can: '睇得明陪審員通知、工作合約同判決摘要，知自己應承咗乜嘢。', st: [56], art: 's52',
      more: ['合約入面冇 if 嘅「如果」', '證人真係講過乜嘢', '將律師嘅電郵剪到三句'] },
    tr: { n: 'here 同 there', idea: '合約鍾意將細字黏喺 here 同 there 後面：here 係「呢份文件」，there 係「頭先講嘅嗰件事」。hereby 就係「憑呢份文件」。',
      ex: ['I *hereby* agree to pay the rent on time.', 'here 係呢份文件，by 係憑住：簽咗呢份，就應承咗。', 'agree to pay'],
      l: [
        { n: 'here、there 開頭', s: [
          ['The rules *herein* apply to every guest who reads this page.', '本文件內嘅規則適用喺每個客人。', ['喺呢份文件入面', '喺嗰邊', '以前'], 'this page', 'here（呢份）＋ in（入面）＝喺呢份文件入面。'],
          ['Harriet Moss, *hereafter* called "the Artist", will paint the wall.', 'Harriet Moss（以下稱「畫家」）會畫呢面牆。', ['以下', '以前', '因為'], 'called "the Artist"', 'here（呢度）＋ after（之後）＝由呢度開始都咁樣叫。'],
          ['He left the firm in 2009 and lived quietly *thereafter*.', '佢 2009 年離開公司，之後過住平靜嘅生活。', ['從此以後', '喺嗰之前', '喺公司入面'], 'left the firm in 2009', 'there（嗰件事）＋ after（之後）＝嗰件事之後。'],
          ['She broke the window, *thereby* setting off the alarm.', '佢打破咗窗，所以觸動咗警鐘。', ['所以', '不過', '喺上面'], 'broke the window|setting off the alarm', 'there（嗰件事）＋ by（憑住）＝因為前面嗰件事。'],
          ['You are buying the house and everything *therein*, even the old sofa.', '你買下屋同入面所有嘢，連舊沙發都係。', ['喺佢入面', '喺佢出面', '喺佢隔籬'], 'even the old sofa', 'there（嗰間屋）＋ in（入面）＝喺嗰入面。'],
          ['The *undersigned* agree to the plan; please write your names below.', '下面簽名嘅人同意計劃，請喺下面寫上名字。', ['喺下面簽名嘅人', '唔同意嘅人', '冇嚟嘅人'], 'write your names below', 'under（下面）＋ signed（簽咗名）＝喺下面簽名嘅人。']] },
        { n: '合約常見', s: [
          ['The *aforementioned* car, the blue one in part 1, now belongs to Ms Reid.', '上述嘅車（第一部分嗰架藍色車）而家屬於 Reid 女士。', ['上面提過嘅', '仲未講嘅', '好貴嘅'], 'the blue one in part 1', 'afore（之前）＋ mention（提到）＝前面提過嘅。'],
          ['Stop work *forthwith*: nobody may stay in the building.', '即刻停工，任何人唔可以留喺大廈入面。', ['即刻', '慢慢', '明年'], 'nobody may stay', '所有人都要走，好急。'],
          ['We have a system *whereby* members share the cost.', '我哋有一個制度，會員憑呢個方法分擔費用。', ['憑呢個方法', '喺嗰個地方', '喺嗰一天'], 'a system', 'whereby 係「靠佢」。'],
          ['*Notwithstanding* the rain, the work was finished on time.', '就算落雨，工程仍然準時完成。', ['就算', '因為', '除咗'], 'finished on time', '落雨都準時完成：就算。'],
          ['The contract was signed by a child, so it is *null and void*.', '合約係細路簽嘅，所以無效。', ['無效', '好好', '好長'], 'signed by a child', '細路簽嘅唔算數。'],
          ['Each worker is paid $30, $40 and $50 a day *respectively* in years one, two and three.', '工人第一、二、三年嘅日薪分別係 30、40、50 元。', ['分別', '一共', '平均'], 'years one, two and three', '三個數目，順次序配三年。']] }] },
    tx: [
      { k: 'court', t: '證人嘅話', from: 'HARBOUR COURT', head: 'Witness Statement: Joan Pell', cells: ['Case 214', '3 May'], b: `
S My name|V is|C Joan Pell,|- and|S I|V own|O the flower shop on Pine Street.=我叫 Joan Pell，係松樹街花店嘅店主。
M On 28 April,|M at about 6.15 p.m.,|S I|V was sweeping|O the floor.=四月二十八日，大約下晝六時十五分，我正喺度掃地。
S I|V heard|O a loud *bang* outside.=我聽到出面砰嘅一聲。
S I|V ran|A to the door|- and|V saw|O a grey van|A against a lamp post.=我跑到門口，見到一架灰色貨車撞喺燈柱上。
S The driver|V got out|- and|V looked|A around.=司機落車，周圍張望。
S He|V was|C tall|- and|V had|O a *limp*:|S he|V walked badly|A on his left leg.=佢好高，行路一拐一拐，左腳唔方便。
S He|V did not see|O me,|M because|S my lights|V were|C off.=佢冇見到我，因為我熄咗燈。
S He|V drove|A off|A towards the harbour.=佢揸車向海港走咗。
S I|V wrote|O the number of the van|A on a paper bag.=我將車牌寫喺紙袋上。
S I|V *swear*|N that this is true.=我發誓以上都係真嘅。`,
        w: [['bang', 27, ['砰嘅一聲', '一首歌', '一陣風'], 'I heard a loud', '聽到嘅，好大聲；讀出嚟就好似嗰個聲。'], ['limp', 5, ['行路一拐一拐', '黑色頭髮', '一副眼鏡'], 'he walked badly on his left leg', '冒號後面就係解釋。'], ['swear', 8, ['發誓', '講粗話', '懷疑'], 'that this is true', 'swear 平時係講粗話。喺法庭上，係發誓。']],
        q: [['Joan 見到咗乜嘢？', '貨車撞到燈柱後走咗', '有人偷花', '兩個人打交', 3], ['司機有乜嘢特徵？', '左腳唔方便', '戴眼鏡', '頭髮好長', 5], ['點解司機睇唔到佢？', '舖頭入面熄咗燈', '佢喺樓上', '下大雨', 6]] },
      { k: 'gov', t: '你俾揀做陪審員', from: 'THE COURTS OFFICE', head: 'You Have Been Called for Jury Service', b: `
S Your name|V was chosen|M *at random*|A from the list of voters.=你嘅名字係由選民名單隨機抽出嚟嘅。
S Twelve ordinary people|V will listen|A to a case|- and|V decide|O the result.=十二個普通市民會聽一宗案件，跟住決定結果。
S You|V do not need|O any legal *knowledge*.=你唔需要明法律。

V Come|A to the court|M on 12 October|M at 9 a.m.|M and bring this letter.=十月十二日朝早九時到法庭，帶同呢封信。
S Most cases|V last|M three to five days.=大部分案件要三至五日。
S Your employer|V must let|O you|N go.|S We|V will pay|O your *fares* and lunch.=僱主一定要俾你去，我哋會俾車費同午飯錢。

- Should you be ill,|V send|I us|O a doctor's note.=如果你病，請寄醫生紙俾我哋。
- Should you know anyone in the case,|V tell|I the clerk|M at once.=如果你認識案中任何人，請即刻話俾書記。
V Do not talk|A about the case,|M even at home.=唔好傾案件，喺屋企都唔可以。
S Failing to come without a reason|V may cost|I you|O $1,000.=冇理由唔嚟，可能罰一千元。`,
        w: [['at random', 25, ['隨機', '好小心', '按年紀'], 'chosen', '由一長串名字中抽出嚟，冇原因：隨機。'], ['knowledge', 14, ['知識', '衫', '錢'], 'ordinary people|decide', 'know 係知，加 ledge 就係知嘅嘢。'], ['fares', 13, ['車費', '罰款', '工資'], 'and lunch', '同午飯錢排喺一齊，去法庭要俾嘅：車費。']],
        q: [['呢封信叫你做乜嘢？', '去法庭當陪審員', '去投票', '搵律師', 1], ['老細唔俾你去，可以嗎？', '唔可以，佢一定要俾你去', '可以', '要俾佢錢', 5], ['認識案中嘅人，要點樣？', '即刻話俾書記', '唔講出嚟', '同佢傾案件', 7]] },
      { k: 'news', t: '細舖告大公司', from: 'THE HARBOUR POST', head: 'Baker Beats Big Oven Maker in Court', pic: 'vote plate', b: `
S A baker with one small shop|V has won|O $4,800|A from an oven company.=一個得一間細舖嘅麪包師，由焗爐公司贏返 $4,800。
S Pedro Lima|V bought|O the oven|M in January.|S It|V *broke down*|M nine times in two months.=Pedro Lima 一月買咗焗爐，兩個月壞咗九次。
S The company|V refused|N to take it back.=公司拒絕退貨。

M Without a lawyer,|S Mr Lima|V went|A to the small claims court.=Lima 先生冇請律師，自己去細額錢債法庭。
S He|V brought|O photos, receipts|- and|O a very flat loaf.=佢帶咗相片、單，仲有一個扁塌塌嘅麪包。
S The company's *lawyer*|V argued|N that he had used it too much.=公司嘅律師話，係佢用得太多。
O "It is an oven in a bakery,"|S the judge|V *replied*.|- "What|V was|S he|V meant|N to do with it?"=法官答：「呢個係麪包舖頭嘅焗爐，佢應該攞嚟做乜嘢？」

S The company|V has|O 28 days|N to pay.=公司要喺二十八日內俾錢。
S Mr Lima|V says|N he will spend the money on an oven, but not on theirs.=Lima 先生話會用呢筆錢買焗爐，但唔會再買佢哋嘅。`,
        w: [['broke down', 7, ['壞咗', '跌落嚟', '喊咗'], 'refused to take it back|oven', '機器 break down，就係壞咗。'], ['lawyer', 14, ['律師', '廚師', '司機'], 'argued|court', 'law 係法律，er 係做呢行嘅人。'], ['replied', 24, ['答', '喊咗', '離開'], 'argued that', '律師話完，法官就……：答。']],
        q: [['邊個贏咗官司？', '麪包舖頭老細', '焗爐公司', '律師', 0], ['公司點樣解釋？', '話佢用得太多', '講冇賣過俾佢', '講焗爐係偷嚟嘅', 5], ['法官覺得點樣？', '麪包舖頭梗係會常用焗爐', '佢應該少用', '佢應該買兩個', 6]] },
      { k: 'lease', t: '接工作嘅合約', from: 'STUDIO LARK', head: 'Agreement for Freelance Work', cells: ['Mia Chan', '1 June', '$3,600'], sign: ['Mia Chan', 'Studio Lark'], b: `
S This agreement|V is|C between Studio Lark ("we") and Mia Chan ("you").=本合約由 Studio Lark（「我哋」）同 Mia Chan（「你」）訂立。
S You|V will draw|O twelve pictures for a children's book|M by 31 August.=你會喺八月三十一日前，為一本兒童書畫十二幅圖。
S We|V will pay|O $3,600|M in three equal parts,|M provided that each part is on time.=只要每部分準時交，我哋會分三次平均支付 $3,600。
S You|V may *subcontract*|O the work|M only if we agree in writing.=要我哋書面同意，你先可以將工作轉俾人哋做。
S The drawings|V belong|A to us|M once we have paid in full.=我哋俾清錢之後，圖畫就屬於我哋。
S You|V may show|O them|A on your own website.=你可以將圖畫放喺自己嘅網站。
S Both sides|V must keep|O the story|C *confidential*|M until the book is out.=書出版之前，雙方都要將故事保密。
M In the event of illness,|S you|V will get|O two extra weeks.=如果病，你可以多兩個星期。
S Either side|V may *terminate*|O this agreement|M with 14 days' notice.=任何一方都可以提前十四日通知，終止合約。`,
        w: [['subcontract', 16, ['轉俾人哋做', '取消', '加快'], 'the work|only if we agree', 'sub 係下面，contract 係合約：將工作再判俾下面嘅人。'], ['confidential', 22, ['保密嘅', '有信心嘅', '公開嘅'], 'until the book is out', '書出版之前要 keep：唔可以講出去。'], ['terminate', 24, ['終止', '開始', '延長'], '14 days\' notice', '要提前十四日通知嘅，係完咗合約。']],
        q: [['呢份合約要 Mia 做乜嘢？', '畫十二幅圖', '寫一個故事', '設計網站', 1], ['圖畫幾時屬於公司？', '俾清錢之後', '畫完即刻', '書出版之後', 4], ['想搵朋友幫手畫，要點樣？', '先得到書面同意', '唔使講', '俾錢俾公司', 3]] },
      { k: 'court', t: '判決摘要', from: 'HARBOUR COURT', head: 'Summary of the Judgment: Pell v Dorn', cells: ['Case 214', '9 September'], b: `
S Mrs Pell|V asks|O the court|N to make Mr Dorn pay for her window.=Pell 太太要求法庭判 Dorn 先生賠償佢嘅窗。
S Mr Dorn|V says|N he was not driving that night.=Dorn 先生話當晚揸車嘅唔係佢。
S I|V do not believe|O him,|M for three reasons.=我唔相信佢，原因有三個。
M First,|S a witness|V wrote down|O the number of his van.=第一，證人記低咗佢嘅車牌。
M Second,|S he|V *limps*|A on the left leg,|M as the witness said.=第二，佢左腳一拐一拐，同證人講嘅一樣。
M Third,|S his own brother|V could not support|O his *alibi*;|S he|V said|N they were not together that night.=第三，連佢弟弟都唔可以證明佢唔喺場，話當晚兩人唔喺一齊。
S It|V follows|N that Mr Dorn was the driver.=由此可見，司機就係 Dorn 先生。
S He|V must pay|I Mrs Pell|O $1,150|M within 28 days.=佢一定要喺二十八日內俾 $1,150 俾 Pell 太太。
- Should he fail to do so,|S the court|V may *seize*|O the van.=如果佢唔俾，法庭可以扣押貨車。
S I|V thank|O the witness,|S whose paper bag|V was|C more useful|M than any camera.=我感謝嗰位證人，佢嘅紙袋比任何鏡頭都有用。`,
        w: [['limps', 2, ['一拐一拐咁行', '跳舞', '跑得快'], 'on the left leg', '左腳有問題：行路一拐一拐。'], ['alibi', 5, ['不在場證明', '車保險', '道歉信'], 'they were not together that night', '弟弟話當晚唔喺一齊，嗰個講法就站唔住：不在場證明。'], ['seize', 24, ['扣押', '洗乾淨', '送返'], 'Should he fail to', '唔俾錢，法庭就可以攞走佢嘅車。']],
        q: [['法官點樣判？', 'Dorn 先生要賠錢', 'Pell 太太要道歉', '兩邊都唔使俾', 7], ['下面邊一樣係法官唔相信佢嘅原因？', '證人記低咗車牌', '佢冇嚟法庭', '佢講嘢太快', 3], ['佢唔俾錢，會點樣？', '貨車可能俾扣押', '要坐牢十年', '證人要俾', 8]] }
    ],
    pl: { t: '合約條款', from: 'TERMS OF SERVICE', tip: ['先搵出「邊個」要「做乜嘢」', '合約句子好長，不過換掉難字之後，淨返：邊個、可以或者一定要、做乜嘢。'], s: [
      ['{Either party|You or we} may {terminate|end} this agreement at any time.', '任何一方可隨時終止本協議。', '邊個可以完咗合約？', ['兩邊都可以', '得公司', '得法庭'], 'party 喺合約入面係「一方」，唔係派對。'],
      ['The tenant shall be {liable for|made to pay for} any damage {caused|done} by {negligence|not being careful}.', '租客須對因疏忽造成嘅損壞負責。', '唔小心整壞嘢，邊個俾錢？', ['租客', '業主', '冇人'], 'negligence 係冇小心。'],
      ['{In the event of|If there is} a dispute, the {parties|two sides} shall {endeavour|try} to settle it by talking.', '如有爭議，雙方應盡力商討解決。', '有爭執，先做乜嘢？', ['先傾一傾', '即刻告上法庭', '搵警察'], 'endeavour 係努力嘗試。'],
      ['These terms may be {amended|changed} {without prior notice|and we may not tell you first}.', '條款可隨時修改，唔另行通知。', '公司改條款，會先通知你嗎？', ['唔一定', '一定會', '會寄信'], 'prior 係之前：冇事前通知。'],
      ['You {hereby|now} {waive|give up} your right to {seek|ask for} compensation.', '你現放棄索償嘅權利。', '簽咗之後，會點樣？', ['唔可以再要求賠償', '可以攞更多錢', '合約取消'], 'waive 係放棄。見到呢個字，簽名之前停一停。'],
      ['This agreement is {governed by|under} the laws of Hong Kong {and no others|only}.', '本協議只受香港法律管轄。', '有問題，用邊度嘅法律？', ['香港', '日本', '是但邊度'], 'govern 係管理，government 就係政府。']] },
    cl: { t: '嗰日夜晚', head: 'What the neighbour said', from: 'HARBOUR COURT', pic: 'light ear', tip: ['證人淨係講見到嘅', '喺法庭上，「見到佢跑」唔等於「見到佢偷」。只揀證人真係講過嘅。'], b: `
I live on the second floor, above the bicycle shop.=我住喺二樓，下面係單車舖頭。
At eleven o'clock I heard glass break.=十少少，我聽到玻璃碎嘅聲。
I looked out and saw a boy in a yellow jacket running away.=我往外睇，見到一個着黃色外套嘅男仔跑走。
He was not carrying anything.=佢手上冇攞嘢。

I could not see his face, because the street light was broken.=我睇唔到佢塊面，因為街燈壞咗。
I called the police and waited at my door.=我報咗警，喺門口等。
They came after twenty minutes.=警察二十分鐘後到咗。`,
      s: [
        ['The neighbour saw the boy break the window.', '鄰居見到男仔打破玻璃。', 'n', 1, '佢只係「聽到」：heard。睇出去時，男仔已經喺跑。'],
        ['The boy wore something yellow.', '男仔着住黃色嘅衫。', 'y', 2, 'a yellow jacket：黃色外套。'],
        ['The boy stole a bicycle.', '男仔偷咗一架單車。', 'u', -1, '證人冇講少咗單車，呢個係自己估嘅。'],
        ['It was too dark to see the boy\'s face.', '太暗，睇唔到男仔塊面。', 'y', 4, '街燈壞咗，所以睇唔到塊面。'],
        ['The boy had a bag in his hand.', '男仔手上攞住袋。', 'n', 3, 'not carrying anything：手上乜嘢都冇。'],
        ['The police arrived before midnight.', '警察喺半夜十二點之前到。', 'y', 6, '十少少加二十分鐘，仲未到十二點。']] },
    cu: { t: '律師嘅電郵', head: 'Your case against Dorn', from: 'Priya Nair, solicitor', pic: 'mail vote', tip: ['法律電郵：結果、限期、你要做嘅事', '律師習慣解釋好多。先圈出三樣，其他可以慢慢睇。'], b: `
I hope this finds you well after the long weekend.=希望你長週末過得好。
Mr Dorn has offered to pay $900 to end the case.=Dorn 先生願意俾九百元咗結案件。
In my first year as a lawyer, I saw an offer made on a napkin.=我做律師第一年，見過有人將條件寫喺餐巾上。
We believe the court would give you more, perhaps $1,150.=我哋相信法庭會判你更多，大概 $1,150。
Courts are busy places, and the chairs are very hard.=法庭好忙，櫈都好硬。
Please tell us by Thursday whether you accept.=請喺星期四之前話俾我哋知接唔接受。
For example, you could ring, write or simply drop in.=例如可以打電話、寫信，或者直接過嚟。`,
      k: [1, 3, 5], r: { 0: '客氣話', 2: '往事', 4: '題外話', 6: '例子' },
      sum: [['He offers $900, but we could win more; decide by Thursday.', '佢出九百元，不過我哋可能贏得更多，星期四前決定。'], ['The court gave you $1,150.', '仲未判，嗰個只係律師嘅估計。'], ['You must drop in at the office on Thursday.', '點樣回覆都可以，而且星期四係最後限期。']] },
    wd: [
      { n: '法庭入面嘅人', w: ['jury|S|陪審團|The jury talked for two days.|陪審團商討咗兩日。', 'defendant|S|被告|The defendant said nothing.|被告乜嘢都冇講。', 'attorney|S|律師（美式）|You may call your attorney.|你可以打電話俾你嘅律師。', 'clerk|S|書記；文員|The clerk read out the names.|書記讀出名字。', 'prosecutor|S|檢控官|The prosecutor asked one question.|檢控官問咗一條問題。', 'bystander|S|旁觀者|A bystander called the police.|一個旁觀者報咗警。', 'offender|S|犯事嘅人|The young offender was sent home.|嗰個後生犯事者俾送返屋企。', 'stranger|S|陌生人|A stranger was at the door.|門口有個陌生人。'] },
      { n: '犯咗乜嘢事', w: ['theft|S|偷竊|The theft was caught on camera.|偷竊過程俾鏡頭拍到。', 'burglar|S|入屋嘅賊|The burglar came in by the window.|賊人由窗口入嚟。', 'assault|O|襲擊|He was charged with assault.|佢被控襲擊。', 'illegal|C|犯法嘅|It is illegal to park here.|喺呢度泊車係犯法嘅。', 'trespass|V|擅自入去|Do not trespass on the farm.|唔好擅自入去農場。', 'bribe|O|賄款|He refused to take a bribe.|佢拒絕收賄款。', 'vandalism|O|惡意破壞|The park was closed after vandalism.|公園俾人破壞，要關閉。', 'commit a crime|V|犯罪|He did not commit a crime.|佢冇犯罪。'] },
      { n: '合約字', w: ['clause|S|條款|Clause 4 is about noise.|第四條關於噪音。', 'breach|S|違反|Late payment is a breach of contract.|遲俾錢就係違約。', 'binding|C|有約束力|The agreement is binding.|呢份協議有約束力。', 'dispute|O|爭議|They settled the dispute in a day.|佢哋一日就解決咗爭議。', 'amendment|S|修訂|One amendment was added in May.|五月加咗一項修訂。', 'expire|V|到期|The contract will expire in June.|合約六月到期。', 'custody|O|監護權；睇住|She has custody of the children.|佢有細路嘅監護權。', 'copyright|O|版權|The writer keeps the copyright.|作者保留版權。'] },
      { n: '打官司', w: ['trial|S|審訊|The trial begins on Monday.|審訊星期一開始。', 'verdict|S|裁決|The verdict was "not guilty".|裁決係「無罪」。', 'sentenced|V|俾判刑|He was sentenced to two years.|佢俾判兩年。', 'sue|V|控告（索償）|She plans to sue the company.|佢打算控告嗰間公司。', 'bail|O|保釋|He was let out on bail.|佢得到批准保釋。', 'oath|O|誓言|You must take an oath first.|你要先宣誓。', 'cross-examine|V|盤問|The lawyer cross-examined her.|律師盤問佢。', 'beyond doubt|D|毫無疑問|They proved it beyond doubt.|佢哋毫無疑問咁證明咗。'] }
    ]
  });

  /* ═════ 第 53 站 百科（真資料：寫之前對過兩個來源） ═════ */
  S(53, {
    st: { n: '百科', can: '睇得明百科全書嘅介紹，知一個人、一種動物、一個地方最重要嘅事。', st: [57], art: 's53',
      more: ['學術長句，換成平常話', '分得出資料同自己嘅想像', '將一段解釋剪成三個步驟'] },
    tr: { n: '科學字尾', idea: '科學字嘅尾會講出佢係乜嘢：meter 係量度嘅儀器，scope 係用嚟睇嘅，ologist 係專家，vore 係「食乜嘢嘅」，phobia 係好驚。',
      ex: ['The *barometer* is falling, so a storm is coming.', 'meter 係量度嘅儀器：量氣壓，知天氣。', 'a storm is coming'],
      l: [
        { n: '量同睇嘅儀器', s: [
          ['The *speedometer* showed 120, so I slowed down.', '車速表顯示 120，所以我減速。', ['車速表', '時鐘', '油缸'], 'slowed down', 'speed（速度）＋ meter（量度）＝量度速度嘅儀器。'],
          ['Under the *microscope*, a drop of pond water was full of tiny animals.', '喺顯微鏡下，一滴池水入面全係細生物。', ['顯微鏡', '遮', '雪櫃'], 'tiny animals', 'micro（好細）＋ scope（用嚟睇）＝睇好細嘅嘢。'],
          ['The doctor put her cold *stethoscope* on my chest to hear my heart.', '醫生將凍冰冰嘅聽診器放喺我胸口。', ['聽診器', '毛巾', '手套'], 'hear my heart', 'stetho（胸口）＋ scope（儀器）＝放喺胸口聽心跳。'],
          ['The *seismograph* drew a wild line when the earthquake began.', '地震開始時，地震儀畫出大起大落嘅線。', ['地震儀', '畫家', '電視'], 'the earthquake began', 'seismo（地震）＋ graph（畫）＝將地震畫出嚟。'],
          ['My *pedometer* says I walked 9,000 steps today.', '我嘅計步器話今日行咗九千步。', ['計步器', '體重磅', '鬧鐘'], 'walked 9,000 steps', 'ped（腳）＋ meter（量度）＝數步數嘅儀器。'],
          ['Sailors used a *telescope* to see ships far away.', '水手用望遠鏡睇遠處嘅船。', ['望遠鏡', '魚網', '木船槳'], 'see ships far away', 'tele（遠）＋ scope（用嚟睇）＝睇好遠嘅嘢。']] },
        { n: '人、動物、驚', s: [
          ['The *archaeologist* found a cup that was three thousand years old.', '考古學家搵到一隻三千年前嘅杯。', ['考古學家', '陶瓷舖頭老細', '洗碗工人'], 'three thousand years old', 'archae（古老）＋ ologist（專家）＝研究古物嘅專家。'],
          ['The *astronomer* watches the stars every clear night.', '天文學家每個晴朗嘅夜晚都睇星。', ['天文學家', '電影導演', '夜更司機'], 'the stars', 'astro 係星。'],
          ['Lions are *carnivores*: they eat only meat.', '獅子係食肉動物，只食肉。', ['食肉動物', '會飛嘅動物', '寵物'], 'eat only meat', 'carni（肉）＋ vore（食）＝食肉嘅動物。'],
          ['Cows are *herbivores* and spend the day eating grass.', '牛係食草動物，成日食草。', ['食草動物', '野獸', '海入面嘅動物'], 'eating grass', 'herbi（草）＋ vore（食）＝食草嘅動物。'],
          ['He takes the stairs because he has *claustrophobia* and hates small closed rooms.', '佢有幽閉恐懼症，憎細細密封嘅地方，所以行樓梯。', ['驚密封嘅地方', '驚狗', '驚黑'], 'hates small closed rooms', 'phobia 係好驚：連𨋢都唔敢坐。'],
          ['The farmer sprayed *insecticide* to kill the flies.', '農夫噴殺蟲劑殺死蒼蠅。', ['殺蟲劑', '香水', '肥料'], 'kill the flies', 'insecti（昆蟲）＋ cide（殺）＝殺蟲用嘅。']] }] },
    tx: [
      { k: 'wiki', t: '美西螈', from: 'OPEN PAGES', head: 'Axolotl', sub: 'a salamander from Mexico', pic: 'axo', box: [['Lives in', 'fresh water'], ['Home', 'Mexico City'], ['Length', 'about 23 cm'], ['In danger?', 'Yes, critically']], heads: ['A child for ever', 'New legs', 'In the wild'], b: `
S The axolotl,|S a kind of *salamander*,|V lives|A only in the lakes and canals of Mexico City.=美西螈係一種蠑螈，只住喺墨西哥城嘅湖同運河。
S Most salamanders|V grow|O lungs|- and|V leave|O the water.=大部分蠑螈會長出肺，跟住離開水。
S The axolotl|V keeps|O its soft outside *gills*|- and|V stays|A under water|M all its life.=美西螈保留返出面柔軟嘅鰓，一世住喺水入面。

M If it loses a leg,|S it|V can grow|O a new one|M in a few weeks or months.=如果斷咗腳，佢幾星期或者幾個月就可以長出新嘅。
S It|V can even repair|O parts of its heart and brain.=佢連心臟同腦嘅一部分都可以補返。
S Scientists|V study|O it|M for this reason.=科學家所以研究佢。

S Many thousands|V live|A in laboratories and home tanks.=成千上萬隻住喺實驗室同屋企中嘅水缸入面。
M In the wild,|- however,|S it|V has almost *vanished*.=不過，野生嘅已經差唔多消失喇。
S Dirty water and hungry fish|N brought in from other countries|V are|C the main reasons.=主要原因係水污染，仲有由外國帶嚟、會食佢嘅魚。`,
        w: [['salamander', 2, ['蠑螈（好似蜥蜴嘅動物）', '一種水草', '一種船'], 'a kind of|grow lungs', '佢會長出肺、離開水：係一種動物。'], ['gills', 13, ['鰓', '翅膀', '牙'], 'stays under water all its life', '一世喺水入面，要靠佢呼吸。'], ['vanished', 24, ['消失咗', '變多咗', '長大咗'], 'In the wild, however', 'however 轉彎：前面講有好多，後面就相反。']],
        q: [['美西螈同其他蠑螈有乜嘢唔同？', '一世住喺水入面', '唔會游水', '有翅膀', 2], ['科學家點解研究佢？', '佢可以長出新嘅腳', '佢跑得快', '佢識講話', 3], ['野生嘅點解咁少？', '水污染同外嚟嘅魚', '太多人養', '天氣太凍', 8]] },
      { k: 'wiki', t: '搵化石嘅女人', from: 'OPEN PAGES', head: 'Mary Anning', sub: 'English fossil hunter, 1799 – 1847', pic: 'ammo', box: [['Born', '21 May 1799'], ['Home', 'Lyme Regis'], ['Died', '9 March 1847'], ['Known for', 'sea reptiles']], heads: ['Early life', 'The great finds', 'Forgotten, then remembered'], b: `
S Mary Anning,|S the daughter of a poor *cabinetmaker*,|V was born|A in Lyme Regis, a small town on the south coast of England.=Mary Anning 係一個窮木匠嘅女，生喺英格蘭南岸嘅小鎮 Lyme Regis。
M As a baby,|S she|V *survived*|O a lightning strike that killed three women.=佢仲係BB時，一次雷擊死咗三個女人，佢卻活咗落嚟。
S Her father|V taught|I her|N to look for fossils on the beach and sell them to visitors.=爸爸教佢喺沙灘搵化石，賣俾遊客。

M When she was twelve,|S she|V uncovered|O the skeleton of an ichthyosaur,|O a sea reptile *shaped* like a dolphin.=十二歲時，佢掘出一副魚龍嘅骨頭，嗰個係一種外形好似海豚嘅海洋爬行動物。
M In 1823,|S she|V found|O the first complete plesiosaur.=1823 年，佢搵到第一副完整嘅蛇頸龍。
S The work|V was|C dangerous:|M in 1833,|S a landslide|V killed|O her dog, Tray, beside her.=呢工作好危險：1833 年一次山泥傾瀉，狗仔 Tray 就死喺佢身邊。

S Scientists|V bought|O her finds|- but|V did not always mention|O her name.=科學家買咗佢嘅發現，卻唔一定提到佢嘅名字。
M As a woman,|S she|V could not join|O the Geological Society of London.=因為係女性，佢唔可以加入倫敦地質學會。
S A statue of Anning and her dog|V was put up|A in the town|M in 2022.=2022 年，鎮上豎立咗佢同狗仔嘅銅像。`,
        w: [['cabinetmaker', 2, ['做櫃嘅木匠', '內閣大臣', '廚師'], 'poor', 'cabinet 係櫃，maker 係做嘅人。'], ['survived', 24, ['活咗落嚟', '受咗傷', '跑得快'], 'that killed three women', '人哋死咗，佢仲有後面嘅故事：活咗落嚟。'], ['shaped', 21, ['形狀係…嘅', '俾切開嘅', '好大嘅'], 'like a dolphin', 'shape 係形狀：樣好似海豚。']],
        q: [['Mary Anning 點解出名？', '搵到好多古代海洋動物嘅骨頭', '做櫃', '畫海豚', 3], ['佢點解唔可以加入學會？', '因為佢係女性', '因為佢太後生', '因為佢住得太遠', 7], ['佢嘅狗點樣死嘅？', '山泥傾瀉', '雷擊', '年老', 5]] },
      { k: 'talk', t: '常識問答夜', av: 'staff', pic: 'mic trophy', vo: 'mb', b: `
A>- Round three!|- Table four,|V are|S you|C ready?=第三回合！四號枱，準備好喇嗎？
B>S We|V were born|C ready.=我哋天生就準備好。
A>S Which city|V is|C further north:|- Rome|- or|- New York?=邊個城市比較北：羅馬定係紐約？
B>- New York, surely.|S It|V has|O snow.=一定係紐約，嗰度會落雪。
A>- Sorry, it's Rome.|S That one|V *catches*|O everyone|A out.=對唔住，係羅馬。呢條題目人人都中招。
A>- Next.|C What|V does|S a seismograph|V measure?=下一題，seismograph 係量乜嘢嘅？
B>- Earthquakes!|- "Graph" as in drawing.=地震！graph 就係畫。
A>- Correct.|S The other tables|V are *stumped*|M by that word every week.=答啱咗。其他枱每個星期都俾呢個字難倒。
A>- Last one.|S A lake in Russia, the deepest in the world.=最後一題：俄羅斯一個湖，全世界最深嘅。
B>- Lake Baikal.|S I|V read|O about it|M last night!=貝加爾湖，我尋晚先睇過！
A>- Two out of three.|S You|V are|C *level* with table one.=三題答啱兩題，你哋同一號枱同分。`,
        w: [['catches', 7, ['難倒、令人中招', '接住', '趕上車'], 'everyone', 'catch 平時係接住。catch someone out，就係令人答錯。'], ['stumped', 24, ['答唔出', '跳起嚟', '好開心'], 'Correct. The other tables', '你答啱，其他枱相反：答唔出。'], ['level', 8, ['同分', '樓層', '水平儀'], 'Two out of three', 'level 平時係一層。兩邊一樣高，就係同分。']],
        q: [['佢哋喺做乜嘢？', '玩常識問答', '計劃旅行', '上地理課', 0], ['邊個答案係啱嘅？', '羅馬比紐約北', '紐約比羅馬北', '兩個一樣', 4], ['四號枱答啱咗幾題？', '兩題', '三題', '冇', 10]] },
      { k: 'wiki', t: '最深嘅湖', from: 'OPEN PAGES', head: 'Lake Baikal', sub: 'the deepest lake in the world', pic: 'lake', box: [['Country', 'Russia'], ['Deepest point', '1,642 m'], ['Age', '25 million years or more'], ['Rivers out', 'only one']], heads: ['Size', 'Ice', 'Animals'], b: `
S Lake Baikal,|S a long, narrow lake in *Siberia*,|V is|C the deepest on Earth.=貝加爾湖喺西伯利亞，又長又窄，係地球上最深嘅湖。
S It|V holds|O about a fifth of the world's fresh water that is not frozen.=地球上冇結冰嘅淡水，大約五分之一喺呢度。
S More than three hundred rivers|V flow|A in,|- but|S only one, the Angara,|V flows|A out.=三百多條河流入嚟，得一條安加拉河流出去。

S The lake|V is covered|M with ice|M for four to five months a year.=湖面每年有四至五個月俾冰覆蓋。
S In places the ice|V is|C *thick* enough|N to drive on.=有啲地方，冰厚得可以喺上面揸車。

S Many of its animals|V are found|A nowhere else.=呢度好多動物，其他地方都冇。
S The best known|V is|C the Baikal seal,|C also known as the *nerpa*.=最有名嘅係貝加爾海豹，又叫做 nerpa。
S It|V spends|O its whole life|A in fresh water,|M which is unusual for a seal.=佢一世住喺淡水入面，喺海豹之中好特別。
S How its ancestors got there|V is still debated.=佢嘅祖先點樣嚟到呢度，到而家仲有爭論。`,
        w: [['Siberia', 6, ['一個地方嘅名字', '一種魚', '一位科學家'], 'lake in', '大寫開頭，前面有 in：係地名。右邊寫住俄羅斯。'], ['thick', 24, ['厚', '薄', '滑'], 'enough to drive on', '可以喺上面揸車，一定好厚。'], ['nerpa', 2, ['嗰種海豹嘅名字', '一種冰', '一條河'], 'also known as', 'also known as 係「又叫做」：前後係同一樣嘢。']],
        q: [['呢個湖最特別係乜嘢？', '全世界最深', '全世界最熱', '冇魚', 0], ['有幾多條河流出去？', '一條', '三百多條', '冇', 2], ['貝加爾海豹有乜嘢特別？', '一世住喺淡水', '唔會游水', '住喺樹上', 7]] },
      { k: 'wiki', t: '六點嘅字', from: 'OPEN PAGES', head: 'Braille', sub: 'a way of reading with the fingers', pic: 'dots', box: [['Made by', 'Louis Braille'], ['Year', '1824'], ['Each letter', 'up to six dots'], ['Read with', 'the fingers']], heads: ['The accident', 'Six dots', 'After his death'], b: `
S Louis Braille,|S the son of a leather worker,|V was born|A near Paris|M in 1809.=Louis Braille 係皮革匠嘅仔，1809 年生喺巴黎附近。
M At the age of three,|S he|V hurt|O one eye|M while playing with a sharp tool.=三歲時，佢玩尖嘅工具，整傷咗一隻眼。
S The infection|V spread,|- and|M by five|S he|V was|C completely *blind*.=後來感染擴散，五歲時佢完全失明。

M At his school for blind children|S he|V heard|O of "night writing",|O a code of raised dots invented by an army officer, Charles Barbier.=喺盲童學校，佢聽講咗「夜間文字」，嗰個係軍官 Charles Barbier 發明嘅凸點密碼。
S It|V used|O twelve dots,|O too many for one finger to feel *at once*.=佢用十二點，太多喇，一隻手指唔可以一次摸完。
M By fifteen,|S Braille|V had made|O a simpler system|M with only six.=到十五歲，Braille 做出更加簡單嘅方法，只用六點。
S He|V later *adapted*|O it|A for music and numbers.=後來佢將佢改編，用嚟寫音樂同數字。

S Some teachers|V resisted|O the change,|- and|S he|V died|M in 1852|M before his own school accepted it.=有啲老師抗拒改變，佢喺 1852 年過身，學校仲未正式採用。
S Today|S his dots|V are read|A in most languages,|A from lifts to medicine boxes.=今日，大部分語言都有啲字，由𨋢到藥盒都睇到。`,
        w: [['blind', 22, ['失明', '嬲', '受歡迎'], 'hurt one eye', '眼受傷，感染又擴散：睇唔到。'], ['at once', 25, ['一次過', '即刻', '以前'], 'too many for one finger', 'at once 平時係即刻。呢度講一隻手指「同一時間」摸唔完。'], ['adapted', 24, ['改編', '賣咗', '唔記得'], 'for music and numbers', '本來寫字母，改一改，就可以寫音樂同數字。']],
        q: [['Braille 發明咗乜嘢？', '用手指讀嘅六點字', '一種尖嘅工具', '一首音樂', 5], ['Barbier 嘅方法有乜嘢問題？', '點太多，摸唔完', '冇點', '太貴', 4], ['佢過身時，學校點樣睇佢嘅方法？', '仲未正式採用', '一早採用', '冇聽過', 7]] }
    ],
    pl: { t: '百科長句', from: 'OPEN PAGES', tip: ['百科字，換日常字', '百科唔係想難倒你，只係習慣用正式字：approximately 就係 about，situated 就係「喺」。'], s: [
      ['The town is {situated|found} on the coast and has {approximately|about} 9,000 {inhabitants|people}.', '小鎮喺海邊，約有九千名居民。', '小鎮有幾多人？', ['大約九千', '啱啱好九千', '九百'], 'approximately 係大約。'],
      ['The bird is {native to|from} Peru and {feeds on|eats} insects.', '呢種雀原產喺秘魯，以昆蟲為食。', '呢種雀食乜嘢？', ['昆蟲', '魚', '水果'], 'feed on 係「以……為食」。'],
      ['The bridge was {constructed|built} {over a period of|in} six years and {subsequently|later} painted green.', '大橋用六年建成，其後漆成綠色。', '邊件事先發生？', ['先建橋', '先油漆', '同一日'], 'subsequently 係之後。'],
      ['The word is {derived from|made from} two Greek words {denoting|meaning} "far" and "sound".', '呢個字源自兩個希臘字，意思係「遠」同「聲」。', '呢個字好可能係乜嘢？', ['telephone', 'microscope', 'umbrella'], 'tele 係遠，phone 係聲。'],
      ['The disease was {eradicated|wiped out}, {chiefly|mostly} {owing to|because of} clean water.', '呢種病已經絕跡，主要因為有清潔嘅水。', '呢種病而家點樣？', ['冇咗', '越嚟越多', '冇藥醫'], 'eradicate 係連根拔起。'],
      ['The painting, {hitherto|until then} {thought to be lost|missing}, was discovered in {an attic|a room under the roof}.', '呢幅一直以為失去咗嘅畫，喺閣樓俾人發現。', '畫喺邊度搵到？', ['屋頂下嘅房', '博物館', '海底'], 'hitherto 係「一直到嗰陣」。']] },
    cl: { t: '一座細島', head: 'Port Ellory', from: 'OPEN PAGES', pic: 'boat map', tip: ['百科冇寫嘅，係你嘅想像', '睇介紹時，腦入面會自動畫圖。畫圖好好，不過答問題要返到文字。'], b: `
Port Ellory, the only town on Saint Bram Island, has about 2,300 people.=Port Ellory 係 Saint Bram 島上唯一嘅小鎮，大約有二千三百人。
It was founded in 1820 by whale hunters.=1820 年由捕鯨人建立。
Whale hunting was banned in 1964, and today most families live from tourism.=1964 年禁止捕鯨，今日大部分家庭靠旅遊業生活。
The island has one road, which is eleven kilometres long.=島上得一條路，長十一公里。

A ferry comes twice a week, except in January, when the sea is too rough.=渡輪每星期嚟兩次，一月除外，因為風浪太大。
The old church, known as the Whale House, has a roof shaped like a boat.=古老嘅教堂又叫「鯨魚屋」，屋頂好似一艘船。
Its bell came from a ship that sank in 1871.=教堂嘅鐘嚟自一艘 1871 年沉沒嘅船。`,
      s: [
        ['There are several towns on the island.', '島上有幾個小鎮。', 'n', 0, 'the only town：唯一嘅小鎮。'],
        ['People no longer hunt whales there.', '嗰度嘅人唔再捕鯨。', 'y', 2, 'banned in 1964：1964 年禁止咗。'],
        ['The road goes around the whole island.', '嗰條路環繞全島。', 'u', -1, '淨係講有一條路，長十一公里，冇講點樣走。'],
        ['You can take the ferry in January.', '一月可以坐渡輪。', 'n', 4, 'except in January：一月冇船。'],
        ['The church bell is older than the church.', '鐘比教堂更加古老。', 'u', -1, '冇講教堂幾時建成。'],
        ['The bell was once on a ship.', '嗰個鐘以前喺船上。', 'y', 6, 'came from a ship：嚟自一艘船。']] },
    cu: { t: '海水點解係鹹嘅', head: 'Why Is the Sea Salty?', from: 'OPEN PAGES', pic: 'wave sun', tip: ['搵「點樣變成咁樣」', '解釋一件事，重點就係一步接一步。古老傳說、比喻、感想，全部可以剪。'], b: `
Old stories say that a magic mill is still grinding salt under the waves.=古老傳說講，海底有一個魔法石磨，仍然喺磨鹽。
Rain slowly wears tiny amounts of salt out of the rocks on land.=雨水慢慢將岸上石頭入面少量嘅鹽帶出嚟。
It is a little like tea coming out of a tea bag.=有啲好似茶由茶包入面滲出嚟。
Rivers carry that salt down to the sea.=河流將嗰啲鹽帶到海入面。
Few people think of this as they float on their backs in summer.=夏天瞓喺水上漂浮嘅人，好少諗到呢件事。
The sun lifts the water into the sky, but the salt stays behind.=太陽將水帶上天空，鹽卻留咗落嚟。
A cup of sea water, for example, holds about a teaspoon and a half of salt.=例如一杯海水，大約有一茶匙半嘅鹽。`,
      k: [1, 3, 5], r: { 0: '傳說', 2: '比喻', 4: '感想', 6: '例子' },
      sum: [['Rivers bring salt from the land, and it stays when the water dries up.', '河流由陸地帶嚟鹽，水蒸發咗，鹽就留低。'], ['A magic mill makes salt under the sea.', '嗰個只係古老傳說。'], ['Sea water is a kind of tea.', '茶包只係比喻。']] },
    wd: [
      { n: '地方', w: ['province|O|省|Each province has its own food.|每個省都有自己嘅食物。', 'population|S|人口|The population is about two million.|人口大約二百萬。', 'desert|S|沙漠|The desert is freezing at night.|沙漠夜晚非常凍。', 'equator|A|赤道|The city lies near the equator.|嗰個城市喺赤道附近。', 'peninsula|S|半島|The peninsula has water on three sides.|半島三面都係水。', 'capital city|S|首都|What is the capital city of Peru?|秘魯嘅首都係邊度？', 'located|C|喺|The museum is located by the river.|博物館喺河邊。', 'continent|S|洲；大陸|Asia is the largest continent.|亞洲係最大嘅洲。'] },
      { n: '動物同植物', w: ['mammal|O|哺乳動物|A whale is a mammal, not a fish.|鯨魚係哺乳動物，唔係魚。', 'habitat|O|棲息地|The forest is their habitat.|森林係佢哋嘅棲息地。', 'predator|S|捕食者|The owl is a silent predator.|貓頭鷹係無聲嘅捕食者。', 'prey|O|獵物|It waits for its prey.|佢等緊獵物。', 'extinct|C|絕種|The bird became extinct in 1900.|嗰種雀喺 1900 年絕種。', 'offspring|O|後代|She feeds her offspring at night.|佢夜晚餵後代。', 'root|S|根|The roots go down ten metres.|樹根深入地下十米。', 'poisonous|C|有毒嘅|This plant is poisonous to dogs.|呢種植物對狗有毒。'] },
      { n: '人物生平', w: ['biography|O|傳記|I read a biography of the painter.|我睇咗嗰位畫家嘅傳記。', 'career|O|事業|She began her career as a singer.|佢以歌手身分開始事業。', 'explore|V|探索|She explored the caves alone.|佢獨自探索嗰啲洞穴。', 'invention|S|發明|His best invention was the zip.|佢最好嘅發明係拉鏈。', 'influence|O|影響|She had a great influence on him.|佢對佢有好大影響。', 'pioneer|S|先驅|She was a pioneer of modern dance.|佢係現代舞嘅先驅。', 'raised|V|養大|He was raised by his aunt.|佢由姑媽養大。', 'devote|V|獻出|He devoted his life to birds.|佢將一生獻俾雀鳥。'] },
      { n: '數量同次序', w: ['approximately|D|大約|It weighs approximately two kilos.|佢大約重兩公斤。', 'century|M|世紀|It was built in the last century.|佢係上個世紀建成嘅。', 'decade|M|十年|The work took a decade.|工程用咗十年。', 'minority|S|少數|Only a minority voted no.|得少數人投反對票。', 'consist of|V|由…組成|The meals consist of rice and fish.|餐點由米飯同魚組成。', 'typically|D|通常|The flowers are typically white.|嗰啲花通常係白色。', 'multiply|V|倍增|Rabbits multiply quickly.|兔子繁殖得好快。', 'one-third|O|三分之一|One-third of the land is forest.|三分之一土地係森林。'] }
    ]
  });

  /* ═════ 第 54 站 長文章 ═════ */
  S(54, {
    st: { n: '長文章', can: '睇得完一篇雜誌長文，講得出作者想講乜嘢，都睇得出佢用乜嘢字表達心情。', st: [58], art: 's54',
      more: ['文藝句子，換成平常話', '作者嘅意思，定係自己嘅想像', '將一段文章剪到淨返骨架'] },
    tr: { n: '動作有樣', idea: '好文章唔寫 walked slowly，會寫 trudged；唔寫 said angrily，會寫 snapped。動作後面收埋咗心情，睇前後就估到。',
      ex: ['After ten hours at work, he *trudged* home in the rain.', '攰咗十個鐘，仲落雨：好辛苦咁行。', 'After ten hours at work'],
      l: [
        { n: '點樣走，點樣睇', s: [
          ['She *tiptoed* past the baby so as not to wake him.', '佢踮住腳行過BB身邊，唔想嘈醒佢。', ['踮住腳走', '大步跑', '跳過去'], 'not to wake him', 'tip 係尖，toe 係腳趾。'],
          ['He *stormed* out of the meeting and slammed the door.', '佢怒氣沖沖離開會議，大力閂門。', ['怒氣沖沖咁行', '靜咁行', '跳住舞走'], 'slammed the door', 'storm 係暴風雨：好似暴風雨一樣走出去。'],
          ['She *glanced* at her watch for a second and went on talking.', '佢瞄咗一眼手錶，繼續講嘢。', ['瞄咗一眼', '睇咗好耐', '整返'], 'for a second', '淨係睇咗一秒。'],
          ['They lay on the grass and *gazed* at the stars for hours.', '佢哋瞓喺草地上，凝望星空幾個鐘。', ['凝望', '拍照', '數錢'], 'for hours', '睇咗幾個鐘，捨唔得移開。'],
          ['He *peered* at the tiny letters and reached for his glasses.', '佢瞇住眼睇嗰啲細字，伸手攞眼鏡。', ['瞇住眼用力睇', '大聲讀', '抹走'], 'tiny letters|glasses', '睇唔清楚，先要用力睇。'],
          ['The old dog *limped* slowly to its bed because its paw hurt.', '老狗嘅腳掌痛，一拐一拐慢慢行返牀。', ['一拐一拐咁行', '飛奔', '爬樹'], 'its paw hurt', '腳痛，行得慢。']] },
        { n: '點樣講', s: [
          ['"Fine," he *muttered*, so low that I could hardly hear.', '「好啦。」佢咕噥住，聲細得我差唔多聽唔到。', ['細細聲咕噥', '大叫', '唱歌'], 'so low that I could hardly hear', '聲好低。'],
          ['The girls *giggled* behind their hands at the teacher\'s odd socks.', '班女仔掩住口偷笑老師唔成對嘅襪子。', ['咭咭聲笑', '大喊', '嬲'], 'behind their hands|odd socks', '掩住口，忍唔住笑。'],
          ['"Not now!" she *snapped*, without looking up from her desk.', '「而家唔行！」佢唔耐煩咁講，頭都唔抬。', ['唔耐煩咁講', '溫柔咁講', '慢慢咁講'], 'Not now!', 'snap 好似樹枝斷開：又短又兇。'],
          ['"I have three cars and a boat," he *boasted*.', '「我有三架車同一艘船。」佢晒命咁講。', ['晒命咁講', '道歉咁講', '細細聲問'], 'three cars and a boat', '話自己有多犀利。'],
          ['"Please, just one more chance," he *pleaded* with tears in his eyes.', '「求求你，再俾我一次機會。」佢含住淚哀求。', ['哀求', '命令', '開玩笑'], 'Please|tears in his eyes', '流住淚講 please。'],
          ['"It\'s you!" she *gasped*, and dropped her cup.', '「係你！」佢倒抽一口氣，杯都跌咗。', ['嚇得倒抽一口氣', '打呵欠', '細細聲唱'], 'dropped her cup', '嚇一跳，連杯都攞唔穩。']] }] },
    tx: [
      { k: 'feat', t: '最後嘅打字機醫生', from: 'THE SLOW MAGAZINE', head: 'The Last Typewriter Doctor', sub: 'Everyone told him to close. Then the letters began to arrive.', by: 'Tessa Quill', pic: 'typer', pull: 'A machine remembers the hands that used it.', b: `
S The shop|V has|O no sign.|S You|V find|O it|M by the sound.=嗰間舖頭冇招牌，你要靠聲去搵。
S Emil Varga,|S eighty-two,|V sits|A among three hundred typewriters|- and|V *taps*|O each key|M as a doctor taps a chest.=八十二歲嘅 Emil Varga 坐喺三百部打字機中間，敲每個鍵，好似醫生敲病人嘅胸口。
S He|V opened|O the shop|M in 1968.|S By 2005|S customers|V had *dwindled* to one or two a month.=佢 1968 年開舖，到 2005 年，客人越嚟越少，每個月淨返一兩個。

- "My son|V begged|O me|N to close,"|S he|V says.|- "He|V was|C right.|S I|V am|C *stubborn*."=「仔求我閂門。」佢話，「佢係啱嘅，係我硬頸。」
- Then|S a teenager|V posted|O a film of him at work.=後來，一個少年將佢工作嘅影片放上網。
M As the film spread,|S parcels|V began|N to arrive from all over the world.=影片傳開之後，世界各地嘅包裹開始寄嚟。
S Inside|V were|S broken machines|- and,|M almost always,|S a letter.=入面係壞咗嘅打字機，仲有，差唔多每次都有一封信。

- "This|V was|C my mother's."|- "This one|V wrote|O my first book."=「呢個係我媽媽嘅。」「我第一本書就係用呢部寫嘅。」
S Varga|V answers|O each letter|- typing, of course.=Varga 每封信都覆，梗係用打字機。
S He|V will not take|O an apprentice|M who only wants to be famous.=只想出名嘅人，佢唔收做徒弟。
S His first real student,|S a girl of nineteen,|V starts|M on Monday.=佢第一個真正嘅學生係個十九歲女仔，星期一開始學。`,
        w: [['taps', 24, ['輕輕敲', '水龍頭', '搽油'], 'each key|as a doctor', 'tap 平時係水龍頭。呢度係動作：輕輕敲。'], ['dwindled', 15, ['越嚟越少', '越嚟越多', '冇改變'], 'one or two a month|begged me to close', '每月淨返一兩個，人人叫佢閂門：越嚟越少。'], ['stubborn', 22, ['硬頸', '聰明', '攰'], 'He was right', '仔講得對，佢偏偏唔聽：硬頸。']],
        q: [['呢篇文章喺講乜嘢？', '一個整返打字機嘅老人家', '一部新電腦', '一個後生作家', 1], ['點解生意變好喇？', '影片喺網上傳開', '佢減咗價', '仔返嚟幫手', 5], ['星期一會發生乜嘢事？', '第一個學生嚟上堂', '舖頭閂門', '佢去拍電影', 10]] },
      { k: 'op', t: '讚美迷路', from: 'WEEKEND PAGES', who: 'Omar Lind', head: 'In Praise of Getting Lost', pic: 'map pin', b: `
S My phone|V died|M in Lisbon,|- and|S I|V have never been|C so grateful.=我嘅電話喺里斯本冇電咗，我從來冇咁感激過。
M As long as the little blue dot moved,|S I|V had seen|O nothing but the dot.=只要嗰個藍點仲郁緊，我眼入面就得嗰個點。
- Now|S I|V had|O streets.=而家，我有咗街道。
S I|V asked|O a man|A for the station.|S He|V *insisted* on|N walking me there,|M by way of his sister's bakery.=我問一個男人車站喺邊度，佢堅持陪我走，仲經過佢妹妹嘅麪包舖頭。
S I|V missed|O my train.|S I|V gained|O a friend, a cake recipe and a story.=我錯過咗火車，卻得到一個朋友、一個蛋糕食譜，仲有一個故事。

- Of course,|S maps|V are|C useful.|S I|V would not want|O a *surgeon*|N to get lost.=梗係，地圖好有用，我都唔想外科醫生迷路。
- But|S we|V now use|O them|A for everything,|A even for finding a sandwich.=不過我哋而家乜嘢都用佢，連搵一份三文治都用。
S A city|V is|C not a list of answers.=城市唔係一張答案清單。
M So once a month,|S I|V leave|O the phone|A at home|- and|V turn|A left|M whenever I feel like it.=所以每個月有一次，我將電話留喺屋企，想轉左就轉左。
S I|V have not found|O a better way|N to *wander*.=我仲未搵到更好嘅閒逛方法。`,
        w: [['insisted', 24, ['堅持', '拒絕', '唔記得'], 'walking me there', '佢一定要陪你走：堅持。'], ['surgeon', 5, ['外科醫生', '遊客', '司機'], 'I would not want', '第 51 站見過。做手術嘅人，梗係唔可以迷路。'], ['wander', 13, ['閒逛', '想知', '趕路'], 'whenever I feel like it', '想轉左就轉左，冇目的地：閒逛。小心，wonder 先係想知。']],
        q: [['作者想講乜嘢？', '有時唔睇地圖更好', '地圖冇用', '里斯本好危險', 8], ['佢錯過火車，覺得點樣？', '值得，得到更多', '好嬲', '再都唔去旅行', 4], ['佢而家每個月點樣做？', '有一次唔帶電話出門', '去一次里斯本', '買一張新地圖', 8]] },
      { k: 'feat', t: '舊手機去咗邊度', from: 'THE SLOW MAGAZINE', head: 'Where Old Phones Go', sub: 'There is one in your drawer right now. This is the journey it is waiting for.', by: 'Hugo Bain', pic: 'phone', pull: 'We call it waste as if it were finished.', b: `
S Most old phones|V go|A nowhere.|S They|V lie|A in *drawers*,|M next to dead batteries and foreign coins.=大部分舊手機邊度都冇去，佢哋瞓喺抽屜入面，隔籬係冇電嘅電池同外國硬幣。
S A few|V are|C lucky.|S They|V reach|O people like Ama Boateng.=有少數比較好彩，會去到 Ama Boateng 咁樣嘅人手上。
S Her workshop, as she calls it,|V is|C a table and a lamp.=佢所講嘅工作室，只係一張枱同一盞燈。

S She|V opens|O a phone|M in forty seconds.|S A screen from one, a battery from another:|M by noon|S she|V has *revived* five.=佢四十秒就打開一部手機。呢部攞屏幕，嗰部攞電池，到中午已經救活咗五部。
S The rest|V are sorted|M by hand.=其餘嘅用手分類。
S There|V is|C gold inside,|M as well as copper and silver,|- but|O only a *trace*.=入面有金，仲有銅同銀，不過得極少量。

S Worldwide,|S less than a quarter of electronic waste|V is recorded|M as properly recycled.=全世界有紀錄妥善回收嘅電子廢物，唔到四分之一。
S The rest|V is|C buried, burned or simply lost.=其餘嘅埋掉、燒掉，或者唔知去向。
- "People|V ask|N if this is a sad job,"|S Ama|V says.|- "Look.|S This one|V lights up."=「有人問我，呢份工作係咪好悲傷。」Ama 話，「你睇，呢部亮咗。」`,
        w: [['drawers', 6, ['抽屜', '畫家', '垃圾桶'], 'next to dead batteries', '屋企放電池同硬幣嘅地方。'], ['revived', 24, ['救活咗', '掉咗', '賣出咗'], 'A screen from one, a battery from another', '拼好零件，手機又活過嚟：re 再，viv 係生命。'], ['trace', 8, ['極少量', '追蹤', '一大塊'], 'but only a', 'trace 平時係追蹤、痕跡。得少少痕跡，就係極少。']],
        q: [['大部分舊手機喺邊度？', '喺屋企嘅抽屜', '喺 Ama 嘅工作室', '喺商店', 0], ['全球有幾多電子廢物有紀錄回收？', '唔到四分之一', '差唔多全部', '一半', 6], ['Ama 覺得自己嘅工作點樣？', '唔悲傷，會令嘢復活', '好悲傷', '太攰咗', 8]] },
      { k: 'mail', t: '編輯嘅回信', from: 'Dora Finch, The Slow Magazine', sub: 'Your article: yes, but shorter', b: `
- Dear Kit,=Kit：
S I|V read|O your piece|M twice,|M once on the bus and once properly.=我睇咗你嘅文章兩次，一次喺巴士上，一次認真咁睇。
S It|V is|C good.|S It|V is also|C far too long.=寫得好，都實在太長。
S The *opening*|V is|C lovely,|- but|S the story|V starts|A in paragraph four.|V Cut|O the first three.=開頭好靚，不過故事由第四段先開始。將前三段刪咗。
S You|V use|O "very" nineteen times.|S I|V *counted*.=你用咗十九次 very，我數過。

- As for the ending,|V trust|O your reader.|S You|V do not need|N to explain what the bird means.=至於結尾，相信讀者啦，唔使解釋嗰隻雀代表乜嘢。
V Keep|O the line about your father's coat.|S I|V *teared up*|M on the bus.=寫你爸爸外套嘅嗰句要留返，我喺巴士上眼都濕咗。
V Send|I me|O 900 words|M by the 20th,|- and|S we|V will print|O it|M in spring.=二十日之前俾我九百字，我哋春天刊登。
- Yours,|- Dora=Dora 上
- P.S.|S Writing|V is|C cutting.|S It|V hurts|M less|M each time.=附筆：寫作就係刪改，每次會痛少啲。`,
        w: [['opening', 2, ['開頭', '職位空缺', '洞'], 'the first three', 'opening 都可以係空缺。呢度後面講頭三段：係文章開頭。'], ['counted', 24, ['數過', '重要', '唔記得咗'], 'nineteen times', '講得出十九次，係真嘅數過。'], ['teared up', 7, ['眼濕咗', '撕碎咗', '企起身'], "father's coat", 'tear 係眼淚。講爸爸外套嘅句子，令人想喊。']],
        q: [['Dora 決定點樣？', '縮短之後會刊登', '唔好呢篇文章', '一個字都唔改', 7], ['佢叫 Kit 刪咗邊部分？', '頭三段', '爸爸外套嗰句', '成個故事', 3], ['點解唔使解釋嗰隻雀？', '讀者自己會明白', '雀唔重要', '字數太少', 5]] },
      { k: 'feat', t: '熄燈嘅村', from: 'THE SLOW MAGAZINE', head: 'The Village That Turned Off Its Lights', sub: 'Four hundred people voted for darkness. What they got back surprised them.', by: 'Tessa Quill', pic: 'nightv', pull: 'We had forgotten that the sky was there.', b: `
M As the sun sets over Harrow Fell,|S nobody|V reaches|A for a switch.=太陽喺 Harrow Fell 落山，冇人伸手開燈。
S The street lamps|V went off|M six years ago|- and|V have never come|A back|A on.=街燈六年前熄咗，之後再冇亮過。
S It|V began|M as an argument about money.|S The village|V could not pay|O the electricity bill.=件事由錢開始：條村俾唔起電費。
S Some people|V *warned* that|O there would be thieves.|S Others|V feared|O broken legs.=有人警告會有賊仔，都有人驚跌斷腳。
S The vote|V was|C close:|O 212 to 188.=投票好接近：212 對 188。

S The first week|V was|C miserable.|S People|V stayed|A in|- and|V *complained*.=第一個星期好難捱，人人留喺屋企抱怨。
- Then,|M one clear night,|S a boy called Finn|V ran|A down the road|V shouting|O that the sky was broken.=後來一個晴朗嘅夜晚，一個叫 Finn 嘅男仔沿路跑，大叫天空裂開咗。
S It|V was|C the Milky Way.|S He|V was|C nine,|- and|S he|V had never seen|O it.=嗰個係銀河。佢九歲，從來冇見過。
S Two hundred people|V stood|A in the lane in their slippers.|S Nobody|V spoke.=二百人着住拖鞋企喺小巷，冇人講嘢。

- Since then,|S other things|V have come|A back,|A such as owls, moths and glow-worms.=從此，其他嘢都返嚟咗，例如貓頭鷹、飛蛾同螢火蟲。
S There|V have been|C no more thefts than before.|S As for legs,|S one ankle.=偷竊冇比以前多。至於腳，只傷過一隻腳踝。
S Visitors|V come|N to look up.|S The inn, once empty,|V is|C *fully booked* until March.=遊客嚟擔高頭望天，以前吉住嘅旅館，三月之前全部訂滿。
S A lighting company|V offered|I them|O new lamps for free.|S The village|V thanked|O them|- and|V said|O no.=一間照明公司願意免費送新街燈，村民道謝，跟住推辭咗。
- "We|V had forgotten|N that the sky was there,"|S an old farmer|V told|I me,|M as though he were talking about a friend.=「我哋唔記得咗天空喺嗰度。」一個老農夫同我話，好似喺講一個老朋友。`,
        w: [['warned', 24, ['警告', '保證', '唱歌'], 'there would be thieves|feared', '話會有賊仔，同 feared 排喺一齊：警告。'], ['complained', 28, ['抱怨', '慶祝', '跳舞'], 'miserable', '日子難捱，留喺屋企……：抱怨。'], ['fully booked', 5, ['全部訂滿', '全係書', '閂門咗'], 'once empty', '以前空，而家相反：滿咗。book 係預訂。']],
        q: [['條村點解熄燈？', '初初係俾唔起電費', '想睇星', '有太多賊仔', 2], ['Finn 見到咗乜嘢？', '銀河', '火災', '賊仔', 7], ['村民最後點樣睇黑夜？', '捨唔得將燈開返嚟', '想快啲裝新燈', '決定搬走', 12]] }
    ],
    pl: { t: '文藝長句', from: 'THE SLOW MAGAZINE', tip: ['先換字，再睇畫面', '作家鍾意用少見嘅字。換成平常字，畫面就出嚟咗；之後再睇原句，你會明白佢點解揀嗰個字。'], s: [
      ['He {beheld|saw} the {vast|very big} sea and was {overcome with|filled with} joy.', '佢見到遼闊嘅大海，充滿喜悅。', '佢見到大海，心情點樣？', ['非常開心', '好驚', '覺得悶'], 'overcome 係俾心情淹沒咗。'],
      ['The house had {fallen into disrepair|become broken and old} {in the wake of|after} the war.', '戰後，屋變得破破爛爛。', '屋幾時開始變壞？', ['戰爭之後', '建好嗰日', '戰爭之前'], 'in the wake of 係「跟喺後面」。'],
      ['She {harboured a lifelong resentment|was angry all her life} {towards|with} her brother.', '佢一世都怨恨弟弟。', '佢對弟弟點樣？', ['一直嬲', '好疼佢', '唔認識佢'], 'harbour 係海港：將怒氣停泊喺心入面。'],
      ['His {demeanour|way of acting} {betrayed|showed} no {trace|sign} of fear.', '由佢嘅舉止睇唔出少少恐懼。', '佢睇落驚唔驚？', ['睇唔出驚', '好驚', '正喺度喊'], 'betray 係出賣：樣冇「出賣」佢。'],
      ['The news {elicited|got} a {muted|quiet} {response|answer} from the crowd.', '羣眾對消息反應冷淡。', '大家聽到消息，點樣？', ['冇乜嘢反應', '大聲歡呼', '全部走咗'], 'mute 係靜音，電話上都有呢個字。'],
      ['{Had it not been for|Without} her {candour|honest words}, we {would have remained in ignorance|would never have known}.', '要唔係佢坦白，我哋永遠唔會知。', '我哋點解知咗？', ['因為佢坦白講出嚟', '因為睇咗報紙', '因為佢唔記得咗'], 'candour 係坦白，ignorance 係唔知。']] },
    cl: { t: '圖書館嘅櫈', head: 'The Chair by the Window', from: 'THE SLOW MAGAZINE', pic: 'chair book', tip: ['作者暗示，定係自己估？', '長文章會留白俾你想像。不過先分清楚：邊啲寫咗出嚟，邊啲係你補上去嘅。'], b: `
Every weekday for eleven years, a man in a grey hat sat in the chair by the library window.=十一年嚟，平日每日都有一個戴灰帽嘅男人坐喺圖書館窗邊嘅櫈上。
He always read the same book, and he never borrowed it.=佢成日睇同一本書，從來冇借走。
The staff called him Mr Tuesday, although he came on other days too.=職員叫佢星期二先生，雖然佢其他日子都會嚟。
One morning in May, the chair was empty.=五月一個朝早，櫈空咗。

A week later, a young woman came to the desk with a grey hat in her hand.=一個星期後，一個後生女人攞住灰帽嚟到櫃枱。
She asked if she could sit there for a while.=佢問可唔可以喺嗰度坐一陣。
Nobody has moved the chair since.=從此冇人移動過嗰張櫈。`,
      s: [
        ['The man came only on Tuesdays.', '嗰個男人只喺星期二嚟。', 'n', 2, '佢其他日子都嚟：on other days too。'],
        ['He never took the book home.', '佢從來冇將書帶返屋企。', 'y', 1, 'never borrowed it：冇借過。'],
        ['The man has died.', '嗰個男人死咗。', 'u', -1, '睇落好好似，不過作者冇寫出嚟，留俾你想。'],
        ['The young woman is his daughter.', '嗰個後生女人係佢嘅女。', 'u', -1, '淨係講佢攞住灰帽，冇講係邊個。'],
        ['She wanted to sit in his chair.', '佢想坐佢嘅櫈。', 'y', 5, 'asked if she could sit there：佢問可唔可以坐。'],
        ['The library threw the chair away.', '圖書館張櫈唔見咗。', 'n', 6, 'Nobody has moved the chair：櫈一直喺原位。']] },
    cu: { t: '剪一段文章', head: 'What the Tide Taught Me', from: 'THE SLOW MAGAZINE', pic: 'wave pen', tip: ['最後一課：自己做編輯', '作者嘅重點，通常係：發生咗乜嘢、佢點樣想、佢之後點樣做。靚嘅細節可以剪，意思仍然喺。'], b: `
When I lost my job at fifty, I moved to a hut by the sea.=五十歲冇咗工作，我搬去海邊一間細屋。
The hut was blue, or had been once, and smelled of rope.=細屋係藍色嘅，或者曾經係，仲有繩子嘅氣味。
Every day I watched the tide go out, and every day it came back.=每日我望住潮水退去，每日佢又返嚟。
Gulls, like angry waiters, shouted at me from the roof.=海鷗好似嬲嘅侍應，喺屋頂向我大叫。
Slowly I understood that being empty is not the same as being finished.=慢慢我明白，空咗唔等於完咗。
My sister sent me socks, three pairs, all of them green.=姐姐寄咗襪子俾我，三雙，全部係綠色。
At times it rained so hard that I read the same page all day.=有時雨大得我成日都喺睇同一頁。`,
      k: [0, 2, 4], r: { 1: '細節', 3: '比喻', 5: '題外話', 6: '細節' },
      sum: [['After losing a job, the writer learned from the sea that things come back.', '失業之後，作者由大海學到：失去嘅會再返嚟。'], ['The writer moved because he liked blue huts.', '佢搬走係因為冇咗工作。'], ['It rains a lot by the sea.', '落雨只係細節。']] },
    wd: [
      { n: '將意思連起嚟', w: ['eventually|D|最後；終於|Eventually, he found his keys.|最後佢搵到鎖匙。', 'thus|D|所以|The road was closed; thus we walked.|道路封咗，所以我哋步行。', 'rather than|I|而唔係|We walked rather than drove.|我哋行路，而唔係揸車。', 'likewise|D|同樣地|He smiled, and she did likewise.|佢笑咗，佢都一樣。', 'in contrast|D|相反地|In contrast, the north is dry.|相反，北部好乾燥。', 'to some extent|D|某程度上|I agree with you to some extent.|某程度上我同意你。', 'admittedly|D|要承認|Admittedly, it is expensive.|要承認，佢好貴。', 'so to speak|D|可以咁樣講|He is, so to speak, the captain.|可以咁樣講，佢就係隊長。'] },
      { n: '描寫人', w: ['humble|C|謙虛|She is famous but humble.|佢好有名，但好謙虛。', 'ambitious|C|有野心|He is young and ambitious.|佢後生，有野心。', 'sensitive|C|敏感|My skin is sensitive to the sun.|我嘅皮膚對陽光敏感。', 'witty|C|機智風趣|His letters are witty.|佢嘅信好風趣。', 'wrinkled|C|滿佈皺紋|She held my hand in her wrinkled hand.|佢用滿佈皺紋嘅手揸住我。', 'restless|C|坐立不安|The children grew restless.|班細路開始坐立不安。', 'gentle|C|溫柔|He has a gentle voice.|佢聲好溫柔。', 'outspoken|C|直言嘅|She is an outspoken critic.|佢係個直言嘅評論人。'] },
      { n: '描寫地方', w: ['valley|A|山谷|A river runs through the valley.|一條河流過山谷。', 'horizon|A|地平線|A ship appeared on the horizon.|地平線上出現一艘船。', 'misty|C|有薄霧嘅|The hills were misty at dawn.|清早山上有薄霧。', 'deserted|C|空無一人|The beach was deserted.|沙灘空無一人。', 'gloomy|C|陰暗|It was a gloomy old house.|嗰個係一間陰暗嘅老屋。', 'picturesque|C|風景如畫|They live in a picturesque village.|佢哋住喺風景如畫嘅村。', 'bustling|C|熱鬧|The market is bustling by six.|六點市場已經好熱鬧。', 'silence|O|寂靜|A bell broke the silence.|鐘聲打破咗寂靜。'] },
      { n: '作者點樣想', w: ['emphasise|V|強調|She emphasised the need for sleep.|佢強調瞓眠好重要。', 'imply|V|暗示|Are you implying that I lied?|你喺暗示我講大話嗎？', 'reluctant|C|唔情願|He was reluctant to leave.|佢唔情願離開。', 'sympathy|O|同情|I have no sympathy for him.|我唔同情佢。', 'biased|C|有偏見|The report is biased.|嗰份報告有偏見。', 'moving|C|感人|It is a moving story.|嗰個係個感人嘅故事。', 'irony|S|諷刺；反話|The irony is that he hates books.|諷刺嘅係，佢憎書。', 'viewpoint|O|觀點|Try to see her viewpoint.|試吓由佢嘅觀點睇。'] }
    ]
  });
})(window.ENG_ROUTE);
