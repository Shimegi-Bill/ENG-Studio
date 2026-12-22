/* ENG Studio 學習路線（第 2 部分教材）：6 站、估字 6 招、閱讀 30 篇、測試閱讀 2 篇、字庫 24 組
   全部文章、例句、解釋都係原創；人名、公司、電話都係虛構。

   閱讀 body 一行一句：  講者>角色 英文|角色 英文=中文
   - 角色同 data.js 一樣（S V O I C A N D M），- ＝連接字、招呼（冇顏色）
   - *字*  ＝要估嘅生字；空行＝分段；講者淨係對話同短訊先有（A 對方，B 你）
   w 估字：[字, 第幾招, [啱, 錯, 錯], 提示（文中原文，用 | 分開）, 解釋]
   q 問題：[問題, 啱, 錯, 錯, 答案喺第幾句（由 0 數起）]
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序 */
window.ENG_ROUTE = {
  goal: '睇得明英文 email、對話同文章',
  stations: [
    { n: '短訊', can: '收到英文短訊，知道人哋想你做乜。', st: [1, 2], art: 's1',
      more: ['分得出邊個遲到、喺邊度等', '攞包裹、睇醫生嘅通知睇得明', '認得出騙案短訊'] },
    { n: '告示', can: '行到邊都睇得明英文牌同通告。', st: [3, 4], art: 's2',
      more: ['知道幾時開門、點解閂門', '火車改咗月台、遲咗幾耐', '停水、改路要點準備'] },
    { n: '對話', can: '聽到、睇到對話，知道對方問緊乜。', st: [5, 6], art: 's3',
      more: ['酒店入住、餐廳落單', '同醫生講邊度唔舒服', '打電話搵人整嘢'] },
    { n: 'Email', can: '打開英文 email，搵到重點同要做嘅事。', st: [7, 8], art: 's4',
      more: ['老細幾時要、要啲乜', '見工、訂房要帶乜', '退錢、改期點揀'] },
    { n: '通知信', can: '長句長信都拆得開，唔會漏咗條款。', st: [9], art: 's5',
      more: ['欠幾多錢、幾時截止', '邊個先有得做', '改航班、維修有乜選擇'] },
    { n: '文章', can: '睇完一篇短文，講得返佢想講乜。', st: [10], art: 's6',
      more: ['一段段搵大意', '分得出原因、結果同例外', '唔識嘅字，知道跳過定停低'] }
  ],

  /* ───── 估字 6 招（每站一招，每招兩課） ───── */
  tricks: [
    { n: '熟口熟面', idea: '讀出聲聽吓，好多英文你一早識。數字、人名、時間都係線索。',
      ex: ['We have *tuna* sandwiches.', '讀出聲：tuna ＝ 吞拿魚。', 'sandwiches'],
      l: [
        { n: '讀出聲', s: [
          ['Do you want *toast* or noodles?', '你要多士定麵？', ['多士', '白飯', '湯'], 'noodles', 'toast 讀出嚟就係「多士」，同麵一樣係食嘅。'],
          ['This *sofa* is too big for my room.', '呢張梳化放我間房太大。', ['梳化', '衫', '電話'], 'my room', 'sofa ＝「梳化」。放喺房入面，又會太大。'],
          ['I would like a *salad* and a coffee.', '我想要一個沙律同一杯咖啡。', ['沙律', '袋', '位'], 'a coffee', 'salad ＝「沙律」。同咖啡一齊叫，即係食嘅。'],
          ['The hotel has a *buffet* on Sundays.', '間酒店逢星期日有布菲。', ['布菲', '泳池', '會議'], 'hotel', 'buffet 讀出嚟係「布菲」。'],
          ['He ran a *marathon* last year.', '佢舊年跑咗一個馬拉松。', ['馬拉松', '公司', '車站'], 'ran', 'marathon ＝「馬拉松」，前面 ran 係「跑」。'],
          ['She put *cheese* on the bread.', '佢放咗芝士喺麵包上面。', ['芝士', '匙羹', '錢'], 'bread', 'cheese ＝「芝士」。放喺麵包上面嘅，多數係食嘅。']
        ] },
        { n: '數字、人名先', s: [
          ['Flat 12B, 2 bedrooms, $15,000 a month. *Vacant* now.', '12B 室，兩房，每月 $15,000。而家吉屋。', ['冇人住，可以即刻搬入', '有人住緊', '已經賣咗'], '$15,000 a month|now', '有單位、有月租，即係放租。寫「而家…」，即係可以搬入。'],
          ['Dr. Lee, Tuesday, 3:15 p.m. *No food* after midnight.', '李醫生，星期二下午 3 點 15 分。半夜之後唔好食嘢。', ['唔好食嘢', '記得食藥', '早啲嚟'], 'Dr. Lee|after midnight', 'Dr. ＝醫生。睇醫生之前，成日要空肚。'],
          ['Flight 208 to Tokyo, Gate 14. *Boarding* 10:20.', '208 航班去東京，14 號閘口，10 點 20 分登機。', ['登機', '落機', '食飯'], 'Flight 208|Gate 14|10:20', '有航班、有閘口、有時間，就係幾點上機。'],
          ['Lunch set $58. Hot drinks *included*. Cold drinks $6 more.', '午餐 $58，包熱飲，凍飲加 $6。', ['已經包埋', '賣晒', '要另外俾錢'], 'Cold drinks $6 more', '凍飲先要加錢，即係熱飲包埋。'],
          ['Size M, 100% *cotton*, $199.', '中碼，100% 純棉，$199。', ['棉', '紅色', '日本製'], 'Size M|100%', '有尺碼，即係衫。100% 後面多數係布料。'],
          ['Open Monday to Friday. *Closed* on public holidays.', '星期一至五開。公眾假期休息。', ['唔開門', '平啲', '開耐啲'], 'Open Monday to Friday', '前面講幾時開，後面講例外：假期唔開。']
        ] }
      ] },
    { n: '拆字', idea: '長字多數係幾件砌埋。認得中間嗰件，就估到成個字。',
      ex: ['The box is *unopened*.', 'un（未）＋ open（開）＋ ed ＝ 未開過。', ''],
      l: [
        { n: '前面加件', s: [
          ['The door is *unlocked*. You can go in.', '度門冇鎖，你可以入去。', ['冇鎖', '鎖實咗', '壞咗'], 'You can go in', 'un（唔、未）＋ locked（鎖）＝冇鎖。'],
          ['Please *rewrite* your name. I can\'t read it.', '請再寫一次你個名，我睇唔到。', ['再寫一次', '讀出嚟', '刪走'], 'I can\'t read it', 're（再）＋ write（寫）＝再寫。'],
          ['I *dislike* coffee, so I drink tea.', '我唔鍾意咖啡，所以飲茶。', ['唔鍾意', '好鍾意', '成日飲'], 'so I drink tea', 'dis（唔）＋ like（鍾意）＝唔鍾意。'],
          ['This is a *non-smoking* room.', '呢間係不吸煙房。', ['唔准食煙', '食煙專用', '好大煙'], 'room', 'non（唔係）＋ smoking（食煙）＝不吸煙。'],
          ['Please *prepay* before you sit down.', '請坐低之前先俾錢。', ['先俾錢', '遲啲先俾', '唔使俾錢'], 'before you sit down', 'pre（預先）＋ pay（俾錢）＝先俾錢。'],
          ['The address is *incorrect*. Please check it again.', '個地址唔啱，請再睇一次。', ['唔啱', '啱晒', '好遠'], 'check it again', 'in（唔）＋ correct（啱）＝唔啱。']
        ] },
        { n: '後面加件', s: [
          ['The *cleaner* comes every morning.', '清潔工每朝嚟。', ['清潔工', '乾淨嘅房', '洗衣機'], 'comes every morning', 'clean（清潔）＋ er（做嘅人）＝清潔工。'],
          ['This phone is *useless*. It can\'t call anyone.', '呢部電話冇用，打唔到俾人。', ['冇用', '好用', '好貴'], 'It can\'t call anyone', 'use（用）＋ less（冇）＝冇用。'],
          ['Be *careful*. The floor is wet.', '小心，地下濕。', ['小心', '快啲', '開心'], 'The floor is wet', 'care（留神）＋ ful（充滿）＝小心。'],
          ['This bag is *washable*. You can put it in the machine.', '呢個袋洗得，可以放入洗衣機。', ['洗得', '唔洗得', '用完即棄'], 'put it in the machine', 'wash（洗）＋ able（可以）＝洗得。'],
          ['Your *payment* is late. Please send $300 today.', '你遲咗俾錢，請今日寄 $300。', ['要俾嘅錢', '包裹', '朋友'], 'send $300', 'pay（俾錢）＋ ment（變做一樣嘢）＝款項。'],
          ['I bring my own food in a *lunchbox*.', '我用飯盒帶自己啲嘢食。', ['飯盒', '餐廳', '午餐時間'], 'food in a', 'lunch（午餐）＋ box（盒）＝飯盒。']
        ] }
      ] },
    { n: '睇位置', idea: '一個字企喺邊個位，已經話你知佢係人、係動作、定係樣。',
      ex: ['The *zib* is on the table.', '唔使識 zib：前面有 The，後面有 is，佢一定係一樣嘢。', 'The|is'],
      l: [
        { n: '係嘢、係動作、係樣', s: [
          ['The *janitor* is in the kitchen.', '個清潔工喺廚房。', ['一個人或者一樣嘢', '一個動作', '一個樣'], 'The|is', '前面有 The，後面有 is，企喺主角位。（janitor ＝清潔工）'],
          ['She *mopped* the floor.', '佢拖咗地。', ['一個動作', '一個人或者一樣嘢', '一個樣'], 'She|the floor', '主角同對象中間，就係動詞位，仲有 ed。（mopped ＝拖咗地）'],
          ['The soup is *bland*.', '啲湯冇味。', ['一個樣', '一個動作', '一個人或者一樣嘢'], 'is', 'is 後面就係「點樣」。（bland ＝冇味）'],
          ['He gave me a *stapler*.', '佢俾咗個釘書機我。', ['一個人或者一樣嘢', '一個樣', '一個動作'], 'gave me a', 'a 後面跟一樣嘢，而且係俾得人嘅。（stapler ＝釘書機）'],
          ['They *demolished* the old building.', '佢哋拆咗棟舊樓。', ['一個動作', '一個樣', '一個人或者一樣嘢'], 'They|the old building', '主角後面、對象前面，有 ed。（demolished ＝拆咗）'],
          ['I feel *dizzy*.', '我覺得頭暈。', ['一個樣', '一個人或者一樣嘢', '一個動作'], 'feel', 'feel 後面講感覺點樣。（dizzy ＝頭暈）']
        ] },
        { n: '睇佢同邊個一齊', s: [
          ['He ate three *dumplings*.', '佢食咗三隻餃子。', ['餃子', '櫈', '朋友'], 'ate three', 'ate ＝食咗，後面一定係食得嘅嘢。'],
          ['She is wearing a grey *cardigan*.', '佢著住件灰色冷外套。', ['一件衫', '一隻狗', '一間房'], 'wearing', 'wearing ＝著住，後面係著得嘅嘢。'],
          ['Turn off the *stove* after you cook.', '煮完嘢記得熄爐。', ['爐', '電視', '水喉'], 'Turn off|cook', '煮嘢之後要熄嘅，就係爐。'],
          ['She *poured* the tea into the cup.', '佢將啲茶斟入杯。', ['斟', '買', '洗'], 'the tea into the cup', '將茶由一度去到杯入面，就係斟。'],
          ['The *pilot* said we will land at six.', '機師話我哋六點降落。', ['機師', '廚師', '醫生'], 'land', '會講幾點 land（降落），就係揸飛機嗰個。'],
          ['He *whispered*, so nobody else heard him.', '佢細細聲講，所以冇其他人聽到。', ['細細聲講', '大聲嗌', '行得好快'], 'nobody else heard him', '冇人聽到，即係好細聲。']
        ] }
      ] },
    { n: '路牌字', idea: 'but、so、because 呢啲細字係路牌：話你知下一句轉彎定直去。',
      ex: ['I am rich, but he is *poor*.', 'but ＝轉彎，後面同前面相反：佢窮。', 'rich|but'],
      l: [
        { n: '轉彎：but、however', s: [
          ['The room is dark at night, but it is *bright* in the morning.', '間房夜晚好暗，但係朝早好光。', ['光猛', '好暗', '好細'], 'dark|but', 'but 之後相反：dark（暗）對 bright（光）。'],
          ['He has a lot of money. However, his brother is *broke*.', '佢好有錢，不過佢細佬冇晒錢。', ['冇錢', '好有錢', '好高'], 'a lot of money|However', 'However ＝不過，後面相反。'],
          ['Although she is eighty, she is still *energetic*.', '雖然佢八十歲，但係仲好有精力。', ['好有精力', '好攰', '好老'], 'Although|eighty|still', 'Although ＝雖然，後半句同你預期嘅相反。'],
          ['The lift is broken. Take the *escalator* instead.', '部𨋢壞咗，改搭扶手電梯。', ['扶手電梯', '的士', '壞咗嘅𨋢'], 'lift|instead', 'instead ＝改用另一樣，都係可以上落樓嘅嘢。'],
          ['My old phone was heavy, but this one is *light*.', '我部舊電話好重，但係呢部好輕。', ['輕', '一盞燈', '重'], 'heavy|but', 'light 唔淨係「燈」。同 heavy（重）相反，就係輕。'],
          ['Everyone was talking, but she stayed *silent*.', '人人都講緊嘢，但係佢冇出聲。', ['冇出聲', '講個不停', '好開心'], 'talking|but', '人人講嘢，佢相反：靜。']
        ] },
        { n: '因果：because、so', s: [
          ['I was *exhausted* because I worked all night.', '我攰到死，因為做咗成晚嘢。', ['攰到死', '好精神', '好肚餓'], 'because I worked all night', '因為做咗成晚嘢，結果就係好攰。'],
          ['It was *freezing*, so I put on two coats.', '凍到死，所以我著咗兩件褸。', ['凍到死', '熱到死', '落緊雨'], 'so I put on two coats', '所以著兩件褸，原因就係凍。'],
          ['The road was *blocked*, so we had to walk.', '條路塞住晒，所以我哋要行路。', ['塞住行唔到車', '好闊', '好新'], 'so we had to walk', '所以要行路，即係車過唔到。'],
          ['He was *fired* because he was late every day.', '佢俾人炒咗，因為日日遲到。', ['俾人炒咗', '升咗職', '著咗火'], 'because he was late every day', '日日遲到嘅結果，唔會係升職。'],
          ['There is cold water here if you are *thirsty*.', '如果你口渴，呢度有凍水。', ['口渴', '眼瞓', '肚餓'], 'water|if', '乜情況要飲水？口渴。'],
          ['She is *furious* because you broke her phone.', '佢好嬲，因為你整爛咗佢部電話。', ['好嬲', '好開心', '好緊張'], 'because you broke her phone', '俾人整爛電話，就會好嬲。']
        ] }
      ] },
    { n: '隔籬有答案', idea: '作者怕你唔識，成日喺隔籬解釋埋：逗號、括號、such as、which means。',
      ex: ['He is an *orphan*. He has no parents.', '第二句就係解釋：冇父母，即係孤兒。', 'He has no parents'],
      l: [
        { n: '解釋喺隔籬', s: [
          ['We sell *stationery*, such as pens and paper.', '我哋賣文具，例如筆同紙。', ['文具', '生果', '車站'], 'such as pens and paper', 'such as ＝例如。筆同紙都係文具。'],
          ['She is a *vet*, a doctor for animals.', '佢係獸醫，即係醫動物嘅醫生。', ['獸醫', '老師', '病人'], 'a doctor for animals', '逗號後面就係解釋。'],
          ['Pay the *fare* (the money for the ride) here.', '喺呢度俾車費。', ['車費', '房租', '電費'], 'the money for the ride', '括號入面就係解釋：搭車嘅錢。'],
          ['It is a *direct* flight, which means you don\'t change planes.', '係直航，即係唔使轉機。', ['直航，唔使轉機', '要轉機', '好貴'], 'which means|don\'t change planes', 'which means ＝即係。'],
          ['He is *bilingual*. He speaks Chinese and English.', '佢識兩種語言，識講中文同英文。', ['識兩種語言', '好大聲', '好高'], 'speaks Chinese and English', '下一句就係解釋。'],
          ['Keep your *valuables* with you: money, phone and passport.', '貴重嘢隨身帶住：錢、電話同護照。', ['貴重嘢', '衫', '垃圾'], 'money, phone and passport', '冒號後面列出嚟嘅，就係例子。']
        ] },
        { n: '用常識', s: [
          ['An *ambulance* took him to the hospital.', '救護車送咗佢去醫院。', ['救護車', '巴士', '飛機'], 'to the hospital', '送人去醫院嘅車。'],
          ['She blew out the *candles* on her birthday cake.', '佢吹熄咗生日蛋糕上面啲蠟燭。', ['蠟燭', '花', '名'], 'blew out|birthday cake', '生日蛋糕上面，要吹嘅嘢。'],
          ['He cut his finger, so he put on a *plaster*.', '佢整親手指，所以貼咗塊膠布。', ['膠布', '帽', '鞋'], 'cut his finger', '整親手指之後會貼嘅嘢。'],
          ['Add some *salt* if the soup has no taste.', '如果啲湯冇味，就加啲鹽。', ['鹽', '水', '冰'], 'the soup has no taste', '湯冇味，會加鹽。'],
          ['The baby fell asleep in the *stroller* while we walked.', '我哋行行吓，BB 喺嬰兒車瞓著咗。', ['嬰兒車', '廚房', '課室'], 'baby|while we walked', '一路行，BB 一路瞓，就係坐緊嬰兒車。'],
          ['I dropped the glass and it *shattered*.', '我跌咗隻杯，佢碎晒。', ['碎晒', '變乾淨', '唔見咗'], 'dropped the glass', '玻璃杯跌落地會點？']
        ] }
      ] },
    { n: '跳過定停低', idea: '唔識嘅字唔使個個理。問自己：冇咗佢，我仲知唔知要做乜？',
      ex: ['The *gorgeous* cafe closes at five.', '你想知幾點閂門：five。gorgeous（靚）可以跳過。', 'closes at five'],
      l: [
        { n: '使唔使理', two: 1, s: [
          ['The *magnificent* hotel is next to the station.', '間宏偉嘅酒店喺車站隔籬。', ['跳過都得', '要停低估'], 'next to the station', '你想知酒店喺邊，答案係車站隔籬。magnificent（宏偉）淨係讚佢。'],
          ['Do not drink this. It is *poisonous*.', '唔好飲呢樣嘢，有毒。', ['要停低估', '跳過都得'], 'Do not drink this', '叫你唔好飲嘅原因，緊要。（poisonous ＝有毒）'],
          ['We *sincerely* thank you for your help.', '我哋衷心多謝你幫手。', ['跳過都得', '要停低估'], 'thank you for your help', '客氣說話，知道係多謝就夠。（sincerely ＝衷心）'],
          ['Your room is *unavailable* tonight.', '你間房今晚冇得用。', ['要停低估', '跳過都得'], 'Your room|tonight', 'is 後面就係重點：你間房今晚點樣？（unavailable ＝冇得用）'],
          ['Meet me at the *rear* door at six.', '六點喺後門等我。', ['要停低估', '跳過都得'], 'door at six', '去錯門就搵唔到人。（rear ＝後面）'],
          ['It was an *absolutely* great film.', '套戲真係好好睇。', ['跳過都得', '要停低估'], 'great film', 'great 已經講晒。absolutely 淨係加強語氣。']
        ] },
        { n: '六招一齊用', s: [
          ['The lift is *out of order*, so please use the stairs.', '部𨋢壞咗，請行樓梯。', ['壞咗', '好快', '喺嗰邊'], 'so please use the stairs', '路牌字 so：所以要行樓梯，即係𨋢用唔到。'],
          ['Staff only. This area is *restricted*.', '只准員工入。呢度閒人免進。', ['唔係人人入得', '好靚', '好多人'], 'Staff only', '隔籬有答案：只准員工。'],
          ['I can\'t *afford* this bag. It costs two months\' pay.', '我買唔起呢個袋，要兩個月人工。', ['買得起', '搵到', '賣出'], 'can\'t|costs two months\' pay', 'can\'t ＋ 太貴，即係買唔起。'],
          ['We are *understaffed*. Three workers left last week.', '我哋唔夠人手，上星期走咗三個。', ['唔夠人手', '太多人', '好開心'], 'Three workers left', '拆字：under（低過）＋ staff（員工）＝人手唔夠。'],
          ['This ticket is *non-refundable*. You cannot get your money back.', '呢張飛唔退得錢。', ['唔退得錢', '可以退錢', '唔使錢'], 'cannot get your money back', '拆字加隔籬：non（唔）＋ refund（退錢）＋ able（得）。'],
          ['He is *reluctant* to go, but his wife really wants to.', '佢唔係好想去，但係佢老婆好想。', ['唔係好想', '好想', '已經去咗'], 'but|really wants to', '路牌字 but：老婆好想去，佢就相反。']
        ] }
      ] }
  ],

  /* ───── 閱讀：每站 4 篇＋過關 1 篇 ───── */
  texts: [
    [ // 第 1 站 短訊
      { k: 'sms', t: '我遲少少', who: 'Amy', pic: 'phone clock', b: `
A>S I|V am|C *running late*.=我會遲到。
A>S The bus|V is|C very slow|M today.=今日架巴士好慢。
B>- No problem.=冇問題。
B>S I|V am|A at the *entrance*,|A next to the lift.=我喺入口，𨋢隔籬。
A>V Is|S the restaurant|C full?=餐廳滿咗未？
B>S It|V is|C busy,|- but|S our table|V is|C *reserved*.=好多人，但係我哋張枱留咗。
A>- Great!|S I|V will be|A there|M in ten minutes.=好！我十分鐘後到。`,
        w: [['running late', 5, ['會遲到', '跑緊步', '好早到'], 'The bus is very slow|in ten minutes', '下一句就解釋：巴士好慢，十分鐘後先到。'],
          ['entrance', 5, ['入口', '餐牌', '老闆'], 'at the|next to the lift', '佢企喺度等你，喺𨋢隔籬，係一個地方。'],
          ['reserved', 4, ['留咗位', '壞咗', '俾人坐咗'], 'busy, but', 'but ＝轉彎：雖然多人，但係我哋冇問題。']],
        q: [['Amy 想講乜？', '佢會遲到', '佢唔嚟喇', '佢搵唔到餐廳', 0], ['你喺邊度等佢？', '入口，𨋢隔籬', '巴士上面', '餐廳入面張枱', 3], ['餐廳仲有冇位？', '有，張枱留咗', '冇，坐滿晒', '要等十分鐘', 5]] },
      { k: 'sms', t: '有嘢攞', who: 'QuickBox', one: 1, pic: 'box shop', b: `
A>S Your *parcel*|V is|A at our shop.=你個包裹喺我哋舖頭。
A>S The shop|V is|C open|M from 9 a.m. to 8 p.m.=舖頭朝早 9 點至夜晚 8 點開。
A>V Please bring|O your phone|- and|O this *code*: 4821.=請帶電話同呢個號碼：4821。
A>S We|V will keep|O it|M for seven days.=我哋會留七日。
A>M After that,|S it|V goes|A back to the *sender*.=之後會退返俾寄件人。`,
        w: [['parcel', 5, ['包裹', '電費單', '老闆'], 'at our shop|keep it', '放喺舖頭，要你去攞，會幫你留七日。'],
          ['code', 1, ['號碼', '身份證', '鎖匙'], '4821', '後面就係 4821：一串數字。'],
          ['sender', 2, ['寄件人', '收件人', '舖頭'], 'goes back', 'send（寄）＋ er（做嘅人）＝寄件人。']],
        q: [['呢個短訊想你做乜？', '去舖頭攞包裹', '寄包裹俾人', '打電話投訴', 0], ['要帶乜？', '電話同號碼', '身份證同錢', '張收據', 2], ['過咗七日會點？', '退返俾寄件人', '再送多次', '要加錢', 4]] },
      { k: 'sms', t: '轉咗房開會', who: 'Boss', pic: 'boss clock', b: `
A>- Hi Ben,|S the meeting|V is|A in Room 5 now.=Ben，個會而家改喺 5 號房。
A>S The *projector*|V is|C broken|A in Room 3.=3 號房部投影機壞咗。
A>V Please tell|O the team.=請話俾大家知。
B>- OK.|S Everyone|V is|A here|- *except*|S Kelly.=好。除咗 Kelly，人人都到咗。
B>S She|V is|C sick|M today.=佢今日病咗。
A>V Please start|M without me.=唔使等我，開始先。
A>S I|V am|C *stuck*|A in the car.|S The road|V is|C very busy.=我塞住喺車度，條路好多車。`,
        w: [['projector', 1, ['投影機', '老細', '餐牌'], 'broken|in Room 3', '讀出聲：開會房入面會壞嘅嘢，就係 projector（投影機）。'],
          ['except', 5, ['除咗', '同埋', '因為'], 'Everyone|She is sick', 'Kelly 病咗冇嚟，所以係「人人都到，除咗佢」。'],
          ['stuck', 5, ['塞住郁唔到', '瞓著咗', '到咗'], 'The road is very busy', '下一句解釋：條路好多車。']],
        q: [['老細想 Ben 做乜？', '通知大家轉咗房', '取消個會', '買新投影機', 2], ['點解要轉房？', '投影機壞咗', '間房太細', '有人用緊', 1], ['邊個未到？', 'Kelly 同老細', '淨係 Kelly', '冇人遲到', 6]] },
      { k: 'sms', t: '呢個短訊係咪真？', who: 'Sam', pic: 'card question', b: `
B>S I|V got|O this message:|- "Your bank card is *locked*.|- Click this link now."=我收到呢個短訊：「你張銀行卡鎖咗，即刻撳呢條連結。」
B>V Is|S it|C real?=係咪真㗎？
A>- No!|S It|V is|C a *scam*.=唔係！係騙案。
A>S They|V want|O your money.=佢哋想呃你錢。
A>S Banks|V never send|O links|M like this.=銀行從來唔會傳呢啲連結。
A>V *Delete*|O it|- and|V call|O the number|D on your card.=刪咗佢，打你張卡上面嗰個電話。`,
        w: [['locked', 2, ['鎖咗', '唔見咗', '整好咗'], 'bank card', 'lock（鎖）＋ ed ＝鎖咗，用唔到。'],
          ['scam', 5, ['騙案', '禮物', '銀行'], 'They want your money', '唔係真，佢哋想要你啲錢，即係呃人。'],
          ['Delete', 3, ['刪走', '撳入去', '傳俾朋友'], 'it and call', '係動詞位。假嘅短訊，應該刪走。']],
        q: [['Sam 叫你點做？', '刪走佢，打卡上面嘅電話', '快啲撳條連結', '傳俾朋友睇', 5], ['點解知道係假？', '銀行唔會傳呢啲連結', '啲英文有錯', '電話號碼太長', 4], ['假短訊話張卡點？', '鎖咗', '過咗期', '俾人偷咗', 0]] },
      { k: 'sms', t: '診所提你', who: 'City Clinic', one: 1, pic: 'clock plus', b: `
A>S Your *appointment*|V is|M at 3:15 p.m. tomorrow.=你約咗聽日下午 3 點 15 分。
A>V Please *arrive*|M ten minutes early.=請早十分鐘到。
A>V Do not eat|M for two hours|M before your visit.=睇醫生前兩個鐘唔好食嘢。
A>V Bring|O your ID card.=帶身份證。
A>M If you can't come,|V call|O us|M before 6 p.m. today.=如果嚟唔到，今日 6 點前打俾我哋。`,
        w: [['appointment', 5, ['約咗嘅時間', '藥', '賬單'], 'at 3:15 p.m. tomorrow', '後面有日子同時間，就係約咗嘅時間。'],
          ['arrive', 3, ['到', '走', '俾錢'], 'ten minutes early', '係動詞位，早十分鐘做：到。']],
        q: [['呢個短訊係乜？', '提你聽日睇醫生', '叫你俾錢', '診所搬咗', 0], ['你最遲幾點要到？', '3 點 05 分', '3 點 15 分', '6 點', 1], ['嚟唔到要點？', '今日 6 點前打電話', '聽日先打', '唔使理', 4]] }
    ],
    [ // 第 2 站 告示
      { k: 'notice', t: '舖頭暫停', head: 'CLOSED 1–3 MAY', pic: 'shop paint', b: `
S This shop|V is|C closed|M from 1 to 3 May.=本店 5 月 1 日至 3 日休息。
S We|V are *repairing*|O the floor.=我哋整緊地板。
V Please use|O our other shop|A at 12 Hill Road.=請去我哋喺 Hill Road 12 號嘅另一間舖。
S We|V will *reopen*|M on 4 May.=我哋 5 月 4 日重開。
S We|V are|C sorry|M for the *inconvenience*.=不便之處，敬請原諒。`,
        w: [['repairing', 5, ['整返好', '賣緊', '洗緊'], 'closed|the floor', '要閂門三日，對象係地板：整緊佢。'],
          ['reopen', 2, ['再開門', '搬走', '減價'], 'on 4 May', 're（再）＋ open（開）＝重開。'],
          ['inconvenience', 6, ['客氣說話：造成不便', '新地址', '價錢'], 'We are sorry', 'sorry for 後面多數係客氣說話。唔識都唔影響你做嘢。']],
        q: [['點解閂門？', '整地板', '老闆去旅行', '搬去第二度', 1], ['5 月 2 日想買嘢，去邊？', '12 Hill Road', '冇得買', '網上', 2], ['幾時開返？', '5 月 4 日', '5 月 3 日', '未知', 3]] },
      { k: 'notice', t: '火車遲咗', head: 'TRAIN NOTICE', pic: 'train clock', b: `
S The train|D to the airport|V is|C *delayed*.=去機場嘅火車延誤。
M Because of heavy rain,|S it|V will leave|M 40 minutes late.=因為大雨，會遲 40 分鐘開。
S The new time|V is|C 10:50.=新時間係 10 點 50 分。
V Go|A to *Platform* 6,|A not Platform 2.=去 6 號月台，唔係 2 號月台。
S *Passengers*|V can get|O free water|A at the ticket office.=乘客可以喺票務處攞免費水。`,
        w: [['delayed', 5, ['遲咗', '早咗', '取消咗'], '40 minutes late', '下一句就講：遲 40 分鐘開。'],
          ['Platform', 1, ['月台', '車票', '電話'], '6|2', '火車站入面有號碼，又要行去嘅地方。'],
          ['Passengers', 3, ['搭車嘅人', '職員', '行李'], 'can get free water|ticket', '主角位，攞到免費水嘅人：乘客。']],
        q: [['呢張告示最想講乜？', '去機場嘅火車遲咗，仲轉咗月台', '火車取消咗', '車票貴咗', 0], ['點解會遲？', '落大雨', '壞車', '太多人', 1], ['要去邊度搭車？', '6 號月台', '2 號月台', '票務處', 3]] },
      { k: 'notice', t: '大廈停水', head: 'NO WATER ON FRIDAY', pic: 'drop building', b: `
S There|V will be|O no water|A in this building|M on Friday,|M from 10 a.m. to 4 p.m.=星期五朝早 10 點至下午 4 點，本大廈停水。
S Workers|V will clean|O the water *tank*|A on the roof.=工人會清洗天台嘅水箱。
V Please *store*|O some water|M before Friday.=請喺星期五之前儲定啲水。
S The water|V may look|C brown|M at first.=開頭啲水可能係啡色。
V *Run*|O the tap|M for five minutes|- and|S it|V will be|C clear.=開住水喉五分鐘，水就會清。`,
        w: [['tank', 1, ['水箱', '廁所', '𨋢'], 'water|on the roof', '香港人都講「水 tank」。喺天台，裝水嘅。'],
          ['store', 3, ['儲起', '一間舖', '飲'], 'Please|some water', 'store 平時係「舖頭」，但係 Please 後面係動詞位：儲起。'],
          ['Run', 3, ['開住佢流', '跑步', '閂實'], 'the tap|for five minutes', '對象係水喉，唔係人跑：開住水喉。']],
        q: [['星期五幾時冇水？', '10 點至 4 點', '成日', '4 點之後', 0], ['星期五之前要做乜？', '儲定水', '洗水箱', '打電話俾管理處', 2], ['開返水見到啡色，點做？', '開住水喉五分鐘', '即刻投訴', '照飲', 4]] },
      { k: 'notice', t: '酒店守則', head: 'HOTEL INFORMATION', pic: 'bed wave', b: `
S Breakfast|V is|M from 7 to 10 a.m.|A on the second floor.=早餐朝早 7 點至 10 點，喺二樓。
V Show|O your room card|A at the door.=喺門口出示房卡。
S The pool|V is|C open|M until 9 p.m.=泳池開到夜晚 9 點。
V Do not run|A near the pool.|S The floor|V is|C *slippery*.=唔好喺池邊跑，地下好滑。
S *Towels*|V are|C free,|- but|V please return|O them|M after your swim.=毛巾免費，不過游完水請還返。
S *Checkout*|V is|M before 11 a.m.=朝早 11 點前退房。`,
        w: [['slippery', 5, ['好滑', '好靚', '好熱'], 'Do not run|floor', '唔好跑，因為地下點樣？會跣親。'],
          ['Towels', 5, ['毛巾', '早餐', '鞋'], 'after your swim|return them', '游完水要還嘅嘢。'],
          ['Checkout', 1, ['退房', '入住', '俾貼士'], 'before 11 a.m.', '去旅行成日聽到「check out」。']],
        q: [['去食早餐要帶乜？', '房卡', '毛巾', '錢', 1], ['毛巾要唔要錢？', '唔使，但係要還', '要', '可以帶走', 4], ['幾點之前要退房？', '朝早 11 點', '夜晚 9 點', '朝早 10 點', 5]] },
      { k: 'notice', t: '巴士站改位', head: 'BUS STOP NOTICE', pic: 'bus arrow', b: `
S Bus 12|V does not stop|A here|M from 3 to 9 June.=6 月 3 日至 9 日，12 號巴士唔停呢個站。
S The road|V is|C closed|M for *construction*.=條路因為工程封咗。
V Please use|O the *temporary* stop|A in front of the bank.=請用銀行門口嘅臨時站。
S It|V is|C a five-minute walk.=行路五分鐘。
S Bus 15|V stops|A here|M as usual.=15 號巴士照常停呢度。`,
        w: [['construction', 5, ['工程', '節日', '落雨'], 'The road is closed', '封路幾日嘅原因：做工程。'],
          ['temporary', 5, ['暫時嘅', '永遠嘅', '舊嘅'], 'from 3 to 9 June', '淨係用幾日，就係暫時。']],
        q: [['呢張告示同邊個有關？', '搭 12 號巴士嘅人', '搭 15 號巴士嘅人', '去銀行嘅人', 0], ['6 月 5 日搭 12 號要去邊？', '銀行門口', '呢個站', '搭唔到', 2], ['15 號巴士點？', '照停呢度', '都改咗', '停咗服務', 4]] }
    ],
    [ // 第 3 站 對話
      { k: 'talk', t: '酒店入住', who: '職員', av: 'staff', pic: 'bed key', b: `
A>- Good evening.|V Can|S I|V have|O your name, please?=晚安，請問貴姓？
B>- Chan.|S I|V have|O a *booking*|M for two nights.=姓陳，我訂咗兩晚。
A>- Thank you.|V Can|S you|V show|I me|O your passport?=多謝。可唔可以俾我睇你本護照？
A>S I|V also need|O a *deposit* of $500.=仲要收 $500 按金。
A>S You|V will get|O it|M back|M when you leave.=你走嗰陣會攞返。
B>- OK.|V Can|S you|V give|I me|O a *quiet* room?=好。可唔可以俾間靜啲嘅房我？
B>S Noise|V keeps|O me|C awake.=嘈嘅話我瞓唔著。
A>- Sure.|S Room 1208|V is|A far from the lift.=冇問題，1208 號房離𨋢好遠。`,
        w: [['booking', 1, ['預訂', '一本書', '朋友'], 'for two nights', '香港人講「book 房」。後面有「兩晚」。'],
          ['deposit', 5, ['按金', '貼士', '房租'], 'You will get it back', '下一句解釋：走嗰陣攞得返嘅錢。'],
          ['quiet', 5, ['靜', '大', '平'], 'Noise keeps me awake', '佢怕嘈，所以要靜嘅房。']],
        q: [['呢兩個人喺度做乜？', '辦入住', '退房', '訂機票', 1], ['$500 之後會點？', '走嗰陣攞返', '唔會還', '當貼士', 4], ['點解揀 1208？', '離𨋢遠，靜', '近𨋢，方便', '最平', 7]] },
      { k: 'talk', t: '餐廳落單', who: '侍應', av: 'staff', pic: 'plate steak', b: `
A>V Are|S you|C ready|N to order?=可以落單未？
B>O What|V do|S you|V *recommend*?=你推介乜？
A>S The fish|V is|C very good|M today.=今日啲魚好好。
B>V Does|S it|V have|O nuts?|S I|V am|C *allergic* to nuts.=有冇果仁？我對果仁敏感。
B>S They|V make|O me|C very sick.=食咗會好唔舒服。
A>- No nuts,|- but|S the sauce|V is|C a little *spicy*.=冇果仁，不過個汁有少少辣。
B>V Can|S you|V make|O it|C *mild*?|S My son|V can't eat|O hot food.=可唔可以整唔辣？我個仔食唔到辣。
A>- Of course.=當然可以。`,
        w: [['recommend', 5, ['推介', '討厭', '俾錢'], 'The fish is very good today', '侍應答「今日啲魚好好」，即係問佢推介。'],
          ['allergic', 5, ['敏感', '鍾意', '肚餓'], 'They make me very sick', '食咗會好唔舒服，即係敏感。'],
          ['spicy', 5, ['辣', '甜', '凍'], 'eat hot food', '下面話個仔食唔到 hot food，講緊辣。'],
          ['mild', 4, ['唔辣', '好辣', '凍'], 'spicy|My son can\'t eat hot food', '個仔食唔到辣，所以要相反：唔辣。']],
        q: [['客人唔食得乜？', '果仁', '魚', '湯', 3], ['客人想個魚點整？', '唔好辣', '辣啲', '加果仁', 6], ['點解要唔辣？', '個仔食唔到辣', '佢自己唔鍾意', '佢病咗', 6]] },
      { k: 'talk', t: '睇醫生', who: '醫生', av: 'doc', pic: 'plus speech', b: `
A>- Hello.|O What|V is|S the problem?=你好，有咩唔舒服？
B>S My *throat*|V hurts|M when I eat.=我食嘢嗰陣喉嚨痛。
A>M How long|V have|S you|V had|O this?=咁樣幾耐？
B>M For three days.=三日。
A>V Open|O your mouth, please.|- Yes,|S it|V is|C red.=請擘大口。係，好紅。
A>S It|V is|C an infection,|- but|S it|V is|C not serious.=係感染，不過唔嚴重。
A>S I|V will give|I you|O some *pills*.|V Take|O one|M after each meal.=我開啲藥丸俾你，每餐飯後食一粒。
A>S They|V may make|O you|C *sleepy*,|- so|V don't drive.=食咗可能會眼瞓，所以唔好揸車。`,
        w: [['throat', 5, ['喉嚨', '手指', '膝頭'], 'when I eat|Open your mouth', '食嘢會痛，又要擘大口睇。'],
          ['pills', 5, ['藥丸', '水果', '紙'], 'Take one after each meal', '醫生俾嘅，飯後食一粒。'],
          ['sleepy', 2, ['眼瞓', '好精神', '肚餓'], 'so don\'t drive', 'sleep（瞓）＋ y ＝眼瞓，所以唔好揸車。']],
        q: [['病人邊度唔舒服？', '喉嚨', '個肚', '隻眼', 1], ['藥要點食？', '每餐飯後一粒', '瞓前一粒', '痛先食', 6], ['食藥之後唔好做乜？', '揸車', '食飯', '瞓覺', 7]] },
      { k: 'talk', t: '上網壞咗', who: '客服', av: 'f1', pic: 'wifi phone', b: `
A>- Hello.|M How|V can|S I|V help|O you?=你好，有乜可以幫到你？
B>S My internet|V is|C very slow.|S It|V *cuts out*|M every ten minutes.=我上網好慢，每十分鐘斷一次。
A>- Sorry about that.|V Can|S you|V *restart*|O the box?=唔好意思。可唔可以重新開個盒？
B>S I|V did|O that|M twice.=我試咗兩次。
A>- OK.|S I|V will send|I you|O a *technician*|M tomorrow morning.=好，我聽朝派技術員嚟。
A>S He|V will check|O the line.=佢會檢查條線。
B>S I|V work|M in the morning.|V Can|S he|V come|M after six?=我朝早要返工。佢可唔可以六點後嚟？
A>- Yes.|S He|V will call|O you|M first.=可以。佢會打俾你先。`,
        w: [['cuts out', 5, ['斷線', '好快', '出街'], 'very slow|every ten minutes', '上網有問題，每十分鐘一次：斷線。'],
          ['restart', 2, ['熄咗再開過', '掉咗佢', '買個新'], 'the box|twice', 're（再）＋ start（開始）＝重新開。'],
          ['technician', 5, ['整嘢嘅師傅', '新電話', '賬單'], 'He will check the line', '派嚟嘅係人（He），會檢查條線。']],
        q: [['客人打嚟做乜？', '上網有問題', '想買電話', '想俾錢', 1], ['客人試過乜？', '重新開咗兩次', '換咗條線', '乜都未做', 3], ['技術員幾時嚟？', '聽日六點後', '聽朝', '今日', 6]] },
      { k: 'talk', t: '退貨', who: '店員', av: 'f2', pic: 'shirt question', b: `
B>V Can|S I|V return|O this jacket?|S The *zip*|V is|C broken.=我可唔可以退呢件外套？條拉鏈壞咗。
A>V Do|S you|V have|O the receipt?=你有冇收據？
B>- Yes,|A here.=有，喺度。
A>V Do|S you|V want|O your money back|- or|O a new one?=你想退錢定換件新？
B>S A new one,|V please.|V Do|S you|V have|O a *larger* size?=換新，唔該。有冇大啲嘅碼？
A>- Sorry,|S we|V only have|O small ones.=唔好意思，淨係有細碼。
B>- Then|O my money back, please.=咁退錢啦，唔該。
A>- Sure.|S It|V takes|O five days.=好，要五日。`,
        w: [['zip', 5, ['拉鏈', '價錢', '顏色'], 'jacket|broken', '外套上面會壞嘅嘢。'],
          ['larger', 2, ['大啲', '平啲', '新啲'], 'size|only have small ones', 'large（大）＋ r ＝大啲。後面話淨係有細碼。']],
        q: [['點解要退？', '拉鏈壞咗', '唔啱顏色', '太貴', 0], ['客人最後要乜？', '退錢', '換大碼', '換細碼', 6], ['幾耐收到錢？', '五日', '即刻', '兩個星期', 7]] }
    ],
    [ // 第 4 站 Email
      { k: 'mail', t: '酒店確認信', from: 'Sea View Hotel', sub: 'Your booking', pic: 'mail bed', b: `
- Dear Ms Chan,=陳小姐：

V Thank you|M for choosing our hotel.=多謝你揀我哋酒店。
S Your room|V is|C *confirmed*|M from 8 to 10 June.=你間房已經確認，6 月 8 日至 10 日。
S Breakfast|V is|C included,|- so|S you|V don't need|N to pay more.=包早餐，所以唔使再俾錢。
M Before check-in,|S you|V can leave|O your *luggage*|A at our front desk.=入住之前，你可以將行李放喺前台。

M If you want to *cancel*,|V please tell|O us|M before 5 June.=如果想取消，請喺 6 月 5 日前話我哋知。
M After that,|S we|V will *charge*|O you|M for one night.=之後就會收你一晚錢。

- Kind regards,|- Sea View Hotel=海景酒店 謹啟`,
        w: [['confirmed', 5, ['確認咗', '取消咗', '太貴'], 'Your room|from 8 to 10 June', '講你間房同日子，下面仲講早餐：即係訂到。'],
          ['luggage', 5, ['行李', '車', '早餐'], 'Before check-in|leave|front desk', '入住之前會放低喺酒店嘅嘢。'],
          ['cancel', 1, ['取消', '改房', '加錢'], 'If you want to|before 5 June', '香港人都講「cancel 咗佢」。'],
          ['charge', 5, ['收錢', '充電', '退錢'], 'you for one night', '太遲先取消，酒店會收你一晚錢。']],
        q: [['呢封 email 係講乜？', '房訂到喇', '房滿晒', '要你即刻俾錢', 2], ['早餐要唔要加錢？', '唔使', '要', '冇早餐', 3], ['6 月 7 日先取消會點？', '收一晚錢', '唔使錢', '收兩晚錢', 6]] },
      { k: 'mail', t: '老細要份報告', from: 'Grace', sub: 'Sales report', pic: 'boss list', b: `
- Hi Ben,=Ben：

S I|V need|O the sales report|M by Thursday.=我星期四之前要份銷售報告。
V Put|O the numbers from June|A in the first table.=將 6 月啲數放入第一個表。
S The *previous* report|V had|O some *mistakes*,|- so|V please check|O every number|M twice.=上一份報告有啲錯，所以請每個數睇兩次。

S I|V have *attached*|O last month's file.=我附上咗上個月個檔案。
S I|V am|C away|M on Wednesday,|- but|S Kelly|V can *assist*|O you.=我星期三唔喺度，不過 Kelly 可以幫你。

- Thanks,|- Grace=多謝，Grace`,
        w: [['previous', 5, ['上一份', '下一份', '最好嗰份'], 'had|last month\'s file', 'had 係過去，後面又講上個月：之前嗰份。'],
          ['mistakes', 4, ['錯處', '相', '頁數'], 'so please check every number twice', '所以要睇兩次，即係之前有錯。'],
          ['attached', 5, ['附上咗', '刪咗', '印咗'], 'file', 'Email 入面，對象係檔案：夾附。'],
          ['assist', 4, ['幫手', '炒', '等'], 'I am away|but', 'but ＝轉彎：我唔喺度，但係有人幫到你。']],
        q: [['Grace 想 Ben 做乜？', '星期四前交報告', '星期三開會', '搵 Kelly 做報告', 1], ['點解每個數要睇兩次？', '上次有錯', '啲數好細', '老細唔識計', 3], ['星期三有問題，搵邊個？', 'Kelly', 'Grace', '冇人', 5]] },
      { k: 'mail', t: '見工邀請', from: 'Ms Ho, Star Company', sub: 'Interview on 12 March', pic: 'mail building', b: `
- Dear Mr Lee,=李先生：

V Thank you|M for your *application*.=多謝你嘅申請。
S We|V would like|N to meet you|M for an *interview*.=我哋想約你見工。
S It|V is|A at our office|M at 2:30 p.m. on 12 March.=3 月 12 日下午 2 點半，喺我哋公司。
S It|V takes|O about 40 minutes.=大約 40 分鐘。

V Please bring|O your ID card|- and|O two *copies* of your CV.=請帶身份證同兩份履歷表副本。
M If this time is not *convenient*,|V please call|O Ms Ho|A on 2555 0188.=如果呢個時間唔方便，請打 2555 0188 搵何小姐。

S We|V hope|N to see you soon.=希望好快見到你。`,
        w: [['application', 5, ['申請', '電話', '投訴'], 'Thank you for your|interview', '佢多謝你，仲想見你：你之前遞咗申請。'],
          ['interview', 1, ['見工面試', '食飯', '旅行'], 'to meet you|at our office|CV', '帶 CV 去公司見面，就係 interview。'],
          ['copies', 1, ['副本，影印', '咖啡', '相'], 'two|of your CV', '香港人講「copy 一份」。'],
          ['convenient', 2, ['方便', '太貴', '好耐'], 'If this time is not|please call', '見過 inconvenience（不便），冇咗 in 就係方便。']],
        q: [['呢封 email 係好消息定壞消息？', '好消息：有得見工', '壞消息：唔請你', '叫你俾錢', 2], ['要帶乜？', '身份證同兩份 CV', '淨係身份證', '40 蚊', 5], ['3 月 12 日冇時間，點做？', '打俾何小姐', '唔使理', '第二日先去', 6]] },
      { k: 'mail', t: '盞燈爛咗', from: 'Home Store', sub: 'Sorry about your order', pic: 'light cross', b: `
- Dear Customer,=親愛嘅顧客：

S We|V are|C sorry|N that your lamp arrived broken.=你盞燈送到嗰陣爛咗，我哋好抱歉。
S You|V don't need|N to send it back.=唔使寄返嚟。
S You|V can choose|O a new lamp|- or|O a full *refund*.=你可以揀換新燈，或者全數退款。
S A refund|V takes|O five *working days*.=退款要五個工作天。

V Please *reply*|A to this email|- and|V tell|I us|O your choice.=請回覆呢封 email，話我哋知你揀邊樣。
S We|V will also send|I you|O a $50 *voucher*.=我哋仲會送張 $50 現金券俾你。
S You|V can use|O it|M on your next order.=下次買嘢可以用。

- Best wishes,|- Home Store=Home Store 敬上`,
        w: [['refund', 2, ['退錢', '新燈', '道歉信'], 'a new lamp or a full', 're（返轉頭）＋ fund（錢）＝退錢。二揀一：新燈，或者攞返錢。'],
          ['working days', 2, ['返工嗰啲日子', '假期', '夜晚'], 'five', 'working（返工）＋ days（日）：星期六日唔計。'],
          ['reply', 5, ['回覆', '刪走', '印出嚟'], 'to this email|tell us', '對住封 email 做，仲要話佢哋知：回覆。'],
          ['voucher', 5, ['現金券', '收據', '燈膽'], '$50|use it on your next order', '值 $50，下次買嘢用得。']],
        q: [['間舖俾你揀乜？', '換新燈或者退錢', '退貨或者修理', '兩樣都有', 3], ['你要做乜？', '回覆話佢知揀邊樣', '寄返盞燈', '打電話', 5], ['張 $50 券點用？', '下次買嘢用', '換現金', '俾運費', 7]] },
      { k: 'mail', t: '改期開會', from: 'Kelly', sub: 'Meeting moved to Tuesday', pic: 'calendar arrow', b: `
- Hi all,=各位：

S I|V have to *postpone*|O tomorrow's meeting|M because Mr Smith is sick.=因為 Smith 先生病咗，聽日個會要押後。
S The new time|V is|C Tuesday at 10 a.m.=新時間係星期二朝早 10 點。
S The *location*|V is|C the same: Room 5.=地點一樣：5 號房。
V Please read|O the attached plan|M before the meeting.=開會前請睇附件份計劃。
M If you cannot *attend*,|V tell|O me|M by Monday.=如果嚟唔到，星期一之前話我知。

- Best,|- Kelly=Kelly`,
        w: [['postpone', 5, ['押後', '提早', '取消'], 'The new time is Tuesday', '有新時間，仲喺後面：押後。'],
          ['location', 5, ['地點', '時間', '人數'], 'Room 5', '冒號後面係 5 號房：地點。'],
          ['attend', 3, ['出席', '睇書', '遲到'], 'If you cannot|the meeting', '動詞位。講緊開會：出席。']],
        q: [['個會幾時開？', '星期二 10 點', '聽日', '星期一', 2], ['點解要改？', 'Smith 先生病咗', '間房唔得閒', '份計劃未寫好', 1], ['開會之前要做乜？', '睇附件', '搵 Smith 先生', '訂房', 4]] }
    ],
    [ // 第 5 站 通知信
      { k: 'letter', t: '賬單未俾', from: 'City Power', sub: 'Final reminder', pic: 'light money', b: `
- Dear Mr Wong,=黃先生：

S The bill|D that we sent in May|V is|C still *unpaid*.=我哋 5 月寄出嘅賬單仲未俾。
S The money|D that you *owe*|V is|C $680.=你欠嘅錢係 $680。
V Please pay|M by 30 June.=請喺 6 月 30 日前俾。
M If you pay late,|S we|V will add|O a *fee* of $50.=如果遲俾，我哋會加收 $50 費用。

S You|V can pay|A online|- or|A at any shop|D that has this sign.=你可以網上俾，或者去任何有呢個標誌嘅舖頭俾。
M If you have already paid,|V please *ignore*|O this letter.=如果你已經俾咗，唔使理呢封信。
S Customers|D who need more time|V can call|O us|A on 2555 0199.=需要多啲時間嘅客人，可以打 2555 0199。`,
        w: [['unpaid', 2, ['未俾錢', '俾咗錢', '寄失咗'], 'still', 'un（未）＋ paid（俾咗）＝未俾。'],
          ['owe', 5, ['欠', '賺', '收到'], 'unpaid|$680', '賬單未俾，嗰 $680 就係你欠嘅。'],
          ['fee', 5, ['費用', '禮物', '電話'], 'pay late|$50', '遲俾會加嘅錢。'],
          ['ignore', 4, ['唔使理', '再俾一次', '影印'], 'If you have already paid', '如果已經俾咗，呢封信就同你無關。']],
        q: [['6 月 30 日之後先俾，要俾幾多？', '$730', '$680', '$50', 4], ['已經俾咗錢，點做？', '唔使理', '打電話', '再俾一次', 6], ['邊啲人要打電話？', '需要多啲時間嘅人', '已經俾錢嘅人', '新客人', 7]] },
      { k: 'letter', t: '在家工作新規則', from: 'Human Resources', sub: 'Working from home', pic: 'home list', b: `
- Dear all,=各位同事：

S Staff|D who have worked here for six months|V can work|A from home|M two days a week.=做滿六個月嘅員工，每星期可以兩日喺屋企做嘢。
V Ask|O your manager|M *at least* three days before.=最少三日之前問你經理。
S The days|D that you choose|V cannot be|C Mondays.=你揀嘅日子唔可以係星期一。
S Everyone|V must attend|O the Monday meeting|A in the office.=人人都要返公司出席星期一嘅會。

S The company|V will *provide*|O a computer,|- but|S you|V must pay|M for your own internet.=公司會提供電腦，但係上網費要自己俾。
S Anyone|D who breaks these rules|V will lose|O this *benefit*.=唔守規則嘅人會冇咗呢個福利。
S The rules|V *take effect*|M on 1 September.=規則 9 月 1 日生效。`,
        w: [['at least', 5, ['最少', '最多', '啱啱'], 'three days before', '老細要時間安排，所以係最少三日前。'],
          ['provide', 4, ['提供', '拎走', '賣'], 'The company|but you must pay', 'but ＝轉彎：上網自己俾，咁電腦就係公司俾。'],
          ['benefit', 5, ['福利，着數', '電腦', '罰款'], 'lose this', '唔守規則會冇咗嘅好處。'],
          ['take effect', 5, ['開始生效', '完結', '改名'], 'on 1 September', '規則加一個日子：由嗰日開始。']],
        q: [['邊個可以喺屋企做嘢？', '做滿六個月嘅員工', '所有人', '經理先得', 1], ['邊日一定要返公司？', '星期一', '星期五', '冇限', 4], ['上網費邊個俾？', '自己', '公司', '一人一半', 5]] },
      { k: 'letter', t: '航班改咗', from: 'Blue Sky Air', sub: 'Change to your flight', pic: 'plane clock', b: `
- Dear Passenger,=各位乘客：

S The flight|D that you booked to Osaka|V has changed.=你訂咗去大阪嘅航班有改動。
S It|V will now *depart*|M at 3:20 p.m.,|M two hours later than before.=而家下午 3 點 20 分起飛，比之前遲兩個鐘。
S Your seat|V stays|C the same.=你個座位不變。

S Passengers|D who cannot take this flight|V can change|O the date|M for free.=搭唔到呢班機嘅乘客，可以免費改日期。
S Those|D who want their money back|V must *fill in*|O the form|A below.=想退錢嘅人，要填下面份表。
S The *deadline*|V is|C 10 October.=截止日期係 10 月 10 日。
S Food|V is not|C *available*|A on this flight,|- so|V please eat|M before you get on.=呢班機冇嘢食供應，所以請上機之前食咗先。`,
        w: [['depart', 5, ['起飛', '降落', '取消'], 'at 3:20 p.m.|two hours later', '講航班幾點做：開出、起飛。'],
          ['fill in', 5, ['填', '撕爛', '讀'], 'the form', '對象係份表，就係填。'],
          ['deadline', 1, ['截止日期', '新航班', '電話'], '10 October', '返工成日聽到「deadline」。後面就係日子。'],
          ['available', 4, ['有供應', '好食', '好貴'], 'not|so please eat before', '所以要食咗先，即係機上冇得食。']],
        q: [['架機而家點？', '遲咗兩個鐘', '早咗兩個鐘', '取消咗', 2], ['想退錢要點？', '10 月 10 日前填表', '打電話', '去機場', 5], ['點解要食咗嘢先上機？', '機上冇嘢食', '機上嘢食好貴', '要遲兩個鐘', 7]] },
      { k: 'letter', t: '單位維修', from: 'Green Tower Office', sub: 'Repairs in your flat', pic: 'drop building', b: `
- Dear Ms Lam,=林小姐：

S The kitchen pipe|D that you told us about|V is *leaking*|A into the flat below.=你話我哋知嗰條廚房水喉，漏緊水落下面單位。
S A *plumber*|D from our company|V will visit|O you|M this Saturday morning.=我哋公司嘅水喉師傅今個星期六朝早會嚟。
S Someone|D who is over 18|V must be|A at home.=屋企一定要有個滿 18 歲嘅人。
V Please *remove*|O everything|D under the sink|M before he comes.=佢嚟之前，請搬走洗手盆下面所有嘢。

S You|V don't have to pay.|S The owner of the flat|V will *cover*|O the cost.=你唔使俾錢，單位業主會負擔費用。`,
        w: [['leaking', 5, ['漏水', '好乾淨', '好凍'], 'pipe|into the flat below', '水喉出事，仲去咗下面單位：漏水。'],
          ['plumber', 5, ['水喉師傅', '警察', '業主'], 'pipe|will visit you', '因為水喉有事而嚟嘅人。'],
          ['remove', 2, ['搬走', '買', '洗'], 'everything under|before he comes', 're ＋ move（郁）：師傅要做嘢，所以搬走啲嘢。'],
          ['cover', 5, ['負擔，俾錢', '遮住', '加價'], 'You don\'t have to pay', '你唔使俾，咁就係業主俾。']],
        q: [['邊度有問題？', '廚房水喉', '廁所', '部𨋢', 1], ['星期六要準備乜？', '有大人喺屋企，搬走洗手盆下面啲嘢', '準備現金', '出街', 4], ['維修錢邊個俾？', '業主', '林小姐', '下面單位', 5]] },
      { k: 'letter', t: '會籍到期', from: 'Fit City Gym', sub: 'Your membership', pic: 'shoe calendar', b: `
- Dear Member,=各位會員：

S The *membership*|D that you bought last year|V ends|M on 31 July.=你舊年買嘅會籍 7 月 31 日到期。
S Members|D who *renew* before 15 July|V will get|O 20% off.=7 月 15 日前續會嘅會員有八折。
S The card|D that you have now|V will still work.=你而家張卡仲用得。
S Members|D who bring a friend|V will get|O one *extra* month.=帶朋友嚟嘅會員，會多一個月。
M If you do not want to continue,|S you|V don't need|N to do anything.=如果唔想繼續，乜都唔使做。`,
        w: [['membership', 2, ['會籍', '會員卡套', '朋友'], 'ends on 31 July', 'member（會員）＋ ship ＝會員身份，會到期。'],
          ['renew', 2, ['續', '退', '賣'], 'before 15 July|20% off', 're（再）＋ new（新）＝再續過。'],
          ['extra', 5, ['額外多咗', '少咗', '舊嘅'], 'will get one|bring a friend', '帶朋友嘅獎勵：送多一個月。']],
        q: [['7 月 10 日續會有乜好處？', '八折', '多一個月', '新卡', 2], ['唔想續會要做乜？', '乜都唔使做', '打電話取消', '還返張卡', 5], ['點樣先多一個月？', '帶朋友嚟', '早啲俾錢', '換新卡', 4]] }
    ],
    [ // 第 6 站 文章
      { k: 'news', t: '行多幾步', head: 'Walk a little more', pic: 'shoe heart', b: `
S You|V don't need|O a gym|N to stay healthy.=想健康，唔一定要去健身室。
S A short walk|D after dinner|V can help|O your body|N use the sugar from your meal.=晚飯後行一陣，可以幫身體用返頭先食落嘅糖分。
S Walking|V is|C also *beneficial*|M for your mind.=行路對精神都有好處。
S Many people|V feel|C less *stressed*|M after they walk in a park.=好多人喺公園行完，覺得冇咁大壓力。

S You|V can start|C small.=你可以由少少開始。
V Get off|O the bus|M one stop early,|- or|V take|O the *stairs*|M instead of the lift.=早一個站落車，或者唔搭𨋢，行樓梯。
M If you do this every day,|S it|V becomes|O a *habit*.=如果日日咁做，就會變成習慣。

- However,|V don't walk|M too fast|M at first.=不過，一開始唔好行太快。
M If your knees hurt,|V slow down|- or|V take|O a rest.=如果膝頭痛，就行慢啲或者休息。`,
        w: [['beneficial', 5, ['有好處', '有害', '好悶'], 'also|feel less', 'also ＝都係：上一句講好處，呢句都係好處。'],
          ['stressed', 1, ['有壓力', '開心', '肚餓'], 'less|walk in a park', '香港人講「好 stress」。行完公園會少咗。'],
          ['stairs', 4, ['樓梯', '巴士', '的士'], 'instead of the lift', 'instead of ＝唔用𨋢，用另一樣上樓嘅嘢。'],
          ['habit', 5, ['習慣', '病', '工作'], 'every day|becomes', '日日做，就會變成乜？']],
        q: [['呢篇文最想講乜？', '日常行多啲，對身心都好', '人人都應該去健身室', '行路好危險', 0], ['作者提議點開始？', '早一個站落車', '一開始就行快啲', '買對好鞋', 5], ['However 嗰段提你乜？', '唔好太勉強', '唔好行路', '要睇醫生', 7]] },
      { k: 'news', t: '日本便利店', head: 'Shops that never sleep', pic: 'shop light', b: `
S Japan|V has|O more than 50,000 *convenience* stores.=日本有超過五萬間便利店。
S Most of them|V are|C open|M 24 hours a day.=大部分 24 小時營業。
S You|V can buy|O hot food, drinks and umbrellas|M at any time.=你隨時買到熱食、飲品同遮。
S Many stores|V also let|O people|N pay bills and send boxes.=好多店仲可以俾賬單、寄包裹。

S The shops|V are|C small,|- so|S workers|V bring|O *fresh* food|M several times a day.=舖頭細，所以員工一日會補幾次新鮮嘢食。
- However,|S it|V is|C now hard|N to find workers.=不過，而家好難請人。
M Because of this *shortage*,|S some shops|V close|M late at night.=因為人手短缺，有啲舖頭深夜會閂門。
S Other shops|V use|O machines,|- so|S customers|V can pay|M *by themselves*.=有啲舖頭用機器，等客人自己俾錢。`,
        w: [['convenience', 2, ['方便', '大型', '貴價'], '24 hours|at any time', '見過 convenient（方便）。隨時買到嘢嘅舖頭。'],
          ['fresh', 5, ['新鮮', '舊', '急凍'], 'food|a day', '一日補幾次貨，嘢食就新鮮。'],
          ['shortage', 2, ['唔夠', '太多', '好短'], 'hard to find workers', 'short（唔夠）＋ age ＝短缺。上一句講難請人：人手唔夠。'],
          ['by themselves', 5, ['自己做', '同朋友', '用現金'], 'use machines', '用機器，唔使員工：客人自己做。']],
        q: [['呢篇文講日本便利店乜？', '好方便，但係而家唔夠人手', '全部都執咗', '啲嘢好貴', 5], ['點解一日要補幾次貨？', '舖頭細', '客人太少', '嘢食太貴', 4], ['唔夠人手，舖頭點做？', '夜晚閂門或者用機器', '加價', '開多啲舖', 6]] },
      { k: 'news', t: '電話同瞓覺', head: 'Your phone and your sleep', pic: 'phone zzz', b: `
S Doctors|V say|N most *adults* need at least seven hours of sleep.=醫生話大部分成年人最少要瞓七個鐘。
S Many of us|V get|O less.=我哋好多人都瞓唔夠。
S One reason|V is|C the phone.=其中一個原因係電話。
M When you read messages in bed,|S your brain|V stays|C *alert*.=你喺床上睇短訊，個腦就會一直醒住。
M Because of this,|S you|V fall asleep|M later.=所以你會遲咗瞓著。

S Coffee|V can also stay|A in your body|M for hours,|- so|V *avoid*|O it|M after lunch.=咖啡都會留喺身體幾個鐘，所以午飯之後唔好飲。
V Try|O this simple plan.=試吓呢個簡單方法。
V *Charge*|O your phone|A outside the bedroom|- and|V read|O a paper book|M before you sleep.=喺睡房外面幫電話充電，瞓前睇紙本書。
M After a week,|S you|V may notice|O a difference.=一個星期後，你可能會發覺有分別。`,
        w: [['adults', 5, ['成年人', 'BB', '醫生'], 'need at least seven hours', '講緊邊類人要瞓幾耐，下面話「我哋」。'],
          ['alert', 5, ['醒住，精神', '瞓著', '好攰'], 'fall asleep later', '下一句：所以遲咗瞓著。即係個腦仲好醒。'],
          ['avoid', 4, ['避開，唔好掂', '飲多啲', '買'], 'so|stay in your body for hours', '咖啡會留好耐，所以午飯後唔好飲。'],
          ['Charge', 3, ['充電', '收錢', '掉咗'], 'your phone', '之前見過 charge ＝收錢。對象係電話，就係充電。']],
        q: [['呢篇文想你點做？', '瞓前唔好睇電話', '日日飲咖啡', '買部新電話', 7], ['點解睇電話會遲瞓著？', '個腦仲好醒', '部電話太光', '有人打嚟', 3], ['咖啡幾時之後唔好飲？', '午飯之後', '朝早', '晚飯之後', 5]] },
      { k: 'news', t: '電話入面把聲', head: 'Is that really your son?', pic: 'phone question', b: `
S Some *criminals*|V now use|O computers|N to copy a person's voice.=有啲罪犯而家用電腦扮人把聲。
S They|V call|O parents|- and|V *pretend* to be|O their children.=佢哋打俾啲父母，扮係佢哋嘅仔女。
S The voice|V says|N it needs money *urgently*.=把聲話好急住要錢。
M Because the parents are worried,|S they|V send|O money|M without checking.=因為父母好擔心，冇查清楚就過錢。

S The police|V have|O some simple advice.=警方有啲簡單建議。
V *Hang up*|- and|V call|O your child's real number.=收線，再打你仔女真正嘅電話。
S Some families|V also choose|O a secret word|D that only they know.=有啲家庭仲會揀一個得自己人知嘅暗號。
M If the caller does not know the word,|S it|V is|C a scam.=如果打嚟嗰個唔知個暗號，就係騙案。`,
        w: [['criminals', 5, ['罪犯', '老師', '父母'], 'copy a person\'s voice|a scam', '扮人聲呃錢嘅人。'],
          ['pretend', 5, ['扮', '幫', '錫'], 'copy a person\'s voice|their children', '用電腦學人把聲，即係扮佢仔女。'],
          ['urgently', 4, ['好急', '慢慢', '少少'], 'needs money|without checking', '父母冇時間查，就係因為好急。'],
          ['Hang up', 4, ['收線', '打開', '講耐啲'], 'and call your child\'s real number', '要再打第二個號碼，就要先收線。']],
        q: [['呢篇文提你小心乜？', '有人扮仔女把聲呃錢', '電話費好貴', '仔女成日打電話', 1], ['收到呢啲電話點做？', '收線，打返真正嘅號碼', '即刻過錢', '同佢傾耐啲', 5], ['「暗號」有乜用？', '試吓對方係咪真', '開電話鎖', '同警察講', 7]] },
      { k: 'news', t: '我哋掉咗嘅嘢食', head: 'The food we throw away', pic: 'fridge cross', b: `
M Every year,|S people|V throw away|O a *huge* amount of food.=每年，人類掉咗好大量嘢食。
S More than half of it|V comes|A from homes,|A not restaurants.=超過一半係嚟自家庭，唔係餐廳。
S Many people|V buy|O too much|M because it is cheap.=好多人因為平，買得太多。
S They|V forget|O about it|M until it *goes bad*.=佢哋唔記得咗，直到啲嘢壞咗。

M Although the problem is big,|S you|V can *reduce* waste|A at home.=雖然問題好大，但係你可以喺屋企減少浪費。
V Make|O a list|M before you shop.=買嘢之前寫張清單。
V *Freeze*|O the food|D that you cannot finish.=將食唔晒嘅嘢冰起佢。
M If you do this,|S you|V will save|O money too.=咁做，你仲會慳到錢。`,
        w: [['huge', 5, ['好大', '好少', '新鮮'], 'Every year|the problem is big', '全世界每年掉嘅，下面又話問題好大。'],
          ['goes bad', 5, ['壞咗，食唔得', '變好食', '賣晒'], 'forget about it until', '嘢食擺到唔記得，會點？'],
          ['reduce', 4, ['減少', '加多', '計算'], 'Although|waste', 'Although ＝轉彎：問題大，但係你可以令佢細啲。'],
          ['Freeze', 5, ['冰起', '掉咗', '煮熟'], 'the food|you cannot finish', '食唔晒又唔想嘥，就放入冰格。']],
        q: [['大部分浪費嚟自邊度？', '家庭', '餐廳', '超市', 1], ['作者教你買嘢之前做乜？', '寫清單', '食飽先', '睇價錢', 5], ['食唔晒點做？', '冰起佢', '掉咗佢', '俾朋友', 6]] }
    ]
  ],

  /* ───── 前後測試嘅閱讀部分：A、B 兩份輪流用 ───── */
  rt: {
    A: { k: 'mail', t: '閱讀測試', from: 'Kelly', sub: 'Office closed on Friday', b: `
- Dear all,=各位：

S The office|V will be|C closed|M this Friday|M because workers will *replace* the windows.=因為工人要換窗，公司今個星期五休息。
V Please take|O your *belongings*|A home|M on Thursday.=請喺星期四將你啲個人物品帶返屋企。
S Dust|V may damage|O them.=灰塵可能會整壞佢哋。
M If you have a meeting on Friday,|S you|V can do|O it|A online.=如果你星期五有會，可以網上開。
S The office|V will open|M again|M on Monday.=公司星期一重開。
M If you forget something,|V ask|O the *guard*|A at the front door.|S He|V has|O the key.=如果漏咗嘢，問門口個保安，佢有鎖匙。`,
      w: [['replace', 2, ['換新嘅', '洗', '畫'], '', ''], ['belongings', 5, ['自己啲嘢', '午餐', '同事'], '', ''], ['guard', 5, ['保安', '老細', '清潔機'], '', '']],
      q: [['星期五點解唔使返公司？', '有人整窗', '係假期', '老細病咗', 1], ['星期四要做乜？', '將自己啲嘢帶返屋企', '換窗', '開會', 2], ['星期五個會點算？', '網上開', '取消', '改星期一', 4]] },
    B: { k: 'mail', t: '閱讀測試', from: 'City School', sub: 'Your English class', b: `
- Dear students,=各位同學：

S Your teacher|V has *injured*|O his leg|- and|V is|A in hospital.=你哋嘅老師整親隻腳，入咗醫院。
S A *substitute*|V will teach|O you|M from next week.=下星期起會有代課老師教你哋。
S The class|V will be|A in a new room|A upstairs.=堂課會改喺樓上一間新房。
S It|V is|C more *spacious*,|M because our old room was too small.=嗰度闊落啲，因為舊房太細。
V Please bring|O your book and a pen.=請帶書同筆。
S You|V don't need|N to pay again.=唔使再俾錢。`,
      w: [['injured', 5, ['整親', '洗', '剪'], '', ''], ['substitute', 5, ['代課老師', '學生', '醫生'], '', ''], ['spacious', 4, ['闊落', '細', '嘈'], '', '']],
      q: [['老師點解唔嚟？', '佢入咗醫院', '佢去咗旅行', '佢辭職', 1], ['堂課喺邊度上？', '樓上新房', '舊房', '網上', 3], ['要唔要再俾錢？', '唔使', '要', '未講', 6]] }
  },

  /* 字庫：每站 4 組，每組 8 個。英文|顏色|中文|例句|例句中文 */
  words: [
    [ // 第 1 站
      { n: '等人', w: [
        "restaurant|A|餐廳|The restaurant is busy.|間餐廳好多人。",
        "table|O|枱|We need a table for two.|我哋要張兩個人嘅枱。",
        "lift|O|𨋢|The lift is slow.|部𨋢好慢。",
        "slow|C|慢|This bus is very slow.|呢架巴士好慢。",
        "minute|M|分鐘|Wait five minutes.|等五分鐘。",
        "full|C|滿|The bus is full.|架巴士滿晒。",
        "wait|V|等|I will wait here.|我會喺度等。",
        "late|C|遲|He is late again.|佢又遲到。" ] },
      { n: '寄嘢收嘢', w: [
        "shop|A|舖頭|The shop is open.|間舖頭開咗。",
        "bring|V|帶嚟|Bring your phone.|帶你部電話嚟。",
        "keep|V|留住|Keep this card.|留住呢張卡。",
        "send|V|寄，傳|Send me the photo.|傳張相俾我。",
        "box|O|盒|This box is heavy.|呢個盒好重。",
        "week|M|星期|I go there every week.|我個個星期都去。",
        "get|V|攞到，收到|I got your message.|我收到你個短訊。",
        "number|O|號碼|What is your number?|你幾號電話？" ] },
      { n: '返工短訊', w: [
        "meeting|O|會議|The meeting is at ten.|個會十點開。",
        "room|A|房|This room is big.|呢間房好大。",
        "team|O|團隊|Our team is small.|我哋個團隊好細。",
        "tell|V|話俾…知|Tell me your name.|話我知你叫咩名。",
        "start|V|開始|We start at nine.|我哋九點開始。",
        "sick|C|病咗|She is sick today.|佢今日病咗。",
        "broken|C|壞咗|My phone is broken.|我部電話壞咗。",
        "road|A|路|This road is busy.|呢條路好多車。" ] },
      { n: '銀行同診所', w: [
        "message|O|短訊|I sent you a message.|我傳咗個短訊俾你。",
        "bank|A|銀行|The bank is closed.|銀行閂咗門。",
        "card|O|卡|I lost my card.|我唔見咗張卡。",
        "link|O|連結|Don't open that link.|唔好開嗰條連結。",
        "click|V|撳|Click here.|撳呢度。",
        "real|C|真嘅|Is this bag real?|呢個袋係咪真㗎？",
        "tomorrow|M|聽日|See you tomorrow.|聽日見。",
        "visit|V|去探，去睇|I visit my mother on Sundays.|我星期日去探媽媽。" ] } ],
    [ // 第 2 站
      { n: '舖頭門口', w: [
        "closed|C|閂咗門|We are closed today.|我哋今日休息。",
        "floor|O|地下，樓層|The floor is wet.|地下好濕。",
        "door|O|門|Close the door, please.|唔該閂門。",
        "sorry|C|對唔住|I am sorry.|對唔住。",
        "other|C|另外嗰個|I want the other one.|我想要另外嗰個。",
        "use|V|用|You can use my pen.|你可以用我枝筆。",
        "free|C|免費，得閒|The water is free.|啲水係免費。",
        "push|V|推|Push the door.|推門。" ] },
      { n: '火車站', w: [
        "train|O|火車|The train is late.|火車遲咗。",
        "airport|A|機場|We are at the airport.|我哋喺機場。",
        "ticket|O|飛，車票|I bought two tickets.|我買咗兩張飛。",
        "heavy|C|重，大|The rain is heavy.|雨好大。",
        "rain|O|雨|I don't like rain.|我唔鍾意落雨。",
        "leave|V|離開，開出|The bus leaves at six.|巴士六點開。",
        "new|C|新|This is my new job.|呢份係我新工。",
        "water|O|水|I need some water.|我要啲水。" ] },
      { n: '大廈通告', w: [
        "worker|O|工人|The workers are here.|啲工人到咗。",
        "clean|V|清潔|I clean my room on Sundays.|我星期日清潔間房。",
        "building|A|大廈|I live in this building.|我住喺呢棟大廈。",
        "roof|A|天台|He is on the roof.|佢喺天台。",
        "tap|O|水喉|Turn off the tap.|閂水喉。",
        "brown|C|啡色|He has a brown dog.|佢有隻啡色狗。",
        "clear|C|清|The water is clear.|啲水好清。",
        "before|M|…之前|Wash your hands before you eat.|食嘢之前洗手。" ] },
      { n: '酒店同車站', w: [
        "breakfast|O|早餐|Breakfast is ready.|早餐整好咗。",
        "show|V|俾人睇|Show me your ticket.|俾我睇你張飛。",
        "pool|A|泳池|The pool is on the roof.|泳池喺天台。",
        "return|V|還返，返嚟|Return the book on Friday.|星期五還返本書。",
        "near|A|近住|I live near the park.|我住喺公園附近。",
        "until|M|直到|We are open until nine.|我哋開到九點。",
        "stop|V|停|This bus stops here.|呢架巴士停呢度。",
        "usual|C|平時嗰樣|I will have the usual.|我要平時嗰款。" ] } ],
    [ // 第 3 站
      { n: '酒店前台', w: [
        "passport|O|護照|I can't find my passport.|我搵唔到本護照。",
        "night|M|夜晚，一晚|We stay for two nights.|我哋住兩晚。",
        "need|V|需要|I need your help.|我需要你幫手。",
        "noise|O|嘈音|What is that noise?|嗰啲係咩聲？",
        "awake|C|醒住|The baby is awake.|BB 醒咗。",
        "far|C|遠|The station is far.|個車站好遠。",
        "sure|C|肯定，冇問題|Are you sure?|你肯定？",
        "front|A|前面|Sit in the front.|坐前面。" ] },
      { n: '餐廳', w: [
        "order|V|落單，叫嘢食|Can we order now?|而家落單得唔得？",
        "fish|O|魚|The fish is fresh.|條魚好新鮮。",
        "nut|O|果仁|This cake has nuts in it.|呢個蛋糕有果仁。",
        "sauce|O|汁，醬|This sauce is too hot.|呢個醬太辣。",
        "hot|C|熱，辣|The soup is hot.|啲湯好熱。",
        "son|O|仔|My son is ten.|我個仔十歲。",
        "a little|M|少少|I am a little tired.|我有少少攰。",
        "meat|O|肉|She doesn't eat meat.|佢唔食肉。" ] },
      { n: '診所', w: [
        "problem|O|問題|No problem.|冇問題。",
        "hurt|V|痛，整親|My leg hurts.|我隻腳痛。",
        "mouth|O|口|Open your mouth.|擘大口。",
        "meal|O|一餐|I cook every meal.|餐餐都係我煮。",
        "serious|C|嚴重，認真|It is not serious.|唔嚴重。",
        "infection|O|感染，發炎|He has an ear infection.|佢隻耳仔發炎。",
        "take|V|食（藥），攞|Take this medicine at night.|夜晚食呢隻藥。",
        "drive|V|揸車|I drive to work.|我揸車返工。" ] },
      { n: '客戶服務', w: [
        "internet|O|上網|The internet is slow.|上網好慢。",
        "twice|M|兩次|I called him twice.|我打咗俾佢兩次。",
        "check|V|檢查|Check your bag.|檢查你個袋。",
        "line|O|線，隊|The line is busy.|條線打唔通。",
        "help|V|幫|Can you help me?|可唔可以幫我？",
        "jacket|O|外套|This jacket is warm.|呢件外套好暖。",
        "size|O|尺碼|What size do you want?|你要咩碼？",
        "receipt|O|收據|Keep the receipt.|留住張收據。" ] } ],
    [ // 第 4 站
      { n: '訂房 Email', w: [
        "dear|C|親愛嘅（信頭）|Dear Mr Lee,|李先生：",
        "choose|V|揀|Choose one, please.|請揀一個。",
        "desk|O|枱，櫃位|The key is on my desk.|條鎖匙喺我枱面。",
        "if|M|如果|Call me if you are late.|如果遲到就打俾我。",
        "stay|V|住，留低|I stay at a hotel.|我住酒店。",
        "price|O|價錢|The price is too high.|個價太高。",
        "change|V|改，換|I want to change the date.|我想改日期。",
        "regards|O|（信尾）祝好|Kind regards, Amy|祝好，Amy" ] },
      { n: '老細 Email', w: [
        "report|O|報告|The report is ready.|份報告搞掂。",
        "sales|O|銷售，營業額|Sales are good this month.|今個月生意好。",
        "file|O|檔案|Open this file.|打開呢個檔案。",
        "month|M|月|I get paid every month.|我每個月出糧。",
        "first|C|第一|This is my first day.|今日係我第一日。",
        "last|C|上一個，最後|I saw him last month.|我上個月見過佢。",
        "by|M|（最遲）…之前|Finish it by Friday.|星期五之前做好。",
        "away|A|唔喺度|She is away this week.|佢今個星期唔喺度。" ] },
      { n: '見工 Email', w: [
        "meet|V|見面|Let's meet at six.|我哋六點見。",
        "office|A|辦公室|My office is small.|我間辦公室好細。",
        "company|O|公司|This is a big company.|呢間係大公司。",
        "job|O|工作|I like my job.|我鍾意我份工。",
        "hope|V|希望|I hope you like it.|希望你鍾意。",
        "soon|M|好快|See you soon.|好快見。",
        "about|M|大約，關於|It takes about ten minutes.|大約十分鐘。",
        "time|O|時間|What time is it?|而家幾點？" ] },
      { n: '網購同改期', w: [
        "customer|O|客人|The customer is angry.|個客人好嬲。",
        "lamp|O|枱燈，燈|Turn on the lamp.|開盞燈。",
        "choice|O|選擇|You have two choices.|你有兩個選擇。",
        "same|C|一樣|We have the same phone.|我哋部電話一樣。",
        "plan|O|計劃|What is your plan?|你有咩計劃？",
        "because|M|因為|I am late because of the rain.|因為落雨所以我遲到。",
        "next|C|下一個|See you next week.|下星期見。",
        "wish|V|祝，希望|I wish you luck.|祝你好運。" ] } ],
    [ // 第 5 站
      { n: '賬單', w: [
        "bill|O|賬單|I paid the bill.|我俾咗張單。",
        "letter|O|信|I got a letter from the bank.|我收到銀行封信。",
        "add|V|加|Add some salt.|加啲鹽。",
        "sign|O|標誌，牌|Look at that sign.|睇吓嗰個牌。",
        "online|A|網上|I buy shoes online.|我喺網上買鞋。",
        "pay|V|俾錢|Can I pay by card?|可唔可以碌卡？",
        "still|M|仲係|He is still here.|佢仲喺度。",
        "already|M|已經|I have already eaten.|我已經食咗。" ] },
      { n: '公司規則', w: [
        "staff|O|員工|The staff are friendly.|啲員工好友善。",
        "manager|O|經理|I want to see the manager.|我想見經理。",
        "rule|O|規則|This is the first rule.|呢條係第一條規則。",
        "computer|O|電腦|My computer is broken.|我部電腦壞咗。",
        "lose|V|唔見，輸，失去|Don't lose your key.|唔好唔見咗條鎖匙。",
        "own|C|自己嘅|Bring your own cup.|帶自己隻杯。",
        "everyone|O|人人|Everyone is here.|人人都到咗。",
        "anyone|O|任何人|Is anyone home?|有冇人喺屋企？" ] },
      { n: '航班', w: [
        "flight|O|航班|My flight is at nine.|我九點機。",
        "seat|O|座位|This seat is mine.|呢個位係我㗎。",
        "below|A|下面|Read the notes below.|睇下面啲註解。",
        "form|O|表格|Sign this form.|簽呢份表。",
        "later|M|遲啲|I will call you later.|我遲啲打俾你。",
        "date|O|日期|What is the date today?|今日幾號？",
        "must|V|一定要|You must stop here.|你一定要喺度停。",
        "get on|V|上（車、機）|Get on the bus.|上巴士。" ] },
      { n: '屋企維修', w: [
        "flat|A|單位|My flat is on the third floor.|我個單位喺三樓。",
        "kitchen|A|廚房|She is in the kitchen.|佢喺廚房。",
        "pipe|O|水喉，喉管|The pipe is old.|條喉好舊。",
        "owner|O|業主，主人|He is the owner of the shop.|佢係舖頭老闆。",
        "cost|O|費用|The cost is high.|費用好高。",
        "member|O|會員|Are you a member?|你係咪會員？",
        "continue|V|繼續|Please continue.|請繼續。",
        "under|A|下面|The cat is under the bed.|隻貓喺床下底。" ] } ],
    [ // 第 6 站
      { n: '身體', w: [
        "healthy|C|健康|Fish is healthy food.|魚係健康嘅食物。",
        "body|O|身體|My body is tired.|我身體好攰。",
        "sugar|O|糖|No sugar, please.|唔該唔要糖。",
        "mind|O|頭腦，精神|I changed my mind.|我改變主意。",
        "knee|O|膝頭|My knee hurts.|我膝頭痛。",
        "fast|C|快|You walk too fast.|你行得太快。",
        "rest|O|休息|Take a rest.|休息一陣。",
        "become|V|變成|She became a doctor.|佢做咗醫生。" ] },
      { n: '舖頭同機器', w: [
        "umbrella|O|遮|Take an umbrella.|帶把遮。",
        "machine|O|機器|This machine makes coffee.|呢部機整咖啡。",
        "store|O|店舖|The store sells food.|間店賣嘢食。",
        "any|C|任何|Call me at any time.|隨時打俾我。",
        "hard|C|難，硬|This test is hard.|呢個測試好難。",
        "let|V|俾，容許|Let me see.|俾我睇吓。",
        "most|C|大部分|Most people like cake.|大部分人鍾意蛋糕。",
        "also|M|都，仲|I also need a bag.|我仲要個袋。" ] },
      { n: '瞓覺', w: [
        "brain|O|腦|Your brain needs sleep.|你個腦需要瞓覺。",
        "bedroom|A|睡房|My bedroom is dark.|我間睡房好暗。",
        "asleep|C|瞓著咗|The baby is asleep.|BB 瞓著咗。",
        "hour|M|鐘頭|I waited for an hour.|我等咗一個鐘。",
        "reason|O|原因|Tell me the reason.|話我知原因。",
        "simple|C|簡單|The answer is simple.|答案好簡單。",
        "difference|O|分別|What is the difference?|有咩分別？",
        "paper|O|紙|I need some paper.|我要啲紙。" ] },
      { n: '小心', w: [
        "voice|O|把聲|I know that voice.|我認得嗰把聲。",
        "worried|C|擔心|I am worried about her.|我擔心佢。",
        "secret|C|秘密|This is a secret place.|呢度係秘密地方。",
        "throw away|V|掉咗|Don't throw away the box.|唔好掉咗個盒。",
        "amount|O|數量，金額|The amount is $200.|金額係 $200。",
        "waste|O|浪費|It is a waste of time.|嘥時間。",
        "forget|V|唔記得|Don't forget your key.|唔好唔記得條鎖匙。",
        "save|V|慳，救，儲|I want to save money.|我想慳錢。" ] } ]
  ]
};
